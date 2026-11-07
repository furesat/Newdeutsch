// Lebendiges Wien — bina çizimleri (2.5D SVG, bağımlılık yok).
// Her cephe düz bir "ön görünüş" olarak çizilir ve izometrik yüze affine matrisle yapıştırılır; böylece tabela,
// tente, sütun ve pencereler binanın yüzeyine oturur. Her bina türünün kendi çatısı, cephesi ve ayrıntısı vardır;
// pencere ışıkları beyindeki güçle (strength) yanar.
import type { ReactNode } from 'react';
import type { BuildingKind } from '@/lib/brain/district';
import { Emblem } from './emblems';

export const A = 62; // ayak izi yarım genişlik (ekran)
export const B = 31; // ayak izi yarım derinlik
export const F = Math.hypot(A, B); // yüz genişliği (cephe koordinatı)

type P = [number, number];
export type Face = 'l' | 'r';

const LIT = '#FFD66B';
const DARK = '#26304F';
const GLASS = '#3A5578';

/** Cephe koordinatı (x: 0…F sol→sağ, y: 0 üst … h zemin) → ekran. */
function faceMatrix(face: Face, cx: number, by: number, h: number) {
  return face === 'l'
    ? { a: A / F, b: B / F, e: cx - A, f: by - B - h }
    : { a: A / F, b: -B / F, e: cx, f: by - h };
}
const matrixAttr = (m: ReturnType<typeof faceMatrix>) => `matrix(${m.a} ${m.b} 0 1 ${m.e} ${m.f})`;

interface Win {
  x: number;
  y: number;
  w: number;
  h: number;
  arch?: boolean;
  glass?: boolean;
}
const grid = (cols: number[], rows: number[], w: number, h: number, extra: Partial<Win> = {}): Win[] =>
  rows.flatMap((y) => cols.map((x) => ({ x, y, w, h, ...extra })));

interface Design {
  h: number;
  wall: string;
  roof: 'flat' | 'gable' | 'hip' | 'mansard';
  roofColor: string;
  roofRise?: number;
  /** Ön cephe (sokağa bakan) ve yan cephe pencereleri. */
  front: Win[];
  side: Win[];
  /** Ön cephe ayrıntıları (pencerelerden önce, cephe koordinatında). */
  frontArt?: (h: number) => ReactNode;
  sideArt?: (h: number) => ReactNode;
  /** Cephenin üstüne taşan parçalar (çatıdan sonra çizilir: tabela, alınlık). */
  frontTop?: () => ReactNode;
  /** Vitrin içi (pencerelerin üstüne): ekmek, raflar, gazeteler. */
  frontOver?: (h: number) => ReactNode;
  /** Rozet çatının üstünde kule/kubbe/anten varsa bu kadar daha yukarıda süzülür. */
  emblemLift?: number;
  /** Çatı üstü ayrıntılar (ekran koordinatı): kule, kubbe, baca, bayrak… */
  top?: (g: RoofGeo) => ReactNode;
}

interface RoofGeo {
  cx: number;
  /** Çatı elmasının köşeleri. */
  L: P;
  Bt: P;
  R: P;
  T: P;
  /** Çatının en yüksek noktası (bayrak için). */
  peak: P;
  front: Face;
}

/** Çatı altındaki merkez nokta etrafında küçük bir kutu (kule, baca, klima). */
function Box({ cx, by, a, b, h, left, right, top }: { cx: number; by: number; a: number; b: number; h: number; left: string; right: string; top: string }) {
  const L: P = [cx - a, by - b];
  const Bt: P = [cx, by];
  const R: P = [cx + a, by - b];
  const T: P = [cx, by - 2 * b];
  const up = (p: P): P => [p[0], p[1] - h];
  const pts = (ps: P[]) => ps.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ');
  return (
    <g>
      <polygon points={pts([L, Bt, up(Bt), up(L)])} fill={left} />
      <polygon points={pts([Bt, R, up(R), up(Bt)])} fill={right} />
      <polygon points={pts([up(L), up(Bt), up(R), up(T)])} fill={top} />
    </g>
  );
}

const pts = (ps: P[]) => ps.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ');
const mid = (p: P, q: P): P => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
const lift = (p: P, d: number): P => [p[0], p[1] - d];
const shade = (hex: string, k: number) => {
  const n = parseInt(hex.slice(1), 16);
  const c = (v: number) => Math.max(0, Math.min(255, Math.round(v * k)));
  return `#${[(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => c(v).toString(16).padStart(2, '0')).join('')}`;
};

