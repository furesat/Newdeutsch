import { describe, expect, it, vi } from 'vitest';
import { createEstateService, cryptoRng, randomId, randomToken, sha256 } from '../server/service';
import { MemoryStore } from '../server/store';
import { SupabaseStore } from '../server/supabaseStore';
import { scripted } from './helpers';
import type { PublicState } from '../engine';

type Body = Record<string, unknown>;

function setup(faces: number[] = []) {
  const store = new MemoryStore();
  const broadcast = vi.fn(async () => undefined);
  const rng = scripted(faces);
  const svc = createEstateService({ store, rng, broadcast, realtime: { url: 'https://x.supabase.co', key: 'pk' } });
  const call = async (action: string, body: Body) => svc.handle(action, body);
  return { store, broadcast, call, rng };
}

async function table(faces: number[] = [6, 5, 1, 2]) {
  const t = setup(faces);
  const a = await t.call('create', { name: 'Furkan', pawn: 'rocket' });
  const roomId = a.body.roomId as string;
  const host = { roomId, token: a.body.token as string };
  const b = await t.call('join', { roomId, invite: a.body.invite, name: 'Gülben', pawn: 'tulip' });
  const guest = { roomId, token: b.body.token as string };
  let version = b.body.version as number;
  const cmd = async (who: Body, action: Body, id = randomToken(12), base?: number) => {
    const r = await t.call('command', { ...who, commandId: id, baseVersion: base ?? version, move: action });
    if (r.status === 200) version = r.body.version as number;
    return r;
  };
  return { ...t, a, b, roomId, host, guest, cmd, version: () => version };
}

describe('crypto helpers', () => {
  it('ids, tokens and dice randomness', async () => {
    expect(randomId()).toMatch(/^[a-z0-9]{10}$/);
    expect(randomToken()).toMatch(/^[A-Za-z0-9_-]{43}$/);
    expect(await sha256('abc')).toBe('ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad');
    const seen = new Set<number>();
    for (let i = 0; i < 600; i++) {
      const v = cryptoRng.int(6);
      expect(v).toBeGreaterThanOrEqual(0);
      expect(v).toBeLessThan(6);
      seen.add(v);
    }
    expect(seen.size).toBe(6);
  });
});

describe('rooms', () => {
  it('create + join seats both players; invite is single-use', async () => {
    const t = await table();
    expect(t.a.status).toBe(200);
    expect(t.b.status).toBe(200);
    expect(t.b.body.seat).toBe(1);
    const again = await t.call('join', { roomId: t.roomId, invite: t.a.body.invite, name: 'Hırsız', pawn: 'crown' });
    expect(again.status).toBe(403);
    const view = t.b.body.view as PublicState;
    expect(view.players.map((p) => p.name)).toEqual(['Furkan', 'Gülben']);
    expect(t.broadcast).toHaveBeenCalled();
  });

  it('a join retried with the same seat key (lost response) gets the same seat back', async () => {
    const t = setup();
    const a = await t.call('create', { name: 'Furkan', pawn: 'rocket' });
    const token = randomToken();
    const first = await t.call('join', { roomId: a.body.roomId, invite: a.body.invite, name: 'Gülben', pawn: 'tulip', token });
    const again = await t.call('join', { roomId: a.body.roomId, invite: a.body.invite, name: 'Gülben', pawn: 'tulip', token });
    expect(first.status).toBe(200);
    expect(again.status).toBe(200);
    expect(again.body.seat).toBe(1);
    expect((await t.store.load(a.body.roomId as string))!.seats).toHaveLength(2);
  });

  it('the stored state never contains tokens and the view hides deck order', async () => {
    const t = await table();
    const rec = await t.store.load(t.roomId);
    expect(JSON.stringify(rec!.state)).not.toContain(t.host.token);
    expect((t.b.body.view as PublicState).decks).toEqual({ chance: 16, community: 16 });
  });

  it('unauthorized and cross-room access is refused', async () => {
    const t = await table();
    expect((await t.call('state', { roomId: t.roomId, token: randomToken() })).status).toBe(403);
    const other = await t.call('create', { name: 'Başka', pawn: 'crown' });
    expect((await t.call('state', { roomId: other.body.roomId, token: t.host.token })).status).toBe(403);
    expect((await t.call('state', { roomId: '../etc', token: t.host.token })).status).toBe(400);
    expect((await t.call('nope', {})).status).toBe(400);
  });

  it('only the host can rotate the invite, only while a seat is free', async () => {
    const t = setup();
    const a = await t.call('create', { name: 'Furkan', pawn: 'rocket' });
    const r = await t.call('invite', { roomId: a.body.roomId, token: a.body.token });
    expect(r.status).toBe(200);
    expect((await t.call('join', { roomId: a.body.roomId, invite: a.body.invite, name: 'G', pawn: 'tulip' })).status).toBe(403);
    const j = await t.call('join', { roomId: a.body.roomId, invite: r.body.invite, name: 'G', pawn: 'tulip' });
    expect(j.status).toBe(200);
    expect((await t.call('invite', { roomId: a.body.roomId, token: a.body.token })).status).toBe(409);
  });
});

