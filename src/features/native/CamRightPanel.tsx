// Masaüstü Cam sağ paneli (xl+): günlük halkalar, tekrar çağrısı, haftalık konuşma, seviye yolu,
// günün resimli kelimesi ve son kaydedilen kelimeler. Ana sayfada halkalar ve resimli kelime ortada olduğundan gizli.
import { UpdateButton } from '@/components/UpdateButton';
import { Link, useLocation } from 'react-router-dom';
import { useLiveQuery } from 'dexie-react-hooks';
import { ArrowRight, BookOpen, Flame, Layers, Mic, Zap } from 'lucide-react';
import { useStore } from '@/store/useStore';
import { countDue, getAttemptsSince } from '@/lib/db';
import { levelInfo } from '@/lib/gamification';
import { ringValues, todayCounts, weekSpeakMinutes, SPEAK_GOAL_MIN, LESSON_GOAL } from '@/lib/dailyActivity';
import { ActivityRings, RING_COLORS } from '@/components/ui/ActivityRings';
import { ProgressTrail } from '@/components/ui/LineArt';
import { SceneImage } from '@/components/ui/SceneImage';
import { WeekSpeakCard } from '@/features/native/WeekSpeakCard';
import { WordImageCard } from '@/features/native/WordImageCard';
import { scene } from '@/lib/scenes';
import { useIsDark } from '@/lib/useIsDark';
import { useT } from '@/i18n';

function startOfDay(daysAgo = 0): number {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  d.setDate(d.getDate() - daysAgo);
  return d.getTime();
}

export function CamRightPanel() {
  const { t } = useT();
  const { pathname } = useLocation();
  const home = pathname === '/app';
  const dark = useIsDark();
  const progress = useStore((s) => s.progress);
  const favorites = useStore((s) => s.settings.favorites);
  const activeProfileId = useStore((s) => s.settings.activeProfileId);
  const due = useLiveQuery(() => countDue(), [activeProfileId], 0) ?? 0;
  const weekAttempts = useLiveQuery(() => getAttemptsSince(startOfDay(6)), [activeProfileId], []);
  const week = weekSpeakMinutes(weekAttempts);
  const speakMin = week[week.length - 1].min;
  const { reviews, lessons } = todayCounts(progress.today, new Date());
  const rings = ringValues({ reviews, due, lessons, speakMin });
  const lvl = levelInfo(progress.xp);

  const rows = [
    { label: t('home.review'), color: RING_COLORS.review, icon: Layers, value: due + reviews === 0 ? t('home.noCards') : t('home.cards', { a: reviews, b: reviews + due }) },
    { label: t('home.lesson'), color: RING_COLORS.lesson, icon: BookOpen, value: `${Math.min(lessons, LESSON_GOAL)} / ${LESSON_GOAL}` },
    { label: t('nav.speak'), color: RING_COLORS.speak, icon: Mic, value: t('home.minutes', { a: Math.floor(speakMin), b: SPEAK_GOAL_MIN }) },
  ];

  return (
    <aside className="side-panel hidden xl:flex w-[340px] shrink-0 flex-col sticky top-0 h-screen overflow-y-auto border-l border-border bg-surface z-30 px-4 py-5 gap-4 [&>*]:shrink-0">
      {!home && (
        <section className="glass rounded-[26px] p-4" aria-label={t('home.goal')}>
          <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-muted">{t('home.goal')}</p>
          <div className="mt-3 flex items-center gap-3">
            <ActivityRings
              values={rings}
              size={88}
              label={t('home.ringsAria', { a: Math.round(rings.review * 100), b: Math.round(rings.lesson * 100), c: Math.round(rings.speak * 100) })}
            />
            <ul className="min-w-0 flex-1 space-y-1.5">
              {rows.map((r) => (
                <li key={r.label} className="flex items-center gap-2">
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg" style={{ background: `${r.color}33`, color: r.color }}>
                    <r.icon size={14} aria-hidden />
                  </span>
                  <span className="min-w-0 leading-tight">
                    <span className="block text-[11px] text-muted">{r.label}</span>
                    <span className="block truncate text-[13px] font-semibold">{r.value}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <Link to="/review" className="glass relative block overflow-hidden rounded-[26px]">
        <SceneImage src={scene('lesson', dark)} className="!absolute inset-0 opacity-40" />
        <span className="relative flex items-center gap-3 p-4">
          <span className="min-w-0 flex-1">
            <span className="block text-[12px] font-semibold uppercase tracking-[0.12em] text-muted">{t('side.dueTitle')}</span>
            <span className="block text-4xl font-extrabold leading-tight">{due}</span>
            <span className="block text-xs text-muted">{due === 0 ? t('side.dueNone') : t('side.dueSome')}</span>
          </span>
          <span className="dusk-cta grid h-11 w-11 shrink-0 place-items-center rounded-full text-white">
            <ArrowRight size={19} aria-hidden />
          </span>
        </span>
      </Link>

      <section className="glass rounded-[26px] p-4" aria-label={t('side.level', { n: lvl.level })}>
        <div className="flex items-center justify-between">
          <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-muted">{t('side.level', { n: lvl.level })}</p>
          <span className="text-xs tabular-nums text-muted">{lvl.intoLevel}/{lvl.needed} XP</span>
        </div>
        <ProgressTrail value={lvl.pct / 100} className="mt-1 h-14 w-full text-text" />
        <div className="mt-1 flex flex-wrap gap-1.5">
          <span className="chip bg-warn/15 text-warn"><Flame size={13} /> {t('side.streak', { n: progress.streakDays })}</span>
          <span className="chip bg-primary-soft text-primary"><Zap size={13} /> {progress.xp} XP</span>
        </div>
      </section>

      {pathname !== '/sprechen' && <WeekSpeakCard days={week} />}
      {!home && <WordImageCard />}

      {favorites.length > 0 && (
        <section aria-label={t('side.words')}>
          <div className="mb-2 flex items-center justify-between px-1">
            <p className="flex items-center gap-1.5 text-[12px] font-semibold uppercase tracking-[0.12em] text-muted">
              <BookOpen size={13} /> {t('side.words')}
            </p>
            <Link to="/vocabulary" className="text-xs font-semibold text-primary">{t('side.wordsCount', { n: favorites.length })}</Link>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {[...favorites].reverse().slice(0, 10).map((de) => (
              <span key={de} lang="de" className="glass rounded-full px-3 py-1 text-[13px] font-semibold">{de}</span>
            ))}
          </div>
        </section>
      )}
      <UpdateButton className="mt-2" />
    </aside>
  );
}