/** Yazı cephe koordinatında; matris onu yüzeye yatırır. */
const Sign = ({ x, y, w, h, bg, fg, text, size = 5 }: { x: number; y: number; w: number; h: number; bg: string; fg: string; text: string; size?: number }) => (
  <g>
    <rect x={x} y={y} width={w} height={h} rx={1} fill={bg} />
    <text x={x + w / 2} y={y + h / 2 + size * 0.36} textAnchor="middle" fontSize={size} fontWeight={800} fill={fg} lang="de" letterSpacing={0.3}>
      {text}
    </text>
  </g>
);
const Awning = ({ y, a, b, x = 2, w = F - 4 }: { y: number; a: string; b: string; x?: number; w?: number }) => {
  const n = 8;
  const sw = w / n;
  return (
    <g>
      {Array.from({ length: n }, (_, i) => (
        <rect key={i} x={x + i * sw} y={y} width={sw} height={5} fill={i % 2 ? b : a} />
      ))}
      {Array.from({ length: n }, (_, i) => (
        <circle key={`s${i}`} cx={x + i * sw + sw / 2} cy={y + 5} r={sw / 2} fill={i % 2 ? b : a} />
      ))}
    </g>
  );
};
const Door = ({ x, w, h, H, color = '#3B2A22', arch = false }: { x: number; w: number; h: number; H: number; color?: string; arch?: boolean }) => (
  <g>
    {arch ? (
      <path d={`M${x} ${H} V${H - h + w / 2} A${w / 2} ${w / 2} 0 0 1 ${x + w} ${H - h + w / 2} V${H} Z`} fill={color} />
    ) : (
      <rect x={x} y={H - h} width={w} height={h} fill={color} />
    )}
    <circle cx={x + w * 0.78} cy={H - h * 0.45} r={0.8} fill="#E9C46A" />
  </g>
);
const Band = ({ y, h = 2, color }: { y: number; h?: number; color: string }) => <rect x={0} y={y} width={F} height={h} fill={color} />;
const Columns = ({ y, h, n, color, x0 = 5, x1 = F - 5, w = 5 }: { y: number; h: number; n: number; color: string; x0?: number; x1?: number; w?: number }) => (
  <g>
    {Array.from({ length: n }, (_, i) => {
      const x = x0 + ((x1 - x0 - w) * i) / (n - 1);
      return (
        <g key={i}>
          <rect x={x} y={y} width={w} height={h} fill={color} />
          <rect x={x - 1} y={y} width={w + 2} height={1.6} fill={shade(color, 1.08)} />
          <rect x={x - 1} y={y + h - 1.6} width={w + 2} height={1.6} fill={shade(color, 0.92)} />
        </g>
      );
    })}
  </g>
);
const Flag = ({ at }: { at: P }) => (
  <g transform={`translate(${at[0]},${at[1]})`}>
    <rect x={-0.8} y={-22} width={1.6} height={22} fill="#E6E9F5" />
    <rect x={0.8} y={-22} width={13} height={3} fill="#C8102E" />
    <rect x={0.8} y={-19} width={13} height={3} fill="#FFFFFF" />
    <rect x={0.8} y={-16} width={13} height={3} fill="#C8102E" />
  </g>
);
const Clock = ({ x, y, r }: { x: number; y: number; r: number }) => (
  <g>
    <circle cx={x} cy={y} r={r} fill="#F3EBD3" stroke="#5C4A2E" strokeWidth={0.8} />
    <path d={`M${x} ${y} V${y - r * 0.7} M${x} ${y} L${x + r * 0.5} ${y + r * 0.15}`} stroke="#2B2B2B" strokeWidth={0.8} />
  </g>
);

/** Çatı + üstündeki kule/kubbe gibi parçalar (kule kutuları için yardımcı). */
function Tower({ g, h, color, cap, clock }: { g: RoofGeo; h: number; color: string; cap: string; clock?: boolean }) {
  const c = mid(g.L, g.R);
  const by = c[1] + 8;
  const top: P = [g.cx, by - 12 - h];
  return (
    <g>
      <Box cx={g.cx} by={by} a={11} b={5.5} h={h} left={shade(color, 1.05)} right={shade(color, 0.82)} top={color} />
      <polygon points={pts([[g.cx - 11, by - 5.5 - h], [g.cx, by - h], top])} fill={shade(cap, 1.1)} />
      <polygon points={pts([[g.cx, by - h], [g.cx + 11, by - 5.5 - h], top])} fill={shade(cap, 0.8)} />
      {clock && <Clock x={g.cx + 5.5} y={by - 3 - h * 0.55} r={3.2} />}
    </g>
  );
}

