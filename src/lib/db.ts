import { normalizePracticeStore, type PracticeStore } from './smartPractice';
import Dexie, { type Table } from 'dexie';
import { normalizeMistakeStore, type MistakeStore } from './mistakes';
import { normalizeEvidenceStore, type EvidenceStore } from './evidence';
import { normalizeOutputStore, type OutputStore } from './outputs';
import { normalizePlacement, type PlacementResult } from './placement';
import { normalizeArticleStore, type ArticleStore } from './articles';
import type { SrsCard, Progress, Settings, ProfileLearningSettings, Profile } from '@/types/progress';
import type { HumanVoice, LabAttempt, LabRecording } from '@/types/lab';
import { normalizeLearnerModel, type LearnerModel } from './labModel';
import { backfillJourney, normalizeJourney } from './journey';
import { reportLearning } from './brain/events';
import type { JourneyProfile } from '@/types/journey';
import { defaultProgress, defaultSettings, defaultProfileLearningSettings, DEFAULT_PROFILE_ID } from '@/types/progress';

interface KV {
  key: string;
  value: unknown;
}

export class DeutschWegDB extends Dexie {
  cards!: Table<SrsCard, string>;
  kv!: Table<KV, string>;
  attempts!: Table<LabAttempt, string>;
  recordings!: Table<LabRecording, string>;
  voices!: Table<HumanVoice, string>;

  constructor() {
    super('deutschweg-a1');
    this.version(1).stores({
      cards: 'id, dueAt, moduleId',
      kv: 'key',
    });
    // v2: çoklu profil. Kartlara profileId eklenir, eski kayıtlar varsayılan
    // profile taşınır ve eski tekil "progress" anahtarı namespace'lenir.
    this.version(2)
      .stores({
        cards: 'id, dueAt, moduleId, profileId',
        kv: 'key',
      })
      .upgrade(async (tx) => {
        const cards = (await tx.table('cards').toArray()) as SrsCard[];
        if (cards.some((c) => !c.profileId)) {
          // Birincil anahtar değiştiği için sil + yeniden yaz.
          await tx.table('cards').clear();
          await tx.table('cards').bulkPut(
            cards.map((c) => ({
              ...c,
              profileId: c.profileId ?? DEFAULT_PROFILE_ID,
              id: c.id.includes('::') ? c.id : `${DEFAULT_PROFILE_ID}::${c.id}`,
            })),
          );
        }
        const legacy = await tx.table('kv').get('progress');
        if (legacy) {
          const target = await tx.table('kv').get(progressKey(DEFAULT_PROFILE_ID));
          if (!target) {
            await tx.table('kv').put({ key: progressKey(DEFAULT_PROFILE_ID), value: legacy.value });
          }
        }
      });
    // v3: [profileId+dueAt] bileşik indeks — getDueCards/countDue tamamen
    // indeks düzeyinde çalışır, JS-taraflı filtre veya tüm profil kartlarını
    // belleğe çekme gerekmez.
    this.version(3).stores({
      cards: 'id, dueAt, moduleId, profileId, [profileId+dueAt]',
      kv: 'key',
    });
    // v4: Speaking Lab denemeleri (yalnızca tablo ekler; veri taşıma yok).
    this.version(4).stores({
      cards: 'id, dueAt, moduleId, profileId, [profileId+dueAt]',
      kv: 'key',
      attempts: 'id, profileId, startedAt, [profileId+startedAt]',
    });
    // v5: Speaking Lab ses kayıtları (yalnızca cihazda; yedeğe/buluta girmez).
    this.version(5).stores({
      cards: 'id, dueAt, moduleId, profileId, [profileId+dueAt]',
      kv: 'key',
      attempts: 'id, profileId, startedAt, [profileId+startedAt]',
      recordings: 'id, profileId, createdAt, taskId',
    });
    // v6: Konuşmacı kulağı gerçek sesleri (yalnızca cihazda; yedeğe/buluta girmez, otomatik silinmez).
    this.version(6).stores({
      cards: 'id, dueAt, moduleId, profileId, [profileId+dueAt]',
      kv: 'key',
      attempts: 'id, profileId, startedAt, [profileId+startedAt]',
      recordings: 'id, profileId, createdAt, taskId',
      voices: 'id, profileId, lineId, createdAt, [profileId+lineId]',
    });
  }
}

export const db = new DeutschWegDB();

// ── Active profile (single source of truth for namespacing) ───────────
let activeProfileId = DEFAULT_PROFILE_ID;

