import { describe, expect, it } from 'vitest';
import { calculateRent, canDo, liquidationValue, netWorth, toPublicView, type GameState } from '../engine';
import { act, at, own, started } from './helpers';

const cash = (s: GameState, seat: number) => s.players[seat].cash;
const prop = (s: GameState, i: number) => s.props[String(i)];

/** Seat 1 to move, standing on `from`. */
function opponentTurn(s: GameState, from: number): GameState {
  s.turn.seat = 1;
  s.players[1].position = from;
  return s;
}

describe('buying', () => {
  it('buys a free property', () => {
    let s = act(started(), 0, { type: 'ROLL' }, [1, 2]);
    s = act(s, 0, { type: 'BUY' });
    expect(prop(s, 3).owner).toBe(0);
    expect(cash(s, 0)).toBe(1440);
    expect(s.phase).toEqual({ kind: 'postRoll', canRollAgain: false });
  });

  it('cannot buy without enough cash', () => {
    let s = started();
    s.players[0].cash = 50;
    s = act(s, 0, { type: 'ROLL' }, [1, 2]);
    expect(() => act(s, 0, { type: 'BUY' })).toThrow(/Yeterli/);
    expect(canDo(s, 0, { type: 'DECLINE' })).toBe(true);
  });
});

describe('auction', () => {
  const auction = () => act(act(started(), 0, { type: 'ROLL' }, [1, 2]), 0, { type: 'DECLINE' });

  it('both may bid; the last remaining high bidder wins', () => {
    let s = auction();
    s = act(s, 0, { type: 'BID', amount: 10 });
    s = act(s, 1, { type: 'BID', amount: 40 });
    expect(() => act(s, 0, { type: 'BID', amount: 40 })).toThrow(/En az/);
    s = act(s, 0, { type: 'BID', amount: 45 });
    s = act(s, 1, { type: 'PASS_AUCTION' });
    expect(prop(s, 3).owner).toBe(0);
    expect(cash(s, 0)).toBe(1455);
    expect(s.phase).toEqual({ kind: 'postRoll', canRollAgain: false });
  });

  it('no bids → bank keeps the property', () => {
    let s = auction();
    s = act(s, 1, { type: 'PASS_AUCTION' });
    s = act(s, 0, { type: 'PASS_AUCTION' });
    expect(prop(s, 3).owner).toBeNull();
  });

  it('a standing bid reserves cash: lifting a mortgage cannot overdraw it', () => {
    let s = act(act(started(), 0, { type: 'ROLL' }, [1, 2]), 0, { type: 'DECLINE' });
    s.players[1].cash = 150;
    own(s, 1, [1]);
    prop(s, 1).mortgaged = true;
    s.mortgageChoices = [{ seat: 1, tile: 1 }];
    s = act(s, 1, { type: 'BID', amount: 130 });
    expect(() => act(s, 1, { type: 'MORTGAGE_CHOICE', tile: 1, lift: true })).toThrow(/ayırman/);
  });

  it('cannot bid above cash, cannot pass while highest, the declining player may bid', () => {
    let s = auction();
    expect(() => act(s, 1, { type: 'BID', amount: 2000 })).toThrow(/nakdini/);
    s = act(s, 1, { type: 'BID', amount: 5 });
    expect(() => act(s, 1, { type: 'PASS_AUCTION' })).toThrow(/çekilemezsin/);
    s = act(s, 0, { type: 'PASS_AUCTION' });
    expect(prop(s, 3).owner).toBe(1);
  });

  it('concurrent bids from an old state are re-validated against the newest bid', () => {
    const base = act(auction(), 0, { type: 'BID', amount: 20 });
    const later = act(base, 1, { type: 'BID', amount: 30 });
    // Seat 0 saw 20 and sends 25: applied to the current state it must fail.
    expect(() => act(later, 0, { type: 'BID', amount: 25 })).toThrow(/En az/);
  });
});

