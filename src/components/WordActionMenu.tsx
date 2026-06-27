import { Copy, Plus, Star, Volume2, X } from 'lucide-react';
import type { Article } from '@/types/content';
import { speak, ttsSupported } from '@/lib/tts';
import { useStore } from '@/store/useStore';
import { cn } from '@/lib/utils';

export interface WordActionMenuState {
  de: string;
  tr?: string;
  pron?: string;
  article?: Article;
  source?: string;
  isFavorite: boolean;
  position?: { x: number; y: number };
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
  const ttsRate = useStore((s) => s.settings.ttsRate);
  const ttsAccent = useStore((s) => s.settings.ttsAccent);
  if (!word) return null;

  const desktopStyle = word.position
    ? {
        left: Math.min(word.position.x, window.innerWidth - 320),
        top: Math.min(word.position.y, window.innerHeight - 220),
      }
    : undefined;

  function copyWord(text: string) {
    void navigator.clipboard?.writeText(text);
  }

  return (
    <div
      className={cn(
        'fixed z-50 px-3 pb-[calc(env(safe-area-inset-bottom)+0.75rem)]',
        word.position ? 'inset-0 p-0' : 'inset-x-0 bottom-0',
      )}
    >
      <button type="button" aria-label="Kelime menüsünü kapat" className="fixed inset-0 -z-10 bg-black/25" onClick={onClose} />
      <div
        style={desktopStyle}
        className={cn(
          'mx-auto max-w-xl rounded-3xl border border-border bg-surface p-4 shadow-soft',
          word.position && 'fixed w-80 max-w-[calc(100vw-1rem)] rounded-2xl',
        )}
      >
        <div className="mb-3 flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="text-xs font-bold uppercase tracking-wide text-muted">Kelime menüsü</p>
            <p className="truncate text-lg font-extrabold">{word.de}</p>
            {word.pron && <p className="text-xs text-muted">[{word.pron}]</p>}
            {word.tr && <p className="text-sm text-muted">{word.tr}</p>}
            {word.source && <p className="mt-0.5 text-[11px] text-muted/80">Kaynak: {word.source}</p>}
          </div>
          <button type="button" className="rounded-full p-2 text-muted hover:bg-surface-2" onClick={onClose}>
            <X size={18} />
          </button>
        </div>
        <div className="grid gap-2 sm:grid-cols-3">
          {ttsSupported() && (
            <button
              type="button"
              onClick={() => speak(word.de, { rate: ttsRate, accent: ttsAccent })}
              className="btn-md flex w-full items-center justify-center gap-2 rounded-2xl border border-border bg-surface-2 font-extrabold text-primary"
            >
              <Volume2 size={18} /> Dinle
            </button>
          )}
          <button
            type="button"
            onClick={() => copyWord(word.de)}
            className="btn-md flex w-full items-center justify-center gap-2 rounded-2xl border border-border bg-surface-2 font-extrabold text-text"
          >
            <Copy size={18} /> Kopyala
          </button>
          <button
            type="button"
            onClick={() => onAdd(word)}
            className={cn(
              'btn-md flex w-full items-center justify-center gap-2 rounded-2xl border font-extrabold',
              word.isFavorite ? 'border-success/40 bg-success/10 text-success' : 'border-primary bg-primary text-primary-fg',
            )}
          >
            {word.isFavorite ? <Star size={18} fill="currentColor" /> : <Plus size={18} />}
            {word.isFavorite ? 'Kelime haznende' : 'Kelime hazneme ekle'}
          </button>
        </div>
      </div>
    </div>
  );
}

