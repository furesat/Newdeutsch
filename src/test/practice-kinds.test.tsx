import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { ExerciseItemView } from '@/features/exercise/ExerciseItem';
import { COURSE } from '@/content/course';
import { COURSE_A2 } from '@/content/a2';
import { COURSE_B1 } from '@/content/b1';
import { COURSE_EN_A1 } from '@/content/en';
import type { Exercise, SortItems, SpotError } from '@/types/content';
import { checkSpot, sortIsValid, spotCorrected, spotIsValid, spotTokens } from '@/lib/spot';

vi.mock('@/lib/sync', async (orig) => ({ ...(await orig<typeof import('@/lib/sync')>()), triggerSync: vi.fn() }));
vi.mock('@/lib/db', async (orig) => ({ ...(await orig<typeof import('@/lib/db')>()), saveProgress: vi.fn(async () => undefined) }));

const allItems = (): Exercise[] =>
  [COURSE, COURSE_A2, COURSE_B1, COURSE_EN_A1].flatMap((c) =>
    c.modules.flatMap((m) => [
      ...m.test.items,
      ...m.lessons.flatMap((l) => l.blocks.flatMap((b) => (b.type === 'exercise' ? b.items : []))),
    ]),
  );

describe('spot / sort helpers', () => {
  const item: SpotError = { kind: 'spot', sentence: 'Ich komme aus die Türkei.', wrongIndex: 3, fix: 'der' };
  it('tokenizes with punctuation kept apart', () => {
    expect(spotTokens('Hallo Mert! „Guten Morgen!“').map((t) => t.word)).toEqual(['Hallo', 'Mert', 'Guten', 'Morgen']);
  });
  it('builds the corrected sentence and checks index + correction', () => {
    expect(spotCorrected(item)).toBe('Ich komme aus der Türkei.');
    expect(checkSpot(item, 3, 'der')).toBe(true);
    expect(checkSpot(item, 3, 'die')).toBe(false);
    expect(checkSpot(item, 2, 'der')).toBe(false);
  });
  it('never accepts the unchanged wrong word, even when only an umlaut differs', () => {
    const umlaut: SpotError = { kind: 'spot', sentence: 'Er lasst sein Fahrrad reparieren.', wrongIndex: 1, fix: 'lässt' };
    expect(checkSpot(umlaut, 1, 'lasst')).toBe(false);
    expect(checkSpot(umlaut, 1, 'lässt')).toBe(true);
    expect(checkSpot(umlaut, 1, 'laesst')).toBe(true);
  });
});