const DESIGNS: Record<Exclude<BuildingKind, 'park'>, Design> = {
  school: {
    emblemLift: 30,
    h: 70, wall: '#C9A27A', roof: 'gable', roofColor: '#A4473A', roofRise: 20,
    front: grid([8, 28.7, 49.3], [9, 30], 11, 14, { arch: true }),
    side: grid([12, 46], [9, 30], 11, 14, { arch: true }),
    frontArt: (H) => (
      <g>
        <Band y={26} color="#B48D66" />
        <Band y={48} color="#B48D66" />
        <Door x={27} w={15} h={18} H={H} arch />
        <rect x={23} y={H - 2} width={23} height={2} fill="#8E8A84" />
      </g>
    ),
    top: (g) => <Tower g={g} h={14} color="#E3D2B4" cap="#A4473A" />,
  },
  cafe: {
    h: 58, wall: '#E7D7BC', roof: 'flat', roofColor: '#8C6B4A',
    front: [...grid([7, 29, 51], [4], 11, 11, { arch: true }), { x: 5, y: 33, w: 19, h: 18, arch: true }, { x: 45, y: 33, w: 19, h: 18, arch: true }],
    side: [...grid([10, 46], [4], 11, 11, { arch: true }), ...grid([10, 46], [33], 13, 16, { arch: true })],
    frontArt: (H) => (
      <g>
        <Band y={0} h={2.5} color="#BFA27F" />
        <Sign x={10} y={18} w={49} h={6} bg="#4A2E1E" fg="#F3D9A4" text="KAFFEEHAUS" size={4.6} />
        <Awning y={25} a="#F3EBD9" b="#7A3B2A" />
        <Door x={28} w={13} h={20} H={H} color="#5A3A28" />
      </g>
    ),
  },
  amt: {
    h: 86, wall: '#D8D2C4', roof: 'hip', roofColor: '#5F8F78', roofRise: 18,
    front: grid([8, 29, 50], [8, 32], 11, 17),
    side: grid([8, 29, 50], [8, 32, 60], 11, 15),
    frontArt: (H) => (
      <g>
        <Band y={27} color="#BDB5A3" />
        <Band y={53} h={4} color="#BDB5A3" />
        <rect x={0} y={57} width={F} height={H - 57} fill="#C9C0AC" />
        <Door x={27} w={15} h={22} H={H} color="#3E3326" arch />
        <Columns y={58} h={H - 58} n={4} color="#EFEAE0" />
        <Clock x={F / 2} y={4} r={3.4} />
      </g>
    ),
  },
  home: {
    emblemLift: 8,
    h: 42, wall: '#F0DCC2', roof: 'gable', roofColor: '#8E3A2E', roofRise: 30,
    front: [{ x: 7, y: 12, w: 13, h: 12 }, { x: 24, y: 12, w: 13, h: 12 }],
    side: [{ x: 13, y: 12, w: 13, h: 12 }, { x: 43, y: 12, w: 13, h: 12 }],
    frontArt: (H) => (
      <g>
        <Door x={44} w={13} h={22} H={H} color="#9B3D2C" />
        <rect x={6} y={25} width={15} height={2.5} fill="#6E8B3D" />
        <rect x={23} y={25} width={15} height={2.5} fill="#6E8B3D" />
        {[9, 13, 17, 26, 30, 34].map((x) => <circle key={x} cx={x} cy={24.6} r={1.2} fill={x % 2 ? '#E85D75' : '#F4C430'} />)}
      </g>
    ),
    top: (g) => {
      const base = mid(g.R, g.T);
      return (
        <g>
          <Box cx={base[0] - 6} by={base[1] - 4} a={4} b={2} h={16} left="#7A4A3A" right="#5E392C" top="#4A2C22" />
          {[0, 1, 2].map((i) => <circle key={i} cx={base[0] - 6 + i * 3} cy={base[1] - 26 - i * 6} r={2.5 + i} fill="#C8CCDA" opacity={0.35 - i * 0.08} />)}
        </g>
      );
    },
  },
  bakery: {
    h: 52, wall: '#F2E3C6', roof: 'gable', roofColor: '#9C4E2E', roofRise: 18,
    front: [...grid([7, 29, 51], [3], 11, 10), { x: 5, y: 32, w: 36, h: 16 }],
    frontOver: () => [9, 16, 23, 30, 37].map((x, i) => <ellipse key={x} cx={x} cy={45} rx={3} ry={1.8} fill={i % 2 ? '#B9783B' : '#D29A55'} />),
    side: [...grid([10, 46], [3], 11, 10), ...grid([10, 46], [30], 12, 14)],
    frontArt: (H) => (
      <g>
        <Sign x={8} y={16} w={44} h={6} bg="#6B3A1E" fg="#FFE3A3" text="BÄCKEREI" />
        <Awning y={23} a="#F7E9C8" b="#D9A441" />
        <Door x={45} w={14} h={21} H={H} color="#6B3A1E" />
        {/* Brezel-Schild */}
        <path d={`M${F} 10 H${F + 7}`} stroke="#3B2A22" strokeWidth={1} />
        <path d={`M${F + 7} 13 c-4 -6 -6 4 0 4 c6 0 4 -10 0 -4 m0 0 l-3 4 m3 -4 l3 4`} fill="none" stroke="#C9822F" strokeWidth={1.6} strokeLinecap="round" />
      </g>
    ),
  },
  restaurant: {
    h: 52, wall: '#E9D9B8', roof: 'gable', roofColor: '#4C5A3C', roofRise: 18,
    front: [...grid([8, 29, 50], [3], 11, 11), { x: 7, y: 32, w: 14, h: 11 }, { x: 48, y: 32, w: 14, h: 11 }],
    side: [...grid([10, 46], [3], 11, 11), ...grid([12, 44], [32], 12, 11)],
    frontArt: (H) => (
      <g>
        {[8, 29, 50].flatMap((x) => [
          <rect key={`a${x}`} x={x - 3} y={3} width={3} height={11} fill="#3F6E4E" />,
          <rect key={`b${x}`} x={x + 11} y={3} width={3} height={11} fill="#3F6E4E" />,
        ])}
        <rect x={0} y={27} width={F} height={H - 27} fill="#7A4E32" />
        {[0, 7, 14, 21].map((d) => <rect key={d} x={0} y={29 + d} width={F} height={0.6} fill="#5E3A24" />)}
        <Sign x={18} y={18} w={33} h={6} bg="#2F4A35" fg="#E9C46A" text="BEISL" size={5} />
        <Door x={28} w={13} h={22} H={H} color="#2F4A35" />
        <circle cx={24} cy={34} r={2} fill={LIT} className="district-lit" />
        <rect x={2} y={H - 9} width={5} height={7} fill="#2B2B2B" />
      </g>
    ),
  },
  shop: {
    h: 40, wall: '#ECEFF3', roof: 'flat', roofColor: '#9AA3AE',
    front: [{ x: 4, y: 17, w: 22, h: 20, glass: true }, { x: 43, y: 17, w: 22, h: 20, glass: true }],
    frontOver: () => [0, 1].flatMap((n) => [21, 28].map((y) => <rect key={`${n}${y}`} x={6 + n * 39} y={y} width={18} height={2.2} fill={['#C8102E', '#3E8E41', '#E2B23C'][(n + y) % 3]} />)),
    side: [{ x: 8, y: 6, w: 20, h: 6 }, { x: 40, y: 6, w: 20, h: 6 }],
    frontArt: (H) => (
      <g>
        <Sign x={4} y={4} w={F - 8} h={9} bg="#E2B23C" fg="#B3241D" text="SUPERMARKT" size={6} />
        <rect x={27} y={17} width={15} height={H - 17} fill="#BFD7E6" />
        <rect x={34.2} y={17} width={0.6} height={H - 17} fill="#7D93A3" />
      </g>
    ),
    top: (g) => {
      const c = mid(g.L, g.R);
      return (
        <g>
          <Box cx={c[0] - 18} by={c[1] + 4} a={7} b={3.5} h={6} left="#C7CDD4" right="#A9B0B8" top="#D9DEE3" />
          <Box cx={c[0] + 14} by={c[1] - 2} a={6} b={3} h={5} left="#C7CDD4" right="#A9B0B8" top="#D9DEE3" />
        </g>
      );
    },
  },
  flat: {
    h: 96, wall: '#E3C9A0', roof: 'mansard', roofColor: '#4E5562', roofRise: 16,
    front: [...grid([8, 29, 50], [6, 28, 50], 11, 15), { x: 6, y: 77, w: 12, h: 12 }, { x: 51, y: 77, w: 12, h: 12 }],
    side: grid([8, 29, 50], [6, 28, 50, 75], 11, 15),
    frontArt: (H) => (
      <g>
        {[24, 46, 68].map((y) => <Band key={y} y={y} h={2.2} color="#C9AB7E" />)}
        <Band y={0} h={3} color="#C9AB7E" />
        {[8, 29, 50].flatMap((x) => [6, 28, 50].map((y) => <polygon key={`${x}-${y}`} points={`${x - 1},${y - 0.5} ${x + 5.5},${y - 4} ${x + 12},${y - 0.5}`} fill="#C9AB7E" />))}
        <Door x={27} w={15} h={22} H={H} color="#4A3424" arch />
      </g>
    ),
    sideArt: () => [24, 46, 70].map((y) => <Band key={y} y={y} h={2.2} color="#C9AB7E" />),
  },
  station: {
    emblemLift: 36,
    h: 54, wall: '#C9B8A0', roof: 'gable', roofColor: '#6E8496', roofRise: 14,
    front: [{ x: 9, y: 8, w: 51, h: 40, arch: true, glass: true }],
    side: grid([7, 29, 51], [14], 11, 24, { arch: true }),
    frontArt: (H) => (
      <g>
        <Door x={28} w={13} h={16} H={H} color="#3B3F48" />
        <Band y={H - 2} h={2} color="#8E8A84" />
      </g>
    ),
    top: (g) => <Tower g={g} h={18} color="#C9B8A0" cap="#6E8496" clock />,
  },
  cinema: {
    h: 58, wall: '#5B3A5E', roof: 'flat', roofColor: '#3E2A42',
    front: grid([8, 29, 50], [5], 11, 12),
    side: grid([10, 46], [5, 28], 12, 12),
    frontArt: (H) => (
      <g>
        <rect x={1} y={22} width={F - 2} height={11} fill="#7A1F2B" />
        <text x={F / 2} y={30.5} textAnchor="middle" fontSize={7.5} fontWeight={900} fill="#FFD66B" lang="de" letterSpacing={1}>KINO</text>
        {Array.from({ length: 12 }, (_, i) => <circle key={i} cx={4 + i * 5.5} cy={23.5} r={0.9} fill="#FFE9A8" />)}
        {Array.from({ length: 12 }, (_, i) => <circle key={`b${i}`} cx={4 + i * 5.5} cy={31.6} r={0.9} fill="#FFE9A8" />)}
        <rect x={5} y={37} width={12} height={16} fill="#2E86AB" />
        <rect x={7} y={40} width={8} height={7} fill="#F18F01" />
        <rect x={52} y={37} width={12} height={16} fill="#C73E1D" />
        <circle cx={58} cy={43} r={3} fill="#F4D35E" />
        <Door x={24} w={21} h={17} H={H} color="#2A1A2D" />
        <rect x={34.2} y={H - 17} width={0.6} height={17} fill="#5B3A5E" />
      </g>
    ),
  },
  office: {
    emblemLift: 30,
    h: 96, wall: '#4C5D72', roof: 'flat', roofColor: '#6B7B8E',
    front: grid([5, 21, 37, 53], [5, 20, 35, 50, 65], 12, 12, { glass: true }),
    side: grid([5, 21, 37, 53], [5, 20, 35, 50, 65], 12, 12, { glass: true }),
    frontArt: (H) => (
      <g>
        <rect x={2} y={80} width={F - 4} height={H - 80} fill="#BFD7E6" />
        <rect x={26} y={84} width={17} height={H - 84} fill="#E6F1F8" />
        <Band y={78} h={2} color="#8FA0B3" />
      </g>
    ),
    top: (g) => {
      const c = mid(g.L, g.R);
      return (
        <g>
          <Box cx={c[0]} by={c[1] + 6} a={14} b={7} h={7} left="#8FA0B3" right="#6B7B8E" top="#9DB0C3" />
          <rect x={c[0] - 0.6} y={c[1] - 30} width={1.2} height={24} fill="#C7CDD4" />
          <circle cx={c[0]} cy={c[1] - 30} r={1.6} fill="#E25C5C" />
        </g>
      );
    },
  },
  doctor: {
    h: 60, wall: '#F3F1EC', roof: 'flat', roofColor: '#4F9A87',
    front: grid([8, 29, 50], [5, 21], 11, 11),
    side: grid([8, 29, 50], [5, 21, 38], 11, 11),
    frontArt: (H) => (
      <g>
        <rect x={5} y={39} width={18} height={12} rx={1.2} fill="#FFFFFF" stroke="#B8C2CC" strokeWidth={0.6} />
        <text x={14} y={44} textAnchor="middle" fontSize={3.8} fontWeight={800} fill="#2E4C7E" lang="de">Dr. med.</text>
        <path d="M8 47 H20" stroke="#2E4C7E" strokeWidth={0.6} />
        <path d="M9 49 H19" stroke="#9AA8C4" strokeWidth={0.5} />
        <rect x={27} y={37} width={20} height={3} fill="#4F9A87" />
        <Door x={30} w={14} h={20} H={H} color="#6D8C99" />
        <rect x={50} y={41} width={14} height={11} fill={DARK} />
      </g>
    ),
  },
  clothes: {
    h: 56, wall: '#EAD9E1', roof: 'gable', roofColor: '#8E5A73', roofRise: 16,
    front: grid([8, 29, 50], [3], 11, 11, { arch: true }),
    side: grid([10, 46], [3, 30], 12, 12, { arch: true }),
    frontArt: (H) => (
      <g>
        <Sign x={20} y={17} w={29} h={6} bg="#2B2B2B" fg="#F4C6D7" text="MODE" size={5} />
        <Awning y={24} a="#F4C6D7" b="#B4577F" />
        <rect x={3} y={33} width={26} height={19} fill="#FFF4E0" />
        <rect x={40} y={33} width={26} height={19} fill="#FFF4E0" />
        {[10, 22, 47, 59].map((x, i) => (
          <g key={x}>
            <circle cx={x} cy={37} r={1.8} fill="#E8C9A8" />
            <polygon points={`${x - 3},${50} ${x + 3},${50} ${x + 1.6},${39} ${x - 1.6},${39}`} fill={['#C8102E', '#2E86AB', '#7B2D8E', '#E2B23C'][i]} />
          </g>
        ))}
        <Door x={30} w={9} h={21} H={H} color="#5A3A4A" />
      </g>
    ),
  },
  hotel: {
    emblemLift: 14,
    h: 94, wall: '#D9C7A6', roof: 'flat', roofColor: '#8A7659',
    front: grid([8, 29, 50], [6, 21, 36, 51, 66], 11, 10),
    side: grid([8, 29, 50], [6, 21, 36, 51, 66], 11, 10),
    frontArt: (H) => (
      <g>
        {[6, 21, 36, 51, 66].map((y) => [8, 29, 50].map((x) => <rect key={`${x}-${y}`} x={x - 1.5} y={y + 10} width={14} height={1.6} fill="#B8963F" />))}
        <rect x={20} y={79} width={29} height={4} fill="#7A1F2B" />
        <rect x={25} y={83} width={19} height={H - 83} fill="#FFE9A8" className="district-lit" />
        <rect x={34.2} y={83} width={0.6} height={H - 83} fill="#B8963F" />
      </g>
    ),
    frontTop: () => <Sign x={14} y={-12} w={41} h={9} bg="#1E2340" fg="#FFD66B" text="HOTEL ★★★★" size={5} />,
  },
  exam: {
    emblemLift: 40,
    h: 76, wall: '#CBBFA8', roof: 'hip', roofColor: '#A23B3B', roofRise: 16,
    front: [...grid([8, 29, 50], [8, 32], 11, 17, { arch: true }), { x: 6, y: 58, w: 13, h: 12 }, { x: 50, y: 58, w: 13, h: 12 }],
    side: grid([8, 29, 50], [8, 32, 56], 11, 15, { arch: true }),
    frontArt: (H) => (
      <g>
        <Band y={28} color="#B2A58B" />
        <Band y={52} color="#B2A58B" />
        <Door x={26} w={17} h={22} H={H} color="#3E3326" arch />
      </g>
    ),
    top: (g) => (
      <g>
        <Tower g={g} h={22} color="#CBBFA8" cap="#A23B3B" clock />
      </g>
    ),
  },
  bank: {
    h: 74, wall: '#E2DDD2', roof: 'flat', roofColor: '#A9A397',
    front: [...grid([8, 29, 50], [6], 11, 13), { x: 12, y: 44, w: 8, h: 22 }, { x: 49, y: 44, w: 8, h: 22 }],
    side: grid([8, 29, 50], [6, 30, 50], 11, 13),
    frontArt: (H) => (
      <g>
        <rect x={0} y={24} width={F} height={9} fill="#C9C2B3" />
        <text x={F / 2} y={30.6} textAnchor="middle" fontSize={5.5} fontWeight={800} fill="#3E3326" lang="de" letterSpacing={2}>BANK</text>
        <rect x={0} y={36} width={F} height={H - 36} fill="#D3CCBE" />
        <Door x={27} w={15} h={24} H={H} color="#8A6A3A" />
        <Columns y={36} h={H - 36} n={5} color="#F4F0E8" />
      </g>
    ),
  },
  kiosk: {
    emblemLift: 12,
    h: 30, wall: '#F2EEE6', roof: 'flat', roofColor: '#7A2E2E',
    frontTop: () => <Sign x={3} y={-11} w={F - 6} h={9} bg="#C8102E" fg="#FFFFFF" text="TABAK  TRAFIK" size={5} />,
    front: [{ x: 5, y: 9, w: 36, h: 14 }],
    frontOver: () => [8, 15, 22, 29, 36].map((x, i) => <rect key={x} x={x} y={17} width={5} height={6} fill={['#F4F1E8', '#E85D75', '#2E86AB', '#F4C430', '#F4F1E8'][i]} />),
    side: [{ x: 18, y: 9, w: 30, h: 12 }],
    frontArt: (H) => (
      <g>
        <Door x={46} w={15} h={22} H={H} color="#4A3A2E" />
      </g>
    ),
  },
  museum: {
    emblemLift: 26,
    h: 74, wall: '#E8E1D2', roof: 'flat', roofColor: '#B8AF9C',
    frontTop: () => (
      <g>
        <polygon points={`0,0 ${F},0 ${F / 2},-14`} fill="#DCD3C0" />
        <polygon points={`6,-1 ${F - 6},-1 ${F / 2},-11`} fill="#CFC5AF" />
      </g>
    ),
    front: [12, 26.6, 41.2, 55.8].map((x) => ({ x, y: 22, w: 6, h: 28 })),
    side: grid([8, 29, 50], [10, 38], 11, 17, { arch: true }),
    frontArt: () => (
      <g>
        <rect x={0} y={0} width={F} height={14} fill="#D5CCB8" />
        <Columns y={14} h={46} n={5} color="#F7F3EA" />
        {[0, 1, 2].map((i) => <rect key={i} x={2 + i * 2} y={60 + i * 4.6} width={F - 4 - i * 4} height={4.6} fill={shade('#D9D2C4', 1 - i * 0.05)} />)}
        <Door x={30} w={9} h={14} H={60} color="#4A3A2E" />
      </g>
    ),
    top: (g) => {
      const c = mid(g.L, g.R);
      return (
        <g>
          <ellipse cx={c[0]} cy={c[1]} rx={18} ry={9} fill="#5E8B78" />
          <path d={`M${c[0] - 18} ${c[1]} A18 18 0 0 1 ${c[0] + 18} ${c[1]} A18 9 0 0 1 ${c[0] - 18} ${c[1]} Z`} fill="#6FA08A" />
          <path d={`M${c[0] - 9} ${c[1] - 14} A12 14 0 0 1 ${c[0] + 6} ${c[1] - 16}`} stroke="#8CC0A8" strokeWidth={2} fill="none" opacity={0.6} />
          <rect x={c[0] - 2} y={c[1] - 24} width={4} height={6} fill="#E8E1D2" />
          <circle cx={c[0]} cy={c[1] - 25} r={2} fill="#C9A14A" />
        </g>
      );
    },
  },
};

