// Lebendiges Wien phase 1: modüller bir gece mahallesinin binaları (2.5D SVG, bağımlılık yok).
// Pencereler src/lib/brain/district.ts gücüne göre yanar; binaya dokununca modül açılır. Liste görünümü yerinde kalır.
import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import type { Course } from '@/types/content';
import { contentLangOf } from '@/content/course';
import { loadBrain } from '@/lib/brain/load';
import type { Brain } from '@/lib/brain/model';
import { BUILDING_SIGN, districtLights, litWindows, WINDOWS_PER_BUILDING, type ModuleLight } from '@/lib/brain/district';
import { BuildingArt, type Face } from './buildings';
import { EmblemDefs } from './emblems';
import { SkyBackground, StreetDecor, Weather, useViennaSky } from './SkyScene';
import type { MessageKey } from '@/i18n';
import { isModuleOpen } from '@/lib/moduleAccess';
import { useStore } from '@/store/useStore';
import { useT } from '@/i18n';

const W = 360;
// Bir sütunda iki bina arası: en yüksek bina (≈96 + çatı/kule) + ayak izi (2B) + bayrak + tabela çakışmasın.
const ROW = 262;
const TOP = 262;

function Building({ light, cx, by, label, order, locked, front }: { light: ModuleLight; cx: number; by: number; label: string; order: number; locked: boolean; front: Face }) {
  const sign = BUILDING_SIGN[light.kind];
  const signW = Math.max(70, sign.length * 6.6 + 14);
  return (
    <g opacity={locked ? 0.45 : 1}>
      <BuildingArt kind={light.kind} cx={cx} by={by} strength={light.strength} front={front} complete={light.complete} delay={(order % 5) * 0.45} />
      <rect x={cx - signW / 2} y={by + 9} width={signW} height={19} rx={5} fill="#0E1328" stroke="#3A4470" />
      <text x={cx} y={by + 22.5} textAnchor="middle" fontSize={11} fontWeight={700} fill="#F3E3B5" lang="de">
        {sign}
      </text>
      <circle cx={cx - signW / 2 - 12} cy={by + 18.5} r={9} fill="#0E1328" stroke="#3A4470" />
      <text x={cx - signW / 2 - 12} y={by + 22.5} textAnchor="middle" fontSize={11} fontWeight={700} fill="#E6E9F5">
        {order}
      </text>
      <title>{label}</title>
    </g>
  );
}


export function District({ course, now }: { course: Course; now?: Date }) {
  const { t, lang } = useT();
  const sky = useViennaSky(now);
  const progress = useStore((s) => s.progress);
  const moduleLock = useStore((s) => s.settings.moduleLock);
  const profileId = useStore((s) => s.settings.activeProfileId);
  const [brain, setBrain] = useState<Brain | undefined>();
  useEffect(() => {
    let alive = true;
    loadBrain(course)
      .then((b) => alive && setBrain(b))
      .catch(() => alive && setBrain(undefined)); // ışıklar yalnız ilerlemeden yanar
    return () => {
      alive = false;
    };
  }, [course, profileId, progress.completedLessons]);
  const lights = useMemo(
    () => districtLights(course, { brain, completed: progress.completedLessons, quizScores: progress.quizScores }),
    [course, brain, progress.completedLessons, progress.quizScores],
  );
  const rows = Math.ceil(course.modules.length / 2);
  const H = TOP + (rows - 1) * ROW + ROW / 2 + 44;

  return (
    <div className="px-4">
      <p className="mb-1 text-sm font-semibold" role="status">
        {t('viertel.now', {
          phase: t(`viertel.phase.${sky.phase}` as MessageKey),
          season: t(`viertel.season.${sky.season}` as MessageKey),
        })}
        {sky.event && ` · ${t(`viertel.event.${sky.event}` as MessageKey)}`}
      </p>
      <p className="mb-2 text-sm text-muted">{t('viertel.hint')}</p>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="district mx-auto block w-full max-w-[520px] rounded-[22px]"
        role="group"
        aria-label={t('viertel.title')}
      >
        <EmblemDefs />
        <SkyBackground sky={sky} W={W} H={H} />
        <rect x={W / 2 - 24} y={70} width={48} height={H - 70} fill="#3A4166" />
        <rect x={W / 2 - 18} y={70} width={36} height={H - 70} fill="#2B3150" />
        <line x1={W / 2} y1={76} x2={W / 2} y2={H} stroke="#8A93B8" strokeWidth={2} strokeDasharray="10 12" />
        <StreetDecor sky={sky} W={W} TOP={TOP} ROW={ROW} rows={rows} />
        {course.modules.map((m, i) => {
          const light = lights[i];
          const col = i % 2;
          const row = Math.floor(i / 2);
          const cx = col === 0 ? 92 : W - 92;
          const by = TOP + row * ROW + (col === 0 ? 0 : ROW / 2);
          const title = lang === contentLangOf(m.id) ? m.title : m.titleDe;
          const locked = !isModuleOpen(progress, { moduleLock }, m.id);
          const label = t(locked ? 'viertel.ariaLocked' : 'viertel.aria', {
            place: BUILDING_SIGN[light.kind],
            m: title,
            a: light.lessonsDone,
            b: light.lessonsTotal,
            p: Math.round((litWindows(light.strength) / WINDOWS_PER_BUILDING) * 100),
          });
          return (
            <Link key={m.id} to={`/module/${m.id}`} aria-label={label}>
              <Building light={light} cx={cx} by={by} label={label} order={m.order} locked={locked} front={col === 0 ? 'r' : 'l'} />
            </Link>
          );
        })}
        <Weather sky={sky} W={W} H={H} />
      </svg>
    </div>
  );
}

export default District;
