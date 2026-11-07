// Müfredat görünümü (cihaz tercihi): 'list' (varsayılan) ya da 'map' (Lebendiges Wien mahallesi).
// Mahalle seçiliyse dersler de o modülün binasının sahnesinde açılır (src/features/district/LessonScene.tsx).
export const CURRICULUM_VIEW_KEY = 'deutschweg:curriculum-view';
export type CurriculumView = 'list' | 'map';

export function readCurriculumView(): CurriculumView {
  try {
    return localStorage.getItem(CURRICULUM_VIEW_KEY) === 'map' ? 'map' : 'list';
  } catch {
    return 'list';
  }
}

export function writeCurriculumView(v: CurriculumView): void {
  try {
    localStorage.setItem(CURRICULUM_VIEW_KEY, v);
  } catch {
    /* private mode: this visit only */
  }
}
