import { useHiddenEntry } from '@/lib/turkishOnly';
import { isModuleOpen } from '@/lib/moduleAccess';
import { lazy, Suspense, useState } from 'react';
import { Link } from 'react-router-dom';
import { Lock, Check, ArrowRight } from 'lucide-react';
import { COURSE, COURSE_A2, COURSE_B1, COURSE_EN_A1, contentLangOf, hasCourseInLang, moduleProgressPct } from '@/content/course';
import type { Course } from '@/types/content';
import { useC1 } from '@/content/c1';
import { useStore } from '@/store/useStore';
import { PageHeader } from '@/components/Layout';
import { ProgressBar, Skeleton, EmptyState } from '@/components/ui/primitives';
import { Icon } from '@/components/ui/Icon';
import { cn } from '@/lib/utils';
import { useCamUI } from '@/lib/camUI';
import { SCENES, c1Image, moduleThumb } from '@/lib/scenes';
import { useT } from '@/i18n';
import { VideoMark, VideoShelf } from '@/features/lesson/VideoShelf';
import { SceneImage } from '@/components/ui/SceneImage';

import { readCurriculumView, writeCurriculumView, type CurriculumView } from '@/lib/curriculumView';

const District = lazy(() => import('@/features/district/District'));
type View = CurriculumView;

export default function Curriculum() {
  const level = useStore((s) => s.settings.level);
  const courseLang = useStore((s) => s.settings.courseLang);
  const setSettings = useStore((s) => s.setSettings);
  const a1 = (courseLang ?? 'tr') === 'tr' ? COURSE : COURSE_EN_A1;
  const { t } = useT();
  const hidden = useHiddenEntry();
  const camTop = useCamUI();
  const [view, setViewState] = useState<View>(readCurriculumView);
  const setView = (v: View) => {
    setViewState(v);
    writeCurriculumView(v);
  };

  return (
    <div className="pb-4">
      <PageHeader
        title={t('nav.curriculum')}
        subtitle={level === 'C1' ? t('curriculum.subC1') : level === 'B1' ? t('curriculum.subB1', { n: COURSE_B1.modules.length }) : level === 'A2' ? t('curriculum.subA2', { n: COURSE_A2.modules.length }) : t('curriculum.subA1', { n: a1.modules.length })}
      />

      {camTop && (
        <div className="mb-3 px-4">
          <SceneImage src={SCENES.levels} eager className="photo-tile-static h-36 rounded-[26px]">
            <span className="relative flex h-full items-end p-4 text-[17px] font-bold text-white [text-shadow:0_2px_12px_rgba(0,0,0,0.45)]">
              {t('curriculum.banner')}
            </span>
          </SceneImage>
        </div>
      )}

      {!hidden('/gulben') && <div className="mb-4 px-4"><Link to="/gulben" className="card block p-4 font-bold text-primary">{t('gulben.entry')} →</Link></div>}

      {/* Seviye seçici — Müfredat tabı aktif seviyeye göre açılır */}
      <div className="mb-3 flex gap-2 px-4">
        {(['A1', 'A2', 'B1', 'C1'] as const).map((lv) => (
          <button
            key={lv}
            onClick={() => setSettings({ level: lv })}
            aria-pressed={level === lv}
            className={cn(
              'flex-1 rounded-xl border px-3 py-2 text-center text-sm font-bold transition-colors',
              level === lv ? 'border-primary bg-primary-soft text-primary' : 'border-border bg-surface text-muted hover:text-text',
            )}
          >
            {lv === 'A1' ? t('curriculum.a1') : lv === 'A2' ? t('curriculum.a2') : lv === 'B1' ? t('curriculum.b1') : t('curriculum.c1')}
          </button>
        ))}
      </div>

      {(courseLang ?? 'tr') !== 'tr' && (
        <p className="mx-4 mb-3 rounded-xl bg-surface-2 px-3 py-2 text-sm text-muted" role="note">
          {hasCourseInLang(level, 'en') ? t('curriculum.enPartial', { n: a1.modules.length }) : t('curriculum.trOnly')}
        </p>
      )}

      {level !== 'C1' && <VideoShelf className="mb-5 px-4" />}

      {level !== 'C1' && (
        <div className="mb-3 flex justify-end px-4" role="group" aria-label={t('curriculum.view')}>
          <div className="flex rounded-xl border border-border bg-surface p-0.5">
            {(['list', 'map'] as const).map((v) => (
              <button
                key={v}
                type="button"
                onClick={() => setView(v)}
                aria-pressed={view === v}
                className={cn('min-h-9 rounded-lg px-3 text-sm font-semibold', view === v ? 'bg-primary-soft text-primary' : 'text-muted hover:text-text')}
              >
                {v === 'list' ? t('curriculum.viewList') : t('curriculum.viewMap')}
              </button>
            ))}
          </div>
        </div>
      )}

      {level === 'C1' ? (
        <C1List />
      ) : view === 'map' ? (
        <Suspense fallback={<div className="px-4"><Skeleton className="h-96 w-full" /></div>}>
          <District course={level === 'A2' ? COURSE_A2 : level === 'B1' ? COURSE_B1 : a1} />
        </Suspense>
      ) : (
        <CourseList course={level === 'A2' ? COURSE_A2 : level === 'B1' ? COURSE_B1 : a1} />
      )}
    </div>
  );
}

