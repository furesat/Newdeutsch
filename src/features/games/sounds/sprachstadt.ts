// Sprachstadt — friendly town: shop bells, footsteps, chatty character blips.
import { hz, loop, noise, tone } from '../sound';
import { bell, chord } from './common';

/** Shop door bell. */
export const doorBell = () => {
  bell(0, hz(17), 0.14);
  bell(0.12, hz(21), 0.12);
  bell(0.24, hz(17), 0.08);
};

/** A few footsteps on cobblestone. */
export const footsteps = (steps = 4) => {
  for (let i = 0; i < steps; i++) {
    noise({ at: i * 0.32, dur: 0.07, freq: 500, q: 1.2, gain: 0.18 });
    tone({ at: i * 0.32, freq: 90, to: 60, dur: 0.06, gain: 0.15 });
  }
};

/** Character talking: soft syllable blips (speech is TTS; this is the "bubble" pop-in). */
export const npcBlip = (pitch = 0) => {
  for (let i = 0; i < 4; i++) tone({ at: i * 0.07, freq: hz(7 + pitch + ((i * 5) % 7)), dur: 0.05, type: 'triangle', gain: 0.08 });
};

export const cashRegister = () => {
  tone({ freq: 1800, dur: 0.05, type: 'square', gain: 0.06 });
  noise({ at: 0.06, dur: 0.15, freq: 1500, q: 1, gain: 0.12 });
  bell(0.18, 2350, 0.2);
};

export const mapPin = () => {
  tone({ freq: 300, to: 900, dur: 0.12, type: 'sine', gain: 0.18 });
  tone({ at: 0.12, freq: 120, dur: 0.06, gain: 0.25 });
};

export const questComplete = () => {
  [0, 4, 7, 12].forEach((n, i) => tone({ at: i * 0.11, freq: hz(n + 3), dur: 0.2, type: 'triangle', gain: 0.14 }));
  chord(0.45, [3, 7, 10, 15], 0.9, { type: 'sine', gain: 0.08 });
};

/** Street ambience: distant chatter, birds, a passing tram bell now and then. Returns stop. */
export const cityAmbience = () =>
  loop((dest, i) => {
    noise({ dur: 2.2, freq: 450, q: 0.6, gain: 0.025, dest });
    if (i % 2 === 0) for (let k = 0; k < 3; k++) tone({ at: 0.3 + k * 0.12 + Math.random() * 0.4, freq: 3000 + Math.random() * 1500, to: 4200, dur: 0.07, gain: 0.025, dest });
    if (i % 5 === 4) {
      tone({ at: 1, freq: 1318, dur: 0.6, gain: 0.04, dest });
      tone({ at: 1.25, freq: 1318, dur: 0.6, gain: 0.04, dest });
    }
  }, 2000);
