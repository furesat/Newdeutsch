import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Check, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/primitives';
import { useStore } from '@/store/useStore';
import { cn } from '@/lib/utils';

const GOALS = [10, 20, 30];

export default function Onboarding() {
  const navigate = useNavigate();
  const finish = useStore((s) => s.finishOnboarding);
  const [stepIdx, setStepIdx] = useState(0);
  const [goal, setGoal] = useState(20);

  const steps = [
    {
      emoji: '🇦🇹',
      title: 'DeutschWeg’e hoş geldin!',
      body: 'Avusturya’ya giden yolda sıfırdan A1’e, Türkçe anlatımlı Almanca öğreneceksin. Hadi başlayalım!',
    },
    {
      emoji: '🎯',
      title: 'Hedefin net',
      body: 'A1 → A2 → B1 → B2: Avusturya’da üniversite ve yeni bir hayat. Her gün küçük adımlarla oraya yaklaşacaksın.',
    },
  ];

  const isGoalStep = stepIdx === steps.length;

  function nextStep() {
    if (stepIdx < steps.length) setStepIdx((s) => s + 1);
  }

  function start() {
    finish(goal);
    navigate('/', { replace: true });
  }

  return (
    <div className="flex min-h-[100dvh] flex-col bg-gradient-to-b from-primary/10 to-bg px-6 pb-8 pt-12">
      <div className="mx-auto mb-8 flex items-center gap-2">
        <div className="grid h-12 w-12 place-items-center rounded-2xl bg-primary text-xl font-black text-white">DW</div>
        <span className="text-xl font-extrabold">DeutschWeg <span className="text-primary">A1</span></span>
      </div>

      <div className="flex flex-1 flex-col items-center justify-center">
        <AnimatePresence mode="wait">
          {!isGoalStep ? (
            <motion.div
              key={stepIdx}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="text-center"
            >
              <div className="mb-6 text-7xl">{steps[stepIdx].emoji}</div>
              <h1 className="text-2xl font-extrabold">{steps[stepIdx].title}</h1>
              <p className="mx-auto mt-3 max-w-sm text-muted">{steps[stepIdx].body}</p>
            </motion.div>
          ) : (
            <motion.div
              key="goal"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="w-full max-w-sm text-center"
            >
              <div className="mb-4 text-6xl">⏱️</div>
              <h1 className="text-2xl font-extrabold">Günlük hedefin?</h1>
              <p className="mt-2 text-muted">İstediğin zaman değiştirebilirsin.</p>
              <div className="mt-6 space-y-3">
                {GOALS.map((g) => (
                  <button
                    key={g}
                    type="button"
                    onClick={() => setGoal(g)}
                    className={cn(
                      'flex w-full items-center justify-between rounded-2xl border px-5 py-4 text-left font-semibold transition-colors',
                      goal === g ? 'border-primary bg-primary-soft' : 'border-border bg-surface',
                    )}
                  >
                    <span>
                      {g} dakika / gün
                      <span className="ml-2 text-sm font-normal text-muted">
                        {g === 10 ? 'Hafif' : g === 20 ? 'Düzenli' : 'Yoğun'}
                      </span>
                    </span>
                    {goal === g && <Check size={20} className="text-primary" />}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="mx-auto w-full max-w-sm">
        {!isGoalStep ? (
          <Button full size="lg" onClick={nextStep}>
            Devam <ArrowRight size={18} />
          </Button>
        ) : (
          <Button full size="lg" onClick={start}>
            <Sparkles size={18} /> Yolculuğun başlıyor
          </Button>
        )}
        <div className="mt-4 flex justify-center gap-1.5">
          {[...steps, 'goal'].map((_, i) => (
            <span
              key={i}
              className={cn('h-1.5 rounded-full transition-all', i === stepIdx ? 'w-6 bg-primary' : 'w-1.5 bg-border')}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
