import { describe, expect, it } from 'vitest';
import { existsSync, readFileSync } from 'node:fs';
import { LANDING_COPY } from '@/features/landing/copy';
import { LANDING_FEATURE_IMAGES, LANDING_IMAGES } from '@/features/landing/images';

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

  it('landing photos exist in public/ (originals stay in docs/) and the share image is set', () => {
    for (const src of [...Object.values(LANDING_IMAGES), ...Object.values(LANDING_FEATURE_IMAGES)]) {
      expect(src).toMatch(/^\/images\/landing\/[\w-]+\.webp$/);
      expect(existsSync(`public${src}`), src).toBe(true);
    }
    expect(existsSync('public/images/landing/og.jpg')).toBe(true);
    expect(existsSync('public/images/landing/hero.png')).toBe(false);
    expect(readFileSync('index.html', 'utf8')).toContain('https://www.deutschda.org/images/landing/og.jpg');
  });
});
