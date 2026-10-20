// Galgenmännchen: pure rules — guesses, German hints derived from course data, article round, scoring.
import type { Article } from '@/types/content';
import { LETTER_RE, letterCount, wordsFor, type GameLevel, type GameWord } from '../wordBank';

export type Difficulty = 'easy' | 'normal' | 'hard';
export const DIFFICULTIES: Difficulty[] = ['easy', 'normal', 'hard'];

export interface Rules {
  maxMisses: number;
  /** First letter shown at the start. */
  revealFirst: boolean;
  /** Turkish meaning available as the last hint. */
  turkishHint: boolean;
}

export const RULES: Record<Difficulty, Rules> = {
  easy: { maxMisses: 8, revealFirst: true, turkishHint: true },
  normal: { maxMisses: 6, revealFirst: false, turkishHint: true },
  hard: { maxMisses: 5, revealFirst: false, turkishHint: false },
};

/** Words per session; a lost word does not end the session. */
export const SESSION_WORDS = 10;
export const HINT_COST = 5;
export const ARTICLE_BONUS = 30;
export const LEVEL_MULT: Record<GameLevel, number> = { A1: 1, A2: 1.2, B1: 1.5, C1: 2 };
export const ARTICLES: Article[] = ['der', 'die', 'das'];

export const letterKey = (ch: string): string => (ch === 'ß' || ch === 'ẞ' ? 'ß' : ch.toLocaleUpperCase('de-DE'));

export function lettersIn(answer: string): Set<string> {
  return new Set([...answer].filter((c) => LETTER_RE.test(c)).map(letterKey));
}

export interface WordState {
  answer: string;
  guessed: Set<string>;
  misses: number;
  wrong: string[];
  maxMisses: number;
  hintsUsed: number;
  status: 'playing' | 'won' | 'lost';
}

export function newWord(answer: string, difficulty: Difficulty = 'normal'): WordState {
  const r = RULES[difficulty];
  const first = [...answer].find((c) => LETTER_RE.test(c));
  const guessed = new Set<string>(r.revealFirst && first && lettersIn(answer).size > 2 ? [letterKey(first)] : []);
  return { answer, guessed, misses: 0, wrong: [], maxMisses: r.maxMisses, hintsUsed: 0, status: 'playing' };
}

export function isSolved(s: WordState): boolean {
  return [...lettersIn(s.answer)].every((l) => s.guessed.has(l));
}

export function guess(s: WordState, letter: string): { s: WordState; hit: number } {
  if (s.status !== 'playing' || s.guessed.has(letter)) return { s, hit: -1 };
  const guessed = new Set(s.guessed).add(letter);
  const hit = [...s.answer].filter((c) => LETTER_RE.test(c) && letterKey(c) === letter).length;
  if (hit) {
    const next = { ...s, guessed };
    return { s: isSolved(next) ? { ...next, status: 'won' } : next, hit };
  }
  const misses = s.misses + 1;
  return { s: { ...s, guessed, misses, wrong: [...s.wrong, letter], status: misses >= s.maxMisses ? 'lost' : 'playing' }, hit: 0 };
}

export type Hint =
  | { kind: 'shape'; de: string }
  | { kind: 'example'; de: string; tr: string }
  | { kind: 'plural'; de: string }
  | { kind: 'edges'; de: string }
  | { kind: 'turkish'; tr: string };

const escapeRe = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/** Example sentence with the answer blanked out — only when the sentence really contains it. */
export function blankExample(word: GameWord): { de: string; tr: string } | null {
  if (!word.example) return null;
  const re = new RegExp(`(^|[^\\p{L}])${escapeRe(word.de)}(?=$|[^\\p{L}])`, 'iu');
  if (!re.test(word.example.de)) return null;
  return { de: word.example.de.replace(re, (_m, pre: string) => `${pre}${'_'.repeat(3)}`), tr: word.example.tr };
}

/** German hints, easiest last: all facts come from the course entry (no invented text). */
export function germanHints(word: GameWord, rules: Rules): Hint[] {
  const n = letterCount(word.de);
  const parts = word.de.split(' ').length;
  const shape = word.article
    ? `Ein Nomen (der, die oder das?) mit ${n} Buchstaben.`
    : parts > 1
      ? `Ein Ausdruck aus ${parts} Wörtern, ${n} Buchstaben.`
      : `Ein Wort mit ${n} Buchstaben.`;
  const hints: Hint[] = [{ kind: 'shape', de: shape }];
  const ex = blankExample(word);
  if (ex) hints.push({ kind: 'example', ...ex });
  if (word.article && word.plural && word.plural !== '-' && !/^[-–]$/.test(word.plural)) hints.push({ kind: 'plural', de: `Plural: ${word.plural}` });
  const letters = [...word.de].filter((c) => LETTER_RE.test(c));
  if (letters.length > 3) hints.push({ kind: 'edges', de: `Es beginnt mit „${letters[0].toLocaleUpperCase('de-DE')}“ und endet auf „${letters[letters.length - 1]}“.` });
  if (rules.turkishHint) hints.push({ kind: 'turkish', tr: word.tr });
  return hints;
}

export function wordScore(s: WordState, level: GameLevel): number {
  if (s.status !== 'won') return 0;
  const lives = s.maxMisses - s.misses;
  return Math.max(10, Math.round((20 + lives * 10) * LEVEL_MULT[level]) - s.hintsUsed * HINT_COST);
}

/** Session pool: single words or short phrases (board fits a phone). */
export function sessionPool(level: GameLevel): GameWord[] {
  return wordsFor(level, (w) => letterCount(w.de) >= 4 && w.de.length <= 18);
}
