// Glücksrad sound set — game-show style, synthesized (see ../sound.ts).
import { SEG_DEG } from './logic';
import { bus, hz, noise, tone } from '../sound';
import { applause, fanfare, gameOver, sparkle } from '../sounds/common';
import { bellFM, brass, crash, crowd, fm, kick, marimba, pluck, snare, sweep, tom } from '../sounds/instruments';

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
  sweep({ gain: 0.2 }, 0.55);
  kick({ gain: 0.45 });
  const b = bus();
  if (!b) return () => undefined;
  const times = spinTickTimes(from, to, durationSec);
  times.forEach((t, i) => {
    const gap = i ? t - times[i - 1] : 0.05;
    // Fast clicks are lighter; the last slow ones knock harder.
    const g = Math.min(0.32, 0.08 + gap * 0.9);
    const pan = i % 2 ? 0.35 : -0.35;
    noise({ at: t, dur: 0.03, freq: 3600, q: 6, gain: g, dest: b.node, pan });
    tone({ at: t, freq: 1900, to: 1000, dur: 0.028, type: 'square', gain: g * 0.3, dest: b.node, pan, filter: 4000 });
    tone({ at: t, freq: 420, to: 260, dur: 0.05, type: 'sine', gain: g * 0.6, dest: b.node, pan });
  });
  return b.stop;
}

/** Wheel stopped on a points segment: marimba "ta-daa", brighter for big values. */
export function playLandPoints(value: number): void {
  const lift = value >= 1500 ? 7 : value >= 900 ? 4 : value >= 600 ? 2 : 0;
  marimba(hz(3 + lift), { gain: 0.26, pan: -0.2 });
  marimba(hz(10 + lift), { at: 0.1, gain: 0.28, pan: 0.2 });
  if (lift >= 4) bellFM(hz(22 + lift), { at: 0.2, gain: 0.1, space: 0.6 });
}

/** One bell per revealed tile, rising and walking across the stereo field. */
export function playLetterHit(count: number): void {
  const n = Math.min(count, 8);
  for (let i = 0; i < n; i++) bellFM(hz(15 + [0, 2, 4, 7, 9, 12, 14, 16][i]), { at: i * 0.16, gain: 0.16, pan: n > 1 ? -0.6 + (1.2 * i) / (n - 1) : 0, space: 0.45 });
}

/** Game-show buzzer (two short blasts). */
export function playMiss(): void {
  for (const at of [0, 0.24]) {
    tone({ at, freq: 130, dur: 0.2, type: 'sawtooth', gain: 0.12, filter: 1200 });
    tone({ at, freq: 138, dur: 0.2, type: 'square', gain: 0.07, filter: 900 });
  }
}

/** Bankrupt: crashing fall, sliding brass and a low thud. */
export function playBankrupt(): void {
  tone({ freq: 520, to: 50, dur: 1.2, type: 'sawtooth', gain: 0.14, filter: 2500, space: 0.4 });
  tone({ freq: 260, to: 38, dur: 1.2, type: 'square', gain: 0.06, detune: 14, filter: 1500 });
  sweep({ at: 0.05, gain: 0.14 }, 0.9, false);
  kick({ at: 1.05, gain: 0.7 });
  crash({ at: 1.05, gain: 0.12 });
}

/** "Aussetzen": cartoon "uh-oh". */
export function playLoseTurn(): void {
  brass(hz(3), { gain: 0.07 }, 0.24);
  brass(hz(-2), { at: 0.26, gain: 0.07 }, 0.5);
  tom(90, { at: 0.26, gain: 0.25 });
}

export function playJoker(): void {
  sparkle();
  [12, 16, 19, 24].forEach((n, i) => marimba(hz(n), { at: i * 0.07, gain: 0.18, pan: -0.4 + i * 0.27 }));
}

/** Joker saved a mistake: shield shimmer. */
export function playJokerUsed(): void {
  fm(hz(7), { gain: 0.14, space: 0.6 }, 2, 2, 0.8);
  tone({ freq: hz(7), to: hz(19), dur: 0.5, type: 'sine', gain: 0.1, space: 0.6 });
  noise({ dur: 0.5, freq: 6000, q: 3, gain: 0.04, pan: -0.5, panTo: 0.5 });
}

/** Buying a vowel: cash register. */
export function playCoin(): void {
  noise({ dur: 0.08, freq: 1800, q: 1, gain: 0.1 });
  fm(2350, { at: 0.07, gain: 0.16, space: 0.4 }, 1.4, 2.5, 0.7);
}

export function playHint(): void {
  bellFM(hz(7), { gain: 0.1, pan: -0.2 });
  bellFM(hz(14), { at: 0.12, gain: 0.08, pan: 0.2 });
}

export function playOpenSolve(): void {
  sweep({ gain: 0.08 }, 0.3);
  marimba(hz(12), { at: 0.15, gain: 0.2 });
}

export function playWrongSolve(): void {
  for (const det of [0, 25]) tone({ freq: 175, dur: 0.6, type: 'sawtooth', gain: 0.09, detune: det, filter: 1100 });
  tom(70, { at: 0.05, gain: 0.3 });
}

/** Solved: brass fanfare + crowd. */
export function playWin(): void {
  fanfare();
  applause(0.5, 2.2, 55);
}

/** Round lost: sad trombone. */
export const playLose = gameOver;

/** Pronunciation bonus: coin cascade. */
export function playBonus(): void {
  for (let i = 0; i < 7; i++) fm(hz(22 + i * 2), { at: i * 0.06, gain: 0.08, pan: -0.6 + i * 0.2, space: 0.4 }, 1.5, 2, 0.3);
  bellFM(hz(31), { at: 0.5, gain: 0.12, space: 0.7 });
}

/** New round / level: board shuffle + drum fill. */
export function playNewRound(): void {
  sweep({ gain: 0.1 }, 0.35);
  [0, 0.08, 0.16].forEach((at, i) => snare({ at, gain: 0.08 + i * 0.03 }));
  pluck(hz(10), { at: 0.25, gain: 0.3 }, 1.2);
  crowd(0.2, 0.8, 30, false);
}

/** Small UI click (level switch, cancel). */
export function playClick(): void {
  tone({ freq: 1600, to: 900, dur: 0.035, type: 'triangle', gain: 0.1 });
}
