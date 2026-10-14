import { useMemo, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { Check, FlaskConical, Languages } from 'lucide-react';
import { Button, Card } from '@/components/ui/primitives';
import { cn } from '@/lib/utils';
import { LESSON_STEPS, ensureTermCards, markStep, orderQuestions, recordAnswer, recordTest, type LessonStep } from '@/academy/engine';
import type { AcademyLesson } from '@/academy/types';
import { useAcademy } from './AcademyContext';
import { useAcademyText, type AcademyCopyKey } from './copy';
import { AcademyHeader, Mono, QuestionView, RiskBadge, TermCard } from './parts';
import { Simulator, type SimResult } from './Simulator';

export default function LessonView() {
  const { id } = useParams();
  const [params, setParams] = useSearchParams();
  const { catalog, progress, update } = useAcademy();
  const tx = useAcademyText();
  const lesson = catalog.lessons.find((l) => l.id === id);
  const stepParam = params.get('step') as LessonStep | null;
  const step: LessonStep = stepParam && LESSON_STEPS.includes(stepParam) ? stepParam : 'verstehen';
  const [lastSim, setLastSim] = useState<SimResult | null>(null);

  if (!lesson) return <AcademyHeader title={tx('noAccess')} />;
  const done = progress.lessons[lesson.id]?.steps ?? {};

  const go = (s: LessonStep) => setParams({ step: s }, { replace: true });
  const complete = (s: LessonStep) => {
    update((p) => markStep(p, lesson.id, s));
    const i = LESSON_STEPS.indexOf(s);
    if (i < LESSON_STEPS.length - 1) go(LESSON_STEPS[i + 1]);
  };

  return (
    <div className="pb-8">
      <AcademyHeader title={lesson.title} subtitle={`${lesson.titleTr} · ~${lesson.minutes} min`} />
      <nav aria-label={lesson.title} className="no-scrollbar -mt-1 mb-3 flex gap-1.5 overflow-x-auto px-4">
        {LESSON_STEPS.map((s, i) => (
          <button
            key={s}
            type="button"
            onClick={() => go(s)}
            aria-current={step === s ? 'step' : undefined}
            className={cn('flex shrink-0 items-center gap-1 rounded-full border px-3 py-1.5 text-xs font-semibold', step === s ? 'border-primary bg-primary text-primary-fg' : done[s] ? 'border-success/40 bg-success/10' : 'border-border bg-surface')}
          >
            {done[s] ? <Check size={12} aria-hidden /> : <span aria-hidden>{String.fromCharCode(65 + i)}.</span>}
            {tx(`step_${s}` as AcademyCopyKey)}
          </button>
        ))}
      </nav>
      <div className="space-y-4 px-4">
        {step === 'verstehen' && <Verstehen lesson={lesson} onDone={() => complete('verstehen')} />}
        {step === 'wortschatz' && <Wortschatz lesson={lesson} onDone={() => complete('wortschatz')} />}
        {step === 'praxis' && <Praxis lesson={lesson} onDone={() => complete('praxis')} />}
        {step === 'gespraech' && (
          <GespraechStep
            lesson={lesson}
            onFinished={(r) => {
              setLastSim(r);
              update((p) => markStep(p, lesson.id, 'gespraech'));
            }}
            onNext={() => go('feedback')}
          />
        )}
        {step === 'feedback' && <FeedbackStep lesson={lesson} last={lastSim} onDone={() => complete('feedback')} />}
        {step === 'test' && <TestStep lesson={lesson} onDone={() => update((p) => markStep(p, lesson.id, 'test'))} />}
      </div>
    </div>
  );
}

function Verstehen({ lesson, onDone }: { lesson: AcademyLesson; onDone: () => void }) {
  const tx = useAcademyText();
  const [tr, setTr] = useState(false);
  return (
    <>
      <Card>
        <h2 className="mb-1 font-bold">{tx('goals')}</h2>
        <ul className="list-disc space-y-0.5 pl-5 text-sm" lang="de">
          {lesson.goals.map((g) => (
            <li key={g}>{g}</li>
          ))}
        </ul>
      </Card>
      <div className="space-y-3 text-[15.5px] leading-relaxed" lang="de">
        {lesson.verstehen.de.map((p, i) => (
          <div key={i}>
            <p>{p}</p>
            {tr && lesson.verstehen.tr[i] && <p lang="tr" className="mt-1.5 rounded-lg bg-surface-2 px-3 py-2 text-sm text-muted">{lesson.verstehen.tr[i]}</p>}
          </div>
        ))}
      </div>
      {lesson.table && (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[480px] border-collapse text-sm" lang="de">
            <caption className="mb-2 text-left font-bold">{lesson.table.caption}</caption>
            <thead>
              <tr>
                {lesson.table.head.map((h, i) => (
                  <th key={i} scope="col" className="border-b border-border bg-surface-2 px-2 py-1.5 text-left">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {lesson.table.rows.map((r, i) => (
                <tr key={i} className="align-top">
                  {r.map((c, j) => (j === 0 ? <th key={j} scope="row" className="border-b border-border px-2 py-1.5 text-left font-semibold">{c}</th> : <td key={j} className="border-b border-border px-2 py-1.5">{c}</td>))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <div className="flex flex-wrap gap-2">
        <Button variant="secondary" onClick={() => setTr((v) => !v)} aria-pressed={tr}>
          <Languages size={16} aria-hidden /> {tx(tr ? 'hideTr' : 'showTr')}
        </Button>
        <Button className="flex-1" onClick={onDone}>{tx('next')}</Button>
      </div>
    </>
  );
}

function Wortschatz({ lesson, onDone }: { lesson: AcademyLesson; onDone: () => void }) {
  const tx = useAcademyText();
  const { progress, update } = useAcademy();
  const [open, setOpen] = useState<Set<string>>(new Set());
  const added = lesson.terms.every((t) => progress.cards[`term:${t.id}`]);
  return (
    <>
      <ul className="space-y-2">
        {lesson.terms.map((t) => (
          <TermCard key={t.id} term={t} open={open.has(t.id)} onToggle={() => setOpen((s) => new Set(s).add(t.id))} />
        ))}
      </ul>
      <Button
        full
        variant={added ? 'secondary' : 'primary'}
        disabled={added}
        onClick={() => {
          update((p) => ensureTermCards(p, lesson.terms.map((t) => t.id)));
        }}
      >
        {added ? <><Check size={16} aria-hidden /> {tx('cardsAdded')}</> : tx('addCards')}
      </Button>
      <Button full variant="secondary" onClick={() => {
        update((p) => ensureTermCards(p, lesson.terms.map((t) => t.id)));
        onDone();
      }}>
        {tx('next')}
      </Button>
    </>
  );
}

function Praxis({ lesson, onDone }: { lesson: AcademyLesson; onDone: () => void }) {
  const tx = useAcademyText();
  const { praxis } = lesson;
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [finished, setFinished] = useState(false);
  const step = praxis.steps[i];
  const opt = step?.options.find((o) => o.id === picked);

  if (finished)
    return (
      <Card className="space-y-3">
        <p className="font-bold" lang="de">{praxis.title}</p>
        <p lang="de">{praxis.summary}</p>
        {lesson.labIds.length > 0 && (
          <Link to={`/akademie/labor/${lesson.labIds[0]}`} className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
            <FlaskConical size={16} aria-hidden /> {tx('lab')}
          </Link>
        )}
        <Button full onClick={onDone}>{tx('next')}</Button>
      </Card>
    );

  return (
    <div className="space-y-3">
      {i === 0 && (
        <Card>
          <p className="font-bold" lang="de">{praxis.title}</p>
          <p className="text-sm" lang="de">{praxis.intro}</p>
          {praxis.introTr && <p className="mt-1 text-sm text-muted" lang="tr">{praxis.introTr}</p>}
        </Card>
      )}
      <p className="text-xs font-semibold text-muted">{i + 1} / {praxis.steps.length}</p>
      <p lang="de">{step.situation}</p>
      {step.output && <Mono>{step.output}</Mono>}
      <p className="font-semibold" lang="de">{step.question}</p>
      <div className="space-y-2">
        {step.options.map((o) => (
          <button
            key={o.id}
            type="button"
            disabled={opt?.correct}
            onClick={() => setPicked(o.id)}
            aria-pressed={picked === o.id}
            className={cn('w-full rounded-xl border px-3 py-2.5 text-left text-sm', picked === o.id ? (o.correct ? 'border-success/60 bg-success/10' : 'border-danger/50 bg-danger/10') : 'border-border bg-surface hover:border-primary/60')}
            lang="de"
          >
            {o.text}
          </button>
        ))}
      </div>
      {opt && (
        <div className={cn('rounded-xl px-3 py-2.5 text-sm', opt.correct ? 'bg-success/10' : 'bg-danger/10')} lang="de" role="status">
          <p className="font-bold">
            {tx(opt.correct ? 'correct' : 'wrong')}
            {opt.risky && <RiskBadge />}
          </p>
          <p>{opt.feedback}</p>
        </div>
      )}
      {opt?.correct ? (
        <Button
          full
          onClick={() => {
            setPicked(null);
            if (i + 1 < praxis.steps.length) setI(i + 1);
            else setFinished(true);
          }}
        >
          {tx('next')}
        </Button>
      ) : (
        opt && <p className="text-sm text-muted">{tx('praxisRetry')}</p>
      )}
    </div>
  );
}

function GespraechStep({ lesson, onFinished, onNext }: { lesson: AcademyLesson; onFinished: (r: SimResult) => void; onNext: () => void }) {
  const tx = useAcademyText();
  const { catalog } = useAcademy();
  const sc = catalog.scenarios.find((s) => s.id === lesson.scenarioId);
  const [finished, setFinished] = useState(false);
  if (!sc) return null;
  return (
    <>
      <Simulator
        scenario={sc}
        terms={lesson.terms.map((t) => t.de)}
        onFinished={(r) => {
          setFinished(true);
          onFinished(r);
        }}
      />
      {finished && <Button full onClick={onNext}>{tx('next')}</Button>}
    </>
  );
}

function FeedbackStep({ lesson, last, onDone }: { lesson: AcademyLesson; last: SimResult | null; onDone: () => void }) {
  const tx = useAcademyText();
  const { progress, catalog } = useAcademy();
  const sc = catalog.scenarios.find((s) => s.id === lesson.scenarioId);
  const best = progress.scenarios[lesson.scenarioId];
  const errs = progress.errors.filter((e) => e.topic === lesson.scenarioId).slice(-8).reverse();
  if (!best || !sc) return <Card><p className="text-sm">{tx('feedbackEmpty')}</p></Card>;
  return (
    <>
      <div className="grid grid-cols-2 gap-3">
        <Card>
          <p className="text-xs font-semibold text-muted">{tx('techComp')}</p>
          <p className="text-2xl font-extrabold">{last?.tech.score ?? best.bestTech} %</p>
        </Card>
        <Card>
          <p className="text-xs font-semibold text-muted">{tx('langComp')}</p>
          <p className="text-2xl font-extrabold">{last?.lang.score ?? best.bestLang} %</p>
        </Card>
      </div>
      {errs.length > 0 && (
        <Card>
          <h3 className="mb-1 font-bold">{tx('errors')}</h3>
          <ul className="space-y-1 text-sm" lang="de">
            {errs.map((e, i) => (
              <li key={i}>
                <span className="mr-1 rounded bg-surface-2 px-1.5 text-[11px] font-bold uppercase">{e.area === 'tech' ? 'IT' : 'DE'}</span>
                {e.area === 'lang' && /: (sie|polite|questions|terms|summary)$/.test(e.note) ? tx(`check_${e.note.split(': ').pop()}` as AcademyCopyKey) : e.note}
              </li>
            ))}
          </ul>
        </Card>
      )}
      <Card>
        <h3 className="mb-1 font-bold">{tx('phrases')}</h3>
        <ul className="space-y-1 text-sm">
          {sc.phrases.map((p) => (
            <li key={p.de}>
              <span lang="de" className="font-medium">{p.de}</span>
              <span lang="tr" className="block text-muted">{p.tr}</span>
            </li>
          ))}
        </ul>
      </Card>
      <Button full onClick={onDone}>{tx('next')}</Button>
    </>
  );
}

function TestStep({ lesson, onDone }: { lesson: AcademyLesson; onDone: () => void }) {
  const tx = useAcademyText();
  const { progress, update } = useAcademy();
  // Order fixed when the test starts (adaptive to mastery at that moment).
  const questions = useMemo(() => orderQuestions(lesson.test, progress), [lesson.id]); // eslint-disable-line react-hooks/exhaustive-deps
  const [i, setI] = useState(0);
  const [right, setRight] = useState(0);
  const [finished, setFinished] = useState(false);

  if (finished) {
    const pct = Math.round((right / questions.length) * 100);
    return (
      <Card className="space-y-3 text-center">
        <p className="text-3xl font-extrabold">{pct} %</p>
        <p>{tx('result', { a: right, b: questions.length })}</p>
        <Button
          variant="secondary"
          onClick={() => {
            setI(0);
            setRight(0);
            setFinished(false);
          }}
        >
          {tx('again')}
        </Button>
      </Card>
    );
  }
  const q = questions[i];
  return (
    <Card>
      <p className="mb-2 text-xs font-semibold text-muted">{i + 1} / {questions.length}</p>
      <QuestionView
        key={q.id}
        q={q}
        last={i === questions.length - 1}
        onAnswer={(ok) => {
          if (ok) setRight((r) => r + 1);
          update((p) => recordAnswer(p, q, ok));
        }}
        onNext={() => {
          if (i + 1 < questions.length) setI(i + 1);
          else {
            setFinished(true);
            const pct = Math.round(((right) / questions.length) * 100);
            update((p) => recordTest(p, lesson.id, pct));
            onDone();
          }
        }}
      />
    </Card>
  );
}
