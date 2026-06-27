import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { parseC1 } from '@/content/c1';
import C1Curriculum from '@/pages/C1Curriculum';

const md = readFileSync('public/c1/modules.md', 'utf8');

describe('C1 modül dokümanı ayrıştırma', () => {
  const modules = parseC1(md);

  it('14 modül ayrıştırır', () => {
    expect(modules.length).toBe(14);
    expect(modules.map((m) => m.num)).toEqual(Array.from({ length: 14 }, (_, i) => i + 1));
  });

  it('her modülde ders, test ve benzersiz id vardır', () => {
    for (const m of modules) {
      expect(m.lessons.length).toBeGreaterThanOrEqual(2);
      expect(m.testMd.length).toBeGreaterThan(10);
      expect(m.title.length).toBeGreaterThan(0);
      for (const l of m.lessons) {
        expect(l.bodyMd.length).toBeGreaterThan(20);
        expect(l.id).toMatch(/^c1-\d+-/);
      }
    }
    const ids = modules.flatMap((m) => m.lessons.map((l) => l.id));
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('EK/şablon bölümlerini modül saymaz (test gövdesine sızmaz)', () => {
    const last = modules[modules.length - 1];
    expect(last.num).toBe(14);
    expect(last.testMd).not.toContain('DERS ÜRETİM ŞABLONU');
  });
});

describe('C1 müfredat sayfası render', () => {
  it('başlık çökmeden render olur', () => {
    render(
      <MemoryRouter>
        <C1Curriculum />
      </MemoryRouter>,
    );
    expect(screen.getByText('C1 Almanca')).toBeInTheDocument();
  });
});
