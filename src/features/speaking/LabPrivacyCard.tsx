// Speaking Lab gizlilik (SPEAKING_LAB_SPEC §13): AI özelliklerini kapat, cihazdaki kayıtları sil.
import { useEffect, useState } from 'react';
import { ShieldCheck } from 'lucide-react';
import { deleteAllRecordings, getRecordingStats } from '@/lib/db';
import { isAiDisabled, setAiDisabled } from '@/lib/labAi';
import { Button, Card } from '@/components/ui/primitives';
import { cn } from '@/lib/utils';

export function formatBytes(n: number): string {
  if (n < 1024 * 1024) return `${Math.max(0, Math.round(n / 1024))} KB`;
  return `${(n / (1024 * 1024)).toFixed(1).replace('.', ',')} MB`;
}

export function LabPrivacyCard({ onAiChange }: { onAiChange?: (off: boolean) => void }) {
  const [aiOff, setAiOff] = useState(isAiDisabled);
  const [stats, setStats] = useState<{ count: number; bytes: number } | null>(null);
  const [confirming, setConfirming] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);

  useEffect(() => {
    let alive = true;
    void getRecordingStats()
      .then((s) => alive && setStats(s))
      .catch(() => alive && setStats({ count: 0, bytes: 0 }));
    return () => {
      alive = false;
    };
  }, []);

  function toggleAi() {
    const next = !aiOff;
    setAiDisabled(next);
    setAiOff(next);
    onAiChange?.(next);
  }

  async function removeAll() {
    setConfirming(false);
    try {
      const n = await deleteAllRecordings();
      setStats({ count: 0, bytes: 0 });
      setMsg(`${n} kayıt silindi.`);
    } catch {
      setMsg('Kayıtlar silinemedi; tekrar dene.');
    }
  }

  return (
    <Card className="space-y-3 text-sm">
      <p className="flex items-center gap-2 font-bold">
        <ShieldCheck size={18} className="text-teal" /> Gizlilik
      </p>

      <div className="flex items-center gap-3">
        <div className="min-w-0 flex-1">
          <p id="lab-ai-toggle-label" className="font-semibold">
            AI özellikleri
          </p>
          <p className="text-xs text-muted">Kapalıyken hiçbir kayıt ya da döküm Gemini'ye gönderilmez. Yerel egzersizler çalışır.</p>
        </div>
        <button
          type="button"
          role="switch"
          aria-checked={!aiOff}
          aria-labelledby="lab-ai-toggle-label"
          onClick={toggleAi}
          className={cn(
            'relative h-7 w-12 shrink-0 rounded-full transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary',
            aiOff ? 'bg-surface-2' : 'bg-teal',
          )}
        >
          <span className={cn('absolute top-1 h-5 w-5 rounded-full bg-white shadow transition-all', aiOff ? 'left-1' : 'left-6')} />
        </button>
      </div>

      <div className="space-y-2">
        <p className="text-xs text-muted">
          Ses kayıtları yalnızca bu cihazda tutulur, 30 gün sonra kendiliğinden silinir.
          {stats && ` Şu an: ${stats.count} kayıt, ${formatBytes(stats.bytes)}.`}
        </p>
        {confirming ? (
          <div className="flex gap-2">
            <Button variant="danger" onClick={() => void removeAll()}>
              Evet, hepsini sil
            </Button>
            <Button variant="secondary" onClick={() => setConfirming(false)}>
              Vazgeç
            </Button>
          </div>
        ) : (
          <Button variant="secondary" disabled={!stats || stats.count === 0} onClick={() => setConfirming(true)}>
            Tüm kayıtları sil
          </Button>
        )}
        {msg && (
          <p className="text-xs text-muted" role="status">
            {msg}
          </p>
        )}
      </div>
    </Card>
  );
}
