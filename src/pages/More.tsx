import { Link } from 'react-router-dom';
import { useT } from '@/i18n';
import { ChevronRight, Compass, Gamepad2, Shapes, Headphones, Music, GraduationCap, BookOpenCheck, BookOpen, Languages, NotebookPen, User, Settings } from 'lucide-react';
import { PageHeader } from '@/components/Layout';
import { useStore } from '@/store/useStore';
import { SceneImage } from '@/components/ui/SceneImage';
import { PORTRAITS, PORTRAIT_BANNER_FOCUS } from '@/lib/scenes';
import { useCamUI } from '@/lib/camUI';
import { UpdateButton } from '@/components/UpdateButton';
import { TeacherCard } from '@/features/team/TeacherCard';
import { TeamLink } from '@/features/team/TeamLink';
import { useHiddenEntry } from '@/lib/turkishOnly';
import { AcademyNavItem } from '@/features/academy/AcademyNavItem';

// iOS uygulamasının 5. sekmesi: alt çubuğa sığmayan bölümler (web'de de erişilebilir, noindex).
export default function More() {
  const cam = useCamUI();
  const level = useStore((s) => s.settings.level);
  const { t } = useT();
  const hidden = useHiddenEntry();
  const groups = [
    {
      id: 'learn',
      title: t('more.learn'),
      items: [
        { to: '/spiele', label: t('more.games'), icon: Gamepad2, tint: '#7B1FA2' },
        { to: '/gulben', label: t('gulben.entry'), icon: BookOpenCheck, tint: '#6CC4B8' },
        { to: '/path', label: t('more.path'), icon: Compass, tint: '#9A8CF5' },
        { to: '/music', label: t('more.music'), icon: Music, tint: '#F2789A' },
        level === 'C1'
          ? { to: '/c1', label: t('more.c1'), icon: GraduationCap, tint: '#7C8CFF' }
          : { to: '/exam', label: t('more.exam'), icon: GraduationCap, tint: '#7C8CFF' },
        { to: '/mistakes', label: t('more.mistakes'), icon: NotebookPen, tint: '#E9719A' },
        { to: '/artikel', label: t('more.articles'), icon: Shapes, tint: '#457B9D' },
        { to: '/unterwegs', label: t('more.listen'), icon: Headphones, tint: '#F4A97A' },
        { to: '/vocabulary', label: t('more.vocabulary'), icon: BookOpenCheck, tint: '#6CC4B8' },
        { to: '/dictionary', label: t('more.dictionary'), icon: BookOpen, tint: '#F4A97A' },
        { to: '/grammar', label: t('more.grammar'), icon: Languages, tint: '#5AC8FA' },
      ],
    },
    {
      id: 'account',
      title: t('more.account'),
      items: [
        { to: '/profile', label: t('nav.profile'), icon: User, tint: '#9D8CFF' },
        { to: '/settings', label: t('more.settings'), icon: Settings, tint: '#8E8E96' },
      ],
    },
  ];

  return (
    <div className="pb-6">
      <PageHeader title={t('more.title')} />
      <div className="space-y-6 px-4">
        {cam && <SceneImage src={PORTRAITS.hundSee} className="photo-tile-static h-48 rounded-[28px]" imgClassName={PORTRAIT_BANNER_FOCUS.hundSee} />}
        <TeamLink variant="more" />
        <TeacherCard />
        <AcademyNavItem variant="more" />
        {groups.map((g) => (
          <section key={g.id} aria-labelledby={`more-${g.id}`}>
            <h2 id={`more-${g.id}`} className="mb-2 px-1 text-[13px] font-semibold uppercase tracking-wide text-muted">
              {g.title}
            </h2>
            <ul className="card divide-y divide-border overflow-hidden p-0">
              {g.items.filter((it) => !hidden(it.to)).map((it) => (
                <li key={it.to}>
                  <Link to={it.to} className="flex items-center gap-3 px-4 py-3">
                    <span className="grid h-8 w-8 place-items-center rounded-lg text-white" style={{ background: it.tint }}>
                      <it.icon size={17} aria-hidden />
                    </span>
                    <span className="flex-1 text-[16px] font-medium">{it.label}</span>
                    <ChevronRight size={18} className="text-muted" aria-hidden />
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
        <UpdateButton className="mt-2" />
      </div>
    </div>
  );
}
