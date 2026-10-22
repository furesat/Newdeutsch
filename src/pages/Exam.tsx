import { useMemo, useState, useRef, useEffect } from 'react';
import { EvidenceSourceProvider } from '@/features/exercise/evidenceSource';
import { formatPct, getLang, translate, useT, type MessageKey } from '@/i18n';

const tx = (key: MessageKey, vars?: Record<string, string | number>) => translate(getLang(), key, vars);
import { Link, useSearchParams } from 'react-router-dom';
import { lazy, Suspense } from 'react';
import { GOETHE_COPY } from '@/features/goethe/copy';
import { GOETHE_B1_COPY } from '@/features/goethe/copyB1';
import { GOETHE_A2_COPY } from '@/features/goethe/copyA2';
import { motion } from 'framer-motion';
import { Volume2, Mic, X, ArrowRight, Check } from 'lucide-react';
import { EXAM, type ExamSection, type ExamItem } from '@/content/exam';
import { ExerciseItemView } from '@/features/exercise/ExerciseItem';
import { PageHeader } from '@/components/Layout';
import { Button, Card } from '@/components/ui/primitives';
import { SpeakButton } from '@/components/ui/SpeakButton';
import { Icon } from '@/components/ui/Icon';
import { speak, listenOnce, recognitionSupported } from '@/lib/tts';
import { checkAnswer } from '@/lib/answer';
import { useStore } from '@/store/useStore';
import { cn } from '@/lib/utils';
import { Landmark } from '@/components/ui/Landmarks';
import { ScoreGauge } from '@/components/ui/LineArt';
import { SceneImage } from '@/components/ui/SceneImage';
import { PORTRAITS, PORTRAIT_BANNER_FOCUS } from '@/lib/scenes';
import { useCamUI } from '@/lib/camUI';
import { MistakeSourceProvider } from '@/features/mistakes/mistakeSource';

interface Step {
  section: ExamSection;
  item: ExamItem;
  indexInSection: number;
  sectionSize: number;
}

const GoetheA1 = lazy(() => import('@/features/goethe/GoetheA1'));
const GoetheA2 = lazy(() => import('@/features/goethe/GoetheA2'));
const GoetheB1 = lazy(() => import('@/features/goethe/GoetheB1'));

export default function Exam() {
  const [params] = useSearchParams();
  const profileId = useStore((s) => s.settings.activeProfileId);
  const { lang } = useT();
  const mode = params.get('mode');
  if (mode === 'goethe-a1')
    return <Suspense fallback={<p role="status" className="p-5">{GOETHE_COPY[lang].loading}</p>}><GoetheA1 key={profileId} profileId={profileId} /></Suspense>;
  if (mode === 'goethe-a2')
    return <Suspense fallback={<p role="status" className="p-5">{GOETHE_A2_COPY[lang].loading}</p>}><GoetheA2 key={profileId} profileId={profileId} /></Suspense>;
  if (mode === 'goethe-b1')
    return <Suspense fallback={<p role="status" className="p-5">{GOETHE_B1_COPY[lang].loading}</p>}><GoetheB1 key={profileId} profileId={profileId} /></Suspense>;
  return <ClassicExam />;
}

