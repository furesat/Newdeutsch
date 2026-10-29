// Estate Wars — layered, license-free Web Audio sound design.
// Synthesized locally: no downloads, tracking, background music or new dependencies.
// Context is created only by a user gesture (iOS Safari / Chrome autoplay policy).

export type Sfx =
  | 'dice' | 'step' | 'land' | 'coinUp' | 'coinDown' | 'buy' | 'build'
  | 'card' | 'jail' | 'turn' | 'win' | 'bid' | 'pop' | 'error';

const PREF = 'estate-wars:sound';
const VOLUME_PREF = 'estate-wars:volume';
const DEFAULT_VOLUME = 75;
const SILENCE = 0.0001;

let ctx: AudioContext | null = null;
let master: GainNode | null = null;
let reverb: ConvolverNode | null = null;
let noiseBuffer: AudioBuffer | null = null;
let lastPlayed: Partial<Record<Sfx, number>> = {};
/** Set while the page is hidden: iOS leaves the context suspended/"interrupted" or silently dead after an app switch. */
let stale = false;
let lifecycleBound = false;
let footstep = 0;

const COOLDOWN: Partial<Record<Sfx, number>> = {
  step: 55, pop: 100, bid: 95, coinUp: 110, coinDown: 110, error: 250,
};

function stored(key: string): string | null {
  try { return localStorage.getItem(key); } catch { return null; }
}

export function soundOn(): boolean {
  return stored(PREF) !== 'off';
}

export function soundVolume(): number {
  const raw = stored(VOLUME_PREF);
  if (raw === null) return DEFAULT_VOLUME;
  const value = Number(raw);
  return Number.isFinite(value) ? Math.max(0, Math.min(100, Math.round(value))) : DEFAULT_VOLUME;
}

function outputLevel(): number {
  // Preserve headroom for overlapping dice, coin and movement effects.
  return soundOn() ? 0.48 * soundVolume() / 100 : 0;
}

function applyVolume(): void {
  if (!ctx || !master) return;
  const t = ctx.currentTime;
  master.gain.cancelScheduledValues(t);
  master.gain.setTargetAtTime(outputLevel(), t, 0.018);
}

export function setSoundOn(on: boolean): void {
  try { localStorage.setItem(PREF, on ? 'on' : 'off'); } catch { /* private browsing */ }
  applyVolume(); // Muting also silences tails of already scheduled sounds.
}

export function setSoundVolume(value: number): void {
  const level = Number.isFinite(value) ? Math.max(0, Math.min(100, Math.round(value))) : DEFAULT_VOLUME;
  try { localStorage.setItem(VOLUME_PREF, String(level)); } catch { /* private browsing */ }
  applyVolume();
}

function makeImpulse(c: AudioContext): AudioBuffer {
  // Very short, low-level stereo ambience adds room and warmth without a sound file.
  const length = Math.floor(c.sampleRate * 0.52);
  const impulse = c.createBuffer(2, length, c.sampleRate);
  for (let ch = 0; ch < 2; ch++) {
    const samples = impulse.getChannelData(ch);
    for (let i = 0; i < length; i++) {
      const decay = Math.pow(1 - i / length, 3.5);
      samples[i] = (Math.random() * 2 - 1) * decay * 0.28;
    }
  }
  return impulse;
}

function createAudio(): void {
  if (typeof window === 'undefined') return;
  const AC = window.AudioContext ??
    (window as Window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AC) return;
  if (ctx && ctx.state !== 'closed') return;
  try {
    const c = new AC();
    const compressor = c.createDynamicsCompressor();
    compressor.threshold.value = -20;
    compressor.knee.value = 16;
    compressor.ratio.value = 3;
    compressor.attack.value = 0.008;
    compressor.release.value = 0.16;

    master = c.createGain();
    master.gain.value = outputLevel();
    master.connect(compressor).connect(c.destination);

    reverb = c.createConvolver();
    reverb.buffer = makeImpulse(c);
    const wet = c.createGain();
    wet.gain.value = 0.14;
    reverb.connect(wet).connect(master);

    // Reuse one noise texture rather than allocating a new AudioBuffer every step.
    const buffer = c.createBuffer(1, Math.floor(c.sampleRate * 1.1), c.sampleRate);
    const samples = buffer.getChannelData(0);
    for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1;
    noiseBuffer = buffer;
    ctx = c;
  } catch {
    // Audio is optional; failed/unsupported contexts must never block gameplay.
    ctx = null;
    master = null;
    reverb = null;
    noiseBuffer = null;
  }
}

