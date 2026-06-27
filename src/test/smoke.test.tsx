import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Onboarding from '@/pages/Onboarding';
import Curriculum from '@/pages/Curriculum';
import Grammar from '@/pages/Grammar';
import { COURSE, C1_COURSE, getDictionary, getModule, getLesson } from '@/content/course';
import { getExam } from '@/content/exam';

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

describe('C1 kurs bütünlüğü', () => {
  it('C1 kursunda 14 modül vardır', () => {
    expect(C1_COURSE.level).toBe('C1');
    expect(C1_COURSE.modules).toHaveLength(14);
  });

  it('her C1 modülünde 3 ders ve dolu bir test vardır', () => {
    for (const m of C1_COURSE.modules) {
      expect(m.lessons.length).toBe(3);
      expect(m.test.items.length).toBeGreaterThan(0);
      expect(m.test.passScore).toBeGreaterThan(0);
      // Modül testi otomatik notlanabilir çoktan seçmeli sorulardan oluşur.
      expect(m.test.items.every((it) => it.kind === 'mc')).toBe(true);
    }
  });

  it('her C1 dersinde kelime ve hatırlatma kartı blokları vardır', () => {
    for (const m of C1_COURSE.modules) {
      for (const l of m.lessons) {
        expect(l.blocks.some((b) => b.type === 'vocab')).toBe(true);
        expect(l.blocks.some((b) => b.type === 'flashcards')).toBe(true);
      }
    }
  });

  it('getModule/getLesson C1 kimliklerini bulur', () => {
    expect(getModule('c1m01')?.title).toBeTruthy();
    expect(getLesson('c1m01-l1')?.module.id).toBe('c1m01');
  });

  it('C1 sınav provası 4 bölümden oluşur', () => {
    const exam = getExam('C1');
    expect(exam.id).toBe('exam-c1');
    expect(exam.sections).toHaveLength(4);
    expect(exam.sections.every((s) => s.items.length > 0)).toBe(true);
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
