// Wortsuche — bubbly underwater: marimba steps that climb with the selection, bubble pops, chimes.
import { hz, noise, tone } from '../sound';
import { bellFM, crowd, marimba, vibes } from './instruments';

const SCALE = [0, 2, 4, 7, 9, 12, 14, 16, 19, 21, 24, 26, 28, 31, 33];

/** n-th letter selected while dragging: pentatonic marimba climbing with the selection. */
export const letterSelect = (n = 0) => marimba(hz(3 + SCALE[Math.min(n, SCALE.length - 1)]), { gain: 0.2, pan: Math.max(-0.7, Math.min(0.7, -0.6 + n * 0.12)) });

const bubble = (at: number, base: number, pan: number) => {
  tone({ at, freq: base, to: base * 3.2, dur: 0.08, type: 'sine', gain: 0.22, pan, space: 0.3 });
};

/** Word found: bubble pop + vibraphone chord. */
export const wordFound = () => {
  bubble(0, 300, -0.2);
  bubble(0.05, 420, 0.2);
  [7, 11, 14, 19].forEach((n, i) => vibes(hz(n), { at: 0.08 + i * 0.04, gain: 0.1, pan: -0.45 + i * 0.3 }));
};

/** Selection is not a word: soft deflating bubble. */
export const invalid = () => {
  tone({ freq: 420, to: 160, dur: 0.25, type: 'sine', gain: 0.15, space: 0.2 });
  noise({ dur: 0.12, freq: 500, q: 1, gain: 0.04 });
};

/** Timed mode: soft tick, brighter in the last seconds. */
export const timerTick = (urgent = false) => marimba(urgent ? hz(19) : hz(12), { gain: urgent ? 0.14 : 0.06 });

/** All words found: bubble cascade + chime run + cheers. */
export const allFound = () => {
  for (let i = 0; i < 12; i++) bubble(i * 0.05, 250 + Math.random() * 350, Math.random() * 1.6 - 0.8);
  [12, 16, 19, 24, 28, 31].forEach((n, i) => bellFM(hz(n), { at: 0.55 + i * 0.07, gain: 0.08, pan: -0.6 + i * 0.24 }));
  crowd(0.7, 1.6, 40, false);
};
