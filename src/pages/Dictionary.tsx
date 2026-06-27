import { useMemo, useState } from 'react';
import { Search, Star } from 'lucide-react';
import { getDictionary, COURSE } from '@/content/course';
import { PageHeader } from '@/components/Layout';
import { Card, EmptyState } from '@/components/ui/primitives';
import { SpeakButton } from '@/components/ui/SpeakButton';
import { useStore } from '@/store/useStore';
import { normalizeLoose } from '@/lib/answer';
import { articleColor, cn } from '@/lib/utils';
import { cardFromVocabItem } from '@/lib/cards';
import { upsertCards } from '@/lib/db';

export default function Dictionary() {
  const dict = useMemo(() => getDictionary(), []);
  const favorites = useStore((s) => s.settings.favorites);
  const toggleFav = useStore((s) => s.toggleFavorite);
  const [q, setQ] = useState('');
  const [moduleId, setModuleId] = useState<string>('all');
  const [favOnly, setFavOnly] = useState(false);

  function saveWord(d: (typeof dict)[number], isFavorite: boolean) {
    toggleFav(d.de);
    if (!isFavorite) void upsertCards([cardFromVocabItem(d, d.moduleId)]);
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
      <PageHeader title="Sözlük" subtitle={`${dict.length} kelime`} />

      <div className="sticky top-0 z-10 -mx-4 space-y-2 bg-bg/95 px-4 pb-2 pt-1 backdrop-blur">
        <div className="relative">
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Almanca veya Türkçe ara…"
            className="input pl-10"
            aria-label="Kelime ara"
          />
        </div>
        <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
          <button
            onClick={() => setFavOnly((f) => !f)}
            className={cn(
              'shrink-0 rounded-full border px-3 py-1.5 text-xs font-semibold',
              favOnly ? 'border-warn bg-warn/15 text-warn' : 'border-border bg-surface',
            )}
          >
            ★ Favoriler
          </button>
          <button
            onClick={() => setModuleId('all')}
            className={cn(
              'shrink-0 rounded-full border px-3 py-1.5 text-xs font-semibold',
              moduleId === 'all' ? 'border-primary bg-primary-soft text-primary' : 'border-border bg-surface',
            )}
          >
            Tümü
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
              {m.title}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="mt-6">
          <EmptyState icon="🔍" title="Sonuç yok" desc="Farklı bir kelime veya filtre dene." />
        </div>
      ) : (
        <ul className="mt-2 space-y-2">
          {filtered.map((d) => {
            const fav = favorites.includes(d.de);
            return (
              <Card key={d.de} className="flex items-center gap-3 p-3">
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
                  aria-label={fav ? 'Favoriden çıkar' : 'Favoriye ekle'}
                  onClick={() => saveWord(d, fav)}
                  className={cn('p-1', fav ? 'text-warn' : 'text-muted')}
                >
                  <Star size={18} fill={fav ? 'currentColor' : 'none'} />
                </button>
              </Card>
            );
          })}
        </ul>
      )}
    </div>
  );
}
