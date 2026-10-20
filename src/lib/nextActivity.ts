// Açıklanabilir "sıradaki etkinlik" (audit P1-05 / §5.5): aynı veri → aynı karar; her önerinin
// gösterilebilir bir gerekçesi var; öğrenci başka öneri isteyebilir. Kurallar sırayla:
// 1 çok hata bekliyor → 2 sınav yakın → 3 dün ilk kanıt, bugün gecikmeli kontrol →
// 4 işlenmiş ama ölçülmemiş ders → 5 çok kart bekliyor → 6 modül testi → 7 sıradaki ders → 8 konuşma.
import type { Course } from '@/types/content';
import type { MessageKey } from '@/i18n';
import { evidenceFor, summarize, type EvidenceStore } from './evidence';

export interface NextInput {
  course: Course;
  completed: Record<string, boolean>;
  isOpen: (moduleId: string) => boolean;
  evidence: EvidenceStore;
  dueCards: number;
  dueMistakes: number;
  assessedQuizScores: Record<string, number> | undefined;
  exam?: { id?: string; date?: string };
  now: number;
  skip?: string[];
}

export interface NextActivity {
  id: string;
  to: string;
  reason: MessageKey;
  vars: Record<string, string | number>;
}

const DAY = 86_400_000;
const dayStart = (t: number) => {
  const d = new Date(t);
  d.setHours(0, 0, 0, 0);
  return d.getTime();
};

export const MISTAKES_FIRST = 3;
export const CARDS_FIRST = 10;
export const EXAM_SOON_DAYS = 28;

const examRoute = (id?: string) => (id === 'goethe-a1' ? '/exam?mode=goethe-a1' : id === 'goethe-a2' ? '/exam?mode=goethe-a2' : '/exam');

export function recommendNext(input: NextInput): NextActivity[] {
  const { course, completed, evidence, now } = input;
  const today = dayStart(now);
  const out: NextActivity[] = [];
  const push = (a: NextActivity) => {
    if (!input.skip?.includes(a.id) && !out.some((o) => o.id === a.id)) out.push(a);
  };

  if (input.dueMistakes >= MISTAKES_FIRST) push({ id: 'mistakes', to: '/mistakes', reason: 'na.mistakes', vars: { n: input.dueMistakes } });

  if (input.exam?.date) {
    const days = Math.round((dayStart(Date.parse(input.exam.date)) - today) / DAY);
    if (days >= 0 && days <= EXAM_SOON_DAYS) push({ id: 'exam', to: examRoute(input.exam.id), reason: 'na.exam', vars: { d: days } });
  }

  const lessons = course.modules.filter((m) => input.isOpen(m.id)).flatMap((m) => m.lessons.map((l) => ({ m, l })));
  const done = lessons.filter(({ l }) => completed[l.id]);

  // Gecikmeli kontrol: ilk kanıt önceki bir günde, bugün hâlâ "provisional".
  for (const { l } of done) {
    const events = evidenceFor(evidence, [l.id]);
    const s = summarize(events, now);
    const first = events.filter((e) => e.validForMastery).reduce((m, e) => Math.min(m, e.at), Infinity);
    if (s.status === 'provisional' && first < today) push({ id: `delayed:${l.id}`, to: `/lesson/${l.id}`, reason: 'na.delayed', vars: { lesson: l.title } });
  }

  // İşlenmiş ama bağımsız cevap yok / zayıf: en son tamamlanan önce.
  for (const { l } of [...done].reverse()) {
    const s = summarize(evidenceFor(evidence, [l.id]), now);
    if (s.status === 'not-assessed') push({ id: `check:${l.id}`, to: `/lesson/${l.id}`, reason: 'na.unmeasured', vars: { lesson: l.title } });
    else if (s.status === 'practising' && (s.lastEvidenceAt ?? now) < today) push({ id: `check:${l.id}`, to: `/lesson/${l.id}`, reason: 'na.practising', vars: { lesson: l.title } });
  }

  if (input.dueCards >= CARDS_FIRST) push({ id: 'review', to: '/review', reason: 'na.review', vars: { n: input.dueCards } });

  for (const m of course.modules) {
    if (!input.isOpen(m.id)) continue;
    if (m.lessons.every((l) => completed[l.id]) && input.assessedQuizScores?.[m.test.id] === undefined)
      push({ id: `test:${m.id}`, to: `/module/${m.id}?test=1`, reason: 'na.test', vars: { module: m.title } });
  }

  const nextLesson = lessons.find(({ l }) => !completed[l.id]);
  if (nextLesson) push({ id: `lesson:${nextLesson.l.id}`, to: `/lesson/${nextLesson.l.id}`, reason: 'na.next', vars: { lesson: nextLesson.l.title } });

  if (input.dueCards > 0) push({ id: 'review', to: '/review', reason: 'na.review', vars: { n: input.dueCards } });
  push({ id: 'speak', to: '/sprechen', reason: 'na.speak', vars: {} });
  return out;
}
