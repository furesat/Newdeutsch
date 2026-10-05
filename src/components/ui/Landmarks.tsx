// DACH simgeleri — dijital "neon çizgi" illüstrasyonlar, yumuşak akşam paletiyle (pembe → lavanta → mavi).
// Brandenburg Kapısı (DE), Viyana Riesenrad (AT), Matterhorn (CH). Dekoratif; ana sayfa ufuk çizgisi isteğe bağlı etkileşimlidir.
import { useId, useState, type KeyboardEvent } from 'react';
import { cn } from '@/lib/utils';

export type LandmarkKind = 'gate' | 'wheel' | 'peak';

function Gradient({ id }: { id: string }) {
  return (
    <defs>
      <linearGradient id={id} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="120" y2="90">
        <stop offset="0" stopColor="#F2789A" />
        <stop offset="0.5" stopColor="#B384F0" />
        <stop offset="1" stopColor="#7C9CF2" />
      </linearGradient>
    </defs>
  );
}

function GatePaths() {
  const cols = [18, 32, 46, 74, 88, 102];
  return (
    <>
      <path d="M4 86H116" />
      <rect x="10" y="78" width="100" height="6" rx="1" />
      {cols.map((x) => (
        <path key={x} d={`M${x} 40V78`} />
      ))}
      <rect x="10" y="30" width="100" height="10" rx="1" />
      <rect x="40" y="21" width="40" height="9" rx="1" />
      <path d="M46 21l5-8h18l5 8" />
      <path d="M54 13c2-3 4-4 6-4s4 1 6 4" />
      <path d="M60 9V3" />
    </>
  );
}

function WheelPaths({ motionClass }: { motionClass?: string }) {
  const cx = 60;
  const cy = 40;
  const r = 32;
  const spokes = Array.from({ length: 12 }, (_, i) => (i * Math.PI) / 6);
  const cabins = Array.from({ length: 8 }, (_, i) => (i * Math.PI) / 4);
  return (
    <>
      <path d="M4 86H116" />
      <g className={cn('landmark-wheel-motion', motionClass)}>
        <circle cx={cx} cy={cy} r={r} />
        <circle cx={cx} cy={cy} r={r - 7} opacity="0.55" />
        <circle cx={cx} cy={cy} r="4" />
        {spokes.map((a) => (
          <path key={a} d={`M${cx} ${cy}L${(cx + Math.cos(a) * r).toFixed(1)} ${(cy + Math.sin(a) * r).toFixed(1)}`} opacity="0.6" />
        ))}
        {cabins.map((a) => (
          <rect
            key={a}
            x={(cx + Math.cos(a) * r - 3).toFixed(1)}
            y={(cy + Math.sin(a) * r - 2).toFixed(1)}
            width="6"
            height="5"
            rx="1.5"
          />
        ))}
      </g>
      <path d={`M${cx} ${cy}L42 86M${cx} ${cy}L78 86M47 74H73`} />
    </>
  );
}

function PeakPaths() {
  return (
    <>
      <path d="M4 86H116" />
      <path d="M6 86L32 60L41 66L58 22L63 27L69 14L82 46L94 54L114 86" />
      <path d="M50 44L56 40L61 46L67 36L75 46" opacity="0.7" />
      <path d="M22 86L38 70M86 86L98 72" opacity="0.45" />
    </>
  );
}

export function Landmark({ kind, className, glow = true }: { kind: LandmarkKind; className?: string; glow?: boolean }) {
  const id = useId().replace(/:/g, '');
  return (
    <svg
      viewBox="0 0 120 90"
      aria-hidden
      className={cn('landmark', glow && 'landmark-glow', className)}
      fill="none"
      stroke={`url(#g${id})`}
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <Gradient id={`g${id}`} />
      {kind === 'gate' ? <GatePaths /> : kind === 'wheel' ? <WheelPaths /> : <PeakPaths />}
    </svg>
  );
}

type DachSkylineProps = {
  className?: string;
  interactive?: boolean;
};

