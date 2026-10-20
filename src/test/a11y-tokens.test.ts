// P2-04: article/status text colours meet WCAG AA (4.5:1) on the light and dark surfaces,
// and avatar initials pick a readable text colour.
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { textOn } from '@/components/ui/Avatar';
import { ACCENT_LIST } from '@/lib/theme';

const lum = (rgb: number[]) => {
  const [r, g, b] = rgb.map((v) => v / 255).map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const ratio = (a: number[], b: number[]) => {
  const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p);
  return (x + 0.05) / (y + 0.05);
};
const hex = (h: string) => [0, 2, 4].map((i) => parseInt(h.replace('#', '').slice(i, i + 2), 16));

function tokens(block: string) {
  const css = readFileSync('src/index.css', 'utf8');
  const body = css.slice(css.indexOf(block)).split('}')[0];
  const out: Record<string, number[]> = {};
  for (const m of body.matchAll(/--([a-z0-9-]+):\s*(\d+) (\d+) (\d+);/g)) out[m[1]] = [Number(m[2]), Number(m[3]), Number(m[4])];
  return out;
}

describe('colour tokens', () => {
  for (const [name, block] of [['light', ':root {'], ['dark', '.dark {']] as const) {
    it(`${name}: status + article colours ≥ 4.5:1 on bg and surface`, () => {
      const t = tokens(block);
      for (const k of ['c-teal', 'c-info', 'c-warn', 'c-danger', 'c-der', 'c-die', 'c-das']) {
        expect(t[k], k).toBeTruthy();
        expect(ratio(t[k], t.bg), `${k} on bg`).toBeGreaterThanOrEqual(4.5);
        expect(ratio(t[k], t.surface), `${k} on surface`).toBeGreaterThanOrEqual(4.5);
      }
    });
  }

  it('avatar initials (bold, large text) are readable on every accent', () => {
    for (const a of ACCENT_LIST) expect(ratio(hex(textOn(a.hex)), hex(a.hex)), a.key).toBeGreaterThanOrEqual(3);
  });
});
