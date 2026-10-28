import { describe, expect, it, vi, afterEach } from 'vitest';
import { cleanup, render, screen, waitFor, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import EstateWarsApp from '../EstateWarsApp';
import { getPageMeta } from '@/lib/pageMeta';

afterEach(() => {
  cleanup(); // unmount rooms so their polling cannot reach the next test's fetch mock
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

  it('a seat link opens the same seat on this device and never sends the fragment as a URL', async () => {
    const token = 'k'.repeat(43);
    let calls = 0;
    const fetchMock = vi.fn(async (url: string, init: RequestInit) => {
      expect(url).not.toContain(token);
      expect(JSON.parse(String(init.body))).toMatchObject({ action: 'state', roomId: 'abcdefghjk', token });
      // Only the claim itself is under test; the room that loads afterwards is answered as gone.
      if (calls++) return new Response(JSON.stringify({ error: 'Masa bulunamadı.' }), { status: 404 });
      return new Response(JSON.stringify({ roomId: 'abcdefghjk', seat: 1, version: 3, view: { status: 'lobby', players: [{ name: 'Furkan' }, { name: 'Gülben' }] } }), { status: 200 });
    });
    vi.stubGlobal('fetch', fetchMock);
    at(`/private/estate-wars/room/abcdefghjk#koltuk=${token}`);
    await waitFor(() => expect(JSON.parse(localStorage.getItem('estate-wars:sessions:v1')!)[0]).toMatchObject({ roomId: 'abcdefghjk', token, seat: 1, name: 'Gülben' }));
    expect(location.hash).not.toContain(token);
  });

  it('a seat link the server refuses is not saved', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => new Response(JSON.stringify({ error: 'Koltuk bulunamadı.' }), { status: 403 })));
    at(`/private/estate-wars/room/abcdefghjk#koltuk=${'x'.repeat(43)}`);
    expect(await screen.findByRole('heading', { name: /Koltuk bağlantısı açılamadı/ })).toBeInTheDocument();
    expect(localStorage.getItem('estate-wars:sessions:v1')).toBeNull();
  });

  it('a seat link on a device that already holds another seat never polls or plays as the old seat', async () => {
    const oldToken = 'o'.repeat(43), newToken = 'n'.repeat(43);
    localStorage.setItem('estate-wars:sessions:v1', JSON.stringify([{ roomId: 'abcdefghjk', token: oldToken, seat: 0, name: 'Furkan', savedAt: 1 }]));
    const used: string[] = [];
    vi.stubGlobal('fetch', vi.fn(async (_url: string, init: RequestInit) => {
      const body = JSON.parse(String(init.body));
      used.push(body.token);
      if (used.length > 1) return new Response(JSON.stringify({ error: 'Masa bulunamadı.' }), { status: 404 });
      return new Response(JSON.stringify({ roomId: 'abcdefghjk', seat: 1, version: 3, view: { status: 'lobby', players: [{ name: 'Furkan' }, { name: 'Gülben' }] } }), { status: 200 });
    }));
    at(`/private/estate-wars/room/abcdefghjk#koltuk=${newToken}`);
    await waitFor(() => expect(JSON.parse(localStorage.getItem('estate-wars:sessions:v1')!)[0]).toMatchObject({ token: newToken, seat: 1 }));
    await screen.findByRole('heading', { name: /Masa bulunamadı/ });
    expect(used).not.toContain(oldToken);
  });

  it('a seat link that fails on the network can be retried without the link', async () => {
    const token = 'r'.repeat(43);
    let calls = 0;
    vi.stubGlobal('fetch', vi.fn(async (_u: string, init: RequestInit) => {
      // Earlier tests can still have a request in back-off; count only this link's token.
      if (JSON.parse(String(init.body)).token !== token) throw new TypeError('Failed to fetch');
      calls++;
      if (calls <= 3) throw new TypeError('Failed to fetch'); // the client's own three tries
      if (calls === 4) return new Response(JSON.stringify({ roomId: 'abcdefghjk', seat: 0, version: 1, view: { status: 'lobby', players: [{ name: 'Furkan' }] } }), { status: 200 });
      return new Response(JSON.stringify({ error: 'Masa bulunamadı.' }), { status: 404 });
    }));
    at(`/private/estate-wars/room/abcdefghjk#koltuk=${token}`);
    fireEvent.click(await screen.findByRole('button', { name: 'Yeniden dene' }, { timeout: 5000 }));
    await waitFor(() => expect(JSON.parse(localStorage.getItem('estate-wars:sessions:v1')!)[0]).toMatchObject({ token, seat: 0 }));
  }, 10_000); // the client backs off 0.4 + 0.8 + 1.2 s before giving up

  it('a malformed seat fragment is ignored', () => {
    const fetchMock = vi.fn();
    vi.stubGlobal('fetch', fetchMock);
    at('/private/estate-wars/room/abcdefghjk#koltuk=short');
    expect(screen.getByRole('heading', { name: /erişimin yok/ })).toBeInTheDocument();
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('is never indexed and carries no app brand in the title', () => {
    expect(getPageMeta('/private/estate-wars/room/abcdefghjk', 'tr')).toMatchObject({ title: 'Estate Wars', noindex: true });
  });
});
