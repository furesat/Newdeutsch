import { Link } from 'react-router-dom';
import { ChevronRight, Music, GraduationCap, BookOpenCheck, BookOpen, Languages, User, Settings } from 'lucide-react';
import { PageHeader } from '@/components/Layout';
import { useStore } from '@/store/useStore';

// iOS uygulamasının 5. sekmesi: alt çubuğa sığmayan bölümler (web'de de erişilebilir, noindex).
export default function More() {
  const level = useStore((s) => s.settings.level);
  const groups = [
    {
      title: 'Öğren',
      items: [
        { to: '/music', label: 'Müzik ile Almanca', icon: Music, tint: '#F2789A' },
        level === 'C1'
          ? { to: '/c1', label: 'C1 Müfredatı', icon: GraduationCap, tint: '#7C8CFF' }
          : { to: '/exam', label: 'Sınav Provası', icon: GraduationCap, tint: '#7C8CFF' },
        { to: '/vocabulary', label: 'Kelime Haznesi', icon: BookOpenCheck, tint: '#6CC4B8' },
        { to: '/dictionary', label: 'Sözlük', icon: BookOpen, tint: '#F4A97A' },
        { to: '/grammar', label: 'Dil Bilgisi', icon: Languages, tint: '#5AC8FA' },
      ],
    },
    {
      title: 'Hesap',
      items: [
        { to: '/profile', label: 'Profil', icon: User, tint: '#9D8CFF' },
        { to: '/settings', label: 'Ayarlar', icon: Settings, tint: '#8E8E96' },
      ],
    },
  ];

  return (
    <div className="pb-6">
      <PageHeader title="Daha fazla" />
      <div className="space-y-6 px-4">
        {groups.map((g) => (
          <section key={g.title} aria-labelledby={`more-${g.title}`}>
            <h2 id={`more-${g.title}`} className="mb-2 px-1 text-[13px] font-semibold uppercase tracking-wide text-muted">
              {g.title}
            </h2>
            <ul className="card divide-y divide-border overflow-hidden p-0">
              {g.items.map((it) => (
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
      </div>
    </div>
  );
}
