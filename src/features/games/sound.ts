// Shared game sound engine: synthesized with Web Audio (no audio files, no dependency).
// The context is created lazily on the first sound (always inside a user gesture → iOS allows it).
// Device pref `deutschweg:games-sound` = 'off' mutes every game.
import { useEffect, useState } from 'react';

const PREF = 'deutschweg:games-sound';
const EVENT = 'deutschweg:games-sound';

let ctx: AudioContext | null = null;
let master: GainNode | null = null;
/** Send bus into a synthetic room reverb (absent when the browser has no ConvolverNode). */
let reverbIn: GainNode | null = null;

export function soundEnabled(): boolean {
  try {
    return localStorage.getItem(PREF) !== 'off';
  } catch {
    return true;
  }
}

export function setSoundEnabled(on: boolean): void {
  try {
    if (on) localStorage.removeItem(PREF);
    else localStorage.setItem(PREF, 'off');
  } catch {
    /* storage blocked: keep the in-memory choice via the event below */
  }
  if (master) master.gain.value = on ? 1 : 0;
  window.dispatchEvent(new CustomEvent(EVENT, { detail: on }));
}

export function useGameSound(): [boolean, (on: boolean) => void] {
  const [on, setOn] = useState(soundEnabled);
  useEffect(() => {
    const sync = (e: Event) => setOn((e as CustomEvent<boolean>).detail);
    window.addEventListener(EVENT, sync);
    return () => window.removeEventListener(EVENT, sync);
  }, []);
  return [on, setSoundEnabled];
}

let stale = false;
let unlockBound = false;

function dropContext(): void {
  const old = ctx;
  ctx = null;
  master = null;
  reverbIn = null;
  stale = false;
  if (old && old.state !== 'closed') void old.close().catch(() => undefined);
}

/** Resume inside a tap: iOS only lets a suspended/"interrupted" context restart from a user gesture. */
function unlock(): void {
  if (!ctx) return;
  if (stale || ctx.state === 'closed') {
    dropContext();
    return;
  }
  if (ctx.state !== 'running') void ctx.resume().catch(dropContext);
}

/** iOS/Android: after switching apps (WhatsApp, call, lock screen) the context is suspended or
 *  "interrupted" and sometimes stays silent even when it reports running. Mark it stale while hidden
 *  and start a fresh context with the next sound/tap after coming back. */
function bindLifecycle(): void {
  if (unlockBound || typeof document === 'undefined') return;
  unlockBound = true;
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') {
      if (ctx) {
        stale = true;
        void ctx.suspend().catch(() => undefined);
      }
    }
  });
  window.addEventListener('pagehide', () => {
    if (ctx) stale = true;
  });
  for (const ev of ['pointerdown', 'touchend', 'keydown'] as const) window.addEventListener(ev, unlock, { capture: true, passive: true });
}

/** Audio context + master bus, or null when sound is off / Web Audio is unavailable. */
export function audio(): { ctx: AudioContext; out: GainNode } | null {
  if (!soundEnabled()) return null;
  bindLifecycle();
  if (ctx && (stale || ctx.state === 'closed')) dropContext();
  if (!ctx) {
    const AC = typeof window !== 'undefined' ? (window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext) : undefined;
    if (!AC) return null;
    try {
      ctx = new AC();
    } catch {
      return null;
    }
    master = ctx.createGain();
    master.gain.value = 1;
    // Gentle limiter so stacked sounds never clip.
    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -10;
    comp.ratio.value = 6;
    master.connect(comp).connect(ctx.destination);
    reverbIn = makeReverb(ctx, master);
  }
  // "suspended" (autoplay / background) and Safari's "interrupted" both need resume().
  if (ctx.state !== 'running') void ctx.resume().catch(() => undefined);
  return { ctx, out: master! };
}

/** Stereo room impulse (exponentially decaying noise, slightly different per side). */
function makeReverb(c: AudioContext, out: AudioNode): GainNode | null {
  try {
    if (typeof c.createConvolver !== 'function') return null;
    const len = Math.floor(c.sampleRate * 1.8);
    const ir = c.createBuffer(2, len, c.sampleRate);
    for (let ch = 0; ch < 2; ch++) {
      const d = ir.getChannelData(ch);
      for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3.2) * (i < 80 ? i / 80 : 1);
    }
    const conv = c.createConvolver();
    conv.buffer = ir;
    const send = c.createGain();
    send.gain.value = 1;
    const wet = c.createGain();
    wet.gain.value = 0.32;
    send.connect(conv).connect(wet).connect(out);
    return send;
  } catch {
    return null;
  }
}

/** Voice output: optional stereo position and reverb send. */
export function voiceOut(a: { ctx: AudioContext; out: GainNode }, node: AudioNode, dest: AudioNode | undefined, pan: number, space: number): void {
  let last: AudioNode = node;
  if (pan && typeof a.ctx.createStereoPanner === 'function') {
    const p = a.ctx.createStereoPanner();
    p.pan.value = Math.max(-1, Math.min(1, pan));
    last.connect(p);
    last = p;
  }
  last.connect(dest ?? a.out);
  if (space > 0 && reverbIn) {
    const g = a.ctx.createGain();
    g.gain.value = space;
    last.connect(g).connect(reverbIn);
  }
}

