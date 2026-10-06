import { describe, expect, it } from 'vitest';
import { COURSE, COURSE_A2, courseForLevel, courseOfModule, getDictionary, getLesson, getModule, nextModuleOf } from '@/content/course';
import { isModuleOpen } from '@/lib/moduleAccess';
import { buildPracticeRound, normalizePracticeStore } from '@/lib/smartPractice';

const lessons = COURSE_A2.modules.flatMap((m) => m.lessons);
const exercises = lessons.flatMap((l) => l.blocks.flatMap((b) => (b.type === 'exercise' ? b.items : [])));

describe('A2 course', () => {
  it('ids are a2-prefixed and never clash with A1', () => {
    const a1 = new Set([...COURSE.modules.map((m) => m.id), ...COURSE.modules.flatMap((m) => m.lessons.map((l) => l.id)), ...COURSE.modules.map((m) => m.test.id)]);
    for (const m of COURSE_A2.modules) {
      expect(m.id).toMatch(/^a2-m\d\d$/);
      expect(m.test.id).toBe(`${m.id}-test`);
      expect(a1.has(m.id)).toBe(false);
      for (const l of m.lessons) {
        expect(l.id.startsWith(`${m.id}-l`)).toBe(true);
        expect(a1.has(l.id)).toBe(false);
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
    const listening = exercises.filter((e) => 'audioText' in e && e.audioText);
    expect(listening.length).toBeGreaterThanOrEqual(lessons.length * 2);
    for (const m of COURSE_A2.modules) expect(m.test.items.length).toBeGreaterThanOrEqual(10);
  });

  it('mc answers point at a real option; order answers use exactly the given words', () => {
    for (const e of [...exercises, ...COURSE_A2.modules.flatMap((m) => m.test.items)]) {
      if (e.kind === 'mc') expect(e.options[e.correctIndex]).toBeTruthy();
      if (e.kind === 'order') expect(e.words.join(' ')).toBe(e.answer);
    }
  });

  it('routes and helpers resolve A2 modules within their own course', () => {
    expect(getModule('a2-m01')?.titleDe).toBe('Von früher erzählen');
    expect(getLesson('a2-m01-l2')?.module.id).toBe('a2-m01');
    expect(courseOfModule('a2-m01')).toBe(COURSE_A2);
    expect(courseOfModule('m03')).toBe(COURSE);
    expect(courseForLevel('A2')).toBe(COURSE_A2);
    expect(courseForLevel('C1')).toBeUndefined();
    expect(nextModuleOf('m14')).toBeUndefined();
    expect(nextModuleOf('a2-m01')?.id).toBe(COURSE_A2.modules[1]?.id);
  });

  it('first A2 module stays open even with the module lock on', () => {
    expect(isModuleOpen({ unlockedModules: [] }, { moduleLock: true }, 'a2-m01')).toBe(true);
    expect(isModuleOpen({ unlockedModules: [] }, { moduleLock: true }, 'm05')).toBe(false);
  });

  it('A2 vocab reaches the dictionary with level A2 and smart practice works on it', () => {
    const entry = getDictionary().find((d) => d.de === 'die Ausbildung');
    expect(entry?.level).toBe('A2');
    const round = buildPracticeRound(COURSE_A2, 'a2-m01', normalizePracticeStore({}));
    expect(round.items.length).toBeGreaterThan(0);
  });
});

describe('role speakers get a matching voice', () => {
  it('job roles resolve by form (Verkäufer → m, Verkäuferin / Ärztin → f)', async () => {
    const { speakerGender } = await import('@/content/speakerGenders');
    expect(speakerGender('Verkäufer')).toBe('m');
    expect(speakerGender('Verkäuferin')).toBe('f');
    expect(speakerGender('Ärztin')).toBe('f');
    expect(speakerGender('Frau Dr. Huber')).toBe('f');
    expect(speakerGender('Termin')).toBeUndefined();
  });
});
