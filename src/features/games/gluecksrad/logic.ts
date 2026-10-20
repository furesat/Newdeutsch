// Glücksrad (single player): pure game rules — wheel, letters, vowels, solving, scoring.
import { LETTER_RE, letterCount, wordsFor, type GameLevel, type GameWord } from '../wordBank';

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

export type Difficulty = 'easy' | 'normal' | 'hard';
export const DIFFICULTIES: Difficulty[] = ['easy', 'normal', 'hard'];

export interface DifficultyRules {
  maxMisses: number;
  vowelCost: number;
  hintCost: number;
  /** Letters shown from the start of every round. */
  reveal: string[];
  /** Always 12 segments (wheel geometry + peg clicks depend on it). */
  wheel: Segment[];
  finalSeconds: number;
  finalPrize: number;
}

const swap = (i: number, seg: Segment) => WHEEL.map((s, k) => (k === i ? seg : s));

export const DIFFICULTY: Record<Difficulty, DifficultyRules> = {
  // Easy: no bankrupt (an extra joker instead), two letters given, more tries, cheap vowels, free hint.
  easy: { maxMisses: 5, vowelCost: 150, hintCost: 0, reveal: ['E', 'N'], wheel: swap(3, { kind: 'joker' }), finalSeconds: 30, finalPrize: 2000 },
  normal: { maxMisses: 4, vowelCost: 250, hintCost: 200, reveal: [], wheel: WHEEL, finalSeconds: 20, finalPrize: 5000 },
  // Hard: a second bankrupt instead of the 400, fewer tries, pricier vowels and hints.
  hard: { maxMisses: 3, vowelCost: 300, hintCost: 300, reveal: [], wheel: swap(4, { kind: 'bankrupt' }), finalSeconds: 15, finalPrize: 10000 },
};

/** One show = 5 rounds with rising point multipliers, then the final round. */
export const SHOW_ROUNDS = 5;
export const ROUND_MULT = [1, 1, 1.5, 2, 2];
export const FINAL_GIVEN = ['R', 'S', 'T', 'L', 'N', 'E'];

export const VOWELS = ['A', 'E', 'I', 'O', 'U', 'Ä', 'Ö', 'Ü'];
export const CONSONANTS = ['B', 'C', 'D', 'F', 'G', 'H', 'J', 'K', 'L', 'M', 'N', 'P', 'Q', 'R', 'S', 'T', 'V', 'W', 'X', 'Y', 'Z', 'ß'];
export const SOLVE_BONUS = 300;
export const PRON_BONUS = 500;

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

/** Words for a show round (falls back to the whole level when the band is empty). */
export function roundPool(level: GameLevel, round: number): GameWord[] {
  const band = wordsFor(level, (w) => fitsRound(letterCount(w.de), w.phrase, round));
  return band.length ? band : wordsFor(level);
}

/** Final words: single words with 5–10 letters. */
export function finalPool(level: GameLevel): GameWord[] {
  const band = wordsFor(level, (w) => !w.phrase && letterCount(w.de) >= 5 && letterCount(w.de) <= 10);
  return band.length ? band : wordsFor(level);
}

/** Word length band per show round: short words first, longer words / phrases later. */
export function fitsRound(letters: number, phrase: boolean, round: number): boolean {
  if (round <= 2) return !phrase && letters >= 4 && letters <= 7;
  if (round <= 4) return letters >= 6 && letters <= 12;
  return phrase || letters >= 9;
}

export interface RoundState {
  answer: string;
  guessed: Set<string>;
  roundScore: number;
  misses: number;
  jokers: number;
  hintShown: boolean;
  status: 'playing' | 'won' | 'lost';
  maxMisses: number;
  vowelCost: number;
  hintCost: number;
}

export function newRound(answer: string, difficulty: Difficulty = 'normal'): RoundState {
  const d = DIFFICULTY[difficulty];
  // Given letters only if the answer still has something left to guess.
  const reveal = d.reveal.filter((l) => countLetter(answer, l) > 0);
  const guessed = new Set(lettersIn(answer).size - reveal.length >= 2 ? reveal : []);
  return { answer, guessed, roundScore: 0, misses: 0, jokers: 0, hintShown: false, status: 'playing', maxMisses: d.maxMisses, vowelCost: d.vowelCost, hintCost: d.hintCost };
}

/** Final round: R S T L N E given, then the player's 3 consonants + 1 vowel. */
export function newFinal(answer: string): RoundState {
  return { ...newRound(answer, 'normal'), guessed: new Set(FINAL_GIVEN) };
}

export function finalPicksComplete(picks: string[]): boolean {
  return picks.filter((l) => CONSONANTS.includes(l)).length === 3 && picks.filter((l) => VOWELS.includes(l)).length === 1;
}

export function canPickFinal(picks: string[], letter: string): boolean {
  if (picks.includes(letter) || FINAL_GIVEN.includes(letter)) return false;
  if (VOWELS.includes(letter)) return picks.filter((l) => VOWELS.includes(l)).length < 1;
  return CONSONANTS.includes(letter) && picks.filter((l) => CONSONANTS.includes(l)).length < 3;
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
  return { s: { ...s, misses, status: misses >= s.maxMisses ? 'lost' : s.status }, usedJoker: false };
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
  return s.status === 'playing' && s.roundScore >= s.vowelCost && VOWELS.some((v) => !s.guessed.has(v));
}

export function buyVowel(s: RoundState, letter: string): { s: RoundState; outcome: Outcome } {
  const guessed = new Set(s.guessed).add(letter);
  const paid = { ...s, guessed, roundScore: s.roundScore - s.vowelCost };
  const n = countLetter(s.answer, letter);
  if (n > 0) return { s: finishIfSolved(paid), outcome: { type: 'vowelHit', letter, count: n } };
  const r = addMiss(paid);
  return { s: r.s, outcome: { type: 'miss', letter, usedJoker: r.usedJoker } };
}

export function showHint(s: RoundState): RoundState {
  if (s.hintShown) return s;
  // Free after two misses; otherwise it costs points (never below zero).
  const cost = s.misses >= 2 ? 0 : s.hintCost;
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
