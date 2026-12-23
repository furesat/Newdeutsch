// Öğretmen bölümünün dil düğmesi: Almanca ya da Türkçe. Uygulamanın arayüz dilini değiştirir (menü de aynı dilde olsun).
import { useEffect } from 'react';
import { LANG_NAMES, setLang, useAppLang } from '@/i18n';
import { useStore } from '@/store/useStore';
import { cn } from '@/lib/utils';
import { useTeacherCopy } from './teacherCopy';
import { browserLang } from './TeamJoin';

const CHOSEN = 'deutschweg:teacher-lang';
const LANGS = ['de', 'tr'] as const;

function remember(): boolean {
  try {
    const before = localStorage.getItem(CHOSEN) === '1';
    localStorage.setItem(CHOSEN, '1');
    return before;
  } catch {
    return true;
  }
}

export function TeacherLang() {
  const c = useTeacherCopy();
  const lang = useAppLang();
  const onboarded = useStore((s) => s.settings.onboarded);

  // İlk açılış: telefonu Türkçe olmayan öğretmen Almanca görür. Sonra seçilen dil kalır.
  useEffect(() => {
    if (!remember() && !onboarded && lang === 'tr' && browserLang() !== 'tr') setLang('de');
    // yalnız ilk açılışta
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div role="group" aria-label={c.language} className="flex shrink-0 rounded-full border border-border bg-surface p-1">
      {LANGS.map((l) => (
        <button key={l} type="button" lang={l} aria-pressed={lang === l} onClick={() => setLang(l)} className={cn('min-h-[40px] rounded-full px-4 text-sm font-semibold', lang === l ? 'bg-text text-bg' : 'text-text')}>
          {LANG_NAMES[l]}
        </button>
      ))}
    </div>
  );
}
