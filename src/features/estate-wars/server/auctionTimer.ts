// Closes an auction whose server clock ran out, on any authenticated heartbeat (no resident worker).
import { expireAuction, rememberCommand } from '../engine/engine.js';
import type { EstateStore, GameRecord } from './store.js';
import { nextBotDelay } from './botRunner.js';

/** Command ids with this prefix are written only by the server (clients are refused them). */
export const SYSTEM_COMMAND_PREFIX = 'sys_';

export async function runAuctionTimer(rec: GameRecord, store: EstateStore, now: number, ping: (rec: GameRecord, version: number) => Promise<void>): Promise<GameRecord> {
  const ph = rec.state.phase;
  const next = expireAuction(rec.state, now);
  if (!next || ph.kind !== 'auction') return rec;
  // One id per version: concurrent heartbeats collide on CAS or the command id, never close it twice.
  const id = `${SYSTEM_COMMAND_PREFIX}auction_${rec.version}`;
  if (next.players.some(p => p.kind === 'bot')) {
    next.botProgress = { ...(next.botProgress ?? { step: 0, tradeTurns: {}, offers: [] }), nextAt: now + nextBotDelay(rec.state, next, { type: 'PASS_AUCTION' }) };
  }
  rememberCommand(next, id);
  const result = await store.commit(rec.id, {
    expectedVersion: rec.version,
    state: next,
    events: next.log.filter(e => e.seq > rec.state.seq),
    command: { id, seat: ph.highBidder ?? rec.state.turn.seat, type: 'AUCTION_TIMEOUT' },
  });
  const fresh = await store.load(rec.id);
  if (result === 'ok' && fresh) await ping(fresh, fresh.version);
  return fresh ?? rec;
}
