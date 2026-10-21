// AI geri bildirim sözleşmesi (SPEAKING_LAB_SPEC §6): prompt + yanıt doğrulama.
// Hem sunucu (api/lab-feedback.ts) hem istemci kullanır; saf TypeScript, bağımlılık yok.

export const ERROR_TAGS = [
  'verb-final-subclause',
  'verb-second',
  'separable-verb',
  'case-dative',
  'case-accusative',
  'preposition-case',
  'article-gender',
  'adjective-ending',
  'plural',
  'tense-perfect-aux',
  'konjunktiv-politeness',
  'word-choice',
  'collocation',
  'missing-connector',
  'pronunciation-intelligibility',
] as const;
export type ErrorTag = (typeof ERROR_TAGS)[number];

export const ERROR_TAG_LABELS: Record<ErrorTag, string> = {
  'verb-final-subclause': 'Yan cümlede fiil sonda',
  'verb-second': 'Fiil ikinci sırada',
  'separable-verb': 'Ayrılabilir fiil',
  'case-dative': 'Dativ',
  'case-accusative': 'Akkusativ',
  'preposition-case': 'Edat + hâl',
  'article-gender': 'Artikel / cinsiyet',
  'adjective-ending': 'Sıfat eki',
  plural: 'Çoğul',
  'tense-perfect-aux': 'Perfekt yardımcı fiili',
  'konjunktiv-politeness': 'Kibarlık (Konjunktiv II)',
  'word-choice': 'Kelime seçimi',
  collocation: 'Kalıp / eşdizim',
  'missing-connector': 'Bağlaç eksik',
  'pronunciation-intelligibility': 'Anlaşılırlık',
};

export type FeedbackTaskKind = 'explain' | 'shadow' | 'live';
export type LessonLevel = 'A1' | 'A2' | 'B1';
export const LESSON_LEVELS: LessonLevel[] = ['A1', 'A2', 'B1'];

export interface FeedbackTask {
  kind: FeedbackTaskKind;
  /** c1 = C1 course (register from the task); a2 = Goethe A2 practice exam (A2 level, du/Sie as the task says);
   *  lesson = A1/A2/B1 lesson writing task, judged at `level`. */
  context?: 'c1' | 'a2' | 'lesson';
  /** Only with context 'lesson'. */
  level?: LessonLevel;
  title: string;
  /** Anlatılması beklenen noktalar (TR). */
  points: string[];
  /** Shadow için model metin (DE). */
  modelText?: string;
}

export interface FeedbackError {
  excerpt: string;
  correction: string;
  tag: ErrorTag;
  severity: 'critical' | 'minor';
  /** Türkçe ipucu — doğru biçimi söylemeden. */
  hintTr: string;
  /** Öğrenciyi kendi düzeltmesine yönelten Almanca soru. */
  promptDe: string;
}

export interface LabFeedback {
  transcript: string;
  mainError: FeedbackError | null;
  secondary: { excerpt: string; correction: string; tag: ErrorTag }[];
  naturalAlternative: { de: string; tr: string } | null;
  coveredPoints: number[];
  confident: boolean;
}

const MAX = 600;
const str = (v: unknown, max = MAX): string | null =>
  typeof v === 'string' && v.trim() ? v.trim().slice(0, max) : null;
const tagOf = (v: unknown): ErrorTag => (ERROR_TAGS as readonly string[]).includes(v as string) ? (v as ErrorTag) : 'word-choice';

