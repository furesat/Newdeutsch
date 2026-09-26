// Sprechtrainer yardımcıları: kalıp → sesli üretim SRS kartı, günlük yeni kart
// dozu ve Blitz turu seçimi. Mevcut SRS (srs.ts) ve Dexie `cards` tablosunu kullanır.
import type { SpeakingChunk } from '@/content/speaking';
import type { SrsCard } from '@/types/progress';
import { isDue, newCard } from './srs';

export const SPEAK_MODULE_ID = 'speak';
/** Bir oturumda en fazla bu kadar kart vadesi gelmiş olacak şekilde yeni kalıp eklenir. */
export const SPEAK_SESSION_TARGET = 8;
export const BLITZ_ROUND_SIZE = 10;
export const BLITZ_SECONDS = 5;

export function speakCardId(chunkId: string): string {
  return `s:${chunkId}`;
}

/** Profil öneki olsun ya da olmasın kart id'sinden kalıp id'sini çıkarır. */
export function chunkIdFromCardId(cardId: string): string | null {
  const raw = cardId.includes('::') ? cardId.slice(cardId.indexOf('::') + 2) : cardId;
  return raw.startsWith('s:') ? raw.slice(2) : null;
}

/** Ön yüz = Türkçe durum ipucu, arka yüz = Almanca kalıp. Eksik alanlı kalıp kart olmaz. */
export function cardFromChunk(chunk: SpeakingChunk, now = Date.now()): SrsCard {
  if (!chunk.de?.trim() || !chunk.tr?.trim() || !chunk.situation?.trim()) {
    throw new Error('Eksik alanlı kalıp tekrar kartına eklenemez.');
  }
  return newCard({ id: speakCardId(chunk.id), front: chunk.situation, back: chunk.de, moduleId: SPEAK_MODULE_ID }, now);
}

/**
 * Henüz kartı olmayan kalıplardan, vadesi gelen kart sayısını hedefe tamamlayacak
 * kadarını banka sırasıyla seçer (her açılışta 63 kartı birden yığmamak için).
 */
export function pickNewChunks(chunks: SpeakingChunk[], existing: SrsCard[], now = Date.now()): SpeakingChunk[] {
  const have = new Set(existing.map((c) => chunkIdFromCardId(c.id)).filter(Boolean));
  const due = existing.filter((c) => isDue(c, now)).length;
  const room = Math.max(0, SPEAK_SESSION_TARGET - due);
  return chunks.filter((c) => !have.has(c.id)).slice(0, room);
}

/** Blitz yalnızca tam cümlelerle yapılır ("…" içeren anlatım çerçeveleri hariç). */
export function blitzPool(chunks: SpeakingChunk[]): SpeakingChunk[] {
  return chunks.filter((c) => !c.de.includes('…'));
}

export function pickBlitzRound(
  chunks: SpeakingChunk[],
  size = BLITZ_ROUND_SIZE,
  random: () => number = Math.random,
): SpeakingChunk[] {
  const pool = blitzPool(chunks).slice();
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return pool.slice(0, size);
}

export const REGISTER_LABELS: Record<SpeakingChunk['register'], string> = {
  formal: 'Sie',
  informal: 'du',
  neutral: 'Sie / du',
};
