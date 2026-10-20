import { act, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, describe, expect, it, vi } from 'vitest';
import type { SrsCard } from '@/types/progress';
import { DUELS, LEGENDS } from '@/features/games/wortschatz/content';
import {
  DAILY_NEW,
  advance,
  buildQueue,
  clozeOf,
  dailyWords,
  questionFor,
  rateAnswer,
  rollChest,
  stageFromCard,
  typedMatches,
  weakestWords,
} from '@/features/games/wortschatz/engine';
import { emptyStore, normalizeStore, weekKey } from '@/features/games/wortschatz/store';
import { allWords, levelDistricts } from '@/features/games/wortschatz/words';
import { WS_COPY } from '@/features/games/wortschatz/copy';

vi.mock('@/lib/tts', async (orig) => ({ ...(await orig<typeof import('@/lib/tts')>()), speak: vi.fn() }));
vi.mock('@/lib/sync', async (orig) => ({ ...(await orig<typeof import('@/lib/sync')>()), triggerSync: vi.fn() }));
vi.mock('@/lib/db', async (orig) => {
  const real = await orig<typeof import('@/lib/db')>();
  const kv = new Map<string, unknown>();
  return {
    ...real,
    upsertCards: vi.fn(async () => undefined),
    updateCard: vi.fn(async () => undefined),
    saveProgress: vi.fn(async () => undefined),
    db: {
      cards: { where: () => ({ equals: () => ({ toArray: async () => [] }) }) },
      kv: { get: async (k: string) => (kv.has(k) ? { key: k, value: kv.get(k) } : undefined), put: async (r: { key: string; value: unknown }) => void kv.set(r.key, r.value) },
    },
  };
});

const card = (over: Partial<SrsCard>): SrsCard => ({ id: 'x', front: '', back: '', moduleId: 'm01', ease: 2.5, intervalDays: 1, dueAt: 0, reps: 1, lapses: 0, createdAt: 0, ...over });

describe('Wortschatz words + content', () => {
  it('builds districts from the typed courses with SRS-compatible ids', () => {
    for (const lv of ['A1', 'A2', 'B1'] as const) expect(levelDistricts(lv).length).toBeGreaterThan(8);
    const words = allWords();
    expect(new Set(words.map((w) => w.id)).size).toBe(words.length);
    for (const w of words) {
      expect(w.id.startsWith('v:')).toBe(true);
      expect(w.tr).not.toBe('');
      expect(w.de).not.toMatch(/[çğıİşŞ]/);
      // The article is kept separately (otherwise the article swipe would show the answer).
      expect(w.de).not.toMatch(/^(der|die|das) \p{Lu}/u);
    }
  });

  it('every duel has exactly one answer among its pair; legends are unique', () => {
    for (const d of DUELS) {
      expect(d.pair).toContain(d.answer);
      expect(d.de).toContain('___');
    }
    expect(new Set(LEGENDS.map((l) => l.id)).size).toBe(LEGENDS.length);
    expect(LEGENDS.filter((l) => l.rarity === 'legendary').map((l) => l.id)).toEqual(['paradeiser', 'erdaepfel', 'semmel', 'sackerl', 'jaenner', 'servus']);
    expect(Object.keys(WS_COPY.de).sort()).toEqual(Object.keys(WS_COPY.tr).sort());
    expect(Object.keys(WS_COPY.en).sort()).toEqual(Object.keys(WS_COPY.tr).sort());
  });
});

