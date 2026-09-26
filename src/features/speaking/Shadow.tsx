// Shadow & Rebuild (SPEAKING_LAB_SPEC §5.4): dinle → metinle eşzamanlı tekrar (shadow)
// → metin ve ses kapanır → aynı fikri 30 sn'de kendi Almancanla kur. Taklitten üretime geçiş.
import { useEffect, useRef, useState } from 'react';
import { Mic, MicOff, Play, Square } from 'lucide-react';
import { SHADOW_TEXTS, type ShadowText } from '@/content/speaking';
import { addAttempt, addRecording } from '@/lib/db';
import { explainScore, type FluencyMetrics } from '@/lib/fluency';
import type { BlockResult } from '@/lib/labPlanner';
import { formatSeconds } from '@/lib/speaking';
import { speak, stopSpeaking } from '@/lib/tts';
import { Button, Card, ProgressBar } from '@/components/ui/primitives';
import { useStore } from '@/store/useStore';
import { cn } from '@/lib/utils';
import { useTimedRecording, type TimedResult } from './useTimedRecording';
import { AiFeedback } from './AiFeedback';

export const REBUILD_SECONDS = 30;

type Phase = 'listen' | 'listening' | 'shadow' | 'shadowing' | 'rebuild' | 'result' | 'done';

interface ItemResult {
  text: ShadowText;
  metrics: FluencyMetrics | null;
  covered: boolean[];
  audioUrl: string | null;
  blob: Blob | null;
}

