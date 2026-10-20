// Background music per game (original loops, synthesized). Each bar is scheduled relative to "now".
import { hz } from '../sound';
import type { Track } from '../music';
import { brass, clap, epiano, hat, kick, pad, pluck, snare, tom, vibes } from './instruments';

const o = (dest: AudioNode, at: number, gain?: number, pan = 0) => ({ dest, at, gain, pan });

// Glücksrad: bright game-show groove (Bb major-ish), brass stabs every other bar.
const SHOW_BASS = [[-11, -11, -4, -6], [-9, -9, -2, -4], [-14, -14, -7, -9], [-6, -6, 1, -1]];
const SHOW_CHORDS = [[1, 5, 8], [3, 6, 10], [-2, 1, 5], [5, 8, 12]];
export const SHOW_BED: Track = {
  bpm: 124,
  volume: 0.4,
  bar: (d, i, b) => {
    const bar = i % 4;
    for (let k = 0; k < 4; k++) {
      kick({ ...o(d, k * b, k % 2 ? 0.35 : 0.5) });
      if (k % 2) clap({ ...o(d, k * b, 0.12) });
      hat({ ...o(d, k * b + b / 2, 0.05, 0.3) });
      pluck(hz(SHOW_BASS[bar][k] - 12), { ...o(d, k * b, 0.38, -0.1), space: 0 }, 0.5, 0.3);
    }
    if (bar % 2 === 0) SHOW_CHORDS[bar].forEach((n) => brass(hz(n), { ...o(d, 0, 0.05) }, b * 0.9));
    SHOW_CHORDS[bar].forEach((n, k) => vibes(hz(n + 12), { ...o(d, b * (1.5 + k * 0.5), 0.07, 0.3) }));
  },
};

/** Quieter bed under a round (drums + bass + soft keys only). */
export const SHOW_ROUND: Track = {
  bpm: 112,
  volume: 0.22,
  bar: (d, i, b) => {
    const bar = i % 4;
    for (let k = 0; k < 4; k++) {
      if (k % 2 === 0) kick({ ...o(d, k * b, 0.3) });
      hat({ ...o(d, k * b + b / 2, 0.035, 0.3) });
      pluck(hz(SHOW_BASS[bar][k] - 12), { ...o(d, k * b, 0.3), space: 0 }, 0.45, 0.2);
    }
    SHOW_CHORDS[bar].forEach((n) => epiano(hz(n), { ...o(d, 0, 0.05) }));
  },
};

/** Final round: pulsing tension with toms. */
export const SHOW_FINAL: Track = {
  bpm: 132,
  volume: 0.38,
  bar: (d, i, b) => {
    for (let k = 0; k < 8; k++) pluck(hz(-19 + (i % 2 && k > 5 ? 1 : 0)), { ...o(d, (k * b) / 2, 0.3), space: 0 }, 0.3, 0.2);
    kick({ ...o(d, 0, 0.5) });
    kick({ ...o(d, 2 * b, 0.45) });
    tom(110, { ...o(d, 3 * b, 0.3, -0.3) });
    tom(85, { ...o(d, 3.5 * b, 0.3, 0.3) });
    if (i % 2 === 0) pad([-9, -5, 0], { dest: d, at: 0, gain: 0.03 }, b * 8);
  },
};

// Galgenmännchen: calm fingerpicked guitar (Am – F – C – G), schoolroom mood.
const GM_CHORDS = [[-24, -12, -5, 0, 3], [-28, -16, -9, -4, 0], [-21, -9, -2, 3, 7], [-26, -14, -7, -2, 2]];
export const CHALK_GUITAR: Track = {
  bpm: 84,
  volume: 0.32,
  bar: (d, i, b) => {
    const ch = GM_CHORDS[i % 4];
    const pattern = [0, 2, 3, 4, 1, 3, 2, 4];
    pattern.forEach((p, k) => pluck(hz(ch[p]), { ...o(d, (k * b) / 2, p === 0 ? 0.32 : 0.2, p % 2 ? 0.35 : -0.35), space: 0.3 }, 1.6, 0.55));
    if (i % 4 === 3) vibes(hz(ch[4] + 12), { ...o(d, 3 * b, 0.05, 0.4) });
  },
};

// Sprachdetektiv: noir jazz — walking bass, brushed snare, vibraphone chords.
const NOIR_WALK = [[-26, -24, -23, -21], [-28, -26, -24, -23], [-30, -28, -26, -25], [-26, -21, -23, -25]];
const NOIR_CHORDS = [[-12, -9, -5, -2], [-14, -10, -7, -3], [-16, -12, -9, -5], [-11, -7, -4, 0]];
export const NOIR_JAZZ: Track = {
  bpm: 92,
  volume: 0.34,
  bar: (d, i, b) => {
    const bar = i % 4;
    NOIR_WALK[bar].forEach((n, k) => pluck(hz(n), { ...o(d, k * b, 0.42, -0.15), space: 0.15 }, 0.9, 0.25));
    for (let k = 0; k < 4; k++) {
      snare({ ...o(d, k * b, 0.03, 0.2), space: 0.2 });
      hat({ ...o(d, k * b + (b * 2) / 3, 0.03, 0.4) });
    }
    NOIR_CHORDS[bar].forEach((n) => vibes(hz(n + 12), { ...o(d, b * 0.02, 0.05, 0.25), space: 0.6 }));
    if (bar === 3) vibes(hz(NOIR_CHORDS[bar][3] + 24), { ...o(d, b * 2.5, 0.05, 0.5), space: 0.7 });
  },
};

// Wortschatz: Viennese waltz (3/4) — "oom-pah-pah" under a vibraphone line; Fieber = faster, brighter.
const WALTZ_BASS = [-26, -21, -19, -26, -24, -19, -21, -26];
const WALTZ_CHORDS = [[-9, -5, -2], [-12, -9, -5], [-10, -7, -3], [-9, -5, -2], [-12, -7, -3], [-14, -10, -7], [-12, -9, -5], [-9, -5, -2]];
const WALTZ_MELODY = [[3, 7], [5, 3], [2, 5], [7, 10], [8, 7], [5, 2], [3, 0], [3, 3]];
function waltzBar(d: AudioNode, i: number, b: number, fieber: boolean) {
  const bar = i % 8;
  pluck(hz(WALTZ_BASS[bar]), { dest: d, at: 0, gain: 0.4, space: 0.2 }, 0.9, 0.3);
  for (const beat of [1, 2]) WALTZ_CHORDS[bar].forEach((n) => pluck(hz(n), { dest: d, at: beat * b, gain: 0.13, pan: beat === 1 ? -0.3 : 0.3, space: 0.3 }, 0.5, 0.6));
  WALTZ_MELODY[bar].forEach((n, k) => vibes(hz(n + 12), { dest: d, at: k * b * 1.5, gain: 0.06, pan: 0.15, space: 0.6 }));
  if (fieber) {
    kick({ dest: d, at: 0, gain: 0.35 });
    hat({ dest: d, at: b, gain: 0.05 });
    hat({ dest: d, at: 2 * b, gain: 0.05 });
    if (bar % 4 === 0) WALTZ_CHORDS[bar].forEach((n) => brass(hz(n + 12), { dest: d, at: 0, gain: 0.03 }, b * 1.5));
  }
}
export const WALTZ: Track = { bpm: 150, beatsPerBar: 3, volume: 0.3, bar: (d, i, b) => waltzBar(d, i, b, false) };
export const WALTZ_FIEBER: Track = { bpm: 186, beatsPerBar: 3, volume: 0.38, bar: (d, i, b) => waltzBar(d, i, b, true) };
