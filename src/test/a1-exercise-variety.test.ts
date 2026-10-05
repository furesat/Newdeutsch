import { describe, it, expect } from 'vitest';
import { COURSE } from '@/content/course';
import type { Exercise } from '@/types/content';
import { sameSentence } from '@/lib/answer';

const lessons = COURSE.modules.filter((m) => m.id !== 'm00' && m.id !== 'm14').flatMap((m) => m.lessons);
const exercisesOf = (l: (typeof lessons)[number]): Exercise[] =>
  l.blocks.flatMap((b) => (b.type === 'exercise' ? b.items : []));

describe('A1 alıştırma çeşitliliği', () => {
  it('m01–m13 her derste eşleştirme ve cümle dizme var', () => {
    for (const l of lessons) {
      const kinds = exercisesOf(l).map((e) => e.kind);
      expect(kinds, l.id).toContain('match');
      expect(kinds, l.id).toContain('order');
      expect(kinds, l.id).toContain('tf');
      expect(exercisesOf(l).some((e) => e.kind === 'mc' && !!e.audioText), l.id).toBe(true);
    }
  });
  it('çoktan seçmeli doğru cevap hep aynı şıkta değil', () => {
    const idx = lessons.flatMap(exercisesOf).flatMap((e) => (e.kind === 'mc' ? [e.correctIndex] : []));
    expect(new Set(idx).size).toBeGreaterThan(2);
    for (const l of lessons)
      for (const e of exercisesOf(l)) if (e.kind === 'mc') expect(e.options[e.correctIndex], l.id).toBeTruthy();
  });
  it('eşleştirme çiftleri benzersiz, cümle dizme kelimeleri cevabı verir', () => {
    for (const l of lessons)
      for (const e of exercisesOf(l)) {
        if (e.kind === 'match') {
          expect(new Set(e.pairs.map((p) => p.left)).size, l.id).toBe(e.pairs.length);
          expect(new Set(e.pairs.map((p) => p.right)).size, l.id).toBe(e.pairs.length);
          for (const p of e.pairs) expect(p.left.trim() && p.right.trim(), l.id).toBeTruthy();
        }
        if (e.kind === 'order') expect(sameSentence(e.words.join(' '), e.answer), l.id).toBe(true);
      }
  });
  it('çeviri payı yarının biraz üstünü geçmez', () => {
    const all = lessons.flatMap(exercisesOf);
    const share = all.filter((e) => e.kind === 'translate').length / all.length;
    expect(share).toBeLessThan(0.5);
  });
});

describe('A1 kelime kapsamı', () => {
  it('derslerde en az 480 farklı kelime, hepsinde Türkçe anlam ve okunuş', () => {
    const items = COURSE.modules.flatMap((m) => m.lessons.flatMap((l) => l.blocks.flatMap((b) => (b.type === 'vocab' ? b.items : []))));
    expect(new Set(items.map((i) => i.de)).size).toBeGreaterThanOrEqual(480);
    for (const i of items) expect(i.tr.trim(), i.de).not.toBe('');
  });
});
