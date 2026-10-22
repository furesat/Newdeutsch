// Dinleme metinlerindeki "Ad: replik Ad: replik" diyaloglarını konuşmacılara ayırır (her konuşmacı kendi sesiyle okunsun).

export interface DialogueTurn {
  speaker: string;
  text: string;
}

// Etiket: metnin başında ya da cümle sonundan sonra; "Frau/Herr/Dr. Ad" veya tek büyük harfli kelime, ardından ": ".
const LABEL = /(?:^|(?<=[.!?…“"]\s))((?:(?:Frau|Herr|Dr\.)\s)?\p{Lu}[\p{L}-]*):\s/gu;

/**
 * En az iki farklı konuşmacı ve her biri en az iki repliğe sahipse sıralı replikleri döner, yoksa null.
 * Bu eşik, "Achtung: …" gibi tek seferlik iki noktaları diyalog sanmayı önler.
 */
export function dialogueTurns(text: string): DialogueTurn[] | null {
  const marks = [...text.matchAll(LABEL)];
  if (marks.length < 2 || marks[0].index !== 0) return null;
  const turns: DialogueTurn[] = marks.map((m, i) => {
    const start = m.index! + m[0].length;
    const end = i + 1 < marks.length ? marks[i + 1].index! : text.length;
    return { speaker: m[1], text: text.slice(start, end).trim() };
  });
  const counts = new Map<string, number>();
  for (const t of turns) counts.set(t.speaker, (counts.get(t.speaker) ?? 0) + 1);
  if (counts.size < 2 || [...counts.values()].some((n) => n < 2)) return null;
  if (turns.some((t) => !t.text)) return null;
  return turns;
}
