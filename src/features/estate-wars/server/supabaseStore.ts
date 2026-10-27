// Estate Wars — Supabase store. All reads/writes go through SECURITY DEFINER functions
// (supabase/migrations/0006_estate_wars.sql) that require the server-only ESTATE_SERVER_SECRET;
// the tables themselves are closed to anon/authenticated (RLS on, no policies, grants revoked).
import { normalizeGameState } from '../engine/compat.js';
import type { GameState, LogEntry } from '../engine/types.js';
import type { CommitResult, EstateStore, GameRecord, JoinResult } from './store.js';

export interface SupabaseConfig {
  url: string;
  /** Publishable (anon) key of the same project — only used as the API gateway key. */
  key: string;
  /** Server secret checked inside every estate_* function. Never sent to browsers. */
  secret: string;
}

type Fetch = typeof fetch;

export class SupabaseStore implements EstateStore {
  constructor(
    private cfg: SupabaseConfig,
    private fetchImpl: Fetch = fetch,
  ) {}

  private async rpc<T>(fn: string, args: Record<string, unknown>): Promise<T> {
    const headers: Record<string, string> = { apikey: this.cfg.key, 'Content-Type': 'application/json', Accept: 'application/json' };
    // Legacy JWT keys also go in Authorization; new sb_publishable_ keys must not.
    if (!this.cfg.key.startsWith('sb_')) headers.Authorization = `Bearer ${this.cfg.key}`;
    const r = await this.fetchImpl(`${this.cfg.url}/rest/v1/rpc/${fn}`, {
      method: 'POST',
      headers,
      body: JSON.stringify({ p_secret: this.cfg.secret, ...args }),
    });
    if (!r.ok) {
      const detail = (await r.text().catch(() => '')).slice(0, 200);
      throw new Error(`supabase ${fn} ${r.status} ${detail}`);
    }
    const text = await r.text();
    return (text ? JSON.parse(text) : null) as T;
  }

  async create(rec: { id: string; state: GameState; inviteHash: string; channel: string; tokenHash: string; name: string }): Promise<void> {
    const res = await this.rpc<string>('estate_create', {
      p_id: rec.id,
      p_state: rec.state,
      p_invite_hash: rec.inviteHash,
      p_channel: rec.channel,
      p_token_hash: rec.tokenHash,
      p_name: rec.name,
    });
    if (res !== 'ok') throw new Error(`create ${res}`);
  }

  async load(id: string): Promise<GameRecord | null> {
    const row = await this.rpc<{
      id: string;
      version: number;
      state: GameState;
      invite_hash: string | null;
      channel: string;
      seats: { seat: number; token_hash: string; last_seen: string | null }[] | null;
    } | null>('estate_load', { p_id: id });
    if (!row || !row.id) return null;
    return {
      id: row.id,
      version: row.version,
      state: normalizeGameState(row.state),
      inviteHash: row.invite_hash,
      channel: row.channel,
      seats: (row.seats ?? []).map((x) => ({ seat: x.seat, tokenHash: x.token_hash, lastSeen: x.last_seen ? Date.parse(x.last_seen) : null })),
    };
  }

  async join(id: string, p: Parameters<EstateStore['join']>[1]): Promise<JoinResult> {
    return this.rpc<JoinResult>('estate_join', {
      p_id: id,
      p_expected: p.expectedVersion,
      p_seat: p.seat,
      p_token_hash: p.tokenHash,
      p_name: p.name,
      p_invite_hash: p.inviteHash,
      p_state: p.state,
      p_events: eventsJson(p.events),
    });
  }

  async commit(id: string, p: Parameters<EstateStore['commit']>[1]): Promise<CommitResult> {
    return this.rpc<CommitResult>('estate_commit', {
      p_id: id,
      p_expected: p.expectedVersion,
      p_state: p.state,
      p_events: eventsJson(p.events),
      p_command_id: p.command.id,
      p_seat: p.command.seat,
      p_type: p.command.type,
    });
  }

  async rotateInvite(id: string, inviteHash: string): Promise<boolean> {
    return (await this.rpc<boolean>('estate_rotate_invite', { p_id: id, p_invite_hash: inviteHash })) === true;
  }

  async touch(id: string, seat: number): Promise<void> {
    await this.rpc<null>('estate_touch', { p_id: id, p_seat: seat });
  }
}

function eventsJson(events: LogEntry[]): LogEntry[] {
  return events.slice(-200);
}

/** Broadcast a "new version" ping on the room's public topic (payload carries no game data). */
export function supabaseBroadcaster(cfg: { url: string; key: string }, fetchImpl: Fetch = fetch) {
  return async (topic: string, event: string, payload: Record<string, unknown>): Promise<void> => {
    const headers: Record<string, string> = { apikey: cfg.key, 'Content-Type': 'application/json' };
    if (!cfg.key.startsWith('sb_')) headers.Authorization = `Bearer ${cfg.key}`;
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 2000);
    try {
      await fetchImpl(`${cfg.url}/realtime/v1/api/broadcast`, {
        method: 'POST',
        headers,
        body: JSON.stringify({ messages: [{ topic, event, payload, private: false }] }),
        signal: ctrl.signal,
      });
    } catch {
      // Clients also poll; a lost ping only delays the update.
    } finally {
      clearTimeout(timer);
    }
  };
}

