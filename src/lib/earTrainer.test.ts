import { describe, expect, it } from 'vitest';
import { EAR_LINES } from '@/content/speaking';
import { ALL_EAR_LINES, accentStats, accentWeights, earPool, pickAccentSpeaker, pickEarSpeakers, rateBand } from './earTrainer';
import { encodeWav } from './phoneAudio';
import type { LabAttempt } from '@/types/lab';

const seq = (vals: number[]) => {
  let i = 0;
  return () => vals[i++ % vals.length];
};
const att = (accent: LabAttempt['accent'], correct: boolean): LabAttempt => ({
  id: Math.random().toString(),
  profileId: 'p',
  exerciseType: 'speaker-ear',
  contentId: 'x',
  startedAt: 0,
  durationMs: 0,
  metrics: {},
  accent,
  correct,
});

describe('ear content', () => {
  it('has unique ids and complete lines', () => {
    expect(new Set(ALL_EAR_LINES.map((l) => l.id)).size).toBe(ALL_EAR_LINES.length);
    for (const l of EAR_LINES) {
      expect(l.tr && l.en && l.de).toBeTruthy();
      expect(new Set([l.tr, ...l.distractors]).size).toBe(3);
      if (l.dialect) expect(l.std, l.id).toBeTruthy();
      if (l.key) expect(new Set(l.key.options).size, l.id).toBe(3);
    }
  });
  it('never uses Sie (du/ihr house rule)', () => {
    for (const l of EAR_LINES) expect(`${l.de} ${l.std ?? ''}`, l.id).not.toMatch(/\b(Sie|Ihnen|Ihr(e|en|er|em)?)\b/);
  });
  it('pools by task: detail needs a key, accent skips dialect, meaning respects the dialect switch', () => {
    expect(earPool({ task: 'detail', dialect: true }).every((l) => l.key)).toBe(true);
    expect(earPool({ task: 'accent', dialect: true }).some((l) => l.dialect)).toBe(false);
    expect(earPool({ task: 'meaning', dialect: false }).some((l) => l.dialect)).toBe(false);
    expect(earPool({ task: 'meaning', dialect: true }).some((l) => l.dialect)).toBe(true);
  });
});

describe('adaptive speakers', () => {
  const empty = accentStats([]);
  it('dialect lines use only Austrian voices', () => {
    const dialect = EAR_LINES.find((l) => l.dialect)!;
    const sp = pickEarSpeakers(dialect, empty, seq([0.1, 0.7, 0.3]));
    expect(sp).toHaveLength(3);
    expect(sp.every((s) => s.accent === 'de-AT')).toBe(true);
  });
  it('standard lines start Austrian and give 3 distinct voices', () => {
    const sp = pickEarSpeakers(ALL_EAR_LINES[0], empty, seq([0.2, 0.5, 0.9, 0.1]));
    expect(sp[0].accent).toBe('de-AT');
    expect(new Set(sp.map((s) => s.voice)).size).toBe(3);
  });
  it('weights the weaker accent higher and adapts the speed band', () => {
    const st = accentStats([...Array(10)].flatMap(() => [att('de-AT', true), att('de-DE', true), att('de-CH', false)]));
    const w = accentWeights(st);
    expect(w['de-CH']).toBeGreaterThan(w['de-AT']);
    const picks = [...Array(200)].map((_, i) => pickAccentSpeaker(st, seq([((i * 37) % 100) / 100, 0.5])).accent);
    expect(picks.filter((a) => a === 'de-CH').length).toBeGreaterThan(picks.filter((a) => a === 'de-AT').length);
    expect(rateBand(accentStats([]))).toEqual([0.9, 1.1]);
    expect(rateBand(accentStats([...Array(10)].map(() => att('de-AT', true))))[1]).toBeGreaterThan(1.2);
    expect(rateBand(accentStats([...Array(10)].map(() => att('de-AT', false))))[0]).toBeLessThan(0.9);
  });
});

describe('phone audio', () => {
  it('encodes mono 16-bit WAV', () => {
    const wav = new DataView(encodeWav(new Float32Array([0, 1, -1]), 8000));
    expect(String.fromCharCode(...[0, 1, 2, 3].map((i) => wav.getUint8(i)))).toBe('RIFF');
    expect(wav.getUint32(24, true)).toBe(8000);
    expect(wav.getInt16(46, true)).toBe(0x7fff);
    expect(wav.getInt16(48, true)).toBe(-0x8000);
  });
});
