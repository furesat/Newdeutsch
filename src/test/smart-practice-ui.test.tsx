import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';

vi.mock('@/lib/smartPractice', async (orig) => {
  const real = await orig<typeof import('@/lib/smartPractice')>();
  return {
    ...real,
    buildPracticeRound: () => ({
      items: [{ kind: 'mc', promptMd: 'Anlamı hangisi? **die Milch**', options: ['süt', 'su'], correctIndex: 0 }],
      keys: [['m05:die Milch']],
    }),
  };
});

const mem: { store: Record<string, { seen: number; wrong: number; at: number }> } = { store: {} };
vi.mock('@/lib/db', async (orig) => {
  const real = await orig<typeof import('@/lib/db')>();
  return {
    ...real,
    saveProgress: async () => {},
    setLocalUpdatedAt: async () => {},
    loadPractice: async () => mem.store,
    updatePractice: async (fn: (s: typeof mem.store) => typeof mem.store) => (mem.store = fn(mem.store)),
  };
});

import { SmartPractice } from '@/features/practice/SmartPractice';
import { useStore } from '@/store/useStore';

describe('Akıllı pratik ekranı', () => {
  it('runs a round, records the answer and shows the summary', async () => {
    useStore.setState({ markActiveToday: () => {} });
    render(
      <MemoryRouter>
        <SmartPractice moduleId="m05" onClose={() => {}} />
      </MemoryRouter>,
    );
    fireEvent.click(await screen.findByRole('button', { name: 'süt' }));
    fireEvent.click(screen.getByRole('button', { name: /Kontrol et/ }));
    const next = await screen.findAllByRole('button', { name: /Devam|Sonraki|Bitir/ });
    fireEvent.click(next[next.length - 1]);
    expect(await screen.findByText('Tur bitti')).toBeInTheDocument();
    await waitFor(() => expect(mem.store['m05:die Milch']).toMatchObject({ seen: 1, wrong: 0 }));
    expect(screen.getByRole('button', { name: /Yeni tur/ })).toBeInTheDocument();
  });
});
