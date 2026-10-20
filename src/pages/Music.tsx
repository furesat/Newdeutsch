import { useMemo, useRef, useState } from 'react';
import { songsEnabled } from '@/lib/contentRights';
import { SongsUnavailable } from '@/features/music/SongsUnavailable';
import { Link } from 'react-router-dom';
import { Music, Sparkles, ArrowRight, Mic2, Gauge, Repeat, Check, Play } from 'lucide-react';
import { SONGS, type Song } from '@/content/songs';
import { PageHeader } from '@/components/Layout';
import { Card, Chip } from '@/components/ui/primitives';
import { SongCover } from '@/components/ui/SongCover';
import { SceneImage } from '@/components/ui/SceneImage';
import { useCamUI } from '@/lib/camUI';
import { useStore } from '@/store/useStore';
import { cn } from '@/lib/utils';
import { useT } from '@/i18n';
import { useMusicPlayer } from '@/features/music/MusicPlayer';
import { useEnergyFrames } from '@/features/music/songEnergy';

const LEVELS = ['Tümü', 'A1', 'A2', 'B1'] as const;

export default function MusicLibrary() {
  if (!songsEnabled()) return <SongsUnavailable />;
  return <MusicLibraryInner />;
}

function MusicLibraryInner() {
  const [level, setLevel] = useState<(typeof LEVELS)[number]>('Tümü');

  const songs = useMemo(
    () => (level === 'Tümü' ? SONGS : SONGS.filter((s) => s.level === level)),
    [level],
  );
  const cam = useCamUI();
  const { t } = useT();
  const completed = useStore((s) => s.progress.songsCompleted);

  if (cam) return <CamMusic songs={songs} level={level} setLevel={setLevel} completed={completed} />;

  return (
    <div className="px-4 pb-6 pt-5">
      <PageHeader title={t('music.title')} subtitle={t('music.subtitle')} />

      {/* Nasıl çalışır? */}
      <Card className="mb-4 bg-gradient-to-br from-primary/10 to-surface">
        <div className="flex items-center gap-2 font-bold">
          <Sparkles size={18} className="text-primary" /> {t('music.why')}
        </div>
        <p className="mt-1.5 text-sm text-muted">
          {t('music.whyDesc')}
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          <Chip className="bg-surface-2 text-muted"><Mic2 size={13} /> {t('music.chipKaraoke')}</Chip>
          <Chip className="bg-surface-2 text-muted"><Gauge size={13} /> {t('music.chipRate')}</Chip>
          <Chip className="bg-surface-2 text-muted"><Repeat size={13} /> {t('music.chipRepeat')}</Chip>
        </div>
      </Card>

      {/* Seviye filtresi */}
      <div className="mb-3 flex gap-2 overflow-x-auto pb-1 no-scrollbar">
        {LEVELS.map((lv) => (
          <button
            key={lv}
            onClick={() => setLevel(lv)}
            className={cn(
              'shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-semibold',
              level === lv ? 'border-primary bg-primary-soft text-primary' : 'border-border bg-surface',
            )}
          >
            {lv}
          </button>
        ))}
      </div>

      <ul className="space-y-3">
        {songs.map((song) => (
          <li key={song.id}>
            <Link to={`/music/${song.slug}`}>
              <Card className="flex items-center gap-3 p-3 transition-transform hover:-translate-y-0.5">
                <div
                  className={cn(
                    'grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-gradient-to-br text-3xl',
                    song.gradient,
                  )}
                  aria-hidden
                >
                  <SongCover songKey={song.id} title={song.title} coverImage={song.coverImage} className="h-full w-full" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <p className="truncate font-bold">{song.title}</p>
                    <span className="shrink-0 rounded-full bg-surface-2 px-1.5 py-0.5 text-[10px] font-bold text-muted">
                      {song.level}
                    </span>
                  </div>
                  <p className="truncate text-sm text-muted">
                    {song.artist} · {song.vocab.length} kelime
                  </p>
                  <div className="mt-1 flex flex-wrap gap-1">
                    {song.themes.slice(0, 3).map((t) => (
                      <span key={t} className="rounded-full bg-surface-2 px-2 py-0.5 text-[10px] font-semibold text-muted">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
                <ArrowRight size={18} className="shrink-0 text-muted" />
              </Card>
            </Link>
          </li>
        ))}
      </ul>

      <p className="mt-5 flex items-center justify-center gap-1.5 text-center text-xs text-muted">
        <Music size={13} /> {SONGS.length} şarkı · yeni mp3’ler eklendikçe burada görünecek
      </p>
    </div>
  );
}

/** Neon ses telleri: çalan şarkının enerjisine göre (bas/orta/tiz) dans eder; çalmıyorken sakin nefes alır. */
function FlowingWave() {
  const { song, state, getTime } = useMusicPlayer();
  const refs = [useRef<SVGPathElement>(null), useRef<SVGPathElement>(null), useRef<SVGPathElement>(null)];
  const W = 400;
  const H = 80;
  const wave = (amp: number, len: number, phase: number, yMid: number) => {
    let d = '';
    for (let x = 0; x <= W; x += 4) {
      const y = yMid + Math.sin((x / len) * Math.PI * 2 + phase) * amp * Math.sin((x / W) * Math.PI);
      d += `${x === 0 ? 'M' : 'L'}${x} ${y.toFixed(1)}`;
    }
    return d;
  };
  useEnergyFrames(song?.slug, state.playing, getTime, (e, t) => {
    const idle = 0.12 + 0.05 * Math.sin(t * 1.3);
    const lines = [
      { amp: 6 + 30 * Math.max(idle, e.low), len: 170, speed: 1.1 + e.low * 2.5 },
      { amp: 4 + 22 * Math.max(idle * 0.8, e.mid), len: 110, speed: -1.6 - e.mid * 3 },
      { amp: 2 + 14 * Math.max(idle * 0.6, e.high), len: 70, speed: 2.4 + e.high * 4 },
    ];
    lines.forEach((l, i) => refs[i].current?.setAttribute('d', wave(l.amp, l.len, t * l.speed, H / 2 + (i - 1) * 3)));
  });
  return (
    <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" className="music-wave pointer-events-none absolute inset-x-0 bottom-3 h-20 w-full" aria-hidden>
      <defs>
        <linearGradient id="mw" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#E9719A" />
          <stop offset=".5" stopColor="#C9A4F7" />
          <stop offset="1" stopColor="#7C9CF2" />
        </linearGradient>
      </defs>
      <path ref={refs[0]} fill="none" stroke="url(#mw)" strokeWidth="2.6" strokeLinecap="round" className="trail-glow" />
      <path ref={refs[1]} fill="none" stroke="url(#mw)" strokeOpacity="0.55" strokeWidth="1.6" strokeLinecap="round" />
      <path ref={refs[2]} fill="none" stroke="#ffffff" strokeOpacity="0.35" strokeWidth="1" strokeLinecap="round" />
    </svg>
  );
}

function CamMusic({
  songs,
  level,
  setLevel,
  completed,
}: {
  songs: Song[];
  level: (typeof LEVELS)[number];
  setLevel: (l: (typeof LEVELS)[number]) => void;
  completed: string[];
}) {
  const { t } = useT();
  const doneCount = SONGS.filter((s) => completed.includes(s.id)).length;
  const next = SONGS.find((s) => !completed.includes(s.id)) ?? SONGS[0];
  return (
    <div className="space-y-4 px-4 pb-8 pt-2 lg:mx-auto lg:max-w-2xl">
      <PageHeader title={t('music.title')} subtitle={t('music.subtitle')} />

      <SceneImage src="/images/learning-generated/29-die-musik.avif" eager className="music-hero rounded-[30px]" imgClassName="music-hero-img">
        <div className="relative flex min-h-[210px] flex-col justify-between gap-3 p-5 pb-24 text-white">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-white/70">{t('music.journey')}</p>
              <p className="mt-1 text-[28px] font-bold leading-tight">
                {doneCount} <span className="text-white/60">/ {SONGS.length}</span>
              </p>
              <p className="text-[13px] text-white/80">{t('music.done')}</p>
            </div>
            <div className="flex gap-1.5">
              <span className="hero-chip flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold"><Mic2 size={12} aria-hidden /> {t('music.karaoke')}</span>
              <span className="hero-chip flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold"><Gauge size={12} aria-hidden /> {t('music.speed')}</span>
            </div>
          </div>
          <div className="h-1.5 overflow-hidden rounded-full bg-white/15" role="progressbar" aria-valuenow={Math.round((doneCount / SONGS.length) * 100)} aria-valuemin={0} aria-valuemax={100} aria-label={t('music.doneAria')}>
            <div className="h-full rounded-full" style={{ width: `${(doneCount / SONGS.length) * 100}%` }} />
          </div>
        </div>
        <FlowingWave />
      </SceneImage>

      <Link to={`/music/${next.slug}`} className="glass flex items-center gap-4 rounded-[26px] p-4">
        <SongCover songKey={next.id} title={next.title} coverImage={next.coverImage} spinning className="h-20 w-20" />
        <span className="min-w-0 flex-1">
          <span className="block text-[12px] font-semibold text-muted">{completed.includes(next.id) ? t('music.again') : t('music.next')}</span>
          <span className="block truncate text-[18px] font-bold leading-tight">{next.title}</span>
          <span className="block truncate text-[13px] text-muted">{next.artist} · {t('music.words', { n: next.vocab.length })}</span>
        </span>
        <span className="dusk-cta grid h-12 w-12 shrink-0 place-items-center rounded-full text-white">
          <Play size={20} fill="currentColor" className="ml-0.5" aria-hidden />
        </span>
      </Link>

      <div role="radiogroup" aria-label={t('music.level')} className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
        {LEVELS.map((lv) => (
          <button
            key={lv}
            type="button"
            role="radio"
            aria-checked={level === lv}
            onClick={() => setLevel(lv)}
            className={cn('h-[34px] shrink-0 rounded-full px-4 text-[14px] font-semibold', level === lv ? 'dusk-cta text-white' : 'glass')}
          >
            {lv === 'Tümü' ? t('music.all') : lv}
          </button>
        ))}
      </div>

      <ul className="space-y-2.5">
        {songs.map((song) => {
          const done = completed.includes(song.id);
          return (
            <li key={song.id}>
              <Link to={`/music/${song.slug}`} className="glass flex items-center gap-3 rounded-[22px] p-3">
                <span className="relative">
                  <SongCover songKey={song.id} title={song.title} coverImage={song.coverImage} className="h-16 w-16" />
                  {done && (
                    <span className="dusk-cta absolute -right-1 -top-1 grid h-5 w-5 place-items-center rounded-full text-white" aria-label={t('music.completed')}>
                      <Check size={12} strokeWidth={3} aria-hidden />
                    </span>
                  )}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex items-center gap-2">
                    <span className="truncate text-[16px] font-bold">{song.title}</span>
                    <span className="shrink-0 rounded-full bg-text/10 px-1.5 py-0.5 text-[10px] font-bold text-muted">{song.level}</span>
                  </span>
                  <span className="block truncate text-[13px] text-muted">{song.artist} · {t('music.words', { n: song.vocab.length })}</span>
                  <span className="mt-0.5 block truncate text-[11px] text-muted">{song.themes.slice(0, 3).join(' · ')}</span>
                </span>
                <ArrowRight size={18} className="shrink-0 text-muted" aria-hidden />
              </Link>
            </li>
          );
        })}
      </ul>

      <p className="flex items-center justify-center gap-1.5 text-center text-xs text-muted">
        <Sparkles size={13} aria-hidden /> {t('music.footer', { n: SONGS.length })}
      </p>
    </div>
  );
}
