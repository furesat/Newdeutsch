import { useMemo, useState, type ReactNode } from 'react';
import { ArrowLeft, ArrowRight, Check, Sparkles } from 'lucide-react';
import { useT, type MessageKey } from '@/i18n';
import { Button } from '@/components/ui/primitives';
import { cn } from '@/lib/utils';
import { useCamUI } from '@/lib/camUI';
import { deriveStage, suggestTargetLevel } from '@/lib/journey';
import {
  COUNTRY_OPTIONS,
  DAILY_GOALS,
  EXAM_TARGETS,
  GOAL_OPTIONS,
  LEVEL_OPTIONS,
  PROFESSIONS,
  SPECIALIZATIONS,
  WORK_CONTEXTS,
  examTargetsFor,
  type LevelOption,
  type ProfessionId,
} from '@/content/journey/options';
import type { DestinationCountry, JourneyProfile, MigrationGoal } from '@/types/journey';

type Step = 'country' | 'goal' | 'level' | 'exam' | 'dates' | 'profession' | 'spec' | 'contexts' | 'daily';

export function OptionButton({
  selected,
  onClick,
  children,
  badge,
}: {
  selected: boolean;
  onClick: () => void;
  children: ReactNode;
  badge?: string;
}) {
  const cam = useCamUI();
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onClick}
      className={cn(
        'flex min-h-[52px] w-full items-center justify-between gap-3 rounded-2xl border px-4 py-3 text-left font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary',
        cam
          ? cn('glass rounded-[22px]', selected && 'ring-2 ring-text/70')
          : selected
            ? 'border-primary bg-primary-soft'
            : 'border-border bg-surface',
      )}
    >
      <span className="min-w-0">{children}</span>
      <span className="flex shrink-0 items-center gap-2">
        {badge && <span className="rounded-full bg-primary/15 px-2 py-0.5 text-xs font-bold text-primary">{badge}</span>}
        {selected && <Check size={20} className={cam ? 'text-text' : 'text-primary'} aria-hidden />}
      </span>
    </button>
  );
}

/**
 * Onboarding v2 adımları (araştırma §9). Hem ilk kurulumda hem /path düzenlemede kullanılır.
 * Mevcut kayıt needsSetup ise seçimler boş başlar (otomatik türetilen değerler "seçilmiş" sayılmaz).
 */
