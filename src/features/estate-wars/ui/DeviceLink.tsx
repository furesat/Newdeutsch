// "Continue on another device": shares this device's seat link (token in the URL fragment).
import { useState } from 'react';
import { Check, MonitorSmartphone } from 'lucide-react';
import { seatLinkUrl, sessions } from '../realtime/api';
import { useT } from '../i18n';

export function DeviceLink({ roomId }: { roomId: string }) {
  const [copied, setCopied] = useState(false);
  const t = useT();
  const session = sessions.get(roomId);
  if (!session) return null;
  const share = async () => {
    const url = seatLinkUrl(roomId, session.token);
    const nav = navigator as Navigator & { share?: (d: ShareData) => Promise<void> };
    if (nav.share) {
      try {
        await nav.share({ title: t('dl.shareTitle'), url });
        return;
      } catch {
        // cancelled → fall back to copy
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.prompt(t('common.copyPrompt'), url);
    }
  };
  return (
    <div className="flex flex-col gap-1.5">
      <button type="button" className="ew-ghost justify-center" onClick={() => void share()}>
        {copied ? <Check size={16} /> : <MonitorSmartphone size={16} />} {copied ? t('common.copied') : t('dl.button')}
      </button>
      <p className="text-xs text-[var(--ew-muted)]">
        {t('dl.note')}
      </p>
    </div>
  );
}
