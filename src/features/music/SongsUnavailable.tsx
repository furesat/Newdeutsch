import { Link } from 'react-router-dom';
import { Music } from 'lucide-react';
import { useT } from '@/i18n';

/** Şarkılar hak incelemesi nedeniyle kapalıyken gösterilir (VITE_SONGS_AUDIO="off"). */
export function SongsUnavailable() {
  const { t } = useT();
  return (
    <div className="space-y-4 px-4 pb-8 pt-7">
      <Music size={36} className="text-muted" aria-hidden />
      <h1 className="text-2xl font-extrabold">{t('songs.offTitle')}</h1>
      <p className="text-muted">{t('songs.offText')}</p>
      <Link to="/dictionary" className="btn-secondary btn-md inline-flex">{t('songs.offDict')}</Link>
    </div>
  );
}
