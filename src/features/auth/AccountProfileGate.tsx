// Her hesabın kendi profili, bulutta saklanır (src/lib/accountSync.ts). Girişte hesabın bu cihazda profili yoksa:
//   1) buluttaki profili geri yükle (aynı e-postayla başka cihazda kullanıldıysa),
//   2) yoksa bu cihazda kullanılan (etkin, hesapsız) profili hesaba bağla ve buluta yükle,
//   3) o da yoksa yeni profil aç.
// Bulut okunamazsa yeni profil AÇILMAZ (eski ilerleme kaybolmuş görünürdü): tekrar dene ekranı çıkar.
// Seçim ekranı yok; başka hesabın profili açılmaz. Başlangıç cevapları (journey) dahil her şey profille gider.
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Button } from '@/components/ui/primitives';
import { useT } from '@/i18n';
import { useStore } from '@/store/useStore';
import { isAdmin, useAuth, type AuthState } from '@/lib/auth';
import { defaultProfileName, ownProfiles, visibleProfiles } from '@/lib/profileOwner';
import { importAccountProfiles, pullAccountProfiles, withTimeout } from '@/lib/accountSync';
import { exportProfileSnapshot, importProfileSnapshot } from '@/lib/db';
import { triggerSync } from '@/lib/sync';
import { defaultProfiles, type Profile } from '@/types/progress';

const SEED_IDS = new Set(defaultProfiles.map((p) => p.id));

function newProfileId(): string {
  return `p_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
}

/** Bu cihazda etkin, hesapsız profil: kullanılmışsa hesaba bağlanır. Hazır gelen örnek profiller kopyalanır. */
async function linkDeviceProfile(current: Profile, auth: Extract<AuthState, { status: 'signedIn' }> | AuthState): Promise<Profile | null> {
  if (auth.status !== 'signedIn' || !auth.userId) return null;
  const email = auth.email ?? '';
  if (!SEED_IDS.has(current.id)) return { ...current, ownerId: auth.userId, email: current.email || email };
  // Örnek profil kimlikleri her cihazda aynıdır: hesaba kendi kimliğiyle kopyala, yalnızca kullanılmışsa.
  const snap = await exportProfileSnapshot(current);
  const used =
    snap.progress.xp > 0 ||
    Object.keys(snap.progress.completedLessons ?? {}).length > 0 ||
    snap.cards.length > 0 ||
    (snap.journey != null && !snap.journey.needsSetup);
  if (!used) return null;
  const sameEmail = current.email && current.email.toLowerCase() === email.toLowerCase();
  const profile: Profile = {
    ...current,
    id: newProfileId(),
    ownerId: auth.userId,
    email,
    name: sameEmail ? current.name : defaultProfileName(auth),
    createdAt: Date.now(),
  };
  await importProfileSnapshot({ ...snap, profile, journey: snap.journey ? { ...snap.journey, profileId: profile.id } : undefined });
  return profile;
}

export function AccountProfileGate({ children }: { children: ReactNode }) {
  const auth = useAuth();
  const profiles = useStore((s) => s.settings.profiles);
  const activeId = useStore((s) => s.settings.activeProfileId);
  const switchProfile = useStore((s) => s.switchProfile);
  const addProfile = useStore((s) => s.addProfile);
  const adoptProfiles = useStore((s) => s.adoptProfiles);
  const setSettings = useStore((s) => s.setSettings);
  const working = useRef(false);
  const syncedFor = useRef<string | null>(null);
  const [offline, setOffline] = useState(false);
  const { t } = useT();

  // Geliştirici de önce kendi profiline sahip olur; sonra başka profilleri görüntüleyebilir.
  const admin = isAdmin(auth);
  const own = ownProfiles(profiles, auth);
  const visible = admin && own.length === 0 ? own : visibleProfiles(profiles, auth);
  const activeOk = visible.some((p) => p.id === activeId);

  // Görünür etkin profil yok → bul, bağla ya da aç.
  useEffect(() => {
    if (activeOk || offline || working.current) return;
    working.current = true;
    void (async () => {
      if (auth.status === 'signedIn' && auth.userId && own.length === 0) {
        const uid = auth.userId;
        // 1) Bulut
        let remote = await withTimeout(pullAccountProfiles(uid), 8000, 'error' as const);
        if (remote === 'error') remote = await withTimeout(pullAccountProfiles(uid), 15000, 'error' as const);
        if (remote === 'error') return setOffline(true);
        syncedFor.current = uid;
        if (Array.isArray(remote) && remote.length) {
          const adopted = await importAccountProfiles(uid, remote, new Set(profiles.map((p) => p.id)));
          await adoptProfiles(adopted.length ? adopted : remote.map((r) => ({ ...r.snapshot.profile, ownerId: uid })), remote[0].snapshot.profile.id);
          // Başlangıç soruları bu profilde zaten cevaplanmışsa yeni cihazda tekrar sorma.
          const top = remote[0].snapshot;
          if ((top.journey && !top.journey.needsSetup) || top.progress.xp > 0) setSettings({ onboarded: true });
          return;
        }
        // 2) Bu cihazda kullanılan profil
        const current = profiles.find((p) => p.id === activeId && !p.ownerId);
        const linked = current ? await linkDeviceProfile(current, auth) : null;
        if (linked) {
          await adoptProfiles([linked], linked.id);
          triggerSync(0);
          return;
        }
        // 3) Yeni profil
        const id = addProfile({ name: defaultProfileName(auth), email: auth.email ?? '', ownerId: uid });
        await switchProfile(id);
        triggerSync(0);
        return;
      }
      const target = visible[0]?.id ?? addProfile({ name: 'Profil' });
      await switchProfile(target);
    })().finally(() => {
      working.current = false;
    });
  }, [activeOk, visible, own.length, profiles, activeId, auth, addProfile, switchProfile, adoptProfiles, setSettings, offline]);

  // Hesabın profili zaten bu cihazda: oturum başına bir kez buluttakiyle eşitle (yeni/daha güncel olanları al, sonra yükle).
  useEffect(() => {
    if (!activeOk || auth.status !== 'signedIn' || !auth.userId || syncedFor.current === auth.userId) return;
    const uid = auth.userId;
    syncedFor.current = uid;
    void (async () => {
      const remote = await pullAccountProfiles(uid);
      if (Array.isArray(remote) && remote.length) {
        const local = new Set(useStore.getState().settings.profiles.map((p) => p.id));
        const adopted = await importAccountProfiles(uid, remote, local);
        if (adopted.length) await adoptProfiles(adopted);
      }
      triggerSync(0);
    })();
  }, [activeOk, auth, adoptProfiles]);

  if (activeOk) return <>{children}</>;
  if (offline)
    return (
      <div className="grid min-h-[100dvh] place-items-center bg-bg px-6 text-center text-text">
        <div className="max-w-sm space-y-4">
          <p role="alert" className="text-lg font-semibold">{t('auth.err.network')}</p>
          <Button full onClick={() => setOffline(false)}>{t('quiz.retry')}</Button>
        </div>
      </div>
    );
  return (
    <div className="grid min-h-[100dvh] place-items-center bg-bg">
      <div className="h-10 w-10 animate-spin rounded-full border-2 border-primary border-t-transparent" aria-hidden />
    </div>
  );
}
