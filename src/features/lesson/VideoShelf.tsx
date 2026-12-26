// Hangi dersin videosu var? Müfredatta ve personel sayfasında video rafı, ders ve ünite satırlarında küçük işaret.
import { Link } from 'react-router-dom';
import { Clapperboard } from 'lucide-react';
import { useT } from '@/i18n';
import { SceneImage } from '@/components/ui/SceneImage';
import { isModuleOpen } from '@/lib/moduleAccess';
import { clock, lessonVideo, videoLessons } from '@/lib/lessonVideo';
import { useStore } from '@/store/useStore';
import { cn } from '@/lib/utils';

export function VideoShelf({ team = false, className }: { team?: boolean; className?: string }) {
  const { t } = useT();
  const courseLang = useStore((s) => s.settings.courseLang);
  const moduleLock = useStore((s) => s.settings.moduleLock);
  const progress = useStore((s) => s.progress);
  const list = videoLessons(courseLang, team).filter(({ lessonId }) => isModuleOpen(progress, { moduleLock }, lessonId.replace(/-l\d+$/, '')));
  if (!list.length) return null;
  const id = team ? 'team-videos' : 'course-videos';
  return (
    <section aria-labelledby={id} className={cn('min-w-0 space-y-3', className)}>
      <h2 id={id} className="text-lg font-bold">{t('lesson.videos')} <span className="font-semibold tabular-nums text-muted">{list.length}</span></h2>
      <ul className="flex snap-x gap-3 overflow-x-auto pb-2">
        {list.map(({ lessonId, video }) => (
          <li key={lessonId} className="w-56 shrink-0 snap-start">
            <Link to={`/lesson/${lessonId}`} className="card block h-full overflow-hidden p-0">
              <SceneImage src={video.poster} className="aspect-video w-full" />
              <span className="block p-3">
                <span className="block font-semibold leading-snug" lang={video.lang}>{video.title}</span>
                <span className="mt-1 flex items-center gap-1.5 text-sm tabular-nums text-muted"><Clapperboard size={14} aria-hidden /> {clock(video.seconds)}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** Verilen derslerden en az birinin videosu varsa görünür. */
export function VideoMark({ lessons, className }: { lessons: { id: string }[]; className?: string }) {
  const { t } = useT();
  if (!lessons.some((l) => lessonVideo(l.id))) return null;
  return (
    <span className={cn('flex w-fit shrink-0 items-center gap-1 rounded-full bg-primary-soft px-2 py-0.5 text-xs font-semibold text-text', className)}>
      <Clapperboard size={13} aria-hidden /> {t('lesson.videoMark')}
    </span>
  );
}
