// "Bu hafta konuşma" kartı: ana sayfa ve Sprechen'de aynı neon çizgi grafik.
import type { ReactNode } from 'react';
import { useT } from '@/i18n';
import { WeekSpeakChart } from '@/components/ui/LineArt';
import type { DaySpeak } from '@/lib/dailyActivity';

export function WeekSpeakCard({ days, action }: { days: DaySpeak[]; action?: (total: ReactNode) => ReactNode }) {
  const { t } = useT();
  const total = <span className="text-[17px] font-bold tabular-nums text-text">{Math.round(days.reduce((s, d) => s + d.min, 0))}</span>;
  return (
    <section className="glass rounded-[26px] p-4" aria-label={t('week.title')}>
      <div className="flex items-baseline justify-between gap-3">
        <h2 className="text-[17px] font-bold">{t('week.title')}</h2>
        {action ? action(total) : <span className="text-[13px] text-muted">{total} {t('week.totalSuffix')}</span>}
      </div>
      <div className="mt-2 text-text">
        <WeekSpeakChart days={days} />
      </div>
    </section>
  );
}
