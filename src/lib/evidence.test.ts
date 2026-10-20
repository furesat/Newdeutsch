import { describe, expect, it } from 'vitest';
import { addEvidence, emptyEvidenceStore, evidenceShape, isValidForMastery, MAX_EVIDENCE, normalizeEvidenceStore, summarize, type EvidenceInput } from './evidence';

const DAY = 86_400_000;
const T0 = new Date(2026, 9, 20, 10).getTime();
const input = (over: Partial<EvidenceInput> = {}): EvidenceInput => ({
  source: 'lesson',
  activityId: 'q1',
  ref: 'm01-l1',
  skill: 'grammar-in-context',
  strength: 'recall',
  firstAttempt: true,
  assistance: [],
  evaluation: 'objective',
  correct: true,
  ...over,
});

describe('evidence rules', () => {
  it('only objective, first, unassisted answers count for mastery', () => {
    expect(isValidForMastery(input())).toBe(true);
    expect(isValidForMastery(input({ firstAttempt: false }))).toBe(false);
    expect(isValidForMastery(input({ assistance: ['hint'] }))).toBe(false);
    expect(isValidForMastery(input({ evaluation: 'self-report', correct: undefined, selfScore: 1 }))).toBe(false);
    expect(isValidForMastery(input({ evaluation: 'ai-suggested' }))).toBe(false);
    expect(isValidForMastery(input({ source: 'mistake-review' }))).toBe(false);
    expect(isValidForMastery(input({ source: 'game' }))).toBe(false);
  });

  it('maps exercise kinds to skill + strength', () => {
    expect(evidenceShape({ kind: 'mc', promptMd: '', options: ['a', 'b'], correctIndex: 0 })).toEqual({ skill: 'grammar-in-context', strength: 'recognition' });
    expect(evidenceShape({ kind: 'mc', promptMd: '', options: ['a', 'b'], correctIndex: 0, audioText: 'x' }).skill).toBe('listening');
    expect(evidenceShape({ kind: 'dictation', audioText: 'x', answer: 'x' }).strength).toBe('recall');
    expect(evidenceShape({ kind: 'translate', direction: 'tr-de', prompt: 'x', answer: 'y' }).skill).toBe('vocabulary-recall');
  });

  it('marks repeats, caps the store and never trusts stored flags', () => {
    let s = addEvidence(emptyEvidenceStore(), input(), T0);
    s = addEvidence(s, input(), T0 + 1);
    expect(s.items.map((e) => e.repeat)).toEqual([false, true]);
    for (let i = 0; i < MAX_EVIDENCE + 5; i++) s = addEvidence(s, input({ activityId: `x${i}` }), T0 + 10 + i);
    expect(s.items).toHaveLength(MAX_EVIDENCE);
    const forged = normalizeEvidenceStore({ items: [{ ...s.items[0], assistance: ['hint'], validForMastery: true }, { id: 1 }, 'x'] });
    expect(forged.items).toHaveLength(1);
    expect(forged.items[0].validForMastery).toBe(false);
    expect(normalizeEvidenceStore(null).items).toEqual([]);
  });
});

describe('mastery summary', () => {
  const build = (list: [Partial<EvidenceInput>, number][]) => {
    let s = emptyEvidenceStore();
    for (const [over, at] of list) s = addEvidence(s, input(over), at);
    return s.items;
  };

  it('no evidence → not assessed; seeing/self-report alone → still not assessed', () => {
    expect(summarize([]).status).toBe('not-assessed');
    const self = build([[{ evaluation: 'self-report', correct: undefined, selfScore: 1, source: 'writing' }, T0]]);
    expect(summarize(self, T0).status).toBe('not-assessed');
    expect(summarize(self, T0).selfReports).toBe(1);
  });

  it('assisted or repeated answers do not make a skill demonstrated', () => {
    const ev = build([
      [{ activityId: 'a', assistance: ['hint'] }, T0],
      [{ activityId: 'b', firstAttempt: false }, T0],
      [{ activityId: 'c', strength: 'recognition' }, T0],
    ]);
    const s = summarize(ev, T0);
    expect(s.status).toBe('practising');
    expect(s.assistedCorrect).toBe(2);
  });

  it('the same question answered three times is one vote', () => {
    const ev = build([[{ activityId: 'a' }, T0], [{ activityId: 'a' }, T0 + 1], [{ activityId: 'a' }, T0 + 2]]);
    expect(summarize(ev, T0).assessedItems).toBe(1);
    expect(summarize(ev, T0).status).toBe('practising');
  });

  it('provisional on day one, demonstrated after a later-day success, review due after 3 weeks', () => {
    const day1 = build([[{ activityId: 'a' }, T0], [{ activityId: 'b', strength: 'recognition' }, T0], [{ activityId: 'c', correct: false }, T0], [{ activityId: 'd' }, T0]]);
    expect(summarize(day1, T0).status).toBe('provisional');
    const later = [...day1, ...build([[{ activityId: 'e' }, T0 + 2 * DAY]])];
    expect(summarize(later, T0 + 2 * DAY).status).toBe('demonstrated');
    expect(summarize(later, T0 + 30 * DAY).status).toBe('review-due');
  });

  it('low accuracy stays practising and measurement quality grows with items', () => {
    const ev = build([[{ activityId: 'a' }, T0], [{ activityId: 'b' }, T0], [{ activityId: 'c', correct: false }, T0], [{ activityId: 'd', correct: false }, T0]]);
    expect(summarize(ev, T0).status).toBe('practising');
    expect(summarize(ev, T0).quality).toBe('low');
  });
});
