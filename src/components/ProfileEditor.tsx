import { useRef, useState } from 'react';
import { Camera, Trash2, X, Check } from 'lucide-react';
import type { Profile } from '@/types/progress';
import type { AccentKey } from '@/lib/theme';
import { ACCENT_LIST } from '@/lib/theme';
import { fileToAvatarDataUrl } from '@/lib/image';
import { useStore } from '@/store/useStore';
import { Avatar } from '@/components/ui/Avatar';
import { Button } from '@/components/ui/primitives';
import { cn } from '@/lib/utils';

export function ProfileEditor({ profile, onClose }: { profile: Profile; onClose: () => void }) {
  const updateProfile = useStore((s) => s.updateProfile);
  const deleteProfile = useStore((s) => s.deleteProfile);
  const profileCount = useStore((s) => s.settings.profiles.length);
  const fileRef = useRef<HTMLInputElement>(null);

  const [name, setName] = useState(profile.name);
  const [email, setEmail] = useState(profile.email);
  const [bio, setBio] = useState(profile.bio ?? '');
  const [accent, setAccent] = useState<AccentKey>(profile.accent);
  const [avatar, setAvatar] = useState<string | undefined>(profile.avatarDataUrl);
  const [busy, setBusy] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);

  const preview: Profile = { ...profile, name: name || 'Profil', accent, avatarDataUrl: avatar };

  async function onPick(file: File) {
    setBusy(true);
    try {
      setAvatar(await fileToAvatarDataUrl(file));
    } catch {
      /* yoksay */
    } finally {
      setBusy(false);
    }
  }

  function save() {
    updateProfile(profile.id, {
      name: name.trim() || 'Profil',
      email: email.trim(),
      bio: bio.trim() || undefined,
      accent,
      avatarDataUrl: avatar,
    });
    onClose();
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 p-0 sm:items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className="card sheet max-h-[92dvh] w-full max-w-md overflow-y-auto rounded-b-none rounded-t-3xl p-5 sm:rounded-3xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-bold">Profili Düzenle</h2>
          <button onClick={onClose} aria-label="Kapat" className="rounded-full p-1.5 text-muted hover:bg-surface-2">
            <X size={20} />
          </button>
        </div>

        {/* Avatar */}
        <div className="mb-5 flex flex-col items-center gap-3">
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            className="relative"
            aria-label="Profil resmi seç"
          >
            <Avatar profile={preview} size={96} />
            <span className="absolute -bottom-1 -right-1 grid h-8 w-8 place-items-center rounded-full bg-primary text-white shadow-soft">
              <Camera size={16} />
            </span>
          </button>
          <div className="flex gap-2">
            <Button size="sm" variant="secondary" onClick={() => fileRef.current?.click()} disabled={busy}>
              {busy ? 'Yükleniyor…' : 'Resim seç'}
            </Button>
            {avatar && (
              <Button size="sm" variant="ghost" className="text-danger" onClick={() => setAvatar(undefined)}>
                Kaldır
              </Button>
            )}
          </div>
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) void onPick(f);
              e.target.value = '';
            }}
          />
        </div>

        {/* Alanlar */}
        <div className="space-y-3">
          <label className="block">
            <span className="mb-1 block text-sm font-semibold">Ad Soyad</span>
            <input className="input" value={name} onChange={(e) => setName(e.target.value)} placeholder="Ad Soyad" />
          </label>
          <label className="block">
            <span className="mb-1 block text-sm font-semibold">E-posta</span>
            <input
              className="input"
              type="email"
              inputMode="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="ornek@eposta.com"
            />
          </label>
          <label className="block">
            <span className="mb-1 block text-sm font-semibold">Hakkında</span>
            <textarea
              className="input min-h-[72px] resize-none"
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              placeholder="Kısa bir not (örn. hedefin)…"
              maxLength={140}
            />
          </label>

          {/* Renk teması */}
          <div>
            <span className="mb-2 block text-sm font-semibold">Renk teması</span>
            <div className="flex flex-wrap gap-2.5">
              {ACCENT_LIST.map((a) => (
                <button
                  key={a.key}
                  type="button"
                  onClick={() => setAccent(a.key)}
                  aria-label={a.label}
                  aria-pressed={accent === a.key}
                  className={cn(
                    'grid h-9 w-9 place-items-center rounded-full transition-transform active:scale-90',
                    accent === a.key && 'ring-2 ring-offset-2 ring-offset-surface',
                  )}
                  style={{ backgroundColor: a.hex, boxShadow: accent === a.key ? `0 0 0 2px ${a.hex}` : undefined }}
                >
                  {accent === a.key && <Check size={16} className="text-white" />}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-5 flex gap-2">
          <Button full onClick={save}>
            <Check size={18} /> Kaydet
          </Button>
        </div>

        {profileCount > 1 && (
          <div className="mt-3 border-t border-border pt-3">
            {!confirmDelete ? (
              <Button variant="ghost" full className="text-danger" onClick={() => setConfirmDelete(true)}>
                <Trash2 size={16} /> Bu profili sil
              </Button>
            ) : (
              <div className="space-y-2 text-center">
                <p className="text-sm text-muted">
                  <b>{profile.name}</b> profilini ve ilerlemesini silmek üzeresin. Emin misin?
                </p>
                <div className="grid grid-cols-2 gap-2">
                  <Button variant="secondary" onClick={() => setConfirmDelete(false)}>
                    Vazgeç
                  </Button>
                  <Button
                    variant="danger"
                    onClick={async () => {
                      await deleteProfile(profile.id);
                      onClose();
                    }}
                  >
                    Sil
                  </Button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
