import { CASES } from './content';
export type Result = { score: number; mistakes: number };
export type Notebook = Record<string, Result>;
export function normalizeNotebook(value: unknown): Notebook {
  const result: Notebook = {};
  if (!value || typeof value !== 'object') return result;
  for (const c of CASES) {
    const item = (value as Record<string, unknown>)[c.id];
    if (!item || typeof item !== 'object') continue;
    const { score, mistakes } = item as Result;
    if (
      Number.isInteger(score) &&
      score >= 0 &&
      score <= 100 &&
      Number.isInteger(mistakes) &&
      mistakes >= 0
    )
      result[c.id] = { score, mistakes };
  }
  return result;
}
export function finishCase(
  book: Notebook,
  id: string,
  mistakes: number,
): Notebook {
  if (!CASES.some((c) => c.id === id)) return book;
  const safe = Number.isFinite(mistakes)
    ? Math.max(0, Math.floor(mistakes))
    : 0;
  const score = Math.max(0, 100 - safe * 10);
  return !book[id] || book[id].score < score
    ? { ...book, [id]: { score, mistakes: safe } }
    : book;
}
export function stars(score: number): number {
  return score >= 90 ? 3 : score >= 60 ? 2 : 1;
}
export function shuffled<T>(items: readonly T[], seed: number): T[] {
  const copy = [...items];
  let n = seed >>> 0;
  for (let i = copy.length - 1; i > 0; i--) {
    n = (n * 1664525 + 1013904223) >>> 0;
    const j = n % (i + 1);
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}
export function dailyCase(now = new Date()): number {
  const date = new Intl.DateTimeFormat('sv-SE', {
    timeZone: 'Europe/Vienna',
  }).format(now);
  return (
    [...date].reduce((n, c) => (n * 31 + c.charCodeAt(0)) >>> 0, 0) %
    CASES.length
  );
}
export function phraseMatches(phrase: string, indices: number[]): boolean {
  const words = phrase.split(' ');
  return (
    indices.length === words.length &&
    new Set(indices).size === words.length &&
    indices.every((n, i) => words[n] === words[i])
  );
}
