import { describe, it, expect } from 'vitest';
import { bumpToday, todayCounts, ringValues, weekSpeakMinutes, dayProgress } from '@/lib/dailyActivity';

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

describe('haftalık konuşma', () => {
  it('son 7 günü eskiden yeniye dakikaya toplar, pencere dışını atar', () => {
    const now = new Date(2026, 8, 28, 20, 0);
    const at = (daysAgo: number, h: number) => new Date(2026, 8, 28 - daysAgo, h).getTime();
    const days = weekSpeakMinutes(
      [
        { startedAt: at(0, 9), durationMs: 120_000 },
        { startedAt: at(0, 18), durationMs: 60_000 },
        { startedAt: at(6, 10), durationMs: 30_000 },
        { startedAt: at(7, 10), durationMs: 600_000 },
      ],
      now,
    );
    expect(days).toHaveLength(7);
    expect(days[6].min).toBe(3);
    expect(days[0].min).toBe(0.5);
    expect(days.reduce((s, d) => s + d.min, 0)).toBe(3.5);
  });

  it('gün ilerlemesi üç hedefin ortalamasıdır', () => {
    expect(dayProgress({ review: 1, lesson: 0, speak: 0.5 })).toBe(0.5);
  });
});
