// Lebendiges Wien phase 1 — ders = yer. Her modül mahallede bir bina; pencerelerin ışığı tek beyindeki güçten
// (kelime + ders düğümleri) ve tamamlanan derslerden yanar. Saf: aynı veri → aynı mahalle.
import type { Course, Module } from '@/types/content';
import { nodesOf, type Brain } from './model';

/** Bina türü: çizim (renk, yükseklik) ve tabela buna göre. */
export type BuildingKind =
  | 'school' | 'cafe' | 'amt' | 'home' | 'bakery' | 'restaurant' | 'shop' | 'flat' | 'station' | 'cinema'
  | 'office' | 'doctor' | 'clothes' | 'hotel' | 'exam' | 'bank' | 'park' | 'kiosk' | 'museum';

/** Tabela Almanca kalır (sokakta göreceğin yazı); Avusturya kullanımı: Ordination, Trafik, Beisl, Zinshaus. */
export const BUILDING_SIGN: Record<BuildingKind, string> = {
  school: 'Sprachschule', cafe: 'Kaffeehaus', amt: 'Magistrat', home: 'Familienhaus', bakery: 'Bäckerei',
  restaurant: 'Beisl', shop: 'Supermarkt', flat: 'Zinshaus', station: 'Bahnhof', cinema: 'Kino', office: 'Büro',
  doctor: 'Ordination', clothes: 'Modegeschäft', hotel: 'Hotel', exam: 'Prüfungszentrum', bank: 'Bank',
  park: 'Stadtpark', kiosk: 'Trafik', museum: 'Museum',
};

/** Modül → bina; konu başlıklarına göre elle seçildi (guard testi: her modülün binası var). */
const A1_KINDS: BuildingKind[] = [
  'school', 'cafe', 'amt', 'home', 'bakery', 'restaurant', 'shop', 'flat', 'station', 'cinema', 'office', 'doctor', 'clothes', 'hotel', 'exam',
];
const A2_KINDS: BuildingKind[] = ['cafe', 'home', 'flat', 'clothes', 'doctor', 'office', 'school', 'station', 'cinema', 'bank', 'park', 'restaurant', 'exam'];
const B1_KINDS: BuildingKind[] = ['cafe', 'office', 'flat', 'doctor', 'shop', 'kiosk', 'station', 'school', 'park', 'amt', 'museum', 'home', 'exam'];

export function buildingKind(moduleId: string): BuildingKind | undefined {
  const m = /^(?:(a2|b1|en)-)?m(\d{2})$/.exec(moduleId);
  if (!m) return undefined;
  const n = Number(m[2]);
  if (m[1] === 'a2') return A2_KINDS[n - 1];
  if (m[1] === 'b1') return B1_KINDS[n - 1];
  return A1_KINDS[n]; // A1 ve İngilizce anlatımlı A1 (en-mNN) m00'dan başlar
}

export interface ModuleLight {
  moduleId: string;
  kind: BuildingKind;
  /** 0–1: pencerelerin ne kadarı yanar. */
  strength: number;
  lessonsDone: number;
  lessonsTotal: number;
  complete: boolean;
}

export const WINDOWS_PER_BUILDING = 12;
export const litWindows = (strength: number) => Math.round(Math.max(0, Math.min(1, strength)) * WINDOWS_PER_BUILDING);

export function moduleLight(
  m: Module,
  input: { brain?: Brain; completed: Record<string, boolean>; quizScores: Record<string, number> },
): ModuleLight {
  const lessonsDone = m.lessons.filter((l) => input.completed[l.id]).length;
  const lessonsTotal = m.lessons.length;
  const completion = lessonsTotal ? lessonsDone / lessonsTotal : 0;
  const complete = lessonsDone === lessonsTotal && (input.quizScores[m.test.id] ?? 0) >= m.test.passScore;
  // Aynı kelime birden çok modülde olabilir: düğümün tek moduleId'si yerine içerik kimlikleri (refs, v:<moduleId>:…) de sayılır.
  const prefix = `v:${m.id}:`;
  const nodes = input.brain
    ? [...nodesOf(input.brain, 'word'), ...nodesOf(input.brain, 'lesson')].filter(
        (n) => n.moduleId === m.id || (n.refs ?? []).some((r) => r.startsWith(prefix)),
      )
    : [];
  const known = nodes.length ? nodes.reduce((s, n) => s + n.strength, 0) / nodes.length : 0;
  // Bilgi yoksa yalnız ilerleme (en çok %60): ışık "okudum" değil "biliyorum" demek.
  let strength = nodes.length ? 0.5 * completion + 0.5 * known : 0.6 * completion;
  if (complete) strength = Math.max(strength, 0.85);
  return { moduleId: m.id, kind: buildingKind(m.id) ?? 'home', strength, lessonsDone, lessonsTotal, complete };
}

export const districtLights = (course: Course, input: Parameters<typeof moduleLight>[1]) => course.modules.map((m) => moduleLight(m, input));
