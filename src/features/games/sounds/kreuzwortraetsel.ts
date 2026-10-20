// Kreuzworträtsel — mechanical typewriter on paper.
import { noise, tone } from '../sound';
import { fm, kick } from './instruments';

/** One key strike: lever clack + platen thump, slightly random per key. */
export const typeKey = () => {
  const pan = Math.random() * 0.6 - 0.3;
  noise({ dur: 0.022, freq: 2300 + Math.random() * 900, q: 2.2, gain: 0.2, pan });
  tone({ freq: 160 + Math.random() * 40, dur: 0.035, type: 'square', gain: 0.05, pan, filter: 800 });
  noise({ at: 0.018, dur: 0.03, freq: 700, q: 1, gain: 0.06, pan });
};

/** Word complete: typewriter bell. */
export const wordComplete = () => fm(2093, { gain: 0.16, pan: 0.5, space: 0.4 }, 2.4, 3, 1.4);

/** Carriage return: ratchet + slam. */
export const carriageReturn = () => {
  for (let i = 0; i < 9; i++) noise({ at: i * 0.035, dur: 0.012, freq: 2600, q: 3, gain: 0.07, pan: 0.6 - i * 0.12 });
  noise({ at: 0.34, dur: 0.06, freq: 1200, q: 1, gain: 0.2, pan: -0.5 });
  kick({ at: 0.34, gain: 0.2 });
};

export const wrongCell = () => {
  noise({ dur: 0.2, freq: 450, q: 1, gain: 0.12 });
  tone({ freq: 120, dur: 0.16, type: 'square', gain: 0.05, filter: 600 });
};

/** Letter revealed: eraser rub + pencil tick. */
export const revealLetter = () => {
  noise({ dur: 0.22, freq: 1100, q: 0.7, gain: 0.07, pan: -0.3, panTo: 0.3 });
  noise({ at: 0.22, dur: 0.08, freq: 3500, q: 4, gain: 0.06 });
};

/** Whole puzzle solved: typing burst, double bell, paper pulled out. */
export const puzzleSolved = () => {
  for (let i = 0; i < 10; i++) noise({ at: i * 0.06, dur: 0.022, freq: 2500, q: 2, gain: 0.15, pan: -0.4 + i * 0.08 });
  fm(2093, { at: 0.7, gain: 0.16, space: 0.4 }, 2.4, 3, 1.2);
  fm(2637, { at: 0.9, gain: 0.16, space: 0.4 }, 2.4, 3, 1.2);
  noise({ at: 1.15, dur: 0.55, freq: 500, to: 3200, q: 0.7, gain: 0.1, pan: -0.6, panTo: 0.6 });
};
