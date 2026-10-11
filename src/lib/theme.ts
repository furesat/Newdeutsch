// Centralised appearance (theme + accent) handling so light/dark mode and the
// accent colour are applied consistently from a single place. Colours are fed
// into CSS variables that Tailwind reads (see tailwind.config.ts / index.css).

import { syncStatusBar } from '@/lib/nativeStatusBar';

// tricolor = Deutsch da! üç renk teması: her zaman açık zemin, lacivert yazı, kırmızı vurgu + mavi (landing ile aynı).
export type ThemeMode = 'light' | 'dark' | 'system' | 'tricolor';
export type AccentKey = 'red' | 'rose' | 'blue' | 'purple' | 'teal' | 'orange';

export interface Accent {
  key: AccentKey;
  label: string;
  /** Solid accent colour as "r g b" so Tailwind can apply alpha. */
  rgb: string;
  /** Soft tint used for chips/backgrounds in light + dark mode. */
  softLight: string;
  softDark: string;
  /** Hex swatch for previews (e.g. the colour picker). */
  hex: string;
}

export const ACCENTS: Record<AccentKey, Accent> = {
  red: { key: 'red', label: 'Kırmızı', rgb: '230 57 70', softLight: '252 230 232', softDark: '58 33 38', hex: '#E63946' },
  rose: { key: 'rose', label: 'Gül', rgb: '231 111 142', softLight: '252 232 237', softDark: '58 33 42', hex: '#E76F8E' },
  blue: { key: 'blue', label: 'Mavi', rgb: '69 123 157', softLight: '224 235 243', softDark: '24 38 50', hex: '#457B9D' },
  purple: { key: 'purple', label: 'Mor', rgb: '124 58 237', softLight: '237 230 252', softDark: '40 28 64', hex: '#7C3AED' },
  teal: { key: 'teal', label: 'Yeşil', rgb: '42 157 143', softLight: '222 240 237', softDark: '20 46 42', hex: '#2A9D8F' },
  orange: { key: 'orange', label: 'Turuncu', rgb: '224 122 63', softLight: '252 236 224', softDark: '58 38 22', hex: '#E07A3F' },
};

export const ACCENT_LIST: Accent[] = Object.values(ACCENTS);

/** Üç renk temasının sabit vurgusu (profil vurgu rengini bu temada geçersiz kılar). */
export const TRICOLOR_ACCENT: Accent = { key: 'red', label: 'Kırmızı', rgb: '200 16 46', softLight: '253 232 236', softDark: '253 232 236', hex: '#C8102E' };

export function getAccent(key: string | undefined): Accent {
  return (key && ACCENTS[key as AccentKey]) || ACCENTS.red;
}

/** Resolve a (possibly "system") theme mode to the concrete light/dark value. */
export function resolveTheme(mode: ThemeMode): 'light' | 'dark' {
  if (mode === 'tricolor') return 'light';
  if (mode === 'system') {
    if (typeof window !== 'undefined' && window.matchMedia) {
      return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }
    return 'dark';
  }
  return mode;
}

/**
 * Apply theme + accent to the document root. Safe to call repeatedly; it only
 * mutates classes / CSS variables and the theme-color meta tag.
 */
export function applyAppearance(mode: ThemeMode, accentKey: string, fontScale: number, reduceMotion: boolean): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  const resolved = resolveTheme(mode);
  const tricolor = mode === 'tricolor';
  const accent = tricolor ? TRICOLOR_ACCENT : getAccent(accentKey);

  root.classList.toggle('dark', resolved === 'dark');
  root.classList.toggle('theme-tricolor', tricolor);
  root.classList.toggle('reduce-motion', reduceMotion);
  root.style.setProperty('--font-scale', String(fontScale));
  root.style.setProperty('--primary', accent.rgb);
  root.style.setProperty('--primary-soft', resolved === 'dark' ? accent.softDark : accent.softLight);
  // Native form controls / scrollbars follow the right scheme in Chrome+Safari.
  root.style.colorScheme = resolved;

  // Uygulama teması (resolved) sistem temasından bağımsız olabilir; tüm
  // theme-color meta etiketlerini çözümlenmiş temaya göre aynı değere yaz.
  // Bu sayede media niteliğine bakmaksızın tarayıcı chrome rengi doğru kalır.
  const themeColor = resolved === 'dark' ? '#15151F' : tricolor ? '#F8FAFD' : accent.hex;
  document.querySelectorAll('meta[name="theme-color"]').forEach((el) => {
    el.setAttribute('content', themeColor);
  });
  syncStatusBar(resolved);
}
