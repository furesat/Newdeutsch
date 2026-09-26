// Kişisel dil profili (SPEAKING_LAB_SPEC §9): beceri puanları EWMA ile güncellenir.
// Saf fonksiyonlar; kalıcılık db.ts'teki kv `lab:<profileId>` üzerinden.
import type { SrsRating } from './srs';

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

export interface LearnerModel {
  version: 1;
  skills: Record<SkillId, SkillState>;
  sessions: number;
}

export function defaultLearnerModel(): LearnerModel {
  const skills = {} as Record<SkillId, SkillState>;
  for (const id of SKILL_IDS) skills[id] = { score: 50, confidence: 0, updatedAt: 0 };
  return { version: 1, skills, sessions: 0 };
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
