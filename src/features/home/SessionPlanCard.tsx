// Ana sayfa: "Bugün kaç dakikan var?" — tek beyinden (src/lib/brain) o süreye sığan bir oturum planı.
// Varsayılan süre Dein Weg'deki günlük hedeften gelir; açılan bloklar bugün için "yapıldı" sayılır (yalnız bu sekme).
import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, Clock } from 'lucide-react';
import { courseForLevel, COURSE } from '@/content/course';
import { loadBrain } from '@/lib/brain/load';
import type { Brain } from '@/lib/brain/model';
import { planMinutes, planSession, type PlanBlock } from '@/lib/brain/plan';
import { isModuleOpen } from '@/lib/moduleAccess';
import { useDueMistakeCount } from '@/features/mistakes/useMistakes';
import { useJourney } from '@/features/journey/useJourney';
import { useStore } from '@/store/useStore';
import { useT, type MessageKey } from '@/i18n';
import { cn } from '@/lib/utils';

export const PLAN_CHOICES = [5, 12, 20, 30] as const;

/** Günlük hedefe en yakın seçenek (hedef yoksa 12 dk). */
export function defaultMinutes(goal?: number): number {
  if (!goal) return 12;
  return PLAN_CHOICES.reduce((best, m) => (Math.abs(m - goal) < Math.abs(best - goal) ? m : best), PLAN_CHOICES[0]);
}

const doneKey = (profileId: string) => `deutschweg:plan-done:${profileId}:${new Date().toDateString()}`;
function readDone(profileId: string): string[] {
  try {
    const v = JSON.parse(sessionStorage.getItem(doneKey(profileId)) ?? '[]');
    return Array.isArray(v) ? v.filter((x): x is string => typeof x === 'string') : [];
  } catch {
    return [];
  }
}
function writeDone(profileId: string, ids: string[]) {
  try {
    sessionStorage.setItem(doneKey(profileId), JSON.stringify(ids));
  } catch {
    /* private mode: this view only */
  }
}

const blockId = (b: PlanBlock) => `${b.kind}:${b.to}`;

export function SessionPlanCard({ className }: { className?: string }) {
  const { t } = useT();
  const progress = useStore((s) => s.progress);
  const level = useStore((s) => s.settings.level);
  const courseLang = useStore((s) => s.settings.courseLang);
  const moduleLock = useStore((s) => s.settings.moduleLock);
  const profileId = useStore((s) => s.settings.activeProfileId);
  const dueMistakes = useDueMistakeCount();
  const journey = useJourney();
  const course = level === 'C1' ? undefined : courseForLevel(level, courseLang) ?? COURSE;
  const [chosen, setChosen] = useState<number | null>(null);
  const minutes = chosen ?? defaultMinutes(journey?.dailyGoalMinutes);
  const [brain, setBrain] = useState<Brain | null>(null);
  const [done, setDone] = useState<string[]>(() => readDone(profileId));

  useEffect(() => setDone(readDone(profileId)), [profileId]);
  useEffect(() => {
    let alive = true;
    loadBrain(course)
      .then((b) => alive && setBrain(b))
      .catch(() => alive && setBrain(null));
    return () => {
      alive = false;
    };
    // Yeniden kur: profil, ders ilerlemesi veya bekleyen hata sayısı değişince.
  }, [course, profileId, progress.completedLessons, dueMistakes]);

  const plan = useMemo(
    () =>
      brain && course
        ? planSession({ brain, minutes, dueMistakes, course, completed: progress.completedLessons, isOpen: (id) => isModuleOpen(progress, { moduleLock }, id) })
        : [],
    [brain, course, minutes, dueMistakes, progress, moduleLock],
  );
  if (!course) return null;

  const label = (b: PlanBlock) => {
    const vars = { ...b.vars };
    if (b.kind === 'speak' && typeof vars.skill === 'string') vars.skill = t(`skill.${vars.skill}` as MessageKey);
    return t(b.reason as MessageKey, vars);
  };
  const mark = (b: PlanBlock) => {
    const next = [...new Set([...done, blockId(b)])];
    setDone(next);
    writeDone(profileId, next);
  };

  return (
    <section className={cn('card space-y-3 rounded-[22px] p-4', className)} aria-labelledby="plan-title">
      <h2 id="plan-title" className="flex items-center gap-2 text-[15px] font-bold">
        <Clock size={18} className="text-primary" aria-hidden /> {t('plan.title')}
      </h2>
      <div role="radiogroup" aria-label={t('plan.pick')} className="flex flex-wrap gap-2">
        {PLAN_CHOICES.map((m) => (
          <button
            key={m}
            type="button"
            role="radio"
            aria-checked={m === minutes}
            onClick={() => setChosen(m)}
            className={cn('rounded-full px-3 py-1.5 text-sm font-semibold', m === minutes ? 'bg-primary text-white' : 'btn-secondary')}
          >
            {t('plan.minutes', { n: m })}
          </button>
        ))}
      </div>
      {plan.length > 0 && (
        <>
          <ol className="space-y-2" aria-live="polite">
            {plan.map((b) => {
              const isDone = done.includes(blockId(b));
              return (
                <li key={blockId(b)}>
                  <Link
                    to={b.to}
                    onClick={() => mark(b)}
                    className={cn('flex min-h-11 items-center gap-3 rounded-xl border border-border px-3 py-2 text-sm', isDone && 'opacity-60')}
                  >
                    <span className="w-12 shrink-0 text-xs font-bold text-muted">{t('plan.minutes', { n: b.minutes })}</span>
                    <span className="min-w-0 flex-1">{label(b)}</span>
                    {isDone && (
                      <span className="flex shrink-0 items-center gap-1 text-xs font-semibold text-primary">
                        <Check size={14} aria-hidden /> {t('plan.done')}
                      </span>
                    )}
                  </Link>
                </li>
              );
            })}
          </ol>
          <p className="text-xs text-muted">
            {t('plan.total', { n: planMinutes(plan) })} · {t('plan.why')}
          </p>
        </>
      )}
    </section>
  );
}
