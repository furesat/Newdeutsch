// Wer wird Millionär? — dramatic quiz-show cues.
import { hz, loop, noise, tone } from '../sound';
import { bellFM, brass, crash, crowd, drumroll, kick, pad, pluck, sweep, tom } from './instruments';

/** New question: rising sweep into a stab chord. */
export const questionIntro = () => {
  sweep({ gain: 0.12 }, 0.5);
  tone({ freq: hz(-24), to: hz(-12), dur: 0.5, type: 'sawtooth', gain: 0.06, filter: 2000, filterFrom: 300 });
  [-9, -5, 0, 3].forEach((n) => brass(hz(n), { at: 0.48, gain: 0.05 }, 0.7));
  kick({ at: 0.48, gain: 0.55 });
  crash({ at: 0.48, gain: 0.1 });
};

/** Thinking music: pulsing synth, heartbeat and a high tension note. Returns stop. */
export const thinking = () =>
  loop((dest, i) => {
    const n = i % 4 === 3 ? -10 : -12;
    pluck(hz(n - 12), { dest, gain: 0.35 }, 0.9, 0.25);
    pluck(hz(n - 12), { dest, at: 0.5, gain: 0.25 }, 0.5, 0.25);
    tone({ freq: hz(n + 12), dur: 0.95, type: 'sawtooth', gain: 0.025, dest, filter: 1500, attack: 0.3 });
    kick({ dest, at: 0.5, gain: 0.3 });
    kick({ dest, at: 0.68, gain: 0.2 });
    if (i % 2) tone({ freq: hz(19), dur: 0.9, type: 'sine', gain: 0.015, dest });
  }, 1000);

/** Answer locked in. */
export const lockIn = () => {
  brass(hz(-5), { gain: 0.06 }, 0.8);
  brass(hz(2), { gain: 0.05 }, 0.8);
  tom(70, { gain: 0.4 });
  noise({ dur: 0.08, freq: 1500, q: 1, gain: 0.1 });
};

export const correctAnswer = () => {
  [3, 7, 10].forEach((n) => brass(hz(n), { gain: 0.05 }, 0.25));
  [8, 12, 15, 20].forEach((n) => brass(hz(n), { at: 0.22, gain: 0.05 }, 1));
  bellFM(hz(27), { at: 0.22, gain: 0.1, space: 0.6 });
  kick({ at: 0.22, gain: 0.5 });
  crowd(0.3, 1.4, 40, true);
};

export const wrongAnswer = () => {
  for (const det of [0, 20]) tone({ freq: hz(-9), to: hz(-21), dur: 1.3, type: 'sawtooth', gain: 0.08, detune: det, filter: 1500, space: 0.4 });
  tom(55, { gain: 0.5 });
  pad([-21, -18, -14], { at: 0.3, gain: 0.03 }, 1.6);
};

/** 50:50: two answers zap away left and right. */
export const lifeline5050 = () => {
  noise({ dur: 0.25, freq: 3000, to: 300, q: 1, gain: 0.12, pan: -0.7 });
  noise({ at: 0.3, dur: 0.25, freq: 3000, to: 300, q: 1, gain: 0.12, pan: 0.7 });
  bellFM(hz(19), { at: 0.6, gain: 0.08 });
};

/** Phone joker: ringing twice. */
export const lifelinePhone = () => {
  for (const at of [0, 1]) for (let i = 0; i < 8; i++) {
    tone({ at: at + i * 0.05, freq: 440, dur: 0.045, type: 'sine', gain: 0.09, pan: 0.4 });
    tone({ at: at + i * 0.05, freq: 480, dur: 0.045, type: 'sine', gain: 0.09, pan: 0.4 });
  }
};

/** Audience joker: murmur across the hall. */
export const lifelineAudience = () => {
  for (let i = 0; i < 35; i++) noise({ at: Math.random() * 1.6, dur: 0.25 + Math.random() * 0.35, freq: 280 + Math.random() * 600, q: 3, gain: 0.035, pan: Math.random() * 1.8 - 0.9, space: 0.4 });
};

/** Safe level reached. */
export const milestone = () => {
  drumroll(1);
  [3, 7, 10, 15].forEach((n) => brass(hz(n), { at: 1, gain: 0.05 }, 1.2));
  crowd(1.05, 1.8, 45);
};

export const walkAway = () => {
  [15, 10, 7, 3].forEach((n, i) => pluck(hz(n), { at: i * 0.15, gain: 0.3 }, 1.2, 0.7));
  bellFM(hz(15), { at: 0.6, gain: 0.1, space: 0.6 });
};

/** Top prize. */
export const topPrize = () => {
  drumroll(1.4);
  [3, 7, 10, 15, 19].forEach((n) => brass(hz(n), { at: 1.4, gain: 0.05 }, 2));
  for (let i = 0; i < 8; i++) bellFM(hz(22 + (i % 4) * 3), { at: 1.4 + i * 0.12, gain: 0.07, pan: -0.6 + (i % 4) * 0.4 });
  crowd(1.4, 3.2, 60);
};
