// Öğretmen girişi (/eder/lehrer, oturum yokken): misafir seçeneği yok; giriş bitince panele dönülür.
import { useEffect } from 'react';
import { BrandMark } from '@/components/ui/BrandMark';
import { LoginPanel } from '@/features/auth/LoginScreen';
import { pendingTeacher } from '@/lib/teamAccess';
import { useTeacherCopy } from './teacherCopy';
import { TeacherLang } from './TeacherLang';

export default function TeacherLogin() {
  const c = useTeacherCopy();
  useEffect(() => pendingTeacher.set(), []);
  return (
    <main className="grid min-h-[100dvh] place-items-center bg-bg px-4 py-10 text-text">
      <div className="w-full max-w-sm space-y-5">
        <div className="flex justify-center"><TeacherLang /></div>
        <header className="flex flex-col items-center gap-3 text-center">
          <BrandMark size={72} />
          <h1 className="text-2xl font-extrabold">{c.title}</h1>
          <p className="text-muted">{c.loginText}</p>
        </header>
        <LoginPanel />
      </div>
    </main>
  );
}
