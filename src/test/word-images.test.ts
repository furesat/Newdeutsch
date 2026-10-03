import { describe, it, expect } from 'vitest';
import { WORD_IMAGES, wordImageOfDay } from '@/content/wordImages';
import { isValidSavedWord } from '@/lib/vocabulary';

describe('Wort im Bild', () => {
  it('her kelimenin Türkçesi, örneği ve görseli var; artikel kelimeyle uyumlu', () => {
    for (const w of WORD_IMAGES) {
      expect(w.tr.trim()).not.toBe('');
      expect(w.de.startsWith(`${w.article} `)).toBe(true);
      expect(w.example.de).toMatch(/\S/);
      expect(isValidSavedWord({ de: w.de, tr: w.tr, addedAt: 1 })).toBe(true);
      expect(w.img).toMatch(/^\/images\/words\/.+\.webp$/);
    }
  });
  it('güne göre sabit seçim', () => {
    const d = new Date(2026, 8, 28, 9);
    expect(wordImageOfDay(d)).toBe(wordImageOfDay(new Date(2026, 8, 28, 22)));
  });
});
