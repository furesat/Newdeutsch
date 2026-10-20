import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Check, Headphones, Mic, Square, Volume2 } from 'lucide-react';
import { useLang, LOCALES } from '@/i18n';
import { useStore } from '@/store/useStore';
import { Button, Card } from '@/components/ui/primitives';
import { BackLink } from '@/components/ui/BackLink';
import { recordMistake } from '@/features/mistakes/mistakeSource';
import { useMusicPlayer } from '@/features/music/MusicPlayer';
import { stopSpeaking } from '@/lib/tts';
import { A2Document, A2Pictures } from './A2Documents';
import { cn } from '@/lib/utils';
import { GOETHE_A2_TESTS, goetheA2Test, type A2Part, type A2Question } from '@/content/goetheA2';
import {
  advanceA2,
  canEditA2,
  countPlayA2,
  createA2Attempt,
  createA2Exam,
  nextA2Section,
  playsLeftA2,
  finishA2,
  gradeA2,
  normalizeA2Progress,
  wordCount,
  wrongA2,
  type A2Attempt,
  type A2Rating,
  type A2SectionIndex,
} from '@/lib/goetheA2';
import { useTimedRecording, type TimedResult } from '@/features/speaking/useTimedRecording';
import { AiFeedback } from '@/features/speaking/AiFeedback';
import type { FeedbackTask } from '@/lib/labFeedback';
import { playGoethe } from './audio';
import { fill, GOETHE_A2_COPY, type GoetheA2Copy } from './copyA2';

type Tab = 0 | 1 | 2 | 3;
const SECTION_OF: Record<0 | 1, A2Part['section']> = { 0: 'reading', 1: 'hearing' };
const clock = (ms: number) => {
  const s = Math.max(0, Math.ceil(ms / 1000));
  return `${Math.floor(s / 60).toString().padStart(2, '0')}:${(s % 60).toString().padStart(2, '0')}`;
};

/** Everything a section view needs to know about locks and audio limits. */
interface ViewRules {
  locked: boolean;
  /** Transcripts and models stay hidden while a timed section is running. */
  reveal: boolean;
  playsLeft: (clipId: string, limit: number) => number;
  onPlayed: (clipId: string) => void;
}

