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

/** `html.cam` sınıfını tercihe göre açık tutar (index.css'teki Cam katmanı buna bağlı). */
export function syncCamClass(): void {
  if (typeof document === 'undefined') return;
  const apply = () => document.documentElement.classList.toggle('cam', camActive());
  apply();
  subscribe(apply);
}
