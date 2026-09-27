// "Cam" arayüzü nerede açık: iOS uygulamasında her zaman, web'de yalnız dar ekranda (telefon/tablet).
// Masaüstü web (≥1024 px, yan menülü düzen) eski görünümde kalır.
import { useSyncExternalStore } from 'react';
import { isNativeApp } from '@/lib/pwa';

const MOBILE_QUERY = '(max-width: 1023.98px)';

function mobileQuery(): MediaQueryList | null {
  return typeof window !== 'undefined' && typeof window.matchMedia === 'function' ? window.matchMedia(MOBILE_QUERY) : null;
}

export function camActive(): boolean {
  if (isNativeApp()) return true;
  return mobileQuery()?.matches === true;
}

function subscribe(onChange: () => void): () => void {
  const mq = mobileQuery();
  if (!mq || typeof mq.addEventListener !== 'function') return () => {};
  mq.addEventListener('change', onChange);
  return () => mq.removeEventListener('change', onChange);
}

/** Ekran genişliği değişince (döndürme, pencere boyutu) yeniden çizer. */
export function useCamUI(): boolean {
  return useSyncExternalStore(subscribe, camActive, () => false);
}

/** `html.cam` sınıfını genişliğe göre açık tutar (index.css'teki Cam katmanı buna bağlı). */
export function syncCamClass(): void {
  if (typeof document === 'undefined') return;
  const apply = () => document.documentElement.classList.toggle('cam', camActive());
  apply();
  subscribe(apply);
}