describe('rent', () => {
  it('base, colour group double, houses and hotel', () => {
    const s = own(started(), 0, [1]);
    expect(calculateRent(s, 1, { dice: null })).toBe(2);
    own(s, 0, [3]);
    expect(calculateRent(s, 1, { dice: null })).toBe(4);
    own(s, 0, [1, 3], 3);
    expect(calculateRent(s, 1, { dice: null })).toBe(90);
    own(s, 0, [1, 3], 5);
    expect(calculateRent(s, 3, { dice: null })).toBe(450);
  });

  it('mortgaged property charges nothing', () => {
    const s = own(started(), 0, [1, 3]);
    prop(s, 1).mortgaged = true;
    expect(calculateRent(s, 1, { dice: null })).toBe(0);
    // the other lot of the group keeps the double rent
    expect(calculateRent(s, 3, { dice: null })).toBe(8);
  });

  it('railways 25/50/100/200 and utilities ×4/×10', () => {
    const s = own(started(), 0, [5]);
    expect(calculateRent(s, 5, { dice: null })).toBe(25);
    own(s, 0, [15]);
    expect(calculateRent(s, 5, { dice: null })).toBe(50);
    own(s, 0, [25, 35]);
    expect(calculateRent(s, 5, { dice: null })).toBe(200);
    expect(calculateRent(s, 5, { dice: null, railDouble: true })).toBe(400);
    own(s, 0, [12]);
    expect(calculateRent(s, 12, { dice: [3, 4] })).toBe(28);
    own(s, 0, [28]);
    expect(calculateRent(s, 12, { dice: [3, 4] })).toBe(70);
    expect(calculateRent(s, 12, { dice: [3, 4], utilityTen: 5 })).toBe(50);
  });

  it('landing pays rent once and records stats', () => {
    let s = opponentTurn(own(started(), 0, [6, 8, 9], 1), 4);
    s = act(s, 1, { type: 'ROLL' }, [1, 1]); // 6, doubles
    expect(cash(s, 1)).toBe(1470);
    expect(cash(s, 0)).toBe(1530);
    expect(s.players[0].stats.rentReceived).toBe(30);
    expect(s.phase).toEqual({ kind: 'postRoll', canRollAgain: true });
  });
});

