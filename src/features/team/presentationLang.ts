import { hasLangChoice, useAppLang, type AppLang } from '@/i18n';

/** Tanıtım sayfasının dili: seçilmiş arayüz dili, yoksa telefonun dili; o da dört dilden biri değilse Almanca. */
export function presentationLang(app: AppLang, chosen: boolean, browser: string): AppLang {
  if (chosen) return app;
  const l = browser.toLowerCase().slice(0, 2);
  return l === 'tr' || l === 'es' || l === 'en' ? l : 'de';
}

export const usePresentationLang = (): AppLang => presentationLang(useAppLang(), hasLangChoice(), typeof navigator === 'undefined' ? '' : navigator.language);
