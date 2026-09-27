// iOS uygulaması Sprechen başlangıcı (Cam tasarımı): büyük mikrofon düğmesi + süre çipleri.
import { useState } from 'react';
import { Mic } from 'lucide-react';
import type { SessionMinutes } from '@/lib/labPlanner';
import { haptic } from '@/lib/haptics';
import { cn } from '@/lib/utils';

export function NativeLabHero({
  durations,
  planning,
  onStart,
  onFree,
}: {
  durations: SessionMinutes[];
  planning: boolean;
  onStart: (m: SessionMinutes) => void;
  onFree: () => void;
}) {
  const [minutes, setMinutes] = useState<SessionMinutes>(durations[0]);

  return (
    <section aria-label="Oturum başlat" className="flex flex-col items-center gap-4 py-2">
      <button
        type="button"
        disabled={planning}
        onClick={() => {
          haptic('medium');
          onStart(minutes);
        }}
        aria-label={`${minutes} dakikalık oturumu başlat`}
        className="glass grid h-[148px] w-[148px] place-items-center rounded-full shadow-[0_0_0_14px_rgba(255,255,255,0.06),0_0_0_30px_rgba(255,255,255,0.03)] transition-transform active:scale-95 disabled:opacity-60"
      >
        <Mic size={52} strokeWidth={1.8} aria-hidden />
      </button>
      <p className="text-[17px] font-semibold">{planning ? 'Plan hazırlanıyor…' : 'Konuşmaya başla'}</p>
      <div role="radiogroup" aria-label="Süre" className="flex gap-2">
        {durations.map((m) => (
          <button
            key={m}
            type="button"
            role="radio"
            aria-checked={minutes === m}
            onClick={() => {
              haptic('selection');
              setMinutes(m);
            }}
            className={cn(
              'h-[34px] rounded-full px-3.5 text-[14px] font-semibold transition-colors',
              minutes === m ? 'bg-white text-[#07161A]' : 'glass',
            )}
          >
            {m} dk
          </button>
        ))}
        <button type="button" onClick={onFree} className="glass h-[34px] rounded-full px-3.5 text-[14px] font-semibold">
          Serbest
        </button>
      </div>
      <p className="text-center text-[13px] text-muted">Günün en değerli egzersizleri otomatik seçilir. 5 dk da tam gündür.</p>
    </section>
  );
}
