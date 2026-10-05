import { BackLink } from '@/components/ui/BackLink';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, BookText, Check, Mic } from 'lucide-react';
import { useC1 } from '@/content/c1';
import { useStore } from '@/store/useStore';
import { Card, Skeleton, EmptyState } from '@/components/ui/primitives';
import { getLang, translate, type MessageKey } from '@/i18n';
import { SceneImage } from '@/components/ui/SceneImage';
import { useCamUI } from '@/lib/camUI';
import { c1Image } from '@/lib/scenes';
import { cn } from '@/lib/utils';
import { SectionLandmarks } from '@/components/ui/SectionLandmarks';
const tt = (key: MessageKey, vars?: Record<string, string | number>) => translate(getLang(), key, vars);

export default function C1Curriculum() {
  const { modules, loading } = useC1();
  const cam = useCamUI();
  const completed = useStore((s) => s.progress.completedLessons);

  return (
    <div className="px-4 pb-6 pt-5">
      <header className="mb-3 flex items-center gap-3">
        <BackLink to="/curriculum" aria-label={tt('song.backAria')} className="rounded-full p-1.5 text-muted hover:bg-surface-2">
          <ArrowLeft size={22} />
        </BackLink>
        <div className="flex-1">
          <h1 className="text-2xl font-extrabold tracking-tight">{tt('c1.title')}</h1>
          <p className="text-sm text-muted">{tt('c1.sub', { n: modules.length || 14 })}</p>
        </div>
        <span className="rounded-full bg-primary-soft px-2.5 py-1 text-xs font-bold text-primary">C1</span>
      </header>
      <div className="-mt-1 mb-3 flex justify-center">
        <SectionLandmarks pathname="/c1" className="h-[54px] opacity-70" />
      </div>

      <Card className="mb-3 bg-gradient-to-br from-primary/10 to-surface">
        <div className="flex items-center gap-2 font-bold"><BookText size={18} className="text-primary" /> {tt('c1.bank')}</div>
        <p className="mt-1 text-sm text-muted">
          {tt('c1.bankDesc')}
        </p>
      </Card>

      <Link to="/c1/reference" className="mb-4 block">
        <Card className="flex items-center gap-3 p-3 transition-transform hover:-translate-y-0.5">
          <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-primary-soft text-primary">
            <BookText size={20} />
          </div>
          <div className="min-w-0 flex-1">
            <p className="font-bold">{tt('c1.ref')}</p>
            <p className="text-xs text-muted">{tt('c1.refDesc')}</p>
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
            <p className="text-xs text-muted">{tt('c1.labDesc')}</p>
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
          title={tt('mod.c1Missing')}
          desc={tt('c1.missingDesc')}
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
                    {cam && c1Image(m.num, 'thumb') ? (
                      <SceneImage src={c1Image(m.num, 'thumb')!} className="h-12 w-12 shrink-0 rounded-xl">
                        <span className={cn('absolute inset-0 grid text-white', allDone ? 'place-items-center bg-black/35' : 'items-end justify-start bg-gradient-to-t from-black/55 to-transparent p-1 text-xs font-extrabold')}>
                          {allDone ? <Check size={20} strokeWidth={3} aria-hidden /> : m.num}
                        </span>
                      </SceneImage>
                    ) : (
                    <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-primary text-white">
                      {allDone ? <Check size={22} /> : <span className="text-sm font-extrabold">{m.num}</span>}
                    </div>
                    )}
                    <div className="min-w-0 flex-1">
                      <p className="text-[11px] font-semibold uppercase tracking-wide text-muted">{tt('mod.n', { n: m.num })}</p>
                      <p className="truncate font-bold">{m.title}</p>
                      <p className="text-xs text-muted">
                        {tt('mod.lessons', { n: m.lessons.length })}{done > 0 && ` · ${tt('mod.lessonsDone', { a: done, b: m.lessons.length })}`}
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
