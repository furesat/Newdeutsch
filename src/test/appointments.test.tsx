import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { normalizeJourney } from '@/lib/journey';

const saveJourney = vi.fn(async (j: unknown) => j);
vi.mock('@/lib/db', () => ({ saveJourney: (j: unknown) => saveJourney(j) }));

import { Appointments } from '@/features/journey/Appointments';

const iso = (days: number) => {
  const d = new Date(Date.now() + days * 86_400_000);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};

afterEach(() => {
  cleanup();
  saveJourney.mockClear();
});

describe('Dein Weg: upcoming appointments', () => {
  it('adds an appointment with kind + date only, hides past ones and removes on request', async () => {
    const journey = normalizeJourney({ workContexts: [], appointments: [{ kind: 'bank', date: iso(-2) }, { kind: 'flat', date: iso(4) }] }, 'p1')!;
    render(<Appointments journey={journey} profileId="p1" />);
    expect(screen.getByRole('heading', { name: 'Yaklaşan randevular' })).toBeInTheDocument();
    expect(screen.getAllByRole('listitem')).toHaveLength(1);
    fireEvent.change(screen.getByLabelText('Randevu türü'), { target: { value: 'doctor' } });
    fireEvent.change(screen.getByLabelText('Tarih'), { target: { value: iso(1) } });
    fireEvent.click(screen.getByRole('button', { name: 'Ekle' }));
    await waitFor(() => expect(saveJourney).toHaveBeenCalledTimes(1));
    const saved = saveJourney.mock.calls[0][0] as { appointments: unknown[] };
    expect(saved.appointments).toEqual([{ kind: 'doctor', date: iso(1) }, { kind: 'flat', date: iso(4) }]);
    fireEvent.click(screen.getByRole('button', { name: /Ev görme, .* — sil/ }));
    await waitFor(() => expect(saveJourney).toHaveBeenCalledTimes(2));
    expect(saveJourney.mock.calls[1][0]).not.toHaveProperty('appointments');
  });

  it('a failed save says so and keeps the chosen date', async () => {
    saveJourney.mockRejectedValueOnce(new Error('quota'));
    render(<Appointments journey={normalizeJourney({ workContexts: [] }, 'p1')!} profileId="p1" />);
    fireEvent.change(screen.getByLabelText('Tarih'), { target: { value: iso(2) } });
    fireEvent.click(screen.getByRole('button', { name: 'Ekle' }));
    expect(await screen.findByRole('alert')).toHaveTextContent('Kaydedilemedi');
    expect(screen.getByLabelText('Tarih')).toHaveValue(iso(2));
  });
});
