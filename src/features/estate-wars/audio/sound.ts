// Estate Wars — small synthesized sound set (no files, no licences). Context starts on the first tap.
type Sfx = 'dice' | 'step' | 'coinUp' | 'coinDown' | 'buy' | 'build' | 'card' | 'jail' | 'turn' | 'win' | 'bid' | 'pop' | 'error';

const PREF = 'estate-wars:sound';
let ctx: AudioContext | null = null;
let master: GainNode | null = null;

export function soundOn(): boolean {
  try {
    return localStorage.getItem(PREF) !== 'off';
  } catch {
    return true;
  }
}

export function setSoundOn(on: boolean): void {
  try {
    localStorage.setItem(PREF, on ? 'on' : 'off');
  } catch {
    // ignore
  }
}

function audio(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AC) return null;
  if (!ctx || ctx.state === 'closed') {
    ctx = new AC();
    master = ctx.createGain();
    master.gain.value = 0.5;
    const comp = ctx.createDynamicsCompressor();
    master.connect(comp).connect(ctx.destination);
  }
  if (ctx.state !== 'running') void ctx.resume().catch(() => undefined);
  return ctx;
}

/** Call from a user gesture so iOS/Chrome allow audio. */
export function unlockAudio(): void {
  if (soundOn()) audio();
}

function tone(c: AudioContext, freq: number, start: number, dur: number, type: OscillatorType = 'sine', vol = 0.3, glide?: number) {
  const o = c.createOscillator();
  const g = c.createGain();
  o.type = type;
  o.frequency.setValueAtTime(freq, start);
  if (glide) o.frequency.exponentialRampToValueAtTime(glide, start + dur);
  g.gain.setValueAtTime(0.0001, start);
  g.gain.exponentialRampToValueAtTime(vol, start + 0.01);
  g.gain.exponentialRampToValueAtTime(0.0001, start + dur);
  o.connect(g).connect(master!);
  o.start(start);
  o.stop(start + dur + 0.02);
}

function noise(c: AudioContext, start: number, dur: number, vol = 0.25, freq = 2000) {
  const len = Math.max(1, Math.floor(c.sampleRate * dur));
  const buf = c.createBuffer(1, len, c.sampleRate);
  const d = buf.getChannelData(0);
  for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len);
  const src = c.createBufferSource();
  src.buffer = buf;
  const f = c.createBiquadFilter();
  f.type = 'bandpass';
  f.frequency.value = freq;
  const g = c.createGain();
  g.gain.value = vol;
  src.connect(f).connect(g).connect(master!);
  src.start(start);
}

export function play(sfx: Sfx): void {
  if (!soundOn()) return;
  const c = audio();
  if (!c || !master) return;
  const t = c.currentTime + 0.01;
  switch (sfx) {
    case 'dice':
      for (let i = 0; i < 7; i++) noise(c, t + i * 0.07 + Math.random() * 0.03, 0.05, 0.35, 1800 + Math.random() * 1600);
      noise(c, t + 0.55, 0.08, 0.45, 900);
      break;
    case 'step':
      tone(c, 520 + Math.random() * 60, t, 0.07, 'triangle', 0.12);
      break;
    case 'coinUp':
      tone(c, 988, t, 0.09, 'square', 0.08);
      tone(c, 1319, t + 0.08, 0.22, 'square', 0.08);
      break;
    case 'coinDown':
      tone(c, 660, t, 0.12, 'triangle', 0.18, 330);
      tone(c, 330, t + 0.1, 0.2, 'triangle', 0.14, 220);
      break;
    case 'buy':
      [523, 659, 784, 1047].forEach((f, i) => tone(c, f, t + i * 0.07, 0.25, 'triangle', 0.16));
      break;
    case 'build':
      noise(c, t, 0.12, 0.5, 300);
      tone(c, 140, t, 0.18, 'sine', 0.4, 90);
      tone(c, 880, t + 0.12, 0.15, 'triangle', 0.1);
      break;
    case 'card':
      noise(c, t, 0.18, 0.18, 4200);
      tone(c, 740, t + 0.12, 0.25, 'sine', 0.12, 980);
      break;
    case 'jail':
      tone(c, 196, t, 0.5, 'sawtooth', 0.12, 150);
      noise(c, t, 0.25, 0.4, 600);
      tone(c, 147, t + 0.2, 0.6, 'square', 0.06);
      break;
    case 'turn':
      tone(c, 880, t, 0.14, 'sine', 0.16);
      tone(c, 1175, t + 0.12, 0.22, 'sine', 0.14);
      break;
    case 'bid':
      tone(c, 1046, t, 0.08, 'square', 0.07);
      break;
    case 'pop':
      tone(c, 600, t, 0.1, 'sine', 0.18, 1200);
      break;
    case 'error':
      tone(c, 220, t, 0.18, 'square', 0.08, 180);
      break;
    case 'win':
      [523, 659, 784, 1047, 784, 1047, 1319].forEach((f, i) => tone(c, f, t + i * 0.12, 0.35, 'triangle', 0.16));
      for (let i = 0; i < 10; i++) noise(c, t + 0.8 + i * 0.05, 0.06, 0.12, 3000 + Math.random() * 3000);
      break;
  }
}
