import type { Profile } from '@/types/progress';
import { getAccent } from '@/lib/theme';
import { cn } from '@/lib/utils';

/** Initials colour with the higher contrast on the accent (white vs. dark text). Initials are bold
 *  and large (WCAG large text, ≥ 3:1). */
export function textOn(hex: string): string {
  const h = hex.replace('#', '');
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  const lum = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  const dark = 0.0102; // luminance of #1A1A2E
  return 1.05 / (lum + 0.05) >= (lum + 0.05) / (dark + 0.05) ? '#FFFFFF' : '#1A1A2E';
}

function initials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (!parts.length) return '?';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

export function Avatar({
  profile,
  size = 48,
  className,
  ring,
}: {
  profile: Profile;
  size?: number;
  className?: string;
  ring?: boolean;
}) {
  const accent = getAccent(profile.accent);
  return (
    <div
      className={cn(
        'grid shrink-0 place-items-center overflow-hidden rounded-full font-extrabold',
        ring && 'ring-2 ring-primary ring-offset-2 ring-offset-bg',
        className,
      )}
      style={{ width: size, height: size, backgroundColor: accent.hex, color: textOn(accent.hex), fontSize: size * 0.4 }}
      aria-hidden
    >
      {profile.avatarDataUrl ? (
        <img src={profile.avatarDataUrl} alt="" className="h-full w-full object-cover" draggable={false} />
      ) : (
        <span>{initials(profile.name)}</span>
      )}
    </div>
  );
}
