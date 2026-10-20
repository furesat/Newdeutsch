// Synth instruments for the game sounds (Web Audio only, no samples): plucked string (Karplus–Strong),
// FM bell / vibraphone, marimba, brass swell, warm pad, drum kit, applause/crowd, stereo whoosh.
import { audio, hz, noise, tone, voiceOut } from '../sound';

export interface PlayOpts {
  at?: number;
  gain?: number;
  pan?: number;
  space?: number;
  dest?: AudioNode;
}

// ── Plucked string ───────────────────────────────────────────────
const pluckCache = new Map<string, AudioBuffer>();

function pluckBuffer(c: AudioContext, freq: number, seconds: number, bright: number): AudioBuffer {
  const key = `${c.sampleRate}:${Math.round(freq)}:${seconds}:${bright}`;
  const hit = pluckCache.get(key);
  if (hit) return hit;
  const sr = c.sampleRate;
  const n = Math.max(2, Math.round(sr / freq));
  const buf = c.createBuffer(1, Math.floor(sr * seconds), sr);
  const d = buf.getChannelData(0);
  const ring = new Float32Array(n);
  for (let i = 0; i < n; i++) ring[i] = Math.random() * 2 - 1;
  let p = 0;
  const damp = 0.5 * (0.985 + bright * 0.014);
  for (let i = 0; i < d.length; i++) {
    const next = (p + 1) % n;
    const v = ring[p];
    d[i] = v;
    ring[p] = damp * (v + ring[next]);
    p = next;
  }
  if (pluckCache.size > 120) pluckCache.clear();
  pluckCache.set(key, buf);
  return buf;
}

/** Guitar/harp-like pluck. */
export function pluck(freq: number, { at = 0, gain = 0.35, pan = 0, space = 0.25, dest }: PlayOpts = {}, seconds = 1.4, bright = 0.6): void {
  const a = audio();
  if (!a || (dest && dest.context !== a.ctx)) return;
  const t0 = a.ctx.currentTime + at;
  const src = a.ctx.createBufferSource();
  src.buffer = pluckBuffer(a.ctx, freq, seconds, bright);
  const g = a.ctx.createGain();
  g.gain.setValueAtTime(gain, t0);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + seconds);
  src.connect(g);
  voiceOut(a, g, dest, pan, space);
  src.start(t0);
  src.stop(t0 + seconds);
}

// ── FM bell / vibraphone ─────────────────────────────────────────
/** Two-operator FM: ratio 3.5 = bell, ratio 4 + low index = vibraphone, ratio 1 = electric piano. */
export function fm(freq: number, { at = 0, gain = 0.2, pan = 0, space = 0.35, dest }: PlayOpts = {}, ratio = 3.5, index = 4, dur = 1.6): void {
  const a = audio();
  if (!a || (dest && dest.context !== a.ctx)) return;
  const t0 = a.ctx.currentTime + at;
  const car = a.ctx.createOscillator();
  const mod = a.ctx.createOscillator();
  const modGain = a.ctx.createGain();
  const out = a.ctx.createGain();
  car.frequency.value = freq;
  mod.frequency.value = freq * ratio;
  modGain.gain.setValueAtTime(freq * index, t0);
  modGain.gain.exponentialRampToValueAtTime(Math.max(1, freq * 0.05), t0 + dur * 0.7);
  out.gain.setValueAtTime(0.0001, t0);
  out.gain.exponentialRampToValueAtTime(gain, t0 + 0.004);
  out.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  mod.connect(modGain).connect(car.frequency);
  car.connect(out);
  voiceOut(a, out, dest, pan, space);
  mod.start(t0);
  car.start(t0);
  mod.stop(t0 + dur + 0.05);
  car.stop(t0 + dur + 0.05);
}

export const bellFM = (freq: number, o: PlayOpts = {}) => fm(freq, o, 3.5, 5, 1.8);
export const vibes = (freq: number, o: PlayOpts = {}) => fm(freq, { gain: 0.16, ...o }, 4, 1.2, 1.4);
export const epiano = (freq: number, o: PlayOpts = {}) => fm(freq, { gain: 0.14, ...o }, 1, 1.6, 1.1);

/** Marimba: sine with a short bright overtone. */
export function marimba(freq: number, { at = 0, gain = 0.28, pan = 0, space = 0.2, dest }: PlayOpts = {}): void {
  tone({ at, freq, dur: 0.5, type: 'sine', gain, pan, space, dest, attack: 0.002 });
  tone({ at, freq: freq * 4, dur: 0.08, type: 'sine', gain: gain * 0.35, pan, dest, attack: 0.001 });
  tone({ at, freq: freq * 10, dur: 0.03, type: 'sine', gain: gain * 0.12, pan, dest, attack: 0.001 });
}

