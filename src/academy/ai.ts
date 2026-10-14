// IT-Techniker Akademie — AI prompts + response validation, shared by api/academy.ts and the client.
// No @/ imports (runs as native ESM on Vercel). The model never decides access or stores anything.
import type { LabTask, Scenario } from './types.js';

export interface ChatLine {
  role: 'tech' | 'customer';
  text: string;
}

const str = (x: unknown, max: number) => (typeof x === 'string' ? x.trim().slice(0, max) : '');
const strList = (x: unknown, maxItems: number, maxLen: number) =>
  Array.isArray(x) ? x.map((s) => str(s, maxLen)).filter(Boolean).slice(0, maxItems) : [];
const rating = (x: unknown) => (typeof x === 'number' && x >= 1 && x <= 4 ? Math.round(x) : 0);

export function sanitizeHistory(raw: unknown): ChatLine[] {
  if (!Array.isArray(raw)) return [];
  return raw
    .filter((l): l is { role: string; text: string } => !!l && typeof l === 'object' && typeof (l as ChatLine).text === 'string')
    .filter((l) => l.role === 'tech' || l.role === 'customer')
    .slice(-30)
    .map((l) => ({ role: l.role as ChatLine['role'], text: l.text.slice(0, 600) }));
}

// ── Customer role-play ──────────────────────────────────────────────
export function buildCustomerPrompt(sc: Scenario, revealed: string[], history: ChatLine[], question: string): string {
  const facts = sc.facts
    .map((f) => `- id=${f.id}${f.after ? ` (erst beantwortbar, wenn "${f.after}" schon bekannt ist; vorher: "${f.before ?? 'weiß ich nicht'}")` : ''}: ${f.answer}`)
    .join('\n');
  const chat = history.map((l) => `${l.role === 'tech' ? 'Techniker' : 'Kunde'}: ${l.text}`).join('\n');
  return [
    `Du spielst in einer IT-Support-Übung den Kunden "${sc.customer.name}" (${sc.customer.role}) in einem österreichischen Unternehmen.`,
    'Der Lernende ist der IT-Techniker und übt professionelles Deutsch (Ziel B2/C1).',
    `Situation: ${sc.title}. Dein erster Satz war: "${sc.opening}"`,
    'Verborgene Fakten (nur preisgeben, wenn der Techniker direkt danach fragt oder dich bittet, genau das zu prüfen):',
    facts,
    `Bereits bekannte Fakten: ${revealed.join(', ') || 'keine'}.`,
    'Regeln:',
    '- Antworte auf Deutsch, höflich, mit "Sie", wie ein Büromitarbeiter ohne IT-Wissen, 1–3 kurze Sätze.',
    '- Nutze für Fakten möglichst den Inhalt aus der Liste. Erfinde KEINE neuen technischen Fakten, Fehlercodes oder Lösungen.',
    '- Nenne nie die Diagnose und gib keine Tipps. Verrate keine Fakten, nach denen nicht gefragt wurde.',
    '- Ist die Frage unklar oder zu technisch, frage freundlich nach, was du tun oder nachsehen sollst.',
    '- Korrigiere das Deutsch des Technikers nicht.',
    '',
    'Bisheriges Gespräch:',
    chat || '(noch keins)',
    `Techniker: ${question}`,
    '',
    'Antworte nur mit JSON: {"reply": "…", "factIds": ["ids der Fakten, die du in dieser Antwort preisgibst"]}',
  ].join('\n');
}

export function validateCustomer(raw: unknown, sc: Scenario, revealed: string[]): { reply: string; factIds: string[] } | null {
  if (!raw || typeof raw !== 'object') return null;
  const r = raw as Record<string, unknown>;
  const reply = str(r.reply, 600);
  if (!reply) return null;
  const known = new Set(revealed);
  const ids: string[] = [];
  for (const id of strList(r.factIds, 4, 40)) {
    const f = sc.facts.find((x) => x.id === id);
    if (!f || ids.includes(id)) continue;
    if (f.after && !known.has(f.after) && !ids.includes(f.after)) continue;
    ids.push(id);
  }
  return { reply, factIds: ids };
}

// ── Two-part feedback: technical + language ─────────────────────────
export interface AcademyFeedback {
  technical: { rating: number; summary: string; strengths: string[]; improve: string[] };
  language: {
    rating: number;
    /** Estimate only (A2–C1), never an official level. */
    level: string;
    summary: string;
    corrections: { original: string; corrected: string; why: string; whyTr: string }[];
    professional: { simple: string; better: string }[];
  };
}