function ClassicExam() {
  const cam = useCamUI();
  const settings = useStore((s) => s.settings);
  const recordQuiz = useStore((s) => s.recordQuiz);
  const markActive = useStore((s) => s.markActiveToday);
  const bestScore = useStore((s) => s.progress.quizScores[EXAM.id]);
  const legacyScore = useStore((s) => s.progress.quizScores[EXAM.id] !== undefined && s.progress.assessedQuizScores?.[EXAM.id] === undefined);
  const { t, lang } = useT();

  const [started, setStarted] = useState(false);
  const [stepIdx, setStepIdx] = useState(0);
  const [scores, setScores] = useState<number[]>([]);
  const [done, setDone] = useState(false);

  const steps = useMemo<Step[]>(() => {
    const out: Step[] = [];
    for (const section of EXAM.sections) {
      section.items.forEach((item, i) =>
        out.push({ section, item, indexInSection: i, sectionSize: section.items.length }),
      );
    }
    return out;
  }, []);

  function finish(allScores: number[]) {
    const pct = Math.round((allScores.reduce((a, b) => a + b, 0) / allScores.length) * 100);
    markActive();
    recordQuiz(EXAM.id, pct);
    setDone(true);
  }

  function handleScore(s: number) {
    const next = [...scores, s];
    setScores(next);
    if (stepIdx + 1 >= steps.length) finish(next);
    else setStepIdx((i) => i + 1);
  }

  if (!started) {
    return (
      <div className="px-4 pb-4 pt-5">
        <PageHeader title={t('exam.title')} subtitle={t('exam.sub')} />
        {cam && <SceneImage src={PORTRAITS.gLaptop} className="photo-tile-static mb-4 h-48 rounded-[28px]" imgClassName={PORTRAIT_BANNER_FOCUS.gLaptop} />}
        <Link to="/exam?mode=goethe-a1" className="mb-5 block rounded-2xl border border-primary/40 bg-primary/10 p-5">
          <p className="text-xs font-bold uppercase tracking-wider text-primary">{GOETHE_COPY[lang].badge}</p>
          <h2 className="mt-1 text-xl font-extrabold">Goethe-Zertifikat A1</h2>
          <p className="mt-2 text-sm text-muted">{GOETHE_COPY[lang].entry}</p>
          <span className="mt-3 inline-flex items-center gap-2 font-bold text-primary">{GOETHE_COPY[lang].open} <ArrowRight size={18} /></span>
        </Link>
        <Link to="/exam?mode=goethe-a2" className="mb-5 block rounded-2xl border border-teal/40 bg-teal/10 p-5">
          <p className="text-xs font-bold uppercase tracking-wider text-teal">{GOETHE_A2_COPY[lang].badge}</p>
          <h2 className="mt-1 text-xl font-extrabold">Goethe-Zertifikat A2</h2>
          <p className="mt-2 text-sm text-muted">{GOETHE_A2_COPY[lang].entry}</p>
          <span className="mt-3 inline-flex items-center gap-2 font-bold text-teal">{GOETHE_A2_COPY[lang].open} <ArrowRight size={18} /></span>
        </Link>
        <Link to="/exam?mode=goethe-b1" className="mb-5 block rounded-2xl border border-primary/40 bg-primary/10 p-5">
          <h2 className="text-xl font-extrabold">Goethe-Zertifikat B1</h2>
          <p className="mt-2 text-sm text-muted">{GOETHE_B1_COPY[lang].entry}</p>
          <span className="mt-3 inline-flex items-center gap-2 font-bold text-primary">{GOETHE_B1_COPY[lang].open} <ArrowRight size={18} /></span>
        </Link>
        <Card className="mb-4 space-y-1 bg-gradient-to-br from-info/10 to-surface">
          <p className="text-sm">
            {t('exam.intro', { p: formatPct(EXAM.passScore, lang) })}
          </p>
          {bestScore !== undefined && <p className="text-sm font-semibold text-teal">{t('exam.best', { p: formatPct(bestScore, lang) })}</p>}
          {legacyScore && <p className="text-xs text-muted">{t('mod.legacyScore')}</p>}
        </Card>
        <div className="space-y-2">
          {EXAM.sections.map((s) => (
            <Card key={s.id} className="flex items-center gap-3">
              <div className="grid h-10 w-10 place-items-center rounded-xl bg-info/15 text-info">
                <Icon name={s.icon} size={20} />
              </div>
              <div className="flex-1">
                <p className="font-bold">
                  {lang === 'tr' ? (
                    <>
                      {s.title} <span className="text-sm font-normal text-muted">· {s.titleDe}</span>
                    </>
                  ) : (
                    <span lang="de">{s.titleDe}</span>
                  )}
                </p>
                <p className="text-xs text-muted">{t('exam.tasks', { n: s.items.length })}</p>
              </div>
            </Card>
          ))}
        </div>
        <Button full size="lg" className="mt-5" onClick={() => setStarted(true)}>
          {t('exam.start')} <ArrowRight size={18} />
        </Button>
      </div>
    );
  }

  if (done) {
    const pct = Math.round((scores.reduce((a, b) => a + b, 0) / scores.length) * 100);
    const passed = pct >= EXAM.passScore;
    return (
      <div className="grid min-h-[70dvh] place-items-center px-4">
        <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="max-w-sm space-y-5 text-center">
          <Landmark kind="peak" className={cn('mx-auto h-auto w-28', !passed && 'opacity-60')} />
          <div>
            <h2 className="text-2xl font-extrabold">{passed ? t('exam.pass') : t('exam.try')}</h2>
            <p className="sr-only">{t('exam.score', { p: formatPct(pct, lang) })}</p>
          </div>
          <ScoreGauge value={pct / 100} pass={EXAM.passScore / 100} caption={t('exam.caption', { p: formatPct(EXAM.passScore, lang) })} />
          <div className={cn('rounded-2xl p-4 text-sm', passed ? 'bg-teal/15 text-teal' : 'bg-warn/15 text-warn')}>
            {passed
              ? t('exam.passMsg')
              : t('exam.failMsg')}
          </div>
          <div className="grid gap-2">
            <Button full onClick={() => { setStarted(false); setDone(false); setStepIdx(0); setScores([]); }}>
              {t('exam.retry')}
            </Button>
            <Link to="/curriculum" className="btn-secondary btn-lg w-full">{t('exam.modules')}</Link>
          </div>
        </motion.div>
      </div>
    );
  }

  const step = steps[stepIdx];

  return (
    <div className="min-h-[100dvh] px-4 py-5">
      <header className="mb-3 flex items-center gap-3">
        <Link to="/exam" onClick={() => { setStarted(false); setStepIdx(0); setScores([]); }} aria-label={tx('exam.exit')} className="rounded-full p-1.5 hover:bg-surface-2">
          <X size={22} />
        </Link>
        <div className="flex-1">
          <p className="text-xs font-semibold uppercase tracking-wide text-info">
            {lang === 'tr' ? `${step.section.title} · ${step.section.titleDe}` : step.section.titleDe}
          </p>
          <p className="text-xs text-muted">{tx('exam.taskN', { a: step.indexInSection + 1, b: step.sectionSize })}</p>
        </div>
        <span className="text-xs font-semibold text-muted">{stepIdx + 1}/{steps.length}</span>
      </header>

      {step.indexInSection === 0 && (
        <div className="mb-4 rounded-xl bg-surface-2 p-3 text-sm text-muted">{step.section.intro}</div>
      )}

      <ExamItemView
        key={stepIdx}
        item={step.item}
        ttsRate={settings.ttsRate}
        accent={settings.ttsAccent}
        onScore={handleScore}
      />
    </div>
  );
}

