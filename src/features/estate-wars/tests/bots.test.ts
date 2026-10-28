import { describe, expect, it } from 'vitest';
import { applyAction, canDo, card, deckCards, GROUP_TILES, toPublicView, type BotDifficulty, type GameState } from '../engine';
import { planBotAction, seededRng, DICE_SUMS } from '../engine/bot';
import { reserve, propertyValue } from '../engine/bot/evaluator';
import { botActors, recordBotProgress } from '../server/botRunner';
import { at, own, scripted, started, NOW } from './helpers';
const levels: BotDifficulty[] = ['very_easy', 'easy', 'medium', 'hard'];
function bot(level: BotDifficulty = 'hard'): GameState {
  const s = started(); s.players[0].kind = 'bot'; s.players[0].difficulty = level;
  return s;
}
const plan = (s: GameState, seat = 0, seed = 42) => planBotAction(s, seat, seededRng(seed));

describe('pure lawful bot planning', () => {
  it('does not mutate state or use secret card order', () => {
    const s = bot(); s.phase = { kind: 'buy', tile: 1 }; at(s, 0, 1);
    const before = JSON.stringify(s), first = plan(s);
    const other = structuredClone(s); other.decks.chance.reverse(); other.decks.community.reverse();
    expect(plan(other)).toEqual(first); expect(JSON.stringify(s)).toBe(before);
    expect(toPublicView(s)).not.toHaveProperty('botProgress');
  });
  it('does not act for a human or during another ordinary turn', () => {
    const s = bot(); expect(plan(s, 1)).toBeNull(); s.turn.seat = 1; expect(plan(s)).toBeNull();
  });
  it('rolls through applyAction rather than inventing a dice result', () => {
    const s = bot('very_easy'), action = plan(s)!;
    expect(action).toEqual({ type: 'ROLL' });
    expect(applyAction(s, 0, action, scripted([2, 5]), NOW).turn.dice).toEqual([2, 5]);
  });
  it.each(levels)('%s never purchases without cash and can withdraw from auction', level => {
    const s = bot(level); s.phase = { kind: 'buy', tile: 39 }; s.players[0].cash = 0;
    expect(plan(s)).toEqual({ type: 'DECLINE' });
    s.phase = { kind: 'auction', lot: { type: 'property', tile: 39 }, high: 300, highBidder: 1, minBid: 1, passed: [], targets: {}, then: { kind: 'afterMove' } };
    expect(plan(s)).toEqual({ type: 'PASS_AUCTION' });
  });
  it('bids lawfully but never raises its own high bid', () => {
    const s = bot(); s.phase = { kind: 'auction', lot: { type: 'property', tile: 1 }, high: 5, highBidder: 1, minBid: 1, passed: [], targets: {}, then: { kind: 'afterMove' } };
    const action = plan(s)!; expect(action.type).toBe('BID'); expect(canDo(s, 0, action)).toBe(true);
    s.phase.highBidder = 0; expect(plan(s)).toBeNull();
  });
  it.each(levels)('%s pays rescuable debts instead of declaring bankruptcy', level => {
    let s = own(bot(level), 0, [1, 3]); s.players[0].cash = 0;
    s.phase = { kind: 'debt', debtor: 0, creditor: 1, amount: 50, reason: 'rent', then: { kind: 'afterMove' } };
    for (let k = 0; k < 5 && s.phase.kind === 'debt'; k++) {
      const action = plan(s)!; expect(action).not.toBeNull(); expect(action.type).not.toBe('BANKRUPT');
      expect(canDo(s, 0, action)).toBe(true); s = applyAction(s, 0, action, scripted([]), NOW);
    }
    expect(s.phase.kind).toBe('postRoll'); expect(s.players[0].bankrupt).toBe(false);
  });
  it('sells a hotel group when individual downgrades are blocked by stock', () => {
    const s = own(bot(), 0, [1, 3], 5); s.bank.houses = 0; s.players[0].cash = 0;
    s.phase = { kind: 'debt', debtor: 0, creditor: 1, amount: 100, reason: 'rent', then: { kind: 'afterMove' } };
    expect(plan(s)?.type).toBe('SELL_ALL_BUILDINGS');
  });
  it('weighs leaving jail with odd sums reachable, not only doubles', () => {
    // A hotel on an odd-sum target from jail (19 = +9): staying (doubles only) is safe, leaving is not.
    const s = own(bot('medium'), 1, [19], 5); s.players[0].inJail = true; s.players[0].position = 10; s.players[0].cash = 2000;
    expect(plan(s)?.type).toBe('ROLL');
  });
  it('declares unavoidable bankruptcy and selects an escape method in early jail', () => {
    const s = bot(); s.players[0].cash = 0; s.phase = { kind: 'debt', debtor: 0, creditor: 1, amount: 500, reason: 'rent', then: { kind: 'afterMove' } };
    expect(plan(s)).toEqual({ type: 'BANKRUPT' });
    const jail = bot(); jail.players[0].inJail = true; jail.players[0].position = 10;
    expect(plan(jail)?.type).toBe('PAY_JAIL');
    jail.players[0].jailCards = [deckCards('chance').find(id => card(id).effect.type === 'jailFree')!];
    expect(plan(jail)?.type).toBe('USE_JAIL_CARD');
  });
  it('invests in a monopoly, using the real balanced-building/stock checks', () => {
    const s = own(bot(), 0, GROUP_TILES.orange); s.phase = { kind: 'postRoll', canRollAgain: false };
    const action = plan(s)!; expect(action.type).toBe('BUILD'); expect(canDo(s, 0, action)).toBe(true);
  });
  it('rejects a bad trade and accepts a gift, including revision validation', () => {
    const s = own(bot(), 0, [1]);
    s.trade = { id: 'offer', rev: 2, from: 1, to: 0, give: { cash: 0, props: [], jailCards: [] }, get: { cash: 0, props: [1], jailCards: [] }, createdAt: NOW };
    expect(plan(s)).toEqual({ type: 'REJECT_TRADE', id: 'offer' });
    s.trade.give.cash = 500; s.trade.get.props = [];
    expect(plan(s)).toEqual({ type: 'ACCEPT_TRADE', id: 'offer', rev: 2 });
  });
  it('responds to a trade during human debt and accepts a rescuing gift before bankruptcy', () => {
    const s = bot(); s.turn.seat = 1;
    s.phase = { kind: 'debt', debtor: 1, creditor: 'bank', amount: 100, reason: 'tax', then: { kind: 'afterMove' } };
    s.trade = { id: 'help', rev: 1, from: 1, to: 0, give: { cash: 500, props: [], jailCards: [] }, get: { cash: 0, props: [], jailCards: [] }, createdAt: NOW };
    expect(botActors(s)).toContain(0); expect(plan(s)?.type).toBe('ACCEPT_TRADE');
    s.phase.debtor = 0; s.players[0].cash = 0;
    expect(plan(s)?.type).toBe('ACCEPT_TRADE');
  });
  it('proposes a useful trade once per turn, remembers offers and cannot accept its own', () => {
    const s = own(own(bot(), 0, [1]), 1, [3]);
    const action = plan(s)!; expect(action.type).toBe('PROPOSE_TRADE');
    const after = applyAction(s, 0, action, scripted([]), NOW); recordBotProgress(s, after, 0, action, NOW);
    after.trade = null;
    expect(plan(after)?.type).not.toBe('PROPOSE_TRADE');
    expect(toPublicView(after)).not.toHaveProperty('botProgress');
  });
  it('finishes an auction with multiple bots without self-bidding loops', () => {
    let s = bot(); s.players[1].kind = 'bot'; s.players[1].difficulty = 'medium';
    s.phase = { kind: 'auction', lot: { type: 'property', tile: 1 }, high: 0, highBidder: null, minBid: 1, passed: [], targets: {}, then: { kind: 'afterMove' } };
    for (let k = 0; k < 100 && s.phase.kind === 'auction'; k++) {
      const seat = botActors(s).find(seat => !!plan(s, seat)); expect(seat).toBeDefined();
      const action = plan(s, seat!)!; const next = applyAction(s, seat!, action, scripted([]), NOW); recordBotProgress(s, next, seat!, action, NOW); s = next;
    }
    expect(s.phase.kind).toBe('postRoll'); expect(s.props['1'].owner).not.toBeNull();
  });
});

