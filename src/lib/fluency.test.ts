import { describe, expect, it } from 'vitest';
import { explainScore, fluencyFromFrames } from './fluency';

const V = -20; // sesli
const S = -70; // sessiz
const frames = (spec: [number, number][]) => spec.flatMap(([db, n]) => Array(n).fill(db));

describe('yerel akıcılık metrikleri', () => {
  it('baştaki/sondaki sessizliği yok sayar, ≥250 ms boşluğu duraksama sayar', () => {
    // 1 sn sessiz, 2 sn konuşma, 0,4 sn duraksama, 1 sn konuşma, 0,1 sn kısa boşluk, 1 sn konuşma, 2 sn sessiz
    const f = frames([[S, 50], [V, 100], [S, 20], [V, 50], [S, 5], [V, 50], [S, 100]]);
    const m = fluencyFromFrames(f, -40)!;
    expect(m.spanMs).toBe((100 + 20 + 50 + 5 + 50) * 20);
    expect(m.speechMs).toBe(200 * 20);
    expect(m.pauses).toBe(1);
    expect(m.longestPauseMs).toBe(400);
    expect(m.phonationRatio).toBeCloseTo(4000 / 4500, 5);
    // akışlar: 2000 ms ve (1000 + 100 + 1000) ms
    expect(m.meanRunMs).toBe((2000 + 2100) / 2);
    expect(m.pausesPerMin).toBeCloseTo((1 / 4500) * 60000, 5);
  });

  it('hiç konuşma yoksa null', () => {
    expect(fluencyFromFrames(frames([[S, 100]]), -40)).toBeNull();
  });

  it('anlatım puanı kapsam ve konuşma oranını birleştirir', () => {
    expect(explainScore(1, 1)).toBe(100);
    expect(explainScore(0.5, null)).toBe(50);
    expect(explainScore(0.5, 0.7)).toBe(60);
  });
});
