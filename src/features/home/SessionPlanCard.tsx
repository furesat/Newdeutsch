// Ana sayfa: "Bugün kaç dakikan var?" — tek beyinden (src/lib/brain) o süreye sığan bir oturum planı.
// Varsayılan süre Dein Weg'deki günlük hedeften gelir; açılan bloklar bugün için "yapıldı" sayılır (yalnız bu sekme).
import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, Clock } from 'lucide-react';
import { courseForLevel, COURSE } from '@/content/course';
import { onLearning } from '@/lib/brain/events';
import { loadBrain } from '@/lib/brain/load';
import type { Brain } from '@/lib/brain/model';
import { planMinutes, planSession, type PlanBlock } from '@/lib/brain/plan';
import { pickScene } from '@/lib/brain/scenes';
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

/** Yerel takvim günü; uygulama öne gelince ve dakikada bir yeniden okunur (gece açık kalan sayfa için). */
export function useLocalDay(): string {
  const [day, setDay] = useState(() => new Date().toDateString());
  useEffect(() => {
    const check = () => setDay(new Date().toDateString());
    const timer = setInterval(check, 60_000);
    document.addEventListener('visibilitychange', check);
    window.addEventListener('focus', check);
    return () => {
      clearInterval(timer);
      document.removeEventListener('visibilitychange', check);
      window.removeEventListener('focus', check);
    };
  }, []);
  return day;
}

/** Bu profilde öğrenme kaydı yazıldıkça artan sayaç (kısa aralıktaki olaylar tek yeniden kuruluma iner). */
export function useLearningVersion(profileId: string, delayMs = 250): number {
  const [v, setV] = useState(0);
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined;
    const off = onLearning((e) => {
      if (e.profileId !== profileId) return;
      clearTimeout(timer);
      timer = setTimeout(() => setV((x) => x + 1), delayMs);
    });
    return () => {
      off();
      clearTimeout(timer);
    };
  }, [profileId, delayMs]);
  return v;
}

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
  const [state, setState] = useState<'loading' | 'ready' | 'error'>('loading');
  const [done, setDone] = useState<string[]>(() => readDone(profileId));
  const learned = useLearningVersion(profileId);

  useEffect(() => setDone(readDone(profileId)), [profileId]);
  useEffect(() => {
    let alive = true;
    loadBrain(course)
      .then((b) => {
        if (!alive) return;
        setBrain(b);
        setState('ready');
      })
      .catch(() => {
        if (!alive) return;
        setBrain(null);
        setState('error');
      });
    return () => {
      alive = false;
    };
    // Yeniden kur: profil, ders ilerlemesi, bekleyen hata sayısı veya yeni bir öğrenme kaydı (src/lib/brain/events).
  }, [course, profileId, progress.completedLessons, dueMistakes, learned]);

  // Randevuya kalan gün takvim gününe bağlı: gün değişince plan yeniden kurulur.
  const day = useLocalDay();
  const plan = useMemo(() => {
    if (!brain || !course) return [];
    const isOpen = (id: string) => isModuleOpen(progress, { moduleLock }, id);
    const scene = pickScene({ journey, course, completed: progress.completedLessons, isOpen, now: new Date(day) });
    return planSession({ brain, minutes, dueMistakes, course, completed: progress.completedLessons, isOpen, scene });
  }, [brain, course, minutes, dueMistakes, progress, moduleLock, journey, day]);
  if (!course) return null;

  const label = (b: PlanBlock) => {
    const vars = { ...b.vars };
    if (b.kind === 'speak' && typeof vars.skill === 'string') vars.skill = t(`skill.${vars.skill}` as MessageKey);
    if (b.kind === 'scene') {
      if (typeof vars.kind === 'string') vars.kind = t(`plan.appt.${vars.kind}` as MessageKey);
      if (typeof vars.days === 'number')
        vars.when = vars.days === 0 ? t('plan.when.today') : vars.days === 1 ? t('plan.when.tomorrow') : t('plan.when.days', { n: vars.days });
      if (typeof vars.context === 'string') vars.context = t(`jr.ctx.${vars.context}` as MessageKey);
    }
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
      <fieldset className="flex flex-wrap gap-2">
        <legend className="sr-only">{t('plan.pick')}</legend>
        {PLAN_CHOICES.map((m) => (
          <label
            key={m}
            className={cn(
              'cursor-pointer rounded-full px-3 py-1.5 text-sm font-semibold focus-within:ring-2 focus-within:ring-primary',
              m === minutes ? 'bg-primary text-white' : 'btn-secondary',
            )}
          >
            {/* Native radios: arrow keys move between the durations. */}
            <input type="radio" name="plan-minutes" value={m} checked={m === minutes} onChange={() => setChosen(m)} className="sr-only" />
            {t('plan.minutes', { n: m })}
          </label>
        ))}
      </fieldset>
      {state === 'loading' && <p className="text-sm text-muted" role="status">{t('plan.loading')}</p>}
      {state === 'error' && <p className="text-sm text-muted" role="alert">{t('plan.error')}</p>}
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
