import { describe, expect, it } from 'vitest';
import {
  CARDS,
  GROUP_TILES,
  OWNABLE,
  TILES,
  canDo,
  createGame,
  addPlayer,
  type GameState,
} from '../engine';
import { NOW, act, at, own, started } from './helpers';

const cash = (s: GameState, seat: number) => s.players[seat].cash;

describe('board data', () => {
  it('has 40 tiles with the classic distribution', () => {
    expect(TILES).toHaveLength(40);
    TILES.forEach((t, i) => expect(t.index).toBe(i));
    const count = (k: string) => TILES.filter((t) => t.kind === k).length;
    expect(count('street')).toBe(22);
    expect(count('rail')).toBe(4);
    expect(count('utility')).toBe(2);
    expect(count('chance')).toBe(3);
    expect(count('community')).toBe(3);
    expect(count('tax')).toBe(2);
    expect(count('go') + count('jail') + count('parking') + count('gotojail')).toBe(4);
    expect(OWNABLE).toHaveLength(28);
    const sizes = ['brown', 'sky', 'pink', 'orange', 'red', 'yellow', 'green', 'navy'].map((g) => GROUP_TILES[g as 'brown'].length);
    expect(sizes).toEqual([2, 3, 3, 3, 3, 3, 3, 2]);
  });

  it('every street has a full rent table, house cost and price', () => {
    for (const t of TILES.filter((x) => x.kind === 'street')) {
      expect(t.rent).toHaveLength(6);
      expect(t.rent!.every((r, i) => i === 0 || r > t.rent![i - 1])).toBe(true);
      expect(t.houseCost! % 2).toBe(0);
      expect(t.price).toBeGreaterThan(0);
    }
  });

  it('has 16 + 16 original cards with text', () => {
    expect(CARDS.filter((c) => c.deck === 'chance')).toHaveLength(16);
    expect(CARDS.filter((c) => c.deck === 'community')).toHaveLength(16);
    expect(new Set(CARDS.map((c) => c.id)).size).toBe(32);
    for (const c of CARDS) expect(c.text.length).toBeGreaterThan(10);
  });
});

describe('lobby and start', () => {
  it('seats two players, rejects a third and duplicate pawns', () => {
    let s = createGame({ name: 'Furkan', pawn: 'rocket' }, NOW);
    expect(() => addPlayer(s, { name: 'X', pawn: 'rocket' }, NOW)).toThrow(/piyon/);
    s = addPlayer(s, { name: 'Gülben', pawn: 'tulip' }, NOW).state;
    expect(() => addPlayer(s, { name: 'Üçüncü', pawn: 'crown' }, NOW)).toThrow(/dolu/);
  });

  it('needs both players ready; highest opening roll starts', () => {
    let s = createGame({ name: 'Furkan', pawn: 'rocket' }, NOW);
    s = addPlayer(s, { name: 'Gülben', pawn: 'tulip' }, NOW).state;
    expect(canDo(s, 0, { type: 'START' })).toBe(false);
    s = act(s, 0, { type: 'SET_READY', ready: true });
    s = act(s, 1, { type: 'SET_READY', ready: true });
    // 3+3 vs 3+3 tie, then 1+1 vs 6+6
    s = act(s, 0, { type: 'START' }, [3, 3, 3, 3, 1, 1, 6, 6]);
    expect(s.status).toBe('playing');
    expect(s.turn.seat).toBe(1);
    expect(s.players.every((p) => p.cash === 1500)).toBe(true);
  });
});

