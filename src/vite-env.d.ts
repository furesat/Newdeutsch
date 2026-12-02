/// <reference types="vite/client" />
/// <reference types="vite-plugin-pwa/react" />
/// <reference types="vite-plugin-pwa/info" />

// Chrome/Edge/Android `beforeinstallprompt` olayı (henüz standart lib'de yok).
interface BeforeInstallPromptEvent extends Event {
  readonly platforms: string[];
  readonly userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
  prompt(): Promise<void>;
}

interface WindowEventMap {
  beforeinstallprompt: BeforeInstallPromptEvent;
}

interface ImportMetaEnv {
  /** Comma list of Supabase OAuth providers enabled in the Supabase dashboard, e.g. "google,apple". */
  readonly VITE_AUTH_PROVIDERS?: string;
  /** Public Google OAuth web client id (Google Identity Services button). */
  readonly VITE_GOOGLE_CLIENT_ID?: string;
  /** Comma list of developer emails that may open every local profile on a device. */
  readonly VITE_ADMIN_EMAILS?: string;
}

declare const __BUILD_ID__: string;
declare const __BUILD_TIME__: string;
