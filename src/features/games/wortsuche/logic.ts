// Wortsuche: pure rules — grid generation, straight-line selections, found words, scoring.
import { letterCount, wordsFor, type GameLevel, type GameWord } from '../wordBank';

export type Difficulty = 'easy' | 'normal' | 'hard';
export const DIFFICULTIES: Difficulty[] = ['easy', 'normal', 'hard'];

export type Dir = readonly [dr: number, dc: number];
const RIGHT: Dir = [0, 1];
const DOWN: Dir = [1, 0];
const DOWN_RIGHT: Dir = [1, 1];
const UP_RIGHT: Dir = [-1, 1];
const reverse = (d: Dir): Dir => [-d[0], -d[1]];

export interface Rules {
  size: number;
  words: number;
  dirs: Dir[];
  /** Word list shows the Turkish meaning only — find the German word. */
  turkishList: boolean;
  seconds: number;
}

export const RULES: Record<Difficulty, Rules> = {
  easy: { size: 8, words: 6, dirs: [RIGHT, DOWN], turkishList: false, seconds: 240 },
  normal: { size: 10, words: 8, dirs: [RIGHT, DOWN, DOWN_RIGHT, UP_RIGHT], turkishList: false, seconds: 210 },
  hard: { size: 11, words: 9, dirs: [RIGHT, DOWN, DOWN_RIGHT, UP_RIGHT, reverse(RIGHT), reverse(DOWN), reverse(DOWN_RIGHT), reverse(UP_RIGHT)], turkishList: true, seconds: 180 },
};

/** Boards per game; the summary lists every found word. */
export const BOARDS = 3;
export const HINT_COST = 15;
export const LEVEL_MULT: Record<GameLevel, number> = { A1: 1, A2: 1.2, B1: 1.5, C1: 2 };

export const toGrid = (de: string) => [...de].map((c) => (c === 'ß' || c === 'ẞ' ? 'ß' : c.toLocaleUpperCase('de-DE')));

export interface Placed {
  word: GameWord;
  letters: string[];
  cells: number[];
}

export interface Board {
  size: number;
  grid: string[];
  placed: Placed[];
}

// German letter frequencies for filler letters (umlauts/ß a little rarer).
const FILL = 'EEEEEEENNNNNIIIIISSSSSRRRRRAAAAATTTTTDDDDHHHHUUUULLLCCCGGGMMMOOOBBWWFFKKZZPPVÜÄÖßJY';

export function cellsFor(start: number, dir: Dir, len: number, size: number): number[] | null {
  const r0 = Math.floor(start / size);
  const c0 = start % size;
  const out: number[] = [];
  for (let i = 0; i < len; i++) {
    const r = r0 + dir[0] * i;
    const c = c0 + dir[1] * i;
    if (r < 0 || c < 0 || r >= size || c >= size) return null;
    out.push(r * size + c);
  }
  return out;
}

/** Fit words into a grid (longest first); words that do not fit are left out. */
export function makeBoard(words: GameWord[], rules: Rules, rnd = Math.random): Board {
  const { size, dirs } = rules;
  const grid: string[] = Array(size * size).fill('');
  const placed: Placed[] = [];
  const sorted = [...words].sort((a, b) => toGrid(b.de).length - toGrid(a.de).length);
  for (const word of sorted) {
    const letters = toGrid(word.de);
    if (letters.length > size) continue;
    let done = false;
    for (let attempt = 0; attempt < 220 && !done; attempt++) {
      const dir = dirs[Math.floor(rnd() * dirs.length)];
      const start = Math.floor(rnd() * size * size);
      const cells = cellsFor(start, dir, letters.length, size);
      if (!cells || !cells.every((c, i) => grid[c] === '' || grid[c] === letters[i])) continue;
      // Avoid a word lying completely on top of another one.
      if (cells.every((c) => grid[c] !== '')) continue;
      cells.forEach((c, i) => (grid[c] = letters[i]));
      placed.push({ word, letters, cells });
      done = true;
    }
  }
  for (let i = 0; i < grid.length; i++) if (!grid[i]) grid[i] = FILL[Math.floor(rnd() * FILL.length)];
  return { size, grid, placed };
}

/** Cells of a straight line from a to b (row, column or 45° diagonal), else null. */
export function lineCells(a: number, b: number, size: number): number[] | null {
  const ra = Math.floor(a / size), ca = a % size, rb = Math.floor(b / size), cb = b % size;
  const dr = Math.sign(rb - ra), dc = Math.sign(cb - ca);
  const len = Math.max(Math.abs(rb - ra), Math.abs(cb - ca)) + 1;
  if (ra !== rb && ca !== cb && Math.abs(rb - ra) !== Math.abs(cb - ca)) return null;
  return cellsFor(a, [dr, dc], len, size);
}

/** Which placed word (not yet found) a selection matches — either direction counts. */
export function matchSelection(board: Board, cells: number[], found: ReadonlySet<number>): number {
  const key = cells.join(',');
  const rev = [...cells].reverse().join(',');
  return board.placed.findIndex((p, i) => !found.has(i) && (p.cells.join(',') === key || p.cells.join(',') === rev));
}

export function wordPoints(p: Placed, level: GameLevel): number {
  return Math.round(p.letters.length * 10 * LEVEL_MULT[level]);
}

/** Words for a board: single words only, 3+ letters, fitting the grid; one per base word. */
export function boardPool(level: GameLevel, size: number): GameWord[] {
  return wordsFor(level, (w) => !w.phrase && /^[A-Za-zÄÖÜäöüß]+$/.test(w.de) && letterCount(w.de) >= 3 && toGrid(w.de).length <= size);
}

export function pickWords(pool: GameWord[], n: number, avoid: ReadonlySet<string>, rnd = Math.random): GameWord[] {
  const out: GameWord[] = [];
  const seen = new Set(avoid);
  const shuffled = [...pool].sort(() => rnd() - 0.5);
  for (const w of shuffled) {
    const k = w.de.toLowerCase();
    if (seen.has(k)) continue;
    seen.add(k);
    out.push(w);
    if (out.length >= n) break;
  }
  return out;
}
