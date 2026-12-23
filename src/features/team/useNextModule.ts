// Sıradaki modül: personel modüllerinde bölümün yolu, diğerlerinde kurs sırası.
import { courseOfModule, nextModuleOf } from '@/content/course';
import { isTeamModuleId } from '@/content/team/ids';
import { useMembership } from '@/lib/teamAccess';
import { useStore } from '@/store/useStore';
import { nextTeamModule } from './plan';

export function useNextModuleId(moduleId: string | undefined): string | undefined {
  const member = useMembership();
  const completed = useStore((s) => s.progress.completedLessons);
  if (!moduleId) return undefined;
  if (!isTeamModuleId(moduleId)) return nextModuleOf(moduleId)?.id;
  return nextTeamModule(courseOfModule(moduleId), moduleId, member?.dept ?? 'reception', completed, member?.basics)?.id;
}
