// Kanıt kaynağı bağlamı: ders/test/sınav sayfaları cevapların hangi kaynaktan geldiğini söyler.
// Sağlayıcı yoksa hiçbir kanıt kaydedilmez (önizleme, testler).
import { createContext, useContext, type ReactNode } from 'react';
import { addEvidence, evidenceShape, type Assistance, type EvidenceSource, type EvidenceStrength, type SkillFamily } from '@/lib/evidence';
import { mistakeId } from '@/lib/mistakes';
import { updateEvidence } from '@/lib/db';
import type { Exercise } from '@/types/content';

export interface EvidenceContextValue {
  source: EvidenceSource;
  ref?: string;
  level?: string;
}

const EvidenceContext = createContext<EvidenceContextValue | null>(null);
/** ExercisePlayer: tekrar sorulan yanlış soru = ilk deneme değil. */
const AttemptContext = createContext<{ firstAttempt: boolean }>({ firstAttempt: true });

export function EvidenceSourceProvider({ value, children }: { value: EvidenceContextValue; children: ReactNode }) {
  return <EvidenceContext.Provider value={value}>{children}</EvidenceContext.Provider>;
}

export function AttemptProvider({ firstAttempt, children }: { firstAttempt: boolean; children: ReactNode }) {
  return <AttemptContext.Provider value={{ firstAttempt }}>{children}</AttemptContext.Provider>;
}

export const useEvidenceSource = () => useContext(EvidenceContext);
export const useAttempt = () => useContext(AttemptContext);

/** Egzersiz dışı nesnel cevap (ör. okuma doğru/yanlış). */
export function recordObjective(
  ctx: EvidenceContextValue,
  activityId: string,
  shape: { skill: SkillFamily; strength: EvidenceStrength },
  answer: { correct: boolean; assistance: Assistance[] },
): void {
  void updateEvidence((store) =>
    addEvidence(store, { source: ctx.source, ref: ctx.ref, level: ctx.level, activityId, ...shape, firstAttempt: true, assistance: answer.assistance, evaluation: 'objective', correct: answer.correct }),
  ).catch(() => {});
}

/** Arka planda kaydet; hata olursa öğrenme akışını bozma. */
export function recordAnswer(
  ctx: EvidenceContextValue,
  item: Exercise,
  answer: { correct: boolean; firstAttempt: boolean; assistance: Assistance[] },
): void {
  const { skill, strength } = evidenceShape(item);
  void updateEvidence((store) =>
    addEvidence(store, {
      source: ctx.source,
      ref: ctx.ref,
      level: ctx.level,
      activityId: mistakeId(item),
      skill,
      strength,
      firstAttempt: answer.firstAttempt,
      assistance: answer.assistance,
      evaluation: 'objective',
      correct: answer.correct,
    }),
  ).catch(() => {});
}

/** Yazma/konuşma öz kontrolü: kendi metni (production) ama öz değerlendirme → ustalık değil. */
export function recordSelfReport(ctx: EvidenceContextValue, activityId: string, selfScore: number, skill: 'writing' | 'spoken-production' | 'reading' = 'writing'): void {
  void updateEvidence((store) =>
    addEvidence(store, {
      source: skill === 'writing' ? 'writing' : skill === 'reading' ? 'reading' : 'speaking',
      ref: ctx.ref,
      level: ctx.level,
      activityId,
      skill,
      strength: skill === 'reading' ? 'recall' : 'production',
      firstAttempt: true,
      assistance: [],
      evaluation: 'self-report',
      selfScore: Math.max(0, Math.min(1, selfScore)),
    }),
  ).catch(() => {});
}
