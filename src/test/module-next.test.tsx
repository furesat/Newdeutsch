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
