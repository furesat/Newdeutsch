import { tile } from '../board.js';
import { checkBuild, ownedBy, propOf } from '../rules.js';
import type { Action, GameState, Rng } from '../types.js';
import { buildScore, difficulty, propertyValue, reserve } from './evaluator.js';
import { STRATEGIES } from './strategies.js';
export function auctionAction(s: GameState, seat: number, rng: Rng): Action | null {
  const ph = s.phase;
  if (ph.kind !== 'auction' || ph.highBidder === seat || ph.passed.includes(seat)) return null;
  const strategy = STRATEGIES[difficulty(s, seat)];
  let value: number, target: number | undefined;
  if (ph.lot.type === 'property') value = propertyValue(s, seat, ph.lot.tile);
  else {
    const building = ph.lot.building;
    const candidates = ownedBy(s, seat).filter(i => tile(i).kind === 'street' && checkBuild(s, seat, i, { ignoreCash: true, ignoreStock: true }).ok && (building === 'hotel' ? propOf(s, i).houses === 4 : propOf(s, i).houses < 4));
    candidates.sort((a, b) => buildScore(s, seat, b) - buildScore(s, seat, a));
    target = candidates[0];
    if (target === undefined) return { type: 'PASS_AUCTION' };
    value = tile(target).houseCost! * (1 + Math.min(1, buildScore(s, seat, target)));
  }
  const cap = Math.min(s.players[seat].cash - reserve(s, seat), value * strategy.auctionPremium);
  const minimum = Math.max(ph.minBid, ph.high + 1);
  if (minimum > cap || (strategy.mistakes && rng.int(100) < strategy.mistakes / 2)) return { type: 'PASS_AUCTION' };
  // Raise in meaningful increments, never bid against our own high bid. Humans get a timed response window.
  const amount = Math.floor(Math.min(cap, Math.max(minimum, ph.high + Math.max(5, value * .08))));
  return { type: 'BID', amount, ...(target === undefined ? {} : { target }) };
}
