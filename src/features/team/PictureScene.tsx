import ART from '@/content/team/pictureArt.json';
import { cn } from '@/lib/utils';
import type { Scene } from './pictures';

const art = ART as Record<string, string>;

/** Tek resim (süs: anlamı düğmenin etiketi taşır). İçerik repodaki sabit dosyadır. */
export const Pic = ({ id, className }: { id: string; className?: string }) => <svg viewBox="0 0 32 32" aria-hidden className={className} dangerouslySetInnerHTML={{ __html: art[id] ?? '' }} />;

export function PictureScene({ scene }: { scene: Scene }) {
  if ('rel' in scene) {
    const thing = <Pic id={scene.pic} className={cn('shrink-0', scene.rel === 'neben' ? 'h-[40%] w-[40%]' : 'h-[38%] w-[38%]')} />;
    const at = <Pic id={scene.at} className={cn('shrink-0', scene.rel === 'neben' ? 'h-[58%] w-[58%]' : 'h-[58%] w-[58%]')} />;
    if (scene.rel === 'neben') return <span className="flex h-full w-full items-end justify-center gap-[2%] pb-[16%]">{at}{thing}</span>;
    return <span className="flex h-full w-full flex-col items-center justify-center">{scene.rel === 'auf' ? <>{thing}{at}</> : <>{at}{thing}</>}</span>;
  }
  if (scene.n === 1) return <span className="grid h-full w-full place-items-center"><Pic id={scene.pic} className="h-[68%] w-[68%]" /></span>;
  return (
    <span className="flex h-full w-full flex-wrap content-center items-center justify-center gap-[4%]">
      {Array.from({ length: scene.n }, (_, i) => <Pic key={i} id={scene.pic} className={cn(scene.n > 4 ? 'h-[28%] w-[28%]' : 'h-[36%] w-[36%]')} />)}
    </span>
  );
}
