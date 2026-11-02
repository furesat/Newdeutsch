// "Bugün N dakikam var" — tek beyinden bir oturum planı. Deterministik: aynı model + süre → aynı plan.
// Sıra: bekleyen hatalar → unutulmak üzere olan kelimeler → en zayıf ders konusu → en zayıf konuşma becerisi
// → (süre kalırsa) sıradaki yeni ders; artan süre önce kelimelere (yeterince varsa), sonra konuşmaya. Her blok mevcut bir sayfaya gider ve gösterilebilir bir gerekçe taşır.
import type { Course } from '@/types/content';
import { atRiskWords, weakLessons, weakestSkill, type Brain } from './model';

export type BlockKind = 'mistakes' | 'words' | 'lesson' | 'speak' | 'new';

export interface PlanBlock {
  kind: BlockKind;
  minutes: number;
  to: string;
  /** Gerekçe kodu + değişkenler (arayüz metni sonraki fazda). */
  reason: string;
  vars: Record<string, string | number>;
  /** İlgili bilgi düğümleri (kelimeler, ders, beceri). */
  nodes: string[];
}

export interface PlanInput {
  brain: Brain;
  minutes: number;
  dueMistakes: number;
  course?: Course;
  completed?: Record<string, boolean>;
  isOpen?: (moduleId: string) => boolean;
}

export const MINUTES = { mistakes: 2, words: 3, lesson: 4, speak: 3, newLesson: 6 } as const;
export const MIN_SESSION = 3;
export const WORDS_PER_BLOCK = 8;
export const MAX_SESSION = 60;

export function planSession(input: PlanInput): PlanBlock[] {
  const budget = Math.max(MIN_SESSION, Math.min(MAX_SESSION, Math.round(input.minutes)));
  const out: PlanBlock[] = [];
  let left = budget;
  const take = (b: PlanBlock) => {
    if (b.minutes > left) return false;
    out.push(b);
    left -= b.minutes;
    return true;
  };

  if (input.dueMistakes > 0)
    take({ kind: 'mistakes', minutes: MINUTES.mistakes, to: '/mistakes', reason: 'plan.mistakes', vars: { n: input.dueMistakes }, nodes: [] });

  const words = atRiskWords(input.brain, WORDS_PER_BLOCK);
  if (words.length) take({ kind: 'words', minutes: MINUTES.words, to: '/review', reason: 'plan.words', vars: { n: words.length }, nodes: words.map((w) => w.id) });

  // Konuşma bloğunun süresi saklı kalır: zayıf konu blokları onu yiyemez.
  for (const l of weakLessons(input.brain, 3)) {
    if (!l.lessonId) continue;
    if (left < MINUTES.lesson + MINUTES.speak) break;
    take({ kind: 'lesson', minutes: MINUTES.lesson, to: `/lesson/${l.lessonId}`, reason: 'plan.lesson', vars: { lesson: l.label }, nodes: [l.id] });
    if (left < MINUTES.newLesson + MINUTES.speak) break;
  }

  const skill = weakestSkill(input.brain);
  take({ kind: 'speak', minutes: MINUTES.speak, to: '/sprechen', reason: skill ? 'plan.speakSkill' : 'plan.speak', vars: skill ? { skill: skill.label } : {}, nodes: skill ? [skill.id] : [] });

  if (input.course && left >= MINUTES.newLesson) {
    const next = input.course.modules
      .filter((m) => input.isOpen?.(m.id) ?? true)
      .flatMap((m) => m.lessons)
      .find((l) => !input.completed?.[l.id]);
    if (next) take({ kind: 'new', minutes: MINUTES.newLesson, to: `/lesson/${next.id}`, reason: 'plan.new', vars: { lesson: next.title }, nodes: [`l:${next.id}`] });
  }

  // Kalan süre: önce kelime tekrarı (her 3 dk için 8 riskli kelime daha olmalı), sonra konuşma.
  const w = out.find((b) => b.kind === 'words');
  if (w) {
    const more = atRiskWords(input.brain, 64).length - WORDS_PER_BLOCK;
    const extra = Math.min(Math.floor(left / MINUTES.words), Math.max(0, Math.ceil(more / WORDS_PER_BLOCK))) * MINUTES.words;
    w.minutes += extra;
    left -= extra;
    w.vars.n = Math.min(atRiskWords(input.brain, 64).length, (w.minutes / MINUTES.words) * WORDS_PER_BLOCK);
  }
  const sp = out.find((b) => b.kind === 'speak');
  if (sp && left > 0) {
    sp.minutes += left;
    left = 0;
  }
  return out;
}

export const planMinutes = (plan: PlanBlock[]) => plan.reduce((s, b) => s + b.minutes, 0);