/** Modelden gelen JSON'u güvenle doğrular; biçim bozuksa null (sınırda doğrulama). */
export function validateFeedback(raw: unknown, pointCount: number): LabFeedback | null {
  if (!raw || typeof raw !== 'object') return null;
  const r = raw as Record<string, unknown>;
  const transcript = typeof r.transcript === 'string' ? r.transcript.trim().slice(0, 4000) : null;
  if (transcript === null) return null;

  let mainError: FeedbackError | null = null;
  if (r.mainError && typeof r.mainError === 'object') {
    const e = r.mainError as Record<string, unknown>;
    const excerpt = str(e.excerpt);
    const correction = str(e.correction);
    if (excerpt && correction && excerpt !== correction) {
      mainError = {
        excerpt,
        correction,
        tag: tagOf(e.tag),
        severity: e.severity === 'critical' ? 'critical' : 'minor',
        hintTr: str(e.hintTr) ?? 'Bu kısmı bir kez daha kurmayı dene.',
        promptDe: str(e.promptDe) ?? 'Kannst du den letzten Teil noch einmal formulieren?',
      };
    }
  }

  const secondary = Array.isArray(r.secondary)
    ? r.secondary
        .map((x) => (x && typeof x === 'object' ? (x as Record<string, unknown>) : null))
        .filter((x): x is Record<string, unknown> => !!x)
        .map((x) => ({ excerpt: str(x.excerpt), correction: str(x.correction), tag: tagOf(x.tag) }))
        .filter((x): x is { excerpt: string; correction: string; tag: ErrorTag } => !!x.excerpt && !!x.correction)
        .slice(0, 2)
    : [];

  let naturalAlternative: LabFeedback['naturalAlternative'] = null;
  if (r.naturalAlternative && typeof r.naturalAlternative === 'object') {
    const n = r.naturalAlternative as Record<string, unknown>;
    const de = str(n.de);
    const tr = str(n.tr);
    if (de && tr) naturalAlternative = { de, tr };
  }

  const coveredPoints = Array.isArray(r.coveredPoints)
    ? [...new Set(r.coveredPoints.filter((i): i is number => Number.isInteger(i) && i >= 0 && i < pointCount))]
    : [];

  // Uncertain AI output must not become a confident correction or an SRS card.
  const confident = r.confident === true;
  return { transcript, mainError: confident ? mainError : null, secondary: confident ? secondary : [], naturalAlternative, coveredPoints, confident };
}

