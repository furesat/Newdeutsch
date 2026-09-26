// Explain It + Repeat Better (SPEAKING_LAB_SPEC §5.3): aynı olayı 120 → 90 → 60 sn'de anlat.
// Çerçeve kalıpları yalnızca ilk turda görünür; model metin gösterilmez (ezber değil).
// Metrikler telefonda VAD ile ölçülür; kayıt yalnızca cihazda saklanır.
import { useEffect, useRef, useState } from 'react';
import { Mic, MicOff, Square } from 'lucide-react';
import { AUDIENCE_LABELS, EXPLAIN_TASKS, SPEAKING_CHUNKS, type ExplainTask } from '@/content/speaking';
import { addAttempt, addRecording } from '@/lib/db';
import { explainScore, type FluencyMetrics } from '@/lib/fluency';
import type { BlockResult } from '@/lib/labPlanner';
import { formatSeconds } from '@/lib/speaking';
import { Button, Card, ProgressBar } from '@/components/ui/primitives';
import { useStore } from '@/store/useStore';
import { cn } from '@/lib/utils';
import { useTimedRecording, type TimedResult } from './useTimedRecording';
import { AiFeedback } from './AiFeedback';

export const EXPLAIN_ROUNDS_S = [120, 90, 60];

type Phase = 'pick' | 'ready' | 'result' | 'summary';

interface RoundResult {
  limitS: number;
  metrics: FluencyMetrics | null;
  covered: boolean[];
  audioUrl: string | null;
  blob: Blob | null;
}

const CHUNK_BY_ID = new Map(SPEAKING_CHUNKS.map((c) => [c.id, c]));

const pct = (v: number) => `%${Math.round(v * 100)}`;