describe('buildings', () => {
  it('requires the full group and builds evenly', () => {
    let s = own(started(), 0, [1]);
    expect(() => act(s, 0, { type: 'BUILD', tile: 1 })).toThrow(/tamamına/);
    own(s, 0, [3]);
    s = act(s, 0, { type: 'BUILD', tile: 1 });
    expect(prop(s, 1).houses).toBe(1);
    expect(() => act(s, 0, { type: 'BUILD', tile: 1 })).toThrow(/Dengeli/);
    s = act(s, 0, { type: 'BUILD', tile: 3 });
    expect(cash(s, 0)).toBe(1400);
    expect(s.bank.houses).toBe(30);
  });

  it('hotel needs four houses everywhere and returns the houses to the bank', () => {
    let s = own(started(), 0, [1, 3], 4);
    s.bank.houses = 24;
    s = act(s, 0, { type: 'BUILD', tile: 1 });
    expect(prop(s, 1).houses).toBe(5);
    expect(s.bank.hotels).toBe(11);
    expect(s.bank.houses).toBe(28);
    expect(() => act(s, 0, { type: 'BUILD', tile: 1 })).toThrow(/otel var/);
  });

  it('sells evenly at half price; hotel needs four houses in the bank', () => {
    let s = own(started(), 0, [1, 3], 2);
    prop(s, 3).houses = 1;
    expect(() => act(s, 0, { type: 'SELL_BUILDING', tile: 3 })).toThrow(/Dengeli/);
    s = act(s, 0, { type: 'SELL_BUILDING', tile: 1 });
    expect(prop(s, 1).houses).toBe(1);
    expect(cash(s, 0)).toBe(1525);
    const h = own(started(), 0, [1, 3], 5);
    h.bank.houses = 3;
    expect(() => act(h, 0, { type: 'SELL_BUILDING', tile: 1 })).toThrow(/4 ev/);
    const all = act(h, 0, { type: 'SELL_ALL_BUILDINGS', group: 'brown' });
    expect(prop(all, 1).houses + prop(all, 3).houses).toBe(0);
    expect(cash(all, 0)).toBe(1500 + 2 * 125);
    expect(all.bank.hotels).toBe(14);
  });

  it('no houses left → no building', () => {
    const s = own(started(), 0, [1, 3]);
    s.bank.houses = 0;
    expect(() => act(s, 0, { type: 'BUILD', tile: 1 })).toThrow(/ev kalmadı/);
  });

  it('the last house is auctioned when the opponent could also build', () => {
    let s = own(own(started(), 0, [1, 3]), 1, [6, 8, 9]);
    s.bank.houses = 1;
    s = act(s, 0, { type: 'BUILD', tile: 1 });
    expect(s.phase.kind).toBe('auction');
    expect(() => act(s, 1, { type: 'BID', amount: 60 })).toThrow(/arsa/);
    s = act(s, 1, { type: 'BID', amount: 60, target: 8 });
    s = act(s, 0, { type: 'PASS_AUCTION' });
    expect(prop(s, 8).houses).toBe(1);
    expect(cash(s, 1)).toBe(1440);
    expect(s.bank.houses).toBe(0);
    expect(s.phase).toEqual({ kind: 'awaitRoll' });
  });

  it('a hotel auction never awards a house after the target lost one', () => {
    let s = own(own(started(), 0, [1, 3], 4), 1, [6, 8, 9], 4);
    s.bank.hotels = 1;
    s = act(s, 0, { type: 'BUILD', tile: 1 });
    expect(s.phase.kind).toBe('auction');
    s = act(s, 0, { type: 'BID', amount: 60 });
    s = act(s, 0, { type: 'SELL_BUILDING', tile: 1 });
    s = act(s, 1, { type: 'PASS_AUCTION' });
    expect(prop(s, 1).houses).toBe(3);
    expect(s.bank.hotels).toBe(1);
  });

  it('a mortgaged lot in the group blocks building', () => {
    const s = own(started(), 0, [1, 3]);
    prop(s, 3).mortgaged = true;
    expect(() => act(s, 0, { type: 'BUILD', tile: 1 })).toThrow(/ipotekli/);
  });
});

describe('mortgage', () => {
  it('mortgages for half price and lifts with 10 % interest', () => {
    let s = own(started(), 0, [39]);
    s = act(s, 0, { type: 'MORTGAGE', tile: 39 });
    expect(cash(s, 0)).toBe(1700);
    expect(() => act(s, 0, { type: 'MORTGAGE', tile: 39 })).toThrow(/Zaten/);
    s = act(s, 0, { type: 'UNMORTGAGE', tile: 39 });
    expect(cash(s, 0)).toBe(1480);
    expect(prop(s, 39).mortgaged).toBe(false);
  });

  it('buildings in the group block mortgaging', () => {
    const s = own(started(), 0, [1, 3]);
    prop(s, 3).houses = 1;
    expect(() => act(s, 0, { type: 'MORTGAGE', tile: 1 })).toThrow(/binaları/);
  });

  it('mortgaged property changing hands costs 10 % now and offers lifting', () => {
    let s = own(started(), 1, [39]);
    prop(s, 39).mortgaged = true;
    s = act(s, 0, { type: 'PROPOSE_TRADE', to: 1, give: { cash: 100, props: [], jailCards: [] }, get: { cash: 0, props: [39], jailCards: [] } });
    s = act(s, 1, { type: 'ACCEPT_TRADE', id: s.trade!.id, rev: 1 });
    expect(prop(s, 39).owner).toBe(0);
    expect(cash(s, 0)).toBe(1500 - 100 - 20);
    expect(s.mortgageChoices).toEqual([{ seat: 0, tile: 39 }]);
    expect(canDo(s, 0, { type: 'ROLL' })).toBe(false);
    s = act(s, 0, { type: 'MORTGAGE_CHOICE', tile: 39, lift: true });
    expect(cash(s, 0)).toBe(1180);
    expect(prop(s, 39).mortgaged).toBe(false);
    expect(canDo(s, 0, { type: 'ROLL' })).toBe(true);
  });
});

