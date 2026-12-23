import { useMemo, useState } from 'react';
import { useAppLang, useT } from '@/i18n';
import { Link } from 'react-router-dom';
import { Settings as SettingsIcon, Flame, Zap, BookMarked, CheckCircle2, Target, Check, Pencil, Plus, Mail } from 'lucide-react';
import { useStore } from '@/store/useStore';
import { useAuth } from '@/lib/auth';
import { visibleProfiles } from '@/lib/profileOwner';
import { COURSE } from '@/content/course';
import { CAN_DO } from '@/content/cando';
import { ACHIEVEMENTS, levelInfo } from '@/lib/gamification';
import { badgeText } from '@/i18n/badges';
import { useCamUI } from '@/lib/camUI';
import { CountUp, ProgressTrail } from '@/components/ui/LineArt';
import { PageHeader } from '@/components/Layout';
import { Card } from '@/components/ui/primitives';
import { Avatar } from '@/components/ui/Avatar';
import { ProfileEditor } from '@/components/ProfileEditor';
import { Icon } from '@/components/ui/Icon';
import { todayStr, cn } from '@/lib/utils';
import { SceneImage } from '@/components/ui/SceneImage';
import { PORTRAITS, PORTRAIT_BANNER_FOCUS } from '@/lib/scenes';
import { doneCount, teamCourse } from '@/features/team/plan';
import { useMembership } from '@/lib/teamAccess';
import { LearningMetricsCard } from '@/features/profile/LearningMetricsCard';

