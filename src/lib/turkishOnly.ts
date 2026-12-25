// Yalnız Türkçe anlatılan bölümler başka dilde öğrenenin menüsünde görünmez (adresleri açık kalır).
// Şarkılar kapalıysa (src/lib/contentRights.ts) müzik hiçbir menüde görünmez.
import { useMembership } from '@/lib/teamAccess';
import { songsEnabled } from '@/lib/contentRights';
import { useStore } from '@/store/useStore';

/** Menüde gizlenecek mi? Hızlandırılmış A1 baştan sona Türkçedir; oyunlar, Gramer Bankası ve Dein Weg (genel kursun planı, İspanyolcası yok), Sprechen personelde gizlenir; onların planı /eder. */
export function useHiddenEntry(): (to: string) => boolean {
  const turkish = useStore((s) => (s.settings.courseLang ?? 'tr') === 'tr');
  const team = !!useMembership();
  const songs = songsEnabled();
  return (to) => (to === '/music' && !songs) || (!turkish && (to === '/gulben' || (team && (to === '/spiele' || to === '/grammar' || to === '/path' || to === '/sprechen'))));
}
