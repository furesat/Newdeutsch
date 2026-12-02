// Yeni yayından sonra eski sürümün parçaları (lazy chunk) bulunamazsa sayfa bir kez kendini yeniler:
// eski service worker kaydı ve önbellekteki eski dosyalar silinir, en güncel sürüm yüklenir.
// Sonsuz döngü olmasın diye aynı sekmede 30 sn içinde ikinci kez otomatik yenilemez.
const KEY = 'deutschweg:chunk-reload';

const CHUNK_ERROR =
  /dynamically imported module|Importing a module script failed|Failed to fetch dynamically|Loading chunk|Loading CSS chunk|error loading dynamically imported|not a valid JavaScript MIME type|Unable to preload CSS/i;

export function isChunkLoadError(err: unknown): boolean {
  if (!err) return false;
  const e = err as { name?: string; message?: string };
  return e.name === 'ChunkLoadError' || CHUNK_ERROR.test(String(e.message ?? err));
}

/** Service worker kaydını ve kod önbelleğini temizleyip sayfayı yeniler (fotoğraf/şarkı önbelleği kalır). */
export async function hardReload(): Promise<void> {
  try {
    const regs = (await navigator.serviceWorker?.getRegistrations?.()) ?? [];
    await Promise.all(regs.map((r) => r.unregister()));
  } catch {
    /* yoksay */
  }
  try {
    if (typeof caches !== 'undefined') {
      const keys = await caches.keys();
      await Promise.all(keys.filter((k) => /precache|workbox/i.test(k)).map((k) => caches.delete(k)));
    }
  } catch {
    /* yoksay */
  }
  window.location.reload();
}

/** Kullanıcının düğmeyle başlattığı güncelleme: HTTP önbelleğindeki index.html'i de tazeleyip sonra sert yeniler. */
export async function forceUpdate(): Promise<void> {
  try {
    await Promise.all([fetch('/', { cache: 'reload' }), fetch('/index.html', { cache: 'reload' })]);
  } catch {
    /* çevrimdışı olabilir; yine de yenile */
  }
  await hardReload();
}

/** Otomatik kurtarmayı bir kez dener; yenileme başlatıldıysa true döner. */
export function recoverOnce(): boolean {
  try {
    const last = Number(sessionStorage.getItem(KEY) || 0);
    if (Date.now() - last < 30_000) return false;
    sessionStorage.setItem(KEY, String(Date.now()));
  } catch {
    return false;
  }
  void hardReload();
  return true;
}
