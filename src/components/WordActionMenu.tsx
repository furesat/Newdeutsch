import { createPortal } from 'react-dom';
import { Copy, Plus, Star, Volume2, X } from 'lucide-react';
import type { Article } from '@/types/content';
import { speak, ttsSupported } from '@/lib/tts';
import { useStore } from '@/store/useStore';
import { cn } from '@/lib/utils';
import { isValidSavedWord, safeVocabularyId } from '@/lib/vocabulary';
import { getLang, translate, type MessageKey } from '@/i18n';
const tt = (key: MessageKey, vars?: Record<string, string | number>) => translate(getLang(), key, vars);

export interface WordActionMenuState {
  id?: string;
  de: string;
  tr?: string;
  pron?: string;
  article?: Article;
  source?: string;
  example?: { de: string; tr: string };
  wordType?: string;
  level?: string;
  meaningLang?: 'en' | 'es' | 'de';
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
  const ttsVary = useStore((s) => s.settings.ttsVariety !== false);
  if (!word) return null;

  const canAdd = isValidSavedWord({
    id: word.id || safeVocabularyId(word.level || 'A1', word.source, word.de),
    de: word.de,
    tr: word.tr,
    level: word.level || 'A1',
    addedAt: Date.now(),
  });
  const addMessage = canAdd ? undefined : tt('wam.noTr');
  const isDesktopPopover = !!word.position;
  const desktopStyle = word.position
    ? {
        left: Math.min(word.position.x, window.innerWidth - 340),
        top: Math.min(word.position.y + 8, window.innerHeight - 280),
      }
    : undefined;

  function copyWord(text: string) {
    void navigator.clipboard?.writeText(text);
  }

  // Portal: Cam kartları backdrop-filter kullanır; bu, içindeki fixed öğeleri kartın içine hapseder
  // (karartma yalnız balonu kaplar, menü komşu balonun arkasında kalır). Menü her zaman body'de çizilir.
  return createPortal(
    <div
      className={cn(
        'fixed z-50',
        isDesktopPopover ? 'inset-0 p-0' : 'inset-x-0 bottom-0 px-3 pb-[calc(env(safe-area-inset-bottom)+0.75rem)]',
      )}
    >
      {/* Backdrop */}
      <button
        type="button"
        aria-label={tt('wam.close')}
        className="sheet-backdrop fixed inset-0 -z-10 bg-black/25"
        onClick={onClose}
      />

      {/* Card */}
      <div
        style={desktopStyle}
        className={cn(
          'sheet rounded-3xl border border-border bg-surface shadow-lift',
          isDesktopPopover
            ? 'fixed w-[340px] max-w-[calc(100vw-1rem)] rounded-2xl p-4'
            : 'mx-auto max-w-xl p-4',
        )}
      >
        {/* Header */}
        <div className="mb-3 flex items-start justify-between gap-3">
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
              {word.article && (
                <span className="text-sm font-bold text-info">{word.article}</span>
              )}
              <p className="text-xl font-extrabold">{word.de}</p>
              {word.pron && <p className="text-xs text-muted">[{word.pron}]</p>}
            </div>
            {word.tr ? (
              <p className="mt-0.5 text-sm text-muted">{word.tr}</p>
            ) : (
              <p className="mt-0.5 text-sm font-medium text-warn">{tt('wam.noTr')}</p>
            )}
            <div className="mt-1.5 flex flex-wrap gap-1.5">
              {word.level && (
                <span className="rounded-full bg-primary-soft px-2 py-0.5 text-[10px] font-bold text-primary">
                  {word.level}
                </span>
              )}
              {word.wordType && (
                <span className="rounded-full bg-surface-2 px-2 py-0.5 text-[10px] text-muted">
                  {word.wordType}
                </span>
              )}
              {word.source && (
                <span className="rounded-full bg-surface-2 px-2 py-0.5 text-[10px] text-muted">
                  {word.source}
                </span>
              )}
            </div>
          </div>
          <button
            type="button"
            className="rounded-full p-2 text-muted hover:bg-surface-2"
            onClick={onClose}
            aria-label={tt('player.close')}
          >
            <X size={18} />
          </button>
        </div>

        {/* Example sentence */}
        {word.example && (
          <div className="mb-3 rounded-xl bg-surface-2 px-3 py-2 text-sm">
            <p className="font-medium">{word.example.de}</p>
            {word.example.tr && <p className="mt-0.5 text-xs text-muted">{word.example.tr}</p>}
          </div>
        )}

        {/* Actions */}
        <div className="grid gap-2 sm:grid-cols-3">
          {ttsSupported() && (
            <button
              type="button"
              onClick={() => speak(word.de, { rate: ttsRate, accent: ttsAccent, vary: ttsVary })}
              className="btn-md flex w-full items-center justify-center gap-2 rounded-2xl border border-border bg-surface-2 font-semibold text-primary"
            >
              <Volume2 size={18} /> {tt('wam.listen')}
            </button>
          )}
          <button
            type="button"
            onClick={() => copyWord(word.de)}
            className="btn-md flex w-full items-center justify-center gap-2 rounded-2xl border border-border bg-surface-2 font-semibold text-text"
          >
            <Copy size={18} /> {tt('wam.copy')}
          </button>
          <button
            type="button"
            onClick={() => { if (canAdd) onAdd(word); }}
            disabled={!canAdd}
            title={addMessage}
            className={cn(
              'btn-md flex w-full items-center justify-center gap-2 rounded-2xl border font-semibold',
              !canAdd
                ? 'cursor-not-allowed border-border bg-surface-2 text-muted opacity-70'
                : word.isFavorite
                  ? 'border-teal/40 bg-teal/10 text-teal'
                  : 'border-primary bg-primary text-primary-fg',
            )}
          >
            {word.isFavorite ? <Star size={18} fill="currentColor" /> : <Plus size={18} />}
            {!canAdd ? tt('wam.missing') : word.isFavorite ? tt('lesson.inVocab') : tt('lesson.addVocab')}
          </button>
        </div>
      </div>
    </div>,
    document.body,
  );
}
