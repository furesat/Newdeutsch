import { fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { academyCatalog } from '@/academy/content';
import { emptyProgress } from '@/academy/engine';

const auth = vi.hoisted(() => ({ state: { status: 'signedIn', userId: 'u1', email: 'me@example.com' } as Record<string, unknown> }));
const access = vi.hoisted(() => ({ member: true }));
const saved = vi.hoisted(() => ({ calls: [] as unknown[] }));

vi.mock('@/lib/auth', async (orig) => ({ ...(await orig<typeof import('@/lib/auth')>()), useAuth: () => auth.state }));
vi.mock('@/lib/tts', async (orig) => ({ ...(await orig<typeof import('@/lib/tts')>()), speak: vi.fn() }));
vi.mock('@/academy/access', () => ({
  checkAccess: vi.fn(async () => ({ member: access.member, aiConfigured: false })),
  resetAccessCache: vi.fn(),
  call: vi.fn(),
}));
vi.mock('@/academy/client', async () => ({
  checkAccess: vi.fn(async () => ({ member: access.member, aiConfigured: false })),
  loadCatalog: vi.fn(async () => academyCatalog()),
  loadAcademyProgress: vi.fn(async () => emptyProgress()),
  saveAcademyProgress: vi.fn(async (_u: string, p: unknown) => {
    saved.calls.push(p);
    return 'saved';
  }),
  askCustomerAi: vi.fn(),
  requestAcademyFeedback: vi.fn(),
  requestLabReview: vi.fn(),
}));

import AcademyApp from '@/features/academy/AcademyApp';
import { AcademyNavItem } from '@/features/academy/AcademyNavItem';

function renderAt(path: string) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <Routes>
        <Route path="/app" element={<p>home page</p>} />
        <Route path="/akademie/*" element={<AcademyApp />} />
      </Routes>
    </MemoryRouter>,
  );
}

beforeEach(() => {
  access.member = true;
  auth.state = { status: 'signedIn', userId: 'u1', email: 'me@example.com' };
  saved.calls = [];
});

describe('IT-Techniker Akademie UI', () => {
  it('redirects non-members and shows no menu entry', async () => {
    access.member = false;
    renderAt('/akademie');
    expect(await screen.findByText('home page')).toBeInTheDocument();
    const { container } = render(
      <MemoryRouter>
        <AcademyNavItem variant="more" />
      </MemoryRouter>,
    );
    await waitFor(() => expect(container.textContent).toBe(''));
  });

  it('guests never get the academy', async () => {
    auth.state = { status: 'guest' };
    renderAt('/akademie');
    expect(await screen.findByText('home page')).toBeInTheDocument();
  });

  it('member home shows goal, progress and modules', async () => {
    renderAt('/akademie');
    expect(await screen.findByRole('heading', { level: 1, name: 'IT-Techniker Akademie' })).toBeInTheDocument();
    expect(screen.getByText('IT ilerlemesi')).toBeInTheDocument();
    expect(screen.getByText('Almanca ilerlemesi')).toBeInTheDocument();
    expect(screen.getByText('Windows 11 Administration')).toBeInTheDocument();
    expect(screen.getByText('Microsoft 365 Administration')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('radio', { name: '60 dk' }));
    expect(screen.getByRole('radio', { name: '60 dk' })).toHaveAttribute('aria-checked', 'true');
  });

  it('praxis advances only on the right decision and flags risky choices', async () => {
    renderAt('/akademie/lektion/win-1?step=praxis');
    await screen.findByText(/Was ist Ihr erster Schritt/);
    fireEvent.click(screen.getByRole('button', { name: /Sofort Windows neu installieren/ }));
    expect(screen.getByRole('status')).toHaveTextContent(/Riskli/);
    expect(screen.queryByRole('button', { name: 'İleri' })).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: /Geräte-Manager öffnen/ }));
    fireEvent.click(screen.getByRole('button', { name: 'İleri' }));
    expect(await screen.findByText(/Treiberdatum ist von gestern/)).toBeInTheDocument();
  });

  it('simulator: customer answers from facts, then two separate assessments', async () => {
    renderAt('/akademie/gespraeche/sc-outlook');
    await screen.findByText(/mein Outlook funktioniert seit heute nicht mehr/);
    const box = screen.getByRole('textbox');
    const ask = async (q: string, expectText: RegExp) => {
      fireEvent.change(box, { target: { value: q } });
      fireEvent.click(screen.getByRole('button', { name: 'Gönder' }));
      expect(await screen.findByText(expectText)).toBeInTheDocument();
    };
    await ask('Guten Morgen, seit wann tritt das Problem auf?', /Seit heute früh/);
    await ask('Welche Fehlermeldung wird angezeigt?', /Kennwort eingeben/);
    await ask('Haben Sie Ihr Kennwort geändert?', /gestern Nachmittag/);
    await ask('Könnten Sie bitte Outlook im Browser testen?', /outlook\.office\.com kann ich mich/);
    fireEvent.click(screen.getByRole('button', { name: 'Teşhis koy' }));
    fireEvent.click(screen.getByLabelText(/alte, zwischengespeicherte Anmeldedaten/));
    fireEvent.click(screen.getByLabelText(/Office-Konto abmelden/));
    fireEvent.click(screen.getByLabelText(/Ergebnis testen/));
    fireEvent.click(screen.getByRole('button', { name: 'Değerlendir' }));
    const tech = (await screen.findByText('Teknik yetkinlik')).closest('.card') as HTMLElement;
    expect(within(tech).getByText('Teşhis doğru')).toBeInTheDocument();
    expect(screen.getByText('Dil yetkinliği')).toBeInTheDocument();
    expect(screen.getByText('“Sie” ile kibar hitap (du yok)')).toBeInTheDocument();
  });

  it('lab warns before risky tasks and checks pasted output', async () => {
    renderAt('/akademie/labor/lab-services');
    expect(await screen.findByRole('alert')).toHaveTextContent(/bricht laufende Druckaufträge ab/);
    expect(screen.queryByRole('textbox')).toBeNull();
    fireEvent.click(screen.getByLabelText(/Uyarıyı okudum/));
    const [paste, answer] = screen.getAllByRole('textbox');
    fireEvent.change(paste, { target: { value: 'Name     Status  StartType\nSpooler  Running Automatic' } });
    fireEvent.change(answer, { target: { value: 'Automatic: startet mit Windows' } });
    fireEvent.click(screen.getByRole('button', { name: 'Kontrol et' }));
    expect(await screen.findByText('Görev tamam')).toBeInTheDocument();
  });

  it('review shows due vocabulary after adding words in a lesson', async () => {
    renderAt('/akademie/lektion/win-1?step=wortschatz');
    fireEvent.click(await screen.findByRole('button', { name: 'Tüm kelimeleri tekrara ekle' }));
    expect(screen.getByRole('button', { name: /Tekrarda/ })).toBeDisabled();
  });
});