describe('trade', () => {
  const offer = (s: GameState) =>
    act(s, 0, { type: 'PROPOSE_TRADE', to: 1, give: { cash: 250, props: [26], jailCards: [] }, get: { cash: 0, props: [37], jailCards: [] } });

  it('accepts a cash + property swap', () => {
    let s = offer(own(own(started(), 0, [26]), 1, [37]));
    s = act(s, 1, { type: 'ACCEPT_TRADE', id: s.trade!.id, rev: s.trade!.rev });
    expect(prop(s, 26).owner).toBe(1);
    expect(prop(s, 37).owner).toBe(0);
    expect(cash(s, 0)).toBe(1250);
    expect(cash(s, 1)).toBe(1750);
    expect(s.trade).toBeNull();
  });

  it('counter offer invalidates the old revision', () => {
    let s = offer(own(own(started(), 0, [26]), 1, [37]));
    const first = s.trade!;
    s = act(s, 1, { type: 'PROPOSE_TRADE', to: 0, counterOf: first.id, give: { cash: 0, props: [37], jailCards: [] }, get: { cash: 400, props: [26], jailCards: [] } });
    expect(s.trade!.rev).toBe(2);
    expect(() => act(s, 1, { type: 'ACCEPT_TRADE', id: first.id, rev: 1 })).toThrow(/değişti/);
    s = act(s, 0, { type: 'ACCEPT_TRADE', id: first.id, rev: 2 });
    expect(cash(s, 0)).toBe(1100);
  });

  it('rejects invalid offers', () => {
    const s = own(own(started(), 0, [26]), 1, [37]);
    expect(() => act(s, 0, { type: 'PROPOSE_TRADE', to: 1, give: { cash: 0, props: [37], jailCards: [] }, get: { cash: 0, props: [], jailCards: [] } })).toThrow();
    expect(() => act(s, 0, { type: 'PROPOSE_TRADE', to: 1, give: { cash: 0, props: [], jailCards: [] }, get: { cash: 0, props: [], jailCards: [] } })).toThrow(/Boş/);
    expect(() => act(s, 0, { type: 'PROPOSE_TRADE', to: 0, give: { cash: 1, props: [], jailCards: [] }, get: { cash: 0, props: [], jailCards: [] } })).toThrow();
    expect(() => act(s, 0, { type: 'PROPOSE_TRADE', to: 1, give: { cash: 9999, props: [], jailCards: [] }, get: { cash: 0, props: [37], jailCards: [] } })).toThrow(/karşılayamıyor/);
    own(s, 0, [27, 29], 1);
    expect(() => act(s, 0, { type: 'PROPOSE_TRADE', to: 1, give: { cash: 0, props: [26], jailCards: [] }, get: { cash: 0, props: [37], jailCards: [] } })).toThrow(/bina/);
  });

  it('property that changed since the offer cannot be traded', () => {
    let s = offer(own(own(started(), 0, [26]), 1, [37]));
    // Seat 0 mortgages and then sells… simulate: the offered property now belongs to the bank.
    prop(s, 26).owner = null;
    expect(() => act(s, 1, { type: 'ACCEPT_TRADE', id: s.trade!.id, rev: s.trade!.rev })).toThrow(/ait değil/);
    s = act(s, 1, { type: 'REJECT_TRADE', id: s.trade!.id });
    expect(s.trade).toBeNull();
  });

  it('jail cards can be traded', () => {
    let s = started();
    s.players[0].jailCards = ['k05'];
    s = act(s, 0, { type: 'PROPOSE_TRADE', to: 1, give: { cash: 0, props: [], jailCards: ['k05'] }, get: { cash: 30, props: [], jailCards: [] } });
    s = act(s, 1, { type: 'ACCEPT_TRADE', id: s.trade!.id, rev: 1 });
    expect(s.players[1].jailCards).toEqual(['k05']);
    expect(cash(s, 0)).toBe(1530);
  });
});

