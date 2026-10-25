import { useEffect, useMemo, useRef, useState } from 'react';
import { EvidenceSourceProvider } from '@/features/exercise/evidenceSource';
import { levelOfModuleId } from '@/lib/vocabulary';
import { useLiveQuery } from 'dexie-react-hooks';
import { Brain, RotateCcw, X } from 'lucide-react';
import { contentLangOf, courseForLevel, courseOfModule } from '@/content/course';
import { ExercisePlayer } from '@/features/exercise/ExercisePlayer';
import { ScoreGauge } from '@/components/ui/LineArt';
import { Button, Card } from '@/components/ui/primitives';
import { loadPractice, updatePractice } from '@/lib/db';
import {
  buildPracticeRound,
  pickPracticeModule,
  practiceDoneToday,
  practiceSummary,
  recordPractice,
  type PracticeRound,
} from '@/lib/smartPractice';
import { studiedModuleIds } from '@/lib/moduleAccess';
import { Link } from 'react-router-dom';
import { useStore } from '@/store/useStore';
import { useT } from '@/i18n';
import { cn } from '@/lib/utils';

/** Modül sayfasındaki giriş kartı: ilerleme özeti + başlat. Kelimesi olmayan modülde gösterilmez. */
export function SmartPracticeCard({ moduleId, cam, disabled, onStart }: { moduleId: string; cam: boolean; disabled?: boolean; onStart: () => void }) {
  const { t } = useT();
  const profileId = useStore((s) => s.settings.activeProfileId);
  const store = useLiveQuery(() => loadPractice(profileId), [profileId]);
  const sum = useMemo(() => practiceSummary(courseOfModule(moduleId), moduleId, store ?? {}), [moduleId, store]);
  if (sum.total < 4) return null;
  const body = (
    <>
      <div className="flex items-center gap-3">
        <span className={cn('grid h-11 w-11 shrink-0 place-items-center rounded-full', cam ? 'bg-text/10' : 'rounded-xl bg-primary-soft text-primary')}>
          <Brain size={20} aria-hidden />
        </span>
        <div className="min-w-0 flex-1">
          <h2 className="text-[16px] font-bold">{t('sp.title')}</h2>
          <p className="text-[12px] text-muted">{t('sp.desc')}</p>
        </div>
      </div>
      <p className="text-[12px] font-semibold text-muted">{t('sp.stats', { p: sum.practiced, n: sum.total, w: sum.weak })}</p>
      <Button full variant="secondary" disabled={disabled} onClick={onStart}>
        {t('sp.start')}
      </Button>
    </>
  );
  return cam ? <section className="glass space-y-3 rounded-[26px] p-4">{body}</section> : <Card className="space-y-3">{body}</Card>;
}

