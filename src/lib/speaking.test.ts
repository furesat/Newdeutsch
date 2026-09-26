import { describe, expect, it } from 'vitest';
import { RECEPTION_CHUNKS } from '@/content/speaking';
import {
  SPEAK_MODULE_ID,
  SPEAK_SESSION_TARGET,
  blitzPool,
  cardFromChunk,
  chunkIdFromCardId,
  pickBlitzRound,
  pickNewChunks,
} from './speaking';

const NOW = 1_700_000_000_000;

describe('Sprechtrainer kart yardımcıları', () => {
  it('kalıptan ön=durum, arka=Almanca kart üretir', () => {
    const c = RECEPTION_CHUNKS[0];
    const card = cardFromChunk(c, NOW);
    expect(card.id).toBe(`s:${c.id}`);
    expect(card.front).toBe(c.situation);
    expect(card.back).toBe(c.de);
    expect(card.moduleId).toBe(SPEAK_MODULE_ID);
    expect(card.dueAt).toBe(NOW);
  });

  it('eksik alanlı kalıp kart olmaz', () => {
    expect(() => cardFromChunk({ ...RECEPTION_CHUNKS[0], tr: ' ' })).toThrow();
    expect(() => cardFromChunk({ ...RECEPTION_CHUNKS[0], de: '' })).toThrow();
  });

  it('profil önekli ve öneksiz id’den kalıp id’si çözülür', () => {
    expect(chunkIdFromCardId('p1::s:rc-checkin-01')).toBe('rc-checkin-01');
    expect(chunkIdFromCardId('s:rc-checkin-01')).toBe('rc-checkin-01');
    expect(chunkIdFromCardId('p1::v:m01:hallo')).toBeNull();
  });

  it('yeni kalıp dozu vadesi gelmiş kart sayısını hedefe tamamlar', () => {
    expect(pickNewChunks(RECEPTION_CHUNKS, [], NOW)).toHaveLength(SPEAK_SESSION_TARGET);
    const existing = RECEPTION_CHUNKS.slice(0, 5).map((c) => cardFromChunk(c, NOW - 1));
    const picked = pickNewChunks(RECEPTION_CHUNKS, existing, NOW);
    expect(picked).toHaveLength(SPEAK_SESSION_TARGET - 5);
    expect(picked[0].id).toBe(RECEPTION_CHUNKS[5].id);
    const notDue = existing.map((c) => ({ ...c, dueAt: NOW + 86_400_000 }));
    expect(pickNewChunks(RECEPTION_CHUNKS, notDue, NOW)).toHaveLength(SPEAK_SESSION_TARGET);
  });

  it('Blitz yalnızca tam cümle kullanır ve tekrarsız seçer', () => {
    expect(blitzPool(RECEPTION_CHUNKS).every((c) => !c.de.includes('…'))).toBe(true);
    const round = pickBlitzRound(RECEPTION_CHUNKS, 10, () => 0.42);
    expect(round).toHaveLength(10);
    expect(new Set(round.map((c) => c.id)).size).toBe(10);
  });
});
