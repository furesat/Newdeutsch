import { GROUP_TILES, mortgageValue, tile, unmortgageCost } from '../board.js';
import { canDo } from '../engine.js';
import { checkBuild, checkMortgage, checkSellBuilding, checkUnmortgage, liquidationValue, ownedBy, propOf } from '../rules.js';
import type { Action, GameState, GroupId, Rng } from '../types.js';
import { buildScore, difficulty, propertyValue, reserve } from './evaluator.js';
import { STRATEGIES } from './strategies.js';
export function rescueDebt(s: GameState, seat: number, rng: Rng): Action | null {
  const ph = s.phase;
  if (ph.kind !== 'debt' || ph.debtor !== seat) return null;
  if (s.players[seat].cash >= ph.amount) return { type: 'PAY_DEBT' };
  if (liquidationValue(s, seat) < ph.amount) return { type: 'BANKRUPT' };
  const candidates: { action: Action; loss: number }[] = [];
  for (const i of ownedBy(s, seat)) {
    if (checkMortgage(s, seat, i).ok) candidates.push({ action: { type: 'MORTGAGE', tile: i }, loss: propertyValue(s, seat, i) / mortgageValue(i) });
    if (checkSellBuilding(s, seat, i).ok) candidates.push({ action: { type: 'SELL_BUILDING', tile: i }, loss: buildScore({ ...s, props: { ...s.props, [i]: { ...propOf(s, i), houses: propOf(s, i).houses - 1 } } }, seat, i) * 10 });
  }
  // Hotels cannot always be downgraded when the bank has fewer than four houses.
  if (!candidates.length) for (const group of Object.keys(GROUP_TILES) as GroupId[]) {
    const action: Action = { type: 'SELL_ALL_BUILDINGS', group };
    if (canDo(s, seat, action)) candidates.push({ action, loss: 1 });
  }
  candidates.sort((a, b) => a.loss - b.loss);
  const level = difficulty(s, seat);
  return (level === 'very_easy' ? candidates[rng.int(candidates.length)] : candidates[0])?.action ?? null;
}
export function invest(s: GameState, seat: number, rng: Rng): Action | null {
  const player = s.players[seat], strategy = STRATEGIES[difficulty(s, seat)], keep = reserve(s, seat);
  if (rng.int(100) >= strategy.buildChance) return null;
  const buildings = ownedBy(s, seat).filter(i => {
    if (!checkBuild(s, seat, i).ok || player.cash - tile(i).houseCost! < keep) return false;
    // Keep four houses rather than releasing scarce stock to a competing monopoly.
    if (difficulty(s, seat) === 'hard' && propOf(s, i).houses === 4 && s.bank.houses < 5 &&
      s.players.some(p => p.seat !== seat && !p.bankrupt && ownedBy(s, p.seat).some(j => propOf(s, j).houses < 4 && checkBuild(s, p.seat, j, { ignoreStock: true }).ok))) return false;
    return true;
  });
  if (difficulty(s, seat) === 'hard' || difficulty(s, seat) === 'medium') buildings.sort((a, b) => buildScore(s, seat, b) - buildScore(s, seat, a));

  const target = difficulty(s, seat) === 'very_easy' && buildings.length ? buildings[rng.int(buildings.length)] : buildings[0];
  if (target !== undefined) return { type: 'BUILD', tile: target };
  if (strategy.forecast) {
    const lift = ownedBy(s, seat).find(i => checkUnmortgage(s, seat, i).ok && player.cash - unmortgageCost(i) > keep + 100);
    if (lift !== undefined) return { type: 'UNMORTGAGE', tile: lift };
  }
  return null;
}