function Windows({ wins, lit, start }: { wins: Win[]; lit: number; start: number }) {
  return (
    <>
      {wins.map((w, i) => {
        const on = start + i < lit;
        const fill = on ? LIT : w.glass ? GLASS : DARK;
        const frame = (
          <rect x={w.x - 0.8} y={w.y - 0.8} width={w.w + 1.6} height={w.h + 1.6} fill="#FFFFFF" opacity={0.22} />
        );
        const pane = w.arch ? (
          <path
            d={`M${w.x} ${w.y + w.h} V${w.y + w.w / 2} A${w.w / 2} ${w.w / 2} 0 0 1 ${w.x + w.w} ${w.y + w.w / 2} V${w.y + w.h} Z`}
            fill={fill}
            className={on ? 'district-lit' : undefined}
          />
        ) : (
          <rect x={w.x} y={w.y} width={w.w} height={w.h} fill={fill} className={on ? 'district-lit' : undefined} />
        );
        return (
          <g key={i}>
            {!w.arch && !w.glass && frame}
            {pane}
            {!w.glass && w.w <= 14 && (
              <path d={`M${w.x + w.w / 2} ${w.y + (w.arch ? w.w / 3 : 0)} V${w.y + w.h} M${w.x} ${w.y + w.h * 0.55} H${w.x + w.w}`} stroke="#00000033" strokeWidth={0.6} />
            )}
            {w.glass && w.w > 30 && (
              <path d={Array.from({ length: 6 }, (_, k) => `M${w.x + w.w / 2} ${w.y + w.h} L${w.x + (w.w * k) / 5} ${w.y + (k === 0 || k === 5 ? w.h * 0.5 : 0)}`).join(' ')} stroke="#C9D6E3" strokeWidth={0.8} fill="none" />
            )}
          </g>
        );
      })}
    </>
  );
}

