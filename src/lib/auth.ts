// Giriş sistemi (Supabase Auth): e-posta + şifre, isteğe bağlı Google / Microsoft (Azure) / Apple (VITE_AUTH_PROVIDERS),
// misafir modu. Oturum supabase-js tarafından tarayıcıda saklanır ve kendini yeniler → sonraki açılışta
// tekrar giriş gerekmez. Supabase yapılandırılmamışsa (yerel geliştirme, testler) giriş kapısı kapalıdır.
import { useSyncExternalStore } from 'react';
import { getSupabase, supabaseEnabled } from './supabase';
import { isNativeApp } from './pwa';

export type AuthStatus = 'disabled' | 'loading' | 'signedOut' | 'guest' | 'signedIn';
export type OAuthProvider = 'google' | 'azure' | 'apple';

export interface AuthState {
  status: AuthStatus;
  email?: string;
  userId?: string;
  /** Google vb. sağlayıcıdan gelen ad (varsa). */
  name?: string;
}

const GUEST_KEY = 'deutschweg:auth-mode';
const OAUTH: OAuthProvider[] = ['google', 'azure', 'apple'];

function readGuest(): boolean {
  try {
    return localStorage.getItem(GUEST_KEY) === 'guest';
  } catch {
    return false;
  }
}

function writeGuest(on: boolean): void {
  try {
    if (on) localStorage.setItem(GUEST_KEY, 'guest');
    else localStorage.removeItem(GUEST_KEY);
  } catch {
    /* özel mod: yalnızca bu oturum */
  }
}

let state: AuthState = { status: supabaseEnabled ? 'loading' : 'disabled' };
const listeners = new Set<() => void>();

function set(next: AuthState): void {
  state = next;
  listeners.forEach((l) => l());
}

export function getAuthState(): AuthState {
  return state;
}

/** Geliştirici hesabı (VITE_ADMIN_EMAILS): bu cihazdaki tüm profilleri açabilir (kullanıcı gözünden bakmak için).
 *  Yalnızca cihazdaki yerel profilleri gösterir; sunucu verisine erişim vermez. */
export function isAdmin(s: AuthState = state): boolean {
  if (s.status !== 'signedIn' || !s.email) return false;
  const list = String(import.meta.env.VITE_ADMIN_EMAILS ?? '')
    .split(',')
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean);
  return list.includes(s.email.toLowerCase());
}

/** Misafir: ders ilerlemesi yalnızca bu cihazda kalır (bulut eşitleme yok). Oturum okunurken de kayıtlı tercihe bakar. */
export function isGuest(): boolean {
  return state.status === 'guest' || (state.status === 'loading' && readGuest());
}

type SessionLike = { user: { id: string; email?: string; user_metadata?: Record<string, unknown> } } | null;

function fromSession(session: SessionLike): AuthState {
  if (session) {
    const meta = session.user.user_metadata ?? {};
    const name = [meta.full_name, meta.name].find((v): v is string => typeof v === 'string' && !!v.trim());
    // Aynı kullanıcı için durumu yeniden yaratma (jeton yenilemesi gereksiz yeniden çizim yapmasın).
    if (state.status === 'signedIn' && state.userId === session.user.id) return state;
    return { status: 'signedIn', userId: session.user.id, email: session.user.email, name: name?.trim() };
  }
  return { status: readGuest() ? 'guest' : 'signedOut' };
}

let started = false;
/** Açılışta bir kez: kayıtlı oturumu okur (OAuth/e-posta onay dönüşü dahil) ve değişiklikleri dinler. */
export function startAuth(): void {
  if (started || !supabaseEnabled) return;
  started = true;
  void getSupabase().then(async (sb) => {
    if (!sb) return set({ status: 'disabled' });
    sb.auth.onAuthStateChange((_event, session) => {
      if (session) writeGuest(false);
      set(fromSession(session));
    });
    try {
      const { data } = await sb.auth.getSession();
      set(fromSession(data.session));
    } catch {
      set(fromSession(null));
    }
  });
}

export function useAuth(): AuthState {
  return useSyncExternalStore(
    (cb) => {
      listeners.add(cb);
      return () => listeners.delete(cb);
    },
    () => state,
    () => state,
  );
}

