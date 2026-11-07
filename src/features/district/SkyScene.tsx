// Lebendiges Wien phase 2: sokak Viyana saatine ve mevsime göre değişir (src/lib/brain/sky.ts).
// Gece yıldız + ay, şafak/akşam alçak güneş, gündüz güneş + bulut; mevsime göre sokak ağaçları (kış çıplak + kar,
// ilkbahar çiçek, yaz yeşil, sonbahar turuncu), kışın kar yağışı; Advent'te sokak boyunca ışık zinciri, yılbaşında
// havai fişek. Hepsi süs (aria-hidden); hareketler azaltılmış harekette durur.
import { useEffect, useState } from 'react';
import { SKY_COLORS, skyFor, type Sky } from '@/lib/brain/sky';

/** Viyana gökyüzü; birkaç dakikada bir ve uygulama öne gelince yeniden okunur. */
export function useViennaSky(now?: Date): Sky {
  const [t, setT] = useState(() => now ?? new Date());
  useEffect(() => {
    if (now) {
      setT(now);
      return;
    }
    const tick = () => setT(new Date());
    const id = setInterval(tick, 5 * 60_000);
    document.addEventListener('visibilitychange', tick);
    window.addEventListener('focus', tick);
    return () => {
      clearInterval(id);
      document.removeEventListener('visibilitychange', tick);
      window.removeEventListener('focus', tick);
    };
  }, [now]);
  return skyFor(t);
}

const GROUND: Record<Sky['phase'], { normal: string; snow: string }> = {
  night: { normal: '#141A33', snow: '#222C4E' },
  dawn: { normal: '#2C2A4F', snow: '#3E4568' },
  dusk: { normal: '#2A2648', snow: '#3B4064' },
  day: { normal: '#8E9A86', snow: '#DCE4EC' },
};
export const groundColor = (sky: Sky) => (sky.season === 'winter' ? GROUND[sky.phase].snow : GROUND[sky.phase].normal);

const STARS = Array.from({ length: 30 }, (_, i) => [((i * 97) % 340) + 10, ((i * 53) % 110) + 8, i % 3 === 0 ? 1.4 : 0.9] as const);

/** Arka plan: gökyüzü geçişi, yıldızlar, güneş/ay, bulutlar. */
export function SkyBackground({ sky, W, H }: { sky: Sky; W: number; H: number }) {
  const [top, bottom] = SKY_COLORS[sky.phase];
  const ground = groundColor(sky);
  const night = sky.phase === 'night';
  const twilight = sky.phase === 'dawn' || sky.phase === 'dusk';
  return (
    <g aria-hidden>
      <defs>
        <linearGradient id="district-sky" x1="0" y1="0" x2="0" y2={H} gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor={top} />
          <stop offset={150 / H} stopColor={bottom} />
          <stop offset={250 / H} stopColor={ground} />
          <stop offset="1" stopColor={ground} />
        </linearGradient>
        <radialGradient id="district-sun" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#FFF4C2" />
          <stop offset="0.55" stopColor={twilight ? '#FFB36B' : '#FFE27A'} />
          <stop offset="1" stopColor={twilight ? '#FF8A5B' : '#FFD24A'} stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width={W} height={H} fill="url(#district-sky)" />
      {(night || twilight) &&
        STARS.map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill="#C9D2F5" opacity={night ? 0.75 : 0.35} />)}
      {night && (
        <g transform={`translate(${W - 58} 46)`}>
          <circle r={15} fill="#F3EED8" />
          <circle cx={6} cy={-4} r={13} fill={top} />
          <circle r={26} fill="#F3EED8" opacity={0.06} />
        </g>
      )}
      {sky.phase === 'day' && (
        <g>
          <circle cx={W - 54} cy={52} r={34} fill="url(#district-sun)" />
          <circle cx={W - 54} cy={52} r={15} fill="#FFE27A" />
          {[[70, 60], [210, 92]].map(([x, y], i) => (
            <g key={i} opacity={0.85}>
              <ellipse cx={x} cy={y} rx={26} ry={9} fill="#FFFFFF" />
              <ellipse cx={x - 12} cy={y - 5} rx={13} ry={9} fill="#FFFFFF" />
              <ellipse cx={x + 10} cy={y - 6} rx={15} ry={10} fill="#FFFFFF" />
            </g>
          ))}
        </g>
      )}
      {twilight && (
        <g>
          <circle cx={sky.phase === 'dawn' ? 58 : W - 58} cy={132} r={44} fill="url(#district-sun)" />
          <circle cx={sky.phase === 'dawn' ? 58 : W - 58} cy={132} r={17} fill="#FFC27A" />
        </g>
      )}
    </g>
  );
}