describe('Wortschatz engine', () => {
  it('a word climbs at most one stage per day', () => {
    let m = advance(undefined, 1, true, '2026-10-20');
    expect(m.stage).toBe(2);
    m = advance(m, 2, true, '2026-10-20');
    expect(m.stage).toBe(2);
    m = advance(m, 2, true, '2026-10-21');
    expect(m.stage).toBe(3);
    m = advance(m, 3, false, '2026-10-22');
    expect(m).toMatchObject({ stage: 3, wrong: 1 });
  });

  it('rates answers automatically for the SRS', () => {
    expect(rateAnswer(false, 1000, false)).toBe('again');
    expect(rateAnswer(true, 1500, false)).toBe('good');
    expect(rateAnswer(true, 1500, true)).toBe('easy');
    expect(rateAnswer(true, 4000, false)).toBe('good');
    expect(rateAnswer(true, 9000, false)).toBe('hard');
    expect(rateAnswer(true, 9000, true)).toBe('good');
  });

  it('derives stages for existing learners and picks the question type per stage', () => {
    expect(stageFromCard(undefined)).toBe(1);
    expect(stageFromCard(card({ intervalDays: 3 }))).toBe(3);
    expect(stageFromCard(card({ intervalDays: 30 }))).toBe(5);
    const pool = allWords();
    const noun = pool.find((w) => w.article)!;
    const verb = pool.find((w) => !w.article && !w.de.includes(' '))!;
    expect(questionFor(noun, 1, undefined, 'normal', pool).kind).toBe('intro');
    expect(questionFor(noun, 2, undefined, 'sharp', pool)).toMatchObject({ kind: 'pick' });
    expect((questionFor(noun, 2, undefined, 'sharp', pool) as { choices: string[] }).choices).toHaveLength(4);
    expect(questionFor(noun, 3, undefined, 'normal', pool).kind).toBe('swipe');
    expect(questionFor(verb, 3, undefined, 'normal', pool).kind).toBe('build');
    expect(questionFor(noun, 4, card({ intervalDays: 10 }), 'normal', pool).kind).toBe('type');
    expect(['listen', 'cloze']).toContain(questionFor(noun, 5, undefined, 'normal', pool).kind);
  });

  it('mixes due, new (daily cap) and surprise words', () => {
    const words = allWords().slice(0, 80);
    const cards = new Map<string, SrsCard>();
    words.slice(0, 30).forEach((w) => cards.set(w.id, card({ id: w.id, dueAt: 0 })));
    words.slice(30, 50).forEach((w) => cards.set(w.id, card({ id: w.id, dueAt: Date.now() + 86_400_000 * 5, reps: 2 })));
    const store = emptyStore();
    const { queue, fresh } = buildQueue({ words, cards, store, now: Date.now(), size: 40, rnd: () => 0.3 });
    expect(queue).toHaveLength(40);
    expect(fresh.length).toBe(8);
    const capped = buildQueue({ words, cards, store: { ...store, day: { ...store.day, newWords: DAILY_NEW - 2 } }, now: Date.now(), size: 40 });
    expect(capped.fresh.length).toBe(2);
    expect(new Set(queue.map((w) => w.id)).size).toBe(queue.length);
  });

  it('daily challenge is the same for everybody on one day', () => {
    expect(dailyWords('2026-10-20').map((w) => w.id)).toEqual(dailyWords('2026-10-20').map((w) => w.id));
    expect(dailyWords('2026-10-20')).toHaveLength(10);
    expect(dailyWords('2026-10-21').map((w) => w.id)).not.toEqual(dailyWords('2026-10-20').map((w) => w.id));
  });

  it('typed answers, cloze, weakest words and chest', () => {
    expect(typedMatches('der Hund', { de: 'Hund' })).toBe(true);
    expect(typedMatches('strasse', { de: 'Straße' })).toBe(true);
    expect(typedMatches('Hand', { de: 'Hund' })).toBe(false);
    expect(clozeOf({ ...allWords()[0], de: 'Apfel', example: { de: 'Der Apfel ist rot.', tr: 'Elma kırmızı.' } })).toEqual({ sentence: 'Der ___ ist rot.', tr: 'Elma kırmızı.' });
    const words = allWords().slice(0, 5);
    const cards = new Map(words.map((w, i) => [w.id, card({ id: w.id, lapses: i, ease: 2.5 })]));
    expect(weakestWords(words, cards, 2).map((w) => w.id)).toEqual([words[4].id, words[3].id]);
    const r = rollChest([], 20, () => 0.01);
    expect(r).toMatchObject({ kind: 'card', duplicate: false });
    expect(rollChest([], 0, () => 0.99).kind).toBe('points');
  });

  it('store rolls over day and week and drops corrupt values', () => {
    const s = normalizeStore({ words: { a: { stage: 9, wrong: -1 }, b: 'x' }, day: { date: '2000-01-01', newWords: 15 }, boss: { week: '2000-W01', done: true, badges: ['2000-W01'] } });
    expect(s.words.a).toEqual({ stage: 5, wrong: 0, stepDay: undefined, mnemonic: undefined });
    expect(s.words.b).toBeUndefined();
    expect(s.day.newWords).toBe(0);
    expect(s.boss).toMatchObject({ week: weekKey(), done: false, badges: ['2000-W01'] });
  });
});

describe('Wortschatz UI', () => {
  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it('opens the menu, plays a round and reaches the chest', async () => {
    const { default: Game } = await import('@/features/games/wortschatz/Wortschatz');
    render(
      <MemoryRouter>
        <Game />
      </MemoryRouter>,
    );
    await waitFor(() => expect(screen.getByRole('heading', { level: 1, name: 'Wortschatz' })).toBeInTheDocument());
    expect(screen.getByText('Tagesschatz')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Tur oyna/ }));
    // First card: a new word (intro) with two Turkish choices.
    await waitFor(() => expect(screen.getByText(/Yeni kelime/)).toBeInTheDocument());
    const first = screen.getAllByRole('button').filter((b) => b.className.includes('ws-choice'));
    expect(first).toHaveLength(2);
    await act(async () => {
      fireEvent.click(first[0]);
    });
    await waitFor(() => expect(screen.getByRole('status')).toBeInTheDocument());
  });
});
