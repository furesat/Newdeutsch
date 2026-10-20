import { useId } from 'react';

/**
 * Deutsch da! işareti: gece mavisi zemin üstünde konuşma balonu biçiminde neon "D" + içinde parlayan
 * nokta ("da" = burada). Uygulama simgesi ve favicon ile aynı (public/favicon.svg). Dekoratif.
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
        <linearGradient id={`st${id}`} x1="0" y1="0" x2="1" y2="1">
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
      <path
        filter={`url(#gl${id})`}
        fill="none"
        stroke={`url(#st${id})`}
        strokeWidth="4.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M19 45 V17 H30 C41.5 17 47.5 24 47.5 31 C47.5 38 41.5 45 30 45 H26 L18.5 51.5 Z"
      />
      <circle cx="33" cy="31" r="3.6" fill="#fff" filter={`url(#gl${id})`} />
    </svg>
  );
}

/**
 * Yazı logosu "Deutsch da!": "Deutsch" düz, "da!" işaretle aynı neon gradyanla. lang=de; ekran
 * okuyucular tek bir ad okur. İşaretle birlikte kullanılacaksa BrandMark yanına koyun.
 */
export function BrandWordmark({ className }: { className?: string }) {
  return (
    <span lang="de" role="img" aria-label="Deutsch da!" className={['inline-flex items-baseline gap-[0.22em] font-extrabold tracking-tight', className].filter(Boolean).join(' ')}>
      <span aria-hidden>Deutsch</span>
      <span aria-hidden className="bg-gradient-to-br from-[#F28DAA] via-[#C9A4F7] to-[#7C9CF2] bg-clip-text text-transparent">
        da!
      </span>
    </span>
  );
}
