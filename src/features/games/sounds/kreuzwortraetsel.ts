// Kreuzworträtsel — typewriter on paper.
import { noise, tone } from '../sound';
import { bell } from './common';

export const typeKey = () => {
  noise({ dur: 0.025, freq: 2500 + Math.random() * 800, q: 2, gain: 0.2 });
  tone({ freq: 150, dur: 0.03, type: 'square', gain: 0.06 });
};

/** Word complete: typewriter bell. */
export const wordComplete = () => bell(0, 2093, 0.18);

/** Carriage return (next clue). */
export const carriageReturn = () => {
  noise({ dur: 0.35, freq: 900, to: 2200, q: 2, gain: 0.08 });
  noise({ at: 0.36, dur: 0.05, freq: 1500, q: 1, gain: 0.2 });
};

export const wrongCell = () => {
  noise({ dur: 0.18, freq: 400, q: 1, gain: 0.12 });
  tone({ freq: 120, dur: 0.15, type: 'square', gain: 0.06 });
};

/** Letter revealed as help: eraser + pencil. */
export const revealLetter = () => {
  noise({ dur: 0.2, freq: 1200, q: 0.7, gain: 0.07 });
  noise({ at: 0.2, dur: 0.1, freq: 3500, q: 4, gain: 0.06 });
};

/** Whole puzzle solved: rapid typing + double bell + paper pull. */
export const puzzleSolved = () => {
  for (let i = 0; i < 8; i++) noise({ at: i * 0.07, dur: 0.025, freq: 2600, q: 2, gain: 0.15 });
  bell(0.6, 2093, 0.18);
  bell(0.8, 2637, 0.18);
  noise({ at: 1.05, dur: 0.5, freq: 600, to: 3000, q: 0.7, gain: 0.1 });
};