export function Tree({ x, y, season }: { x: number; y: number; season: Sky['season'] }) {
  const trunk = <rect x={x - 1.4} y={y - 16} width={2.8} height={16} fill="#5A3E2B" />;
  if (season === 'winter')
    return (
      <g>
        {trunk}
        <path d={`M${x} ${y - 12} l-7 -9 M${x} ${y - 15} l6 -10 M${x - 4} ${y - 17} l-3 -6 M${x + 3} ${y - 21} l4 -4`} stroke="#5A3E2B" strokeWidth={1.4} strokeLinecap="round" />
        <path d={`M${x - 8} ${y - 21} h4 M${x + 3} ${y - 25} h5`} stroke="#F4F7FB" strokeWidth={1.6} strokeLinecap="round" />
        <ellipse cx={x} cy={y} rx={8} ry={2.6} fill="#F4F7FB" opacity={0.85} />
      </g>
    );
  const leaf = { spring: ['#5FA35A', '#7DBB6E'], summer: ['#2F7A3D', '#3E934D'], autumn: ['#D9822B', '#C2502A'] }[season];
  return (
    <g>
      {trunk}
      <circle cx={x} cy={y - 22} r={9} fill={leaf[0]} />
      <circle cx={x - 5} cy={y - 18} r={6} fill={leaf[1]} />
      <circle cx={x + 5} cy={y - 19} r={6} fill={leaf[1]} />
      {season === 'spring' &&
        [[-5, -24], [3, -27], [6, -20], [-2, -18], [-7, -17], [1, -22]].map(([dx, dy], i) => <circle key={i} cx={x + dx} cy={y + dy} r={1.3} fill="#F7B6C8" />)}
      {season === 'autumn' &&
        [[-9, 1], [6, 2], [10, -1]].map(([dx, dy], i) => <ellipse key={i} cx={x + dx} cy={y + dy} rx={1.8} ry={1} fill="#D9822B" />)}
    </g>
  );
}

/** Sokak süsü: mevsim ağaçları ve Advent ışık zincirleri. `rows` bina sırası; ağaçlar bina aralarına düşer. */
export function StreetDecor({ sky, W, TOP, ROW, rows }: { sky: Sky; W: number; TOP: number; ROW: number; rows: number }) {
  const out = [];
  for (let r = 0; r < rows; r++) {
    const byL = TOP + r * ROW;
    out.push(<Tree key={`l${r}`} x={W / 2 - 31} y={byL + 54} season={sky.season} />);
    out.push(<Tree key={`r${r}`} x={W / 2 + 31} y={byL + ROW / 2 + 54} season={sky.season} />);
  }
  const lights =
    sky.event === 'advent'
      ? Array.from({ length: rows * 2 }, (_, i) => {
          const y = TOP - 60 + (i * ROW) / 2;
          const x0 = W / 2 - 24;
          const x1 = W / 2 + 24;
          const bulbs = Array.from({ length: 7 }, (_, k) => {
            const t = k / 6;
            return [x0 + (x1 - x0) * t, y + 10 * 4 * t * (1 - t)] as const;
          });
          return (
            <g key={`a${i}`}>
              <path d={`M${x0} ${y} Q${W / 2} ${y + 20} ${x1} ${y}`} fill="none" stroke="#3B3F55" strokeWidth={0.8} />
              {bulbs.map(([bx, by], k) => (
                <circle key={k} cx={bx} cy={by} r={1.8} fill={['#FFD66B', '#FF6B6B', '#FFFFFF', '#7FD1AE'][k % 4]} className="district-lit" />
              ))}
            </g>
          );
        })
      : null;
  return (
    <g aria-hidden>
      {out}
      {lights}
    </g>
  );
}

/** Kar taneleri: x piksel, y sokağın yüksekliğine oranla (0–1), böylece her kursta sokağın sonuna kadar yağar. */
const FLAKES = Array.from({ length: 52 }, (_, i) => [((i * 61) % 350) + 5, ((i * 137) % 1000) / 1000, i % 4 === 0 ? 1.8 : 1.1] as const);

/** Üst katman: kar yağışı (kış) ve yılbaşı havai fişekleri. Dokunmayı engellemez. */
export function Weather({ sky, W, H }: { sky: Sky; W: number; H: number }) {
  const fireworks = sky.event === 'newyear' && sky.phase !== 'day';
  if (sky.season !== 'winter' && !fireworks) return null;
  return (
    <g aria-hidden pointerEvents="none">
      {sky.season === 'winter' &&
        FLAKES.map(([x, f, r], i) => (
          <circle key={i} cx={x} cy={20 + f * (H - 40)} r={r} fill="#FFFFFF" opacity={0.85} className="district-snow" style={{ animationDelay: `${(i % 7) * 0.7}s` }} />
        ))}
      {fireworks &&
        [[80, 70, '#FFD66B'], [W - 90, 55, '#FF6B9A'], [W / 2, 110, '#7FD1FF']].map(([x, y, c], i) => (
          <g key={i} className="district-firework" style={{ animationDelay: `${i * 0.6}s` }}>
            {Array.from({ length: 12 }, (_, k) => {
              const a = (k / 12) * Math.PI * 2;
              return <line key={k} x1={Number(x) + Math.cos(a) * 5} y1={Number(y) + Math.sin(a) * 5} x2={Number(x) + Math.cos(a) * 16} y2={Number(y) + Math.sin(a) * 16} stroke={String(c)} strokeWidth={1.4} strokeLinecap="round" />;
            })}
            <circle cx={Number(x)} cy={Number(y)} r={2} fill="#FFFFFF" />
          </g>
        ))}
    </g>
  );
}
