// İstemci: Speaking Lab AI uç noktaları. Anahtar istemcide yok; erişim HttpOnly çerezle.
import { validateFeedback, type ErrorTag, type FeedbackTask, type LabFeedback } from './labFeedback';
import { resetAzureAvailability } from './azureSpeech';
import { getLang, translate, type MessageKey } from '@/i18n';
import { validateReplay, type ReplaySuggestion } from './labReplay';

export interface AccessStatus {
  configured: boolean;
  /** Sunucuda erişim kodu yok: herkes yetkili, kod kartı gizli. */
  open?: boolean;
  aiConfigured: boolean;
  liveConfigured?: boolean;
  /** Gemini TTS (Konuşmacı kulağı Avusturya tarzı, deneysel). */
  speechConfigured?: boolean;
  authorized: boolean;
  /** Kullanıcı bu cihazda AI özelliklerini kapattı (SPEAKING_LAB_SPEC §13). */
  disabled?: boolean;
}

const AI_OFF_KEY = 'deutschweg:lab-ai-off';

export function isAiDisabled(): boolean {
  try {
    return localStorage.getItem(AI_OFF_KEY) === '1';
  } catch {
    return false;
  }
}

export function setAiDisabled(off: boolean): void {
  try {
    if (off) localStorage.setItem(AI_OFF_KEY, '1');
    else localStorage.removeItem(AI_OFF_KEY);
  } catch {
    /* depolama yoksa tercih bu oturumla sınırlı kalır */
  }
}

export const AI_DISABLED_TEXT = 'AI özellikleri bu cihazda kapalı. Speaking Lab ana ekranındaki "Gizlilik" kartından açabilirsin.';

export type AiError = 'unauthorized' | 'not-configured' | 'quota' | 'too-large' | 'offline' | 'failed';

/** Arayüz dilinde AI hata metni. */
export function aiErrorText(e: AiError): string {
  return translate(getLang(), `ai.err.${e}` as MessageKey);
}
/** Hata etiketi adı (arayüz dilinde). labFeedback sunucuyla paylaşıldığı için burada. */
export function errorTagLabel(tag: ErrorTag): string {
  return translate(getLang(), `errtag.${tag}` as MessageKey);
}
export function aiDisabledText(): string {
  return translate(getLang(), 'ai.disabled');
}

export const AI_ERROR_TEXT: Record<AiError, string> = {
  unauthorized: 'Erişim kodu gerekli. Speaking Lab ana ekranındaki "AI geri bildirimi" kartından kodunu gir.',
  'not-configured': 'Sunucuda AI henüz ayarlı değil (GEMINI_API_KEY / GEMINI_MODEL).',
  quota: 'Bugünkü AI geri bildirim sınırına ulaşıldı. Yarın tekrar dene.',
  'too-large': 'Kayıt çok uzun; daha kısa bir kayıtla dene.',
  offline: 'Sunucuya ulaşılamadı. İnternet bağlantını kontrol et.',
  failed: 'AI geri bildirimi alınamadı. Biraz sonra tekrar dene.',
};

export async function getAccessStatus(): Promise<AccessStatus | null> {
  try {
    const r = await fetch('/api/lab-auth', { credentials: 'same-origin' });
    if (!r.ok) return null;
    const j = (await r.json()) as Partial<AccessStatus>;
    // Açık mod (sunucuda erişim kodu yok): kod sorulmaz, her şey yetkili sayılır.
    const open = !!j.open;
    const s: AccessStatus = {
      configured: open || !!j.configured,
      open,
      aiConfigured: !!j.aiConfigured,
      liveConfigured: !!j.liveConfigured,
      speechConfigured: !!j.speechConfigured,
      authorized: open || !!j.authorized,
    };
    // Kapalıysa AI yüzeyleri gizlenir; erişim kodu (TTS için de gerekli) etkilenmez.
    return isAiDisabled() ? { ...s, aiConfigured: false, liveConfigured: false, speechConfigured: false, disabled: true } : s;
  } catch {
    return null;
  }
}

export async function submitAccessCode(code: string): Promise<'ok' | 'wrong' | 'failed'> {
  try {
    const r = await fetch('/api/lab-auth', {
      method: 'POST',
      credentials: 'same-origin',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ code }),
    });
    if (r.ok) {
      resetAzureAvailability();
      return 'ok';
    }
    return r.status === 401 ? 'wrong' : 'failed';
  } catch {
    return 'failed';
  }
}

