// Oyun → öğrenme kanıtı (audit P2-03 / §5.7): oyun cevabı ne gösteriyorsa o kaydedilir
// (tanıma / artikel / hatırlama). Kaynak 'game' → hiçbir zaman ustalık (mastery) sayılmaz;
// puan, rozet ve sandık ödülleri hiç kaydedilmez.
import { addEvidence, type Assistance, type EvidenceStrength, type SkillFamily } from '@/lib/evidence';
import { updateEvidence } from '@/lib/db';

export interface GameEvidence {
  activityId: string;
  ref?: string;
  level?: string;
  skill: SkillFamily;
  strength: EvidenceStrength;
  assistance: Assistance[];
}

type WordLike = { id?: string; moduleId?: string; level?: string; de: string };
export type GameQuestionKind = 'intro' | 'pick' | 'swipe' | 'build' | 'type' | 'listen' | 'cloze' | 'duel' | 'article' | 'spell' | 'wheel';

export function gameEvidenceFor(kind: GameQuestionKind, word: WordLike): GameEvidence | null {
  const key = word.id ?? word.de.toLowerCase();
  const base = { ref: word.moduleId, level: word.level };
  switch (kind) {
    case 'intro':
    case 'duel':
      return null; // ilk tanışma / ifade düellosu: kanıt değil
    case 'pick':
      return { ...base, activityId: `game:pick:${key}`, skill: 'vocabulary-recognition', strength: 'recognition', assistance: [] };
    case 'swipe':
    case 'article':
      return { ...base, activityId: `game:article:${key}`, skill: 'grammar-in-context', strength: 'recognition', assistance: [] };
    case 'build':
      return { ...base, activityId: `game:build:${key}`, skill: 'vocabulary-recall', strength: 'recall', assistance: ['hint'] };
    case 'type':
      return { ...base, activityId: `game:type:${key}`, skill: 'vocabulary-recall', strength: 'recall', assistance: [] };
    case 'spell':
      return { ...base, activityId: `game:spell:${key}`, skill: 'vocabulary-recall', strength: 'recall', assistance: [] };
    case 'wheel':
      // Glücksrad: the board shows the letters already found, so a solve is recognition with cues
      return { ...base, activityId: `game:wheel:${key}`, skill: 'vocabulary-recognition', strength: 'recognition', assistance: ['hint'] };
    case 'listen':
      return { ...base, activityId: `game:listen:${key}`, skill: 'listening', strength: 'recall', assistance: [] };
    case 'cloze':
      return { ...base, activityId: `game:cloze:${key}`, skill: 'grammar-in-context', strength: 'recognition', assistance: [] };
  }
}

/** Arka planda kaydet; hata olursa oyunu bozma. */
export function recordGameAnswer(kind: GameQuestionKind, word: WordLike, answer: { correct: boolean; firstAttempt?: boolean; extraAssistance?: Assistance[] }): void {
  const e = gameEvidenceFor(kind, word);
  if (!e) return;
  void updateEvidence((store) =>
    addEvidence(store, {
      ...e,
      assistance: [...e.assistance, ...(answer.extraAssistance ?? [])],
      source: 'game',
      firstAttempt: answer.firstAttempt ?? true,
      evaluation: 'objective',
      correct: answer.correct,
    }),
  ).catch(() => {});
}
