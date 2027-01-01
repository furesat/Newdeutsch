import { useEffect, useId, useRef, useState } from 'react';
import { Clapperboard } from 'lucide-react';
import { useT } from '@/i18n';
import { clock, type LessonVideoInfo } from '@/lib/lessonVideo';

const CAPTIONS = { tr: 'Deutsch + Türkçe', en: 'Deutsch + English', es: 'Deutsch + Español', de: 'Deutsch' };

/** full: altyazı ve kapakla; bare: yalnız film; local: indirilmiş film. */
type Way = 'full' | 'bare' | 'local';

/** Dersin başındaki çizgi anlatımlı video. Kendiliğinden başlamaz; oynatılana kadar yalnız kapağı iner. */
export function LessonVideo({ video, heading: Heading = 'h2' }: { video: LessonVideoInfo; heading?: 'h2' | 'h3' | 'h4' }) {
  const { t } = useT();
  const headingId = useId();
  const player = useRef<HTMLVideoElement>(null);
  const [way, setWay] = useState<Way>('full');
  const [state, setState] = useState<'ok' | 'loading' | 'failed'>('ok');
  const [local, setLocal] = useState<string | null>(null);
  const [tried, setTried] = useState<string[]>([]);
  const [round, setRound] = useState(0);
  const at = useRef(0);
  const run = useRef(0);
  useEffect(() => () => { run.current += 1; }, []);
  useEffect(() => () => { if (local) URL.revokeObjectURL(local); }, [local]);
  // Yeni oynatıcı kaldığı yerden sürer. Telefon kendiliğinden başlatmaya izin vermezse öğrenci bir kez daha basar.
  useEffect(() => {
    const el = player.current;
    if (way === 'full' || !el) return;
    if (at.current > 0) el.currentTime = at.current;
    void el.play()?.catch(() => undefined);
  }, [way, local, round]);

  /** Bazı telefonlarda (iPhone Safari) ilk oynatıcı açılmıyor: önce altyazısız ve kapaksız yeni bir oynatıcı, sonra tamamı indirilmiş video denenir. */
  const download = async (before: string[]) => {
    const mine = (run.current += 1);
    setState('loading');
    try {
      const answer = await fetch(video.src, { cache: 'reload' });
      const type = answer.headers.get('content-type') ?? '';
      if (!answer.ok || !type.startsWith('video/')) throw new Error(`H${answer.status} ${type.split(';')[0]}`);
      const film = await answer.arrayBuffer();
      if (mine !== run.current) return;
      setLocal(URL.createObjectURL(new Blob([film], { type: 'video/mp4' })));
      setWay('local');
      setState('ok');
    } catch (e) {
      if (mine !== run.current) return;
      setTried([...before, e instanceof Error ? e.message : 'N']);
      setState('failed');
    }
  };
  const onError = () => {
    if (state !== 'ok') return;
    const el = player.current;
    if (el?.currentTime) at.current = el.currentTime;
    const next = [...tried, `${way[0].toUpperCase()}${el?.error?.code ?? '?'} ${el?.error?.message ?? ''}`.trim()];
    setTried(next);
    if (way === 'full') setWay('bare');
    else if (way === 'bare') void download(next);
    else setState('failed');
  };
  const again = () => {
    setTried([]);
    setRound((n) => n + 1);
    setLocal(null);
    setState('ok');
    setWay('bare');
  };
  const jump = (to: number) => {
    if (!player.current) return;
    at.current = to;
    player.current.currentTime = to;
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
        key={`${way}-${round}`}
        ref={player}
        controls
        playsInline
        preload={way === 'full' ? 'none' : 'metadata'}
        poster={way === 'full' ? video.poster : undefined}
        src={way === 'local' && local ? local : video.src}
        aria-label={`${t('lesson.video')}: ${video.title}`}
        onError={onError}
        className="aspect-video w-full rounded-3xl border border-border bg-surface-2"
      >
        {way === 'full' && <track kind="captions" src={video.captions} srcLang={video.lang} label={CAPTIONS[video.lang]} />}
      </video>
      {state === 'loading' && <p role="status" className="mt-2 text-sm text-muted">{t('lesson.videoLoading')}</p>}
      {state === 'failed' && (
        <div className="mt-2 flex flex-wrap items-center gap-2">
          <p role="status" className="text-sm text-muted">
            {t('lesson.videoError')} <span className="break-words">({[...tried, navigator.serviceWorker?.controller ? 'S1' : 'S0'].join(', ')})</span>
          </p>
          <button
            type="button"
            onClick={again}
            className="min-h-11 rounded-full border border-border bg-surface-2 px-4 text-sm font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
          >
            {t('quiz.retry')}
          </button>
          <a
            href={video.src}
            target="_blank"
            rel="noopener"
            className="inline-flex min-h-11 items-center rounded-full border border-border bg-surface-2 px-4 text-sm font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
          >
            {t('lesson.videoOpen')}
          </a>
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
