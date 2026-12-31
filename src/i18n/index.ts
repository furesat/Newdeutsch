// Arayüz dili (cihaz tercihi). Varsayılan Türkçe; ?lang=de|en|tr linki tercihi kaydeder (Almanlara gösterim linki).
import { useCallback, useSyncExternalStore } from 'react';
import { tr, type MessageKey } from './tr';

/** Bütün metinleri yazılmış arayüz dilleri (sayfa kopyaları bu üçünü bekler). */
export type UiLang = 'tr' | 'de' | 'en';
export const UI_LANGS: UiLang[] = ['tr', 'de', 'en'];
/** İspanyolca, İngilizcenin üstüne binen kısmi bir katmandır: es.ts'te olmayan her metin İngilizce görünür.
 *  Bu yüzden useLang() / getLang() İspanyolcada 'en' döner; seçilen dili getAppLang() verir. */
export type AppLang = UiLang | 'es';
const KEY = 'deutschweg:ui-lang';
const EVENT = 'deutschweg:lang-change';
// Türkçe her zaman pakette; Almanca/İngilizce yalnızca seçilince ayrı parça olarak yüklenir.
const DICTS: Partial<Record<UiLang, Record<MessageKey, string>>> = { tr };
/** Yüklenen sözlük sayısı: dil seçildikten sonra sözlük gelince metinler yeniden çizilsin. */
let loaded = 0;
let SPANISH: Partial<Record<MessageKey, string>> | null = null;
const LOADERS: Record<Exclude<UiLang, 'tr'>, () => Promise<Record<MessageKey, string>>> = {
  de: () => import('./de').then((m) => m.de),
  en: () => import('./en').then((m) => m.en),
};

/** Dil sözlüğünü yükler (tr anında). Yüklenene kadar translate Türkçeye düşer. */
export async function loadLang(lang: AppLang): Promise<void> {
  if (lang === 'es') {
    await loadLang('en');
    if (!SPANISH) {
      SPANISH = (await import('./es')).es;
      loaded++;
    }
    return;
  }
  if (DICTS[lang]) return;
  if (lang === 'tr') return;
  DICTS[lang] = await LOADERS[lang]();
  loaded++;
}
/** Dil adı kendi dilinde (sözlük yüklenmeden de gösterilir). */
export const LANG_NAMES: Record<AppLang, string> = { tr: 'Türkçe', de: 'Deutsch', en: 'English', es: 'Español' };
export const LOCALES: Record<UiLang, string> = { tr: 'tr-TR', de: 'de-DE', en: 'en-GB' };

function isLang(v: unknown): v is AppLang {
  return v === 'tr' || v === 'de' || v === 'en' || v === 'es';
}

/** Bu cihazda bir arayüz dili seçildi mi? (Seçilmediyse personel girişi telefonun dilini kullanır.) */
export function hasLangChoice(): boolean {
  try {
    return isLang(localStorage.getItem(KEY));
  } catch {
    return false;
  }
}

export function getAppLang(): AppLang {
  try {
    const v = localStorage.getItem(KEY);
    return isLang(v) ? v : 'tr';
  } catch {
    return 'tr';
  }
}

/** Metinlerin yazıldığı dil: İspanyolcada altta kalan İngilizce. */
export const getLang = (): UiLang => base(getAppLang());
const base = (lang: AppLang): UiLang => (lang === 'es' ? 'en' : lang);

export function setLang(lang: AppLang): void {
  try {
    localStorage.setItem(KEY, lang); // 'tr' de yazılır: "Türkçe seçildi" ile "hiç seçilmedi" ayrı şeyler
  } catch {
    /* özel mod */
  }
  document.documentElement.lang = lang;
  // Sözlük hazırsa anında, değilse yüklenince arayüzü yenile.
  whenLoaded(lang, () => window.dispatchEvent(new Event(EVENT)));
}

function whenLoaded(lang: AppLang, cb: () => void): void {
  if (lang === 'es' ? SPANISH : DICTS[lang]) cb();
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
  const lang = getAppLang();
  document.documentElement.lang = lang;
  return loadLang(lang).catch(() => {
    /* çevrimdışı ve önbellekte yoksa Türkçe kalır */
  });
}

function subscribe(cb: () => void) {
  // Başka sekmede dil değişirse önce sözlüğü yükle, sonra yenile.
  const onStorage = () => whenLoaded(getAppLang(), cb);
  window.addEventListener(EVENT, cb);
  window.addEventListener('storage', onStorage);
  return () => {
    window.removeEventListener(EVENT, cb);
    window.removeEventListener('storage', onStorage);
  };
}

export function translate(lang: UiLang, key: MessageKey, vars?: Record<string, string | number>): string {
  const s = (lang === 'en' && SPANISH && getAppLang() === 'es' ? SPANISH[key] : undefined) ?? DICTS[lang]?.[key] ?? tr[key];
  return vars ? s.replace(/\{(\w+)\}/g, (_, k: string) => String(vars[k] ?? `{${k}}`)) : s;
}

export function useAppLang(): AppLang {
  return useSyncExternalStore(subscribe, getAppLang, () => 'tr');
}

export function useLang(): UiLang {
  return base(useAppLang());
}

export function useT() {
  const app = useAppLang();
  const lang = base(app);
  const version = useSyncExternalStore(subscribe, () => loaded, () => 0);
  // app: en ↔ es geçişinde lang aynı kalır ama metinler değişir. version: sözlük sonradan yüklenir.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const t = useCallback((key: MessageKey, vars?: Record<string, string | number>) => translate(lang, key, vars), [app, version]);
  return { t, lang, locale: app === 'es' ? 'es-ES' : LOCALES[lang] };
}

export type { MessageKey };

/** Yüzde, dile uygun biçimde: tr "%17", de "17 %", en "17%". */
export function formatPct(n: number, lang: UiLang): string {
  const v = Math.round(n);
  return lang === 'tr' ? `%${v}` : lang === 'de' || getAppLang() === 'es' ? `${v} %` : `${v}%`;
}