function Roof({ d, L, Bt, R, T, front }: { d: Design; L: P; Bt: P; R: P; T: P; front: Face }): { el: ReactNode; peak: P } {
  const c = d.roofColor;
  const rise = d.roofRise ?? 0;
  if (d.roof === 'flat') {
    return {
      el: (
        <g>
          <polygon points={pts([L, Bt, R, T])} fill={c} />
          <polygon points={pts([L, Bt, R, T])} fill="none" stroke={shade(d.wall, 1.08)} strokeWidth={2} />
        </g>
      ),
      peak: mid(L, R),
    };
  }
  if (d.roof === 'gable') {
    // First runs parallel to the street-facing facade; the gable end sits on the side face.
    const [p1, p2] = front === 'r' ? [lift(mid(L, Bt), rise), lift(mid(T, R), rise)] : [lift(mid(Bt, R), rise), lift(mid(L, T), rise)];
    const el =
      front === 'r' ? (
        <g>
          <polygon points={pts([T, R, p2])} fill={shade(d.wall, 0.95)} />
          <polygon points={pts([L, T, p2, p1])} fill={shade(c, 0.75)} />
          <polygon points={pts([Bt, R, p2, p1])} fill={c} />
          <polygon points={pts([L, Bt, p1])} fill={shade(d.wall, 1.02)} />
        </g>
      ) : (
        <g>
          <polygon points={pts([L, T, p2])} fill={shade(d.wall, 0.95)} />
          <polygon points={pts([T, R, p1, p2])} fill={shade(c, 0.75)} />
          <polygon points={pts([L, Bt, p1, p2])} fill={c} />
          <polygon points={pts([Bt, R, p1])} fill={shade(d.wall, 0.86)} />
        </g>
      );
    return { el, peak: mid(p1, p2) };
  }
  // hip / mansard: inner diamond raised
  const k = d.roof === 'mansard' ? 0.62 : 0.3;
  const cen = mid(L, R);
  const inner = (p: P): P => lift([cen[0] + (p[0] - cen[0]) * k, cen[1] + (p[1] - cen[1]) * k], rise);
  const [iL, iB, iR, iT] = [inner(L), inner(Bt), inner(R), inner(T)];
  return {
    el: (
      <g>
        <polygon points={pts([L, T, iT, iL])} fill={shade(c, 0.7)} />
        <polygon points={pts([T, R, iR, iT])} fill={shade(c, 0.78)} />
        <polygon points={pts([L, Bt, iB, iL])} fill={c} />
        <polygon points={pts([Bt, R, iR, iB])} fill={shade(c, 0.85)} />
        <polygon points={pts([iL, iB, iR, iT])} fill={shade(c, d.roof === 'mansard' ? 0.95 : 1.1)} />
        {d.roof === 'mansard' &&
          [0.3, 0.7].map((t) => {
            const a: P = [L[0] + (Bt[0] - L[0]) * t, L[1] + (Bt[1] - L[1]) * t];
            return <rect key={t} x={a[0] - 3} y={a[1] - rise * 0.75} width={6} height={6} fill={DARK} stroke="#9AA3AE" strokeWidth={0.6} />;
          })}
      </g>
    ),
    peak: lift(cen, rise),
  };
}

