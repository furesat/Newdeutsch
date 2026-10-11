// Her hesabın kendi profili: girişte hesaba bağlı profil açılır; hesabın bu cihazda profili yoksa
// otomatik olarak yeni profil başlar (seçim ekranı yok). Bu cihazdaki eski, hesapsız bir profili
// hesabına bağlamak isteyen bunu sonradan Ayarlar → Hesap'tan yapar (LinkLocalProfiles).
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Check, Link2 } from 'lucide-react';
import { useStore } from '@/store/useStore';
import { isAdmin, useAuth } from '@/lib/auth';
import { defaultProfileName, ownProfiles, unclaimedProfiles, visibleProfiles } from '@/lib/profileOwner';
import { Avatar } from '@/components/ui/Avatar';
import { useT } from '@/i18n';

export function AccountProfileGate({ children }: { children: ReactNode }) {
  const auth = useAuth();
  const profiles = useStore((s) => s.settings.profiles);
  const activeId = useStore((s) => s.settings.activeProfileId);
  const switchProfile = useStore((s) => s.switchProfile);
  const addProfile = useStore((s) => s.addProfile);
  const working = useRef(false);

  // Geliştirici de önce kendi profiline sahip olur; sonra başka profilleri görüntüleyebilir.
  const admin = isAdmin(auth);
  const own = ownProfiles(profiles, auth);
  const visible = admin && own.length === 0 ? own : visibleProfiles(profiles, auth);
  const activeOk = visible.some((p) => p.id === activeId);

  // Görünür bir profile geç; hiç yoksa yeni profil aç (girişliyse hesaba bağlı).
  useEffect(() => {
    if (activeOk || working.current) return;
    working.current = true;
    const target =
      visible[0]?.id ??
      addProfile(
        auth.status === 'signedIn'
          ? { name: defaultProfileName(auth), email: auth.email ?? '', ownerId: auth.userId }
          : { name: 'Profil' },
      );
    void switchProfile(target).finally(() => {
      working.current = false;
    });
  }, [activeOk, visible, auth, addProfile, switchProfile]);

  if (activeOk) return <>{children}</>;
  return (
    <div className="grid min-h-[100dvh] place-items-center bg-bg">
      <div className="h-10 w-10 animate-spin rounded-full border-2 border-primary border-t-transparent" aria-hidden />
    </div>
  );
}

/** İsteğe bağlı: bu cihazdaki hesapsız profillerden birini girişli hesaba bağla (Ayarlar → Hesap). */
export function LinkLocalProfiles() {
  const { t } = useT();
  const auth = useAuth();
  const profiles = useStore((s) => s.settings.profiles);
  const updateProfile = useStore((s) => s.updateProfile);
  const [linked, setLinked] = useState<string[]>([]);
  if (auth.status !== 'signedIn') return null;
  const unclaimed = unclaimedProfiles(profiles);
  if (unclaimed.length === 0 && linked.length === 0) return null;

  function link(id: string) {
    if (auth.status !== 'signedIn') return;
    const p = profiles.find((x) => x.id === id);
    updateProfile(id, { ownerId: auth.userId, email: p?.email || auth.email || '' });
    setLinked((l) => [...l, id]);
  }

  return (
    <div className="space-y-2 border-t border-border pt-3">
      <p className="font-semibold">{t('auth.linkTitle')}</p>
      <p className="text-xs text-muted">{t('auth.linkText')}</p>
      <ul className="space-y-2">
        {profiles
          .filter((p) => !p.ownerId || linked.includes(p.id))
          .map((p) => (
            <li key={p.id} className="flex min-h-12 items-center gap-3 rounded-2xl border border-border px-3 py-2">
              <Avatar profile={p} size={36} />
              <span className="min-w-0 flex-1 truncate font-semibold">{p.name}</span>
              {linked.includes(p.id) ? (
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-primary">
                  <Check size={14} aria-hidden /> {t('auth.linked')}
                </span>
              ) : (
                <button
                  type="button"
                  onClick={() => link(p.id)}
                  className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-border px-3 text-xs font-semibold hover:border-primary hover:text-primary"
                >
                  <Link2 size={14} aria-hidden /> {t('auth.linkBtn')}
                </button>
              )}
            </li>
          ))}
      </ul>
    </div>
  );
}
