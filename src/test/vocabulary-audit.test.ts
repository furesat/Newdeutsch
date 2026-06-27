import { describe, expect, it } from 'vitest';
import { getDictionary, COURSE, getLesson } from '@/content/course';
import { isValidVocabularyItem, safeVocabularyId, vocabItemToVocabularyItem } from '@/lib/vocabulary';
import { getLessonVocabularyItems, isShortLearnablePair } from '@/lib/lessonVocabulary';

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

  it('lesson education vocabulary coverage includes short paired grammar table entries but not long sentences', () => {
    const dictionary = getDictionary();
    const byGerman = new Map(dictionary.map((entry) => [entry.de.toLowerCase(), entry]));

    expect(byGerman.get('sehr gut!')?.tr).toBe('çok iyi');
    expect(byGerman.get('wie geht es ihnen? – sehr gut, danke. und ihnen?')).toBeUndefined();
    expect(isShortLearnablePair('Sehr gut!')).toBe(true);
    expect(isShortLearnablePair('Wie geht es Ihnen? – Sehr gut, danke. Und Ihnen?')).toBe(false);
  });

  it('all explicit lesson vocab blocks have addable structured data', () => {
    const missing: string[] = [];
    let totalExplicitVocab = 0;
    for (const module of COURSE.modules) {
      for (const lesson of module.lessons) {
        let count = 0;
        for (const block of lesson.blocks) {
          if (block.type !== 'vocab') continue;
          count += block.items.length;
          for (const item of block.items) {
            const structured = vocabItemToVocabularyItem(item, {
              id: safeVocabularyId('A1', module.id, item.de),
              level: 'A1',
              lessonId: lesson.id,
              source: module.title,
            });
            if (!isValidVocabularyItem(structured)) missing.push(`${lesson.id}: ${item.de}`);
          }
        }
        totalExplicitVocab += count;
      }
    }

    expect(totalExplicitVocab).toBeGreaterThan(0);
    expect(missing).toEqual([]);
  });

  it('builds a validated current-lesson vocabulary panel list from explicit and short paired items', () => {
    const found = getLesson('m01-l1');
    expect(found).toBeDefined();
    const items = getLessonVocabularyItems(found!.module, found!.lesson);
    const byGerman = new Map(items.map((item) => [item.german.toLowerCase(), item]));

    expect(byGerman.get('hallo')?.turkish).toMatch(/merhaba/);
    expect(byGerman.get('sehr gut!')?.turkish).toBe('çok iyi');
    expect(byGerman.get('wie geht es ihnen? – sehr gut, danke. und ihnen?')).toBeUndefined();
    expect(items.every(isValidVocabularyItem)).toBe(true);
  });

  it('rejects empty Turkish meanings and Turkish text as German vocabulary', () => {
    expect(isValidVocabularyItem({ id: 'bad_empty_tr', german: 'obwohl', turkish: '', level: 'B1' })).toBe(false);
    expect(isValidVocabularyItem({ id: 'bad_turkish_de', german: 'yağmur', turkish: 'Regen', level: 'A1' })).toBe(false);
  });

  it('accepts complete German vocabulary with Turkish meaning', () => {
    expect(isValidVocabularyItem({ id: 'vocab_b1_obwohl_001', german: 'obwohl', turkish: '-e rağmen / rağmen', level: 'B1' })).toBe(true);
  });
});
