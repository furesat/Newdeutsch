import { describe, expect, it, vi } from 'vitest';
import { addPlayer, applyAction, card, createGame, DEFAULT_SETTINGS, deckCards, type GameState, type LobbySlot } from '../engine';
import { normalizeGameState } from '../engine/compat';
import { createEstateService, randomToken } from '../server/service';
import { MemoryStore } from '../server/store';
import { NOW, scripted } from './helpers';
const pawns = ['rocket', 'crown', 'anchor', 'tulip'];
function service() {
  let clock = NOW;
  const store = new MemoryStore(() => clock), broadcast = vi.fn(async () => {});
  const deps = { store, broadcast, rng: scripted([1, 2, 6, 5, 2, 3, 1, 4]), now: () => clock };
  const svc = createEstateService(deps);
  return { store, broadcast, deps, call: svc.handle, advance: () => { clock += 60_000; } };
}
const slots = (human: number, bots: number): LobbySlot[] => [...Array.from({ length: human }, (): LobbySlot => ({ kind: 'human' })), ...Array.from({ length: bots }, (_, i): LobbySlot => ({ kind: 'bot', name: `Robot ${i}`, difficulty: i % 2 ? 'very_easy' : 'hard' }))];
async function create(humans: number, bots: number) {
  const t = service(), a = await t.call('create', { name: 'Host', pawn: 'rocket', slots: slots(humans, bots) });
  expect(a.status).toBe(200);
  const auth = { roomId: a.body.roomId, token: a.body.token };
  const command = (who: typeof auth, move: unknown) => t.call('command', { ...who, baseVersion: 1, commandId: randomToken(12), move });
  const guests = [];
  for (let i = 1; i < humans; i++) {
    const preview = await t.call('peek', { roomId: auth.roomId, invite: a.body.invite });
    const pawn = pawns.concat(['guitar', 'teapot']).find(p => !(preview.body.taken as string[]).includes(p))!;
    const b = await t.call('join', { roomId: auth.roomId, invite: a.body.invite, token: randomToken(), name: `Guest${i}`, pawn });
    expect(b.status).toBe(200); guests.push({ roomId: auth.roomId, token: b.body.token });
  }
  return { ...t, a, auth, guests, command };
}

