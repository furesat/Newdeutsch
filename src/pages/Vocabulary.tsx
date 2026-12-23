import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { BookOpenCheck, Layers, Search, RotateCcw, Trash2, Filter, X } from 'lucide-react';
import { PageHeader } from '@/components/Layout';
import { Button, Card, EmptyState } from '@/components/ui/primitives';
import { SpeakButton } from '@/components/ui/SpeakButton';
import { PronunciationPractice } from '@/components/ui/PronunciationPractice';
import { useStore } from '@/store/useStore';
import { normalizeLoose } from '@/lib/answer';
import { articleColor, cn } from '@/lib/utils';
import type { SavedWord } from '@/types/progress';
import { isValidSavedWord } from '@/lib/vocabulary';
import { getLang, translate, type MessageKey } from '@/i18n';
import { SceneImage } from '@/components/ui/SceneImage';
import { PORTRAITS, PORTRAIT_BANNER_FOCUS } from '@/lib/scenes';
import { useCamUI } from '@/lib/camUI';

const SOURCE_FILTERS: { key: string; label: MessageKey }[] = [
  { key: '', label: 'voc.all' },
  { key: 'Sözlük', label: 'voc.src.dict' },
  { key: 'C1', label: 'voc.src.c1' },
  { key: 'Şarkı', label: 'voc.src.song' },
  { key: 'A1', label: 'voc.src.a1' },
];
const tt = (key: MessageKey, vars?: Record<string, string | number>) => translate(getLang(), key, vars);

const LEVEL_COLORS: Record<string, string> = {
  A1: 'bg-teal/15 text-teal',
  A2: 'bg-info/15 text-info',
  B1: 'bg-primary/15 text-primary',
  B2: 'bg-warn/15 text-warn',
  C1: 'bg-die/15 text-die',
};

function WordCard({ w, onRemove }: { w: SavedWord; onRemove: () => void }) {
  return (
    <Card className="flex flex-wrap items-start gap-3 p-3">
      <SpeakButton text={w.de} />
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
          {w.article && (
            <span className={cn('text-sm font-bold', articleColor(w.article))}>{w.article}</span>
          )}
          <span className="font-semibold">{w.de.replace(/^(der|die|das)\s/, '')}</span>
          {w.pron && <span className="text-xs text-muted">[{w.pron}]</span>}
        </div>
        {w.tr && <div className="text-sm text-muted">{w.tr}</div>}
        {w.example && (
          <div className="mt-1.5 rounded-xl bg-surface-2 px-2.5 py-1.5 text-xs">
            <span className="font-medium">{w.example.de}</span>
            {w.example.tr && <span className="ml-1 text-muted">— {w.example.tr}</span>}
          </div>
        )}
        <div className="mt-1.5 flex flex-wrap gap-1.5">
          {w.level && (
            <span className={cn('rounded-full px-2 py-0.5 text-[10px] font-bold', LEVEL_COLORS[w.level] ?? 'bg-surface-2 text-muted')}>
              {w.level}
            </span>
          )}
          {w.wordType && (
            <span className="rounded-full bg-surface-2 px-2 py-0.5 text-[10px] text-muted">
              {w.wordType}
            </span>
          )}
          {w.source && (
            <span className="rounded-full bg-surface-2 px-2 py-0.5 text-[10px] text-muted">
              {w.source}
            </span>
          )}
        </div>
      </div>
      <button
        type="button"
        aria-label={tt('voc.remove')}
        onClick={onRemove}
        className="p-1 text-muted hover:text-danger"
      >
        <Trash2 size={16} />
      </button>
      <PronunciationPractice
        text={w.example?.de ?? w.de}
        className="contents"
        buttonClassName="h-9 w-9"
        feedbackClassName="ml-9 basis-full"
        size={18}
      />
    </Card>
  );
}

