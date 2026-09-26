import { describe, expect, it } from 'vitest';
import { CHUNK_CATEGORY_LABELS, DIALECT_ITEMS, RECEPTION_CHUNKS } from '@/content/speaking';
import type { ChunkCategory } from '@/content/speaking';

const REGISTERS = ['singular', 'plural', 'neutral'];

describe('Sprechtrainer kalıp bankası', () => {
  it('her kalıpta zorunlu DE/TR/EN ve durum alanları dolu', () => {
    for (const c of RECEPTION_CHUNKS) {
      expect(c.de.trim(), c.id).not.toBe('');
      expect(c.tr.trim(), c.id).not.toBe('');
      expect(c.en.trim(), c.id).not.toBe('');
      expect(c.situation.trim(), c.id).not.toBe('');
      expect(REGISTERS, c.id).toContain(c.register);
      expect(Object.keys(CHUNK_CATEGORY_LABELS), c.id).toContain(c.category);
      if (c.focus !== undefined) expect(c.focus.trim(), c.id).not.toBe('');
    }
  });

  it('id’ler benzersiz ve kategoriyle uyumlu', () => {
    const ids = RECEPTION_CHUNKS.map((c) => c.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const c of RECEPTION_CHUNKS) expect(c.id).toMatch(new RegExp(`^rc-${c.category}-\\d{2}$`));
  });

  it('Almanca metinler de benzersiz (kopya kart yok)', () => {
    const de = RECEPTION_CHUNKS.map((c) => c.de);
    expect(new Set(de).size).toBe(de.length);
  });

  it('her kategoride en az iki kalıp var; gürültü/onarım ve anlatım güçlü', () => {
    const count = (cat: ChunkCategory) => RECEPTION_CHUNKS.filter((c) => c.category === cat).length;
    for (const cat of Object.keys(CHUNK_CATEGORY_LABELS) as ChunkCategory[]) {
      expect(count(cat), cat).toBeGreaterThanOrEqual(2);
    }
    expect(count('repair')).toBeGreaterThanOrEqual(5);
    expect(count('explain')).toBeGreaterThanOrEqual(5);
  });

  it('otelde Sie hitabı yok: kalıplar du/ihr kullanır', () => {
    for (const c of RECEPTION_CHUNKS) {
      expect(c.de, c.id).not.toMatch(/\b(Sie|Ihnen|Ihre[nmrs]?)\b/);
      expect(c.focus ?? '', c.id).not.toMatch(/\b(Sie|Ihnen)\b/);
    }
  });

  it('hitap etiketi metinle uyumlu', () => {
    for (const c of RECEPTION_CHUNKS) {
      const du = /\b(du|dir|dich|dein\w*)\b/i.test(c.de);
      const ihr = /\b(ihr|euch|euer|eure\w*)\b/i.test(c.de);
      if (c.register === 'singular') expect(du, c.id).toBe(true);
      if (c.register === 'plural') expect(ihr, c.id).toBe(true);
      if (c.register === 'neutral') expect(du || ihr, c.id).toBe(false);
    }
  });
});

describe('Avusturya/Salzburg anlama listesi', () => {
  it('alanlar dolu ve id’ler benzersiz', () => {
    const ids = DIALECT_ITEMS.map((d) => d.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const d of DIALECT_ITEMS) {
      for (const v of [d.heard, d.standard, d.tr, d.en]) expect(v.trim(), d.id).not.toBe('');
      expect(['austrian', 'bavarian-dialect']).toContain(d.variety);
    }
  });
});
