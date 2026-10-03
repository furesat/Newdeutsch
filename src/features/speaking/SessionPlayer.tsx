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
import { getLang, translate, useT, type MessageKey } from '@/i18n';
import { SceneImage } from '@/components/ui/SceneImage';
import { PORTRAITS, PORTRAIT_BANNER_FOCUS } from '@/lib/scenes';
import { useCamUI } from '@/lib/camUI';

/** Blok adı + açıklaması (arayüz dilinde). */
export function blockLabel(kind: BlockKind): { title: string; desc: string } {
  const lang = getLang();
  return { title: translate(lang, `blk.${kind}.t` as MessageKey), desc: translate(lang, `blk.${kind}.d` as MessageKey) };
}

export function SessionPlayer({
  plan,
  onExit,
  onComplete,
  title,
}: {
  plan: PlanBlock[];
  onExit: () => void;
  /** Tüm bloklar bitince (özetten önce) bir kez çağrılır. */
  onComplete?: (results: BlockResult[]) => void | Promise<void>;
  title?: string;
}) {
  const { t } = useT();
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
  const label = blockLabel(block.kind);
  const header = <SubHeader title={label.title} subtitle={t('sess.block', { a: idx + 1, b: plan.length })} onBack={onExit} />;

  if (!running) {
    return (
      <div className="space-y-4 px-4 pb-8 pt-2">
        <SubHeader title={title ?? t('sess.today')} subtitle={t('sess.block', { a: idx + 1, b: plan.length })} onBack={onExit} />
        <ProgressBar value={(idx / plan.length) * 100} />
        <Card className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-wide text-muted">{t('sess.next')}</p>
          <p className="text-xl font-bold">{label.title}</p>
          <p className="text-sm text-muted">{label.desc}</p>
          <p className="text-xs text-muted">{t('sess.approx', { n: Math.round(block.estSeconds / 60) || 1 })}</p>
        </Card>
        <Button full size="lg" onClick={() => setRunning(true)}>
          {t('lab.start')}
        </Button>
        <ol className="space-y-1 text-sm text-muted">
          {plan.map((b, i) => (
            <li key={i} className={i === idx ? 'font-bold text-text' : i < idx ? 'line-through' : ''}>
              {i + 1}. {blockLabel(b.kind).title}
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
  const { t, locale } = useT();
  const cam = useCamUI();
  const latencies = results.flatMap((r) => r.latencies ?? []).sort((a, b) => a - b);
  const median = latencies.length ? latencies[Math.floor(latencies.length / 2)] : null;
  const noise = results.find((r) => r.kind === 'noise' && typeof r.thresholdDb === 'number');
  const blitz = results.filter((r) => r.kind === 'chunk-blitz');
  const knew = blitz.reduce((a, r) => a + (r.knew ?? 0), 0);
  const total = blitz.reduce((a, r) => a + (r.total ?? 0), 0);
  const cards = results.reduce((a, r) => a + (r.ratings?.length ?? 0), 0);
  return (
    <div className="grid min-h-[70dvh] place-items-center px-4">
      <Card className="w-full max-w-sm space-y-3 overflow-hidden text-center">
        {cam ? <SceneImage src={PORTRAITS.spaziergang} className="photo-tile-static -mx-4 -mt-4 mb-1 h-48" imgClassName={PORTRAIT_BANNER_FOCUS.spaziergang} /> : <PartyPopper size={44} className="mx-auto text-primary" />}
        <h2 className="text-2xl font-extrabold">{t('sess.done')}</h2>
        <ul className="space-y-1 text-sm">
          <li>{t('sess.blocks', { n: results.length })}</li>
          {median !== null && <li>{t('sess.median', { s: formatSeconds(median) })}</li>}
          {total > 0 && (
            <li>
              {t('sess.blitz', { a: knew, b: total })}
            </li>
          )}
          {cards > 0 && <li>{t('sess.cards', { n: cards })}</li>}
          {noise && <li>{t('sess.noise', { n: noise.thresholdDb!.toLocaleString(locale) })}</li>}
        </ul>
        <p className="text-xs text-muted">{t('sess.bye')}</p>
        <Button full onClick={onExit}>
          {t('sess.menu')}
        </Button>
      </Card>
    </div>
  );
}
