import { useState } from 'react';
import { CourseLangPicker } from '@/features/course/CourseLangPicker';
import type { CourseLang } from '@/types/progress';
import { getLang, translate, useT } from '@/i18n';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/primitives';
import { useStore } from '@/store/useStore';
import { cn } from '@/lib/utils';
import { useCamUI } from '@/lib/camUI';
import { ActivityRings, RING_COLORS } from '@/components/ui/ActivityRings';
import { DachSkyline } from '@/components/ui/Landmarks';
import { BrandMark, BrandWordmark } from '@/components/ui/BrandMark';
import { SceneImage } from '@/components/ui/SceneImage';
import { PORTRAITS, PORTRAIT_FOCUS } from '@/lib/scenes';
import { backfillJourney, courseLevelFor } from '@/lib/journey';
import { saveJourney } from '@/lib/db';
import { JourneySetup } from '@/features/journey/JourneySetup';
import { DeinWeg } from '@/features/journey/DeinWeg';
import type { JourneyProfile } from '@/types/journey';

/** Cam görünümde adım başına görsel (emoji yerine). */
function CamHero({ step }: { step: number }) {
  if (step === 0)
    return (
      <div className="mb-6 flex flex-col items-center gap-5">
        <SceneImage src={PORTRAITS.gSelfie} eager className="hero-scene h-64 w-full max-w-sm rounded-[30px]" imgClassName={PORTRAIT_FOCUS}>
          <span className="relative flex h-full items-end justify-between p-4">
            <span lang="de" className="text-[26px] font-bold text-white">Hallo!</span>
            <BrandMark size={52} />
          </span>
        </SceneImage>
        <DachSkyline className="h-10 w-auto opacity-80" />
      </div>
    );
  if (step === 1)
    return (
      <div className="mb-6 flex flex-col items-center gap-3">
        <ActivityRings values={{ review: 0.85, lesson: 0.6, speak: 0.4 }} size={132} label={translate(getLang(), 'onb.rings')} />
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
  return null;
}

export default function Onboarding() {
  const navigate = useNavigate();
  const finish = useStore((s) => s.finishOnboarding);
  const setSettings = useStore((s) => s.setSettings);
  const profileId = useStore((s) => s.settings.activeProfileId);
  const currentLevel = useStore((s) => s.settings.level);
  const [stepIdx, setStepIdx] = useState(0);
  const [initial] = useState(() => backfillJourney(profileId, { level: currentLevel, dailyGoalMinutes: 20 }));
  const [journey, setJourney] = useState<JourneyProfile | null>(null);
  const cam = useCamUI();
  const { t, lang } = useT();
  const storedCourseLang = useStore((s) => s.settings.courseLang);
  // Varsayılan: kayıtlı seçim İngilizceyse ya da arayüz İngilizceyse İngilizce anlatım, değilse Türkçe.
  const [courseLang, setCourseLang] = useState<CourseLang>(() => (storedCourseLang === 'en' || lang === 'en' ? 'en' : 'tr'));

  const steps = [
    {
      emoji: '🇦🇹',
      title: t('onb.welcome'),
      body: t('onb.welcomeBody'),
    },
    {
      emoji: '🎯',
      title: t('onb.goalTitle'),
      body: t('onb.goalBody'),
    },
  ];
  const setupIdx = steps.length;
  const summaryIdx = steps.length + 1;

  async function saved(j: JourneyProfile) {
    const stored = await saveJourney(j, profileId);
    setJourney(stored);
    setStepIdx(summaryIdx);
  }

  function start() {
    if (!journey) return;
    setSettings({ level: courseLevelFor(journey.currentLevel), courseLang });
    finish(journey.dailyGoalMinutes);
    navigate('/app', { replace: true });
  }

  return (
    <div className={cn('flex min-h-[100dvh] flex-col px-6 pb-8 pt-12', !cam && 'bg-gradient-to-b from-primary/10 to-bg')}>
      <div className={cn('mx-auto mb-8 flex items-center gap-2', cam && 'invisible')}>
        <BrandMark size={48} />
        <span className="text-xl"><BrandWordmark /></span>
      </div>

      {stepIdx === setupIdx ? (
        <JourneySetup initial={initial} includeDailyGoal onDone={saved} />
      ) : stepIdx === summaryIdx && journey ? (
        <div className="mx-auto flex w-full max-w-sm flex-1 flex-col">
          <div className="flex-1">
            <h1 className="sr-only">{t('jr.title')}</h1>
            <DeinWeg journey={journey} />
          </div>
          <Button full size="lg" className="mt-6" onClick={start}>
            <Sparkles size={18} /> {t('onb.start')}
          </Button>
        </div>
      ) : (
        <>
          <div className="flex flex-1 flex-col items-center justify-center">
            <AnimatePresence mode="wait">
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
                {stepIdx === 1 && (
                  <div className="mx-auto mt-6 max-w-sm text-left">
                    <p className="mb-2 text-sm font-semibold">{t('cl.title')}</p>
                    <CourseLangPicker value={courseLang} onChange={setCourseLang} />
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
          <div className="mx-auto w-full max-w-sm">
            <Button full size="lg" onClick={() => setStepIdx((s) => s + 1)}>
              {t('ex.continue')} <ArrowRight size={18} />
            </Button>
            <div className="mt-4 flex justify-center gap-1.5" aria-hidden>
              {[0, 1, 2].map((i) => (
                <span
                  key={i}
                  className={cn('h-1.5 rounded-full transition-all', i === stepIdx ? cn('w-6', cam ? 'bg-text' : 'bg-primary') : 'w-1.5 bg-border')}
                />
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
