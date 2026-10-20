// Wortschatz — treasure & Vienna-night cues: gem chimes that climb with the combo, article swipes,
// letter tiles, the Schatztruhe and the weekly examiner.
import { hz, noise, tone } from '../sound';
import { applause, fanfare, sparkle } from './common';
import { bellFM, brass, crash, crowd, drumroll, fm, kick, marimba, pad, pluck, snare, sweep, tom, vibes } from './instruments';

/** Correct answer: gem chime, one scale step higher per combo (do-re-mi …). */
export const gemChime = (semitone: number) => {
  bellFM(hz(3 + semitone), { gain: 0.16, pan: -0.15, space: 0.5 });
  marimba(hz(15 + semitone), { at: 0.03, gain: 0.12, pan: 0.2 });
  if (semitone >= 12) noise({ at: 0.05, dur: 0.4, freq: 9000, q: 2, gain: 0.03, pan: -0.5, panTo: 0.5 });
};

/** Wrong answer: gentle (no penalty) — soft low marimba and a muted thud. */
export const softWrong = () => {
  marimba(hz(-9), { gain: 0.22 });
  marimba(hz(-14), { at: 0.12, gain: 0.2 });
  kick({ at: 0.05, gain: 0.15 });
};

export const fieberStart = () => {
  drumroll(0.7);
  [3, 7, 10, 15].forEach((n, i) => brass(hz(n), { at: 0.7 + i * 0.06, gain: 0.05 }, 0.8));
  crowd(0.75, 1.4, 45);
};

export const fieberEnd = () => {
  tone({ freq: hz(12), to: hz(0), dur: 0.5, type: 'sawtooth', gain: 0.06, filter: 1500 });
};

/** Article swipe: der flies left, die right, das up — each with its own pitch. */
export const swipe = (article: 'der' | 'die' | 'das') => {
  const pan = article === 'der' ? -0.8 : article === 'die' ? 0.8 : 0;
  noise({ dur: 0.28, freq: 600, to: 3500, q: 0.8, gain: 0.35, pan: 0, panTo: pan, space: 0.2 });
  marimba(hz(article === 'der' ? 7 : article === 'die' ? 11 : 14), { at: 0.08, gain: 0.2, pan });
};

export const tileTap = () => marimba(hz(19 + Math.floor(Math.random() * 5)), { gain: 0.12 });
export const tileBack = () => tone({ freq: 700, to: 400, dur: 0.06, type: 'triangle', gain: 0.08 });

/** New word card flips in. */
export const introReveal = () => {
  sweep({ gain: 0.06 }, 0.3);
  vibes(hz(10), { at: 0.15, gain: 0.12 });
  vibes(hz(17), { at: 0.25, gain: 0.1, pan: 0.3 });
};

export const tick = (urgent: boolean) => fm(urgent ? 1400 : 1000, { gain: urgent ? 0.1 : 0.05 }, 2, 1.5, 0.08);

export const roundEnd = () => {
  [0, 4, 7, 12].forEach((n, i) => pluck(hz(n + 3), { at: i * 0.08, gain: 0.3 }, 1.4, 0.8));
  crash({ at: 0.32, gain: 0.08 });
};

/** Treasure chest: creaky lid, thump, golden shimmer. */
export const chestOpen = () => {
  noise({ dur: 0.5, freq: 300, to: 900, q: 6, gain: 0.25, pan: -0.2, panTo: 0.2 });
  kick({ at: 0.5, gain: 0.5 });
  pad([3, 7, 10, 15], { at: 0.5, gain: 0.03 }, 2);
  sparkle();
};

export const rewardReveal = (rarity: 'points' | 'rare' | 'epic' | 'legendary') => {
  if (rarity === 'points') {
    for (let i = 0; i < 6; i++) fm(hz(22 + i * 2), { at: i * 0.06, gain: 0.08, pan: -0.5 + i * 0.2 }, 1.5, 2, 0.3);
    return;
  }
  bellFM(hz(rarity === 'legendary' ? 27 : 22), { gain: 0.16, space: 0.8 });
  [3, 7, 10, 15].forEach((n, i) => vibes(hz(n + 12), { at: 0.15 + i * 0.07, gain: 0.08, pan: -0.45 + i * 0.3 }));
  if (rarity !== 'rare') sparkle();
  if (rarity === 'legendary') {
    fanfare();
    applause(0.6, 2.4, 60);
  }
};

export const mnemonicOpen = () => {
  noise({ dur: 0.25, freq: 1500, to: 4000, q: 0.8, gain: 0.1, pan: -0.3, panTo: 0.3 });
  vibes(hz(5), { at: 0.1, gain: 0.1 });
};

export const windowLight = () => bellFM(hz(24 + Math.floor(Math.random() * 7)), { gain: 0.06, pan: Math.random() - 0.5, space: 0.8 });

export const landmarkUnlock = () => {
  [0, 4, 7, 12, 16].forEach((n, i) => bellFM(hz(n + 10), { at: i * 0.1, gain: 0.09, pan: -0.5 + i * 0.25 }));
  crowd(0.4, 1.4, 35, false);
};

/** "Der Prüfer" enters: stern toms + low brass. */
export const bossIntro = () => {
  tom(80, { gain: 0.45, pan: -0.3 });
  tom(70, { at: 0.25, gain: 0.45, pan: 0.3 });
  tom(55, { at: 0.5, gain: 0.5 });
  brass(hz(-21), { at: 0.5, gain: 0.07 }, 1.2);
  snare({ at: 0.75, gain: 0.1 });
};

export const bossWin = () => {
  fanfare();
  crowd(0.5, 2.5, 60);
};
