import { describe, it, expect } from 'vitest';
import { COURSE } from '@/content/course';
import { COURSE_A2 } from '@/content/a2';
import {
  buildPracticeRound,
  moduleWords,
  pickPracticeModule,
  practiceDoneToday,
  practiceSummary,
  recordPractice,
  wordPriority,
  type PracticeStore,
} from '@/lib/smartPractice';
import { sortIsValid } from '@/lib/spot';

function seeded(seed: number) {
  return () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };
}

describe('akıllı pratik', () => {
  it('every A1 module with vocabulary yields a round of valid questions', () => {
    for (const m of COURSE.modules) {
      const round = buildPracticeRound(COURSE, m.id, {}, 0, seeded(7));
      if (moduleWords(m).length < 4) {
        expect(round.items).toEqual([]);
        continue;
      }
      expect(round.items.length).toBeGreaterThanOrEqual(10);
      expect(round.keys).toHaveLength(round.items.length);
      for (const it of round.items) {
        if (it.kind === 'mc') {
          expect(it.correctIndex).toBeGreaterThanOrEqual(0);
          expect(new Set(it.options).size).toBe(it.options.length);
          expect(it.options.length).toBeGreaterThanOrEqual(2);
        } else if (it.kind === 'sort') {
          expect(sortIsValid(it)).toBe(true);
          expect(it.buckets).toEqual(['der', 'die', 'das']);
        } else {
          expect(it.kind).toBe('match');
        }
      }
    }
  });

  it('article questions only for singular nouns and with the right answer', () => {
    for (let s = 1; s < 30; s++) {
      for (const it of buildPracticeRound(COURSE, 'm03', {}, 0, seeded(s)).items) {
        if (it.kind !== 'mc' || !it.promptMd.startsWith('Artikel')) continue;
        expect(it.options).toEqual(['der', 'die', 'das']);
        expect(it.promptMd).not.toMatch(/\*\*(Eltern|Geschwister|Großeltern)\*\*/);
      }
    }
  });

  it('article sort round: singular nouns with their real article, no word twice in a round', () => {
    for (let s = 1; s < 20; s++) {
      const round = buildPracticeRound(COURSE, 'm03', {}, 0, seeded(s));
      const i = round.items.findIndex((x) => x.kind === 'sort');
      expect(i, `seed ${s}`).toBe(round.items.length - 1);
      const sort = round.items[i];
      if (sort.kind !== 'sort') continue;
      const words = moduleWords(COURSE.modules.find((m) => m.id === 'm03')!).concat(
        COURSE.modules.slice(0, 3).flatMap((m) => moduleWords(m)),
      );
      for (const [j, item] of sort.items.entries()) {
        const key = round.keys[i][j] ?? '';
        expect(key).toBeTruthy();
        const noun = item.text.split(' (')[0];
        expect(noun).not.toMatch(/^(Eltern|Geschwister|Großeltern)$/);
        expect(words.some((w) => w.article === sort.buckets[item.bucket] && w.de.startsWith(`${w.article} ${noun}`))).toBe(true);
      }
      expect(new Set(round.keys.flat()).size).toBe(round.keys.flat().length);
    }
  });

  it('every A1/A2 module whose nouns cover der, die and das ends with the article sort', () => {
    for (const course of [COURSE, COURSE_A2]) {
      for (const m of course.modules) {
        if (moduleWords(m).length < 4) continue;
        const idx = course.modules.indexOf(m);
        const pool = course.modules.slice(0, idx + 1).flatMap((x) => moduleWords(x));
        const covers = (['der', 'die', 'das'] as const).every((a) => pool.some((w) => w.article === a && w.de.startsWith(`${a} `)));
        for (let s = 1; s < 6; s++) {
          const round = buildPracticeRound(course, m.id, {}, 0, seeded(s));
          const last = round.items[round.items.length - 1];
          if (covers) expect(last?.kind, `${m.id} seed ${s}`).toBe('sort');
          if (last?.kind === 'sort') expect(round.keys[round.keys.length - 1]).toHaveLength(last.items.length);
        }
      }
    }
  });

  it('weak words come up more often than mastered ones', () => {
    const words = moduleWords(COURSE.modules.find((m) => m.id === 'm05')!);
    const weak = words[0].key;
    const store: PracticeStore = {};
    for (const w of words) store[w.key] = { seen: 6, wrong: 0, at: 0 };
    store[weak] = { seen: 6, wrong: 5, at: 0 };
    let hits = 0;
    for (let s = 1; s <= 40; s++) {
      if (buildPracticeRound(COURSE, 'm05', store, 10 * 86_400_000, seeded(s)).keys.flat().includes(weak)) hits++;
    }
    expect(hits).toBeGreaterThan(30);
    expect(wordPriority(store[weak], 1e12)).toBeGreaterThan(wordPriority(store[words[1].key], 1e12));
  });

  it('later modules mix in earlier words; stats and summary update', () => {
    const round = buildPracticeRound(COURSE, 'm08', {}, 0, seeded(3));
    expect(round.keys.flat().some((k) => !k.startsWith('m08:'))).toBe(true);
    const key = moduleWords(COURSE.modules.find((m) => m.id === 'm08')!)[0].key;
    let store = recordPractice({}, [key], false, 5);
    store = recordPractice(store, [key], true, 6);
    expect(store[key]).toEqual({ seen: 2, wrong: 1, at: 6 });
    expect(practiceSummary(COURSE, 'm08', store)).toMatchObject({ practiced: 1, weak: 1 });
  });

  it('daily task picks the studied module with most weak words, done after 10 answers today', () => {
    expect(pickPracticeModule(COURSE, [], {})?.moduleId).toBe('m00');
    const m3 = moduleWords(COURSE.modules.find((m) => m.id === 'm03')!);
    const store: PracticeStore = {};
    store[m3[0].key] = { seen: 3, wrong: 2, at: 0 };
    expect(pickPracticeModule(COURSE, ['m00', 'm01', 'm03'], store)).toEqual({ moduleId: 'm03', weak: 1 });
    const now = new Date(2026, 9, 6, 12).getTime();
    const today: PracticeStore = {};
    m3.slice(0, 9).forEach((w) => (today[w.key] = { seen: 1, wrong: 0, at: now - 1000 }));
    expect(practiceDoneToday(today, now)).toBe(false);
    today[m3[9].key] = { seen: 1, wrong: 0, at: now };
    expect(practiceDoneToday(today, now)).toBe(true);
  });
});
