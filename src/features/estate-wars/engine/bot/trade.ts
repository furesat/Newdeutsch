import { interestOnly, tile } from '../board.js';
import { canDo } from '../engine.js';
import { groupBuildings, ownedBy, propOf } from '../rules.js';
import type { Action, GameState, Rng, TradeOffer, TradeSide } from '../types.js';
import { completion, difficulty, monopolyCount, propertyValue, reserve } from './evaluator.js';
import { STRATEGIES } from './strategies.js';
const empty = (): TradeSide => ({ cash: 0, props: [], jailCards: [] });
export function offerSignature(from: number, to: number, give: TradeSide, get: TradeSide): string { return JSON.stringify([from, to, give, get]); }
function afterTrade(s: GameState, t: TradeOffer): GameState {
  const next = { ...s, players: s.players.map(p => ({ ...p })), props: Object.fromEntries(Object.entries(s.props).map(([i, p]) => [i, { ...p }])) };
  for (const [from, to, give, get] of [[t.from, t.to, t.give, t.get], [t.to, t.from, t.get, t.give]] as const) {
    next.players[from].cash += get.cash - give.cash - get.props.reduce((n, i) => n + (propOf(s, i).mortgaged ? interestOnly(i) : 0), 0);
    give.props.forEach(i => { next.props[i].owner = to; });
  }
  return next;
}
function delta(s: GameState, seat: number, t: TradeOffer): number {
  const before = ownedBy(s, seat).reduce((n, i) => n + propertyValue(s, seat, i), s.players[seat].cash);
  const next = afterTrade(s, t);
  const after = ownedBy(next, seat).reduce((n, i) => n + propertyValue(next, seat, i), next.players[seat].cash);
  const received = seat === t.from ? t.get : t.give, sent = seat === t.from ? t.give : t.get;
  return after - before + (received.jailCards.length - sent.jailCards.length) * 35;
}
export function respondTrade(s: GameState, seat: number, rng: Rng): Action | null {
  const t = s.trade;
  if (!t || t.to !== seat) return null;
  const accept: Action = { type: 'ACCEPT_TRADE', id: t.id, rev: t.rev };
  if (!['awaitRoll', 'postRoll', 'debt'].includes(s.phase.kind)) return null;
  if (!canDo(s, seat, accept)) return { type: 'REJECT_TRADE', id: t.id };
  const level = difficulty(s, seat), strategy = STRATEGIES[level];
  const incoming = t.give, outgoing = t.get;
  const value = (side: TradeSide) => side.cash + side.props.reduce((n, i) => n + propertyValue(s, seat, i), 0) + side.jailCards.length * 35;
  let good = value(incoming) >= value(outgoing) * (1 + strategy.tradeMargin);
  if (strategy.forecast) good = delta(s, seat, t) > Math.max(5, value(outgoing) * strategy.tradeMargin);
  if (level === 'hard') {
    const next = afterTrade(s, t);
    const rivalGain = monopolyCount(next, t.from) - monopolyCount(s, t.from);
    const ownGain = monopolyCount(next, seat) - monopolyCount(s, seat);
    if (rivalGain > ownGain && delta(s, seat, t) < delta(s, t.from, t) * 1.1) good = false;
    if (next.players[seat].cash < reserve(next, seat) * .5) good = false;
  }
  if (level === 'very_easy' && rng.int(100) < 25) good = true;
  return good ? accept : { type: 'REJECT_TRADE', id: t.id };
}
export function proposeTrade(s: GameState, seat: number): Action | null {
  if (s.trade || s.botProgress?.tradeTurns[String(seat)] === s.turn.number) return null;
  const tradable = (owner: number) => ownedBy(s, owner).filter(i => tile(i).kind !== 'street' || !groupBuildings(s, tile(i).group!));
  const level = difficulty(s, seat);
  for (const rival of s.players) {
    if (rival.seat === seat || rival.bankrupt) continue;
    for (const wanted of tradable(rival.seat)) {
      if (!completion(s, seat, wanted) && level !== 'very_easy' && level !== 'easy') continue;
      const swaps = tradable(seat).filter(i => tile(i).group !== tile(wanted).group && completion(s, rival.seat, i));
      const give: TradeSide = empty(), get: TradeSide = { ...empty(), props: [wanted] };
      if (swaps.length) give.props = [swaps[0]];
      else give.cash = Math.floor(Math.min(s.players[seat].cash - reserve(s, seat), Math.max((tile(wanted).price ?? 0) * 1.2, ['medium', 'hard'].includes(level) ? propertyValue(s, rival.seat, wanted) * 1.1 : 0)));
      if (!give.props.length && give.cash <= 0) continue;
      const signature = offerSignature(seat, rival.seat, give, get);
      if (s.botProgress?.offers.includes(signature)) continue;
      const offer: TradeOffer = { id: 'preview', rev: 1, from: seat, to: rival.seat, give, get, createdAt: 0 };
      const action: Action = { type: 'PROPOSE_TRADE', to: rival.seat, give, get };
      if (canDo(s, seat, action) && (level === 'very_easy' || delta(s, seat, offer) > 5) && delta(s, rival.seat, offer) > -25) return action;
    }
  }
  return null;
}
