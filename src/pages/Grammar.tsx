import { useMemo, useState } from 'react';
import { useT } from '@/i18n';
import { Search, ChevronDown, Shapes, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { GRAMMAR } from '@/content/grammar';
import { GrammarBlockView } from '@/features/lesson/blocks';
import { PageHeader } from '@/components/Layout';
import { EmptyState } from '@/components/ui/primitives';
import { normalizeLoose } from '@/lib/answer';
import { cn } from '@/lib/utils';

export default function Grammar() {
  const { t } = useT();
  const [q, setQ] = useState('');
  const [openId, setOpenId] = useState<string | null>(GRAMMAR[0]?.id ?? null);

  const filtered = useMemo(() => {
    const nq = normalizeLoose(q);
    if (!nq) return GRAMMAR;
    return GRAMMAR.filter(
      (g) => normalizeLoose(g.title).includes(nq) || normalizeLoose(g.block.explanationMd).includes(nq),
    );
  }, [q]);

  return (
    <div className="px-4 pb-4 pt-5">
      <PageHeader title={t('more.grammar')} subtitle={t('gram.subtitle')} />
      <Link to="/artikel" className="card mb-3 flex items-center gap-3 p-3">
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-der/15 text-der">
          <Shapes size={20} aria-hidden />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block font-bold">{t('more.articles')}</span>
          <span className="block text-xs text-muted">{t('art.sub')}</span>
        </span>
        <ChevronRight size={18} className="text-muted" aria-hidden />
      </Link>
      <div className="relative mb-3">
        <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={t('gram.search')} className="input pl-10" aria-label={t('gram.searchAria')} />
      </div>

      {filtered.length === 0 ? (
        <EmptyState icon="📐" title={t('gram.none')} desc={t('gram.noneDesc')} />
      ) : (
        <ul className="space-y-2">
          {filtered.map((g) => {
            const open = openId === g.id;
            return (
              <li key={g.id} className="overflow-hidden rounded-2xl border border-border bg-surface">
                <button
                  type="button"
                  onClick={() => setOpenId(open ? null : g.id)}
                  className="flex w-full items-center justify-between gap-2 px-4 py-3 text-left"
                  aria-expanded={open}
                >
                  <span className="flex items-center gap-2 font-bold">
                    <span className="text-xs font-semibold text-primary">{g.id}</span>
                    {g.title}
                  </span>
                  <ChevronDown size={18} className={cn('shrink-0 text-muted transition-transform', open && 'rotate-180')} />
                </button>
                {open && (
                  <div className="border-t border-border p-4">
                    <GrammarBlockView block={g.block} />
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
