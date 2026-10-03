import { useEffect, useRef, useState } from 'react';
import { UI_LANGS, setLang, translate, useT } from '@/i18n';
import { Link, useNavigate } from 'react-router-dom';
import { ChevronLeft, Download, Upload, Trash2, BookOpen, Languages, Moon, Sun, Monitor, Cloud, CloudOff, RefreshCw, Check } from 'lucide-react';
import type { ThemeMode } from '@/lib/theme';
import { ACCENT_LIST } from '@/lib/theme';
import { useStore } from '@/store/useStore';
import { Card, Button } from '@/components/ui/primitives';
import { SpeakButton } from '@/components/ui/SpeakButton';
import { exportData, importData, setLocalUpdatedAt, type BackupBundle } from '@/lib/db';
import { supabaseEnabled, getDeviceId, syncNow, onSyncStatus, onLastSyncedAt, triggerSync, type SyncStatus } from '@/lib/sync';
import { ttsSupported } from '@/lib/tts';
import { cn } from '@/lib/utils';
import { useCamUI, setClassicPreferred } from '@/lib/camUI';
import { remindersAvailable, loadReminderPref, updateReminderPref, type ReminderPref } from '@/lib/nativeReminders';

const THEME_OPTIONS: { value: ThemeMode; label: string; icon: typeof Sun }[] = [
  { value: 'light', label: 'Açık', icon: Sun },
  { value: 'dark', label: 'Koyu', icon: Moon },
  { value: 'system', label: 'Sistem', icon: Monitor },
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

function Toggle({ on, onChange }: { on: boolean; onChange: (v: boolean) => void }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      onClick={() => onChange(!on)}
      className={cn('relative h-7 w-12 rounded-full transition-colors', on ? 'bg-primary' : 'bg-surface-2')}
    >
      <span className={cn('absolute top-1 h-5 w-5 rounded-full bg-white transition-all', on ? 'left-6' : 'left-1')} />
    </button>
  );
}

