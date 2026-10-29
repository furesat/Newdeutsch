// Estate Wars — game-only language (own copy, separate from the learning app's src/i18n).
// Device preference `estate-wars:lang`; the first visit follows the app's UI language (de → de, else tr).
import { useSyncExternalStore } from 'react';
import type { BotDifficulty, MapTheme } from '../engine/types';
import { de } from './de';
import { tr } from './tr';

export type Lang = 'tr' | 'de';
export type Key = keyof typeof tr;
export type Params = Record<string, string | number>;

export const LANGS: { id: Lang; label: string; flag: string }[] = [
  { id: 'tr', label: 'Türkçe', flag: '🇹🇷' },
  { id: 'de', label: 'Deutsch', flag: '🇩🇪' },
];

const DICTS: Record<Lang, Record<Key, string>> = { tr, de };
const PREF = 'estate-wars:lang';
const APP_PREF = 'deutschweg:ui-lang';

function initial(): Lang {
  try {
    const own = localStorage.getItem(PREF);
    if (own === 'tr' || own === 'de') return own;
    return localStorage.getItem(APP_PREF) === 'de' ? 'de' : 'tr';
  } catch {
    return 'tr';
  }
}

let current: Lang = initial();
const listeners = new Set<() => void>();

export function getLang(): Lang {
  return current;
}

export function setLang(lang: Lang): void {
  // Saved even when unchanged: tapping the language shown on a first visit (taken from the app) pins it.
  try { localStorage.setItem(PREF, lang); } catch { /* private browsing: this tab only */ }
  if (lang === current) return;
  current = lang;
  if (typeof document !== 'undefined') document.documentElement.lang = lang;
  listeners.forEach((l) => l());
}

export function translate(lang: Lang, key: Key, params?: Params): string {
  const text = DICTS[lang][key] ?? tr[key];
  return params ? text.replace(/\{(\w+)\}/g, (m, k: string) => (k in params ? String(params[k]) : m)) : text;
}

/** Outside React (banners, API errors): the language at the moment of the call. */
export function t(key: Key, params?: Params): string {
  return translate(current, key, params);
}

export function useLang(): Lang {
  return useSyncExternalStore(
    (l) => { listeners.add(l); return () => listeners.delete(l); },
    () => current,
    () => current,
  );
}

/** Re-renders when the language changes. */
export function useT(): (key: Key, params?: Params) => string {
  const lang = useLang();
  return (key, params) => translate(lang, key, params);
}

export function locale(lang: Lang = current): string {
  return lang === 'de' ? 'de-DE' : 'tr-TR';
}

export const pawnName = (lang: Lang, pawn: string) => (`pawn.${pawn}` in tr ? translate(lang, `pawn.${pawn}` as Key) : pawn);
export const botLabel = (lang: Lang, d: BotDifficulty) => translate(lang, `bot.${d}` as Key);
export const botName = (lang: Lang, d: BotDifficulty) => translate(lang, `botName.${d}` as Key);
/** Default bot names in every language, so renaming a default bot works whichever language created it. */
export const ALL_BOT_NAMES: string[] = (['very_easy', 'easy', 'medium', 'hard'] as const).flatMap((d) => LANGS.map((l) => botName(l.id, d)));
export const mapLabel = (lang: Lang, m: MapTheme) => translate(lang, `map.${m}.label` as Key);
export const mapDetail = (lang: Lang, m: MapTheme) => translate(lang, `map.${m}.detail` as Key);

/** Chat phrases travel as their Turkish text (the server's whitelist); each player reads them in their own language. */
export const PHRASE_KEYS = ['phrase.0', 'phrase.1', 'phrase.2', 'phrase.3', 'phrase.4', 'phrase.5'] as const;
export function phraseText(lang: Lang, wire: string): string {
  const key = PHRASE_KEYS.find((k) => tr[k] === wire);
  return key ? translate(lang, key) : wire;
}

if (typeof document !== 'undefined') document.documentElement.lang = current;