export function setActiveProfileId(id: string): void {
  activeProfileId = id || DEFAULT_PROFILE_ID;
}
export function getActiveProfileId(): string {
  return activeProfileId;
}

function progressKey(id: string): string {
  return `progress:${id}`;
}

function profileSettingsKey(id: string): string {
  return `profileSettings:${id}`;
}

export function pickProfileLearningSettings(settings: Pick<Settings, 'favorites' | 'savedWords' | 'level' | 'courseLang' | 'team'>): ProfileLearningSettings {
  return {
    favorites: [...(settings.favorites ?? [])],
    savedWords: [...(settings.savedWords ?? [])],
    level: settings.level ?? defaultProfileLearningSettings.level,
    courseLang: settings.courseLang ?? 'tr',
    team: settings.team,
  };
}

// ── KV helpers for progress (per-profile) + settings (global) ─────────
export async function loadProgress(profileId: string = activeProfileId): Promise<Progress> {
  const row = await db.kv.get(progressKey(profileId));
  return { ...defaultProgress, ...((row?.value as Partial<Progress>) ?? {}) };
}

export async function saveProgress(p: Progress, profileId: string = activeProfileId): Promise<void> {
  await db.kv.put({ key: progressKey(profileId), value: p });
}

export async function loadSettings(): Promise<Settings> {
  const row = await db.kv.get('settings');
  const merged = { ...defaultSettings, ...((row?.value as Partial<Settings>) ?? {}) };
  // Hiç profil yoksa (eski kurulum) varsayılanları geri koy.
  if (!merged.profiles?.length) merged.profiles = defaultSettings.profiles;
  if (!merged.profiles.some((pr) => pr.id === merged.activeProfileId)) {
    merged.activeProfileId = merged.profiles[0].id;
  }
  return merged;
}

export async function saveSettings(s: Settings): Promise<void> {
  await db.kv.put({ key: 'settings', value: s });
}

export async function loadProfileLearningSettings(profileId: string = activeProfileId): Promise<ProfileLearningSettings> {
  const row = await db.kv.get(profileSettingsKey(profileId));
  return {
    ...defaultProfileLearningSettings,
    ...((row?.value as Partial<ProfileLearningSettings>) ?? {}),
  };
}

export async function saveProfileLearningSettings(
  learning: ProfileLearningSettings,
  profileId: string = activeProfileId,
): Promise<void> {
  await db.kv.put({ key: profileSettingsKey(profileId), value: learning });
}

// Local "last changed" timestamp used by cloud sync for last-write-wins.
export async function getLocalUpdatedAt(): Promise<number> {
  const row = await db.kv.get('localUpdatedAt');
  return (row?.value as number) ?? 0;
}
export async function setLocalUpdatedAt(ms: number): Promise<void> {
  await db.kv.put({ key: 'localUpdatedAt', value: ms });
}

// ── SRS card helpers (scoped to the active profile) ───────────────────

export async function upsertCards(cards: SrsCard[]): Promise<void> {
  if (!cards.length) return;
  await db.transaction('rw', db.cards, async () => {
    for (const c of cards) {
      // Ham kart id'sini her zaman prefix'ten ayır; sonra cardProfileId'den
      // yeniden üret. c.id'nin mevcut prefix'i c.profileId'den farklı olsa bile
      // id alanı ile profileId alanı her zaman birebir uyumlu olur.
      const sep = c.id.indexOf('::');
      const rawId = sep === -1 ? c.id : c.id.slice(sep + 2);
      const cardProfileId = c.profileId ?? (sep === -1 ? activeProfileId : c.id.slice(0, sep));
      const id = `${cardProfileId}::${rawId}`;
      const existing = await db.cards.get(id);
      if (!existing) {
        await db.cards.put({ ...c, id, profileId: cardProfileId });
      }
    }
  });
  const sep0 = cards[0].id.indexOf('::');
  reportLearning('srs', cards[0].profileId ?? (sep0 === -1 ? activeProfileId : cards[0].id.slice(0, sep0)));
}

export async function getDueCards(now: number = Date.now(), limit = 40): Promise<SrsCard[]> {
  // [profileId+dueAt] bileşik indeksini kullanarak tamamen indeks düzeyinde sorgula;
  // JS taraflı filtre veya tüm profil kartlarını belleğe çekme gerekmez.
  const mine = await db.cards
    .where('[profileId+dueAt]')
    .between([activeProfileId, 0], [activeProfileId, now], true, true)
    .toArray();
  mine.sort((a, b) => a.dueAt - b.dueAt);
  return mine.slice(0, limit);
}

