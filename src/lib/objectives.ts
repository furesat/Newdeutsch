// Öğrenme hedefi grafiği (audit P1-01). Hedefler mevcut içerikten türetilir:
// her ders = bir hedef (canDo), her modül = bir hedef (goal). Kimlikler kararlı (obj:<id>),
// metin değişince revision değişir. Soru düzeyinde gramer etiketleri uzman işi (ayrı).
import { TYPED_COURSES } from '@/content/course';
import { levelOfModuleId } from '@/lib/vocabulary';
import { mcSeed } from '@/lib/mcShuffle';
import type { Block, Lesson, Module } from '@/types/content';

export type Modality = 'listening' | 'reading' | 'speaking' | 'writing' | 'grammar' | 'vocabulary';

export interface LearningObjective {
  id: string;
  kind: 'lesson' | 'module';
  level: string;
  canDo: string;
  domain: string;
  modalities: Modality[];
  /** Önce gelmesi gereken hedefler (aynı modüldeki önceki ders; önceki modül). */
  prerequisites: string[];
  /** Ders hedefi hangi modül hedefinin parçası. */
  partOf?: string;
  revision: string;
}

export const objectiveRevision = (text: string) => mcSeed('objective', text).toString(36);

function modalitiesOf(blocks: Block[]): Modality[] {
  const m = new Set<Modality>();
  for (const b of blocks) {
    if (b.type === 'vocab' || b.type === 'flashcards') m.add('vocabulary');
    if (b.type === 'grammar') m.add('grammar');
    if (b.type === 'reading') m.add('reading');
    if (b.type === 'dialogue') m.add('listening');
    if (b.type === 'speaking') m.add('speaking');
    if (b.type === 'task') m.add('writing');
    if (b.type === 'exercise' && b.items.some((i) => ('audioText' in i && i.audioText) || i.kind === 'dictation')) m.add('listening');
  }
  return [...m];
}

const moduleObjective = (mod: Module, prev?: Module): LearningObjective => ({
  id: `obj:${mod.id}`,
  kind: 'module',
  level: levelOfModuleId(mod.id),
  canDo: mod.goal,
  domain: mod.title,
  modalities: modalitiesOf(mod.lessons.flatMap((l) => l.blocks)),
  prerequisites: prev ? [`obj:${prev.id}`] : [],
  revision: objectiveRevision(mod.goal),
});

const lessonObjective = (mod: Module, lesson: Lesson, prev?: Lesson): LearningObjective => ({
  id: `obj:${lesson.id}`,
  kind: 'lesson',
  level: levelOfModuleId(mod.id),
  canDo: lesson.canDo,
  domain: mod.title,
  modalities: modalitiesOf(lesson.blocks),
  prerequisites: prev ? [`obj:${prev.id}`] : [],
  partOf: `obj:${mod.id}`,
  revision: objectiveRevision(lesson.canDo),
});

let cache: Map<string, LearningObjective> | null = null;
let byRef: Map<string, string[]> | null = null;
let built = 0; // kurs sayısı: personel dersleri sonradan eklenirse dizin yenilenir
const stale = () => !cache || built !== TYPED_COURSES.length;

function build() {
  built = TYPED_COURSES.length;
  cache = new Map();
  byRef = new Map();
  for (const course of TYPED_COURSES)
    course.modules.forEach((mod, mi) => {
      const mo = moduleObjective(mod, course.modules[mi - 1]);
      cache!.set(mo.id, mo);
      byRef!.set(mod.id, [mo.id]);
      mod.lessons.forEach((l, li) => {
        const lo = lessonObjective(mod, l, mod.lessons[li - 1]);
        cache!.set(lo.id, lo);
        byRef!.set(l.id, [lo.id, mo.id]);
      });
    });
}

export function allObjectives(): LearningObjective[] {
  if (stale()) build();
  return [...cache!.values()];
}

export function objectivesForLesson(lessonId: string): LearningObjective[] {
  if (stale()) build();
  const o = cache!.get(`obj:${lessonId}`);
  return o ? [o] : [];
}

export function objectiveById(id: string): LearningObjective | undefined {
  if (stale()) build();
  return cache!.get(id);
}

/** Kanıtın ref'i (ders/modül kimliği) → bağlı hedefler. */
export function objectiveIdsForRef(ref: string | undefined): string[] {
  if (!ref) return [];
  if (stale()) build();
  return byRef!.get(ref) ?? [];
}

/** Değerlendirilen içerik (alıştırma, test, okuma, görev) hedefsiz kalmasın: hedefsizleri raporlar. */
export function unlinkedContent(): string[] {
  const out: string[] = [];
  for (const course of TYPED_COURSES)
    for (const mod of course.modules) {
      if (!mod.goal.trim()) out.push(`${mod.id}: module goal missing`);
      if (mod.test.items.length && !objectiveIdsForRef(mod.id).length) out.push(`${mod.id}: test without objective`);
      for (const l of mod.lessons) {
        const assessed = l.blocks.some((b) => b.type === 'exercise' || b.type === 'reading' || b.type === 'task' || b.type === 'speaking');
        if (assessed && !l.canDo.trim()) out.push(`${l.id}: canDo missing`);
      }
    }
  return out;
}

/** Hedefin kanıtları hangi ref'lerde: ders hedefi → ders; modül hedefi → modül testi + dersleri. */
export function refsForObjective(id: string): string[] {
  if (stale()) build();
  const refs: string[] = [];
  for (const [ref, ids] of byRef!) if (ids.includes(id)) refs.push(ref);
  return refs;
}