export default function GoetheA2({ profileId }: { profileId: string }) {
  const lang = useLang();
  const c = GOETHE_A2_COPY[lang];
  const nf = (n: number) => n.toLocaleString(LOCALES[lang], { maximumFractionDigits: 1 });
  const saved = useStore((s) => s.progress.goetheA2);
  const save = useStore((s) => s.saveGoetheA2);
  const progress = normalizeA2Progress(saved);
  const [attempt, setAttempt] = useState<A2Attempt | undefined>();
  const [result, setResult] = useState<A2Attempt | undefined>();

  // Autosave the open attempt (profile-scoped; the store ignores writes for another profile).
  useEffect(() => {
    if (!attempt) return;
    const p = normalizeA2Progress(useStore.getState().progress.goetheA2);
    save(profileId, { ...p, draft: attempt });
  }, [attempt, profileId, save]);

  useEffect(() => () => stopSpeaking(), []);

  const finish = (a: A2Attempt) => {
    const done = { ...a, finished: true };
    const p = normalizeA2Progress(useStore.getState().progress.goetheA2);
    save(profileId, finishA2(p, done));
    useStore.getState().markActiveToday();
    const test = goetheA2Test(done.testId);
    for (const q of wrongA2(done)) {
      const part = test.parts.find((p) => p.section === q.section && p.part === q.part);
      const listening = q.section === 'hearing';
      recordMistake({
        source: 'exam',
        ref: done.id,
        label: `Goethe A2 · ${listening ? 'Hören' : 'Lesen'} ${q.number}`,
        audioText: q.audio ?? (listening ? part?.audio : undefined),
        item: {
          kind: 'mc',
          promptMd: !listening && part?.text ? `${part.text}\n\n**${q.prompt}**` : q.prompt,
          options: q.options,
          correctIndex: q.answer,
          explanation: q.explanation,
        },
      });
    }
    stopSpeaking();
    setAttempt(undefined);
    setResult(done);
    window.scrollTo?.({ top: 0 });
  };

  if (result) return <A2Result c={c} a={result} nf={nf} onAgain={() => setResult(undefined)} />;
  if (attempt) return <Exam c={c} a={attempt} set={setAttempt} onFinish={finish} onExit={() => setAttempt(undefined)} />;

  return (
    <div className="px-4 pb-8 pt-5">
      <BackLink to="/exam" className="mb-3 inline-flex items-center gap-1 text-sm font-semibold text-muted">
        <ArrowLeft size={16} aria-hidden /> {c.back}
      </BackLink>
      <h1 className="text-2xl font-extrabold">{c.title}</h1>
      <p className="text-sm text-muted">{c.subtitle}</p>
      <Card className="mt-4 border-warn/40 bg-warn/10 text-sm">{c.independent}</Card>
      <Card className="mt-4">
        <h2 className="mb-2 font-bold">{c.structure}</h2>
        <ul className="space-y-1.5 text-sm">
          {c.sections.map((s, i) => (
            <li key={s} className="flex flex-wrap justify-between gap-x-3">
              <span className="font-semibold">{s}</span>
              <span className="text-muted">{c.durations[i]}</span>
            </li>
          ))}
        </ul>
        <p className="mt-3 text-sm text-muted">{c.rules}</p>
        <p className="mt-2 text-xs text-muted">{c.estimate}</p>
      </Card>
      {GOETHE_A2_TESTS.map((t) => {
        const draft = progress.draft?.testId === t.id ? progress.draft : undefined;
        // Only one open attempt is kept: starting any test replaces the current draft.
        const replaces = !!progress.draft;
        const best = progress.history.filter((h) => h.testId === t.id).reduce((m, h) => Math.max(m, h.total), -1);
        return (
          <Card key={t.id} className="mt-4 space-y-3" role="group" aria-labelledby={`a2-mock-${t.id}`}>
            <h2 id={`a2-mock-${t.id}`} className="font-bold">{fill(c.mock, { n: t.number })}</h2>
            {best >= 0 && <p className="text-sm font-semibold text-teal">{fill(c.best, { p: best })}</p>}
            <p className="text-sm text-muted">{c.examNote}</p>
            <div className="flex flex-wrap gap-2">
              {draft && (
                <Button onClick={() => setAttempt(advanceA2(draft))}>
                  {c.resume} · {draft.mode === 'exam' ? c.modeExam : c.modePractice}
                </Button>
              )}
              <Button
                variant={draft ? 'secondary' : 'primary'}
                onClick={() => {
                  if (!replaces || window.confirm(c.confirmRestart)) setAttempt(createA2Attempt(t.id));
                }}
              >
                {c.start}
              </Button>
              <Button
                variant="secondary"
                onClick={() => {
                  if (!replaces || window.confirm(c.confirmRestart)) setAttempt(createA2Exam(t.id));
                }}
              >
                {c.startExam}
              </Button>
            </div>
          </Card>
        );
      })}
      {progress.history.length > 0 && (
        <Card className="mt-4">
          <h2 className="mb-2 font-bold">{c.last}</h2>
          <ul className="space-y-1 text-sm">
            {progress.history.map((h) => (
              <li key={h.id} className="flex justify-between gap-2">
                <span>
                  {fill(c.mock, { n: goetheA2Test(h.testId).number })} · {new Date(h.at).toLocaleDateString(LOCALES[lang])}
                </span>
                <span className={cn('font-semibold', h.passed ? 'text-teal' : 'text-danger')}>
                  {h.total}/100 · {h.passed ? c.passed : c.failed}
                </span>
              </li>
            ))}
          </ul>
        </Card>
      )}
    </div>
  );
}

