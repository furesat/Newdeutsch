// Glücksrad sound set — game-show style, synthesized (see ../sound.ts).
import { SEG_DEG } from './logic';
import { bus, hz, noise, tone } from '../sound';

/** CSS cubic-bezier(x1, y1, x2, y2) of the wheel spin. */
export const SPIN_EASE = [0.12, 0.67, 0.12, 1] as const;

function bez(s: number, p1: number, p2: number): number {
  const u = 1 - s;
  return 3 * u * u * s * p1 + 3 * u * s * s * p2 + s * s * s;
}

/** Time fraction (0–1) at which the eased progress reaches `p`. */
export function easeTimeFor(p: number, [x1, y1, x2, y2]: readonly number[] = SPIN_EASE): number {
  let lo = 0;
  let hi = 1;
  for (let i = 0; i < 40; i++) {
    const mid = (lo + hi) / 2;
    if (bez(mid, y1, y2) < p) lo = mid;
    else hi = mid;
  }
  return bez((lo + hi) / 2, x1, x2);
}

/** Seconds (from spin start) at which a segment border passes the pointer — one peg click each. */
export function spinTickTimes(from: number, to: number, durationSec: number): number[] {
  if (to <= from) return [];
  const out: number[] = [];
  for (let k = Math.floor(from / SEG_DEG) + 1; k * SEG_DEG <= to; k++) {
    out.push(easeTimeFor((k * SEG_DEG - from) / (to - from)) * durationSec);
  }
  return out;
}

/** Spin: whoosh + one peg click per segment border, slowing with the wheel. Returns a cancel. */
export function playSpin(from: number, to: number, durationSec: number): () => void {
  noise({ dur: 0.45, freq: 300, to: 2400, q: 0.8, gain: 0.18 });
  tone({ freq: 90, to: 55, dur: 0.25, type: 'sine', gain: 0.3 });
  const b = bus();
  if (!b) return () => undefined;
  const times = spinTickTimes(from, to, durationSec);
  times.forEach((t, i) => {
    const gap = i ? t - times[i - 1] : 0.05;
    // Fast clicks are lighter; the last slow ones knock harder.
    const g = Math.min(0.32, 0.08 + gap * 0.9);
    noise({ at: t, dur: 0.035, freq: 3800, q: 5, gain: g, dest: b.node });
    tone({ at: t, freq: 1700, to: 1100, dur: 0.03, type: 'square', gain: g * 0.35, dest: b.node });
  });
  return b.stop;
}

function bell(at: number, freq: number, gain = 0.22): void {
  tone({ at, freq, dur: 0.9, type: 'sine', gain });
  tone({ at, freq: freq * 2.76, dur: 0.35, type: 'sine', gain: gain * 0.35 });
  tone({ at, freq: freq * 5.4, dur: 0.12, type: 'sine', gain: gain * 0.15 });
}

/** Wheel stopped on a points segment: short "ta-daa". */
export function playLandPoints(value: number): void {
  const lift = value >= 900 ? 4 : value >= 600 ? 2 : 0;
  tone({ freq: hz(3 + lift), dur: 0.12, type: 'triangle', gain: 0.22 });
  tone({ at: 0.11, freq: hz(10 + lift), dur: 0.35, type: 'triangle', gain: 0.24 });
}

/** One ding per revealed tile. */
export function playLetterHit(count: number): void {
  for (let i = 0; i < Math.min(count, 8); i++) bell(i * 0.17, hz(15 + (i % 3) * 2));
}

export function playMiss(): void {
  tone({ freq: 140, dur: 0.22, type: 'square', gain: 0.16 });
  tone({ at: 0.26, freq: 120, dur: 0.32, type: 'square', gain: 0.16 });
}

export function playBankrupt(): void {
  tone({ freq: 420, to: 55, dur: 1.1, type: 'sawtooth', gain: 0.18 });
  tone({ freq: 210, to: 40, dur: 1.1, type: 'square', gain: 0.08, detune: 12 });
  noise({ at: 0.05, dur: 0.9, freq: 800, to: 120, q: 0.6, gain: 0.12 });
}

