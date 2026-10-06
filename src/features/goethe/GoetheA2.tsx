import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Check, Headphones, Square, Volume2 } from 'lucide-react';
import { useLang, LOCALES } from '@/i18n';
import { useStore } from '@/store/useStore';
import { Button, Card } from '@/components/ui/primitives';
import { BackLink } from '@/components/ui/BackLink';
import { recordMistake } from '@/features/mistakes/mistakeSource';
import { useMusicPlayer } from '@/features/music/MusicPlayer';
import { stopSpeaking } from '@/lib/tts';
import { cn } from '@/lib/utils';
import { GOETHE_A2_TESTS, goetheA2Test, type A2Part, type A2Question } from '@/content/goetheA2';
import {
  createA2Attempt,
  finishA2,
  gradeA2,
  normalizeA2Progress,
  wordCount,
  wrongA2,
  type A2Attempt,
  type A2Rating,
} from '@/lib/goetheA2';
import { playGoethe } from './audio';
import { fill, GOETHE_A2_COPY, type GoetheA2Copy } from './copyA2';

type Tab = 0 | 1 | 2 | 3;
const SECTION_OF: Record<0 | 1, A2Part['section']> = { 0: 'reading', 1: 'hearing' };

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

  if (result) return <Result c={c} a={result} nf={nf} onAgain={() => setResult(undefined)} />;
  if (attempt) return <Exam c={c} a={attempt} set={setAttempt} onFinish={finish} onExit={() => setAttempt(undefined)} />;

  const best = progress.history.reduce((m, h) => Math.max(m, h.total), -1);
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
        return (
          <Card key={t.id} className="mt-4 space-y-3">
            <h2 className="font-bold">{fill(c.mock, { n: t.number })}</h2>
            {best >= 0 && <p className="text-sm font-semibold text-teal">{fill(c.best, { p: best })}</p>}
            {draft ? (
              <div className="flex flex-wrap gap-2">
                <Button onClick={() => setAttempt(draft)}>{c.resume}</Button>
                <Button
                  variant="secondary"
                  onClick={() => {
                    if (window.confirm(c.confirmRestart)) setAttempt(createA2Attempt(t.id));
                  }}
                >
                  {c.restart}
                </Button>
              </div>
            ) : (
              <Button onClick={() => setAttempt(createA2Attempt(t.id))}>{c.start}</Button>
            )}
          </Card>
        );
      })}
      {progress.history.length > 0 && (
        <Card className="mt-4">
          <h2 className="mb-2 font-bold">{c.last}</h2>
          <ul className="space-y-1 text-sm">
            {progress.history.map((h) => (
              <li key={h.id} className="flex justify-between gap-2">
                <span>{new Date(h.at).toLocaleDateString(LOCALES[lang])}</span>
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
  const [tab, setTab] = useState<Tab>(0);
  const unanswered = test.questions.filter((q) => a.answers[q.id] === undefined).length;
  const unrated = [...a.writingRatings, ...a.speakingRatings].filter((v) => v === null).length;
  const answer = (id: string, v: number) => set({ ...a, answers: { ...a.answers, [id]: v } });

  return (
    <div className="px-4 pb-8 pt-5">
      <button type="button" onClick={onExit} className="mb-3 inline-flex items-center gap-1 text-sm font-semibold text-muted">
        <ArrowLeft size={16} aria-hidden /> {c.back}
      </button>
      <h1 className="text-xl font-extrabold">{fill(c.mock, { n: test.number })} · Goethe A2</h1>
      <div role="tablist" className="mt-3 grid grid-cols-4 gap-1 rounded-2xl bg-surface-2 p-1 text-xs font-bold">
        {c.sections.map((s, i) => (
          <button
            key={s}
            type="button"
            role="tab"
            aria-selected={tab === i}
            onClick={() => {
              stopSpeaking();
              setTab(i as Tab);
            }}
            className={cn('min-h-[44px] rounded-xl px-1', tab === i ? 'bg-primary text-white' : 'text-muted')}
          >
            {s.split(' · ')[0]}
          </button>
        ))}
      </div>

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
                    onChange={(e) => {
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
                <Model c={c} text={w.model} />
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

      {tab === 3 && (
        <div className="mt-4 space-y-5">
          <p className="text-sm text-muted">{c.speakHint}</p>
          {test.speaking.map((s, i) => (
            <Card key={s.part} className="space-y-3">
              <h2 className="font-bold">{s.title}</h2>
              <p lang="de" className="text-sm">{s.instruction}</p>
              <ul lang="de" className="flex flex-wrap gap-2">
                {s.card.map((k) => (
                  <li key={k} className="rounded-xl border border-border bg-surface-2 px-3 py-2 text-sm font-semibold">{k}</li>
                ))}
              </ul>
              <Model c={c} text={s.model} />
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
          ))}
        </div>
      )}

      <Card className="mt-6">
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
      </Card>
    </div>
  );
}

function PartView({
  c,
  part,
  questions,
  answers,
  onAnswer,
}: {
  c: GoetheA2Copy;
  part: A2Part;
  questions: A2Question[];
  answers: Record<string, number>;
  onAnswer: (id: string, v: number) => void;
}) {
  const [showText, setShowText] = useState(false);
  const hearing = part.section === 'hearing';
  return (
    <section aria-label={part.title} className="space-y-3">
      <Card className="space-y-2">
        <h2 className="font-bold">{part.title}</h2>
        <p lang="de" className="text-sm">{part.instruction}</p>
        {hearing && <p className="text-xs text-muted">{fill(c.playsReal, { n: part.plays })}</p>}
        {part.text && <p lang="de" className="whitespace-pre-line rounded-xl bg-surface-2 p-3 text-sm leading-relaxed">{part.text}</p>}
        {part.audio && (
          <div className="flex flex-wrap items-center gap-2">
            <PlayButton c={c} text={part.audio} />
            <button type="button" className="text-xs font-semibold text-primary underline" onClick={() => setShowText((v) => !v)}>
              {showText ? c.hideText : c.showText}
            </button>
          </div>
        )}
        {part.audio && showText && <p lang="de" className="rounded-xl bg-surface-2 p-3 text-sm">{part.audio}</p>}
      </Card>
      {questions.map((q) => (
        <QuestionView key={q.id} c={c} q={q} value={answers[q.id]} onAnswer={(v) => onAnswer(q.id, v)} />
      ))}
    </section>
  );
}

function QuestionView({ c, q, value, onAnswer }: { c: GoetheA2Copy; q: A2Question; value?: number; onAnswer: (v: number) => void }) {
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
          <PlayButton c={c} text={q.audio} />
          <button type="button" className="text-xs font-semibold text-primary underline" onClick={() => setShowText((v) => !v)}>
            {showText ? c.hideText : c.showText}
          </button>
        </div>
      )}
      {q.audio && showText && <p lang="de" className="rounded-xl bg-surface-2 p-3 text-sm">{q.audio}</p>}
      <div className={cn(compact ? 'flex flex-wrap gap-2' : 'grid gap-2')}>
        {q.options.map((o, i) => (
          <label
            key={o}
            className={cn(
              'flex min-h-[44px] cursor-pointer items-center gap-2 rounded-xl border px-3 py-2 text-sm',
              value === i ? 'border-primary bg-primary/10 font-semibold' : 'border-border',
            )}
          >
            <input type="radio" name={q.id} className="accent-[rgb(var(--primary))]" checked={value === i} onChange={() => onAnswer(i)} />
            <span lang="de">{compact ? o : `${'abcdefghi'[i]}) ${o.replace(/^[a-i]\) /, '')}`}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

function PlayButton({ c, text }: { c: GoetheA2Copy; text: string }) {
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
    </Button>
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

function Result({ c, a, nf, onAgain }: { c: GoetheA2Copy; a: A2Attempt; nf: (n: number) => string; onAgain: () => void }) {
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
              <span>{s}</span>
              <span className="font-semibold">{nf(g.points[i])} / 25</span>
            </li>
          ))}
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
