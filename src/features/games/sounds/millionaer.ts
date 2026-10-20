// Wer wird Millionär? — quiz-show tension.
import { hz, loop, noise, tone } from '../sound';
import { applause, bell, chord, drumroll } from './common';

/** New question: rising sting. */
export const questionIntro = () => {
  tone({ freq: hz(-12), to: hz(0), dur: 0.5, type: 'sawtooth', gain: 0.06 });
  chord(0.45, [-9, -5, 0], 0.7, { type: 'sawtooth', gain: 0.04 });
  noise({ at: 0.45, dur: 0.5, freq: 6000, q: 0.5, gain: 0.07 });
};

/** Thinking music: pulsing low synth + heartbeat. Returns stop. */
export const thinking = () =>
  loop((dest, i) => {
    const n = i % 4 === 3 ? -10 : -12;
    tone({ freq: hz(n - 12), dur: 0.9, type: 'sawtooth', gain: 0.05, dest });
    tone({ freq: hz(n), dur: 0.25, type: 'triangle', gain: 0.05, dest });
    tone({ at: 0.5, freq: 60, to: 40, dur: 0.12, gain: 0.25, dest });
    tone({ at: 0.68, freq: 55, to: 38, dur: 0.12, gain: 0.18, dest });
  }, 1000);

/** Answer locked in ("Ist das Ihre endgültige Antwort?"). */
export const lockIn = () => {
  tone({ freq: hz(-5), dur: 0.6, type: 'sawtooth', gain: 0.06 });
  tone({ freq: hz(2), dur: 0.6, type: 'triangle', gain: 0.08 });
  noise({ dur: 0.08, freq: 1500, q: 1, gain: 0.12 });
};

export const correctAnswer = () => {
  chord(0, [3, 7, 10], 0.25, { type: 'sawtooth', gain: 0.05 });
  chord(0.22, [8, 12, 15], 0.9, { type: 'sawtooth', gain: 0.05 });
  bell(0.22, hz(27), 0.1);
};

export const wrongAnswer = () => {
  tone({ freq: hz(-9), to: hz(-21), dur: 1.2, type: 'sawtooth', gain: 0.09 });
  tone({ freq: hz(-8), to: hz(-20), dur: 1.2, type: 'sawtooth', gain: 0.09 });
  tone({ freq: 60, dur: 1, gain: 0.2 });
};

/** 50:50 joker: two answers vanish. */
export const lifeline5050 = () => {
  noise({ dur: 0.25, freq: 3000, to: 300, q: 1, gain: 0.12 });
  noise({ at: 0.3, dur: 0.25, freq: 3000, to: 300, q: 1, gain: 0.12 });
};

/** Telefonjoker: phone ringing twice. */
export const lifelinePhone = () => {
  for (const at of [0, 0.9]) {
    for (let i = 0; i < 8; i++) {
      tone({ at: at + i * 0.05, freq: 440, dur: 0.045, type: 'sine', gain: 0.1 });
      tone({ at: at + i * 0.05, freq: 480, dur: 0.045, type: 'sine', gain: 0.1 });
    }
  }
};

/** Publikumsjoker: audience murmur. */
export const lifelineAudience = () => {
  for (let i = 0; i < 25; i++) noise({ at: Math.random() * 1.5, dur: 0.25 + Math.random() * 0.3, freq: 300 + Math.random() * 500, q: 3, gain: 0.04 });
};

/** Safe level reached. */
export const milestone = () => {
  drumroll(1);
  chord(1, [3, 7, 10, 15], 1.2, { type: 'sawtooth', gain: 0.05 });
  applause(1.05, 1.5, 35);
};

/** Player takes the money. */
export const walkAway = () => {
  [15, 10, 7, 3].forEach((n, i) => tone({ at: i * 0.15, freq: hz(n), dur: 0.3, type: 'triangle', gain: 0.12 }));
  bell(0.6, hz(15), 0.1);
};

/** Top prize. */
export const topPrize = () => {
  drumroll(1.4);
  chord(1.4, [3, 7, 10, 15, 19], 2, { type: 'sawtooth', gain: 0.05 });
  for (let i = 0; i < 8; i++) bell(1.4 + i * 0.12, hz(22 + (i % 4) * 3), 0.08);
  applause(1.4, 3, 50);
};
