// "Tek beyin" — birleşik öğrenci modeli. Dağınık kayıtları (SRS kartları, akıllı pratik, Artikel-Trainer,
// Hata Defteri, öğrenme kanıtı, Sprechen beceri modeli) TEK bir bilgi haritasında birleştirir:
// her kelime / ders konusu / konuşma becerisi için "ne kadar biliyor, en son ne zaman, nerede hata yaptı".
// Saf ve salt-okunur: hiçbir kaydı değiştirmez, göç (migration) gerektirmez; aynı veri → aynı model.
import type { Course } from '@/types/content';
import type { SrsCard } from '@/types/progress';
import type { ArticleStore } from '../articles';
import { vocabCardId } from '../cards';
import { evidenceFor, summarize, type EvidenceStore, type MasteryStatus } from '../evidence';
import type { LearnerModel as LabModel, SkillId } from '../labModel';
import type { MistakeStore } from '../mistakes';
import type { PracticeStore } from '../smartPractice';

export type NodeKind = 'word' | 'lesson' | 'skill';
/** Bir bilginin hangi kayıttan geldiği (birden çok olabilir). */
export type Signal = 'srs' | 'practice' | 'article' | 'mistake' | 'evidence' | 'lab' | 'game';

export interface KnowledgeNode {
  id: string;
  kind: NodeKind;
  /** Kelime: Almanca (artikelsiz anahtar değil, görünen biçim); ders: başlık; beceri: kimlik. */
  label: string;
  tr?: string;
  moduleId?: string;
  lessonId?: string;
  /** Kelime: ders içeriğindeki kelime kimlikleri (`v:<moduleId>:<slug>`; aynı kelime birden çok modülde olabilir). */
  refs?: string[];
  /** 0–1: ne kadar oturmuş. */
  strength: number;
  /** 0–1: bu tahmine ne kadar güveniliyor (kaç kaynaktan, kaç denemeden). */
  confidence: number;
  /** 0–1: yakında unutulma / tekrar gerekme riski. */
  risk: number;
  errors: number;
  lastSeen?: number;
  lastWrong?: number;
  /** En yakın tekrar zamanı (SRS / Artikel kutusu). */
  dueAt?: number;
  /** Tekrar zamanı kaynağa göre: /review yalnız SRS kartlarını, /artikel yalnız Artikel kutularını gösterir. */
  dueBy: { srs?: number; article?: number };
  signals: Signal[];
  /** Ders düğümü: kanıt durumu. */
  status?: MasteryStatus;
}

export interface BrainInput {
  now: number;
  course?: Course;
  cards?: SrsCard[];
  practice?: PracticeStore;
  articles?: ArticleStore;
  mistakes?: MistakeStore;
  evidence?: EvidenceStore;
  lab?: LabModel;
}

export interface Brain {
  builtAt: number;
  nodes: Map<string, KnowledgeNode>;
  /** İçerik kelime kimliği → kelime düğümü kimliği. */
  byRef: Map<string, string>;
}

const DAY = 86_400_000;
const clamp = (n: number) => Math.max(0, Math.min(1, n));

/** Kelime kartı mı: ders/şarkı kelimeleri `v:` / `vocab_`; `f:` gramer kartları, `fx:`/`rp:`/speak cümleleri kelime değildir. */
export function isVocabCard(c: Pick<SrsCard, 'id'>): boolean {
  const raw = c.id.includes('::') ? c.id.slice(c.id.indexOf('::') + 2) : c.id;
  return raw.startsWith('v:') || raw.startsWith('vocab_');
}

