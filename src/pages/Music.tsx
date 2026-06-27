import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Music, Sparkles, ArrowRight, Mic2, Gauge, Repeat } from 'lucide-react';
import { SONGS } from '@/content/songs';
import { PageHeader } from '@/components/Layout';
import { Card, Chip } from '@/components/ui/primitives';
import { cn } from '@/lib/utils';

const LEVELS = ['Tümü', 'A1', 'A2', 'B1'] as const;

export default function MusicLibrary() {
  const [level, setLevel] = useState<(typeof LEVELS)[number]>('Tümü');

  const songs = useMemo(
    () => (level === 'Tümü' ? SONGS : SONGS.filter((s) => s.level === level)),
    [level],
  );

  return (
    <div className="px-4 pb-6 pt-5">
      <PageHeader title="Müzik ile Almanca" subtitle="Şarkı sözleriyle, anlamlarıyla öğren" />

      {/* Nasıl çalışır? */}
      <Card className="mb-4 bg-gradient-to-br from-primary/10 to-surface">
        <div className="flex items-center gap-2 font-bold">
          <Sparkles size={18} className="text-primary" /> Şarkıyla öğrenmek neden işe yarar?
        </div>
        <p className="mt-1.5 text-sm text-muted">
          Melodi, kelimeleri ve cümle kalıplarını hafızana kazır. Her şarkıda satır satır
          Almanca + Türkçe sözler, dokununca çeviri, kelime kartları, dil bilgisi notları ve
          sözlerden üretilmiş alıştırmalar var.
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          <Chip className="bg-surface-2 text-muted"><Mic2 size={13} /> Karaoke sözler</Chip>
          <Chip className="bg-surface-2 text-muted"><Gauge size={13} /> Hız ayarı</Chip>
          <Chip className="bg-surface-2 text-muted"><Repeat size={13} /> Satır tekrarı</Chip>
        </div>
      </Card>

      {/* Seviye filtresi */}
      <div className="mb-3 flex gap-2 overflow-x-auto pb-1 no-scrollbar">
        {LEVELS.map((lv) => (
          <button
            key={lv}
            onClick={() => setLevel(lv)}
            className={cn(
              'shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-semibold',
              level === lv ? 'border-primary bg-primary-soft text-primary' : 'border-border bg-surface',
            )}
          >
            {lv}
          </button>
        ))}
      </div>

      <ul className="space-y-3">
        {songs.map((song) => (
          <li key={song.id}>
            <Link to={`/music/${song.slug}`}>
              <Card className="flex items-center gap-3 p-3 transition-transform hover:-translate-y-0.5">
                <div
                  className={cn(
                    'grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-gradient-to-br text-3xl',
                    song.gradient,
                  )}
                  aria-hidden
                >
                  {song.coverImage ? (
                    <img src={song.coverImage} alt="" className="h-full w-full rounded-2xl object-cover" />
                  ) : (
                    song.emoji
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <p className="truncate font-bold">{song.title}</p>
                    <span className="shrink-0 rounded-full bg-surface-2 px-1.5 py-0.5 text-[10px] font-bold text-muted">
                      {song.level}
                    </span>
                  </div>
                  <p className="truncate text-sm text-muted">
                    {song.artist} · {song.vocab.length} kelime
                  </p>
                  <div className="mt-1 flex flex-wrap gap-1">
                    {song.themes.slice(0, 3).map((t) => (
                      <span key={t} className="rounded-full bg-surface-2 px-2 py-0.5 text-[10px] font-semibold text-muted">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
                <ArrowRight size={18} className="shrink-0 text-muted" />
              </Card>
            </Link>
          </li>
        ))}
      </ul>

      <p className="mt-5 flex items-center justify-center gap-1.5 text-center text-xs text-muted">
        <Music size={13} /> {SONGS.length} şarkı · yeni mp3’ler eklendikçe burada görünecek
      </p>
    </div>
  );
}