describe('commands', () => {
  async function startedTable() {
    const t = await table([6, 5, 1, 2]);
    await t.cmd(t.host, { type: 'SET_READY', ready: true });
    await t.cmd(t.guest, { type: 'SET_READY', ready: true });
    const s = await t.cmd(t.host, { type: 'START' });
    expect(s.status).toBe(200);
    return t;
  }

  it('server rolls the dice; client-supplied fields cannot change money', async () => {
    const t = await startedTable();
    t.rng.int = () => 1; // dice 2 + 2
    const r = await t.cmd(t.host, { type: 'ROLL', dice: [6, 6], cash: 99999 } as Body);
    const v = r.body.view as PublicState;
    expect(v.turn.dice).toEqual([2, 2]);
    expect(v.players[0].cash).toBe(1300); // income tax
  });

  it('a repeated command id is applied once', async () => {
    const t = await startedTable();
    t.rng.int = () => 0;
    const id = randomToken(12);
    const first = await t.cmd(t.host, { type: 'ROLL' }, id);
    const second = await t.call('command', { ...t.host, commandId: id, baseVersion: first.body.version, move: { type: 'ROLL' } });
    expect(second.status).toBe(200);
    expect(second.body.duplicate).toBe(true);
    expect(second.body.version).toBe(first.body.version);
  });

  it('a stale command is re-validated on the newest state: still legal → applied, no longer legal → 422', async () => {
    const t = await startedTable();
    const old = t.version();
    await t.cmd(t.guest, { type: 'PROPOSE_TRADE', to: 0, give: { cash: 10, props: [], jailCards: [] }, get: { cash: 0, props: [], jailCards: [] } });
    const r = await t.cmd(t.host, { type: 'ROLL' }, undefined, old);
    expect(r.status).toBe(200);
    expect(r.body.version).toBe(old + 2);
    // An accept for an offer revision that was replaced meanwhile is refused.
    const v = t.version();
    await t.cmd(t.host, { type: 'END_TURN' }).catch(() => undefined);
    const stale = await t.cmd(t.host, { type: 'ACCEPT_TRADE', id: 'nope', rev: 1 }, undefined, v);
    expect(stale.status).toBe(422);
    // A version from the future is rejected outright.
    expect((await t.cmd(t.host, { type: 'ROLL' }, undefined, t.version() + 5)).status).toBe(409);
  });

  it('rule violations return 422 and change nothing', async () => {
    const t = await startedTable();
    const before = t.version();
    const r = await t.cmd(t.guest, { type: 'ROLL' });
    expect(r.status).toBe(422);
    expect(r.body.error).toMatch(/Sıra/);
    expect(t.version()).toBe(before);
    expect((await t.cmd(t.host, { type: 'HACK' } as Body)).status).toBe(400);
  });

  it('simultaneous commands are serialised: each is applied once, on top of the other', async () => {
    const t = await startedTable();
    const base = t.version();
    const [x, y] = await Promise.all([
      t.call('command', { ...t.host, commandId: randomToken(12), baseVersion: base, move: { type: 'SELL_ALL_BUILDINGS', group: 'brown' } }),
      t.call('command', { ...t.guest, commandId: randomToken(12), baseVersion: base, move: { type: 'PROPOSE_TRADE', to: 0, give: { cash: 5, props: [], jailCards: [] }, get: { cash: 0, props: [], jailCards: [] } } }),
    ]);
    expect(x.status).toBe(422); // no buildings — rejected on its own merits
    expect(y.status).toBe(200);
    const [p, q] = await Promise.all([
      t.call('command', { ...t.host, commandId: randomToken(12), baseVersion: base, move: { type: 'ROLL' } }),
      t.call('command', { ...t.guest, commandId: randomToken(12), baseVersion: base, move: { type: 'CANCEL_TRADE', id: (y.body.view as PublicState).trade!.id } }),
    ]);
    expect([p.status, q.status]).toEqual([200, 200]);
    const rec = await t.store.load(t.roomId);
    expect(rec!.version).toBe(base + 3);
    expect(rec!.state.trade).toBeNull();
    expect(rec!.state.turn.dice).not.toBeNull();
  });

  it('reactions are validated and broadcast', async () => {
    const t = await table();
    expect((await t.call('react', { ...t.host, r: '😂' })).status).toBe(200);
    expect((await t.call('react', { ...t.host, r: '<script>' })).status).toBe(400);
    const s = await t.call('state', t.guest);
    expect((s.body.reactions as { r: string }[]).map((x) => x.r)).toEqual(['😂']);
  });
});

describe('Supabase store', () => {
  it('calls the secret-guarded RPC functions', async () => {
    const calls: { url: string; body: Body; headers: Record<string, string> }[] = [];
    const f = vi.fn(async (url: string, init: RequestInit) => {
      calls.push({ url, body: JSON.parse(String(init.body)), headers: init.headers as Record<string, string> });
      return new Response(JSON.stringify('ok'), { status: 200 });
    }) as unknown as typeof fetch;
    const s = new SupabaseStore({ url: 'https://p.supabase.co', key: 'sb_publishable_x', secret: 's'.repeat(40) }, f);
    expect(await s.commit('abcdefghjk', { expectedVersion: 3, state: {} as never, events: [], command: { id: 'abcdefgh', seat: 0, type: 'ROLL' } })).toBe('ok');
    expect(calls[0].url).toBe('https://p.supabase.co/rest/v1/rpc/estate_commit');
    expect(calls[0].body.p_secret).toBe('s'.repeat(40));
    expect(calls[0].headers.Authorization).toBeUndefined();
  });
});
