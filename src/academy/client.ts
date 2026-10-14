// IT-Techniker Akademie — client I/O: /api/academy (Supabase bearer token) and progress sync
// (Supabase academy_progress under RLS + a local cache per user for offline use).
import { getSupabase } from '@/lib/supabase';
import { call, type AcademyError } from './access';
import { emptyProgress, parseProgress, type AcademyProgress } from './engine';
import { validateCustomer, validateFeedback, validateLabReview, type AcademyFeedback, type ChatLine, type LabReview } from './ai';
import type { AcademyCatalog, Scenario } from './types';

export { checkAccess, resetAccessCache, type AcademyAccess, type AcademyError } from './access';

let catalog: Promise<AcademyCatalog | AcademyError> | null = null;
export function loadCatalog(): Promise<AcademyCatalog | AcademyError> {
  catalog ??= call<AcademyCatalog>('catalog').then((r) => {
    if (typeof r === 'string' || !Array.isArray(r?.lessons)) {
      catalog = null;
      return typeof r === 'string' ? r : 'failed';
    }
    return r;
  });
  return catalog;
}

export function resetCatalogCache(): void {
  catalog = null;
}

// ── AI helpers (server validates too; we validate again) ────────────
export async function askCustomerAi(sc: Scenario, question: string, revealed: string[], history: ChatLine[]): Promise<{ reply: string; factIds: string[] } | AcademyError> {
  const r = await call<unknown>('customer', { scenarioId: sc.id, question, revealed, history });
  if (typeof r === 'string') return r as AcademyError;
  return validateCustomer(r, sc, revealed) ?? 'failed';
}

export async function requestAcademyFeedback(sc: Scenario, history: ChatLine[], diagnosis: string, actions: string[]): Promise<AcademyFeedback | AcademyError> {
  const r = await call<unknown>('feedback', { scenarioId: sc.id, history, diagnosis, actions });
  if (typeof r === 'string') return r as AcademyError;
  return validateFeedback(r) ?? 'failed';
}

export async function requestLabReview(labId: string, output: string, answer: string, image?: { base64: string; type: string }): Promise<LabReview | AcademyError> {
  const r = await call<unknown>('lab', { labId, output, answer, ...(image ? { imageBase64: image.base64, imageType: image.type } : {}) });
  if (typeof r === 'string') return r as AcademyError;
  return validateLabReview(r) ?? 'failed';
}

// ── Progress: cloud row (RLS) + local cache ─────────────────────────
const localKey = (uid: string) => `deutschweg:academy:${uid}`;

function readLocal(uid: string): AcademyProgress | null {
  try {
    const raw = localStorage.getItem(localKey(uid));
    return raw ? parseProgress(JSON.parse(raw)) : null;
  } catch {
    return null;
  }
}

function writeLocal(uid: string, p: AcademyProgress): void {
  try {
    localStorage.setItem(localKey(uid), JSON.stringify(p));
  } catch {
    /* storage full / private mode: cloud copy still saved */
  }
}

export async function loadAcademyProgress(uid: string): Promise<AcademyProgress> {
  const local = readLocal(uid);
  let cloud: AcademyProgress | null = null;
  try {
    const sb = await getSupabase();
    if (sb) {
      const { data, error } = await sb.from('academy_progress').select('data').eq('user_id', uid).maybeSingle();
      if (!error && data) cloud = parseProgress((data as { data: unknown }).data);
    }
  } catch {
    /* offline → local */
  }
  const best = [local, cloud].filter((p): p is AcademyProgress => !!p).sort((a, b) => b.updatedAt - a.updatedAt)[0];
  return best ?? emptyProgress();
}

export type SaveState = 'saved' | 'local' | 'saving';

export async function saveAcademyProgress(uid: string, p: AcademyProgress): Promise<SaveState> {
  writeLocal(uid, p);
  try {
    const sb = await getSupabase();
    if (!sb) return 'local';
    const { error } = await sb.from('academy_progress').upsert({ user_id: uid, data: p, updated_at: new Date(p.updatedAt || Date.now()).toISOString() });
    return error ? 'local' : 'saved';
  } catch {
    return 'local';
  }
}
