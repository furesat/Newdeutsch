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
import { getLang, translate, type MessageKey } from '@/i18n';
const tt = (key: MessageKey, vars?: Record<string, string | number>) => translate(getLang(), key, vars);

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
          <h2 className="text-lg font-bold">{tt('pe.title')}</h2>
          <button onClick={onClose} aria-label={tt('player.close')} className="rounded-full p-1.5 text-muted hover:bg-surface-2">
            <X size={20} />
          </button>
        </div>

        {/* Avatar */}
        <div className="mb-5 flex flex-col items-center gap-3">
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            className="relative"
            aria-label={tt('pe.pick')}
          >
            <Avatar profile={preview} size={96} />
            <span className="absolute -bottom-1 -right-1 grid h-8 w-8 place-items-center rounded-full bg-primary text-white shadow-soft">
              <Camera size={16} />
            </span>
          </button>
          <div className="flex gap-2">
            <Button size="sm" variant="secondary" onClick={() => fileRef.current?.click()} disabled={busy}>
              {busy ? tt('pe.loading') : tt('pe.pickBtn')}
            </Button>
            {avatar && (
              <Button size="sm" variant="ghost" className="text-danger" onClick={() => setAvatar(undefined)}>
                {tt('pe.remove')}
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
            <span className="mb-1 block text-sm font-semibold">{tt('pe.name')}</span>
            <input className="input" value={name} onChange={(e) => setName(e.target.value)} placeholder={tt('pe.name')} />
          </label>
          <label className="block">
            <span className="mb-1 block text-sm font-semibold">{tt('pe.email')}</span>
            <input
              className="input"
              type="email"
              inputMode="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={tt('pe.emailPh')}
            />
          </label>
          <label className="block">
            <span className="mb-1 block text-sm font-semibold">{tt('pe.about')}</span>
            <textarea
              className="input min-h-[72px] resize-none"
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              placeholder={tt('pe.aboutPh')}
              maxLength={140}
            />
          </label>

          {/* Renk teması */}
          <div>
            <span className="mb-2 block text-sm font-semibold">{tt('pe.color')}</span>
            <div className="flex flex-wrap gap-2.5">
              {ACCENT_LIST.map((a) => (
                <button
                  key={a.key}
                  type="button"
                  onClick={() => setAccent(a.key)}
                  aria-label={tt(`color.${a.key}` as MessageKey)}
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
            <Check size={18} /> {tt('acc.save')}
          </Button>
        </div>

        {profileCount > 1 && (
          <div className="mt-3 border-t border-border pt-3">
            {!confirmDelete ? (
              <Button variant="ghost" full className="text-danger" onClick={() => setConfirmDelete(true)}>
                <Trash2 size={16} /> {tt('pe.delete')}
              </Button>
            ) : (
              <div className="space-y-2 text-center">
                <p className="text-sm text-muted">
                  {tt('pe.confirm', { n: profile.name })}
                </p>
                <div className="grid grid-cols-2 gap-2">
                  <Button variant="secondary" onClick={() => setConfirmDelete(false)}>
                    {tt('priv.cancel')}
                  </Button>
                  <Button
                    variant="danger"
                    onClick={async () => {
                      await deleteProfile(profile.id);
                      onClose();
                    }}
                  >
                    {tt('pe.del')}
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
