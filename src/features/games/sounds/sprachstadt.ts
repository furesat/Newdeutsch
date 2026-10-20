// Sprachstadt — friendly town: shop bells, cobblestone steps, chatty blips, street ambience.
import { hz, loop, noise, tone } from '../sound';
import { bellFM, crowd, fm, marimba, pluck, vibes } from './instruments';

export const doorBell = () => {
  bellFM(hz(17), { gain: 0.12, pan: 0.3 });
  bellFM(hz(21), { at: 0.12, gain: 0.1, pan: 0.35 });
  bellFM(hz(17), { at: 0.26, gain: 0.07, pan: 0.3 });
};

export const footsteps = (steps = 4) => {
  for (let i = 0; i < steps; i++) {
    const pan = i % 2 ? 0.2 : -0.2;
    noise({ at: i * 0.32, dur: 0.06, freq: 550, q: 1.3, gain: 0.18, pan, space: 0.2 });
    tone({ at: i * 0.32, freq: 95, to: 60, dur: 0.06, gain: 0.15, pan });
  }
};

/** Character talking: speech-bubble blips (the voice itself is TTS). */
export const npcBlip = (pitch = 0) => {
  for (let i = 0; i < 4; i++) marimba(hz(7 + pitch + ((i * 5) % 7)), { at: i * 0.07, gain: 0.1, pan: 0.2 });
};

export const cashRegister = () => {
  noise({ dur: 0.06, freq: 1800, q: 1, gain: 0.1 });
  for (let i = 0; i < 4; i++) noise({ at: 0.06 + i * 0.03, dur: 0.012, freq: 3000, q: 3, gain: 0.05 });
  fm(2350, { at: 0.2, gain: 0.16, space: 0.4 }, 1.4, 2.5, 0.8);
};

export const mapPin = () => {
  tone({ freq: 300, to: 900, dur: 0.12, type: 'sine', gain: 0.16 });
  marimba(hz(12), { at: 0.12, gain: 0.2 });
};

export const questComplete = () => {
  [0, 4, 7, 12].forEach((n, i) => pluck(hz(n + 3), { at: i * 0.1, gain: 0.3, pan: -0.4 + i * 0.27 }, 1.3, 0.8));
  [3, 7, 10, 15].forEach((n, i) => vibes(hz(n), { at: 0.45 + i * 0.03, gain: 0.07 }));
  crowd(0.5, 1.2, 25, false);
};

/** Street ambience: distant chatter, birds, a passing tram bell. Returns stop. */
export const cityAmbience = () =>
  loop((dest, i) => {
    noise({ dur: 2.2, freq: 450, q: 0.6, gain: 0.025, dest, pan: -0.3, panTo: 0.3 });
    if (i % 2 === 0) for (let k = 0; k < 3; k++) tone({ at: 0.3 + k * 0.12 + Math.random() * 0.4, freq: 3000 + Math.random() * 1500, to: 4200, dur: 0.07, gain: 0.025, dest, pan: Math.random() - 0.5 });
    if (i % 5 === 4) {
      bellFM(1318, { dest, at: 1, gain: 0.04, pan: -0.6 });
      bellFM(1318, { dest, at: 1.25, gain: 0.04, pan: -0.5 });
    }
  }, 2000);
