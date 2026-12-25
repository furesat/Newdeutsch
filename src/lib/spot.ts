import type { SortItems, SpotError } from '@/types/content';
import { checkAnswer } from '@/lib/answer';

/** Kelimeler (boşlukla); her kelimenin baştaki/sondaki noktalaması ayrı tutulur. */
export function spotTokens(sentence: string): { lead: string; word: string; trail: string }[] {
  return sentence
    .split(/\s+/)
    .filter(Boolean)
    .map((t) => {
      const m = t.match(/^([„"«‚(]*)(.*?)([.,!?;:“"»‘)…]*)$/u);
      return m ? { lead: m[1], word: m[2], trail: m[3] } : { lead: '', word: t, trail: '' };
    });
}

/** Düzeltilmiş cümle (yanlış kelime yerine doğru kelime, noktalama korunur). */
export function spotCorrected(item: Pick<SpotError, 'sentence' | 'wrongIndex' | 'fix'>): string {
  return spotTokens(item.sentence)
    .map((t, i) => (i === item.wrongIndex ? t.lead + item.fix + t.trail : t.lead + t.word + t.trail))
    .join(' ');
}

/** Doğru kelime seçildi ve düzeltme doğru mu? */
export function checkSpot(item: SpotError, pickedIndex: number | null, correction: string): boolean {
  if (pickedIndex !== item.wrongIndex) return false;
  // checkAnswer tolerates missing umlauts (lasst ≈ lässt); retyping the wrong word unchanged must never pass.
  const wrong = spotTokens(item.sentence)[item.wrongIndex]?.word ?? '';
  if (correction.trim().toLocaleLowerCase('de') === wrong.toLocaleLowerCase('de')) return false;
  // Şıklar arasından seçildiyse yazım toleransı olmaz (keine / keinen farklı cevaptır).
  if (item.wrong) return correction === item.fix;
  return checkAnswer(correction, item.fix, item.alts);
}

/** İçerik doğrulaması (testlerde): indeks geçerli, düzeltme farklı. */
export function spotIsValid(item: SpotError): boolean {
  const tokens = spotTokens(item.sentence);
  const t = tokens[item.wrongIndex];
  return !!t && !!item.fix.trim() && t.word.toLowerCase() !== item.fix.toLowerCase();
}

export function sortIsValid(item: SortItems): boolean {
  return (
    item.buckets.length >= 2 &&
    item.items.length >= 3 &&
    item.items.every((x) => Number.isInteger(x.bucket) && x.bucket >= 0 && x.bucket < item.buckets.length) &&
    item.buckets.every((_, i) => item.items.some((x) => x.bucket === i)) &&
    new Set(item.items.map((x) => x.text)).size === item.items.length
  );
}
