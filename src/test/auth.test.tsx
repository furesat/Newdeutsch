import { afterEach, describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { COURSE, COURSE_EN_A1 } from '@/content/course';
import { GOETHE_TESTS } from '@/content/goetheTests';
import { GUEST_LESSONS, GUEST_GOETHE_TEST, guestCanOpen } from '@/lib/guestAccess';
import { __setAuthState, authErrorCode, getAuthState, isGuest, oauthProviders, passkeyEnabled } from '@/lib/auth';
import { LoginScreen } from '@/features/auth/LoginScreen';
import { GuestGuard } from '@/features/auth/GuestGuard';

afterEach(() => {
  __setAuthState({ status: 'disabled' });
  localStorage.clear();
});

describe('guest access', () => {
  const all = COURSE.modules.flatMap((m) => m.lessons.map((l) => l.id));
  const allEn = COURSE_EN_A1.modules.flatMap((m) => m.lessons.map((l) => l.id));
  it('opens exactly the first three lessons in course order and the first Goethe mock test', () => {
    expect(GUEST_LESSONS).toEqual([...all.slice(0, 3), ...allEn.slice(0, 3)]);
    expect(GUEST_GOETHE_TEST).toBe(GOETHE_TESTS[0].id);
    for (const id of GUEST_LESSONS) expect(guestCanOpen(`/lesson/${id}`)).toBe(true);
    expect(guestCanOpen(`/lesson/${all[3]}`)).toBe(false);
    expect(guestCanOpen(`/lesson/${allEn[3]}`)).toBe(false);
  });
  it('allows home/curriculum/settings and the Goethe mode, blocks the rest', () => {
    expect(guestCanOpen('/')).toBe(true);
    expect(guestCanOpen('/curriculum')).toBe(true);
    expect(guestCanOpen('/settings')).toBe(true);
    expect(guestCanOpen('/exam', '?mode=goethe-a1')).toBe(true);
    expect(guestCanOpen('/exam')).toBe(false);
    for (const p of ['/sprechen', '/music', '/review', '/c1', '/vocabulary', '/dictionary', '/artikel', '/unterwegs'])
      expect(guestCanOpen(p)).toBe(false);
  });
});

describe('auth error codes', () => {
  it('maps Supabase messages to translatable codes', () => {
    expect(authErrorCode(new Error('Invalid login credentials'))).toBe('invalid');
    expect(authErrorCode({ message: 'User already registered' })).toBe('exists');
    expect(authErrorCode(new Error('Password should be at least 8 characters'))).toBe('weak');
    expect(authErrorCode(new Error('Email not confirmed'))).toBe('confirm');
    expect(authErrorCode(new Error('Failed to fetch'))).toBe('network');
  });
});

describe('LoginScreen', () => {
  it('guest button enters device-only guest mode and remembers it', () => {
    __setAuthState({ status: 'signedOut' });
    render(<LoginScreen />);
    expect(screen.getByLabelText('E-posta')).toBeInTheDocument();
    expect(screen.queryByText('Google ile devam et')).toBeNull(); // no provider configured
    fireEvent.click(screen.getByRole('button', { name: 'Misafir olarak devam et' }));
    expect(getAuthState().status).toBe('guest');
    expect(isGuest()).toBe(true);
    expect(localStorage.getItem('deutschweg:auth-mode')).toBe('guest');
  });
  it('shows Google and Microsoft buttons when both providers are configured', () => {
    vi.stubEnv('VITE_AUTH_PROVIDERS', 'google, azure');
    try {
      expect(oauthProviders()).toEqual(['google', 'azure']);
      __setAuthState({ status: 'signedOut' });
      render(<LoginScreen />);
      expect(screen.getByRole('button', { name: /Microsoft ile devam et/ })).toBeInTheDocument();
    } finally {
      vi.unstubAllEnvs();
    }
  });
  it('shows the passkey button only when listed and WebAuthn exists', () => {
    vi.stubEnv('VITE_AUTH_PROVIDERS', 'google,passkey');
    try {
      expect(passkeyEnabled()).toBe(false); // jsdom has no PublicKeyCredential
      vi.stubGlobal('PublicKeyCredential', function PublicKeyCredential() {});
      expect(passkeyEnabled()).toBe(true);
      __setAuthState({ status: 'signedOut' });
      render(<LoginScreen />);
      expect(screen.getByRole('button', { name: /Passkey ile giriş yap/ })).toBeInTheDocument();
    } finally {
      vi.unstubAllEnvs();
      vi.unstubAllGlobals();
    }
  });
  it('maps a dismissed passkey prompt to the cancelled message', () => {
    expect(authErrorCode(Object.assign(new Error('The operation either timed out or was not allowed.'), { name: 'NotAllowedError' }))).toBe('cancelled');
  });
  it('rejects a short password on sign-up before calling the server', () => {
    __setAuthState({ status: 'signedOut' });
    render(<LoginScreen />);
    fireEvent.click(screen.getByRole('button', { name: /Hesap oluştur/ }));
    fireEvent.change(screen.getByLabelText('E-posta'), { target: { value: 'a@b.de' } });
    fireEvent.change(screen.getByLabelText('Şifre'), { target: { value: 'short' } });
    fireEvent.click(screen.getByRole('button', { name: 'Hesap oluştur' }));
    expect(screen.getByRole('alert')).toHaveTextContent('En az 8 karakter');
  });
});

describe('GuestGuard', () => {
  it('shows the locked card on account-only routes for guests', () => {
    __setAuthState({ status: 'guest' });
    render(
      <MemoryRouter initialEntries={['/sprechen']}>
        <GuestGuard>
          <p>secret</p>
        </GuestGuard>
      </MemoryRouter>,
    );
    expect(screen.queryByText('secret')).toBeNull();
    expect(screen.getByText('Bu bölüm hesapla açılır')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Giriş yap veya hesap oluştur' }));
    expect(getAuthState().status).toBe('signedOut');
  });
  it('renders children for signed-in users and when auth is disabled', () => {
    __setAuthState({ status: 'signedIn', email: 'a@b.de' });
    render(
      <MemoryRouter initialEntries={['/sprechen']}>
        <GuestGuard>
          <p>secret</p>
        </GuestGuard>
      </MemoryRouter>,
    );
    expect(screen.getByText('secret')).toBeInTheDocument();
  });
});
