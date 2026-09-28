// Şarkı kapağı: gerçek kapak varsa o; yoksa emoji yerine neon çizgi plak (şarkıya göre sabit akşam tonu).
// Çalarken plak yavaşça döner (hareketi azalt açıksa durur).
import { useId } from 'react';
import { cn } from '@/lib/utils';

const TONES = [
  ['#E9719A', '#8B5CF6'],
  ['#F4A97A', '#E9719A'],
  ['#B384F0', '#5B7CF0'],
  ['#6CC4B8', '#5B7CF0'],
  ['#F2789A', '#F4A97A'],
  ['#7C9CF2', '#B384F0'],
] as const;

/** Şarkıya göre sabit iki renk (kapak + Şimdi Çalıyor zemini). */
export function toneFor(key: string): readonly [string, string] {
  let h = 0;
  for (const ch of key) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return TONES[h % TONES.length];
}

export function SongCover({
  songKey,
  title,
  coverImage,
  spinning = false,
  className,
}: {
  songKey: string;
  title: string;
  coverImage?: string;
  spinning?: boolean;
  className?: string;
}) {
  const uid = useId().replace(/:/g, '');
  const [a, b] = toneFor(songKey);
  if (coverImage) {
    return <img src={coverImage} alt="" className={cn('shrink-0 rounded-2xl object-cover', className)} />;
  }
  return (
    <svg viewBox="0 0 64 64" aria-hidden className={cn('shrink-0 rounded-2xl', className)}>
      <defs>
        <linearGradient id={`c${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#241C4A" />
          <stop offset="1" stopColor="#141129" />
        </linearGradient>
        <linearGradient id={`s${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={a} />
          <stop offset="1" stopColor={b} />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="14" fill={`url(#c${uid})`} />
      <g className={cn('vinyl', spinning && 'vinyl-spin')} fill="none">
        <circle cx="32" cy="32" r="22" stroke={`url(#s${uid})`} strokeWidth="2.2" />
        <circle cx="32" cy="32" r="17" stroke={`url(#s${uid})`} strokeOpacity="0.5" strokeWidth="1" />
        <circle cx="32" cy="32" r="13" stroke={`url(#s${uid})`} strokeOpacity="0.35" strokeWidth="1" />
        <circle cx="32" cy="32" r="8" fill={`url(#s${uid})`} />
        <path d="M18 22 A 17 17 0 0 1 26 16" stroke="#fff" strokeOpacity="0.55" strokeWidth="1.4" strokeLinecap="round" />
      </g>
      <text x="32" y="35.2" textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#fff">
        {title.trim().charAt(0).toUpperCase()}
      </text>
    </svg>
  );
}
