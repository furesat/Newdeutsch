// /spiele — DeutschDa games hub. Every card shows its game in the game's own font and colours.
import { Link } from 'react-router-dom';
import { ChevronRight, Clock } from 'lucide-react';
import { PageHeader } from '@/components/Layout';
import { cn } from '@/lib/utils';
import { useStore } from '@/store/useStore';
import { GAMES, type GameInfo } from '@/features/games/catalog';
import { useGameFonts } from '@/features/games/fonts';
import { useGamesText } from '@/features/games/copy';
import { loadBest } from '@/features/games/wordBank';

// Title fonts only, subset to the visible letters (tiny requests).
const TITLE_TEXT = GAMES.map((g) => Object.values(g.title).join('')).join('') + 'A1–C1B2→';

function useHubFonts() {
  // One request per family so a failing family never blocks the others.
  for (const g of GAMES) useGameFonts([g.font.family], TITLE_TEXT);
}

export default function Games() {
  useHubFonts();
  const { gt, lang } = useGamesText();
  const profileId = useStore((s) => s.settings.activeProfileId);
  const groups: { id: GameInfo['group']; title: string }[] = [
    { id: 'classic', title: gt('classic') },
    { id: 'mini', title: gt('mini') },
  ];
  return (
    <div className="pb-10">
      <PageHeader title={gt('hubTitle')} subtitle={gt('hubSubtitle')} />
      <div className="space-y-8 px-4">
        {groups.map((grp) => (
          <section key={grp.id} aria-labelledby={`games-${grp.id}`}>
            <h2 id={`games-${grp.id}`} className="mb-3 px-1 text-[13px] font-semibold uppercase tracking-wide text-muted">{grp.title}</h2>
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {GAMES.filter((g) => g.group === grp.id).map((g) => {
                const ready = g.status === 'ready';
                const best = ready ? loadBest(profileId, g.id) : 0;
                const body = (
                  <div
                    className={cn('relative flex h-full min-h-[11rem] flex-col overflow-hidden rounded-3xl p-5 shadow-lg transition', ready ? 'hover:-translate-y-1 hover:shadow-xl' : 'opacity-80')}
                    style={{ background: `linear-gradient(135deg, ${g.colors.from}, ${g.colors.to})`, color: g.colors.ink }}
                  >
                    <div aria-hidden className="absolute -right-8 -top-8 h-32 w-32 rounded-full opacity-30 blur-2xl" style={{ background: g.colors.accent }} />
                    <div className="relative flex items-start justify-between gap-2">
                      <span className="rounded-full px-2 py-0.5 text-[11px] font-bold" style={{ background: `${g.colors.accent}33`, color: g.colors.ink }}>{g.levels}</span>
                      {!ready && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-black/25 px-2 py-0.5 text-[11px] font-bold text-white">
                          <Clock size={12} aria-hidden /> {gt('soon')}
                        </span>
                      )}
                    </div>
                    <h3 className="relative mt-3 text-2xl leading-tight" style={{ fontFamily: g.font.css }}>{g.title[lang]}</h3>
                    <p className="relative mt-2 text-sm leading-relaxed opacity-85">{g.text[lang]}</p>
                    {ready && (
                      <span className="relative mt-auto flex items-center justify-between pt-4 text-sm font-bold">
                        <span className="opacity-80">{best > 0 ? gt('best', { n: best }) : ''}</span>
                        <span className="inline-flex items-center gap-1 rounded-full px-3 py-1.5" style={{ background: g.colors.accent, color: g.colors.from }}>
                          {gt('play')} <ChevronRight size={16} aria-hidden />
                        </span>
                      </span>
                    )}
                  </div>
                );
                return (
                  <li key={g.id}>
                    {ready && g.href ? (
                      // Own page (estate-wars.html): full navigation, not an in-app route.
                      <a href={g.href} className="block h-full rounded-3xl focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-primary">
                        {body}
                      </a>
                    ) : ready ? (
                      <Link to={`/spiele/${g.id}`} className="block h-full rounded-3xl focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-primary">
                        {body}
                      </Link>
                    ) : (
                      <div aria-disabled="true">{body}</div>
                    )}
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}


