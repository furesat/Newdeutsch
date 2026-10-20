// /spiele/:id — lazy-loads the chosen game (each game ships its own chunk, look and fonts).
import { Suspense, lazy } from 'react';
import { Navigate, useParams } from 'react-router-dom';
import { Skeleton } from '@/components/ui/primitives';
import { gameById } from '@/features/games/catalog';

const GAMES = {
  wortschatz: lazy(() => import('@/features/games/wortschatz/Wortschatz')),
  gluecksrad: lazy(() => import('@/features/games/gluecksrad/Gluecksrad')),
  sprachdetektiv: lazy(() => import('@/features/games/sprachdetektiv/Sprachdetektiv')),
  galgenmaennchen: lazy(() => import('@/features/games/galgenmaennchen/Galgenmaennchen')),
};

export default function GamePlay() {
  const { id } = useParams();
  const info = gameById(id);
  const Game = info && info.status === 'ready' ? GAMES[info.id as keyof typeof GAMES] : undefined;
  if (!Game) return <Navigate to="/spiele" replace />;
  return (
    <Suspense fallback={<div className="space-y-4 p-4 pt-8"><Skeleton className="h-10 w-1/2" /><Skeleton className="h-80 w-full" /></div>}>
      <Game />
    </Suspense>
  );
}
