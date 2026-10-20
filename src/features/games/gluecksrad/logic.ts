// Glücksrad (single player): pure game rules — wheel, letters, vowels, solving, scoring.
import { LETTER_RE } from '../wordBank';

export type Segment =
  | { kind: 'points'; value: number }
  | { kind: 'bankrupt' }
  | { kind: 'loseTurn' }
  | { kind: 'joker' };

/** 12 segments à 30°, clockwise from the pointer (top). */
export const WHEEL: Segment[] = [
  { kind: 'points', value: 300 },
  { kind: 'points', value: 500 },
  { kind: 'points', value: 800 },
  { kind: 'bankrupt' },
  { kind: 'points', value: 400 },
  { kind: 'points', value: 600 },
  { kind: 'points', value: 1000 },
  { kind: 'loseTurn' },
  { kind: 'points', value: 200 },
  { kind: 'points', value: 700 },
  { kind: 'joker' },
  { kind: 'points', value: 900 },
];
export const SEG_DEG = 360 / WHEEL.length;

export const VOWELS = ['A', 'E', 'I', 'O', 'U', 'Ä', 'Ö', 'Ü'];
export const CONSONANTS = ['B', 'C', 'D', 'F', 'G', 'H', 'J', 'K', 'L', 'M', 'N', 'P', 'Q', 'R', 'S', 'T', 'V', 'W', 'X', 'Y', 'Z', 'ß'];
export const VOWEL_COST = 250;
export const HINT_COST = 200;
export const SOLVE_BONUS = 300;
export const PRON_BONUS = 500;
export const MAX_MISSES = 3;

/** Upper-case letter key; ß stays ß (no capital in the puzzle). */
export function letterKey(ch: string): string {
  return ch === 'ß' || ch === 'ẞ' ? 'ß' : ch.toLocaleUpperCase('de-DE');
}

export function countLetter(answer: string, letter: string): number {
  return [...answer].filter((c) => LETTER_RE.test(c) && letterKey(c) === letter).length;
}

export function lettersIn(answer: string): Set<string> {
  return new Set([...answer].filter((c) => LETTER_RE.test(c)).map(letterKey));
}

export function isSolvedBy(answer: string, guessed: ReadonlySet<string>): boolean {
  return [...lettersIn(answer)].every((l) => guessed.has(l));
}

