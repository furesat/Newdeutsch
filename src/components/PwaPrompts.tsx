import { useEffect, useState } from 'react';
import { getLang, translate, type MessageKey } from '@/i18n';

const tt = (key: MessageKey, vars?: Record<string, string | number>) => translate(getLang(), key, vars);
import { useRegisterSW } from 'virtual:pwa-register/react';
import { Download, X, RefreshCw, Share, Plus, CheckCircle2 } from 'lucide-react';
import { isStandalone, isIOSSafari, isNativeApp } from '@/lib/pwa';

const INSTALL_DISMISS_KEY = 'dw-install-dismissed';

// Tek bir alt-toast yığını: kurulum çağrısı + güncelleme + çevrimdışı-hazır.
// iOS Safari `beforeinstallprompt` desteklemediği için elle yönerge gösterilir.
export function PwaPrompts() {
  const {
    offlineReady: [offlineReady, setOfflineReady],
    needRefresh: [needRefresh, setNeedRefresh],
    updateServiceWorker,
  } = useRegisterSW({
    // Sayfa açık kalsa da yeni yayını yakala: dakikada bir ve sekmeye dönünce servis çalışanını yokla.
    onRegisteredSW(_url, reg) {
      if (!reg) return;
      const check = () => { if (navigator.onLine) void reg.update().catch(() => undefined); };
      setInterval(check, 60_000);
      document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') check(); });
    },
  });

  const [installEvt, setInstallEvt] = useState<BeforeInstallPromptEvent | null>(null);
  const [showIOSHelp, setShowIOSHelp] = useState(false);
  const [dismissed, setDismissed] = useState<boolean>(() => {
    try {
      return localStorage.getItem(INSTALL_DISMISS_KEY) === '1';
    } catch {
      return false;
    }
  });

  // "Çevrimdışı hazır" bilgi amaçlı: birkaç saniye sonra kendiliğinden kaybolsun.
  useEffect(() => {
    if (!offlineReady) return;
    const t = setTimeout(() => setOfflineReady(false), 4000);
    return () => clearTimeout(t);
  }, [offlineReady, setOfflineReady]);

  useEffect(() => {
    if (isStandalone() || dismissed) return;

    const onPrompt = (e: BeforeInstallPromptEvent) => {
      e.preventDefault();
      setInstallEvt(e);
    };
    window.addEventListener('beforeinstallprompt', onPrompt);

    const onInstalled = () => {
      setInstallEvt(null);
      setShowIOSHelp(false);
    };
    window.addEventListener('appinstalled', onInstalled);

    // iOS Safari: beforeinstallprompt yok → ilk ziyaretten kısa süre sonra yönerge.
    let t: ReturnType<typeof setTimeout> | undefined;
    if (isIOSSafari()) {
      t = setTimeout(() => setShowIOSHelp(true), 2500);
    }

    return () => {
      window.removeEventListener('beforeinstallprompt', onPrompt);
      window.removeEventListener('appinstalled', onInstalled);
      if (t) clearTimeout(t);
    };
  }, [dismissed]);

  function dismissInstall() {
    setInstallEvt(null);
    setShowIOSHelp(false);
    setDismissed(true);
    try {
      localStorage.setItem(INSTALL_DISMISS_KEY, '1');
    } catch {
      /* yoksay */
    }
  }

  async function install() {
    if (!installEvt) return;
    await installEvt.prompt();
    await installEvt.userChoice;
    setInstallEvt(null);
  }

  const showInstall = !dismissed && Boolean(installEvt);
  const showIOS = !dismissed && showIOSHelp;

  return (
    <div className="pwa-toasts pointer-events-none fixed inset-x-0 bottom-0 z-[60] flex flex-col items-center gap-2 px-3 pb-[calc(5rem+env(safe-area-inset-bottom))] lg:pb-4">
      {/* Çevrimdışı kullanıma hazır */}
      {/* Uygulamada gereksiz: kabuk zaten "uygulama"; toast alt düğmeleri örtüyordu. */}
      {offlineReady && !isNativeApp() && (
        <Toast onClose={() => setOfflineReady(false)}>
          <CheckCircle2 size={18} className="shrink-0 text-success" />
          <span className="flex-1 text-sm">{tt('pwa.offline')}</span>
        </Toast>
      )}

      {/* Yeni sürüm hazır */}
      {needRefresh && (
        <Toast onClose={() => setNeedRefresh(false)}>
          <RefreshCw size={18} className="shrink-0 text-primary" />
          <span className="flex-1 text-sm">{tt('pwa.update')}</span>
          <button
            type="button"
            onClick={() => updateServiceWorker(true)}
            className="shrink-0 rounded-lg bg-primary px-3 py-1.5 text-sm font-bold text-white"
          >
            {tt('pwa.updateBtn')}
          </button>
        </Toast>
      )}

      {/* Android / masaüstü kurulum çağrısı */}
      {showInstall && (
        <Toast onClose={dismissInstall}>
          <Download size={18} className="shrink-0 text-primary" />
          <span className="flex-1 text-sm">{tt('pwa.install')}</span>
          <button
            type="button"
            onClick={install}
            className="shrink-0 rounded-lg bg-primary px-3 py-1.5 text-sm font-bold text-white"
          >
            {tt('pwa.installBtn')}
          </button>
        </Toast>
      )}

      {/* iOS Safari yönergesi */}
      {showIOS && (
        <Toast onClose={dismissInstall}>
          <Share size={18} className="mt-0.5 shrink-0 text-primary" />
          <span className="flex-1 text-sm leading-snug">
            {tt('pwa.ios1')} <strong>{tt('pwa.share')}</strong> {tt('pwa.ios2')}{' '}
            <span className="inline-flex items-center gap-0.5 font-semibold">
              <Plus size={14} /> {tt('pwa.add')}
            </span>
            {tt('pwa.ios3')}
          </span>
        </Toast>
      )}
    </div>
  );
}

function Toast({ children, onClose }: { children: React.ReactNode; onClose: () => void }) {
  return (
    <div className="pointer-events-auto flex w-full max-w-md items-start gap-2.5 rounded-2xl border border-border bg-surface px-3.5 py-3 shadow-lift">
      {children}
      <button
        type="button"
        onClick={onClose}
        aria-label={tt('pwa.close')}
        className="shrink-0 rounded-full p-1 text-muted hover:bg-surface-2"
      >
        <X size={16} />
      </button>
    </div>
  );
}
