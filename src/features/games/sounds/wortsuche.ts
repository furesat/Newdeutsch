// Wortsuche — bubbly: rising selection notes, bubble pops, timer ticks.
import { hz, noise, tone } from '../sound';
import { chord } from './common';

/** n-th letter selected while dragging: pitch climbs with the selection. */
export const letterSelect = (n = 0) => tone({ freq: hz(3 + Math.min(n, 14) * 2), dur: 0.07, type: 'sine', gain: 0.14 });

/** Word found: bubble pop + chord. */
export const wordFound = () => {
  tone({ freq: 300, to: 1200, dur: 0.09, type: 'sine', gain: 0.25 });
  chord(0.07, [7, 11, 14, 19], 0.45, { type: 'sine', gain: 0.07 });
};

/** Selection is not a word. */
export const invalid = () => {
  tone({ freq: 400, to: 180, dur: 0.2, type: 'sine', gain: 0.15 });
};

/** Timed mode: soft tick, faster/higher in the last seconds. */
export const timerTick = (urgent = false) => tone({ freq: urgent ? 1500 : 1000, dur: 0.04, type: 'triangle', gain: urgent ? 0.1 : 0.05 });

/** All words found: bubble cascade. */
export const allFound = () => {
  for (let i = 0; i < 10; i++) tone({ at: i * 0.06, freq: 300 + Math.random() * 300, to: 1000 + i * 120, dur: 0.08, type: 'sine', gain: 0.15 });
  chord(0.6, [3, 7, 10, 15, 19], 0.9, { type: 'sine', gain: 0.07 });
  noise({ at: 0.6, dur: 0.8, freq: 8000, q: 2, gain: 0.04 });
};
