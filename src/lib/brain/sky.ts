// Lebendiges Wien phase 2 — gün saati ve mevsim, Viyana saatine göre (Europe/Vienna; cihaz saati başka yerde olsa da
// sokak Viyana'yı gösterir). Gün doğumu/batımı aylık yaklaşık değerlerdir (yalnız görsel; takvim bilgisi değil).
// Canlı hava servisi yok: anahtar/ücret gerektirir, ayrı karar (docs/LEARNING_WORLD_PLAN.md).
export type DayPhase = 'dawn' | 'day' | 'dusk' | 'night';
export type Season = 'winter' | 'spring' | 'summer' | 'autumn';
export type CityEvent = 'advent' | 'newyear';

export interface Sky {
  phase: DayPhase;
  season: Season;
  event?: CityEvent;
  /** Viyana yerel saati (ondalık, 0–24). */
  hour: number;
}

/** Ay başına Viyana'da yaklaşık gün doğumu / batımı (yerel saat, yaz saati dahil). */
const SUN: [number, number][] = [
  [7.6, 16.5], [7.1, 17.3], [6.3, 18.0], [6.4, 19.8], [5.5, 20.4], [5.0, 20.9],
  [5.2, 20.8], [5.9, 20.1], [6.7, 19.1], [7.3, 18.0], [7.0, 16.5], [7.6, 16.0],
];
const TWILIGHT = 0.75;

export function viennaParts(d: Date): { month: number; day: number; hour: number } {
  const parts = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Vienna', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric', hourCycle: 'h23' }).formatToParts(d);
  const get = (t: string) => Number(parts.find((p) => p.type === t)?.value ?? 0);
  return { month: get('month'), day: get('day'), hour: get('hour') + get('minute') / 60 };
}

export function skyFor(d: Date): Sky {
  const { month, day, hour } = viennaParts(d);
  const [rise, set] = SUN[month - 1];
  const phase: DayPhase =
    Math.abs(hour - rise) <= TWILIGHT ? 'dawn' : Math.abs(hour - set) <= TWILIGHT ? 'dusk' : hour > rise && hour < set ? 'day' : 'night';
  const season: Season = month === 12 || month <= 2 ? 'winter' : month <= 5 ? 'spring' : month <= 8 ? 'summer' : 'autumn';
  // Advent (1–24 Aralık, Christkindlmarkt), Silvester gecesi ve 1 Ocak.
  const event: CityEvent | undefined = month === 12 && day <= 24 ? 'advent' : (month === 12 && day === 31 && hour >= 18) || (month === 1 && day === 1) ? 'newyear' : undefined;
  return { phase, season, event, hour };
}

/** Gökyüzü renk geçişi (üst → alt). */
export const SKY_COLORS: Record<DayPhase, [string, string]> = {
  night: ['#0B1030', '#1A2244'],
  dawn: ['#3A3F7A', '#E8A07A'],
  day: ['#6FA9DD', '#BFDDF2'],
  dusk: ['#2C2A63', '#E07A5F'],
};
