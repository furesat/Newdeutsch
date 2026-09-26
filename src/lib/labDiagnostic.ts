// Speaking Diagnostic (SPEAKING_LAB_SPEC §10): tek seferde 25 dk değil, 3 akşam × ~8 dk.
// Her parça mevcut egzersizleri sabit planla çalıştırır; beceri profili blok sonuçlarından güncellenir.
import type { PlanBlock } from './labPlanner';
import type { SkillId } from './labModel';

export interface DiagnosticPart {
  title: string;
  descTr: string;
  skills: SkillId[];
  plan: PlanBlock[];
}

export const DIAGNOSTIC_PARTS: DiagnosticPart[] = [
  {
    title: 'Parça 1 · Hızlı tepki',
    descTr: 'Resepsiyon durumları, konuşma işlevleri ve söz kesme: ne kadar çabuk konuşmaya başladığın ölçülür.',
    skills: ['lexical-access', 'spontaneous-fluency', 'professional-interaction'],
    plan: [
      { kind: 'reflex-situation', count: 6, estSeconds: 130 },
      { kind: 'reflex-function', count: 4, estSeconds: 90 },
      { kind: 'reflex-interrupt', count: 2, estSeconds: 90 },
    ],
  },
  {
    title: 'Parça 2 · Dinleme',
    descTr: 'Gürültüde misafiri anlama (eşik ölçümü) ve Avusturya/Salzburg ifadeleri.',
    skills: ['listening', 'noise-listening', 'austrian-variation'],
    plan: [
      { kind: 'noise', count: 10, estSeconds: 200 },
      { kind: 'ear', count: 5, estSeconds: 60 },
    ],
  },
  {
    title: 'Parça 3 · Uzun anlatım',
    descTr: 'Bir olayı 120 → 90 → 60 saniyede anlat; yapı, kapsam ve akış ölçülür.',
    skills: ['complex-explanation'],
    plan: [{ kind: 'explain', count: 1, estSeconds: 420 }],
  },
];

/** Ölçümü 6 haftada bir tekrarlamak önerilir. */
export const DIAGNOSTIC_REPEAT_MS = 42 * 86_400_000;

export function diagnosticMinutes(part: DiagnosticPart): number {
  return Math.round(part.plan.reduce((a, b) => a + b.estSeconds, 0) / 60);
}
