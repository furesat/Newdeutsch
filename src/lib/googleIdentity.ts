// Google ile giriş, Google'ın kendi butonuyla (Google Identity Services): seçim penceresinde
// supabase.co yerine sitemizin adı görünür ve sayfadan çıkılmaz. Kimlik jetonu Supabase'e verilir
// (signInWithIdToken). VITE_GOOGLE_CLIENT_ID yoksa ya da betik yüklenemezse yönlendirmeli OAuth kullanılır.
import { getSupabase } from './supabase';

interface GoogleId {
  initialize(opts: {
    client_id: string;
    callback: (r: { credential?: string }) => void;
    nonce?: string;
    ux_mode?: 'popup';
    use_fedcm_for_button?: boolean;
    itp_support?: boolean;
  }): void;
  renderButton(el: HTMLElement, opts: Record<string, string | number>): void;
}
declare global {
  interface Window {
    google?: { accounts?: { id?: GoogleId } };
  }
}

const SCRIPT = 'https://accounts.google.com/gsi/client';

export function googleClientId(): string {
  return String(import.meta.env.VITE_GOOGLE_CLIENT_ID ?? '').trim();
}

let loading: Promise<GoogleId> | null = null;
function loadGis(): Promise<GoogleId> {
  if (window.google?.accounts?.id) return Promise.resolve(window.google.accounts.id);
  loading ??= new Promise<GoogleId>((resolve, reject) => {
    const s = document.createElement('script');
    s.src = SCRIPT;
    s.async = true;
    s.onload = () => (window.google?.accounts?.id ? resolve(window.google.accounts.id) : reject(new Error('gis missing')));
    s.onerror = () => {
      loading = null;
      reject(new Error('gis load failed'));
    };
    document.head.appendChild(s);
  });
  return loading;
}

async function sha256Hex(text: string): Promise<string> {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

/**
 * Google butonunu `el` içine çizer. Seçilen hesabın jetonu Supabase oturumuna çevrilir
 * (oturum değişimini auth.ts dinler). Butonu çizemezse hata fırlatır → çağıran yedek butonu gösterir.
 */
export async function renderGoogleButton(
  el: HTMLElement,
  opts: { locale: string; width: number; onError: (e: unknown) => void },
): Promise<void> {
  const clientId = googleClientId();
  if (!clientId) throw new Error('no client id');
  const gis = await loadGis();
  // Tekrar oynatmaya karşı nonce: Google'a özeti, Supabase'e ham değeri verilir.
  const raw = crypto.randomUUID();
  const hashed = await sha256Hex(raw);
  gis.initialize({
    client_id: clientId,
    nonce: hashed,
    ux_mode: 'popup',
    use_fedcm_for_button: true,
    itp_support: true,
    callback: (r) => {
      if (!r.credential) return opts.onError(new Error('no credential'));
      void getSupabase()
        .then((sb) => {
          if (!sb) throw new Error('auth disabled');
          return sb.auth.signInWithIdToken({ provider: 'google', token: r.credential!, nonce: raw });
        })
        .then((res) => {
          if (res.error) throw res.error;
        })
        .catch(opts.onError);
    },
  });
  el.replaceChildren();
  gis.renderButton(el, {
    type: 'standard',
    theme: 'filled_black',
    size: 'large',
    shape: 'pill',
    text: 'continue_with',
    logo_alignment: 'center',
    width: Math.round(Math.min(400, Math.max(200, opts.width))),
    locale: opts.locale,
  });
}