/** "Aussetzen": two falling tones (uh-oh). */
export function playLoseTurn(): void {
  tone({ freq: hz(3), dur: 0.22, type: 'triangle', gain: 0.24 });
  tone({ at: 0.24, freq: hz(-2), to: hz(-4), dur: 0.42, type: 'triangle', gain: 0.24 });
}

export function playJoker(): void {
  [12, 16, 19, 24, 28, 31].forEach((n, i) => tone({ at: i * 0.06, freq: hz(n), dur: 0.35, type: 'sine', gain: 0.14 }));
  noise({ dur: 0.6, freq: 7000, to: 11000, q: 2, gain: 0.05 });
}

/** Joker saved a mistake: soft shield shimmer. */
export function playJokerUsed(): void {
  tone({ freq: hz(7), to: hz(19), dur: 0.4, type: 'sine', gain: 0.16 });
  noise({ dur: 0.4, freq: 6000, q: 3, gain: 0.04 });
}

/** Buying a vowel: coin. */
export function playCoin(): void {
  tone({ freq: hz(14), dur: 0.08, type: 'square', gain: 0.1 });
  tone({ at: 0.07, freq: hz(19), dur: 0.35, type: 'square', gain: 0.1 });
}

export function playHint(): void {
  tone({ freq: hz(7), dur: 0.5, type: 'triangle', gain: 0.14 });
  tone({ at: 0.1, freq: hz(14), dur: 0.6, type: 'triangle', gain: 0.1 });
}

export function playOpenSolve(): void {
  tone({ freq: hz(0), to: hz(12), dur: 0.25, type: 'triangle', gain: 0.15 });
}

export function playWrongSolve(): void {
  tone({ freq: 180, dur: 0.5, type: 'sawtooth', gain: 0.12 });
  tone({ freq: 185, dur: 0.5, type: 'sawtooth', gain: 0.12 });
}

/** Solved: brass-style fanfare + applause. */
export function playWin(): void {
  const notes: [number, number, number][] = [
    [0, 3, 0.14],
    [0.14, 7, 0.14],
    [0.28, 10, 0.14],
    [0.42, 15, 0.7],
  ];
  for (const [at, n, d] of notes) {
    tone({ at, freq: hz(n), dur: d + 0.1, type: 'sawtooth', gain: 0.09 });
    tone({ at, freq: hz(n), dur: d + 0.1, type: 'triangle', gain: 0.16, detune: 6 });
  }
  // Closing chord.
  for (const n of [3, 7, 10, 15]) tone({ at: 0.42, freq: hz(n), dur: 1.1, type: 'triangle', gain: 0.08 });
  // Applause: many tiny claps at random times.
  for (let i = 0; i < 70; i++) {
    const at = 0.45 + Math.random() * 1.8;
    noise({ at, dur: 0.03 + Math.random() * 0.03, freq: 1200 + Math.random() * 2500, q: 1.5, gain: 0.05 + Math.random() * 0.06 });
  }
}

/** Round lost: sad trombone. */
export function playLose(): void {
  [[0, 0], [0.35, -1], [0.7, -2]].forEach(([at, n]) => tone({ at, freq: hz(n - 5), dur: 0.32, type: 'sawtooth', gain: 0.11 }));
  tone({ at: 1.05, freq: hz(-8), to: hz(-9), dur: 0.9, type: 'sawtooth', gain: 0.11 });
}

/** Pronunciation bonus: coin cascade. */
export function playBonus(): void {
  for (let i = 0; i < 6; i++) tone({ at: i * 0.07, freq: hz(19 + i * 2), dur: 0.2, type: 'square', gain: 0.07 });
  bell(0.45, hz(27), 0.15);
}

/** New round / level: board shuffle. */
export function playNewRound(): void {
  noise({ dur: 0.3, freq: 1500, to: 5000, q: 1, gain: 0.08 });
  bell(0.2, hz(10), 0.14);
}

/** Small UI click (level switch, cancel). */
export function playClick(): void {
  tone({ freq: 900, dur: 0.04, type: 'triangle', gain: 0.1 });
}
