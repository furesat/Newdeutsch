// Work Replay (SPEAKING_LAB_SPEC §5.7): "Bugün takıldım" → Gemini önerisi → kullanıcı onayı.
// Saf sözleşme: prompt + doğrulama; sunucu (api/lab-replay.ts) ve istemci ortak kullanır.
import type { ChunkFunction, ChunkRegister } from '@/content/speaking/types';

export const REPLAY_FUNCTIONS: ChunkFunction[] = [
  'gain-time',
  'explain-problem',
  'hedge-uncertainty',
  'self-correct',
  'apologize',
  'offer-solution',
  'decline-politely',
  'confirm-understanding',
  'ask-repeat',
  'summarize',
  'contrast',
  'give-reason',
  'escalate',
  'small-talk',
  'handover',
];

export interface ReplayChunk {
  situation: string;
  de: string;
  tr: string;
  en: string;
  fn: ChunkFunction | null;
  register: ChunkRegister;
  focus?: string;
}

export interface ReplayRoleplay {
  guestLineDe: string;
  guestLineTr: string;
  goalTr: string;
  modelReplyDe: string;
  modelReplyTr: string;
}

export interface ReplaySuggestion {
  summaryTr: string;
  chunks: ReplayChunk[];
  roleplay: ReplayRoleplay | null;
}

export const REPLAY_TEXT_MAX = 2000;

const s = (v: unknown, max = 400): string | null => (typeof v === 'string' && v.trim() ? v.trim().slice(0, max) : null);
/** Otel kültürü: misafire de du/ihr. Sie içeren öneri reddedilir. */
const hasSie = (t: string) => /\b(Sie|Ihnen|Ihre[nmrs]?)\b/.test(t);

export function validateReplay(raw: unknown): ReplaySuggestion | null {
  if (!raw || typeof raw !== 'object') return null;
  const r = raw as Record<string, unknown>;
  const summaryTr = s(r.summaryTr, 600);
  if (!summaryTr) return null;

  const chunks: ReplayChunk[] = Array.isArray(r.chunks)
    ? r.chunks
        .map((c) => (c && typeof c === 'object' ? (c as Record<string, unknown>) : null))
        .filter((c): c is Record<string, unknown> => !!c)
        .map((c) => {
          const de = s(c.de);
          const tr = s(c.tr);
          const en = s(c.en);
          const situation = s(c.situation);
          if (!de || !tr || !en || !situation || hasSie(de)) return null;
          const fn = REPLAY_FUNCTIONS.includes(c.fn as ChunkFunction) ? (c.fn as ChunkFunction) : null;
          const register: ChunkRegister = c.register === 'plural' || c.register === 'singular' ? c.register : 'neutral';
          const focus = s(c.focus, 300) ?? undefined;
          return { situation, de, tr, en, fn, register, ...(focus ? { focus } : {}) };
        })
        .filter((c): c is ReplayChunk => !!c)
        .slice(0, 4)
    : [];

  let roleplay: ReplayRoleplay | null = null;
  if (r.roleplay && typeof r.roleplay === 'object') {
    const p = r.roleplay as Record<string, unknown>;
    const v = {
      guestLineDe: s(p.guestLineDe),
      guestLineTr: s(p.guestLineTr),
      goalTr: s(p.goalTr),
      modelReplyDe: s(p.modelReplyDe),
      modelReplyTr: s(p.modelReplyTr),
    };
    if (Object.values(v).every(Boolean) && !hasSie(v.guestLineDe!) && !hasSie(v.modelReplyDe!)) roleplay = v as ReplayRoleplay;
  }
  if (!chunks.length && !roleplay) return null;
  return { summaryTr, chunks, roleplay };
}

export function buildReplayPrompt(text: string | null): string {
  return [
    'Du bist Deutsch-Sprechcoach für einen türkischsprachigen Rezeptionisten (B2 → C1) in einem Familienhotel in Salzburg.',
    'Er beschreibt eine Situation von heute, in der er beim Sprechen hängen geblieben ist (auf Türkisch, Deutsch oder gemischt).',
    'Erstelle daraus:',
    '1) summaryTr: 1–2 Sätze Türkisch, was passiert ist.',
    '2) chunks: 3–4 kurze, natürliche deutsche Sprechbausteine, die er in genau dieser Situation hätte sagen können.',
    '   Pro Baustein: situation (türkische Situationsbeschreibung als Aufgabe, z. B. "Misafire … söyle"), de, tr, en,',
    `   fn (eine von: ${REPLAY_FUNCTIONS.join(', ')} oder null), register ("singular" = du, "plural" = ihr, "neutral" = ohne Anrede), focus (optional: türkischer Hinweis auf eine Grammatikfalle).`,
    '3) roleplay: eine Mini-Rollenspiel-Szene: guestLineDe (was der Gast sagt), guestLineTr, goalTr (Ziel für ihn, Türkisch), modelReplyDe, modelReplyTr.',
    'Regeln:',
    '- Im Hotel duzen alle, auch Gäste: nur du/ihr, NIE Sie/Ihnen/Ihr (Höflichkeitsform).',
    '- Österreichisches Standarddeutsch ist willkommen.',
    '- Kurz und sprechbar (max. ~15 Wörter pro Baustein), Rezeptions-Ton.',
    '- Erfinde keine Hotelregeln oder Preise; bleib bei seiner Situation.',
    'Antworte NUR mit JSON: {"summaryTr": string, "chunks": [{"situation": string, "de": string, "tr": string, "en": string, "fn": string|null, "register": "singular"|"plural"|"neutral", "focus": string}], "roleplay": {"guestLineDe": string, "guestLineTr": string, "goalTr": string, "modelReplyDe": string, "modelReplyTr": string}}',
    text ? `\nSeine Beschreibung (Text):\n${text.slice(0, REPLAY_TEXT_MAX)}` : '\nSeine Beschreibung ist in der Audioaufnahme.',
  ].join('\n');
}
