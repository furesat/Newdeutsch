import { tone } from '../sound';
export function clueSound() {
  [440, 660].forEach((freq, i) =>
    tone({ freq, at: i * 0.08, dur: 0.18, gain: 0.1 }),
  );
}
export function rethinkSound() {
  tone({ freq: 240, to: 180, dur: 0.15, gain: 0.08 });
}
export function solvedSound() {
  [440, 554, 660, 880].forEach((freq, i) =>
    tone({ freq, at: i * 0.12, dur: 0.3, gain: 0.1 }),
  );
}
