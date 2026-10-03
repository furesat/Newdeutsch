// Arayüz dili (cihaz tercihi). Varsayılan Türkçe; ?lang=de|en|tr linki tercihi kaydeder (Almanlara gösterim linki).
import { useCallback, useSyncExternalStore } from 'react';
import { tr, type MessageKey } from './tr';
import { de } from './de';
import { en } from './en';

export type UiLang = 'tr' | 'de' | 'en';
export const UI_LANGS: UiLang[] = ['tr', 'de', 'en'];
const KEY = 'deutschweg:ui-lang';
const EVENT = 'deutschweg:lang-change';
const DICTS: Record<UiLang, Record<MessageKey, string>> = { tr, de, en };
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
  window.dispatchEvent(new Event(EVENT));
}

/** Açılışta: ?lang= parametresi varsa kaydet, <html lang> ayarla. */
export function initLang(): void {
  try {
    const q = new URLSearchParams(window.location.search).get('lang');
    if (isLang(q)) setLang(q);
  } catch {
    /* yoksay */
  }
  document.documentElement.lang = getLang();
}

function subscribe(cb: () => void) {
  window.addEventListener(EVENT, cb);
  window.addEventListener('storage', cb);
  return () => {
    window.removeEventListener(EVENT, cb);
    window.removeEventListener('storage', cb);
  };
}

export function translate(lang: UiLang, key: MessageKey, vars?: Record<string, string | number>): string {
  const s = DICTS[lang][key] ?? tr[key];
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
