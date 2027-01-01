import { useEffect, useRef, useState } from 'react';
import { useTeamAccess } from '@/lib/teamAccess';
import { CourseLangPicker } from '@/features/course/CourseLangPicker';
import { AiAccessCard } from '@/features/speaking/AiAccessCard';
import { LANG_NAMES, UI_LANGS, getLang, setLang, translate, useAppLang, useT, type MessageKey } from '@/i18n';
import { Link, useNavigate } from 'react-router-dom';
import { ChevronLeft, Download, Upload, Trash2, BookOpen, Languages, Moon, Sun, Monitor, Palette, Cloud, CloudOff, RefreshCw, Check, LogIn, LogOut, KeyRound } from 'lucide-react';
import type { ThemeMode } from '@/lib/theme';
import { ACCENT_LIST } from '@/lib/theme';
import { useStore } from '@/store/useStore';
import { Card, Button } from '@/components/ui/primitives';
import { SpeakButton } from '@/components/ui/SpeakButton';
import { SectionLandmarks } from '@/components/ui/SectionLandmarks';
import { exportData, importData, setLocalUpdatedAt, type BackupBundle } from '@/lib/db';
import { deleteAccountCloud } from '@/lib/accountSync';
import { authErrorCode, leaveGuest, passkeyEnabled, registerPasskey, signOut, useAuth } from '@/lib/auth';
import { useGoBack } from '@/lib/navHistory';
import { supabaseEnabled, getDeviceId, syncNow, onSyncStatus, onLastSyncedAt, triggerSync, type SyncStatus } from '@/lib/sync';
import { ttsSupported } from '@/lib/tts';
import { PoweredBySingra } from '@/components/ui/PoweredBy';
import { cn } from '@/lib/utils';
import { useCamUI, setClassicPreferred, useCamStyle, setCamStyle, CAM_STYLES, type CamStyle } from '@/lib/camUI';
import { remindersAvailable, loadReminderPref, updateReminderPref, type ReminderPref } from '@/lib/nativeReminders';

const THEME_OPTIONS: { value: ThemeMode; label: MessageKey; icon: typeof Sun }[] = [
  { value: 'light', label: 'set.light', icon: Sun },
  { value: 'dark', label: 'set.dark', icon: Moon },
  { value: 'system', label: 'set.system', icon: Monitor },
  { value: 'tricolor', label: 'set.tricolor', icon: Palette },
];

function Row({ label, desc, children }: { label: string; desc?: string; children: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-3 py-3">
      <div className="min-w-0">
        <p className="font-semibold">{label}</p>
        {desc && <p className="text-xs text-muted">{desc}</p>}
      </div>
      <div className="shrink-0">{children}</div>
    </div>
  );
}

function Toggle({ on, onChange, label }: { on: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      aria-label={label}
      onClick={() => onChange(!on)}
      className={cn('relative h-7 w-12 shrink-0 rounded-full transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary', on ? 'bg-primary' : 'bg-surface-2')}
    >
      <span className={cn('absolute top-1 h-5 w-5 rounded-full bg-white transition-all', on ? 'left-6' : 'left-1')} />
    </button>
  );
}

