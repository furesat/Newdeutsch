import { BackLink } from '@/components/ui/BackLink';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Info } from 'lucide-react';
import { useC1, findC1Module } from '@/content/c1';
import { Card, Skeleton, EmptyState } from '@/components/ui/primitives';
import { C1Markdown } from '@/components/ui/C1Markdown';
import { getLang, translate, type MessageKey } from '@/i18n';
const tt = (key: MessageKey, vars?: Record<string, string | number>) => translate(getLang(), key, vars);

export default function C1TestPage() {
  const { moduleId = '' } = useParams();
  const { modules, loading } = useC1();
  const mod = findC1Module(modules, moduleId);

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

      <Card className="p-4">
        <C1Markdown text={mod.testMd} />
      </Card>
    </div>
  );
}