function Exam({
  c,
  a,
  set,
  onFinish,
  onExit,
}: {
  c: GoetheA2Copy;
  a: A2Attempt;
  set: (a: A2Attempt) => void;
  onFinish: (a: A2Attempt) => void;
  onExit: () => void;
}) {
  const test = goetheA2Test(a.testId);
  const exam = a.mode === 'exam';
  // Own recordings live only in this open page (object URLs), never in the draft or a backup.
  const [clips, setClips] = useState<Record<number, Clip>>({});
  const clipUrls = useRef(new Set<string>());
  useEffect(() => {
    const urls = clipUrls.current;
    return () => {
      urls.forEach((url) => URL.revokeObjectURL(url));
      urls.clear();
    };
  }, []);
  const saveClip = (r: TimedResult, i: number) => {
    const blob = r.blob;
    if (!blob) return;
    const url = URL.createObjectURL(blob);
    clipUrls.current.add(url);
    setClips((prev) => {
      if (prev[i]) {
        URL.revokeObjectURL(prev[i].url);
        clipUrls.current.delete(prev[i].url);
      }
      return { ...prev, [i]: { url, blob } };
    });
  };
  const [tab, setTab] = useState<Tab>(exam ? (a.section ?? 0) : 0);
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    if (!exam) return;
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, [exam]);
  // Deadline passed (also after a reload) → lock the section and move on.
  useEffect(() => {
    if (!exam) return;
    const next = advanceA2(a, now);
    if (next !== a) {
      stopSpeaking();
      set(next);
      setTab(next.section ?? 3);
    }
  }, [exam, a, now, set]);
  const editable = canEditA2(a, tab as A2SectionIndex, now);
  const rules: ViewRules = {
    locked: !editable,
    reveal: !exam || tab < (a.section ?? 0),
    playsLeft: (id, limit) => (exam && tab !== a.section ? 0 : playsLeftA2(a, id, limit)),
    onPlayed: (id) => {
      if (exam) set(countPlayA2(a, id));
    },
  };
  const submitSection = () => {
    if (!window.confirm(c.confirmSubmitSection)) return;
    stopSpeaking();
    const next = nextA2Section(a, Date.now());
    set(next);
    setTab(next.section ?? 3);
    window.scrollTo?.({ top: 0 });
  };
  const unanswered = test.questions.filter((q) => a.answers[q.id] === undefined).length;
  const unrated = [...a.writingRatings, ...a.speakingRatings].filter((v) => v === null).length;
  const answer = (id: string, v: number) => {
    if (editable) set({ ...a, answers: { ...a.answers, [id]: v } });
  };

  return (
    <div className="px-4 pb-8 pt-5">
      <button type="button" onClick={onExit} className="mb-3 inline-flex items-center gap-1 text-sm font-semibold text-muted">
        <ArrowLeft size={16} aria-hidden /> {c.back}
      </button>
      <h1 className="text-xl font-extrabold">{fill(c.mock, { n: test.number })} · Goethe A2</h1>
      <p className="text-sm text-muted">{exam ? c.modeExam : c.modePractice}</p>
      {exam && a.section !== undefined && a.section < 3 && a.sectionEndsAt !== undefined && (
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-primary/40 bg-primary/10 px-4 py-3">
          <p className="font-bold" role="timer" aria-live="off">
            {c.sections[a.section].split(' · ')[0]} · {fill(c.timeLeft, { t: clock(a.sectionEndsAt - now) })}
          </p>
          <Button size="sm" onClick={submitSection}>{c.submitSection}</Button>
        </div>
      )}
      <div role="tablist" className="mt-3 grid grid-cols-4 gap-1 rounded-2xl bg-surface-2 p-1 text-xs font-bold">
        {c.sections.map((s, i) => (
          <button
            key={s}
            type="button"
            role="tab"
            aria-selected={tab === i}
            disabled={exam && i > (a.section ?? 0)}
            onClick={() => {
              stopSpeaking();
              setTab(i as Tab);
            }}
            className={cn('min-h-[44px] rounded-xl px-1 disabled:opacity-40', tab === i ? 'bg-primary text-white' : 'text-muted')}
          >
            {s.split(' · ')[0]}
          </button>
        ))}
      </div>

      {exam && !editable && tab !== 3 && <p className="mt-3 text-sm font-semibold text-muted">{c.locked}</p>}
      {(tab === 0 || tab === 1) && (
        <div className="mt-4 space-y-5">
          <p className="text-xs text-muted">
            {fill(c.answered, {
              a: test.questions.filter((q) => q.section === SECTION_OF[tab] && a.answers[q.id] !== undefined).length,
              b: test.questions.filter((q) => q.section === SECTION_OF[tab]).length,
            })}
          </p>
          {test.parts
            .filter((p) => p.section === SECTION_OF[tab])
            .map((p) => (
              <PartView
                key={`${p.section}-${p.part}`}
                c={c}
                part={p}
                questions={test.questions.filter((q) => q.section === p.section && q.part === p.part)}
                answers={a.answers}
                onAnswer={answer}
                rules={rules}
              />
            ))}
        </div>
      )}

      {tab === 2 && (
        <div className="mt-4 space-y-5">
          {test.writing.map((w, t) => {
            const n = wordCount(a.writing[t]);
            return (
              <Card key={w.part} className="space-y-3">
                <h2 className="font-bold">Schreiben Teil {w.part}</h2>
                <p lang="de" className="text-sm">{w.situation}</p>
                <div>
                  <p className="text-xs font-semibold text-muted">{c.points}</p>
                  <ul lang="de" className="ml-5 list-disc text-sm">
                    {w.points.map((pt) => <li key={pt}>{pt}</li>)}
                  </ul>
                </div>
                <label className="block">
                  <span className="sr-only">Schreiben Teil {w.part}</span>
                  <textarea
                    lang="de"
                    value={a.writing[t]}
                    readOnly={!editable}
                    onChange={(e) => {
                      if (!editable) return;
                      const writing = [...a.writing] as [string, string];
                      writing[t] = e.target.value;
                      set({ ...a, writing });
                    }}
                    rows={5}
                    placeholder={c.writePlaceholder}
                    className="w-full rounded-xl border border-border bg-surface p-3 text-base"
                  />
                </label>
                <p className={cn('text-xs', n >= w.words[0] && n <= w.words[1] + 10 ? 'text-teal' : 'text-muted')}>
                  {fill(c.words, { n })} · {fill(c.wordsTarget, { a: w.words[0], b: w.words[1] })}
                </p>
                {rules.reveal && <Model c={c} text={w.model} />}
                {rules.reveal && a.writing[t].trim() && (
                  <AiCheck c={c}>
                    <AiFeedback
                      transcript={a.writing[t]}
                      task={a2Task(`Schreiben Teil ${w.part} (${w.register}): ${w.situation}`, w.points)}
                    />
                  </AiCheck>
                )}
                <fieldset className="space-y-2">
                  <legend className="text-sm font-bold">{c.rateTitle}</legend>
                  {[0, 1, 2, 3].map((k) => (
                    <RateRow
                      key={k}
                      c={c}
                      label={k < 3 ? `${fill(c.ratePoint, { n: k + 1 })}: ${w.points[k]}` : c.rateLang}
                      value={a.writingRatings[t * 4 + k]}
                      onChange={(v) => {
                        const writingRatings = [...a.writingRatings];
                        writingRatings[t * 4 + k] = v;
                        set({ ...a, writingRatings });
                      }}
                    />
                  ))}
                </fieldset>
              </Card>
            );
          })}
        </div>
      )}

      {tab === 3 && <SpeakingTab c={c} a={a} set={set} exam={exam} clips={clips} saveClip={saveClip} />}

      {exam && a.section !== undefined && a.section < 3 && tab === a.section && (
        <div className="mt-6 flex justify-end">
          <Button onClick={submitSection}>{c.submitSection}</Button>
        </div>
      )}
      {(!exam || a.section === 3) && <Card className="mt-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-muted">
            {fill(c.unanswered, { n: unanswered })} · {fill(c.unrated, { n: unrated })}
          </p>
          <Button
            onClick={() => {
              if (unanswered + unrated === 0 || window.confirm(c.confirmFinish)) onFinish(a);
            }}
          >
            <Check size={18} aria-hidden /> {c.finish}
          </Button>
        </div>
      </Card>}
    </div>
  );
}

