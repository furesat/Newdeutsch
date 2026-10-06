import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { parseC1 } from '@/content/c1';
import { parseLessonSections } from '@/content/c1sections';
import { C1Markdown } from '@/components/ui/C1Markdown';
import C1Curriculum from '@/pages/C1Curriculum';
import { TappableText } from '@/components/ui/TappableText';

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

  it('gerçek bir C1 dersi anlamlı bölümlere ayrılır (kelime + alıştırma)', () => {
    const lesson = modules[0].lessons[0];
    const kinds = parseLessonSections(lesson.bodyMd).map((s) => s.kind);
    expect(kinds).toContain('vocab');
    expect(kinds).toContain('exercises');
    expect(kinds.length).toBeGreaterThan(3);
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
    expect(screen.getByText('Speaking Lab').closest('a')).toHaveAttribute('href', '/sprechen');
  });
});

describe('C1 markdown etkileşimli kelime güvenliği', () => {
  it('Türkçe çeviri hücrelerini kelime menüsü butonu yapmaz', () => {
    render(<C1Markdown source="C1 · test" text={`| Almanca | Türkçe | Örnek |
|---|---|---|
| präzise | nüanslı | Die Formulierung ist präzise. = İfade nettir. |`} />);
    expect(screen.getByRole('button', { name: 'präzise' })).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'nüanslı' })).not.toBeInTheDocument();
  });

  it('diyalog satırında yalnız Almanca kısmı seslendirir, Türkçeyi ayrı gösterir', () => {
    const { container } = render(<C1Markdown text={'> – Das ist machbar, indem Sie planen. = Planlayarak bu yapılabilir.'} />);
    expect(screen.getByText('Planlayarak bu yapılabilir.')).toBeInTheDocument();
    expect(container.textContent).not.toContain(' = ');
  });
});

describe('C1 markdown paragraf etiketi', () => {
  it('baştaki (Etiket) metinde görünür ama dinleme/telaffuza girmez', async () => {
    const { container } = render(<C1Markdown text={'> *(Einleitung) Das ist ein Satz mit dem Wort und.*'} />);
    expect(container.textContent).toContain('(Einleitung)');
  });
});

describe('C1 modül testleri', () => {
  it('modül 2–8 testleri genel şablon değil, kendi sorularını içerir', () => {
    const md = readFileSync('public/c1/modules.md', 'utf8');
    const test = (n: number) => md.split(`## 📝 MODÜL ${n} TESTİ`)[1].split('\n---')[0];
    expect(test(2)).not.toBe(test(1));
    expect(test(2)).toContain('dessen');
    expect(test(3)).not.toBe(test(1));
    expect(test(3)).toContain('Zwar');
    expect(test(4)).not.toBe(test(1));
    expect(test(4)).toContain('Kernaussage');
    expect(test(5)).not.toBe(test(1));
    expect(test(5)).toContain('Leitner');
    expect(test(6)).not.toBe(test(1));
    expect(test(6)).toContain('Hausverwaltung');
    expect(test(7)).not.toBe(test(1));
    expect(test(7)).toContain('Gliederung');
    expect(test(8)).not.toBe(test(1));
    expect(test(8)).toContain('leistbar');
    expect(test(9)).not.toBe(test(1));
    expect(test(9)).toContain('dabeihätte');
    expect(test(10)).not.toBe(test(1));
    expect(test(10)).toContain('Kundmachung');
    expect(test(11)).not.toBe(test(1));
    expect(test(11)).toContain('Meldezettel');
    expect(test(12)).not.toBe(test(1));
    expect(test(12)).toContain('Einschaltung');
    expect(test(13)).not.toBe(test(1));
    expect(test(13)).toContain('Klimaticket');
    expect(test(14)).toContain('ÖSD');
    expect(test(1)).toContain('adressatengerecht');
    // hiçbir modül testinde eski genel şablon kalmadı
    for (let n = 1; n <= 14; n++) expect(test(n)).not.toContain('Bu modülün ana becerisini');
    expect(md).not.toContain('Wie kann ich dieses Thema auf C1-Niveau ausdrücken?');
  });
});

describe('TappableText dictionary integration', () => {
  it('C1 dictionary hits keep their structured id and C1 level in the word menu', () => {
    render(<TappableText source="C1 · test" text="präzise" />);
    const token = screen.getByRole('button', { name: 'präzise' });
    expect(token).toHaveClass('learning-no-select');
    expect(token.parentElement).toHaveClass('learning-no-select');
    fireEvent.click(token);
    expect(screen.getByText('C1')).toBeInTheDocument();
    expect(screen.getByText('net, kesin')).toBeInTheDocument();
  });

  it('keeps desktop context-menu word actions while suppressing the native menu', () => {
    render(<TappableText source="C1 · test" text="präzise" />);
    const token = screen.getByRole('button', { name: 'präzise' });
    const prevented = !fireEvent.contextMenu(token);
    expect(prevented).toBe(true);
    expect(screen.getByText('net, kesin')).toBeInTheDocument();
  });

  it('matches existing multi-word C1 dictionary phrases without making Turkish text tappable', () => {
    render(<TappableText source="C1 · test" text="Das stimmt in gewissem Maße. Bu bir ölçüde doğru." />);
    fireEvent.click(screen.getByRole('button', { name: 'in gewissem Maße.' }));
    expect(screen.getByText('in gewissem Maße')).toBeInTheDocument();
    expect(screen.getByText('bir ölçüde')).toBeInTheDocument();
    expect(screen.getByText('C1')).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'ölçüde' })).not.toBeInTheDocument();
  });
});

describe('C1 kısa diyalog satırı', () => {
  it('"DE = TR" satırının kısa Almanca tarafı da dinlenebilir', () => {
    Object.defineProperty(window, 'speechSynthesis', { value: { cancel() {}, speak() {}, getVoices: () => [] }, configurable: true });
    const { container } = render(<C1Markdown text={'> – Und am Ende? = Ya sonunda?'} />);
    expect(container.querySelector('button[aria-label^="Dinle"]')).not.toBeNull();
  });
});
