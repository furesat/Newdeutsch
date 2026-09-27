import { describe, it, expect } from 'vitest';
import { bumpToday, todayCounts, ringValues } from '@/lib/dailyActivity';

describe('dailyActivity', () => {
  const day1 = new Date(2026, 8, 27, 10);
  const day2 = new Date(2026, 8, 28, 9);

  it('gün değişince sayaçlar sıfırlanır', () => {
    let t = bumpToday(undefined, 'reviews', day1);
    t = bumpToday(t, 'reviews', day1);
    t = bumpToday(t, 'lessons', day1);
    expect(todayCounts(t, day1)).toEqual({ reviews: 2, lessons: 1 });
    expect(todayCounts(t, day2)).toEqual({ reviews: 0, lessons: 0 });
    expect(bumpToday(t, 'lessons', day2)).toEqual({ date: '2026-09-28', reviews: 0, lessons: 1 });
  });

  it('halka değerleri 0–1; kart yoksa tekrar halkası dolu', () => {
    expect(ringValues({ reviews: 8, due: 4, lessons: 0, speakMin: 2.5 })).toEqual({ review: 8 / 12, lesson: 0, speak: 0.5 });
    expect(ringValues({ reviews: 0, due: 0, lessons: 3, speakMin: 40 })).toEqual({ review: 1, lesson: 1, speak: 1 });
    expect(ringValues({ reviews: 0, due: 5, lessons: 0, speakMin: 0 }).review).toBe(0);
  });
});
