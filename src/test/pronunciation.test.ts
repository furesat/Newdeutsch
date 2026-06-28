import { describe, it, expect } from 'vitest';
import { scorePronunciation, similarity, levenshtein } from '@/lib/pronunciation';

describe('levenshtein / similarity', () => {
  it('birebir = 0 mesafe, 1 benzerlik', () => {
    expect(levenshtein('warte', 'warte')).toBe(0);
    expect(similarity('warte', 'warte')).toBe(1);
  });
  it('yakın kelimeler yüksek benzerlik verir', () => {
    expect(similarity('warte', 'warten')).toBeGreaterThan(0.8);
    expect(similarity('ich', 'falsch')).toBeLessThan(0.5);
  });
});

describe('scorePronunciation', () => {
  it('birebir söyleyiş %100 ve tüm kelimeler eşleşir', () => {
    const r = scorePronunciation('ich warte seit wochen', 'Ich warte seit Wochen');
    expect(r.score).toBe(100);
    expect(r.words.every((w) => w.matched)).toBe(true);
    expect(r.words).toHaveLength(4);
  });

  it('alakasız söyleyiş %0 verir', () => {
    const r = scorePronunciation('völlig falsch', 'Ich warte seit Wochen');
    expect(r.score).toBe(0);
    expect(r.words.every((w) => !w.matched)).toBe(true);
  });

  it('umlaut/ß ve yakın söyleyişe toleranslıdır', () => {
    // "fuenf" ~ "fünf", "groesse" ~ "Größe"
    const r = scorePronunciation('ich moechte fuenf', 'Ich möchte fünf');
    expect(r.score).toBe(100);
  });

  it('eksik kelimeyi işaretler ve kısmi puan verir', () => {
    const r = scorePronunciation('ich wohne wien', 'Ich wohne in Wien');
    // "in" söylenmedi → 3/4 eşleşir
    expect(r.score).toBe(75);
    const missed = r.words.filter((w) => !w.matched).map((w) => w.word.toLowerCase());
    expect(missed).toContain('in');
  });

  it('boş hedef güvenli şekilde 0 döner', () => {
    expect(scorePronunciation('etwas', '').score).toBe(0);
  });
});
