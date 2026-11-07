import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';

vi.mock('@/lib/brain/load', () => ({ loadBrain: vi.fn(async () => { throw new Error('no idb'); }) }));
// Sayfalar ilerlemeyi ve kayıtları IndexedDB'ye yazar; testte yok, bu yüzden yazanlar susturulur.
vi.mock('@/lib/sync', async (orig) => ({ ...(await orig<typeof import('@/lib/sync')>()), triggerSync: vi.fn() }));
vi.mock('@/lib/db', async (orig) => ({
  ...(await orig<typeof import('@/lib/db')>()),
  saveProgress: vi.fn(async () => undefined),
  saveProfileLearningSettings: vi.fn(async () => undefined),
  upsertCards: vi.fn(async () => undefined),
}));

import { COURSE } from '@/content/course';
import { SceneSlot } from '@/features/district/SceneSlot';
import { LessonScene } from '@/features/district/LessonScene';

afterEach(() => {
  cleanup();
  localStorage.clear();
});

const doctor = COURSE.modules.find((m) => m.id === 'm11')!;

describe('lesson inside the building scene', () => {
  it('list view: no scene', () => {
    const { container } = render(<SceneSlot module={doctor} />);
    expect(container.querySelector('figure')).toBeNull();
  });

  it('neighbourhood view: the module page opens in its building, with Vienna time and season', async () => {
    localStorage.setItem('deutschweg:curriculum-view', 'map');
    render(<SceneSlot module={doctor} />);
    expect(await screen.findByRole('figure', { name: /Sahne: Ordination, Viyana/ })).toBeInTheDocument();
  });

  it('shows the building sign and the Vienna moment', () => {
    render(<LessonScene module={doctor} now={new Date(Date.UTC(2026, 6, 1, 10))} />);
    expect(screen.getByRole('figure', { name: 'Sahne: Ordination, Viyana, gündüz, yaz' })).toHaveTextContent('Ordination');
    expect(screen.getByText('Viyana · gündüz · yaz')).toBeInTheDocument();
  });
});

describe('the building scene on the real pages', () => {
  it('module page: scene in neighbourhood view, none in list view', async () => {
    const { MemoryRouter, Route, Routes } = await import('react-router-dom');
    const { default: ModuleDetail } = await import('@/pages/ModuleDetail');
    const page = () => (
      <MemoryRouter initialEntries={['/module/m11']}>
        <Routes>
          <Route path="/module/:id" element={<ModuleDetail />} />
        </Routes>
      </MemoryRouter>
    );
    const { unmount } = render(page());
    expect(screen.queryByRole('figure', { name: /Sahne:/ })).toBeNull();
    unmount();
    localStorage.setItem('deutschweg:curriculum-view', 'map');
    render(page());
    expect(await screen.findByRole('figure', { name: /Sahne: Ordination/ })).toBeInTheDocument();
  });

  it('lesson page: scene on the first step only', async () => {
    const { fireEvent } = await import('@testing-library/react');
    const { MemoryRouter, Route, Routes } = await import('react-router-dom');
    const { default: LessonPage } = await import('@/pages/LessonPage');
    localStorage.setItem('deutschweg:curriculum-view', 'map');
    render(
      <MemoryRouter initialEntries={['/lesson/m11-l1']}>
        <Routes>
          <Route path="/lesson/:id" element={<LessonPage />} />
        </Routes>
      </MemoryRouter>,
    );
    expect(await screen.findByRole('figure', { name: /Sahne: Ordination/ })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Sonraki/ }));
    expect(screen.queryByRole('figure', { name: /Sahne:/ })).toBeNull();
  });

  it('the choice survives navigation when browser storage is blocked', async () => {
    const { readCurriculumView, writeCurriculumView } = await import('@/lib/curriculumView');
    const get = vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new Error('blocked');
    });
    const set = vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('blocked');
    });
    writeCurriculumView('map');
    expect(readCurriculumView()).toBe('map');
    get.mockRestore();
    set.mockRestore();
  });
});
