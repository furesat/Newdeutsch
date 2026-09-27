// Oturum oynatıcı (SPEAKING_LAB_SPEC §2.2): planlanan blokları sırayla çalıştırır,
// her blok sonunda kişisel profili günceller, sonda özet gösterir.
import { useState } from 'react';
import { PartyPopper } from 'lucide-react';
import { loadLabModel, saveLabModel } from '@/lib/db';
import { applyBlockResult, blockScore, type BlockKind, type BlockResult, type PlanBlock } from '@/lib/labPlanner';
import { adaptMix, recordBucketScore } from '@/lib/labModel';
import { formatSeconds } from '@/lib/speaking';
import { Button, Card, ProgressBar } from '@/components/ui/primitives';
import { ReflexSession } from './Reflex';
import { LobbyNoiseSession } from './LobbyNoise';
import { InterruptSession } from './Interrupt';
import { ExplainSession } from './Explain';
import { ShadowSession } from './Shadow';
import { EXPLAIN_TASKS } from '@/content/speaking';
import { BlitzSession, ChunkSession, DialectList, SubHeader } from './drills';
import { SpeakerEarSession } from './SpeakerEar';

export const BLOCK_LABELS: Record<BlockKind, { title: string; desc: string }> = {
  'reflex-situation': { title: 'Reflex · durumlar', desc: 'Resepsiyon durumu gör, 3 saniye içinde başla.' },
  'reflex-function': { title: 'Reflex · işlevler', desc: 'Konuşma işlevi gör („Zeit gewinnen"), kalıpla başla.' },
  'reflex-interrupt': { title: 'Söz kesme', desc: 'Anlatırken misafir araya girer; hemen toparla.' },
  'chunk-srs': { title: 'Kalıp tekrarı', desc: 'Vadesi gelen kalıpları sesli söyle.' },
  'chunk-blitz': { title: 'Blitz', desc: 'Türkçeyi gör, 5 saniyede Almancasını söyle.' },
  ear: { title: 'Salzburg kulağı', desc: 'Avusturya/lehçe ifadelerini tanı.' },
  shadow: { title: 'Shadow & Rebuild', desc: 'Dinle, birlikte konuş, sonra kendi cümlenle kur.' },
  explain: { title: 'Explain It', desc: 'Bir olayı 120 → 90 → 60 sn’de anlat.' },
  noise: { title: 'Lobby Noise', desc: 'Resepsiyon uğultusunda misafiri anla.' },
};

