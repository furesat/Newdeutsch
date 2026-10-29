// Estate Wars — the authoritative rules engine. Pure: (state, seat, action, rng, now) → new state.
// The server is the only caller that persists results; the client uses it read-only (canDo).
import { BOARD_SIZE, DEFAULT_SETTINGS, GROUP_TILES, JAIL_TILE, OWNABLE, interestOnly, mortgageValue, tile, unmortgageCost } from './board.js';
import { card, deckCards } from './cards.js';
import { describeSide, trText } from './messageText.js';
import { msg, type Msg, type MsgKey, type MsgParam } from './messages.js';
import {
  activeSeats,
  buildingCounts,
  buildingRefund,
  calculateRent,
  checkBuild,
  checkMortgage,
  checkSellBuilding,
  checkUnmortgage,
  groupBuildings,
  groupOf,
  liquidationValue,
  ownedBy,
  propOf,
  type RentContext,
} from './rules.js';
import { RuleError, type Action, type Continuation, type Creditor, type DeckId, type GameState, type LogEntry, type Phase, type PlayerState, type Rng, type Settings, type TradeOffer, type TradeSide, type LobbySlot } from './types.js';

export const PAWNS = ['rocket', 'crown', 'anchor', 'tulip', 'guitar', 'teapot'] as const;
export type Pawn = (typeof PAWNS)[number];
export const SEAT_COLORS = ['#FF6B5B', '#3FB6FF', '#B98CFF', '#4FD18B'];
/** Auction clock: time to the first bid, and the time left after any bid (going, going, gone). */
export const AUCTION_OPEN_MS = 15_000;
export const AUCTION_BID_MS = 10_000;
const LOG_LIMIT = 400;
const RECENT_LIMIT = 64;

interface Ctx {
  s: GameState;
  rng: Rng;
  now: number;
}

function fail(code: string, k: MsgKey, p?: Record<string, MsgParam>): never {
  const m = msg(k, p);
  throw new RuleError(code, trText(m), m);
}

function failCheck(code: string, chk: { reason: string; msg: Msg }): never {
  throw new RuleError(code, chk.reason, chk.msg);
}

function clone<T>(v: T): T {
  return JSON.parse(JSON.stringify(v)) as T;
}

export function cleanName(name: unknown): string {
  const n = String(name ?? '')
    .replace(/[\u0000-\u001f<>]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 18);
  return n;
}

function newPlayer(seat: number, name: string, pawn: string, settings: Settings): PlayerState {
  return {
    seat,
    name,
    pawn,
    color: SEAT_COLORS[seat],
    cash: settings.startCash,
    position: 0,
    inJail: false,
    jailTurns: 0,
    jailCards: [],
    bankrupt: false,
    ready: false,
    stats: { rentPaid: 0, rentReceived: 0, passedGo: 0, trades: 0, bought: 0, built: 0 },
  };
}

export function createGame(host: { name: string; pawn: string }, now: number, settings: Settings = DEFAULT_SETTINGS): GameState {
  if (!Number.isInteger(settings.maxPlayers) || settings.maxPlayers < 2 || settings.maxPlayers > 4) fail('players', 'rule.players');
  const name = cleanName(host.name);
  if (!name) fail('name', 'rule.name');
  if (!PAWNS.includes(host.pawn as Pawn)) fail('pawn', 'rule.pawn');
  const props: GameState['props'] = {};
  for (const i of OWNABLE) props[String(i)] = { owner: null, mortgaged: false, houses: 0 };
  const s: GameState = {
    v: 1,
    settings: { ...settings },
    status: 'lobby',
    players: [newPlayer(0, name, host.pawn, settings)],
    props,
    bank: { houses: settings.houses, hotels: settings.hotels },
    decks: { chance: deckCards('chance'), community: deckCards('community') },
    turn: { seat: 0, number: 0, doubles: 0, dice: null },
    phase: { kind: 'lobby' },
    trade: null,
    mortgageChoices: [],
    log: [],
    seq: 0,
    winner: null,
    startedAt: null,
    endedAt: null,
    recent: [],
  };
  log({ s, rng: { int: () => 0 }, now }, { kind: 'info', msg: msg('ev.created', { name }), seat: 0 });
  return s;
}

/** Seat a new player in the lobby (server checks the invite). */
export function addPlayer(state: GameState, p: { name: string; pawn: string }, now: number): { state: GameState; seat: number } {
  if (state.status !== 'lobby') fail('started', 'rule.started');
  const empty = state.players.find(p => p.joined === false && p.kind !== 'bot');
  if (!empty && state.players.length >= state.settings.maxPlayers) fail('full', 'rule.full');
  const name = cleanName(p.name);
  if (!name) fail('name', 'rule.name');
  if (!PAWNS.includes(p.pawn as Pawn)) fail('pawn', 'rule.pawn');
  if (state.players.some((x) => x.joined !== false && x.pawn === p.pawn)) fail('pawn', 'rule.pawnTaken');
  const s = clone(state);
  const seat = empty?.seat ?? s.players.length;
  const joined = { ...newPlayer(seat, name, p.pawn, s.settings), kind: 'human' as const, joined: true };
  if (empty) { joined.color = empty.color; s.players[seat] = joined; }
  else s.players.push(joined);
  log({ s, rng: { int: () => 0 }, now }, { kind: 'info', msg: msg('ev.joined', { name }), seat });
  return { state: s, seat };
}

