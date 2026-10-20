// Audit §5.6: A2/B1 lesson words were labelled A1. The level must follow the course,
// while the stable ids (used to dedupe saved words) stay exactly as before.
import { describe, expect, it } from 'vitest';
import { COURSE } from '@/content/course';
import { COURSE_A2 } from '@/content/a2';
import { COURSE_B1 } from '@/content/b1';
import { getLessonVocabularyItems } from '@/lib/lessonVocabulary';
import { fixSavedWordLevel, levelOfModuleId, safeVocabularyId } from '@/lib/vocabulary';
import { cardFromVocabItem } from '@/lib/cards';

describe('vocabulary level follows the course', () => {
  it('maps module ids to levels', () => {
    expect(levelOfModuleId('m03')).toBe('A1');
    expect(levelOfModuleId('m00')).toBe('A1');
    expect(levelOfModuleId('a2-m01')).toBe('A2');
    expect(levelOfModuleId('b1-m13')).toBe('B1');
    expect(levelOfModuleId('c1-m2')).toBe('C1');
  });

  it('lesson vocabulary of A1/A2/B1 carries the right level and the legacy id', () => {
    for (const [course, level] of [[COURSE, 'A1'], [COURSE_A2, 'A2'], [COURSE_B1, 'B1']] as const) {
      const m = course.modules[1];
      const items = getLessonVocabularyItems(m, m.lessons[0]);
      expect(items.length).toBeGreaterThan(0);
      for (const it of items) {
        expect(it.level).toBe(level);
        expect(it.id).toBe(safeVocabularyId('A1', m.lessons[0].id, it.german));
      }
    }
  });

  it('SRS card ids do not change', () => {
    const m = COURSE_B1.modules[0];
    const block = m.lessons[0].blocks.find((b) => b.type === 'vocab');
    if (block?.type !== 'vocab') throw new Error('no vocab');
    const card = cardFromVocabItem(block.items[0], m.id);
    expect(card.id.startsWith(`v:${m.id}:`)).toBe(true);
  });

  it('repairs the level of already saved A2/B1 words without touching anything else', () => {
    const a2 = { id: 'vocab_a1_a2_m01_l1_der_urlaub', de: 'der Urlaub', tr: 'tatil', level: 'A1', addedAt: 1 };
    expect(fixSavedWordLevel(a2)).toEqual({ ...a2, level: 'A2' });
    const b1 = { id: 'vocab_a1_b1_m04_l2_die_ordination', de: 'die Ordination', tr: 'muayenehane', level: 'A1', addedAt: 2 };
    expect(fixSavedWordLevel(b1).level).toBe('B1');
    const a1 = { id: 'vocab_a1_m01_l1_hallo', de: 'Hallo', tr: 'merhaba', level: 'A1', addedAt: 3 };
    expect(fixSavedWordLevel(a1)).toBe(a1);
    const c1 = { id: 'x', de: 'Wort', tr: 'kelime', level: 'C1', addedAt: 4 };
    expect(fixSavedWordLevel(c1)).toBe(c1);
  });
});