function CourseList({ course }: { course: Course }) {
  const progress = useStore((s) => s.progress);
  const moduleLock = useStore((s) => s.settings.moduleLock);
  const cam = useCamUI();
  const { t, lang } = useT();
  return (
    <div className="relative px-4">
      <div className={cn('absolute bottom-6 top-6 w-0.5 bg-border', cam ? 'left-[2.84rem]' : 'left-[2.65rem]')} aria-hidden />
      <ul className="space-y-3">
        {course.modules.map((m) => {
          const unlocked = isModuleOpen(progress, { moduleLock }, m.id);
          const pct = moduleProgressPct(m, progress.completedLessons);
          const passed = (progress.quizScores[m.test.id] ?? 0) >= m.test.passScore;
          const complete = pct === 100 && passed;

          return (
            <li key={m.id}>
              <Link to={`/module/${m.id}`} aria-label={t('mod.aria', { t: lang === contentLangOf(m.id) ? m.title : m.titleDe })}>
                <div className="flex items-center gap-3">
                  {cam && moduleThumb(m.id) ? (
                    <SceneImage
                      src={moduleThumb(m.id)!}
                      className={cn('module-thumb z-10 h-[3.75rem] w-[3.75rem] shrink-0 rounded-2xl', !unlocked && 'module-thumb-locked')}
                    >
                      {(!unlocked || complete) && (
                        <span className="absolute inset-0 grid place-items-center bg-black/35 text-white">
                          {!unlocked ? <Lock size={18} aria-hidden /> : <Check size={22} strokeWidth={3} aria-hidden />}
                        </span>
                      )}
                    </SceneImage>
                  ) : (
                  <div
                    className={cn(
                      'relative z-10 grid h-[3.25rem] w-[3.25rem] shrink-0 place-items-center rounded-2xl border-2 transition-colors',
                      complete && 'border-teal bg-teal text-white',
                      !complete && unlocked && 'border-primary bg-primary text-white',
                      !unlocked && 'border-border bg-surface-2 text-muted',
                    )}
                  >
                    {!unlocked ? <Lock size={20} /> : complete ? <Check size={24} /> : <Icon name={m.icon} size={22} />}
                  </div>
                  )}
                  <div
                    className={cn(
                      'curriculum-row flex min-w-0 flex-1 items-center gap-3 rounded-2xl border p-3',
                      unlocked ? 'border-border bg-surface' : 'border-dashed border-border bg-surface/50',
                    )}
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-semibold text-muted">{t('mod.n', { n: m.order })}</span>
                        {complete && <span className="text-[10px] font-bold uppercase text-teal">{t('mod.done')}</span>}
                        <VideoMark lessons={m.lessons} className="ml-auto" />
                      </div>
                      <p className={cn('truncate font-bold', !unlocked && 'text-muted')} lang={lang === contentLangOf(m.id) ? undefined : 'de'}>{lang === contentLangOf(m.id) ? m.title : m.titleDe}</p>
                      <p className="truncate text-xs text-muted">{lang === contentLangOf(m.id) ? m.titleDe : m.title} · {t('mod.lessons', { n: m.lessons.length })}</p>
                      {unlocked && pct > 0 && <ProgressBar value={pct} className="mt-1.5 h-1.5" />}
                    </div>
                    {!unlocked && <span className="shrink-0 text-xs text-muted">{t('mod.preview')}</span>}
                  </div>
                </div>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function C1List() {
  const { modules, loading } = useC1();
  const completed = useStore((s) => s.progress.completedLessons);
  const { t } = useT();
  const cam = useCamUI();

  if (loading) {
    return (
      <div className="space-y-2 px-4">
        {Array.from({ length: 6 }).map((_, i) => <Skeleton key={i} className="h-16 w-full" />)}
      </div>
    );
  }
  if (modules.length === 0) {
    return (
      <div className="px-4">
        <EmptyState icon="📄" title={t('mod.c1Missing')} desc="public/c1/modules.md bulunamadı." />
      </div>
    );
  }

  return (
    <div className="relative px-4">
      <div className={cn('absolute bottom-6 top-6 w-0.5 bg-border', cam ? 'left-[2.84rem]' : 'left-[2.65rem]')} aria-hidden />
      <ul className="space-y-3">
        {modules.map((m) => {
          const done = m.lessons.filter((l) => completed[l.id]).length;
          const complete = m.lessons.length > 0 && done === m.lessons.length;
          const thumb = cam ? c1Image(m.num, 'thumb') : undefined;
          return (
            <li key={m.id}>
              <Link to={`/c1/module/${m.id}`} aria-label={t('mod.aria', { t: m.title })}>
                <div className="flex items-center gap-3">
                  {thumb ? (
                    <SceneImage src={thumb} className="module-thumb z-10 h-[3.75rem] w-[3.75rem] shrink-0 rounded-2xl">
                      <span
                        className={cn(
                          'absolute inset-0 grid place-items-center text-white',
                          complete ? 'bg-black/35' : 'items-end justify-start bg-gradient-to-t from-black/55 to-transparent p-1.5 text-[13px] font-extrabold',
                        )}
                      >
                        {complete ? <Check size={22} strokeWidth={3} aria-hidden /> : m.num}
                      </span>
                    </SceneImage>
                  ) : (
                  <div
                    className={cn(
                      'relative z-10 grid h-[3.25rem] w-[3.25rem] shrink-0 place-items-center rounded-2xl border-2 text-sm font-extrabold transition-colors',
                      complete ? 'border-teal bg-teal text-white' : 'border-primary bg-primary text-white',
                    )}
                  >
                    {complete ? <Check size={24} /> : m.num}
                  </div>
                  )}
                  <div className="curriculum-row flex min-w-0 flex-1 items-center gap-3 rounded-2xl border border-border bg-surface p-3">
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-semibold text-muted">{t('mod.c1n', { n: m.num })}</span>
                        {complete && <span className="text-[10px] font-bold uppercase text-teal">{t('mod.done')}</span>}
                      </div>
                      <p className="truncate font-bold">{m.title}</p>
                      <p className="truncate text-xs text-muted">
                        {t('mod.lessons', { n: m.lessons.length })}{done > 0 && ` · ${t('mod.lessonsDone', { a: done, b: m.lessons.length })}`}
                      </p>
                    </div>
                    <ArrowRight size={18} className="shrink-0 text-muted" />
                  </div>
                </div>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