function ExamItemView({
  item,
  ttsRate,
  accent,
  onScore,
}: {
  item: ExamItem;
  ttsRate: number;
  accent: 'de-AT' | 'de-DE';
  onScore: (s: number) => void;
}) {
  if (item.kind === 'listen') {
    return (
      <div className="space-y-4">
        <Card className="flex flex-col items-center gap-3 bg-surface-2 py-6">
          <button
            type="button"
            onClick={() => speak(item.audioText, { rate: ttsRate, accent })}
            className="flex items-center gap-2 rounded-2xl bg-primary px-6 py-3 font-bold text-white shadow-soft active:scale-95"
          >
            <Volume2 size={22} /> {tx('ex.listen')}
          </button>
          <p className="text-xs text-muted">{tx('exam.listenAgainHint')}</p>
        </Card>
        <MistakeSourceProvider value={{ source: 'exam', ref: 'exam', audioText: item.audioText }}>
          <EvidenceSourceProvider value={{ source: 'exam-practice', ref: 'exam', level: 'A1' }}>
            <ExerciseItemView item={item.question} onDone={(c) => onScore(c ? 1 : 0)} />
          </EvidenceSourceProvider>
        </MistakeSourceProvider>
      </div>
    );
  }

  if (item.kind === 'exercise') {
    return (
      <MistakeSourceProvider value={{ source: 'exam', ref: 'exam' }}>
        <EvidenceSourceProvider value={{ source: 'exam-practice', ref: 'exam', level: 'A1' }}>
          <ExerciseItemView item={item.item} onDone={(c) => onScore(c ? 1 : 0)} />
        </EvidenceSourceProvider>
      </MistakeSourceProvider>
    );
  }

  if (item.kind === 'write') {
    return <WriteItem item={item} onScore={onScore} />;
  }

  return <SpeakItem item={item} accent={accent} onScore={onScore} />;
}

