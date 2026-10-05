import { useMemo, useState } from 'react';
import { BackLink } from '@/components/ui/BackLink';

import { ArrowLeft, Search, ChevronDown, BookText } from 'lucide-react';
import { isAuthorOnlySection, useC1Reference } from '@/content/c1reference';
import { C1Markdown } from '@/components/ui/C1Markdown';
import { Card, Skeleton, EmptyState } from '@/components/ui/primitives';
import { normalizeLoose } from '@/lib/answer';
import { cn } from '@/lib/utils';
import { SectionLandmarks } from '@/components/ui/SectionLandmarks';
import { getLang, translate, type MessageKey } from '@/i18n';
const tt = (key: MessageKey, vars?: Record<string, string | number>) => translate(getLang(), key, vars);

export default function C1Reference() {
  const { reference, loading } = useC1Reference();
  const [q, setQ] = useState('');
  const [openId, setOpenId] = useState<string | null>(null);

  const sections = useMemo(() => (reference?.sections ?? []).filter((s) => !isAuthorOnlySection(s.title)), [reference]);

  const filtered = useMemo(() => {
    const nq = normalizeLoose(q);
    if (!nq) return sections;
    return sections.filter(
      (s) => normalizeLoose(s.title).includes(nq) || normalizeLoose(s.bodyMd).includes(nq),
    );
  }, [q, sections]);

  return (
    <div className="px-4 pb-6 pt-5">
      <header className="mb-3 flex items-center gap-3">
        <BackLink to="/c1" aria-label={tt('song.backAria')} className="rounded-full p-1.5 text-muted hover:bg-surface-2">
          <ArrowLeft size={22} />
        </BackLink>
        <div className="flex-1">
          <h1 className="text-2xl font-extrabold tracking-tight">{tt('c1.ref')}</h1>
          <p className="text-sm text-muted">{tt('c1.refSub')}</p>
        </div>
        <span className="rounded-full bg-primary-soft px-2.5 py-1 text-xs font-bold text-primary">C1</span>
      </header>
      <div className="-mt-1 mb-3 flex justify-center">
        <SectionLandmarks pathname="/c1/reference" className="h-[54px] opacity-70" />
      </div>

      <Card className="mb-4 bg-gradient-to-br from-primary/10 to-surface">
        <div className="flex items-center gap-2 font-bold"><BookText size={18} className="text-primary" /> {tt('c1.refBook')}</div>
        <p className="mt-1 text-sm text-muted">
          {tt('c1.refBookDesc')}
        </p>
      </Card>

      <div className="relative mb-3">
        <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder={tt('c1.refSearch')}
          className="input pl-10"
          aria-label={tt('c1.refSearchAria')}
        />
      </div>

      {loading ? (
        <div className="space-y-2">
          {Array.from({ length: 6 }).map((_, i) => <Skeleton key={i} className="h-14 w-full" />)}
        </div>
      ) : sections.length === 0 ? (
        <EmptyState
          icon="📄"
          title={tt('c1.refMissing')}
          desc={tt('c1.refMissingDesc')}
        />
      ) : filtered.length === 0 ? (
        <EmptyState icon="🔍" title={tt('c1.noResult')} desc={tt('gram.noneDesc')} />
      ) : (
        <ul className="space-y-2">
          {filtered.map((s) => {
            const open = openId === s.id;
            return (
              <li key={s.id} className="overflow-hidden rounded-2xl border border-border bg-surface">
                <button
                  type="button"
                  onClick={() => setOpenId(open ? null : s.id)}
                  className="flex w-full items-center justify-between gap-2 px-4 py-3 text-left"
                  aria-expanded={open}
                >
                  <span className="font-bold">{s.title}</span>
                  <ChevronDown size={18} className={cn('shrink-0 text-muted transition-transform', open && 'rotate-180')} />
                </button>
                {open && (
                  <div className="border-t border-border p-4">
                    <C1Markdown text={s.bodyMd} source="C1 Referans" />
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
