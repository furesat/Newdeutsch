// Öğrenme kanıtı (audit P1-04 / P0-05): her cevabın ne tür bir kanıt olduğu ayrı tutulur.
// "Dersi bitirdi" ≠ "beceriyi gösterdi". XP, oyun puanı, öz değerlendirme ve ipuçlu cevap
// tek başına ustalık (mastery) saymaz. Kayıt cihazda (kv evidence:<profileId>) + yerel yedekte.
import type { Exercise } from '@/types/content';

export type EvidenceSource =
  | 'lesson'
  | 'module-test'
  | 'exam-practice'
  | 'smart-practice'
  | 'mistake-review'
  /** Hata düzeltildikten sonra aynı dersten farklı bir soru. */
  | 'transfer'
  | 'srs'
  | 'game'
  | 'writing'
  | 'reading'
  | 'speaking'
  | 'placement';

export type SkillFamily =
  | 'listening'
  | 'reading'
  | 'writing'
  | 'spoken-production'
  | 'vocabulary-recognition'
  | 'vocabulary-recall'
  | 'grammar-in-context';

/** recognition = seçerek tanıma; recall = yardımsız hatırlama/yazma; production = kendi metni/konuşması. */
export type EvidenceStrength = 'recognition' | 'recall' | 'production';
export type Assistance = 'hint' | 'model-shown' | 'repeated-audio' | 'slow-audio';
export type Evaluation = 'objective' | 'self-report' | 'ai-suggested';

export interface LearningEvidence {
  id: string;
  at: number;
  source: EvidenceSource;
  /** Kararlı içerik kimliği (aynı soru → aynı kimlik). */
  activityId: string;
  /** Ders / modül / sınav kimliği. */
  ref?: string;
  level?: string;
  skill: SkillFamily;
  strength: EvidenceStrength;
  firstAttempt: boolean;
  /** Bu soru daha önce de cevaplanmış mı (hangi kaynaktan olursa olsun). */
  repeat: boolean;
  assistance: Assistance[];
  evaluation: Evaluation;
  correct?: boolean;
  /** Öz değerlendirme 0–1 (yalnızca self-report). */
  selfScore?: number;
  validForMastery: boolean;
}

export interface EvidenceStore {
  v: 1;
  items: LearningEvidence[];
}

export const MAX_EVIDENCE = 3000;
export const emptyEvidenceStore = (): EvidenceStore => ({ v: 1, items: [] });

/** Bir egzersizin hangi beceriyi ve hangi güçte kanıtladığı (içerik etiketi gelene kadar türden). */
export function evidenceShape(item: Exercise): { skill: SkillFamily; strength: EvidenceStrength } {
  switch (item.kind) {
    case 'mc':
      return item.audioText ? { skill: 'listening', strength: 'recognition' } : { skill: 'grammar-in-context', strength: 'recognition' };
    case 'tf':
      return { skill: 'reading', strength: 'recognition' };
    case 'match':
      return { skill: 'vocabulary-recognition', strength: 'recognition' };
    case 'fill':
      return item.audioText ? { skill: 'listening', strength: 'recall' } : { skill: 'grammar-in-context', strength: 'recall' };
    case 'dictation':
      return { skill: 'listening', strength: 'recall' };
    case 'translate':
      return item.direction === 'tr-de' ? { skill: 'vocabulary-recall', strength: 'recall' } : { skill: 'reading', strength: 'recall' };
    case 'order':
      return item.audioText ? { skill: 'listening', strength: 'recognition' } : { skill: 'grammar-in-context', strength: 'recall' };
    case 'dialogue-complete':
    case 'spot':
      return { skill: 'grammar-in-context', strength: 'recall' };
    case 'sort':
      return { skill: 'grammar-in-context', strength: 'recognition' };
    case 'speak':
      return { skill: 'spoken-production', strength: 'production' };
  }
}

/** Kurallar: yalnız nesnel, ilk deneme, yardımsız cevaplar ustalık kanıtı olabilir. */
export function isValidForMastery(e: Pick<LearningEvidence, 'evaluation' | 'firstAttempt' | 'assistance' | 'correct' | 'source'>): boolean {
  if (e.evaluation !== 'objective' || e.correct === undefined) return false;
  if (!e.firstAttempt || e.assistance.length > 0) return false;
  // Yanlıştan sonra aynı sorunun tekrarı öğretim etkinliğidir, kanıt değil (audit §5.6).
  if (e.source === 'mistake-review' || e.source === 'game') return false;
  return true;
}

export type EvidenceInput = Omit<LearningEvidence, 'id' | 'at' | 'repeat' | 'validForMastery'>;

export function addEvidence(store: EvidenceStore, input: EvidenceInput, now: number = Date.now()): EvidenceStore {
  const repeat = store.items.some((e) => e.activityId === input.activityId);
  const assistance = [...new Set(input.assistance)];
  const event: LearningEvidence = {
    ...input,
    assistance,
    id: `${input.activityId}@${now}`,
    at: now,
    repeat,
    validForMastery: isValidForMastery({ ...input, assistance }),
  };
  if (store.items.some((e) => e.id === event.id)) return store;
  const items = [...store.items, event];
  return { v: 1, items: items.length > MAX_EVIDENCE ? items.slice(items.length - MAX_EVIDENCE) : items };
}

const SOURCES = new Set<EvidenceSource>(['lesson', 'module-test', 'exam-practice', 'smart-practice', 'mistake-review', 'transfer', 'srs', 'game', 'writing', 'reading', 'speaking', 'placement']);
const SKILLS = new Set<SkillFamily>(['listening', 'reading', 'writing', 'spoken-production', 'vocabulary-recognition', 'vocabulary-recall', 'grammar-in-context']);
const STRENGTHS = new Set<EvidenceStrength>(['recognition', 'recall', 'production']);
const ASSISTS = new Set<Assistance>(['hint', 'model-shown', 'repeated-audio', 'slow-audio']);
const EVALS = new Set<Evaluation>(['objective', 'self-report', 'ai-suggested']);

