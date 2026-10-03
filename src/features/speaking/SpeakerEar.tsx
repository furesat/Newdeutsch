// Austrian Ear — konuşmacı havuzu (SPEAKING_LAB_SPEC §5.5): aynı misafir cümlesi farklı
// seslerden (Avusturya/Almanya/İsviçre), değişken hız ve seviyede. Önce anlamı seç; yanlışsa
// başka bir sesten tekrar dinle; sonra metin + üç sesi karşılaştır ve kendin tekrar et.
import { useEffect, useRef, useState } from 'react';
import { Ear, Play } from 'lucide-react';
import { GUEST_LINES, type GuestLine } from '@/content/speaking';
import { addAttempt } from '@/lib/db';
import type { BlockResult } from '@/lib/labPlanner';
import { fetchSpeech, pickRate, pickSpeakers, pickVolume, type Speaker } from '@/lib/speakerPool';
import { Button, Card, Chip, EmptyState, ProgressBar } from '@/components/ui/primitives';
import { useStore } from '@/store/useStore';
import { cn } from '@/lib/utils';
import { LOCALES, getLang, translate, type MessageKey } from '@/i18n';
const tt = (key: MessageKey, vars?: Record<string, string | number>) => translate(getLang(), key, vars);

type Phase = 'loading' | 'unavailable' | 'listening' | 'answer' | 'reveal' | 'done';

interface Take extends Speaker {
  rate: number;
  volume: number;
  url: string;
}

const NOT_UNDERSTOOD = 'Anlamadım';

