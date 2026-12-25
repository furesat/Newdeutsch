import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import '@fontsource-variable/inter/wght.css';
import '@fontsource-variable/plus-jakarta-sans/wght.css';
import App from './App';
import './index.css';
import { isNativeApp } from '@/lib/pwa';
import { syncCamClass } from '@/lib/camUI';
import { initLang } from '@/i18n';
import { recoverOnce } from '@/lib/chunkRecovery';

// iOS kabuğu: yalnız uygulamaya özel görünüm katmanı (html.native, index.css).
if (isNativeApp()) document.documentElement.classList.add('native');
// Cam tasarımı: uygulamada her zaman, web'de dar ekranda (html.cam).
syncCamClass();
// Yeni yayından sonra eski bir parça yüklenemezse (Vite preloadError) sayfayı bir kez güncel sürümle yenile.
window.addEventListener('vite:preloadError', (event) => {
  if (recoverOnce()) event.preventDefault();
});
// Seçili dil sözlüğü (de/en) gelmeden çizme: Türkçe metin bir an görünmesin.
void initLang().then(() => {
  ReactDOM.createRoot(document.getElementById('root')!).render(
    <React.StrictMode>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </React.StrictMode>,
  );
});
