// iOS kabuğu: durum çubuğu yazı rengini uygulama temasına uydurur (sistem temasından bağımsız).
// Web'de no-op; eklenti yalnızca native'de dinamik yüklenir.
import { hasNativePlugin } from '@/lib/pwa';

export function syncStatusBar(theme: 'light' | 'dark'): void {
  if (!hasNativePlugin('StatusBar')) return;
  void import('@capacitor/status-bar')
    // Style.Dark = açık yazı (koyu arka plan), Style.Light = koyu yazı (açık arka plan).
    .then(({ StatusBar, Style }) => StatusBar.setStyle({ style: theme === 'dark' ? Style.Dark : Style.Light }))
    .catch(() => {});
}
