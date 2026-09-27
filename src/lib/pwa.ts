// PWA / kurulum platform tespiti yardımcıları.
// iOS Safari `beforeinstallprompt` desteklemez; kullanıcıya elle "Ana Ekrana
// Ekle" yönergesi göstermek için platform/standalone tespiti gerekir.

/** iOS kabuğu (Capacitor) içinde mi? Köprü `window.Capacitor`'ı uzak URL'ye de enjekte eder. */
export function isNativeApp(): boolean {
  if (typeof window === 'undefined') return false;
  const cap = (window as Window & { Capacitor?: { isNativePlatform?: () => boolean } }).Capacitor;
  return cap?.isNativePlatform?.() === true;
}

/** Native eklenti bu uygulama derlemesinde var mı? (Web deploy'u, eklentisiz eski iOS derlemesine de ulaşır.) */
export function hasNativePlugin(name: string): boolean {
  if (!isNativeApp()) return false;
  const cap = (window as Window & { Capacitor?: { isPluginAvailable?: (n: string) => boolean } }).Capacitor;
  return cap?.isPluginAvailable?.(name) === true;
}

/** Uygulama yüklü (standalone) modda mı çalışıyor? (Android/desktop + iOS + native kabuk) */
export function isStandalone(): boolean {
  if (typeof window === 'undefined') return false;
  if (isNativeApp()) return true;
  const mql = window.matchMedia?.('(display-mode: standalone)')?.matches;
  // iOS Safari yüklü PWA'da `navigator.standalone` true döner.
  const iosStandalone = (window.navigator as Navigator & { standalone?: boolean }).standalone === true;
  return Boolean(mql || iosStandalone);
}

/** iOS (iPhone/iPad/iPod) cihaz mı? iPadOS 13+ masaüstü gibi davranır → ek kontrol. */
export function isIOS(): boolean {
  if (typeof navigator === 'undefined') return false;
  const ua = navigator.userAgent;
  const iOSDevice = /iphone|ipad|ipod/i.test(ua);
  const iPadOS = navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1;
  return iOSDevice || iPadOS;
}

/** iOS'ta gerçek Safari mi? (Chrome/Firefox iOS'ta "Ana Ekrana Ekle" sunmaz.) */
export function isIOSSafari(): boolean {
  if (!isIOS()) return false;
  const ua = navigator.userAgent;
  return /safari/i.test(ua) && !/crios|fxios|edgios|opt\//i.test(ua);
}
