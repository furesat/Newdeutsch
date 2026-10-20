import { describe, expect, it } from 'vitest';
import { addEvidence, emptyEvidenceStore, type EvidenceInput } from './evidence';
import { learningMetrics } from './learningMetrics';

const DAY = 86_400_000;
const NOW = new Date(2026, 9, 20, 12).getTime();
const ev = (over: Partial<EvidenceInput>): EvidenceInput => ({ source: 'lesson', activityId: 'a', skill: 'grammar-in-context', strength: 'recall', firstAttempt: true, assistance: [], evaluation: 'objective', correct: true, ...over });

describe('learning metrics (local, privacy-first)', () => {
  it('empty → zeros and no rates', () => {
    expect(learningMetrics(emptyEvidenceStore(), NOW)).toMatchObject({ answers: 0, firstTryRate: null, helpRate: null, productions: 0, delayedSuccesses: 0, activeDays: 0 });
  });

  it('separates independent first-try success, help use, production and delayed retention over 30 days', () => {
    let s = emptyEvidenceStore();
    s = addEvidence(s, ev({ activityId: 'a' }), NOW - 3 * DAY);
    s = addEvidence(s, ev({ activityId: 'b', correct: false }), NOW - 3 * DAY);
    s = addEvidence(s, ev({ activityId: 'c', assistance: ['hint'] }), NOW - 2 * DAY);
    s = addEvidence(s, ev({ activityId: 'a' }), NOW - DAY); // same item, later day → retention
    s = addEvidence(s, ev({ activityId: 'w', source: 'writing', skill: 'writing', strength: 'production', evaluation: 'self-report', correct: undefined, selfScore: 0.8 }), NOW);
    s = addEvidence(s, ev({ activityId: 'old' }), NOW - 40 * DAY);
    const m = learningMetrics(s, NOW);
    expect(m.answers).toBe(4);
    expect(m.firstTryRate).toBeCloseTo(2 / 3); // a, b, a: first-try objective unassisted → 2 right of 3
    expect(m.helpRate).toBeCloseTo(1 / 4);
    expect(m.productions).toBe(1);
    expect(m.delayedSuccesses).toBe(1);
    expect(m.activeDays).toBe(4);
    expect(m.bySkill['grammar-in-context']).toEqual({ right: 3, total: 4 });
  });
});