export function BuildingArt({ kind, cx, by, strength, front, complete, delay = 0 }: { kind: BuildingKind; cx: number; by: number; strength: number; front: Face; complete: boolean; delay?: number }) {
  const L: P = [cx - A, by - B];
  const Bt: P = [cx, by];
  const R: P = [cx + A, by - B];
  const T: P = [cx, by - 2 * B];
  if (kind === 'park')
    return (
      <g>
        <Park cx={cx} by={by} L={L} Bt={Bt} R={R} T={T} strength={strength} complete={complete} />
        <Emblem kind="park" x={cx} y={by - B - 104} delay={delay} />
      </g>
    );
  const d = DESIGNS[kind];
  const h = d.h;
  const side: Face = front === 'r' ? 'l' : 'r';
  const frontWins = d.front;
  const sideWins = d.side;
  const total = frontWins.length + sideWins.length;
  const lit = Math.round(Math.max(0, Math.min(1, strength)) * total);
  const up = (p: P): P => [p[0], p[1] - h];
  const faceArt = (face: Face) => {
    const isFront = face === front;
    const m = faceMatrix(face, cx, by, h);
    return (
      <g transform={matrixAttr(m)}>
        <rect x={0} y={0} width={F} height={h} fill={d.wall} />
        {isFront ? d.frontArt?.(h) : d.sideArt?.(h)}
        {/* yan cephe gölgede (pencere ışıkları gölgelenmez) */}
        {face === 'r' && <rect x={0} y={0} width={F} height={h} fill="#0B1024" opacity={0.18} pointerEvents="none" />}
        {/* Işık sırası: önce sokağa bakan cephe, alttan üste */}
        {isFront ? (
          <Windows wins={[...frontWins].reverse()} lit={lit} start={0} />
        ) : (
          <Windows wins={[...sideWins].reverse()} lit={lit} start={frontWins.length} />
        )}
        {isFront && d.frontOver?.(h)}
      </g>
    );
  };
  const roof = Roof({ d, L: up(L), Bt: up(Bt), R: up(R), T: up(T), front });
  const geo: RoofGeo = { cx, L: up(L), Bt: up(Bt), R: up(R), T: up(T), peak: roof.peak, front };
  return (
    <g>
      <polygon points={pts([L, Bt, R, T])} fill="#0B1024" opacity={0.5} transform="translate(0,5)" />
      {faceArt(side)}
      {faceArt(front)}
      {roof.el}
      {d.frontTop && <g transform={matrixAttr(faceMatrix(front, cx, by, h))}>{d.frontTop()}</g>}
      {d.top?.(geo)}
      {/* Bayrak sokağın tersindeki köşede: rozetle çakışmaz */}
      {complete && <Flag at={front === 'r' ? geo.L : geo.R} />}
      <Emblem kind={kind} x={cx} y={by - B - h - (d.roof === 'flat' ? 0 : d.roofRise ?? 0) - (d.emblemLift ?? 0) - 26} delay={delay} />
    </g>
  );
}

