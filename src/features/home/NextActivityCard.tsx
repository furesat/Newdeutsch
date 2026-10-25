// Ana sayfa: "Bugün için öneri" — kanıta, hatalara ve tekrar kartlarına göre tek öneri + gerekçesi.
// "Başka öneri" bu öneriyi bu oturum için atlar; hiçbir şey zorla dayatılmaz.
import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useLiveQuery } from 'dexie-react-hooks';
import { ArrowRight, Lightbulb } from 'lucide-react';
import { countDue } from '@/lib/db';
import { courseForLevel, COURSE } from '@/content/course';
import { isModuleOpen } from '@/lib/moduleAccess';
import { recommendNext } from '@/lib/nextActivity';
import { useEvidenceStore } from '@/features/exercise/useEvidence';
import { useDueMistakeCount } from '@/features/mistakes/useMistakes';
import { useJourney } from '@/features/journey/useJourney';
import { useStore } from '@/store/useStore';
import { useT } from '@/i18n';
import { cn } from '@/lib/utils';

export function NextActivityCard({ className }: { className?: string }) {
  const { t } = useT();
  const progress = useStore((s) => s.progress);
  const level = useStore((s) => s.settings.level);
  const courseLang = useStore((s) => s.settings.courseLang);
  const moduleLock = useStore((s) => s.settings.moduleLock);
  const profileId = useStore((s) => s.settings.activeProfileId);
  const dueCards = useLiveQuery(() => countDue(), [profileId], 0);
  const dueMistakes = useDueMistakeCount();
  const journey = useJourney();
  const evidence = useEvidenceStore();
  const [skip, setSkip] = useState<string[]>([]);
  const course = level === 'C1' ? undefined : courseForLevel(level, courseLang) ?? COURSE;

  const list = useMemo(
    () =>
      course
        ? recommendNext({
            course,
            completed: progress.completedLessons,
            isOpen: (id) => isModuleOpen(progress, { moduleLock }, id),
            evidence,
            dueCards,
            dueMistakes,
            assessedQuizScores: progress.assessedQuizScores,
            exam: { id: journey?.examId, date: journey?.examDate },
            now: Date.now(),
            skip,
          })
        : [],
    [course, progress, moduleLock, evidence, dueCards, dueMistakes, journey?.examId, journey?.examDate, skip],
  );
  const top = list[0];
  if (!top) return null;
  return (
    <section className={cn('card space-y-2 rounded-[22px] p-4', className)} aria-labelledby="next-title">
      <h2 id="next-title" className="flex items-center gap-2 text-[15px] font-bold">
        <Lightbulb size={18} className="text-primary" aria-hidden /> {t('na.title')}
      </h2>
      <p className="text-sm" aria-live="polite">{t(top.reason, top.vars)}</p>
      <div className="flex flex-wrap gap-2">
        <Link to={top.to} className="btn-primary btn-md">
          {t('na.go')} <ArrowRight size={16} aria-hidden />
        </Link>
        {list.length > 1 && (
          <button type="button" onClick={() => setSkip((s) => [...s, top.id])} className="btn-secondary btn-md">
            {t('na.other')}
          </button>
        )}
      </div>
    </section>
  );
}
