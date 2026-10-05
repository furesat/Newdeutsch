// Hesap ↔ profil bağı: girişli kullanıcı yalnızca kendi hesabına bağlı profilleri görür;
// misafir ve girişsiz kullanım yalnızca hiçbir hesaba bağlı olmayan profilleri görür.
import type { Profile } from '@/types/progress';
import { isAdmin, type AuthState } from './auth';

export function visibleProfiles(profiles: Profile[], auth: AuthState): Profile[] {
  // Geliştirici: kendi profili + bu cihazdaki herkesin profili (görüntüleme için).
  if (isAdmin(auth)) return profiles;
  if (auth.status === 'signedIn') return profiles.filter((p) => p.ownerId === auth.userId);
  return profiles.filter((p) => !p.ownerId);
}

/** Bu cihazda henüz kimseye bağlanmamış profiller (ilk girişte "hangisi senin?" seçimi). */
export function unclaimedProfiles(profiles: Profile[]): Profile[] {
  return profiles.filter((p) => !p.ownerId);
}

/** Yeni profil adı: sağlayıcı adı, yoksa e-postanın @ öncesi. */
export function defaultProfileName(auth: AuthState): string {
  if (auth.name) return auth.name.slice(0, 40);
  const local = (auth.email ?? '').split('@')[0]?.replace(/[._-]+/g, ' ').trim();
  return local ? local.replace(/\b\p{L}/gu, (c) => c.toLocaleUpperCase('tr')).slice(0, 40) : 'Profil';
}

export function ownProfiles(profiles: Profile[], auth: AuthState): Profile[] {
  return auth.status === 'signedIn' ? profiles.filter((p) => p.ownerId === auth.userId) : [];
}