function dropAudio(): void {
  const old = ctx;
  ctx = null;
  master = null;
  reverb = null;
  noiseBuffer = null;
  stale = false;
  if (old && old.state !== 'closed') void old.close().catch(() => undefined);
}

/** After WhatsApp, a call or the lock screen, the next tap anywhere builds a fresh context (old one closed). */
function bindLifecycle(): void {
  if (lifecycleBound || typeof document === 'undefined') return;
  lifecycleBound = true;
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState !== 'hidden' || !ctx) return;
    stale = true;
    void ctx.suspend().catch(() => undefined);
  });
  window.addEventListener('pagehide', () => { if (ctx) stale = true; });
  // Capture phase on window: sheets and overlays count as the unlocking tap too. touchend is what iOS accepts.
  for (const ev of ['pointerdown', 'touchend', 'keydown'] as const) {
    window.addEventListener(ev, () => { if (ctx) unlockAudio(); }, { capture: true, passive: true });
  }
}

/** Call synchronously from a click / pointer gesture. No automatic playback on page load. */
export function unlockAudio(): void {
  if (!soundOn()) return;
  bindLifecycle();
  if (ctx && (stale || ctx.state === 'closed')) dropAudio();
  createAudio();
  // "suspended" (autoplay, background) and Safari's "interrupted" (calls, other apps) both need resume().
  if (ctx && ctx.state !== 'running') void ctx.resume().catch(dropAudio);
}

interface Voice {
  wave?: OscillatorType;
  volume?: number;
  end?: number;
  attack?: number;
  cutoff?: number;
  pan?: number;
  room?: number;
}

function connectVoice(c: AudioContext, source: AudioNode, pan: number, room: number): void {
  if (!master) return;
  const output = c.createGain();
  output.gain.value = 1;
  source.connect(output);
  if (Math.abs(pan) > 0.001 && typeof c.createStereoPanner === 'function') {
    const stereo = c.createStereoPanner();
    stereo.pan.value = Math.max(-0.85, Math.min(0.85, pan));
    output.connect(stereo);
    stereo.connect(master);
    if (reverb && room > 0) {
      const send = c.createGain();
      send.gain.value = room;
      stereo.connect(send).connect(reverb);
    }
  } else {
    output.connect(master);
    if (reverb && room > 0) {
      const send = c.createGain();
      send.gain.value = room;
      output.connect(send).connect(reverb);
    }
  }
}

function tone(c: AudioContext, hz: number, at: number, seconds: number, v: Voice = {}): void {
  const length = Math.max(0.025, seconds);
  const amp = Math.max(0.0002, v.volume ?? 0.11);
  const attack = Math.min(length * 0.35, v.attack ?? 0.006);
  const oscillator = c.createOscillator();
  oscillator.type = v.wave ?? 'sine';
  oscillator.frequency.setValueAtTime(Math.max(30, hz), at);
  if (v.end && v.end > 0) oscillator.frequency.exponentialRampToValueAtTime(v.end, at + length * 0.93);
  const filter = c.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.value = v.cutoff ?? 8000;
  const envelope = c.createGain();
  envelope.gain.setValueAtTime(SILENCE, at);
  envelope.gain.exponentialRampToValueAtTime(amp, at + attack);
  envelope.gain.exponentialRampToValueAtTime(SILENCE, at + length);
  oscillator.connect(filter).connect(envelope);
  connectVoice(c, envelope, v.pan ?? 0, v.room ?? 0);
  oscillator.start(at);
  oscillator.stop(at + length + 0.025);
}

