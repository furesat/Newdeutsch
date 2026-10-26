import { addPlayer, applyAction, createGame, type Action, type GameState, type Rng } from '../engine';

/** Dice faces (1–6) are taken from the queue for every int(6) (0 once empty); other draws return 0. */
export function scripted(faces: number[]): Rng & { left: () => number } {
  const q = faces.slice();
  return {
    int(n: number) {
      if (n === 6) {
        const f = q.shift();
        return f === undefined ? 0 : f - 1;
      }
      return 0;
    },
    left: () => q.length,
  };
}

export const NOW = 1_800_000_000_000;

/** A started two-player game; seat 0 (Furkan) moves first, standard decks in printed order. */
export function started(): GameState {
  let s = createGame({ name: 'Furkan', pawn: 'rocket' }, NOW);
  s = addPlayer(s, { name: 'Gülben', pawn: 'tulip' }, NOW).state;
  s = applyAction(s, 0, { type: 'SET_READY', ready: true }, scripted([]), NOW);
  s = applyAction(s, 1, { type: 'SET_READY', ready: true }, scripted([]), NOW);
  s = applyAction(s, 0, { type: 'START' }, scripted([6, 5, 1, 2]), NOW);
  s.decks = { chance: s.decks.chance.slice().sort(), community: s.decks.community.slice().sort() };
  return s;
}

export function act(s: GameState, seat: number, action: Action, faces: number[] = []): GameState {
  return applyAction(s, seat, action, scripted(faces), NOW);
}

export function own(s: GameState, seat: number, tiles: number[], houses = 0): GameState {
  for (const t of tiles) s.props[String(t)] = { owner: seat, mortgaged: false, houses };
  return s;
}

export function at(s: GameState, seat: number, position: number): GameState {
  s.players[seat].position = position;
  return s;
}