describe('content: every spot and sort item is valid', () => {
  it('all courses', () => {
    for (const it of allItems()) {
      if (it.kind === 'spot') expect(spotIsValid(it), it.sentence).toBe(true);
      if (it.kind === 'sort') expect(sortIsValid(it), it.promptMd).toBe(true);
    }
  });
  // Konu konu: her eklenen konunun her dersinde yeni türler bulunur.
  const TOPICS: [string, string, Exercise['kind'][]][] = [
    ['m01', 'a2-m01', ['spot', 'sort']],
    ['m02', 'a2-m02', ['spot', 'sort', 'speak']],
    ['m03', 'a2-m03', ['spot', 'sort', 'speak']],
    ['m04', 'a2-m04', ['spot', 'sort', 'speak']],
    ['m05', 'a2-m05', ['spot', 'sort', 'speak']],
    ['m06', 'a2-m06', ['spot', 'sort', 'speak']],
    ['m07', 'a2-m07', ['spot', 'sort', 'speak']],
    ['m08', 'a2-m08', ['spot', 'sort', 'speak']],
    ['m09', 'a2-m09', ['spot', 'sort', 'speak']],
    ['m10', 'a2-m10', ['spot', 'sort', 'speak']],
    ['m11', 'a2-m11', ['spot', 'sort', 'speak']],
    ['m12', 'a2-m12', ['spot', 'sort', 'speak']],
    ['m13', 'a2-m13', ['spot', 'sort', 'speak']],
    ['m14', 'a2-m13', ['spot', 'sort', 'speak']],
  ];
  it.each(['b1-m01', 'b1-m02', 'b1-m03', 'b1-m04', 'b1-m05', 'b1-m06', 'b1-m07', 'b1-m08', 'b1-m09', 'b1-m10', 'b1-m11', 'b1-m12', 'b1-m13'])('B1 %s: each lesson has the new kinds', (id) => {
    for (const l of COURSE_B1.modules.find((x) => x.id === id)!.lessons) {
      const kinds = new Set(l.blocks.flatMap((b) => (b.type === 'exercise' ? b.items.map((i) => i.kind) : [])));
      for (const k of ['spot', 'sort', 'speak'] as const) expect(kinds.has(k), `${l.id} ${k}`).toBe(true);
    }
  });
  it.each(TOPICS)('topic %s / %s: each lesson has the new kinds', (a1, a2, need) => {
    for (const m of [COURSE.modules.find((x) => x.id === a1)!, COURSE_A2.modules.find((x) => x.id === a2)!]) {
      for (const l of m.lessons) {
        const kinds = new Set(l.blocks.flatMap((b) => (b.type === 'exercise' ? b.items.map((i) => i.kind) : [])));
        for (const k of need) expect(kinds.has(k), `${l.id} ${k}`).toBe(true);
      }
    }
  });
  it('English course: every lesson ends with a practice block that has the new kinds', () => {
    for (const m of COURSE_EN_A1.modules) for (const l of m.lessons) {
      const last = l.blocks[l.blocks.length - 1];
      expect(last.type === 'exercise' && last.title?.startsWith('Practice:'), l.id).toBe(true);
      const kinds = new Set(last.type === 'exercise' ? last.items.map((i) => i.kind) : []);
      for (const k of ['spot', 'sort', 'speak'] as const) expect(kinds.has(k), `${l.id} ${k}`).toBe(true);
    }
  });
  it('speak items: German text and a Turkish prompt', () => {
    for (const it of allItems()) if (it.kind === 'speak') {
      expect(it.text.trim().length, it.text).toBeGreaterThan(3);
      expect(it.tr.trim().length, it.text).toBeGreaterThan(3);
      expect(it.tr, it.text).not.toBe(it.text);
      // Yazılı cevapta tire yazılmak zorunda kalınmasın.
      expect(it.text, it.text).not.toMatch(/[–—]/);
    }
  });
  // Yazma taslakları ders + adım indeksiyle saklanır (lessonId#step): pekiştirme blokları
  // dersin sonuna eklenir ki önceki blokların indeksleri (ve kayıtlı taslaklar) kaymasın.
  it('practice blocks come last in their lesson', () => {
    for (const c of [COURSE, COURSE_A2, COURSE_B1, COURSE_EN_A1]) for (const m of c.modules) for (const l of m.lessons) {
      const i = l.blocks.findIndex((b) => b.type === 'exercise' && /^(Pekiştirme|Practice:)/.test(b.title ?? ''));
      if (i >= 0) expect(i, l.id).toBe(l.blocks.length - 1);
    }
  });
});

describe('UI', () => {
  it('spot: tap the wrong word, type the fix, check', () => {
    const onDone = vi.fn();
    render(<ExerciseItemView item={{ kind: 'spot', sentence: 'Ich heißt Gülben.', wrongIndex: 1, fix: 'heiße' }} onDone={onDone} />);
    fireEvent.click(screen.getByRole('button', { name: 'heißt' }));
    const input = screen.getByRole('textbox');
    fireEvent.change(input, { target: { value: 'heiße' } });
    fireEvent.click(screen.getByRole('button', { name: /Kontrol et/ }));
    expect(screen.getByText(/Harika, doğru/)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Devam/ }));
    expect(onDone).toHaveBeenCalledWith(true);
  });

  it('speak: without speech recognition the learner types the sentence instead', () => {
    const onDone = vi.fn();
    render(<ExerciseItemView item={{ kind: 'speak', text: 'Wo wohnst du?', tr: 'Nerede oturuyorsun?', fromMemory: true }} onDone={onDone} />);
    expect(screen.getByText('Nerede oturuyorsun?')).toBeInTheDocument();
    fireEvent.change(screen.getByRole('textbox'), { target: { value: 'Wo wohnst du?' } });
    fireEvent.click(screen.getByRole('button', { name: /Kontrol et/ }));
    fireEvent.click(screen.getByRole('button', { name: /Devam/ }));
    expect(onDone).toHaveBeenCalledWith(true);
  });

  it('sort: place every item, wrong placement is marked wrong', () => {
    const onDone = vi.fn();
    const item: SortItems = { kind: 'sort', buckets: ['A', 'B'], items: [{ text: 'x1', bucket: 0 }, { text: 'x2', bucket: 0 }, { text: 'y1', bucket: 1 }] };
    render(<ExerciseItemView item={item} onDone={onDone} />);
    const check = screen.getByRole('button', { name: /Kontrol et/ });
    expect(check).toBeDisabled();
    for (const [w, b] of [['x1', 'A'], ['x2', 'B'], ['y1', 'B']] as const) {
      fireEvent.click(screen.getByRole('button', { name: w }));
      fireEvent.click(screen.getByRole('button', { name: b }));
    }
    fireEvent.click(check);
    expect(screen.getByText(/Yanlış/)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Devam/ }));
    expect(onDone).toHaveBeenCalledWith(false);
  });
});
