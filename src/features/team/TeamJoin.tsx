// Özel bağlantının karşılandığı ekran: anahtar → hesap (ilerleme kaybolmasın diye şart) → ad, düzey, bölüm → /eder.
import { useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Check } from 'lucide-react';
import { Button } from '@/components/ui/primitives';
import { LoginPanel } from '@/features/auth/LoginScreen';
import { useAuth } from '@/lib/auth';
import { DEPARTMENTS, HOTEL_NAMES, HOTELS, hasLinkKey, joinTeam, pendingJoin, saveMembership, TEAM_HOME, useTeamAccess, type Department, type Hotel } from '@/lib/teamAccess';
import { useStore } from '@/store/useStore';
import { hasLangChoice, LANG_NAMES, setLang, useAppLang, useT } from '@/i18n';
import type { CourseLang } from '@/types/progress';
import { cn } from '@/lib/utils';
import { useTeacherCopy } from './teacherCopy';
import { useTeamCopy } from './copy';
import { LasEdersLogo } from './LasEdersLogo';
import { VillageScene } from './VillageScene';

/** Ekipte en çok konuşulan dil önde. */
const LANGS: CourseLang[] = ['es', 'en', 'de', 'tr'];
const field = 'w-full rounded-xl border border-border bg-surface px-3 py-3 text-base text-text outline-none focus-visible:ring-2 focus-visible:ring-primary';

export function browserLang(nav = typeof navigator === 'undefined' ? '' : navigator.language): CourseLang {
  const l = nav.toLowerCase().slice(0, 2);
  return l === 'tr' || l === 'es' || l === 'de' ? l : 'en';
}