export async function countDue(now: number = Date.now()): Promise<number> {
  return db.cards
    .where('[profileId+dueAt]')
    .between([activeProfileId, 0], [activeProfileId, now], true, true)
    .count();
}

/** Aktif profilin belirli bir modüle ait kartları (ör. Sprechtrainer "speak"). */
export async function getCardsForModule(moduleId: string): Promise<SrsCard[]> {
  return db.cards.where('profileId').equals(activeProfileId).filter((c) => c.moduleId === moduleId).toArray();
}

export async function deleteProfileData(profileId: string): Promise<void> {
  await Promise.all([
    db.kv.delete(`progress:${profileId}`),
    db.kv.delete(profileSettingsKey(profileId)),
    db.cards.where('profileId').equals(profileId).delete(),
    db.attempts.where('profileId').equals(profileId).delete(),
    db.kv.delete(`lab:${profileId}`),
    db.recordings.where('profileId').equals(profileId).delete(),
    db.voices.where('profileId').equals(profileId).delete(),
    db.kv.delete(`replay:${profileId}`),
    db.kv.delete(`mistakes:${profileId}`),
    db.kv.delete(`articles:${profileId}`),
    db.kv.delete(`practice:${profileId}`),
    db.kv.delete(`journey:${profileId}`),
    db.kv.delete(`wortschatz:${profileId}`),
    db.kv.delete(`evidence:${profileId}`),
    db.kv.delete(`outputs:${profileId}`),
    db.kv.delete(`placement:${profileId}`),
  ]);
}

export async function countAllCards(): Promise<number> {
  return db.cards.where('profileId').equals(activeProfileId).count();
}

export async function updateCard(card: SrsCard): Promise<void> {
  await db.cards.put(card);
  reportLearning('srs', card.profileId ?? activeProfileId);
}

// ── Speaking Lab denemeleri (aktif profil kapsamlı) ─────────────────

export async function addAttempt(a: Omit<LabAttempt, 'profileId'>): Promise<void> {
  await db.attempts.put({ ...a, profileId: activeProfileId });
  reportLearning('lab', activeProfileId);
}

export async function getAttemptsSince(since: number): Promise<LabAttempt[]> {
  return db.attempts
    .where('[profileId+startedAt]')
    .between([activeProfileId, since], [activeProfileId, Number.MAX_SAFE_INTEGER], true, true)
    .toArray();
}

// ── Ses kayıtları: 30 gün / toplam 200 MB sınırı (SPEAKING_LAB_SPEC §9) ──
export const RECORDING_MAX_AGE_MS = 30 * 86_400_000;
export const RECORDING_MAX_TOTAL_BYTES = 200 * 1024 * 1024;

export async function addRecording(r: Omit<LabRecording, 'profileId'>): Promise<void> {
  await db.recordings.put({ ...r, profileId: activeProfileId });
  await pruneRecordings();
}

/** Eski kayıtları siler: 30 günden eski olanlar, sonra toplam boyut sınırı aşılırsa en eskiden. */
// ── Konuşmacı kulağı gerçek sesleri ──────────────────────────────────
export const MAX_VOICES = 300;

export async function addVoice(v: Omit<HumanVoice, 'profileId'>): Promise<void> {
  await db.voices.put({ ...v, profileId: activeProfileId });
  const all = await db.voices.where('profileId').equals(activeProfileId).sortBy('createdAt');
  if (all.length > MAX_VOICES) await db.voices.bulkDelete(all.slice(0, all.length - MAX_VOICES).map((x) => x.id));
}

export function listVoices(): Promise<HumanVoice[]> {
  return db.voices.where('profileId').equals(activeProfileId).reverse().sortBy('createdAt');
}

export async function voicesForLines(lineIds: string[]): Promise<Map<string, HumanVoice[]>> {
  const rows = await db.voices.where('[profileId+lineId]').anyOf(lineIds.map((id) => [activeProfileId, id])).toArray();
  const out = new Map<string, HumanVoice[]>();
  for (const r of rows) out.set(r.lineId, [...(out.get(r.lineId) ?? []), r]);
  return out;
}

export async function deleteVoice(id: string): Promise<void> {
  await db.voices.delete(id);
}

export async function deleteAllVoices(): Promise<number> {
  return db.voices.where('profileId').equals(activeProfileId).delete();
}

