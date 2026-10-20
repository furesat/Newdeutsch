// Galgenmännchen — chalkboard: chalk strokes, letters written by hand, soft drums.
import { hz, noise, tone } from '../sound';
import { bell } from './common';

/** One chalk stroke (a body part / gallows line is drawn). */
export const chalkStroke = () => {
  noise({ dur: 0.28, freq: 2600, to: 1800, q: 3, gain: 0.12 });
  noise({ at: 0.04, dur: 0.2, freq: 5200, q: 6, gain: 0.05 });
};

/** Correct letter written on the board. */
export const letterWrite = () => {
  noise({ dur: 0.12, freq: 3200, q: 4, gain: 0.08 });
  noise({ at: 0.13, dur: 0.1, freq: 3600, q: 4, gain: 0.07 });
  bell(0.08, hz(14), 0.12);
};

/** Wrong letter: dull wood knock + low note. */
export const wrongLetter = () => {
  tone({ freq: 180, to: 110, dur: 0.18, type: 'sine', gain: 0.3 });
  noise({ dur: 0.06, freq: 900, q: 2, gain: 0.12 });
  tone({ at: 0.1, freq: hz(-14), dur: 0.35, type: 'triangle', gain: 0.1 });
};

/** German hint card turned over. */
export const hintFlip = () => {
  noise({ dur: 0.15, freq: 1800, to: 4000, q: 1, gain: 0.1 });
  tone({ at: 0.08, freq: hz(10), dur: 0.3, type: 'sine', gain: 0.08 });
};

/** Word saved: little whistle tune + article reveal chime. */
export const saved = () => {
  [7, 11, 14, 19].forEach((n, i) => tone({ at: i * 0.1, freq: hz(n), dur: 0.16, type: 'sine', gain: 0.14 }));
  bell(0.45, hz(19), 0.15);
};

/** Article revealed after solving (der/die/das stamp). */
export const articleStamp = () => {
  tone({ freq: 140, to: 70, dur: 0.15, gain: 0.3 });
  noise({ dur: 0.08, freq: 1200, q: 1, gain: 0.12 });
};

/** Round lost: soft timpani roll down (no harsh sound). */
export const lost = () => {
  for (let i = 0; i < 3; i++) tone({ at: i * 0.22, freq: 110 - i * 15, dur: 0.4, type: 'sine', gain: 0.25 });
  tone({ at: 0.7, freq: hz(-17), dur: 0.8, type: 'triangle', gain: 0.1 });
};
