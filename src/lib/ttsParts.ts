// Shared by the speech player and speakAzure, so long scripts are never cut by the proxy.
/** /api/tts reads at most 600 characters per request. */
const TTS_MAX_CHARS = 600;

/** Splits a script at sentence ends (or, for a very long sentence, between words) into proxy-sized parts. */
export function ttsParts(text: string, max = TTS_MAX_CHARS): string[] {
  const clean = text.trim();
  if (clean.length <= max) return [clean];
  const pieces = clean.split(/(?<=[.!?…“"])\s+/u).flatMap((sentence) => {
    if (sentence.length <= max) return [sentence];
    const out: string[] = [];
    let cur = '';
    for (const word of sentence.split(/\s+/u)) {
      if (cur && cur.length + 1 + word.length > max) {
        out.push(cur);
        cur = word;
      } else cur = cur ? `${cur} ${word}` : word;
    }
    return cur ? [...out, cur] : out;
  });
  const parts: string[] = [];
  for (const piece of pieces) {
    const last = parts.at(-1);
    if (last !== undefined && last.length + 1 + piece.length <= max) parts[parts.length - 1] = `${last} ${piece}`;
    else parts.push(piece);
  }
  return parts;
}
