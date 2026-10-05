import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { isAuthorOnlySection, parseC1Reference } from '@/content/c1reference';
import C1Reference from '@/pages/C1Reference';

const md = readFileSync('public/c1/reference.md', 'utf8');

describe('C1 referans dokümanı ayrıştırma', () => {
  const ref = parseC1Reference(md);

  it('doküman başlığını ve bölümleri ayrıştırır', () => {
    expect(ref.title.length).toBeGreaterThan(0);
    expect(ref.sections.length).toBeGreaterThanOrEqual(6);
  });

  it('bölüm id\'leri benzersizdir ve gövdeleri doludur', () => {
    const ids = ref.sections.map((s) => s.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const s of ref.sections) {
      expect(s.title.length).toBeGreaterThan(0);
      expect(s.bodyMd.length).toBeGreaterThan(10);
    }
  });

  it('yalnız uygulama sahibi / yapay zekâ için yazılmış bölümleri işaretler (öğrenciye gösterilmez)', () => {
    const hidden = ref.sections.filter((s) => isAuthorOnlySection(s.title)).map((s) => s.title);
    expect(hidden).toHaveLength(2);
    expect(hidden.some((t) => t.includes('BÖLÜM 0'))).toBe(true);
    expect(hidden.some((t) => t.includes('BÖLÜM 8'))).toBe(true);
    expect(isAuthorOnlySection('🟦 BÖLÜM 3 - EKSİKSİZ C1 DİL BİLGİSİ')).toBe(false);
  });

  it('### alt başlıkları bölüm sınırı olarak ayırmaz (gövdede kalır)', () => {
    const grammar = ref.sections.find((s) => s.title.includes('DİL BİLGİSİ'));
    expect(grammar).toBeTruthy();
    expect(grammar?.bodyMd).toContain('###');
  });
});

describe('C1 referans sayfası render', () => {
  it('başlık çökmeden render olur', () => {
    render(
      <MemoryRouter>
        <C1Reference />
      </MemoryRouter>,
    );
    expect(screen.getByText('C1 Referans')).toBeInTheDocument();
  });
});
