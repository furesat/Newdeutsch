import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';
import { COURSE } from '@/content/course';

vi.mock('@/lib/db', async (orig) => ({ ...(await orig<typeof import('@/lib/db')>()), countDue: vi.fn(async () => 0), loadEvidence: vi.fn(async () => ({ v: 1, items: [] })), loadJourney: vi.fn(async () => undefined) }));
vi.mock('@/features/mistakes/useMistakes', () => ({ useDueMistakeCount: () => 0 }));
vi.mock('@/features/journey/useJourney', () => ({ useJourney: () => undefined }));

import { NextActivityCard } from '@/features/home/NextActivityCard';

describe('home suggestion card', () => {
  it('shows a reason and a link, and another suggestion on request', async () => {
    render(
      <MemoryRouter>
        <NextActivityCard />
      </MemoryRouter>,
    );
    expect(screen.getByRole('heading', { name: 'Bugün için öneri' })).toBeInTheDocument();
    const first = COURSE.modules[0].lessons[0];
    expect(screen.getByText(new RegExp(first.title.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')))).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Başla/ })).toHaveAttribute('href', `/lesson/${first.id}`);
    fireEvent.click(screen.getByRole('button', { name: 'Başka öneri' }));
    await waitFor(() => expect(screen.getByText(/konuşma pratiği/)).toBeInTheDocument());
    cleanup();
  });
});