describe('dice and movement', () => {
  it('dice are always within 1–6', () => {
    for (let i = 0; i < 300; i++) {
      const s = act(started(), 0, { type: 'ROLL' }, [((i * 7) % 6) + 1, ((i * 5) % 6) + 1]);
      const d = s.turn.dice!;
      expect(d[0]).toBeGreaterThanOrEqual(1);
      expect(d[1]).toBeLessThanOrEqual(6);
    }
  });

  it('normal move lands on a free street and offers it', () => {
    const s = act(started(), 0, { type: 'ROLL' }, [2, 4]);
    expect(s.players[0].position).toBe(6);
    expect(s.phase).toEqual({ kind: 'buy', tile: 6 });
    expect(canDo(s, 1, { type: 'ROLL' })).toBe(false);
    expect(canDo(s, 0, { type: 'END_TURN' })).toBe(false);
  });

  it('passing GO pays 200 exactly once', () => {
    let s = at(started(), 0, 38);
    s = act(s, 0, { type: 'ROLL' }, [1, 2]); // 41 → 1
    expect(s.players[0].position).toBe(1);
    expect(cash(s, 0)).toBe(1700);
    expect(s.players[0].stats.passedGo).toBe(1);
  });

  it('doubles give another roll; ending the turn is blocked until then', () => {
    let s = act(started(), 0, { type: 'ROLL' }, [2, 2]); // → 4 income tax
    if (s.phase.kind !== 'postRoll') throw new Error(JSON.stringify(s.phase));
    expect(s.phase.canRollAgain).toBe(true);
    expect(canDo(s, 0, { type: 'END_TURN' })).toBe(false);
    expect(cash(s, 0)).toBe(1300);
    s = act(s, 0, { type: 'ROLL' }, [2, 3]);
    expect(s.players[0].position).toBe(9);
  });

  it('third double in a row sends to jail without moving', () => {
    let s = act(started(), 0, { type: 'ROLL' }, [2, 2]); // 4 tax → pays 200
    s = act(s, 0, { type: 'ROLL' }, [1, 1]); // 6 buy phase
    s = act(s, 0, { type: 'DECLINE' });
    s = act(s, 0, { type: 'PASS_AUCTION' });
    s = act(s, 1, { type: 'PASS_AUCTION' });
    expect(s.phase).toEqual({ kind: 'postRoll', canRollAgain: true });
    s = act(s, 0, { type: 'ROLL' }, [3, 3]);
    expect(s.players[0].inJail).toBe(true);
    expect(s.players[0].position).toBe(10);
    expect(s.phase).toEqual({ kind: 'postRoll', canRollAgain: false });
    s = act(s, 0, { type: 'END_TURN' });
    expect(s.turn.seat).toBe(1);
  });

  it('only the current player may roll; turn passes to the opponent', () => {
    let s = started();
    expect(() => act(s, 1, { type: 'ROLL' }, [1, 2])).toThrow(/Sıra/);
    s = act(s, 0, { type: 'ROLL' }, [1, 2]); // 3 buy
    expect(() => act(s, 0, { type: 'ROLL' }, [1, 2])).toThrow();
    s = act(s, 0, { type: 'BUY' });
    s = act(s, 0, { type: 'END_TURN' });
    expect(s.turn.seat).toBe(1);
    expect(s.turn.number).toBe(2);
  });
});

describe('jail', () => {
  const jailed = () => {
    const s = started();
    s.players[0].inJail = true;
    s.players[0].position = 10;
    return s;
  };

  it('Go to Jail tile jails and never pays GO', () => {
    const s = act(at(started(), 0, 25), 0, { type: 'ROLL' }, [2, 3]);
    expect(s.players[0].inJail).toBe(true);
    expect(cash(s, 0)).toBe(1500);
  });

  it('paying the fine releases before rolling', () => {
    let s = act(jailed(), 0, { type: 'PAY_JAIL' });
    expect(s.players[0].inJail).toBe(false);
    expect(cash(s, 0)).toBe(1450);
    s = act(s, 0, { type: 'ROLL' }, [2, 3]);
    expect(s.players[0].position).toBe(15);
  });

  it('doubles release and move but grant no extra roll', () => {
    const s = act(jailed(), 0, { type: 'ROLL' }, [4, 4]);
    expect(s.players[0].inJail).toBe(false);
    expect(s.players[0].position).toBe(18);
    expect(s.phase).toEqual({ kind: 'buy', tile: 18 });
    const t = act(s, 0, { type: 'BUY' });
    expect(t.phase).toEqual({ kind: 'postRoll', canRollAgain: false });
  });

  it('third failed attempt forces the fine and then moves', () => {
    let s = jailed();
    s.players[0].jailTurns = 2;
    s = act(s, 0, { type: 'ROLL' }, [1, 3]);
    expect(s.players[0].inJail).toBe(false);
    expect(cash(s, 0)).toBe(1450);
    expect(s.players[0].position).toBe(14);
  });

  it('a failed attempt keeps the player in jail', () => {
    const s = act(jailed(), 0, { type: 'ROLL' }, [1, 3]);
    expect(s.players[0].inJail).toBe(true);
    expect(s.players[0].jailTurns).toBe(1);
    expect(s.phase).toEqual({ kind: 'postRoll', canRollAgain: false });
  });

  it('jail card releases and returns to its deck', () => {
    const s0 = jailed();
    s0.players[0].jailCards = ['c08'];
    s0.decks.chance = s0.decks.chance.filter((x) => x !== 'c08');
    const s = act(s0, 0, { type: 'USE_JAIL_CARD' });
    expect(s.players[0].inJail).toBe(false);
    expect(s.players[0].jailCards).toEqual([]);
    expect(s.decks.chance.at(-1)).toBe('c08');
  });

  it('collects rent while in jail', () => {
    let s = at(own(jailed(), 0, [1]), 1, 38);
    s.turn.seat = 1;
    s = act(s, 1, { type: 'ROLL' }, [1, 2]); // 38 → 1, passes GO
    expect(cash(s, 0)).toBe(1502);
    expect(cash(s, 1)).toBe(1500 + 200 - 2);
  });
});
