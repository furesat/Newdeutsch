import { useEffect, useId, useState } from 'react';
import type { RingValues } from '@/lib/dailyActivity';

/** Yumuşak Alp akşamı tonları (pembe · şeftali · lavanta). */
export const RING_COLORS = { review: '#F2789A', lesson: '#F4A97A', speak: '#9A8CF5' } as const;
/** Halkaların gradyan uçları (baş → uç). */
const RING_GRADIENTS = {
  review: ['#E9719A', '#F7A1BB'],
  lesson: ['#F08A6C', '#F8C99A'],
  speak: ['#7C8FF0', '#C9A4F7'],
} as const;

/** Apple Fitness tarzı iç içe üç halka (dıştan içe: Tekrar, Ders, Sprechen). Değerler 0–1. */
export function ActivityRings({ values, size = 124, label }: { values: RingValues; size?: number; label: string }) {
  const uid = useId().replace(/:/g, '');
  const stroke = size * 0.085;
  const gap = size * 0.035;
  // İlk açılışta boştan dolarak gelsin (Fitness hissi); sonraki değişimler de yumuşak geçer.
  const [filled, setFilled] = useState(false);
  useEffect(() => {
    const id = requestAnimationFrame(() => setFilled(true));
    return () => cancelAnimationFrame(id);
  }, []);
  const rings = [
    { key: 'review', v: values.review, color: RING_COLORS.review },
    { key: 'lesson', v: values.lesson, color: RING_COLORS.lesson },
    { key: 'speak', v: values.speak, color: RING_COLORS.speak },
  ] as const;
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} role="img" aria-label={label} className="shrink-0">
      <defs>
        {rings.map((r) => (
          <linearGradient key={r.key} id={`${uid}${r.key}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor={RING_GRADIENTS[r.key][0]} />
            <stop offset="1" stopColor={RING_GRADIENTS[r.key][1]} />
          </linearGradient>
        ))}
      </defs>
      {rings.map((r, i) => {
        const radius = size / 2 - stroke / 2 - i * (stroke + gap);
        const c = 2 * Math.PI * radius;
        return (
          <g key={r.key}>
            <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke={r.color} strokeOpacity={0.16} strokeWidth={stroke} />
            <circle
              cx={size / 2}
              cy={size / 2}
              r={radius}
              fill="none"
              stroke={`url(#${uid}${r.key})`}
              strokeWidth={stroke}
              strokeLinecap="round"
              strokeDasharray={c}
              strokeDashoffset={filled ? c * (1 - r.v) : c}
              transform={`rotate(-90 ${size / 2} ${size / 2})`}
              style={{ transition: `stroke-dashoffset 1400ms cubic-bezier(.25,.1,.25,1) ${i * 140}ms` }}
            />
          </g>
        );
      })}
    </svg>
  );
}
