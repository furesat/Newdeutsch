import { describe, expect, it } from 'vitest';
import { SPEAKER_POOL, pickRate, pickSpeakers, pickVolume, ttsUrl } from './speakerPool';

const seq = (xs: number[]) => {
  let i = 0;
  return () => xs[i++ % xs.length];
};

describe('konuşmacı havuzu', () => {
  it('3 farklı konuşmacı, ilki Avusturyalı', () => {
    for (const r of [seq([0]), seq([0.99]), seq([0.3, 0.7, 0.1])]) {
      const s = pickSpeakers(r);
      expect(s).toHaveLength(3);
      expect(s[0].accent).toBe('de-AT');
      expect(new Set(s.map((x) => x.voice)).size).toBe(3);
    }
  });

  it('havuzdaki tüm sesler Azure adı biçiminde ve tekil', () => {
    expect(new Set(SPEAKER_POOL.map((s) => s.voice)).size).toBe(SPEAKER_POOL.length);
    for (const s of SPEAKER_POOL) expect(s.voice.startsWith(`${s.accent}-`)).toBe(true);
  });

  it('hız 0,9–1,2, seviye 0,55–1', () => {
    expect(pickRate(() => 0)).toBe(0.9);
    expect(pickRate(() => 0.999)).toBe(1.2);
    expect(pickVolume(() => 0)).toBe(0.55);
    expect(pickVolume(() => 0.999)).toBe(1);
  });

  it('TTS adresi metni ve sesi kodlar', () => {
    expect(ttsUrl('Grüß Gott & so', 'de-AT-JonasNeural', 1.1)).toBe('/api/tts?text=Gr%C3%BC%C3%9F+Gott+%26+so&voice=de-AT-JonasNeural&rate=1.1');
  });
});