/** Üç simge yan yana: Berlin · Wien · Zermatt ufuk çizgisi. Ana sayfada dokununca mikro animasyon oynatabilir. */
export function DachSkyline({ className, interactive = false }: DachSkylineProps) {
  const id = useId().replace(/:/g, '');
  const [pulse, setPulse] = useState<Record<LandmarkKind, number>>({ gate: 0, wheel: 0, peak: 0 });

  const trigger = (kind: LandmarkKind) => {
    if (!interactive) return;
    setPulse((current) => ({ ...current, [kind]: current[kind] + 1 }));
  };

  const handleKey = (event: KeyboardEvent<SVGGElement>, kind: LandmarkKind) => {
    if (event.key !== 'Enter' && event.key !== ' ') return;
    event.preventDefault();
    trigger(kind);
  };

  const gateMotion = pulse.gate === 0 ? undefined : pulse.gate % 2 ? 'dach-gate-a' : 'dach-gate-b';
  const wheelMotion = pulse.wheel === 0 ? undefined : pulse.wheel % 2 ? 'dach-wheel-a' : 'dach-wheel-b';
  const snowMotion = pulse.peak === 0 ? undefined : pulse.peak % 2 ? 'dach-snow-a' : 'dach-snow-b';

  return (
    <svg
      viewBox="0 0 360 90"
      aria-hidden={interactive ? undefined : true}
      role={interactive ? 'group' : undefined}
      className={cn('landmark landmark-glow', interactive && 'landmark-interactive', className)}
      fill="none"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <defs>
        {/* userSpaceOnUse grubun yerel koordinatını kullanır: her simge ufuk gradyanının kendi dilimini alır. */}
        {[0, 1, 2].map((k) => (
          <linearGradient key={k} id={`s${id}${k}`} gradientUnits="userSpaceOnUse" x1={-120 * k} y1="0" x2={360 - 120 * k} y2="0">
            <stop offset="0" stopColor="#F2789A" />
            <stop offset="0.5" stopColor="#B384F0" />
            <stop offset="1" stopColor="#7C9CF2" />
          </linearGradient>
        ))}
      </defs>

      <g
        stroke={`url(#s${id}0)`}
        className={cn(interactive && 'landmark-tap-target')}
        role={interactive ? 'button' : undefined}
        tabIndex={interactive ? 0 : undefined}
        aria-label={interactive ? 'Berlin' : undefined}
        onClick={interactive ? () => trigger('gate') : undefined}
        onKeyDown={interactive ? (event) => handleKey(event, 'gate') : undefined}
      >
        {interactive && <rect className="landmark-hitbox" x="0" y="0" width="120" height="90" fill="transparent" stroke="none" />}
        <GatePaths />
        {interactive && (
          <path
            className={cn('landmark-effect landmark-gate-sweep', gateMotion)}
            d="M12 82H108M15 77V35H105V77M42 27H78M48 20H72M60 18V7"
          />
        )}
      </g>

      <g
        transform="translate(120 0)"
        stroke={`url(#s${id}1)`}
        className={cn(interactive && 'landmark-tap-target')}
        role={interactive ? 'button' : undefined}
        tabIndex={interactive ? 0 : undefined}
        aria-label={interactive ? 'Wien' : undefined}
        onClick={interactive ? () => trigger('wheel') : undefined}
        onKeyDown={interactive ? (event) => handleKey(event, 'wheel') : undefined}
      >
        {interactive && <rect className="landmark-hitbox" x="0" y="0" width="120" height="90" fill="transparent" stroke="none" />}
        <WheelPaths motionClass={wheelMotion} />
      </g>

      <g
        transform="translate(240 0)"
        stroke={`url(#s${id}2)`}
        className={cn(interactive && 'landmark-tap-target')}
        role={interactive ? 'button' : undefined}
        tabIndex={interactive ? 0 : undefined}
        aria-label={interactive ? 'Zermatt' : undefined}
        onClick={interactive ? () => trigger('peak') : undefined}
        onKeyDown={interactive ? (event) => handleKey(event, 'peak') : undefined}
      >
        {interactive && <rect className="landmark-hitbox" x="0" y="0" width="120" height="90" fill="transparent" stroke="none" />}
        <PeakPaths />
        {interactive && (
          <g className={cn('landmark-snow', snowMotion)}>
            <path className="landmark-effect landmark-snowflake" d="M26 18v7M22.5 21.5h7" />
            <path className="landmark-effect landmark-snowflake" d="M46 10v7M42.5 13.5h7" />
            <path className="landmark-effect landmark-snowflake" d="M67 5v7M63.5 8.5h7" />
            <path className="landmark-effect landmark-snowflake" d="M88 17v7M84.5 20.5h7" />
            <path className="landmark-effect landmark-snowflake" d="M101 30v7M97.5 33.5h7" />
            <path className="landmark-effect landmark-snowflake" d="M37 34v7M33.5 37.5h7" />
          </g>
        )}
      </g>
    </svg>
  );
}
