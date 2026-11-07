import { describe, expect, it } from 'vitest';
import { COURSE } from '@/content/course';
import { COURSE_A2 } from '@/content/a2';
import { COURSE_B1 } from '@/content/b1';
import { COURSE_EN_A1 } from '@/content/en';
import { BUILDING_SIGN, buildingKind, districtLights, litWindows, moduleLight, WINDOWS_PER_BUILDING } from './district';
import { buildBrain } from './model';

const NOW = Date.UTC(2026, 10, 8, 9);

describe('Lebendiges Wien — modules as buildings', () => {
  it('every module of every course has a building with a German sign', () => {
    for (const c of [COURSE, COURSE_A2, COURSE_B1, COURSE_EN_A1])
      for (const m of c.modules) {
        const k = buildingKind(m.id);
        expect(k, m.id).toBeDefined();
        expect(BUILDING_SIGN[k!]).toMatch(/^[A-ZÄÖÜ]/);
      }
    expect(buildingKind('m11')).toBe('doctor');
    expect(buildingKind('en-m11')).toBe('doctor');
    expect(buildingKind('a2-m10')).toBe('bank');
    expect(buildingKind('c1-m1')).toBeUndefined();
  });

  it('lights: nothing done → dark; reading alone lights at most 60 %; knowing lights more; a finished module gets at least 85 %', () => {
    const m = COURSE.modules[1];
    const none = moduleLight(m, { completed: {}, quizScores: {} });
    expect(litWindows(none.strength)).toBe(0);
    const read = moduleLight(m, { completed: Object.fromEntries(m.lessons.map((l) => [l.id, true])), quizScores: {} });
    expect(read.strength).toBeCloseTo(0.6);
    expect(read.complete).toBe(false);
    const card = { id: `v:${m.id}:x`, front: 'merhaba', back: 'Hallo', moduleId: m.id, ease: 2.5, intervalDays: 21, dueAt: NOW + 20 * 86_400_000, reps: 6, lapses: 0, createdAt: 0 };
    const brain = buildBrain({ now: NOW, cards: [card] });
    const known = moduleLight(m, { brain, completed: Object.fromEntries(m.lessons.map((l) => [l.id, true])), quizScores: {} });
    expect(known.strength).toBeGreaterThan(read.strength);
    const done = moduleLight(m, { completed: Object.fromEntries(m.lessons.map((l) => [l.id, true])), quizScores: { [m.test.id]: 100 } });
    expect(done.complete).toBe(true);
    expect(litWindows(done.strength)).toBeGreaterThanOrEqual(Math.round(0.85 * WINDOWS_PER_BUILDING));
  });

  it('one light per module, in course order', () => {
    const lights = districtLights(COURSE_A2, { completed: {}, quizScores: {} });
    expect(lights.map((l) => l.moduleId)).toEqual(COURSE_A2.modules.map((m) => m.id));
  });

  it('a word taught in two modules lights both buildings', () => {
    const [a, b] = [COURSE.modules[1], COURSE.modules[2]];
    const card = (m: typeof a) => ({ id: `v:${m.id}:hallo`, front: 'merhaba', back: 'Hallo', moduleId: m.id, ease: 2.5, intervalDays: 21, dueAt: NOW + 20 * 86_400_000, reps: 6, lapses: 0, createdAt: 0 });
    const brain = buildBrain({ now: NOW, cards: [card(a), card(b)] });
    const base = { brain, completed: {}, quizScores: {} };
    expect(moduleLight(a, base).strength).toBeGreaterThan(0);
    expect(moduleLight(b, base).strength).toBeCloseTo(moduleLight(a, base).strength);
  });
});
