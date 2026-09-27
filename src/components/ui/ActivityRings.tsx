import { useEffect, useState } from 'react';
import type { RingValues } from '@/lib/dailyActivity';

export const RING_COLORS = { review: '#FF5A5F', lesson: '#FFB547', speak: '#34C3B0' } as const;

/** Apple Fitness tarzı iç içe üç halka (dıştan içe: Tekrar, Ders, Sprechen). Değerler 0–1. */
export function ActivityRings({ values, size = 124, label }: { values: RingValues; size?: number; label: string }) {
  const stroke = size * 0.1;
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
  ];
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} role="img" aria-label={label} className="shrink-0">
      {rings.map((r, i) => {
        const radius = size / 2 - stroke / 2 - i * (stroke + 2);
        const c = 2 * Math.PI * radius;
        return (
          <g key={r.key}>
            <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke={r.color} strokeOpacity={0.22} strokeWidth={stroke} />
            <circle
              cx={size / 2}
              cy={size / 2}
              r={radius}
              fill="none"
              stroke={r.color}
              strokeWidth={stroke}
              strokeLinecap="round"
              strokeDasharray={c}
              strokeDashoffset={filled ? c * (1 - r.v) : c}
              transform={`rotate(-90 ${size / 2} ${size / 2})`}
              style={{ transition: `stroke-dashoffset 1100ms cubic-bezier(.2,.8,.2,1) ${i * 120}ms` }}
            />
          </g>
        );
      })}
    </svg>
  );
}
