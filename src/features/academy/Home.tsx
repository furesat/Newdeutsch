import { useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { BookOpenCheck, ChevronRight, Cloud, CloudOff, FlaskConical, GraduationCap, Headset, Layers, Wrench } from 'lucide-react';
import { Card, ProgressRing } from '@/components/ui/primitives';
import { cn } from '@/lib/utils';
import { LESSON_STEPS, dailyPlan, dayKey, deProgress, dueKeys, itProgress, lessonDone, weakTopics, type PlanItem } from '@/academy/engine';
import { useAcademy } from './AcademyContext';
import { useAcademyText, type AcademyCopyKey } from './copy';
import { AcademyHeader, topicLabel } from './parts';

const BUDGET_KEY = 'deutschweg:academy-budget';
type Budget = 20 | 40 | 60;

function readBudget(): Budget {
  try {
    const n = Number(localStorage.getItem(BUDGET_KEY));
    return n === 40 || n === 60 ? n : 20;
  } catch {
    return 20;
  }
}

export default function AcademyHome() {
  const tx = useAcademyText();
  const { catalog, progress, saveState } = useAcademy();
  const [budget, setBudget] = useState<Budget>(readBudget);
  const plan = dailyPlan(budget, progress, catalog);
  const due = dueKeys(progress).length;
  const today = progress.minutes[dayKey()] ?? 0;
  const weak = weakTopics(progress);

  const pick = (b: Budget) => {
    setBudget(b);
    try {
      localStorage.setItem(BUDGET_KEY, String(b));
    } catch {
      /* device preference only */
    }
  };

  const tiles = [
    { to: '#module', label: tx('practice'), icon: Wrench, tint: '#457B9D' },
    { to: '/akademie/gespraeche', label: tx('conversations'), icon: Headset, tint: '#E76F8E' },
    { to: '/akademie/wortschatz', label: tx('vocabulary'), icon: BookOpenCheck, tint: '#2A9D8F', badge: due ? tx('due', { n: due }) : undefined },
    { to: '/akademie/labor', label: tx('lab'), icon: FlaskConical, tint: '#7C8CFF' },
    { to: '/akademie/pruefung', label: tx('exam'), icon: GraduationCap, tint: '#F4A261' },
  ];

  return (
    <div className="pb-8">
      <AcademyHeader
        title={tx('title')}
        subtitle={tx('subtitle')}
        back={null}
        right={
          <span className="flex items-center gap-1 text-xs text-muted" title={tx(saveState === 'local' ? 'localOnly' : 'synced')}>
            {saveState === 'local' ? <CloudOff size={14} aria-hidden /> : <Cloud size={14} aria-hidden />}
            <span className="sr-only">{tx(saveState === 'local' ? 'localOnly' : 'synced')}</span>
          </span>
        }
      />
      <div className="space-y-5 px-4">
        <Card className="space-y-3">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-bold">{tx('todayGoal')}</h2>
            <div role="radiogroup" aria-label={tx('todayGoal')} className="flex gap-1">
              {([20, 40, 60] as Budget[]).map((b) => (
                <button key={b} type="button" role="radio" aria-checked={budget === b} onClick={() => pick(b)} className={cn('rounded-full px-3 py-1 text-xs font-bold', budget === b ? 'bg-primary text-primary-fg' : 'bg-surface-2')}>
                  {tx('minutes', { n: b })}
                </button>
              ))}
            </div>
          </div>
          <p className="text-xs text-muted">{tx('todayDone', { n: Math.round(today) })}</p>
          {plan.length === 0 ? (
            <p className="text-sm">{tx('planEmpty')}</p>
          ) : (
            <ol className="space-y-1.5">
              {plan.map((item, i) => (
                <PlanRow key={i} item={item} />
              ))}
            </ol>
          )}
        </Card>

        <div className="grid grid-cols-2 gap-3">
          <Card className="flex flex-col items-center gap-1 text-center">
            <ProgressRing value={itProgress(progress, catalog)} size={80} stroke={8}>
              <span className="text-lg font-extrabold">{itProgress(progress, catalog)}%</span>
            </ProgressRing>
            <p className="text-sm font-semibold">{tx('itProgress')}</p>
          </Card>
          <Card className="flex flex-col items-center gap-1 text-center">
            <ProgressRing value={deProgress(progress, catalog)} size={80} stroke={8}>
              <span className="text-lg font-extrabold">{deProgress(progress, catalog)}%</span>
            </ProgressRing>
            <p className="text-sm font-semibold">{tx('deProgress')}</p>
          </Card>
        </div>

        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {tiles.map((t) => (
            <li key={t.to}>
              <TileLink to={t.to}>
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl text-white" style={{ background: t.tint }}>
                  <t.icon size={18} aria-hidden />
                </span>
                <span className="min-w-0 text-sm font-semibold leading-tight">
                  {t.label}
                  {t.badge && <span className="block text-xs font-normal text-primary">{t.badge}</span>}
                </span>
              </TileLink>
            </li>
          ))}
        </ul>

        <Card>
          <h2 className="mb-1 font-bold">{tx('weak')}</h2>
          {weak.length ? (
            <ul className="flex flex-wrap gap-1.5">
              {weak.map((w) => (
                <li key={w} className="chip" lang="de">{topicLabel(w)}</li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-muted">{tx('weakEmpty')}</p>
          )}
        </Card>

        <section id="module" aria-labelledby="ak-modules" className="space-y-2">
          <h2 id="ak-modules" className="px-1 text-[13px] font-semibold uppercase tracking-wide text-muted">{tx('modules')}</h2>
          {[...catalog.modules].sort((a, b) => a.order - b.order).map((m) => (
            <Card key={m.id} className={cn('space-y-2', m.status === 'planned' && 'opacity-70')}>
              <div className="flex items-start gap-3">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-primary-soft font-extrabold text-primary">{m.order}</span>
                <div className="min-w-0 flex-1">
                  <p className="font-bold" lang="de">{m.title}</p>
                  <p className="text-xs text-muted">{m.titleTr} · {m.status === 'ready' ? tx('lessons', { n: m.lessonIds.length }) : tx('planned')}</p>
                </div>
                <Layers size={16} className="text-muted" aria-hidden />
              </div>
              <p className="text-sm text-muted" lang="de">{m.summary}</p>
              {m.lessonIds.length > 0 && (
                <ul className="divide-y divide-border">
                  {m.lessonIds.map((id) => {
                    const l = catalog.lessons.find((x) => x.id === id);
                    if (!l) return null;
                    const n = lessonDone(progress, id);
                    return (
                      <li key={id}>
                        <Link to={`/akademie/lektion/${id}`} className="flex items-center gap-2 py-2.5">
                          <span className="min-w-0 flex-1 text-sm font-medium" lang="de">{l.title}</span>
                          <span className="text-xs text-muted">{n}/{LESSON_STEPS.length}</span>
                          <ChevronRight size={16} className="text-muted" aria-hidden />
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              )}
            </Card>
          ))}
        </section>
      </div>
    </div>
  );
}

function TileLink({ to, children }: { to: string; children: ReactNode }) {
  const cls = 'card flex h-full items-center gap-3 p-3';
  // In-page anchor (module list below) vs. route.
  return to.startsWith('#') ? (
    <a href={to} className={cls}>{children}</a>
  ) : (
    <Link to={to} className={cls}>{children}</Link>
  );
}

function PlanRow({ item }: { item: PlanItem }) {
  const tx = useAcademyText();
  const { catalog } = useAcademy();
  let to = '/akademie';
  let label = '';
  if (item.kind === 'review') {
    to = '/akademie/wortschatz';
    label = tx('planReview', { n: item.count });
  } else if (item.kind === 'lesson') {
    const l = catalog.lessons.find((x) => x.id === item.lessonId);
    to = `/akademie/lektion/${item.lessonId}?step=${item.step}`;
    label = `${tx(`step_${item.step}` as AcademyCopyKey)} · ${l?.title ?? ''}`;
  } else if (item.kind === 'scenario') {
    const s = catalog.scenarios.find((x) => x.id === item.scenarioId);
    to = `/akademie/gespraeche/${item.scenarioId}`;
    label = `${tx('planScenario')} · ${s?.title ?? ''}`;
  } else {
    const l = catalog.labs.find((x) => x.id === item.labId);
    to = `/akademie/labor/${item.labId}`;
    label = `${tx('planLab')} · ${l?.title ?? ''}`;
  }
  return (
    <li>
      <Link to={to} className="flex items-center gap-2 rounded-xl bg-surface-2 px-3 py-2">
        <span className="min-w-0 flex-1 text-sm" lang="de">{label}</span>
        <span className="text-xs text-muted">{tx('minutes', { n: item.minutes })}</span>
        <ChevronRight size={16} className="text-muted" aria-hidden />
      </Link>
    </li>
  );
}