export function JourneySetup({
  initial,
  includeDailyGoal = false,
  onDone,
  doneLabel,
}: {
  initial: JourneyProfile;
  includeDailyGoal?: boolean;
  onDone: (j: JourneyProfile) => void;
  doneLabel?: string;
}) {
  const { t } = useT();
  const fresh = !!initial.needsSetup;
  const [country, setCountry] = useState<DestinationCountry | null>(fresh ? null : initial.destinationCountry);
  const [goals, setGoals] = useState<MigrationGoal[]>(fresh ? [] : [initial.primaryGoal, ...initial.secondaryGoals]);
  const [level, setLevel] = useState<LevelOption | null>(
    fresh ? null : initial.levelUnsure ? 'unsure' : initial.currentLevel,
  );
  const [exam, setExam] = useState<string | null>(
    fresh ? null : (initial.examId ?? (initial.examProvider === 'none' ? 'none' : 'unsure')),
  );
  const [dates, setDates] = useState({
    examDate: initial.examDate ?? '',
    arrivalDate: initial.arrivalDate ?? '',
    workStartDate: initial.workStartDate ?? '',
  });
  const [profession, setProfession] = useState<ProfessionId | 'skip' | null>(
    fresh ? null : ((initial.professionTrack as ProfessionId | undefined) ?? 'skip'),
  );
  const [spec, setSpec] = useState<string | undefined>(initial.specialization);
  const [contexts, setContexts] = useState<string[]>(initial.workContexts);
  const [daily, setDaily] = useState(initial.dailyGoalMinutes || 20);
  const [idx, setIdx] = useState(0);

  const prof = profession && profession !== 'skip' ? profession : undefined;
  const steps = useMemo<Step[]>(() => {
    const s: Step[] = ['country', 'goal', 'level', 'exam', 'dates', 'profession'];
    if (prof && SPECIALIZATIONS[prof]) s.push('spec');
    if (prof && prof !== 'student') s.push('contexts');
    if (includeDailyGoal) s.push('daily');
    return s;
  }, [prof, includeDailyGoal]);
  const step = steps[Math.min(idx, steps.length - 1)];
  const last = idx >= steps.length - 1;

  const ready =
    (step === 'country' && !!country) ||
    (step === 'goal' && goals.length > 0) ||
    (step === 'level' && !!level) ||
    (step === 'exam' && !!exam) ||
    (step === 'profession' && !!profession) ||
    step === 'dates' ||
    step === 'spec' ||
    step === 'contexts' ||
    step === 'daily';

  function pickCountry(c: DestinationCountry) {
    setCountry(c);
    if (exam && !examTargetsFor(c).some((e) => e.id === exam)) setExam(null);
  }
  function toggleGoal(g: MigrationGoal) {
    setGoals((cur) => (cur.includes(g) ? cur.filter((x) => x !== g) : [...cur, g]));
  }
  function toggleContext(c: string) {
    setContexts((cur) => (cur.includes(c) ? cur.filter((x) => x !== c) : [...cur, c]));
  }

  function finish() {
    const target = EXAM_TARGETS.find((e) => e.id === exam);
    const currentLevel = level && level !== 'unsure' ? level : 'A1';
    const draft: JourneyProfile = {
      ...initial,
      destinationCountry: country ?? 'UNDECIDED',
      primaryGoal: goals[0] ?? 'daily-life',
      secondaryGoals: goals.slice(1),
      currentLevel,
      levelUnsure: level === 'unsure' ? true : undefined,
      targetLevel: suggestTargetLevel(currentLevel, target?.level),
      examProvider: target?.provider,
      examId: target && target.id !== 'unsure' ? target.id : undefined,
      examDate: dates.examDate || undefined,
      arrivalDate: dates.arrivalDate || undefined,
      workStartDate: dates.workStartDate || undefined,
      professionTrack: prof,
      specialization: prof && SPECIALIZATIONS[prof]?.includes(spec ?? '') ? spec : undefined,
      workContexts: prof && prof !== 'student' ? contexts : [],
      dailyGoalMinutes: includeDailyGoal ? daily : initial.dailyGoalMinutes,
      needsSetup: undefined,
    };
    onDone({ ...draft, journeyStage: deriveStage(draft) });
  }

  function next() {
    if (last) finish();
    else setIdx((i) => i + 1);
  }

  const head = (q: MessageKey, hint?: MessageKey) => (
    <div className="mb-5 text-center">
      <p className="text-xs font-semibold uppercase tracking-wide text-muted">{t('jr.stepOf', { n: idx + 1, t: steps.length })}</p>
      <h1 className="mt-1 text-2xl font-extrabold">{t(q)}</h1>
      {hint && <p className="mt-2 text-sm text-muted">{t(hint)}</p>}
    </div>
  );

  let body: ReactNode = null;
  if (step === 'country')
    body = (
      <>
        {head('jr.country.q', 'jr.country.hint')}
        <div className="space-y-3">
          {COUNTRY_OPTIONS.map((c) => (
            <OptionButton key={c} selected={country === c} onClick={() => pickCountry(c)}>
              {t(`jr.country.${c}` as MessageKey)}
            </OptionButton>
          ))}
        </div>
      </>
    );
  else if (step === 'goal')
    body = (
      <>
        {head('jr.goal.q', 'jr.goal.hint')}
        <div className="space-y-2.5">
          {GOAL_OPTIONS.map((g) => (
            <OptionButton
              key={g}
              selected={goals.includes(g)}
              onClick={() => toggleGoal(g)}
              badge={goals[0] === g ? t('jr.goal.primary') : undefined}
            >
              {t(`jr.goal.${g}` as MessageKey)}
            </OptionButton>
          ))}
        </div>
      </>
    );
  else if (step === 'level')
    body = (
      <>
        {head('jr.level.q')}
        <div className="space-y-2.5">
          {LEVEL_OPTIONS.map((l) => (
            <OptionButton key={l} selected={level === l} onClick={() => setLevel(l)}>
              {t(`jr.level.${l}` as MessageKey)}
            </OptionButton>
          ))}
        </div>
        {level === 'unsure' && <p className="mt-3 text-center text-sm text-muted">{t('jr.level.unsureNote')}</p>}
        {level === 'B2' && <p className="mt-3 text-center text-sm text-muted">{t('jr.level.b2Note')}</p>}
        {level === 'C1' && <p className="mt-3 text-center text-sm text-muted">{t('jr.level.c1Note')}</p>}
      </>
    );
  else if (step === 'exam')
    body = (
      <>
        {head('jr.exam.q', 'jr.exam.hint')}
        <div className="space-y-2.5">
          {examTargetsFor(country ?? 'UNDECIDED').map((e) => (
            <OptionButton key={e.id} selected={exam === e.id} onClick={() => setExam(e.id)}>
              {t(`jr.exam.${e.id}` as MessageKey)}
            </OptionButton>
          ))}
        </div>
      </>
    );
  else if (step === 'dates')
    body = (
      <>
        {head('jr.dates.q', 'jr.dates.hint')}
        <div className="space-y-4">
          {(
            [
              ['examDate', 'jr.date.exam'],
              ['arrivalDate', 'jr.date.arrival'],
              ['workStartDate', 'jr.date.work'],
            ] as const
          ).map(([key, label]) => (
            <div key={key}>
              <label htmlFor={`jr-${key}`} className="mb-1 block text-sm font-semibold">
                {t(label)}
              </label>
              <div className="flex gap-2">
                <input
                  id={`jr-${key}`}
                  type="date"
                  value={dates[key]}
                  onChange={(e) => setDates((d) => ({ ...d, [key]: e.target.value }))}
                  className="h-12 min-w-0 flex-1 rounded-xl border border-border bg-surface px-3 text-base"
                />
                {dates[key] && (
                  <Button variant="ghost" size="sm" className="h-12" onClick={() => setDates((d) => ({ ...d, [key]: '' }))}>
                    {t('jr.date.clear')}
                  </Button>
                )}
              </div>
            </div>
          ))}
        </div>
      </>
    );
  else if (step === 'profession')
    body = (
      <>
        {head('jr.prof.q', 'jr.prof.hint')}
        <div className="space-y-2.5">
          {PROFESSIONS.map((p) => (
            <OptionButton key={p} selected={profession === p} onClick={() => setProfession(p)}>
              {t(`jr.prof.${p}` as MessageKey)}
            </OptionButton>
          ))}
          <OptionButton selected={profession === 'skip'} onClick={() => setProfession('skip')}>
            {t('jr.prof.skip')}
          </OptionButton>
        </div>
      </>
    );
  else if (step === 'spec' && prof)
    body = (
      <>
        {head('jr.spec.q')}
        <div className="space-y-2.5">
          {(SPECIALIZATIONS[prof] ?? []).map((s) => (
            <OptionButton key={s} selected={spec === s} onClick={() => setSpec(spec === s ? undefined : s)}>
              {t(`jr.spec.${s}` as MessageKey)}
            </OptionButton>
          ))}
        </div>
      </>
    );
  else if (step === 'contexts')
    body = (
      <>
        {head('jr.ctx.q', 'jr.ctx.hint')}
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {WORK_CONTEXTS.map((c) => (
            <OptionButton key={c} selected={contexts.includes(c)} onClick={() => toggleContext(c)}>
              {t(`jr.ctx.${c}` as MessageKey)}
            </OptionButton>
          ))}
        </div>
      </>
    );
  else if (step === 'daily')
    body = (
      <>
        {head('onb.dailyQ', 'onb.dailyHint')}
        <div className="space-y-3">
          {DAILY_GOALS.map((g) => (
            <OptionButton key={g} selected={daily === g} onClick={() => setDaily(g)}>
              {t('onb.perDay', { n: g })}
              <span className="ml-2 text-sm font-normal text-muted">
                {g === 10 ? t('onb.light') : g === 20 ? t('onb.regular') : t('onb.intense')}
              </span>
            </OptionButton>
          ))}
        </div>
      </>
    );

  return (
    <div className="mx-auto flex w-full max-w-sm flex-1 flex-col">
      <div className="flex-1">{body}</div>
      <div className="mt-6 flex gap-3">
        {idx > 0 && (
          <Button variant="secondary" size="lg" onClick={() => setIdx((i) => i - 1)} aria-label={t('jr.back')}>
            <ArrowLeft size={18} aria-hidden />
          </Button>
        )}
        <Button full size="lg" disabled={!ready} onClick={next}>
          {last ? (
            <>
              <Sparkles size={18} aria-hidden /> {doneLabel ?? t('jr.save')}
            </>
          ) : (
            <>
              {t('ex.continue')} <ArrowRight size={18} aria-hidden />
            </>
          )}
        </Button>
      </div>
    </div>
  );
}
