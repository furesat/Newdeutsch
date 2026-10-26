// Standalone entry for Estate Wars (estate-wars.html): only the game, without the learning app's
// styles, auth, profiles or service-worker prompts. Served for /private/estate-wars/* (vercel.json).
import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import EstateWarsApp from '@/features/estate-wars/EstateWarsApp';
import '@/features/estate-wars/ui/tailwind.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <BrowserRouter>
      <EstateWarsApp />
    </BrowserRouter>
  </React.StrictMode>,
);
