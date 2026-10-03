// Speaking Lab ana ekranı: AI geri bildirimi erişim kodu (kod sunucuda LAB_ACCESS_CODE).
// Kod cihazda saklanmaz; sunucu doğrulayınca HttpOnly çerez bırakır.
import { useEffect, useState, type FormEvent } from 'react';
import { useT } from '@/i18n';
import { KeyRound, Sparkles } from 'lucide-react';
import { getAccessStatus, signOutAccess, submitAccessCode, type AccessStatus } from '@/lib/labAi';
import { Button, Card } from '@/components/ui/primitives';

export function AiAccessCard() {
  const { t } = useT();
  const [status, setStatus] = useState<AccessStatus | null | undefined>(undefined);
  const [code, setCode] = useState('');
  const [msg, setMsg] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    let alive = true;
    void getAccessStatus().then((s) => alive && setStatus(s));
    return () => {
      alive = false;
    };
  }, []);

  // Sunucu yoksa (yerel geliştirme/çevrimdışı) ya da koruma ayarlı değilse kart gizli.
  // Açık modda (erişim kodu yok) kart gereksiz; AI kapatma anahtarı Gizlilik kartında.
  if (!status || !status.configured || status.open) return null;

  async function submit(e: FormEvent) {
    e.preventDefault();
    if (!code.trim()) return;
    setBusy(true);
    const r = await submitAccessCode(code.trim());
    setBusy(false);
    if (r === 'ok') {
      setCode('');
      setMsg(null);
      setStatus(await getAccessStatus());
    } else {
      setMsg(r === 'wrong' ? t('acc.wrong') : t('acc.fail'));
    }
  }

  if (status.authorized) {
    return (
      <Card className="flex items-center gap-3 text-sm">
        <Sparkles size={20} className="shrink-0 text-info" />
        <div className="min-w-0 flex-1">
          <p className="font-bold">{status.disabled ? t('acc.authOff') : t('acc.on')}</p>
          <p className="text-xs text-muted">
            {status.disabled
              ? t('acc.offDesc')
              : status.aiConfigured
                ? t('acc.onDesc')
                : t('acc.noServer')}
          </p>
        </div>
        <button
          type="button"
          className="text-xs font-semibold text-muted underline"
          onClick={() => void signOutAccess().then(getAccessStatus).then(setStatus)}
        >
          {t('acc.signOut')}
        </button>
      </Card>
    );
  }

  return (
    <Card className="space-y-2 text-sm">
      <p className="flex items-center gap-2 font-bold">
        <KeyRound size={18} className="text-info" /> {t('acc.title')}
      </p>
      <p className="text-xs text-muted">{t('acc.hint')}</p>
      <form onSubmit={(e) => void submit(e)} className="flex gap-2">
        <label htmlFor="lab-access-code" className="sr-only">
          {t('acc.code')}
        </label>
        <input
          id="lab-access-code"
          type="password"
          autoComplete="current-password"
          value={code}
          onChange={(e) => setCode(e.target.value)}
          className="min-w-0 flex-1 rounded-xl border border-border bg-surface px-3 py-2"
          placeholder={t('acc.code')}
        />
        <Button type="submit" disabled={busy || !code.trim()}>
          {t('acc.save')}
        </Button>
      </form>
      {msg && (
        <p className="text-xs text-danger" role="alert">
          {msg}
        </p>
      )}
    </Card>
  );
}
