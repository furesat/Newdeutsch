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

describe('sound after switching apps', () => {
  it('starts a fresh audio context after the page was hidden (iOS interrupted context)', async () => {
    const { vi } = await import('vitest');
    const made: FakeCtx[] = [];
    class FakeNode {
      context: unknown;
      gain = { value: 1, setTargetAtTime: () => undefined };
      threshold = { value: 0 };
      ratio = { value: 0 };
      constructor(c: unknown) {
        this.context = c;
      }
      connect(n: unknown) {
        return n;
      }
      disconnect() {}
    }
    class FakeCtx {
      state: string = 'running';
      currentTime = 0;
      sampleRate = 44100;
      destination = {};
      constructor() {
        made.push(this);
      }
      createGain() {
        return new FakeNode(this);
      }
      createDynamicsCompressor() {
        return new FakeNode(this);
      }
      resume = vi.fn(async () => {
        this.state = 'running';
      });
      suspend = vi.fn(async () => {
        this.state = 'suspended';
      });
      close = vi.fn(async () => {
        this.state = 'closed';
      });
    }
    vi.stubGlobal('AudioContext', FakeCtx);
    localStorage.clear();
    vi.resetModules();
    const snd = await import('@/features/games/sound');
    const first = snd.audio()!.ctx as unknown as FakeCtx;
    expect(made).toHaveLength(1);

    // Interrupted (Safari) → resumed on the next sound.
    first.state = 'interrupted';
    snd.audio();
    expect(first.resume).toHaveBeenCalled();

    // App switch: hidden → visible → next sound uses a new context, old one closed.
    Object.defineProperty(document, 'visibilityState', { configurable: true, value: 'hidden' });
    document.dispatchEvent(new Event('visibilitychange'));
    expect(first.suspend).toHaveBeenCalled();
    Object.defineProperty(document, 'visibilityState', { configurable: true, value: 'visible' });
    document.dispatchEvent(new Event('visibilitychange'));
    const second = snd.audio()!.ctx as unknown as FakeCtx;
    expect(second).not.toBe(first);
    expect(first.close).toHaveBeenCalled();
    vi.unstubAllGlobals();
  });
});

describe('game music', () => {
  it('has its own device switch and is silent without Web Audio', async () => {
    const { vi } = await import('vitest');
    vi.resetModules();
    const { musicEnabled, setMusicEnabled, startMusic } = await import('@/features/games/music');
    const { SHOW_BED } = await import('@/features/games/sounds/tracks');
    localStorage.clear();
    expect(musicEnabled()).toBe(true);
    setMusicEnabled(false);
    expect(musicEnabled()).toBe(false);
    setMusicEnabled(true);
    const stop = startMusic(SHOW_BED);
    expect(typeof stop).toBe('function');
    stop();
  });
});
