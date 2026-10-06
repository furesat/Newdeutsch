import { describe, it, expect } from 'vitest';
import { COURSE } from '@/content/course';
import type { Exercise } from '@/types/content';
import { sameSentence } from '@/lib/answer';

const lessons = COURSE.modules.filter((m) => m.id !== 'm00' && m.id !== 'm14').flatMap((m) => m.lessons);
// Temeller ve genel tekrar modülü: ders bazında değil, modül bazında karma alıştırma
const edgeModules = COURSE.modules.filter((m) => m.id === 'm00' || m.id === 'm14');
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

describe('A1 modül testleri', () => {
  it('m01–m14 testlerinde dinleme, doğru/yanlış, eşleştirme ve cümle dizme var', () => {
    for (const m of COURSE.modules.filter((x) => x.id !== 'm00')) {
      const items = m.test.items;
      const kinds = items.map((e) => e.kind);
      for (const k of ['tf', 'match', 'order'] as const) expect(kinds, m.id).toContain(k);
      expect(items.some((e) => e.kind === 'mc' && !!e.audioText), m.id).toBe(true);
      for (const e of items) if (e.kind === 'order') expect(sameSentence(e.words.join(' '), e.answer), m.id).toBe(true);
      expect(items.filter((e) => e.kind === 'translate').length / items.length, m.id).toBeLessThan(0.75);
    }
  });
});

describe('A1 dilbilgisi başvurusu', () => {
  it('Dativ, yer edatları, Dativ zamirleri ve war/hatte konuları var', async () => {
    const { GRAMMAR } = await import('@/content/grammar');
    const titles = GRAMMAR.map((g) => g.title).join(' | ');
    for (const t of ['Dativ (temel)', 'Yer edatları + Dativ', 'Dativ zamirleri', 'war & hatte']) expect(titles).toContain(t);
    expect(new Set(GRAMMAR.map((g) => g.id)).size).toBe(GRAMMAR.length);
  });

  it('Temeller ve Modül 14 de dinleme, eşleştirme, doğru/yanlış ve dizme içerir; çeviri yarıdan az', () => {
    for (const m of edgeModules) {
      const items = m.lessons.flatMap((l) => l.blocks).flatMap((b) => (b.type === 'exercise' ? b.items : []));
      const kinds = new Set(items.map((e) => e.kind));
      for (const k of ['match', 'order', 'tf']) expect(kinds.has(k as never), `${m.id} ${k}`).toBe(true);
      expect(items.some((e) => e.kind === 'mc' && !!e.audioText), `${m.id} listening`).toBe(true);
      expect(items.filter((e) => e.kind === 'translate').length / items.length, m.id).toBeLessThan(0.5);
    }
  });
});
