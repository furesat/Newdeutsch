import { Link } from 'react-router-dom';
import { Lock, Check, ArrowRight } from 'lucide-react';
import { COURSE, moduleProgressPct } from '@/content/course';
import { useStore } from '@/store/useStore';
import { PageHeader } from '@/components/Layout';
import { ProgressBar } from '@/components/ui/primitives';
import { Icon } from '@/components/ui/Icon';
import { cn } from '@/lib/utils';

export default function Curriculum() {
  const progress = useStore((s) => s.progress);

  return (
    <div className="pb-4">
      <PageHeader title="Müfredat" subtitle="14 modüllük A1 yolculuğu" />

      {/* Seviye seçici: A1 (bu sayfa) / C1 */}
      <div className="mb-3 flex gap-2 px-4">
        <span className="flex-1 rounded-xl border border-primary bg-primary-soft px-3 py-2 text-center text-sm font-bold text-primary">
          A1 Müfredatı
        </span>
        <Link
          to="/c1"
          className="flex flex-1 items-center justify-center gap-1 rounded-xl border border-border bg-surface px-3 py-2 text-center text-sm font-bold text-muted hover:text-text"
        >
          C1 (İleri) <ArrowRight size={15} />
        </Link>
      </div>

      <div className="relative px-4">
        {/* vertical path line */}
        <div className="absolute bottom-6 left-[2.65rem] top-6 w-0.5 bg-border" aria-hidden />
        <ul className="space-y-3">
          {COURSE.modules.map((m) => {
            const unlocked = progress.unlockedModules.includes(m.id);
            const pct = moduleProgressPct(m, progress.completedLessons);
            const passed = (progress.quizScores[m.test.id] ?? 0) >= m.test.passScore;
            const complete = pct === 100 && passed;

            const node = (
              <div className="flex items-center gap-3">
                <div
                  className={cn(
                    'relative z-10 grid h-[3.25rem] w-[3.25rem] shrink-0 place-items-center rounded-2xl border-2 transition-colors',
                    complete && 'border-teal bg-teal text-white',
                    !complete && unlocked && 'border-primary bg-primary text-white',
                    !unlocked && 'border-border bg-surface-2 text-muted',
                  )}
                >
                  {!unlocked ? <Lock size={20} /> : complete ? <Check size={24} /> : <Icon name={m.icon} size={22} />}
                </div>
                <div
                  className={cn(
                    'flex flex-1 items-center gap-3 rounded-2xl border p-3',
                    unlocked ? 'border-border bg-surface' : 'border-dashed border-border bg-surface/50',
                  )}
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-semibold text-muted">Modül {m.order}</span>
                      {complete && <span className="text-[10px] font-bold uppercase text-teal">tamam</span>}
                    </div>
                    <p className={cn('truncate font-bold', !unlocked && 'text-muted')}>{m.title}</p>
                    <p className="truncate text-xs text-muted">{m.titleDe} · {m.lessons.length} ders</p>
                    {unlocked && pct > 0 && <ProgressBar value={pct} className="mt-1.5 h-1.5" />}
                  </div>
                  {!unlocked && <span className="text-xs text-muted">önizle</span>}
                </div>
              </div>
            );

            return (
              <li key={m.id}>
                <Link to={`/module/${m.id}`} aria-label={`${m.title} modülü`}>
                  {node}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