export default function Settings() {
  const navigate = useNavigate();
  const settings = useStore((s) => s.settings);
  const setSettings = useStore((s) => s.setSettings);
  const { t, locale } = useT();
  const appLang = useAppLang();
  const team = useTeamAccess();
  const goBack = useGoBack();
  const setAccent = useStore((s) => s.setAccent);
  const activeProfile = settings.profiles.find((p) => p.id === settings.activeProfileId) ?? settings.profiles[0];
  const activeAccent = activeProfile?.accent ?? 'red';
  const hardReset = useStore((s) => s.hardReset);
  const hydrate = useStore((s) => s.hydrate);
  const fileRef = useRef<HTMLInputElement>(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);
  const [syncStatus, setSyncStatus] = useState<SyncStatus>('disabled');
  const [lastSyncedAt, setLastSyncedAt] = useState(0);

  const native = remindersAvailable();
  const cam = useCamUI();
  const [reminder, setReminder] = useState<ReminderPref>(loadReminderPref);
  const [reminderMsg, setReminderMsg] = useState<string | null>(null);

  async function changeReminder(next: ReminderPref) {
    const ok = await updateReminderPref(next);
    const applied = next.enabled && !ok ? { ...next, enabled: false } : next;
    setReminder(applied);
    setReminderMsg(next.enabled && !ok ? 'Bildirim izni verilmedi. iPhone Ayarlar → Deutsch da! → Bildirimler.' : null);
  }

  useEffect(() => onSyncStatus(setSyncStatus), []);
  useEffect(() => onLastSyncedAt(setLastSyncedAt), []);

  async function doExport() {
    const bundle = await exportData();
    const blob = new Blob([JSON.stringify(bundle, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `deutschda-yedek-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }

  async function doImport(file: File) {
    try {
      const bundle = JSON.parse(await file.text()) as BackupBundle;
      await importData(bundle);
      await setLocalUpdatedAt(Date.now());
      await hydrate();
      triggerSync();
      setMsg(translate(getLang(), 'set.importOk'));
    } catch {
      setMsg(translate(getLang(), 'set.importBad'));
    }
  }

  return (
    <div className="px-4 pb-4 pt-5">
      <button onClick={() => goBack()} className="-my-2 mb-1 flex items-center gap-1 py-2 text-sm font-semibold text-muted">
        <ChevronLeft size={18} /> {t('set.back')}
      </button>
      <h1 className="text-2xl font-extrabold">{t('more.settings')}</h1>
      <div className="mb-4 mt-2 flex justify-center">
        <SectionLandmarks pathname="/settings" className="h-[54px] opacity-70" />
      </div>

      <h2 className="mb-2 text-sm font-bold uppercase tracking-wide text-muted">{t('settings.language')}</h2>
      <Card className="mb-4 space-y-2">
        <div role="radiogroup" aria-label={t('settings.language')} className={cn('grid gap-1.5 rounded-xl bg-surface-2 p-1', team || appLang === 'es' ? 'grid-cols-4' : 'grid-cols-3')}>
          {(team || appLang === 'es' ? [...UI_LANGS, 'es' as const] : UI_LANGS).map((l) => (
            <button
              key={l}
              type="button"
              role="radio"
              aria-checked={appLang === l}
              onClick={() => setLang(l)}
              className={cn(
                'rounded-lg py-2 text-sm font-semibold transition-colors',
                appLang === l ? 'bg-surface text-primary shadow-soft' : 'text-muted',
              )}
            >
              {LANG_NAMES[l]}
            </button>
          ))}
        </div>
        <p className="text-xs text-muted">{t('settings.languageHint')}</p>
        <p className="break-all text-xs text-muted">{t('settings.shareLink', { url: `${window.location.origin}/?lang=de` })}</p>
      </Card>

      <h2 className="mb-2 text-sm font-bold uppercase tracking-wide text-muted">{t('set.appearance')}</h2>
      <Card className="mb-4 divide-y divide-border py-0">
        <Row label={t('set.showTr')} desc={t('set.showTrD')}>
          <Toggle label={t('set.showTr')} on={settings.showTranslation} onChange={(v) => setSettings({ showTranslation: v })} />
        </Row>
        <div className="py-3">
          <p className="mb-2 font-semibold">{t('set.theme')}</p>
          <div className="grid grid-cols-4 gap-1.5 rounded-xl bg-surface-2 p-1">
            {THEME_OPTIONS.map((opt) => (
              <button
                key={opt.value}
                onClick={() => setSettings({ theme: opt.value })}
                aria-pressed={settings.theme === opt.value}
                className={cn(
                  'flex min-h-11 flex-col items-center justify-center gap-1 rounded-lg px-1 py-2 text-xs font-semibold transition-colors sm:flex-row sm:gap-1.5 sm:text-sm',
                  settings.theme === opt.value ? 'bg-surface text-primary shadow-soft' : 'text-muted',
                )}
              >
                {opt.value === 'tricolor' ? <TricolorSwatch /> : <opt.icon size={16} aria-hidden />} {t(opt.label)}
              </button>
            ))}
          </div>
          {settings.theme === 'tricolor' && <p className="mt-2 text-xs text-muted">{t('set.tricolorD')}</p>}
        </div>
        <div className="py-3">
          <p className="mb-2 font-semibold">{t('set.accent')}</p>
          <div className="flex flex-wrap gap-2.5">
            {ACCENT_LIST.map((a) => (
              <button
                key={a.key}
                onClick={() => setAccent(a.key)}
                aria-label={a.label}
                aria-pressed={activeAccent === a.key}
                className={cn(
                  'grid h-9 w-9 place-items-center rounded-full transition-transform active:scale-90',
                  activeAccent === a.key && 'ring-2 ring-offset-2 ring-offset-surface',
                )}
                style={{ backgroundColor: a.hex }}
              >
                {activeAccent === a.key && <Check size={16} className="text-white" />}
              </button>
            ))}
          </div>
          <p className="mt-2 text-xs text-muted">{t('set.accentD')}</p>
          {settings.theme === 'tricolor' && <p className="mt-1 text-xs font-semibold text-muted">{t('set.accentTricolor')}</p>}
        </div>
        <Row label={t('set.font')} desc={`${Math.round(settings.fontScale * 100)}%`}>
          <input
            type="range"
            min={0.9}
            max={1.3}
            step={0.1}
            value={settings.fontScale}
            onChange={(e) => setSettings({ fontScale: Number(e.target.value) })}
            className="w-28 accent-primary"
            aria-label={t('set.font')}
          />
        </Row>
        <Row label={t('set.motion')} desc={t('set.motionD')}>
          <Toggle label={t('set.motion')} on={settings.reduceMotion} onChange={(v) => setSettings({ reduceMotion: v })} />
        </Row>
        <Row label={t('set.glass')} desc={t('set.glassD')}>
          <Toggle label={t('set.glass')} on={cam} onChange={(v) => setClassicPreferred(!v)} />
        </Row>
        {cam && <CamStylePicker />}
      </Card>

      <h2 className="mb-2 text-sm font-bold uppercase tracking-wide text-muted">{t('set.audio')}</h2>
      <Card className="mb-4 divide-y divide-border py-0">
        <Row label={t('set.azure')} desc={t('set.azureD')}>
          <Toggle label={t('set.azure')} on={settings.useAzureVoice} onChange={(v) => setSettings({ useAzureVoice: v })} />
        </Row>
        <Row label={t('set.at')} desc={t('set.atD')}>
          <Toggle label={t('set.at')}
            on={settings.ttsAccent === 'de-AT'}
            onChange={(v) => setSettings({ ttsAccent: v ? 'de-AT' : 'de-DE' })}
          />
        </Row>
        <Row label={t('set.voices')} desc={t('set.voicesD')}>
          <Toggle label={t('set.voices')} on={settings.ttsVariety !== false} onChange={(v) => setSettings({ ttsVariety: v })} />
        </Row>
        <Row label={t('set.rate')} desc={`${settings.ttsRate.toFixed(1)}x`}>
          <input
            type="range"
            min={0.6}
            max={1.2}
            step={0.1}
            value={settings.ttsRate}
            onChange={(e) => setSettings({ ttsRate: Number(e.target.value) })}
            className="w-28 accent-primary"
            aria-label={t('set.rate')}
          />
        </Row>
        <Row label={t('set.try')} desc={ttsSupported() ? 'Grüß Gott aus Wien!' : t('set.noTts')}>
          {ttsSupported() ? <SpeakButton text="Grüß Gott! Willkommen in Wien." size={22} /> : <span className="text-xs text-muted">—</span>}
        </Row>
      </Card>
      {/* Erişim kodu ayarlıysa doğal ses (Azure) bu cihazda ancak kod girildikten sonra çalışır. */}
      <div className="mb-4">
        <AiAccessCard />
      </div>

      <h2 className="mb-2 text-sm font-bold uppercase tracking-wide text-muted">{t('set.level')}</h2>
      <Card className="mb-4">
        <p className="mb-2 text-sm text-muted">
          {t('set.levelHint')}
          <b>{t('set.levelB')}</b>{t('set.levelC')}
        </p>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {([
            { v: 'A1', t: t('set.a1'), d: t('set.a1d') },
            { v: 'A2', t: t('set.a2'), d: t('set.a2d') },
            { v: 'B1', t: t('set.b1'), d: t('set.b1d') },
            { v: 'C1', t: t('set.c1'), d: t('set.c1d') },
          ] as const).map((o) => (
            <button
              key={o.v}
              onClick={() => setSettings({ level: o.v })}
              aria-pressed={settings.level === o.v}
              className={cn(
                'rounded-2xl border p-3 text-left transition-colors',
                settings.level === o.v ? 'border-primary bg-primary-soft' : 'border-border bg-surface',
              )}
            >
              <div className="flex items-center justify-between">
                <span className="font-bold">{o.t}</span>
                {settings.level === o.v && <Check size={16} className="text-primary" />}
              </div>
              <span className="text-xs text-muted">{o.d}</span>
            </button>
          ))}
        </div>
      </Card>

      <h2 className="mb-2 text-sm font-bold uppercase tracking-wide text-muted">{t('cl.title')}</h2>
      <Card className="mb-4">
        <p className="mb-2 text-sm text-muted">{t('cl.hint')}</p>
        <CourseLangPicker value={settings.courseLang ?? 'tr'} onChange={(v) => setSettings({ courseLang: v })} />
      </Card>

      <h2 className="mb-2 text-sm font-bold uppercase tracking-wide text-muted">{t('set.learning')}</h2>
      <Card className="mb-4 divide-y divide-border py-0">
        <Row label={t('set.daily')} desc={t('set.dailyD')}>
          <select
            value={settings.dailyGoalMinutes}
            onChange={(e) => setSettings({ dailyGoalMinutes: Number(e.target.value) })}
            aria-label={t('set.daily')}
            className="rounded-lg border border-border bg-surface px-3 py-1.5 text-sm font-semibold"
          >
            {[10, 20, 30, 45].map((g) => (
              <option key={g} value={g}>{g} {t('unit.min')}</option>
            ))}
          </select>
        </Row>
        <Row label={t('set.moduleLock')} desc={t('set.moduleLockD')}>
          <Toggle label={t('set.moduleLock')} on={settings.moduleLock === true} onChange={(v) => setSettings({ moduleLock: v })} />
        </Row>
      </Card>

      {native && (
        <>
          <h2 className="mb-2 text-sm font-bold uppercase tracking-wide text-muted">{t('set.notif')}</h2>
          <Card className="mb-4 divide-y divide-border py-0">
            <Row label={t('set.reminder')} desc={t('set.reminderD')}>
              <Toggle label={t('set.reminder')} on={reminder.enabled} onChange={(v) => void changeReminder({ ...reminder, enabled: v })} />
            </Row>
            {reminder.enabled && (
              <Row label={t('set.time')}>
                <input
                  type="time"
                  aria-label={t('set.timeAria')}
                  value={`${String(reminder.hour).padStart(2, '0')}:${String(reminder.minute).padStart(2, '0')}`}
                  onChange={(e) => {
                    const [h, m] = e.target.value.split(':').map(Number);
                    if (Number.isInteger(h) && Number.isInteger(m)) void changeReminder({ ...reminder, hour: h, minute: m });
                  }}
                  className="rounded-lg border border-border bg-surface px-3 py-1.5 text-sm font-semibold"
                />
              </Row>
            )}
            {reminderMsg && <p role="status" className="py-3 text-xs text-muted">{reminderMsg}</p>}
          </Card>
        </>
      )}

      <h2 className="mb-2 text-sm font-bold uppercase tracking-wide text-muted">{t('set.shortcuts')}</h2>
      <div className="mb-4 grid grid-cols-2 gap-2">
        <Link to="/dictionary"><Card className="flex items-center gap-2"><BookOpen size={18} className="text-info" /> {t('more.dictionary')}</Card></Link>
        <Link to="/grammar"><Card className="flex items-center gap-2"><Languages size={18} className="text-teal" /> {t('more.grammar')}</Card></Link>
      </div>

      <AccountCard />

      <h2 className="mb-2 text-sm font-bold uppercase tracking-wide text-muted">{t('set.cloud')}</h2>
      <Card className="mb-4 space-y-3">
        <div className="flex items-center gap-3">
          <div
            className={cn(
              'grid h-10 w-10 shrink-0 place-items-center rounded-xl',
              supabaseEnabled ? 'bg-teal/15 text-teal' : 'bg-surface-2 text-muted',
            )}
          >
            {supabaseEnabled ? <Cloud size={20} /> : <CloudOff size={20} />}
          </div>
          <div className="min-w-0 flex-1">
            <p className="font-semibold">
              {supabaseEnabled ? t('set.cloudOn') : t('set.cloudOff')}
            </p>
            <p className="text-xs text-muted">
              {!supabaseEnabled
                ? t('set.cloudNone')
                : syncStatus === 'syncing'
                  ? 'Senkronize ediliyor…'
                  : syncStatus === 'error'
                    ? t('set.cloudFail')
                    : syncStatus === 'unavailable'
                      ? t('set.cloudUnavailable')
                    : t('set.cloudActive', { p: activeProfile?.name ?? t('set.activeProfile') })}
            </p>
          </div>
        </div>
        {supabaseEnabled && (
          <>
            <Button
              variant="secondary"
              full
              disabled={syncStatus === 'syncing'}
              onClick={() => {
                void syncNow().then((ok) => setMsg(ok ? t('set.synced') : t('set.syncFail')));
              }}
            >
              <RefreshCw size={18} className={syncStatus === 'syncing' ? 'animate-spin' : ''} /> {t('set.syncNow')}
            </Button>
            <p className="text-center text-[11px] text-muted">
              Aktif profil: <span className="font-semibold">{activeProfile?.name ?? 'Profil'}</span> · ID: <span className="font-mono">{settings.activeProfileId}</span>
            </p>
            <p className="text-center text-[11px] text-muted">
              {t('set.lastSync')} {lastSyncedAt ? new Date(lastSyncedAt).toLocaleString(locale) : t('set.never')} · {t('set.device')} <span className="font-mono">{getDeviceId().slice(0, 8)}…</span>
            </p>
          </>
        )}
      </Card>

      <h2 className="mb-2 text-sm font-bold uppercase tracking-wide text-muted">{t('set.data')}</h2>
      {msg && <p className="mb-2 rounded-lg bg-surface-2 p-2 text-center text-sm">{msg}</p>}
      <div className="grid grid-cols-2 gap-2">
        <Button variant="secondary" onClick={doExport}>
          <Download size={18} /> {t('set.export')}
        </Button>
        <Button variant="secondary" onClick={() => fileRef.current?.click()}>
          <Upload size={18} /> {t('set.import')}
        </Button>
        <input
          ref={fileRef}
          type="file"
          accept="application/json"
          className="hidden"
          onChange={(e) => {
            const f = e.target.files?.[0];
            if (f) void doImport(f);
            e.target.value = '';
          }}
        />
      </div>
      <Button variant="ghost" full className="mt-2 text-danger" onClick={() => setConfirmReset(true)}>
        <Trash2 size={18} /> {t('set.reset')}
      </Button>

      <p className="mt-6 text-center text-xs text-muted">Deutsch da! A1 · Viel Erfolg! Du schaffst das 🇦🇹</p>

      {confirmReset && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/50 p-6" role="dialog" aria-modal="true">
          <div className="card w-full max-w-xs space-y-4 p-5 text-center">
            <h3 className="text-lg font-bold">{t('set.sure')}</h3>
            <p className="text-sm text-muted">{t('set.resetD')}</p>
            <div className="grid grid-cols-2 gap-2">
              <Button variant="secondary" onClick={() => setConfirmReset(false)}>{t('set.cancel')}</Button>
              <Button
                variant="danger"
                onClick={async () => {
                  await hardReset();
                  setConfirmReset(false);
                  navigate('/app');
                }}
              >
                {t('set.resetBtn')}
              </Button>
            </div>
          </div>
        </div>
      )}
      <p className="mt-8 text-center text-sm">
        <Link to="/impressum" className="text-muted underline-offset-4 hover:text-text hover:underline">{t('set.impressum')}</Link>
        <span className="mx-2 text-muted" aria-hidden>·</span>
        <Link to="/datenschutz" className="text-muted underline-offset-4 hover:text-text hover:underline">{t('set.privacy')}</Link>
      </p>
      <PoweredBySingra className="mt-3 justify-center pb-4" />
    </div>
  );
}

function AccountCard() {
  const { t } = useT();
  const auth = useAuth();
  const [passkeyMsg, setPasskeyMsg] = useState<MessageKey | null>(null);
  const [passkeyBusy, setPasskeyBusy] = useState(false);
  const [cloudDel, setCloudDel] = useState<'idle' | 'confirm' | 'done' | 'failed'>('idle');
  if (auth.status !== 'signedIn' && auth.status !== 'guest') return null;
  async function addPasskey() {
    setPasskeyBusy(true);
    setPasskeyMsg(null);
    try {
      await registerPasskey();
      setPasskeyMsg('auth.passkeyAdded');
    } catch (e) {
      setPasskeyMsg(`auth.err.${authErrorCode(e)}` as MessageKey);
    } finally {
      setPasskeyBusy(false);
    }
  }
  return (
    <>
      <h2 className="mb-2 text-sm font-bold uppercase tracking-wide text-muted">{t('auth.account')}</h2>
      <Card className="mb-4 space-y-3">
        {auth.status === 'signedIn' ? (
          <>
            <p className="break-all text-sm">{t('auth.signedInAs', { e: auth.email ?? '' })}</p>
            {passkeyEnabled() && (
              <>
                <Button variant="secondary" full disabled={passkeyBusy} onClick={() => void addPasskey()}>
                  <KeyRound size={18} /> {t('auth.passkeyAdd')}
                </Button>
                <p className="text-xs text-muted" role="status">
                  {passkeyMsg ? t(passkeyMsg) : t('auth.passkeyHint')}
                </p>
              </>
            )}
            <Button variant="secondary" full onClick={() => void signOut()}>
              <LogOut size={18} /> {t('auth.signOut')}
            </Button>
            {cloudDel === 'confirm' ? (
              <div className="space-y-2 rounded-xl border border-danger/40 p-3">
                <p className="text-sm">{t('set.cloudDelWarn')}</p>
                <div className="flex gap-2">
                  <Button
                    variant="secondary"
                    onClick={async () => {
                      const ok = auth.userId ? await deleteAccountCloud(auth.userId) : false;
                      setCloudDel(ok ? 'done' : 'failed');
                    }}
                  >
                    {t('set.cloudDelYes')}
                  </Button>
                  <Button variant="secondary" onClick={() => setCloudDel('idle')}>{t('set.cloudDelCancel')}</Button>
                </div>
              </div>
            ) : (
              <button type="button" onClick={() => setCloudDel('confirm')} className="text-sm font-semibold text-danger underline underline-offset-4">
                {t('set.cloudDel')}
              </button>
            )}
            {(cloudDel === 'done' || cloudDel === 'failed') && (
              <p role="status" className="text-xs text-muted">{t(cloudDel === 'done' ? 'set.cloudDelDone' : 'set.cloudDelFailed')}</p>
            )}
          </>
        ) : (
          <>
            <p className="text-sm text-muted">{t('auth.guestMode')}</p>
            <Button full onClick={leaveGuest}>
              <LogIn size={18} /> {t('auth.guestUpgrade')}
            </Button>
          </>
        )}
      </Card>
    </>
  );
}

/** Üç renk teması için küçük mavi · beyaz · kırmızı simge. */
function TricolorSwatch() {
  return (
    <span aria-hidden className="flex h-4 w-4 overflow-hidden rounded-full border border-border">
      <span className="flex-1 bg-[#1D4ED8]" />
      <span className="flex-1 bg-white" />
      <span className="flex-1 bg-[#C8102E]" />
    </span>
  );
}

const CAM_SWATCH: Record<CamStyle, string> = {
  night: 'radial-gradient(circle at 20% 20%, rgba(242,120,154,.6), transparent 55%), radial-gradient(circle at 85% 70%, rgba(124,156,242,.6), transparent 55%), #0d0c1f',
  clear: 'linear-gradient(160deg, #3b2a6e, #7a3f7e 50%, #d9786b)',
  calm: 'linear-gradient(#1a1b27, #1a1b27) padding-box, #11121a',
};

function CamStylePicker() {
  const { t } = useT();
  const style = useCamStyle();
  return (
    <div className="py-3">
      <p className="font-semibold">{t('set.camStyle')}</p>
      <p className="mb-2 text-xs text-muted">{t('set.camStyleD')}</p>
      <div role="radiogroup" aria-label={t('set.camStyle')} className="grid grid-cols-3 gap-2">
        {CAM_STYLES.map((s) => (
          <button
            key={s}
            type="button"
            role="radio"
            aria-checked={style === s}
            onClick={() => setCamStyle(s)}
            className={cn(
              'flex flex-col items-center gap-2 rounded-xl border p-2 text-xs font-semibold transition-colors',
              style === s ? 'border-primary text-primary' : 'border-border text-muted',
            )}
          >
            <span aria-hidden className="h-12 w-full rounded-lg" style={{ background: CAM_SWATCH[s] }} />
            {t(`set.camStyle.${s}` as MessageKey)}
          </button>
        ))}
      </div>
    </div>
  );
}