/** Lobby edits preserve occupied human seats and their identity. No seat token exists for a bot. */
export function configureLobby(state: GameState, seat: number, slots: LobbySlot[], now: number): GameState {
  if (seat !== 0) fail('host', 'rule.hostSeats');
  if (state.status !== 'lobby') fail('started', 'rule.seatsLocked');
  if (!Array.isArray(slots) || slots.length < 2 || slots.length > 4 || slots[0]?.kind !== 'human' || slots.some(slot => !slot || !['human', 'bot'].includes(slot.kind))) fail('slots', 'rule.slots');
  const s = clone(state);
  for (const p of s.players) if (p.joined !== false && p.kind !== 'bot' && (!slots[p.seat] || slots[p.seat].kind !== 'human')) fail('occupied', 'rule.occupied');
  const takenPawns = new Set(s.players.filter(p => p.joined !== false && p.kind !== 'bot').map(p => p.pawn));
  const colors = new Set(slots.flatMap((slot, i) => slot.kind === 'human' ? [state.players[i]?.kind !== 'bot' ? state.players[i]?.color ?? SEAT_COLORS[i] : SEAT_COLORS[i]] : []));
  s.settings.maxPlayers = slots.length;
  s.players = slots.map((slot, i) => {
    if (!slot || !['human', 'bot'].includes(slot.kind)) fail('slots', 'rule.slot');
    const old = state.players[i];
    if (old && old.joined !== false && old.kind !== 'bot') return clone(old);
    if (slot.kind === 'human') return { ...newPlayer(i, 'Davet bekleniyor', PAWNS[i], s.settings), kind: 'human', joined: false };
    if (!['very_easy', 'easy', 'medium', 'hard'].includes(String(slot.difficulty))) fail('difficulty', 'rule.difficulty');
    const pawn = slot.pawn || PAWNS.find(p => !takenPawns.has(p))!;
    if (!PAWNS.includes(pawn as Pawn) || takenPawns.has(pawn)) fail('pawn', 'rule.pawnUnique');
    const color = slot.color || SEAT_COLORS.find(c => !colors.has(c))!;
    if (!SEAT_COLORS.includes(color) || colors.has(color)) fail('color', 'rule.colorUnique');
    takenPawns.add(pawn); colors.add(color);
    return { ...newPlayer(i, cleanName(slot.name) || ['Şaşkın Şakir', 'Acemi Ali', 'Hesapçı Hakan', 'Emlak Kurdu'][i - 1] || 'Emlakçı', pawn, s.settings), color, kind: 'bot', difficulty: slot.difficulty, joined: true, ready: true };
  });
  // Changing the lobby invalidates readiness for the host, without changing guests' choices.
  s.players[0].ready = false;
  log({ s, now, rng: { int: () => 0 } }, { kind: 'info', msg: msg('ev.seats'), seat: 0 });
  return s;
}

type LogInput = Omit<LogEntry, 'seq' | 'at' | 'text' | 'msg'> & { msg: Msg };
function log(c: Ctx, e: LogInput): void {
  c.s.seq += 1;
  c.s.log.push({ ...e, text: trText(e.msg), seq: c.s.seq, at: c.now });
  if (c.s.log.length > LOG_LIMIT) c.s.log.splice(0, c.s.log.length - LOG_LIMIT);
}

const nameOf = (c: Ctx, seat: number) => c.s.players[seat].name;

function rollDice(rng: Rng): [number, number] {
  return [rng.int(6) + 1, rng.int(6) + 1];
}

