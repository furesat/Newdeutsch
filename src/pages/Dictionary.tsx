import { useMemo, useRef, useState } from 'react';
import { useT } from '@/i18n';
import { CheckCircle2, Search, Star } from 'lucide-react';
import { getDictionary, COURSE } from '@/content/course';
import { PageHeader } from '@/components/Layout';
import { Card, EmptyState } from '@/components/ui/primitives';
import { SpeakButton } from '@/components/ui/SpeakButton';
import { PronunciationPractice } from '@/components/ui/PronunciationPractice';
import { useStore } from '@/store/useStore';
import { normalizeLoose } from '@/lib/answer';
import { articleColor, cn } from '@/lib/utils';
import { cardFromVocabItem } from '@/lib/cards';
import { upsertCards } from '@/lib/db';
import { WordActionMenu, type WordActionMenuState } from '@/components/WordActionMenu';

export default function Dictionary() {
  const { t, lang } = useT();
  const dict = useMemo(() => getDictionary(), []);
  const favorites = useStore((s) => s.settings.favorites);
  const saveToVocabulary = useStore((s) => s.saveWord);
  const removeWord = useStore((s) => s.removeWord);
  const [q, setQ] = useState('');
  const [moduleId, setModuleId] = useState<string>('all');
  const [favOnly, setFavOnly] = useState(false);
  const [menuWord, setMenuWord] = useState<WordActionMenuState | null>(null);
  const [allAdded, setAllAdded] = useState(false);
  const longPressTimer = useRef<number>();

  function saveWord(d: (typeof dict)[number], isFavorite: boolean) {
    const level = d.level ?? 'A1';
    if (isFavorite) {
      removeWord(d.de);
      return;
    }
    if (!d.tr?.trim()) return;
    saveToVocabulary({
      id: d.id ?? `vocab:${level}:${d.moduleId}:${d.de}`,
      de: d.de,
      tr: d.tr,
      pron: d.pron,
      article: d.article,
      plural: d.plural,
      source: d.moduleTitle ?? 'Sözlük',
      level,
      example: d.example,
    });
    void upsertCards([cardFromVocabItem(d, d.moduleId)]);
  }

  function openWordMenu(word: WordActionMenuState) {
    if (longPressTimer.current) window.clearTimeout(longPressTimer.current);
    setMenuWord(word);
  }

  function cancelLongPress() {
    if (longPressTimer.current) window.clearTimeout(longPressTimer.current);
    longPressTimer.current = undefined;
  }

  function addAllWords() {
    const completeDict = dict.filter((d) => d.tr?.trim());
    const missing = completeDict.filter((d) => !favorites.includes(d.de));
    for (const d of missing) {
      const level = d.level ?? 'A1';
      saveToVocabulary({ id: d.id ?? `vocab:${level}:${d.moduleId}:${d.de}`, de: d.de, tr: d.tr, pron: d.pron, article: d.article, plural: d.plural, source: d.moduleTitle ?? 'Sözlük', level, example: d.example });
    }
    void upsertCards(completeDict.map((d) => cardFromVocabItem(d, d.moduleId)));
    setAllAdded(true);
  }

  const filtered = useMemo(() => {
    const nq = normalizeLoose(q);
    return dict.filter((d) => {
      if (favOnly && !favorites.includes(d.de)) return false;
      if (moduleId !== 'all' && d.moduleId !== moduleId) return false;
      if (!nq) return true;
      return normalizeLoose(d.de).includes(nq) || normalizeLoose(d.tr).includes(nq);
    });
  }, [dict, q, moduleId, favOnly, favorites]);

  return (
    <div className="px-4 pb-4 pt-5">
      <PageHeader title={t('more.dictionary')} subtitle={t('dict.count', { n: dict.length })} />

      <div className="sticky top-[env(safe-area-inset-top,0px)] z-10 -mx-4 space-y-2 bg-bg/95 px-4 pb-2 pt-1 backdrop-blur">
        <div className="relative">
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder={t('dict.search')}
            className="input pl-10"
            aria-label={t('dict.searchAria')}
          />
        </div>
        <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
          <button
            onClick={addAllWords}
            className={cn(
              'flex shrink-0 items-center gap-1 rounded-full border px-3 py-1.5 text-xs font-semibold',
              allAdded ? 'border-success/40 bg-success/10 text-success' : 'border-primary bg-primary-soft text-primary',
            )}
          >
            <CheckCircle2 size={14} /> {t('dict.addAll')}
          </button>
          <button
            onClick={() => setFavOnly((f) => !f)}
            className={cn(
              'shrink-0 rounded-full border px-3 py-1.5 text-xs font-semibold',
              favOnly ? 'border-warn bg-warn/15 text-warn' : 'border-border bg-surface',
            )}
          >
            ★ {t('dict.favs')}
          </button>
          <button
            onClick={() => setModuleId('all')}
            className={cn(
              'shrink-0 rounded-full border px-3 py-1.5 text-xs font-semibold',
              moduleId === 'all' ? 'border-primary bg-primary-soft text-primary' : 'border-border bg-surface',
            )}
          >
            {t('voc.all')}
          </button>
          {COURSE.modules.map((m) => (
            <button
              key={m.id}
              onClick={() => setModuleId(m.id)}
              className={cn(
                'shrink-0 rounded-full border px-3 py-1.5 text-xs font-semibold',
                moduleId === m.id ? 'border-primary bg-primary-soft text-primary' : 'border-border bg-surface',
              )}
            >
              {lang === 'tr' ? m.title : m.titleDe}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="mt-6">
          <EmptyState icon="🔍" title={t('voc.noResult')} desc={t('dict.noneDesc')} />
        </div>
      ) : (
        <div role="list" className="mt-2 space-y-2">
          {filtered.map((d) => {
            const fav = favorites.includes(d.de);
            return (
              <Card
                key={d.de}
                role="listitem"
                className="flex flex-wrap items-center gap-3 p-3"
                onContextMenu={(e) => {
                  e.preventDefault();
                  openWordMenu({ de: d.de, tr: d.tr, pron: d.pron, article: d.article, source: d.moduleTitle, example: d.example, level: d.level ?? 'A1', isFavorite: fav });
                }}
                onPointerDown={(e) => {
                  if (e.pointerType === 'mouse' && e.button !== 0) return;
                  cancelLongPress();
                  longPressTimer.current = window.setTimeout(
                    () => openWordMenu({ de: d.de, tr: d.tr, pron: d.pron, article: d.article, source: d.moduleTitle, example: d.example, level: d.level ?? 'A1', isFavorite: fav }),
                    450,
                  );
                }}
                onPointerUp={cancelLongPress}
                onPointerCancel={cancelLongPress}
                onPointerLeave={cancelLongPress}
              >
                <SpeakButton text={d.example?.de ?? d.de} />
                <div className="min-w-0 flex-1">
                  <div className="flex items-baseline gap-2">
                    {d.article && <span className={cn('text-sm font-bold', articleColor(d.article))}>{d.article}</span>}
                    <span className="font-semibold">{d.de.replace(/^(der|die|das)\s/, '')}</span>
                    {d.pron && <span className="text-xs text-muted">[{d.pron}]</span>}
                  </div>
                  <div className="text-sm text-muted">{d.tr}</div>
                </div>
                <button
                  type="button"
                  aria-label={fav ? t('song.favRemove') : t('song.favAdd')}
                  onClick={() => saveWord(d, fav)}
                  className={cn('-m-1.5 p-2.5', fav ? 'text-warn' : 'text-muted')}
                >
                  <Star size={18} fill={fav ? 'currentColor' : 'none'} />
                </button>
                <PronunciationPractice
                  text={d.example?.de ?? d.de}
                  className="contents"
                  buttonClassName="h-9 w-9"
                  feedbackClassName="ml-9 basis-full"
                  size={18}
                />
              </Card>
            );
          })}
        </div>
      )}
      <WordActionMenu
        word={menuWord}
        onClose={() => setMenuWord(null)}
        onAdd={(word) => {
          const d = dict.find((item) => item.de === word.de);
          if (d) saveWord(d, favorites.includes(d.de));
          setMenuWord(null);
        }}
      />
    </div>
  );
}
