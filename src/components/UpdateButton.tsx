// "Sürümü güncelle" düğmesi + hangi sürümde olduğunu gösteren küçük satır (kenar çubuğu, sağ panel, Daha fazla).
import { useState } from 'react';
import { RefreshCw } from 'lucide-react';
import { useT } from '@/i18n';
import { forceUpdate } from '@/lib/chunkRecovery';
import { cn } from '@/lib/utils';

function stamp(): string {
  const d = new Date(__BUILD_TIME__);
  const when = Number.isNaN(d.getTime()) ? '' : ` · ${d.toLocaleString('tr-TR', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })}`;
  return `${__BUILD_ID__}${when}`;
}

export function UpdateButton({ className }: { className?: string }) {
  const T = useT().t;
  const [updating, setUpdating] = useState(false);
  return (
    <div className={className}>
      <button
        type="button"
        disabled={updating}
        onClick={() => { setUpdating(true); void forceUpdate(); }}
        className="flex w-full items-center gap-2.5 rounded-xl border border-border px-3 py-2 text-sm font-semibold text-text transition-colors hover:bg-surface-2 disabled:opacity-60"
      >
        <RefreshCw size={16} aria-hidden className={cn('shrink-0 text-primary', updating && 'animate-spin')} />
        <span className="flex-1 text-left">{updating ? T('side.updating') : T('side.update')}</span>
      </button>
      <p className="mt-1 px-1 text-[11px] text-muted">{T('side.version')}: {stamp()}</p>
    </div>
  );
}