export function ExplainSession({
  header,
  task: fixedTask,
  onDone,
}: {
  header: React.ReactNode;
  task?: ExplainTask;
  onDone?: (r: BlockResult) => void;
}) {
  const markActive = useStore((s) => s.markActiveToday);
  const addXp = useStore((s) => s.addXp);
  const [task, setTask] = useState<ExplainTask | null>(fixedTask ?? null);
  const [phase, setPhase] = useState<Phase>(fixedTask ? 'ready' : 'pick');
  const [round, setRound] = useState(0);
  const [elapsed, setElapsed] = useState(0);
  const [results, setResults] = useState<RoundResult[]>([]);
  const rec = useTimedRecording();
  const urls = useRef<string[]>([]);

  useEffect(() => () => urls.current.forEach((u) => URL.revokeObjectURL(u)), []);

  const recording = rec.status === 'recording';
  // Geri sayım
  useEffect(() => {
    if (!recording) return;
    const id = window.setInterval(() => setElapsed(Date.now() - rec.startedAt.current), 250);
    return () => window.clearInterval(id);
  }, [recording, rec.startedAt]);

  const limitS = EXPLAIN_ROUNDS_S[round];

  async function startRound() {
    setElapsed(0);
    await rec.start(limitS, onRoundEnd);
  }

  function onRoundEnd(r: TimedResult) {
    let audioUrl: string | null = null;
    if (r.blob && task) {
      audioUrl = URL.createObjectURL(r.blob);
      urls.current.push(audioUrl);
      void addRecording({
        id: `rec-${r.startedAt}`,
        createdAt: r.startedAt,
        taskId: task.id,
        round,
        mimeType: r.blob.type,
        durationMs: r.durationMs,
        blob: r.blob,
      }).catch(() => {});
    }
    setResults((x) => [...x, { limitS, metrics: r.metrics, covered: task ? task.points.map(() => false) : [], audioUrl, blob: r.blob }]);
    setPhase('result');
  }

  async function stopRound() {
    onRoundEnd(await rec.stop());
  }

  /** AI'nin kapsandı dediği noktaları işaretle (kullanıcı yine değiştirebilir). */
  function markCovered(indexes: number[]) {
    setResults((rs) =>
      rs.map((r, k) => (k === rs.length - 1 ? { ...r, covered: r.covered.map((c, j) => c || indexes.includes(j)) } : r)),
    );
  }

  function toggleCovered(i: number) {
    setResults((rs) =>
      rs.map((r, k) => (k === rs.length - 1 ? { ...r, covered: r.covered.map((c, j) => (j === i ? !c : c)) } : r)),
    );
  }

  function finishRound() {
    const r = results[results.length - 1];
    if (task && r) {
      const coverage = r.covered.filter(Boolean).length / Math.max(1, r.covered.length);
      void addAttempt({
        id: `explain-${rec.startedAt.current}-${task.id}-${round}`,
        exerciseType: 'explain-repeat',
        contentId: `${task.id}#${round + 1}`,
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
    if (round + 1 >= EXPLAIN_ROUNDS_S.length) {
      rec.release();
      markActive();
      addXp(10);
      setPhase('summary');
    } else {
      setRound((n) => n + 1);
      setPhase('ready');
    }
  }

  function done() {
    const last = results[results.length - 1];
    const coverage = last ? last.covered.filter(Boolean).length / Math.max(1, last.covered.length) : 0;
    const score = explainScore(coverage, last?.metrics?.phonationRatio ?? null);
    onDone?.({ kind: 'explain', explainScore: score, total: results.length });
  }

  function restart() {
    setTask(null);
    setRound(0);
    setResults([]);
    setPhase('pick');
  }

  if (phase === 'pick' || !task) {
    return (
      <div className="space-y-3 px-4 pb-8 pt-2">
        {header}
        <p className="text-sm text-muted">
          Bir olay seç. Aynı olayı üç kez anlatacaksın: 120, 90 ve 60 saniye. Ezber değil — her seferinde daha düzenli ve
          daha kısa.
        </p>
        <ul className="space-y-2">
          {EXPLAIN_TASKS.map((t) => (
            <li key={t.id}>
              <button
                type="button"
                className="block w-full text-left"
                onClick={() => {
                  setTask(t);
                  setPhase('ready');
                }}
              >
                <Card className="space-y-1 transition-transform hover:-translate-y-0.5">
                  <p className="font-bold">{t.title}</p>
                  <p className="text-xs text-muted">{AUDIENCE_LABELS[t.audience]}</p>
                </Card>
              </button>
            </li>
          ))}
        </ul>
      </div>
    );
  }

  if (phase === 'summary') {
    return (
      <div className="space-y-4 px-4 pb-8 pt-2">
        {header}
        <Card className="space-y-3">
          <p className="text-lg font-extrabold">{task.title}: 3 tur karşılaştırması</p>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <caption className="sr-only">Tur bazında akıcılık metrikleri</caption>
              <thead className="text-xs text-muted">
                <tr>
                  <th scope="col" className="py-1 pr-2">Ölçü</th>
                  {results.map((r, i) => (
                    <th key={i} scope="col" className="py-1 pr-2">
                      {r.limitS} sn
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="tabular-nums">
                <Row label="Konuşma süresi" values={results.map((r) => (r.metrics ? formatSeconds(r.metrics.spanMs) : '—'))} />
                <Row label="Konuşma oranı" values={results.map((r) => (r.metrics ? pct(r.metrics.phonationRatio) : '—'))} />
                <Row
                  label="Duraksama / dk"
                  values={results.map((r) => (r.metrics ? r.metrics.pausesPerMin.toLocaleString('tr-TR', { maximumFractionDigits: 1 }) : '—'))}
                />
                <Row label="Ort. kesintisiz akış" values={results.map((r) => (r.metrics ? formatSeconds(r.metrics.meanRunMs) : '—'))} />
                <Row label="En uzun sessizlik" values={results.map((r) => (r.metrics ? formatSeconds(r.metrics.longestPauseMs) : '—'))} />
                <Row
                  label="Kapsanan nokta"
                  values={results.map((r) => `${r.covered.filter(Boolean).length}/${r.covered.length}`)}
                />
              </tbody>
            </table>
          </div>
          <p className="text-xs text-muted">
            Hedef: turlar kısalırken konuşma oranı ve kesintisiz akış artsın, duraksama azalsın, noktalar kaybolmasın.
          </p>
          {onDone ? (
            <Button full onClick={done}>
              Devam
            </Button>
          ) : (
            <Button full onClick={restart}>
              Yeni olay
            </Button>
          )}
        </Card>
      </div>
    );
  }

  const last = results[results.length - 1];

  return (
    <div className="flex min-h-[calc(100dvh-5rem)] flex-col px-4 pt-2">
      {header}
      <ProgressBar value={(round / EXPLAIN_ROUNDS_S.length) * 100} className="mb-4" />
      {rec.micError && (
        <p className="mb-3 flex items-center gap-2 text-xs text-muted">
          <MicOff size={14} /> Mikrofona erişilemedi; süre tutulur ama ölçüm ve kayıt yapılamaz.
        </p>
      )}

      <Card className="space-y-2">
        <p className="text-xs font-semibold uppercase tracking-wide text-muted">
          Tur {round + 1} / {EXPLAIN_ROUNDS_S.length} · {limitS} sn · {AUDIENCE_LABELS[task.audience]}
        </p>
        <p className="text-lg font-bold">{task.title}</p>
        <p className="text-sm">{task.situation}</p>
        {phase === 'ready' && rec.status !== 'recording' && (
          <>
            <p className="pt-1 text-xs font-semibold text-muted">Anlatman gerekenler</p>
            <ul className="list-disc space-y-0.5 pl-5 text-sm">
              {task.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
            {round === 0 ? (
              <>
                <p className="pt-1 text-xs font-semibold text-muted">Yardımcı çerçeveler (sadece ilk tur)</p>
                <ul className="space-y-0.5 text-sm" lang="de">
                  {task.frameIds.map((id) => {
                    const c = CHUNK_BY_ID.get(id);
                    return c ? <li key={id}>„{c.de}"</li> : null;
                  })}
                </ul>
              </>
            ) : (
              <p className="text-xs text-muted">Bu tur çerçeve yok: aynı anlamı daha kısa ve düzenli anlat.</p>
            )}
          </>
        )}
      </Card>

      {recording && (
        <Card className="mt-4 space-y-2 text-center">
          <p className="text-4xl font-black tabular-nums text-primary" aria-live="off">
            {Math.max(0, Math.ceil(limitS - elapsed / 1000))}
          </p>
          <p className={cn('text-sm font-semibold', rec.voicedNow ? 'text-teal' : 'text-muted')}>
            {rec.hasMic ? (rec.voicedNow ? '● konuşuyorsun' : '○ sessiz') : 'Süre tutuluyor'}
          </p>
        </Card>
      )}

      {phase === 'result' && last && (
        <Card className="mt-4 space-y-3">
          {last.metrics ? (
            <ul className="grid grid-cols-2 gap-2 text-sm tabular-nums">
              <li>
                <span className="block text-xs text-muted">Konuşma oranı</span>
                {pct(last.metrics.phonationRatio)}
              </li>
              <li>
                <span className="block text-xs text-muted">Duraksama / dk</span>
                {last.metrics.pausesPerMin.toLocaleString('tr-TR', { maximumFractionDigits: 1 })}
              </li>
              <li>
                <span className="block text-xs text-muted">Ort. kesintisiz akış</span>
                {formatSeconds(last.metrics.meanRunMs)}
              </li>
              <li>
                <span className="block text-xs text-muted">En uzun sessizlik</span>
                {formatSeconds(last.metrics.longestPauseMs)}
              </li>
            </ul>
          ) : (
            <p className="text-sm text-muted">Bu turda ölçüm yapılamadı.</p>
          )}
          {last.audioUrl && (
            <div className="space-y-1">
              <p className="text-xs font-semibold text-muted">Kendini dinle</p>
              <audio controls src={last.audioUrl} className="w-full" />
            </div>
          )}
          <fieldset className="space-y-1">
            <legend className="text-xs font-semibold text-muted">Hangi noktaları anlattın?</legend>
            {task.points.map((p, i) => (
              <label key={p} className="flex items-start gap-2 text-sm">
                <input type="checkbox" className="mt-1" checked={!!last.covered[i]} onChange={() => toggleCovered(i)} />
                <span>{p}</span>
              </label>
            ))}
          </fieldset>
          {last.blob && (
            <AiFeedback
              key={results.length}
              blob={last.blob}
              task={{ kind: 'explain', title: `${task.title} — ${task.situation}`, points: task.points }}
              onCovered={markCovered}
            />
          )}
        </Card>
      )}

      <div className="mt-auto pb-6 pt-5">
        {rec.status === 'calibrating' ? (
          <Button full size="lg" disabled>
            Hazırlan…
          </Button>
        ) : recording ? (
          <Button full size="lg" variant="secondary" onClick={() => void stopRound()}>
            <Square size={16} className="mr-2" /> Bitirdim
          </Button>
        ) : phase === 'ready' ? (
          <Button full size="lg" onClick={() => void startRound()}>
            <Mic size={18} className="mr-2" /> Kaydı başlat ({limitS} sn)
          </Button>
        ) : phase === 'result' ? (
          <Button full size="lg" onClick={finishRound}>
            {round + 1 >= EXPLAIN_ROUNDS_S.length ? 'Karşılaştırmayı gör' : `Sonraki tur (${EXPLAIN_ROUNDS_S[round + 1]} sn)`}
          </Button>
        ) : null}
      </div>
    </div>
  );
}

function Row({ label, values }: { label: string; values: string[] }) {
  return (
    <tr className="border-t border-border">
      <th scope="row" className="py-1 pr-2 font-normal text-muted">
        {label}
      </th>
      {values.map((v, i) => (
        <td key={i} className="py-1 pr-2 font-semibold">
          {v}
        </td>
      ))}
    </tr>
  );
}
