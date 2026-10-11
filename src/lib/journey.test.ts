import { describe, expect, it } from 'vitest';
import { backfillJourney, normalizeJourney, railMinutes, railWeights } from './journey';
import type { JourneyProfile } from '@/types/journey';

const today = new Date(2026, 9, 6);
const base = (over: Partial<JourneyProfile> = {}): JourneyProfile => ({
  ...backfillJourney('p1', { level: 'A1', dailyGoalMinutes: 20 }, 0),
  needsSetup: undefined,
  ...over,
});
const sum = (w: Record<string, number>) => Object.values(w).reduce((a, b) => a + b, 0);

describe('journey profile', () => {
  it('backfills old profiles from level and daily goal, flagged for setup', () => {
    const j = backfillJourney('p1', { level: 'C1', dailyGoalMinutes: 30 }, 5);
    expect(j).toMatchObject({ profileId: 'p1', currentLevel: 'C1', dailyGoalMinutes: 30, destinationCountry: 'UNDECIDED', journeyStage: 'exploring', needsSetup: true });
    expect(backfillJourney('p2', {}).currentLevel).toBe('A1');
  });

  it('normalizes stored values and drops invalid fields', () => {
    expect(normalizeJourney(null, 'p1')).toBeNull();
    const j = normalizeJourney({
      destinationCountry: 'FR', primaryGoal: 'skilled-work', secondaryGoals: ['skilled-work', 'family', 'x', 'family'],
      currentLevel: 'B1', targetLevel: 'A0', examProvider: 'oesd', examDate: '2026-13-40', arrivalDate: '2026-11-01',
      workContexts: ['phone', ' phone ', '', 3], dailyGoalMinutes: 9999, journeyStage: 'nope', profileId: 'other',
    }, 'p1')!;
    expect(j.profileId).toBe('p1');
    expect(j.destinationCountry).toBe('UNDECIDED');
    expect(j.secondaryGoals).toEqual(['family']);
    expect(j.targetLevel).toBeUndefined();
    expect(j.examProvider).toBe('oesd');
    expect(j.examDate).toBeUndefined();
    expect(j.arrivalDate).toBe('2026-11-01');
    expect(j.workContexts).toEqual(['phone']);
    expect(j.dailyGoalMinutes).toBe(240);
    expect(j.journeyStage).toBe('exploring');
  });
});

describe('rail weights (deterministic planner, research §10)', () => {
  it('exam in <30 days → exam 55 / core 25 / work 10 / life 10', () => {
    const r = railWeights(base({ examDate: '2026-10-20', primaryGoal: 'skilled-work' }), today);
    expect(r.situation).toBe('exam-soon');
    expect(r.weights).toEqual({ exam: 55, core: 25, work: 10, life: 10 });
  });

  it('exam in 2–4 months and coming for work → core 35 / exam 25 / work 25 / life 15', () => {
    const r = railWeights(base({ examDate: '2027-01-10', professionTrack: 'hotel' }), today);
    expect(r.situation).toBe('exam-months-work');
    expect(r.weights).toEqual({ exam: 25, core: 35, work: 25, life: 15 });
  });

  it('moving in <30 days → work 35 / life 35 / core 20 / exam 10', () => {
    const r = railWeights(base({ arrivalDate: '2026-10-25', primaryGoal: 'skilled-work' }), today);
    expect(r.situation).toBe('moving-soon');
    expect(r.weights).toEqual({ exam: 10, core: 20, work: 35, life: 35 });
  });

  it('arrived and working → work 40 / life 40 / core 15 / exam 5', () => {
    const r = railWeights(base({ arrivalDate: '2026-09-01', workStartDate: '2026-09-15', professionTrack: 'pflege' }), today);
    expect(r.situation).toBe('newly-arrived-working');
    expect(r.weights).toEqual({ exam: 5, core: 15, work: 40, life: 40 });
  });

  it('no work goal → work share moves to life; always sums to 100', () => {
    const r = railWeights(base({ examDate: '2026-10-20', primaryGoal: 'family' }), today);
    expect(r.weights.work).toBe(0);
    expect(r.weights.life).toBe(20);
    for (const j of [base(), base({ examProvider: 'goethe' }), base({ journeyStage: 'employed' })]) {
      expect(sum(railWeights(j, today).weights)).toBe(100);
    }
  });

  it('past exam dates do not count as upcoming', () => {
    expect(railWeights(base({ examDate: '2026-09-01' }), today).situation).toBe('baseline');
  });

  it('splits minutes to the daily goal, zero rails stay zero', () => {
    const m = railMinutes({ exam: 55, core: 25, work: 0, life: 20 }, 15);
    expect(sum(m)).toBe(15);
    expect(m.work).toBe(0);
    expect(m.exam).toBeGreaterThanOrEqual(8);
  });
});

describe('journey stage + course level', () => {
  it('derives the stage from dates and goals', async () => {
    const { deriveStage, courseLevelFor, suggestTargetLevel } = await import('./journey');
    expect(deriveStage(base(), today)).toBe('exploring');
    expect(deriveStage(base({ examDate: '2026-11-01' }), today)).toBe('pre-exam');
    expect(deriveStage(base({ arrivalDate: '2026-12-01' }), today)).toBe('post-exam-pre-arrival');
    expect(deriveStage(base({ arrivalDate: '2026-09-01' }), today)).toBe('newly-arrived');
    expect(deriveStage(base({ arrivalDate: '2026-09-01', professionTrack: 'it' }), today)).toBe('job-search');
    expect(deriveStage(base({ arrivalDate: '2025-01-01' }), today)).toBe('long-term-integration');
    expect(deriveStage(base({ workStartDate: '2026-10-01' }), today)).toBe('employed');
    expect(courseLevelFor('B1')).toBe('B1');
    expect(courseLevelFor('A2')).toBe('A2');
    expect(courseLevelFor('A1')).toBe('A1');
    expect(courseLevelFor('B2')).toBe('C1');
    expect(suggestTargetLevel('A0')).toBe('A1');
    expect(suggestTargetLevel('A2')).toBe('B1');
    expect(suggestTargetLevel('A1', 'B1')).toBe('B1');
  });
});
