// Teacher review (audit §10.3 item 2): one noun keeps one article and one plural in every
// course, the article field matches a written article, and every entry has a meaning.
import { describe, expect, it } from 'vitest';
import { TYPED_COURSES } from '@/content/course';
import type { VocabItem } from '@/types/content';

const items: { where: string; v: VocabItem }[] = TYPED_COURSES.flatMap((c) =>
  c.modules.flatMap((m) =>
    m.lessons.flatMap((l) => l.blocks.flatMap((b) => (b.type === 'vocab' ? b.items.map((v) => ({ where: l.id, v })) : [])))));
const noun = (de: string) => de.trim().replace(/^(der|die|das)\s+/, '');
const plural = (p: string) => p.trim().replace(/^die\s+/, '');
// Same spelling, different word: article or plural may differ by meaning (der/die See, Bank → Banken/Bänke).
const HOMONYMS = new Set(['See', 'Bank', 'Band', 'Leiter', 'Steuer', 'Tor', 'Schild', 'Kiefer', 'Gehalt', 'Erbe', 'Golf', 'Mutter', 'Wort']);

describe('vocabulary consistency across courses', () => {
  it('has entries to check', () => expect(items.length).toBeGreaterThan(2000));

  it('gives each noun one article', () => {
    const seen = new Map<string, Set<string>>();
    for (const { v } of items) if (v.article && !HOMONYMS.has(noun(v.de))) seen.set(noun(v.de), (seen.get(noun(v.de)) ?? new Set()).add(v.article));
    expect([...seen].filter(([, a]) => a.size > 1).map(([n]) => n)).toEqual([]);
  });

  it('gives each noun one plural', () => {
    const seen = new Map<string, Set<string>>();
    for (const { v } of items) if (v.article && v.plural && !HOMONYMS.has(noun(v.de))) seen.set(noun(v.de), (seen.get(noun(v.de)) ?? new Set()).add(plural(v.plural)));
    expect([...seen].filter(([, p]) => p.size > 1).map(([n]) => n)).toEqual([]);
  });

  it('keeps a written article equal to the article field', () => {
    const bad = items.filter(({ v }) => {
      const written = /^(der|die|das)\s/.exec(v.de)?.[1];
      return written && v.article && written !== v.article;
    });
    expect(bad.map(({ where, v }) => `${where}: ${v.de}`)).toEqual([]);
  });

  it('writes plurals with die', () => {
    const bad = items.filter(({ v }) => v.plural && !v.plural.startsWith('die ') && v.plural !== '—');
    expect(bad.map(({ where, v }) => `${where}: ${v.plural}`)).toEqual([]);
  });

  it('never leaves a meaning empty', () => {
    expect(items.filter(({ v }) => !v.tr.trim()).map(({ where, v }) => `${where}: ${v.de}`)).toEqual([]);
  });
});
