// Kişisel dil profili (SPEAKING_LAB_SPEC §9): beceri puanları EWMA ile güncellenir.
// Saf fonksiyonlar; kalıcılık db.ts'teki kv `lab:<profileId>` üzerinden.
import type { SrsRating } from './srs';
import type { ErrorTag } from './labFeedback';

export type SkillId =
  | 'listening'
  | 'noise-listening'
  | 'lexical-access'
  | 'spontaneous-fluency'
  | 'grammar-control'
  | 'professional-interaction'
  | 'complex-explanation'
  | 'austrian-variation';

export const SKILL_IDS: SkillId[] = [
  'listening',
  'noise-listening',
  'lexical-access',
  'spontaneous-fluency',
  'grammar-control',
  'professional-interaction',
  'complex-explanation',
  'austrian-variation',
];

export const SKILL_LABELS: Record<SkillId, string> = {
  listening: 'Dinleme',
  'noise-listening': 'Gürültüde dinleme',
  'lexical-access': 'Kelimeye erişim',
  'spontaneous-fluency': 'Spontan akıcılık',
  'grammar-control': 'Dil bilgisi kontrolü',
  'professional-interaction': 'Mesleki iletişim',
  'complex-explanation': 'Karmaşık anlatım',
  'austrian-variation': 'Avusturya varyantı',
};

export interface SkillState {
  score: number; // 0–100
  confidence: number; // 0–1
  updatedAt: number;
}

export type MixBucket = 'weak' | 'retrieval' | 'new' | 'surprise';
export type Mix = Record<MixBucket, number>;
export const MIX_BUCKETS: MixBucket[] = ['weak', 'retrieval', 'new', 'surprise'];
/** Başlangıç kova payları (SPEAKING_LAB_SPEC §3.2); performansa göre adaptMix ile değişir. */
export const DEFAULT_MIX: Mix = { weak: 0.5, retrieval: 0.25, new: 0.15, surprise: 0.1 };
const MIX_MIN = 0.05;
const MIX_MAX = 0.6;
const MIX_STEP = 0.05;
const MIX_HISTORY = 5;

export interface ErrorStat {
  count: number;
  lastAt: number;
}

export interface LearnerModel {
  version: 1;
  skills: Record<SkillId, SkillState>;
  sessions: number;
  mix: Mix;
  /** Kova başına son blok puanları (0–100, en fazla 5). */
  mixHistory: Record<MixBucket, number[]>;
  /** AI geri bildiriminden gelen hata etiketleri. */
  errorStats: Partial<Record<ErrorTag, ErrorStat>>;
  diagnostic: { partsDone: number; completedAt?: number };
  /** Voluntary real-life practice, self-reported; never a skill score. */
  transfer?: { taskId: string; plannedAt: number; outcome?: 'used' | 'difficult' };
}

export function defaultLearnerModel(): LearnerModel {
  const skills = {} as Record<SkillId, SkillState>;
  for (const id of SKILL_IDS) skills[id] = { score: 50, confidence: 0, updatedAt: 0 };
  return {
    version: 1,
    skills,
    sessions: 0,
    mix: { ...DEFAULT_MIX },
    mixHistory: { weak: [], retrieval: [], new: [], surprise: [] },
    errorStats: {},
    diagnostic: { partsDone: 0 },
  };
}

/** Bozuk/eksik kayıtları güvenle varsayılanla birleştirir (sınırda doğrulama). */
export function normalizeLearnerModel(raw: unknown): LearnerModel {
  const base = defaultLearnerModel();
  if (!raw || typeof raw !== 'object') return base;
  const r = raw as Partial<LearnerModel>;
  for (const id of SKILL_IDS) {
    const s = r.skills?.[id];
    if (s && Number.isFinite(s.score) && Number.isFinite(s.confidence)) {
      base.skills[id] = {
        score: clamp(s.score, 0, 100),
        confidence: clamp(s.confidence, 0, 1),
        updatedAt: Number(s.updatedAt) || 0,
      };
    }
  }
  base.sessions = Number.isFinite(r.sessions) ? Math.max(0, Math.floor(r.sessions as number)) : 0;
  if (r.mix && MIX_BUCKETS.every((b) => Number.isFinite(r.mix![b]))) base.mix = normalizeMix(r.mix);
  for (const b of MIX_BUCKETS) {
    const h = r.mixHistory?.[b];
    if (Array.isArray(h)) base.mixHistory[b] = h.filter((v) => Number.isFinite(v)).map((v) => clamp(v, 0, 100)).slice(-MIX_HISTORY);
  }
  if (r.errorStats && typeof r.errorStats === 'object') {
    for (const [tag, st] of Object.entries(r.errorStats)) {
      if (st && Number.isFinite(st.count) && st.count > 0) base.errorStats[tag as ErrorTag] = { count: Math.floor(st.count), lastAt: Number(st.lastAt) || 0 };
    }
  }
  const parts = Number(r.diagnostic?.partsDone);
  base.diagnostic = {
    partsDone: Number.isFinite(parts) ? clamp(Math.floor(parts), 0, 3) : 0,
    ...(Number.isFinite(r.diagnostic?.completedAt) ? { completedAt: r.diagnostic!.completedAt } : {}),
  };
  const transfer = r.transfer;
  if (transfer && typeof transfer.taskId === 'string' && transfer.taskId.startsWith('real-') && transfer.taskId.length <= 80
    && Number.isFinite(transfer.plannedAt) && transfer.plannedAt > 0) {
    base.transfer = {
      taskId: transfer.taskId,
      plannedAt: transfer.plannedAt,
      ...(transfer.outcome === 'used' || transfer.outcome === 'difficult' ? { outcome: transfer.outcome } : {}),
    };
  }
  return base;
}

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