describe('2–4 participant rooms and security', () => {
  it.each([[2, 0], [3, 0], [4, 0], [1, 1], [1, 3], [2, 2], [3, 1], [2, 1]])('%i humans + %i bots can start and keep distinct seats', async (humans, bots) => {
    const t = await create(humans, bots);
    for (const who of [t.auth, ...t.guests]) expect((await t.command(who, { type: 'SET_READY', ready: true })).status).toBe(200);
    expect((await t.command(t.auth, { type: 'START' })).status).toBe(200);
    const rec = (await t.store.load(t.auth.roomId as string))!;
    expect(rec.state.status).toBe('playing'); expect(rec.state.players).toHaveLength(humans + bots);
    expect(rec.seats).toHaveLength(humans);
    expect(new Set(rec.state.players.map(p => p.pawn)).size).toBe(humans + bots);
    expect(new Set(rec.state.players.map(p => p.color)).size).toBe(humans + bots);
    expect(rec.state.players.filter(p => p.kind === 'bot').every(p => p.ready)).toBe(true);
  });
  it('two humans can join the shared 4-seat invite concurrently; same-token retry recovers its seat', async () => {
    const t = service(), a = await t.call('create', { name: 'Host', pawn: 'rocket', maxPlayers: 4 });
    const base = { roomId: a.body.roomId, invite: a.body.invite };
    const token = randomToken();
    const [b, c] = await Promise.all([t.call('join', { ...base, token, name: 'B', pawn: 'crown' }), t.call('join', { ...base, token: randomToken(), name: 'C', pawn: 'anchor' })]);
    expect([b.status, c.status]).toEqual([200, 200]); expect(new Set([b.body.seat, c.body.seat]).size).toBe(2);
    const again = await t.call('join', { ...base, token, name: 'B', pawn: 'crown' });
    expect(again.body.seat).toBe(b.body.seat);
    const d = await t.call('join', { ...base, name: 'D', pawn: 'tulip' }); expect(d.status).toBe(200);
    expect((await t.call('join', { ...base, name: 'E', pawn: 'guitar' })).status).toBe(403);
  });
  it('protects bot slots, joined humans, host-only edits and host-only start', async () => {
    const t = await create(2, 1);
    expect((await t.command(t.guests[0], { type: 'CONFIGURE_LOBBY', slots: slots(1, 2) })).status).toBe(422);
    expect((await t.command(t.auth, { type: 'CONFIGURE_LOBBY', slots: slots(1, 2) })).status).toBe(422);
    expect((await t.command(t.guests[0], { type: 'START' })).status).toBe(422);
    const rec = (await t.store.load(t.auth.roomId as string))!;
    expect(rec.seats.some(s => rec.state.players[s.seat].kind === 'bot')).toBe(false);
    expect((await t.call('create', { name: 'Bad', pawn: 'rocket', slots: [{ kind: 'bot', difficulty: 'hard' }, { kind: 'bot', difficulty: 'hard' }] })).status).toBe(400);
    expect((await t.call('create', { name: 'Bad', pawn: 'rocket', maxPlayers: 5 })).status).toBe(400);
  });
  it('hosts add/change/remove bots before play and cannot reconfigure after starting', async () => {
    const t = await create(1, 1);
    expect((await t.command(t.auth, { type: 'CONFIGURE_LOBBY', slots: slots(1, 3) })).status).toBe(200);
    const changed = slots(1, 1); changed[1].difficulty = 'easy'; changed[1].name = 'Yeni Bot';
    expect((await t.command(t.auth, { type: 'CONFIGURE_LOBBY', slots: changed })).status).toBe(200);
    await t.command(t.auth, { type: 'SET_READY', ready: true }); await t.command(t.auth, { type: 'START' });
    expect((await t.command(t.auth, { type: 'CONFIGURE_LOBBY', slots: slots(2, 0) })).status).toBe(422);
  });
  it('concurrent heartbeats commit one due bot action, respect timing and resume after service restart', async () => {
    const t = await create(1, 3);
    await t.command(t.auth, { type: 'SET_READY', ready: true }); await t.command(t.auth, { type: 'START' });
    const before = (await t.store.load(t.auth.roomId as string))!; expect(before.state.players[before.state.turn.seat].kind).toBe('bot');
    await t.call('state', t.auth); expect((await t.store.load(before.id))!.version).toBe(before.version);
    t.advance(); await Promise.all(Array.from({ length: 12 }, () => t.call('state', t.auth)));
    const after = (await t.store.load(before.id))!; expect(after.version).toBe(before.version + 1);
    expect(after.state.botProgress?.step).toBe(1); expect(t.broadcast).toHaveBeenCalled();
    const rebooted = createEstateService(t.deps);
    const snapshot = await rebooted.handle('state', t.auth);
    expect(snapshot.body.version).toBe(after.version); expect(snapshot.body.view).not.toHaveProperty('botProgress');
    const fake = await t.command(t.auth, { type: 'ROLL', seat: after.state.turn.seat, dice: [6, 6] });
    expect(fake.status).toBe(422);
  });
  it('rejects human commands that claim a server bot command id', async () => {
    const t = await create(1, 3);
    await t.command(t.auth, { type: 'SET_READY', ready: true }); await t.command(t.auth, { type: 'START' });
    const rec = (await t.store.load(t.auth.roomId as string))!;
    for (let v = rec.version; v < rec.version + 12; v++) {
      const res = await t.call('command', { ...t.auth, baseVersion: rec.version, commandId: `bot_${v + 1}_1`, move: { type: 'SET_READY', ready: true } });
      expect(res.status).toBe(400);
    }
    t.advance(); await t.call('state', t.auth);
    expect((await t.store.load(rec.id))!.version).toBe(rec.version + 1);
  });
  it('old saves remain human, two-seat and round-trip through normalization', () => {
    const old = createGame({ name: 'Old', pawn: 'rocket' }, NOW);
    const migrated = normalizeGameState(JSON.parse(JSON.stringify(old)));
    expect(migrated.settings.maxPlayers).toBe(2); expect(migrated.players[0].kind).toBe('human');
    expect(migrated.players[0].joined).toBe(true); expect(migrated.props).toEqual(old.props);
    expect(normalizeGameState(migrated)).toEqual(migrated);
  });
});

