import type { Profile } from '@/types/progress';
import { getAccent } from '@/lib/theme';
import { cn } from '@/lib/utils';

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
        'grid shrink-0 place-items-center overflow-hidden rounded-full font-extrabold text-white',
        ring && 'ring-2 ring-primary ring-offset-2 ring-offset-bg',
        className,
      )}
      style={{ width: size, height: size, backgroundColor: accent.hex, fontSize: size * 0.4 }}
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
