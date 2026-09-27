// Oturum motoru v1 (SPEAKING_LAB_SPEC §3): bütçeye göre yerel egzersiz blokları seçer.
// Saf ve deterministik (random enjekte edilir) — testlenebilir.
import type { SrsRating } from './srs';
import { thresholdToScore } from './noise';
import {
  DEFAULT_MIX,
  RATING_SCORES,
  latencyToScore,
  observeSkill,
  type LearnerModel,
  type Mix,
  type MixBucket,
  type SkillId,
} from './labModel';

export type BlockKind =
  | 'reflex-situation'
  | 'reflex-function'
  | 'reflex-interrupt'
  | 'chunk-srs'
  | 'chunk-blitz'
  | 'ear'
  | 'noise'
  | 'explain'
  | 'shadow';

export interface PlanBlock {
  kind: BlockKind;
  count: number;
  estSeconds: number;
  /** Bu bloğu seçen kova (adaptif karışım için); ısınma/ölçüm bloklarında yok. */
  bucket?: MixBucket;
}

export type SessionMinutes = 5 | 15 | 30;

export const BLOCK_SPECS: Record<BlockKind, { count: number; estSeconds: number; skill: SkillId; maxPerSession: number }> = {
  'reflex-situation': { count: 4, estSeconds: 90, skill: 'professional-interaction', maxPerSession: 3 },
  'reflex-function': { count: 4, estSeconds: 90, skill: 'lexical-access', maxPerSession: 3 },
  'reflex-interrupt': { count: 3, estSeconds: 120, skill: 'spontaneous-fluency', maxPerSession: 1 },
  'chunk-srs': { count: 6, estSeconds: 120, skill: 'lexical-access', maxPerSession: 1 },
  'chunk-blitz': { count: 6, estSeconds: 60, skill: 'spontaneous-fluency', maxPerSession: 3 },
  ear: { count: 5, estSeconds: 60, skill: 'austrian-variation', maxPerSession: 2 },
  noise: { count: 8, estSeconds: 150, skill: 'noise-listening', maxPerSession: 1 },
  // 120 + 90 + 60 sn konuşma + hazırlık/değerlendirme
  explain: { count: 1, estSeconds: 420, skill: 'complex-explanation', maxPerSession: 1 },
  shadow: { count: 2, estSeconds: 200, skill: 'lexical-access', maxPerSession: 1 },
};

/** Başlangıç kova payları; asıl paylar model.mix'ten (adaptMix) gelir. */
export const LAB_WEIGHTS: Mix = DEFAULT_MIX;

const KINDS = Object.keys(BLOCK_SPECS) as BlockKind[];
const MIN_BLOCK_SECONDS = Math.min(...KINDS.map((k) => BLOCK_SPECS[k].estSeconds));

function pickBucket(random: () => number, mix: Mix): MixBucket {
  let r = random();
  for (const b of Object.keys(mix) as MixBucket[]) {
    r -= mix[b];
    if (r < 0) return b;
  }
  return 'weak';
}

export function planSession(
  minutes: SessionMinutes,
  model: LearnerModel,
  opts: { dueCount: number },
  random: () => number = Math.random,
): PlanBlock[] {
  let remaining = minutes * 60;
  const plan: PlanBlock[] = [];
  const used: Partial<Record<BlockKind, number>> = {};

  const canUse = (k: BlockKind) => {
    const spec = BLOCK_SPECS[k];
    if ((used[k] ?? 0) >= spec.maxPerSession) return false;
    if (spec.estSeconds > remaining) return false;
    if (k === 'chunk-srs' && opts.dueCount <= 0 && plan.length > 0) return false;
    // Aynı modül üst üste en fazla 2 kez.
    const n = plan.length;
    if (n >= 2 && plan[n - 1].kind === k && plan[n - 2].kind === k) return false;
    return true;
  };
  const push = (k: BlockKind, bucket?: MixBucket) => {
    const spec = BLOCK_SPECS[k];
    plan.push({ kind: k, count: spec.count, estSeconds: spec.estSeconds, ...(bucket ? { bucket } : {}) });
    used[k] = (used[k] ?? 0) + 1;
    remaining -= spec.estSeconds;
  };
  const weakness = (k: BlockKind) => 100 - model.skills[BLOCK_SPECS[k].skill].score;
  const byWeakness = [...KINDS].sort((a, b) => weakness(b) - weakness(a));

  // Isınma: kısa ve tanıdık blok.
  push(minutes === 5 || opts.dueCount <= 0 ? 'chunk-blitz' : 'chunk-srs');
  // 30 dk: en az bir uzun görev (SPEAKING_LAB_SPEC §3.3).
  if (minutes === 30) push('explain', 'weak');

  let guard = 0;
  while (remaining >= MIN_BLOCK_SECONDS && guard++ < 50) {
    const bucket = pickBucket(random, model.mix ?? DEFAULT_MIX);
    let preferred: BlockKind[];
    if (bucket === 'weak') preferred = byWeakness;
    else if (bucket === 'retrieval') preferred = opts.dueCount > 0 ? ['chunk-srs', 'reflex-situation'] : ['reflex-situation'];
    else if (bucket === 'new') preferred = ['reflex-function', 'reflex-situation'];
    else {
      const surprise: BlockKind[] = ['ear', 'noise', 'reflex-interrupt', 'shadow', 'reflex-situation', 'chunk-blitz'];
      preferred = [surprise[Math.floor(random() * surprise.length) % surprise.length]];
    }
    const choice = [...preferred, ...byWeakness].find(canUse);
    if (!choice) break;
    push(choice, bucket);
  }
  return plan;
}

