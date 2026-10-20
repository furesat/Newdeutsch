import { act, fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  RULES,
  blankExample,
  germanHints,
  guess,
  lettersIn,
  newWord,
  sessionPool,
  wordScore,
} from '@/features/games/galgenmaennchen/logic';
import type { GameWord } from '@/features/games/wordBank';

vi.mock('@/lib/tts', async (orig) => ({ ...(await orig<typeof import('@/lib/tts')>()), speak: vi.fn() }));

const apfel: GameWord = { de: 'Apfel', article: 'der', tr: 'elma', level: 'A1', category: 'Essen', phrase: false, plural: 'die Äpfel', example: { de: 'Der Apfel ist rot.', tr: 'Elma kırmızı.' } };

describe('Galgenmännchen rules', () => {
  it('hits, misses and the end of a word', () => {
    let s = newWord('Apfel', 'hard');
    expect(s.maxMisses).toBe(5);
    s = guess(s, 'A').s;
    expect(guess(s, 'A').hit).toBe(-1); // same letter twice is ignored
    for (const l of ['X', 'Q', 'Z', 'Y', 'W']) s = guess(s, l).s;
    expect(s.status).toBe('lost');
    let w = newWord('Apfel');
    for (const l of lettersIn('Apfel')) w = guess(w, l).s;
    expect(w.status).toBe('won');
    expect(wordScore(w, 'A1')).toBe(80);
    expect(wordScore({ ...w, hintsUsed: 2 }, 'C1')).toBe(150);
  });

  it('easy shows the first letter', () => {
    expect(newWord('Apfel', 'easy').guessed.has('A')).toBe(true);
    expect(newWord('Apfel', 'normal').guessed.size).toBe(0);
  });

  it('German hints come from the entry; Turkish only when allowed', () => {
    expect(blankExample(apfel)).toEqual({ de: 'Der ___ ist rot.', tr: 'Elma kırmızı.' });
    expect(blankExample({ ...apfel, example: { de: 'Ich esse gern Obst.', tr: '…' } })).toBeNull();
    const h = germanHints(apfel, RULES.normal);
    expect(h[0]).toEqual({ kind: 'shape', de: 'Ein Nomen (der, die oder das?) mit 5 Buchstaben.' });
    expect(h.map((x) => x.kind)).toEqual(['shape', 'example', 'plural', 'edges', 'turkish']);
    expect(germanHints(apfel, RULES.hard).some((x) => x.kind === 'turkish')).toBe(false);
  });

  it('every level has enough words', () => {
    for (const lv of ['A1', 'A2', 'B1', 'C1'] as const) expect(sessionPool(lv).length).toBeGreaterThan(30);
  });
});

describe('Galgenmännchen UI', () => {
  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it('plays 10 words, asks the article and shows the summary', async () => {
    vi.useFakeTimers();
    const { default: Game } = await import('@/features/games/galgenmaennchen/Galgenmaennchen');
    vi.spyOn(Math, 'random').mockReturnValue(0);
    render(
      <MemoryRouter>
        <Game />
      </MemoryRouter>,
    );
    expect(screen.getByRole('heading', { level: 1, name: 'Galgenmännchen' })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Başla' }));
    const pool = sessionPool('A1');
    const used = new Set<GameWord>();
    for (let n = 1; n <= 10; n++) {
      const w = pool.find((x) => !used.has(x))!;
      used.add(w);
      expect(screen.getByText(`Kelime ${n}/10`)).toBeInTheDocument();
      for (const l of lettersIn(w.de)) {
        const key = screen.queryByRole('button', { name: l });
        if (key && !(key as HTMLButtonElement).disabled) fireEvent.click(key);
      }
      expect(screen.getByText('Kurtardın!')).toBeInTheDocument();
      if (w.article) {
        fireEvent.click(screen.getByRole('button', { name: w.article }));
        expect(screen.getByText(/Doğru! \+30/)).toBeInTheDocument();
      }
      act(() => {
        vi.advanceTimersByTime(1000);
      });
      fireEvent.click(screen.getByRole('button', { name: n < 10 ? 'Sonraki kelime' : 'Sonuçları gör' }));
    }
    expect(screen.getByText('Oyun bitti!')).toBeInTheDocument();
    expect(screen.getByText(/10\/10 kelimeyi kurtardın/)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Yeni oyun' })).toBeInTheDocument();
  });
});
