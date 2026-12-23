// Neon çizgi grafikleri (Landmarks ile aynı dil): dolan patika + haftalık konuşma çizgisi.
import { useEffect, useId, useRef, useState } from 'react';
import { useT } from '@/i18n';
import type { DaySpeak } from '@/lib/dailyActivity';
import { SPEAK_GOAL_MIN } from '@/lib/dailyActivity';
import { cn } from '@/lib/utils';

const DUSK = ['#E9719A', '#B384F0', '#7C9CF2'] as const;

/** YYYY-MM-DD → arayüz dilinde kısa gün adı. */
function dayLabel(date: string, locale: string): string {
  const [y, m, d] = date.split('-').map(Number);
  return new Date(y, m - 1, d).toLocaleDateString(locale, { weekday: 'short' });
}

function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return true;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches || document.documentElement.classList.contains('reduce-motion');
}

function DuskGradient({ id, x2 = 320 }: { id: string; x2?: number }) {
  return (
    <linearGradient id={id} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2={x2} y2="0">
      <stop offset="0" stopColor={DUSK[0]} />
      <stop offset="0.55" stopColor={DUSK[1]} />
      <stop offset="1" stopColor={DUSK[2]} />
    </linearGradient>
  );
}

const TRAIL = 'M8 60 C 44 60, 62 44, 98 46 S 150 58, 184 40 S 238 22, 270 24 S 298 18, 304 18';

