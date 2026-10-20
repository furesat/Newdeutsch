import { act, fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  DIFFICULTY,
  SEG_DEG,
  SOLVE_BONUS,
  WHEEL,
  canPickFinal,
  finalPicksComplete,
  fitsRound,
  finalPool,
  newFinal,
  roundPool,
  applySegment,
  boardRows,
  buyVowel,
  canBuyVowel,
  countLetter,
  guessConsonant,
  newRound,
  segmentAt,
  showHint,
  solutionMatches,
  solve,
  targetRotation,
} from '@/features/games/gluecksrad/logic';
import { GAME_LEVELS, gameWords, loadBest, saveBest, wordsFor } from '@/features/games/wordBank';
import { GAMES } from '@/features/games/catalog';
import { GAMES_COPY } from '@/features/games/copy';

vi.mock('@/lib/tts', async (orig) => ({ ...(await orig<typeof import('@/lib/tts')>()), speak: vi.fn() }));

describe('Glücksrad rules', () => {
  it('wheel lands exactly on the chosen segment', () => {
    let rot = 0;
    for (let i = 0; i < WHEEL.length; i++) {
      rot = targetRotation(rot, i, 5, (i % 3 - 1) * (SEG_DEG / 2 - 5));
      expect(segmentAt(rot)).toBe(i);
    }
  });

  it('counts German letters incl. umlauts and ß', () => {
    expect(countLetter('Straße', 'S')).toBe(1);
    expect(countLetter('Straße', 'ß')).toBe(1);
    expect(countLetter('Brötchen', 'Ö')).toBe(1);
    expect(countLetter('Brötchen', 'O')).toBe(0);
  });

  it('consonant hits score value × count; misses end the round after the limit', () => {
    let s = newRound('Guten Tag');
    const hit = guessConsonant(s, 'T', 500);
    expect(hit.outcome).toEqual({ type: 'hit', letter: 'T', count: 2, points: 1000 });
    s = hit.s;
    for (const l of ['X', 'Q', 'Z', 'K']) s = guessConsonant(s, l, 300).s;
    expect(s.misses).toBe(DIFFICULTY.normal.maxMisses);
    expect(s.status).toBe('lost');
  });

  it('vowels cost points; joker forgives one miss; bankrupt resets the round score', () => {
    let s = newRound('Hallo');
    expect(canBuyVowel(s)).toBe(false);
    s = guessConsonant(s, 'L', 300).s; // 600
    expect(canBuyVowel(s)).toBe(true);
    s = buyVowel(s, 'A').s;
    expect(s.roundScore).toBe(600 - DIFFICULTY.normal.vowelCost);
    s = applySegment(s, { kind: 'joker' }).s;
    const miss = guessConsonant(s, 'K', 300);
    expect(miss.outcome).toEqual({ type: 'miss', letter: 'K', usedJoker: true });
    expect(miss.s.misses).toBe(0);
    expect(applySegment(miss.s, { kind: 'bankrupt' }).s.roundScore).toBe(0);
  });

  it('solving accepts case/punctuation/ss variants and adds the bonus', () => {
    expect(solutionMatches('Wie geht’s? – Gut, danke.', 'wie gehts gut danke')).toBe(false);
    expect(solutionMatches('Auf Wiedersehen', 'auf  wiedersehen!')).toBe(true);
    expect(solutionMatches('die Straße', 'Die Strasse')).toBe(true);
    const r = solve(newRound('Guten Morgen'), 'guten morgen');
    expect(r.s.status).toBe('won');
    expect(r.s.roundScore).toBe(SOLVE_BONUS);
    expect(solve(newRound('Guten Morgen'), 'guten abend').s.misses).toBe(1);
  });

  it('revealing every letter wins the round', () => {
    let s = newRound('Bett');
    s = guessConsonant(s, 'B', 200).s;
    s = guessConsonant(s, 'T', 200).s;
    expect(s.status).toBe('playing');
    s = buyVowel(s, 'E').s;
    expect(s.status).toBe('won');
  });

  it('hint costs points unless two misses happened', () => {
    expect(showHint({ ...newRound('Haus'), roundScore: 500 }).roundScore).toBe(300);
    expect(showHint({ ...newRound('Haus'), roundScore: 500, misses: 2 }).roundScore).toBe(500);
  });

  it('difficulty changes tries, prices, given letters and the wheel', () => {
    const easy = newRound('Bahnhof', 'easy');
    expect(easy.maxMisses).toBe(5);
    expect(easy.guessed.has('N')).toBe(true);
    expect(newRound('Bahnhof', 'hard').guessed.size).toBe(0);
    for (const d of Object.values(DIFFICULTY)) expect(d.wheel).toHaveLength(12);
    expect(DIFFICULTY.easy.wheel.some((s) => s.kind === 'bankrupt')).toBe(false);
    expect(DIFFICULTY.hard.wheel.filter((s) => s.kind === 'bankrupt')).toHaveLength(2);
    expect(showHint({ ...easy, roundScore: 500 }).roundScore).toBe(500);
  });

  it('final round: RSTLNE given, exactly 3 consonants + 1 vowel', () => {
    const f = newFinal('Fernseher');
    expect([...'RSTLNE'].every((l) => f.guessed.has(l))).toBe(true);
    let picks: string[] = [];
    for (const l of ['R', 'A', 'O', 'B', 'C', 'D', 'F']) if (canPickFinal(picks, l)) picks = [...picks, l];
    expect(picks).toEqual(['A', 'B', 'C', 'D']);
    expect(finalPicksComplete(picks)).toBe(true);
  });

  it('rounds get longer words', () => {
    expect(fitsRound(5, false, 1)).toBe(true);
    expect(fitsRound(11, false, 1)).toBe(false);
    expect(fitsRound(11, false, 3)).toBe(true);
    expect(fitsRound(14, true, 5)).toBe(true);
  });

  it('board wraps by words', () => {
    expect(boardRows('Guten Morgen und guten Tag', 12).map((r) => r.join(''))).toEqual(['Guten Morgen', 'und guten', 'Tag']);
  });
});

