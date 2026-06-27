import { describe, expect, it } from 'vitest';
import { getDictionary } from '@/content/course';
import { isValidVocabularyItem, safeVocabularyId, vocabItemToVocabularyItem } from '@/lib/vocabulary';

describe('static vocabulary audit', () => {
  it('dictionary vocabulary has stable ids, levels, and Turkish meanings', () => {
    const entries = getDictionary();
    const ids = new Set<string>();
    const duplicates = new Set<string>();
    const invalid: string[] = [];

    for (const entry of entries) {
      const item = vocabItemToVocabularyItem(entry, {
        id: entry.id ?? safeVocabularyId(entry.level ?? 'A1', entry.moduleId, entry.de),
        level: entry.level ?? 'A1',
        lessonId: entry.moduleId,
        source: entry.moduleTitle,
      });
      if (!isValidVocabularyItem(item)) invalid.push(`${entry.moduleId}: ${entry.de}`);
      if (ids.has(item.id)) duplicates.add(item.id);
      ids.add(item.id);
      if (entry.example?.de) expect(entry.example.tr, `${entry.de} exampleTr`).toMatch(/\p{L}/u);
    }

    expect(invalid).toEqual([]);
    expect([...duplicates]).toEqual([]);
  });

  it('rejects empty Turkish meanings and Turkish text as German vocabulary', () => {
    expect(isValidVocabularyItem({ id: 'bad_empty_tr', german: 'obwohl', turkish: '', level: 'B1' })).toBe(false);
    expect(isValidVocabularyItem({ id: 'bad_turkish_de', german: 'yağmur', turkish: 'Regen', level: 'A1' })).toBe(false);
  });

  it('accepts complete German vocabulary with Turkish meaning', () => {
    expect(isValidVocabularyItem({ id: 'vocab_b1_obwohl_001', german: 'obwohl', turkish: '-e rağmen / rağmen', level: 'B1' })).toBe(true);
  });
});
