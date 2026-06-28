import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Search, ChevronDown, BookText } from 'lucide-react';
import { useC1Reference } from '@/content/c1reference';
import { C1Markdown } from '@/components/ui/C1Markdown';
import { Card, Skeleton, EmptyState } from '@/components/ui/primitives';
import { normalizeLoose } from '@/lib/answer';
import { cn } from '@/lib/utils';

export default function C1Reference() {
  const { reference, loading } = useC1Reference();
  const [q, setQ] = useState('');
  const [openId, setOpenId] = useState<string | null>(null);

  const sections = reference?.sections ?? [];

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
        <Link to="/c1" aria-label="Geri" className="rounded-full p-1.5 text-muted hover:bg-surface-2">
          <ArrowLeft size={22} />
        </Link>
        <div className="flex-1">
          <h1 className="text-2xl font-extrabold tracking-tight">C1 Referans</h1>
          <p className="text-sm text-muted">Dil bilgisi · kelime · Redemittel · sınav</p>
        </div>
        <span className="rounded-full bg-primary-soft px-2.5 py-1 text-xs font-bold text-primary">C1</span>
      </header>

      <Card className="mb-4 bg-gradient-to-br from-primary/10 to-surface">
        <div className="flex items-center gap-2 font-bold"><BookText size={18} className="text-primary" /> C1 başvuru kitabı</div>
        <p className="mt-1 text-sm text-muted">
          Eksiksiz C1 dil bilgisi, akademik kelime/Redemittel listeleri ve sınav hazırlığı. Almanca örneklerde 🔊
          ile telaffuzu dinleyebilir, kelimelere dokunarak hazneye ekleyebilirsin.
        </p>
      </Card>

      <div className="relative mb-3">
        <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Konu, kelime veya kalıp ara…"
          className="input pl-10"
          aria-label="C1 referansında ara"
        />
      </div>

      {loading ? (
        <div className="space-y-2">
          {Array.from({ length: 6 }).map((_, i) => <Skeleton key={i} className="h-14 w-full" />)}
        </div>
      ) : sections.length === 0 ? (
        <EmptyState
          icon="📄"
          title="C1 referansı yüklenemedi"
          desc="public/c1/reference.md dosyası bulunamadı veya boş."
        />
      ) : filtered.length === 0 ? (
        <EmptyState icon="🔍" title="Sonuç bulunamadı" desc="Farklı bir kelime dene." />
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
