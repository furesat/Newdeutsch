import type { BotDifficulty, Rng } from '../types.js';
export const BOT_LABELS: Record<BotDifficulty, string> = { very_easy: 'Çok Aptal', easy: 'Aptal', medium: 'Orta', hard: 'Akıllı' };
export const BOT_NAMES: Record<BotDifficulty, string> = { very_easy: 'Şaşkın Şakir', easy: 'Acemi Ali', medium: 'Hesapçı Hakan', hard: 'Emlak Kurdu' };
/** Strategy randomness is separate from authoritative dice/shuffles; reproducible per snapshot. */
export function seededRng(seed: number): Rng {
  let n = seed >>> 0;
  return { int(max) { n += 0x6d2b79f5; let x = n; x = Math.imul(x ^ x >>> 15, x | 1); x ^= x + Math.imul(x ^ x >>> 7, x | 61); return ((x ^ x >>> 14) >>> 0) % max; } };
}
