import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import ModuleDetail from '@/pages/ModuleDetail';
import { COURSE, nextModuleOf } from '@/content/course';
import { useStore } from '@/store/useStore';

describe('sonraki modüle geçiş', () => {
  beforeEach(() => {
    const p = useStore.getState().progress;
    useStore.setState({ progress: { ...p, unlockedModules: COURSE.modules.map((m) => m.id) } });
  });

  it('nextModuleOf follows course order and ends at the last module', () => {
    const ids = COURSE.modules.map((m) => m.id);
    expect(nextModuleOf(ids[0])?.id).toBe(ids[1]);
    expect(nextModuleOf(ids[ids.length - 1])).toBeUndefined();
    expect(nextModuleOf('nope')).toBeUndefined();
  });

  it('/module/:id?test=1 opens the module test directly', () => {
    const m = COURSE.modules[1];
    render(
      <MemoryRouter initialEntries={[`/module/${m.id}?test=1`]}>
        <Routes>
          <Route path="/module/:id" element={<ModuleDetail />} />
        </Routes>
      </MemoryRouter>,
    );
    expect(screen.getByRole('button', { name: /kapat|close|schließen/i })).toBeInTheDocument();
  });
});

describe('modül kilidi (isteğe bağlı)', () => {
  it('modules are open unless the lock is switched on', async () => {
    const { isModuleOpen, studiedModuleIds } = await import('@/lib/moduleAccess');
    const progress = { unlockedModules: ['m00', 'm01'], completedLessons: { 'm05-l1': true } as Record<string, boolean> };
    expect(isModuleOpen(progress, {}, 'm09')).toBe(true);
    expect(isModuleOpen(progress, { moduleLock: false }, 'm09')).toBe(true);
    expect(isModuleOpen(progress, { moduleLock: true }, 'm09')).toBe(false);
    expect(isModuleOpen(progress, { moduleLock: true }, 'm01')).toBe(true);
    expect(studiedModuleIds(COURSE, progress)).toEqual(['m00', 'm01', 'm05']);
  });
});