export function buildFeedbackPrompt(
  sc: Scenario,
  lines: ChatLine[],
  choice: { diagnosis: string; actions: string[] },
): string {
  const tech = lines.filter((l) => l.role === 'tech').map((l, i) => `${i + 1}. ${l.text}`).join('\n');
  const chat = lines.map((l) => `${l.role === 'tech' ? 'Techniker' : 'Kunde'}: ${l.text}`).join('\n');
  const correctDiag = sc.diagnoses.find((d) => d.correct)?.text ?? '';
  const chosenDiag = sc.diagnoses.find((d) => d.id === choice.diagnosis)?.text ?? '(keine)';
  const chosenActions = sc.actions.filter((a) => choice.actions.includes(a.id)).map((a) => `${a.text} [${a.kind}]`);
  return [
    'Du bist Ausbilder für IT-Support in Österreich und gleichzeitig Deutschlehrer (Ziel B2/C1).',
    'Der Lernende ist Türkisch-Muttersprachler und übt ein Kundengespräch als IT-Techniker.',
    `Fall: ${sc.title}. Korrekte Diagnose: ${correctDiag}`,
    `Gewählte Diagnose: ${chosenDiag}`,
    `Gewählte Maßnahmen: ${chosenActions.join('; ') || '(keine)'}`,
    `Relevante Fakten, die zu erfragen waren: ${sc.required.join(', ')}`,
    '',
    'Gespräch:',
    chat,
    '',
    'Sätze des Technikers (nur diese sprachlich bewerten):',
    tech,
    '',
    'Bewerte ZWEI Dinge unabhängig voneinander:',
    '1. technical: systematische Fehlersuche (richtige Fragen, Reihenfolge, Sicherheit, Diagnose, Maßnahmen). rating 1–4 (1 = unsystematisch/riskant, 4 = sehr professionell).',
    '2. language: Deutsch des Technikers (Grammatik, Wortschatz, Register mit "Sie", Kundenfreundlichkeit). rating 1–4 und level als grobe Schätzung (A2, B1, B2 oder C1).',
    'corrections: bis zu 5 echte Fehler aus seinen Sätzen (original wörtlich, corrected, why auf Deutsch kurz, whyTr auf Türkisch kurz). Keine erfundenen Fehler; wenn alles korrekt ist, leere Liste.',
    'professional: bis zu 4 Paare (simple = einer seiner Sätze oder eine einfache Formulierung, better = professionellere B2/C1-Variante für den IT-Support).',
    'Alle Texte außer whyTr auf Deutsch, kurz und konkret.',
    'Antworte nur mit JSON: {"technical":{"rating":1-4,"summary":"","strengths":[""],"improve":[""]},"language":{"rating":1-4,"level":"B1","summary":"","corrections":[{"original":"","corrected":"","why":"","whyTr":""}],"professional":[{"simple":"","better":""}]}}',
  ].join('\n');
}

export function validateFeedback(raw: unknown): AcademyFeedback | null {
  if (!raw || typeof raw !== 'object') return null;
  const r = raw as Record<string, Record<string, unknown> | undefined>;
  const t = r.technical ?? {};
  const l = r.language ?? {};
  const technical = { rating: rating(t.rating), summary: str(t.summary, 500), strengths: strList(t.strengths, 4, 240), improve: strList(t.improve, 4, 240) };
  const level = ['A2', 'B1', 'B2', 'C1'].includes(String(l.level)) ? String(l.level) : '';
  const corrections = (Array.isArray(l.corrections) ? l.corrections : [])
    .map((c: unknown) => {
      const o = (c ?? {}) as Record<string, unknown>;
      return { original: str(o.original, 300), corrected: str(o.corrected, 300), why: str(o.why, 300), whyTr: str(o.whyTr, 300) };
    })
    .filter((c) => c.original && c.corrected && c.original !== c.corrected)
    .slice(0, 5);
  const professional = (Array.isArray(l.professional) ? l.professional : [])
    .map((c: unknown) => {
      const o = (c ?? {}) as Record<string, unknown>;
      return { simple: str(o.simple, 300), better: str(o.better, 300) };
    })
    .filter((c) => c.simple && c.better)
    .slice(0, 4);
  const language = { rating: rating(l.rating), level, summary: str(l.summary, 500), corrections, professional };
  if (!technical.rating || !language.rating || !technical.summary) return null;
  return { technical, language };
}

// ── Windows 365 lab: explain the learner's own output ───────────────
export interface LabReview {
  ok: boolean;
  findings: string[];
  explanation: string;
  explanationTr: string;
  next: string;
}

export const LAB_OUTPUT_MAX = 8000;

export function buildLabPrompt(lab: LabTask, output: string, answer: string, hasImage: boolean): string {
  return [
    'Du bist IT-Ausbilder. Ein Lernender hat auf seinem eigenen Windows-365-Cloud-PC eine Übung gemacht.',
    `Aufgabe: ${lab.title} – ${lab.goal}`,
    `Schritte: ${lab.steps.join(' | ')}`,
    lab.followUp ? `Zusatzfrage: ${lab.followUp.question}\nAntwort des Lernenden: ${answer || '(keine)'}` : '',
    hasImage ? 'Zusätzlich liegt ein Screenshot bei.' : '',
    'Eingefügte Ausgabe:',
    '"""',
    output,
    '"""',
    'Prüfe, ob die Ausgabe zur Aufgabe passt und ob die Antwort stimmt. Erkläre auffällige Werte (z. B. Adressen, Status, IDs) für einen angehenden IT-Techniker.',
    'Erfinde nichts, was nicht in der Ausgabe steht. Wenn etwas fehlt, sag genau, was. Keine riskanten Befehle empfehlen; falls eine Änderung nötig wäre, auf Risiken hinweisen.',
    'Antworte nur mit JSON: {"ok": true/false, "findings": ["kurze Beobachtungen auf Deutsch"], "explanation": "Deutsch, max. 5 Sätze", "explanationTr": "Türkçe kısa özet", "next": "ein sinnvoller nächster Lernschritt auf Deutsch"}',
  ]
    .filter(Boolean)
    .join('\n');
}

export function validateLabReview(raw: unknown): LabReview | null {
  if (!raw || typeof raw !== 'object') return null;
  const r = raw as Record<string, unknown>;
  const explanation = str(r.explanation, 1200);
  if (!explanation || typeof r.ok !== 'boolean') return null;
  return { ok: r.ok, findings: strList(r.findings, 6, 300), explanation, explanationTr: str(r.explanationTr, 800), next: str(r.next, 300) };
}

export const IMAGE_TYPES = /^image\/(png|jpeg|webp)$/;
export const MAX_IMAGE_B64 = 4_000_000;
