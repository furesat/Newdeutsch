import { describe, expect, it } from 'vitest';
import {
  DEFAULT_MIX,
  MIX_BUCKETS,
  adaptMix,
  defaultLearnerModel,
  forgetErrors,
  markDiagnosticPart,
  normalizeLearnerModel,
  recordBucketScore,
  recordErrors,
  topErrorTags,
} from './labModel';

const sum = (m: Record<string, number>) => Object.values(m).reduce((a, b) => a + b, 0);

describe('adaptif karışım', () => {
  it('çok kolay kova küçülür, zayıf alana aktarılır; toplam 1', () => {
    let m = defaultLearnerModel();
    for (const s of [90, 95, 92]) m = recordBucketScore(m, 'retrieval', s);
    const a = adaptMix(m);
    expect(a.mix.retrieval).toBeLessThan(DEFAULT_MIX.retrieval);
    expect(a.mix.weak).toBeGreaterThan(DEFAULT_MIX.weak);
    expect(sum(a.mix)).toBeCloseTo(1, 2);
  });

  it('genel başarı düşükse yeni yapı azalır; paylar %5–%60 içinde kalır', () => {
    let m = defaultLearnerModel();
    for (const s of [20, 30, 25]) m = recordBucketScore(m, 'weak', s);
    for (let i = 0; i < 10; i++) m = adaptMix(m);
    expect(m.mix.new).toBeLessThan(DEFAULT_MIX.new);
    for (const b of MIX_BUCKETS) {
      expect(m.mix[b]).toBeGreaterThanOrEqual(0.04);
      expect(m.mix[b]).toBeLessThanOrEqual(0.61);
    }
  });

  it('yetersiz veriyle karışım değişmez; geçmiş en fazla 5', () => {
    let m = recordBucketScore(defaultLearnerModel(), 'new', 99);
    expect(adaptMix(m).mix).toEqual(DEFAULT_MIX);
    for (let i = 0; i < 9; i++) m = recordBucketScore(m, 'new', 50);
    expect(m.mixHistory.new).toHaveLength(5);
  });
});

describe('hata istatistikleri ve ölçüm', () => {
  it('etiketleri sayar, en sık olanları sıralar', () => {
    let m = recordErrors(defaultLearnerModel(), ['verb-second', 'case-dative'], 1);
    m = recordErrors(m, ['verb-second'], 2);
    expect(m.errorStats['verb-second']).toEqual({ count: 2, lastAt: 2 });
    expect(topErrorTags(m)).toEqual(['verb-second', 'case-dative']);
  });

  it('"bu yanlış" sayımı bir azaltır, sıfırda etiketi kaldırır', () => {
    let m = recordErrors(recordErrors(defaultLearnerModel(), ['verb-second'], 1), ['verb-second', 'case-dative'], 2);
    m = forgetErrors(m, ['verb-second', 'case-dative', 'article-gender']);
    expect(m.errorStats).toEqual({ 'verb-second': { count: 1, lastAt: 2 } });
  });

  it('ölçüm parçaları sırayla işaretlenir; 3 parça bitince tarih kaydedilir', () => {
    let m = markDiagnosticPart(defaultLearnerModel(), 0, 5);
    expect(m.diagnostic).toEqual({ partsDone: 1 });
    m = markDiagnosticPart(markDiagnosticPart(m, 1, 6), 2, 7);
    expect(m.diagnostic).toEqual({ partsDone: 3, completedAt: 7 });
  });

  it('eski/bozuk kayıt yeni alanlarla güvenle normalize edilir', () => {
    const n = normalizeLearnerModel({ version: 1, skills: {}, sessions: 2, errorStats: { 'case-dative': { count: 3, lastAt: 9 }, bad: { count: -1 } }, diagnostic: { partsDone: 9 } });
    expect(n.mix).toEqual(DEFAULT_MIX);
    expect(n.errorStats).toEqual({ 'case-dative': { count: 3, lastAt: 9 } });
    expect(n.diagnostic.partsDone).toBe(3);
  });
});