describe('cards and taxes', () => {
  const draw = (deck: 'chance' | 'community', id: string, from: number, faces: number[]) => {
    const s = at(started(), 0, from);
    s.decks[deck] = [id, ...s.decks[deck].filter((x) => x !== id)];
    return act(s, 0, { type: 'ROLL' }, faces);
  };

  it('income tax 200', () => {
    const s = act(started(), 0, { type: 'ROLL' }, [1, 3]);
    expect(cash(s, 0)).toBe(1300);
  });

  it('money cards pay and charge', () => {
    expect(cash(draw('community', 'k02', 0, [1, 1]), 0)).toBe(1700);
    expect(cash(draw('community', 'k11', 0, [1, 1]), 0)).toBe(1400);
  });

  it('move card passes GO and offers the property', () => {
    const s = draw('chance', 'c03', 33, [1, 2]); // 36 chance → Linz (11) via GO
    expect(s.players[0].position).toBe(11);
    expect(cash(s, 0)).toBe(1700);
    expect(s.phase).toEqual({ kind: 'buy', tile: 11 });
    expect(s.decks.chance.at(-1)).toBe('c03');
  });

  it('back three spaces can chain onto another card tile', () => {
    const s = at(started(), 0, 33);
    s.decks.chance = ['c09', ...s.decks.chance.filter((x) => x !== 'c09')];
    s.decks.community = ['k02', ...s.decks.community.filter((x) => x !== 'k02')];
    const t = act(s, 0, { type: 'ROLL' }, [1, 2]); // 36 → back 3 → 33 community → +200
    expect(t.players[0].position).toBe(33);
    expect(cash(t, 0)).toBe(1700);
  });

  it('go-to-jail card', () => {
    const s = draw('chance', 'c10', 3, [2, 2]);
    expect(s.players[0].inJail).toBe(true);
    expect(s.phase).toEqual({ kind: 'postRoll', canRollAgain: false });
  });

  it('jail-free card goes to the player and leaves the deck', () => {
    const s = draw('chance', 'c08', 3, [2, 2]);
    expect(s.players[0].jailCards).toEqual(['c08']);
    expect(s.decks.chance).not.toContain('c08');
    expect(s.decks.chance).toHaveLength(15);
  });

  it('nearest railway charges double rent', () => {
    const s0 = own(started(), 1, [15]);
    const s = at(s0, 0, 4);
    s.decks.chance = ['c05', ...s.decks.chance.filter((x) => x !== 'c05')];
    const t = act(s, 0, { type: 'ROLL' }, [1, 2]); // 7 chance → 15
    expect(t.players[0].position).toBe(15);
    expect(cash(t, 1)).toBe(1550);
  });

  it('nearest utility rolls again and pays 10×', () => {
    const s = at(own(started(), 1, [28]), 0, 19);
    s.decks.chance = ['c04', ...s.decks.chance.filter((x) => x !== 'c04')];
    const t = act(s, 0, { type: 'ROLL' }, [1, 2, 4, 5]); // 22 chance → 28, roll 9 → 90
    expect(t.players[0].position).toBe(28);
    expect(cash(t, 1)).toBe(1590);
  });

  it('repairs per house and hotel', () => {
    const s0 = own(started(), 0, [1, 3], 2);
    own(s0, 0, [37, 39], 5);
    const s = at(s0, 0, 5);
    s.decks.chance = ['c11', ...s.decks.chance.filter((x) => x !== 'c11')];
    const t = act(s, 0, { type: 'ROLL' }, [1, 1]);
    expect(cash(t, 0)).toBe(1500 - (4 * 25 + 2 * 100));
  });

  it('collect from each player and pay each player', () => {
    const a = draw('community', 'k09', 0, [1, 1]);
    expect(cash(a, 0)).toBe(1510);
    expect(cash(a, 1)).toBe(1490);
    const b = draw('chance', 'c15', 3, [2, 2]);
    expect(cash(b, 0)).toBe(1450);
    expect(cash(b, 1)).toBe(1550);
  });
});

