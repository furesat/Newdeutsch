import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, BookText, Check, Mic } from 'lucide-react';
import { useC1 } from '@/content/c1';
import { useStore } from '@/store/useStore';
import { Card, Skeleton, EmptyState } from '@/components/ui/primitives';

export default function C1Curriculum() {
  const { modules, loading } = useC1();
  const completed = useStore((s) => s.progress.completedLessons);

  return (
    <div className="px-4 pb-6 pt-5">
      <header className="mb-3 flex items-center gap-3">
        <Link to="/curriculum" aria-label="Geri" className="rounded-full p-1.5 text-muted hover:bg-surface-2">
          <ArrowLeft size={22} />
        </Link>
        <div className="flex-1">
          <h1 className="text-2xl font-extrabold tracking-tight">C1 Almanca</h1>
          <p className="text-sm text-muted">İleri seviye · Üniversite & akademik ifade · {modules.length || 14} modül</p>
        </div>
        <span className="rounded-full bg-primary-soft px-2.5 py-1 text-xs font-bold text-primary">C1</span>
      </header>

      <Card className="mb-3 bg-gradient-to-br from-primary/10 to-surface">
        <div className="flex items-center gap-2 font-bold"><BookText size={18} className="text-primary" /> C1 modül bankası</div>
        <p className="mt-1 text-sm text-muted">
          Her modül alt derslere (Lektion) ayrılmıştır: C1 kelime/Redemittel, dil bilgisi-strateji, diyalog,
          okuma, alıştırma ve modül testi. Almanca örneklerin yanındaki 🔊 ile telaffuzu dinleyebilirsin.
        </p>
      </Card>

      <Link to="/c1/reference" className="mb-4 block">
        <Card className="flex items-center gap-3 p-3 transition-transform hover:-translate-y-0.5">
          <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-primary-soft text-primary">
            <BookText size={20} />
          </div>
          <div className="min-w-0 flex-1">
            <p className="font-bold">C1 Referans</p>
            <p className="text-xs text-muted">Dil bilgisi, kelime listeleri, Redemittel ve sınav hazırlığı</p>
          </div>
          <ArrowRight size={18} className="shrink-0 text-muted" />
        </Card>
      </Link>

      <Link to="/sprechen" className="mb-4 block">
        <Card className="flex items-center gap-3 bg-gradient-to-br from-teal/10 to-surface p-3 transition-transform hover:-translate-y-0.5">
          <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-teal text-white">
            <Mic size={20} />
          </div>
          <div className="min-w-0 flex-1">
            <p className="font-bold">Speaking Lab</p>
            <p className="text-xs text-muted">Konuşma pratiği: Reflex, Gespräch Live, Lobby Noise, Explain It</p>
          </div>
          <ArrowRight size={18} className="shrink-0 text-muted" />
        </Card>
      </Link>

      {loading ? (
        <div className="space-y-2">
          {Array.from({ length: 6 }).map((_, i) => <Skeleton key={i} className="h-16 w-full" />)}
        </div>
      ) : modules.length === 0 ? (
        <EmptyState
          icon="📄"
          title="C1 içeriği yüklenemedi"
          desc="public/c1/modules.md dosyası bulunamadı veya boş."
        />
      ) : (
        <ul className="space-y-2.5">
          {modules.map((m) => {
            const done = m.lessons.filter((l) => completed[l.id]).length;
            const allDone = m.lessons.length > 0 && done === m.lessons.length;
            return (
              <li key={m.id}>
                <Link to={`/c1/module/${m.id}`}>
                  <Card className="flex items-center gap-3 p-3 transition-transform hover:-translate-y-0.5">
                    <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-primary text-white">
                      {allDone ? <Check size={22} /> : <span className="text-sm font-extrabold">{m.num}</span>}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-[11px] font-semibold uppercase tracking-wide text-muted">Modül {m.num}</p>
                      <p className="truncate font-bold">{m.title}</p>
                      <p className="text-xs text-muted">
                        {m.lessons.length} ders{done > 0 && ` · ${done}/${m.lessons.length} tamam`}
                      </p>
                    </div>
                    <ArrowRight size={18} className="shrink-0 text-muted" />
                  </Card>
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
