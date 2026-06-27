import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { BookOpenCheck, Layers, Search, Star, RotateCcw, Trash2 } from 'lucide-react';
import { PageHeader } from '@/components/Layout';
import { Button, Card, EmptyState } from '@/components/ui/primitives';
import { SpeakButton } from '@/components/ui/SpeakButton';
import { useStore } from '@/store/useStore';
import { normalizeLoose } from '@/lib/answer';
import { articleColor, cn } from '@/lib/utils';

export default function Vocabulary() {
  const savedWords = useStore((s) => s.settings.savedWords);
  const removeWord = useStore((s) => s.removeWord);

  // En yeni eklenen en üstte.
  const words = useMemo(() => [...savedWords].sort((a, b) => b.addedAt - a.addedAt), [savedWords]);

  const [q, setQ] = useState('');
  const [mode, setMode] = useState<'list' | 'cards'>('list');
  const [statusFilter, setStatusFilter] = useState<'Tümü' | 'Yeni' | 'Öğreniliyor' | 'Tekrar edilmeli' | 'Öğrenildi' | 'Zor kelime'>('Tümü');
  const [idx, setIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const filtered = useMemo(() => {
    const nq = normalizeLoose(q);
    return words.filter((w) => {
      const matchesQuery = !nq || normalizeLoose(w.de).includes(nq) || (w.tr && normalizeLoose(w.tr).includes(nq));
      const matchesStatus = statusFilter === 'Tümü' || (w.status ?? 'Yeni') === statusFilter;
      return matchesQuery && matchesStatus;
    });
  }, [q, statusFilter, words]);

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
        subtitle={`${words.length} kayıtlı kelime · her yerden ekle, kartlarla ezberle`}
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
        <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar" aria-label="Kelime durumu filtresi">
          {(['Tümü', 'Yeni', 'Öğreniliyor', 'Tekrar edilmeli', 'Öğrenildi', 'Zor kelime'] as const).map((status) => (
            <button
              key={status}
              type="button"
              onClick={() => setStatusFilter(status)}
              className={cn(
                'shrink-0 rounded-full border px-3 py-1.5 text-xs font-bold',
                statusFilter === status ? 'border-primary bg-primary-soft text-primary' : 'border-border bg-surface text-muted',
              )}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      {words.length === 0 ? (
        <div className="mt-6">
          <EmptyState
            icon="⭐"
            title="Kelime haznen boş"
            desc="Sözlükte, derslerde, C1'de veya şarkı sözlerinde herhangi bir Almanca kelimeye dokun → menüden 'Hazneye Ekle'. Tüm eklediğin kelimeler burada toplanır."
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
                    <span className="text-3xl font-extrabold">{current.tr ?? '—'}</span>
                    <span className="mt-2 flex items-center gap-1 text-xs text-muted"><RotateCcw size={13} /> Almancasını görmek için dokun</span>
                  </Card>
                  <Card className="absolute inset-0 flex flex-col items-center justify-center gap-3 border-primary/40 bg-primary-soft p-6 text-center [backface-visibility:hidden] [transform:rotateY(180deg)]">
                    <span className="text-xs font-semibold uppercase tracking-wide text-primary">Almanca</span>
                    <div className="flex items-baseline gap-2">
                      {current.article && <span className={cn('text-lg font-bold', articleColor(current.article))}>{current.article}</span>}
                      <span className="text-3xl font-extrabold">{current.de.replace(/^(der|die|das)\s/, '')}</span>
                    </div>
                    {current.pron && <span className="text-sm text-muted">[{current.pron}]</span>}
                    <SpeakButton text={current.de} size={28} />
                  </Card>
                </div>
              </button>
              <div className="flex items-center justify-between text-sm text-muted">
                <span>{Math.min(idx, cardWords.length - 1) + 1} / {cardWords.length}</span>
                {current.source && <span>Kaynak: {current.source}</span>}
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
        <ul className="mt-3 space-y-2">
          {filtered.map((w) => (
            <Card key={w.de} className="flex items-start gap-3 p-3">
              <SpeakButton text={w.de} />
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-baseline gap-x-2">
                  {w.article && <span className={cn('text-sm font-bold', articleColor(w.article))}>{w.article}</span>}
                  <span className="font-semibold">{w.de.replace(/^(der|die|das)\s/, '')}</span>
                  {w.pron && <span className="text-xs text-muted">[{w.pron}]</span>}
                </div>
                {w.tr && <div className="text-sm text-muted">{w.tr}</div>}
                {w.source && <div className="mt-0.5 text-[11px] text-muted/80">Kaynak: {w.source}</div>}
                <div className="mt-1 flex flex-wrap gap-1.5">
                  <span className="chip bg-primary-soft text-primary">{w.status ?? 'Yeni'}</span>
                  {w.level && <span className="chip bg-surface-2 text-muted">{w.level}</span>}
                  {w.wordType && <span className="chip bg-surface-2 text-muted">{w.wordType}</span>}
                </div>
                {w.example && <div className="mt-1 text-xs italic text-muted">{w.example.de} — {w.example.tr}</div>}
              </div>
              <button type="button" aria-label="Hazneden çıkar" onClick={() => removeWord(w.de)} className="p-1 text-muted hover:text-danger">
                <Trash2 size={16} />
              </button>
            </Card>
          ))}
        </ul>
      )}

      <div className="mt-4 rounded-2xl border border-info/30 bg-info/10 p-3 text-sm text-info">
        <div className="mb-1 flex items-center gap-2 font-bold"><Layers size={16} /> İpucu</div>
        Herhangi bir Almanca kelimeye dokun (veya uzun bas / sağ tıkla) → menüden <Star size={13} className="-mt-0.5 inline" /> <b>Hazneye Ekle</b>. C1 derslerindeki, şarkılardaki ve sözlükteki tüm kelimeler buraya eklenebilir.
      </div>
    </div>
  );
}
