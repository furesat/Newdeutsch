/// <reference types="vitest" />
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';
import path from 'node:path';

// Supabase config is injected at build time from whichever env var name is
// present (Vite needs VITE_*, but the Vercel project exposes the values under
// SUPABASE_* / NEXT_PUBLIC_* names — accept all of them).
const SUPABASE_URL =
  process.env.VITE_SUPABASE_URL ||
  process.env.SUPABASE_URL ||
  process.env.NEXT_PUBLIC_SUPABASE_URL ||
  '';
const SUPABASE_ANON_KEY =
  process.env.VITE_SUPABASE_ANON_KEY ||
  process.env.SUPABASE_ANON_KEY ||
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
  process.env.SUPABASE_PUBLISHABLE_KEY ||
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
  '';

export default defineConfig({
  define: {
    __SUPABASE_URL__: JSON.stringify(SUPABASE_URL),
    __SUPABASE_ANON_KEY__: JSON.stringify(SUPABASE_ANON_KEY),
    __BUILD_ID__: JSON.stringify((process.env.VERCEL_GIT_COMMIT_SHA || 'dev').slice(0, 7)),
    __BUILD_TIME__: JSON.stringify(new Date().toISOString()),
  },
  plugins: [
    react(),
    VitePWA({
      registerType: 'prompt',
      includeAssets: ['favicon.svg', 'apple-touch-icon.png'],
      manifest: {
        id: '/',
        name: 'Deutsch da! — Almanca Öğren',
        short_name: 'Deutsch da!',
        description: 'Deutsch lernen · Almanca öğren · Learn German',
        theme_color: '#15151F',
        background_color: '#15151F',
        display: 'standalone',
        display_override: ['window-controls-overlay', 'standalone', 'browser'],
        orientation: 'portrait',
        lang: 'tr',
        dir: 'ltr',
        start_url: '/app',
        scope: '/',
        categories: ['education', 'language'],
        icons: [
          { src: 'pwa-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
          { src: 'pwa-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
          { src: 'pwa-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
        shortcuts: [
          {
            name: 'Kelime Tekrarı',
            short_name: 'Tekrar',
            url: '/review',
            description: 'SRS kart tekrarına git',
          },
          {
            name: 'Müzik ile Öğren',
            short_name: 'Müzik',
            url: '/music',
            description: 'Şarkılarla Almanca öğren',
          },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,svg,png,woff2,txt,md}'],
        // /images altındaki fotoğraflar (kelime kartı PNG/WebP vb.) önceden indirilmez — runtime CacheFirst.
        globIgnores: ['images/**'],
        navigateFallback: '/index.html',
        // Estate Wars has its own page (estate-wars.html via vercel.json); never answer it with the app shell.
        navigateFallbackDenylist: [/^\/private\/estate-wars/],
        cleanupOutdatedCaches: true,
        // Sahne fotoğrafları önceden indirilmez; ilk görüntülenişte önbelleğe alınır (çevrimdışı da görünür).
        runtimeCaching: [
          {
            urlPattern: ({ url }) => url.pathname.startsWith('/songs/energy/') || url.pathname.startsWith('/songs/sync/'),
            handler: 'StaleWhileRevalidate',
            options: { cacheName: 'dw-song-meta', expiration: { maxEntries: 60 } },
          },
          {
            urlPattern: ({ url }) => url.pathname.startsWith('/images/'),
            handler: 'CacheFirst',
            options: {
              cacheName: 'dw-images',
              expiration: { maxEntries: 120, maxAgeSeconds: 60 * 60 * 24 * 60 },
            },
          },
        ],
      },
    }),
  ],
  resolve: {
    alias: { '@': path.resolve(__dirname, './src') },
  },
  build: {
    rollupOptions: {
      input: {
        main: path.resolve(__dirname, 'index.html'),
        estate: path.resolve(__dirname, 'estate-wars.html'),
      },
      output: {
        manualChunks: {
          'react-vendor': ['react', 'react-dom', 'react-router-dom'],
          motion: ['framer-motion'],
          icons: ['lucide-react'],
          // Ayrı parça: ana dosya 2 MiB PWA önbellek sınırının altında kalsın (docs/EDER_TEAM.md).
          'team-content': [path.resolve(__dirname, 'src/content/team/index.ts')],
          'course-a1': [path.resolve(__dirname, 'src/content/a1Depth.ts'), ...Array.from({ length: 14 }, (_, i) => path.resolve(__dirname, `src/content/modules/m${String(i + 1).padStart(2, '0')}.ts`))],
          'course-a2': [path.resolve(__dirname, 'src/content/a2/index.ts')],
          'course-b1': [path.resolve(__dirname, 'src/content/b1/index.ts')],
          'course-en': [path.resolve(__dirname, 'src/content/en/index.ts')],
          db: ['dexie', 'dexie-react-hooks'],
        },
      },
    },
  },
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: ['./src/test/setup.ts'],
  },
});
