import { BackLink } from '@/components/ui/BackLink';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check, ClipboardCheck } from 'lucide-react';
import { useC1, findC1Module } from '@/content/c1';
import { useStore } from '@/store/useStore';
import { Card, Skeleton, EmptyState } from '@/components/ui/primitives';
import { SceneImage } from '@/components/ui/SceneImage';
import { useCamUI } from '@/lib/camUI';
import { c1Image } from '@/lib/scenes';
import { getLang, translate, type MessageKey } from '@/i18n';
const tt = (key: MessageKey, vars?: Record<string, string | number>) => translate(getLang(), key, vars);

export default function C1ModulePage() {
  const { moduleId = '' } = useParams();
  const { modules, loading } = useC1();
  const completed = useStore((s) => s.progress.completedLessons);
  const mod = findC1Module(modules, moduleId);
  const cam = useCamUI();

  if (loading) {
    return (
      <div className="space-y-2 p-4 pt-6">
        <Skeleton className="h-8 w-2/3" />
        {Array.from({ length: 4 }).map((_, i) => <Skeleton key={i} className="h-14 w-full" />)}
      </div>
    );
  }

  if (!mod) {
    return (
      <div className="p-4 pt-10">
        <EmptyState icon="🔍" title={tt('mod.notFound')} desc={tt('c1.modNotFoundDesc')} action={<Link to="/c1" className="btn-primary btn-md">{tt('c1.back')}</Link>} />
      </div>
    );
  }

  return (
    <div className="px-4 pb-6 pt-5">
      <header className="mb-3 flex items-center gap-3">
        <BackLink to="/c1" aria-label={tt('song.backAria')} className="rounded-full p-1.5 text-muted hover:bg-surface-2">
          <ArrowLeft size={22} />
        </BackLink>
        <div className="min-w-0 flex-1">
          <p className="text-[11px] font-semibold uppercase tracking-wide text-muted">{tt('mod.c1n', { n: mod.num })}</p>
          <h1 className="text-xl font-extrabold leading-tight">{mod.title}</h1>
        </div>
      </header>

      {cam && c1Image(mod.num, 'card') && (
        <SceneImage src={c1Image(mod.num, 'card')!} eager className="mb-4 aspect-[3/2] w-full rounded-3xl" />
      )}

      {mod.goal && (
        <Card className="mb-4 bg-gradient-to-br from-primary/10 to-surface">
          <p className="text-sm"><span className="font-bold">🎯 {tt('c1.goal')}</span>{mod.goal}</p>
        </Card>
      )}

      <ul className="space-y-2">
        {mod.lessons.map((l) => {
          const done = completed[l.id];
          return (
            <li key={l.id}>
              <Link to={`/c1/lesson/${l.id}`}>
                <Card className="flex items-center gap-3 p-3 transition-transform hover:-translate-y-0.5">
                  <div className={`grid h-9 w-9 shrink-0 place-items-center rounded-lg text-xs font-bold ${done ? 'bg-teal text-white' : 'bg-surface-2 text-muted'}`}>
                    {done ? <Check size={18} /> : l.code}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-[11px] font-semibold text-muted">{tt('c1.lessonN', { n: l.code })}</p>
                    <p className="truncate font-semibold">{l.title}</p>
                  </div>
                  <ArrowRight size={18} className="shrink-0 text-muted" />
                </Card>
              </Link>
            </li>
          );
        })}

        {mod.testMd && (
          <li>
            <Link to={`/c1/test/${mod.id}`}>
              <Card className="flex items-center gap-3 p-3 transition-transform hover:-translate-y-0.5">
                <div className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-primary-soft text-primary">
                  <ClipboardCheck size={18} />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-[11px] font-semibold text-muted">{tt('c1.assessment')}</p>
                  <p className="font-semibold">{tt('mod.testN', { n: mod.num })}</p>
                </div>
                <ArrowRight size={18} className="shrink-0 text-muted" />
              </Card>
            </Link>
          </li>
        )}
      </ul>
    </div>
  );
}
