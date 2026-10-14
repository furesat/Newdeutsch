// Academy sub-pages: conversation list/case, Fachwortschatz review, Windows 365 lab, exam simulation.
import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Check, ChevronRight, ImagePlus, Sparkles, TriangleAlert, X } from 'lucide-react';
import { Button, Card, EmptyState } from '@/components/ui/primitives';
import { SpeakButton } from '@/components/ui/SpeakButton';
import { blobToBase64, isAiDisabled } from '@/lib/labAi';
import { cn } from '@/lib/utils';
import type { SrsRating } from '@/lib/srs';
import { checkLab, dueKeys, followUpOk, mastery, orderQuestions, rateCard, recordAnswer, recordLab } from '@/academy/engine';
import { requestLabReview, type AcademyError } from '@/academy/client';
import type { LabReview } from '@/academy/ai';
import type { AcademyTerm, TestQuestion } from '@/academy/types';
import { useAcademy } from './AcademyContext';
import { useAcademyText } from './copy';
import { AcademyHeader, ErrorNote, QuestionView, topicLabel } from './parts';
import { Simulator } from './Simulator';

// ── Kundengespräche ─────────────────────────────────────────────────
export function ScenarioList() {
  const tx = useAcademyText();
  const { catalog, progress } = useAcademy();
  return (
    <div className="pb-8">
      <AcademyHeader title={tx('conversations')} subtitle={tx('scenarioList')} />
      <ul className="space-y-2 px-4">
        {catalog.scenarios.map((s) => {
          const best = progress.scenarios[s.id];
          return (
            <li key={s.id}>
              <Link to={`/akademie/gespraeche/${s.id}`} className="card flex items-center gap-3 p-3">
                <span className="min-w-0 flex-1">
                  <span className="block font-semibold" lang="de">{s.title}</span>
                  <span className="block text-xs text-muted">
                    {s.customer.name} · {s.customer.role}
                    {best && ` · ${tx('bestTech', { n: best.bestTech })} · ${tx('bestLang', { n: best.bestLang })}`}
                  </span>
                </span>
                <ChevronRight size={16} className="text-muted" aria-hidden />
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export function ScenarioPage() {
  const { id } = useParams();
  const tx = useAcademyText();
  const { catalog } = useAcademy();
  const sc = catalog.scenarios.find((s) => s.id === id);
  const lesson = catalog.lessons.find((l) => l.scenarioId === id);
  if (!sc) return <AcademyHeader title={tx('noAccess')} />;
  return (
    <div className="pb-8">
      <AcademyHeader title={tx('conversations')} back="/akademie/gespraeche" />
      <div className="px-4">
        <Simulator key={sc.id} scenario={sc} terms={lesson?.terms.map((t) => t.de) ?? []} />
      </div>
    </div>
  );
}

// ── Fachwortschatz & Wiederholung ───────────────────────────────────
export function ReviewPage() {
  const tx = useAcademyText();
  const { catalog, progress, update } = useAcademy();
  const terms = useMemo(() => new Map<string, AcademyTerm>(catalog.lessons.flatMap((l) => l.terms.map((t) => [t.id, t] as const))), [catalog]);
  const questions = useMemo(() => new Map<string, TestQuestion>(catalog.lessons.flatMap((l) => l.test.map((q) => [q.id, q] as const))), [catalog]);
  // Queue fixed when the page opens; cards rated "again" come back later today via their due time.
  const [queue] = useState(() => dueKeys(progress).filter((k) => (k.startsWith('term:') ? terms.has(k.slice(5)) : questions.has(k.slice(2)))).slice(0, 40));
  const [i, setI] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const key = queue[i];

  const rate = (r: SrsRating) => {
    update((p) => rateCard(p, key, r));
    setFlipped(false);
    setI((n) => n + 1);
  };

  let body;
  if (!queue.length) body = <EmptyState icon="📒" title={tx('reviewTitle')} desc={tx('reviewEmpty')} />;
  else if (!key) body = <Card className="text-center font-semibold">{tx('reviewDone')}</Card>;
  else if (key.startsWith('term:')) {
    const t = terms.get(key.slice(5))!;
    body = (
      <Card className="space-y-3">
        <p className="text-xs font-semibold text-muted">{i + 1} / {queue.length}</p>
        <div className="flex items-start gap-2">
          <p lang="de" className="flex-1 text-xl font-bold">{t.de}</p>
          <SpeakButton text={t.de} />
        </div>
        {flipped ? (
          <>
            <p lang="tr" className="font-semibold">{t.tr}</p>
            <p lang="de" className="flex items-start gap-1 text-sm">
              <span className="flex-1">{t.example}</span>
              <SpeakButton text={t.example} size={15} />
            </p>
            <p lang="tr" className="text-sm text-muted">{t.exampleTr}</p>
            <div className="grid grid-cols-4 gap-1.5">
              {(['again', 'hard', 'good', 'easy'] as SrsRating[]).map((r) => (
                <Button key={r} size="sm" variant={r === 'good' ? 'primary' : 'secondary'} onClick={() => rate(r)}>
                  {tx(r === 'again' ? 'rateAgain' : r === 'hard' ? 'rateHard' : r === 'good' ? 'rateGood' : 'rateEasy')}
                </Button>
              ))}
            </div>
          </>
        ) : (
          <Button full onClick={() => setFlipped(true)}>{tx('showMeaning')}</Button>
        )}
      </Card>
    );
  } else {
    const q = questions.get(key.slice(2))!;
    body = (
      <Card>
        <p className="mb-2 text-xs font-semibold text-muted">{i + 1} / {queue.length} · {tx('questionCard')} · {topicLabel(q.topic)}</p>
        <QuestionView
          key={key}
          q={q}
          onAnswer={(ok) => update((p) => rateCard(recordAnswer(p, q, ok), key, ok ? 'good' : 'again'))}
          onNext={() => setI((n) => n + 1)}
        />
      </Card>
    );
  }
  return (
    <div className="pb-8">
      <AcademyHeader title={tx('reviewTitle')} />
      <div className="px-4">{body}</div>
    </div>
  );
}

// ── Windows 365 Labor ───────────────────────────────────────────────
export function LabList() {
  const tx = useAcademyText();
  const { catalog, progress } = useAcademy();
  return (
    <div className="pb-8">
      <AcademyHeader title={tx('lab')} subtitle={tx('labIntro')} />
      <ul className="space-y-2 px-4">
        {catalog.labs.map((l) => (
          <li key={l.id}>
            <Link to={`/akademie/labor/${l.id}`} className="card flex items-center gap-3 p-3">
              {progress.labs[l.id]?.passed ? <Check size={18} className="shrink-0 text-success" aria-label={tx('labPassed')} /> : <span className="h-[18px] w-[18px] shrink-0 rounded-full border border-border" aria-hidden />}
              <span className="min-w-0 flex-1">
                <span className="block font-semibold" lang="de">{l.title}</span>
                <span className="block text-xs text-muted">{tx('minutes', { n: l.minutes })}{l.risk && ' · ⚠'}</span>
              </span>
              <ChevronRight size={16} className="text-muted" aria-hidden />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function LabPage() {
  const { id } = useParams();
  const tx = useAcademyText();
  const { catalog, update, aiConfigured } = useAcademy();
  const lab = catalog.labs.find((l) => l.id === id);
  const [ack, setAck] = useState(false);
  const [output, setOutput] = useState('');
  const [answer, setAnswer] = useState('');
  const [checked, setChecked] = useState<Record<string, boolean> | null>(null);
  const [image, setImage] = useState<{ base64: string; type: string; name: string } | null>(null);
  const [review, setReview] = useState<LabReview | AcademyError | null>(null);
  const [loading, setLoading] = useState(false);
  if (!lab) return <AcademyHeader title={tx('noAccess')} back="/akademie/labor" />;

  const needsAck = !!lab.risk && !ack;
  const followOk = lab.followUp ? followUpOk(lab.followUp.kind, answer, output) : true;
  const passed = !!checked && lab.rules.every((r) => checked[r.id]) && followOk;

  const run = () => {
    const res = checkLab(lab.rules, output);
    setChecked(res);
    const ok = lab.rules.every((r) => res[r.id]) && (lab.followUp ? followUpOk(lab.followUp.kind, answer, output) : true);
    update((p) => recordLab(p, lab.id, ok));
  };

  const askAi = async () => {
    setLoading(true);
    const r = await requestLabReview(lab.id, output, answer, image ?? undefined);
    setLoading(false);
    setReview(r);
  };

  return (
    <div className="pb-8">
      <AcademyHeader title={lab.title} subtitle={tx('lab')} back="/akademie/labor" />
      <div className="space-y-3 px-4">
        <Card>
          <p className="font-semibold" lang="de">{lab.goal}</p>
          <p className="mt-1 text-sm text-muted" lang="tr">{lab.goalTr}</p>
        </Card>
        {lab.risk && (
          <div role="alert" className="space-y-2 rounded-xl border border-warn/50 bg-warn/10 p-3 text-sm">
            <p className="flex items-start gap-2" lang="de">
              <TriangleAlert size={18} className="mt-0.5 shrink-0" aria-hidden /> {lab.risk}
            </p>
            <label className="flex items-center gap-2 font-semibold">
              <input type="checkbox" checked={ack} onChange={(e) => setAck(e.target.checked)} /> {tx('riskAck')}
            </label>
          </div>
        )}
        {!needsAck && (
          <>
            <ol className="list-decimal space-y-1.5 pl-5 text-[15px]" lang="de">
              {lab.steps.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ol>
            <label className="block space-y-1">
              <span className="text-sm font-semibold" lang="de">{lab.paste}</span>
              <textarea value={output} onChange={(e) => { setOutput(e.target.value); setChecked(null); }} rows={8} spellCheck={false} placeholder={tx('pasteHere')} className="w-full rounded-xl border border-border bg-surface p-3 font-mono text-[12.5px] focus:border-primary focus:outline-none" />
              <span className="block text-xs text-muted">{tx('privacy')}</span>
            </label>
            {lab.followUp && (
              <label className="block space-y-1">
                <span className="text-sm font-semibold">{tx('followUp')}: <span lang="de" className="font-normal">{lab.followUp.question}</span></span>
                <input value={answer} onChange={(e) => setAnswer(e.target.value)} placeholder={tx('yourAnswer')} className="w-full rounded-xl border border-border bg-surface px-3 py-2 text-[15px] focus:border-primary focus:outline-none" lang="de" />
              </label>
            )}
            <Button full onClick={run} disabled={!output.trim()}>{tx('check')}</Button>
            {checked && (
              <Card className="space-y-1.5 text-sm">
                <p className={cn('font-bold', passed ? 'text-success' : 'text-danger')}>{tx(passed ? 'labPassed' : 'labOpen')}</p>
                {lab.rules.map((r) => (
                  <p key={r.id} className="flex items-start gap-2" lang="de">
                    {checked[r.id] ? <Check size={16} className="mt-0.5 shrink-0 text-success" aria-hidden /> : <X size={16} className="mt-0.5 shrink-0 text-danger" aria-hidden />}
                    {checked[r.id] ? r.ok : r.missing}
                  </p>
                ))}
                {lab.followUp && (
                  <p className="flex items-start gap-2" lang="de">
                    {followOk ? <Check size={16} className="mt-0.5 shrink-0 text-success" aria-hidden /> : <X size={16} className="mt-0.5 shrink-0 text-danger" aria-hidden />}
                    {followOk ? tx('followUp') : lab.followUp.hint}
                  </p>
                )}
                <p className="pt-1" lang="de">{lab.explanation}</p>
              </Card>
            )}
            {aiConfigured && !isAiDisabled() && (
              <Card className="space-y-2">
                <label className="flex cursor-pointer items-center gap-2 text-sm font-semibold">
                  <ImagePlus size={16} aria-hidden /> {tx('screenshot')}
                  <input
                    type="file"
                    accept="image/png,image/jpeg,image/webp"
                    className="sr-only"
                    onChange={async (e) => {
                      const f = e.target.files?.[0];
                      if (!f) return;
                      if (f.size > 3_000_000) return setReview('too-large');
                      setImage({ base64: await blobToBase64(f), type: f.type, name: f.name });
                    }}
                  />
                </label>
                {image && (
                  <p className="flex items-center gap-2 text-xs text-muted">
                    {image.name}
                    <button type="button" className="font-semibold text-primary" onClick={() => setImage(null)}>{tx('removeImage')}</button>
                  </p>
                )}
                <Button variant="secondary" size="sm" disabled={loading || (!output.trim() && !image)} onClick={askAi}>
                  <Sparkles size={14} aria-hidden /> {loading ? tx('aiLoading') : tx('aiReview')}
                </Button>
                {typeof review === 'string' && <ErrorNote error={review} />}
                {review && typeof review !== 'string' && (
                  <div className="space-y-1.5 text-sm">
                    <p className="text-xs text-muted">{tx('aiFeedbackNote')}</p>
                    <ul className="list-disc pl-5" lang="de">
                      {review.findings.map((f) => (
                        <li key={f}>{f}</li>
                      ))}
                    </ul>
                    <p lang="de">{review.explanation}</p>
                    {review.explanationTr && <p lang="tr" className="text-muted">{review.explanationTr}</p>}
                    {review.next && <p lang="de"><span className="font-semibold">{tx('nextStep')}:</span> {review.next}</p>}
                  </div>
                )}
              </Card>
            )}
          </>
        )}
      </div>
    </div>
  );
}

// ── Prüfungssimulation ──────────────────────────────────────────────
const EXAM_QUESTIONS = 12;
const EXAM_MINUTES = 15;

export function ExamPage() {
  const tx = useAcademyText();
  const { catalog, progress, update } = useAcademy();
  const [questions, setQuestions] = useState<TestQuestion[] | null>(null);
  const [i, setI] = useState(0);
  const [answers, setAnswers] = useState<{ q: TestQuestion; ok: boolean }[]>([]);
  const [endsAt, setEndsAt] = useState(0);
  const [now, setNow] = useState(Date.now());
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    if (!questions || finished) return;
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, [questions, finished]);
  useEffect(() => {
    if (questions && !finished && now >= endsAt) setFinished(true);
  }, [now, endsAt, questions, finished]);

  const start = () => {
    // Weak topics first (adaptive), then spread across lessons: one or two per lesson.
    const all = orderQuestions(catalog.lessons.flatMap((l) => l.test), progress);
    const picked: TestQuestion[] = [];
    const perTopic = new Map<string, number>();
    for (const q of all) {
      if (picked.length >= EXAM_QUESTIONS) break;
      if ((perTopic.get(q.topic) ?? 0) >= 2) continue;
      perTopic.set(q.topic, (perTopic.get(q.topic) ?? 0) + 1);
      picked.push(q);
    }
    setQuestions(picked);
    setAnswers([]);
    setI(0);
    setFinished(false);
    setEndsAt(Date.now() + EXAM_MINUTES * 60_000);
    setNow(Date.now());
  };

  if (!questions)
    return (
      <div className="pb-8">
        <AcademyHeader title={tx('exam')} />
        <div className="space-y-3 px-4">
          <Card><p>{tx('examIntro', { n: EXAM_QUESTIONS, m: EXAM_MINUTES })}</p></Card>
          <Button full onClick={start}>{tx('examStart')}</Button>
        </div>
      </div>
    );

  if (finished) {
    const right = answers.filter((a) => a.ok).length;
    const topics = [...new Set(questions.map((q) => q.topic))];
    return (
      <div className="pb-8">
        <AcademyHeader title={tx('exam')} />
        <div className="space-y-3 px-4">
          <Card className="text-center">
            <p className="text-3xl font-extrabold">{Math.round((right / questions.length) * 100)} %</p>
            <p>{tx('result', { a: right, b: questions.length })}</p>
          </Card>
          <Card>
            <h2 className="mb-2 font-bold">{tx('byTopic')}</h2>
            <ul className="space-y-1 text-sm">
              {topics.map((t) => {
                const a = answers.filter((x) => x.q.topic === t);
                return (
                  <li key={t} className="flex justify-between gap-2" lang="de">
                    <span>{topicLabel(t)}</span>
                    <span className="text-muted">{a.filter((x) => x.ok).length}/{questions.filter((q) => q.topic === t).length} · {Math.round(mastery(progress, t) * 100)} %</span>
                  </li>
                );
              })}
            </ul>
          </Card>
          <Button full variant="secondary" onClick={start}>{tx('again')}</Button>
        </div>
      </div>
    );
  }

  const q = questions[i];
  const left = Math.max(0, endsAt - now);
  const mm = String(Math.floor(left / 60_000)).padStart(2, '0');
  const ss = String(Math.floor((left % 60_000) / 1000)).padStart(2, '0');
  return (
    <div className="pb-8">
      <AcademyHeader title={tx('exam')} right={<span className="rounded-full bg-surface-2 px-3 py-1 text-sm font-bold tabular-nums" aria-live="off">{tx('timeLeft', { t: `${mm}:${ss}` })}</span>} />
      <div className="px-4">
        <Card>
          <p className="mb-2 text-xs font-semibold text-muted">{i + 1} / {questions.length} · {topicLabel(q.topic)}</p>
          <QuestionView
            key={q.id}
            q={q}
            last={i === questions.length - 1}
            onAnswer={(ok) => {
              setAnswers((a) => [...a, { q, ok }]);
              update((p) => recordAnswer(p, q, ok));
            }}
            onNext={() => (i + 1 < questions.length ? setI(i + 1) : setFinished(true))}
          />
        </Card>
      </div>
    </div>
  );
}
