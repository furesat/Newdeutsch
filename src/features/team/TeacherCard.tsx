import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, GraduationCap } from 'lucide-react';
import { TEACHER_PATH, useTeamAccess } from '@/lib/teamAccess';
import { checkTeacher } from './teacher';
import { useTeacherCopy } from './teacherCopy';

/** Yalnız öğretmen hesabında görünen kısayol (/eder ve Diğer). Personel bağlantısı açılmamış cihazda sunucuya sorulmaz. */
export function TeacherCard() {
  const c = useTeacherCopy();
  const access = useTeamAccess();
  const [on, setOn] = useState(false);
  useEffect(() => {
    if (!access) return;
    let off = false;
    void checkTeacher().then((ok) => !off && setOn(ok));
    return () => {
      off = true;
    };
  }, [access]);
  if (!on) return null;
  return (
    <Link to={TEACHER_PATH} className="card flex items-center gap-3 px-4 py-3">
      <GraduationCap size={20} className="shrink-0 text-primary" aria-hidden />
      <span className="min-w-0 flex-1"><span className="block font-semibold">{c.title}</span><span className="block text-sm text-muted">{c.text}</span></span>
      <ChevronRight size={18} className="shrink-0 text-muted" aria-hidden />
    </Link>
  );
}
