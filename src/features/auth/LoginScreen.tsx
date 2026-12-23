// Giriş ekranı: e-posta + şifre (giriş / kayıt / şifre sıfırlama), ayarlı OAuth sağlayıcıları, misafir girişi.
import { useEffect, useRef, useState } from 'react';
import { Eye, EyeOff, KeyRound } from 'lucide-react';
import { BrandMark } from '@/components/ui/BrandMark';
import { Button, Card } from '@/components/ui/primitives';
import {
  authErrorCode,
  continueAsGuest,
  oauthProviders,
  passkeyEnabled,
  sendPasswordReset,
  signInWithEmail,
  signInWithPasskey,
  signInWithProvider,
  signUpWithEmail,
  type OAuthProvider,
} from '@/lib/auth';
import { GUEST_LESSON_COUNT } from '@/lib/guestAccess';
import { googleClientId, renderGoogleButton } from '@/lib/googleIdentity';
import { useT, type MessageKey } from '@/i18n';

const MIN_PASSWORD = 8;

function ProviderIcon({ provider }: { provider: OAuthProvider }) {
  if (provider === 'azure')
    return (
      <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden>
        <path fill="#F25022" d="M2 2h9.5v9.5H2z" />
        <path fill="#7FBA00" d="M12.5 2H22v9.5h-9.5z" />
        <path fill="#00A4EF" d="M2 12.5h9.5V22H2z" />
        <path fill="#FFB900" d="M12.5 12.5H22V22h-9.5z" />
      </svg>
    );
  if (provider === 'apple')
    return (
      <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden fill="currentColor">
        <path d="M16.37 12.6c-.02-2.2 1.8-3.26 1.88-3.31-1.03-1.5-2.62-1.7-3.18-1.73-1.35-.14-2.64.8-3.33.8-.69 0-1.74-.78-2.86-.76-1.47.02-2.83.86-3.59 2.17-1.53 2.66-.39 6.6 1.1 8.75.73 1.05 1.6 2.24 2.73 2.2 1.1-.05 1.51-.71 2.84-.71 1.32 0 1.7.71 2.86.69 1.18-.02 1.93-1.07 2.65-2.13.84-1.22 1.18-2.4 1.2-2.46-.03-.01-2.28-.88-2.3-3.5ZM14.2 6.13c.6-.73 1.01-1.75.9-2.76-.87.04-1.92.58-2.54 1.31-.56.65-1.05 1.69-.92 2.68.97.08 1.96-.49 2.56-1.23Z" />
      </svg>
    );
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden>
      <path fill="#4285F4" d="M22.5 12.27c0-.79-.07-1.54-.2-2.27H12v4.3h5.9a5.05 5.05 0 0 1-2.2 3.31v2.75h3.55c2.08-1.92 3.25-4.74 3.25-8.09Z" />
      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.55-2.75c-.99.66-2.25 1.06-3.73 1.06-2.87 0-5.3-1.94-6.16-4.54H2.17v2.84A11 11 0 0 0 12 23Z" />
      <path fill="#FBBC05" d="M5.84 14.11a6.6 6.6 0 0 1 0-4.22V7.05H2.17a11 11 0 0 0 0 9.9l3.67-2.84Z" />
      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1A11 11 0 0 0 2.17 7.05l3.67 2.84C6.7 7.3 9.13 5.38 12 5.38Z" />
    </svg>
  );
}

export function LoginScreen() {
  const { t } = useT();
  return (
    <main className="grid min-h-[100dvh] place-items-center bg-bg px-4 py-10">
      <div className="w-full max-w-sm space-y-5">
        <header className="flex flex-col items-center gap-3 text-center">
          <BrandMark size={72} />
          <h1 className="text-2xl font-extrabold">{t('auth.title')}</h1>
          <p className="text-sm text-muted">{t('auth.subtitle')}</p>
        </header>
        <LoginPanel guest />
      </div>
    </main>
  );
}