function shuffle<T>(arr: T[]): T[] {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function SpeakerEarSession({
  header,
  count = 5,
  onDone,
  fallback,
}: {
  header: React.ReactNode;
  count?: number;
  onDone: (r: BlockResult) => void;
  /** Ses servisi yoksa (oturum içinde) gösterilecek yerel alternatif. */
  fallback?: React.ReactNode;
}) {
  const markActive = useStore((s) => s.markActiveToday);
  const addXp = useStore((s) => s.addXp);
  const [round] = useState(() => shuffle(GUEST_LINES).slice(0, count));
  const [idx, setIdx] = useState(0);
  const [phase, setPhase] = useState<Phase>('loading');
  const [takes, setTakes] = useState<Take[]>([]);
  const [heard, setHeard] = useState(0);
  const [options, setOptions] = useState<string[]>([]);
  const [picked, setPicked] = useState<string | null>(null);
  const [firstCorrect, setFirstCorrect] = useState<boolean | null>(null);
  const [knew, setKnew] = useState(0);
  const audio = useRef<HTMLAudioElement | null>(null);
  const urls = useRef<string[]>([]);
  const itemStart = useRef(Date.now());

  const line: GuestLine | undefined = round[idx];

  function release() {
    audio.current?.pause();
    for (const u of urls.current) URL.revokeObjectURL(u);
    urls.current = [];
  }

  useEffect(() => {
    let alive = true;
    const l = round[idx];
    if (!l) return;
    setPhase('loading');
    setHeard(0);
    setPicked(null);
    setFirstCorrect(null);
    setOptions([...shuffle([l.tr, ...l.distractors]), NOT_UNDERSTOOD]);
    itemStart.current = Date.now();
    const speakers = pickSpeakers();
    Promise.all(
      speakers.map(async (s) => {
        const rate = pickRate();
        const blob = await fetchSpeech(l.de, s.voice, rate);
        return { ...s, rate, volume: pickVolume(), url: URL.createObjectURL(blob) };
      }),
    )
      .then((t) => {
        urls.current.push(...t.map((x) => x.url));
        if (!alive) return;
        setTakes(t);
        play(t[0]);
        setHeard(1);
      })
      .catch(() => alive && setPhase('unavailable'));
    return () => {
      alive = false;
      release();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [idx]);

  function play(t: Take, then: Phase = 'answer') {
    audio.current?.pause();
    const a = new Audio(t.url);
    a.volume = t.volume;
    audio.current = a;
    setPhase((p) => (p === 'reveal' ? p : 'listening'));
    const done = () => setPhase((p) => (p === 'listening' ? then : p));
    a.onended = done;
    a.onerror = done;
    Promise.resolve(a.play()).catch(done);
  }

  function choose(o: string) {
    if (!line) return;
    setPicked(o);
    const correct = o === line.tr;
    if (firstCorrect === null) {
      setFirstCorrect(correct);
      if (correct) setKnew((k) => k + 1);
      void addAttempt({
        id: `ear-${itemStart.current}-${line.id}`,
        exerciseType: 'speaker-ear',
        contentId: line.id,
        startedAt: itemStart.current,
        durationMs: Date.now() - itemStart.current,
        metrics: {},
        correct,
      }).catch(() => {});
      if (!correct && takes[1]) {
        // İkinci şans: başka bir konuşmacıdan.
        setPicked(null);
        setHeard(2);
        play(takes[1]);
        return;
      }
    }
    setPhase('reveal');
  }

  function next() {
    if (idx + 1 >= round.length) {
      release();
      markActive();
      addXp(knew * 2);
      setPhase('done');
      return;
    }
    setIdx((i) => i + 1);
  }

  if (phase === 'unavailable') {
    if (fallback) return <>{fallback}</>;
    return (
      <div className="px-4 pt-2">
        {header}
        <EmptyState
          icon="🔈"
          title={tt('ear.need')}
          desc={tt('ear.needDesc')}
        />
        <Button full variant="secondary" className="mt-4" onClick={() => onDone({ kind: 'ear', knew: 0, total: 0 })}>
          {tt('ear.skip')}
        </Button>
      </div>
    );
  }

  if (phase === 'done') {
    return (
      <div className="space-y-4 px-4 pb-8 pt-2">
        {header}
        <Card className="space-y-2 text-center">
          <p className="text-lg font-bold">{tt('ear.done')}</p>
          <p className="text-3xl font-extrabold text-teal">
            {knew}/{round.length}
          </p>
          <p className="text-sm text-muted">{tt('ear.firstListen')}</p>
          <Button full onClick={() => onDone({ kind: 'ear', knew, total: round.length })}>
            {tt('ex.continue')}
          </Button>
        </Card>
      </div>
    );
  }

  return (
    <div className="flex min-h-[calc(100dvh-5rem)] flex-col px-4 pt-2">
      {header}
      <ProgressBar value={(idx / round.length) * 100} className="mb-4" />

      <Card className="space-y-3">
        {phase === 'loading' && <p className="py-6 text-center font-bold text-muted">{tt('ear.loading')}</p>}
        {phase === 'listening' && (
          <p className="py-6 text-center text-lg font-bold" aria-live="polite">
            <Ear size={20} className="mr-2 inline" /> {tt('lab.listen')} {heard > 1 && <span className="text-sm text-muted">{tt('ear.other')}</span>}
          </p>
        )}
        {(phase === 'answer' || phase === 'reveal') && (
          <>
            <p className="text-lg font-bold">{heard > 1 && phase === 'answer' ? tt('ear.again') : 'Was hast du verstanden?'}</p>
            <div className="grid gap-2">
              {options.map((o) => {
                const isRight = line && o === line.tr;
                return (
                  <button
                    key={o}
                    type="button"
                    disabled={phase === 'reveal'}
                    onClick={() => choose(o)}
                    className={cn(
                      'rounded-xl border px-3 py-3 text-left text-sm font-semibold transition-colors',
                      phase === 'reveal' && isRight && 'border-teal bg-teal/15',
                      phase === 'reveal' && picked === o && !isRight && 'border-danger bg-danger/10',
                      phase !== 'reveal' && 'border-border hover:bg-surface-2',
                    )}
                  >
                    {o}
                  </button>
                );
              })}
            </div>
          </>
        )}
      </Card>

      {phase === 'reveal' && line && (
        <Card className="mt-4 space-y-3 border-primary/40 bg-primary-soft">
          <p className="font-bold" lang="de">
            {line.de}
          </p>
          <p className="text-sm text-muted">{line.tr}</p>
          <div className="space-y-1.5">
            <p className="text-xs font-semibold text-muted">{tt('ear.compare')}</p>
            {takes.map((t, i) => (
              <button
                key={t.voice}
                type="button"
                onClick={() => play(t, 'reveal')}
                className="flex w-full items-center gap-2 rounded-lg bg-surface px-3 py-2 text-left text-sm"
                aria-label={tt('ear.speakerAria', { n: i + 1, a: tt(`accent.${t.accent}` as MessageKey) })}
              >
                <Play size={16} className="shrink-0 text-primary" />
                <span className="flex-1 font-semibold">{tt('ear.speaker', { n: i + 1 })}</span>
                <Chip>{tt(`accent.${t.accent}` as MessageKey)}</Chip>
                <span className="tabular-nums text-xs text-muted">{t.rate.toLocaleString(LOCALES[getLang()], { minimumFractionDigits: 2, maximumFractionDigits: 2 })}×</span>
              </button>
            ))}
          </div>
        </Card>
      )}

      <div className="mt-auto pb-6 pt-5">
        {phase === 'answer' && heard > 1 && takes[1] && (
          <Button full size="lg" variant="secondary" onClick={() => play(takes[1])}>
            {tt('lab.listenAgain')}
          </Button>
        )}
        {phase === 'reveal' && (
          <Button full size="lg" onClick={next}>
            {idx + 1 >= round.length ? tt('lab.finish') : tt('lab.nextItem')}
          </Button>
        )}
      </div>
    </div>
  );
}
