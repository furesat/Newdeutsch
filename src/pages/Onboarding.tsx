import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Check, GraduationCap, Sparkles, Timer } from 'lucide-react';
import { Button } from '@/components/ui/primitives';
import { useStore } from '@/store/useStore';
import { cn } from '@/lib/utils';
import { useCamUI } from '@/lib/camUI';
import { ActivityRings, RING_COLORS } from '@/components/ui/ActivityRings';
import { DachSkyline } from '@/components/ui/Landmarks';

const GOALS = [10, 20, 30];

/** Uygulama simgesiyle aynı marka işareti. */
function BrandMark({ size = 96 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden>
      <defs>
        <linearGradient id="dw-g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#E63946" />
          <stop offset="1" stopColor="#C1293C" />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="60" height="60" rx="16" fill="url(#dw-g)" />
      <circle cx="32" cy="32" r="19" fill="#fff" />
      <path d="M22 38 L32 24 L42 38" fill="none" stroke="#2A9D8F" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Cam görünümde adım başına görsel (emoji yerine). */
function CamHero({ step }: { step: number }) {
  if (step === 0)
    return (
      <div className="mb-6 flex flex-col items-center gap-6">
        <div className="mic-breath grid h-32 w-32 place-items-center rounded-[36px]">
          <BrandMark size={112} />
        </div>
        <DachSkyline className="h-12 w-auto opacity-80" />
      </div>
    );
  if (step === 1)
    return (
      <div className="mb-6 flex flex-col items-center gap-3">
        <ActivityRings values={{ review: 0.85, lesson: 0.6, speak: 0.4 }} size={132} label="Günlük üç halka" />
        <div className="flex gap-3 text-[13px] font-semibold text-muted">
          {[
            ['Tekrar', RING_COLORS.review],
            ['Ders', RING_COLORS.lesson],
            ['Sprechen', RING_COLORS.speak],
          ].map(([l, c]) => (
            <span key={l} className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full" style={{ background: c }} aria-hidden />
              {l}
            </span>
          ))}
        </div>
      </div>
    );
  const Icon = step === 2 ? GraduationCap : Timer;
  return (
    <div className="glass mx-auto mb-6 grid h-20 w-20 place-items-center rounded-[26px]">
      <Icon size={34} strokeWidth={1.8} aria-hidden />
    </div>
  );
}

export default function Onboarding() {
  const navigate = useNavigate();
  const finish = useStore((s) => s.finishOnboarding);
  const setSettings = useStore((s) => s.setSettings);
  const [stepIdx, setStepIdx] = useState(0);
  const [goal, setGoal] = useState(20);
  const [level, setLevel] = useState<'A1' | 'C1'>('A1');
  const cam = useCamUI();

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

  const levelStepIdx = steps.length;
  const goalStepIdx = steps.length + 1;
  const isLevelStep = stepIdx === levelStepIdx;
  const isGoalStep = stepIdx === goalStepIdx;

  function nextStep() {
    if (stepIdx < goalStepIdx) setStepIdx((s) => s + 1);
  }

  function start() {
    setSettings({ level });
    finish(goal);
    navigate('/', { replace: true });
  }

  return (
    <div className={cn('flex min-h-[100dvh] flex-col px-6 pb-8 pt-12', !cam && 'bg-gradient-to-b from-primary/10 to-bg')}>
      <div className={cn('mx-auto mb-8 flex items-center gap-2', cam && 'invisible')}>
        <div className="grid h-12 w-12 place-items-center rounded-2xl bg-primary text-xl font-black text-white">DW</div>
        <span className="text-xl font-extrabold">DeutschWeg <span className="text-primary">A1</span></span>
      </div>

      <div className="flex flex-1 flex-col items-center justify-center">
        <AnimatePresence mode="wait">
          {!isLevelStep && !isGoalStep ? (
            <motion.div
              key={stepIdx}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="text-center"
            >
              {cam ? <CamHero step={stepIdx} /> : <div className="mb-6 text-7xl">{steps[stepIdx].emoji}</div>}
              <h1 className={cn('font-extrabold', cam ? 'text-[30px] leading-9 tracking-tight' : 'text-2xl')}>{steps[stepIdx].title}</h1>
              <p className="mx-auto mt-3 max-w-sm text-muted">{steps[stepIdx].body}</p>
            </motion.div>
          ) : isLevelStep ? (
            <motion.div
              key="level"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="w-full max-w-sm text-center"
            >
              {cam ? <CamHero step={2} /> : <div className="mb-4 text-6xl">🎯</div>}
              <h1 className="text-2xl font-extrabold">Hangi seviyeden başlamak istersin?</h1>
              <p className="mt-2 text-muted">A1 bitirmen gerekmez — istersen doğrudan C1'e başlayabilirsin. Sonra ayarlardan değiştirebilirsin.</p>
              <div className="mt-6 space-y-3">
                {([
                  { v: 'A1', t: 'A1 — Sıfırdan', d: 'Temellerden adım adım' },
                  { v: 'C1', t: 'C1 — İleri seviye', d: 'Üniversite & akademik ifade' },
                ] as const).map((o) => (
                  <button
                    key={o.v}
                    type="button"
                    onClick={() => setLevel(o.v)}
                    className={cn(
                      'flex w-full items-center justify-between rounded-2xl border px-5 py-4 text-left font-semibold transition-colors',
                      cam
                        ? cn('glass rounded-[22px]', level === o.v && 'ring-2 ring-text/70')
                        : level === o.v
                          ? 'border-primary bg-primary-soft'
                          : 'border-border bg-surface',
                    )}
                  >
                    <span>
                      {o.t}
                      <span className="ml-2 block text-sm font-normal text-muted">{o.d}</span>
                    </span>
                    {level === o.v && <Check size={20} className={cam ? 'text-text' : 'text-primary'} />}
                  </button>
                ))}
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="goal"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="w-full max-w-sm text-center"
            >
              {cam ? <CamHero step={3} /> : <div className="mb-4 text-6xl">⏱️</div>}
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
                      cam
                        ? cn('glass rounded-[22px]', goal === g && 'ring-2 ring-text/70')
                        : goal === g
                          ? 'border-primary bg-primary-soft'
                          : 'border-border bg-surface',
                    )}
                  >
                    <span>
                      {g} dakika / gün
                      <span className="ml-2 text-sm font-normal text-muted">
                        {g === 10 ? 'Hafif' : g === 20 ? 'Düzenli' : 'Yoğun'}
                      </span>
                    </span>
                    {goal === g && <Check size={20} className={cam ? 'text-text' : 'text-primary'} />}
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
          {[...steps, 'level', 'goal'].map((_, i) => (
            <span
              key={i}
              className={cn(
                'h-1.5 rounded-full transition-all',
                i === stepIdx ? cn('w-6', cam ? 'bg-text' : 'bg-primary') : 'w-1.5 bg-border',
              )}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