export async function signOutAccess(): Promise<void> {
  try {
    await fetch('/api/lab-auth', { method: 'DELETE', credentials: 'same-origin' });
  } catch {
    // yoksay
  }
}

export function blobToBase64(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const fr = new FileReader();
    fr.onload = () => resolve(String(fr.result).split(',')[1] ?? '');
    fr.onerror = () => reject(fr.error);
    fr.readAsDataURL(blob);
  });
}

/** Canlı konuşma dökümünden geri bildirim (ses gönderilmez). */
export async function requestTranscriptFeedback(transcript: string, task: FeedbackTask): Promise<LabFeedback | AiError> {
  return postJson('/api/lab-feedback', { transcript, task }, (j) => validateFeedback(j, task.points.length));
}

/** Gespräch Live için tek kullanımlık, kısıtlı token. */
export async function requestLiveToken(scenarioId: string): Promise<{ token: string; model: string; maxMinutes: number } | AiError> {
  return postJson('/api/lab-live-token', { scenarioId }, (j) => {
    const r = j as { token?: unknown; model?: unknown; maxMinutes?: unknown };
    return typeof r?.token === 'string' && typeof r?.model === 'string'
      ? { token: r.token, model: r.model, maxMinutes: Number(r.maxMinutes) > 0 ? Number(r.maxMinutes) : 5 }
      : null;
  });
}

export async function requestFeedback(blob: Blob, task: FeedbackTask): Promise<LabFeedback | AiError> {
  let audioBase64: string;
  try {
    audioBase64 = await blobToBase64(blob);
  } catch {
    return 'failed';
  }
  return postJson('/api/lab-feedback', { audioBase64, mimeType: blob.type || 'audio/webm', task }, (j) =>
    validateFeedback(j, task.points.length),
  );
}

/** Girişliyse Supabase erişim token'ı: sunucu AI kotasını kullanıcı başına sayar (audit P0-03). */
async function authHeader(): Promise<Record<string, string>> {
  try {
    const { getSupabase } = await import('@/lib/supabase');
    const sb = await getSupabase();
    const { data } = (await sb?.auth.getSession()) ?? { data: { session: null } };
    const t = data.session?.access_token;
    return t ? { Authorization: `Bearer ${t}` } : {};
  } catch {
    return {};
  }
}

async function postJson<T>(url: string, body: unknown, validate: (j: unknown) => T | null): Promise<T | AiError> {
  let r: Response;
  try {
    r = await fetch(url, {
      method: 'POST',
      credentials: 'same-origin',
      headers: { 'Content-Type': 'application/json', ...(await authHeader()) },
      body: JSON.stringify(body),
    });
  } catch {
    return 'offline';
  }
  if (r.status === 401) return 'unauthorized';
  if (r.status === 503) return 'not-configured';
  if (r.status === 429) return 'quota';
  if (r.status === 413) return 'too-large';
  if (!r.ok) return 'failed';
  try {
    return validate(await r.json()) ?? 'failed';
  } catch {
    return 'failed';
  }
}

/** "Bugün takıldım": yazı ve/veya ses → kalıp + rol oyunu önerisi. */
export async function requestReplay(input: { text?: string; blob?: Blob | null }): Promise<ReplaySuggestion | AiError> {
  const body: Record<string, string> = {};
  if (input.text?.trim()) body.text = input.text.trim();
  if (input.blob) {
    body.audioBase64 = await blobToBase64(input.blob);
    body.mimeType = input.blob.type || 'audio/webm';
  }
  return postJson('/api/lab-replay', body, validateReplay);
}

export type GeminiSpeechStyle = 'salzburg' | 'wien' | 'tirol';

/** Gemini TTS ile bölge tarzında seslendirme (deneysel). Başarısızsa hata fırlatır; çağıran Azure ile devam eder. */
export async function fetchGeminiSpeech(text: string, style: GeminiSpeechStyle, voice?: string): Promise<Blob> {
  const r = await fetch('/api/lab-tts', {
    method: 'POST',
    credentials: 'same-origin',
    headers: { 'Content-Type': 'application/json', ...(await authHeader()) },
    body: JSON.stringify({ text, style, voice }),
  });
  if (!r.ok) throw new Error(`lab-tts ${r.status}`);
  const blob = await r.blob();
  if (!blob.size) throw new Error('empty audio');
  return blob;
}
