// İstemci: Speaking Lab AI uç noktaları. Anahtar istemcide yok; erişim HttpOnly çerezle.
import { validateFeedback, type FeedbackTask, type LabFeedback } from './labFeedback';

export interface AccessStatus {
  configured: boolean;
  aiConfigured: boolean;
  authorized: boolean;
}

export type AiError = 'unauthorized' | 'not-configured' | 'quota' | 'too-large' | 'offline' | 'failed';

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
    return { configured: !!j.configured, aiConfigured: !!j.aiConfigured, authorized: !!j.authorized };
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
    if (r.ok) return 'ok';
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

export async function requestFeedback(blob: Blob, task: FeedbackTask): Promise<LabFeedback | AiError> {
  let r: Response;
  try {
    r = await fetch('/api/lab-feedback', {
      method: 'POST',
      credentials: 'same-origin',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ audioBase64: await blobToBase64(blob), mimeType: blob.type || 'audio/webm', task }),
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
    return validateFeedback(await r.json(), task.points.length) ?? 'failed';
  } catch {
    return 'failed';
  }
}
