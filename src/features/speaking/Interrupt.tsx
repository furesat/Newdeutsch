// Söz kesme turu (reflex-interrupt, SPEAKING_LAB_SPEC §5.1/§7 "turn recovery"):
// sen anlatmaya başlarsın → ~3,5 sn sonra misafir (TTS) araya girer → sözü bittiği
// andan senin yeniden konuşmaya başlamana kadar geçen süre ölçülür.
import { useCallback, useEffect, useRef, useState } from 'react';
import { MessageSquareWarning, Mic, MicOff, PartyPopper } from 'lucide-react';
import { INTERRUPTIONS, type Interruption } from '@/content/speaking';
import { addAttempt } from '@/lib/db';
import type { BlockResult } from '@/lib/labPlanner';
import { REFLEX_CALIBRATION_MS, REFLEX_MAX_SPEAK_MS, REFLEX_TIMEOUT_MS, REFLEX_WINDOW_MS, formatSeconds } from '@/lib/speaking';
import { speak, stopSpeaking } from '@/lib/tts';
import { MicLevelMeter, OnsetTracker, calibrateThreshold, micSupported } from '@/lib/vad';
import { Button, Card, ProgressBar } from '@/components/ui/primitives';
import { SpeakButton } from '@/components/ui/SpeakButton';
import { useStore } from '@/store/useStore';
import { cn } from '@/lib/utils';
import { getLang, translate, type MessageKey } from '@/i18n';
const tt = (key: MessageKey, vars?: Record<string, string | number>) => translate(getLang(), key, vars);

/** Anlatmaya başladıktan sonra araya girme gecikmesi. */
export const INTERRUPT_AFTER_MS = 3500;

type Phase = 'setup' | 'calibrate' | 'start' | 'talking' | 'interrupting' | 'recover' | 'responding' | 'review' | 'done';

const now = () => (typeof performance !== 'undefined' ? performance.now() : Date.now());

