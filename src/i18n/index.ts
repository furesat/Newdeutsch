// Arayüz dili (cihaz tercihi). Varsayılan Türkçe; ?lang=de|en|tr linki tercihi kaydeder (Almanlara gösterim linki).
import { useCallback, useSyncExternalStore } from 'react';
import { tr, type MessageKey } from './tr';

export type UiLang = 'tr' | 'de' | 'en';
export const UI_LANGS: UiLang[] = ['tr', 'de', 'en'];
const KEY = 'deutschweg:ui-lang';
const EVENT = 'deutschweg:lang-change';
// Türkçe her zaman pakette; Almanca/İngilizce yalnızca seçilince ayrı parça olarak yüklenir.
const DICTS: Partial<Record<UiLang, Record<MessageKey, string>>> = { tr };
const LOADERS: Record<Exclude<UiLang, 'tr'>, () => Promise<Record<MessageKey, string>>> = {
  de: () => import('./de').then((m) => m.de),
  en: () => import('./en').then((m) => m.en),
};

/** Dil sözlüğünü yükler (tr anında). Yüklenene kadar translate Türkçeye düşer. */
export async function loadLang(lang: UiLang): Promise<void> {
  if (DICTS[lang]) return;
  if (lang === 'tr') return;
  DICTS[lang] = await LOADERS[lang]();
}
/** Dil adı kendi dilinde (sözlük yüklenmeden de gösterilir). */
export const LANG_NAMES: Record<UiLang, string> = { tr: 'Türkçe', de: 'Deutsch', en: 'English' };
export const LOCALES: Record<UiLang, string> = { tr: 'tr-TR', de: 'de-DE', en: 'en-GB' };

function isLang(v: unknown): v is UiLang {
  return v === 'tr' || v === 'de' || v === 'en';
}

export function getLang(): UiLang {
  try {
    const v = localStorage.getItem(KEY);
    return isLang(v) ? v : 'tr';
  } catch {
    return 'tr';
  }
}

export function setLang(lang: UiLang): void {
  try {
    if (lang === 'tr') localStorage.removeItem(KEY);
    else localStorage.setItem(KEY, lang);
  } catch {
    /* özel mod */
  }
  document.documentElement.lang = lang;
  // Sözlük hazırsa anında, değilse yüklenince arayüzü yenile.
  whenLoaded(lang, () => window.dispatchEvent(new Event(EVENT)));
}

function whenLoaded(lang: UiLang, cb: () => void): void {
  if (DICTS[lang]) cb();
  else void loadLang(lang).then(cb, cb);
}

/** Açılışta: ?lang= parametresi varsa kaydet, <html lang> ayarla, seçili sözlüğü yükle. */
export function initLang(): Promise<void> {
  try {
    const q = new URLSearchParams(window.location.search).get('lang');
    if (isLang(q)) setLang(q);
  } catch {
    /* yoksay */
  }
  const lang = getLang();
  document.documentElement.lang = lang;
  return loadLang(lang).catch(() => {
    /* çevrimdışı ve önbellekte yoksa Türkçe kalır */
  });
}

function subscribe(cb: () => void) {
  // Başka sekmede dil değişirse önce sözlüğü yükle, sonra yenile.
  const onStorage = () => whenLoaded(getLang(), cb);
  window.addEventListener(EVENT, cb);
  window.addEventListener('storage', onStorage);
  return () => {
    window.removeEventListener(EVENT, cb);
    window.removeEventListener('storage', onStorage);
  };
}

export function translate(lang: UiLang, key: MessageKey, vars?: Record<string, string | number>): string {
  const s = DICTS[lang]?.[key] ?? tr[key];
  return vars ? s.replace(/\{(\w+)\}/g, (_, k: string) => String(vars[k] ?? `{${k}}`)) : s;
}

export function useLang(): UiLang {
  return useSyncExternalStore(subscribe, getLang, () => 'tr');
}

export function useT() {
  const lang = useLang();
  const t = useCallback((key: MessageKey, vars?: Record<string, string | number>) => translate(lang, key, vars), [lang]);
  return { t, lang, locale: LOCALES[lang] };
}

export type { MessageKey };

/** Yüzde, dile uygun biçimde: tr "%17", de "17 %", en "17%". */
export function formatPct(n: number, lang: UiLang): string {
  const v = Math.round(n);
  return lang === 'tr' ? `%${v}` : lang === 'de' ? `${v} %` : `${v}%`;
}
