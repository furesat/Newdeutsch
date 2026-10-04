import { describe, expect, it } from 'vitest';
import { existsSync, statSync } from 'node:fs';
import { advanceGoethe, canEditWritten, canReplay } from '@/lib/goetheA1';
import { LISTEN_MS } from '@/lib/goetheA1';
import { GOETHE_TESTS, goetheTest, goetheTrack } from '@/content/goetheTests';
import {
  createGoetheAttempt,
  gradeGoethe,
  listeningSlot,
  safeDraft,
  wrongObjective,
} from '@/lib/goetheA1';

describe('Goethe A1 mock test set', () => {
  it('includes four more complete original models with required visual adverts', () => {
    expect(GOETHE_TESTS).toHaveLength(6);
    const newModels = GOETHE_TESTS.slice(2);
    const scripts = newModels.flatMap((t) => t.hearing.map((q) => q.audio));
    expect(new Set(scripts).size).toBe(60);
    const docs = newModels.flatMap((t) =>
      t.reading.map((q) => q.document ?? q.imageText),
    );
    // Each model shares its first two reading letters across five statements.
    expect(new Set(docs).size).toBe(48);
    for (const t of newModels) {
      for (const q of t.reading.filter((q) => q.part === 2)) {
        expect(q.image).toBeTruthy();
        const path = `public/images/goethe-a1/${q.image}`;
        expect(existsSync(path), path).toBe(true);
        expect(statSync(path).size).toBeLessThan(200_000);
        expect(q.imageText?.split('\n\n')).toHaveLength(2);
      }
    }
  });
  it.each(GOETHE_TESTS.slice(2))(
    'grades and restores model $number independently',
    (t) => {
      const a = {
        ...createGoetheAttempt('practice', 1000, t.id),
        stage: 'assessment' as const,
        answers: Object.fromEntries(
          [...t.hearing, ...t.reading].map((q) => [q.id, q.answer]),
        ),
        form: t.form.fields.map((f) => f.answers[0]),
        letter: t.letter.model,
        spoken: Array(5).fill(true),
        ratings: Array(9).fill(1),
      };
      expect(gradeGoethe(a).total).toBe(100);
      expect(safeDraft(a)?.testId).toBe(t.id);
      expect(safeDraft({ ...a, answers: { h1: 0 } })).toBeUndefined();
      const practice = createGoetheAttempt('practice', 1000, t.id);
      expect(advanceGoethe(practice, 1000 + 30 * 24 * 60 * 60 * 1000)).toBe(
        practice,
      );
      expect(canEditWritten(practice, Number.MAX_SAFE_INTEGER)).toBe(true);
      expect(canReplay(practice, t.hearing[14].id)).toBe(true);
      expect(canReplay(practice, 'h1')).toBe(false);
      expect(safeDraft({ ...practice, stage: 'oral-ready' })?.stage).toBe(
        'written',
      );
      expect(
        safeDraft({ ...practice, stage: 'oral', oralEndsAt: 2000 })?.stage,
      ).toBe('written');
    },
  );
  it('has unique ids and numbers', () => {
    expect(new Set(GOETHE_TESTS.map((t) => t.id)).size).toBe(
      GOETHE_TESTS.length,
    );
    expect(GOETHE_TESTS.map((t) => t.number)).toEqual(
      GOETHE_TESTS.map((_, i) => i + 1),
    );
    expect(goetheTest(undefined).id).toBe(GOETHE_TESTS[0].id);
    expect(goetheTest('missing').id).toBe(GOETHE_TESTS[0].id);
  });

  it.each(GOETHE_TESTS.map((t) => [t.id, t] as const))(
    '%s follows the exam structure',
    (_, t) => {
      expect(
        [1, 2, 3].map((p) => t.hearing.filter((q) => q.part === p).length),
      ).toEqual([6, 4, 5]);
      expect(
        [1, 2, 3].map((p) => t.reading.filter((q) => q.part === p).length),
      ).toEqual([5, 5, 5]);
      for (const qs of [t.hearing, t.reading])
        expect(qs.map((q) => q.number)).toEqual(
          Array.from({ length: 15 }, (_, i) => i + 1),
        );
      for (const q of t.hearing) {
        expect(q.audio).toBeTruthy();
        expect(q.options).toHaveLength(q.part === 2 ? 2 : 3);
        if (q.pictures) expect(q.pictures).toHaveLength(q.options.length);
      }
      for (const q of t.reading) {
        expect(q.audio).toBeUndefined();
        expect(q.options).toHaveLength(2);
        if (q.part === 2) {
          expect(q.imageText).toContain('a ·');
          expect(q.imageText).toContain('b ·');
        } else expect(q.document).toBeTruthy();
      }
      for (const q of [...t.hearing, ...t.reading]) {
        expect(q.options[q.answer], q.id).toBeTruthy();
        expect(q.explanation).toBeTruthy();
      }
      expect(t.form.fields).toHaveLength(5);
      expect(t.form.given).toHaveLength(4);
      expect(t.letter.points).toHaveLength(3);
      expect(t.speaking.map((s) => s.part)).toEqual([1, 2, 2, 3, 3]);
      for (const s of t.speaking.filter((s) => s.part === 3)) {
        expect(s.cardLabel).toBeTruthy();
        expect(s.cardShort).toBeTruthy();
      }
      expect(goetheTrack(t).reduce((sum, i) => sum + i.seconds, 0) * 1000).toBe(
        LISTEN_MS,
      );
    },
  );

  it('question ids never collide across tests (mistakes + drafts stay unambiguous)', () => {
    const ids = GOETHE_TESTS.flatMap((t) =>
      [...t.hearing, ...t.reading].map((q) => q.id),
    );
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('grades, replays and validates against the chosen test', () => {
    const t = GOETHE_TESTS[1];
    const a = {
      ...createGoetheAttempt('exam', 1000, t.id),
      stage: 'assessment' as const,
      answers: Object.fromEntries(
        [...t.hearing, ...t.reading].map((q) => [q.id, q.answer]),
      ),
      form: t.form.fields.map((f) => f.answers[0]),
      letter: t.letter.model,
      spoken: Array(5).fill(true),
      ratings: Array(9).fill(1),
    };
    expect(gradeGoethe(a).total).toBe(100);
    expect(listeningSlot(1000, 71_000, goetheTrack(t))?.question.id).toBe(
      t.hearing[0].id,
    );
    expect(safeDraft(a)).toBeTruthy();
    expect(safeDraft({ ...a, testId: 'nope' })).toBeUndefined();
    // Test-1 question ids are invalid answers for test 2.
    expect(safeDraft({ ...a, answers: { h1: 0 } })).toBeUndefined();
    // Older drafts without testId still load as test 1.
    const { testId: _drop, ...legacy } = createGoetheAttempt('practice', 1000);
    void _drop;
    expect(safeDraft(legacy)?.testId).toBeUndefined();
    expect(wrongObjective(a)).toEqual([]);
    const wrong = {
      ...a,
      answers: {
        ...a.answers,
        [t.hearing[0].id]: (t.hearing[0].answer + 1) % 3,
      },
    };
    expect(wrongObjective(wrong).map((q) => q.id)).toEqual([t.hearing[0].id]);
  });
});
