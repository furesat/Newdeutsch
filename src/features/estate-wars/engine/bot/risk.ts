import { BOARD_SIZE, JAIL_TILE, tile } from '../board.js';
import { card, deckCards } from '../cards.js';
import { calculateRent } from '../rules.js';
import type { GameState } from '../types.js';
export const DICE_SUMS = [1, 2, 3, 4, 5, 6, 5, 4, 3, 2, 1].map((weight, i) => ({ sum: i + 2, probability: weight / 36 }));

/** Public card catalogue, never the shuffled queue. Unknown draws are modelled uniformly.
 * Chained card draws are bounded at one extra landing; jail/GO TO JAIL never collect rent. */
function destinations(index: number, depth = 0): [number, number][] {
  const t = tile(index);
  if (t.kind === 'gotojail') return [[JAIL_TILE, 1]];
  if ((t.kind !== 'chance' && t.kind !== 'community') || depth > 0) return [[index, 1]];
  const cards = deckCards(t.kind).map(card);
  return cards.flatMap(c => {
    const e = c.effect;
    let to = index;
    if (e.type === 'moveTo') to = e.tile;
    else if (e.type === 'back') to = (index - e.steps + BOARD_SIZE) % BOARD_SIZE;
    else if (e.type === 'jail') to = JAIL_TILE;
    else if (e.type === 'nearest') { do to = (to + 1) % BOARD_SIZE; while (tile(to).kind !== e.kind); }
    return destinations(to, depth + 1).map(([pos, p]) => [pos, p / cards.length] as [number, number]);
  });
}

export function landingForecast(s: GameState, seat: number, rolls = 1): number[] {
  const player = s.players[seat];
  const total = Array<number>(40).fill(0);
  if (player.bankrupt) return total;
  let distribution = Array<number>(40).fill(0); distribution[player.position] = 1;
  for (let step = 0; step < rolls; step++) {
    const next = Array<number>(40).fill(0);
    distribution.forEach((weight, from) => {
      if (!weight) return;
      for (const { sum, probability } of DICE_SUMS) {
        let chance = probability;
        // On the first two jail attempts only doubles leave jail; on attempt three the fine is mandatory.
        if (step === 0 && player.inJail && player.jailTurns < 2) chance = sum % 2 === 0 ? 1 / 36 : 0;
        const thirdDouble = step === 0 && s.turn.seat === seat && s.turn.doubles >= 2;
        const jailChance = thirdDouble && sum % 2 === 0 ? 1 / 36 : 0;
        for (const [to, p] of destinations((from + sum) % 40)) next[to] += weight * Math.max(0, chance - jailChance) * p;
        next[JAIL_TILE] += weight * jailChance;
      }
      if (step === 0 && player.inJail && player.jailTurns < 2) next[JAIL_TILE] += weight * 30 / 36;
    });
    next.forEach((p, i) => { total[i] += p / (step + 1); });
    distribution = next;
  }
  return total;
}

export function rentExposure(s: GameState, seat: number, rolls: number): { expected: number; spike: number } {
  const visits = landingForecast(s, seat, rolls);
  let expected = 0, spike = 0;
  for (const [key, property] of Object.entries(s.props)) {
    if (property.owner === null || property.owner === seat || property.mortgaged || s.players[property.owner].bankrupt) continue;
    const i = Number(key), rent = calculateRent(s, i, { dice: [3, 4] });
    expected += visits[i] * rent;
    if (visits[i] > .035) spike = Math.max(spike, rent);
  }
  return { expected, spike };
}
