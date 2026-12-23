// Yolda Almanca: ders kelimeleri/diyalogları eller serbest çalınır (Almanca → ara → Türkçe → Almanca).
// Ses /api/tts (Azure) ile, olmazsa cihaz sesiyle; kilit ekranı/kulaklık tuşları Media Session ile.
import { moduleLockOn, studiedModuleIds } from '@/lib/moduleAccess';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Headphones, Pause, Play, SkipBack, SkipForward, Square } from 'lucide-react';
import { PageHeader } from '@/components/Layout';
import { Button, Card, ProgressBar } from '@/components/ui/primitives';
import { contentLangOf, MEANING_LABEL, practiceCourse, practiceStarters } from '@/content/course';
import { useTeamAccess } from '@/lib/teamAccess';
import type { CourseLang } from '@/types/progress';
import {
  buildModulePlaylist,
  estimateSeconds,
  listenableModules,
  type ListenItem,
  type ListenOptions,
  type ListenOrder,
} from '@/lib/listening';
import { playSpeech, waitAudio } from '@/lib/speechPlayer';
import { stopSpeaking } from '@/lib/tts';
import { useMusicPlayer } from '@/features/music/MusicPlayer';
import { useStore } from '@/store/useStore';
import { cn } from '@/lib/utils';
import { useT } from '@/i18n';

/** Anlamı okuyan ses (Azure ses listesinde doğrulanacak); olmazsa aynı dilde cihaz sesi. */
const MEANING_VOICE: Record<CourseLang, { voice: string; lang: string }> = {
  tr: { voice: 'tr-TR-EmelNeural', lang: 'tr-TR' },
  en: { voice: 'en-GB-SoniaNeural', lang: 'en-GB' },
  es: { voice: 'es-ES-ElviraNeural', lang: 'es-ES' },
  de: { voice: 'de-DE-KatjaNeural', lang: 'de-DE' },
};
const RATES = [0.85, 1] as const;

export default function Listen() {
  const { t, lang } = useT();
  const courseLang = useStore((s) => s.settings.courseLang) ?? 'tr';
  const team = useTeamAccess();
  const course = useMemo(() => practiceCourse(courseLang, team), [courseLang, team]);
  const unlockedModules = useStore((s) => s.progress.unlockedModules);
  const lock = useStore((s) => moduleLockOn(s.settings));
  // Kilit kapalıysa her modül dinlenebilir.
  const unlocked = useMemo(() => (lock ? [...unlockedModules, ...practiceStarters(course)] : course.modules.map((m) => m.id)), [lock, unlockedModules, course]);
  const modules = useMemo(() => listenableModules(course, unlocked), [course, unlocked]);
  const completedLessons = useStore((s) => s.progress.completedLessons);
  // Varsayılan: en son çalışılan modül (kilitsizken listede tüm modüller olsa da).
  const [moduleId, setModuleId] = useState(() => {
    const studied = studiedModuleIds(course, { unlockedModules: [...unlockedModules, ...practiceStarters(course)], completedLessons });
    const pick = [...modules].reverse().find((m) => studied.includes(m.id)) ?? modules[0];
    return pick?.id ?? '';
  });
  const [opts, setOpts] = useState<ListenOptions>({ vocab: true, dialogues: true, order: 'de-tr' });
  const [rate, setRate] = useState<(typeof RATES)[number]>(0.85);
  const [playing, setPlaying] = useState<ListenItem[] | null>(null);
  const mod = modules.find((m) => m.id === moduleId);
  const items = useMemo(() => (mod ? buildModulePlaylist(mod, opts) : []), [mod, opts]);
  const minutes = Math.max(1, Math.round(estimateSeconds(items, rate) / 60));
  const title = (m: (typeof modules)[number]) => (lang === contentLangOf(m.id) ? m.title : m.title === m.titleDe ? m.title : `${m.titleDe} · ${m.title}`);

  if (playing && mod)
    return <ListenPlayer items={playing} rate={rate} title={title(mod)} meaning={contentLangOf(mod.id)} onExit={() => setPlaying(null)} />;

  return (
    <div className="space-y-4 px-4 pb-8 pt-5">
      <PageHeader title={t('listen.title')} subtitle={t('listen.sub')} right={<Headphones className="text-primary" aria-hidden />} />
      <Card className="space-y-4">
        <label className="block text-sm font-semibold">
          {t('listen.module')}
          <select value={moduleId} onChange={(e) => setModuleId(e.target.value)} className="input mt-1">
            {modules.map((m) => (
              <option key={m.id} value={m.id}>
                {title(m)}
              </option>
            ))}
          </select>
        </label>
        <fieldset className="space-y-1">
          <legend className="mb-1 text-sm font-semibold">{t('listen.content')}</legend>
          {(['vocab', 'dialogues'] as const).map((k) => (
            <label key={k} className="flex min-h-11 items-center gap-3 text-sm">
              <input type="checkbox" checked={opts[k]} onChange={(e) => setOpts((o) => ({ ...o, [k]: e.target.checked }))} />
              {t(k === 'vocab' ? 'listen.vocab' : 'listen.dialogues')}
            </label>
          ))}
        </fieldset>
        <fieldset className="space-y-1">
          <legend className="mb-1 text-sm font-semibold">{t('listen.order')}</legend>
          {(['de-tr', 'tr-de'] as ListenOrder[]).map((o) => (
            <label key={o} className="flex min-h-11 items-start gap-3 py-1 text-sm">
              <input type="radio" name="listen-order" className="mt-1" checked={opts.order === o} onChange={() => setOpts((x) => ({ ...x, order: o }))} />
              <span>
                <span className="block font-medium">{t(o === 'de-tr' ? 'listen.orderDeTr' : 'listen.orderTrDe', { l: t(MEANING_LABEL[courseLang]) })}</span>
                <span className="block text-xs text-muted">{t(o === 'de-tr' ? 'listen.orderDeTrHint' : 'listen.orderTrDeHint')}</span>
              </span>
            </label>
          ))}
        </fieldset>
        <fieldset>
          <legend className="mb-2 text-sm font-semibold">{t('listen.speed')}</legend>
          <div className="flex gap-2">
            {RATES.map((r) => (
              <button
                key={r}
                type="button"
                aria-pressed={rate === r}
                onClick={() => setRate(r)}
                className={cn('min-h-11 rounded-xl border px-4 text-sm font-semibold', rate === r ? 'border-primary bg-primary/10 text-primary' : 'border-border')}
              >
                {t(r === 1 ? 'listen.normal' : 'listen.slow')}
              </button>
            ))}
          </div>
        </fieldset>
      </Card>
      <Button full size="lg" disabled={!items.length} onClick={() => setPlaying(items)}>
        <Play size={18} className="mr-2" aria-hidden />
        {items.length ? t('listen.start', { n: items.length, m: minutes }) : t('listen.empty')}
      </Button>
      <p className="px-1 text-xs leading-relaxed text-muted">{t('listen.note')}</p>
    </div>
  );
}