function WriteItem({
  item,
  onScore,
}: {
  item: Extract<ExamItem, { kind: 'write' }>;
  onScore: (s: number) => void;
}) {
  const [text, setText] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [checked, setChecked] = useState<boolean[]>(() => item.points.map(() => false));
  const wordCount = text.trim() ? text.trim().split(/\s+/).length : 0;

  if (!submitted) {
    return (
      <div className="space-y-3">
        <p className="font-medium">{item.prompt}</p>
        <ul className="space-y-1 text-sm text-muted">
          {item.points.map((p, i) => (
            <li key={i}>• {p}</li>
          ))}
        </ul>
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={6}
          placeholder={tx('exam.writeHere')}
          className="input resize-none"
        />
        <p className="text-xs text-muted">{wordCount} kelime · en az {item.minWords}</p>
        <Button full size="lg" disabled={wordCount < 5} onClick={() => setSubmitted(true)}>
          {tx('exam.submitSelf')}
        </Button>
      </div>
    );
  }

  const objScore = checked.filter(Boolean).length / item.points.length;

  return (
    <div className="space-y-3">
      <Card className="bg-surface-2">
        <p className="text-xs font-semibold uppercase tracking-wide text-muted">{tx('exam.yourText')}</p>
        <p className="mt-1 whitespace-pre-wrap text-sm">{text}</p>
      </Card>
      <Card className="border-teal/40 bg-teal/10">
        <div className="mb-1 flex items-center justify-between">
          <p className="text-xs font-semibold uppercase tracking-wide text-teal">{tx('exam.model')}</p>
          <SpeakButton text={item.model.replace(/\n/g, ' ')} />
        </div>
        <p className="whitespace-pre-wrap text-sm">{item.model}</p>
      </Card>
      <div>
        <p className="mb-2 text-sm font-semibold">{tx('exam.checklist')}</p>
        <div className="space-y-2">
          {item.points.map((p, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setChecked((c) => c.map((x, j) => (j === i ? !x : x)))}
              className={cn(
                'flex w-full items-center gap-2 rounded-xl border px-3 py-2.5 text-left text-sm font-medium',
                checked[i] ? 'border-teal bg-teal/15 text-teal' : 'border-border bg-surface',
              )}
            >
              <span className={cn('grid h-5 w-5 place-items-center rounded-md border', checked[i] ? 'border-teal bg-teal text-white' : 'border-border')}>
                {checked[i] && <Check size={14} />}
              </span>
              {p}
            </button>
          ))}
        </div>
      </div>
      <Button full size="lg" onClick={() => onScore(objScore)}>
        Devam
      </Button>
    </div>
  );
}

function SpeakItem({
  item,
  accent,
  onScore,
}: {
  item: Extract<ExamItem, { kind: 'speak' }>;
  accent: 'de-AT' | 'de-DE';
  onScore: (s: number) => void;
}) {
  const [heard, setHeard] = useState<string | null>(null);
  const [listening, setListening] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const stopRecRef = useRef<(() => void) | null>(null);
  const supported = recognitionSupported();
  const matched = heard ? checkAnswer(heard, item.model, [item.model]) : false;

  // Stop any active recognition on unmount so the mic indicator/listener
  // doesn't linger after navigating away.
  useEffect(() => () => stopRecRef.current?.(), []);

  return (
    <div className="space-y-3">
      <p className="font-medium">{item.prompt}</p>

      {supported ? (
        <Card className="flex flex-col items-center gap-3 py-6">
          <button
            type="button"
            onClick={() => {
              stopRecRef.current?.();
              setListening(true);
              setHeard(null);
              stopRecRef.current = listenOnce(
                (t) => {
                  setHeard(t);
                  setListening(false);
                  stopRecRef.current = null;
                },
                () => {
                  setListening(false);
                  stopRecRef.current = null;
                },
                accent,
              );
            }}
            className={cn(
              'flex items-center gap-2 rounded-2xl px-6 py-3 font-bold text-white shadow-soft active:scale-95',
              listening ? 'animate-pulse bg-danger' : 'bg-primary',
            )}
          >
            <Mic size={22} /> {listening ? tx('exam.listening') : tx('exam.speak')}
          </button>
          {heard && (
            <p className="text-center text-sm">
              {tx('exam.heard')} <em>“{heard}”</em>{' '}
              {matched ? <span className="font-bold text-teal">{tx('exam.great')}</span> : <span className="text-warn">{tx('exam.tryAgain')}</span>}
            </p>
          )}
        </Card>
      ) : (
        <Card className="bg-surface-2 text-sm text-muted">
          {tx('exam.noMic')}
        </Card>
      )}

      <button
        type="button"
        onClick={() => setRevealed((r) => !r)}
        className="flex w-full items-center justify-between rounded-xl border border-border bg-surface px-4 py-3 text-left font-medium"
      >
        <span>{tx('exam.modelSentence')}</span>
        <SpeakButton text={item.model} />
      </button>
      {revealed && (
        <div className="rounded-xl bg-teal/10 p-3 text-sm font-medium text-teal">{item.model}</div>
      )}

      <Button full size="lg" onClick={() => onScore(matched ? 1 : revealed || heard ? 0.7 : 0.5)}>
        Devam
      </Button>
    </div>
  );
}