export async function pruneRecordings(now: number = Date.now()): Promise<number> {
  let removed = await db.recordings.where('createdAt').below(now - RECORDING_MAX_AGE_MS).delete();
  const all = await db.recordings.orderBy('createdAt').toArray();
  let total = all.reduce((a, r) => a + (r.blob?.size ?? 0), 0);
  for (const r of all) {
    if (total <= RECORDING_MAX_TOTAL_BYTES) break;
    await db.recordings.delete(r.id);
    total -= r.blob?.size ?? 0;
    removed += 1;
  }
  return removed;
}

/** Aktif profilin cihazdaki kayıt sayısı ve toplam boyutu. */
export async function getRecordingStats(): Promise<{ count: number; bytes: number }> {
  const rows = await db.recordings.where('profileId').equals(activeProfileId).toArray();
  return { count: rows.length, bytes: rows.reduce((a, r) => a + (r.blob?.size ?? 0), 0) };
}

/** Aktif profilin tüm ses kayıtlarını siler (Gizlilik: "tüm kayıtları sil"). */
export async function deleteAllRecordings(): Promise<number> {
  return db.recordings.where('profileId').equals(activeProfileId).delete();
}

/** Aktif profilde ham id'li kartı siler (ör. yanlış bulunan AI düzeltme kartı). */
export async function deleteCard(rawId: string): Promise<void> {
  await db.cards.delete(`${activeProfileId}::${rawId}`);
}

/** Aktif profilde bu ham id'li kart var mı. */
export async function hasCard(rawId: string): Promise<boolean> {
  return !!(await db.cards.get(`${activeProfileId}::${rawId}`));
}

// ── Work Replay (kv replay:<profileId>): onaylı kalıp meta + mini rol oyunları ──
export interface ReplayStore {
  /** Kart ham id'si (rp:…) → Türkçe anlam ve dikkat notu. */
  meta: Record<string, { tr: string; focus?: string }>;
  roleplays: { id: string; createdAt: number; summaryTr: string; guestLineDe: string; guestLineTr: string; goalTr: string; modelReplyDe: string; modelReplyTr: string }[];
}
const REPLAY_KEEP = 20;

function normalizeReplayStore(value: unknown): ReplayStore {
  const v = (value && typeof value === 'object' ? value : {}) as Partial<ReplayStore>;
  return {
    meta: v.meta && typeof v.meta === 'object' && !Array.isArray(v.meta) ? v.meta : {},
    roleplays: Array.isArray(v.roleplays) ? v.roleplays.slice(0, REPLAY_KEEP) : [],
  };
}

export async function loadReplayStore(profileId: string = activeProfileId): Promise<ReplayStore> {
  const row = await db.kv.get(`replay:${profileId}`);
  return normalizeReplayStore(row?.value);
}

export async function saveReplayStore(store: ReplayStore, profileId: string = activeProfileId): Promise<void> {
  await db.kv.put({ key: `replay:${profileId}`, value: { meta: store.meta, roleplays: store.roleplays.slice(0, REPLAY_KEEP) } });
}

// ── Hata Defteri (kv mistakes:<profileId>): yalnız cihazda + yerel yedekte ──
export const mistakesKey = (profileId: string = activeProfileId) => `mistakes:${profileId}`;

export async function loadMistakes(profileId: string = activeProfileId): Promise<MistakeStore> {
  const row = await db.kv.get(mistakesKey(profileId));
  return normalizeMistakeStore(row?.value);
}

/** Yükle → değiştir → kaydet (tek işlemde; eşzamanlı kayıtlar birbirini ezmez). */
export async function updateMistakes(
  fn: (store: MistakeStore) => MistakeStore,
  profileId: string = activeProfileId,
): Promise<MistakeStore> {
  return db.transaction('rw', db.kv, async () => {
    const next = fn(await loadMistakes(profileId));
    await db.kv.put({ key: mistakesKey(profileId), value: next });
    return next;
  }).then((next) => {
    reportLearning('mistake', profileId);
    return next;
  });
}

// ── Öğrenme kanıtı (kv evidence:<profileId>): cihazda + yerel yedek + hesap anlık görüntüsü ──
export const evidenceKey = (profileId: string = activeProfileId) => `evidence:${profileId}`;
export const EVIDENCE_EVENT = 'deutschweg:evidence';

export async function loadEvidence(profileId: string = activeProfileId): Promise<EvidenceStore> {
  const row = await db.kv.get(evidenceKey(profileId));
  return normalizeEvidenceStore(row?.value);
}