function shuffle(ids: string[], rng: Rng): string[] {
  const a = ids.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = rng.int(i + 1);
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// ——— money ———

function pay(c: Ctx, from: Creditor, to: Creditor, amount: number, m: Msg, rent = false): void {
  if (amount <= 0) return;
  if (from !== 'bank') c.s.players[from].cash -= amount;
  if (to !== 'bank') c.s.players[to].cash += amount;
  if (rent && from !== 'bank' && to !== 'bank') {
    c.s.players[from].stats.rentPaid += amount;
    c.s.players[to].stats.rentReceived += amount;
  }
  log(c, { kind: 'money', msg: m, from: from === 'bank' ? undefined : from, to: to === 'bank' ? undefined : to, amount });
}

/** Charge a payment now, or open debt resolution when cash is short. */
function paidMsg(c: Ctx, debtor: number, creditor: Creditor, amount: number, why: Msg): Msg {
  return creditor === 'bank'
    ? msg('ev.paidBank', { name: nameOf(c, debtor), amount, why })
    : msg('ev.paid', { name: nameOf(c, debtor), to: nameOf(c, creditor), amount, why });
}

function charge(c: Ctx, debtor: number, creditor: Creditor, amount: number, why: Msg, then: Continuation, rent = false): void {
  if (amount <= 0) {
    proceed(c, then);
    return;
  }
  if (c.s.players[debtor].cash >= amount) {
    pay(c, debtor, creditor, amount, paidMsg(c, debtor, creditor, amount, why), rent);
    proceed(c, then);
    return;
  }
  log(c, { kind: 'info', msg: msg('ev.cantPay', { name: nameOf(c, debtor), amount }), seat: debtor, amount });
  c.s.phase = { kind: 'debt', debtor, creditor, amount, reason: trText(why), why, then, rent };
}

/** Saved games from before structured reasons only carry the Turkish text. */
const whyOf = (x: { reason: string; why?: Msg }): Msg => x.why ?? msg('why.raw', { text: x.reason });

function proceed(c: Ctx, then: Continuation): void {
  if (c.s.status !== 'playing') return;
  if (then.kind === 'afterMove') afterMove(c);
  else if (then.kind === 'payments') settlePayments(c, then.payments, whyOf(then));
  else if (then.kind === 'resume') c.s.phase = then.phase;
  else {
    const seat = c.s.turn.seat;
    leaveJail(c, seat);
    move(c, seat, then.dice[0] + then.dice[1], { dice: then.dice });
  }
}

function afterMove(c: Ctx): void {
  const p = c.s.players[c.s.turn.seat];
  c.s.phase = { kind: 'postRoll', canRollAgain: c.s.turn.doubles > 0 && !p.inJail && !p.bankrupt };
}

// ——— movement ———

function sendToJail(c: Ctx, seat: number): void {
  const p = c.s.players[seat];
  const from = p.position;
  p.position = JAIL_TILE;
  p.inJail = true;
  p.jailTurns = 0;
  if (seat === c.s.turn.seat) c.s.turn.doubles = 0;
  log(c, { kind: 'jail', msg: msg('ev.jail', { name: p.name }), seat, from, to: JAIL_TILE, path: 'jump' });
}

function leaveJail(c: Ctx, seat: number): void {
  const p = c.s.players[seat];
  p.inJail = false;
  p.jailTurns = 0;
}

function passGo(c: Ctx, seat: number): void {
  const p = c.s.players[seat];
  p.stats.passedGo += 1;
  pay(c, 'bank', seat, c.s.settings.goSalary, msg('ev.passGo', { name: p.name, amount: c.s.settings.goSalary }));
}

function move(c: Ctx, seat: number, steps: number, rent: RentContext): void {
  const p = c.s.players[seat];
  const from = p.position;
  const to = (from + steps) % BOARD_SIZE;
  p.position = to;
  log(c, { kind: 'move', msg: msg('ev.move', { name: p.name, tile: to }), seat, from, to, path: 'forward' });
  if (from + steps >= BOARD_SIZE) passGo(c, seat);
  landOn(c, seat, rent);
}

function moveTo(c: Ctx, seat: number, to: number, collectGo: boolean, rent: RentContext): void {
  const p = c.s.players[seat];
  const from = p.position;
  p.position = to;
  log(c, { kind: 'move', msg: msg('ev.moveTo', { name: p.name, tile: to }), seat, from, to, path: 'forward' });
  if (collectGo && to < from) passGo(c, seat);
  landOn(c, seat, rent);
}

function landOn(c: Ctx, seat: number, rent: RentContext): void {
  const p = c.s.players[seat];
  const t = tile(p.position);
  switch (t.kind) {
    case 'go':
    case 'jail':
    case 'parking':
      afterMove(c);
      return;
    case 'gotojail':
      sendToJail(c, seat);
      afterMove(c);
      return;
    case 'tax':
      charge(c, seat, 'bank', t.tax!, msg('why.tax', { tile: t.index }), { kind: 'afterMove' });
      return;
    case 'chance':
    case 'community':
      drawCard(c, seat, t.kind);
      return;
    default: {
      const pr = propOf(c.s, t.index);
      if (pr.owner === null) {
        c.s.phase = { kind: 'buy', tile: t.index };
        return;
      }
      if (pr.owner === seat || pr.mortgaged) {
        if (pr.mortgaged && pr.owner !== seat) log(c, { kind: 'info', msg: msg('ev.noRent', { tile: t.index }), seat, tile: t.index });
        afterMove(c);
        return;
      }
      let ctx = rent;
      if (t.kind === 'utility' && rent.utilityTen === -1) {
        const d = rollDice(c.rng);
        log(c, { kind: 'dice', msg: msg('ev.rentDice', { name: p.name, d1: d[0], d2: d[1] }), seat, dice: d });
        ctx = { ...rent, utilityTen: d[0] + d[1] };
      }
      const amount = calculateRent(c.s, t.index, ctx);
      charge(c, seat, pr.owner, amount, msg('why.rent', { tile: t.index }), { kind: 'afterMove' }, true);
    }
  }
}

// ——— cards ———

function drawCard(c: Ctx, seat: number, deck: DeckId): void {
  const pile = c.s.decks[deck];
  const id = pile.shift();
  if (!id) {
    afterMove(c);
    return;
  }
  const cd = card(id);
  const p = c.s.players[seat];
  log(c, { kind: 'card', msg: msg('ev.card', { name: p.name, deck, card: id, cardText: id }), seat, card: id });
  if (cd.effect.type === 'jailFree') p.jailCards.push(id);
  else pile.push(id);

  const e = cd.effect;
  const why = msg('why.card', { card: id });
  switch (e.type) {
    case 'money':
      if (e.amount >= 0) {
        pay(c, 'bank', seat, e.amount, msg('ev.bankMoney', { name: p.name, amount: e.amount }));
        afterMove(c);
      } else charge(c, seat, 'bank', -e.amount, why, { kind: 'afterMove' });
      return;
    case 'jailFree':
      afterMove(c);
      return;
    case 'jail':
      sendToJail(c, seat);
      afterMove(c);
      return;
    case 'moveTo':
      moveTo(c, seat, e.tile, e.passGo, { dice: c.s.turn.dice });
      return;
    case 'back': {
      const from = p.position;
      const to = (from - e.steps + BOARD_SIZE) % BOARD_SIZE;
      p.position = to;
      log(c, { kind: 'move', msg: msg('ev.back', { name: p.name, tile: to }), seat, from, to, path: 'back' });
      landOn(c, seat, { dice: c.s.turn.dice });
      return;
    }
    case 'nearest': {
      let to = p.position;
      do to = (to + 1) % BOARD_SIZE;
      while (tile(to).kind !== e.kind);
      moveTo(c, seat, to, true, e.kind === 'rail' ? { dice: c.s.turn.dice, railDouble: true } : { dice: c.s.turn.dice, utilityTen: -1 });
      return;
    }
    case 'repairs': {
      const { houses, hotels } = buildingCounts(c.s, seat);
      charge(c, seat, 'bank', houses * e.perHouse + hotels * e.perHotel, why, { kind: 'afterMove' });
      return;
    }
    case 'payEach': {
      // Two-player table: one creditor. With more seats the first unaffordable payment opens debt.
      const others = activeSeats(c.s).filter((x) => x !== seat);
      payEachFrom(c, seat, others, e.amount, why);
      return;
    }
    case 'collectEach': {
      const others = activeSeats(c.s).filter((x) => x !== seat);
      collectEachTo(c, seat, others, e.amount, why);
      return;
    }
  }
}

function settlePayments(c: Ctx, payments: { from: number; to: number; amount: number }[], why: Msg): void {
  const [payment, ...rest] = payments;
  if (!payment) { afterMove(c); return; }
  if (c.s.players[payment.from].bankrupt || c.s.players[payment.to].bankrupt) { settlePayments(c, rest, why); return; }
  charge(c, payment.from, payment.to, payment.amount, why, { kind: 'payments', payments: rest, reason: trText(why), why });
}
function payEachFrom(c: Ctx, seat: number, others: number[], amount: number, why: Msg): void {
  settlePayments(c, others.map(to => ({ from: seat, to, amount })), why);
}
function collectEachTo(c: Ctx, seat: number, others: number[], amount: number, why: Msg): void {
  settlePayments(c, others.map(from => ({ from, to: seat, amount })), why);
}

// ——— bankruptcy ———

function bankrupt(c: Ctx, seat: number, creditor: Creditor, why: Msg): void {
  const s = c.s;
  const p = s.players[seat];
  let proceeds = 0;
  for (const i of ownedBy(s, seat)) {
    const pr = propOf(s, i);
    if (pr.houses > 0) {
      proceeds += buildingRefund(i, pr.houses);
      if (pr.houses === 5) s.bank.hotels += 1;
      else s.bank.houses += pr.houses;
      pr.houses = 0;
    }
  }
  const cash = p.cash + proceeds;
  if (creditor === 'bank') {
    for (const i of ownedBy(s, seat)) s.props[String(i)] = { owner: null, mortgaged: false, houses: 0 };
    for (const id of p.jailCards) s.decks[card(id).deck].push(id);
  } else {
    const cr = s.players[creditor];
    cr.cash += cash;
    for (const i of ownedBy(s, seat)) propOf(s, i).owner = creditor;
    cr.jailCards.push(...p.jailCards);
  }
  p.cash = 0;
  p.jailCards = [];
  p.bankrupt = true;
  p.inJail = false;
  if (s.trade && (s.trade.from === seat || s.trade.to === seat)) s.trade = null;
  s.mortgageChoices = s.mortgageChoices.filter((m) => m.seat !== seat);
  log(c, { kind: 'bankrupt', msg: msg('ev.bankrupt', { name: p.name, why }), seat, amount: cash });
  const left = activeSeats(s);
  if (left.length <= 1) {
    s.status = 'over';
    s.winner = left[0] ?? null;
    s.endedAt = c.now;
    s.phase = { kind: 'over' };
    if (s.winner !== null) log(c, { kind: 'win', msg: msg('ev.win', { name: s.players[s.winner].name }), seat: s.winner });
    return;
  }
  if (s.turn.seat === seat) endTurn(c);
  else if (s.phase.kind === 'debt' && s.phase.debtor === seat) proceed(c, s.phase.then);
  else if (s.phase.kind === 'auction') {
    if (!s.phase.passed.includes(seat)) s.phase.passed.push(seat);
    if (s.phase.highBidder === seat) { s.phase.highBidder = null; s.phase.high = 0; }
    settleAuction(c);
  }
}

// ——— turns ———

function endTurn(c: Ctx): void {
  const s = c.s;
  const n = s.players.length;
  let next = s.turn.seat;
  for (let k = 0; k < n; k++) {
    next = (next + 1) % n;
    if (!s.players[next].bankrupt) break;
  }
  s.turn = { seat: next, number: s.turn.number + 1, doubles: 0, dice: null };
  s.phase = { kind: 'awaitRoll' };
  log(c, { kind: 'turn', msg: msg('ev.turn', { name: s.players[next].name }), seat: next });
}

// ——— trades ———

function emptySide(t: TradeSide): boolean {
  return t.cash <= 0 && t.props.length === 0 && t.jailCards.length === 0;
}

function normSide(raw: unknown): TradeSide {
  const r = (raw ?? {}) as Partial<TradeSide>;
  const cash = Math.floor(Number(r.cash ?? 0));
  const props = Array.isArray(r.props) ? [...new Set(r.props.map(Number))] : [];
  const jailCards = Array.isArray(r.jailCards) ? [...new Set(r.jailCards.map(String))] : [];
  if (!Number.isFinite(cash) || cash < 0 || cash > 1_000_000) fail('trade', 'rule.cashAmount');
  if (props.length > 28 || jailCards.length > 2) fail('trade', 'rule.offer');
  return { cash, props, jailCards };
}

function validateSide(s: GameState, seat: number, side: TradeSide): void {
  if (s.players[seat].cash < side.cash) fail('trade', 'rule.offerCash', { name: s.players[seat].name });
  for (const i of side.props) {
    if (!OWNABLE.includes(i)) fail('trade', 'rule.property');
    const pr = propOf(s, i);
    if (pr.owner !== seat) fail('trade', 'rule.notOwnedAnymore', { tile: i, name: s.players[seat].name });
    if (tile(i).kind === 'street' && groupBuildings(s, groupOf(i)) > 0)
      fail('trade', 'rule.groupBuilt', { tile: i });
  }
  for (const id of side.jailCards) if (!s.players[seat].jailCards.includes(id)) fail('trade', 'rule.jailCardGone');
}

function executeTrade(c: Ctx, t: TradeOffer): void {
  const s = c.s;
  const a = s.players[t.from];
  const b = s.players[t.to];
  validateSide(s, t.from, t.give);
  validateSide(s, t.to, t.get);
  // Interest on mortgaged property received is due immediately (10 %).
  const interestA = t.get.props.filter((i) => propOf(s, i).mortgaged).reduce((n, i) => n + interestOnly(i), 0);
  const interestB = t.give.props.filter((i) => propOf(s, i).mortgaged).reduce((n, i) => n + interestOnly(i), 0);
  if (a.cash - t.give.cash + t.get.cash < interestA) fail('trade', 'rule.interest', { name: a.name });
  if (b.cash - t.get.cash + t.give.cash < interestB) fail('trade', 'rule.interest', { name: b.name });

  a.cash += t.get.cash - t.give.cash;
  b.cash += t.give.cash - t.get.cash;
  const moveProps = (list: number[], to: number) => {
    for (const i of list) {
      const pr = propOf(s, i);
      pr.owner = to;
      s.mortgageChoices = s.mortgageChoices.filter((m) => m.tile !== i);
      if (pr.mortgaged) s.mortgageChoices.push({ seat: to, tile: i });
    }
  };
  moveProps(t.give.props, t.to);
  moveProps(t.get.props, t.from);
  const moveCards = (ids: string[], from: PlayerState, to: PlayerState) => {
    for (const id of ids) {
      from.jailCards = from.jailCards.filter((x) => x !== id);
      to.jailCards.push(id);
    }
  };
  moveCards(t.give.jailCards, a, b);
  moveCards(t.get.jailCards, b, a);
  a.stats.trades += 1;
  b.stats.trades += 1;
  log(c, { kind: 'trade', msg: msg('ev.trade', { a: a.name, b: b.name, give: t.give, get: t.get }), seat: t.to });
  if (interestA > 0) pay(c, t.from, 'bank', interestA, msg('ev.interest', { name: a.name, amount: interestA }));
  if (interestB > 0) pay(c, t.to, 'bank', interestB, msg('ev.interest', { name: b.name, amount: interestB }));
}

export { describeSide };

// ——— building auction helpers ———

function buildingCandidates(s: GameState, seat: number, building: 'house' | 'hotel'): number[] {
  return ownedBy(s, seat).filter((i) => {
    if (tile(i).kind !== 'street') return false;
    const h = propOf(s, i).houses;
    if (building === 'house' ? h >= 4 : h !== 4) return false;
    return checkBuild(s, seat, i, { ignoreCash: true, ignoreStock: true }).ok;
  });
}

function placeBuilding(c: Ctx, seat: number, i: number, price: number): void {
  const s = c.s;
  const pr = propOf(s, i);
  const p = s.players[seat];
  if (pr.houses === 4) {
    s.bank.hotels -= 1;
    s.bank.houses += 4;
    pr.houses = 5;
  } else {
    s.bank.houses -= 1;
    pr.houses += 1;
  }
  p.cash -= price;
  p.stats.built += 1;
  log(c, { kind: 'build', msg: pr.houses === 5 ? msg('ev.buildHotel', { name: p.name, tile: i, price }) : msg('ev.buildHouse', { name: p.name, tile: i, n: pr.houses, price }), seat, tile: i, amount: price });
}

// ——— the reducer ———

const MANAGE_PHASES = new Set<Phase['kind']>(['awaitRoll', 'postRoll', 'buy', 'auction', 'debt']);
const BUILD_PHASES = new Set<Phase['kind']>(['awaitRoll', 'postRoll']);
const TRADE_ACCEPT_PHASES = new Set<Phase['kind']>(['awaitRoll', 'postRoll', 'debt']);

export function applyAction(state: GameState, seat: number, action: Action, rng: Rng, now: number): GameState {
  if (!Number.isInteger(seat) || !state.players[seat] || state.players[seat].joined === false) fail('seat', 'rule.seat');
  const c: Ctx = { s: clone(state), rng, now };
  const s = c.s;
  const me = s.players[seat];
  const myTurn = s.turn.seat === seat;
  const ph = s.phase;

  const needPlaying = () => {
    if (s.status !== 'playing') fail('status', s.status === 'over' ? 'rule.over' : 'rule.notStarted');
    if (me.bankrupt) fail('bankrupt', 'rule.bankrupt');
  };
  const needTurn = () => {
    needPlaying();
    if (!myTurn) fail('turn', 'rule.turn');
  };
  const needManage = (set: Set<Phase['kind']>) => {
    needPlaying();
    if (!set.has(ph.kind)) fail('phase', 'rule.phase');
  };

  switch (action.type) {
    case 'CONFIGURE_LOBBY': return configureLobby(state, seat, action.slots, now);
    case 'SET_READY': {
      if (s.status !== 'lobby') fail('status', 'rule.inPlay');
      me.ready = !!action.ready;
      log(c, { kind: 'info', msg: msg(me.ready ? 'ev.ready' : 'ev.notReady', { name: me.name }), seat });
      break;
    }
    case 'START': {
      if (s.status !== 'lobby') fail('status', 'rule.started');
      if (seat !== 0) fail('host', 'rule.hostStart');
      if (s.players.length < 2 || s.players.length < s.settings.maxPlayers || s.players.some(p => p.joined === false)) fail('players', 'rule.waitHumans');
      if (!s.players.every((p) => p.ready)) fail('ready', 'rule.allReady');
      // Highest opening roll starts; ties roll again.
      let starter = 0;
      for (let round = 0; round < 20; round++) {
        const rolls = s.players.map((p) => {
          const d = rollDice(rng);
          log(c, { kind: 'dice', msg: msg('ev.startDice', { name: p.name, d1: d[0], d2: d[1] }), seat: p.seat, dice: d });
          return d[0] + d[1];
        });
        const top = Math.max(...rolls);
        if (rolls.filter((r) => r === top).length === 1) {
          starter = rolls.indexOf(top);
          break;
        }
        log(c, { kind: 'info', msg: msg('ev.tie') });
      }
      s.decks = { chance: shuffle(s.decks.chance, rng), community: shuffle(s.decks.community, rng) };
      s.status = 'playing';
      s.startedAt = now;
      s.turn = { seat: starter, number: 1, doubles: 0, dice: null };
      s.phase = { kind: 'awaitRoll' };
      log(c, { kind: 'turn', msg: msg('ev.started', { name: s.players[starter].name }), seat: starter });
      break;
    }
    case 'ROLL': {
      needTurn();
      if (s.mortgageChoices.some((m) => m.seat === seat)) fail('choice', 'rule.choiceFirst');
      const again = ph.kind === 'postRoll' && ph.canRollAgain;
      if (ph.kind !== 'awaitRoll' && !again) fail('phase', 'rule.noRoll');
      const d = rollDice(rng);
      s.turn.dice = d;
      const isDouble = d[0] === d[1];
      log(c, { kind: 'dice', msg: msg(isDouble ? 'ev.rollDouble' : 'ev.roll', { name: me.name, d1: d[0], d2: d[1] }), seat, dice: d });
      if (me.inJail) {
        if (isDouble) {
          leaveJail(c, seat);
          s.turn.doubles = 0; // escaping with doubles does not grant another roll
          log(c, { kind: 'jail', msg: msg('ev.jailDouble', { name: me.name }), seat });
          move(c, seat, d[0] + d[1], { dice: d });
        } else {
          me.jailTurns += 1;
          if (me.jailTurns >= 3) {
            log(c, { kind: 'jail', msg: msg('ev.jailThird', { name: me.name, fine: s.settings.jailFine }), seat });
            charge(c, seat, 'bank', s.settings.jailFine, msg('why.jailFine'), { kind: 'jailMove', dice: d });
          } else {
            log(c, { kind: 'jail', msg: msg('ev.jailStay', { name: me.name, n: me.jailTurns }), seat });
            s.phase = { kind: 'postRoll', canRollAgain: false };
          }
        }
        break;
      }
      if (isDouble) {
        s.turn.doubles += 1;
        if (s.turn.doubles >= 3) {
          sendToJail(c, seat);
          s.phase = { kind: 'postRoll', canRollAgain: false };
          break;
        }
      } else s.turn.doubles = 0;
      move(c, seat, d[0] + d[1], { dice: d });
      break;
    }
    case 'PAY_JAIL': {
      needTurn();
      if (ph.kind !== 'awaitRoll' || !me.inJail) fail('phase', 'rule.noFine');
      if (me.cash < s.settings.jailFine) fail('cash', 'rule.cash');
      pay(c, seat, 'bank', s.settings.jailFine, msg('ev.jailFine', { name: me.name, fine: s.settings.jailFine }));
      leaveJail(c, seat);
      break;
    }
    case 'USE_JAIL_CARD': {
      needTurn();
      if (ph.kind !== 'awaitRoll' || !me.inJail) fail('phase', 'rule.noCardNow');
      const id = me.jailCards.shift();
      if (!id) fail('card', 'rule.noJailCard');
      s.decks[card(id).deck].push(id);
      leaveJail(c, seat);
      log(c, { kind: 'jail', msg: msg('ev.jailCard', { name: me.name }), seat, card: id });
      break;
    }
    case 'BUY': {
      needTurn();
      if (ph.kind !== 'buy') fail('phase', 'rule.nothingToBuy');
      const t = tile(ph.tile);
      if (me.cash < t.price!) fail('cash', 'rule.buyCash');
      me.cash -= t.price!;
      propOf(s, ph.tile).owner = seat;
      me.stats.bought += 1;
      log(c, { kind: 'buy', msg: msg('ev.buy', { name: me.name, tile: ph.tile, price: t.price! }), seat, tile: ph.tile, amount: t.price });
      afterMove(c);
      break;
    }
    case 'DECLINE': {
      needTurn();
      if (ph.kind !== 'buy') fail('phase', 'rule.nothingToBuy');
      log(c, { kind: 'auction', msg: msg('ev.auction', { tile: ph.tile }), tile: ph.tile });
      s.phase = { kind: 'auction', lot: { type: 'property', tile: ph.tile }, high: 0, highBidder: null, passed: [], targets: {}, minBid: 1, then: { kind: 'afterMove' }, endsAt: now + AUCTION_OPEN_MS };
      break;
    }
    case 'BID': {
      needPlaying();
      if (ph.kind !== 'auction') fail('phase', 'rule.noAuction');
      if (ph.passed.includes(seat)) fail('passed', 'rule.passed');
      const amount = Math.floor(Number(action.amount));
      const min = Math.max(ph.minBid, ph.high + 1);
      if (!Number.isFinite(amount) || amount < min) fail('bid', 'rule.minBid', { min });
      if (amount > me.cash) fail('cash', 'rule.bidCash');
      if (ph.lot.type === 'building') {
        const target = Number(action.target ?? ph.targets[String(seat)]);
        if (!buildingCandidates(s, seat, ph.lot.building).includes(target)) fail('target', 'rule.target');
        ph.targets[String(seat)] = target;
      }
      ph.high = amount;
      ph.highBidder = seat;
      if (ph.endsAt !== undefined) ph.endsAt = Math.max(ph.endsAt, now + AUCTION_BID_MS);
      log(c, { kind: 'auction', msg: msg('ev.bid', { name: me.name, amount }), seat, amount });
      settleAuction(c);
      break;
    }
    case 'PASS_AUCTION': {
      needPlaying();
      if (ph.kind !== 'auction') fail('phase', 'rule.noAuction');
      if (ph.passed.includes(seat)) fail('passed', 'rule.alreadyPassed');
      if (ph.highBidder === seat) fail('high', 'rule.highBidder');
      ph.passed.push(seat);
      log(c, { kind: 'auction', msg: msg('ev.pass', { name: me.name }), seat });
      settleAuction(c);
      break;
    }
    case 'BUILD': {
      needManage(BUILD_PHASES);
      const i = Number(action.tile);
      const chk = checkBuild(s, seat, i);
      if (!chk.ok) failCheck('build', chk);
      const building = propOf(s, i).houses === 4 ? 'hotel' : 'house';
      const stock = building === 'house' ? s.bank.houses : s.bank.hotels;
      const rivals = activeSeats(s).filter((x) => x !== seat && buildingCandidates(s, x, building).length > 0 && s.players[x].cash >= tile(i).houseCost!);
      if (stock <= rivals.length) {
        // Scarce stock and another player could build too: the bank auctions the building.
        log(c, { kind: 'auction', msg: msg(building === 'house' ? 'ev.lastHouse' : 'ev.lastHotel'), seat });
        s.phase = {
          kind: 'auction',
          lot: { type: 'building', building },
          high: 0,
          highBidder: null,
          passed: [],
          targets: { [String(seat)]: i },
          minBid: tile(i).houseCost!,
          then: { kind: 'resume', phase: ph },
          endsAt: now + AUCTION_OPEN_MS,
        };
        break;
      }
      placeBuilding(c, seat, i, tile(i).houseCost!);
      break;
    }
    case 'SELL_BUILDING': {
      needManage(MANAGE_PHASES);
      const i = Number(action.tile);
      const chk = checkSellBuilding(s, seat, i);
      if (!chk.ok) failCheck('sell', chk);
      const pr = propOf(s, i);
      const refund = tile(i).houseCost! / 2;
      if (pr.houses === 5) {
        s.bank.hotels += 1;
        s.bank.houses -= 4;
        pr.houses = 4;
      } else {
        s.bank.houses += 1;
        pr.houses -= 1;
      }
      me.cash += refund;
      log(c, { kind: 'sell', msg: msg('ev.sell', { name: me.name, tile: i, amount: refund }), seat, tile: i, amount: refund });
      break;
    }
    case 'SELL_ALL_BUILDINGS': {
      needManage(MANAGE_PHASES);
      const g = action.group;
      const members = GROUP_TILES[g];
      if (!members || tile(members[0]).kind !== 'street') fail('group', 'rule.group');
      if (members.some((i) => propOf(s, i).owner !== seat)) fail('group', 'rule.groupNotYours');
      let refund = 0;
      for (const i of members) {
        const pr = propOf(s, i);
        if (pr.houses === 0) continue;
        refund += buildingRefund(i, pr.houses);
        if (pr.houses === 5) s.bank.hotels += 1;
        else s.bank.houses += pr.houses;
        pr.houses = 0;
      }
      if (refund === 0) fail('group', 'rule.groupEmpty');
      me.cash += refund;
      log(c, { kind: 'sell', msg: msg('ev.sellGroup', { name: me.name, amount: refund }), seat, amount: refund });
      break;
    }
    case 'MORTGAGE': {
      needManage(MANAGE_PHASES);
      const i = Number(action.tile);
      const chk = checkMortgage(s, seat, i);
      if (!chk.ok) failCheck('mortgage', chk);
      propOf(s, i).mortgaged = true;
      me.cash += mortgageValue(i);
      log(c, { kind: 'mortgage', msg: msg('ev.mortgage', { name: me.name, tile: i, amount: mortgageValue(i) }), seat, tile: i, amount: mortgageValue(i) });
      break;
    }
    case 'UNMORTGAGE': {
      needManage(BUILD_PHASES);
      const i = Number(action.tile);
      const chk = checkUnmortgage(s, seat, i);
      if (!chk.ok) failCheck('mortgage', chk);
      propOf(s, i).mortgaged = false;
      me.cash -= unmortgageCost(i);
      s.mortgageChoices = s.mortgageChoices.filter((m) => m.tile !== i);
      log(c, { kind: 'mortgage', msg: msg('ev.unmortgage', { name: me.name, tile: i, amount: unmortgageCost(i) }), seat, tile: i, amount: unmortgageCost(i) });
      break;
    }
    case 'MORTGAGE_CHOICE': {
      needPlaying();
      const i = Number(action.tile);
      if (!s.mortgageChoices.some((m) => m.seat === seat && m.tile === i)) fail('choice', 'rule.noChoice');
      if (propOf(s, i).owner !== seat || !propOf(s, i).mortgaged) {
        s.mortgageChoices = s.mortgageChoices.filter((m) => m.tile !== i);
        break;
      }
      if (action.lift) {
        // The 10 % was paid when the property changed hands; lifting now costs the principal only.
        const cost = mortgageValue(i);
        if (me.cash < cost) fail('cash', 'rule.unmortgageCash');
        // A standing auction bid is committed money.
        if (ph.kind === 'auction' && ph.highBidder === seat && me.cash - cost < ph.high) fail('cash', 'rule.reserveBid');
        me.cash -= cost;
        propOf(s, i).mortgaged = false;
        log(c, { kind: 'mortgage', msg: msg('ev.unmortgageTaken', { name: me.name, tile: i, amount: cost }), seat, tile: i, amount: cost });
      } else log(c, { kind: 'mortgage', msg: msg('ev.keepMortgage', { name: me.name, tile: i }), seat, tile: i });
      s.mortgageChoices = s.mortgageChoices.filter((m) => !(m.seat === seat && m.tile === i));
      break;
    }
    case 'PAY_DEBT': {
      needPlaying();
      if (ph.kind !== 'debt' || ph.debtor !== seat) fail('phase', 'rule.noDebt');
      if (me.cash < ph.amount) fail('cash', 'rule.debtCash', { need: ph.amount - me.cash });
      pay(c, seat, ph.creditor, ph.amount, paidMsg(c, seat, ph.creditor, ph.amount, whyOf(ph)), !!ph.rent);
      proceed(c, ph.then);
      break;
    }
    case 'BANKRUPT': {
      needPlaying();
      if (ph.kind !== 'debt' || ph.debtor !== seat) fail('phase', 'rule.noDebtBankrupt');
      if (liquidationValue(s, seat) >= ph.amount) fail('liquid', 'rule.canPay');
      bankrupt(c, seat, ph.creditor, whyOf(ph));
      break;
    }
    case 'RESIGN': {
      needPlaying();
      log(c, { kind: 'info', msg: msg('ev.resign', { name: me.name }), seat });
      bankrupt(c, seat, 'bank', msg('why.resign'));
      break;
    }
    case 'END_TURN': {
      needTurn();
      if (ph.kind !== 'postRoll') fail('phase', 'rule.pending');
      if (ph.canRollAgain) fail('again', 'rule.rollAgain');
      if (s.mortgageChoices.some((m) => m.seat === seat)) fail('choice', 'rule.choiceFirst');
      endTurn(c);
      break;
    }
    case 'PROPOSE_TRADE': {
      needPlaying();
      const to = Number(action.to);
      if (!s.players[to] || to === seat || s.players[to].bankrupt) fail('trade', 'rule.partner');
      const give = normSide(action.give);
      const get = normSide(action.get);
      if (emptySide(give) && emptySide(get)) fail('trade', 'rule.emptyOffer');
      validateSide(s, seat, give);
      validateSide(s, to, get);
      let id = `t${s.seq + 1}`;
      let rev = 1;
      if (s.trade) {
        if (action.counterOf && action.counterOf === s.trade.id && s.trade.to === seat) {
          id = s.trade.id;
          rev = s.trade.rev + 1;
        } else if (s.trade.from !== seat) fail('trade', 'rule.answerFirst');
      }
      s.trade = { id, rev, from: seat, to, give, get, createdAt: now };
      log(c, { kind: 'trade', msg: msg(rev > 1 ? 'ev.counter' : 'ev.offer', { name: me.name, give, get }), seat });
      break;
    }
    case 'ACCEPT_TRADE': {
      needPlaying();
      const t = s.trade;
      if (!t || t.id !== action.id || t.rev !== action.rev) fail('stale', 'rule.stale');
      if (t.to !== seat) fail('trade', 'rule.notYourOffer');
      if (!TRADE_ACCEPT_PHASES.has(ph.kind)) fail('phase', 'rule.tradeLater');
      executeTrade(c, t);
      s.trade = null;
      break;
    }
    case 'REJECT_TRADE': {
      needPlaying();
      if (!s.trade || s.trade.id !== action.id || s.trade.to !== seat) fail('trade', 'rule.noOffer');
      log(c, { kind: 'trade', msg: msg('ev.reject', { name: me.name }), seat });
      s.trade = null;
      break;
    }
    case 'CANCEL_TRADE': {
      needPlaying();
      if (!s.trade || s.trade.id !== action.id || s.trade.from !== seat) fail('trade', 'rule.noOwnOffer');
      log(c, { kind: 'trade', msg: msg('ev.withdraw', { name: me.name }), seat });
      s.trade = null;
      break;
    }
    default:
      fail('action', 'rule.unknown');
  }
  return s;
}

function settleAuction(c: Ctx): void {
  const s = c.s;
  const ph = s.phase;
  if (ph.kind !== 'auction') return;
  const active = activeSeats(s).filter((x) => !ph.passed.includes(x));
  const done = active.length === 0 || (active.length === 1 && ph.highBidder === active[0]);
  if (!done) return;
  if (ph.highBidder === null) {
    log(c, { kind: 'auction', msg: msg('ev.noBids') });
  } else if (s.players[ph.highBidder].cash < ph.high) {
    log(c, { kind: 'auction', msg: msg('ev.bidderBroke', { name: s.players[ph.highBidder].name }) });
  } else if (ph.lot.type === 'property') {
    const w = s.players[ph.highBidder];
    w.cash -= ph.high;
    propOf(s, ph.lot.tile).owner = w.seat;
    w.stats.bought += 1;
    log(c, { kind: 'buy', msg: msg('ev.auctionWon', { name: w.name, high: ph.high, tile: ph.lot.tile }), seat: w.seat, tile: ph.lot.tile, amount: ph.high });
  } else {
    const target = ph.targets[String(ph.highBidder)];
    const stockOk = ph.lot.building === 'house' ? s.bank.houses > 0 : s.bank.hotels > 0;
    if (target !== undefined && stockOk && buildingCandidates(s, ph.highBidder, ph.lot.building).includes(target)) placeBuilding(c, ph.highBidder, target, ph.high);
    else log(c, { kind: 'auction', msg: msg('ev.auctionVoid') });
  }
  proceed(c, ph.then);
}

/**
 * The server's auction clock: once `endsAt` has passed, everyone still in except the high bidder
 * withdraws and the auction settles by the usual rules. Returns null when nothing is due
 * (no auction, no clock on an old save, or time left).
 */
export function expireAuction(state: GameState, now: number): GameState | null {
  const ph = state.phase;
  if (state.status !== 'playing' || ph.kind !== 'auction' || ph.endsAt === undefined || now < ph.endsAt) return null;
  const c: Ctx = { s: clone(state), rng: { int: () => 0 }, now };
  const p = c.s.phase as Extract<Phase, { kind: 'auction' }>;
  for (const seat of activeSeats(c.s)) if (seat !== p.highBidder && !p.passed.includes(seat)) p.passed.push(seat);
  log(c, { kind: 'auction', msg: p.highBidder === null ? msg('ev.timeUp') : msg('ev.hammer', { name: c.s.players[p.highBidder].name }) });
  settleAuction(c);
  return c.s;
}

/** Would `action` be accepted right now? (client-side button state; the server decides for real). */
export function canDo(state: GameState, seat: number, action: Action): boolean {
  try {
    applyAction(state, seat, action, { int: () => 0 }, 0);
    return true;
  } catch {
    return false;
  }
}

/** Remember an applied command id inside the snapshot (duplicate requests become no-ops). */
export function rememberCommand(s: GameState, id: string): void {
  s.recent.push(id);
  if (s.recent.length > RECENT_LIMIT) s.recent.splice(0, s.recent.length - RECENT_LIMIT);
}

export function errorMessage(e: unknown): string {
  return e instanceof RuleError ? e.message : trText(msg('rule.unexpected'));
}

/** The structured form of a rule error (for clients that show it in their own language). */
export function errorMsg(e: unknown): Msg {
  return e instanceof RuleError && e.msg ? e.msg : msg('rule.unexpected');
}

export { RuleError };