function Choice({ on, onClick, children, lang }: { on: boolean; onClick: () => void; children: string; lang?: string }) {
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={onClick}
      lang={lang}
      className={cn('flex min-h-[48px] items-center justify-between gap-1 rounded-xl border px-3 py-2 text-left font-semibold', on ? 'border-primary bg-primary-soft text-text' : 'border-border bg-surface text-text')}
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
  const { t } = useT();
  const lang = useAppLang();
  const c = useTeamCopy();
  const onboarded = useStore((s) => s.settings.onboarded);
  const [state, setState] = useState<'checking' | 'locked' | 'wrong'>(hasLinkKey(hash) ? 'checking' : 'locked');
  const [link, setLink] = useState('');
  const tried = useRef(false);
  const needsLogin = auth.status === 'signedOut' || auth.status === 'guest';

  // İlk açılışta telefonun diliyle konuş (kayıtlı bir tercih yoksa arayüz Türkçedir).
  useEffect(() => {
    if (!onboarded && !hasLangChoice()) setLang(browserLang());
    // yalnız ilk açılışta
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Google / e-posta girişi /app'e döner; giriş bitince işaret kalkar.
  useEffect(() => {
    if (needsLogin) pendingJoin.set();
    else pendingJoin.clear();
  }, [needsLogin]);

  useEffect(() => {
    if (tried.current || !hasLinkKey(hash)) return;
    tried.current = true;
    void joinTeam(hash).then((ok) => {
      if (ok) navigate(TEAM_HOME, { replace: true }); // anahtar adres çubuğunda ve geçmişte kalmasın
      else setState('wrong');
    });
  }, [hash, navigate]);

  return (
    <main className="min-h-[100dvh] bg-bg text-text">
      <VillageScene className="h-40 w-full sm:h-56" />
      <div className="mx-auto w-full max-w-md space-y-5 px-5 py-6">
        <div className="-mt-20 flex flex-col items-center gap-3">
          <LasEdersLogo size={128} className="relative" />
          <p className="text-sm font-bold text-muted">{c.name}</p>
        </div>
        <div role="group" aria-label={c.explainIn} className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {LANGS.map((l) => (
            <Choice key={l} lang={l} on={lang === l} onClick={() => setLang(l)}>{LANG_NAMES[l]}</Choice>
          ))}
        </div>
        {!access ? (
          state === 'checking' ? (
            <p role="status">{c.checking}</p>
          ) : (
            <form
              className="space-y-4"
              onSubmit={(e) => {
                e.preventDefault();
                void joinTeam(link).then((ok) => !ok && setState('wrong'));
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
              {needsLogin && (
                <button type="button" className="min-h-[44px] text-sm font-semibold text-primary underline underline-offset-4" onClick={() => navigate('/app')}>
                  {t('auth.toSignIn')}
                </button>
              )}
            </form>
          )
        ) : needsLogin ? (
          <div className="space-y-5">
            <div>
              <h1 className="text-2xl font-extrabold">{c.accountTitle}</h1>
              <p className="mt-1 text-muted">{c.accountText}</p>
            </div>
            <LoginPanel initialMode="signUp" />
          </div>
        ) : (
          <Setup />
        )}
      </div>
    </main>
  );
}

/** Hesap hazır: ad, Almanca düzeyi ve bölüm. Seçimler hesabın profiline yazılır. */
function Setup() {
  const c = useTeamCopy();
  const { seen, hotel: hotelLabel } = useTeacherCopy();
  const auth = useAuth();
  const app = useAppLang();
  const onboarded = useStore((s) => s.settings.onboarded);
  const profile = useStore((s) => s.settings.profiles.find((p) => p.id === s.settings.activeProfileId));
  const [name, setName] = useState(() => auth.name ?? (onboarded && profile && profile.name !== 'Profil' ? profile.name : ''));
  const [hotel, setHotel] = useState<Hotel>();
  const [dept, setDept] = useState<Department>();
  const [basics, setBasics] = useState<boolean>();

  function start() {
    if (!hotel || !dept || basics === undefined || !name.trim()) return;
    const store = useStore.getState();
    if (profile) store.updateProfile(profile.id, { name: name.trim() });
    store.setSettings({ courseLang: app, ...(onboarded ? {} : { level: 'A1' as const }) });
    if (!onboarded) store.finishOnboarding(10);
    saveMembership(dept, basics, { share: true, hotel });
  }

  return (
    <form
      className="space-y-5"
      onSubmit={(e) => {
        e.preventDefault();
        start();
      }}
    >
      <div>
        <h1 className="text-2xl font-extrabold">{c.joinTitle}</h1>
        <p className="mt-1 text-muted">{c.joinText}</p>
      </div>
      <label className="block space-y-1.5">
        <span className="text-sm font-semibold">{c.yourName}</span>
        <input className={field} value={name} onChange={(e) => setName(e.target.value)} maxLength={40} autoComplete="given-name" />
      </label>
      <fieldset>
        <legend className="mb-1.5 text-sm font-semibold">{c.level}</legend>
        <div className="grid grid-cols-2 gap-2">
          <Choice on={basics === true} onClick={() => setBasics(true)}>{c.levelZero}</Choice>
          <Choice on={basics === false} onClick={() => setBasics(false)}>{c.levelSome}</Choice>
        </div>
      </fieldset>
      <fieldset>
        <legend className="mb-1.5 text-sm font-semibold">{hotelLabel}</legend>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
          {HOTELS.map((h) => (
            <Choice key={h} on={hotel === h} onClick={() => setHotel(h)}>{HOTEL_NAMES[h]}</Choice>
          ))}
        </div>
      </fieldset>
      <fieldset>
        <legend className="mb-1.5 text-sm font-semibold">{c.dept}</legend>
        <div className="grid grid-cols-2 gap-2">
          {DEPARTMENTS.map((d) => (
            <Choice key={d} on={dept === d} onClick={() => setDept(d)}>{c.dep[d]}</Choice>
          ))}
        </div>
      </fieldset>
      <p className="text-sm text-muted">{seen}</p>
      <Button full size="lg" type="submit" disabled={!hotel || !dept || basics === undefined || !name.trim()}>{c.start}</Button>
    </form>
  );
}
