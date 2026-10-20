// Cevap kontrol mantığı: küçük yazım toleransı (büyük/küçük harf, fazla boşluk,
// noktalama, basit aksan/umlaut farkları). Birim testlerle kaplı.

const UMLAUT_MAP: Record<string, string> = {
  ä: 'a',
  ö: 'o',
  ü: 'u',
  ß: 'ss',
  Ä: 'a',
  Ö: 'o',
  Ü: 'u',
};

// Klavyede yazılamayan tipografik işaretler de: ’ ‘ ‚ „ “ ” « » (öğretmen kontrolü).
const PUNCT = /[.,!?;:"'`´’‘‚„“”«»]/g;

export function normalizeLoose(input: string): string {
  return input
    .trim()
    .toLowerCase()
    .replace(/[äöüßÄÖÜ]/g, (c) => UMLAUT_MAP[c] ?? c)
    // Also collapse digraph spellings a learner might type for umlauts
    // (ue→u, oe→o, ae→a). Applied symmetrically so "fuenf" == "fünf".
    .replace(/ae/g, 'a')
    .replace(/oe/g, 'o')
    .replace(/ue/g, 'u')
    .replace(PUNCT, '')
    .replace(/\s+/g, ' ')
    .trim();
}

/** Strict-ish: keeps umlauts but normalizes case/space/punctuation. */
export function normalizeStrict(input: string): string {
  return input
    .trim()
    .toLowerCase()
    .replace(PUNCT, '')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Checks a free-text answer against the correct answer + alternatives.
 * Accepts umlaut-insensitive matches so a learner typing "fuenf" or "funf"
 * for "fünf" is still counted correct.
 */
export function checkAnswer(
  given: string,
  answer: string,
  alts: string[] = [],
): boolean {
  if (!given.trim()) return false;
  const candidates = [answer, ...alts];
  const g = normalizeLoose(given);
  return candidates.some((c) => normalizeLoose(c) === g);
}

/** For matching/order where we compare full assembled strings. */
export function sameSentence(a: string, b: string): boolean {
  return normalizeStrict(a) === normalizeStrict(b);
}
