import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import './index.css';
import { isNativeApp } from '@/lib/pwa';
import { syncCamClass } from '@/lib/camUI';

// iOS kabuğu: yalnız uygulamaya özel görünüm katmanı (html.native, index.css).
if (isNativeApp()) document.documentElement.classList.add('native');
// Cam tasarımı: uygulamada her zaman, web'de dar ekranda (html.cam).
syncCamClass();

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>,
);