function PartView({
  c,
  part,
  questions,
  answers,
  onAnswer,
  rules,
}: {
  c: GoetheA2Copy;
  part: A2Part;
  questions: A2Question[];
  answers: Record<string, number>;
  onAnswer: (id: string, v: number) => void;
  rules: ViewRules;
}) {
  const clipId = `part-${part.section}-${part.part}`;
  const [showText, setShowText] = useState(false);
  const hearing = part.section === 'hearing';
  return (
    <section aria-label={part.title} className="space-y-3">
      <Card className="space-y-2">
        <h2 className="font-bold">{part.title}</h2>
        <p lang="de" className="text-sm">{part.instruction}</p>
        {hearing && <p className="text-xs text-muted">{fill(c.playsReal, { n: part.plays })}</p>}
        {part.text && <A2Document part={part} />}
        {part.pictures && <A2Pictures pictures={part.pictures} />}
        {part.audio && (
          <div className="flex flex-wrap items-center gap-2">
            <PlayButton c={c} text={part.audio} left={rules.playsLeft(clipId, part.plays)} onPlayed={() => rules.onPlayed(clipId)} />
            {rules.reveal && (
              <button type="button" className="text-xs font-semibold text-primary underline" onClick={() => setShowText((v) => !v)}>
                {showText ? c.hideText : c.showText}
              </button>
            )}
          </div>
        )}
        {part.audio && showText && rules.reveal && <p lang="de" className="rounded-xl bg-surface-2 p-3 text-sm">{part.audio}</p>}
      </Card>
      {questions.map((q) => (
        <QuestionView key={q.id} c={c} q={q} value={answers[q.id]} onAnswer={(v) => onAnswer(q.id, v)} rules={rules} limit={part.plays} />
      ))}
    </section>
  );
}

