// Tek beyin — bağlam: yaklaşan randevu ya da iş bağlamı → plana o duruma uyan bir ders "sahnesi".
// Ders kimlikleri elle seçildi (ders başlıklarıyla eşleşir, guard testi var); yalnız etkin kursta olan ders seçilir.
// Randevu verisi yalnız tür + tarihtir (cihazda); hasta/işveren bilgisi asla.
import type { Course } from '@/types/content';
import type { AppointmentKind, JourneyProfile } from '@/types/journey';

export const APPOINTMENT_SCENES: Record<AppointmentKind, string[]> = {
  doctor: ['m11-l3', 'a2-m05-l2', 'b1-m04-l1', 'en-m11-l2'],
  office: ['m02-l3', 'a2-m10-l2', 'b1-m10-l1', 'en-m02-l3'],
  interview: ['m10-l3', 'a2-m06-l2', 'b1-m02-l3', 'en-m10-l1'],
  flat: ['m07-l3', 'a2-m03-l2', 'b1-m03-l1', 'en-m07-l3'],
  bank: ['m06-l2', 'a2-m10-l1', 'b1-m05-l1', 'en-m06-l3'],
  travel: ['m08-l2', 'a2-m08-l2', 'b1-m07-l1', 'en-m08-l3'],
};

/** İş bağlamı (Dein Weg) → sahne; yalnız henüz bitirilmemiş derse yönlendirir. */
export const WORK_CONTEXT_SCENES: Record<string, string[]> = {
  phone: ['m02-l3', 'a2-m10-l3', 'b1-m03-l3', 'en-m02-l1'],
  email: ['m10-l3', 'a2-m04-l3', 'b1-m10-l2', 'en-m10-l1'],
  meeting: ['m09-l3', 'a2-m13-l3', 'b1-m06-l3', 'en-m09-l2'],
};

/** Randevu bu kadar gün içindeyse sahne seçilir (bugün dahil). */
export const APPOINTMENT_HORIZON_DAYS = 7;

export interface Scene {
  lessonId: string;
  moduleId: string;
  title: string;
  reason: 'plan.sceneAppt' | 'plan.sceneWork';
  vars: Record<string, string | number>;
}

function daysUntil(date: string, now: Date): number {
  const [y, m, d] = date.split('-').map(Number);
  const start = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
  return Math.round((new Date(y, m - 1, d).getTime() - start) / 86_400_000);
}

function lessonIn(course: Course, ids: string[], isOpen: (moduleId: string) => boolean) {
  for (const m of course.modules) {
    if (!isOpen(m.id)) continue;
    for (const l of m.lessons) if (ids.includes(l.id)) return { lessonId: l.id, moduleId: m.id, title: l.title };
  }
  return undefined;
}

export function pickScene(input: {
  journey?: JourneyProfile;
  course?: Course;
  now?: Date;
  completed?: Record<string, boolean>;
  isOpen?: (moduleId: string) => boolean;
}): Scene | undefined {
  const { journey, course } = input;
  if (!journey || !course) return undefined;
  const now = input.now ?? new Date();
  const isOpen = input.isOpen ?? (() => true);
  const soon = (journey.appointments ?? [])
    .map((a) => ({ ...a, days: daysUntil(a.date, now) }))
    .filter((a) => a.days >= 0 && a.days <= APPOINTMENT_HORIZON_DAYS)
    .sort((a, b) => a.days - b.days);
  for (const a of soon) {
    // Randevu yaklaşırken ders bitmiş olsa da tekrar edilir: prova.
    const l = lessonIn(course, APPOINTMENT_SCENES[a.kind], isOpen);
    if (l) return { ...l, reason: 'plan.sceneAppt', vars: { kind: a.kind, days: a.days, lesson: l.title } };
  }
  for (const c of journey.workContexts ?? []) {
    const ids = WORK_CONTEXT_SCENES[c];
    if (!ids) continue;
    const l = lessonIn(course, ids.filter((id) => !input.completed?.[id]), isOpen);
    if (l) return { ...l, reason: 'plan.sceneWork', vars: { context: c, lesson: l.title } };
  }
  return undefined;
}
