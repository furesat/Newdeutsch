// Estate Wars — browser side of /api/estate plus the per-device seat sessions (localStorage).
import type { Action, PublicState } from '../engine';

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

async function post<T>(body: Record<string, unknown>, tries = 3): Promise<T> {
  let lastErr: unknown;
  for (let i = 0; i < tries; i++) {
    try {
      const r = await fetch(ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
      const data = (await r.json().catch(() => ({}))) as Record<string, unknown>;
      if (!r.ok) {
        const snap = typeof data.version === 'number' && data.view ? (data as unknown as RoomSnapshot) : undefined;
        throw new ApiError(r.status, String(data.error ?? 'Sunucu hatası.'), snap);
      }
      return data as T;
    } catch (e) {
      if (e instanceof ApiError) throw e;
      lastErr = e;
      await new Promise((res) => setTimeout(res, 400 * (i + 1)));
    }
  }
  void lastErr;
  throw new ApiError(0, 'Bağlantı yok. İnternetini kontrol et; oyun kaldığı yerden devam edecek.');
}

export const api = {
  create: (name: string, pawn: string) => post<RoomSnapshot & { token: string; invite: string }>({ action: 'create', name, pawn }, 1),
  join: (roomId: string, invite: string, name: string, pawn: string) =>
    post<RoomSnapshot & { token: string }>({ action: 'join', roomId, invite, name, pawn }, 1),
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

function readAll(): SeatSession[] {
  try {
    const raw = localStorage.getItem(KEY);
    const list = raw ? (JSON.parse(raw) as SeatSession[]) : [];
    return Array.isArray(list) ? list.filter((x) => x && typeof x.roomId === 'string' && typeof x.token === 'string') : [];
  } catch {
    return [];
  }
}

function writeAll(list: SeatSession[]): void {
  try {
    localStorage.setItem(KEY, JSON.stringify(list.slice(0, 12)));
  } catch {
    // Private mode: the seat lives only in this tab.
  }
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

export function inviteUrl(roomId: string, invite: string): string {
  return `${location.origin}/private/estate-wars/room/${roomId}?davet=${encodeURIComponent(invite)}`;
}