/** A node from an older (replaced) context cannot be connected to the new one. */
const sameCtx = (a: { ctx: AudioContext }, dest?: AudioNode) => !dest || dest.context === a.ctx;

export interface ToneOpts {
  freq: number;
  /** Seconds from now. */
  at?: number;
  dur: number;
  type?: OscillatorType;
  gain?: number;
  /** Glide to this frequency over the tone. */
  to?: number;
  attack?: number;
  /** Destination (defaults to the master bus). */
  dest?: AudioNode;
  detune?: number;
  /** Stereo position −1 (left) … 1 (right). */
  pan?: number;
  /** Reverb send 0–1. */
  space?: number;
  /** Low-pass cut-off (Hz), opening from `filterFrom` when given. */
  filter?: number;
  filterFrom?: number;
}

export function tone({ freq, at = 0, dur, type = 'sine', gain = 0.25, to, attack = 0.005, dest, detune = 0, pan = 0, space = 0, filter, filterFrom }: ToneOpts): void {
  const a = audio();
  if (!a || !sameCtx(a, dest)) return;
  const t0 = a.ctx.currentTime + at;
  const osc = a.ctx.createOscillator();
  const g = a.ctx.createGain();
  osc.type = type;
  osc.detune.value = detune;
  osc.frequency.setValueAtTime(freq, t0);
  if (to) osc.frequency.exponentialRampToValueAtTime(Math.max(1, to), t0 + dur);
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.exponentialRampToValueAtTime(gain, t0 + attack);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  if (filter) {
    const lp = a.ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.Q.value = 2;
    lp.frequency.setValueAtTime(filterFrom ?? filter, t0);
    if (filterFrom) lp.frequency.exponentialRampToValueAtTime(filter, t0 + Math.min(dur, attack + 0.25));
    osc.connect(lp).connect(g);
  } else osc.connect(g);
  voiceOut(a, g, dest, pan, space);
  osc.start(t0);
  osc.stop(t0 + dur + 0.02);
}

let noiseBuf: AudioBuffer | null = null;

export interface NoiseOpts {
  at?: number;
  dur: number;
  gain?: number;
  /** Band-pass centre (Hz); sweeps to `to` when given. */
  freq?: number;
  to?: number;
  q?: number;
  dest?: AudioNode;
  pan?: number;
  /** Pan sweep target (stereo movement over the sound). */
  panTo?: number;
  space?: number;
  /** Filter type (default band-pass). */
  kind?: BiquadFilterType;
}

export function noise({ at = 0, dur, gain = 0.2, freq = 2000, to, q = 1, dest, pan = 0, panTo, space = 0, kind = 'bandpass' }: NoiseOpts): void {
  const a = audio();
  if (!a || !sameCtx(a, dest)) return;
  if (!noiseBuf || noiseBuf.sampleRate !== a.ctx.sampleRate) {
    noiseBuf = a.ctx.createBuffer(1, a.ctx.sampleRate, a.ctx.sampleRate);
    const d = noiseBuf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  }
  const t0 = a.ctx.currentTime + at;
  const src = a.ctx.createBufferSource();
  src.buffer = noiseBuf;
  src.loop = true;
  const bp = a.ctx.createBiquadFilter();
  bp.type = kind;
  bp.Q.value = q;
  bp.frequency.setValueAtTime(freq, t0);
  if (to) bp.frequency.exponentialRampToValueAtTime(to, t0 + dur);
  const g = a.ctx.createGain();
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.exponentialRampToValueAtTime(gain, t0 + 0.01);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  src.connect(bp).connect(g);
  if (panTo !== undefined && typeof a.ctx.createStereoPanner === 'function') {
    const p = a.ctx.createStereoPanner();
    p.pan.setValueAtTime(pan, t0);
    p.pan.linearRampToValueAtTime(panTo, t0 + dur);
    g.connect(p);
    voiceOut(a, p, dest, 0, space);
  } else voiceOut(a, g, dest, pan, space);
  src.start(t0);
  src.stop(t0 + dur + 0.02);
}

/** A sub-bus that can be faded out early (e.g. cancel scheduled wheel ticks on unmount). */
export function bus(): { node: GainNode; stop: () => void } | null {
  const a = audio();
  if (!a) return null;
  const node = a.ctx.createGain();
  node.connect(a.out);
  return {
    node,
    stop: () => {
      try {
        node.gain.setTargetAtTime(0, a.ctx.currentTime, 0.02);
        setTimeout(() => node.disconnect(), 200);
      } catch {
        /* already gone */
      }
    },
  };
}

/** Note name helper: semitone offset from A4 (440 Hz). */
export const hz = (semitonesFromA4: number) => 440 * 2 ** (semitonesFromA4 / 12);

/** Repeat `step` every `periodMs` on its own sub-bus (ambience, thinking music). Returns stop. */
export function loop(step: (dest: AudioNode, i: number) => void, periodMs: number): () => void {
  let b = bus();
  if (!b) return () => undefined;
  let i = 0;
  step(b.node, i++);
  const id = setInterval(() => {
    if (!soundEnabled()) return;
    // The context may have been replaced after the app was in the background: follow it.
    const a = audio();
    if (!a) return;
    if (!b || b.node.context !== a.ctx) {
      b?.stop();
      b = bus();
      if (!b) return;
    }
    step(b.node, i++);
  }, periodMs);
  return () => {
    clearInterval(id);
    b?.stop();
  };
}
