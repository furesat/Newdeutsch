// Her hesabın kendi profili: girişte hesaba bağlı profil açılır. Hesabın bu cihazda profili yoksa
// bağlanmamış profillerden birini sahiplenir ya da yeni profil başlatır. Başka hesabın profili açılmaz.
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Plus } from 'lucide-react';
import { useStore } from '@/store/useStore';
import { isAdmin, useAuth } from '@/lib/auth';
import { defaultProfileName, ownProfiles, unclaimedProfiles, visibleProfiles } from '@/lib/profileOwner';
import { Avatar } from '@/components/ui/Avatar';
import { BrandMark } from '@/components/ui/BrandMark';
import { Card } from '@/components/ui/primitives';
import { useT } from '@/i18n';

export function AccountProfileGate({ children }: { children: ReactNode }) {
  const auth = useAuth();
  const profiles = useStore((s) => s.settings.profiles);
  const activeId = useStore((s) => s.settings.activeProfileId);
  const switchProfile = useStore((s) => s.switchProfile);
  const addProfile = useStore((s) => s.addProfile);
  const [busy, setBusy] = useState(false);
  const working = useRef(false);

  // Geliştirici de önce kendi profiline sahip olur; sonra başka profilleri görüntüleyebilir.
  const admin = isAdmin(auth);
  const own = ownProfiles(profiles, auth);
  const visible = admin && own.length === 0 ? own : visibleProfiles(profiles, auth);
  const activeOk = visible.some((p) => p.id === activeId);
  const unclaimed = auth.status === 'signedIn' ? unclaimedProfiles(profiles) : [];
  const needsChoice = !activeOk && visible.length === 0 && unclaimed.length > 0;

  // Görünür bir profile geç; hiç yoksa (ve sahiplenilecek profil yoksa) yeni profil aç.
  useEffect(() => {
    if (activeOk || needsChoice || working.current) return;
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
  }, [activeOk, needsChoice, visible, auth, addProfile, switchProfile]);

  if (activeOk) return <>{children}</>;
  if (!needsChoice) return <Waiting />;
  return <ClaimProfile busy={busy} setBusy={setBusy} />;
}

function Waiting() {
  return (
    <div className="grid min-h-[100dvh] place-items-center bg-bg">
      <div className="h-10 w-10 animate-spin rounded-full border-2 border-primary border-t-transparent" aria-hidden />
    </div>
  );
}

function ClaimProfile({ busy, setBusy }: { busy: boolean; setBusy: (b: boolean) => void }) {
  const { t } = useT();
  const auth = useAuth();
  const profiles = useStore((s) => s.settings.profiles);
  const updateProfile = useStore((s) => s.updateProfile);
  const switchProfile = useStore((s) => s.switchProfile);
  const addProfile = useStore((s) => s.addProfile);
  const unclaimed = unclaimedProfiles(profiles);

  async function pick(id: string | null) {
    if (busy || auth.status !== 'signedIn') return;
    setBusy(true);
    try {
      if (id) {
        const p = profiles.find((x) => x.id === id);
        updateProfile(id, { ownerId: auth.userId, email: p?.email || auth.email || '' });
        await switchProfile(id);
      } else {
        const nid = addProfile({ name: defaultProfileName(auth), email: auth.email ?? '', ownerId: auth.userId });
        await switchProfile(nid);
      }
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="grid min-h-[100dvh] place-items-center bg-bg px-4 py-10">
      <div className="w-full max-w-sm space-y-5">
        <header className="flex flex-col items-center gap-3 text-center">
          <BrandMark size={64} />
          <h1 className="text-2xl font-extrabold">{t('auth.claimTitle')}</h1>
          <p className="text-sm text-muted">{t('auth.claimText', { e: auth.email ?? '' })}</p>
        </header>
        <Card className="space-y-2">
          <ul className="space-y-2">
            {unclaimed.map((p) => (
              <li key={p.id}>
                <button
                  type="button"
                  disabled={busy}
                  onClick={() => void pick(p.id)}
                  className="flex min-h-14 w-full items-center gap-3 rounded-2xl border border-border px-3 py-2 text-left hover:bg-surface-2 disabled:opacity-60"
                >
                  <Avatar profile={p} size={40} />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate font-semibold">{p.name}</span>
                    <span className="block text-xs text-muted">{t('auth.claimThis')}</span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
          <button
            type="button"
            disabled={busy}
            onClick={() => void pick(null)}
            className="flex min-h-14 w-full items-center gap-3 rounded-2xl border border-dashed border-border px-3 py-2 text-left font-semibold hover:bg-surface-2 disabled:opacity-60"
          >
            <span className="grid h-10 w-10 place-items-center rounded-full bg-primary/10 text-primary">
              <Plus size={20} aria-hidden />
            </span>
            {t('auth.claimNew', { n: defaultProfileName(auth) })}
          </button>
        </Card>
        <p className="text-center text-xs text-muted">{t('auth.claimNote')}</p>
      </div>
    </main>
  );
}
