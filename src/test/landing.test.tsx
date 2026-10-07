import { describe, expect, it } from 'vitest';
import { LANDING_COPY } from '@/features/landing/copy';

const shape = (v: unknown): unknown =>
  Array.isArray(v) ? v.map(shape) : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, shape(x)])) : typeof v;

describe('landing copy', () => {
  it('tr, de and en have the same structure and no empty strings', () => {
    expect(shape(LANDING_COPY.de)).toEqual(shape(LANDING_COPY.tr));
    expect(shape(LANDING_COPY.en)).toEqual(shape(LANDING_COPY.tr));
    const strings = JSON.stringify(LANDING_COPY).match(/"[^"]*"/g) ?? [];
    expect(strings).not.toContain('""');
  });

  it('makes no price or official-endorsement claims and states independence', () => {
    for (const c of Object.values(LANDING_COPY)) {
      const all = JSON.stringify(c);
      expect(all).not.toMatch(/€|\$|kostenlos|ücretsiz|free of charge/i);
      expect(c.independent).toMatch(/Deutsch da!/);
      expect(c.faq.some((f) => /Goethe/.test(f.a))).toBe(true);
    }
  });
});
