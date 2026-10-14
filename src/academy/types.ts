// IT-Techniker Akademie — shared content types (server content + client UI).
// Content lives in src/academy/content (served only by /api/academy to members, never bundled into the client).

/** Turkish helper text is optional everywhere: German is the working language. */
export interface AcademyTerm {
  id: string;
  /** German term incl. article for nouns ("der Geräte-Manager"). */
  de: string;
  tr: string;
  /** Professional example sentence (German). */
  example: string;
  exampleTr: string;
}

export interface PraxisOption {
  id: string;
  text: string;
  correct: boolean;
  /** Why this choice is right/wrong (German). */
  feedback: string;
  feedbackTr?: string;
  /** Choice could cause damage or data loss in a real company. */
  risky?: boolean;
}

export interface PraxisStep {
  id: string;
  /** Situation / output the technician sees (German). */
  situation: string;
  /** Optional console / log output shown monospace. */
  output?: string;
  question: string;
  options: PraxisOption[];
}

export interface PraxisTask {
  title: string;
  intro: string;
  introTr?: string;
  steps: PraxisStep[];
  /** Short German summary after the last step. */
  summary: string;
}

export type QuestionKind = 'choice' | 'order' | 'spot';

export interface TestQuestion {
  id: string;
  kind: QuestionKind;
  /** 1 = basic, 2 = applied, 3 = advanced decision. */
  difficulty: 1 | 2 | 3;
  /** Topic tag for mastery stats and repetition ("dns", "eventlog", …). */
  topic: string;
  prompt: string;
  /** Log/command output (spot: one entry per line → options are line indices). */
  context?: string;
  /** choice/spot: options; order: steps in the correct order (shuffled in the UI). */
  options: string[];
  /** choice/spot: index of the correct option. Unused for order. */
  answer?: number;
  explanation: string;
  explanationTr?: string;
}

export interface AcademyLesson {
  id: string;
  moduleId: string;
  title: string;
  titleTr: string;
  minutes: number;
  goals: string[];
  /** A. Verstehen: German paragraphs; tr = optional Turkish explanation (same order or fewer). */
  verstehen: { de: string[]; tr: string[] };
  /** Optional comparison table (e.g. AD DS vs. Entra ID). */
  table?: { caption: string; head: string[]; rows: string[][] };
  terms: AcademyTerm[];
  praxis: PraxisTask;
  /** D. Kundengespräch: scenario id. */
  scenarioId: string;
  /** Lab task ids that fit this lesson (Windows 365 Labor). */
  labIds: string[];
  test: TestQuestion[];
}

export interface ScenarioFact {
  id: string;
  /** Regex sources (case-insensitive, umlaut-folded input). Any match → this fact answers. */
  triggers: string[];
  answer: string;
  /** Counts toward a systematic diagnosis. */
  relevant: boolean;
  /** Only answerable after this fact was revealed (e.g. customer first has to open the browser). */
  after?: string;
  /** Answer when `after` is not yet revealed. */
  before?: string;
}

export interface ScenarioChoice {
  id: string;
  text: string;
  /** diagnosis: correct; actions: good | ok | risky */
  correct?: boolean;
  kind?: 'good' | 'ok' | 'risky';
  explanation: string;
  explanationTr?: string;
}

export interface Scenario {
  id: string;
  moduleId: string;
  title: string;
  customer: { name: string; role: string; gender: 'f' | 'm' };
  /** First customer sentence. */
  opening: string;
  facts: ScenarioFact[];
  /** Customer reply when nothing matches (rotates). */
  fallback: string[];
  /** Progressive hints (German) — shown one by one on request. */
  hints: string[];
  /** Relevant facts needed before a diagnosis counts as systematic. */
  required: string[];
  diagnoses: ScenarioChoice[];
  actions: ScenarioChoice[];
  /** Professional phrases to learn (German) with Turkish meaning. */
  phrases: { de: string; tr: string }[];
  /** Model closing sentence. */
  closing: string;
}

export interface LabRule {
  id: string;
  /** Regex source, case-insensitive. */
  pattern: string;
  ok: string;
  missing: string;
}

export interface LabTask {
  id: string;
  moduleId: string;
  title: string;
  goal: string;
  goalTr: string;
  minutes: number;
  /** Shown before the steps when the task changes system state. */
  risk?: string;
  steps: string[];
  /** What the learner pastes back (German). */
  paste: string;
  rules: LabRule[];
  /** Follow-up question answered from the learner's own output. */
  followUp?: { question: string; kind: 'ipv4-in-output' | 'number-in-output' | 'free'; hint: string };
  explanation: string;
}

export interface AcademyModule {
  id: string;
  order: number;
  title: string;
  titleTr: string;
  summary: string;
  topics: string[];
  /** ready = lessons available; planned = outline only. */
  status: 'ready' | 'planned';
  lessonIds: string[];
}

export interface AcademyCatalog {
  version: number;
  modules: AcademyModule[];
  lessons: AcademyLesson[];
  scenarios: Scenario[];
  labs: LabTask[];
}
