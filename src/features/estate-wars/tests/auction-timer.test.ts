import { describe, expect, it, vi } from 'vitest';
import { AUCTION_BID_MS, AUCTION_OPEN_MS, applyAction, expireAuction, type GameState } from '../engine';
import { bannerFor } from '../animations/banners';
import { createEstateService, randomToken } from '../server/service';
import { MemoryStore } from '../server/store';
import { act, at, NOW, scripted, started } from './helpers';

function auction(): GameState {
  const s = at(started(), 0, 1);
  s.phase = { kind: 'buy', tile: 1 };
  return act(s, 0, { type: 'DECLINE' });
}

describe('auction clock (engine)', () => {
  it('opens with a deadline and each bid leaves at least the bid window', () => {
    const s = auction();
    expect(s.phase).toMatchObject({ kind: 'auction', endsAt: NOW + AUCTION_OPEN_MS });
    const late = applyAction(s, 1, { type: 'BID', amount: 20 }, scripted([]), NOW + AUCTION_OPEN_MS - 1000);
    expect(late.phase).toMatchObject({ endsAt: NOW + AUCTION_OPEN_MS - 1000 + AUCTION_BID_MS, highBidder: 1 });
    const early = applyAction(s, 1, { type: 'BID', amount: 20 }, scripted([]), NOW + 1000);
    expect(early.phase).toMatchObject({ endsAt: NOW + AUCTION_OPEN_MS });
  });
  it('does nothing before the deadline and sells to the high bidder after it', () => {
    const s = applyAction(auction(), 1, { type: 'BID', amount: 20 }, scripted([]), NOW);
    expect(expireAuction(s, NOW + AUCTION_OPEN_MS - 1)).toBeNull();
    const done = expireAuction(s, NOW + AUCTION_OPEN_MS)!;
    expect(done.phase.kind).not.toBe('auction');
    expect(done.props['1'].owner).toBe(1);
    expect(done.players[1].cash).toBe(s.players[1].cash - 20);
    const sold = done.log.find(e => /Tokmak indi/.test(e.text))!;
    expect(bannerFor(sold, null)).toMatchObject({ title: 'SATILDI!' });
  });
  it('without bids the bank keeps the lot; old saves without a clock never expire', () => {
    const s = auction();
    const done = expireAuction(s, NOW + AUCTION_OPEN_MS)!;
    expect(done.props['1'].owner).toBeNull();
    expect(done.log.some(e => /Teklif gelmedi/.test(e.text))).toBe(true);
    const legacy = structuredClone(s);
    if (legacy.phase.kind === 'auction') delete legacy.phase.endsAt;
    expect(expireAuction(legacy, NOW + 10 * AUCTION_OPEN_MS)).toBeNull();
  });
});

describe('auction clock (server)', () => {
  it('a heartbeat after the deadline closes the auction once, and clients cannot use system ids', async () => {
    let clock = NOW;
    const store = new MemoryStore(() => clock), broadcast = vi.fn(async () => {});
    const svc = createEstateService({ store, broadcast, rng: scripted([1, 2]), now: () => clock });
    const a = await svc.handle('create', { name: 'Host', pawn: 'rocket', slots: [{ kind: 'human' }, { kind: 'human' }] });
    const host = { roomId: a.body.roomId, token: a.body.token };
    const g = await svc.handle('join', { roomId: host.roomId, invite: a.body.invite, token: randomToken(), name: 'Guest', pawn: 'tulip' });
    const guest = { roomId: host.roomId, token: g.body.token };
    const rec = store.games.get(host.roomId as string)!;
    rec.state = { ...auction(), settings: rec.state.settings };
    const v0 = rec.version;
    expect((await svc.handle('command', { ...host, baseVersion: v0, commandId: `sys_auction_${v0}`, move: { type: 'PASS_AUCTION' } })).status).toBe(400);
    clock = NOW + AUCTION_OPEN_MS + 1;
    await Promise.all([svc.handle('state', host), svc.handle('state', guest)]);
    const after = (await store.load(host.roomId as string))!;
    expect(after.version).toBe(v0 + 1);
    expect(after.state.phase.kind).not.toBe('auction');
    const lateBid = await svc.handle('command', { ...guest, baseVersion: after.version, commandId: randomToken(12), move: { type: 'BID', amount: 50 } });
    expect(lateBid.status).toBe(422);
  });
});

describe('auction clock vs bots', () => {
  it('a bot acts on an open auction but never on one past its deadline', async () => {
    const { runBotTick } = await import('../server/botRunner');
    const setup = async () => {
      const store = new MemoryStore(() => NOW);
      const s = auction();
      s.players[1].kind = 'bot'; s.players[1].difficulty = 'hard';
      await store.create({ id: 'abcdefghjk', state: s, inviteHash: 'x', channel: 'c'.repeat(16), tokenHash: 't' });
      return { store, rec: (await store.load('abcdefghjk'))! };
    };
    const ping = async () => {};
    const open = await setup();
    const acted = await runBotTick(open.rec, open.store, scripted([]), NOW + 1000, ping);
    expect(acted.version).toBe(open.rec.version + 1);
    const late = await setup();
    const skipped = await runBotTick(late.rec, late.store, scripted([]), NOW + AUCTION_OPEN_MS, ping);
    expect(skipped.version).toBe(late.rec.version);
    expect((await late.store.load('abcdefghjk'))!.version).toBe(late.rec.version);
  });
});