function shuffle<T>(arr: T[]): T[] {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function InterruptSession({
  header,
  count = 3,
  onDone,
}: {
  header: React.ReactNode;
  count?: number;
  onDone?: (r: BlockResult) => void;
}) {
  const ttsRate = useStore((s) => s.settings.ttsRate);
  const ttsAccent = useStore((s) => s.settings.ttsAccent);
  const markActive = useStore((s) => s.markActiveToday);
  const addXp = useStore((s) => s.addXp);
  const [round, setRound] = useState<Interruption[]>(() => shuffle(INTERRUPTIONS).slice(0, count));
  const [idx, setIdx] = useState(0);
  const [phase, setPhase] = useState<Phase>('setup');
  const [useMic, setUseMic] = useState(false);
  const [micError, setMicError] = useState(false);
  const [recovery, setRecovery] = useState<number | null>(null);
  const [results, setResults] = useState<(number | null)[]>([]);

  const meter = useRef<MicLevelMeter | null>(null);
  const onFrame = useRef<(db: number, at: number) => void>(() => {});
  const threshold = useRef(-50);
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
      stopSpeaking();
      meter.current?.stop();
    },
    [],
  );

  const item = round[idx];

  const toReview = useCallback((lat: number | null) => {
    clearTimers();
    onFrame.current = () => {};
    setRecovery(lat);
    setPhase('review');
  }, []);

  /** Misafir sözü bitti → toparlanma süresi ölçümü başlar. */
  const startRecover = useCallback(
    (mic: boolean) => {
      t0.current = now();
      setPhase('recover');
      let lat: number | null = null;
      if (mic) {
        const tracker = new OnsetTracker(threshold.current);
        onFrame.current = (db, at) => {
          const ev = tracker.push(db, at);
          if (ev === 'onset') {
            lat = Math.max(0, Math.round((tracker.onsetAt ?? at) - t0.current));
            setRecovery(lat);
            setPhase('responding');
            later(() => toReview(lat), REFLEX_MAX_SPEAK_MS);
          } else if (ev === 'end') toReview(lat);
        };
      }
      later(() => {
        if (lat === null) toReview(null);
      }, REFLEX_TIMEOUT_MS);
    },
    [toReview],
  );

  /** Araya gir: TTS çalarken mikrofon çerçeveleri yok sayılır (yankı). */
  const interrupt = useCallback(
    (it: Interruption, mic: boolean) => {
      clearTimers();
      onFrame.current = () => {};
      setPhase('interrupting');
      // Ses motoru bitiş sinyali vermezse (ses yok/engelli) tur takılmasın: tahmini süre + 2 sn sonra devam.
      let ended = false;
      const done = () => {
        if (ended) return;
        ended = true;
        startRecover(mic);
      };
      later(done, it.interruption.split(/\s+/).length * 450 + 2000);
      speak(it.interruption, { rate: ttsRate, accent: ttsAccent, onEnd: done });
    },
    [startRecover, ttsRate, ttsAccent],
  );

  const beginItem = useCallback(
    (it: Interruption, mic: boolean) => {
      clearTimers();
      setRecovery(null);
      itemStart.current = Date.now();
      const openStart = () => {
        setPhase('start');
        if (mic) {
          const tracker = new OnsetTracker(threshold.current);
          onFrame.current = (db, at) => {
            if (tracker.push(db, at) === 'onset') {
              setPhase('talking');
              onFrame.current = () => {};
              later(() => interrupt(it, true), INTERRUPT_AFTER_MS);
            }
          };
        }
      };
      if (!mic) return openStart();
      setPhase('calibrate');
      const noise: number[] = [];
      onFrame.current = (db) => noise.push(db);
      later(() => {
        threshold.current = calibrateThreshold(noise);
        openStart();
      }, REFLEX_CALIBRATION_MS);
    },
    [interrupt],
  );

  async function start() {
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
    beginItem(round[0], mic);
  }

  function tapStartedTalking() {
    setPhase('talking');
    later(() => interrupt(item, false), INTERRUPT_AFTER_MS);
  }

  function tapRecovered() {
    const lat = Math.max(0, Math.round(now() - t0.current));
    clearTimers();
    setRecovery(lat);
    setPhase('responding');
    later(() => toReview(lat), REFLEX_MAX_SPEAK_MS);
  }

  function next() {
    void addAttempt({
      id: `interrupt-${itemStart.current}-${item.id}`,
      exerciseType: 'reflex-interrupt',
      contentId: item.id,
      startedAt: itemStart.current,
      durationMs: Date.now() - itemStart.current,
      metrics: recovery !== null ? { latencyMs: recovery } : {},
      latencySource: useMic ? 'vad' : 'tap',
      timedOut: recovery === null,
    }).catch(() => {});
    if (!results.length) markActive();
    addXp(3);
    const all = [...results, recovery];
    setResults(all);
    if (idx + 1 >= round.length) {
      meter.current?.stop();
      meter.current = null;
      setPhase('done');
    } else {
      setIdx((i) => i + 1);
      beginItem(round[idx + 1], useMic);
    }
  }

  if (phase === 'setup') {
    return (
      <div className="space-y-4 px-4 pb-8 pt-2">
        {header}
        <Card className="space-y-2 text-sm">
          <p className="font-bold">{tt('lab.interrupt')}</p>
          <p className="text-muted">
            {tt('int.text')}
          </p>
          <p className="text-xs text-muted">{tt('lab.micOnly')}</p>
        </Card>
        <Button full size="lg" onClick={() => void start()}>
          <Mic size={18} className="mr-2" /> {tt('int.start', { n: round.length })}
        </Button>
      </div>
    );
  }

  if (phase === 'done') {
    const measured = results.filter((v): v is number => v !== null).sort((a, b) => a - b);
    const med = measured.length ? measured[Math.floor(measured.length / 2)] : null;
    return (
      <div className="space-y-4 px-4 pb-8 pt-2">
        {header}
        <Card className="space-y-3 text-center">
          <PartyPopper size={44} className="mx-auto text-primary" />
          <p className="text-2xl font-extrabold">{med !== null ? formatSeconds(med) : '—'}</p>
          <p className="text-sm text-muted">{tt('int.median')}</p>
          {onDone ? (
            <Button
              full
              onClick={() =>
                onDone({ kind: 'reflex-interrupt', latencies: measured, timeouts: results.length - measured.length })
              }
            >
              {tt('ex.continue')}
            </Button>
          ) : (
            <Button
              full
              onClick={() => {
                setRound(shuffle(INTERRUPTIONS).slice(0, count));
                setIdx(0);
                setResults([]);
                setPhase('setup');
              }}
            >
              {tt('drill.newRound')}
            </Button>
          )}
        </Card>
      </div>
    );
  }

  const remaining = phase === 'recover' ? Math.max(0, REFLEX_WINDOW_MS - (now() - t0.current)) : REFLEX_WINDOW_MS;

  return (
    <div className="flex min-h-[calc(100dvh-5rem)] flex-col px-4 pt-2">
      {header}
      <ProgressBar value={(idx / round.length) * 100} className="mb-4" />
      {micError && (
        <p className="mb-3 flex items-center gap-2 text-xs text-muted">
          <MicOff size={14} /> {tt('lab.micTap')}
        </p>
      )}

      <Card className="space-y-3">
        <p className="text-xs font-semibold uppercase tracking-wide text-muted">{tt('int.tell')}</p>
        <p className="text-lg font-bold">{item.setup}</p>
        {phase === 'calibrate' && <p className="text-sm text-muted">{tt('rfx.ready')}</p>}
        {phase === 'start' && <p className="text-sm text-muted">{tt('int.beginDe')}</p>}
        {phase === 'talking' && <p className="text-sm font-semibold text-teal">{tt('int.keepGoing')}</p>}
      </Card>

      {(phase === 'interrupting' || phase === 'recover' || phase === 'responding' || phase === 'review') && (
        <Card className={cn('mt-4 space-y-1', phase === 'interrupting' && 'border-warn/60')}>
          <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-warn">
            <MessageSquareWarning size={14} /> {tt('int.cut')}
          </p>
          <p className="font-bold" lang="de">
            {item.interruption}
          </p>
          {phase === 'review' && <p className="text-sm text-muted">{item.interruptionTr}</p>}
          {phase === 'recover' && (
            <p className="text-sm font-semibold" aria-live="polite">
              {remaining > 0 ? tt('int.answerNow') : tt('rfx.justStart')}
            </p>
          )}
          {phase === 'responding' && recovery !== null && (
            <p className="text-sm font-semibold text-teal">{tt('int.recovered', { s: formatSeconds(recovery) })}</p>
          )}
        </Card>
      )}

      {phase === 'review' && (
        <Card className="mt-4 space-y-2 border-primary/40 bg-primary-soft">
          <p className="text-xs font-semibold text-muted">
            {recovery !== null ? tt('int.recovery', { s: formatSeconds(recovery) }) : tt('int.noAnswer')} · {tt('int.sample')}
          </p>
          <div className="flex items-start gap-2">
            <p className="flex-1 font-bold" lang="de">
              {item.reply.de}
            </p>
            <SpeakButton text={item.reply.de} size={22} />
          </div>
          <p className="text-sm text-muted">{item.reply.tr}</p>
        </Card>
      )}

      <div className="mt-auto pb-6 pt-5">
        {phase === 'review' ? (
          <Button full size="lg" onClick={next}>
            {idx + 1 >= round.length ? tt('lab.finish') : tt('lab.nextItem')}
          </Button>
        ) : phase === 'start' && !useMic ? (
          <Button full size="lg" onClick={tapStartedTalking}>
            {tt('int.tapTalk')}
          </Button>
        ) : phase === 'recover' && !useMic ? (
          <Button full size="lg" onClick={tapRecovered}>
            {tt('int.tapAnswer')}
          </Button>
        ) : phase === 'responding' ? (
          <Button full size="lg" variant="secondary" onClick={() => toReview(recovery)}>
            {tt('rfx.doneBtn')}
          </Button>
        ) : null}
      </div>
    </div>
  );
}