/** Ayarlı sağlayıcılar (Supabase panelinde açılmış olmalı). iOS kabuğunda web OAuth açılmaz → gizli. */
export function oauthProviders(): OAuthProvider[] {
  if (isNativeApp()) return [];
  const raw = String(import.meta.env.VITE_AUTH_PROVIDERS ?? '');
  const wanted = raw.split(',').map((s) => s.trim().toLowerCase());
  return OAUTH.filter((p) => wanted.includes(p));
}

export type AuthError = 'invalid' | 'exists' | 'weak' | 'email' | 'confirm' | 'network' | 'cancelled' | 'unknown';

/**
 * Passkey (WebAuthn) sign-in: only when listed in VITE_AUTH_PROVIDERS ("passkey"), the browser supports
 * WebAuthn and we are not in the iOS shell (WKWebView would need associated domains).
 */
export function passkeyEnabled(): boolean {
  if (isNativeApp()) return false;
  if (typeof window === 'undefined' || typeof window.PublicKeyCredential === 'undefined') return false;
  const raw = String(import.meta.env.VITE_AUTH_PROVIDERS ?? '');
  return raw.split(',').map((s) => s.trim().toLowerCase()).includes('passkey');
}

export async function signInWithPasskey(): Promise<void> {
  const { error } = await (await client()).auth.signInWithPasskey();
  if (error) throw error;
}

/** Adds a passkey to the signed-in account (needs an active session). */
export async function registerPasskey(): Promise<void> {
  const { error } = await (await client()).auth.registerPasskey();
  if (error) throw error;
}

/** Supabase hata mesajını arayüzde çevrilebilir bir koda indirger (ham metin gösterilmez). */
export function authErrorCode(e: unknown): AuthError {
  const msg = (e instanceof Error ? e.message : String((e as { message?: unknown })?.message ?? e)).toLowerCase();
  // WebAuthn: the user closed the passkey prompt or it timed out.
  const name = (e as { name?: unknown })?.name;
  if (name === 'NotAllowedError' || name === 'AbortError' || msg.includes('not allowed') || msg.includes('cancel')) return 'cancelled';
  if (msg.includes('invalid login') || msg.includes('invalid credentials')) return 'invalid';
  if (msg.includes('already registered') || msg.includes('already exists')) return 'exists';
  if (msg.includes('password')) return 'weak';
  if (msg.includes('not confirmed')) return 'confirm';
  if (msg.includes('email')) return 'email';
  if (msg.includes('fetch') || msg.includes('network')) return 'network';
  return 'unknown';
}

// The app lives at /app (allow it in Supabase → Auth → URL configuration; unknown URLs fall back to the Site URL, where App opens /app after an auth return).
const redirectTo = () => (typeof window !== 'undefined' ? `${window.location.origin}/app` : undefined);

async function client() {
  const sb = await getSupabase();
  if (!sb) throw new Error('auth disabled');
  return sb;
}

export async function signInWithEmail(email: string, password: string): Promise<void> {
  const { error } = await (await client()).auth.signInWithPassword({ email: email.trim(), password });
  if (error) throw error;
}

/** Kayıt. Supabase e-posta onayı istiyorsa oturum açılmaz → `needsConfirm` true döner. */
export async function signUpWithEmail(email: string, password: string): Promise<{ needsConfirm: boolean }> {
  const { data, error } = await (await client()).auth.signUp({
    email: email.trim(),
    password,
    options: { emailRedirectTo: redirectTo() },
  });
  if (error) throw error;
  return { needsConfirm: !data.session };
}

export async function sendPasswordReset(email: string): Promise<void> {
  const { error } = await (await client()).auth.resetPasswordForEmail(email.trim(), { redirectTo: redirectTo() });
  if (error) throw error;
}

export async function signInWithProvider(provider: OAuthProvider): Promise<void> {
  // Azure (Microsoft) needs the email scope so Supabase receives the account's e-mail address.
  const scopes = provider === 'azure' ? 'email' : undefined;
  const { error } = await (await client()).auth.signInWithOAuth({ provider, options: { redirectTo: redirectTo(), scopes } });
  if (error) throw error;
}

export async function signOut(): Promise<void> {
  writeGuest(false);
  try {
    await (await client()).auth.signOut();
  } finally {
    set({ status: 'signedOut' });
  }
}

export function continueAsGuest(): void {
  writeGuest(true);
  set({ status: 'guest' });
}

/** Misafirden giriş ekranına (yerel ilerleme cihazda kalır). */
export function leaveGuest(): void {
  writeGuest(false);
  set({ status: 'signedOut' });
}

/** Testler için. */
export function __setAuthState(next: AuthState): void {
  set(next);
}