export default function Profile() {
  const progress = useStore((s) => s.progress);
  const { t, lang } = useT();
  const toggleCanDo = useStore((s) => s.toggleCanDo);
  const allProfiles = useStore((s) => s.settings.profiles);
  const auth = useAuth();
  // Yalnızca bu hesabın (girişsizken: hesaba bağlı olmayan) profilleri.
  const profiles = useMemo(() => visibleProfiles(allProfiles, auth), [allProfiles, auth]);
  const activeProfileId = useStore((s) => s.settings.activeProfileId);
  const switchProfile = useStore((s) => s.switchProfile);
  const addProfile = useStore((s) => s.addProfile);
  const [editing, setEditing] = useState(false);
  const active = profiles.find((p) => p.id === activeProfileId) ?? profiles[0];
  const lvl = levelInfo(progress.xp);
  const cam = useCamUI();
  const canDoDone = CAN_DO.filter((c) => progress.canDo[c.id]).length;

  const appLang = useAppLang();
  const turkishCourse = useStore((st) => (st.settings.courseLang ?? 'tr') === 'tr');
  // Personelde sayaç personel kursunu gösterir (genel A1'in 43 dersini değil).
  const team = !!useMembership();
  const courseLang = useStore((st) => st.settings.courseLang);
  const course = team ? teamCourse(courseLang) : COURSE;
  const totalLessons = useMemo(() => course.modules.reduce((n, m) => n + m.lessons.length, 0), [course]);
  const doneLessons = team
    ? course.modules.reduce((n, m) => n + doneCount(m, progress.completedLessons), 0)
    : Object.values(progress.completedLessons).filter(Boolean).length;
  const accuracy = progress.exercisesAnswered
    ? Math.round((progress.exercisesCorrect / progress.exercisesAnswered) * 100)
    : 0;

  const calendar = useMemo(() => {
    const active = new Set(progress.activeDates);
    const days: { date: string; active: boolean; isToday: boolean }[] = [];
    const today = todayStr();
    for (let i = 34; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const s = todayStr(d);
      days.push({ date: s, active: active.has(s), isToday: s === today });
    }
    return days;
  }, [progress.activeDates]);

  const stats = [
    { icon: Flame, label: t('prof.streak'), n: progress.streakDays, suffix: progress.streakDays === 1 ? t('prof.day') : t('prof.days'), cls: 'text-warn' },
    { icon: Zap, label: 'XP', n: progress.xp, cls: 'text-primary' },
    { icon: BookMarked, label: t('prof.words'), n: progress.wordsLearned, cls: 'text-info' },
    { icon: CheckCircle2, label: t('prof.lessons'), n: doneLessons, suffix: `/${totalLessons}`, cls: 'text-teal' },
    { icon: Target, label: t('prof.accuracy'), n: accuracy, prefix: lang === 'tr' ? '%' : undefined, suffix: lang === 'de' || appLang === 'es' ? ' %' : lang === 'en' ? '%' : undefined, cls: 'text-die' },
  ];

  return (
    <div className="px-4 pb-4 pt-5">
      <PageHeader
        title={t('nav.profile')}
        subtitle={t('prof.sub', { n: lvl.level })}
        right={
          <Link to="/settings" aria-label={t('more.settings')} className="rounded-full p-2 text-muted hover:bg-surface-2">
            <SettingsIcon size={22} />
          </Link>
        }
      />

      {cam && <SceneImage src={PORTRAITS.kaffeeBalkon} className="photo-tile-static mb-3 h-48 rounded-[28px]" imgClassName={PORTRAIT_BANNER_FOCUS.kaffeeBalkon} />}

      {/* Identity card */}
      <Card className="mb-3 flex items-center gap-3">
        <Avatar profile={active} size={64} />
        <div className="min-w-0 flex-1">
          <p className="truncate text-lg font-extrabold">{active.name}</p>
          {active.email ? (
            <p className="flex items-center gap-1 truncate text-sm text-muted">
              <Mail size={13} /> {active.email}
            </p>
          ) : (
            <p className="text-sm text-muted">{t('prof.addEmail')}</p>
          )}
          {active.bio && <p className="mt-0.5 truncate text-xs text-muted">{active.bio}</p>}
        </div>
        <button
          onClick={() => setEditing(true)}
          aria-label={t('prof.edit')}
          className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-surface-2 text-muted hover:text-text"
        >
          <Pencil size={18} />
        </button>
      </Card>

      {auth.status === 'signedIn' && active?.ownerId !== auth.userId && (
        <p role="status" className="mb-3 rounded-xl bg-primary/10 p-3 text-sm">
          {t('auth.devViewing', { n: active?.name ?? '' })}
        </p>
      )}

      {/* Profile switcher */}
      <div className="mb-4 flex gap-2 overflow-x-auto pb-1 no-scrollbar">
        {profiles.map((p) => (
          <button
            key={p.id}
            onClick={() => void switchProfile(p.id)}
            className={cn(
              'flex shrink-0 items-center gap-2 rounded-full border py-1.5 pl-1.5 pr-3.5 text-sm font-semibold transition-colors',
              p.id === activeProfileId ? 'border-primary bg-primary-soft text-primary' : 'border-border bg-surface text-muted hover:bg-surface-2',
            )}
          >
            <Avatar profile={p} size={28} />
            <span className="max-w-[8rem] truncate">{p.name}</span>
          </button>
        ))}
        <button
          onClick={() => {
            const id = addProfile(
              auth.status === 'signedIn' ? { name: 'Yeni Profil', email: auth.email ?? '', ownerId: auth.userId } : { name: 'Yeni Profil' },
            );
            void switchProfile(id).then(() => setEditing(true));
          }}
          aria-label="Profil ekle"
          className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-dashed border-border text-muted hover:bg-surface-2"
        >
          <Plus size={20} />
        </button>
      </div>

      {/* Level card */}
      <Card className="mb-4 bg-gradient-to-br from-primary/10 to-surface">
        <div className="mb-2 flex items-center justify-between">
          <span className="font-bold">{t('prof.level', { n: lvl.level })}</span>
          <span className="text-sm text-muted">{lvl.intoLevel}/{lvl.needed} XP</span>
        </div>
        {cam ? (
          <ProgressTrail value={lvl.pct / 100} className="h-16 text-text" />
        ) : (
          <div className="h-2.5 w-full overflow-hidden rounded-full bg-surface-2">
            <div className="h-full rounded-full bg-primary transition-all" style={{ width: `${lvl.pct}%` }} />
          </div>
        )}
      </Card>

      {/* Stats grid */}
      {/* 3 + 2 düzeni: alt satırdaki iki kart boşluk bırakmadan satırı doldurur */}
      <div className="mb-5 grid grid-cols-6 gap-2">
        {stats.map((s, i) => (
          <Card key={s.label} className={cn('p-3 text-center', i < 3 ? 'col-span-2' : 'col-span-3')}>
            <s.icon size={20} className={cn('mx-auto', s.cls)} />
            <p className="mt-1 text-lg font-extrabold">
              {cam ? <CountUp value={s.n} prefix={s.prefix} suffix={s.suffix} /> : `${s.prefix ?? ''}${s.n}${s.suffix ?? ''}`}
            </p>
            <p className="text-xs text-muted">{s.label}</p>
          </Card>
        ))}
      </div>

      <LearningMetricsCard />

      {/* Streak calendar */}
      <section className="mb-5">
        <h2 className="mb-2 text-sm font-bold uppercase tracking-wide text-muted">{t('prof.calendar')}</h2>
        <Card>
          <div className="grid grid-cols-7 gap-1.5">
            {calendar.map((d, i) => (
              <div
                key={d.date}
                title={d.date}
                style={cam ? { animationDelay: `${i * 18}ms` } : undefined}
                className={cn(
                  'cal-cell aspect-square rounded-md',
                  d.active ? 'cal-active bg-teal' : 'bg-surface-2',
                  d.isToday && 'ring-2 ring-primary',
                )}
              />
            ))}
          </div>
          <p className="mt-2 text-xs text-muted">{t('prof.calHint', { c: cam ? t('prof.colored') : t('prof.green') })}</p>
        </Card>
      </section>

      {/* Achievements */}
      <section>
        <div className="mb-2 flex items-center justify-between">
          <h2 className="text-sm font-bold uppercase tracking-wide text-muted">{t('prof.badges')}</h2>
          <span className="text-xs font-semibold text-muted">
            {t('prof.badgesN', { a: progress.achievements.length, b: ACHIEVEMENTS.length })}
          </span>
        </div>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
          {ACHIEVEMENTS.map((a) => {
            const earned = progress.achievements.includes(a.id);
            return (
              <Card
                key={a.id}
                className={cn(
                  'flex flex-col items-center gap-2 p-4 text-center transition-all',
                  earned
                    ? 'border-primary/30 shadow-soft'
                    : 'opacity-40 grayscale',
                )}
              >
                <div
                  className={cn(
                    'grid h-12 w-12 place-items-center rounded-2xl transition-colors',
                    earned ? 'bg-primary-soft text-primary' : 'bg-surface-2 text-muted',
                  )}
                >
                  <Icon name={a.icon} size={24} />
                </div>
                <div>
                  <p className="text-xs font-bold leading-tight">{badgeText(a, appLang).title}</p>
                  <p className="mt-0.5 text-[10px] text-muted leading-tight">{badgeText(a, appLang).desc}</p>
                </div>
                {earned && (
                  <span className="rounded-full bg-teal/15 px-2 py-0.5 text-[10px] font-bold text-teal">
                    {t('prof.earned')}
                  </span>
                )}
              </Card>
            );
          })}
        </div>
      </section>

      {/* Can-Do metinleri Türkçedir; başka dilde öğrenene gösterilmez. */}
      {turkishCourse && (
      <section className="mt-5">
        <div className="mb-2 flex items-center justify-between">
          <h2 className="text-sm font-bold uppercase tracking-wide text-muted">{t('prof.cando')}</h2>
          <span className="text-xs font-semibold text-muted">{canDoDone}/{CAN_DO.length}</span>
        </div>
        <Card className="space-y-1.5 p-3">
          <p className="px-1 pb-1 text-xs text-muted">
            {t('prof.candoHint')}
          </p>
          {CAN_DO.map((c) => {
            const done = !!progress.canDo[c.id];
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => toggleCanDo(c.id, CAN_DO.length)}
                className={cn(
                  'flex w-full items-start gap-2.5 rounded-xl border px-3 py-2.5 text-left text-sm transition-colors',
                  done ? 'border-teal/50 bg-teal/10' : 'border-border bg-surface hover:bg-surface-2',
                )}
              >
                <span
                  className={cn(
                    'mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-md border',
                    done ? 'border-teal bg-teal text-white' : 'border-border',
                  )}
                >
                  {done && <Check size={14} />}
                </span>
                <span className={cn('flex-1', done && 'text-teal')}>
                  {c.label} <span className="text-xs text-muted">({c.moduleRef})</span>
                </span>
              </button>
            );
          })}
        </Card>
      </section>
      )}

      {editing && <ProfileEditor profile={active} onClose={() => setEditing(false)} />}
    </div>
  );
}
