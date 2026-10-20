// Wortjäger — 8-bit arcade (pulse waves + noise drums, a touch of stereo).
import { hz, noise, tone } from '../sound';

const sq = (at: number, n: number, dur: number, gain = 0.08, pan = 0) => tone({ at, freq: hz(n), dur, type: 'square', gain, attack: 0.002, pan, filter: 6000 });

export const spawn = () => tone({ freq: 220, to: 440, dur: 0.06, type: 'square', gain: 0.035, pan: Math.random() - 0.5 });

export const catchWord = () => {
  sq(0, 12, 0.05);
  sq(0.05, 19, 0.05);
  sq(0.1, 24, 0.09);
};

/** Combo: climbs with the streak. */
export const combo = (n = 1) => {
  const base = 12 + Math.min(n, 10) * 2;
  [0, 4, 7, 12].forEach((d, i) => sq(i * 0.045, base + d, 0.06, 0.07, -0.3 + i * 0.2));
};

export const miss = () => tone({ freq: 320, to: 80, dur: 0.25, type: 'square', gain: 0.07, filter: 3000 });

export const loseLife = () => {
  noise({ dur: 0.35, freq: 700, to: 90, q: 0.7, gain: 0.2, pan: -0.3, panTo: 0.3 });
  tone({ freq: 220, to: 45, dur: 0.45, type: 'square', gain: 0.09, filter: 2500 });
};

export const powerUp = () => {
  for (let i = 0; i < 10; i++) sq(i * 0.035, 7 + i * 2, 0.045, 0.06, -0.5 + i * 0.1);
};

export const levelUp = () => {
  [12, 16, 19, 24].forEach((n, i) => sq(i * 0.09, n, 0.1));
  sq(0.36, 28, 0.35);
  noise({ at: 0.36, dur: 0.3, freq: 8000, q: 1, gain: 0.04, kind: 'highpass' });
};

export const gameOver = () => {
  [7, 3, 0, -5].forEach((n, i) => sq(i * 0.22, n, 0.2));
  tone({ at: 0.9, freq: hz(-12), to: hz(-24), dur: 0.8, type: 'square', gain: 0.08, filter: 2000 });
};
