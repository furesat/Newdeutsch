// One due bot intent per authenticated heartbeat. No resident worker, timer or browser-provided action.
import { planBotAction, seededRng } from '../engine/bot/index.js';
import { offerSignature } from '../engine/bot/trade.js';
import { applyAction, expireAuction, rememberCommand } from '../engine/engine.js';
import type { Action, GameState, Rng } from '../engine/types.js';
import type { EstateStore, GameRecord } from './store.js';

export function botActors(s: GameState): number[] {
  const bots = s.players.filter(p => p.kind === 'bot' && !p.bankrupt).map(p => p.seat);
  if (s.status !== 'playing') return [];
  if (s.phase.kind === 'debt') {
    const debtor = s.phase.debtor;
    return [...new Set([s.trade?.to, debtor])].filter((seat): seat is number => seat !== undefined && bots.includes(seat));
  }
  if (s.phase.kind === 'auction') {
    const ph = s.phase;
    const offset = (s.botProgress?.step ?? 0) % Math.max(1, bots.length);
    return [...bots.slice(offset), ...bots.slice(0, offset)].filter(seat => ph.highBidder !== seat && !ph.passed.includes(seat));
  }
  return [...new Set([s.trade?.to, ...s.mortgageChoices.map(m => m.seat), s.turn.seat])].filter((seat): seat is number => seat !== undefined && bots.includes(seat));
}
export function nextBotDelay(before: GameState, after: GameState, action: Action): number {
  const events = after.log.filter(e => e.seq > before.seq);
  // Let the existing dice + step + landing animation finish before the next purchase/bid decision.
  const movement = events.reduce((time, e) => {
    if (e.kind !== 'move' && e.kind !== 'jail') return time;
    const steps = e.from === undefined || e.to === undefined ? 0 : e.path === 'back' ? (e.from - e.to + 40) % 40 : (e.to - e.from + 40) % 40;
    return time + (e.path === 'jump' || e.kind === 'jail' ? 750 : Math.min(40, steps) * 250) + 900;
  }, 0);
  return Math.max(action.type.includes('TRADE') ? 1500 : action.type === 'BID' || action.type === 'PASS_AUCTION' ? 1200 : 700, movement + events.filter(e => e.kind === 'dice').length * 1000);
}
export function recordBotProgress(before: GameState, after: GameState, seat: number, action: Action, now: number): void {
  const old = before.botProgress ?? { nextAt: 0, step: 0, tradeTurns: {}, offers: [] };
  after.botProgress = { ...old, tradeTurns: { ...old.tradeTurns }, offers: old.offers.slice(), step: old.step + 1, nextAt: now + nextBotDelay(before, after, action) };
  if (action.type === 'PROPOSE_TRADE') {
    after.botProgress.tradeTurns[String(seat)] = before.turn.number;
    after.botProgress.offers = [...old.offers, offerSignature(seat, action.to, action.give, action.get)].slice(-64);
  }
}
function decisionSeed(id: string, version: number, seat: number): number {
  let seed = version * 31 + seat;
  for (const char of id) seed = Math.imul(seed ^ char.charCodeAt(0), 16777619);
  return seed >>> 0;
}
export async function runBotTick(rec: GameRecord, store: EstateStore, rng: Rng, now: number, ping: (rec: GameRecord, version: number) => Promise<void>): Promise<GameRecord> {
  if ((rec.state.botProgress?.nextAt ?? 0) > now) return rec;
  // An auction past its deadline belongs to the auction timer, never to a late bot bid.
  if (expireAuction(rec.state, now)) return rec;
  for (const seat of botActors(rec.state)) {
    const action = planBotAction(rec.state, seat, seededRng(decisionSeed(rec.id, rec.version, seat)));
    if (!action) continue;
    // Padded: the database requires command ids of at least 8 characters.
    const id = `bot_${String(rec.version).padStart(6, '0')}_${seat}`;
    const next = applyAction(rec.state, seat, action, rng, now);
    recordBotProgress(rec.state, next, seat, action, now);
    rememberCommand(next, id);
    const result = await store.commit(rec.id, { expectedVersion: rec.version, state: next,
      events: next.log.filter(e => e.seq > rec.state.seq), command: { id, seat, type: action.type } });
    const fresh = await store.load(rec.id);
    if (result === 'ok' && fresh) await ping(fresh, fresh.version);
    // A CAS loser reloads; it never retries a second bot action in the same request.
    return fresh ?? rec;
  }
  return rec;
}
