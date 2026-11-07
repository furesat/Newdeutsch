// Lebendiges Wien phase 1: modüller bir gece mahallesinin binaları (2.5D SVG, bağımlılık yok).
// Pencereler src/lib/brain/district.ts gücüne göre yanar; binaya dokununca modül açılır. Liste görünümü yerinde kalır.
import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import type { Course } from '@/types/content';
import { contentLangOf } from '@/content/course';
import { loadBrain } from '@/lib/brain/load';
import type { Brain } from '@/lib/brain/model';
import { BUILDING_SIGN, districtLights, litWindows, WINDOWS_PER_BUILDING, type BuildingKind, type ModuleLight } from '@/lib/brain/district';
import { isModuleOpen } from '@/lib/moduleAccess';
import { useStore } from '@/store/useStore';
import { useT } from '@/i18n';

const W = 360;
// Bir sütunda iki bina arası: en yüksek bina (≈100) + çatı (2B) + bayrak (26) + tabela (≈30) çakışmasın.
const ROW = 222;
const TOP = 196;
const A = 58; // ayak izi yarım genişlik
const B = 29; // ayak izi yarım derinlik

type P = [number, number];
const pt = (p: P) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`;
const add = (p: P, q: P, k = 1): P => [p[0] + q[0] * k, p[1] + q[1] * k];

const STYLE: Record<BuildingKind, { h: number; left: string; right: string; roof: string }> = {
  school: { h: 78, left: '#8C6A4F', right: '#A9825F', roof: '#C25B4A' },
  cafe: { h: 56, left: '#6E5A7E', right: '#8A729C', roof: '#D9A441' },
  amt: { h: 88, left: '#7A7F8C', right: '#979DAB', roof: '#5C7F6B' },
  home: { h: 60, left: '#9C6B5A', right: '#BE8670', roof: '#7A3B33' },
  bakery: { h: 53, left: '#B08A52', right: '#CFA768', roof: '#8B4A2B' },
  restaurant: { h: 54, left: '#7B5A44', right: '#987158', roof: '#3F6E4E' },
  shop: { h: 49, left: '#4F6E8C', right: '#628AAE', roof: '#E0B23C' },
  flat: { h: 94, left: '#8E7F6A', right: '#AE9D84', roof: '#5A4E42' },
  station: { h: 65, left: '#5E6B78', right: '#768796', roof: '#A23B3B' },
  cinema: { h: 61, left: '#5A3F5E', right: '#764F7B', roof: '#E25C7A' },
  office: { h: 99, left: '#4E6276', right: '#647D95', roof: '#9AA7B5' },
  doctor: { h: 70, left: '#8FA0A8', right: '#B4C3CA', roof: '#3F8C7A' },
  clothes: { h: 56, left: '#7F5B6E', right: '#9E738A', roof: '#C9A0DC' },
  hotel: { h: 95, left: '#6B5B45', right: '#8A7659', roof: '#C9A14A' },
  exam: { h: 82, left: '#4D5D7A', right: '#647799', roof: '#C8102E' },
  bank: { h: 76, left: '#7D8590', right: '#9CA4AF', roof: '#3E5C76' },
  park: { h: 0, left: '#2F5B3A', right: '#3B7048', roof: '#4C8A58' },
  kiosk: { h: 42, left: '#6F5E3E', right: '#8E7A51', roof: '#B03030' },
  museum: { h: 85, left: '#A69A86', right: '#C4B8A3', roof: '#6D7F8E' },
};
const LIT = '#FFD66B';
const DARK = '#232A47';

/** Pencere dörtgeni: yüzün başı `from`, yön `dir`, yükseklik h; u/v yüzdeki konum (0–1). */
function windowAt(from: P, dir: P, h: number, u: number, v: number): string {
  const du = 0.24;
  const dv = 0.17;
  const p = add(add(from, dir, u), [0, -v * h]);
  return [p, add(p, dir, du), add(add(p, dir, du), [0, -dv * h]), add(p, [0, -dv * h])].map(pt).join(' ');
}

function Building({ light, cx, by, label, order, locked }: { light: ModuleLight; cx: number; by: number; label: string; order: number; locked: boolean }) {
  const s = STYLE[light.kind];
  const lit = litWindows(light.strength);
  const L: P = [cx - A, by - B];
  const Bt: P = [cx, by];
  const R: P = [cx + A, by - B];
  const T: P = [cx, by - 2 * B];
  const up = (p: P): P => [p[0], p[1] - s.h];
  const sign = BUILDING_SIGN[light.kind];
  const signW = Math.max(70, sign.length * 6.6 + 14);
  // Işık sırası: alt kattan yukarı, sol ve sağ yüz dönüşümlü.
  const slots: { face: 'l' | 'r'; u: number; v: number }[] = [];
  for (const v of [0.12, 0.42, 0.72]) for (const u of [0.18, 0.58]) for (const face of ['l', 'r'] as const) slots.push({ face, u, v });

  return (
    <g opacity={locked ? 0.45 : 1}>
      <polygon points={[L, Bt, R, T].map(pt).join(' ')} fill="#0E1328" opacity={0.55} transform="translate(0,6)" />
      {light.kind === 'park' ? (
        <>
          <polygon points={[L, Bt, R, T].map(pt).join(' ')} fill={s.roof} />
          {[[-22, -30], [18, -22], [-2, -44]].map(([dx, dy], i) => (
            <g key={i}>
              <rect x={cx + dx - 2} y={by + dy - 4} width={4} height={14} fill="#5A3E2B" />
              <circle cx={cx + dx} cy={by + dy - 10} r={13} fill={s.right} />
            </g>
          ))}
          {[[-40, -28], [36, -30], [0, -12]].map(([dx, dy], i) => (
            <g key={`lamp${i}`}>
              <rect x={cx + dx - 1} y={by + dy - 22} width={2} height={22} fill="#9AA3C0" />
              <circle cx={cx + dx} cy={by + dy - 24} r={4} fill={i < Math.round((lit / WINDOWS_PER_BUILDING) * 3) ? LIT : DARK} />
            </g>
          ))}
        </>
      ) : (
        <>
          <polygon points={[L, Bt, up(Bt), up(L)].map(pt).join(' ')} fill={s.left} />
          <polygon points={[Bt, R, up(R), up(Bt)].map(pt).join(' ')} fill={s.right} />
          <polygon points={[up(L), up(Bt), up(R), up(T)].map(pt).join(' ')} fill={s.roof} />
          {slots.map((w, i) => (
            <polygon
              key={i}
              points={w.face === 'l' ? windowAt(L, [A, B], s.h, w.u, w.v) : windowAt(Bt, [A, -B], s.h, w.u, w.v)}
              fill={i < lit ? LIT : DARK}
              className={i < lit ? 'district-lit' : undefined}
            />
          ))}
        </>
      )}
      {light.complete && (
        <g transform={`translate(${up(T)[0]},${up(T)[1]})`}>
          <rect x={-1} y={-26} width={2} height={26} fill="#E6E9F5" />
          <rect x={1} y={-26} width={16} height={4} fill="#C8102E" />
          <rect x={1} y={-22} width={16} height={4} fill="#FFFFFF" />
          <rect x={1} y={-18} width={16} height={4} fill="#C8102E" />
        </g>
      )}
      <circle cx={up(T)[0]} cy={up(T)[1] + B} r={9} fill="#0E1328" opacity={0.75} />
      <text x={up(T)[0]} y={up(T)[1] + B + 4} textAnchor="middle" fontSize={11} fontWeight={700} fill="#E6E9F5">
        {order}
      </text>
      <rect x={cx - signW / 2} y={by + 8} width={signW} height={19} rx={5} fill="#0E1328" stroke="#3A4470" />
      <text x={cx} y={by + 21.5} textAnchor="middle" fontSize={11} fontWeight={700} fill="#F3E3B5" lang="de">
        {sign}
      </text>
      <title>{label}</title>
    </g>
  );
}

const STARS = Array.from({ length: 28 }, (_, i) => [((i * 97) % 340) + 10, ((i * 53) % 46) + 8, i % 3 === 0 ? 1.4 : 0.9] as const);

export function District({ course }: { course: Course }) {
  const { t, lang } = useT();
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
      <p className="mb-2 text-sm text-muted">{t('viertel.hint')}</p>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="district mx-auto block w-full max-w-[520px] rounded-[22px]"
        role="group"
        aria-label={t('viertel.title')}
      >
        <rect width={W} height={H} fill="#141A33" />
        {STARS.map(([x, y, r], i) => (
          <circle key={i} cx={x} cy={y} r={r} fill="#C9D2F5" opacity={0.7} />
        ))}
        <rect x={W / 2 - 18} y={70} width={36} height={H - 70} fill="#2B3150" />
        <line x1={W / 2} y1={76} x2={W / 2} y2={H} stroke="#8A93B8" strokeWidth={2} strokeDasharray="10 12" />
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
              <Building light={light} cx={cx} by={by} label={label} order={m.order} locked={locked} />
            </Link>
          );
        })}
      </svg>
    </div>
  );
}

export default District;
