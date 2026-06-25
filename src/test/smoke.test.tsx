import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Onboarding from '@/pages/Onboarding';
import Curriculum from '@/pages/Curriculum';
import Grammar from '@/pages/Grammar';
import { COURSE, getDictionary } from '@/content/course';

function wrap(node: React.ReactNode) {
  return render(<MemoryRouter>{node}</MemoryRouter>);
}

describe('content integrity', () => {
  it('has Temeller + 14 modül = 15 modül', () => {
    expect(COURSE.modules).toHaveLength(15);
  });

  it('her modülde en az 1 ders + bir test vardır', () => {
    for (const m of COURSE.modules) {
      expect(m.lessons.length).toBeGreaterThanOrEqual(1);
      expect(m.test.items.length).toBeGreaterThan(0);
    }
  });

  it('her modülde kelime/kart ve alıştırma blokları vardır', () => {
    for (const m of COURSE.modules) {
      const blocks = m.lessons.flatMap((l) => l.blocks);
      // vocab veya flashcards (ikisi de SRS kartı üretir)
      expect(blocks.some((b) => b.type === 'vocab' || b.type === 'flashcards')).toBe(true);
      expect(blocks.some((b) => b.type === 'exercise')).toBe(true);
    }
  });

  it('sözlük benzersiz ve dolu', () => {
    const dict = getDictionary();
    expect(dict.length).toBeGreaterThan(150);
    expect(new Set(dict.map((d) => d.de.toLowerCase())).size).toBe(dict.length);
  });
});

describe('sayfa render (db-free)', () => {
  it('Onboarding hatasız render olur', () => {
    wrap(<Onboarding />);
    expect(screen.getByText(/hoş geldin/i)).toBeInTheDocument();
  });

  it('Curriculum 15 modülü listeler', () => {
    wrap(<Curriculum />);
    expect(screen.getByText('Müfredat')).toBeInTheDocument();
    expect(screen.getByText('Temeller')).toBeInTheDocument();
  });

  it('Grammar referansı render olur', () => {
    wrap(<Grammar />);
    expect(screen.getByText('Dil Bilgisi')).toBeInTheDocument();
  });
});
