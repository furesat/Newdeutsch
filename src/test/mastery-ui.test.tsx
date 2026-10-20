// P0-05: "lesson worked through" and "skill shown" are different things and are shown apart.
import { render, screen, waitFor, cleanup } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { addEvidence, emptyEvidenceStore, type EvidenceInput, type EvidenceStore } from '@/lib/evidence';
import { SkillStatus } from '@/components/ui/SkillStatus';
import { summarize } from '@/lib/evidence';
import { COURSE_A2 } from '@/content/a2';
import { useStore } from '@/store/useStore';

const box = vi.hoisted(() => ({ store: null as unknown as EvidenceStore }));
vi.mock('@/lib/db', async (orig) => ({ ...(await orig<typeof import('@/lib/db')>()), loadEvidence: vi.fn(async () => box.store) }));

import ModuleDetail from '@/pages/ModuleDetail';

const DAY = 86_400_000;
const ev = (over: Partial<EvidenceInput>): EvidenceInput => ({ source: 'lesson', activityId: 'a', skill: 'grammar-in-context', strength: 'recall', firstAttempt: true, assistance: [], evaluation: 'objective', correct: true, ...over });

beforeEach(() => {
  cleanup();
  box.store = emptyEvidenceStore();
});

describe('SkillStatus', () => {
  it('names every status in words (not colour only)', () => {
    render(<SkillStatus summary={summarize([])} />);
    expect(screen.getByText('Henüz ölçülmedi')).toBeInTheDocument();
  });
});

describe('module page', () => {
  const m = COURSE_A2.modules[0];
  const view = () =>
    render(
      <MemoryRouter initialEntries={[`/module/${m.id}`]}>
        <Routes>
          <Route path="/module/:id" element={<ModuleDetail />} />
        </Routes>
      </MemoryRouter>,
    );

  it('a lesson that was clicked through without evidence is done but "not measured yet"', async () => {
    useStore.setState((s) => ({ progress: { ...s.progress, completedLessons: { [m.lessons[0].id]: true } } }));
    view();
    await waitFor(() => expect(screen.getAllByText(/Henüz ölçülmedi/).length).toBeGreaterThanOrEqual(m.lessons.length));
  });

  it('independent answers on two days show the skill as shown', async () => {
    const l = m.lessons[0].id;
    const t0 = Date.now() - 2 * DAY;
    let s = emptyEvidenceStore();
    s = addEvidence(s, ev({ ref: l, activityId: 'a' }), t0);
    s = addEvidence(s, ev({ ref: l, activityId: 'b', strength: 'recognition' }), t0);
    s = addEvidence(s, ev({ ref: l, activityId: 'c' }), Date.now());
    box.store = s;
    view();
    await waitFor(() => expect(screen.getAllByText('Gösterildi').length).toBeGreaterThan(0));
  });
});
