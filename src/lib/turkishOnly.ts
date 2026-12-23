// Yalnız Türkçe anlatılan bölümler başka dilde öğrenenin menüsünde görünmez (adresleri açık kalır).
import { useMembership } from '@/lib/teamAccess';
import { useStore } from '@/store/useStore';

/** Menüde gizlenecek mi? Hızlandırılmış A1 baştan sona Türkçedir; oyunlar ve Gramer Bankası personelde gizlenir (/eder ile aynı kural). */
export function useHiddenEntry(): (to: string) => boolean {
  const turkish = useStore((s) => (s.settings.courseLang ?? 'tr') === 'tr');
  const team = !!useMembership();
  return (to) => !turkish && (to === '/gulben' || (team && (to === '/spiele' || to === '/grammar')));
}