/** Brass swell: detuned saws through an opening low-pass. */
export function brass(freq: number, { at = 0, gain = 0.09, pan = 0, space = 0.3, dest }: PlayOpts = {}, dur = 0.5): void {
  for (const det of [-7, 0, 7]) tone({ at, freq, dur, type: 'sawtooth', gain, detune: det, pan: pan + det / 30, space, dest, attack: 0.04, filter: 2600, filterFrom: 500 });
}

/** Soft pad chord (semitones from A4). */
export function pad(notes: number[], { at = 0, gain = 0.035, space = 0.6, dest }: PlayOpts = {}, dur = 2): void {
  notes.forEach((n, i) => {
    for (const det of [-9, 9]) tone({ at, freq: hz(n), dur, type: 'sawtooth', gain, detune: det, pan: (i % 2 ? 0.4 : -0.4) * (det > 0 ? 1 : -1), space, dest, attack: 0.35, filter: 1400 });
  });
}

// ── Drums ────────────────────────────────────────────────────────
export function kick({ at = 0, gain = 0.6, dest }: PlayOpts = {}): void {
  tone({ at, freq: 150, to: 42, dur: 0.32, type: 'sine', gain, dest, attack: 0.001 });
  noise({ at, dur: 0.02, freq: 3000, q: 1, gain: gain * 0.15, dest });
}

export function snare({ at = 0, gain = 0.25, pan = 0.05, space = 0.25, dest }: PlayOpts = {}): void {
  noise({ at, dur: 0.18, freq: 2200, q: 0.6, gain, pan, space, dest, kind: 'highpass' });
  tone({ at, freq: 190, to: 150, dur: 0.1, type: 'triangle', gain: gain * 0.8, pan, dest, attack: 0.001 });
}

export function hat({ at = 0, gain = 0.07, pan = 0.25, dest }: PlayOpts = {}, open = false): void {
  noise({ at, dur: open ? 0.25 : 0.045, freq: 7500, q: 0.8, gain, pan, dest, kind: 'highpass' });
}

export function clap({ at = 0, gain = 0.18, pan = 0, space = 0.35, dest }: PlayOpts = {}): void {
  for (let i = 0; i < 3; i++) noise({ at: at + i * 0.011, dur: 0.05, freq: 1300, q: 1.2, gain, pan, space, dest });
}

export function crash({ at = 0, gain = 0.14, space = 0.5, dest }: PlayOpts = {}): void {
  noise({ at, dur: 1.4, freq: 6000, q: 0.3, gain, space, dest, kind: 'highpass', pan: -0.2, panTo: 0.3 });
}

export function tom(freq: number, { at = 0, gain = 0.4, pan = 0, dest }: PlayOpts = {}): void {
  tone({ at, freq: freq * 1.6, to: freq, dur: 0.35, type: 'sine', gain, pan, dest, attack: 0.001, space: 0.2 });
}

/** Snare roll with rising intensity + crash + kick. */
export function drumroll(seconds = 1.6): void {
  const steps = Math.round(seconds * 26);
  for (let i = 0; i < steps; i++) snare({ at: i / 26, gain: 0.05 + (i / steps) * 0.16, pan: i % 2 ? 0.15 : -0.15, space: 0.1 });
  crash({ at: seconds, gain: 0.2 });
  kick({ at: seconds, gain: 0.7 });
}

// ── Crowd ────────────────────────────────────────────────────────
/** Applause: hundreds of claps spread across the stereo field + a soft "cheer" bed. */
export function crowd(at = 0, seconds = 2.2, density = 55, cheer = true): void {
  const n = Math.round(seconds * density);
  for (let i = 0; i < n; i++) {
    const t = at + Math.random() * seconds;
    const fade = 1 - Math.max(0, (t - at) / seconds - 0.6) * 1.8;
    noise({ at: t, dur: 0.025 + Math.random() * 0.03, freq: 1100 + Math.random() * 2600, q: 1.6, gain: (0.1 + Math.random() * 0.12) * Math.max(0.15, fade), pan: Math.random() * 1.8 - 0.9, space: 0.25 });
  }
  if (cheer) {
    noise({ at, dur: seconds * 0.8, freq: 900, to: 650, q: 2.5, gain: 0.05, pan: -0.5, panTo: 0.5, space: 0.4 });
    noise({ at: at + 0.15, dur: seconds * 0.6, freq: 1500, to: 1100, q: 3, gain: 0.03, pan: 0.5, panTo: -0.4, space: 0.4 });
  }
}

/** Stereo whoosh moving left → right. */
export function sweep({ at = 0, gain = 0.16 }: PlayOpts = {}, dur = 0.45, up = true): void {
  // Band-passed noise is quiet: scale up so the whoosh sits at the level of the other cues.
  noise({ at, dur, freq: up ? 350 : 3200, to: up ? 3200 : 350, q: 0.7, gain: gain * 3, pan: -0.8, panTo: 0.8, space: 0.3 });
}
