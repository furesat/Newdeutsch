// Estate Wars — pawn icons (lucide) and pawn names.
import { Anchor, Coffee, Crown, Flower2, Guitar, Rocket, type LucideIcon } from 'lucide-react';

export const PAWN_ICONS: Record<string, LucideIcon> = {
  rocket: Rocket,
  crown: Crown,
  anchor: Anchor,
  tulip: Flower2,
  guitar: Guitar,
  teapot: Coffee,
};

export const PAWN_NAMES: Record<string, string> = {
  rocket: 'Roket',
  crown: 'Taç',
  anchor: 'Çapa',
  tulip: 'Lale',
  guitar: 'Gitar',
  teapot: 'Çaydanlık',
};

export function PawnIcon({ pawn, size = 18, className }: { pawn: string; size?: number; className?: string }) {
  const I = PAWN_ICONS[pawn] ?? Rocket;
  return <I size={size} strokeWidth={2.4} className={className} aria-hidden />;
}
