// Shared game sounds (every game may use these). Synthesized via ../sound.ts.
import { hz, noise, tone, type ToneOpts } from '../sound';

export function bell(at: number, freq: number, gain = 0.22, dest?: AudioNode): void {
  tone({ at, freq, dur: 0.9, type: 'sine', gain, dest });
  tone({ at, freq: freq * 2.76, dur: 0.35, type: 'sine', gain: gain * 0.35, dest });
  tone({ at, freq: freq * 5.4, dur: 0.12, type: 'sine', gain: gain * 0.15, dest });
}

/** Chord helper (semitones from A4). */
export function chord(at: number, notes: number[], dur: number, opts: Partial<ToneOpts> = {}): void {
  for (const n of notes) tone({ at, freq: hz(n), dur, type: 'triangle', gain: 0.08, ...opts });
}

export const click = () => tone({ freq: 900, dur: 0.04, type: 'triangle', gain: 0.1 });

export const select = () => {
  tone({ freq: hz(7), dur: 0.06, type: 'triangle', gain: 0.12 });
  tone({ at: 0.05, freq: hz(12), dur: 0.1, type: 'triangle', gain: 0.1 });
};

export const correct = () => {
  tone({ freq: hz(7), dur: 0.12, type: 'triangle', gain: 0.2 });
  tone({ at: 0.1, freq: hz(14), dur: 0.35, type: 'triangle', gain: 0.2 });
  bell(0.1, hz(19), 0.08);
};

export const wrong = () => {
  tone({ freq: 160, dur: 0.18, type: 'square', gain: 0.13 });
  tone({ at: 0.2, freq: 120, dur: 0.3, type: 'square', gain: 0.13 });
};

export const coin = () => {
  tone({ freq: hz(14), dur: 0.08, type: 'square', gain: 0.1 });
  tone({ at: 0.07, freq: hz(19), dur: 0.35, type: 'square', gain: 0.1 });
};

export const sparkle = () => {
  [12, 16, 19, 24, 28, 31].forEach((n, i) => tone({ at: i * 0.06, freq: hz(n), dur: 0.35, type: 'sine', gain: 0.13 }));
  noise({ dur: 0.6, freq: 7000, to: 11000, q: 2, gain: 0.05 });
};

export const whoosh = () => noise({ dur: 0.4, freq: 400, to: 3000, q: 0.8, gain: 0.16 });

export const pop = () => tone({ freq: 500, to: 1400, dur: 0.08, type: 'sine', gain: 0.22 });

export const levelUp = () => {
  [0, 4, 7, 12, 16].forEach((n, i) => tone({ at: i * 0.08, freq: hz(n + 3), dur: 0.18, type: 'square', gain: 0.08 }));
  chord(0.42, [15, 19, 22], 0.6);
};

export const countdownTick = () => tone({ freq: 1200, dur: 0.05, type: 'square', gain: 0.07 });

export const timeUp = () => {
  for (let i = 0; i < 3; i++) tone({ at: i * 0.16, freq: 880, dur: 0.12, type: 'square', gain: 0.12 });
};

export const fanfare = () => {
  const notes: [number, number, number][] = [
    [0, 3, 0.14],
    [0.14, 7, 0.14],
    [0.28, 10, 0.14],
    [0.42, 15, 0.7],
  ];
  for (const [at, n, d] of notes) {
    tone({ at, freq: hz(n), dur: d + 0.1, type: 'sawtooth', gain: 0.09 });
    tone({ at, freq: hz(n), dur: d + 0.1, type: 'triangle', gain: 0.16, detune: 6 });
  }
  chord(0.42, [3, 7, 10, 15], 1.1);
};

/** Synthesized applause: many tiny claps. */
export const applause = (at = 0, seconds = 1.8, density = 40) => {
  for (let i = 0; i < seconds * density; i++) {
    noise({ at: at + Math.random() * seconds, dur: 0.03 + Math.random() * 0.03, freq: 1200 + Math.random() * 2500, q: 1.5, gain: 0.05 + Math.random() * 0.06 });
  }
};

/** Sad trombone. */
export const gameOver = () => {
  [[0, 0], [0.35, -1], [0.7, -2]].forEach(([at, n]) => tone({ at, freq: hz(n - 5), dur: 0.32, type: 'sawtooth', gain: 0.11 }));
  tone({ at: 1.05, freq: hz(-8), to: hz(-9), dur: 0.9, type: 'sawtooth', gain: 0.11 });
};

export const newRecord = () => {
  fanfare();
  sparkle();
  applause(0.4, 2.2, 45);
};

export const drumroll = (seconds = 1.6) => {
  const n = Math.round(seconds * 22);
  for (let i = 0; i < n; i++) noise({ at: i / 22, dur: 0.05, freq: 300 + (i / n) * 300, q: 1, gain: 0.06 + (i / n) * 0.12 });
  noise({ at: seconds, dur: 0.6, freq: 5000, q: 0.5, gain: 0.18 }); // cymbal
  tone({ at: seconds, freq: 80, to: 45, dur: 0.4, gain: 0.35 });
};
