import { useMemo, useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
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

interface Step {
  section: ExamSection;
  item: ExamItem;
  indexInSection: number;
  sectionSize: number;
}

export default function Exam() {
  const settings = useStore((s) => s.settings);
  const recordQuiz = useStore((s) => s.recordQuiz);
  const markActive = useStore((s) => s.markActiveToday);
  const bestScore = useStore((s) => s.progress.quizScores[EXAM.id]);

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
        <PageHeader title="Sınav Provası" subtitle="ÖSD / Goethe A1 simülasyonu" />
        <Card className="mb-4 space-y-1 bg-gradient-to-br from-info/10 to-surface">
          <p className="text-sm">
            Gerçek A1 sınavı 4 bölümden oluşur. Bu prova her bölümden örnek görevler içerir. Geçme barajı{' '}
            <strong>%{EXAM.passScore}</strong>.
          </p>
          {bestScore !== undefined && <p className="text-sm font-semibold text-teal">En iyi puanın: %{bestScore}</p>}
        </Card>
        <div className="space-y-2">
          {EXAM.sections.map((s) => (
            <Card key={s.id} className="flex items-center gap-3">
              <div className="grid h-10 w-10 place-items-center rounded-xl bg-info/15 text-info">
                <Icon name={s.icon} size={20} />
              </div>
              <div className="flex-1">
                <p className="font-bold">
                  {s.title} <span className="text-sm font-normal text-muted">· {s.titleDe}</span>
                </p>
                <p className="text-xs text-muted">{s.items.length} görev</p>
              </div>
            </Card>
          ))}
        </div>
        <Button full size="lg" className="mt-5" onClick={() => setStarted(true)}>
          Provaya başla <ArrowRight size={18} />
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
            <h2 className="text-2xl font-extrabold">{passed ? 'Tebrikler!' : 'İyi deneme!'}</h2>
            <p className="sr-only">Genel puanın: %{pct}</p>
          </div>
          <ScoreGauge value={pct / 100} pass={EXAM.passScore / 100} caption={`Genel puan · geçme sınırı %${EXAM.passScore}`} />
          <div className={cn('rounded-2xl p-4 text-sm', passed ? 'bg-teal/15 text-teal' : 'bg-warn/15 text-warn')}>
            {passed
              ? 'A1 seviyesini provada geçtin! Gerçek sınava hazırsın. +30 XP'
              : 'Zayıf bölümlerin modüllerine dönüp tekrar et, sonra yeniden dene.'}
          </div>
          <div className="grid gap-2">
            <Button full onClick={() => { setStarted(false); setDone(false); setStepIdx(0); setScores([]); }}>
              Tekrar dene
            </Button>
            <Link to="/curriculum" className="btn-secondary btn-lg w-full">Modüllere git</Link>
          </div>
        </motion.div>
      </div>
    );
  }

  const step = steps[stepIdx];

  return (
    <div className="min-h-[100dvh] px-4 py-5">
      <header className="mb-3 flex items-center gap-3">
        <Link to="/exam" onClick={() => { setStarted(false); setStepIdx(0); setScores([]); }} aria-label="Çık" className="rounded-full p-1.5 hover:bg-surface-2">
          <X size={22} />
        </Link>
        <div className="flex-1">
          <p className="text-xs font-semibold uppercase tracking-wide text-info">
            {step.section.title} · {step.section.titleDe}
          </p>
          <p className="text-xs text-muted">Görev {step.indexInSection + 1} / {step.sectionSize}</p>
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
            <Volume2 size={22} /> Dinle 🔊
          </button>
          <p className="text-xs text-muted">İstediğin kadar tekrar dinleyebilirsin.</p>
        </Card>
        <ExerciseItemView item={item.question} onDone={(c) => onScore(c ? 1 : 0)} />
      </div>
    );
  }

  if (item.kind === 'exercise') {
    return <ExerciseItemView item={item.item} onDone={(c) => onScore(c ? 1 : 0)} />;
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
          placeholder="Mesajını buraya yaz…"
          className="input resize-none"
        />
        <p className="text-xs text-muted">{wordCount} kelime · en az {item.minWords}</p>
        <Button full size="lg" disabled={wordCount < 5} onClick={() => setSubmitted(true)}>
          Gönder & öz-değerlendir
        </Button>
      </div>
    );
  }

  const objScore = checked.filter(Boolean).length / item.points.length;

  return (
    <div className="space-y-3">
      <Card className="bg-surface-2">
        <p className="text-xs font-semibold uppercase tracking-wide text-muted">Senin yazın</p>
        <p className="mt-1 whitespace-pre-wrap text-sm">{text}</p>
      </Card>
      <Card className="border-teal/40 bg-teal/10">
        <div className="mb-1 flex items-center justify-between">
          <p className="text-xs font-semibold uppercase tracking-wide text-teal">Model cevap</p>
          <SpeakButton text={item.model.replace(/\n/g, ' ')} />
        </div>
        <p className="whitespace-pre-wrap text-sm">{item.model}</p>
      </Card>
      <div>
        <p className="mb-2 text-sm font-semibold">Kontrol listesi — yazında hangileri var?</p>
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
            <Mic size={22} /> {listening ? 'Dinleniyor…' : 'Konuş'}
          </button>
          {heard && (
            <p className="text-center text-sm">
              Duyduğum: <em>“{heard}”</em>{' '}
              {matched ? <span className="font-bold text-teal">✓ çok iyi!</span> : <span className="text-warn">≈ tekrar dene</span>}
            </p>
          )}
        </Card>
      ) : (
        <Card className="bg-surface-2 text-sm text-muted">
          Mikrofon bu cihazda desteklenmiyor — modeli sesli olarak yüksek sesle tekrar et.
        </Card>
      )}

      <button
        type="button"
        onClick={() => setRevealed((r) => !r)}
        className="flex w-full items-center justify-between rounded-xl border border-border bg-surface px-4 py-3 text-left font-medium"
      >
        <span>Model cümle</span>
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
