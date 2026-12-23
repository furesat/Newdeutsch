import { Check } from 'lucide-react';
import type { CourseLang } from '@/types/progress';
import { useT } from '@/i18n';
import { useTeamAccess } from '@/lib/teamAccess';
import { cn } from '@/lib/utils';

/** Kurs dili seçimi (Türkçe / İngilizce anlatım). Ayarlar ve kurulumda kullanılır. */
export function CourseLangPicker({ value, onChange }: { value: CourseLang; onChange: (v: CourseLang) => void }) {
  const { t } = useT();
  const team = useTeamAccess();
  const options: { v: CourseLang; title: string; desc: string }[] = [
    { v: 'tr', title: t('cl.tr'), desc: t('cl.trD') },
    { v: 'en', title: t('cl.en'), desc: t('cl.enD') },
  ];
  // İspanyolca ve Almanca anlatım yalnızca personel kursunda var.
  if (team || value === 'es') options.push({ v: 'es', title: t('cl.es'), desc: t('cl.esD') });
  if (team || value === 'de') options.push({ v: 'de', title: t('cl.de'), desc: t('cl.deD') });
  return (
    <div className="grid grid-cols-2 gap-2" role="group" aria-label={t('cl.title')}>
      {options.map((o) => (
        <button
          key={o.v}
          type="button"
          onClick={() => onChange(o.v)}
          aria-pressed={value === o.v}
          className={cn(
            'rounded-2xl border p-3 text-left transition-colors',
            value === o.v ? 'border-primary bg-primary-soft' : 'border-border bg-surface',
          )}
        >
          <div className="flex items-center justify-between">
            <span className="font-bold">{o.title}</span>
            {value === o.v && <Check size={16} className="text-primary" />}
          </div>
          <span className="text-xs text-muted">{o.desc}</span>
        </button>
      ))}
    </div>
  );
}
