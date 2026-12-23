// Personel derslerini yalnız gerekince indirir: ekip üyesi, personel adresi ya da anlatımı es/de seçen (bu diller yalnız personel kursunda var).
import { useEffect, useState } from 'react';
import { loadTeamCourses, teamCoursesReady } from '@/content/course';

/** Gerekli değilse ya da indirildiyse true. Bağlantı yoksa birkaç saniyede bir yeniden dener. */
export function useTeamContent(needed: boolean): boolean {
  const [ready, setReady] = useState(teamCoursesReady);
  useEffect(() => {
    if (!needed || ready) return;
    let timer: ReturnType<typeof setTimeout> | undefined;
    let off = false;
    const load = () =>
      loadTeamCourses().then(
        () => !off && setReady(true),
        () => {
          if (!off) timer = setTimeout(load, 3000);
        },
      );
    void load();
    return () => {
      off = true;
      clearTimeout(timer);
    };
  }, [needed, ready]);
  return !needed || ready;
}
