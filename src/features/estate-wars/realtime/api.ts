// Estate Wars — browser side of /api/estate plus the per-device seat sessions (localStorage).
import type { Action, PublicState, MapTheme, LobbySlot } from '../engine';
import { getLang, t } from '../i18n';
import { knownMsg, msgText } from '../i18n/messages';

export interface Presence {
  seat: number;
  lastSeen: number | null;
}

export interface Reaction {
  id: string;
  seat: number;
  r: string;
  at: number;
}

export interface RoomSnapshot {
  roomId: string;
  version: number;
  seat: number;
  view: PublicState;
  presence: Presence[];
  realtime: { url: string; key: string; topic: string } | null;
  reactions: Reaction[];
  serverTime: number;
}

export class ApiError extends Error {
  constructor(
    public status: number,
    message: string,
    public snapshot?: RoomSnapshot,
  ) {
    super(message);
  }
}

const ENDPOINT = '/api/estate';
const DEADLINE_MS = 12_000;

async function post<T>(body: Record<string, unknown>, tries = 3): Promise<T> {
  let lastErr: unknown;
  for (let i = 0; i < tries; i++) {
    try {
      // A stalled request (network switch) is aborted and retried instead of blocking polling forever.
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), DEADLINE_MS);
      let r: Response;
      let data: Record<string, unknown>;
      try {
        r = await fetch(ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body), signal: ctrl.signal });
        data = (await r.json().catch(() => ({}))) as Record<string, unknown>;
      } finally {
        clearTimeout(timer);
      }
      if (!r.ok) {
        const snap = typeof data.version === 'number' && data.view ? (data as unknown as RoomSnapshot) : undefined;
        // Newer servers send a key (`msg`) so the error reads in this player's language.
        throw new ApiError(r.status, knownMsg(data.msg) ? msgText(getLang(), data.msg, snap?.view.settings.mapTheme) : String(data.error ?? t('err.server')), snap);
      }
      return data as T;
    } catch (e) {
      if (e instanceof ApiError) throw e;
      lastErr = e;
      await new Promise((res) => setTimeout(res, 400 * (i + 1)));
    }
  }
  void lastErr;
  throw new ApiError(0, t('err.offline'));
}

export const api = {
  create: (name: string, pawn: string, mapTheme: MapTheme = 'mixed', slots?: LobbySlot[]) => post<RoomSnapshot & { token: string; invite: string }>({ action: 'create', name, pawn, mapTheme, slots }, 1),
  // The seat key is generated here and kept until the join is confirmed, so a lost response can be retried.
  join: (roomId: string, invite: string, name: string, pawn: string, token: string) =>
    post<RoomSnapshot & { token: string }>({ action: 'join', roomId, invite, name, pawn, token }),
  peek: (roomId: string, invite: string) => post<{ host: string; taken: string[] }>({ action: 'peek', roomId, invite }, 2),
  state: (roomId: string, token: string) => post<RoomSnapshot>({ action: 'state', roomId, token }),
  command: (roomId: string, token: string, baseVersion: number, action: Action, commandId: string) =>
    // Same commandId on every retry: the server applies it at most once.
    post<RoomSnapshot & { duplicate?: boolean }>({ action: 'command', roomId, token, baseVersion, move: action, commandId }),
  invite: (roomId: string, token: string) => post<{ invite: string }>({ action: 'invite', roomId, token }, 1),
  react: (roomId: string, token: string, r: string) => post<{ ok: true; reaction: Reaction }>({ action: 'react', roomId, token, r }, 1),
};

export function newCommandId(): string {
  const b = new Uint8Array(12);
  crypto.getRandomValues(b);
  return Array.from(b, (x) => x.toString(36).padStart(2, '0')).join('').slice(0, 20);
}

// ——— sessions (device-only) ———

export interface SeatSession {
  roomId: string;
  token: string;
  seat: number;
  name: string;
  /** Host only: last invite token, so the link can be shared again. */
  invite?: string;
  savedAt: number;
  opponent?: string;
  status?: PublicState['status'];
}

const KEY = 'estate-wars:sessions:v1';

// Tab-local copy: with blocked or full storage the seat still works in this tab.
let memory: SeatSession[] | null = null;

function readAll(): SeatSession[] {
  try {
    const raw = localStorage.getItem(KEY);
    const list = raw ? (JSON.parse(raw) as SeatSession[]) : [];
    const valid = Array.isArray(list) ? list.filter((x) => x && typeof x.roomId === 'string' && typeof x.token === 'string') : [];
    return memory ?? valid;
  } catch {
    return memory ?? [];
  }
}

function writeAll(list: SeatSession[]): void {
  const next = list.slice(0, 12);
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
    memory = null;
  } catch {
    memory = next;
  }
}

export function newSeatToken(): string {
  const b = new Uint8Array(32);
  crypto.getRandomValues(b);
  let s = '';
  for (const x of b) s += String.fromCharCode(x);
  return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

export const sessions = {
  list: (): SeatSession[] => readAll().sort((a, b) => b.savedAt - a.savedAt),
  get: (roomId: string): SeatSession | undefined => readAll().find((x) => x.roomId === roomId),
  save(s: Omit<SeatSession, 'savedAt'> & { savedAt?: number }): void {
    const rest = readAll().filter((x) => x.roomId !== s.roomId);
    writeAll([{ ...s, savedAt: s.savedAt ?? Date.now() }, ...rest]);
  },
  patch(roomId: string, p: Partial<SeatSession>): void {
    const list = readAll();
    const i = list.findIndex((x) => x.roomId === roomId);
    if (i < 0) return;
    list[i] = { ...list[i], ...p };
    writeAll(list);
  },
  remove(roomId: string): void {
    writeAll(readAll().filter((x) => x.roomId !== roomId));
  },
};

/** Seat tokens are 32 random bytes in base64url (newSeatToken). */
const SEAT_TOKEN_RE = /^[A-Za-z0-9_-]{43}$/;

/**
 * Link that opens the same seat on another device. The token sits in the URL fragment, so it is never
 * sent to the server or written to request logs; whoever holds the link holds the seat.
 */
export function seatLinkUrl(roomId: string, token: string): string {
  return `${location.origin}/private/estate-wars/room/${roomId}#koltuk=${token}`;
}

/** The seat token from a `#koltuk=…` fragment, or null when absent or malformed. */
export function seatTokenFromHash(hash: string): string | null {
  const token = new URLSearchParams(hash.replace(/^#/, '')).get('koltuk');
  return token && SEAT_TOKEN_RE.test(token) ? token : null;
}

export function inviteUrl(roomId: string, invite: string): string {
  return `${location.origin}/private/estate-wars/room/${roomId}?davet=${encodeURIComponent(invite)}`;
}