export default function Vocabulary() {
  const cam = useCamUI();
  const savedWords = useStore((s) => s.settings.savedWords);
  const removeWord = useStore((s) => s.removeWord);

  const words = useMemo(() => savedWords.filter(isValidSavedWord).sort((a, b) => b.addedAt - a.addedAt), [savedWords]);

  const [q, setQ] = useState('');
  const [mode, setMode] = useState<'list' | 'cards'>('list');
  const [idx, setIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [sourceFilter, setSourceFilter] = useState('');
  const [showFilters, setShowFilters] = useState(false);

  const filtered = useMemo(() => {
    let list = words;
    if (sourceFilter) {
      list = list.filter((w) => w.source?.includes(sourceFilter));
    }
    const nq = normalizeLoose(q);
    if (!nq) return list;
    return list.filter(
      (w) =>
        normalizeLoose(w.de).includes(nq) ||
        (w.tr && normalizeLoose(w.tr).includes(nq)) ||
        (w.example?.de && normalizeLoose(w.example.de).includes(nq)),
    );
  }, [q, words, sourceFilter]);

  const cardWords = filtered;
  const current = cardWords.length ? cardWords[Math.min(idx, cardWords.length - 1)] : undefined;

  function nextCard() {
    if (!cardWords.length) return;
    setFlipped(false);
    setIdx((i) => (i + 1) % cardWords.length);
  }

  const hasActiveFilter = !!sourceFilter || !!q;

  return (
    <div className="px-4 pb-4 pt-5">
      <PageHeader
        title={tt('more.vocabulary')}
        subtitle={tt('voc.subtitle', { n: words.length })}
        right={<BookOpenCheck className="text-primary" />}
      />

      {/* Search + filter bar */}
      <div className="sticky top-[env(safe-area-inset-top,0px)] z-10 -mx-4 space-y-2 bg-bg/95 px-4 pb-2 pt-1 backdrop-blur">
        <div className="flex gap-2">
          <div className="relative flex-1">
            <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
            <input
              value={q}
              onChange={(e) => { setQ(e.target.value); setIdx(0); setFlipped(false); }}
              placeholder={tt('voc.search')}
              className="input pl-10"
              aria-label={tt('voc.searchAria')}
            />
            {q && (
              <button type="button" onClick={() => setQ('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted">
                <X size={16} />
              </button>
            )}
          </div>
          <button
            type="button"
            onClick={() => setShowFilters((v) => !v)}
            aria-label={tt('voc.filters')}
            className={cn(
              'flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border transition-colors',
              hasActiveFilter ? 'border-primary bg-primary-soft text-primary' : 'border-border bg-surface text-muted',
            )}
          >
            <Filter size={18} />
          </button>
        </div>

        {showFilters && (
          <div className="flex flex-wrap gap-1.5">
            {SOURCE_FILTERS.map((f) => (
              <button
                key={f.key}
                type="button"
                onClick={() => { setSourceFilter(f.key); setIdx(0); }}
                className={cn(
                  'rounded-full border px-3 py-1 text-xs font-semibold transition-colors',
                  sourceFilter === f.key
                    ? 'border-primary bg-primary-soft text-primary'
                    : 'border-border bg-surface text-muted',
                )}
              >
                {tt(f.label)}
              </button>
            ))}
          </div>
        )}

        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => setMode('list')}
            className={cn('rounded-xl border px-3 py-2 text-sm font-bold', mode === 'list' ? 'border-primary bg-primary-soft text-primary' : 'border-border bg-surface')}
          >
            {tt('voc.list')}
          </button>
          <button
            type="button"
            onClick={() => setMode('cards')}
            className={cn('rounded-xl border px-3 py-2 text-sm font-bold', mode === 'cards' ? 'border-primary bg-primary-soft text-primary' : 'border-border bg-surface')}
          >
            {tt('voc.cards')}
          </button>
        </div>
      </div>

      {words.length === 0 ? (
        <div className="mt-6">
          {cam && <SceneImage src={PORTRAITS.schreibtischKatze} className="photo-tile-static mb-4 h-52 rounded-[28px]" imgClassName={PORTRAIT_BANNER_FOCUS.schreibtischKatze} />}
          <EmptyState
            icon="⭐"
            title={tt('voc.empty')}
            desc={tt('voc.emptyDesc')}
            action={<Link to="/dictionary" className="btn-primary btn-md">{tt('voc.toDict')}</Link>}
          />
        </div>
      ) : mode === 'cards' ? (
        <div className="mt-5 space-y-4">
          {current ? (
            <>
              <div
                role="button"
                tabIndex={0}
                onClick={() => setFlipped((f) => !f)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setFlipped((f) => !f);
                  }
                }}
                className="relative mx-auto h-80 w-full max-w-sm cursor-pointer [perspective:1200px]"
                aria-label={tt('voc.flip')}
              >
                <div
                  className={cn(
                    'relative h-full w-full rounded-3xl transition-transform duration-500 [transform-style:preserve-3d]',
                    flipped && '[transform:rotateY(180deg)]',
                  )}
                >
                  <Card className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-6 text-center [backface-visibility:hidden]">
                    <span className="text-xs font-semibold uppercase tracking-wide text-muted">{tt(current.meaningLang === 'de' ? 'review.frontDe' : current.meaningLang === 'es' ? 'voc.esMeaning' : current.meaningLang === 'en' ? 'voc.enMeaning' : 'voc.trMeaning')}</span>
                    <span className="text-3xl font-extrabold">{current.tr ?? '—'}</span>
                    <span className="mt-2 flex items-center gap-1 text-xs text-muted">
                      <RotateCcw size={13} /> {tt('voc.tapDe')}
                    </span>
                  </Card>
                  <Card className="absolute inset-0 flex flex-col items-center justify-center gap-3 border-primary/40 bg-primary-soft p-6 text-center [backface-visibility:hidden] [transform:rotateY(180deg)]">
                    <span className="text-xs font-semibold uppercase tracking-wide text-primary">{tt('voc.german')}</span>
                    <div className="flex items-baseline gap-2">
                      {current.article && (
                        <span className={cn('text-lg font-bold', articleColor(current.article))}>{current.article}</span>
                      )}
                      <span className="text-3xl font-extrabold">{current.de.replace(/^(der|die|das)\s/, '')}</span>
                    </div>
                    {current.pron && <span className="text-sm text-muted">[{current.pron}]</span>}
                    <SpeakButton text={current.de} size={28} />
                    <PronunciationPractice
                      text={current.example?.de ?? current.de}
                      buttonClassName="mx-auto h-11 w-11"
                      feedbackClassName="max-h-24 overflow-y-auto text-left"
                      size={21}
                    />
                    {current.example && (
                      <p className="mt-1 text-xs text-muted leading-relaxed">
                        {current.example.de}
                        {current.example.tr && <> — {current.example.tr}</>}
                      </p>
                    )}
                  </Card>
                </div>
              </div>
              <div className="flex items-center justify-between text-sm text-muted">
                <span>{Math.min(idx, cardWords.length - 1) + 1} / {cardWords.length}</span>
                {current.source && <span>{tt('voc.source', { s: current.source })}</span>}
              </div>
              <Button full size="lg" onClick={nextCard}>{tt('voc.next')}</Button>
            </>
          ) : (
            <EmptyState icon="🔍" title={tt('voc.noResult')} desc={tt('voc.noResultCards')} />
          )}
        </div>
      ) : filtered.length === 0 ? (
        <div className="mt-6">
          <EmptyState icon="🔍" title={tt('voc.noResult')} desc={tt('voc.noResultList')} />
        </div>
      ) : (
        <ul className="mt-3 space-y-2">
          {filtered.map((w) => (
            <li key={w.de}>
              <WordCard w={w} onRemove={() => removeWord(w.de)} />
            </li>
          ))}
        </ul>
      )}

      {words.length > 0 && (
        <div className="mt-4 rounded-2xl border border-info/30 bg-info/10 p-3 text-sm text-info">
          <div className="mb-1 flex items-center gap-2 font-bold">
            <Layers size={16} /> {tt('voc.tipTitle')}
          </div>
          {tt('voc.tip')}
        </div>
      )}
    </div>
  );
}