/** EWMA: yeni beceride hızlı (α 0,3), güven arttıkça yavaş (α 0,1) öğrenir. */
export function observeSkill(model: LearnerModel, skill: SkillId, obs: number, now = Date.now()): LearnerModel {
  const cur = model.skills[skill];
  const alpha = cur.confidence >= 0.7 ? 0.1 : 0.3;
  const score = clamp(cur.score + alpha * (clamp(obs, 0, 100) - cur.score), 0, 100);
  const confidence = clamp(cur.confidence + 0.1, 0, 1);
  return { ...model, skills: { ...model.skills, [skill]: { score, confidence, updatedAt: now } } };
}

/** Tepki süresi → 0–100: 3000 ms ve üstü 0, 800 ms ve altı 100 (doğrusal). */
export function latencyToScore(ms: number): number {
  return Math.round(clamp(((3000 - ms) / (3000 - 800)) * 100, 0, 100));
}

export const RATING_SCORES: Record<SrsRating, number> = { again: 0, hard: 40, good: 75, easy: 100 };

function normalizeMix(m: Mix): Mix {
  const c = {} as Mix;
  for (const b of MIX_BUCKETS) c[b] = clamp(m[b], MIX_MIN, MIX_MAX);
  const sum = MIX_BUCKETS.reduce((a, b) => a + c[b], 0);
  for (const b of MIX_BUCKETS) c[b] = Math.round((c[b] / sum) * 1000) / 1000;
  return c;
}

/** Bir kovadaki blok puanını geçmişe ekler (son 5). */
export function recordBucketScore(model: LearnerModel, bucket: MixBucket, score: number): LearnerModel {
  const h = [...model.mixHistory[bucket], clamp(score, 0, 100)].slice(-MIX_HISTORY);
  return { ...model, mixHistory: { ...model.mixHistory, [bucket]: h } };
}

const avg = (xs: number[]) => xs.reduce((a, b) => a + b, 0) / xs.length;

/**
 * Adaptif karışım (SPEAKING_LAB_SPEC §3.2): son 5 bloğu %85 üstü olan kova 5 puan küçülür
 * (zayıf alana aktarılır; zayıf alanın kendisi çok kolaysa yeni yapıya); genel başarı %50 altındaysa
 * yeni yapı 5 puan küçülür (bunaltmama). Paylar %5–%60 aralığında, toplam 1.
 */
export function adaptMix(model: LearnerModel): LearnerModel {
  const mix = { ...model.mix };
  for (const b of MIX_BUCKETS) {
    const h = model.mixHistory[b];
    if (h.length >= 3 && avg(h) > 85) {
      const target: MixBucket = b === 'weak' ? 'new' : 'weak';
      mix[b] -= MIX_STEP;
      mix[target] += MIX_STEP;
    }
  }
  const all = MIX_BUCKETS.flatMap((b) => model.mixHistory[b]);
  if (all.length >= 3 && avg(all) < 50) {
    mix.new -= MIX_STEP;
    mix.weak += MIX_STEP;
  }
  return { ...model, mix: normalizeMix(mix) };
}

/** AI geri bildiriminin hata etiketlerini sayar. */
export function recordErrors(model: LearnerModel, tags: ErrorTag[], now = Date.now()): LearnerModel {
  const errorStats = { ...model.errorStats };
  for (const t of tags) {
    const cur = errorStats[t];
    errorStats[t] = { count: (cur?.count ?? 0) + 1, lastAt: now };
  }
  return { ...model, errorStats };
}

/** Kullanıcı "bu düzeltme yanlış" dediğinde sayımı geri alır (SPEAKING_LAB_SPEC §14). */
export function forgetErrors(model: LearnerModel, tags: ErrorTag[]): LearnerModel {
  const errorStats = { ...model.errorStats };
  for (const t of tags) {
    const cur = errorStats[t];
    if (!cur) continue;
    if (cur.count <= 1) delete errorStats[t];
    else errorStats[t] = { ...cur, count: cur.count - 1 };
  }
  return { ...model, errorStats };
}

/** En sık (eşitlikte en yeni) hata etiketleri. */
export function topErrorTags(model: LearnerModel, n = 3): ErrorTag[] {
  return (Object.entries(model.errorStats) as [ErrorTag, ErrorStat][])
    .sort((a, b) => b[1].count - a[1].count || b[1].lastAt - a[1].lastAt)
    .slice(0, n)
    .map(([t]) => t);
}

export function markDiagnosticPart(model: LearnerModel, part: number, now = Date.now()): LearnerModel {
  const partsDone = Math.max(model.diagnostic.partsDone, clamp(part + 1, 0, 3));
  return { ...model, diagnostic: { partsDone, ...(partsDone >= 3 ? { completedAt: model.diagnostic.completedAt ?? now } : {}) } };
}
