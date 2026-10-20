import { ArrowLeft } from 'lucide-react';
import { BackLink } from '@/components/ui/BackLink';
import { cn } from '@/lib/utils';
import { useGamesText } from './copy';

export function GameBackLink({ light }: { light?: boolean }) {
  const { gt } = useGamesText();
  return (
    <BackLink to="/spiele" className={cn('inline-flex items-center gap-1 text-sm font-semibold', light ? 'text-white/85 hover:text-white' : 'text-primary')}>
      <ArrowLeft size={16} aria-hidden /> {gt('back')}
    </BackLink>
  );
}