export default function Settings() {
  const navigate = useNavigate();
  const settings = useStore((s) => s.settings);
  const setSettings = useStore((s) => s.setSettings);
  const { t, lang } = useT();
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
    setReminderMsg(next.enabled && !ok ? 'Bildirim izni verilmedi. iPhone Ayarlar → DeutschWeg → Bildirimler.' : null);
  }

  useEffect(() => onSyncStatus(setSyncStatus), []);
  useEffect(() => onLastSyncedAt(setLastSyncedAt), []);

  async function doExport() {
    const bundle = await exportData();
    const blob = new Blob([JSON.stringify(bundle, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `deutschweg-yedek-${new Date().toISOString().slice(0, 10)}.json`;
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
      setMsg('Yedek başarıyla yüklendi ✓');
    } catch {
      setMsg('Geçersiz yedek dosyası ✗');
    }
  }

  return (
    <div className="px-4 pb-4 pt-5">
      <button onClick={() => navigate(-1)} className="mb-3 flex items-center gap-1 text-sm font-semibold text-muted">
        <ChevronLeft size={18} /> Geri
      </button>
      <h1 className="mb-4 text-2xl font-extrabold">{t('more.settings')}</h1>

      <h2 className="mb-2 text-sm font-bold uppercase tracking-wide text-muted">{t('settings.language')}</h2>
      <Card className="mb-4 space-y-2">
        <div role="radiogroup" aria-label={t('settings.language')} className="grid grid-cols-3 gap-1.5 rounded-xl bg-surface-2 p-1">
          {UI_LANGS.map((l) => (
            <button
              key={l}
              type="button"
              role="radio"
              aria-checked={lang === l}
              onClick={() => setLang(l)}
              className={cn(
                'rounded-lg py-2 text-sm font-semibold transition-colors',
                lang === l ? 'bg-surface text-primary shadow-soft' : 'text-muted',
              )}
            >
              {translate(l, 'lang.name')}
            </button>
          ))}
        </div>
        <p className="text-xs text-muted">{t('settings.languageHint')}</p>
        <p className="break-all text-xs text-muted">{t('settings.shareLink', { url: `${window.location.origin}/?lang=de` })}</p>
      </Card>

      <h2 className="mb-2 text-sm font-bold uppercase tracking-wide text-muted">Görünüm</h2>
      <Card className="mb-4 divide-y divide-border py-0">
        <Row label="Çevirileri göster" desc="Diyalog/örneklerde Türkçe çeviri">
          <Toggle on={settings.showTranslation} onChange={(v) => setSettings({ showTranslation: v })} />
        </Row>
        <div className="py-3">
          <p className="mb-2 font-semibold">Tema</p>
          <div className="grid grid-cols-3 gap-1.5 rounded-xl bg-surface-2 p-1">
            {THEME_OPTIONS.map((opt) => (
              <button
                key={opt.value}
                onClick={() => setSettings({ theme: opt.value })}
                aria-pressed={settings.theme === opt.value}
                className={cn(
                  'flex items-center justify-center gap-1.5 rounded-lg py-2 text-sm font-semibold transition-colors',
                  settings.theme === opt.value ? 'bg-surface text-primary shadow-soft' : 'text-muted',
                )}
              >
                <opt.icon size={16} /> {opt.label}
              </button>
            ))}
          </div>
        </div>
        <div className="py-3">
          <p className="mb-2 font-semibold">Renk teması</p>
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
          <p className="mt-2 text-xs text-muted">Aktif profilin rengi · profil değişince güncellenir</p>
        </div>
        <Row label="Yazı boyutu" desc={`${Math.round(settings.fontScale * 100)}%`}>
          <input
            type="range"
            min={0.9}
            max={1.3}
            step={0.1}
            value={settings.fontScale}
            onChange={(e) => setSettings({ fontScale: Number(e.target.value) })}
            className="w-28 accent-primary"
            aria-label="Yazı boyutu"
          />
        </Row>
        <Row label="Animasyonları azalt" desc="Hareketi sınırla">
          <Toggle on={settings.reduceMotion} onChange={(v) => setSettings({ reduceMotion: v })} />
        </Row>
        <Row label="Cam tasarımı" desc="Buzlu cam görünüm · kapalıysa klasik görünüm (bu cihazda)">
          <Toggle on={cam} onChange={(v) => setClassicPreferred(!v)} />
        </Row>
      </Card>

      <h2 className="mb-2 text-sm font-bold uppercase tracking-wide text-muted">Ses & Telaffuz</h2>
      <Card className="mb-4 divide-y divide-border py-0">
        <Row label="Doğal ses (Azure)" desc="Daha gerçekçi nöral ses · yoksa cihaz sesine düşer">
          <Toggle on={settings.useAzureVoice} onChange={(v) => setSettings({ useAzureVoice: v })} />
        </Row>
        <Row label="Avusturya sesi (de-AT)" desc="Yoksa otomatik Almanca sese düşer">
          <Toggle
            on={settings.ttsAccent === 'de-AT'}
            onChange={(v) => setSettings({ ttsAccent: v ? 'de-AT' : 'de-DE' })}
          />
        </Row>
        <Row label="Konuşma hızı" desc={`${settings.ttsRate.toFixed(1)}x`}>
          <input
            type="range"
            min={0.6}
            max={1.2}
            step={0.1}
            value={settings.ttsRate}
            onChange={(e) => setSettings({ ttsRate: Number(e.target.value) })}
            className="w-28 accent-primary"
            aria-label="Konuşma hızı"
          />
        </Row>
        <Row label="Sesi dene" desc={ttsSupported() ? 'Grüß Gott aus Wien!' : 'Bu cihazda ses desteklenmiyor'}>
          {ttsSupported() ? <SpeakButton text="Grüß Gott! Willkommen in Wien." size={22} /> : <span className="text-xs text-muted">—</span>}
        </Row>
      </Card>

      <h2 className="mb-2 text-sm font-bold uppercase tracking-wide text-muted">Kurs Seviyesi</h2>
      <Card className="mb-4">
        <p className="mb-2 text-sm text-muted">
          Hangi seviyeden çalışmak istersin? Seçtiğin seviye uygulamanın ana ekranını ve müfredatını belirler.
          <b> A1 bitirmen gerekmez</b> — istersen doğrudan C1'e geçebilirsin.
        </p>
        <div className="grid grid-cols-2 gap-2">
          {([
            { v: 'A1', t: 'A1 — Sıfırdan', d: 'Temellerden başla' },
            { v: 'C1', t: 'C1 — İleri', d: 'Üniversite & akademik' },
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

      <h2 className="mb-2 text-sm font-bold uppercase tracking-wide text-muted">Öğrenme</h2>
      <Card className="mb-4 divide-y divide-border py-0">
        <Row label="Günlük hedef" desc="dakika / gün">
          <select
            value={settings.dailyGoalMinutes}
            onChange={(e) => setSettings({ dailyGoalMinutes: Number(e.target.value) })}
            className="rounded-lg border border-border bg-surface px-3 py-1.5 text-sm font-semibold"
          >
            {[10, 20, 30, 45].map((g) => (
              <option key={g} value={g}>{g} dk</option>
            ))}
          </select>
        </Row>
      </Card>

      {native && (
        <>
          <h2 className="mb-2 text-sm font-bold uppercase tracking-wide text-muted">Bildirimler</h2>
          <Card className="mb-4 divide-y divide-border py-0">
            <Row label="Günlük tekrar hatırlatması" desc="Vadesi gelen kart sayısıyla, cihazda planlanır">
              <Toggle on={reminder.enabled} onChange={(v) => void changeReminder({ ...reminder, enabled: v })} />
            </Row>
            {reminder.enabled && (
              <Row label="Saat">
                <input
                  type="time"
                  aria-label="Hatırlatma saati"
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

      <h2 className="mb-2 text-sm font-bold uppercase tracking-wide text-muted">Kısayollar</h2>
      <div className="mb-4 grid grid-cols-2 gap-2">
        <Link to="/dictionary"><Card className="flex items-center gap-2"><BookOpen size={18} className="text-info" /> Sözlük</Card></Link>
        <Link to="/grammar"><Card className="flex items-center gap-2"><Languages size={18} className="text-teal" /> Dil Bilgisi</Card></Link>
      </div>

      <h2 className="mb-2 text-sm font-bold uppercase tracking-wide text-muted">Bulut Yedekleme</h2>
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
              {supabaseEnabled ? 'Opsiyonel bulut yedekleme açık' : 'Bulut yedekleme kapalı'}
            </p>
            <p className="text-xs text-muted">
              {!supabaseEnabled
                ? 'Supabase yapılandırılmamış; veriler yalnızca bu cihazda saklanıyor.'
                : syncStatus === 'syncing'
                  ? 'Senkronize ediliyor…'
                  : syncStatus === 'error'
                    ? 'Son senkronizasyon başarısız (çevrimdışı olabilirsin).'
                    : `Bulut yedekleme aktif. Her profil ayrı saklanır; ${activeProfile?.name ?? 'aktif profil'} profilindeki ilerleme sadece bu profile yazılır.`}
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
                void syncNow().then((ok) => setMsg(ok ? 'Buluta yedeklendi ✓' : 'Yedekleme başarısız ✗'));
              }}
            >
              <RefreshCw size={18} className={syncStatus === 'syncing' ? 'animate-spin' : ''} /> Şimdi yedekle
            </Button>
            <p className="text-center text-[11px] text-muted">
              Aktif profil: <span className="font-semibold">{activeProfile?.name ?? 'Profil'}</span> · ID: <span className="font-mono">{settings.activeProfileId}</span>
            </p>
            <p className="text-center text-[11px] text-muted">
              Son eşitleme: {lastSyncedAt ? new Date(lastSyncedAt).toLocaleString('tr-TR') : 'henüz yok'} · Cihaz: <span className="font-mono">{getDeviceId().slice(0, 8)}…</span>
            </p>
          </>
        )}
      </Card>

      <h2 className="mb-2 text-sm font-bold uppercase tracking-wide text-muted">Veri</h2>
      {msg && <p className="mb-2 rounded-lg bg-surface-2 p-2 text-center text-sm">{msg}</p>}
      <div className="grid grid-cols-2 gap-2">
        <Button variant="secondary" onClick={doExport}>
          <Download size={18} /> Yedekle
        </Button>
        <Button variant="secondary" onClick={() => fileRef.current?.click()}>
          <Upload size={18} /> Geri yükle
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
        <Trash2 size={18} /> Tüm verileri sıfırla
      </Button>

      <p className="mt-6 text-center text-xs text-muted">DeutschWeg A1 · Viel Erfolg! Du schaffst das 🇦🇹</p>

      {confirmReset && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/50 p-6" role="dialog" aria-modal="true">
          <div className="card w-full max-w-xs space-y-4 p-5 text-center">
            <h3 className="text-lg font-bold">Emin misin?</h3>
            <p className="text-sm text-muted">Tüm ilerleme, XP, rozet ve kartlar silinecek. Bu geri alınamaz.</p>
            <div className="grid grid-cols-2 gap-2">
              <Button variant="secondary" onClick={() => setConfirmReset(false)}>Vazgeç</Button>
              <Button
                variant="danger"
                onClick={async () => {
                  await hardReset();
                  setConfirmReset(false);
                  navigate('/');
                }}
              >
                Sıfırla
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
