import { describe, expect, it } from 'vitest';
import { BLOCK_SPECS, applyBlockResult, blockScore, planSession } from './labPlanner';
import { defaultLearnerModel, latencyToScore, normalizeLearnerModel, observeSkill } from './labModel';

const seq = (vals: number[]) => {
  let i = 0;
  return () => vals[i++ % vals.length];
};
const total = (plan: { estSeconds: number }[]) => plan.reduce((a, b) => a + b.estSeconds, 0);

describe('oturum motoru', () => {
  it('bütçeyi aşmaz ve süreyle ölçeklenir', () => {
    const m = defaultLearnerModel();
    for (const min of [5, 15, 30] as const) {
      const plan = planSession(min, m, { dueCount: 10 }, seq([0.1, 0.6, 0.8, 0.95, 0.3]));
      expect(total(plan)).toBeLessThanOrEqual(min * 60);
      expect(plan.length).toBeGreaterThan(0);
    }
    expect(planSession(30, m, { dueCount: 10 }, seq([0.2])).length).toBeGreaterThan(
      planSession(5, m, { dueCount: 10 }, seq([0.2])).length,
    );
  });

  it('5 dk Blitz ile, uzun oturum vadesi gelen kalıplarla ısınır', () => {
    const m = defaultLearnerModel();
    expect(planSession(5, m, { dueCount: 10 }, seq([0.2]))[0].kind).toBe('chunk-blitz');
    expect(planSession(15, m, { dueCount: 10 }, seq([0.2]))[0].kind).toBe('chunk-srs');
    expect(planSession(15, m, { dueCount: 0 }, seq([0.2]))[0].kind).toBe('chunk-blitz');
  });

  it('30 dk en az bir uzun görev (Explain It) içerir; 5 dk içermez', () => {
    const m = defaultLearnerModel();
    expect(planSession(30, m, { dueCount: 5 }, seq([0.3])).some((b) => b.kind === 'explain')).toBe(true);
    expect(planSession(5, m, { dueCount: 5 }, seq([0.3])).some((b) => b.kind === 'explain')).toBe(false);
  });

  it('en zayıf beceriyi öne çıkarır, sınırları korur', () => {
    let m = defaultLearnerModel();
    for (let i = 0; i < 5; i++) m = observeSkill(m, 'austrian-variation', 0);
    const plan = planSession(30, m, { dueCount: 0 }, seq([0.1])); // hep "weak" kovası
    expect(plan.filter((b) => b.kind === 'ear').length).toBe(BLOCK_SPECS.ear.maxPerSession);
    expect(plan.filter((b) => b.kind === 'chunk-srs')).toHaveLength(0);
    for (let i = 2; i < plan.length; i++) {
      expect(plan[i].kind === plan[i - 1].kind && plan[i].kind === plan[i - 2].kind).toBe(false);
    }
  });
});

describe('karışım ve kova', () => {
  it('ısınma dışındaki bloklar kovasıyla işaretlenir; karışım modelden okunur', () => {
    const m = defaultLearnerModel();
    const plan = planSession(15, m, { dueCount: 5 }, seq([0.1, 0.6, 0.8, 0.95]));
    expect(plan[0].bucket).toBeUndefined();
    expect(plan.slice(1).every((b) => !!b.bucket)).toBe(true);
    const onlyNew = { ...m, mix: { weak: 0, retrieval: 0, new: 1, surprise: 0 } };
    const p2 = planSession(15, onlyNew, { dueCount: 0 }, seq([0.5]));
    expect(p2.slice(1).every((b) => b.bucket === 'new')).toBe(true);
  });

  it('blok puanı gözlemlerin ortalaması; ölçüm yoksa null', () => {
    expect(blockScore({ kind: 'chunk-blitz', knew: 3, total: 6 })).toBe(50);
    expect(blockScore({ kind: 'ear', total: 5 })).toBeNull();
  });
});

describe('kişisel profil', () => {
  it('tepki süresini 0–100 puana çevirir', () => {
    expect(latencyToScore(3500)).toBe(0);
    expect(latencyToScore(800)).toBe(100);
    expect(latencyToScore(1900)).toBe(50);
  });

  it('EWMA güncellemesi ve güven artışı', () => {
    const m = observeSkill(defaultLearnerModel(), 'lexical-access', 100, 1);
    expect(m.skills['lexical-access'].score).toBeCloseTo(65, 5);
    expect(m.skills['lexical-access'].confidence).toBeCloseTo(0.1, 5);
  });

  it('blok sonuçlarını doğru becerilere işler', () => {
    const m = applyBlockResult(defaultLearnerModel(), { kind: 'reflex-function', latencies: [800, 800], timeouts: 0 }, 1);
    expect(m.skills['lexical-access'].score).toBeGreaterThan(50);
    const b = applyBlockResult(defaultLearnerModel(), { kind: 'chunk-blitz', knew: 0, total: 6 }, 1);
    expect(b.skills['spontaneous-fluency'].score).toBeLessThan(50);
    const x = applyBlockResult(defaultLearnerModel(), { kind: 'explain', explainScore: 90, total: 3 }, 1);
    expect(x.skills['complex-explanation'].score).toBeGreaterThan(50);
    const e = applyBlockResult(defaultLearnerModel(), { kind: 'ear', total: 5 }, 1);
    expect(e).toEqual(defaultLearnerModel());
  });

  it('bozuk kaydı güvenle normalize eder', () => {
    expect(normalizeLearnerModel(null)).toEqual(defaultLearnerModel());
    const n = normalizeLearnerModel({ skills: { listening: { score: 500, confidence: 3 } }, sessions: -2 });
    expect(n.skills.listening.score).toBe(100);
    expect(n.skills.listening.confidence).toBe(1);
    expect(n.sessions).toBe(0);
  });
});
