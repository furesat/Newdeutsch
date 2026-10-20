// Wortschatz artwork (own SVG): faceted gems, Vienna landmark icons, the treasure chest, night sky.
import type { Article } from '@/types/content';
import { cn } from '@/lib/utils';
import type { LandmarkId } from './content';

export const ARTICLE_COLOR: Record<Article | 'none', string> = { der: '#3B82F6', die: '#EC4899', das: '#22C55E', none: '#F5B83D' };

/** A faceted gem; `glow` 0–1 = memory strength (dark when forgotten, shining when strong). */
export function Gem({ article, glow = 1, size = 56, className, pulse }: { article?: Article; glow?: number; size?: number; className?: string; pulse?: boolean }) {
  const c = ARTICLE_COLOR[article ?? 'none'];
  const id = `ws-gem-${article ?? 'none'}`;
  return (
    <svg
      viewBox="0 0 64 64"
      width={size}
      height={size}
      aria-hidden
      className={cn(pulse && 'ws-gem-pulse', className)}
      style={{ filter: `saturate(${0.35 + glow * 0.65}) brightness(${0.55 + glow * 0.55}) drop-shadow(0 0 ${4 + glow * 14}px ${c}${Math.round(40 + glow * 140).toString(16).padStart(2, '0')})` }}
    >
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity={0.9} />
          <stop offset="35%" stopColor={c} />
          <stop offset="100%" stopColor="#0B1026" stopOpacity={0.85} />
        </linearGradient>
      </defs>
      <path d="M16 8 H48 L60 24 L32 58 L4 24 Z" fill={`url(#${id})`} stroke="#FFFFFF" strokeOpacity={0.55} strokeWidth={1.2} />
      <path d="M4 24 H60 M16 8 L24 24 L32 8 L40 24 L48 8 M24 24 L32 58 L40 24" fill="none" stroke="#FFFFFF" strokeOpacity={0.45} strokeWidth={1} />
      <path d="M18 12 L23 22" stroke="#FFFFFF" strokeOpacity={0.9} strokeWidth={2} strokeLinecap="round" />
    </svg>
  );
}

const S = { fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };

/** Line-art Vienna landmarks (48×48). */
export function LandmarkIcon({ id, size = 44, className }: { id: LandmarkId; size?: number; className?: string }) {
  const body = (() => {
    switch (id) {
      case 'riesenrad':
        return (
          <>
            <circle cx={24} cy={20} r={15} {...S} />
            <circle cx={24} cy={20} r={2} {...S} />
            {[0, 45, 90, 135].map((a) => (
              <line key={a} x1={24 - 15 * Math.cos((a * Math.PI) / 180)} y1={20 - 15 * Math.sin((a * Math.PI) / 180)} x2={24 + 15 * Math.cos((a * Math.PI) / 180)} y2={20 + 15 * Math.sin((a * Math.PI) / 180)} {...S} strokeWidth={1.2} />
            ))}
            <path d="M18 44 L24 20 L30 44 M14 44 H34" {...S} />
          </>
        );
      case 'stephansdom':
        return <path d="M24 2 L28 18 L28 44 H20 L20 18 Z M8 44 V28 L20 22 M40 44 V30 L28 24 M8 28 L14 31 L20 28 M28 30 L34 33 L40 30 M22 12 H26 M4 44 H44" {...S} />;
      case 'schoenbrunn':
        return <path d="M2 40 V26 H46 V40 M2 26 L6 22 H42 L46 26 M18 26 V18 H30 V26 M18 18 L24 13 L30 18 M8 32 V36 M14 32 V36 M34 32 V36 M40 32 V36 M22 40 V32 H26 V40 M0 40 H48" {...S} />;
      case 'belvedere':
        return <path d="M4 40 V26 H44 V40 M4 26 Q8 18 12 26 M36 26 Q40 18 44 26 M18 26 Q24 12 30 26 M10 32 V36 M16 32 V36 M32 32 V36 M38 32 V36 M22 40 V32 H26 V40 M2 40 H46" {...S} />;
      case 'karlskirche':
        return <path d="M14 40 V24 H34 V40 M14 24 Q24 6 34 24 M24 9 V4 M6 40 V16 H10 V40 M38 40 V16 H42 V40 M18 40 V30 H30 V40 M16 24 L24 18 L32 24 M2 40 H46" {...S} />;
      case 'hofburg':
        return <path d="M2 40 V24 H46 V40 M16 24 Q24 8 32 24 M24 12 V6 M6 30 V34 M12 30 V34 M36 30 V34 M42 30 V34 M20 40 V30 Q24 26 28 30 V40 M0 40 H48" {...S} />;
      case 'staatsoper':
        return <path d="M4 40 V22 L10 16 H38 L44 22 V40 M4 22 H44 M10 40 V30 Q13 26 16 30 V40 M20 40 V30 Q24 26 28 30 V40 M32 40 V30 Q35 26 38 30 V40 M2 40 H46" {...S} />;
      case 'rathaus':
        return <path d="M20 40 V12 L24 4 L28 12 V40 M4 40 V22 L8 18 L12 22 V40 M36 40 V22 L40 18 L44 22 V40 M12 26 H20 M28 26 H36 M22 18 H26 M22 30 H26 M2 40 H46" {...S} />;
      case 'donauturm':
        return <path d="M24 44 V14 M18 14 H30 L28 10 H20 Z M22 10 V6 H26 V10 M24 6 V2 M20 44 L24 36 L28 44 M14 44 H34" {...S} />;
      case 'hundertwasser':
        return <path d="M4 40 V22 Q8 16 12 22 Q16 14 20 22 V40 M20 40 V18 Q26 10 32 18 V40 M32 40 V24 Q38 18 44 24 V40 M8 28 H12 M24 26 H28 M36 30 H40 M8 34 H12 M24 32 H28 M2 40 H46" {...S} />;
      case 'parlament':
        return <path d="M4 40 V26 H44 V40 M4 26 L24 12 L44 26 M10 26 V40 M16 26 V40 M22 26 V40 M28 26 V40 M34 26 V40 M40 26 V40 M2 40 H46 M24 12 V6" {...S} />;
      case 'secession':
        return (
          <>
            <path d="M8 40 V20 H40 V40 M14 20 V40 M34 20 V40 M20 40 V30 H28 V40 M4 40 H44" {...S} />
            <circle cx={24} cy={13} r={8} {...S} strokeDasharray="2 2" />
          </>
        );
      case 'votivkirche':
        return <path d="M14 40 V14 L17 4 L20 14 V40 M28 40 V14 L31 4 L34 14 V40 M20 24 H28 M20 40 V30 Q24 26 28 30 V40 M8 40 V26 L14 22 M40 40 V26 L34 22 M4 40 H44" {...S} />;
      case 'naschmarkt':
        return <path d="M2 24 L8 16 L14 24 L20 16 L26 24 L32 16 L38 24 L44 16 L46 24 Z M6 24 V40 M24 24 V40 M42 24 V40 M10 32 H20 M28 32 H38 M2 40 H46" {...S} />;
      case 'universitaet':
        return <path d="M2 40 V24 H46 V40 M2 24 L24 12 L46 24 M18 40 V28 Q24 22 30 28 V40 M8 28 V36 M13 28 V36 M35 28 V36 M40 28 V36 M24 12 V4 L30 6 L24 8 M0 40 H48" {...S} />;
    }
  })();
  return (
    <svg viewBox="0 0 48 48" width={size} height={size} aria-hidden className={className}>
      {body}
    </svg>
  );
}

