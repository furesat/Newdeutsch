// Estate Wars — server-authoritative game service (transport-agnostic; api/estate.ts wires it to Vercel).
// Clients send intents; the server loads the snapshot, validates and applies them with the rules engine,
// stores the result with a version compare-and-set and pings both phones.
import { addPlayer, applyAction, createGame, configureLobby, errorMessage, expireAuction, rememberCommand } from '../engine/engine.js';
import { RuleError, type Action, type GameState, type LogEntry, type Rng, type LobbySlot } from '../engine/types.js';
import { toPublicView, type PublicState } from '../engine/view.js';
import { mapTheme } from '../engine/themes.js';
import { DEFAULT_SETTINGS } from '../engine/board.js';
import type { EstateStore, GameRecord } from './store.js';
import { nextBotDelay, runBotTick } from './botRunner.js';
import { runAuctionTimer, SYSTEM_COMMAND_PREFIX } from './auctionTimer.js';

export type Broadcast = (topic: string, event: string, payload: Record<string, unknown>) => Promise<void>;

export interface ServiceDeps {
  store: EstateStore;
  rng: Rng;
  now?: () => number;
  broadcast?: Broadcast;
  /** Public realtime settings handed to clients (same project as the store). */
  realtime?: { url: string; key: string } | null;
}

export interface Reply {
  status: number;
  body: Record<string, unknown>;
}

export const REACTIONS = ['😂', '😡', '😎', '💸', '❤️', '👀'] as const;
export const PHRASES = ['Kiramı öde bakalım! 😂', 'Şu arsaya göz koydum! 👀', 'Bir takas yapalım mı? 🤝', 'Heyecan dorukta! 😎', 'Bugün şanslı günün! 🍀', 'Sıra sende, zarları kap! 🎲'] as const;

const ACTION_TYPES = new Set<Action['type']>([
  'CONFIGURE_LOBBY', 'SET_READY', 'START', 'ROLL', 'PAY_JAIL', 'USE_JAIL_CARD', 'BUY', 'DECLINE', 'BID', 'PASS_AUCTION', 'BUILD', 'SELL_BUILDING',
  'SELL_ALL_BUILDINGS', 'MORTGAGE', 'UNMORTGAGE', 'MORTGAGE_CHOICE', 'PAY_DEBT', 'BANKRUPT', 'RESIGN', 'END_TURN',
  'PROPOSE_TRADE', 'ACCEPT_TRADE', 'REJECT_TRADE', 'CANCEL_TRADE',
]);

const ID_RE = /^[a-z0-9]{10}$/;
const TOKEN_RE = /^[A-Za-z0-9_-]{32,64}$/;
const COMMAND_RE = /^[A-Za-z0-9_-]{8,64}$/;
const ALPHABET = 'abcdefghjkmnpqrstuvwxyz23456789';

// ——— crypto helpers (Web Crypto: Node 20+ and browsers) ———

function randomBytes(n: number): Uint8Array {
  const b = new Uint8Array(n);
  globalThis.crypto.getRandomValues(b);
  return b;
}