/** Gemini'ye giden talimat: akış önce, tek ana hata, önce öğrencinin kendi düzeltmesi. */
export function buildFeedbackPrompt(task: FeedbackTask, transcript?: string): string {
  const points = task.points.map((p, i) => `${i}: ${p}`).join('\n');
  const lv = task.context === 'lesson' ? task.level ?? 'A1' : null;
  const written = task.context === 'c1' || task.context === 'a2' || task.context === 'lesson';
  return [
    lv
      ? `Du bist ein ruhiger Deutschcoach für eine türkischsprachige Person auf Niveau ${lv}. Beurteile auf Niveau ${lv}: Verständlichkeit, Erfüllung der Aufgabe und grundlegende Grammatik. Erwarte keine Sprache über ${lv}. Übungsbeispiele sind keine realen Fakten.`
      : task.context === 'a2'
      ? 'Du bist ein ruhiger Deutschcoach für eine türkischsprachige Person, die sich auf das Goethe-Zertifikat A2 vorbereitet. Beurteile auf A2-Niveau: Verständlichkeit, Erfüllung der Aufgabe und grundlegende Grammatik. Erwarte keine Sprache über A2. Übungsbeispiele sind keine realen Fakten.'
      : task.context === 'c1' ? 'Du bist ein ruhiger Deutschcoach auf Niveau C1. Beurteile Präzision, Register, Kohärenz und die gestellte Aufgabe. Übungsbeispiele sind keine realen Hotelregeln.' : 'Du bist ein erfahrener, ruhiger Deutsch-Sprechcoach für einen türkischsprachigen Rezeptionisten (Niveau B2 → C1) in einem Familienhotel in Salzburg, Österreich.',
    transcript && written
      ? 'Du bekommst eine schriftliche Antwort oder ein Transkript. Bewerte nur diese Antwort. Gib sie unverändert zurück. Bewerte keine Aussprache ohne Audio. Aufgabe:'
      : transcript
      ? 'Du bekommst das automatische Transkript eines Live-Rollenspiels (REZEPTIONIST = er, PARTNER = KI). Bewerte NUR seine Beiträge. Aufgabe:'
      : 'Du bekommst eine Audioaufnahme seiner freien Rede. Aufgabe:',
    transcript
      ? '1) transcript: gib seine Beiträge unverändert zurück (ohne Glättung).'
      : '1) Transkribiere WÖRTLICH (verbatim): Füllwörter (äh, ähm, also), Wiederholungen, Abbrüche und Selbstkorrekturen bleiben erhalten. Nichts glätten.',
    '2) Wähle höchstens EINEN belegbaren Fehler, der Verständlichkeit oder das Gesprächsziel beeinträchtigt (mainError). Wenn keiner vorliegt, mainError=null. secondary=[]; keine Fehlerliste.',
    'Regeln:',
    task.context === 'a2' || lv ? '- Die Aufgabe nennt die Anrede (du oder Sie). Korrigiere die Anrede nur, wenn sie nicht zur Aufgabe passt.' : task.context === 'c1' ? '- Der Aufgaben-Kontext bestimmt das Register: formelle E-Mail = Sie, vereinbartes Du im Hotel = du/ihr. Ändere die Anrede nur bei einem belegbaren Kontextfehler.' : '- Im Hotel duzen alle, auch Gäste (du/ihr). Korrigiere NIE du/ihr zu Sie.',
    '- Österreichische Varianten (Jänner, heuer, Grüß Gott, Paradeiser, Semmel …) sind KEINE Fehler.',
    '- Füllwörter und Pausen sind keine Fehler.',
    '- Ein Akzent ist kein Fehler. Bewerte Aussprache nur anhand hörbaren Audios, niemals aus einem Transkript. Keine Aussagen über Persönlichkeit, Intelligenz oder psychische Gesundheit.',
    '- Wenn du dir nicht sicher bist, setze mainError auf null und confident auf false. Erfinde keine Fehler.',
    '- Erfinde keine Hotelregeln, Preise oder Fakten.',
    '- hintTr: kurzer türkischer Hinweis (max. 1 Satz), der die Regel nennt, aber die richtige Form NICHT verrät.',
    '- promptDe: kurze deutsche Aufforderung zur Selbstkorrektur, z. B. „Kannst du den letzten Teil noch einmal formulieren?"',
    lv ? `- naturalAlternative: EINE einfache, korrekte ${lv}-Formulierung eines Satzes aus der Antwort, passend zur Aufgabe, mit türkischer Übersetzung. Keine Punktzahl.` : task.context === 'a2' ? '- naturalAlternative: EINE einfache, korrekte A2-Formulierung eines Satzes aus der Antwort, passend zur Aufgabe, mit türkischer Übersetzung. Keine Punktzahl und kein Prüfungsergebnis.' : task.context === 'c1' ? '- naturalAlternative: EINE präzise C1-Stilalternative im Register der Aufgabe mit türkischer Übersetzung. Stilalternative ist kein Fehler. Kein CEFR-Zertifikat und keine erfundenen Punktzahlen.' : '- naturalAlternative: EINE mögliche Formulierung eines Satzes aus der Rede, passend zur Situation (du/ihr), mit türkischer Übersetzung. Eine Stilalternative ist keine Fehlerkorrektur.',
    `- coveredPoints: Indizes der inhaltlichen Punkte, die tatsächlich erwähnt wurden.`,
    '',
    `Aufgabe (${task.kind === 'shadow' ? 'eine gehörte Aussage mit eigenen Worten wiedergeben' : task.kind === 'live' ? 'ein alltagsnahes Live-Gespräch führen' : 'einen Sachverhalt erklären'}): ${task.title}`,
    transcript ? `Transkript:\n${transcript.slice(0, 6000)}` : '',
    task.modelText ? `Originaltext, den er gehört hat: ${task.modelText}` : '',
    `Inhaltliche Punkte (Index: Punkt):\n${points}`,
    '',
    'Antworte NUR mit JSON in genau dieser Form:',
    '{"transcript": string, "mainError": {"excerpt": string, "correction": string, "tag": string, "severity": "critical"|"minor", "hintTr": string, "promptDe": string} | null, "secondary": [{"excerpt": string, "correction": string, "tag": string}], "naturalAlternative": {"de": string, "tr": string} | null, "coveredPoints": number[], "confident": boolean}',
    `Erlaubte tag-Werte: ${ERROR_TAGS.join(', ')}`,
  ]
    .filter(Boolean)
    .join('\n');
}

