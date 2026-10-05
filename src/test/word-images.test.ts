import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { resolve } from 'node:path';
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
      expect(w.img).toMatch(/^\/images\/(words|generated-2026-10\/words)\/.+\.webp$/);
      expect(existsSync(resolve('public' + w.img))).toBe(true);
    }
  });
  it('kimlikler benzersiz', () => {
    expect(new Set(WORD_IMAGES.map((w) => w.id)).size).toBe(WORD_IMAGES.length);
  });
  it('güne göre sabit seçim', () => {
    const d = new Date(2026, 8, 28, 9);
    expect(wordImageOfDay(d)).toBe(wordImageOfDay(new Date(2026, 8, 28, 22)));
  });
});

describe('A1 kelime kartı görselleri', () => {
  it('her eşleme bir dosyaya ve bir A1 kelimesine karşılık gelir', async () => {
    const { VOCAB_IMAGE_KEYS, vocabImage } = await import('@/content/vocabImages');
    const { COURSE } = await import('@/content/course');
    const words = new Set<string>();
    for (const m of COURSE.modules)
      for (const l of m.lessons)
        for (const b of l.blocks) if (b.type === 'vocab') for (const it of b.items) words.add(it.de.replace(/^(der|die|das)\s+/, '').toLowerCase());
    for (const k of VOCAB_IMAGE_KEYS) {
      expect(words.has(k)).toBe(true);
      const src = vocabImage(k)!;
      expect(existsSync(resolve('public' + src))).toBe(true);
    }
    expect(vocabImage('die Mutter')).toBe('/images/vocab/mutter.webp');
    expect(vocabImage('der Quadratmeter')).toBeUndefined();
  });
});

describe('vocabImage parçalı kelimeler', () => {
  it('"A / B" ve "→" biçimlerinde ilk eşleşeni bulur', async () => {
    const { vocabImage } = await import('@/content/vocabImages');
    expect(vocabImage('das Kind → die Kinder')).toBe('/images/vocab/kind.webp');
    expect(vocabImage('das Obst / die Kasse')).toBe('/images/vocab/kasse.webp');
  });
});

describe('PWA önbelleği', () => {
  it('/images altındaki fotoğraflar önceden indirilmez (precache dışı)', () => {
    const cfg = readFileSync(resolve('vite.config.ts'), 'utf8');
    expect(cfg).toMatch(/globIgnores:\s*\[\s*'images\/\*\*'\s*\]/);
  });
});

describe('Yayınlanan kelime görselleri', () => {
  it('public/images/vocab yalnız küçültülmüş WebP içerir (1024 px PNG orijinaller docs/image-originals altında)', () => {
    const files = readdirSync(resolve('public/images/vocab'));
    expect(files.filter((f) => !f.endsWith('.webp'))).toEqual([]);
  });
});