function normalizeEvent(v: unknown): LearningEvidence | null {
  if (!v || typeof v !== 'object') return null;
  const e = v as Record<string, unknown>;
  if (typeof e.id !== 'string' || typeof e.activityId !== 'string' || typeof e.at !== 'number' || !Number.isFinite(e.at)) return null;
  if (!SOURCES.has(e.source as EvidenceSource) || !SKILLS.has(e.skill as SkillFamily) || !STRENGTHS.has(e.strength as EvidenceStrength) || !EVALS.has(e.evaluation as Evaluation)) return null;
  const assistance = Array.isArray(e.assistance) ? (e.assistance.filter((a) => ASSISTS.has(a as Assistance)) as Assistance[]) : [];
  const base = {
    id: e.id,
    at: e.at,
    source: e.source as EvidenceSource,
    activityId: e.activityId,
    ref: typeof e.ref === 'string' ? e.ref : undefined,
    level: typeof e.level === 'string' ? e.level : undefined,
    skill: e.skill as SkillFamily,
    strength: e.strength as EvidenceStrength,
    firstAttempt: e.firstAttempt === true,
    repeat: e.repeat === true,
    assistance,
    evaluation: e.evaluation as Evaluation,
    correct: typeof e.correct === 'boolean' ? e.correct : undefined,
    selfScore: typeof e.selfScore === 'number' && e.selfScore >= 0 && e.selfScore <= 1 ? e.selfScore : undefined,
  };
  // validForMastery is always recomputed: a stored flag can never upgrade itself.
  return { ...base, validForMastery: isValidForMastery(base) };
}

export function normalizeEvidenceStore(value: unknown): EvidenceStore {
  const raw = value && typeof value === 'object' ? (value as { items?: unknown }).items : undefined;
  if (!Array.isArray(raw)) return emptyEvidenceStore();
  const items = raw.map(normalizeEvent).filter((e): e is LearningEvidence => e !== null);
  return { v: 1, items: items.slice(-MAX_EVIDENCE) };
}

// ── Derivation: what the evidence says about a lesson / module ──────────────

export type MasteryStatus = 'not-assessed' | 'practising' | 'provisional' | 'demonstrated' | 'review-due';
export type MeasurementQuality = 'insufficient' | 'low' | 'medium' | 'high';

export interface MasterySummary {
  status: MasteryStatus;
  quality: MeasurementQuality;
  /** Farklı sorularda yardımsız ilk doğru sayısı. */
  independentCorrect: number;
  /** Değerlendirilen farklı soru sayısı (ustalık için geçerli olanlar). */
  assessedItems: number;
  /** Son geçerli denemeye göre doğruluk (0–1). */
  accuracy: number;
  recallCorrect: number;
  /** Yardımla ya da tekrarla doğru olan, kanıt sayılmayan cevaplar. */
  assistedCorrect: number;
  selfReports: number;
  delayedSuccess: boolean;
  lastEvidenceAt?: number;
}

const DAY = 86_400_000;
export const REVIEW_AFTER_DAYS = 21;

const dayOf = (t: number) => {
  const d = new Date(t);
  d.setHours(0, 0, 0, 0);
  return d.getTime();
};

export function summarize(events: LearningEvidence[], now: number = Date.now()): MasterySummary {
  const valid = events.filter((e) => e.validForMastery);
  // One vote per question: the latest valid answer counts (repeating the same item ≠ new evidence).
  const latest = new Map<string, LearningEvidence>();
  for (const e of valid) {
    const prev = latest.get(e.activityId);
    if (!prev || e.at >= prev.at) latest.set(e.activityId, e);
  }
  const assessed = [...latest.values()];
  const correct = assessed.filter((e) => e.correct);
  const accuracy = assessed.length ? correct.length / assessed.length : 0;
  const recallCorrect = correct.filter((e) => e.strength !== 'recognition').length;
  const firstDay = valid.length ? Math.min(...valid.map((e) => dayOf(e.at))) : 0;
  const delayedSuccess = valid.some((e) => e.correct && dayOf(e.at) > firstDay);
  const lastEvidenceAt = events.length ? Math.max(...events.map((e) => e.at)) : undefined;
  const lastValidAt = valid.length ? Math.max(...valid.map((e) => e.at)) : undefined;
  const quality: MeasurementQuality = assessed.length < 3 ? 'insufficient' : assessed.length < 6 ? 'low' : assessed.length < 12 ? 'medium' : 'high';

  let status: MasteryStatus = 'not-assessed';
  if (assessed.length) {
    status = 'practising';
    const provisional = correct.length >= 2 && recallCorrect >= 1 && accuracy >= 0.7;
    if (provisional) status = delayedSuccess ? 'demonstrated' : 'provisional';
    if (status === 'demonstrated' && lastValidAt !== undefined && now - lastValidAt > REVIEW_AFTER_DAYS * DAY) status = 'review-due';
  }
  return {
    status,
    quality,
    independentCorrect: correct.length,
    assessedItems: assessed.length,
    accuracy,
    recallCorrect,
    assistedCorrect: events.filter((e) => e.correct && !e.validForMastery && e.evaluation === 'objective').length,
    selfReports: events.filter((e) => e.evaluation === 'self-report').length,
    delayedSuccess,
    lastEvidenceAt,
  };
}

export const evidenceFor = (store: EvidenceStore, refs: string[]) => {
  const set = new Set(refs);
  return store.items.filter((e) => e.ref !== undefined && set.has(e.ref));
};
