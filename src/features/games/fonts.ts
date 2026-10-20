// Each game has its own typography. Fonts come from Google Fonts (same source as the app fonts)
// and are only requested when a game (or the hub) is opened — never on app start.
import { useEffect } from 'react';

const loaded = new Set<string>();

export function loadGameFont(href: string): void {
  if (typeof document === 'undefined' || loaded.has(href)) return;
  loaded.add(href);
  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = href;
  link.dataset.gameFont = '1';
  document.head.appendChild(link);
}

/** families: Google Fonts css2 family specs, e.g. "Bungee" or "Rubik:wght@500;700". text: optional subset. */
export function googleFontHref(families: string[], text?: string): string {
  const fam = families.map((f) => `family=${f.replace(/ /g, '+')}`).join('&');
  return `https://fonts.googleapis.com/css2?${fam}&display=swap${text ? `&text=${encodeURIComponent(text)}` : ''}`;
}

export function useGameFonts(families: string[], text?: string): void {
  const href = googleFontHref(families, text);
  useEffect(() => loadGameFont(href), [href]);
}