/** Giriş / kayıt formu. Personel bölümü (/eder) misafir seçeneği olmadan, kayıt açık olarak kullanır. */
export function LoginPanel({ initialMode = 'signIn', guest = false }: { initialMode?: 'signIn' | 'signUp'; guest?: boolean }) {
  const { t } = useT();
  const [mode, setMode] = useState<'signIn' | 'signUp'>(initialMode);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<MessageKey | null>(null);
  const [notice, setNotice] = useState<MessageKey | null>(null);
  const providers = oauthProviders();
  const passkey = passkeyEnabled();

  async function run(fn: () => Promise<void>) {
    setBusy(true);
    setError(null);
    setNotice(null);
    try {
      await fn();
    } catch (e) {
      setError(`auth.err.${authErrorCode(e)}` as MessageKey);
    } finally {
      setBusy(false);
    }
  }

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (mode === 'signUp' && password.length < MIN_PASSWORD) {
      setError('auth.err.weak');
      return;
    }
    void run(async () => {
      if (mode === 'signIn') await signInWithEmail(email, password);
      else if ((await signUpWithEmail(email, password)).needsConfirm) {
        setNotice('auth.confirmSent');
        setMode('signIn');
      }
    });
  }

  function forgot() {
    if (!email.trim()) {
      setError('auth.needEmail');
      return;
    }
    void run(async () => {
      await sendPasswordReset(email);
      setNotice('auth.resetSent');
    });
  }

  return (
    <>
        <Card className="space-y-4">
          <form className="space-y-3" onSubmit={submit} noValidate>
            <label className="block text-sm font-semibold">
              {t('auth.email')}
              <input
                type="email"
                name="email"
                autoComplete="email"
                inputMode="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="input mt-1"
              />
            </label>
            <div>
              <label htmlFor="auth-password" className="block text-sm font-semibold">
                {t('auth.password')}
              </label>
              <span className="relative mt-1 block">
                <input
                  id="auth-password"
                  type={show ? 'text' : 'password'}
                  name="password"
                  autoComplete={mode === 'signIn' ? 'current-password' : 'new-password'}
                  required
                  minLength={mode === 'signUp' ? MIN_PASSWORD : undefined}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="input pr-11"
                  aria-describedby={mode === 'signUp' ? 'pw-hint' : undefined}
                />
                <button
                  type="button"
                  onClick={() => setShow((v) => !v)}
                  aria-label={show ? t('auth.hidePassword') : t('auth.showPassword')}
                  className="absolute inset-y-0 right-0 grid w-11 place-items-center text-muted"
                >
                  {show ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </span>
              {mode === 'signUp' && (
                <p id="pw-hint" className="mt-1 text-xs text-muted">
                  {t('auth.passwordHint')}
                </p>
              )}
            </div>

            {error && (
              <p role="alert" className="rounded-xl bg-danger/10 p-3 text-sm">
                {t(error)}
              </p>
            )}
            {notice && (
              <p role="status" className="rounded-xl bg-teal/10 p-3 text-sm">
                {t(notice)}
              </p>
            )}

            <Button type="submit" full size="lg" disabled={busy || !email.trim() || !password}>
              {busy ? t('auth.busy') : mode === 'signIn' ? t('auth.signIn') : t('auth.signUp')}
            </Button>
          </form>

          <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
            <button
              type="button"
              className="min-h-11 font-semibold text-primary"
              onClick={() => {
                setMode((m) => (m === 'signIn' ? 'signUp' : 'signIn'));
                setError(null);
              }}
            >
              {mode === 'signIn' ? t('auth.toSignUp') : t('auth.toSignIn')}
            </button>
            {mode === 'signIn' && (
              <button type="button" className="min-h-11 text-muted" onClick={forgot} disabled={busy}>
                {t('auth.forgot')}
              </button>
            )}
          </div>

          {(providers.length > 0 || passkey) && (
            <>
              <div className="flex items-center gap-3 text-xs text-muted" aria-hidden>
                <span className="h-px flex-1 bg-border" />
                {t('auth.or')}
                <span className="h-px flex-1 bg-border" />
              </div>
              <div className="space-y-2">
                {providers.map((p) =>
                  p === 'google' && googleClientId() ? (
                    <GoogleButton
                      key={p}
                      onError={(e) => setError(`auth.err.${authErrorCode(e)}` as MessageKey)}
                      fallback={
                        <Button variant="secondary" full disabled={busy} onClick={() => void run(() => signInWithProvider(p))}>
                          <span className="mr-2 inline-flex">
                            <ProviderIcon provider={p} />
                          </span>
                          {t('auth.google')}
                        </Button>
                      }
                    />
                  ) : (
                  <Button key={p} variant="secondary" full disabled={busy} onClick={() => void run(() => signInWithProvider(p))}>
                    <span className="mr-2 inline-flex">
                      <ProviderIcon provider={p} />
                    </span>
                    {t(p === 'google' ? 'auth.google' : p === 'azure' ? 'auth.microsoft' : 'auth.apple')}
                  </Button>
                  ),
                )}
                {passkey && (
                  <Button variant="secondary" full disabled={busy} onClick={() => void run(signInWithPasskey)}>
                    <KeyRound size={18} className="mr-2" aria-hidden />
                    {t('auth.passkey')}
                  </Button>
                )}
              </div>
            </>
          )}
        </Card>

        {guest && (
          <div className="space-y-2 text-center">
            <Button variant="ghost" full onClick={continueAsGuest} disabled={busy}>
              {t('auth.guest')}
            </Button>
            <p className="text-xs text-muted">{t('auth.guestHint', { n: GUEST_LESSON_COUNT })}</p>
          </div>
        )}
    </>
  );
}

/** Google'ın kendi butonu (seçim penceresinde sitemizin adı); çizilemezse yönlendirmeli yedek buton. */
function GoogleButton({ onError, fallback }: { onError: (e: unknown) => void; fallback: React.ReactNode }) {
  const { lang } = useT();
  const ref = useRef<HTMLDivElement>(null);
  const [failed, setFailed] = useState(false);
  const errRef = useRef(onError);
  errRef.current = onError;
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let alive = true;
    renderGoogleButton(el, { locale: lang, width: el.clientWidth || 320, onError: (e) => errRef.current(e) }).catch(() => {
      if (alive) setFailed(true);
    });
    return () => {
      alive = false;
    };
  }, [lang]);
  if (failed) return <>{fallback}</>;
  // GIS draws its button in an iframe; under the page's dark color-scheme the iframe gets an opaque white
  // backdrop. A light color-scheme on the host keeps it transparent; the pill clip hides any edge.
  return <div ref={ref} className="flex min-h-11 w-full justify-center overflow-hidden rounded-full [color-scheme:light]" />;
}