function noise(c: AudioContext, at: number, seconds: number, volume: number, hz: number, pan = 0): void {
  if (!noiseBuffer) return;
  const length = Math.max(0.008, Math.min(seconds, 0.38));
  const src = c.createBufferSource();
  src.buffer = noiseBuffer;
  const filter = c.createBiquadFilter();
  filter.type = 'bandpass';
  filter.frequency.value = hz;
  filter.Q.value = 0.65;
  const envelope = c.createGain();
  envelope.gain.setValueAtTime(SILENCE, at);
  envelope.gain.exponentialRampToValueAtTime(Math.max(0.0002, volume), at + Math.min(0.003, length * 0.2));
  envelope.gain.exponentialRampToValueAtTime(SILENCE, at + length);
  src.connect(filter).connect(envelope);
  connectVoice(c, envelope, pan, 0);
  src.start(at, Math.random() * 0.35, length);
}

function bell(c: AudioContext, hz: number, at: number, volume = 0.13, length = 0.35, pan = 0): void {
  // Inharmonic upper partials make a little struck-metal bell, not a digital square beep.
  tone(c, hz, at, length, { volume, pan, room: 0.58 });
  tone(c, hz * 2.012, at, length * 0.52, { volume: volume * 0.30, pan, room: 0.36 });
  tone(c, hz * 3.91, at, length * 0.22, { volume: volume * 0.13, pan, room: 0.14 });
}

function knock(c: AudioContext, at: number, pitch = 155, strength = 1, pan = 0): void {
  tone(c, pitch, at, 0.13, { volume: 0.21 * strength, end: pitch * 0.51, cutoff: 1100, pan });
  noise(c, at, 0.028, 0.20 * strength, 920, pan);
}

function notes(c: AudioContext, at: number, sequence: readonly number[], step: number, volume: number, length: number): void {
  sequence.forEach((hz, i) => bell(c, hz, at + i * step, volume, length, i % 2 ? 0.18 : -0.18));
}