/** Tam ekran pratik turu; her tur yeni üretilir, cevaplar kelime istatistiğine yazılır. */
export function SmartPractice({ moduleId, onClose }: { moduleId: string; onClose: () => void }) {
  const { t } = useT();
  const profileId = useStore((s) => s.settings.activeProfileId);
  const markActive = useStore((s) => s.markActiveToday);
  const [round, setRound] = useState<PracticeRound | null>(null);
  const [roundNo, setRoundNo] = useState(0);
  const [score, setScore] = useState<number | null>(null);
  const [weak, setWeak] = useState(0);
  // Kayıtlar sırayla yazılır; tur sonu özeti son cevap kaydedildikten sonra okunur.
  const pending = useRef<Promise<unknown>>(Promise.resolve());

  useEffect(() => {
    let alive = true;
    void loadPractice(profileId).then((store) => {
      if (alive) setRound(buildPracticeRound(courseOfModule(moduleId), moduleId, store));
    });
    return () => {
      alive = false;
    };
  }, [moduleId, profileId, roundNo]);

  return (
    <div className="min-h-[100dvh] px-4 py-6">
      <header className="mb-4 flex items-center gap-3">
        <button onClick={onClose} aria-label={t('mod.close')} className="rounded-full p-1.5 hover:bg-surface-2">
          <X size={22} />
        </button>
        <h1 className="text-lg font-bold">{t('sp.title')}</h1>
      </header>
      {score !== null ? (
        <div className="mx-auto max-w-sm space-y-5 py-6 text-center">
          <h2 className="text-2xl font-extrabold">{t('sp.done')}</h2>
          <ScoreGauge value={score / 100} caption={t('sp.caption')} />
          <p className="rounded-2xl bg-surface-2 p-4 text-sm font-semibold">
            {weak > 0 ? t('sp.weakMsg', { w: weak }) : t('sp.allGood')}
          </p>
          <div className="grid gap-2">
            <Button
              full
              onClick={() => {
                setScore(null);
                setRound(null);
                setRoundNo((n) => n + 1);
              }}
            >
              <RotateCcw size={18} /> {t('sp.again')}
            </Button>
            <Button full variant="secondary" onClick={onClose}>
              {t('quiz.backModule')}
            </Button>
          </div>
        </div>
      ) : round && round.items.length ? (
        <EvidenceSourceProvider value={{ source: 'smart-practice', ref: moduleId, level: levelOfModuleId(moduleId) }}>
          <ExercisePlayer
            key={roundNo}
            items={round.items}
            onItemResult={(i, correct) => {
              const keys = round.keys[i] ?? [];
              pending.current = pending.current.then(() => updatePractice((s) => recordPractice(s, keys, correct), profileId));
            }}
            onComplete={async (s) => {
              markActive();
              await pending.current;
              const store = await loadPractice(profileId);
              setWeak(practiceSummary(courseOfModule(moduleId), moduleId, store).weak);
              setScore(s);
            }}
          />
        </EvidenceSourceProvider>
      ) : null}
    </div>
  );
}

/** Günün akıllı pratik görevi (yalnız A1): en zayıf çalışılmış modül, bugün 10 kelime cevaplanınca tamam. */
export function useSmartPracticeTask(): { to: string; label: string; done: boolean } | null {
  const { t, lang } = useT();
  const level = useStore((s) => s.settings.level);
  const courseLang = useStore((s) => s.settings.courseLang);
  const profileId = useStore((s) => s.settings.activeProfileId);
  const unlockedModules = useStore((s) => s.progress.unlockedModules);
  const completedLessons = useStore((s) => s.progress.completedLessons);
  const store = useLiveQuery(() => loadPractice(profileId), [profileId]);
  return useMemo(() => {
    const course = courseForLevel(level, courseLang);
    if (!course || !store) return null;
    const pick = pickPracticeModule(course, studiedModuleIds(course, { unlockedModules, completedLessons }), store);
    if (!pick) return null;
    const m = course.modules.find((x) => x.id === pick.moduleId)!;
    const title = lang === contentLangOf(m.id) ? m.title : m.titleDe;
    return {
      to: `/module/${m.id}?practice=1`,
      label: pick.weak > 0 ? t('sp.taskWeak', { m: title, n: pick.weak }) : t('sp.task', { m: title }),
      done: practiceDoneToday(store),
    };
  }, [level, courseLang, store, unlockedModules, completedLessons, lang, t]);
}

/** Klasik ana sayfa için kart. */
export function SmartPracticeBanner({ className }: { className?: string }) {
  const { t } = useT();
  const task = useSmartPracticeTask();
  if (!task || task.done) return null;
  return (
    <Link to={task.to} className={cn('block', className)}>
      <Card className="flex items-center gap-3 p-3 transition-transform hover:-translate-y-0.5">
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-primary-soft text-primary">
          <Brain size={20} aria-hidden />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block font-bold">{t('sp.title')}</span>
          <span className="block text-xs text-muted">{task.label}</span>
        </span>
      </Card>
    </Link>
  );
}