function QuestionView({
  c,
  q,
  value,
  onAnswer,
  rules,
  limit,
}: {
  c: GoetheA2Copy;
  q: A2Question;
  value?: number;
  onAnswer: (v: number) => void;
  rules: ViewRules;
  limit: number;
}) {
  const [showText, setShowText] = useState(false);
  const compact = q.options.every((o) => o.length <= 2);
  return (
    <fieldset className="card space-y-2 p-4">
      <legend className="sr-only">{`${q.number}. ${q.prompt}`}</legend>
      <p lang="de" className="font-semibold">
        <span className="mr-1 text-primary">{q.number}.</span> {q.prompt}
      </p>
      {q.audio && (
        <div className="flex flex-wrap items-center gap-2">
          <PlayButton c={c} text={q.audio} left={rules.playsLeft(q.id, limit)} onPlayed={() => rules.onPlayed(q.id)} />
          {rules.reveal && (
            <button type="button" className="text-xs font-semibold text-primary underline" onClick={() => setShowText((v) => !v)}>
              {showText ? c.hideText : c.showText}
            </button>
          )}
        </div>
      )}
      {q.audio && showText && rules.reveal && <p lang="de" className="rounded-xl bg-surface-2 p-3 text-sm">{q.audio}</p>}
      <div className={cn(compact ? 'flex flex-wrap gap-2' : 'grid gap-2')}>
        {q.options.map((o, i) => (
          <label
            key={o}
            className={cn(
              'flex min-h-[44px] cursor-pointer items-center gap-2 rounded-xl border px-3 py-2 text-sm',
              value === i ? 'border-primary bg-primary/10 font-semibold' : 'border-border',
            )}
          >
            <input type="radio" name={q.id} className="accent-[rgb(var(--primary))]" checked={value === i} disabled={rules.locked} onChange={() => onAnswer(i)} />
            <span lang="de">{compact ? o : `${'abcdefghi'[i]}) ${o.replace(/^[a-i]\) /, '')}`}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

function PlayButton({ c, text, left = Infinity, onPlayed }: { c: GoetheA2Copy; text: string; left?: number; onPlayed?: () => void }) {
  const useAzure = useStore((s) => s.settings.useAzureVoice);
  const music = useMusicPlayer();
  const [playing, setPlaying] = useState(false);
  const ctrl = useRef<AbortController | null>(null);
  useEffect(() => () => ctrl.current?.abort(), []);
  return (
    <Button
      size="sm"
      variant="secondary"
      aria-pressed={playing}
      disabled={!playing && left <= 0}
      onClick={async () => {
        if (playing) {
          ctrl.current?.abort();
          stopSpeaking();
          setPlaying(false);
          return;
        }
        music.controls.pause();
        ctrl.current?.abort();
        const next = new AbortController();
        ctrl.current = next;
        setPlaying(true);
        onPlayed?.();
        try {
          await playGoethe(text, useAzure, next.signal);
        } catch {
          // aborted or unavailable — the text toggle stays as fallback
        } finally {
          if (ctrl.current === next) setPlaying(false);
        }
      }}
    >
      {playing ? <Square size={16} aria-hidden /> : <Volume2 size={16} aria-hidden />} {playing ? c.stop : c.play}
      {Number.isFinite(left) && !playing && <span className="text-xs font-normal">({fill(c.playsLeft, { n: left })})</span>}
    </Button>
  );
}

type Clip = { url: string; blob: Blob };

/** Existing Lab feedback in exam context: A2 level, du/Sie as the task says (see labFeedback a2). */
function a2Task(title: string, points: string[]): FeedbackTask {
  return { kind: 'explain', context: 'a2', title: title.slice(0, 200), points: points.slice(0, 10) };
}

/** Labelled wrapper: AI feedback is an estimate, never part of the score. AiFeedback hides itself when AI is off/unconfigured. */
function AiCheck({ c, children }: { c: GoetheA2Copy; children: ReactNode }) {
  return (
    <div className="space-y-1">
      {children}
      {/* only:hidden → no note when AiFeedback rendered nothing (AI off or not configured). */}
      <p className="text-[11px] text-muted only:hidden">{c.aiNote}</p>
    </div>
  );
}

function SpeakingTab({
  c,
  a,
  set,
  exam,
  clips,
  saveClip,
}: {
  c: GoetheA2Copy;
  a: A2Attempt;
  set: (a: A2Attempt) => void;
  exam: boolean;
  clips: Record<number, Clip>;
  saveClip: (r: TimedResult, i: number) => void;
}) {
  const test = goetheA2Test(a.testId);
  // One microphone for the whole tab: only one part can be recorded at a time; leaving the tab releases it.
  const rec = useTimedRecording();
  const [active, setActive] = useState<number | null>(null);
  const recording = rec.status !== 'idle';
  const toggle = async (i: number) => {
    if (recording) {
      const part = active;
      const r = await rec.stop();
      setActive(null);
      if (part !== null) saveClip(r, part);
      return;
    }
    stopSpeaking();
    setActive(i);
    void rec.start(180, (r) => {
      setActive(null);
      saveClip(r, i);
    });
  };
  return (
    <div className="mt-4 space-y-5">
      <p className="text-sm text-muted">{c.speakHint}</p>
      <p className="text-xs text-muted">{c.recordNote}</p>
      {rec.micError && (
        <p role="alert" className="text-sm text-muted">
          {c.micError}
        </p>
      )}
      {test.speaking.map((s, i) => {
        const mine = active === i && recording;
        return (
          <Card key={s.part} className="space-y-3">
            <h2 className="font-bold">{s.title}</h2>
            <p lang="de" className="text-sm">{s.instruction}</p>
            <ul lang="de" className="flex flex-wrap gap-2">
              {s.card.map((k) => (
                <li key={k} className="rounded-xl border border-border bg-surface-2 px-3 py-2 text-sm font-semibold">{k}</li>
              ))}
            </ul>
            <div className="flex flex-wrap items-center gap-3">
              <Button
                variant="secondary"
                disabled={rec.status === 'calibrating' || (recording && !mine)}
                onClick={() => void toggle(i)}
              >
                {mine ? <Square size={16} aria-hidden /> : <Mic size={16} aria-hidden />}
                {active === i && rec.status === 'calibrating' ? c.calibrating : mine ? c.stopRecord : c.record}
              </Button>
              {mine && rec.status === 'recording' && (
                <span role="status" className="text-sm font-semibold text-danger">
                  ● {c.recording}
                </span>
              )}
            </div>
            {clips[i] && <audio controls src={clips[i].url} className="w-full" aria-label={fill(c.myRecording, { n: s.part })} />}
            {clips[i] && !recording && (
              <AiCheck c={c}>
                <AiFeedback key={clips[i].url} blob={clips[i].blob} task={a2Task(`${s.title}: ${s.instruction}`, s.card)} />
              </AiCheck>
            )}
            {(!exam || a.speakingRatings[i] !== null) && <Model c={c} text={s.model} />}
            <RateRow
              c={c}
              label={c.ratePart}
              value={a.speakingRatings[i]}
              onChange={(v) => {
                const speakingRatings = [...a.speakingRatings];
                speakingRatings[i] = v;
                set({ ...a, speakingRatings });
              }}
            />
          </Card>
        );
      })}
    </div>
  );
}

function Model({ c, text }: { c: GoetheA2Copy; text: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div>
      <button type="button" className="text-sm font-semibold text-primary underline" aria-expanded={open} onClick={() => setOpen((v) => !v)}>
        {open ? c.hideModel : c.model}
      </button>
      {open && <p lang="de" className="mt-2 rounded-xl bg-surface-2 p-3 text-sm">{text}</p>}
    </div>
  );
}

function RateRow({ c, label, value, onChange }: { c: GoetheA2Copy; label: string; value: A2Rating | null; onChange: (v: A2Rating) => void }) {
  const opts: [A2Rating, string][] = [[1, c.full], [0.5, c.half], [0, c.none]];
  return (
    <div className="space-y-1">
      <p className="text-sm">{label}</p>
      <div className="flex gap-2" role="group" aria-label={label}>
        {opts.map(([v, l]) => (
          <button
            key={l}
            type="button"
            aria-pressed={value === v}
            onClick={() => onChange(v)}
            className={cn('min-h-[40px] flex-1 rounded-xl border px-2 text-sm font-semibold', value === v ? 'border-primary bg-primary text-white' : 'border-border')}
          >
            {l}
          </button>
        ))}
      </div>
    </div>
  );
}

export function A2Result({ c, a, nf, onAgain }: { c: GoetheA2Copy; a: A2Attempt; nf: (n: number) => string; onAgain: () => void }) {
  const g = gradeA2(a);
  const wrong = wrongA2(a);
  const test = goetheA2Test(a.testId);
  return (
    <div className="px-4 pb-8 pt-5">
      <h1 className="text-2xl font-extrabold">{c.result}</h1>
      <Card className={cn('mt-4 text-center', g.passed ? 'border-teal/50 bg-teal/10' : 'border-danger/40 bg-danger/10')}>
        <p className="text-4xl font-extrabold">{g.total}<span className="text-lg text-muted">/100</span></p>
        <p className={cn('mt-1 font-bold', g.passed ? 'text-teal' : 'text-danger')}>{g.passed ? c.passed : c.failed}</p>
      </Card>
      <Card className="mt-4">
        <ul className="space-y-1.5 text-sm">
          {c.sections.map((s, i) => (
            <li key={s} className="flex justify-between gap-2">
              <span>
                {s} <span className={cn('ml-1 rounded-full px-1.5 py-0.5 text-[10px] font-semibold', i < 2 ? 'bg-teal/15 text-teal' : 'bg-warn/15 text-warn')}>{i < 2 ? c.autoTag : c.selfTag}</span>
              </span>
              <span className="font-semibold">{nf(g.points[i])} / 25</span>
            </li>
          ))}
          <li className="flex justify-between gap-2 border-t border-border pt-1.5">
            <span>{c.objectiveSum}</span>
            <span className="font-semibold">{nf(g.points[0] + g.points[1])} / 50</span>
          </li>
          <li className="flex justify-between gap-2 border-t border-border pt-1.5">
            <span>{c.writtenSum}</span>
            <span className={cn('font-semibold', g.written >= 45 ? 'text-teal' : 'text-danger')}>{nf(g.written)} / 75</span>
          </li>
        </ul>
        <p className="mt-3 text-xs text-muted">{c.ruleWritten} · {c.ruleOral}</p>
        <p className="mt-1 text-xs text-muted">{c.estimate}</p>
      </Card>
      {wrong.length > 0 && (
        <Card className="mt-4 space-y-3">
          <h2 className="flex items-center gap-2 font-bold"><Headphones size={18} aria-hidden /> {c.review}</h2>
          <ul className="space-y-3 text-sm">
            {wrong.map((q) => (
              <li key={q.id} lang="de">
                <p className="font-semibold">{q.section === 'hearing' ? 'Hören' : 'Lesen'} {q.number}: {q.prompt}</p>
                <p className="text-teal">{c.correct}: {q.options[q.answer]}</p>
                <p className="text-muted">{q.explanation}</p>
              </li>
            ))}
          </ul>
          <p className="text-sm">{fill(c.toMistakes, { n: wrong.length })}</p>
          <Link to="/mistakes" className="text-sm font-semibold text-primary underline">{c.openMistakes}</Link>
        </Card>
      )}
      <div className="mt-5 flex gap-2">
        <Button onClick={onAgain}>{c.again}</Button>
        <span className="sr-only">{test.id}</span>
      </div>
    </div>
  );
}