describe('measurable policy differences', () => {
  it('uses actual two-dice odds, not uniform sums', () => {
    expect(DICE_SUMS.reduce((n, d) => n + d.probability, 0)).toBeCloseTo(1);
    expect(DICE_SUMS.find(d => d.sum === 7)!.probability).toBe(6 / 36);
    expect(DICE_SUMS[0].probability).toBe(1 / 36);
  });
  it('has progressively stronger reserves, monopoly valuation and distinct seeded purchase profiles', () => {
    const reserves = levels.map(level => reserve(bot(level), 0));
    expect(reserves).toEqual([0, 60, 150, 180]);
    const rates = levels.map(level => {
      const s = bot(level); own(s, 0, [1]); s.phase = { kind: 'buy', tile: 3 }; s.players[0].cash = 160;
      return Array.from({ length: 100 }, (_, seed) => plan(s, 0, seed)?.type).filter(type => type === 'BUY').length;
    });
    expect(new Set(rates).size).toBeGreaterThanOrEqual(3);
    const s = own(bot(), 0, [1]); const complete = propertyValue(s, 0, 3); s.props['1'].owner = null;
    expect(complete).toBeGreaterThan(propertyValue(s, 0, 3));
  });
  it('buys an affordable first street in a two-player game instead of sending it to auction', () => {
    // Live report: medium bots declined ~80 % of offers with one opponent, then won the auction for ₺11.
    for (const [level, min] of [['medium', 85], ['hard', 100]] as const) {
      const s = bot(level); s.phase = { kind: 'buy', tile: 18 }; at(s, 0, 18);
      const buys = Array.from({ length: 100 }, (_, seed) => plan(s, 0, seed)?.type).filter(type => type === 'BUY').length;
      expect(buys).toBeGreaterThanOrEqual(min);
    }
  });
  it('selected actions stay valid over many ordinary seeded steps', () => {
    for (const level of levels) {
      let s = bot(level); s.players[1].kind = 'bot'; s.players[1].difficulty = level;
      const rng = seededRng(787);
      for (let n = 0; n < 150 && s.status === 'playing'; n++) {
        const seat = botActors(s).find(seat => planBotAction(s, seat, seededRng(n)) !== null);
        expect(seat).toBeDefined(); const action = planBotAction(s, seat!, seededRng(n))!;
        expect(canDo(s, seat!, action)).toBe(true);
        const next = applyAction(s, seat!, action, rng, NOW + n); recordBotProgress(s, next, seat!, action, NOW + n); s = next; s.log = [];
      }
    }
  });
});
