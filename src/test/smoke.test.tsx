import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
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

  it('App route list keeps the core learning features mounted', () => {
    const app = readFileSync(resolve(process.cwd(), 'src/App.tsx'), 'utf8');
    for (const route of [
      '/curriculum',
      '/module/:id',
      '/lesson/:id',
      '/review',
      '/exam',
      '/dictionary',
      '/vocabulary',
      '/grammar',
      '/music',
      '/music/:id',
      '/c1',
      '/c1/reference',
      '/c1/module/:moduleId',
      '/c1/lesson/:lessonId',
      '/c1/test/:moduleId',
      '/sprechen',
      '/settings',
    ]) {
      expect(app, route).toContain(`path="${route}"`);
    }
  });
});

describe('sayfa render (db-free)', () => {
  it('Onboarding hatasız render olur', () => {
    wrap(<Onboarding />);
    expect(screen.getByText(/hoş geldin/i)).toBeInTheDocument();
  });

  it('Curriculum A1 başlığı gerçek COURSE.modules sayısını gösterir', () => {
    wrap(<Curriculum />);
    expect(screen.getByText('Müfredat')).toBeInTheDocument();
    expect(screen.getByText(`${COURSE.modules.length} modüllük A1 yolculuğu`)).toBeInTheDocument();
    expect(screen.getByText('Temeller')).toBeInTheDocument();
  });

  it('Grammar referansı render olur', () => {
    wrap(<Grammar />);
    expect(screen.getByRole('heading', { level: 1, name: 'Gramer Bankası' })).toBeInTheDocument();
  });
});
