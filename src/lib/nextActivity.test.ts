import { describe, expect, it } from 'vitest';
import { COURSE_A2 } from '@/content/a2';
import { addEvidence, emptyEvidenceStore, type EvidenceInput } from './evidence';
import { recommendNext, type NextInput } from './nextActivity';

const DAY = 86_400_000;
const NOW = new Date(2026, 9, 20, 12).getTime();
const m1 = COURSE_A2.modules[0];
const ev = (over: Partial<EvidenceInput>): EvidenceInput => ({ source: 'lesson', activityId: 'a', skill: 'grammar-in-context', strength: 'recall', firstAttempt: true, assistance: [], evaluation: 'objective', correct: true, ...over });
const base = (over: Partial<NextInput> = {}): NextInput => ({
  course: COURSE_A2,
  completed: {},
  isOpen: () => true,
  evidence: emptyEvidenceStore(),
  dueCards: 0,
  dueMistakes: 0,
  assessedQuizScores: {},
  now: NOW,
  ...over,
});

describe('next activity (deterministic, explained)', () => {
  it('fresh learner → first lesson, with a reason', () => {
    const [r] = recommendNext(base());
    expect(r).toMatchObject({ id: `lesson:${m1.lessons[0].id}`, to: `/lesson/${m1.lessons[0].id}`, reason: 'na.next' });
  });

  it('same input → same decision', () => {
    expect(recommendNext(base({ dueCards: 12 }))).toEqual(recommendNext(base({ dueCards: 12 })));
  });

  it('many due mistakes come first, then many due cards', () => {
    const list = recommendNext(base({ dueMistakes: 4, dueCards: 15 }));
    expect(list.map((r) => r.id).slice(0, 2)).toEqual(['mistakes', 'review']);
    expect(list[0].vars).toEqual({ n: 4 });
  });

  it('a lesson clicked through without independent answers is offered for a check', () => {
    const l = m1.lessons[0];
    const [r] = recommendNext(base({ completed: { [l.id]: true } }));
    expect(r).toMatchObject({ id: `check:${l.id}`, reason: 'na.unmeasured' });
  });

  it('yesterday’s first evidence → delayed re-check today (retention)', () => {
    const l = m1.lessons[0];
    let s = emptyEvidenceStore();
    s = addEvidence(s, ev({ ref: l.id, activityId: 'a' }), NOW - DAY);
    s = addEvidence(s, ev({ ref: l.id, activityId: 'b' }), NOW - DAY);
    s = addEvidence(s, ev({ ref: l.id, activityId: 'c', strength: 'recognition' }), NOW - DAY);
    const [r] = recommendNext(base({ completed: { [l.id]: true }, evidence: s }));
    expect(r).toMatchObject({ id: `delayed:${l.id}`, reason: 'na.delayed' });
  });

  it('all lessons done and no shuffled test score → module test', () => {
    const completed = Object.fromEntries(m1.lessons.map((l) => [l.id, true]));
    let s = emptyEvidenceStore();
    for (const l of m1.lessons) for (const a of ['a', 'b']) s = addEvidence(s, ev({ ref: l.id, activityId: `${l.id}${a}` }), NOW - 3 * DAY);
    for (const l of m1.lessons) s = addEvidence(s, ev({ ref: l.id, activityId: `${l.id}z` }), NOW - DAY);
    const [r] = recommendNext(base({ completed, evidence: s }));
    expect(r).toMatchObject({ id: `test:${m1.id}`, to: `/module/${m1.id}?test=1`, reason: 'na.test' });
  });

  it('skipped ids are left out (learner chose another suggestion)', () => {
    const first = recommendNext(base())[0];
    const other = recommendNext(base({ skip: [first.id] }))[0];
    expect(other.id).not.toBe(first.id);
  });

  it('exam within 28 days moves exam practice up, but not above due mistakes', () => {
    const list = recommendNext(base({ dueMistakes: 3, exam: { id: 'goethe-a2', date: new Date(NOW + 10 * DAY).toISOString().slice(0, 10) } }));
    expect(list.map((r) => r.id).slice(0, 2)).toEqual(['mistakes', 'exam']);
    expect(list[1]).toMatchObject({ to: '/exam?mode=goethe-a2', vars: { d: 10 } });
  });
});
