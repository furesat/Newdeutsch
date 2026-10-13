import { describe, expect, it } from 'vitest';
import { COURSE, COURSE_A2, COURSE_B1, courseForLevel, courseOfModule, getDictionary, getLesson, getModule, nextModuleOf } from '@/content/course';
import { isModuleOpen } from '@/lib/moduleAccess';
import { buildPracticeRound, normalizePracticeStore } from '@/lib/smartPractice';

const lessons = COURSE_B1.modules.flatMap((m) => m.lessons);
const exercises = lessons.flatMap((l) => l.blocks.flatMap((b) => (b.type === 'exercise' ? b.items : [])));

describe('B1 course', () => {
  it('ids are b1-prefixed and never clash with A1/A2', () => {
    const lower = new Set(
      [COURSE, COURSE_A2].flatMap((c) => [...c.modules.map((m) => m.id), ...c.modules.flatMap((m) => m.lessons.map((l) => l.id)), ...c.modules.map((m) => m.test.id)]),
    );
    for (const m of COURSE_B1.modules) {
      expect(m.id).toMatch(/^b1-m\d\d$/);
      expect(m.test.id).toBe(`${m.id}-test`);
      expect(lower.has(m.id)).toBe(false);
      for (const l of m.lessons) {
        expect(l.id.startsWith(`${m.id}-l`)).toBe(true);
        expect(lower.has(l.id)).toBe(false);
      }
    }
  });

  it('every lesson has vocab, grammar, dialogue, reading, a varied exercise block and a speaking task', () => {
    for (const l of lessons) {
      const types = new Set(l.blocks.map((b) => b.type));
      for (const t of ['vocab', 'grammar', 'dialogue', 'reading', 'exercise', 'speaking'] as const) expect(types.has(t), `${l.id} ${t}`).toBe(true);
      const kinds = new Set(l.blocks.flatMap((b) => (b.type === 'exercise' ? b.items.map((e) => e.kind) : [])));
      for (const k of ['fill', 'mc', 'match', 'order', 'tf', 'translate', 'dictation'] as const) expect(kinds.has(k), `${l.id} ${k}`).toBe(true);
    }
    expect(exercises.filter((e) => 'audioText' in e && e.audioText).length).toBeGreaterThanOrEqual(lessons.length * 2);
    for (const m of COURSE_B1.modules) expect(m.test.items.length).toBeGreaterThanOrEqual(12);
  });

  it('mc answers point at a real option; order answers use exactly the given words', () => {
    for (const e of [...exercises, ...COURSE_B1.modules.flatMap((m) => m.test.items)]) {
      if (e.kind === 'mc') expect(e.options[e.correctIndex]).toBeTruthy();
      if (e.kind === 'order') expect(e.words.join(' ')).toBe(e.answer);
    }
  });

  it('B1 vocab is new (not already taught in A1/A2) and has a Turkish meaning different from the German', () => {
    const lowerVocab = new Set(
      [COURSE, COURSE_A2].flatMap((c) => c.modules.flatMap((m) => m.lessons.flatMap((l) => l.blocks.flatMap((b) => (b.type === 'vocab' ? b.items.map((i) => i.de) : []))))),
    );
    const seen = new Set<string>();
    for (const l of lessons)
      for (const b of l.blocks)
        if (b.type === 'vocab')
          for (const i of b.items) {
            expect(lowerVocab.has(i.de), i.de).toBe(false);
            expect(seen.has(i.de), `duplicate ${i.de}`).toBe(false);
            seen.add(i.de);
            expect(i.tr.trim().toLowerCase()).not.toBe(i.de.toLowerCase());
          }
  });

  it('routes, helpers, lock and dictionary resolve B1 within its own course', () => {
    expect(getModule('b1-m01')?.titleDe).toBe('Lebenswege & Erinnerungen');
    expect(getModule('b1-m02')?.titleDe).toBe('Arbeitswelt & Bewerbung');
    expect(nextModuleOf('b1-m01')?.id).toBe('b1-m02');
    expect(nextModuleOf('b1-m02')?.id).toBe('b1-m03');
    expect(nextModuleOf('b1-m03')?.id).toBe('b1-m04');
    expect(nextModuleOf('b1-m04')?.id).toBe('b1-m05');
    expect(nextModuleOf('b1-m05')?.id).toBe('b1-m06');
    expect(nextModuleOf('b1-m06')?.id).toBe('b1-m07');
    expect(nextModuleOf('b1-m07')?.id).toBe('b1-m08');
    expect(nextModuleOf('b1-m08')?.id).toBe('b1-m09');
    expect(nextModuleOf('b1-m09')?.id).toBe('b1-m10');
    expect(nextModuleOf('b1-m10')?.id).toBe('b1-m11');
    expect(nextModuleOf('b1-m11')?.id).toBe('b1-m12');
    expect(nextModuleOf('b1-m12')?.id).toBe('b1-m13');
    expect(nextModuleOf('b1-m13')).toBeUndefined();
    expect(getLesson('b1-m01-l2')?.module.id).toBe('b1-m01');
    expect(courseOfModule('b1-m01')).toBe(COURSE_B1);
    expect(courseForLevel('B1')).toBe(COURSE_B1);
    expect(nextModuleOf('a2-m13')).toBeUndefined();
    expect(isModuleOpen({ unlockedModules: [] }, { moduleLock: true }, 'b1-m01')).toBe(true);
    expect(getDictionary().find((d) => d.de === 'das Heimweh')?.level).toBe('B1');
    expect(buildPracticeRound(COURSE_B1, 'b1-m01', normalizePracticeStore({})).items.length).toBeGreaterThan(0);
  });
});
