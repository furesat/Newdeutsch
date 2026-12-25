import { useId, useRef, useState } from 'react';
import { Clapperboard } from 'lucide-react';
import { useT } from '@/i18n';
import { clock, type LessonVideoInfo } from '@/lib/lessonVideo';

const CAPTIONS = { tr: 'Deutsch + Türkçe', en: 'Deutsch + English', es: 'Deutsch + Español', de: 'Deutsch' };

/** Dersin başındaki çizgi anlatımlı video. Kendiliğinden başlamaz; oynatılana kadar yalnız kapağı iner. */
export function LessonVideo({ video, heading: Heading = 'h2' }: { video: LessonVideoInfo; heading?: 'h2' | 'h4' }) {
  const { t } = useT();
  const headingId = useId();
  const player = useRef<HTMLVideoElement>(null);
  const [failed, setFailed] = useState(false);
  const jump = (at: number) => {
    if (!player.current) return;
    player.current.currentTime = at;
    void player.current.play()?.catch(() => undefined);
  };
  return (
    <section aria-labelledby={headingId} className="mb-4">
      <Heading id={headingId} className="mb-2 flex items-center gap-2 text-sm font-bold">
        <Clapperboard size={16} className="shrink-0 text-muted" aria-hidden />
        {t('lesson.video')}
        <span className="font-semibold tabular-nums text-muted">{clock(video.seconds)}</span>
      </Heading>
      <video
        ref={player}
        controls
        playsInline
        preload="none"
        poster={video.poster}
        src={video.src}
        aria-label={`${t('lesson.video')}: ${video.title}`}
        onError={() => setFailed(true)}
        className="aspect-video w-full rounded-3xl border border-border bg-surface-2"
      >
        <track kind="captions" src={video.captions} srcLang={video.lang} label={CAPTIONS[video.lang]} />
      </video>
      {video.chapters.length > 1 && (
        <ul aria-label={t('lesson.videoChapters')} className="mt-2 flex flex-wrap gap-2">
          {video.chapters.map((c) => (
            <li key={c.at}>
              <button
                type="button"
                onClick={() => jump(c.at)}
                className="min-h-11 rounded-full border border-border bg-surface-2 px-4 text-sm font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
              >
                {c.title} <span className="tabular-nums text-muted">{clock(c.at)}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
      {failed && (
        <div className="mt-2 flex flex-wrap items-center gap-2">
          <p role="status" className="text-sm text-muted">{t('lesson.videoError')}</p>
          <button
            type="button"
            onClick={() => {
              setFailed(false);
              player.current?.load();
              void player.current?.play()?.catch(() => undefined);
            }}
            className="min-h-11 rounded-full border border-border bg-surface-2 px-4 text-sm font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
          >
            {t('quiz.retry')}
          </button>
        </div>
      )}
    </section>
  );
}
