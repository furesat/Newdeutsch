import { existsSync, statSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import {
  FORM,
  HEARING,
  LETTER,
  LISTEN_EXAMPLES,
  LISTEN_TRACK,
  READING,
  SPEAKING,
} from '@/content/goetheA1';
import {
  advanceGoethe,
  canEditWritten,
  canReplay,
  createGoetheAttempt,
  gradeGoethe,
  LISTEN_MS,
  listeningSlot,
  ORAL_MS,
  remainingSeconds,
  safeDraft,
  wordCount,
  WRITTEN_MS,
} from '@/lib/goetheA1';
import { GOETHE_COPY } from '@/features/goethe/copy';

const fullAttempt = () => ({
  ...createGoetheAttempt('exam', 1000),
  stage: 'assessment' as const,
  answers: Object.fromEntries(
    [...HEARING, ...READING].map((q) => [q.id, q.answer]),
  ),
  form: FORM.fields.map((f) => f.answers[0]),
  letter: LETTER.model,
  spoken: Array(5).fill(true),
  ratings: Array(9).fill(1),
});
describe('original adult Goethe A1 model', () => {
  it('matches the real 6/4/5 hearing and 5/5/5 reading sections without scoring examples', () => {
    expect(
      [1, 2, 3].map((part) => HEARING.filter((q) => q.part === part).length),
    ).toEqual([6, 4, 5]);
    expect(
      [1, 2, 3].map((part) => READING.filter((q) => q.part === part).length),
    ).toEqual([5, 5, 5]);
    expect(LISTEN_EXAMPLES).toHaveLength(3);
    expect(FORM.fields).toHaveLength(5);
    expect(SPEAKING.map((s) => s.part)).toEqual([1, 2, 2, 3, 3]);
    for (const qs of [HEARING, READING])
      expect(qs.map((q) => q.number)).toEqual(
        Array.from({ length: 15 }, (_, i) => i + 1),
      );
    expect(new Set([...HEARING, ...READING].map((q) => q.id)).size).toBe(30);
    for (const q of [...HEARING, ...READING]) {
      expect(q.options[q.answer]).toBeTruthy();
      expect(q.options).toHaveLength(q.id[0] === 'h' && q.part !== 2 ? 3 : 2);
    }
  });
  it('ships five legible paired advert images with full German alternatives and small payloads', () => {
    const ads = READING.filter((q) => q.part === 2);
    for (const q of ads) {
      const path = `public/images/goethe-a1/${q.image}`;
      expect(existsSync(path), path).toBe(true);
      expect(statSync(path).size).toBeLessThan(200_000);
      expect(q.imageText).toContain('a ·');
      expect(q.imageText).toContain('b ·');
    }
    expect(READING.filter((q) => q.part === 3).every((q) => q.document)).toBe(
      true,
    );
  });
  it('uses an exact twenty-minute track and correct replay counts', () => {
    expect(
      LISTEN_TRACK.reduce((sum, item) => sum + item.seconds, 0) * 1000,
    ).toBe(LISTEN_MS);
    for (const item of LISTEN_TRACK)
      expect(item.repeats).toBe(item.question.part === 2 ? 1 : 2);
    expect(listeningSlot(1000, 1000)?.question.id).toBe('h0-1');
    expect(listeningSlot(1000, 71_000)?.question.id).toBe('h1');
    expect(listeningSlot(1000, 491_000)?.question.id).toBe('h0-2');
    expect(listeningSlot(1000, 1_201_000)).toBeNull();
  });
  it.each(['tr', 'de', 'en'] as const)(
    'has every preparation UI string in %s',
    (lang) => {
      expect(Object.keys(GOETHE_COPY[lang]).sort()).toEqual(
        Object.keys(GOETHE_COPY.tr).sort(),
      );
      for (const value of Object.values(GOETHE_COPY[lang]))
        for (const text of Array.isArray(value) ? value : [value])
          expect(text.trim()).not.toBe('');
    },
  );
});

describe('exam clock and submission', () => {
  it('keeps the deadline across reloads and skips neither written nor speaking submission', () => {
    const a = createGoetheAttempt('exam', 1000);
    expect(a.writtenEndsAt).toBe(1000 + WRITTEN_MS);
    const restored = safeDraft(JSON.parse(JSON.stringify(a)))!;
    expect(advanceGoethe(restored, 1000 + WRITTEN_MS - 1).stage).toBe(
      'written',
    );
    const expired = advanceGoethe(restored, 1000 + WRITTEN_MS);
    expect(expired.stage).toBe('oral-ready');
    expect(expired.oralEndsAt).toBeUndefined();
    expect(canEditWritten(restored, 1000 + WRITTEN_MS)).toBe(false);
    const oral = {
      ...expired,
      stage: 'oral' as const,
      oralEndsAt: 5000 + ORAL_MS,
    };
    expect(advanceGoethe(oral, 5000 + ORAL_MS).stage).toBe('assessment');
    expect(remainingSeconds(oral.oralEndsAt, oral.oralEndsAt + 60_000)).toBe(0);
    expect(remainingSeconds(1001, 1000)).toBe(1);
  });
  it('does not pause the timed exam, while untimed practice remains editable', () => {
    const a = createGoetheAttempt('practice', 1000);
    expect(advanceGoethe(a, Number.MAX_SAFE_INTEGER)).toBe(a);
    expect(canEditWritten(a, Number.MAX_SAFE_INTEGER)).toBe(true);
    expect(canReplay(a, 'h1')).toBe(true);
    expect(canReplay(createGoetheAttempt('exam'), 'h1')).toBe(false);
    expect(canReplay({ ...a, stage: 'oral-ready' }, 'h1')).toBe(false);
  });
  it('rejects malformed imported drafts instead of crashing the simulator', () => {
    const a = fullAttempt();
    expect(safeDraft(a)).toBe(a);
    for (const bad of [
      null,
      {},
      { ...a, ratings: [1] },
      { ...a, form: [12] },
      { ...a, answers: { h1: 8 } },
      { ...a, spoken: ['yes'] },
      { ...a, stage: 'oral', oralEndsAt: undefined },
      { ...a, startedAt: NaN },
    ])
      expect(safeDraft(bad)).toBeUndefined();
  });
});

describe('official raw-point conversion with explicit self-assessment', () => {
  it('returns 100 for all correct answers and complete full assessments', () => {
    expect(gradeGoethe(fullAttempt())).toMatchObject({
      raw: [15, 15, 15, 15],
      total: 100,
      assessed: true,
      complete: true,
      passed: true,
    });
  });
  it('rounds only after the 1.66 conversion and passes at 60 points', () => {
    const a = fullAttempt();
    a.form = Array(5).fill('');
    a.letter = '';
    a.spoken = Array(5).fill(true);
    a.ratings = [0, 0, 0, 0, 1, 1, 0, 0, 0];
    expect(gradeGoethe(a)).toMatchObject({
      raw: [15, 15, 0, 6],
      total: 60,
      passed: true,
    });
    // A half speaking round produces 34.5 raw points here, i.e. 57, not a per-section rounded total.
    a.ratings[5] = 0.5;
    expect(gradeGoethe(a)).toMatchObject({ total: 57, passed: false });
  });
  it('does not award a pass for a missing speaking section or unassessed criteria', () => {
    const a = fullAttempt();
    a.spoken = Array(5).fill(false);
    expect(gradeGoethe(a)).toMatchObject({
      total: 75,
      complete: false,
      passed: false,
    });
    const unassessed = { ...fullAttempt(), ratings: Array(9).fill(null) };
    expect(gradeGoethe(unassessed).assessed).toBe(false);
    expect(gradeGoethe(unassessed).passed).toBe(false);
  });
  it('accepts equivalent German form entries, and gives blank text zero despite a full self-rating', () => {
    const a = fullAttempt();
    a.form = [
      '12/03/1994',
      'gartenstrasse 18',
      ' 10115 ',
      '+49 30 555 0174',
      'abendkurs',
    ];
    a.letter = '';
    expect(gradeGoethe(a).raw[2]).toBe(5);
    a.form[2] = '10116';
    expect(gradeGoethe(a).raw[2]).toBe(4);
    expect(wordCount('  Guten Tag,\n\nich komme morgen.  ')).toBe(5);
  });
  it('uses the letter rubric 3/3/3/1 with whole raw-point rounding', () => {
    const a = fullAttempt();
    a.ratings = [1, 1, 0.5, 0, 1, 1, 1, 1, 1];
    expect(gradeGoethe(a).raw[2]).toBe(13); // five form points + rounded 7.5 letter points
  });
});