function ListenPlayer({ items, rate, title, meaning, onExit }: { items: ListenItem[]; rate: number; title: string; meaning: CourseLang; onExit: () => void }) {
  const { t } = useT();
  const music = useMusicPlayer();
  const pauseMusic = useRef(music.controls.pause);
  pauseMusic.current = music.controls.pause;
  const useAzure = useStore((s) => s.settings.useAzureVoice);
  const accent = useStore((s) => s.settings.ttsAccent);
  const [idx, setIdx] = useState(0);
  const [running, setRunning] = useState(true);
  const [error, setError] = useState(false);
  const [loop, setLoop] = useState(false);
  const loopRef = useRef(loop);
  loopRef.current = loop;
  const ctrl = useRef<AbortController>();
  const item = items[idx];
  const done = idx >= items.length;

  // Bir öğeyi baştan sona çalar; bitince sıradakine geçer. idx/running değişince yeniden başlar.
  useEffect(() => {
    if (!running || done) return;
    pauseMusic.current();
    stopSpeaking();
    const c = new AbortController();
    ctrl.current = c;
    const deVoice = accent === 'de-AT' ? 'de-AT-IngridNeural' : 'de-DE-KatjaNeural';
    (async () => {
      try {
        for (const step of items[idx].steps) {
          if (step.kind === 'pause') await waitAudio(step.ms / rate, c.signal);
          else
            await playSpeech(
              step.text,
              step.lang === 'de'
                ? { voice: deVoice, lang: accent, rate, useAzure }
                : { ...MEANING_VOICE[meaning], rate: Math.max(rate, 0.95), useAzure },
              c.signal,
            );
        }
        if (c.signal.aborted) return;
        setIdx((i) => (i + 1 >= items.length && loopRef.current ? 0 : i + 1));
      } catch (e) {
        if (c.signal.aborted || (e instanceof DOMException && e.name === 'AbortError')) return;
        setError(true);
        setRunning(false);
      }
    })();
    return () => c.abort();
  }, [idx, running, done, items, rate, useAzure, accent, meaning]);

  useEffect(() => () => ctrl.current?.abort(), []);

  const go = (d: number) => {
    setError(false);
    setIdx((i) => Math.max(0, Math.min(items.length - 1, i + d)));
  };

  // Kilit ekranı, Denetim Merkezi, kulaklık tuşları.
  const handlers = useRef({ go, setRunning });
  handlers.current = { go, setRunning };
  useEffect(() => {
    const ms = typeof navigator !== 'undefined' ? navigator.mediaSession : undefined;
    if (!ms || !item || typeof MediaMetadata === 'undefined') return;
    ms.metadata = new MediaMetadata({
      title: item.de,
      artist: item.tr,
      album: `${t('listen.title')} · ${title}`,
      artwork: [{ src: '/pwa-512.png', sizes: '512x512', type: 'image/png' }],
    });
    ms.playbackState = running ? 'playing' : 'paused';
  }, [item, running, title, t]);
  useEffect(() => {
    const ms = typeof navigator !== 'undefined' ? navigator.mediaSession : undefined;
    if (!ms) return;
    const set = (a: MediaSessionAction, fn: MediaSessionActionHandler | null) => {
      try {
        ms.setActionHandler(a, fn);
      } catch {
        /* desteklenmeyen eylem */
      }
    };
    set('play', () => handlers.current.setRunning(true));
    set('pause', () => handlers.current.setRunning(false));
    set('nexttrack', () => handlers.current.go(1));
    set('previoustrack', () => handlers.current.go(-1));
    set('seekbackward', null);
    set('seekforward', null);
    return () => {
      for (const a of ['play', 'pause', 'nexttrack', 'previoustrack'] as MediaSessionAction[]) set(a, null);
      ms.metadata = null;
      ms.playbackState = 'none';
    };
  }, []);

  if (done)
    return (
      <div className="grid min-h-[70dvh] place-items-center px-4">
        <Card className="w-full max-w-sm space-y-3 text-center">
          <Headphones size={40} className="mx-auto text-primary" aria-hidden />
          <h2 className="text-xl font-bold">{t('listen.doneTitle')}</h2>
          <p className="text-sm text-muted">{t('listen.doneText', { n: items.length })}</p>
          <Button full onClick={() => setIdx(0)}>
            {t('listen.again')}
          </Button>
          <Button full variant="secondary" onClick={onExit}>
            {t('listen.back')}
          </Button>
        </Card>
      </div>
    );

  return (
    <div className="space-y-5 px-4 pb-10 pt-4">
      <header className="flex items-center gap-3">
        <button type="button" onClick={onExit} aria-label={t('listen.back')} className="rounded-full p-1.5 text-muted hover:bg-surface-2">
          <Square size={20} />
        </button>
        <div className="min-w-0 flex-1">
          <p className="truncate text-[11px] font-semibold uppercase tracking-wide text-muted">{title}</p>
          <ProgressBar value={((idx + 1) / items.length) * 100} />
        </div>
        <span className="text-xs font-semibold tabular-nums text-muted">
          {idx + 1}/{items.length}
        </span>
      </header>

      <Card className="min-h-52 space-y-3 py-8 text-center" aria-live="polite">
        {item.speaker && <p className="text-xs font-semibold uppercase tracking-wide text-muted" lang="de">{item.speaker}</p>}
        <p lang="de" className={cn('font-extrabold leading-snug', item.type === 'word' ? 'text-3xl' : 'text-xl')}>
          {item.de}
        </p>
        <p className="text-base text-muted">{item.tr}</p>
      </Card>

      {error && (
        <p role="alert" className="rounded-xl bg-danger/10 p-3 text-sm">
          {t('listen.error')}
        </p>
      )}

      <div className="flex items-center justify-center gap-6">
        <button type="button" onClick={() => go(-1)} disabled={idx === 0} aria-label={t('listen.prev')} className="rounded-full p-3 disabled:opacity-40">
          <SkipBack size={26} />
        </button>
        <button
          type="button"
          onClick={() => {
            setError(false);
            setRunning((r) => !r);
          }}
          aria-label={running ? t('listen.pause') : t('listen.play')}
          className="dusk-cta grid h-16 w-16 place-items-center rounded-full bg-primary text-white"
        >
          {running ? <Pause size={28} /> : <Play size={28} className="translate-x-0.5" />}
        </button>
        <button type="button" onClick={() => go(1)} disabled={idx >= items.length - 1} aria-label={t('listen.next')} className="rounded-full p-3 disabled:opacity-40">
          <SkipForward size={26} />
        </button>
      </div>
      <label className="flex min-h-11 items-center justify-center gap-3 text-sm">
        <input type="checkbox" checked={loop} onChange={(e) => setLoop(e.target.checked)} />
        {t('listen.loop')}
      </label>
    </div>
  );
}