/** Treasure chest; `open` lifts the lid with golden light. */
export function Chest({ open, size = 180 }: { open: boolean; size?: number }) {
  return (
    <svg viewBox="0 0 200 180" width={size} height={size * 0.9} aria-hidden className="overflow-visible">
      <defs>
        <radialGradient id="ws-chest-glow" cx="0.5" cy="0.6" r="0.6">
          <stop offset="0%" stopColor="#FFE9A3" stopOpacity={0.95} />
          <stop offset="100%" stopColor="#FFE9A3" stopOpacity={0} />
        </radialGradient>
        <linearGradient id="ws-wood" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#9A5B2E" />
          <stop offset="100%" stopColor="#5A3216" />
        </linearGradient>
      </defs>
      {open && (
        <g className="ws-rays">
          <ellipse cx={100} cy={92} rx={95} ry={70} fill="url(#ws-chest-glow)" />
          {Array.from({ length: 9 }, (_, i) => (
            <path key={i} d={`M100 96 L${100 + 120 * Math.cos(((200 + i * 17.5) * Math.PI) / 180)} ${96 + 120 * Math.sin(((200 + i * 17.5) * Math.PI) / 180)}`} stroke="#FFE9A3" strokeOpacity={0.35} strokeWidth={6} strokeLinecap="round" />
          ))}
        </g>
      )}
      <rect x={30} y={92} width={140} height={70} rx={10} fill="url(#ws-wood)" stroke="#F5B83D" strokeWidth={5} />
      <path d="M30 118 H170" stroke="#F5B83D" strokeWidth={5} />
      <rect x={90} y={108} width={20} height={26} rx={4} fill="#F5B83D" />
      <circle cx={100} cy={120} r={4} fill="#5A3216" />
      <g className={cn('ws-lid', open && 'ws-lid-open')} style={{ transformOrigin: '30px 94px' }}>
        <path d="M30 94 V74 Q100 30 170 74 V94 Z" fill="url(#ws-wood)" stroke="#F5B83D" strokeWidth={5} strokeLinejoin="round" />
        <path d="M60 52 Q62 70 60 94 M140 52 Q138 70 140 94" stroke="#F5B83D" strokeWidth={4} fill="none" />
      </g>
      {open && (
        <g>
          {[[70, 86], [92, 80], [112, 84], [130, 88], [82, 90]].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r={7} fill="#FFD34D" stroke="#B7791F" strokeWidth={2} className="ws-coin" style={{ animationDelay: `${i * 0.08}s` }} />
          ))}
        </g>
      )}
    </svg>
  );
}

/** Starry night sky with the moon (decorative background). */
export function NightSky() {
  const stars = Array.from({ length: 70 }, (_, i) => ({ x: (i * 73) % 100, y: (i * 37) % 70, r: (i % 3) * 0.5 + 0.6, d: (i % 7) * 0.4 }));
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0">
      {stars.map((s, i) => (
        <span key={i} className="ws-star absolute rounded-full bg-white" style={{ left: `${s.x}%`, top: `${s.y}%`, width: s.r * 2, height: s.r * 2, animationDelay: `${s.d}s` }} />
      ))}
      <span className="absolute left-[52%] top-3 h-8 w-8 rounded-full shadow-[inset_-7px_-2px_0_0_#FFF3C4] opacity-80 md:h-10 md:w-10 md:shadow-[inset_-9px_-3px_0_0_#FFF3C4]" style={{ filter: 'drop-shadow(0 0 12px rgba(255,243,196,0.5))' }} />
    </div>
  );
}
