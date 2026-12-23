// Yalnız Türkçe anlatılan bölümler başka dilde öğrenenin menüsünde görünmez (adresleri açık kalır).
import { useMembership } from '@/lib/teamAccess';
import { useStore } from '@/store/useStore';

/** Menüde gizlenecek mi? Hızlandırılmış A1 baştan sona Türkçedir; oyunlar, Gramer Bankası ve Dein Weg (genel kursun planı, İspanyolcası yok), Sprechen personelde gizlenir; onların planı /eder. */
export function useHiddenEntry(): (to: string) => boolean {
  const turkish = useStore((s) => (s.settings.courseLang ?? 'tr') === 'tr');
  const team = !!useMembership();
  return (to) => !turkish && (to === '/gulben' || (team && (to === '/spiele' || to === '/grammar' || to === '/path' || to === '/sprechen')));
}
