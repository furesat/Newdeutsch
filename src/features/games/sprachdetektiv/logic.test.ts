import { describe, expect, it } from 'vitest';
import { CASES } from './content';
import { COPY } from './copy';
import {
  dailyCase,
  finishCase,
  normalizeNotebook,
  phraseMatches,
  shuffled,
} from './logic';

describe('Sprachdetektiv content and learning rules', () => {
  it('has six distinct solvable cases, 18 evidence questions and full support in all UI languages', () => {
    expect(new Set(CASES.map((c) => c.id)).size).toBe(6);
    expect(CASES.flatMap((c) => c.evidence)).toHaveLength(18);
    const texts = Object.values(COPY);
    for (const c of CASES) {
      texts.push(c.title, c.brief, c.explanation, c.cue, c.rule);
      for (const e of c.evidence) {
        expect(e.options[e.answer]).toBeTruthy();
        expect(new Set(e.options).size).toBe(3);
        texts.push(e.meaning, e.lesson);
      }
      expect(c.options[c.answer]).toBeTruthy();
      expect(new Set(c.options).size).toBe(3);
    }
    for (const text of texts)
      for (const lang of ['de', 'tr', 'en'] as const)
        expect(text[lang].trim().length).toBeGreaterThan(0);
  });
  it('rejects incomplete, duplicate, wrong-order and out-of-range tiles', () => {
    for (const c of CASES) {
      const order = c.phrase.split(' ').map((_, i) => i);
      expect(phraseMatches(c.phrase, order)).toBe(true);
      expect(phraseMatches(c.phrase, order.slice(1))).toBe(false);
      expect(
        phraseMatches(
          c.phrase,
          order.map(() => 0),
        ),
      ).toBe(false);
      expect(phraseMatches(c.phrase, [...order].reverse())).toBe(false);
      expect(
        phraseMatches(
          c.phrase,
          order.map(() => 999),
        ),
      ).toBe(false);
    }
  });
  it('keeps the best score, permits zero scores and never accumulates replay points', () => {
    let book = finishCase({}, CASES[0].id, 2);
    expect(book[CASES[0].id].score).toBe(80);
    expect(finishCase(book, CASES[0].id, 3)).toEqual(book);
    book = finishCase(book, CASES[0].id, 0);
    expect(book[CASES[0].id].score).toBe(100);
    expect(finishCase(book, CASES[0].id, 0)).toEqual(book);
    expect(finishCase({}, CASES[1].id, 25)[CASES[1].id].score).toBe(0);
    expect(finishCase(book, 'invented-id', 0)).toBe(book);
  });
  it('discards corrupted and unknown progress records', () => {
    expect(normalizeNotebook(null)).toEqual({});
    expect(
      normalizeNotebook({
        unknown: { score: 100, mistakes: 0 },
        [CASES[0].id]: { score: 1000, mistakes: 0 },
        [CASES[1].id]: { score: 80, mistakes: -1 },
        [CASES[2].id]: { score: 70, mistakes: 3 },
      }),
    ).toEqual({ [CASES[2].id]: { score: 70, mistakes: 3 } });
  });
  it('uses the Vienna day for the daily focus and preserves shuffle input', () => {
    expect(dailyCase(new Date('2026-10-20T22:01:00Z'))).toBe(
      dailyCase(new Date('2026-10-21T12:00:00Z')),
    );
    const input = [0, 1, 2, 3];
    expect(shuffled(input, 17)).toEqual(shuffled(input, 17));
    expect(shuffled(input, 17).sort()).toEqual(input);
    expect(input).toEqual([0, 1, 2, 3]);
  });
});