/** Compare a typed solution: case-, punctuation- and whitespace-insensitive; ss accepted for ß. */
export function normalizeSolution(s: string): string {
  return s
    .toLocaleLowerCase('de-DE')
    .replace(/ß/g, 'ss')
    .replace(/[^a-zäöü ]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function solutionMatches(answer: string, typed: string): boolean {
  const a = normalizeSolution(answer);
  return !!a && a === normalizeSolution(typed);
}

/** Rotation (deg, cumulative) that brings segment `index` under the top pointer after full turns. */
export function targetRotation(current: number, index: number, turns = 5, jitter = 0): number {
  const center = index * SEG_DEG + SEG_DEG / 2;
  const base = current + turns * 360;
  const wanted = (((-center - base) % 360) + 360) % 360;
  return base + wanted + jitter;
}

/** Which segment is under the pointer for a given rotation. */
export function segmentAt(rotation: number): number {
  const a = (((-rotation) % 360) + 360) % 360;
  return Math.floor(a / SEG_DEG) % WHEEL.length;
}

export interface RoundState {
  answer: string;
  guessed: Set<string>;
  roundScore: number;
  misses: number;
  jokers: number;
  hintShown: boolean;
  status: 'playing' | 'won' | 'lost';
}

export function newRound(answer: string): RoundState {
  return { answer, guessed: new Set(), roundScore: 0, misses: 0, jokers: 0, hintShown: false, status: 'playing' };
}

export type Outcome =
  | { type: 'hit'; letter: string; count: number; points: number }
  | { type: 'miss'; letter: string; usedJoker: boolean }
  | { type: 'vowelHit'; letter: string; count: number }
  | { type: 'bankrupt' }
  | { type: 'loseTurn'; usedJoker: boolean }
  | { type: 'joker' }
  | { type: 'solved' }
  | { type: 'wrongSolve'; usedJoker: boolean };

function addMiss(s: RoundState): { s: RoundState; usedJoker: boolean } {
  if (s.jokers > 0) return { s: { ...s, jokers: s.jokers - 1 }, usedJoker: true };
  const misses = s.misses + 1;
  return { s: { ...s, misses, status: misses >= MAX_MISSES ? 'lost' : s.status }, usedJoker: false };
}

/** Apply the landed segment. Points segments only arm the next consonant guess (handled by the caller). */
export function applySegment(s: RoundState, seg: Segment): { s: RoundState; outcome?: Outcome } {
  if (seg.kind === 'bankrupt') return { s: { ...s, roundScore: 0 }, outcome: { type: 'bankrupt' } };
  if (seg.kind === 'joker') return { s: { ...s, jokers: s.jokers + 1 }, outcome: { type: 'joker' } };
  if (seg.kind === 'loseTurn') {
    const r = addMiss(s);
    return { s: r.s, outcome: { type: 'loseTurn', usedJoker: r.usedJoker } };
  }
  return { s };
}

function finishIfSolved(s: RoundState): RoundState {
  return isSolvedBy(s.answer, s.guessed) ? { ...s, status: 'won', roundScore: s.roundScore + SOLVE_BONUS } : s;
}

export function guessConsonant(s: RoundState, letter: string, value: number): { s: RoundState; outcome: Outcome } {
  const guessed = new Set(s.guessed).add(letter);
  const n = countLetter(s.answer, letter);
  if (n > 0) {
    const points = n * value;
    return { s: finishIfSolved({ ...s, guessed, roundScore: s.roundScore + points }), outcome: { type: 'hit', letter, count: n, points } };
  }
  const r = addMiss({ ...s, guessed });
  return { s: r.s, outcome: { type: 'miss', letter, usedJoker: r.usedJoker } };
}

export function canBuyVowel(s: RoundState): boolean {
  return s.status === 'playing' && s.roundScore >= VOWEL_COST && VOWELS.some((v) => !s.guessed.has(v));
}

export function buyVowel(s: RoundState, letter: string): { s: RoundState; outcome: Outcome } {
  const guessed = new Set(s.guessed).add(letter);
  const paid = { ...s, guessed, roundScore: s.roundScore - VOWEL_COST };
  const n = countLetter(s.answer, letter);
  if (n > 0) return { s: finishIfSolved(paid), outcome: { type: 'vowelHit', letter, count: n } };
  const r = addMiss(paid);
  return { s: r.s, outcome: { type: 'miss', letter, usedJoker: r.usedJoker } };
}

export function showHint(s: RoundState): RoundState {
  if (s.hintShown) return s;
  // Free after two misses; otherwise it costs points (never below zero).
  const cost = s.misses >= 2 ? 0 : HINT_COST;
  return { ...s, hintShown: true, roundScore: Math.max(0, s.roundScore - cost) };
}

export function solve(s: RoundState, typed: string): { s: RoundState; outcome: Outcome } {
  if (solutionMatches(s.answer, typed)) {
    return { s: { ...s, guessed: new Set([...s.guessed, ...lettersIn(s.answer)]), status: 'won', roundScore: s.roundScore + SOLVE_BONUS }, outcome: { type: 'solved' } };
  }
  const r = addMiss(s);
  return { s: r.s, outcome: { type: 'wrongSolve', usedJoker: r.usedJoker } };
}

/** Board rows: words wrapped to at most `width` tiles per row. */
export function boardRows(answer: string, width = 12): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  for (const word of answer.split(' ')) {
    const chars = [...word];
    if (row.length && row.length + 1 + chars.length > width) {
      rows.push(row);
      row = [];
    }
    if (row.length) row.push(' ');
    row.push(...chars);
  }
  if (row.length) rows.push(row);
  return rows;
}
