import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useLiveQuery } from 'dexie-react-hooks';
import { Flame, Zap, RefreshCw, GraduationCap, BookOpen, ArrowRight, Play, Music } from 'lucide-react';
import { COURSE, getDictionary } from '@/content/course';
import { useStore } from '@/store/useStore';
import { Card, ProgressRing, Chip } from '@/components/ui/primitives';
import { SpeakButton } from '@/components/ui/SpeakButton';
import { levelInfo } from '@/lib/gamification';
import { countDue } from '@/lib/db';
import { articleColor, cn } from '@/lib/utils';

export default function Dashboard() {
  const progress = useStore((s) => s.progress);
  const activeProfileId = useStore((s) => s.settings.activeProfileId);
  const dueCount = useLiveQuery(() => countDue(), [activeProfileId], -1);

  const allLessons = useMemo(() => COURSE.modules.flatMap((m) => m.lessons.map((l) => ({ m, l }))), []);
  const doneCount = allLessons.filter(({ l }) => progress.completedLessons[l.id]).length;
  const coursePct = Math.round((doneCount / allLessons.length) * 100);

  const next = useMemo(() => {
    for (const m of COURSE.modules) {
      if (!progress.unlockedModules.includes(m.id)) continue;
      const lesson = m.lessons.find((l) => !progress.completedLessons[l.id]);
      if (lesson) return { m, lesson };
    }
    return undefined;
  }, [progress]);

  const word = useMemo(() => {
    const dict = getDictionary();
    const day = Math.floor(Date.now() / 86_400_000);
    return dict[day % dict.length];
  }, []);

  const lvl = levelInfo(progress.xp);

  return (
    <div className="space-y-5 px-4 pb-4 pt-7">
      <header className="flex items-start justify-between">
        <div>
          <p className="text-sm text-muted">Hoş geldin 👋</p>
          <h1 className="text-2xl font-extrabold tracking-tight">Hadi Almanca öğrenelim</h1>
        </div>
        <div className="flex gap-2">
          <Chip className="bg-warn/15 text-warn">
            <Flame size={14} /> {progress.streakDays}
          </Chip>
          <Chip className="bg-primary-soft text-primary">
            <Zap size={14} /> {progress.xp}
          </Chip>
        </div>
      </header>

      {/* Journey ring */}
      <Card className="flex items-center gap-5 bg-gradient-to-br from-primary/10 to-surface">
        <ProgressRing value={coursePct} size={104}>
          <span className="text-2xl font-extrabold">{coursePct}%</span>
          <span className="text-[10px] font-semibold text-muted">A1 yolu</span>
        </ProgressRing>
        <div className="flex-1">
          <p className="text-xs font-semibold uppercase tracking-wide text-muted">Seviye {lvl.level}</p>
          <div className="mt-1 h-2 w-full overflow-hidden rounded-full bg-surface-2">
            <div className="h-full rounded-full bg-teal transition-all" style={{ width: `${lvl.pct}%` }} />
          </div>
          <p className="mt-1.5 text-sm text-muted">
            {doneCount}/{allLessons.length} ders tamamlandı
          </p>
        </div>
      </Card>

      {/* Continue */}
      {next ? (
        <Link to={`/lesson/${next.lesson.id}`}>
          <Card className="flex items-center gap-4 transition-transform hover:-translate-y-0.5">
            <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-primary text-white">
              <Play size={22} fill="currentColor" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-semibold text-primary">Kaldığın yerden devam et</p>
              <p className="truncate font-bold">{next.lesson.title}</p>
              <p className="truncate text-xs text-muted">{next.m.title} · {next.lesson.estMinutes} dk</p>
            </div>
            <ArrowRight size={20} className="text-muted" />
          </Card>
        </Link>
      ) : (
        <Card className="text-center">
          <p className="text-lg font-bold">Tüm dersleri bitirdin! 🏆</p>
          <p className="mt-1 text-sm text-muted">Sınav provasıyla kendini test et.</p>
        </Card>
      )}

      {/* Quick actions */}
      <div className="grid grid-cols-2 gap-3">
        <Link to="/review">
          <Card className="h-full transition-transform hover:-translate-y-0.5">
            <RefreshCw size={22} className="text-teal" />
            <p className="mt-2 font-bold">Kelime Tekrarı</p>
            <p className="text-xs text-muted">
              {dueCount === -1 ? '…' : dueCount > 0 ? `Bugün ${dueCount} kart` : 'Bugün kart yok 🎉'}
            </p>
          </Card>
        </Link>
        <Link to="/exam">
          <Card className="h-full transition-transform hover:-translate-y-0.5">
            <GraduationCap size={22} className="text-info" />
            <p className="mt-2 font-bold">Sınav Provası</p>
            <p className="text-xs text-muted">A1 simülasyonu (4 bölüm)</p>
          </Card>
        </Link>
      </div>

      {/* Word of the day */}
      <section>
        <h2 className="mb-2 flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-muted">
          <BookOpen size={15} /> Günün Kelimesi
        </h2>
        <Card className="flex items-center gap-3">
          <SpeakButton text={word.example?.de ?? word.de} size={22} />
          <div className="flex-1">
            <div className="flex items-baseline gap-2">
              {word.article && <span className={cn('font-bold', articleColor(word.article))}>{word.article}</span>}
              <span className="text-lg font-bold">{word.de.replace(/^(der|die|das)\s/, '')}</span>
              {word.pron && <span className="text-xs text-muted">[{word.pron}]</span>}
            </div>
            <p className="text-sm text-muted">{word.tr}</p>
          </div>
          <Link to="/dictionary" className="text-xs font-semibold text-primary">Sözlük →</Link>
        </Card>
      </section>

      <Link to="/music" className="block">
        <Card className="flex items-center gap-3 bg-gradient-to-br from-primary/10 to-surface">
          <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-primary text-white">
            <Music size={20} />
          </div>
          <div className="flex-1">
            <p className="font-bold">🎵 Müzik ile Almanca</p>
            <p className="text-xs text-muted">Şarkı sözleriyle, anlamlarıyla öğren</p>
          </div>
          <ArrowRight size={18} className="text-muted" />
        </Card>
      </Link>

      <Link to="/c1" className="block">
        <Card className="flex items-center gap-3 bg-gradient-to-br from-info/10 to-surface">
          <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-info text-white">
            <GraduationCap size={20} />
          </div>
          <div className="flex-1">
            <p className="font-bold">🎓 C1 Almanca (İleri)</p>
            <p className="text-xs text-muted">14 modüllük C1 müfredatı · üniversite & akademik</p>
          </div>
          <ArrowRight size={18} className="text-muted" />
        </Card>
      </Link>

      <Link to="/grammar" className="block">
        <Card className="flex items-center justify-between">
          <span className="font-semibold">📐 Dil Bilgisi Referansı</span>
          <ArrowRight size={18} className="text-muted" />
        </Card>
      </Link>
    </div>
  );
}