export async function updateEvidence(
  fn: (store: EvidenceStore) => EvidenceStore,
  profileId: string = activeProfileId,
): Promise<EvidenceStore> {
  return db.transaction('rw', db.kv, async () => {
    const next = fn(await loadEvidence(profileId));
    await db.kv.put({ key: evidenceKey(profileId), value: next });
    return next;
  }).then((next) => {
    if (typeof window !== 'undefined') window.dispatchEvent(new Event(EVIDENCE_EVENT));
    reportLearning('evidence', profileId);
    return next;
  });
}

// ── Öğrencinin metinleri (kv outputs:<profileId>): cihazda + yerel yedekte, buluta gitmez ──
export const outputsKey = (profileId: string = activeProfileId) => `outputs:${profileId}`;

export async function loadOutputs(profileId: string = activeProfileId): Promise<OutputStore> {
  const row = await db.kv.get(outputsKey(profileId));
  return normalizeOutputStore(row?.value);
}

export async function updateOutputs(fn: (store: OutputStore) => OutputStore, profileId: string = activeProfileId): Promise<OutputStore> {
  return db.transaction('rw', db.kv, async () => {
    const next = fn(await loadOutputs(profileId));
    await db.kv.put({ key: outputsKey(profileId), value: next });
    return next;
  });
}

// ── Seviye kontrolü sonucu (kv placement:<profileId>): cihazda + yerel yedekte ──
export async function loadPlacement(profileId: string = activeProfileId): Promise<PlacementResult | null> {
  const row = await db.kv.get(`placement:${profileId}`);
  return normalizePlacement(row?.value);
}

export async function savePlacement(result: PlacementResult, profileId: string = activeProfileId): Promise<void> {
  await db.kv.put({ key: `placement:${profileId}`, value: result });
}

// ── Artikel-Trainer (kv articles:<profileId>): yalnız cihazda + yerel yedekte ──
export const articlesKey = (profileId: string = activeProfileId) => `articles:${profileId}`;

export async function loadArticles(profileId: string = activeProfileId): Promise<ArticleStore> {
  const row = await db.kv.get(articlesKey(profileId));
  return normalizeArticleStore(row?.value);
}

export async function updateArticles(
  fn: (store: ArticleStore) => ArticleStore,
  profileId: string = activeProfileId,
): Promise<ArticleStore> {
  return db.transaction('rw', db.kv, async () => {
    const next = fn(await loadArticles(profileId));
    await db.kv.put({ key: articlesKey(profileId), value: next });
    return next;
  }).then((next) => {
    reportLearning('article', profileId);
    return next;
  });
}

// ── Akıllı pratik (kv practice:<profileId>): kelime başına görülme/yanlış; yalnız bu cihazda ──
export async function loadPractice(profileId: string = activeProfileId): Promise<PracticeStore> {
  const row = await db.kv.get(`practice:${profileId}`);
  return normalizePracticeStore(row?.value);
}

export async function updatePractice(
  fn: (store: PracticeStore) => PracticeStore,
  profileId: string = activeProfileId,
): Promise<PracticeStore> {
  return db.transaction('rw', db.kv, async () => {
    const next = fn(await loadPractice(profileId));
    await db.kv.put({ key: `practice:${profileId}`, value: next });
    return next;
  }).then((next) => {
    reportLearning('practice', profileId);
    return next;
  });
}

// ── Yolculuk profili (kv journey:<profileId>): ülke/amaç/sınav/meslek bağlamı; yerel + yedek, buluta gitmez ──
/** Kayıt yoksa mevcut seviye/günlük hedeften türetir (yazmaz; needsSetup: true). */
export async function loadJourney(profileId: string = activeProfileId): Promise<JourneyProfile> {
  const row = await db.kv.get(`journey:${profileId}`);
  const stored = normalizeJourney(row?.value, profileId);
  if (stored) return stored;
  const [settings, learning] = await Promise.all([loadSettings(), loadProfileLearningSettings(profileId)]);
  return backfillJourney(profileId, { level: learning.level ?? settings.level, dailyGoalMinutes: settings.dailyGoalMinutes });
}

export async function saveJourney(journey: JourneyProfile, profileId: string = activeProfileId): Promise<JourneyProfile> {
  const next = normalizeJourney({ ...journey, updatedAt: Date.now() }, profileId)!;
  await db.kv.put({ key: `journey:${profileId}`, value: next });
  return next;
}

export async function loadLabModel(profileId: string = activeProfileId): Promise<LearnerModel> {
  const row = await db.kv.get(`lab:${profileId}`);
  return normalizeLearnerModel(row?.value);
}

