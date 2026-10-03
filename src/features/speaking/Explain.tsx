// Explain It + Repeat Better (SPEAKING_LAB_SPEC §5.3): aynı olayı 120 → 90 → 60 sn'de anlat.
// Çerçeve kalıpları yalnızca ilk turda görünür; model metin gösterilmez (ezber değil).
// Metrikler telefonda VAD ile ölçülür; kayıt yalnızca cihazda saklanır.
import { useEffect, useRef, useState } from 'react';
import { RoundBars } from '@/components/ui/LineArt';
import { Mic, MicOff, Square } from 'lucide-react';
import { EXPLAIN_TASKS, SPEAKING_CHUNKS, type ExplainTask } from '@/content/speaking';
import { addAttempt, addRecording } from '@/lib/db';
import { explainScore, type FluencyMetrics } from '@/lib/fluency';
import type { BlockResult } from '@/lib/labPlanner';
import { formatSeconds } from '@/lib/speaking';
import { Button, Card, ProgressBar } from '@/components/ui/primitives';
import { useStore } from '@/store/useStore';
import { cn } from '@/lib/utils';
import { useTimedRecording, type TimedResult } from './useTimedRecording';
import { AiFeedback } from './AiFeedback';
import { PRACTICE_COPY as copy } from '@/content/speaking/practiceCopy';
import { TransferMission } from './TransferMission';
import { formatPct, getLang, useT, type MessageKey } from '@/i18n';
import { SceneImage } from '@/components/ui/SceneImage';
import { useCamUI } from '@/lib/camUI';
import { realLifeImage } from '@/lib/scenes';

export const EXPLAIN_ROUNDS_S = [120, 90, 60];

type Phase = 'pick' | 'ready' | 'result' | 'summary';

interface RoundResult {
  limitS: number;
  durationMs: number;
  metrics: FluencyMetrics | null;
  covered: boolean[];
  audioUrl: string | null;
  blob: Blob | null;
}

const CHUNK_BY_ID = new Map(SPEAKING_CHUNKS.map((c) => [c.id, c]));

const pct = (v: number) => formatPct(Math.round(v * 100), getLang());

