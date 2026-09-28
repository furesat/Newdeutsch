import { useId } from 'react';

/**
 * DeutschWeg işareti: gece mavisi zemin üstünde neon dağ sırtı + zirvede parlayan nokta
 * + altta noktalı "Weg" (yol). Uygulama simgesi ve favicon ile aynı (public/favicon.svg). Dekoratif.
 */
export function BrandMark({ size = 96, className }: { size?: number; className?: string }) {
  const id = useId().replace(/:/g, '');
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden className={className}>
      <defs>
        <linearGradient id={`bg${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#2B2152" />
          <stop offset="1" stopColor="#15122E" />
        </linearGradient>
        <linearGradient id={`st${id}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#F28DAA" />
          <stop offset=".55" stopColor="#C9A4F7" />
          <stop offset="1" stopColor="#7C9CF2" />
        </linearGradient>
        <filter id={`gl${id}`} x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="1.6" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <rect width="64" height="64" rx="15" fill={`url(#bg${id})`} />
      <g filter={`url(#gl${id})`} fill="none" stroke={`url(#st${id})`} strokeLinecap="round" strokeLinejoin="round">
        <path d="M10 44 L22 28 L29 36 L39 19 L54 44" strokeWidth="4.2" />
        <path d="M14 52 C 24 47, 36 50, 50 45" strokeWidth="2.4" strokeDasharray="0.1 5" />
      </g>
      <circle cx="39" cy="19" r="3.2" fill="#fff" filter={`url(#gl${id})`} />
    </svg>
  );
}
