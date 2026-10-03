// Reflex: durum görünür, cevap görünmez; konuşmaya başlama süresi yerelde ölçülür.
// Mikrofon yoksa/izin verilmezse "Başladım" dokunuşuyla ölçülür (daha kaba, işaretlenir).
import { useCallback, useEffect, useRef, useState } from 'react';
import { getLang, translate, type MessageKey } from '@/i18n';
import { Mic, MicOff, PartyPopper } from 'lucide-react';
import {
  FUNCTION_CHUNKS,
  FUNCTION_LABELS,
  RECEPTION_CHUNKS,
  type SpeakingChunk,
} from '@/content/speaking';
import { addAttempt, getCardsForModule, updateCard, upsertCards } from '@/lib/db';
import { scheduleCard, type SrsRating } from '@/lib/srs';
import { triggerSync } from '@/lib/sync';
import {
  REFLEX_CALIBRATION_MS,
  REFLEX_MAX_SPEAK_MS,
  REFLEX_TIMEOUT_MS,
  REFLEX_WINDOW_MS,
  REGISTER_LABELS,
  cardFromChunk,
  formatSeconds,
  pickReflexRound,
  speakCardId,
} from '@/lib/speaking';
import type { BlockResult } from '@/lib/labPlanner';
import { MicLevelMeter, OnsetTracker, calibrateThreshold, micSupported } from '@/lib/vad';
import { Button, Card, Chip, ProgressBar } from '@/components/ui/primitives';
import { SpeakButton } from '@/components/ui/SpeakButton';
import { useStore } from '@/store/useStore';
import { cn } from '@/lib/utils';

/** situation = resepsiyon durumu; function = konuşma işlevi ("Zeit gewinnen") → kalıp. */
export type ReflexVariant = 'situation' | 'function';

const poolFor = (v: ReflexVariant) => (v === 'function' ? FUNCTION_CHUNKS : RECEPTION_CHUNKS);

type Phase = 'setup' | 'calibrate' | 'prompt' | 'speaking' | 'review' | 'done';

interface Result {
  chunk: SpeakingChunk;
  latencyMs: number | null;
}

const RATINGS: { key: SrsRating; label: MessageKey; cls: string }[] = [
  { key: 'again', label: 'rate.again', cls: 'bg-danger/15 text-danger border-danger/40' },
  { key: 'hard', label: 'rate.hard', cls: 'bg-warn/15 text-warn border-warn/40' },
  { key: 'good', label: 'rate.good', cls: 'bg-info/15 text-info border-info/40' },
  { key: 'easy', label: 'rate.easy', cls: 'bg-teal/15 text-teal border-teal/40' },
];
const tt = (key: MessageKey, vars?: Record<string, string | number>) => translate(getLang(), key, vars);


const now = () => (typeof performance !== 'undefined' ? performance.now() : Date.now());

