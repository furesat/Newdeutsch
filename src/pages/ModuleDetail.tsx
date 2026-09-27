import { useState } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronLeft, Lock, Check, Play, ClipboardCheck, X, RotateCcw } from 'lucide-react';
import { getModule, moduleProgressPct } from '@/content/course';
import { useStore } from '@/store/useStore';
import { Button, Card, EmptyState, ProgressBar } from '@/components/ui/primitives';
import { ExercisePlayer } from '@/features/exercise/ExercisePlayer';
import { cn } from '@/lib/utils';
import { Landmark } from '@/components/ui/Landmarks';

export default function ModuleDetail() {
  const { id = '' } = useParams();
  const navigate = useNavigate();
  const module = getModule(id);
  const progress = useStore((s) => s.progress);
  const recordQuiz = useStore((s) => s.recordQuiz);
  const markActive = useStore((s) => s.markActiveToday);
  const [testMode, setTestMode] = useState(false);
  const [result, setResult] = useState<number | null>(null);

  if (!module) {
    return (
      <div className="p-4 pt-10">
        <EmptyState title="Modül bulunamadı" action={<Link to="/curriculum" className="btn-primary btn-md">Müfredata dön</Link>} />
      </div>
    );
  }

  const unlocked = progress.unlockedModules.includes(module.id);
  const pct = moduleProgressPct(module, progress.completedLessons);
  const allLessonsDone = module.lessons.every((l) => progress.completedLessons[l.id]);
  const bestScore = progress.quizScores[module.test.id];

  if (testMode) {
    return (
      <div className="min-h-[100dvh] px-4 py-6">
        <header className="mb-4 flex items-center gap-3">
          <button onClick={() => setTestMode(false)} aria-label="Kapat" className="rounded-full p-1.5 hover:bg-surface-2">
            <X size={22} />
          </button>
          <h1 className="text-lg font-bold">{module.test.title}</h1>
        </header>
        {result === null ? (
          <ExercisePlayer
            items={module.test.items}
            onComplete={(score) => {
              markActive();
              recordQuiz(module.test.id, score);
              setResult(score);
            }}
          />
        ) : (
          <QuizResult
            score={result}
            passed={result >= module.test.passScore}
            onRetry={() => {
              setResult(null);
              setTestMode(true);
            }}
            onClose={() => {
              setTestMode(false);
              setResult(null);
            }}
          />
        )}
      </div>
    );
  }

  return (
    <div className="px-4 pb-4 pt-5">
      <button onClick={() => navigate('/curriculum')} className="mb-3 flex items-center gap-1 text-sm font-semibold text-muted">
        <ChevronLeft size={18} /> Müfredat
      </button>

      <div className="mb-4">
        <p className="text-sm font-semibold text-primary">Modül {module.order}</p>
        <h1 className="text-2xl font-extrabold">{module.title}</h1>
        <p className="text-muted">{module.titleDe}</p>
        <p className="mt-2 rounded-xl bg-surface-2 p-3 text-sm">⭐ {module.goal}</p>
        {unlocked && <ProgressBar value={pct} className="mt-3" />}
      </div>

      {!unlocked && (
        <div className="mb-4 flex items-center gap-2 rounded-xl border border-warn/40 bg-warn/10 p-3 text-sm text-warn">
          <Lock size={16} /> Bu modül kilitli — önceki modülün testini geçerek aç. (Yine de göz atabilirsin.)
        </div>
      )}

      <h2 className="mb-2 text-sm font-bold uppercase tracking-wide text-muted">Dersler</h2>
      <ul className="space-y-2">
        {module.lessons.map((l) => {
          const done = progress.completedLessons[l.id];
          const inner = (
            <Card className={cn('flex items-center gap-3', !unlocked && 'opacity-70')}>
              <div
                className={cn(
                  'grid h-10 w-10 shrink-0 place-items-center rounded-xl',
                  done ? 'bg-teal text-white' : unlocked ? 'bg-primary-soft text-primary' : 'bg-surface-2 text-muted',
                )}
              >
                {done ? <Check size={20} /> : unlocked ? <Play size={18} fill="currentColor" /> : <Lock size={16} />}
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate font-bold">{l.title}</p>
                <p className="truncate text-xs text-muted">🎯 {l.canDo}</p>
              </div>
              <span className="shrink-0 text-xs text-muted">{l.estMinutes} dk</span>
            </Card>
          );
          return (
            <li key={l.id}>
              {unlocked ? <Link to={`/lesson/${l.id}`}>{inner}</Link> : <div>{inner}</div>}
            </li>
          );
        })}
      </ul>

      <h2 className="mb-2 mt-5 text-sm font-bold uppercase tracking-wide text-muted">Modül Testi</h2>
      <Card className="space-y-3">
        <div className="flex items-center gap-3">
          <div className="grid h-10 w-10 place-items-center rounded-xl bg-info/15 text-info">
            <ClipboardCheck size={20} />
          </div>
          <div className="flex-1">
            <p className="font-bold">{module.test.title}</p>
            <p className="text-xs text-muted">
              {module.test.items.length} soru · geçme: %{module.test.passScore}
              {bestScore !== undefined && ` · en iyi: %${bestScore}`}
            </p>
          </div>
        </div>
        <Button
          full
          variant={allLessonsDone ? 'primary' : 'secondary'}
          disabled={!unlocked}
          onClick={() => setTestMode(true)}
        >
          {bestScore !== undefined ? 'Testi tekrar çöz' : 'Teste başla'}
        </Button>
        {!allLessonsDone && unlocked && (
          <p className="text-center text-xs text-muted">İpucu: Önce dersleri bitir, sonra testi çöz.</p>
        )}
      </Card>
    </div>
  );
}

function QuizResult({
  score,
  passed,
  onRetry,
  onClose,
}: {
  score: number;
  passed: boolean;
  onRetry: () => void;
  onClose: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="mx-auto max-w-sm space-y-5 py-8 text-center"
    >
      <Landmark kind={passed ? 'gate' : 'peak'} className={cn('mx-auto h-auto w-40', !passed && 'opacity-60')} />
      <div>
        <h2 className="text-2xl font-extrabold">{passed ? 'Tebrikler, geçtin!' : 'Az kaldı!'}</h2>
        <p className="mt-1 text-muted">
          Puanın: <strong className="text-text">%{score}</strong>
        </p>
      </div>
      <div className={cn('rounded-2xl p-4 text-sm font-semibold', passed ? 'bg-teal/15 text-teal' : 'bg-warn/15 text-warn')}>
        {passed
          ? 'Bir sonraki modül açıldı. Harika gidiyorsun! +30 XP'
          : 'Yanlış yaptığın konuları tekrar et ve yeniden dene. Hata öğrenmenin parçası!'}
      </div>
      <div className="grid gap-2">
        <Button full onClick={onRetry}>
          <RotateCcw size={18} /> Tekrar dene
        </Button>
        <Button full variant="secondary" onClick={onClose}>
          Modüle dön
        </Button>
      </div>
    </motion.div>
  );
}