export function ExplainSession({
  header,
  task: fixedTask,
  onDone,
  practiceMode = 'timed',
}: {
  header: React.ReactNode;
  task?: ExplainTask;
  onDone?: (r: BlockResult) => void;
  practiceMode?: 'calm' | 'timed';
}) {
  const { t: tt, lang, locale } = useT();
  const aud = (a: string) => tt(`aud.${a}` as MessageKey);
  const calm = practiceMode === 'calm';
  const cam = useCamUI();
  const rounds = calm ? [120, 120] : EXPLAIN_ROUNDS_S;
  const markActive = useStore((s) => s.markActiveToday);
  const addXp = useStore((s) => s.addXp);
  const [task, setTask] = useState<ExplainTask | null>(fixedTask ?? null);
  const [phase, setPhase] = useState<Phase>(fixedTask ? 'ready' : 'pick');
  const [round, setRound] = useState(0);
  const [elapsed, setElapsed] = useState(0);
  const [results, setResults] = useState<RoundResult[]>([]);
  const rec = useTimedRecording();
  const urls = useRef<string[]>([]);
  const roundEnded = useRef(false);
  const mounted = useRef(true);

  useEffect(() => {
    mounted.current = true;
    return () => { mounted.current = false; urls.current.forEach((u) => URL.revokeObjectURL(u)); };
  }, []);

  const recording = rec.status === 'recording';
  // Geri sayım
  useEffect(() => {
    if (!recording) return;
    const id = window.setInterval(() => setElapsed(Date.now() - rec.startedAt.current), 250);
    return () => window.clearInterval(id);
  }, [recording, rec.startedAt]);

  const limitS = rounds[round];

  async function startRound() {
    roundEnded.current = false;
    setElapsed(0);
    await rec.start(limitS, onRoundEnd);
  }

  function onRoundEnd(r: TimedResult) {
    if (!mounted.current || roundEnded.current) return;
    roundEnded.current = true;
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
    setResults((x) => [...x, { limitS, durationMs: r.durationMs, metrics: r.metrics, covered: task ? task.points.map(() => false) : [], audioUrl, blob: r.blob }]);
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

  function finishRound(finishEarly = false) {
    const r = results[results.length - 1];
    if (task && r) {
      const coverage = r.covered.filter(Boolean).length / Math.max(1, r.covered.length);
      void addAttempt({
        id: `explain-${rec.startedAt.current}-${task.id}-${round}`,
        exerciseType: calm ? 'explain-calm' : 'explain-repeat',
        contentId: `${task.id}#${round + 1}`,
        startedAt: rec.startedAt.current,
        durationMs: r.durationMs,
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
    if (finishEarly || round + 1 >= rounds.length) {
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
    onDone?.({ kind: 'explain', ...(calm ? {} : { explainScore: score }), total: results.length });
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
          {calm ? copy.choose[lang] : copy.timedChoice[lang]}
        </p>
        <ul className="space-y-2">
          {EXPLAIN_TASKS.filter((t) => !calm || t.transfer).map((t) => (
            <li key={t.id}>
              <button
                type="button"
                className="block w-full text-left"
                onClick={() => {
                  setTask(t);
                  setPhase('ready');
                }}
              >
                <Card className="flex items-center gap-3 transition-transform hover:-translate-y-0.5">
                  {cam && realLifeImage(t.id, 'thumb') && (
                    <SceneImage src={realLifeImage(t.id, 'thumb')!} className="h-14 w-14 shrink-0 rounded-xl" />
                  )}
                  <span className="min-w-0 flex-1 space-y-1">
                    <span className="block font-bold">{t.title}</span>
                    <span className="block text-xs text-muted">{aud(t.audience)}</span>
                  </span>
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
          <p className="text-lg font-extrabold">{calm ? copy.summary[lang] : tt('exp.compare', { t: task.title })}</p>
          {calm && <p className="text-sm">{copy.reflection[lang]}</p>}
          {!calm && results.some((r) => r.metrics) && (
            <RoundBars
              caption={tt('exp.ratioCaption')}
              items={results.map((r) => ({
                label: tt('unit.sec', { n: r.limitS }),
                value: r.metrics ? r.metrics.phonationRatio : null,
                text: r.metrics ? pct(r.metrics.phonationRatio) : '—',
              }))}
            />
          )}
          <details open={calm ? undefined : true}>
          <summary className="cursor-pointer text-sm font-semibold">{copy.details[lang]}</summary>
          <div className="overflow-x-auto pt-2">
            <table className="w-full text-left text-sm">
              <caption className="sr-only">{tt('exp.metricsCaption')}</caption>
              <thead className="text-xs text-muted">
                <tr>
                  <th scope="col" className="py-1 pr-2">{tt('exp.measure')}</th>
                  {results.map((r, i) => (
                    <th key={i} scope="col" className="py-1 pr-2">
                      {calm ? `${i + 1}. ${copy.round[lang]}` : tt('unit.sec', { n: r.limitS })}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="tabular-nums">
                <Row label={tt('exp.span')} values={results.map((r) => (r.metrics ? formatSeconds(r.metrics.spanMs) : '—'))} />
                <Row label={tt('exp.ratio')} values={results.map((r) => (r.metrics ? pct(r.metrics.phonationRatio) : '—'))} />
                <Row
                  label={tt('exp.pauses')}
                  values={results.map((r) => (r.metrics ? r.metrics.pausesPerMin.toLocaleString(locale, { maximumFractionDigits: 1 }) : '—'))}
                />
                <Row label={tt('exp.run')} values={results.map((r) => (r.metrics ? formatSeconds(r.metrics.meanRunMs) : '—'))} />
                <Row label={tt('exp.longest')} values={results.map((r) => (r.metrics ? formatSeconds(r.metrics.longestPauseMs) : '—'))} />
                <Row
                  label={tt('exp.covered')}
                  values={results.map((r) => `${r.covered.filter(Boolean).length}/${r.covered.length}`)}
                />
              </tbody>
            </table>
          </div>
          <p className="pt-2 text-sm text-muted">{copy.measures[lang]}</p>
          </details>
          {task.transfer && <TransferMission taskId={task.id} />}
          {onDone ? (
            <Button full onClick={done}>
              {tt('ex.continue')}
            </Button>
          ) : (
            <Button full onClick={restart}>
              {tt('exp.newTask')}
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
      <ProgressBar value={(round / rounds.length) * 100} className="mb-4" />
      {rec.micError && (
        <p className="mb-3 flex items-center gap-2 text-xs text-muted">
          <MicOff size={14} /> {tt('exp.micErr')}
        </p>
      )}

      <Card className="space-y-2 overflow-hidden">
        {cam && phase === 'ready' && realLifeImage(task.id, 'card') && (
          <SceneImage src={realLifeImage(task.id, 'card')!} className="-mx-4 -mt-4 mb-1 aspect-[2/1]" />
        )}
        <p className="text-xs font-semibold uppercase tracking-wide text-muted">
          {tt('exp.round', { a: round + 1, b: rounds.length })} · {calm ? copy.title[lang] : tt('unit.sec', { n: limitS })} · {aud(task.audience)}
        </p>
        <p className="text-lg font-bold">{task.title}</p>
        <p className="text-sm">{task.situation}</p>
        {calm && <p className="text-sm text-muted">{copy.goal[lang]}</p>}
        {phase === 'ready' && rec.status !== 'recording' && (
          <>
            {calm && <p className="text-sm text-primary">{copy.prepare[lang]}</p>}
            <p className="pt-1 text-xs font-semibold text-muted">{tt('exp.points')}</p>
            <ul className="list-disc space-y-0.5 pl-5 text-sm">
              {task.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
            {round === 0 || calm ? (
              <>
                <p className="pt-1 text-xs font-semibold text-muted">{calm ? copy.frames[lang] : tt('exp.framesFirst')}</p>
                <ul className="space-y-0.5 text-sm" lang="de">
                  {task.frameIds.map((id) => {
                    const c = CHUNK_BY_ID.get(id);
                    return c ? <li key={id}>„{c.de}"</li> : null;
                  })}
                </ul>
              </>
            ) : (
              <p className="text-xs text-muted">{tt('exp.noFrames')}</p>
            )}
          </>
        )}
      </Card>

      {recording && (
        <Card className="mt-4 space-y-2 text-center">
          {calm ? <p className="text-base">{copy.speaking[lang]}</p> : <p className="text-4xl font-black tabular-nums text-primary" aria-live="off">
            {Math.max(0, Math.ceil(limitS - elapsed / 1000))}
          </p>}
          {calm && <p className="text-sm text-muted">{copy.cap[lang]}</p>}
          {!calm &&
          <p className={cn('text-sm font-semibold', rec.voicedNow ? 'text-teal' : 'text-muted')}>
            {rec.hasMic ? (rec.voicedNow ? tt('exp.speakingNow') : tt('exp.silent')) : tt('exp.timing')}
          </p>}
        </Card>
      )}

      {phase === 'result' && last && (
        <Card className="mt-4 space-y-3">
          {!calm && (last.metrics ? (
            <ul className="grid grid-cols-2 gap-2 text-sm tabular-nums">
              <li>
                <span className="block text-xs text-muted">{tt('exp.ratio')}</span>
                {pct(last.metrics.phonationRatio)}
              </li>
              <li>
                <span className="block text-xs text-muted">{tt('exp.pauses')}</span>
                {last.metrics.pausesPerMin.toLocaleString(locale, { maximumFractionDigits: 1 })}
              </li>
              <li>
                <span className="block text-xs text-muted">{tt('exp.run')}</span>
                {formatSeconds(last.metrics.meanRunMs)}
              </li>
              <li>
                <span className="block text-xs text-muted">{tt('exp.longest')}</span>
                {formatSeconds(last.metrics.longestPauseMs)}
              </li>
            </ul>
          ) : (
            <p className="text-sm text-muted">{tt('exp.noMetrics')}</p>
          ))}
          {last.audioUrl && (
            <div className="space-y-1">
              <p className="text-xs font-semibold text-muted">{tt('exp.listenSelf')}</p>
              <audio controls src={last.audioUrl} className="w-full" />
            </div>
          )}
          <fieldset className="space-y-1">
            <legend className="text-xs font-semibold text-muted">{tt('exp.whichPoints')}</legend>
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
        {calm && phase === 'ready' && <p className="mb-3 text-sm text-muted">{copy.cap[lang]}</p>}
        {rec.status === 'calibrating' ? (
          <Button full size="lg" disabled>
            {tt('rfx.ready')}
          </Button>
        ) : recording ? (
          <Button full size="lg" variant="secondary" onClick={() => void stopRound()}>
            <Square size={16} className="mr-2" /> {tt('rfx.doneBtn')}
          </Button>
        ) : phase === 'ready' ? (
          <Button full size="lg" onClick={() => void startRound()}>
            <Mic size={18} className="mr-2" /> {tt('exp.record', { n: limitS })}
          </Button>
        ) : phase === 'result' ? (
          <Button full size="lg" onClick={() => finishRound()}>
            {round + 1 >= rounds.length ? (calm ? copy.finish[lang] : tt('exp.seeCompare')) : (calm ? copy.retry[lang] : tt('exp.nextRound', { n: rounds[round + 1] }))}
          </Button>
        ) : null}
        {calm && phase === 'result' && round + 1 < rounds.length && <Button full variant="ghost" className="mt-2" onClick={() => finishRound(true)}>{copy.finish[lang]}</Button>}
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