/** Aynı kelime her kayıtta biraz farklı yazılır ("der Bahnhof", "Bahnhof", "Bahnhof, -¨e"): tek anahtar. */
export function wordKey(de: string): string {
  const base = de
    .split(/[,(;/]/)[0]
    .trim()
    .replace(/^(der|die|das|ein|eine|einen)\s+/i, '')
    .toLocaleLowerCase('de-DE')
    .replace(/\s+/g, ' ');
  return `w:${base}`;
}

interface Acc {
  node: KnowledgeNode;
  /** Kaynak başına güç tahminleri (ortalama alınır). */
  votes: number[];
  attempts: number;
}

function acc(map: Map<string, Acc>, id: string, init: () => KnowledgeNode): Acc {
  let a = map.get(id);
  if (!a) {
    a = { node: init(), votes: [], attempts: 0 };
    map.set(id, a);
  }
  return a;
}

const addSignal = (n: KnowledgeNode, s: Signal) => {
  if (!n.signals.includes(s)) n.signals.push(s);
};
const seen = (n: KnowledgeNode, at: number | undefined) => {
  if (at && at > 0 && (n.lastSeen === undefined || at > n.lastSeen)) n.lastSeen = at;
};
const wrongAt = (n: KnowledgeNode, at: number | undefined) => {
  if (at && at > 0 && (n.lastWrong === undefined || at > n.lastWrong)) n.lastWrong = at;
};
const due = (n: KnowledgeNode, at: number) => {
  if (n.dueAt === undefined || at < n.dueAt) n.dueAt = at;
};

const STATUS_STRENGTH: Record<MasteryStatus, number> = {
  'not-assessed': 0.2,
  practising: 0.35,
  provisional: 0.6,
  'review-due': 0.65,
  demonstrated: 0.9,
};

/** Tekrar zamanı yaklaşan / geçen bilgi: aralığa göre (21 günlük aralık 1 gün gecikmeyle hâlâ düşük risk). */
function dueRisk(dueAt: number, intervalDays: number, now: number): number {
  const span = Math.max(1, intervalDays) * DAY;
  if (dueAt <= now) return clamp(0.6 + (0.4 * (now - dueAt)) / span);
  return clamp(0.6 - (0.6 * (dueAt - now)) / span);
}

export function buildBrain(input: BrainInput): Brain {
  const { now } = input;
  const map = new Map<string, Acc>();
  const word = (de: string, extra: Partial<KnowledgeNode> = {}) =>
    acc(map, wordKey(de), () => ({ id: wordKey(de), kind: 'word', label: de.trim(), strength: 0, confidence: 0, risk: 0, errors: 0, dueBy: {}, signals: [], ...extra }));

  const ref = (n: KnowledgeNode, id: string) => {
    if (!id.startsWith('v:')) return;
    n.refs ??= [];
    if (!n.refs.includes(id)) n.refs.push(id);
  };
  // Ders içeriğindeki kelimeler: kimlik → görünen biçim (oyun kanıtı kimlikle gelir).
  const vocab = new Map<string, { de: string; tr: string; moduleId: string }>();
  for (const m of input.course?.modules ?? [])
    for (const l of m.lessons)
      for (const b of l.blocks)
        if (b.type === 'vocab')
          for (const it of b.items) if (it.de?.trim() && it.tr?.trim()) vocab.set(vocabCardId(m.id, it.de), { de: it.de, tr: it.tr, moduleId: m.id });

  // ——— SRS kartları (kelime kartları: v:/f: kimlikli, arka yüz Almanca) ———
  for (const c of input.cards ?? []) {
    if (!c.back?.trim() || !isVocabCard(c)) continue;
    const a = word(c.back, { tr: c.front, moduleId: c.moduleId });
    const n = a.node;
    addSignal(n, 'srs');
    ref(n, c.id.includes('::') ? c.id.slice(c.id.indexOf('::') + 2) : c.id);
    n.tr ??= c.front;
    n.moduleId ??= c.moduleId;
    a.votes.push(clamp(c.intervalDays / 21) * (c.lapses > 2 ? 0.7 : 1));
    a.attempts += c.reps;
    n.errors += c.lapses;
    n.risk = Math.max(n.risk, c.reps > 0 ? dueRisk(c.dueAt, c.intervalDays, now) : 0.3);
    due(n, c.dueAt);
    n.dueBy.srs = Math.min(n.dueBy.srs ?? Infinity, c.dueAt);
    seen(n, c.reps > 0 ? c.dueAt - c.intervalDays * DAY : undefined);
  }

  // ——— Akıllı pratik (anahtar moduleId:de) ———
  for (const [key, st] of Object.entries(input.practice ?? {})) {
    const i = key.indexOf(':');
    if (i < 0 || !st.seen) continue;
    const a = word(key.slice(i + 1), { moduleId: key.slice(0, i) });
    const n = a.node;
    addSignal(n, 'practice');
    ref(n, vocabCardId(key.slice(0, i), key.slice(i + 1)));
    const acc_ = 1 - st.wrong / Math.max(st.seen, 1);
    a.votes.push(clamp(acc_ * Math.min(1, st.seen / 4)));
    a.attempts += st.seen;
    n.errors += st.wrong;
    seen(n, st.at);
    if (st.wrong) wrongAt(n, st.at);
    // Uzun süredir görülmeyen ve hatalı kelime: unutulma riski artar.
    const idle = (now - st.at) / DAY;
    n.risk = Math.max(n.risk, clamp((1 - acc_) * 0.6 + Math.min(idle / 14, 1) * 0.3));
  }

  // ——— Artikel-Trainer (Leitner kutuları, anahtar: isim) ———
  for (const [noun, st] of Object.entries(input.articles?.items ?? {})) {
    const a = word(noun);
    const n = a.node;
    addSignal(n, 'article');
    a.votes.push(clamp(st.box / 5));
    a.attempts += st.right + st.wrong;
    n.errors += st.wrong;
    due(n, st.dueAt);
    n.dueBy.article = st.dueAt;
    n.risk = Math.max(n.risk, dueRisk(st.dueAt, [0, 1, 2, 4, 8, 16][st.box] ?? 1, now));
  }

  // ——— Oyunlar (öğrenme kanıtı, kaynak 'game'; activityId game:<tür>:<kelime kimliği | küçük harf kelime>) ———
  // Oyun cevabı tanıma/hatırlama ipucudur, ustalık değil: oyu ders kayıtlarından biraz hafif sayılır.
  const knownRef = new Map<string, string>();
  for (const a of map.values()) for (const r of a.node.refs ?? []) knownRef.set(r, a.node.id);
  const games = new Map<string, { de: string; moduleId?: string; seen: number; wrong: number; at: number; wrongAt?: number }>();
  for (const e of input.evidence?.items ?? []) {
    if (e.source !== 'game' || e.correct === undefined) continue;
    const m = /^game:[a-z]+:(.+)$/.exec(e.activityId);
    if (!m) continue;
    const key = m[1];
    const fromRef = key.startsWith('v:') ? vocab.get(key) : undefined;
    const existing = key.startsWith('v:') ? knownRef.get(key) : undefined;
    const id = fromRef ? wordKey(fromRef.de) : existing ?? (key.startsWith('v:') ? undefined : wordKey(key));
    if (!id) continue;
    const g = games.get(id) ?? { de: fromRef?.de ?? map.get(id)?.node.label ?? key, moduleId: fromRef?.moduleId ?? e.ref, seen: 0, wrong: 0, at: 0 };
    g.seen += 1;
    if (!e.correct) {
      g.wrong += 1;
      g.wrongAt = Math.max(g.wrongAt ?? 0, e.at);
    }
    g.at = Math.max(g.at, e.at);
    games.set(id, g);
    if (key.startsWith('v:')) knownRef.set(key, id);
  }
  for (const [id, g] of games) {
    const a = map.get(id) ?? word(g.de, { moduleId: g.moduleId });
    const n = a.node;
    addSignal(n, 'game');
    const acc_ = 1 - g.wrong / g.seen;
    a.votes.push(clamp(acc_ * Math.min(1, g.seen / 4) * 0.8));
    a.attempts += g.seen;
    n.errors += g.wrong;
    seen(n, g.at);
    wrongAt(n, g.wrongAt);
    n.risk = Math.max(n.risk, clamp((1 - acc_) * 0.6));
  }
  for (const [key, id] of knownRef) {
    const n = map.get(id)?.node;
    if (n) ref(n, key);
  }

  // ——— Ders düğümleri: kanıt + Hata Defteri ———
  const lessonTitle = new Map<string, { title: string; moduleId: string }>();
  for (const m of input.course?.modules ?? []) for (const l of m.lessons) lessonTitle.set(l.id, { title: l.title, moduleId: m.id });
  const lesson = (id: string) => {
    const meta = lessonTitle.get(id);
    return acc(map, `l:${id}`, () => ({ id: `l:${id}`, kind: 'lesson', label: meta?.title ?? id, lessonId: id, moduleId: meta?.moduleId, strength: 0, confidence: 0, risk: 0, errors: 0, dueBy: {}, signals: [] }));
  };
  if (input.evidence) {
    const refs = new Set(input.evidence.items.map((e) => e.ref).filter((r): r is string => !!r && lessonTitle.has(r)));
    for (const ref of refs) {
      const events = evidenceFor(input.evidence, [ref]);
      const s = summarize(events, now);
      const a = lesson(ref);
      const n = a.node;
      addSignal(n, 'evidence');
      n.status = s.status;
      a.votes.push(s.assessedItems ? (STATUS_STRENGTH[s.status] + s.accuracy) / 2 : STATUS_STRENGTH[s.status]);
      a.attempts += s.assessedItems;
      n.errors += events.filter((e) => e.correct === false).length;
      seen(n, s.lastEvidenceAt);
      for (const e of events) if (e.correct === false) wrongAt(n, e.at);
      n.risk = Math.max(n.risk, s.status === 'review-due' ? 0.8 : s.status === 'provisional' ? 0.5 : s.status === 'practising' ? 0.6 : 0.2);
    }
  }
  for (const mk of input.mistakes?.items ?? []) {
    if (mk.resolvedAt || !mk.ref || !lessonTitle.has(mk.ref)) continue;
    const a = lesson(mk.ref);
    const n = a.node;
    addSignal(n, 'mistake');
    n.errors += mk.wrongCount;
    wrongAt(n, mk.lastWrongAt);
    due(n, mk.dueAt);
    if (mk.dueAt <= now) n.risk = Math.max(n.risk, 0.85);
    a.votes.push(clamp(0.3 + mk.streak * 0.2));
  }

  // ——— Sprechen beceri modeli ———
  if (input.lab) {
    for (const [id, st] of Object.entries(input.lab.skills) as [SkillId, { score: number; confidence: number; updatedAt: number }][]) {
      if (!st.updatedAt) continue;
      const a = acc(map, `s:${id}`, () => ({ id: `s:${id}`, kind: 'skill', label: id, strength: 0, confidence: 0, risk: 0, errors: 0, dueBy: {}, signals: [] }));
      addSignal(a.node, 'lab');
      a.votes.push(clamp(st.score / 100));
      a.node.confidence = st.confidence;
      seen(a.node, st.updatedAt);
      a.node.risk = clamp(1 - st.score / 100);
    }
  }

  // Kelime düğümleri ders içeriğindeki kimliklere bağlanır (yalnız öğrencinin karşılaştığı kelimeler düğüm olur).
  for (const [id, v] of vocab) {
    const n = map.get(wordKey(v.de))?.node;
    if (!n) continue;
    ref(n, id);
    n.tr ??= v.tr;
    n.moduleId ??= v.moduleId;
  }

  const nodes = new Map<string, KnowledgeNode>();
  const byRef = new Map<string, string>();
  for (const [id, a] of map) {
    const n = a.node;
    n.strength = a.votes.length ? a.votes.reduce((s, v) => s + v, 0) / a.votes.length : 0;
    if (n.kind !== 'skill') n.confidence = clamp((n.signals.length / 3) * 0.5 + Math.min(a.attempts / 10, 1) * 0.5);
    nodes.set(id, n);
    for (const r of n.refs ?? []) if (!byRef.has(r)) byRef.set(r, id);
  }
  return { builtAt: now, nodes, byRef };
}

/** Ders içeriğindeki kelime kimliğinin (`v:<moduleId>:<slug>`) bilgi düğümü. */
export const wordForRef = (b: Brain, id: string): KnowledgeNode | undefined => {
  const nid = b.byRef.get(id);
  return nid ? b.nodes.get(nid) : undefined;
};

export const nodesOf = (b: Brain, kind: NodeKind) => [...b.nodes.values()].filter((n) => n.kind === kind);

/** Unutulmak üzere olan kelimeler: risk yüksek, en riskli önce (eşitlikte daha çok hata).
 * `dueIn` verilirse yalnız o kaynakta tekrarı gelmiş olanlar (sayfanın gerçekten gösterebildikleri). */
export function atRiskWords(b: Brain, limit = 8, minRisk = 0.55, dueIn?: 'srs' | 'article'): KnowledgeNode[] {
  return nodesOf(b, 'word')
    .filter((n) => n.risk >= minRisk && (!dueIn || (n.dueBy[dueIn] ?? Infinity) <= b.builtAt))
    .sort((a, c) => c.risk - a.risk || c.errors - a.errors || a.label.localeCompare(c.label))
    .slice(0, limit);
}

/** En zayıf ders konuları: kanıtı / hatası olan derslerden, gücü en düşük olanlar. */
export function weakLessons(b: Brain, limit = 3): KnowledgeNode[] {
  return nodesOf(b, 'lesson')
    .filter((n) => n.strength < 0.75 || n.errors > 0)
    .sort((a, c) => a.strength - c.strength || c.errors - a.errors || a.id.localeCompare(c.id))
    .slice(0, limit);
}

export function weakestSkill(b: Brain): KnowledgeNode | undefined {
  return nodesOf(b, 'skill').sort((a, c) => a.strength - c.strength || a.id.localeCompare(c.id))[0];
}
