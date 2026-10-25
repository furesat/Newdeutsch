// Çoktan seçmeli seçenek sırası: içerikte doğru cevap çoğu zaman ilk şıkta (A2/B1 neredeyse hep),
// bu yüzden seçenekler soru + oturum tohumuna (seed) bağlı, kararlı bir permütasyonla gösterilir.
// Değerlendirme hep orijinal indeksle yapılır; görünen sıra cevap anahtarını değiştiremez.
import type { MultipleChoice } from '@/types/content';

export interface McOrder {
  /** order[görünen sıra] = orijinal seçenek indeksi */
  order: number[];
  /** Doğru cevabın görünen sırası. */
  correctIndex: number;
}

/** FNV-1a: dizgi/sayı parçalarından 32 bit tohum. */
export function mcSeed(...parts: (string | number)[]): number {
  let h = 0x811c9dc5;
  const s = parts.join('␟');
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return h >>> 0;
}

export const randomSeed = () => Math.floor(Math.random() * 0x100000000) >>> 0;

/** Soru içeriğini tanımlayan anahtar (aynı soru → aynı anahtar). */
export const mcContentKey = (item: Pick<MultipleChoice, 'promptMd' | 'options' | 'audioText'>) =>
  [item.promptMd, item.audioText ?? '', ...item.options].join('␞');

export function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** n seçenek için tohumlu Fisher–Yates. Geçersiz cevap indeksinde sıra değişmez. */
export function shuffleMc(n: number, correctIndex: number, seed: number): McOrder {
  const order = Array.from({ length: Math.max(0, n) }, (_, i) => i);
  if (n < 2 || !Number.isInteger(correctIndex) || correctIndex < 0 || correctIndex >= n) return { order, correctIndex };
  const rnd = mulberry32(seed);
  for (let i = n - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  return { order, correctIndex: order.indexOf(correctIndex) };
}
