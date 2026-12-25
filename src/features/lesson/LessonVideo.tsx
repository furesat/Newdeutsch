import { useEffect, useId, useRef, useState } from 'react';
import { Clapperboard } from 'lucide-react';
import { useT } from '@/i18n';
import { clock, type LessonVideoInfo } from '@/lib/lessonVideo';

const CAPTIONS = { tr: 'Deutsch + Türkçe', en: 'Deutsch + English', es: 'Deutsch + Español', de: 'Deutsch' };

/** Dersin başındaki çizgi anlatımlı video. Kendiliğinden başlamaz; oynatılana kadar yalnız kapağı iner. */
export function LessonVideo({ video, heading: Heading = 'h2' }: { video: LessonVideoInfo; heading?: 'h2' | 'h4' }) {
  const { t } = useT();
  const headingId = useId();
  const player = useRef<HTMLVideoElement>(null);
  const [state, setState] = useState<'ok' | 'loading' | 'failed'>('ok');
  const [detail, setDetail] = useState('');
  const local = useRef<string | null>(null);
  const alive = useRef(true);
  useEffect(() => {
    alive.current = true;
    return () => {
      alive.current = false;
      if (local.current) URL.revokeObjectURL(local.current);
      local.current = null;
    };
  }, []);

  /** Bazı telefonlarda (iPhone Safari) oynatıcı dosyayı parça parça çekemiyor. O zaman videonun tamamı indirilip telefondan oynatılır. */
  const loadWhole = async () => {
    const el = player.current;
    if (!el) return;
    const at = el.currentTime;
    const first = el.error ? `M${el.error.code}` : 'M?';
    setState('loading');
    try {
      const answer = await fetch(video.src, { cache: 'reload' });
      const type = answer.headers.get('content-type') ?? '';
      if (!answer.ok || !type.startsWith('video/')) throw new Error(`H${answer.status} ${type.split(';')[0]}`);
      const film = await answer.blob();
      if (!alive.current || !player.current) return;
      if (local.current) URL.revokeObjectURL(local.current);
      local.current = URL.createObjectURL(new Blob([film], { type: 'video/mp4' }));
      player.current.src = local.current;
      player.current.load();
      if (at > 0) player.current.currentTime = at;
      setState('ok');
      void player.current.play()?.catch(() => undefined);
    } catch (e) {
      if (!alive.current) return;
      setDetail(`${first} · ${e instanceof Error ? e.message : 'N'}`);
      setState('failed');
    }
  };
  const onError = () => {
    if (state === 'loading') return;
    if (!local.current) {
      void loadWhole();
      return;
    }
    const error = player.current?.error;
    setDetail(`L${error?.code ?? '?'} ${error?.message ?? ''}`.trim());
    setState('failed');
  };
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
        onError={onError}
        className="aspect-video w-full rounded-3xl border border-border bg-surface-2"
      >
        <track kind="captions" src={video.captions} srcLang={video.lang} label={CAPTIONS[video.lang]} />
      </video>
      {state === 'loading' && <p role="status" className="mt-2 text-sm text-muted">{t('lesson.videoLoading')}</p>}
      {state === 'failed' && (
        <div className="mt-2 flex flex-wrap items-center gap-2">
          <p role="status" className="text-sm text-muted">
            {t('lesson.videoError')} <span className="whitespace-nowrap">({detail})</span>
          </p>
          <button
            type="button"
            onClick={() => void loadWhole()}
            className="min-h-11 rounded-full border border-border bg-surface-2 px-4 text-sm font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
          >
            {t('quiz.retry')}
          </button>
        </div>
      )}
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
    </section>
  );
}
