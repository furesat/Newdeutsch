// Shared game sounds (every game may use these), built on the synth instruments.
import { hz, noise, tone, type ToneOpts } from '../sound';
import { bellFM, brass, clap, crash, crowd, drumroll as roll, fm, kick, marimba, pluck, snare, sweep } from './instruments';

/** Bright bell (FM) — kept with the old signature for existing callers. */
export function bell(at: number, freq: number, gain = 0.22, dest?: AudioNode): void {
  bellFM(freq, { at, gain: gain * 0.9, dest, pan: 0 });
}

/** Chord helper (semitones from A4). */
export function chord(at: number, notes: number[], dur: number, opts: Partial<ToneOpts> = {}): void {
  notes.forEach((n, i) => tone({ at, freq: hz(n), dur, type: 'triangle', gain: 0.08, pan: (i - (notes.length - 1) / 2) * 0.25, space: 0.4, ...opts }));
}

export const click = () => {
  tone({ freq: 1800, to: 900, dur: 0.035, type: 'triangle', gain: 0.1 });
  noise({ dur: 0.012, freq: 4000, q: 2, gain: 0.05 });
};

export const select = () => {
  marimba(hz(7), { gain: 0.2, pan: -0.15 });
  marimba(hz(14), { at: 0.06, gain: 0.18, pan: 0.15 });
};

export const correct = () => {
  [7, 11, 14].forEach((n, i) => marimba(hz(n), { at: i * 0.07, gain: 0.24, pan: (i - 1) * 0.3 }));
  bellFM(hz(19), { at: 0.2, gain: 0.12, space: 0.5 });
};

export const wrong = () => {
  tone({ freq: 220, to: 150, dur: 0.25, type: 'square', gain: 0.1, filter: 900 });
  tone({ at: 0.18, freq: 150, to: 110, dur: 0.35, type: 'square', gain: 0.1, filter: 700 });
  kick({ at: 0.18, gain: 0.25 });
};

export const coin = () => {
  fm(hz(26), { gain: 0.14, pan: 0.2, space: 0.3 }, 1.5, 2, 0.15);
  fm(hz(31), { at: 0.07, gain: 0.14, pan: 0.3, space: 0.4 }, 1.5, 2, 0.6);
};

export const sparkle = () => {
  [24, 28, 31, 36, 40, 43].forEach((n, i) => bellFM(hz(n), { at: i * 0.055, gain: 0.06, pan: -0.7 + i * 0.28, space: 0.6 }));
  noise({ dur: 0.7, freq: 8000, to: 12000, q: 2, gain: 0.04, pan: -0.6, panTo: 0.6, space: 0.5 });
};

export const whoosh = () => sweep({ gain: 0.16 });

export const pop = () => {
  tone({ freq: 400, to: 1500, dur: 0.07, type: 'sine', gain: 0.22 });
  noise({ dur: 0.02, freq: 2500, q: 2, gain: 0.08 });
};

export const levelUp = () => {
  [0, 4, 7, 12, 16, 19].forEach((n, i) => pluck(hz(n + 3), { at: i * 0.07, gain: 0.28, pan: -0.5 + i * 0.2 }, 1.2, 0.8));
  chord(0.45, [15, 19, 22], 0.9, { type: 'sine' });
  sparkle();
};

export const countdownTick = () => {
  tone({ freq: 1400, dur: 0.04, type: 'square', gain: 0.05, filter: 3000 });
  tone({ freq: 700, dur: 0.06, type: 'sine', gain: 0.08 });
};

export const timeUp = () => {
  for (let i = 0; i < 3; i++) fm(880, { at: i * 0.18, gain: 0.12, space: 0.3 }, 2, 3, 0.15);
  brass(hz(-9), { at: 0.55, gain: 0.07 }, 0.6);
};

export const fanfare = () => {
  const line: [number, number, number][] = [
    [0, 3, 0.16],
    [0.16, 7, 0.16],
    [0.32, 10, 0.16],
    [0.48, 15, 0.9],
  ];
  for (const [at, n, d] of line) brass(hz(n), { at, gain: 0.08 }, d + 0.1);
  for (const n of [3, 7, 10]) brass(hz(n - 12), { at: 0.48, gain: 0.05 }, 1.1);
  snare({ at: 0, gain: 0.12 });
  snare({ at: 0.16, gain: 0.12 });
  snare({ at: 0.32, gain: 0.14 });
  kick({ at: 0.48, gain: 0.6 });
  crash({ at: 0.48, gain: 0.16 });
};

/** Applause (kept signature): claps across the stereo field + cheer. */
export const applause = (at = 0, seconds = 1.8, density = 45) => crowd(at, seconds, density, seconds > 1);

export const gameOver = () => {
  // Muted "wah-wah" trombone with a little vibrato.
  [[0, 0], [0.38, -1], [0.76, -2]].forEach(([at, n]) => {
    tone({ at, freq: hz(n - 5), dur: 0.34, type: 'sawtooth', gain: 0.09, filter: 900, filterFrom: 300, attack: 0.05, space: 0.3 });
  });
  tone({ at: 1.14, freq: hz(-8), to: hz(-9.5), dur: 1.1, type: 'sawtooth', gain: 0.09, filter: 800, filterFrom: 300, attack: 0.05, space: 0.4 });
  kick({ at: 1.14, gain: 0.25 });
};

export const newRecord = () => {
  fanfare();
  sparkle();
  crowd(0.5, 2.6, 60);
  [0, 4, 7, 12].forEach((n, i) => bellFM(hz(n + 15), { at: 0.6 + i * 0.12, gain: 0.08, pan: -0.4 + i * 0.27 }));
};

export const drumroll = (seconds = 1.6) => roll(seconds);

export { clap };
