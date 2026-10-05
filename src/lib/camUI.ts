// "Cam" arayüzü: iOS uygulamasında ve buzlu cam (backdrop-filter) destekleyen tüm tarayıcılarda açık.
// Kullanıcı Ayarlar'dan klasik görünüme dönebilir (cihaz tercihi). Desteklemeyen eski tarayıcılar klasikte kalır.
import { useSyncExternalStore } from 'react';
import { isNativeApp } from '@/lib/pwa';

const CLASSIC_KEY = 'deutschweg:ui-classic';
const CHANGE_EVENT = 'deutschweg:ui-change';

export function classicPreferred(): boolean {
  try {
    return localStorage.getItem(CLASSIC_KEY) === '1';
  } catch {
    return false;
  }
}

export function setClassicPreferred(classic: boolean): void {
  try {
    if (classic) localStorage.setItem(CLASSIC_KEY, '1');
    else localStorage.removeItem(CLASSIC_KEY);
  } catch {
    /* yoksay */
  }
  if (typeof window !== 'undefined') window.dispatchEvent(new Event(CHANGE_EVENT));
}

function supportsGlass(): boolean {
  if (typeof CSS === 'undefined' || typeof CSS.supports !== 'function') return false;
  return CSS.supports('backdrop-filter', 'blur(1px)') || CSS.supports('-webkit-backdrop-filter', 'blur(1px)');
}

export function camActive(): boolean {
  if (classicPreferred()) return false;
  return isNativeApp() || supportsGlass();
}

function subscribe(onChange: () => void): () => void {
  if (typeof window === 'undefined') return () => {};
  window.addEventListener(CHANGE_EVENT, onChange);
  return () => window.removeEventListener(CHANGE_EVENT, onChange);
}

export function useCamUI(): boolean {
  return useSyncExternalStore(subscribe, camActive, () => false);
}

// Cam stili (cihaz tercihi): night = Buzlu Gece (varsayılan), clear = Berrak Cam, calm = Sakin Mat (bulanıklık yok, en hızlı).
export type CamStyle = 'night' | 'clear' | 'calm';
export const CAM_STYLES: CamStyle[] = ['night', 'clear', 'calm'];
const STYLE_KEY = 'deutschweg:cam-style';

export function camStyle(): CamStyle {
  try {
    const v = localStorage.getItem(STYLE_KEY);
    return v === 'clear' || v === 'calm' ? v : 'night';
  } catch {
    return 'night';
  }
}

export function setCamStyle(style: CamStyle): void {
  try {
    if (style === 'night') localStorage.removeItem(STYLE_KEY);
    else localStorage.setItem(STYLE_KEY, style);
  } catch {
    /* yoksay */
  }
  if (typeof window !== 'undefined') window.dispatchEvent(new Event(CHANGE_EVENT));
}

export function useCamStyle(): CamStyle {
  return useSyncExternalStore(subscribe, camStyle, () => 'night' as CamStyle);
}

/** `html.cam` (+ `cam-clear` / `cam-calm`) sınıflarını tercihe göre tutar (index.css'teki Cam katmanı buna bağlı). */
export function syncCamClass(): void {
  if (typeof document === 'undefined') return;
  const apply = () => {
    const root = document.documentElement;
    const on = camActive();
    const style = camStyle();
    root.classList.toggle('cam', on);
    root.classList.toggle('cam-clear', on && style === 'clear');
    root.classList.toggle('cam-calm', on && style === 'calm');
  };
  apply();
  subscribe(apply);
}
