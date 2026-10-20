// Galgenmännchen — chalkboard: scratchy chalk strokes, letters written by hand, acoustic guitar cues.
import { hz, noise, tone } from '../sound';
import { crowd, kick, marimba, pad, pluck, tom, vibes } from './instruments';

/** One chalk stroke (a part of the drawing): rough scratch moving across the board. */
export const chalkStroke = () => {
  const pan = Math.random() * 0.8 - 0.4;
  noise({ dur: 0.32, freq: 2400, to: 1600, q: 3, gain: 0.35, pan, panTo: -pan, space: 0.2 });
  noise({ at: 0.03, dur: 0.24, freq: 5200, q: 5, gain: 0.14, pan });
  for (let i = 0; i < 5; i++) noise({ at: 0.03 + i * 0.05, dur: 0.012, freq: 3000, q: 3, gain: 0.12, pan });
  noise({ at: 0.3, dur: 0.04, freq: 900, q: 1, gain: 0.06, pan }); // chalk tap
};

/** Correct letter written: two quick chalk ticks + a bright pluck. */
export const letterWrite = () => {
  noise({ dur: 0.1, freq: 3200, q: 4, gain: 0.08, pan: -0.2 });
  noise({ at: 0.11, dur: 0.09, freq: 3700, q: 4, gain: 0.07, pan: 0.2 });
  pluck(hz(16), { at: 0.06, gain: 0.3 }, 1.2, 0.8);
  marimba(hz(23), { at: 0.12, gain: 0.12 });
};

/** Wrong letter: dull knock + low string. */
export const wrongLetter = () => {
  tom(110, { gain: 0.32 });
  noise({ dur: 0.05, freq: 800, q: 2, gain: 0.12 });
  pluck(hz(-17), { at: 0.08, gain: 0.32 }, 1.4, 0.2);
};

/** Sticky note turned over. */
export const hintFlip = () => {
  noise({ dur: 0.18, freq: 1600, to: 4200, q: 1, gain: 0.1, pan: -0.4, panTo: 0.4 });
  vibes(hz(10), { at: 0.1, gain: 0.12 });
};

/** Word saved: guitar run up + cheering class. */
export const saved = () => {
  [7, 11, 14, 19, 23].forEach((n, i) => pluck(hz(n), { at: i * 0.08, gain: 0.3, pan: -0.5 + i * 0.25 }, 1.5, 0.85));
  vibes(hz(26), { at: 0.45, gain: 0.12 });
  crowd(0.35, 1.3, 35, false);
};

/** Article stamp (der/die/das). */
export const articleStamp = () => {
  kick({ gain: 0.45 });
  noise({ dur: 0.07, freq: 1300, q: 1, gain: 0.14 });
  tone({ at: 0.02, freq: 600, to: 300, dur: 0.06, type: 'triangle', gain: 0.08 });
};

/** Word lost: gentle minor guitar and a soft pad (never harsh). */
export const lost = () => {
  [-5, -9, -12, -17].forEach((n, i) => pluck(hz(n), { at: i * 0.22, gain: 0.28, pan: 0.3 - i * 0.2 }, 1.6, 0.4));
  pad([-12, -9, -5], { at: 0.6, gain: 0.03 }, 1.8);
};
