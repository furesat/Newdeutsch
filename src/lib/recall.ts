import { checkAnswer } from './answer';

/** Kart arkası → kabul edilen cevaplar: köşeli parantez/parantez atılır, artikel isteğe bağlı. */
export function recallAnswers(back: string): { answer: string; alts: string[] } {
  const clean = back.replace(/\[[^\]]*\]/g, '').replace(/\([^)]*\)/g, '').replace(/\s+/g, ' ').trim();
  const bare = clean.replace(/^(der|die|das)\s+/i, '');
  return { answer: clean, alts: bare !== clean ? [bare] : [] };
}

export type RecallKind = 'correct' | 'article-missing' | 'article-wrong' | 'wrong';
export interface RecallVerdict {
  kind: RecallKind;
  /** Kartın artikeli (isim kartlarında). */
  article?: string;
}

const ARTICLE = /^(der|die|das)\s+/i;

/**
 * Öğretmen kontrolü: artikel ismin parçasıdır. Kelime doğru ama artikel yoksa kelime hatırlanmış
 * sayılır, artikel ayrıca gösterilir; yanlış artikel bir hatadır.
 */
export function recallVerdict(typed: string, back: string): RecallVerdict {
  const { answer } = recallAnswers(back);
  const m = answer.match(ARTICLE);
  if (!m) return { kind: checkAnswer(typed, answer) ? 'correct' : 'wrong' };
  const article = m[1].toLowerCase();
  const noun = answer.slice(m[0].length);
  const t = typed.trim();
  const tm = t.match(ARTICLE);
  const typedNoun = tm ? t.slice(tm[0].length) : t;
  if (!checkAnswer(typedNoun, noun)) return { kind: 'wrong', article };
  if (!tm) return { kind: 'article-missing', article };
  return { kind: tm[1].toLowerCase() === article ? 'correct' : 'article-wrong', article };
}
