import { describe, expect, it } from 'vitest';
import { recallAnswers, recallVerdict } from './recall';

describe('recall verdict (teacher review: the article is part of the noun)', () => {
  it('keeps the old answer list', () => {
    expect(recallAnswers('der Tisch (masa)')).toEqual({ answer: 'der Tisch', alts: ['Tisch'] });
  });
  it('right word + right article → correct', () => {
    expect(recallVerdict('der tisch', 'der Tisch')).toEqual({ kind: 'correct', article: 'der' });
  });
  it('right word, no article → article-missing (word recalled, article not shown)', () => {
    expect(recallVerdict('Tisch', 'der Tisch')).toEqual({ kind: 'article-missing', article: 'der' });
  });
  it('right word, wrong article → article-wrong', () => {
    expect(recallVerdict('das Tisch', 'der Tisch')).toEqual({ kind: 'article-wrong', article: 'der' });
  });
  it('wrong word → wrong; empty → wrong', () => {
    expect(recallVerdict('Stuhl', 'der Tisch').kind).toBe('wrong');
    expect(recallVerdict('  ', 'der Tisch').kind).toBe('wrong');
  });
  it('sentences starting with der/die/das are not noun cards (Codex review)', () => {
    expect(recallVerdict('ist meine Familie', 'Das ist meine Familie.').kind).toBe('wrong');
    expect(recallVerdict('Das ist meine Familie', 'Das ist meine Familie.').kind).toBe('correct');
    expect(recallAnswers('Das ist meine Familie.').alts).toEqual([]);
    expect(recallVerdict('Familie', 'die familie').kind).toBe('wrong');
  });
  it('words without article stay simple; umlaut tolerance kept', () => {
    expect(recallVerdict('fuenf', 'fünf')).toEqual({ kind: 'correct' });
    expect(recallVerdict('Guten Morgen', 'Guten Morgen!').kind).toBe('correct');
  });
});
