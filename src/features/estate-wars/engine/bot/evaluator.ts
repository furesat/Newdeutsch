import { GROUP_TILES, mortgageValue, tile, unmortgageCost } from '../board.js';
import { countOwnedInGroup, ownsGroup, propOf } from '../rules.js';
import type { BotDifficulty, GameState } from '../types.js';
import { landingForecast, rentExposure } from './risk.js';
import { STRATEGIES } from './strategies.js';
export function difficulty(s: GameState, seat: number): BotDifficulty { return s.players[seat].difficulty ?? 'medium'; }
export function reserve(s: GameState, seat: number): number {
  const strategy = STRATEGIES[difficulty(s, seat)];
  if (!strategy.forecast) return strategy.reserve;
  const risk = rentExposure(s, seat, strategy.forecast);
  // Only plausible near-term rent is reserved; retaining every possible hotel rent would paralyse investment.
  return Math.round(strategy.reserve + risk.expected * 1.3 + Math.min(risk.spike * .18, 180));
}
export function visitWeight(s: GameState, seat: number, index: number): number {
  let visits = 0;
  for (const p of s.players) if (p.seat !== seat && !p.bankrupt) visits += .55 / 40 + .45 * landingForecast(s, p.seat, 1)[index];
  return visits;
}
export function completion(s: GameState, seat: number, index: number): boolean {
  const group = tile(index).group;
  return !!group && tile(index).kind === 'street' && GROUP_TILES[group].every(i => i === index || propOf(s, i).owner === seat);
}
export function propertyValue(s: GameState, seat: number, index: number): number {
  const t = tile(index), p = propOf(s, index), level = difficulty(s, seat), strategy = STRATEGIES[level];
  const price = t.price ?? 0;
  if (level === 'very_easy') return price * .8 + p.houses * (t.houseCost ?? 0) / 2;
  if (level === 'easy') return price + p.houses * (t.houseCost ?? 0) * .6 - (p.mortgaged ? mortgageValue(index) : 0);
  const group = t.group!, own = countOwnedInGroup(s, seat, group);
  const completes = completion(s, seat, index);
  const weight = visitWeight(s, seat, index);
  let rent = t.kind === 'street' ? t.rent![p.houses] : t.kind === 'rail' ? 25 * 2 ** Math.min(3, own) : 28 + own * 21;
  if (completes && !p.houses) rent *= 2;
  const futureRent = completes && t.kind === 'street' ? Math.max(0, t.rent![3] - rent) * weight * 16 - t.houseCost! * .45 : 0;
  const monopoly = strategy.monopoly * (completes ? Math.max(120, futureRent) : own * 35);
  const blocks = s.players.some(r => r.seat !== seat && !r.bankrupt && completion(s, r.seat, index));
  const strategicControl = blocks ? strategy.blocking * (100 + (t.houseCost ?? 25)) : 0;
  const debt = p.mortgaged ? unmortgageCost(index) : 0;
  const financing = Math.max(0, reserve(s, seat) - (s.players[seat].cash - price)) * .12;
  return Math.max(mortgageValue(index) * .65, price * .7 + rent * weight * 22 + monopoly + strategicControl + p.houses * (t.houseCost ?? 0) * .6 - debt - financing);
}
export function buildScore(s: GameState, seat: number, index: number): number {
  const t = tile(index), p = propOf(s, index);
  return (t.rent![p.houses + 1] - t.rent![p.houses]) * visitWeight(s, seat, index) / t.houseCost!;
}
export function monopolyCount(s: GameState, seat: number): number {
  return Object.keys(GROUP_TILES).filter(g => g !== 'rail' && g !== 'utility' && ownsGroup(s, seat, g as keyof typeof GROUP_TILES)).length;
}
