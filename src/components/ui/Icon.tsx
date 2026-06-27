// Explicit icon registry — only bundle icons we reference.
import {
  Compass, Hand, CreditCard, Users, Clock, UtensilsCrossed, ShoppingCart,
  Home, TramFront, Music, GraduationCap, Stethoscope, CloudSun, Plane,
  Award, Headphones, BookOpen, PenLine, Mic, Footprints,
  Flame, Trophy, BookMarked, Sparkles, Star,
  // New badge icons
  Zap, Medal, Target, Brain, Search, Crown, Radio, ListMusic,
  Calendar, CalendarCheck, TrendingUp, NotebookPen, BookType,
  MessageSquare, Sun, Ear, RefreshCw, Dumbbell, Library,
  BookOpenCheck, Plus,
  type LucideIcon,
  type LucideProps,
} from 'lucide-react';

const REGISTRY: Record<string, LucideIcon> = {
  // Lesson/content icons
  Compass, Hand, CreditCard, Users, Clock, UtensilsCrossed, ShoppingCart,
  Home, TramFront, Stethoscope, CloudSun, Plane, PenLine, Mic,
  // Badge icons
  Footprints, Flame, Trophy, BookMarked, Sparkles, Star,
  Award, Headphones, Music, GraduationCap, BookOpen, Library,
  Zap, Medal, Target, Brain, Search, Crown, Radio, ListMusic,
  Calendar, CalendarCheck, TrendingUp, NotebookPen, BookType,
  MessageSquare, Sun, Ear, RefreshCw, Dumbbell,
  BookOpenCheck, Plus,
  // Aliases
  IdCard: CreditCard,
};

export function Icon({ name, ...props }: { name: string } & LucideProps) {
  const Cmp = REGISTRY[name] ?? BookOpen;
  return <Cmp {...props} />;
}
