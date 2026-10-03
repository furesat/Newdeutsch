import { describe, expect, it } from 'vitest';
import { COURSE } from '@/content/course';
import {
  answerArticle,
  articleHint,
  articleStats,
  buildArticleSession,
  collectArticleNouns,
  emptyArticleStore,
  normalizeArticleStore,
  type ArticleNoun,
} from './articles';
import { dayStartPlus } from './mistakes';

const nouns = collectArticleNouns(COURSE);
const find = (noun: string) => nouns.find((n) => n.noun === noun)!;

describe('article nouns from the course', () => {
  it('collects unique singular nouns with Turkish meaning and no article in the noun', () => {
    expect(nouns.length).toBeGreaterThan(120);
    expect(new Set(nouns.map((n) => n.noun)).size).toBe(nouns.length);
    for (const n of nouns) {
      expect(n.tr.trim()).toBeTruthy();
      expect(n.noun).not.toMatch(/^(der|die|das) /);
      expect(n.noun).not.toContain(' / ');
    }
  });
  it('drops plural-only "die" entries (die is not feminine there)', () => {
    for (const w of ['Eltern', 'Geschwister', 'Eier', 'Schuhe', 'Schmerzen', 'Handschuhe', 'Stiefel'])
      expect(nouns.some((n) => n.noun.startsWith(w))).toBe(false);
    expect(find('Bad').article).toBe('das');
  });
});

describe('article hints never contradict the answer', () => {
  it('gives suffix, compound and season hints', () => {
    expect(articleHint(find('Wohnung'), nouns)).toEqual({ kind: 'suffix', suffix: '-ung', article: 'die' });
    expect(articleHint(find('Krankenhaus'), nouns)).toEqual({ kind: 'compound', base: 'Haus', article: 'das' });
    expect(articleHint(find('Kühlschrank'), nouns)).toMatchObject({ kind: 'compound', base: 'Schrank' });
    expect(articleHint(find('Sommer'), nouns)?.kind).toBe('season');
  });
  it('stays silent on exceptions', () => {
    expect(articleHint(find('Käse'), nouns)).toBeNull(); // -e but der
    expect(articleHint(find('Auge'), nouns)).toBeNull(); // -e but das
  });
  it('every hint article equals the noun article', () => {
    for (const n of nouns) {
      const h = articleHint(n, nouns);
      if (h) expect(h.article, n.noun).toBe(n.article);
    }
  });
});

describe('Leitner boxes', () => {
  const now = new Date(2026, 9, 3, 10).getTime();
  it('moves up on correct, back to box 1 on wrong', () => {
    let s = answerArticle(emptyArticleStore(), 'Tisch', true, now);
    expect(s.items.Tisch).toMatchObject({ box: 1, dueAt: dayStartPlus(now, 1), right: 1 });
    s = answerArticle(s, 'Tisch', true, now);
    expect(s.items.Tisch).toMatchObject({ box: 2, dueAt: dayStartPlus(now, 2) });
    s = answerArticle(s, 'Tisch', false, now);
    expect(s.items.Tisch).toMatchObject({ box: 1, dueAt: dayStartPlus(now, 1), wrong: 1 });
  });
  it('builds a session of due items first, then new ones from unlocked modules only', () => {
    const list: ArticleNoun[] = [
      { noun: 'A', article: 'der', tr: 'a', moduleId: 'm01' },
      { noun: 'B', article: 'die', tr: 'b', moduleId: 'm01' },
      { noun: 'C', article: 'das', tr: 'c', moduleId: 'm09' },
    ];
    const store = { items: { B: { box: 2, dueAt: now - 1, right: 2, wrong: 0 } } };
    expect(buildArticleSession(list, store, ['m01'], now).map((n) => n.noun)).toEqual(['B', 'A']);
    expect(articleStats(list, store, ['m01'], now)).toMatchObject({ due: 1, fresh: 1, seen: 1 });
  });
  it('normalizes corrupt stores', () => {
    expect(normalizeArticleStore(null)).toEqual({ items: {} });
    expect(
      normalizeArticleStore({ items: { ok: { box: 3, dueAt: 1, right: 1, wrong: 0 }, bad: { box: 9, dueAt: 1, right: 0, wrong: 0 } } }),
    ).toEqual({ items: { ok: { box: 3, dueAt: 1, right: 1, wrong: 0 } } });
  });
});
