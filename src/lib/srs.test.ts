import { describe, it, expect } from 'vitest';
import { scheduleCard, newCard, isDue } from './srs';

const NOW = 1_700_000_000_000;
const DAY = 86_400_000;
const base = { ease: 2.5, intervalDays: 0, reps: 0, lapses: 0 };

describe('scheduleCard', () => {
  it('"again" kartı 10 dk sonraya erteler ve lapses artırır', () => {
    const r = scheduleCard({ ...base, intervalDays: 6, reps: 3 }, 'again', NOW);
    expect(r.lapses).toBe(1);
    expect(r.reps).toBe(0);
    expect(r.dueAt).toBe(NOW + 10 * 60_000);
    expect(r.ease).toBeLessThan(2.5);
  });

  it('ilk "good" → 1 gün, ikinci → 3 gün', () => {
    const first = scheduleCard(base, 'good', NOW);
    expect(first.intervalDays).toBe(1);
    expect(first.dueAt).toBe(NOW + DAY);

    const second = scheduleCard({ ...base, reps: 1, intervalDays: 1 }, 'good', NOW);
    expect(second.intervalDays).toBe(3);
  });

  it('sonraki "good"lar interval * ease ile büyür', () => {
    const r = scheduleCard({ ...base, reps: 2, intervalDays: 3, ease: 2.5 }, 'good', NOW);
    expect(r.intervalDays).toBe(Math.round(3 * 2.5));
  });

  it('"easy" ease’i artırır', () => {
    const r = scheduleCard({ ...base, reps: 2, intervalDays: 3 }, 'easy', NOW);
    expect(r.ease).toBeGreaterThan(2.5);
  });

  it('"hard" ease’i düşürür, ease MIN_EASE altına inmez', () => {
    let card = { ...base, ease: 1.35, intervalDays: 2, reps: 2 };
    const r = scheduleCard(card, 'hard', NOW);
    expect(r.ease).toBeGreaterThanOrEqual(1.3);
  });

  it('interval en az 1 gün', () => {
    const r = scheduleCard(base, 'hard', NOW);
    expect(r.intervalDays).toBeGreaterThanOrEqual(1);
  });
});

describe('newCard & isDue', () => {
  it('yeni kart hemen vadesi gelmiş sayılır', () => {
    const c = newCard({ id: 'x', front: 'a', back: 'b', moduleId: 'm01' }, NOW);
    expect(c.reps).toBe(0);
    expect(isDue(c, NOW)).toBe(true);
  });

  it('ileri tarihli kart vadesi gelmemiş', () => {
    const c = newCard({ id: 'x', front: 'a', back: 'b', moduleId: 'm01' }, NOW + DAY);
    expect(isDue(c, NOW)).toBe(false);
  });
});
