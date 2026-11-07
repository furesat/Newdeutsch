import { describe, expect, it } from 'vitest';
import { skyFor, viennaParts } from './sky';

// Wien: CET = UTC+1 (Winter), CEST = UTC+2 (Sommer)
describe('Lebendiges Wien — sky follows Vienna time and season', () => {
  it('reads Vienna local time whatever the device time zone is', () => {
    expect(viennaParts(new Date(Date.UTC(2026, 6, 1, 10, 30)))).toEqual({ month: 7, day: 1, hour: 12.5 });
    expect(viennaParts(new Date(Date.UTC(2026, 0, 15, 23, 0)))).toMatchObject({ month: 1, day: 16, hour: 0 });
  });

  it('phases: summer noon = day, June 05:00 = dawn, December 16:00 = dusk, December 21:00 = night', () => {
    expect(skyFor(new Date(Date.UTC(2026, 6, 1, 10)))).toMatchObject({ phase: 'day', season: 'summer' });
    expect(skyFor(new Date(Date.UTC(2026, 5, 15, 3)))).toMatchObject({ phase: 'dawn', season: 'summer' });
    expect(skyFor(new Date(Date.UTC(2026, 11, 10, 15)))).toMatchObject({ phase: 'dusk', season: 'winter', event: 'advent' });
    expect(skyFor(new Date(Date.UTC(2026, 11, 10, 20))).phase).toBe('night');
  });

  it('seasons and Vienna calendar: spring, autumn, Advent until the 24th, New Year from the evening of the 31st', () => {
    expect(skyFor(new Date(Date.UTC(2026, 3, 20, 10))).season).toBe('spring');
    expect(skyFor(new Date(Date.UTC(2026, 9, 20, 10))).season).toBe('autumn');
    expect(skyFor(new Date(Date.UTC(2026, 11, 24, 10))).event).toBe('advent');
    expect(skyFor(new Date(Date.UTC(2026, 11, 26, 10))).event).toBeUndefined();
    expect(skyFor(new Date(Date.UTC(2026, 11, 31, 10))).event).toBeUndefined();
    expect(skyFor(new Date(Date.UTC(2026, 11, 31, 22))).event).toBe('newyear');
    expect(skyFor(new Date(Date.UTC(2027, 0, 1, 12))).event).toBe('newyear');
  });
});
