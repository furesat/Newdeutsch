import { useId } from 'react';

/** Uygulama simgesiyle aynı marka işareti (dekoratif). */
export function BrandMark({ size = 96 }: { size?: number }) {
  const id = `dw-g${useId().replace(/:/g, '')}`;
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#E63946" />
          <stop offset="1" stopColor="#C1293C" />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="60" height="60" rx="16" fill={`url(#${id})`} />
      <circle cx="32" cy="32" r="19" fill="#fff" />
      <path d="M22 38 L32 24 L42 38" fill="none" stroke="#2A9D8F" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