describe('debt, bankruptcy and the end', () => {
  const hotelRent = () => {
    const s = opponentTurn(own(started(), 0, [37, 39], 5), 35);
    return s;
  };

  it('short cash opens debt; mortgaging pays it off', () => {
    let s = hotelRent();
    s.players[1].cash = 100;
    own(s, 1, [5, 15]);
    s = act(s, 1, { type: 'ROLL' }, [1, 3]); // 39 → 2000
    expect(s.phase.kind).toBe('debt');
    expect(() => act(s, 1, { type: 'END_TURN' })).toThrow();
    expect(() => act(s, 1, { type: 'PAY_DEBT' })).toThrow(/daha/);
    expect(() => act(s, 1, { type: 'BANKRUPT' })).not.toThrow();
    // with enough assets bankruptcy is refused
    s.players[1].cash = 1900;
    expect(() => act(s, 1, { type: 'BANKRUPT' })).toThrow(/ödeyebilirsin/);
    s = act(s, 1, { type: 'MORTGAGE', tile: 5 });
    s = act(s, 1, { type: 'PAY_DEBT' });
    expect(cash(s, 1)).toBe(0);
    expect(cash(s, 0)).toBe(3500);
    expect(s.phase).toEqual({ kind: 'postRoll', canRollAgain: false });
  });

  it('bankrupt to a player: assets go to the creditor and the game ends', () => {
    let s = hotelRent();
    s.players[1].cash = 100;
    own(s, 1, [5]);
    s = act(s, 1, { type: 'ROLL' }, [1, 3]);
    s = act(s, 1, { type: 'BANKRUPT' });
    expect(s.status).toBe('over');
    expect(s.winner).toBe(0);
    expect(prop(s, 5).owner).toBe(0);
    expect(cash(s, 0)).toBe(1600);
    expect(canDo(s, 0, { type: 'ROLL' })).toBe(false);
  });

  it('bankrupt to the bank: property returns to the bank', () => {
    let s = at(started(), 0, 36);
    s.players[0].cash = 50;
    own(s, 0, [1]);
    s = act(s, 0, { type: 'ROLL' }, [1, 1]); // 38 luxury tax 100 → short
    expect(s.phase.kind).toBe('debt');
    s = act(s, 0, { type: 'MORTGAGE', tile: 1 });
    expect(cash(s, 0)).toBe(80);
    s = act(s, 0, { type: 'BANKRUPT' });
    expect(s.winner).toBe(1);
    expect(prop(s, 1)).toEqual({ owner: null, mortgaged: false, houses: 0 });
  });

  it('resign ends the game for the opponent', () => {
    const s = act(started(), 1, { type: 'RESIGN' });
    expect(s.winner).toBe(0);
    expect(s.phase).toEqual({ kind: 'over' });
  });

  it('net worth and liquidation value', () => {
    const s = own(started(), 0, [1, 3], 1);
    expect(netWorth(s, 0)).toBe(1500 + 120 + 100);
    expect(liquidationValue(s, 0)).toBe(1500 + 50 + 60);
  });
});

describe('public view', () => {
  it('hides deck order and command ids', () => {
    const v = toPublicView(started()) as unknown as Record<string, unknown>;
    expect(v.decks).toEqual({ chance: 16, community: 16 });
    expect(v.recent).toBeUndefined();
  });
});