function four(): GameState {
  let s = createGame({ name: 'A', pawn: 'rocket' }, NOW, { ...DEFAULT_SETTINGS, maxPlayers: 4 });
  for (let i = 1; i < 4; i++) s = addPlayer(s, { name: String(i), pawn: pawns[i] }, NOW).state;
  for (let i = 0; i < 4; i++) s = applyAction(s, i, { type: 'SET_READY', ready: true }, scripted([]), NOW);
  return applyAction(s, 0, { type: 'START' }, scripted([6, 5, 1, 2, 1, 3, 1, 4]), NOW);
}
describe('four-player rules', () => {
  it('continues collect-each payments after one payer resolves debt or goes bankrupt', () => {
    for (const bankrupt of [false, true]) {
      let s = four(); const id = deckCards('community').find(id => card(id).effect.type === 'collectEach')!;
      const effect = card(id).effect; if (effect.type !== 'collectEach') throw new Error('catalogue');
      s.decks.community = [id]; s.players[1].cash = 0;
      if (!bankrupt) s.props['39'].owner = 1;
      s = applyAction(s, 0, { type: 'ROLL' }, scripted([1, 1]), NOW);
      expect(s.phase.kind).toBe('debt');
      if (!bankrupt) s = applyAction(s, 1, { type: 'MORTGAGE', tile: 39 }, scripted([]), NOW);
      s = applyAction(s, 1, { type: bankrupt ? 'BANKRUPT' : 'PAY_DEBT' }, scripted([]), NOW);
      expect(s.players[2].cash).toBe(1500 - effect.amount); expect(s.players[3].cash).toBe(1500 - effect.amount);
      expect(s.players[0].cash).toBe(1500 + effect.amount * (bankrupt ? 2 : 3));
    }
  });
  it('continues pay-each payments after the active payer raises cash', () => {
    let s = four(); const id = deckCards('chance').find(id => card(id).effect.type === 'payEach')!;
    const effect = card(id).effect; if (effect.type !== 'payEach') throw new Error('catalogue');
    s.decks.chance = [id]; s.players[0].cash = 0; s.props['39'].owner = 0;
    s = applyAction(s, 0, { type: 'ROLL' }, scripted([3, 4]), NOW);
    expect(s.phase.kind).toBe('debt');
    s = applyAction(s, 0, { type: 'MORTGAGE', tile: 39 }, scripted([]), NOW);
    s = applyAction(s, 0, { type: 'PAY_DEBT' }, scripted([]), NOW);
    for (const p of s.players.slice(1)) expect(p.cash).toBe(1500 + effect.amount);
    expect(s.players[0].cash).toBe(200 - effect.amount * 3);
    expect(s.phase.kind).toBe('postRoll');
  });
  it('skips bankrupt seats and the last survivor wins', () => {
    let s = four(); s = applyAction(s, 1, { type: 'RESIGN' }, scripted([]), NOW);
    s.phase = { kind: 'postRoll', canRollAgain: false }; s = applyAction(s, 0, { type: 'END_TURN' }, scripted([]), NOW);
    expect(s.turn.seat).toBe(2);
    s = applyAction(s, 0, { type: 'RESIGN' }, scripted([]), NOW);
    s = applyAction(s, 3, { type: 'RESIGN' }, scripted([]), NOW);
    expect(s.status).toBe('over'); expect(s.winner).toBe(2);
  });
});
