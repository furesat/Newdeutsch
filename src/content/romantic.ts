// ── Küçük romantik dokunuşlar (Gülben profili aktifken) ───────────────
// Uygulamanın amacı sevgi dolu; bu yüzden romantik profil aktifken sıcak,
// minik sürprizler gösterilir. Almanca cümleler aynı zamanda öğreticidir.
import type { Profile } from '@/types/progress';

/** Satış sürümünden önce açılan profiller. Sonrasında aynı adı taşıyan müşteriye özel metin gösterilmez. */
const PERSONAL_UNTIL = Date.UTC(2026, 11, 26);

/** Profil romantik mi? (işaretli ya da satıştan önce açılmış Gülben profili) */
export function isRomantic(profile?: Profile | null): boolean {
  if (!profile) return false;
  return profile.romantic === true || (profile.createdAt < PERSONAL_UNTIL && /gülben|gulben/i.test(profile.name));
}

/** Üst köşede dönen sıcak selamlamalar. */
export const ROMANTIC_GREETINGS = [
  'Hoş geldin aşkım 💕',
  'Seni özledim 🌹',
  'Günaydın güzelim ☀️💗',
  'Kalbimin sahibi, hoş geldin 💖',
  'Bugün de seninle 💞',
  'İyi ki varsın 🥰',
];

/** Günün romantik Almanca cümlesi (öğretici + tatlı). */
export const ROMANTIC_PHRASES: { de: string; tr: string }[] = [
  { de: 'Ich liebe dich.', tr: 'Seni seviyorum.' },
  { de: 'Du bist mein Lieblingsmensch.', tr: 'Sen benim en sevdiğim insanımsın.' },
  { de: 'Mein Herz gehört dir.', tr: 'Kalbim sana ait.' },
  { de: 'Du bist mein Zuhause.', tr: 'Sen benim yuvamsın.' },
  { de: 'Bei dir bin ich glücklich.', tr: 'Seninle mutluyum.' },
  { de: 'Du machst mein Leben schöner.', tr: 'Hayatımı güzelleştiriyorsun.' },
  { de: 'Für immer du und ich.', tr: 'Sonsuza dek sen ve ben.' },
  { de: 'Ich denke immer an dich.', tr: 'Hep seni düşünüyorum.' },
  { de: 'Du bist mein Schatz.', tr: 'Sen benim hazinemsin.' },
  { de: 'Mit dir ist alles besser.', tr: 'Seninle her şey daha güzel.' },
  { de: 'Du bist wunderschön.', tr: 'Çok güzelsin.' },
  { de: 'Ich bin so froh, dass es dich gibt.', tr: 'Var olduğun için çok mutluyum.' },
];

const dayIndex = () => Math.floor(Date.now() / 86_400_000);

export function greetingOfTheDay(): string {
  return ROMANTIC_GREETINGS[dayIndex() % ROMANTIC_GREETINGS.length];
}

export function phraseOfTheDay(): { de: string; tr: string } {
  return ROMANTIC_PHRASES[dayIndex() % ROMANTIC_PHRASES.length];
}
