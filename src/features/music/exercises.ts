// Şarkıdan çalışma zamanında üretilen alıştırmalar + telaffuz puanı.
import { scorePronunciation } from '@/lib/pronunciation';
import { shuffle } from '@/lib/utils';
import type { LyricItem } from './lyrics';

const wordKey = (tok: string) => tok.toLowerCase().replace(/^[^a-zäöüß]+|[^a-zäöüß]+$/gi, '');
const cleanWord = (tok: string) => tok.replace(/^[^\wäöüßÄÖÜ]+|[^\wäöüßÄÖÜ]+$/g, '');

export interface ClozeQ {
  line: string;
  answer: string;
}

/**
 * Yüklenen sözlerden, içinde sözlükte (glossary) bulunan bir kelime geçen
 * satırları seçip o kelimeyi boşluğa çevirir. Çok kısa/önemsiz kelimeler
 * (ich, und…) elenir.
 */
export function buildCloze(items: LyricItem[], glossary: Record<string, string>, max = 6): ClozeQ[] {
  const lines = shuffle(items.filter((i) => !i.section).map((i) => i.text));
  const out: ClozeQ[] = [];
  const usedLines = new Set<string>();
  const usedAnswers = new Set<string>();
  for (const line of lines) {
    if (out.length >= max) break;
    if (usedLines.has(line)) continue;
    // En uzun bilinen kelimeyi tercih et (daha öğretici boşluk).
    const candidates = line
      .split(/\s+/)
      .map((tok) => cleanWord(tok))
      .filter((w) => w.length >= 4 && glossary[wordKey(w)] && !usedAnswers.has(w.toLowerCase()))
      .sort((a, b) => b.length - a.length);
    const answer = candidates[0];
    if (!answer) continue;
    out.push({ line, answer });
    usedLines.add(line);
    usedAnswers.add(answer.toLowerCase());
  }
  return out;
}

/** Eşleştirme için sözlükten rastgele DE↔TR çiftleri. */
export function buildPairs(glossary: Record<string, string>, count = 6): { de: string; tr: string }[] {
  const entries = Object.entries(glossary)
    // Kısa fonksiyon kelimelerini (ich, und) ele; daha anlamlı eşleşmeler.
    .filter(([de]) => de.length >= 4);
  return shuffle(entries).slice(0, count).map(([de, tr]) => ({ de, tr }));
}

/**
 * Telaffuz puanı: söylenen ile hedef satırın kelime örtüşmesi (0–100).
 * Ortak telaffuz motoruna delege eder (Levenshtein toleranslı eşleşme).
 */
export function pronScore(said: string, target: string): number {
  return scorePronunciation(said, target).score;
}
