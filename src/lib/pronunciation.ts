// Ücretsiz telaffuz değerlendirme motoru (cihaz üstü, Web Speech API tabanlı).
// `listenOnce` tarayıcının konuşma tanımasından bir metin döndürür; burada o
// metni hedef cümleyle kelime kelime karşılaştırıp 0–100 puan + kelime bazlı
// geri bildirim üretiriz. Gerçek fonem analizi değildir (bunun için sunucu
// taraflı bir servis gerekir); tanınan kelime örtüşmesine dayanır, ancak
// Levenshtein benzerliğiyle yakın söyleyişleri de kabul eder.
import { normalizeLoose } from './answer';

export interface WordScore {
  /** Görüntülenecek özgün kelime (hedef metinden). */
  word: string;
  /** Eşik üstü eşleşti mi? */
  matched: boolean;
  /** 0–1 arası en iyi benzerlik (geri bildirim/renk için). */
  similarity: number;
}

export interface PronResult {
  /** 0–100 genel puan (eşik üstü eşleşen kelime oranı). */
  score: number;
  /** Tanımanın duyduğu ham metin. */
  heard: string;
  /** Hedef cümledeki her kelime için durum. */
  words: WordScore[];
}

const MATCH_THRESHOLD = 0.8;

/** İki string arasındaki Levenshtein düzenleme mesafesi. */
export function levenshtein(a: string, b: string): number {
  if (a === b) return 0;
  if (!a.length) return b.length;
  if (!b.length) return a.length;
  let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  let cur = new Array<number>(b.length + 1);
  for (let i = 0; i < a.length; i++) {
    cur[0] = i + 1;
    for (let j = 0; j < b.length; j++) {
      const cost = a[i] === b[j] ? 0 : 1;
      cur[j + 1] = Math.min(cur[j] + 1, prev[j + 1] + 1, prev[j] + cost);
    }
    [prev, cur] = [cur, prev];
  }
  return prev[b.length];
}

/** 0–1 arası benzerlik oranı (1 = birebir). */
export function similarity(a: string, b: string): number {
  if (!a.length && !b.length) return 1;
  const max = Math.max(a.length, b.length);
  if (max === 0) return 1;
  return 1 - levenshtein(a, b) / max;
}

const tokenize = (s: string): string[] => normalizeLoose(s).split(' ').filter(Boolean);
// Görüntü için: boşluklara böl, baştaki/sondaki noktalamayı at ama özgün halini koru.
const displayTokens = (s: string): string[] =>
  s.split(/\s+/).map((t) => t.replace(/^[^\p{L}\p{N}äöüßÄÖÜ]+|[^\p{L}\p{N}äöüßÄÖÜ]+$/gu, '')).filter(Boolean);

/**
 * Söylenen metni hedef cümleyle karşılaştırır. Puan = eşik üstü eşleşen hedef
 * kelimelerin oranı (sıra önemsiz; her söylenen kelime en fazla bir kez sayılır).
 */
export function scorePronunciation(said: string, target: string): PronResult {
  const display = displayTokens(target);
  const targetNorm = tokenize(target);
  const pool = tokenize(said);
  const words: WordScore[] = [];

  // Görüntü ve normalize edilmiş diziler ayrı uzunlukta olabilir; normalize
  // edileni esas al, görüntü kelimesini hizalı indeksten ver.
  const n = Math.max(display.length, targetNorm.length);
  for (let i = 0; i < n; i++) {
    const t = targetNorm[i];
    const shown = display[i] ?? t ?? '';
    if (!t) {
      // Yalnızca noktalama gibi durumlar — atla.
      continue;
    }
    let bestSim = 0;
    let bestIdx = -1;
    for (let j = 0; j < pool.length; j++) {
      const sim = similarity(t, pool[j]);
      if (sim > bestSim) {
        bestSim = sim;
        bestIdx = j;
      }
    }
    const matched = bestSim >= MATCH_THRESHOLD;
    if (matched && bestIdx >= 0) pool.splice(bestIdx, 1); // bu söylenen kelimeyi tüket
    words.push({ word: shown, matched, similarity: bestSim });
  }

  const total = words.length;
  const hit = words.filter((w) => w.matched).length;
  const score = total ? Math.round((hit / total) * 100) : 0;
  return { score, heard: said, words };
}
