// Estate Wars API (private 2–4 participant human/bot board game, isolated from Deutsch da!).
// POST { action: 'create' | 'join' | 'state' | 'command' | 'invite' | 'react', ... }
// Game logic runs here only (src/features/estate-wars/engine); the browser never decides dice, money or ownership.
// Env (server-only): ESTATE_SERVER_SECRET, optional ESTATE_SUPABASE_URL / ESTATE_SUPABASE_PUBLISHABLE_KEY
// (default: the app's VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY). See docs/estate-wars/DEPLOYMENT.md.
import { createEstateService, cryptoRng } from '../src/features/estate-wars/server/service.js';
import { SupabaseStore, supabaseBroadcaster } from '../src/features/estate-wars/server/supabaseStore.js';
import { MSG_TR, type MsgKey } from '../src/features/estate-wars/engine/messages.js';
import { safeJson } from './_lab.js';

const errorBody = (k: MsgKey) => ({ error: MSG_TR[k], msg: { k } });

/* eslint-disable @typescript-eslint/no-explicit-any */

const MAX_BODY = 8_000;
const hits = new Map<string, { at: number; n: number }>();

/** Best-effort per-instance limit for room creation / joining. */
function limited(ip: string, now = Date.now()): boolean {
  const h = hits.get(ip);
  if (!h || now - h.at > 60_000) {
    hits.set(ip, { at: now, n: 1 });
    if (hits.size > 2000) hits.clear();
    return false;
  }
  h.n += 1;
  return h.n > 20;
}

export function estateConfig(env: NodeJS.ProcessEnv = process.env) {
  const url = (env.ESTATE_SUPABASE_URL || env.VITE_SUPABASE_URL || '').replace(/\/+$/, '');
  const key = env.ESTATE_SUPABASE_PUBLISHABLE_KEY || env.VITE_SUPABASE_ANON_KEY || '';
  const secret = env.ESTATE_SERVER_SECRET || '';
  return url && key && secret.length >= 32 ? { url, key, secret } : null;
}

let service: ReturnType<typeof createEstateService> | null = null;

export default async function handler(req: any, res: any): Promise<void> {
  res.setHeader('Cache-Control', 'no-store, private');
  res.setHeader('X-Robots-Tag', 'noindex');
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'method not allowed' });
    return;
  }
  const raw = typeof req.body === 'string' ? req.body : JSON.stringify(req.body ?? {});
  if (raw.length > MAX_BODY) {
    res.status(413).json(errorBody('srv.tooLarge'));
    return;
  }
  const body = typeof req.body === 'string' ? safeJson(req.body) : req.body;
  if (!body || typeof body !== 'object') {
    res.status(400).json(errorBody('srv.badRequest'));
    return;
  }
  const action = String(body.action ?? '');
  const cfg = estateConfig();
  if (!cfg) {
    res.status(503).json(errorBody('srv.notConfigured'));
    return;
  }
  if (action === 'create' || action === 'join') {
    const ip = String(req.headers?.['x-forwarded-for'] ?? '').split(',')[0].trim() || 'unknown';
    if (limited(ip)) {
      res.status(429).json(errorBody('srv.rateLimit'));
      return;
    }
  }
  service ??= createEstateService({
    store: new SupabaseStore(cfg),
    rng: cryptoRng,
    broadcast: supabaseBroadcaster(cfg),
    realtime: { url: cfg.url, key: cfg.key },
  });
  try {
    const out = await service.handle(action, body);
    res.status(out.status).json(out.body);
  } catch (e) {
    console.error('estate', action, e instanceof Error ? e.message : 'error');
    res.status(502).json(errorBody('srv.unreachable'));
  }
}

