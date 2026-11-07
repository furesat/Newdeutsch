import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { COURSE } from '@/content/course';
import { COURSE_A2 } from '@/content/a2';
import { COURSE_B1 } from '@/content/b1';
import { buildingKind } from '@/lib/brain/district';
import type { DialogueBlock } from '@/types/content';
import { DialogueBlockView } from '@/features/lesson/blocks';
import { DialogueInterior } from '@/features/district/DialogueInterior';

afterEach(() => {
  cleanup();
  localStorage.clear();
});

const block: DialogueBlock = {
  type: 'dialogue',
  lines: [
    { speaker: 'Kellner', de: 'Was darf es sein?', tr: 'Ne alırsınız?' },
    { speaker: 'Gülben', de: 'Eine Melange, bitte.', tr: 'Bir melanj, lütfen.' },
  ],
};
const cafeModule = [...COURSE.modules, ...COURSE_A2.modules, ...COURSE_B1.modules].find((m) => buildingKind(m.id) === 'cafe')!;

describe('dialogue inside the building', () => {
  it('list view: plain dialogue, no interior', () => {
    const { container } = render(<DialogueBlockView block={block} moduleId={cafeModule.id} />);
    expect(screen.queryByRole('figure', { name: /Sahne:/ })).toBeNull();
    expect(container.querySelectorAll('ol > li')).toHaveLength(2);
  });

  it('neighbourhood view: the speakers stand inside the building; tapping a line highlights its speaker', async () => {
    localStorage.setItem('deutschweg:curriculum-view', 'map');
    const { container } = render(<DialogueBlockView block={block} moduleId={cafeModule.id} />);
    const fig = await screen.findByRole('figure', { name: /Sahne: .* içinde diyalog — Kellner, Gülben/ });
    expect(fig).toBeInTheDocument();
    const nameOf = () => container.querySelector('.district-speaker')?.closest('g')?.parentElement?.textContent;
    expect(nameOf()).toContain('Kellner');
    fireEvent.click(container.querySelectorAll('ol > li')[1]);
    expect(nameOf()).toContain('Gülben');
  });

  it('every building kind draws an interior without crashing', () => {
    const kinds = new Set([...COURSE.modules, ...COURSE_A2.modules, ...COURSE_B1.modules].map((m) => buildingKind(m.id)).filter(Boolean));
    for (const kind of kinds) {
      const { unmount } = render(<DialogueInterior kind={kind!} speakers={[{ name: 'Resi', gender: 'f' }]} label={`x ${kind}`} now={new Date(Date.UTC(2026, 0, 10, 20))} />);
      expect(screen.getByRole('figure', { name: `x ${kind}` })).toHaveTextContent('Resi');
      unmount();
    }
  });
});