function Park({ cx, by, L, Bt, R, T, strength, complete }: { cx: number; by: number; L: P; Bt: P; R: P; T: P; strength: number; complete: boolean }) {
  const lamps = 4;
  const lit = Math.round(Math.max(0, Math.min(1, strength)) * lamps);
  const c = mid(L, R);
  return (
    <g>
      <polygon points={pts([L, Bt, R, T])} fill="#3F7A4C" />
      <polygon points={pts([L, Bt, R, T])} fill="none" stroke="#2C5A37" strokeWidth={3} />
      <polygon points={pts([mid(L, Bt), mid(Bt, R), mid(R, T), mid(T, L)])} fill="none" stroke="#C9B68E" strokeWidth={5} opacity={0.8} />
      <ellipse cx={c[0]} cy={c[1]} rx={13} ry={6.5} fill="#8FA9B8" />
      <ellipse cx={c[0]} cy={c[1]} rx={9} ry={4.5} fill="#5DA9D6" />
      <rect x={c[0] - 1.5} y={c[1] - 10} width={3} height={10} fill="#D9D2C4" />
      <circle cx={c[0]} cy={c[1] - 11} r={2.6} fill="#BFE3F5" opacity={0.85} />
      {[[-34, -6], [30, -12], [-6, -40], [22, 10], [-26, 12]].map(([dx, dy], i) => (
        <g key={i}>
          <rect x={cx + dx - 1.5} y={by - B + dy - 2} width={3} height={10} fill="#5A3E2B" />
          <circle cx={cx + dx} cy={by - B + dy - 9} r={9} fill={i % 2 ? '#2F6B3D' : '#3B8048'} />
          <circle cx={cx + dx - 3} cy={by - B + dy - 12} r={5} fill={i % 2 ? '#3B8048' : '#4C9A5A'} />
        </g>
      ))}
      {[[-44, -2], [42, -6], [-14, -50], [10, 2]].map(([dx, dy], i) => (
        <g key={`l${i}`}>
          <rect x={cx + dx - 0.8} y={by - B + dy - 20} width={1.6} height={20} fill="#9AA3C0" />
          <circle cx={cx + dx} cy={by - B + dy - 21} r={3} fill={i < lit ? LIT : DARK} className={i < lit ? 'district-lit' : undefined} />
        </g>
      ))}
      {complete && <Flag at={[c[0] + 26, c[1] - 30]} />}
    </g>
  );
}
