// Wortjäger — 8-bit arcade.
import { hz, noise, tone } from '../sound';

const sq = (at: number, n: number, dur: number, gain = 0.08) => tone({ at, freq: hz(n), dur, type: 'square', gain, attack: 0.002 });

export const spawn = () => tone({ freq: 220, to: 440, dur: 0.06, type: 'square', gain: 0.04 });

export const catchWord = () => {
  sq(0, 12, 0.06);
  sq(0.05, 19, 0.1);
};

/** Combo: pitch climbs with the streak. */
export const combo = (n = 1) => {
  const base = 12 + Math.min(n, 10) * 2;
  sq(0, base, 0.05);
  sq(0.05, base + 4, 0.05);
  sq(0.1, base + 7, 0.1);
};

export const miss = () => tone({ freq: 300, to: 80, dur: 0.25, type: 'square', gain: 0.08 });

export const loseLife = () => {
  noise({ dur: 0.3, freq: 600, to: 100, q: 0.7, gain: 0.2 });
  tone({ freq: 200, to: 50, dur: 0.4, type: 'square', gain: 0.1 });
};

export const powerUp = () => {
  for (let i = 0; i < 8; i++) sq(i * 0.04, 7 + i * 2, 0.05, 0.06);
};

export const levelUp = () => {
  [12, 16, 19, 24].forEach((n, i) => sq(i * 0.09, n, 0.1));
  sq(0.36, 28, 0.35);
};

export const gameOver = () => {
  [7, 3, 0, -5].forEach((n, i) => sq(i * 0.22, n, 0.2));
  tone({ at: 0.9, freq: hz(-12), to: hz(-24), dur: 0.8, type: 'square', gain: 0.08 });
};
