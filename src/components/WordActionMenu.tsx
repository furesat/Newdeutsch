import { Plus, Star, X } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface WordActionMenuState {
  de: string;
  tr?: string;
  isFavorite: boolean;
}

export function WordActionMenu({
  word,
  onClose,
  onAdd,
}: {
  word: WordActionMenuState | null;
  onClose: () => void;
  onAdd: (word: WordActionMenuState) => void;
}) {
  if (!word) return null;
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 px-3 pb-[calc(env(safe-area-inset-bottom)+0.75rem)]">
      <button type="button" aria-label="Kelime menüsünü kapat" className="fixed inset-0 -z-10 bg-black/25" onClick={onClose} />
      <div className="mx-auto max-w-xl rounded-3xl border border-border bg-surface p-4 shadow-soft">
        <div className="mb-3 flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="text-xs font-bold uppercase tracking-wide text-muted">Kelime menüsü</p>
            <p className="truncate text-lg font-extrabold">{word.de}</p>
            {word.tr && <p className="text-sm text-muted">{word.tr}</p>}
          </div>
          <button type="button" className="rounded-full p-2 text-muted hover:bg-surface-2" onClick={onClose}>
            <X size={18} />
          </button>
        </div>
        <button
          type="button"
          onClick={() => onAdd(word)}
          className={cn(
            'btn-md flex w-full items-center justify-center gap-2 rounded-2xl border font-extrabold',
            word.isFavorite ? 'border-success/40 bg-success/10 text-success' : 'border-primary bg-primary text-primary-fg',
          )}
        >
          {word.isFavorite ? <Star size={18} fill="currentColor" /> : <Plus size={18} />}
          {word.isFavorite ? 'Zaten eklendi' : 'Ekle'}
        </button>
      </div>
    </div>
  );
}

