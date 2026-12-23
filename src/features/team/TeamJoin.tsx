// Özel bağlantının karşılandığı ekran: anahtar kontrolü → ad, açıklama dili, bölüm → /eder.
// Hesap gerekmez; hesabı olan giriş yapıp aynı bölümü hesabıyla kullanabilir.
import { useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Check } from 'lucide-react';
import { Button } from '@/components/ui/primitives';
import { continueAsGuest, useAuth } from '@/lib/auth';
import { DEPARTMENTS, getDepartment, joinTeam, setDepartment, TEAM_HOME, useTeamAccess, type Department } from '@/lib/teamAccess';
import { useStore } from '@/store/useStore';
import { setLang, useLang } from '@/i18n';
import type { CourseLang } from '@/types/progress';
import { cn } from '@/lib/utils';
import { TEAM_COPY } from './copy';
import { VillageScene } from './VillageScene';

/** Uygulamayla hazır gelen örnek profiller; yeni bir personel cihazında görünmemeli. */
const SAMPLE_PROFILES = ['p_default', 'p_furkan'];
const field = 'w-full rounded-xl border border-border bg-surface px-3 py-3 text-base text-text outline-none focus-visible:ring-2 focus-visible:ring-primary';

function browserLang(): CourseLang {
  return typeof navigator !== 'undefined' && navigator.language?.toLowerCase().startsWith('tr') ? 'tr' : 'en';
}

function Choice({ on, onClick, children }: { on: boolean; onClick: () => void; children: string }) {
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={onClick}
      className={cn('flex min-h-[48px] items-center justify-between gap-2 rounded-xl border px-3 py-2 text-left font-semibold', on ? 'border-primary bg-primary-soft text-text' : 'border-border bg-surface text-text')}
    >
      {children}
      {on && <Check size={18} className="shrink-0 text-primary" aria-hidden />}
    </button>
  );
}

export default function TeamJoin() {
  const access = useTeamAccess();
  const auth = useAuth();
  const { hash } = useLocation();
  const navigate = useNavigate();
  const lang = useLang();
  const c = TEAM_COPY[lang];
  const onboarded = useStore((s) => s.settings.onboarded);
  const [state, setState] = useState<'checking' | 'locked' | 'wrong'>(/k=/.test(hash) ? 'checking' : 'locked');
  const [link, setLink] = useState('');
  const [name, setName] = useState('');
  const [explain, setExplain] = useState<CourseLang>(() => (lang === 'en' ? 'en' : browserLang()));
  const [dept, setDept] = useState<Department | undefined>(getDepartment);
  const [busy, setBusy] = useState(false);
  const tried = useRef(false);

  // İlk açılışta arayüz de tarayıcının diliyle konuşsun (seçim aşağıda değişir).
  useEffect(() => {
    if (!onboarded && lang === 'tr' && explain === 'en') setLang('en');
    // yalnız ilk açılışta
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (tried.current || !/k=/.test(hash)) return;
    tried.current = true;
    void joinTeam(hash).then((ok) => {
      if (ok) navigate(TEAM_HOME, { replace: true }); // anahtar adres çubuğunda ve geçmişte kalmasın
      else setState('wrong');
    });
  }, [hash, navigate]);

  async function submitLink() {
    if (!(await joinTeam(link))) setState('wrong');
  }

  function pickLang(v: CourseLang) {
    setExplain(v);
    setLang(v);
  }

  async function start() {
    if (busy || !dept) return;
    setBusy(true);
    setDepartment(dept);
    try {
      const store = useStore.getState();
      if (!store.settings.onboarded) {
        if (auth.status !== 'signedIn') {
          const id = store.addProfile({ name, accent: 'blue' });
          await store.switchProfile(id);
          for (const p of SAMPLE_PROFILES) if (useStore.getState().settings.profiles.some((x) => x.id === p && !x.ownerId)) await useStore.getState().deleteProfile(p);
        }
        useStore.getState().setSettings({ courseLang: explain, level: 'A1' });
        useStore.getState().finishOnboarding(10);
      }
      if (auth.status === 'signedOut') continueAsGuest();
    } finally {
      setBusy(false);
    }
  }

  const needsName = !onboarded && auth.status !== 'signedIn';

  return (
    <main className="min-h-[100dvh] bg-bg text-text">
      <VillageScene className="h-52 w-full sm:h-64" />
      <div className="mx-auto w-full max-w-md space-y-5 px-5 py-6">
        <p className="text-sm font-bold text-muted">{c.name}</p>
        {!access ? (
          state === 'checking' ? (
            <p role="status">{c.checking}</p>
          ) : (
            <form
              className="space-y-4"
              onSubmit={(e) => {
                e.preventDefault();
                void submitLink();
              }}
            >
              <h1 className="text-2xl font-extrabold">{c.locked}</h1>
              <p className="text-muted">{c.lockedText}</p>
              <label className="block space-y-1.5">
                <span className="text-sm font-semibold">{c.linkLabel}</span>
                <input className={field} value={link} onChange={(e) => setLink(e.target.value)} autoComplete="off" autoCapitalize="none" spellCheck={false} />
              </label>
              {state === 'wrong' && <p role="alert" className="text-sm font-semibold text-danger">{c.wrong}</p>}
              <Button full type="submit" disabled={!link.trim()}>{c.open}</Button>
            </form>
          )
        ) : (
          <form
            className="space-y-5"
            onSubmit={(e) => {
              e.preventDefault();
              void start();
            }}
          >
            <div>
              <h1 className="text-2xl font-extrabold">{c.joinTitle}</h1>
              <p className="mt-1 text-muted">{c.joinText}</p>
            </div>
            {!onboarded && (
              <fieldset className="space-y-2">
                <legend className="mb-1.5 text-sm font-semibold">{c.explainIn}</legend>
                <div className="grid grid-cols-2 gap-2">
                  <Choice on={explain === 'tr'} onClick={() => pickLang('tr')}>Türkçe</Choice>
                  <Choice on={explain === 'en'} onClick={() => pickLang('en')}>English</Choice>
                </div>
              </fieldset>
            )}
            {needsName && (
              <label className="block space-y-1.5">
                <span className="text-sm font-semibold">{c.yourName}</span>
                <input className={field} value={name} onChange={(e) => setName(e.target.value)} maxLength={40} autoComplete="given-name" />
              </label>
            )}
            <fieldset>
              <legend className="mb-1.5 text-sm font-semibold">{c.dept}</legend>
              <div className="grid grid-cols-2 gap-2">
                {DEPARTMENTS.map((d) => (
                  <Choice key={d} on={dept === d} onClick={() => setDept(d)}>{c.dep[d]}</Choice>
                ))}
              </div>
            </fieldset>
            <Button full size="lg" type="submit" disabled={busy || !dept || (needsName && !name.trim())}>{onboarded ? c.goOn : c.start}</Button>
            {auth.status !== 'signedIn' && <p className="text-sm text-muted">{c.device}</p>}
            {auth.status === 'signedOut' && (
              <button type="button" className="min-h-[44px] text-sm font-semibold text-primary underline underline-offset-4" onClick={() => navigate('/app')}>
                {c.haveAccount}
              </button>
            )}
          </form>
        )}
      </div>
    </main>
  );
}
