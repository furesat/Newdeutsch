// Hata Defteri için hafif kancalar + bağlantı kartı (ana sayfa, Tekrar, menü bunu kullanır;
// defter sayfasının kendisi ayrı parça olarak yüklenir).
import { Link } from 'react-router-dom';
import { useLiveQuery } from 'dexie-react-hooks';
import { NotebookPen } from 'lucide-react';
import { Card } from '@/components/ui/primitives';
import { loadMistakes } from '@/lib/db';
import { dueMistakes } from '@/lib/mistakes';
import { useStore } from '@/store/useStore';
import { cn } from '@/lib/utils';
import { useT } from '@/i18n';

export function useMistakeStore() {
  const activeProfileId = useStore((s) => s.settings.activeProfileId);
  return useLiveQuery(() => loadMistakes(), [activeProfileId]);
}

/** Bugün tekrar bekleyen hata sayısı. */
export function useDueMistakeCount(): number {
  const store = useMistakeStore();
  return store ? dueMistakes(store).length : 0;
}

/** Bugün hata varsa defterine götüren kısa kart. */
export function MistakesBanner({ className }: { className?: string }) {
  const { t } = useT();
  const n = useDueMistakeCount();
  if (!n) return null;
  return (
    <Link to="/mistakes" className={cn('block', className)}>
      <Card className="flex items-center gap-3 p-3 transition-transform hover:-translate-y-0.5">
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-primary-soft text-primary">
          <NotebookPen size={20} aria-hidden />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block font-bold">{t('mist.title')}</span>
          <span className="block text-xs text-muted">{t('mist.banner', { n })}</span>
        </span>
      </Card>
    </Link>
  );
}