function shuffle<T>(arr: T[]): T[] {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function ShadowSession({
  header,
  count = 2,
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
  const [round, setRound] = useState(() => shuffle(SHADOW_TEXTS).slice(0, count));
  const [idx, setIdx] = useState(0);
  const [phase, setPhase] = useState<Phase>('listen');
  const [elapsed, setElapsed] = useState(0);
  const [results, setResults] = useState<ItemResult[]>([]);
  const rec = useTimedRecording();
  const urls = useRef<string[]>([]);
  const fallback = useRef<number | null>(null);

  useEffect(
    () => () => {
      stopSpeaking();
      if (fallback.current) window.clearTimeout(fallback.current);
      urls.current.forEach((u) => URL.revokeObjectURL(u));
    },
    [],
  );

  const recording = rec.status === 'recording';
  useEffect(() => {
    if (!recording) return;
    const id = window.setInterval(() => setElapsed(Date.now() - rec.startedAt.current), 250);
    return () => window.clearInterval(id);
  }, [recording, rec.startedAt]);

  const text = round[idx];

  /** Modeli seslendir; ses motoru bitiş sinyali vermezse tahmini süreyle devam et. */
  function playModel(next: Phase) {
    let ended = false;
    const done = () => {
      if (ended) return;
      ended = true;
      if (fallback.current) window.clearTimeout(fallback.current);
      setPhase(next);
    };
    fallback.current = window.setTimeout(done, text.de.split(/\s+/).length * 450 + 2500);
    speak(text.de, { rate: ttsRate, accent: ttsAccent, onEnd: done });
  }

  function listen() {
    setPhase('listening');
    playModel('shadow');
  }

  function shadow() {
    setPhase('shadowing');
    playModel('rebuild');
  }

  async function rebuild() {
    setElapsed(0);
    await rec.start(REBUILD_SECONDS, onRebuildEnd);
  }

  function onRebuildEnd(r: TimedResult) {
    let audioUrl: string | null = null;
    if (r.blob) {
      audioUrl = URL.createObjectURL(r.blob);
      urls.current.push(audioUrl);
      void addRecording({
        id: `rec-${r.startedAt}`,
        createdAt: r.startedAt,
        taskId: text.id,
        round: 0,
        mimeType: r.blob.type,
        durationMs: r.durationMs,
        blob: r.blob,
      }).catch(() => {});
    }
    setResults((x) => [...x, { text, metrics: r.metrics, covered: text.keyIdeas.map(() => false), audioUrl, blob: r.blob }]);
    setPhase('result');
  }

  function markCovered(indexes: number[]) {
    setResults((rs) =>
      rs.map((r, k) => (k === rs.length - 1 ? { ...r, covered: r.covered.map((c, j) => c || indexes.includes(j)) } : r)),
    );
  }

  function toggle(i: number) {
    setResults((rs) =>
      rs.map((r, k) => (k === rs.length - 1 ? { ...r, covered: r.covered.map((c, j) => (j === i ? !c : c)) } : r)),
    );
  }

  function next() {
    const r = results[results.length - 1];
    if (r) {
      const coverage = r.covered.filter(Boolean).length / Math.max(1, r.covered.length);
      void addAttempt({
        id: `shadow-${rec.startedAt.current}-${r.text.id}`,
        exerciseType: 'shadow-rebuild',
        contentId: r.text.id,
        startedAt: rec.startedAt.current,
        durationMs: r.metrics?.spanMs ?? 0,
        metrics: {
          coverage,
          ...(r.metrics && {
            phonationRatio: r.metrics.phonationRatio,
            pausesPerMin: r.metrics.pausesPerMin,
            meanRunMs: r.metrics.meanRunMs,
            longestPauseMs: r.metrics.longestPauseMs,
            spanMs: r.metrics.spanMs,
          }),
        },
      }).catch(() => {});
    }
    if (idx + 1 >= round.length) {
      rec.release();
      markActive();
      addXp(6);
      setPhase('done');
    } else {
      setIdx((i) => i + 1);
      setPhase('listen');
    }
  }

  if (phase === 'done') {
    const scores = results.map((r) =>
      explainScore(r.covered.filter(Boolean).length / Math.max(1, r.covered.length), r.metrics?.phonationRatio ?? null),
    );
    const avg = scores.length ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) : 0;
    return (
      <div className="space-y-4 px-4 pb-8 pt-2">
        {header}
        <Card className="space-y-3 text-center">
          <p className="text-sm text-muted">Yeniden kurma puanı</p>
          <p className="text-3xl font-extrabold">{avg}</p>
          <p className="text-xs text-muted">Ana fikirleri kapsama + konuşma oranı. Ezberlemek değil, anlamı kendi cümlenle taşımak hedef.</p>
          {onDone ? (
            <Button full onClick={() => onDone({ kind: 'shadow', explainScore: avg, total: results.length })}>
              Devam
            </Button>
          ) : (
            <Button
              full
              onClick={() => {
                setRound(shuffle(SHADOW_TEXTS).slice(0, count));
                setIdx(0);
                setResults([]);
                setPhase('listen');
              }}
            >
              Yeni tur
            </Button>
          )}
        </Card>
      </div>
    );
  }

  const last = results[results.length - 1];
  const showText = phase === 'shadow' || phase === 'shadowing' || phase === 'result';
  const step = { listen: 1, listening: 1, shadow: 2, shadowing: 2, rebuild: 3, result: 3 }[phase];

  return (
    <div className="flex min-h-[calc(100dvh-5rem)] flex-col px-4 pt-2">
      {header}
      <ProgressBar value={(idx / round.length) * 100} className="mb-4" />
      {rec.micError && (
        <p className="mb-3 flex items-center gap-2 text-xs text-muted">
          <MicOff size={14} /> Mikrofona erişilemedi; süre tutulur ama ölçüm ve kayıt yapılamaz.
        </p>
      )}

      <ol className="mb-3 flex gap-2 text-xs font-semibold" aria-label="Adımlar">
        {['1 Dinle', '2 Shadow', '3 Kendi cümlen'].map((l, i) => (
          <li key={l} className={cn('rounded-full px-2 py-1', step === i + 1 ? 'bg-primary text-white' : 'bg-surface-2 text-muted')}>
            {l}
          </li>
        ))}
      </ol>

      <Card className="space-y-2">
        <p className="text-lg font-bold">{text.title}</p>
        {phase === 'listen' && <p className="text-sm text-muted">Önce sadece dinle; metin gizli. Ana fikirleri yakalamaya çalış.</p>}
        {phase === 'listening' && <p className="text-sm font-semibold text-teal" aria-live="polite">Dinle…</p>}
        {phase === 'shadow' && (
          <p className="text-sm text-muted">Şimdi metni görerek, konuşmacıyla neredeyse aynı anda sesli tekrar et. Ritmi ve bağlamayı yakala.</p>
        )}
        {phase === 'shadowing' && <p className="text-sm font-semibold text-teal" aria-live="polite">Birlikte konuş…</p>}
        {showText && (
          <p className="rounded-lg bg-surface-2 p-2 text-sm leading-relaxed" lang="de">
            {text.de}
          </p>
        )}
        {phase === 'rebuild' && (
          <>
            <p className="text-sm text-muted">
              Ses ve metin kapandı. Aynı fikri <strong>kendi Almancanla</strong> {REBUILD_SECONDS} saniyede anlat. Kelimesi kelimesine
              olması gerekmez.
            </p>
            <p className="text-xs font-semibold text-muted">Ana fikirler</p>
            <ul className="list-disc space-y-0.5 pl-5 text-sm">
              {text.keyIdeas.map((k) => (
                <li key={k}>{k}</li>
              ))}
            </ul>
          </>
        )}
      </Card>

      {recording && (
        <Card className="mt-4 space-y-1 text-center">
          <p className="text-4xl font-black tabular-nums text-primary">{Math.max(0, Math.ceil(REBUILD_SECONDS - elapsed / 1000))}</p>
          <p className={cn('text-sm font-semibold', rec.voicedNow ? 'text-teal' : 'text-muted')}>
            {rec.hasMic ? (rec.voicedNow ? '● konuşuyorsun' : '○ sessiz') : 'Süre tutuluyor'}
          </p>
        </Card>
      )}

      {phase === 'result' && last && (
        <Card className="mt-4 space-y-3">
          {last.metrics ? (
            <p className="text-sm tabular-nums">
              Konuşma oranı %{Math.round(last.metrics.phonationRatio * 100)} · En uzun sessizlik{' '}
              {formatSeconds(last.metrics.longestPauseMs)}
            </p>
          ) : (
            <p className="text-sm text-muted">Bu turda ölçüm yapılamadı.</p>
          )}
          {last.audioUrl && <audio controls src={last.audioUrl} className="w-full" />}
          <fieldset className="space-y-1">
            <legend className="text-xs font-semibold text-muted">Hangi fikirleri aktardın?</legend>
            {text.keyIdeas.map((k, i) => (
              <label key={k} className="flex items-start gap-2 text-sm">
                <input type="checkbox" className="mt-1" checked={!!last.covered[i]} onChange={() => toggle(i)} />
                <span>{k}</span>
              </label>
            ))}
          </fieldset>
          <p className="text-xs text-muted">{text.tr}</p>
          {last.blob && (
            <AiFeedback
              key={results.length}
              blob={last.blob}
              task={{ kind: 'shadow', title: text.title, points: text.keyIdeas, modelText: text.de }}
              onCovered={markCovered}
            />
          )}
        </Card>
      )}

      <div className="mt-auto pb-6 pt-5">
        {phase === 'listen' ? (
          <Button full size="lg" onClick={listen}>
            <Play size={18} className="mr-2" /> Dinle
          </Button>
        ) : phase === 'shadow' ? (
          <Button full size="lg" onClick={shadow}>
            <Play size={18} className="mr-2" /> Shadow başlat
          </Button>
        ) : phase === 'rebuild' && rec.status === 'idle' ? (
          <Button full size="lg" onClick={() => void rebuild()}>
            <Mic size={18} className="mr-2" /> Kendi cümlelerinle anlat ({REBUILD_SECONDS} sn)
          </Button>
        ) : rec.status === 'calibrating' ? (
          <Button full size="lg" disabled>
            Hazırlan…
          </Button>
        ) : recording ? (
          <Button full size="lg" variant="secondary" onClick={() => void rec.stop().then(onRebuildEnd)}>
            <Square size={16} className="mr-2" /> Bitirdim
          </Button>
        ) : phase === 'result' ? (
          <Button full size="lg" onClick={next}>
            {idx + 1 >= round.length ? 'Bitir' : 'Sonraki metin'}
          </Button>
        ) : null}
      </div>
    </div>
  );
}
