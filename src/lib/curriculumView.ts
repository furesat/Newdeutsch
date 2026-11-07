// Müfredat görünümü (cihaz tercihi): 'list' (varsayılan) ya da 'map' (Lebendiges Wien mahallesi).
// Mahalle seçiliyse dersler de o modülün binasının sahnesinde açılır (src/features/district/LessonScene.tsx).
// Tarayıcı depolaması kapalıysa seçim bu ziyaret boyunca bellekte tutulur (sayfa geçişlerinde kaybolmaz).
export const CURRICULUM_VIEW_KEY = 'deutschweg:curriculum-view';
export type CurriculumView = 'list' | 'map';

let memory: CurriculumView | undefined;

export function readCurriculumView(): CurriculumView {
  try {
    const v = localStorage.getItem(CURRICULUM_VIEW_KEY);
    if (v === 'map' || v === 'list') return v;
  } catch {
    /* depolama kapalı: bellekteki seçim */
  }
  return memory ?? 'list';
}

export function writeCurriculumView(v: CurriculumView): void {
  memory = v;
  try {
    localStorage.setItem(CURRICULUM_VIEW_KEY, v);
  } catch {
    /* private mode: memory keeps it for this visit */
  }
}