export function ReflexSession({
  header,
  variant: fixedVariant,
  count,
  onDone,
}: {
  header: React.ReactNode;
  /** Oturumda tur türü sabitlenir; menüden açılınca kullanıcı seçer. */
  variant?: ReflexVariant;
  count?: number;
  onDone?: (r: BlockResult) => void;
}) {
  const addXp = useStore((s) => s.addXp);
  const markActive = useStore((s) => s.markActiveToday);
  const [variant, setVariant] = useState<ReflexVariant>(fixedVariant ?? 'situation');
  const [round, setRound] = useState(() => pickReflexRound(poolFor(fixedVariant ?? 'situation'), count));
  const [idx, setIdx] = useState(0);
  const [phase, setPhase] = useState<Phase>('setup');
  const [useMic, setUseMic] = useState(false);
  const [micError, setMicError] = useState(false);
  const [latency, setLatency] = useState<number | null>(null);
  const [elapsed, setElapsed] = useState(0);
  const [results, setResults] = useState<Result[]>([]);

  const meter = useRef<MicLevelMeter | null>(null);
  const onFrame = useRef<(db: number, at: number) => void>(() => {});
  const t0 = useRef(0);
  const itemStart = useRef(Date.now());
  const timers = useRef<number[]>([]);

  const clearTimers = () => {
    timers.current.forEach((t) => window.clearTimeout(t));
    timers.current = [];
  };
  const later = (fn: () => void, ms: number) => {
    timers.current.push(window.setTimeout(fn, ms));
  };

  useEffect(
    () => () => {
      clearTimers();
      meter.current?.stop();
    },
    [],
  );

  const toReview = useCallback((lat: number | null) => {
    clearTimers();
    onFrame.current = () => {};
    setLatency(lat);
    setPhase('review');
  }, []);

  const beginItem = useCallback(
    (mic: boolean) => {
      clearTimers();
      setLatency(null);
      itemStart.current = Date.now();
      const openPrompt = (tracker: OnsetTracker | null) => {
        t0.current = now();
        setPhase('prompt');
        let onsetLatency: number | null = null;
        if (tracker) {
          onFrame.current = (db, at) => {
            const ev = tracker.push(db, at);
            if (ev === 'onset') {
              onsetLatency = Math.max(0, Math.round((tracker.onsetAt ?? at) - t0.current));
              setLatency(onsetLatency);
              setPhase('speaking');
              later(() => toReview(onsetLatency), REFLEX_MAX_SPEAK_MS);
            } else if (ev === 'end') {
              toReview(onsetLatency);
            }
          };
        }
        later(() => {
          if (onsetLatency === null) toReview(null);
        }, REFLEX_TIMEOUT_MS);
      };

      if (!mic) {
        openPrompt(null);
        return;
      }
      // Ortam gürültüsünü kısa süre ölç → eşik.
      setPhase('calibrate');
      const noise: number[] = [];
      onFrame.current = (db) => noise.push(db);
      later(() => openPrompt(new OnsetTracker(calibrateThreshold(noise))), REFLEX_CALIBRATION_MS);
    },
    [toReview],
  );

  // Geri sayım göstergesi (yalnızca istem açıkken).
  useEffect(() => {
    if (phase !== 'prompt') return;
    setElapsed(0);
    const id = window.setInterval(() => setElapsed(now() - t0.current), 100);
    return () => window.clearInterval(id);
  }, [phase, idx]);

  async function start(v: ReflexVariant) {
    setVariant(v);
    setRound(pickReflexRound(poolFor(v), count));
    let mic = false;
    if (micSupported()) {
      try {
        const m = new MicLevelMeter();
        await m.start((db, at) => onFrame.current(db, at));
        meter.current = m;
        mic = true;
      } catch {
        setMicError(true);
      }
    }
    setUseMic(mic);
    beginItem(mic);
  }

  function tapStarted() {
    const lat = Math.max(0, Math.round(now() - t0.current));
    clearTimers();
    setLatency(lat);
    setPhase('speaking');
    later(() => toReview(lat), REFLEX_MAX_SPEAK_MS);
  }

  const chunk = round[idx];

  async function rate(rating: SrsRating) {
    const timedOut = latency === null;
    await addAttempt({
      id: `reflex-${itemStart.current}-${chunk.id}`,
      exerciseType: variant === 'function' ? 'reflex-function' : 'reflex-situation',
      contentId: chunk.id,
      startedAt: itemStart.current,
      durationMs: Date.now() - itemStart.current,
      metrics: latency !== null ? { latencyMs: latency } : {},
      latencySource: useMic ? 'vad' : 'tap',
      timedOut,
      selfRating: rating,
    });
    // Aynı kalıbın konuşma kartını da planla (yoksa oluştur).
    await upsertCards([cardFromChunk(chunk)]);
    const card = (await getCardsForModule('speak')).find((c) => c.id.endsWith(`::${speakCardId(chunk.id)}`));
    if (card) await updateCard({ ...card, ...scheduleCard(card, rating) });
    triggerSync();
    if (!results.length) markActive();
    addXp(2);
    setResults((r) => [...r, { chunk, latencyMs: latency }]);
    if (idx + 1 >= round.length) {
      meter.current?.stop();
      meter.current = null;
      setPhase('done');
    } else {
      setIdx((i) => i + 1);
      beginItem(useMic);
    }
  }

  function restart() {
    setIdx(0);
    setResults([]);
    setPhase('setup');
  }

  if (phase === 'setup') {
    return (
      <div className="space-y-4 px-4 pb-8 pt-2">
        {header}
        <Card className="space-y-2 text-sm">
          <p className="font-bold">{tt('rfx.how')}</p>
          <p className="text-muted">
            {tt('rfx.howText')}
          </p>
          <p className="text-xs text-muted">
            {tt('rfx.micNote')}
          </p>
        </Card>
        {fixedVariant !== 'function' && (
          <Button full size="lg" onClick={() => void start('situation')}>
            <Mic size={18} className="mr-2" /> {tt('rfx.startSit')}
          </Button>
        )}
        {fixedVariant !== 'situation' && (
          <Button full size="lg" variant={fixedVariant ? 'primary' : 'secondary'} onClick={() => void start('function')}>
            <Mic size={18} className="mr-2" /> {tt('rfx.startFn')}
          </Button>
        )}
      </div>
    );
  }

  if (phase === 'done') {
    const measured = results.map((r) => r.latencyMs).filter((v): v is number => v !== null);
    const inWindow = measured.filter((v) => v <= REFLEX_WINDOW_MS).length;
    const sorted = [...measured].sort((a, b) => a - b);
    const med = sorted.length ? sorted[Math.floor(sorted.length / 2)] : null;
    return (
      <div className="space-y-4 px-4 pb-8 pt-2">
        {header}
        <Card className="space-y-3 text-center">
          <PartyPopper size={44} className="mx-auto text-primary" />
          <p className="text-2xl font-extrabold">{med !== null ? formatSeconds(med) : '—'}</p>
          <p className="text-sm text-muted">
            {tt('rfx.summary', { a: inWindow, b: results.length })}
          </p>
          <ul className="space-y-1 text-left text-sm">
            {results.map((r) => (
              <li key={r.chunk.id} className="flex justify-between gap-3">
                <span className="truncate">{r.chunk.situation}</span>
                <span className={cn('shrink-0 font-bold', r.latencyMs !== null && r.latencyMs <= REFLEX_WINDOW_MS ? 'text-teal' : 'text-warn')}>
                  {r.latencyMs !== null ? formatSeconds(r.latencyMs) : tt('rfx.none')}
                </span>
              </li>
            ))}
          </ul>
          {!useMic && <p className="text-xs text-muted">{tt('rfx.tapMeasured')}</p>}
          {onDone ? (
            <Button
              full
              onClick={() =>
                onDone({
                  kind: variant === 'function' ? 'reflex-function' : 'reflex-situation',
                  latencies: measured,
                  timeouts: results.length - measured.length,
                })
              }
            >
              {tt('ex.continue')}
            </Button>
          ) : (
            <Button full onClick={restart}>
              {tt('drill.newRound')}
            </Button>
          )}
        </Card>
      </div>
    );
  }

  const remaining = Math.max(0, REFLEX_WINDOW_MS - elapsed);

  return (
    <div className="flex min-h-[calc(100dvh-5rem)] flex-col px-4 pt-2">
      {header}
      <ProgressBar value={(idx / round.length) * 100} className="mb-4" />
      {micError && (
        <p className="mb-3 flex items-center gap-2 text-xs text-muted">
          <MicOff size={14} /> {tt('rfx.micErr')}
        </p>
      )}

      <Card className="space-y-3">
        <div className="flex flex-wrap gap-1.5">
          <Chip>{tt(`cat.${chunk.category}` as MessageKey)}</Chip>
          <Chip>{REGISTER_LABELS[chunk.register]}</Chip>
        </div>
        {phase === 'calibrate' ? (
          <p className="py-6 text-center text-lg font-bold text-muted">{tt('rfx.ready')}</p>
        ) : variant === 'function' && chunk.fn ? (
          <div className="space-y-1">
            <p className="text-2xl font-extrabold" lang="de">
              {FUNCTION_LABELS[chunk.fn].de}
            </p>
            {getLang() !== 'de' && (
              <p className="text-xs font-semibold uppercase tracking-wide text-muted">{tt(`fn.${chunk.fn}` as MessageKey)}</p>
            )}
            <p className="text-base font-semibold">{chunk.situation}</p>
          </div>
        ) : (
          <p className="text-xl font-bold">{chunk.situation}</p>
        )}
        {phase === 'prompt' && (
          <div className="space-y-1">
            <ProgressBar value={(remaining / REFLEX_WINDOW_MS) * 100} />
            <p className="text-xs text-muted" aria-live="polite">
              {remaining > 0 ? tt('rfx.go') : tt('rfx.justStart')}
            </p>
          </div>
        )}
        {phase === 'speaking' && (
          <p className="text-sm font-semibold text-teal" aria-live="polite">
            {latency !== null ? tt('rfx.started', { s: formatSeconds(latency) }) : ''} · {useMic ? tt('rfx.stopMic') : tt('rfx.stopTap')}
          </p>
        )}
      </Card>

      {phase === 'review' && (
        <Card className="mt-4 space-y-2 border-primary/40 bg-primary-soft">
          <p className="text-xs font-semibold text-muted">
            {latency !== null ? tt('rfx.latency', { s: formatSeconds(latency) }) : tt('rfx.noSpeech')} · {tt('rfx.repeat')}
          </p>
          <div className="flex items-start gap-2">
            <p className="flex-1 text-lg font-bold" lang="de">
              {chunk.de}
            </p>
            <SpeakButton text={chunk.de} size={24} />
          </div>
          <p className="text-sm text-muted">{chunk.tr}</p>
          {chunk.focus && (
            <p className="rounded-lg bg-surface p-2 text-sm">
              <span className="font-bold">{tt('drill.note')}</span>
              {chunk.focus}
            </p>
          )}
        </Card>
      )}

      <div className="mt-auto pb-6 pt-5">
        {phase === 'review' ? (
          <div className="grid grid-cols-4 gap-2">
            {RATINGS.map((r) => (
              <button
                key={r.key}
                type="button"
                onClick={() => void rate(r.key)}
                className={cn('rounded-xl border py-3 text-sm font-bold transition-transform active:scale-95', r.cls)}
              >
                {tt(r.label)}
              </button>
            ))}
          </div>
        ) : phase === 'prompt' && !useMic ? (
          <Button full size="lg" onClick={tapStarted}>
            {tt('rfx.startedBtn')}
          </Button>
        ) : phase === 'speaking' ? (
          <Button full size="lg" variant="secondary" onClick={() => toReview(latency)}>
            {tt('rfx.doneBtn')}
          </Button>
        ) : null}
      </div>
    </div>
  );
}