export async function saveLabModel(model: LearnerModel, profileId: string = activeProfileId): Promise<void> {
  await db.kv.put({ key: `lab:${profileId}`, value: model });
  reportLearning('lab', profileId);
}

/** Preserve the latest skill state and bind an async write to the initiating profile. */
export async function saveLabTransfer(transfer: LearnerModel['transfer'], profileId: string = activeProfileId): Promise<void> {
  await db.transaction('rw', db.kv, async () => {
    const model = await loadLabModel(profileId);
    await saveLabModel({ ...model, transfer }, profileId);
  });
}

// ── Backup / restore (v2: çoklu profil) ───────────────────────────────
export interface BackupBundle {
  app: 'deutschweg-a1';
  version: 1 | 2 | 3;
  exportedAt: string;
  progress?: Progress; // v1 (geriye dönük)
  progressByProfile?: Record<string, Progress>; // v2+
  profileSettingsByProfile?: Record<string, ProfileLearningSettings>; // v3
  settings: Settings;
  cards: SrsCard[];
  /** Speaking Lab (opsiyonel; eski yedeklerde yok). */
  attempts?: LabAttempt[];
  labByProfile?: Record<string, LearnerModel>;
  replayByProfile?: Record<string, ReplayStore>;
  mistakesByProfile?: Record<string, MistakeStore>;
  articlesByProfile?: Record<string, ArticleStore>;
  journeyByProfile?: Record<string, JourneyProfile>;
  evidenceByProfile?: Record<string, EvidenceStore>;
  outputsByProfile?: Record<string, OutputStore>;
}

export async function exportData(): Promise<BackupBundle> {
  const [settings, cards, progressRows, profileSettingsRows, attempts, labRows, replayRows, mistakeRows, articleRows, journeyRows, evidenceRows, outputRows] = await Promise.all([
    loadSettings(),
    db.cards.toArray(),
    db.kv.where('key').startsWith('progress:').toArray(),
    db.kv.where('key').startsWith('profileSettings:').toArray(),
    db.attempts.toArray(),
    db.kv.where('key').startsWith('lab:').toArray(),
    db.kv.where('key').startsWith('replay:').toArray(),
    db.kv.where('key').startsWith('mistakes:').toArray(),
    db.kv.where('key').startsWith('articles:').toArray(),
    db.kv.where('key').startsWith('journey:').toArray(),
    db.kv.where('key').startsWith('evidence:').toArray(),
    db.kv.where('key').startsWith('outputs:').toArray(),
  ]);
  const outputsByProfile: Record<string, OutputStore> = {};
  for (const row of outputRows) outputsByProfile[row.key.slice('outputs:'.length)] = normalizeOutputStore(row.value);
  const evidenceByProfile: Record<string, EvidenceStore> = {};
  for (const row of evidenceRows) evidenceByProfile[row.key.slice('evidence:'.length)] = normalizeEvidenceStore(row.value);
  const journeyByProfile: Record<string, JourneyProfile> = {};
  for (const row of journeyRows) {
    const id = row.key.slice('journey:'.length);
    const j = normalizeJourney(row.value, id);
    if (j) journeyByProfile[id] = j;
  }
  const articlesByProfile: Record<string, ArticleStore> = {};
  for (const row of articleRows) articlesByProfile[row.key.slice('articles:'.length)] = normalizeArticleStore(row.value);
  const mistakesByProfile: Record<string, MistakeStore> = {};
  for (const row of mistakeRows) mistakesByProfile[row.key.slice('mistakes:'.length)] = normalizeMistakeStore(row.value);
  const replayByProfile: Record<string, ReplayStore> = {};
  for (const row of replayRows) replayByProfile[row.key.slice('replay:'.length)] = normalizeReplayStore(row.value);
  const labByProfile: Record<string, LearnerModel> = {};
  for (const row of labRows) labByProfile[row.key.slice('lab:'.length)] = normalizeLearnerModel(row.value);
  const progressByProfile: Record<string, Progress> = {};
  for (const row of progressRows) {
    const id = row.key.slice('progress:'.length);
    progressByProfile[id] = { ...defaultProgress, ...(row.value as Partial<Progress>) };
  }
  const profileSettingsByProfile: Record<string, ProfileLearningSettings> = {};
  for (const row of profileSettingsRows) {
    const id = row.key.slice('profileSettings:'.length);
    profileSettingsByProfile[id] = {
      ...defaultProfileLearningSettings,
      ...(row.value as Partial<ProfileLearningSettings>),
    };
  }
  if (!profileSettingsByProfile[settings.activeProfileId]) {
    profileSettingsByProfile[settings.activeProfileId] = pickProfileLearningSettings(settings);
  }
  return {
    app: 'deutschweg-a1',
    version: 3,
    exportedAt: new Date().toISOString(),
    progressByProfile,
    profileSettingsByProfile,
    settings,
    cards,
    attempts,
    labByProfile,
    replayByProfile,
    mistakesByProfile,
    articlesByProfile,
    journeyByProfile,
    evidenceByProfile,
    outputsByProfile,
  };
}

