import { useMemo, useState } from 'react';
import { Flame } from 'lucide-react';
import { useT } from '@/i18n';
import { useStore } from '@/store/useStore';
import { courseOfModule } from '@/content/course';
import { pickWarmup } from '@/lib/warmup';
import { ExercisePlayer } from '@/features/exercise/ExercisePlayer';
import { Button } from '@/components/ui/primitives';

function today(): string {
  const d = new Date();
  return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
}

/** Ders başında isteğe bağlı 3 soruluk hatırlama ısınması (önceki tamamlanan derslerden). */
export function Warmup({ moduleId, lessonId }: { moduleId: string; lessonId: string }) {
  const { t } = useT();
  const completed = useStore((s) => s.progress.completedLessons);
  const items = useMemo(() => pickWarmup(courseOfModule(moduleId), lessonId, completed, today()), [moduleId, lessonId, completed]);
  const [phase, setPhase] = useState<'offer' | 'play' | 'done' | 'skipped'>('offer');
  const [score, setScore] = useState(0);
  if (!items.length || phase === 'skipped') return null;

  return (
    <section aria-labelledby={`warmup-${lessonId}`} className="card mb-4 space-y-3 p-4">
      <h2 id={`warmup-${lessonId}`} className="flex items-center gap-2 text-base font-bold">
        <Flame size={18} className="shrink-0 text-warn" aria-hidden /> {t('warm.title')}
      </h2>
      {phase === 'offer' && (
        <>
          <p className="text-sm text-muted">{t('warm.desc', { n: items.length })}</p>
          <div className="flex gap-2">
            <Button onClick={() => setPhase('play')}>{t('warm.start')}</Button>
            <Button variant="secondary" onClick={() => setPhase('skipped')}>
              {t('warm.skip')}
            </Button>
          </div>
        </>
      )}
      {phase === 'play' && (
        <ExercisePlayer
          items={items}
          onComplete={(pct) => {
            setScore(pct);
            setPhase('done');
          }}
        />
      )}
      {phase === 'done' && (
        <div className="flex items-center justify-between gap-3">
          <p className="text-sm">{t('warm.done', { n: score })}</p>
          <Button variant="secondary" onClick={() => setPhase('skipped')}>
            {t('warm.close')}
          </Button>
        </div>
      )}
    </section>
  );
}
