// "Bu hafta konuşma" kartı: ana sayfa ve Sprechen'de aynı neon çizgi grafik.
import type { ReactNode } from 'react';
import { WeekSpeakChart } from '@/components/ui/LineArt';
import type { DaySpeak } from '@/lib/dailyActivity';

export function WeekSpeakCard({ days, action }: { days: DaySpeak[]; action?: (total: ReactNode) => ReactNode }) {
  const total = <span className="text-[17px] font-bold tabular-nums text-text">{Math.round(days.reduce((s, d) => s + d.min, 0))}</span>;
  return (
    <section className="glass rounded-[26px] p-4" aria-label="Bu hafta konuşma">
      <div className="flex items-baseline justify-between gap-3">
        <h2 className="text-[17px] font-bold">Bu hafta konuşma</h2>
        {action ? action(total) : <span className="text-[13px] text-muted">{total} dk toplam</span>}
      </div>
      <div className="mt-2 text-text">
        <WeekSpeakChart days={days} />
      </div>
    </section>
  );
}
