import { describe, expect, it } from 'vitest';
import { OnsetTracker, calibrateThreshold, detectOnset, frameRms, rmsToDb, VAD_MIN_THRESHOLD_DB } from './vad';

/** Sentetik sinüs çerçevesi (genlik a; 480 örnekte tam 5 periyot). */
const sine = (a: number, n = 480) => Array.from({ length: n }, (_, i) => a * Math.sin((2 * Math.PI * 250 * i) / 24000));

describe('VAD saf fonksiyonları', () => {
  it('RMS ve dBFS hesaplar', () => {
    expect(frameRms([])).toBe(0);
    expect(frameRms(sine(1))).toBeCloseTo(Math.SQRT1_2, 2);
    expect(rmsToDb(1)).toBe(0);
    expect(rmsToDb(0.1)).toBeCloseTo(-20, 5);
    expect(rmsToDb(0)).toBe(-120);
  });

  it('eşik = ortam medyanı + 9,5 dB, alt sınır -50 dB', () => {
    expect(calibrateThreshold([-60, -58, -59, -20])).toBeCloseTo(-58 + 9.5, 5);
    expect(calibrateThreshold([-90, -90, -90])).toBe(VAD_MIN_THRESHOLD_DB);
    expect(calibrateThreshold([])).toBe(VAD_MIN_THRESHOLD_DB);
  });

  it('tek çerçevelik tık başlangıç sayılmaz; 3 ardışık çerçeve sayılır', () => {
    const quiet = rmsToDb(frameRms(sine(0.001)));
    const loud = rmsToDb(frameRms(sine(0.2)));
    const th = calibrateThreshold([quiet, quiet, quiet]);
    expect(detectOnset([quiet, loud, quiet, quiet], th)).toBe(-1);
    expect(detectOnset([quiet, quiet, loud, loud, loud, loud], th)).toBe(2);
  });

  it('OnsetTracker başlangıç zamanını ilk sesli çerçeveden alır ve sessizlikte biter', () => {
    const t = new OnsetTracker(-40, 1500);
    const ev: (string | null)[] = [];
    let at = 0;
    for (const db of [-70, -70, -30, -30, -30, -30]) {
      ev.push(t.push(db, at));
      at += 20;
    }
    expect(ev).toContain('onset');
    expect(t.onsetAt).toBe(40);
    let ended: string | null = null;
    for (let i = 0; i < 100 && !ended; i++) {
      ended = t.push(-70, at);
      at += 20;
    }
    expect(ended).toBe('end');
    expect(t.endedAt! - 100).toBeGreaterThanOrEqual(1500 - 20);
  });
});
