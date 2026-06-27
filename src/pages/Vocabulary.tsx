import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { BookOpenCheck, Layers, Search, Star, RotateCcw } from 'lucide-react';
import { getDictionary } from '@/content/course';
import { PageHeader } from '@/components/Layout';
import { Button, Card, EmptyState } from '@/components/ui/primitives';
import { SpeakButton } from '@/components/ui/SpeakButton';
import { useStore } from '@/store/useStore';
import { normalizeLoose } from '@/lib/answer';
import { articleColor, cn } from '@/lib/utils';

export default function Vocabulary() {
  const level = useStore((s) => s.settings.level);
  const dict = useMemo(() => getDictionary(), [level]);
  const favorites = useStore((s) => s.settings.favorites);
  const toggleFav = useStore((s) => s.toggleFavorite);
  const words = useMemo(() => favorites.map((de) => dict.find((d) => d.de === de)).filter(Boolean), [dict, favorites]);
  const [q, setQ] = useState('');
  const [mode, setMode] = useState<'list' | 'cards'>('list');
  const [idx, setIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const filtered = useMemo(() => {
    const nq = normalizeLoose(q);
    if (!nq) return words;
    return words.filter((w) => normalizeLoose(w!.de).includes(nq) || normalizeLoose(w!.tr).includes(nq));
  }, [q, words]);

  const cardWords = q ? filtered : words;
  const current = cardWords.length ? cardWords[Math.min(idx, cardWords.length - 1)] : undefined;

  function nextCard() {
    if (!cardWords.length) return;
    setFlipped(false);
    setIdx((i) => (i + 1) % cardWords.length);
  }

  return (
    <div className="px-4 pb-4 pt-5">
      <PageHeader
        title="Kelime Haznesi"
        subtitle={`${words.length} kayıtlı kelime · detay, örnek ve kartlarla ezber`}
        right={<BookOpenCheck className="text-primary" />}
      />

      <div className="sticky top-0 z-10 -mx-4 space-y-2 bg-bg/95 px-4 pb-2 pt-1 backdrop-blur">
        <div className="relative">
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
          <input
            value={q}
            onChange={(e) => {
              setQ(e.target.value);
              setIdx(0);
              setFlipped(false);
            }}
            placeholder="Kaydedilen kelimelerde ara…"
            className="input pl-10"
            aria-label="Kelime haznesinde ara"
          />
        </div>
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => setMode('list')}
            className={cn('rounded-xl border px-3 py-2 text-sm font-bold', mode === 'list' ? 'border-primary bg-primary-soft text-primary' : 'border-border bg-surface')}
          >
            Detaylı liste
          </button>
          <button
            type="button"
            onClick={() => setMode('cards')}
            className={cn('rounded-xl border px-3 py-2 text-sm font-bold', mode === 'cards' ? 'border-primary bg-primary-soft text-primary' : 'border-border bg-surface')}
          >
            Kelime kartı
          </button>
        </div>
      </div>

      {words.length === 0 ? (
        <div className="mt-6">
          <EmptyState
            icon="⭐"
            title="Kelime haznen boş"
            desc="Sözlükte veya derslerde bir kelimenin yıldızına dokun; kelime tüm ayrıntılarıyla buraya eklensin. Derslerde kelimeye uzun basarak da ekleyebilirsin."
            action={<Link to="/dictionary" className="btn-primary btn-md">Sözlüğe git</Link>}
          />
        </div>
      ) : mode === 'cards' ? (
        <div className="mt-5 space-y-4">
          {current ? (
            <>
              <button
                type="button"
                onClick={() => setFlipped((f) => !f)}
                className="relative mx-auto h-72 w-full max-w-sm [perspective:1200px]"
                aria-label="Kelime kartını çevir"
              >
                <div className={cn('relative h-full w-full rounded-3xl transition-transform duration-500 [transform-style:preserve-3d]', flipped && '[transform:rotateY(180deg)]')}>
                  <Card className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-6 text-center [backface-visibility:hidden]">
                    <span className="text-xs font-semibold uppercase tracking-wide text-muted">Türkçe anlam</span>
                    <span className="text-3xl font-extrabold">{current.tr}</span>
                    <span className="mt-2 flex items-center gap-1 text-xs text-muted"><RotateCcw size={13} /> Almancasını görmek için dokun</span>
                  </Card>
                  <Card className="absolute inset-0 flex flex-col items-center justify-center gap-3 border-primary/40 bg-primary-soft p-6 text-center [backface-visibility:hidden] [transform:rotateY(180deg)]">
                    <span className="text-xs font-semibold uppercase tracking-wide text-primary">Almanca</span>
                    <div className="flex items-baseline gap-2">
                      {current.article && <span className={cn('text-lg font-bold', articleColor(current.article))}>{current.article}</span>}
                      <span className="text-3xl font-extrabold">{current.de.replace(/^(der|die|das)\s/, '')}</span>
                    </div>
                    {current.pron && <span className="text-sm text-muted">[{current.pron}]</span>}
                    <SpeakButton text={current.example?.de ?? current.de} size={28} />
                    {current.example && <p className="text-sm text-muted">{current.example.de} — {current.example.tr}</p>}
                  </Card>
                </div>
              </button>
              <div className="flex items-center justify-between text-sm text-muted">
                <span>{Math.min(idx, cardWords.length - 1) + 1} / {cardWords.length}</span>
                <span>Modül: {current.moduleTitle}</span>
              </div>
              <Button full size="lg" onClick={nextCard}>Sonraki kart</Button>
            </>
          ) : (
            <EmptyState icon="🔍" title="Sonuç yok" desc="Farklı bir arama dene." />
          )}
        </div>
      ) : filtered.length === 0 ? (
        <div className="mt-6"><EmptyState icon="🔍" title="Sonuç yok" desc="Farklı bir kelime ara." /></div>
      ) : (
        <ul className="mt-3 space-y-3">
          {filtered.map((w) => w && (
            <Card key={w.de} className="space-y-3 p-3">
              <div className="flex items-start gap-3">
                <SpeakButton text={w.example?.de ?? w.de} />
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-baseline gap-x-2">
                    {w.article && <span className={cn('text-sm font-bold', articleColor(w.article))}>{w.article}</span>}
                    <span className="font-semibold">{w.de.replace(/^(der|die|das)\s/, '')}</span>
                    {w.pron && <span className="text-xs text-muted">[{w.pron}]</span>}
                  </div>
                  <div className="text-sm text-muted">{w.tr}</div>
                </div>
                <button type="button" aria-label="Kelime haznesinden çıkar" onClick={() => toggleFav(w.de)} className="p-1 text-warn">
                  <Star size={18} fill="currentColor" />
                </button>
              </div>
              <div className="grid gap-2 rounded-2xl bg-surface-2 p-3 text-xs text-muted">
                <div><b className="text-text">Kaynak:</b> {w.moduleTitle}</div>
                {w.plural && <div><b className="text-text">Çoğul:</b> {w.plural}</div>}
                {w.example && <div><b className="text-text">Örnek:</b> {w.example.de} — {w.example.tr}</div>}
              </div>
            </Card>
          ))}
        </ul>
      )}

      <div className="mt-4 rounded-2xl border border-info/30 bg-info/10 p-3 text-sm text-info">
        <div className="mb-1 flex items-center gap-2 font-bold"><Layers size={16} /> Ezber ipucu</div>
        Önce kartta Türkçeden Almancayı hatırla, sonra sesi dinle ve örnek cümleyi yüksek sesle tekrarla.
      </div>
    </div>
  );
}
