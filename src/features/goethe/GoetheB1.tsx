import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Button, Card } from '@/components/ui/primitives';
import { BackLink } from '@/components/ui/BackLink';
import { useLang, LOCALES } from '@/i18n';
import { useStore } from '@/store/useStore';
import { stopSpeaking } from '@/lib/tts';
import { cn } from '@/lib/utils';
import {
  useTimedRecording,
  type TimedResult,
} from '@/features/speaking/useTimedRecording';
import { recordMistake } from '@/features/mistakes/mistakeSource';
import {
  GOETHE_B1_TESTS,
  goetheB1Test,
  b1Questions,
  B1_MODULES,
  type B1Module,
  type B1Block,
} from '@/content/goetheB1';
import {
  advanceB1,
  canEditB1,
  createB1,
  normalizeB1Progress,
  finishB1,
  gradeB1,
  b1Passed,
  b1PlaysLeft,
  type B1Attempt,
  type B1Rating,
} from '@/lib/goetheB1';
import { A2Document } from './A2Documents';
import { PlayButton } from './PlayButton';
import { fill } from './copyA2';
import { GOETHE_B1_COPY, type B1Copy } from './copyB1';
import { dialogueTurns } from '@/lib/dialogueTurns';

const clock = (ms: number) => {
  const s = Math.max(0, Math.ceil(ms / 1000));
  return `${Math.floor(s / 60)
    .toString()
    .padStart(2, '0')}:${(s % 60).toString().padStart(2, '0')}`;
};
const count = (s: string) => (s.trim() ? s.trim().split(/\s+/u).length : 0);
export default function GoetheB1({ profileId }: { profileId: string }) {
  const lang = useLang(),
    c = GOETHE_B1_COPY[lang];
  const saved = useStore((s) => s.progress.goetheB1),
    save = useStore((s) => s.saveGoetheB1);
  const progress = normalizeB1Progress(saved);
  const [a, setA] = useState<B1Attempt>();
  const [tab, setTab] = useState<B1Module>('reading');
  const [now, setNow] = useState(Date.now());
  const [last, setLast] = useState<ReturnType<typeof gradeB1>>();
  const [clips, setClips] = useState<(string | undefined)[]>([]);
  const clipRef = useRef<(string | undefined)[]>([]);
  const mounted = useRef(false);
  const attemptId = useRef(a?.id);
  attemptId.current = a?.id;
  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
      stopSpeaking();
      clipRef.current.forEach((url) => {
        if (url) URL.revokeObjectURL(url);
      });
    };
  }, []);
  useEffect(() => {
    if (a)
      save(profileId, {
        ...normalizeB1Progress(useStore.getState().progress.goetheB1),
        draft: a,
      });
  }, [a, profileId, save]);
  useEffect(() => {
    if (!a || a.mode !== 'exam' || a.submitted) return;
    const tick = () => {
      const n = Date.now();
      setNow(n);
      setA((current) => (current ? advanceB1(current, n) : current));
    };
    tick();
    const t = window.setInterval(tick, 1000);
    return () => window.clearInterval(t);
  }, [a?.id, a?.mode, a?.submitted]);
  useEffect(() => {
    window.scrollTo?.({ top: 0 });
  }, [a?.id, tab]);
  const clearClips = () => {
    clipRef.current.forEach((url) => {
      if (url) URL.revokeObjectURL(url);
    });
    clipRef.current = [];
    setClips([]);
  };
  const start = (testId: string, module: B1Module | 'all') => {
    if (progress.draft && !window.confirm(c.replace)) return;
    stopSpeaking();
    clearClips();
    setLast(undefined);
    setTab(module === 'all' ? 'reading' : module);
    setNow(Date.now());
    setA(createB1(testId, module));
  };
  const resume = () => {
    if (progress.draft) {
      setNow(Date.now());
      setA(advanceB1(progress.draft));
      setTab(
        progress.draft.module === 'all'
          ? (progress.draft.practiceTab ?? 'reading')
          : progress.draft.module,
      );
    }
  };
  const update = (patch: Partial<B1Attempt>) =>
    setA((prev) => (prev ? { ...prev, ...patch } : prev));
  const label = (m: B1Module) => c.modules[B1_MODULES.indexOf(m)];
  const finalSave = () => {
    if (!a) return;
    const test = goetheB1Test(a.testId)!;
    save(
      profileId,
      finishB1(normalizeB1Progress(useStore.getState().progress.goetheB1), a),
    );
    for (const q of b1Questions(
      test,
      a.module === 'all' ? undefined : a.module,
    ).filter(
      (q) => a.answers[q.id] !== undefined && a.answers[q.id] !== q.answer,
    )) {
      const part = test.parts.find((p) =>
        p.blocks.some((b) => b.questions.some((x) => x.id === q.id)),
      );
      const block = part?.blocks.find((b) =>
        b.questions.some((x) => x.id === q.id),
      );
      recordMistake({
        source: 'exam',
        ref: a.id,
        label: `Goethe B1 · ${q.id.includes('-h') ? 'Hören' : 'Lesen'} ${q.number}`,
        audioText: block?.audio,
        item: {
          kind: 'mc',
          // The part instruction carries the question for Leserbriefe and „Wer sagt was?“.
          promptMd: [part?.instruction, part?.context, block?.text, q.prompt]
            .filter(Boolean)
            .join('\n\n'),
          options: q.options,
          correctIndex: q.answer,
          explanation: q.explanation,
        },
      });
    }
    useStore.getState().markActiveToday();
    stopSpeaking();
    setLast(gradeB1(a));
    setA(undefined);
  };
  if (!a)
    return (
      <div className="px-4 pb-8 pt-5">
        <BackLink to="/exam">{c.back}</BackLink>
        <h1 className="mt-3 text-2xl font-extrabold">{c.title}</h1>
        <Card className="mt-4 space-y-3">
          <p>{c.independent}</p>
          <p className="text-sm text-muted">{c.structure}</p>
          <p className="text-xs text-muted">{c.estimate}</p>
        </Card>
        {last && (
          <Card className="mt-4">
            <h2 className="font-bold">{c.result}</h2>
            <Scores scores={last} c={c} label={label} />
          </Card>
        )}
        {progress.draft && (
          <Button className="mt-4" onClick={resume}>
            {c.resume} ·{' '}
            {fill(c.mock, { n: goetheB1Test(progress.draft.testId)!.number })}
          </Button>
        )}
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {GOETHE_B1_TESTS.map((t) => (
            <Card
              key={t.id}
              role="group"
              aria-label={fill(c.mock, { n: t.number })}
              className="space-y-3"
            >
              <h2 className="font-bold">{fill(c.mock, { n: t.number })}</h2>
              <p lang="de" className="text-sm">
                {t.title}
              </p>
              <Button onClick={() => start(t.id, 'all')}>{c.practice}</Button>
              <fieldset>
                <legend className="mb-2 text-xs font-bold text-muted">
                  {c.timed}
                </legend>
                <div className="grid grid-cols-2 gap-2">
                  {B1_MODULES.map((m) => (
                    <Button
                      key={m}
                      variant="secondary"
                      size="sm"
                      onClick={() => start(t.id, m)}
                    >
                      {label(m)}
                    </Button>
                  ))}
                </div>
              </fieldset>
            </Card>
          ))}
        </div>
        {!!progress.history.length && (
          <Card className="mt-4">
            <h2 className="font-bold">{c.history}</h2>
            {progress.history.map((h) => (
              <div key={h.id} className="mt-3 border-t border-border pt-2">
                <p className="text-xs text-muted">
                  {fill(c.mock, { n: goetheB1Test(h.testId)!.number })} ·{' '}
                  {new Date(h.at).toLocaleDateString(LOCALES[lang])}
                </p>
                <Scores scores={h.scores} c={c} label={label} />
              </div>
            ))}
          </Card>
        )}
      </div>
    );
  const test = goetheB1Test(a.testId)!;
  const editable = canEditB1(a, tab, now),
    practice = a.mode === 'practice',
    preparing = !!a.prepEndsAt && now < a.prepEndsAt;
  const scores = gradeB1(a);
  const record = (i: number, r: TimedResult) => {
    if (!mounted.current || attemptId.current !== a.id) return;
    if (!r.blob) return;
    if (clipRef.current[i]) URL.revokeObjectURL(clipRef.current[i]!);
    const next = [...clipRef.current];
    next[i] = URL.createObjectURL(r.blob);
    clipRef.current = next;
    setClips(next);
  };
  return (
    <div className="px-4 pb-8 pt-5">
      <button
        type="button"
        className="mb-3 min-h-11 font-semibold text-primary"
        onClick={() => {
          stopSpeaking();
          setA(undefined);
        }}
      >
        {c.exit}
      </button>
      <h1 className="text-xl font-extrabold">
        {fill(c.mock, { n: test.number })} · Goethe B1
      </h1>
      <p lang="de" className="text-sm text-muted">
        {test.title}
      </p>
      {a.mode === 'exam' && !a.submitted && (
        <Card className="mt-3">
          <p role="timer" aria-live="off" className="font-bold">
            {preparing
              ? c.prep
              : a.module === 'speaking'
                ? c.performance
                : c.time}
            : {clock((preparing ? a.prepEndsAt : a.endsAt)! - now)}
          </p>
          {a.module === 'speaking' && (
            <p className="mt-2 text-sm">{c.prepNote}</p>
          )}
        </Card>
      )}
      <div role="tablist" className="my-4 grid grid-cols-4 gap-1">
        {B1_MODULES.map((m) => (
          <button
            key={m}
            type="button"
            role="tab"
            aria-selected={tab === m}
            disabled={!practice && a.module !== m}
            onClick={() => {
              stopSpeaking();
              setTab(m);
              update({ practiceTab: m });
            }}
            className={cn(
              'min-h-11 rounded-xl border border-border p-1 text-xs font-bold disabled:opacity-40',
              tab === m && 'bg-primary text-white',
            )}
          >
            {label(m)}
          </button>
        ))}
      </div>
      {a.submitted && (
        <Card className="mb-4 space-y-2">
          <h2 className="font-bold">{c.result}</h2>
          <p>{c.submitted}</p>
          <Scores scores={scores} c={c} label={label} />
          <p className="text-xs text-muted">{c.estimate}</p>
          <Button
            disabled={
              !practice && Object.values(scores).some((v) => v === null)
            }
            onClick={finalSave}
          >
            {c.save}
          </Button>
        </Card>
      )}
      {(tab === 'reading' || tab === 'hearing') && (
        <div className="space-y-6">
          {test.parts
            .filter((p) => p.module === tab)
            .map((p) => (
              <section key={p.part} aria-label={p.title} className="space-y-3">
                <h2 lang="de" className="font-bold">
                  {p.title}
                </h2>
                <p lang="de" className="text-sm">
                  {p.instruction}
                </p>
                {p.context && (
                  <p lang="de" className="text-sm font-semibold">
                    {p.context}
                  </p>
                )}
                {p.example && (
                  <p
                    lang="de"
                    className="whitespace-pre-line rounded-xl border border-border p-3 text-sm"
                  >
                    <b>Beispiel</b>
                    {'\n'}
                    {p.example}
                  </p>
                )}
                {p.blocks.map((b) => (
                  <Block
                    key={b.id}
                    b={b}
                    c={c}
                    a={a}
                    editable={editable}
                    onAnswer={(id, value) => {
                      setA((current) =>
                        current &&
                        current.id === a.id &&
                        canEditB1(current, tab)
                          ? {
                              ...current,
                              answers: { ...current.answers, [id]: value },
                            }
                          : current,
                      );
                    }}
                    onPlayed={() => {
                      setA((current) =>
                        current &&
                        current.id === a.id &&
                        canEditB1(current, 'hearing')
                          ? {
                              ...current,
                              plays: {
                                ...current.plays,
                                [b.id]: (current.plays[b.id] ?? 0) + 1,
                              },
                            }
                          : current,
                      );
                    }}
                  />
                ))}
              </section>
            ))}
        </div>
      )}
      {tab === 'writing' && (
        <div className="space-y-5">
          {test.writing.map((w, i) => (
            <Card key={w.part} className="space-y-3">
              <h2 lang="de" className="font-bold">
                {w.title}
              </h2>
              <p lang="de">{w.situation}</p>
              <ul lang="de" className="list-disc pl-5">
                {w.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
              <label
                className="block text-sm font-semibold"
                htmlFor={`b1-writing-${i}`}
              >
                {c.draft} · {w.part}
              </label>
              <textarea
                id={`b1-writing-${i}`}
                value={a.writing[i]}
                disabled={!editable}
                onChange={(e) => {
                  if (canEditB1(a, 'writing')) {
                    const writing = [...a.writing] as B1Attempt['writing'];
                    writing[i] = e.target.value;
                    update({ writing });
                  }
                }}
                className="min-h-40 w-full rounded-xl border border-border bg-surface p-3"
              />
              <p className="text-xs text-muted">
                {count(a.writing[i])} {c.words} · {c.target} {w.words}
              </p>
              {(practice || a.submitted) && <Model c={c} text={w.model} />}
              {a.submitted && (
                <Ratings
                  c={c}
                  labels={c.writingCriteria}
                  values={a.writingRatings[i]}
                  onRate={(k, v) => {
                    const rs = a.writingRatings.map((r) => [...r]);
                    rs[i][k] = v;
                    update({ writingRatings: rs });
                  }}
                />
              )}
            </Card>
          ))}
        </div>
      )}
      {tab === 'speaking' && (
        <div className="space-y-4">
          <Card className="space-y-3">
            <h2 lang="de" className="font-bold">
              1 · Gemeinsam etwas planen
            </h2>
            <p lang="de">{test.speaking.plan}</p>
            <ul lang="de" className="list-disc pl-5">
              {test.speaking.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </Card>
          <Card className="space-y-3">
            <h2 lang="de" className="font-bold">
              2 · Ein Thema präsentieren
            </h2>
            <label htmlFor="b1-topic" className="block font-semibold">
              {c.topic}
            </label>
            <select
              id="b1-topic"
              value={a.topic}
              disabled={!editable}
              onChange={(e) => {
                if (canEditB1(a, 'speaking'))
                  update({ topic: Number(e.target.value) as 0 | 1 });
              }}
              className="w-full rounded-xl border border-border bg-surface p-3"
            >
              {test.speaking.topics.map((t, i) => (
                <option key={t} value={i}>
                  {String.fromCharCode(65 + i)} · {t}
                </option>
              ))}
            </select>
            <ol className="grid gap-2 sm:grid-cols-2">
              {c.slides.map((slide, i) => (
                <li
                  key={slide}
                  className="rounded-xl border border-border p-3 text-sm"
                >
                  <b>{i + 1}.</b> {slide}
                </li>
              ))}
            </ol>
            {(practice || a.submitted) && (
              <Model
                c={c}
                text={
                  a.topic === 0
                    ? test.speaking.model
                    : test.speaking.alternativeModel
                }
              />
            )}
          </Card>
          <Card className="space-y-3">
            <h2 lang="de" className="font-bold">
              3 · Rückmeldung und Fragen
            </h2>
            <p lang="de">{test.speaking.followUp}</p>
            <h3 className="font-semibold">{c.partner}</h3>
            <p lang="de" className="text-sm leading-relaxed">
              {test.speaking.partner}
            </p>
          </Card>
          {[0, 1, 2].map((i) => (
            <div key={i}>
              <label
                className="text-sm font-semibold"
                htmlFor={`b1-notes-${i}`}
              >
                {c.notes} · {i + 1}
              </label>
              <textarea
                id={`b1-notes-${i}`}
                value={a.notes[i]}
                disabled={!editable}
                onChange={(e) => {
                  if (canEditB1(a, 'speaking')) {
                    const notes = [...a.notes] as B1Attempt['notes'];
                    notes[i] = e.target.value;
                    update({ notes });
                  }
                }}
                className="mt-2 min-h-24 w-full rounded-xl border border-border bg-surface p-3"
              />
            </div>
          ))}
          {!preparing && (
            <Recorder
              c={c}
              onRecord={record}
              locked={a.submitted || !editable}
            />
          )}
          <p className="text-xs text-muted">{c.recordingNote}</p>
          {clips.map(
            (url, i) =>
              url && (
                <audio
                  key={url}
                  src={url}
                  controls
                  aria-label={`${c.record} · ${i + 1}`}
                  className="w-full"
                />
              ),
          )}
          {a.submitted && (
            <Ratings
              c={c}
              labels={c.speakingCriteria}
              values={a.speakingRatings}
              onRate={(i, v) => {
                const r = [...a.speakingRatings];
                r[i] = v;
                update({ speakingRatings: r });
              }}
            />
          )}
        </div>
      )}
      {!a.submitted && (
        <Button
          className="mt-5"
          onClick={() => {
            if (!window.confirm(c.confirm)) return;
            stopSpeaking();
            update({ submitted: true });
          }}
        >
          {c.submit}
        </Button>
      )}
      <Link
        to="/mistakes"
        className="mt-4 block text-sm font-semibold text-primary"
      >
        {c.review}
      </Link>
    </div>
  );
}
function Scores({
  scores,
  c,
  label,
}: {
  scores: ReturnType<typeof gradeB1>;
  c: B1Copy;
  label: (m: B1Module) => string;
}) {
  return (
    <ul className="space-y-1">
      {B1_MODULES.filter((m) => m in scores).map((m) => (
        <li key={m} className="flex flex-wrap justify-between gap-2 text-sm">
          <span>{label(m)}</span>
          <span
            className={
              scores[m] === null
                ? 'text-muted'
                : b1Passed(scores[m])
                  ? 'text-teal'
                  : 'text-danger'
            }
          >
            {scores[m] === null
              ? c.unassessed
              : `${scores[m]}/100 · ${b1Passed(scores[m]) ? c.passed : c.failed}`}
          </span>
        </li>
      ))}
    </ul>
  );
}
export function B1Photo({ cell, alt }: { cell: number; alt: string }) {
  const [failed, setFailed] = useState(false);
  if (failed)
    return (
      <p lang="de" className="text-sm text-muted">
        {alt}
      </p>
    );
  return (
    <figure className="mb-3">
      <div
        className="relative mx-auto max-w-xs overflow-hidden rounded-xl"
        style={{ aspectRatio: '5 / 4' }}
      >
        <img
          src="/images/goethe-b1/scenarios.webp"
          alt={alt}
          width={1254}
          height={1254}
          loading="lazy"
          onError={() => setFailed(true)}
          style={{
            width: '400%',
            maxWidth: 'none',
            height: 'auto',
            transform: `translate(-${(cell % 4) * 25}%, -${Math.floor(cell / 4) * 20}%)`,
          }}
        />
      </div>
    </figure>
  );
}
function Block({
  b,
  c,
  a,
  editable,
  onAnswer,
  onPlayed,
}: {
  b: B1Block;
  c: B1Copy;
  a: B1Attempt;
  editable: boolean;
  onAnswer: (id: string, v: number) => void;
  onPlayed: () => void;
}) {
  const [reveal, setReveal] = useState(false);
  const show = a.mode === 'practice' || a.submitted;
  return (
    <Card className="space-y-3">
      {b.photo && <B1Photo {...b.photo} />}
      {b.text && <A2Document part={{ text: b.text, document: b.document }} />}
      {b.audio && !a.submitted && (
        <PlayButton
          c={c}
          text={b.audio}
          left={b1PlaysLeft(a, b.id, b.plays ?? 1)}
          onPlayed={onPlayed}
          countOnStart
        />
      )}
      {b.audio && show && (
        <>
          <button
            type="button"
            onClick={() => setReveal(!reveal)}
            className="min-h-11 text-sm font-semibold text-primary"
          >
            {reveal ? c.hide : c.reveal}
          </button>
          {reveal && (
            <p
              lang="de"
              className="whitespace-pre-line rounded-xl bg-surface-2 p-3 text-sm leading-relaxed"
            >
              {transcript(b.audio ?? '')}
            </p>
          )}
        </>
      )}
      {b.questions.map((q) => (
        <fieldset
          key={q.id}
          className="space-y-2 rounded-xl border border-border p-3"
        >
          <legend lang="de" className="font-semibold">
            {q.number}. {q.prompt}
          </legend>
          <div className="flex flex-wrap gap-2">
            {q.options.map((option, i) => (
              <label
                key={i}
                className={cn(
                  'flex min-h-11 cursor-pointer items-center gap-2 rounded-xl border border-border p-2 text-sm',
                  a.answers[q.id] === i && 'border-primary bg-primary/10',
                )}
              >
                <input
                  type="radio"
                  name={q.id}
                  value={i}
                  checked={a.answers[q.id] === i}
                  disabled={!editable}
                  onChange={() => onAnswer(q.id, i)}
                />
                <span lang="de">
                  {q.options.length === 3 ? `${'abc'[i]}) ` : ''}
                  {option}
                </span>
              </label>
            ))}
          </div>
          {a.submitted && (
            <p lang="de" className="text-sm text-teal">
              {c.correct}: {q.options[q.answer]} · {q.explanation}
            </p>
          )}
        </fieldset>
      ))}
    </Card>
  );
}
/** Dialogues: one line per speaker in the transcript. */
function transcript(text: string) {
  const turns = dialogueTurns(text);
  return turns ? turns.map((t) => `${t.speaker}: ${t.text}`).join('\n') : text;
}

function Model({ c, text }: { c: B1Copy; text: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div>
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="min-h-11 text-sm font-semibold text-primary"
      >
        {open ? c.hideModel : c.model}
      </button>
      {open && (
        <p
          lang="de"
          className="whitespace-pre-line rounded-xl bg-surface-2 p-3 text-sm leading-relaxed"
        >
          {text}
        </p>
      )}
    </div>
  );
}
function Ratings({
  c,
  labels,
  values,
  onRate,
}: {
  c: B1Copy;
  labels: string[];
  values: (B1Rating | null)[];
  onRate: (i: number, v: B1Rating) => void;
}) {
  return (
    <fieldset className="space-y-3">
      <legend className="font-bold">{c.rate}</legend>
      {labels.map((label, i) => (
        <label key={label} className="block text-sm">
          {label}
          <select
            aria-label={label}
            value={values[i] ?? ''}
            onChange={(e) => onRate(i, Number(e.target.value) as B1Rating)}
            className="mt-1 block min-h-11 w-full rounded-xl border border-border bg-surface p-2"
          >
            <option value="" disabled>
              {c.unassessed}
            </option>
            {[0, 0.25, 0.5, 0.75, 1].map((v, k) => (
              <option key={v} value={v}>
                {c.bands[k]}
              </option>
            ))}
          </select>
        </label>
      ))}
    </fieldset>
  );
}
function Recorder({
  c,
  onRecord,
  locked,
}: {
  c: B1Copy;
  onRecord: (i: number, r: TimedResult) => void;
  /** Submitted or out of time: a running recording is finished and kept, no new one starts. */
  locked: boolean;
}) {
  const rec = useTimedRecording();
  const [part, setPart] = useState(0),
    busy = rec.status !== 'idle';
  const { stop, release } = rec;
  const finishing = useRef(false);
  useEffect(() => {
    if (!locked || finishing.current) return;
    finishing.current = true;
    // Keep the running answer first, then free the microphone.
    if (busy)
      void stop().then((r) => {
        onRecord(part, r);
        release();
      });
    else release();
  }, [locked, busy, stop, release, onRecord, part]);
  if (locked) return null;
  return (
    <Card className="space-y-2">
      <select
        aria-label={c.record}
        value={part}
        disabled={busy}
        onChange={(e) => setPart(Number(e.target.value))}
        className="min-h-11 w-full rounded-xl border border-border bg-surface p-2"
      >
        {[1, 2, 3].map((p, i) => (
          <option key={p} value={i}>
            {p} · {['Planen', 'Präsentieren', 'Rückmeldung'][i]}
          </option>
        ))}
      </select>
      <Button
        disabled={rec.status === 'calibrating'}
        onClick={async () => {
          if (busy) onRecord(part, await rec.stop());
          else
            await rec.start(
              part === 2 ? 120 : 180,
              (r) => onRecord(part, r),
              true,
            );
        }}
      >
        {rec.status === 'calibrating'
          ? c.preparing
          : busy
            ? c.finishRecord
            : c.record}
      </Button>
      {busy && <p role="status">{c.recording}</p>}
      {rec.micError && (
        <p role="alert" className="text-sm">
          {c.microphone}
        </p>
      )}
    </Card>
  );
}
