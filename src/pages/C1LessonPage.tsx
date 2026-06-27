import { useMemo } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { useC1, findC1Lesson } from '@/content/c1';
import { useStore } from '@/store/useStore';
import { Button, Card, Skeleton, EmptyState } from '@/components/ui/primitives';
import { C1Markdown } from '@/components/ui/C1Markdown';

export default function C1LessonPage() {
  const { lessonId = '' } = useParams();
  const navigate = useNavigate();
  const { modules, loading } = useC1();
  const completeLesson = useStore((s) => s.completeLesson);
  const markActive = useStore((s) => s.markActiveToday);
  const done = useStore((s) => s.progress.completedLessons[lessonId]);

  const found = useMemo(() => findC1Lesson(modules, lessonId), [modules, lessonId]);

  if (loading) {
    return (
      <div className="space-y-2 p-4 pt-6">
        <Skeleton className="h-8 w-2/3" />
        <Skeleton className="h-40 w-full" />
        <Skeleton className="h-24 w-full" />
      </div>
    );
  }

  if (!found) {
    return (
      <div className="p-4 pt-10">
        <EmptyState icon="🔍" title="Ders bulunamadı" desc="Bu C1 dersi mevcut değil." action={<Link to="/c1" className="btn-primary btn-md">C1'e dön</Link>} />
      </div>
    );
  }

  const { module, lesson } = found;
  const idx = module.lessons.findIndex((l) => l.id === lesson.id);
  const prev = module.lessons[idx - 1];
  const next = module.lessons[idx + 1];

  function finish() {
    markActive();
    completeLesson(lesson.id, 0);
  }

  return (
    <div className="px-4 pb-8 pt-5">
      <header className="mb-3 flex items-center gap-3">
        <Link to={`/c1/module/${module.id}`} aria-label="Geri" className="rounded-full p-1.5 text-muted hover:bg-surface-2">
          <ArrowLeft size={22} />
        </Link>
        <div className="min-w-0 flex-1">
          <p className="text-[11px] font-semibold uppercase tracking-wide text-muted">C1 · Modül {module.num} · Lektion {lesson.code}</p>
          <h1 className="text-xl font-extrabold leading-tight">{lesson.title}</h1>
        </div>
      </header>

      <Card className="p-4">
        <C1Markdown text={lesson.bodyMd} />
      </Card>

      <div className="mt-4">
        {done ? (
          <div className="flex items-center justify-center gap-2 rounded-xl border border-teal/40 bg-teal/10 p-3 text-sm font-semibold text-teal">
            <Check size={16} /> Bu ders tamamlandı
          </div>
        ) : (
          <Button full size="lg" onClick={finish}>
            <Check size={18} /> Dersi tamamla (+20 XP)
          </Button>
        )}
      </div>

      <div className="mt-3 grid grid-cols-2 gap-2">
        {prev ? (
          <Button variant="secondary" onClick={() => navigate(`/c1/lesson/${prev.id}`)}>
            <ArrowLeft size={16} /> Önceki
          </Button>
        ) : <span />}
        {next ? (
          <Button variant="secondary" onClick={() => navigate(`/c1/lesson/${next.id}`)} className="justify-end">
            Sonraki <ArrowRight size={16} />
          </Button>
        ) : module.testMd ? (
          <Button variant="secondary" onClick={() => navigate(`/c1/test/${module.id}`)} className="justify-end">
            Modül testi <ArrowRight size={16} />
          </Button>
        ) : <span />}
      </div>
    </div>
  );
}
