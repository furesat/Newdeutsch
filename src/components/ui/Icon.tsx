// Explicit icon registry so we only bundle the icons we actually reference
// (a namespace `import * as Icons from 'lucide-react'` pulls in everything).
import {
  Compass,
  Hand,
  CreditCard,
  Users,
  Clock,
  UtensilsCrossed,
  ShoppingCart,
  Home,
  TramFront,
  Music,
  GraduationCap,
  Stethoscope,
  CloudSun,
  Plane,
  Award,
  Headphones,
  BookOpen,
  PenLine,
  Mic,
  Footprints,
  Flame,
  Trophy,
  BookMarked,
  Sparkles,
  type LucideIcon,
  type LucideProps,
} from 'lucide-react';

const REGISTRY: Record<string, LucideIcon> = {
  Compass,
  Hand,
  CreditCard,
  IdCard: CreditCard, // alias: lucide has no IdCard in this version
  Users,
  Clock,
  UtensilsCrossed,
  ShoppingCart,
  Home,
  TramFront,
  Music,
  GraduationCap,
  Stethoscope,
  CloudSun,
  Plane,
  Award,
  Headphones,
  BookOpen,
  PenLine,
  Mic,
  Footprints,
  Flame,
  Trophy,
  BookMarked,
  Sparkles,
};

export function Icon({ name, ...props }: { name: string } & LucideProps) {
  const Cmp = REGISTRY[name] ?? BookOpen;
  return <Cmp {...props} />;
}