export async function importData(bundle: BackupBundle): Promise<void> {
  if (bundle?.app !== 'deutschweg-a1') throw new Error('Geçersiz yedek dosyası.');
  const tasks: Promise<unknown>[] = [saveSettings(bundle.settings)];
  if (bundle.progressByProfile) {
    for (const [id, p] of Object.entries(bundle.progressByProfile)) {
      tasks.push(db.kv.put({ key: `progress:${id}`, value: p }));
    }
  } else if (bundle.progress) {
    // v1 yedeği: tekil ilerlemeyi varsayılan profile yaz.
    tasks.push(db.kv.put({ key: `progress:${DEFAULT_PROFILE_ID}`, value: bundle.progress }));
  }
  if (bundle.profileSettingsByProfile) {
    for (const [id, learning] of Object.entries(bundle.profileSettingsByProfile)) {
      tasks.push(db.kv.put({ key: profileSettingsKey(id), value: { ...defaultProfileLearningSettings, ...learning } }));
    }
  } else if (bundle.settings) {
    tasks.push(db.kv.put({ key: profileSettingsKey(bundle.settings.activeProfileId ?? DEFAULT_PROFILE_ID), value: pickProfileLearningSettings(bundle.settings) }));
  }
  if (bundle.labByProfile) {
    for (const [id, model] of Object.entries(bundle.labByProfile)) {
      tasks.push(db.kv.put({ key: `lab:${id}`, value: normalizeLearnerModel(model) }));
    }
  }
  if (bundle.replayByProfile) {
    for (const [id, store] of Object.entries(bundle.replayByProfile)) {
      tasks.push(db.kv.put({ key: `replay:${id}`, value: normalizeReplayStore(store) }));
    }
  }
  if (bundle.mistakesByProfile) {
    for (const [id, store] of Object.entries(bundle.mistakesByProfile)) {
      tasks.push(db.kv.put({ key: `mistakes:${id}`, value: normalizeMistakeStore(store) }));
    }
  }
  if (bundle.articlesByProfile) {
    for (const [id, store] of Object.entries(bundle.articlesByProfile)) {
      tasks.push(db.kv.put({ key: `articles:${id}`, value: normalizeArticleStore(store) }));
    }
  }
  if (bundle.outputsByProfile) {
    for (const [id, store] of Object.entries(bundle.outputsByProfile)) {
      tasks.push(db.kv.put({ key: `outputs:${id}`, value: normalizeOutputStore(store) }));
    }
  }
  if (bundle.evidenceByProfile) {
    for (const [id, store] of Object.entries(bundle.evidenceByProfile)) {
      tasks.push(db.kv.put({ key: `evidence:${id}`, value: normalizeEvidenceStore(store) }));
    }
  }
  if (bundle.journeyByProfile) {
    for (const [id, raw] of Object.entries(bundle.journeyByProfile)) {
      const j = normalizeJourney(raw, id);
      if (j) tasks.push(db.kv.put({ key: `journey:${id}`, value: j }));
    }
  }
  await Promise.all(tasks);
  if (Array.isArray(bundle.attempts)) {
    await db.attempts.clear();
    await db.attempts.bulkPut(bundle.attempts.filter((a) => a && typeof a.id === 'string' && typeof a.profileId === 'string'));
  }
  await db.cards.clear();
  if (bundle.cards?.length) {
    await db.cards.bulkPut(
      bundle.cards.map((c) => ({
        ...c,
        id: c.id.includes('::') ? c.id : `${DEFAULT_PROFILE_ID}::${c.id}`,
        profileId: c.profileId ?? DEFAULT_PROFILE_ID,
      })),
    );
  }
}

