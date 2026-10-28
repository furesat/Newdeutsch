// Estate Wars — persistence contract. The snapshot + version row is the single source of truth;
// every write is a compare-and-set on `version` so concurrent commands can never both apply.
import { normalizeGameState } from '../engine/compat.js';
import type { GameState, LogEntry } from '../engine/types.js';

/** Mirrors the command_id check on estate_game_commands (supabase/migrations/0006_estate_wars.sql). */
export const COMMAND_ID_RE = /^[A-Za-z0-9_-]{8,64}$/;

export interface SeatRecord {
  seat: number;
  tokenHash: string;
  lastSeen: number | null;
}

export interface GameRecord {
  id: string;
  version: number;
  state: GameState;
  inviteHash: string | null;
  channel: string;
  seats: SeatRecord[];
}

export type CommitResult = 'ok' | 'conflict' | 'duplicate' | 'missing';
export type JoinResult = 'ok' | 'conflict' | 'invite' | 'taken' | 'missing';

export interface EstateStore {
  create(rec: { id: string; state: GameState; inviteHash: string; channel: string; tokenHash: string; name: string }): Promise<void>;
  load(id: string): Promise<GameRecord | null>;
  join(
    id: string,
    p: { expectedVersion: number; inviteHash: string; seat: number; tokenHash: string; name: string; state: GameState; events: LogEntry[] },
  ): Promise<JoinResult>;
  commit(
    id: string,
    p: { expectedVersion: number; state: GameState; events: LogEntry[]; command: { id: string; seat: number; type: string } },
  ): Promise<CommitResult>;
  rotateInvite(id: string, inviteHash: string): Promise<boolean>;
  touch(id: string, seat: number): Promise<void>;
}

/** In-process store: local development, tests and the two-browser end-to-end run. */
export class MemoryStore implements EstateStore {
  games = new Map<string, GameRecord>();
  commands = new Map<string, Set<string>>();
  events = new Map<string, LogEntry[]>();
  constructor(private now: () => number = () => Date.now()) {}

  async create(rec: { id: string; state: GameState; inviteHash: string; channel: string; tokenHash: string }): Promise<void> {
    if (this.games.has(rec.id)) throw new Error('exists');
    this.games.set(rec.id, {
      id: rec.id,
      version: 1,
      state: clone(rec.state),
      inviteHash: rec.inviteHash,
      channel: rec.channel,
      seats: [{ seat: 0, tokenHash: rec.tokenHash, lastSeen: this.now() }],
    });
  }

  async load(id: string): Promise<GameRecord | null> {
    const g = this.games.get(id);
    return g ? { ...clone(g), state: normalizeGameState(clone(g.state)) } : null;
  }

  async join(id: string, p: Parameters<EstateStore['join']>[1]): Promise<JoinResult> {
    const g = this.games.get(id);
    if (!g) return 'missing';
    if (!g.inviteHash || g.inviteHash !== p.inviteHash) return 'invite';
    if (g.version !== p.expectedVersion) return 'conflict';
    if (g.seats.some((x) => x.seat === p.seat)) return 'taken';
    g.seats.push({ seat: p.seat, tokenHash: p.tokenHash, lastSeen: this.now() });
    g.state = clone(p.state);
    g.version += 1;
    g.inviteHash = hasHumanVacancy(g.state) ? g.inviteHash : null;
    this.pushEvents(id, p.events);
    return 'ok';
  }

  async commit(id: string, p: Parameters<EstateStore['commit']>[1]): Promise<CommitResult> {
    const g = this.games.get(id);
    if (!g) return 'missing';
    // Same check as estate_game_commands.command_id in Postgres, so tests fail where production would.
    if (!COMMAND_ID_RE.test(p.command.id)) throw new Error(`command id rejected: ${p.command.id}`);
    if (g.version !== p.expectedVersion) return 'conflict';
    const seen = this.commands.get(id) ?? new Set<string>();
    if (seen.has(p.command.id)) return 'duplicate';
    seen.add(p.command.id);
    this.commands.set(id, seen);
    g.state = clone(p.state);
    g.version += 1;
    this.pushEvents(id, p.events);
    return 'ok';
  }

  async rotateInvite(id: string, inviteHash: string): Promise<boolean> {
    const g = this.games.get(id);
    if (!g || g.state.status !== 'lobby' || !hasHumanVacancy(g.state)) return false;
    g.inviteHash = inviteHash;
    return true;
  }

  async touch(id: string, seat: number): Promise<void> {
    const s = this.games.get(id)?.seats.find((x) => x.seat === seat);
    if (s) s.lastSeen = this.now();
  }

  private pushEvents(id: string, events: LogEntry[]) {
    const list = this.events.get(id) ?? [];
    list.push(...events);
    this.events.set(id, list);
  }
}

function clone<T>(v: T): T {
  return JSON.parse(JSON.stringify(v)) as T;
}


/** Legacy snapshots append seats; configured lobbies reserve explicit human vacancies. */
export function hasHumanVacancy(s: GameState): boolean {
  return s.status === 'lobby' && (s.players.length < s.settings.maxPlayers || s.players.some(p => p.kind !== 'bot' && p.joined === false));
}