export function SessionPlayer({
  plan,
  onExit,
  onComplete,
  title = 'Bugünkü oturum',
}: {
  plan: PlanBlock[];
  onExit: () => void;
  /** Tüm bloklar bitince (özetten önce) bir kez çağrılır. */
  onComplete?: (results: BlockResult[]) => void | Promise<void>;
  title?: string;
}) {
  const [idx, setIdx] = useState(0);
  const [running, setRunning] = useState(false);
  const [results, setResults] = useState<BlockResult[]>([]);

  async function blockDone(r: BlockResult) {
    const all = [...results, r];
    setResults(all);
    const last = idx + 1 >= plan.length;
    try {
      let model = applyBlockResult(await loadLabModel(), r);
      const bucket = plan[idx]?.bucket;
      const score = blockScore(r);
      if (bucket && score !== null) model = recordBucketScore(model, bucket, score);
      // Oturum sonunda karışımı performansa göre ayarla (SPEAKING_LAB_SPEC §3.2).
      if (last) model = { ...adaptMix(model), sessions: model.sessions + 1 };
      await saveLabModel(model);
    } catch {
      // Profil güncellenemese de oturum devam eder.
    }
    if (last) await Promise.resolve(onComplete?.(all)).catch(() => {});
    setRunning(false);
    setIdx((i) => i + 1);
  }

  if (idx >= plan.length) return <SessionSummary results={results} onExit={onExit} />;

  const block = plan[idx];
  const label = BLOCK_LABELS[block.kind];
  const header = <SubHeader title={label.title} subtitle={`Blok ${idx + 1} / ${plan.length}`} onBack={onExit} />;

  if (!running) {
    return (
      <div className="space-y-4 px-4 pb-8 pt-2">
        <SubHeader title={title} subtitle={`Blok ${idx + 1} / ${plan.length}`} onBack={onExit} />
        <ProgressBar value={(idx / plan.length) * 100} />
        <Card className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-wide text-muted">Sıradaki</p>
          <p className="text-xl font-bold">{label.title}</p>
          <p className="text-sm text-muted">{label.desc}</p>
          <p className="text-xs text-muted">yaklaşık {Math.round(block.estSeconds / 60) || 1} dk</p>
        </Card>
        <Button full size="lg" onClick={() => setRunning(true)}>
          Başla
        </Button>
        <ol className="space-y-1 text-sm text-muted">
          {plan.map((b, i) => (
            <li key={i} className={i === idx ? 'font-bold text-text' : i < idx ? 'line-through' : ''}>
              {i + 1}. {BLOCK_LABELS[b.kind].title}
            </li>
          ))}
        </ol>
      </div>
    );
  }

  switch (block.kind) {
    case 'reflex-situation':
    case 'reflex-function':
      return (
        <ReflexSession
          key={idx}
          header={header}
          variant={block.kind === 'reflex-function' ? 'function' : 'situation'}
          count={block.count}
          onDone={blockDone}
        />
      );
    case 'reflex-interrupt':
      return <InterruptSession key={idx} header={header} count={block.count} onDone={blockDone} />;
    case 'chunk-srs':
      return <ChunkSession key={idx} onBack={onExit} limit={block.count} onDone={blockDone} />;
    case 'chunk-blitz':
      return <BlitzSession key={idx} onBack={onExit} limit={block.count} onDone={blockDone} />;
    case 'ear':
      return (
        <SpeakerEarSession
          key={idx}
          header={header}
          count={block.count}
          onDone={blockDone}
          fallback={<DialectList onBack={onExit} limit={block.count} onDone={blockDone} />}
        />
      );
    case 'shadow':
      return <ShadowSession key={idx} header={header} count={block.count} onDone={blockDone} />;
    case 'explain':
      return (
        <ExplainSession
          key={idx}
          header={header}
          task={EXPLAIN_TASKS[Math.floor(Math.random() * EXPLAIN_TASKS.length)]}
          onDone={blockDone}
        />
      );
    case 'noise':
      return <LobbyNoiseSession key={idx} header={header} count={block.count} onDone={blockDone} />;
  }
}

function SessionSummary({ results, onExit }: { results: BlockResult[]; onExit: () => void }) {
  const latencies = results.flatMap((r) => r.latencies ?? []).sort((a, b) => a - b);
  const median = latencies.length ? latencies[Math.floor(latencies.length / 2)] : null;
  const noise = results.find((r) => r.kind === 'noise' && typeof r.thresholdDb === 'number');
  const blitz = results.filter((r) => r.kind === 'chunk-blitz');
  const knew = blitz.reduce((a, r) => a + (r.knew ?? 0), 0);
  const total = blitz.reduce((a, r) => a + (r.total ?? 0), 0);
  const cards = results.reduce((a, r) => a + (r.ratings?.length ?? 0), 0);
  return (
    <div className="grid min-h-[70dvh] place-items-center px-4">
      <Card className="w-full max-w-sm space-y-3 text-center">
        <PartyPopper size={44} className="mx-auto text-primary" />
        <h2 className="text-2xl font-extrabold">Oturum tamamlandı!</h2>
        <ul className="space-y-1 text-sm">
          <li>{results.length} blok</li>
          {median !== null && <li>Ortanca tepki süresi: {formatSeconds(median)}</li>}
          {total > 0 && (
            <li>
              Blitz: {knew} / {total}
            </li>
          )}
          {cards > 0 && <li>{cards} kalıp tekrar edildi</li>}
          {noise && <li>Gürültü eşiği: {noise.thresholdDb!.toLocaleString('tr-TR')} dB</li>}
        </ul>
        <p className="text-xs text-muted">Kısa gün de sayılır. Yarın aynı saatte görüşürüz.</p>
        <Button full onClick={onExit}>
          Menüye dön
        </Button>
      </Card>
    </div>
  );
}
