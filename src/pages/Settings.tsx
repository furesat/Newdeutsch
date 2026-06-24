import { useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ChevronLeft, Download, Upload, Trash2, BookOpen, Languages, Moon, Sun } from 'lucide-react';
import { useStore } from '@/store/useStore';
import { Card, Button } from '@/components/ui/primitives';
import { SpeakButton } from '@/components/ui/SpeakButton';
import { exportData, importData, type BackupBundle } from '@/lib/db';
import { ttsSupported } from '@/lib/tts';
import { cn } from '@/lib/utils';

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
  const hardReset = useStore((s) => s.hardReset);
  const hydrate = useStore((s) => s.hydrate);
  const fileRef = useRef<HTMLInputElement>(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);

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
      await hydrate();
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
      <h1 className="mb-4 text-2xl font-extrabold">Ayarlar</h1>

      <h2 className="mb-2 text-sm font-bold uppercase tracking-wide text-muted">Görünüm</h2>
      <Card className="mb-4 divide-y divide-border py-0">
        <Row label="Çevirileri göster" desc="Diyalog/örneklerde Türkçe çeviri">
          <Toggle on={settings.showTranslation} onChange={(v) => setSettings({ showTranslation: v })} />
        </Row>
        <Row label="Karanlık mod">
          <button
            onClick={() => setSettings({ theme: settings.theme === 'dark' ? 'light' : 'dark' })}
            className="flex h-9 w-9 items-center justify-center rounded-lg bg-surface-2"
            aria-label="Tema değiştir"
          >
            {settings.theme === 'dark' ? <Moon size={18} /> : <Sun size={18} />}
          </button>
        </Row>
        <Row label="Yazı boyutu" desc={`${Math.round(settings.fontScale * 100)}%`}>
          <input
            type="range"
            min={0.9}
            max={1.3}
            step={0.1}
            value={settings.fontScale}
            onChange={(e) => setSettings({ fontScale: Number(e.target.value) })}
            className="w-28 accent-[#E63946]"
            aria-label="Yazı boyutu"
          />
        </Row>
        <Row label="Animasyonları azalt" desc="Hareketi sınırla">
          <Toggle on={settings.reduceMotion} onChange={(v) => setSettings({ reduceMotion: v })} />
        </Row>
      </Card>

      <h2 className="mb-2 text-sm font-bold uppercase tracking-wide text-muted">Ses & Telaffuz</h2>
      <Card className="mb-4 divide-y divide-border py-0">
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
            className="w-28 accent-[#E63946]"
            aria-label="Konuşma hızı"
          />
        </Row>
        <Row label="Sesi dene" desc={ttsSupported() ? 'Grüß Gott aus Wien!' : 'Bu cihazda ses desteklenmiyor'}>
          {ttsSupported() ? <SpeakButton text="Grüß Gott! Willkommen in Wien." size={22} /> : <span className="text-xs text-muted">—</span>}
        </Row>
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

      <h2 className="mb-2 text-sm font-bold uppercase tracking-wide text-muted">Kısayollar</h2>
      <div className="mb-4 grid grid-cols-2 gap-2">
        <Link to="/dictionary"><Card className="flex items-center gap-2"><BookOpen size={18} className="text-info" /> Sözlük</Card></Link>
        <Link to="/grammar"><Card className="flex items-center gap-2"><Languages size={18} className="text-teal" /> Dil Bilgisi</Card></Link>
      </div>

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
