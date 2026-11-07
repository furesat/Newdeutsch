import { describe, expect, it } from 'vitest';
import { COURSE } from '@/content/course';
import { COURSE_A2 } from '@/content/a2';
import { COURSE_B1 } from '@/content/b1';
import { COURSE_EN_A1 } from '@/content/en';
import { normalizeJourney, MAX_APPOINTMENTS } from '../journey';
import type { JourneyProfile } from '@/types/journey';
import { buildBrain } from './model';
import { MINUTES, planSession } from './plan';
import { APPOINTMENT_SCENES, WORK_CONTEXT_SCENES, pickScene } from './scenes';

const NOW = new Date(2026, 10, 7, 9);
const iso = (days: number) => {
  const d = new Date(2026, 10, 7 + days);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};
const journey = (o: Partial<JourneyProfile> = {}): JourneyProfile => normalizeJourney({ workContexts: [], ...o }, 'p1')!;
const COURSES = [COURSE, COURSE_A2, COURSE_B1, COURSE_EN_A1];

describe('one brain — scenes from appointments and work contexts', () => {
  it('every scene lesson exists, and each course has one per appointment kind and work context', () => {
    const lessons = new Map(COURSES.flatMap((c) => c.modules.flatMap((m) => m.lessons.map((l) => [l.id, c] as const))));
    for (const ids of [...Object.values(APPOINTMENT_SCENES), ...Object.values(WORK_CONTEXT_SCENES)]) {
      for (const id of ids) expect(lessons.has(id), id).toBe(true);
      for (const c of COURSES) expect(ids.filter((id) => lessons.get(id) === c), `${c.modules[0].id} ${ids}`).toHaveLength(1);
    }
  });

  it('appointments keep only kind + date: invalid dropped, duplicates removed, sorted, at most five', () => {
    const j = normalizeJourney({ appointments: [
      { kind: 'doctor', date: iso(3), note: 'Dr. Huber, Knie' }, { kind: 'doctor', date: iso(3) }, { kind: 'pizza', date: iso(1) },
      { kind: 'bank', date: 'morgen' }, ...[1, 2, 4, 5, 6].map((n) => ({ kind: 'office', date: iso(n) })),
    ] }, 'p1')!;
    expect(j.appointments).toHaveLength(MAX_APPOINTMENTS);
    expect(j.appointments![0]).toEqual({ kind: 'office', date: iso(1) });
    expect(JSON.stringify(j.appointments)).not.toContain('Huber');
  });

  it('a doctor appointment tomorrow picks the doctor lesson of the active course, even if already done', () => {
    const j = journey({ appointments: [{ kind: 'doctor', date: iso(1) }] });
    expect(pickScene({ journey: j, course: COURSE, now: NOW, completed: { 'm11-l3': true } })).toMatchObject({ lessonId: 'm11-l3', reason: 'plan.sceneAppt', vars: { kind: 'doctor', days: 1 } });
    expect(pickScene({ journey: j, course: COURSE_B1, now: NOW })?.lessonId).toBe('b1-m04-l1');
    // locked module → no scene
    expect(pickScene({ journey: j, course: COURSE, now: NOW, isOpen: (m) => m !== 'm11' })).toBeUndefined();
  });

  it('past or far appointments are ignored; a work context points to a lesson not yet done', () => {
    const far = journey({ appointments: [{ kind: 'doctor', date: iso(-1) }, { kind: 'bank', date: iso(20) }] });
    expect(pickScene({ journey: far, course: COURSE, now: NOW })).toBeUndefined();
    const work = journey({ workContexts: ['face', 'phone'] });
    expect(pickScene({ journey: work, course: COURSE_A2, now: NOW })).toMatchObject({ lessonId: 'a2-m10-l3', reason: 'plan.sceneWork', vars: { context: 'phone' } });
    expect(pickScene({ journey: work, course: COURSE_A2, now: NOW, completed: { 'a2-m10-l3': true } })).toBeUndefined();
  });

  it('the plan puts the scene right after mistakes, never twice, and keeps speaking time', () => {
    const scene = pickScene({ journey: journey({ appointments: [{ kind: 'doctor', date: iso(0) }] }), course: COURSE, now: NOW })!;
    const brain = buildBrain({ now: NOW.getTime(), course: COURSE });
    const plan = planSession({ brain, minutes: 20, dueMistakes: 2, course: COURSE, scene });
    expect(plan.map((b) => b.kind).slice(0, 2)).toEqual(['mistakes', 'scene']);
    expect(plan.filter((b) => b.to === '/lesson/m11-l3')).toHaveLength(1);
    expect(plan.some((b) => b.kind === 'speak')).toBe(true);
    const short = planSession({ brain, minutes: 5, dueMistakes: 2, course: COURSE, scene });
    expect(short.some((b) => b.kind === 'scene')).toBe(false);
    expect(MINUTES.scene + MINUTES.speak).toBeLessThanOrEqual(12);
    expect(planSession({ brain, minutes: 12, dueMistakes: 0, course: COURSE, scene }).map((b) => b.kind)).toContain('scene');
  });
});
