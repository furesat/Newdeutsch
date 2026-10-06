import { parseC1Activities } from '@/content/c1activities';
import { C1Activities } from '@/features/c1/Activities';
import { C1_COPY } from '@/features/c1/copy';
import { C1Markdown } from '@/components/ui/C1Markdown';
import { useStore } from '@/store/useStore';
import { BackLink } from '@/components/ui/BackLink';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Info } from 'lucide-react';
import { useC1, findC1Module } from '@/content/c1';
import { Skeleton, EmptyState } from '@/components/ui/primitives';
import { RevealSection } from '@/components/ui/C1Reveal';
import { getLang, translate, type MessageKey } from '@/i18n';
const tt = (key: MessageKey, vars?: Record<string, string | number>) => translate(getLang(), key, vars);

export default function C1TestPage() {
  const { moduleId = '' } = useParams();
  const { modules, loading } = useC1();
  const mod = findC1Module(modules, moduleId);
  const activityProgress = useStore((s) => s.progress.c1Activities);
  const parsed = parseC1Activities(mod?.testMd ?? '');
  const ready = !parsed.invalid && parsed.activities.every((a) => activityProgress?.[a.id]?.completed);
  const next = mod ? modules[modules.indexOf(mod) + 1] : undefined;

  if (loading) {
    return (
      <div className="space-y-2 p-4 pt-6">
        <Skeleton className="h-8 w-2/3" />
        <Skeleton className="h-40 w-full" />
      </div>
    );
  }

  if (!mod || !mod.testMd) {
    return (
      <div className="p-4 pt-10">
        <EmptyState icon="🔍" title={tt('c1.testNotFound')} desc={tt('c1.testNotFoundDesc')} action={<Link to="/c1" className="btn-primary btn-md">{tt('c1.back')}</Link>} />
      </div>
    );
  }

  return (
    <div className="px-4 pb-8 pt-5">
      <header className="mb-3 flex items-center gap-3">
        <BackLink to={`/c1/module/${mod.id}`} aria-label={tt('song.backAria')} className="rounded-full p-1.5 text-muted hover:bg-surface-2">
          <ArrowLeft size={22} />
        </BackLink>
        <div className="min-w-0 flex-1">
          <p className="text-[11px] font-semibold uppercase tracking-wide text-muted">{tt('mod.c1n', { n: mod.num })}</p>
          <h1 className="text-xl font-extrabold leading-tight">{tt('mod.testTitle')}</h1>
        </div>
      </header>

      <div className="mb-3 flex items-start gap-2 rounded-xl border border-info/30 bg-info/10 p-3 text-xs text-info">
        <Info size={15} className="mt-0.5 shrink-0" />
        <span>{tt('c1.selfTest')}</span>
      </div>

      <>{parsed.invalid ? <p role="alert">{C1_COPY[getLang()].invalid}</p> : parsed.activities.length ? <div className="space-y-4"><C1Markdown text={parsed.prose} /><C1Activities activities={parsed.activities} /></div> : <RevealSection md={mod.testMd} />}</>

      <div className="mt-6 grid gap-2">
        {next && ready && (
          <Link to={`/c1/module/${next.id}`} className="btn-primary btn-lg w-full">
            {tt('lesson.nextModule')} <ArrowRight size={18} />
          </Link>
        )}
        <Link to={`/c1/module/${mod.id}`} className="btn-secondary btn-lg w-full">{tt('c1.backMod')}</Link>
      </div>
    </div>
  );
}

