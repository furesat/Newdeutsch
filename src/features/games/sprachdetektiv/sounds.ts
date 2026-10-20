// Sprachdetektiv — film-noir cues: muted vibraphone, upright bass, brushes.
import { hz, noise } from '../sound';
import { crash, kick, pad, pluck, snare, vibes } from '../sounds/instruments';

/** New clue: two vibraphone notes + paper rustle. */
export function clueSound() {
  noise({ dur: 0.15, freq: 2200, to: 4500, q: 0.8, gain: 0.06, pan: -0.3, panTo: 0.3 });
  vibes(hz(3), { at: 0.05, gain: 0.14, pan: -0.2 });
  vibes(hz(10), { at: 0.15, gain: 0.12, pan: 0.2 });
}

/** Wrong deduction: low bass "hmm" and a brush. */
export function rethinkSound() {
  pluck(hz(-26), { gain: 0.4 }, 1, 0.2);
  pluck(hz(-27), { at: 0.18, gain: 0.32 }, 1, 0.2);
  snare({ at: 0.05, gain: 0.04 });
}

/** Case solved: walking bass up, jazzy chord, cymbal. */
export function solvedSound() {
  [-26, -24, -22, -21].forEach((n, i) => pluck(hz(n), { at: i * 0.13, gain: 0.4 }, 0.9, 0.3));
  [-2, 2, 5, 9, 12].forEach((n, i) => vibes(hz(n + 12), { at: 0.52 + i * 0.03, gain: 0.08, pan: -0.5 + i * 0.25 }));
  pad([-2, 2, 5, 9], { at: 0.52, gain: 0.025 }, 1.8);
  kick({ at: 0.52, gain: 0.4 });
  crash({ at: 0.52, gain: 0.1 });
}
