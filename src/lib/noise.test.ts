import { describe, expect, it } from 'vitest';
import {
  SNR_MAX_DB,
  SNR_MIN_DB,
  SNR_START_DB,
  mixBabble,
  newStaircase,
  noiseGainForSnr,
  pinkNoise,
  rms,
  snrOf,
  staircaseThreshold,
  stepStaircase,
  thresholdToScore,
} from './noise';

const lcg = (seed = 1) => () => ((seed = (seed * 1664525 + 1013904223) % 2 ** 32) / 2 ** 32);

describe('SNR matematiği', () => {
  it('istenen SNR için gürültü kazancı doğru', () => {
    for (const snr of [12, 4, 0, -3]) {
      const g = noiseGainForSnr(0.08, 0.2, snr);
      expect(snrOf(0.08, 0.2, g)).toBeCloseTo(snr, 6);
    }
    expect(noiseGainForSnr(0, 0.2, 0)).toBe(0);
  });

  it('pembe gürültü sessiz değil ve kırpılmıyor', () => {
    const n = pinkNoise(48000, lcg(7));
    expect(rms(n)).toBeGreaterThan(0.01);
    expect(Math.max(...Array.from(n, Math.abs))).toBeLessThan(1);
  });

  it('babble sesleri kaydırarak toplar', () => {
    const out = mixBabble([new Float32Array([1, 0]), new Float32Array([0, 1])], 4, [0, 0]);
    expect(Array.from(out)).toEqual([1, 1, 1, 1]);
  });
});

describe('2-down/1-up merdiven', () => {
  it('iki doğru → zorlaşır, bir yanlış → kolaylaşır; dönüşten sonra adım incelir', () => {
    let s = newStaircase();
    s = stepStaircase(s, true);
    expect(s.snrDb).toBe(SNR_START_DB);
    s = stepStaircase(s, true);
    expect(s.snrDb).toBe(SNR_START_DB - 4);
    s = stepStaircase(s, false); // dönüş
    expect(s.reversals).toEqual([SNR_START_DB - 4]);
    expect(s.snrDb).toBe(SNR_START_DB);
    s = stepStaircase(stepStaircase(s, true), true); // dönüş, ince adım
    expect(s.snrDb).toBe(SNR_START_DB - 2);
    expect(s.trials).toBe(5);
  });

  it('sınırların dışına çıkmaz', () => {
    let s = newStaircase();
    for (let i = 0; i < 40; i++) s = stepStaircase(s, true);
    expect(s.snrDb).toBe(SNR_MIN_DB);
    for (let i = 0; i < 40; i++) s = stepStaircase(s, false);
    expect(s.snrDb).toBe(SNR_MAX_DB);
  });

  it('simüle dinleyicinin eşiğine yakınsar', () => {
    // Gerçek eşik 2 dB: SNR ≥ 2 ise hep doğru, altında hep yanlış.
    let s = newStaircase();
    for (let i = 0; i < 30; i++) s = stepStaircase(s, s.snrDb >= 2);
    expect(Math.abs(staircaseThreshold(s) - 2)).toBeLessThanOrEqual(2);
  });

  it('eşiği beceri puanına çevirir', () => {
    expect(thresholdToScore(SNR_MIN_DB)).toBe(100);
    expect(thresholdToScore(SNR_MAX_DB)).toBe(0);
  });
});
