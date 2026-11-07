// Lebendiges Wien phase 3: mahalle görünümünü seçen öğrenci için ders, modülün binasının sahnesinde açılır.
// Üstte küçük bir sahne şeridi: o bina (rozetiyle), şu anki Viyana gökyüzü ve mevsim ağaçları. Süs; içerik değişmez.
import { useEffect, useMemo, useState } from 'react';
import type { Module } from '@/types/content';
import { BUILDING_SIGN, buildingKind, moduleLight } from '@/lib/brain/district';
import { loadBrain } from '@/lib/brain/load';
import type { Brain } from '@/lib/brain/model';
import { SKY_COLORS } from '@/lib/brain/sky';
import { courseOfModule } from '@/content/course';
import { useStore } from '@/store/useStore';
import { useT, type MessageKey } from '@/i18n';
import { BuildingArt } from './buildings';
import { EmblemDefs } from './emblems';
import { Tree, groundColor, useViennaSky } from './SkyScene';

const W = 360;
const H = 150;

export function LessonScene({ module, now }: { module: Module; now?: Date }) {
  const { t } = useT();
  const sky = useViennaSky(now);
  const completed = useStore((s) => s.progress.completedLessons);
  const quizScores = useStore((s) => s.progress.quizScores);
  const profileId = useStore((s) => s.settings.activeProfileId);
  const [brain, setBrain] = useState<Brain | undefined>();
  useEffect(() => {
    let alive = true;
    loadBrain(courseOfModule(module.id))
      .then((b) => alive && setBrain(b))
      .catch(() => alive && setBrain(undefined));
    return () => {
      alive = false;
    };
  }, [module.id, profileId]);
  const light = useMemo(() => moduleLight(module, { brain, completed, quizScores }), [module, brain, completed, quizScores]);
  const kind = buildingKind(module.id);
  if (!kind) return null;
  const place = BUILDING_SIGN[kind];
  const phase = t(`viertel.phase.${sky.phase}` as MessageKey);
  const season = t(`viertel.season.${sky.season}` as MessageKey);
  const [top, bottom] = SKY_COLORS[sky.phase];
  const night = sky.phase === 'night';
  const ground = groundColor(sky);
  return (
    <figure className="relative mb-4 overflow-hidden rounded-[20px]" aria-label={t('scene.aria', { place, phase, season })}>
      <svg viewBox={`0 0 ${W} ${H}`} className="block w-full" aria-hidden>
        <EmblemDefs />
        <defs>
          <linearGradient id="lesson-scene-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={top} />
            <stop offset="0.7" stopColor={bottom} />
          </linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#lesson-scene-sky)" />
        <rect y={118} width={W} height={H - 118} fill={ground} />
        <rect y={126} width={W} height={10} fill="#2B3150" opacity={0.85} />
        <path d={`M0 131 H${W}`} stroke="#8A93B8" strokeWidth={1} strokeDasharray="8 10" />
        {night
          ? [[220, 18], [262, 34], [300, 14], [330, 40], [244, 56]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={0.9} fill="#C9D2F5" />)
          : null}
        {night ? (
          <g transform="translate(326 26)">
            <circle r={10} fill="#F3EED8" />
            <circle cx={4} cy={-3} r={9} fill={top} />
          </g>
        ) : (
          <circle cx={sky.phase === 'dawn' ? 220 : 326} cy={sky.phase === 'day' ? 26 : 92} r={12} fill={sky.phase === 'day' ? '#FFE27A' : '#FFB36B'} opacity={0.95} />
        )}
        <Tree x={232} y={124} season={sky.season} />
        <Tree x={300} y={122} season={sky.season} />
        <g transform="translate(30 21.2) scale(0.6)">
          <BuildingArt kind={kind} cx={100} by={200} strength={light.strength} front="r" complete={light.complete} />
        </g>
        {sky.season === 'winter' &&
          [[150, 20], [190, 60], [260, 80], [340, 70], [20, 40], [120, 100]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={1.3} fill="#FFFFFF" opacity={0.85} />)}
      </svg>
      <figcaption className="absolute bottom-2 right-3 max-w-[55%] text-right text-white [text-shadow:0_1px_6px_rgba(0,0,0,0.6)]">
        <span className="block text-[15px] font-extrabold leading-tight" lang="de">
          {place}
        </span>
        <span className="block text-xs font-semibold opacity-90">{t('scene.at', { phase, season })}</span>
      </figcaption>
    </figure>
  );
}

export default LessonScene;