export interface BlockResult {
  kind: BlockKind;
  /** Reflex: ölçülen tepki süreleri (zaman aşımı hariç). */
  latencies?: number[];
  timeouts?: number;
  ratings?: SrsRating[];
  knew?: number;
  total?: number;
  /** Lobby Noise: merdiven eşiği (dB SNR, düşük = iyi). */
  thresholdDb?: number;
  /** Explain It / Shadow & Rebuild: kapsam + konuşma oranı puanı (0–100). */
  explainScore?: number;
}

/** Blok sonucundan beceri gözlemleri (0–100). */
export function blockObservations(r: BlockResult): [SkillId, number][] {
  const obs: [SkillId, number][] = [];
  if (r.kind === 'reflex-situation' || r.kind === 'reflex-function' || r.kind === 'reflex-interrupt') {
    const scores = [...(r.latencies ?? []).map(latencyToScore), ...Array(r.timeouts ?? 0).fill(0)];
    if (scores.length) {
      const avg = scores.reduce((a, b) => a + b, 0) / scores.length;
      obs.push([BLOCK_SPECS[r.kind].skill, avg]);
      if (r.kind === 'reflex-situation') obs.push(['spontaneous-fluency', avg]);
      if (r.kind === 'reflex-interrupt') obs.push(['professional-interaction', avg]);
    }
  } else if (r.kind === 'chunk-srs' && r.ratings?.length) {
    obs.push(['lexical-access', r.ratings.reduce((a, x) => a + RATING_SCORES[x], 0) / r.ratings.length]);
  } else if (r.kind === 'noise' && r.total) {
    if (typeof r.thresholdDb === 'number') obs.push(['noise-listening', thresholdToScore(r.thresholdDb)]);
    obs.push(['listening', ((r.knew ?? 0) / r.total) * 100]);
  } else if (r.kind === 'explain' && typeof r.explainScore === 'number') {
    obs.push(['complex-explanation', r.explainScore]);
  } else if (r.kind === 'shadow' && typeof r.explainScore === 'number') {
    obs.push(['lexical-access', r.explainScore]);
  } else if (r.kind === 'ear' && r.total && typeof r.knew === 'number') {
    obs.push(['austrian-variation', (r.knew / r.total) * 100]);
  } else if (r.kind === 'chunk-blitz' && r.total) {
    obs.push(['spontaneous-fluency', ((r.knew ?? 0) / r.total) * 100]);
  }
  return obs;
}

/** Bloğun tek puanı (adaptif karışım için); ölçüm yoksa null. */
export function blockScore(r: BlockResult): number | null {
  const obs = blockObservations(r);
  return obs.length ? obs.reduce((a, [, v]) => a + v, 0) / obs.length : null;
}

/** Blok sonucunu beceri gözlemlerine çevirip modele işler. */
export function applyBlockResult(model: LearnerModel, r: BlockResult, now = Date.now()): LearnerModel {
  let m = model;
  for (const [skill, v] of blockObservations(r)) m = observeSkill(m, skill, v, now);
  return m;
}
