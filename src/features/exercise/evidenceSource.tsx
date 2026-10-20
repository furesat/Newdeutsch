// Kanıt kaynağı bağlamı: ders/test/sınav sayfaları cevapların hangi kaynaktan geldiğini söyler.
// Sağlayıcı yoksa hiçbir kanıt kaydedilmez (önizleme, testler).
import { createContext, useContext, type ReactNode } from 'react';
import { addEvidence, evidenceShape, type Assistance, type EvidenceSource } from '@/lib/evidence';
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
