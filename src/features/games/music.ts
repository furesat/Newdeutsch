// Background music for the games: tiny step sequencer over the synth instruments.
// Device pref `deutschweg:games-music` = 'off' silences music only (effects stay); the game sound switch
// silences both.
import { useEffect, useState } from 'react';
import { audio, soundEnabled } from './sound';

const PREF = 'deutschweg:games-music';
const EVENT = 'deutschweg:games-music';

export function musicEnabled(): boolean {
  try {
    return localStorage.getItem(PREF) !== 'off';
  } catch {
    return true;
  }
}

export function setMusicEnabled(on: boolean): void {
  try {
    if (on) localStorage.removeItem(PREF);
    else localStorage.setItem(PREF, 'off');
  } catch {
    /* storage blocked */
  }
  window.dispatchEvent(new CustomEvent(EVENT, { detail: on }));
}

/** A track plays one bar per call: `bar(dest, barIndex, barSeconds)` schedules notes relative to now. */
export interface Track {
  bpm: number;
  beatsPerBar?: number;
  volume?: number;
  bar: (dest: AudioNode, i: number, beat: number) => void;
}

/** Start a track; returns stop. Follows a replaced audio context (after app switches). */
export function startMusic(track: Track): () => void {
  const beat = 60 / track.bpm;
  const barMs = beat * (track.beatsPerBar ?? 4) * 1000;
  let bus: GainNode | null = null;
  let i = 0;
  let stopped = false;
  const ensureBus = (): GainNode | null => {
    const a = audio();
    if (!a) return null;
    if (!bus || bus.context !== a.ctx) {
      bus = a.ctx.createGain();
      bus.gain.setValueAtTime(0.0001, a.ctx.currentTime);
      bus.gain.exponentialRampToValueAtTime(track.volume ?? 0.45, a.ctx.currentTime + 1.2);
      bus.connect(a.out);
    }
    return bus;
  };
  const tick = () => {
    if (stopped || !soundEnabled() || !musicEnabled()) return;
    const b = ensureBus();
    if (b) track.bar(b, i++, beat);
  };
  tick();
  const id = setInterval(tick, barMs);
  return () => {
    stopped = true;
    clearInterval(id);
    const b = bus;
    if (!b) return;
    try {
      b.gain.setTargetAtTime(0.0001, b.context.currentTime, 0.25);
      setTimeout(() => b.disconnect(), 1500);
    } catch {
      /* context gone */
    }
  };
}

export function useMusicPref(): [boolean, (on: boolean) => void] {
  const [on, setOn] = useState(musicEnabled);
  useEffect(() => {
    const sync = (e: Event) => setOn((e as CustomEvent<boolean>).detail);
    window.addEventListener(EVENT, sync);
    return () => window.removeEventListener(EVENT, sync);
  }, []);
  return [on, setMusicEnabled];
}

/** Plays `track` while mounted and enabled; switching track cross-fades. */
export function useGameMusic(track: Track | null, soundOn: boolean): [boolean, (on: boolean) => void] {
  const [on, setOn] = useMusicPref();
  useEffect(() => {
    if (!track || !on || !soundOn) return;
    return startMusic(track);
  }, [track, on, soundOn]);
  return [on, setOn];
}