// ── Tek profil anlık görüntüsü (hesap bulut kaydı, src/lib/accountSync.ts) ─────────────
// Bir profilin cihazdaki her şeyi: ilerleme, kelime/ayarlar, SRS kartları, başlangıç (journey) bilgileri,
// Hata Defteri, Artikel kutuları, konuşma modeli ve "Bugün takıldım" kayıtları. Ses kayıtları ve
// cihaz içi pratik istatistikleri dahil değildir (kurallara göre cihazda kalır).
export interface ProfileSnapshot {
  profile: Profile;
  progress: Progress;
  learning: ProfileLearningSettings;
  cards: SrsCard[];
  journey?: JourneyProfile;
  lab?: LearnerModel;
  replay?: ReplayStore;
  mistakes?: MistakeStore;
  articles?: ArticleStore;
  evidence?: EvidenceStore;
}

/** Randevular yalnız cihazda (+ yerel yedek) kalır: hesap bulut kaydına girmez. */
function withoutAppointments(j: JourneyProfile | null): JourneyProfile | undefined {
  if (!j) return undefined;
  const { appointments: _deviceOnly, ...rest } = j;
  return rest;
}

function cardOfProfile(card: SrsCard, profileId: string): boolean {
  return card.profileId ? card.profileId === profileId : card.id.startsWith(`${profileId}::`);
}

export async function exportProfileSnapshot(profile: Profile): Promise<ProfileSnapshot> {
  const id = profile.id;
  const [progress, learning, cards, journey, lab, replay, mistakes, articles, evidence] = await Promise.all([
    loadProgress(id),
    loadProfileLearningSettings(id),
    db.cards.filter((c) => cardOfProfile(c, id)).toArray(),
    db.kv.get(`journey:${id}`),
    db.kv.get(`lab:${id}`),
    db.kv.get(`replay:${id}`),
    db.kv.get(`mistakes:${id}`),
    db.kv.get(`articles:${id}`),
    db.kv.get(`evidence:${id}`),
  ]);
  return {
    profile,
    progress,
    learning,
    cards,
    journey: journey ? withoutAppointments(normalizeJourney(journey.value, id)) : undefined,
    lab: lab ? normalizeLearnerModel(lab.value) : undefined,
    replay: replay ? normalizeReplayStore(replay.value) : undefined,
    mistakes: mistakes ? normalizeMistakeStore(mistakes.value) : undefined,
    articles: articles ? normalizeArticleStore(articles.value) : undefined,
    evidence: evidence ? normalizeEvidenceStore(evidence.value) : undefined,
  };
}

/** Buluttan gelen tek profili cihaza yazar; diğer profillere ve global ayarlara dokunmaz. */
export async function importProfileSnapshot(snap: ProfileSnapshot): Promise<void> {
  const id = snap.profile.id;
  if (!id) throw new Error('profile id missing');
  const tasks: Promise<unknown>[] = [
    db.kv.put({ key: progressKey(id), value: { ...defaultProgress, ...snap.progress } }),
    db.kv.put({ key: profileSettingsKey(id), value: { ...defaultProfileLearningSettings, ...snap.learning } }),
  ];
  const journey = snap.journey ? normalizeJourney(snap.journey, id) : null;
  if (journey) {
    // Buluttan gelen kayıtta randevu yoktur; bu cihazdakiler korunur.
    const local = normalizeJourney((await db.kv.get(`journey:${id}`))?.value, id);
    const appointments = local?.appointments;
    tasks.push(db.kv.put({ key: `journey:${id}`, value: { ...withoutAppointments(journey), ...(appointments ? { appointments } : {}) } }));
  }
  if (snap.lab) tasks.push(db.kv.put({ key: `lab:${id}`, value: normalizeLearnerModel(snap.lab) }));
  if (snap.replay) tasks.push(db.kv.put({ key: `replay:${id}`, value: normalizeReplayStore(snap.replay) }));
  if (snap.mistakes) tasks.push(db.kv.put({ key: `mistakes:${id}`, value: normalizeMistakeStore(snap.mistakes) }));
  if (snap.articles) tasks.push(db.kv.put({ key: `articles:${id}`, value: normalizeArticleStore(snap.articles) }));
  if (snap.evidence) tasks.push(db.kv.put({ key: `evidence:${id}`, value: normalizeEvidenceStore(snap.evidence) }));
  await Promise.all(tasks);
  await db.cards.filter((c) => cardOfProfile(c, id)).delete();
  const cards = (snap.cards ?? []).map((c) => {
    const bare = c.id.includes('::') ? c.id.slice(c.id.indexOf('::') + 2) : c.id;
    return { ...c, profileId: id, id: `${id}::${bare}` };
  });
  if (cards.length) await db.cards.bulkPut(cards);
}

export async function resetAll(): Promise<void> {
  await db.cards.clear();
  await db.kv.clear();
  await db.attempts.clear();
  await db.recordings.clear();
  await db.voices.clear();
}