describe('game word bank', () => {
  it('has playable German words with Turkish meanings on every level', () => {
    for (const lv of GAME_LEVELS) expect(wordsFor(lv).length, lv).toBeGreaterThan(40);
    for (const w of gameWords()) {
      expect(w.tr).not.toBe('');
      expect(w.de).toMatch(/^[A-Za-zÄÖÜäöüß' ,.!?’-]+$/);
      expect(w.tr).not.toMatch(/[\u{1F300}-\u{1FAFF}]/u);
    }
  });

  it('stores the best score per profile', () => {
    localStorage.clear();
    expect(saveBest('p1', 'gluecksrad', 800)).toBe(800);
    expect(saveBest('p1', 'gluecksrad', 300)).toBe(800);
    expect(loadBest('p2', 'gluecksrad')).toBe(0);
  });

  it('catalog lists 6 classic + 3 mini games with copy in three languages', () => {
    expect(GAMES.filter((g) => g.group === 'classic')).toHaveLength(6);
    expect(GAMES.filter((g) => g.group === 'mini')).toHaveLength(3);
    expect(new Set(GAMES.map((g) => g.font.family)).size).toBe(GAMES.length);
    for (const g of GAMES) for (const l of ['tr', 'de', 'en'] as const) expect(g.title[l] && g.text[l]).toBeTruthy();
    expect(Object.keys(GAMES_COPY.de).sort()).toEqual(Object.keys(GAMES_COPY.tr).sort());
    expect(Object.keys(GAMES_COPY.en).sort()).toEqual(Object.keys(GAMES_COPY.tr).sort());
  });
});

describe('Glücksrad UI', () => {
  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it('spins, lets you pick a consonant and shows the result', async () => {
    vi.useFakeTimers();
    const { default: Gluecksrad } = await import('@/features/games/gluecksrad/Gluecksrad');
    // Always land on segment 0 (300 points).
    vi.spyOn(Math, 'random').mockReturnValue(0);
    render(
      <MemoryRouter>
        <Gluecksrad />
      </MemoryRouter>,
    );
    expect(screen.getByRole('heading', { level: 1, name: 'Glücksrad' })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('radio', { name: /Kolay/ }));
    fireEvent.click(screen.getByRole('button', { name: /Şovu başlat/ }));
    expect(screen.getByText('Kalan hak: 5')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Çarkı çevir/ }));
    act(() => {
      vi.advanceTimersByTime(5000);
    });
    expect(screen.getByText(/300 puan – bir ünsüz seç/)).toBeInTheDocument();
    const keys = screen.getAllByRole('button').filter((b) => /\(ünsüz\)$/.test(b.getAttribute('aria-label') ?? '') && !(b as HTMLButtonElement).disabled);
    expect(keys.length).toBeGreaterThan(10);
    fireEvent.click(keys[0]);
    expect(screen.getByRole('img', { name: /Bulmaca tahtası/ })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Çarkı çevir/ })).not.toBeDisabled();
  });

  it('solving the puzzle shows the answer with its Turkish meaning', async () => {
    const { default: Gluecksrad } = await import('@/features/games/gluecksrad/Gluecksrad');
    vi.spyOn(Math, 'random').mockReturnValue(0);
    const first = roundPool('A1', 1)[0];
    render(
      <MemoryRouter>
        <Gluecksrad />
      </MemoryRouter>,
    );
    fireEvent.click(screen.getByRole('button', { name: /Şovu başlat/ }));
    fireEvent.click(screen.getByRole('button', { name: 'Çöz' }));
    fireEvent.change(screen.getByPlaceholderText('Cevabı Almanca yaz'), { target: { value: first.de } });
    fireEvent.click(screen.getByRole('button', { name: 'Gönder' }));
    expect(screen.getAllByText('Bravo! Çözdün.').length).toBeGreaterThan(0);
    expect(screen.getByText(first.tr)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Sonraki tur' })).toBeInTheDocument();
    expect(screen.getByText(/Herr Glitzer/, { selector: 'p' })).toBeInTheDocument();
  });

  it('plays a whole show: 5 rounds, the final round and the summary', async () => {
    vi.useFakeTimers();
    const { default: Gluecksrad } = await import('@/features/games/gluecksrad/Gluecksrad');
    vi.spyOn(Math, 'random').mockReturnValue(0);
    render(
      <MemoryRouter>
        <Gluecksrad />
      </MemoryRouter>,
    );
    fireEvent.click(screen.getByRole('button', { name: /Şovu başlat/ }));
    const used = new Set<string>();
    for (let n = 1; n <= 5; n++) {
      const w = roundPool('A1', n).find((x) => !used.has(x.de))!;
      used.add(w.de);
      fireEvent.click(screen.getByRole('button', { name: 'Çöz' }));
      fireEvent.change(screen.getByPlaceholderText('Cevabı Almanca yaz'), { target: { value: w.de } });
      fireEvent.click(screen.getByRole('button', { name: 'Gönder' }));
      fireEvent.click(screen.getByRole('button', { name: n < 5 ? 'Sonraki tur' : 'Finale geç' }));
    }
    expect(screen.getByText('Hazır harfler: R S T L N E')).toBeInTheDocument();
    const keys = () => screen.getAllByRole('button').filter((b) => /\((ünsüz|ünlü)\)$/.test(b.getAttribute('aria-label') ?? '') && !(b as HTMLButtonElement).disabled);
    for (let i = 0; i < 4 && keys().length; i++) {
      const k = keys().find((b) => (i < 3 ? /ünsüz/ : /ünlü/).test(b.getAttribute('aria-label')!))!;
      fireEvent.click(k);
    }
    act(() => {
      vi.advanceTimersByTime(500);
    });
    const fw = finalPool('A1').find((x) => !used.has(x.de))!;
    fireEvent.change(screen.getByPlaceholderText('Cevabı Almanca yaz'), { target: { value: fw.de } });
    fireEvent.click(screen.getByRole('button', { name: 'Gönder' }));
    expect(screen.getByText('Finali kazandın! +5000')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Şov bitti!' }));
    expect(screen.getByText('5/5 tur kazandın', { exact: false })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Yeni şov' })).toBeInTheDocument();
  });
});
