import { describe, expect, it } from 'vitest';
import { existsSync, readFileSync, statSync } from 'node:fs';
import { resolve } from 'node:path';

// Lilita One and Fredoka have no Ğ ğ İ Ş ş; the game ships tiny supplement fonts for exactly those letters.
const css = readFileSync(resolve(__dirname, '../ui/estate.css'), 'utf8');
const TR_RANGE = 'U+011E-011F, U+0130, U+015E-015F';

describe('Estate Wars Turkish letters in the display fonts', () => {
  it('every font list with Lilita One or Fredoka falls back to its Turkish supplement right after it', () => {
    const lists = [...css.matchAll(/font(?:-family)?:\s*([^;]+);/g)].map(m => m[1]);
    const lilita = lists.filter(l => l.includes("'Lilita One'"));
    const fredoka = lists.filter(l => l.includes("'Fredoka'"));
    expect(lilita.length).toBeGreaterThan(0);
    expect(fredoka.length).toBeGreaterThan(0);
    for (const l of lilita) expect(l).toContain("'Lilita One', 'EW Display TR'");
    for (const l of fredoka) expect(l).toContain("'Fredoka', 'EW Fredoka TR'");
  });

  it('the supplement fonts exist, stay tiny and only claim the five missing letters', () => {
    const faces = [...css.matchAll(/@font-face \{([^}]+)\}/g)].map(m => m[1]).filter(f => f.includes("'EW "));
    expect(faces).toHaveLength(4);
    for (const face of faces) {
      expect(face).toContain(`unicode-range: ${TR_RANGE}`);
      const file = resolve(__dirname, '../../../../public', face.match(/url\('\/([^']+)'\)/)![1]);
      expect(existsSync(file)).toBe(true);
      expect(statSync(file).size).toBeLessThan(4096);
    }
    // OFL: the modified fonts ship with their licence and never reuse the Reserved Font Name "Lilita".
    expect(existsSync(resolve(__dirname, '../../../../public/estate-wars/fonts/OFL.txt'))).toBe(true);
    expect(css).not.toMatch(/font-family: '[^']*Lilita[^']*'; src/);
  });
});