export function randomToken(bytes = 32): string {
  let s = '';
  for (const x of randomBytes(bytes)) s += String.fromCharCode(x);
  return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

export function randomId(): string {
  // Rejection sampling keeps every character uniform.
  let out = '';
  while (out.length < 10) {
    for (const x of randomBytes(16)) {
      if (x < 248 && out.length < 10) out += ALPHABET[x % ALPHABET.length];
    }
  }
  return out;
}

export async function sha256(text: string): Promise<string> {
  const d = await globalThis.crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return Array.from(new Uint8Array(d), (x) => x.toString(16).padStart(2, '0')).join('');
}

/** Unbiased dice/shuffle randomness from the platform CSPRNG. */
export const cryptoRng: Rng = {
  int(n: number) {
    if (!Number.isInteger(n) || n <= 0 || n > 256) throw new Error('rng range');
    const limit = 256 - (256 % n);
    for (;;) {
      const x = randomBytes(1)[0];
      if (x < limit) return x % n;
    }
  },
};

// ——— service ———

const err = (status: number, error: string, extra: Record<string, unknown> = {}): Reply => ({ status, body: { error, ...extra } });

export function createEstateService(deps: ServiceDeps) {
  const now = deps.now ?? (() => Date.now());
  const reactions = new Map<string, { id: string; seat: number; r: string; at: number }[]>();

  const view = (rec: GameRecord, seat: number) => ({
    roomId: rec.id,
    version: rec.version,
    seat,
    view: toPublicView(rec.state) as PublicState,
    presence: rec.seats.map((x) => ({ seat: x.seat, lastSeen: x.lastSeen })),
    realtime: deps.realtime ? { ...deps.realtime, topic: `estate-${rec.channel}` } : null,
    reactions: (reactions.get(rec.id) ?? []).filter((x) => now() - x.at < 20_000),
    serverTime: now(),
  });

  async function authed(body: Record<string, unknown>): Promise<{ rec: GameRecord; seat: number } | Reply> {
    const roomId = String(body.roomId ?? '');
    const token = String(body.token ?? '');
    if (!ID_RE.test(roomId) || !TOKEN_RE.test(token)) return err(400, 'Geçersiz istek.');
    const rec = await deps.store.load(roomId);
    if (!rec) return err(404, 'Oda bulunamadı.');
    const hash = await sha256(token);
    const seat = rec.seats.find((x) => x.tokenHash === hash)?.seat;
    if (seat === undefined || rec.state.players[seat]?.kind === 'bot' || rec.state.players[seat]?.joined === false) return err(403, 'Bu odaya erişimin yok.');
    return { rec, seat };
  }

  const ping = (rec: GameRecord, version: number) => deps.broadcast?.(`estate-${rec.channel}`, 'v', { v: version }) ?? Promise.resolve();

  async function create(body: Record<string, unknown>): Promise<Reply> {
    let state: GameState;
    try {
      const count = Array.isArray(body.slots) ? body.slots.length : body.maxPlayers === undefined ? 2 : Number(body.maxPlayers);
      if (!Number.isInteger(count) || count < 2 || count > 4 || (body.slots !== undefined && !Array.isArray(body.slots))) throw new RuleError('players', '2–4 oyuncu seç.');
      state = createGame({ name: String(body.name ?? ''), pawn: String(body.pawn ?? '') }, now(), { ...DEFAULT_SETTINGS, maxPlayers: count, mapTheme: mapTheme(body.mapTheme) });
      if (body.slots || count > 2) state = configureLobby(state, 0, (body.slots ?? Array.from({ length: count }, () => ({ kind: 'human' }))) as LobbySlot[], now());
    } catch (e) {
      return err(400, errorMessage(e));
    }
    const id = randomId();
    const token = randomToken();
    const invite = randomToken();
    await deps.store.create({ id, state, inviteHash: await sha256(invite), channel: randomToken(18), tokenHash: await sha256(token), name: state.players[0].name });
    const rec = (await deps.store.load(id))!;
    return { status: 200, body: { ...view(rec, 0), token, invite } };
  }

  async function join(body: Record<string, unknown>): Promise<Reply> {
    const roomId = String(body.roomId ?? '');
    const invite = String(body.invite ?? '');
    if (!ID_RE.test(roomId) || !TOKEN_RE.test(invite)) return err(400, 'Davet bağlantısı geçersiz.');
    // The browser may bring its own seat key: a retried join (lost response) then finds its seat again.
    const clientToken = typeof body.token === 'string' && TOKEN_RE.test(body.token) ? body.token : null;
    for (let attempt = 0; attempt < 3; attempt++) {
      const rec = await deps.store.load(roomId);
      if (!rec) return err(404, 'Oda bulunamadı.');
      if (clientToken) {
        const hash = await sha256(clientToken);
        const seated = rec.seats.find((x) => x.tokenHash === hash);
        if (seated) return { status: 200, body: { ...view(rec, seated.seat), token: clientToken } };
      }
      if (rec.inviteHash !== (await sha256(invite))) return err(403, 'Bu davet kullanılmış ya da geçersiz. Ev sahibinden yeni bağlantı iste.');
      let next: { state: GameState; seat: number };
      try {
        next = addPlayer(rec.state, { name: String(body.name ?? ''), pawn: String(body.pawn ?? '') }, now());
      } catch (e) {
        return err(400, errorMessage(e));
      }
      const token = clientToken ?? randomToken();
      const res = await deps.store.join(roomId, {
        expectedVersion: rec.version,
        inviteHash: rec.inviteHash!,
        seat: next.seat,
        tokenHash: await sha256(token),
        name: next.state.players[next.seat].name,
        state: next.state,
        events: newEvents(rec.state, next.state),
      });
      if (res === 'conflict') continue;
      if (res !== 'ok') return err(403, 'Bu davet kullanılmış ya da masa dolu.');
      const fresh = (await deps.store.load(roomId))!;
      await ping(fresh, fresh.version);
      return { status: 200, body: { ...view(fresh, next.seat), token } };
    }
    return err(409, 'Masa şu an meşgul, tekrar dene.');
  }

  /** Invite preview: who is waiting and which pawns are taken (only with a valid, unused invite). */
  async function peek(body: Record<string, unknown>): Promise<Reply> {
    const roomId = String(body.roomId ?? '');
    const invite = String(body.invite ?? '');
    if (!ID_RE.test(roomId) || !TOKEN_RE.test(invite)) return err(400, 'Davet bağlantısı geçersiz.');
    const rec = await deps.store.load(roomId);
    if (!rec) return err(404, 'Oda bulunamadı.');
    if (rec.inviteHash !== (await sha256(invite))) return err(403, 'Bu davet kullanılmış ya da geçersiz. Ev sahibinden yeni bağlantı iste.');
    return { status: 200, body: { host: rec.state.players[0]?.name ?? '', taken: rec.state.players.filter(p => p.joined !== false).map((p) => p.pawn) } };
  }

  async function state(body: Record<string, unknown>): Promise<Reply> {
    const a = await authed(body);
    if ('status' in a) return a;
    // One clock reading for both: a bot can never act on an auction the timer saw as expired.
    const t = now();
    a.rec = await runAuctionTimer(a.rec, deps.store, t, ping);
    a.rec = await runBotTick(a.rec, deps.store, deps.rng, t, ping);
    await deps.store.touch(a.rec.id, a.seat).catch(() => undefined);
    const me = a.rec.seats.find((x) => x.seat === a.seat);
    if (me) me.lastSeen = now();
    return { status: 200, body: view(a.rec, a.seat) };
  }

  async function command(body: Record<string, unknown>): Promise<Reply> {
    const a = await authed(body);
    if ('status' in a) return a;
    let { rec } = a;
    const { seat } = a;
    const commandId = String(body.commandId ?? '');
    const baseVersion = Number(body.baseVersion);
    const action = body.move as Action | undefined;
    // `bot_*` / `sys_*` ids belong to the server (bot runner, auction clock); a client could otherwise pre-claim one and stall it.
    if (!COMMAND_RE.test(commandId) || commandId.startsWith('bot_') || commandId.startsWith(SYSTEM_COMMAND_PREFIX) || !action || typeof action !== 'object' || !ACTION_TYPES.has(action.type) || !Number.isInteger(baseVersion))
      return err(400, 'Geçersiz komut.');
    // A client can never be ahead of the server; a stale one is fine: the command is re-validated
    // against the newest snapshot (trade accepts carry id + revision, bids must beat the current high).
    if (baseVersion > rec.version) return err(409, 'Oyun durumu güncellendi; ekranın yenilendi.', view(rec, seat));
    const beforeClock = rec.version;
    rec = await runAuctionTimer(rec, deps.store, now(), ping);
    if (rec.version !== beforeClock && (action.type === 'BID' || action.type === 'PASS_AUCTION')) return err(409, 'Süre doldu; tokmak indi.', view(rec, seat));
    for (let attempt = 0; attempt < 4; attempt++) {
      if (rec.state.recent.includes(commandId)) return { status: 200, body: { ...view(rec, seat), duplicate: true } };
      let next: GameState;
      try {
        // A due auction clock closes first, so a late bid meets the closed auction, not an open one.
        const t = now();
        next = applyAction(expireAuction(rec.state, t) ?? rec.state, seat, action, deps.rng, t);
      } catch (e) {
        if (e instanceof RuleError) return err(422, e.message, view(rec, seat));
        throw e;
      }
      if (next.players.some(p => p.kind === 'bot')) {
        next.botProgress = { ...(next.botProgress ?? { step: 0, tradeTurns: {}, offers: [] }), nextAt: now() + nextBotDelay(rec.state, next, action) };
      }
      rememberCommand(next, commandId);
      const res = await deps.store.commit(rec.id, {
        expectedVersion: rec.version,
        state: next,
        events: newEvents(rec.state, next),
        command: { id: commandId, seat, type: action.type },
      });
      const fresh = await deps.store.load(rec.id);
      if (!fresh) return err(404, 'Oda bulunamadı.');
      if (res === 'ok') {
        await ping(fresh, fresh.version);
        return { status: 200, body: view(fresh, seat) };
      }
      if (res === 'duplicate') return { status: 200, body: { ...view(fresh, seat), duplicate: true } };
      if (res === 'missing') return err(404, 'Oda bulunamadı.');
      // conflict: someone else committed first → apply again on top of their state
      rec = fresh;
    }
    return err(409, 'Masa şu an çok meşgul, tekrar dene.', view(rec, seat));
  }

  async function rotateInvite(body: Record<string, unknown>): Promise<Reply> {
    const a = await authed(body);
    if ('status' in a) return a;
    if (a.seat !== 0) return err(403, 'Yeni davet bağlantısını yalnızca masayı kuran oluşturabilir.');
    const invite = randomToken();
    if (!(await deps.store.rotateInvite(a.rec.id, await sha256(invite)))) return err(409, 'Masa dolu ya da oyun başladı.');
    return { status: 200, body: { invite } };
  }

  async function react(body: Record<string, unknown>): Promise<Reply> {
    const a = await authed(body);
    if ('status' in a) return a;
    const r = String(body.r ?? '');
    if (!(REACTIONS as readonly string[]).includes(r) && !(PHRASES as readonly string[]).includes(r)) return err(400, 'Geçersiz tepki.');
    const item = { id: randomToken(9), seat: a.seat, r, at: now() };
    const list = (reactions.get(a.rec.id) ?? []).filter((x) => now() - x.at < 20_000).slice(-9);
    list.push(item);
    reactions.set(a.rec.id, list);
    if (reactions.size > 500) reactions.clear();
    await deps.broadcast?.(`estate-${a.rec.channel}`, 'react', item);
    return { status: 200, body: { ok: true, reaction: item } };
  }

  async function handle(action: string, body: Record<string, unknown>): Promise<Reply> {
    switch (action) {
      case 'create':
        return create(body);
      case 'join':
        return join(body);
      case 'peek':
        return peek(body);
      case 'state':
        return state(body);
      case 'command':
        return command(body);
      case 'invite':
        return rotateInvite(body);
      case 'react':
        return react(body);
      default:
        return err(400, 'Geçersiz istek.');
    }
  }

  return { handle };
}

function newEvents(before: GameState, after: GameState): LogEntry[] {
  return after.log.filter((e) => e.seq > before.seq);
}