/** Günün ilerlemesi: dağ patikası çizgisi dolar, parlayan nokta zirveye doğru yürür. */
export function ProgressTrail({ value, className }: { value: number; className?: string }) {
  const uid = useId().replace(/:/g, '');
  const v = Math.max(0, Math.min(1, value));
  const pathRef = useRef<SVGPathElement>(null);
  const [shown, setShown] = useState(0);
  const [dot, setDot] = useState({ x: 8, y: 60 });

  useEffect(() => {
    const el = pathRef.current;
    const len = el?.getTotalLength?.();
    const place = (t: number) => {
      setShown(t);
      if (el && len) {
        const p = el.getPointAtLength(len * t);
        setDot({ x: p.x, y: p.y });
      }
    };
    if (prefersReducedMotion()) {
      place(v);
      return;
    }
    const from = 0;
    const start = performance.now();
    let raf = 0;
    const step = (now: number) => {
      const k = Math.min(1, (now - start) / 1500);
      const eased = 1 - Math.pow(1 - k, 3);
      place(from + (v - from) * eased);
      if (k < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [v]);

  const done = v >= 1;
  return (
    <svg viewBox="0 0 320 72" className={cn('w-full', className)} fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <defs>
        <DuskGradient id={`t${uid}`} />
        <radialGradient id={`d${uid}`}>
          <stop offset="0" stopColor="#fff" />
          <stop offset="0.45" stopColor="#F7A1BB" />
          <stop offset="1" stopColor="#F7A1BB" stopOpacity="0" />
        </radialGradient>
      </defs>
      {/* Arkadaki silik dağ sırtı */}
      <path d="M0 66 L40 40 L60 50 L96 18 L120 36 L150 24 L186 48 L226 14 L252 30 L280 6 L320 40" stroke="currentColor" strokeOpacity="0.12" strokeWidth="1.5" />
      {/* Yürünecek yol */}
      <path d={TRAIL} stroke="currentColor" strokeOpacity="0.22" strokeWidth="2" strokeDasharray="2 6" />
      {/* Yürünen yol */}
      <path ref={pathRef} d={TRAIL} pathLength={1} stroke={`url(#t${uid})`} strokeWidth="3" strokeDasharray="1" strokeDashoffset={1 - shown} className="trail-glow" />
      {/* Zirve bayrağı */}
      <g className={cn('trail-flag', done && 'trail-flag-done')} stroke={done ? DUSK[0] : 'currentColor'} strokeOpacity={done ? 1 : 0.35} strokeWidth="1.8">
        <path d="M304 18 V3" />
        <path d="M304 3 L316 7 L304 11" fill={done ? DUSK[0] : 'none'} />
      </g>
      <circle cx={dot.x} cy={dot.y} r="9" fill={`url(#d${uid})`} className="trail-dot" />
      <circle cx={dot.x} cy={dot.y} r="3" fill="#fff" />
    </svg>
  );
}

/** Son 7 gün konuşma dakikaları: çizgi soldan çizilerek gelir, alanı yavaşça dolar; güne dokununca değer. */
export function WeekSpeakChart({ days }: { days: DaySpeak[] }) {
  const uid = useId().replace(/:/g, '');
  const [sel, setSel] = useState<number | null>(null);
  const { t, locale } = useT();
  const W = 320;
  const top = 22;
  const bottom = 84;
  const left = 14;
  const right = W - 14;
  const max = Math.max(SPEAK_GOAL_MIN * 1.4, ...days.map((d) => d.min));
  const x = (i: number) => left + ((right - left) * i) / Math.max(1, days.length - 1);
  const y = (m: number) => bottom - ((bottom - top) * m) / max;
  const pts = days.map((d, i) => [x(i), y(d.min)] as const);
  // Yumuşak eğri (Catmull-Rom → Bezier), aşırı salınımı önlemek için y sınırlanır.
  let line = `M${pts[0][0]} ${pts[0][1]}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] ?? pts[i];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[i + 2] ?? p2;
    const c1y = Math.min(bottom, p1[1] + (p2[1] - p0[1]) / 6);
    const c2y = Math.min(bottom, p2[1] - (p3[1] - p1[1]) / 6);
    line += ` C${p1[0] + (p2[0] - p0[0]) / 6} ${c1y}, ${p2[0] - (p3[0] - p1[0]) / 6} ${c2y}, ${p2[0]} ${p2[1]}`;
  }
  const area = `${line} L${right} ${bottom} L${left} ${bottom} Z`;
  const goalY = y(SPEAK_GOAL_MIN);
  const today = days.length - 1;
  const active = sel ?? today;
  const fmt = (m: number) => (m > 0 && m < 1 ? '<1' : String(Math.floor(m)));

  return (
    <figure className="m-0">
      <svg viewBox={`0 0 ${W} 104`} className="w-full" role="img" aria-label={t('week.aria', { list: days.map((d) => t('week.day', { d: dayLabel(d.date, locale), n: fmt(d.min) })).join(', ') })}>
        <defs>
          <DuskGradient id={`l${uid}`} x2={W} />
          <linearGradient id={`a${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={DUSK[1]} stopOpacity="0.35" />
            <stop offset="1" stopColor={DUSK[1]} stopOpacity="0" />
          </linearGradient>
        </defs>
        {/* Hedef çizgisi */}
        <line x1={left} x2={right} y1={goalY} y2={goalY} stroke="currentColor" strokeOpacity="0.2" strokeDasharray="3 5" />
        <path d={area} fill={`url(#a${uid})`} className="area-fade" />
        <path d={line} pathLength={1} fill="none" stroke={`url(#l${uid})`} strokeWidth="2.5" strokeLinecap="round" className="line-draw trail-glow" />
        {pts.map(([px, py], i) => (
          <g key={days[i].date}>
            <circle
              cx={px}
              cy={py}
              r={i === active ? 5 : 3.5}
              fill={i === active ? DUSK[0] : DUSK[1]}
              stroke="rgb(var(--bg))"
              strokeWidth="2"
              className="spark-dot"
              style={{ animationDelay: `${400 + i * 110}ms` }}
            />
            <text x={px} y={100} textAnchor="middle" fontSize="10" fill="currentColor" className={i === active ? 'font-semibold' : 'text-muted'}>
              {dayLabel(days[i].date, locale)}
            </text>
            {/* Geniş dokunma alanı */}
            <rect
              x={px - 20}
              y={0}
              width={40}
              height={104}
              fill="transparent"
              onPointerEnter={() => setSel(i)}
              onPointerLeave={() => setSel(null)}
              onClick={() => setSel(i)}
            />
          </g>
        ))}
        <text x={Math.min(right - 16, Math.max(left + 16, pts[active][0]))} y={Math.max(12, pts[active][1] - 10)} textAnchor="middle" fontSize="11" fontWeight="700" fill="currentColor">
          {fmt(days[active].min)} {t('unit.min')}
        </text>
      </svg>
      <figcaption className="mt-1 flex items-center gap-1.5 text-[11px] text-muted">
        <svg width="18" height="4" aria-hidden>
          <line x1="0" x2="18" y1="2" y2="2" stroke="currentColor" strokeOpacity="0.5" strokeDasharray="3 3" />
        </svg>
        {t('week.caption', { n: SPEAK_GOAL_MIN })}
      </figcaption>
    </figure>
  );
}

/** 0 → hedef arasında yumuşak sayaç (hareketi azalt açıksa doğrudan hedef). */
export function useCountUp(target: number, ms = 1300): number {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (prefersReducedMotion()) {
      setN(target);
      return;
    }
    const start = performance.now();
    let raf = 0;
    const step = (now: number) => {
      const k = Math.min(1, (now - start) / ms);
      setN(target * (1 - Math.pow(1 - k, 3)));
      if (k < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [target, ms]);
  return n;
}

/** Yarım daire neon gösterge: yay dolar, ortadaki yüzde sayarak yükselir; isteğe bağlı geçme çizgisi. */
export function ScoreGauge({ value, caption, pass, className }: { value: number; caption: string; pass?: number; className?: string }) {
  const uid = useId().replace(/:/g, '');
  const { locale } = useT();
  const pct = (n: number) => new Intl.NumberFormat(locale, { style: 'percent' }).format(n);
  const v = Math.max(0, Math.min(1, value));
  const shown = useCountUp(v);
  const arc = 'M20 110 A 90 90 0 0 1 200 110';
  const passPt = pass === undefined ? null : { a: Math.PI * (1 - pass) };
  return (
    <figure className={cn('m-0', className)}>
      <svg viewBox="0 0 220 124" className="mx-auto w-full max-w-[260px]" role="img" aria-label={`${caption}: ${pct(v)}`}>
        <defs>
          <DuskGradient id={`g${uid}`} x2={220} />
        </defs>
        <path d={arc} fill="none" stroke="currentColor" strokeOpacity="0.14" strokeWidth="12" strokeLinecap="round" />
        <path d={arc} pathLength={1} fill="none" stroke={`url(#g${uid})`} strokeWidth="12" strokeLinecap="round" strokeDasharray="1" strokeDashoffset={1 - shown} className="trail-glow" />
        {passPt && (
          <line
            x1={110 + Math.cos(passPt.a) * 76}
            y1={110 - Math.sin(passPt.a) * 76}
            x2={110 + Math.cos(passPt.a) * 104}
            y2={110 - Math.sin(passPt.a) * 104}
            stroke="currentColor"
            strokeOpacity="0.55"
            strokeWidth="2"
            strokeLinecap="round"
          />
        )}
        <text x="110" y="100" textAnchor="middle" fontSize="38" fontWeight="800" fill="currentColor" className="tabular-nums">
          {pct(shown)}
        </text>
      </svg>
      <figcaption className="-mt-1 text-[13px] font-semibold text-muted">{caption}</figcaption>
    </figure>
  );
}

/** Sayarak yükselen sayı (tam sayı). */
export function CountUp({ value, prefix = '', suffix = '' }: { value: number; prefix?: string; suffix?: string }) {
  const n = useCountUp(value, 1100);
  return (
    <span className="tabular-nums">
      {prefix}
      {Math.round(n)}
      {suffix}
    </span>
  );
}

/** Turlar arası karşılaştırma: neon sütunlar sırayla aşağıdan dolar (0–1). */
export function RoundBars({ items, caption }: { items: { label: string; value: number | null; text: string }[]; caption: string }) {
  const uid = useId().replace(/:/g, '');
  const [grown, setGrown] = useState(prefersReducedMotion());
  useEffect(() => {
    const id = requestAnimationFrame(() => setGrown(true));
    return () => cancelAnimationFrame(id);
  }, []);
  const H = 96;
  const colW = 300 / items.length;
  return (
    <figure className="m-0">
      <svg viewBox={`0 0 300 ${H + 34}`} className="w-full text-text" role="img" aria-label={`${caption}: ${items.map((i) => `${i.label} ${i.text}`).join(', ')}`}>
        <defs>
          <linearGradient id={`b${uid}`} x1="0" y1="1" x2="0" y2="0">
            <stop offset="0" stopColor={DUSK[2]} />
            <stop offset="0.5" stopColor={DUSK[1]} />
            <stop offset="1" stopColor={DUSK[0]} />
          </linearGradient>
        </defs>
        {items.map((it, i) => {
          const cx = colW * i + colW / 2;
          const v = it.value === null ? 0 : Math.max(0.03, Math.min(1, it.value));
          const h = (H - 14) * v;
          return (
            <g key={it.label}>
              <rect x={cx - 14} y={14} width={28} height={H - 14} rx={14} fill="currentColor" fillOpacity="0.08" />
              <rect
                x={cx - 14}
                width={28}
                rx={14}
                y={H - h}
                height={h}
                fill={`url(#b${uid})`}
                className="trail-glow"
                style={{
                  transformBox: 'fill-box',
                  transformOrigin: 'bottom',
                  transform: grown ? 'scaleY(1)' : 'scaleY(0)',
                  transition: `transform 1100ms cubic-bezier(.25,.1,.25,1) ${i * 180}ms`,
                }}
              />
              <text x={cx} y={10} textAnchor="middle" fontSize="11" fontWeight="700" fill="currentColor">
                {it.text}
              </text>
              <text x={cx} y={H + 18} textAnchor="middle" fontSize="11" fill="currentColor" className="text-muted">
                {it.label}
              </text>
            </g>
          );
        })}
      </svg>
      <figcaption className="text-[12px] text-muted">{caption}</figcaption>
    </figure>
  );
}
