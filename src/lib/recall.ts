import { checkAnswer } from './answer';

const ARTICLE = /^(der|die|das)\s+/i;
/** İsim kartı: artikel + büyük harfle başlayan tek kelime ("der Tisch", "die Eltern"). Cümleler değil. */
const NOUN_CARD = /^([Dd]er|[Dd]ie|[Dd]as)\s+\p{Lu}[\p{L}-]*$/u;

const cleanBack = (back: string) => back.replace(/\[[^\]]*\]/g, '').replace(/\([^)]*\)/g, '').replace(/\s+/g, ' ').trim();

/** Kart arkası → kabul edilen cevaplar: köşeli parantez/parantez atılır; isim kartında artikel isteğe bağlı. */
export function recallAnswers(back: string): { answer: string; alts: string[] } {
  const clean = cleanBack(back);
  if (!NOUN_CARD.test(clean)) return { answer: clean, alts: [] };
  return { answer: clean, alts: [clean.replace(ARTICLE, '')] };
}

export type RecallKind = 'correct' | 'article-missing' | 'article-wrong' | 'wrong';
export interface RecallVerdict {
  kind: RecallKind;
  /** Kartın artikeli (isim kartlarında). */
  article?: string;
}

/** Meanings may list alternatives; German article rules do not apply to translations. */
export function meaningVerdict(typed: string, meaning: string, lang: 'tr' | 'en' = 'tr'): RecallVerdict {
  const normalized = meaning.toLocaleLowerCase(lang);
  const clean = normalized.replace(/\([^)]*\)/g, '').trim();
  const alternatives = clean.split(/\s*[,;/]\s*/).filter(Boolean);
  return { kind: checkAnswer(typed.toLocaleLowerCase(lang), normalized, [clean, ...alternatives]) ? 'correct' : 'wrong' };
}

/**
 * Öğretmen kontrolü: artikel ismin parçasıdır. Kelime doğru ama artikel yoksa kelime hatırlanmış
 * sayılır, artikel ayrıca gösterilir; yanlış artikel bir hatadır.
 */
export function recallVerdict(typed: string, back: string): RecallVerdict {
  const answer = cleanBack(back);
  const m = NOUN_CARD.test(answer) ? answer.match(ARTICLE) : null;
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
