import { describe, expect, it } from 'vitest';
import { SEG_DEG, targetRotation } from '@/features/games/gluecksrad/logic';
import { easeTimeFor, spinTickTimes } from '@/features/games/gluecksrad/sounds';
import { audio, setSoundEnabled, soundEnabled } from '@/features/games/sound';

describe('Glücksrad sounds', () => {
  it('ease solver matches the curve ends and is monotonic', () => {
    expect(easeTimeFor(0)).toBeCloseTo(0, 3);
    expect(easeTimeFor(1)).toBeCloseTo(1, 3);
    let prev = 0;
    for (let p = 0.05; p <= 1; p += 0.05) {
      const t = easeTimeFor(p);
      expect(t).toBeGreaterThanOrEqual(prev);
      prev = t;
    }
  });

  it('one peg click per segment border, slowing down towards the end', () => {
    const from = 37;
    const to = targetRotation(from, 4, 5, 3);
    const ticks = spinTickTimes(from, to, 4.2);
    expect(ticks.length).toBe(Math.floor(to / SEG_DEG) - Math.floor(from / SEG_DEG));
    expect(ticks.every((t, i) => t >= 0 && t <= 4.2 && (i === 0 || t > ticks[i - 1]))).toBe(true);
    const firstGap = ticks[1] - ticks[0];
    const lastGap = ticks.at(-1)! - ticks.at(-2)!;
    expect(lastGap).toBeGreaterThan(firstGap * 5);
  });

  it('sound can be muted per device and is a no-op without Web Audio', () => {
    localStorage.clear();
    expect(soundEnabled()).toBe(true);
    setSoundEnabled(false);
    expect(soundEnabled()).toBe(false);
    expect(audio()).toBeNull();
    setSoundEnabled(true);
    expect(soundEnabled()).toBe(true);
  });
});
