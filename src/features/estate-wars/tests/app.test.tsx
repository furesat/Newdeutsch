import { describe, expect, it, vi, afterEach } from 'vitest';
import { render, screen, waitFor, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import EstateWarsApp from '../EstateWarsApp';
import { getPageMeta } from '@/lib/pageMeta';

afterEach(() => {
  vi.unstubAllGlobals();
  localStorage.clear();
});

const at = (path: string) =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <EstateWarsApp />
    </MemoryRouter>,
  );

describe('Estate Wars shell', () => {
  it('menu offers create / join and a way back to the games hub', () => {
    at('/private/estate-wars');
    expect(screen.getByRole('heading', { name: 'Yeni oyun oluştur' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Masayı kur/ })).toBeDisabled();
    expect(screen.getByRole('link', { name: /Diğer oyunlar/ })).toHaveAttribute('href', '/spiele');
  });

  it('creating a table stores the seat on this device only and sends the name/pawn', async () => {
    const fetchMock = vi.fn(async (_url: string, init: RequestInit) => {
      const body = JSON.parse(String(init.body));
      expect(body).toMatchObject({ action: 'create', name: 'Furkan', pawn: 'rocket' });
      return new Response(JSON.stringify({ roomId: 'abcdefghjk', token: 't'.repeat(43), invite: 'i'.repeat(43), seat: 0, version: 1, view: { status: 'lobby', players: [] } }), { status: 200 });
    });
    vi.stubGlobal('fetch', fetchMock);
    at('/private/estate-wars');
    fireEvent.change(screen.getByLabelText('Adın'), { target: { value: 'Furkan' } });
    fireEvent.click(screen.getByRole('button', { name: /Masayı kur/ }));
    await waitFor(() => expect(JSON.parse(localStorage.getItem('estate-wars:sessions:v1')!)[0].roomId).toBe('abcdefghjk'));
  });

  it('a room without a seat or invite on this device is refused', () => {
    at('/private/estate-wars/room/abcdefghjk');
    expect(screen.getByRole('heading', { name: /erişimin yok/ })).toBeInTheDocument();
  });

  it('is never indexed and carries no app brand in the title', () => {
    expect(getPageMeta('/private/estate-wars/room/abcdefghjk', 'tr')).toMatchObject({ title: 'Estate Wars', noindex: true });
  });
});