/** Play a single game event; overlapping events are gently limited on small devices. */
export function play(sfx: Sfx): void {
  if (!soundOn() || soundVolume() === 0) return;
  // No context creation here: remote game events must not violate autoplay rules.
  const c = ctx;
  // Scheduling during resume is valid: the first tapped effect plays when iOS unlocks.
  // A context from before an app switch stays silent; wait for the next tap to replace it.
  if (!c || stale || c.state === 'closed' || !master) return;
  const now = performance.now();
  const cooldown = COOLDOWN[sfx] ?? 0;
  if (cooldown && now - (lastPlayed[sfx] ?? -Infinity) < cooldown) return;
  lastPlayed[sfx] = now;
  const t = c.currentTime + 0.008;

  switch (sfx) {
    case 'dice':
      // Two wooden dice rattling: quick uneven impacts, slower last bounces.
      [0, 0.07, 0.14, 0.20, 0.29, 0.37, 0.49, 0.64].forEach((dt, i) => {
        const pan = i % 2 ? 0.32 : -0.32;
        const strength = (i > 4 ? 0.62 : 0.90) + Math.random() * 0.22;
        knock(c, t + dt, 120 + Math.random() * 85, strength, pan);
        noise(c, t + dt, 0.038, 0.085 * strength, 1600 + Math.random() * 900, pan);
      });
      tone(c, 290, t + 0.68, 0.20, { volume: 0.075, end: 205, cutoff: 700, room: 0.14 });
      break;

    case 'step': {
      // Soft wood-tile footsteps with a small musical contour.
      const pitch = [295, 330, 350, 315][footstep++ % 4];
      tone(c, pitch, t, 0.075, { wave: 'triangle', volume: 0.087, end: pitch * 0.69, cutoff: 1000 });
      noise(c, t, 0.015, 0.070, 1100);
      break;
    }

    case 'land':
      // Short, tactile landing with a golden shimmer, not another generic interface beep.
      knock(c, t, 188, 0.8);
      tone(c, 392, t + 0.015, 0.18, { wave: 'triangle', volume: 0.075, end: 270, cutoff: 2400 });
      bell(c, 1046.5, t + 0.06, 0.105, 0.32, -0.18);
      bell(c, 1567.9, t + 0.16, 0.078, 0.4, 0.18);
      break;

    case 'coinUp':
      // Coin in hand plus a short upward "earned money" sparkle.
      bell(c, 1250, t, 0.13, 0.25, -0.25);
      bell(c, 1661, t + 0.092, 0.12, 0.39, 0.26);
      tone(c, 790, t + 0.02, 0.16, { volume: 0.065, end: 1080, room: 0.3 });
      break;

    case 'coinDown':
      bell(c, 980, t, 0.095, 0.22, 0.24);
      bell(c, 740, t + 0.085, 0.075, 0.26, -0.24);
      tone(c, 380, t, 0.25, { wave: 'triangle', volume: 0.083, end: 228, cutoff: 1500 });
      break;

    case 'buy':
      // A satisfying signed-deed flourish with a bright little cash register.
      noise(c, t, 0.070, 0.105, 2700, -0.12);
      bell(c, 1047, t + 0.035, 0.095, 0.25, -0.14);
      notes(c, t + 0.12, [523.25, 659.25, 783.99, 1046.50], 0.092, 0.125, 0.38);
      bell(c, 1567.98, t + 0.46, 0.085, 0.58, 0.2);
      break;

    case 'build':
      // Hammer hits + upward construction reward.
      knock(c, t, 136, 1.1, -0.25);
      knock(c, t + 0.095, 175, 0.78, 0.25);
      tone(c, 260, t + 0.12, 0.29, { wave: 'triangle', volume: 0.095, end: 510, cutoff: 2400, room: 0.1 });
      bell(c, 784, t + 0.22, 0.11, 0.32);
      bell(c, 1175, t + 0.34, 0.095, 0.45);
      break;

    case 'card':
      // Paper swish, then curious two-note reveal.
      noise(c, t, 0.15, 0.085, 4400, -0.35);
      noise(c, t + 0.05, 0.12, 0.065, 2300, 0.25);
      bell(c, 740, t + 0.105, 0.085, 0.30, -0.15);
      bell(c, 987.8, t + 0.245, 0.097, 0.46, 0.18);
      break;

    case 'jail':
      // Heavy gate and double metallic clank; dramatic but never painfully loud.
      knock(c, t, 92, 1.15);
      noise(c, t + 0.04, 0.18, 0.14, 720, -0.12);
      tone(c, 204, t + 0.05, 0.56, { wave: 'triangle', volume: 0.15, end: 137, cutoff: 1100, room: 0.22 });
      bell(c, 311, t + 0.18, 0.09, 0.48, 0.2);
      bell(c, 233, t + 0.36, 0.075, 0.48, -0.15);
      break;

    case 'turn':
      notes(c, t, [659.25, 880, 1174.66], 0.095, 0.091, 0.32);
      break;

    case 'bid':
      // Auction paddle: a wooden click with a restrained bell.
      knock(c, t, 260, 0.63);
      bell(c, 1047, t + 0.045, 0.065, 0.20);
      break;

    case 'pop':
      tone(c, 480, t, 0.13, { volume: 0.105, end: 760, room: 0.18 });
      bell(c, 940, t + 0.055, 0.055, 0.18);
      break;

    case 'error':
      tone(c, 330, t, 0.20, { wave: 'triangle', volume: 0.083, end: 267, cutoff: 1150 });
      tone(c, 240, t + 0.05, 0.20, { volume: 0.053, end: 205, cutoff: 950 });
      break;

    case 'win':
      // A compact victory fanfare: harmonic brass-like chords, bright bells, confetti.
      notes(c, t, [523.25, 659.25, 783.99, 1046.5, 1174.66, 1318.51], 0.13, 0.135, 0.48);
      [523.25, 659.25, 783.99].forEach((hz) =>
        tone(c, hz, t + 0.85, 0.75, { wave: 'triangle', volume: 0.11, attack: 0.045, cutoff: 2250, room: 0.7 }),
      );
      bell(c, 1567.98, t + 1.03, 0.12, 0.70, -0.25);
      bell(c, 2093, t + 1.18, 0.10, 0.64, 0.25);
      for (let i = 0; i < 9; i++) {
        noise(c, t + 0.72 + i * 0.092, 0.045, 0.068, 2500 + Math.random() * 2700, i % 2 ? 0.4 : -0.4);
      }
      break;
  }
}
