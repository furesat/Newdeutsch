import { useEffect, useState } from 'react';
import { AudioLines, BriefcaseBusiness, Ear, Phone, Gauge, Headphones, MessageSquareWarning, Presentation, Repeat, Timer, Zap } from 'lucide-react';
import { DIALECT_ITEMS, SPEAKING_CHUNKS } from '@/content/speaking';
import { getAttemptsSince, getCardsForModule, loadLabModel, saveLabModel } from '@/lib/db';
import { isDue } from '@/lib/srs';
import { BLITZ_ROUND_SIZE, BLITZ_SECONDS, formatSeconds, latencyTrend, pickNewChunks } from '@/lib/speaking';
import { applyBlockResult, planSession, type BlockResult, type PlanBlock, type SessionMinutes } from '@/lib/labPlanner';
import { SKILL_IDS, SKILL_LABELS, type LearnerModel } from '@/lib/labModel';
import { ReflexSession } from '@/features/speaking/Reflex';
import { BlitzSession, ChunkSession, DialectList, SubHeader } from '@/features/speaking/drills';
import { SessionPlayer } from '@/features/speaking/SessionPlayer';
import { AiAccessCard } from '@/features/speaking/AiAccessCard';
import { LobbyNoiseSession } from '@/features/speaking/LobbyNoise';
import { InterruptSession } from '@/features/speaking/Interrupt';
import { ExplainSession } from '@/features/speaking/Explain';
import { ShadowSession } from '@/features/speaking/Shadow';
import { WorkReplay } from '@/features/speaking/WorkReplay';
import { LiveConversationSession } from '@/features/speaking/LiveConversation';
import { PageHeader } from '@/components/Layout';
import { Card } from '@/components/ui/primitives';
import { useStore } from '@/store/useStore';
import { cn } from '@/lib/utils';

type Mode = 'home' | 'session' | 'reflex' | 'interrupt' | 'explain' | 'shadow' | 'replay' | 'live' | 'noise' | 'chunks' | 'blitz' | 'dialect';

const DURATIONS: SessionMinutes[] = [5, 15, 30];

export default function Speaking() {
  const [mode, setMode] = useState<Mode>('home');
  const [plan, setPlan] = useState<PlanBlock[]>([]);
  const [planning, setPlanning] = useState(false);
  const back = () => setMode('home');

  async function startSession(minutes: SessionMinutes) {
    setPlanning(true);
    try {
      const now = Date.now();
      const [model, cards] = await Promise.all([loadLabModel(), getCardsForModule('speak')]);
      // Kalıp tekrarı için hazır kart = vadesi gelenler + bugün eklenecek yeni kalıplar.
      const ready = cards.filter((c) => isDue(c, now)).length + pickNewChunks(SPEAKING_CHUNKS, cards, now).length;
      setPlan(planSession(minutes, model, { dueCount: ready }));
      setMode('session');
    } finally {
      setPlanning(false);
    }
  }

  if (mode === 'session') return <SessionPlayer plan={plan} onExit={back} />;
  if (mode === 'reflex') return <ReflexSession header={<SubHeader title="Reflex" onBack={back} />} />;
  if (mode === 'interrupt') return <InterruptSession header={<SubHeader title="Söz kesme" onBack={back} />} />;
  const saveAndBack = (r: BlockResult) => {
    void loadLabModel()
      .then((m) => saveLabModel(applyBlockResult(m, r)))
      .catch(() => {})
      .finally(back);
  };

  if (mode === 'explain') return <ExplainSession header={<SubHeader title="Explain It" onBack={back} />} onDone={saveAndBack} />;
  if (mode === 'live') return <LiveConversationSession header={<SubHeader title="Gespräch Live" onBack={back} />} />;
  if (mode === 'replay') return <WorkReplay header={<SubHeader title="Bugün takıldım" onBack={back} />} />;
  if (mode === 'shadow') return <ShadowSession header={<SubHeader title="Shadow & Rebuild" onBack={back} />} onDone={saveAndBack} />;
  if (mode === 'noise')
    return (
      <LobbyNoiseSession
        header={<SubHeader title="Lobby Noise" onBack={back} />}
        onDone={saveAndBack}
      />
    );
  if (mode === 'chunks') return <ChunkSession onBack={back} />;
  if (mode === 'blitz') return <BlitzSession onBack={back} />;
  if (mode === 'dialect') return <DialectList onBack={back} />;

  return (
    <div className="space-y-4 px-4 pb-8 pt-2">
      <PageHeader title="Speaking Lab" subtitle="Bildiğin Almancayı hızlandır" />

      <section aria-labelledby="lab-start" className="space-y-2">
        <h2 id="lab-start" className="text-sm font-bold uppercase tracking-wide text-muted">
          Bugün ne kadar vaktin var?
        </h2>
        <div className="grid grid-cols-4 gap-2">
          {DURATIONS.map((m) => (
            <button
              key={m}
              type="button"
              disabled={planning}
              onClick={() => void startSession(m)}
              className="rounded-xl bg-primary py-4 text-lg font-extrabold text-white shadow-soft transition-transform active:scale-95 disabled:opacity-60"
            >
              {m} dk
            </button>
          ))}
          <button
            type="button"
            onClick={() => document.getElementById('lab-modules')?.scrollIntoView({ behavior: 'smooth' })}
            className="rounded-xl border border-border bg-surface py-4 text-lg font-extrabold transition-transform active:scale-95"
          >
            Frei
          </button>
        </div>
        <p className="text-xs text-muted">Seçtiğin süreye göre günün en değerli egzersizleri otomatik seçilir. 5 dk da tam gündür.</p>
      </section>

      <button
        type="button"
        onClick={() => setMode('replay')}
        className="flex w-full items-center gap-3 rounded-2xl border border-border bg-surface p-3 text-left transition-transform active:scale-[0.99]"
      >
        <BriefcaseBusiness size={22} className="shrink-0 text-primary" />
        <span className="min-w-0 flex-1">
          <span className="block font-bold">Bugün takıldım</span>
          <span className="block text-xs text-muted">İşte zorlandığın anı anlat; yarının kalıplarına dönüşsün.</span>
        </span>
      </button>

      <LatencyCard />
      <FocusCard />
      <AiAccessCard />

      <h2 id="lab-modules" className="pt-2 text-sm font-bold uppercase tracking-wide text-muted">
        Modüller
      </h2>
      <ModeCard
        icon={<Phone size={22} />}
        title="Gespräch Live"
        desc="Gemini ile gerçek zamanlı sesli rol oyunu: misafir, şef ya da meslektaş."
        onClick={() => setMode('live')}
      />
      <ModeCard
        icon={<Zap size={22} />}
        title="Reflex"
        desc="Durum ya da konuşma işlevi gör, 3 saniye içinde başla. Tepki süren ölçülür."
        onClick={() => setMode('reflex')}
      />
      <ModeCard
        icon={<MessageSquareWarning size={22} />}
        title="Söz kesme"
        desc="Sen anlatırken misafir araya girer; ne kadar hızlı toparladığın ölçülür."
        onClick={() => setMode('interrupt')}
      />
      <ModeCard
        icon={<Presentation size={22} />}
        title="Explain It"
        desc="Karmaşık bir olayı 120 → 90 → 60 sn'de anlat; akıcılığın ölçülür, kendini dinlersin."
        onClick={() => setMode('explain')}
      />
      <ModeCard
        icon={<AudioLines size={22} />}
        title="Shadow & Rebuild"
        desc="Dinle, konuşmacıyla birlikte tekrar et, sonra aynı fikri kendi cümlelerinle kur."
        onClick={() => setMode('shadow')}
      />
      <ModeCard
        icon={<Headphones size={22} />}
        title="Lobby Noise"
        desc="Resepsiyon uğultusunda misafiri anla. Gürültü seviyene göre ayarlanır."
        onClick={() => setMode('noise')}
      />
      <ModeCard
        icon={<Repeat size={22} />}
        title="Kalıp tekrarı"
        desc="Durumu gör, Almanca kalıbı sesli söyle, kontrol et."
        onClick={() => setMode('chunks')}
      />
      <ModeCard
        icon={<Timer size={22} />}
        title="Blitz"
        desc={`${BLITZ_ROUND_SIZE} cümle · her biri ${BLITZ_SECONDS} saniye. Düşünmeden konuşma alıştırması.`}
        onClick={() => setMode('blitz')}
      />
      <ModeCard
        icon={<Ear size={22} />}
        title="Salzburg kulağı"
        desc={`${DIALECT_ITEMS.length} Avusturya/lehçe ifadesi — sadece anlamak için.`}
        onClick={() => setMode('dialect')}
      />
      <p className="px-1 text-xs text-muted">Sırada: başlangıç ölçümü (Diagnostic) ve kişisel hata istatistikleri.</p>
    </div>
  );
}

/** En zayıf ölçülmüş beceri → bugünün odağı (henüz ölçüm yoksa gizli). */
function FocusCard() {
  const activeProfileId = useStore((s) => s.settings.activeProfileId);
  const [model, setModel] = useState<LearnerModel | null>(null);
  useEffect(() => {
    let alive = true;
    loadLabModel()
      .then((m) => alive && setModel(m))
      .catch(() => alive && setModel(null));
    return () => {
      alive = false;
    };
  }, [activeProfileId]);
  if (!model) return null;
  const measured = SKILL_IDS.filter((id) => model.skills[id].confidence > 0);
  if (!measured.length) return null;
  const weakest = [...measured].sort((a, b) => model.skills[a].score - model.skills[b].score)[0];
  return (
    <Card className="space-y-2 text-sm">
      <p className="font-bold">Beceri profili</p>
      <ul className="space-y-1.5">
        {measured.map((id) => (
          <li key={id}>
            <div className="flex justify-between text-xs">
              <span className={cn(id === weakest && 'font-bold text-warn')}>{SKILL_LABELS[id]}</span>
              <span className="tabular-nums">{Math.round(model.skills[id].score)}</span>
            </div>
            <div className="h-1.5 rounded-full bg-surface-2">
              <div className="h-1.5 rounded-full bg-teal" style={{ width: `${model.skills[id].score}%` }} />
            </div>
          </li>
        ))}
      </ul>
      <p className="text-xs text-muted">Bugünün odağı: {SKILL_LABELS[weakest]} — oturumlar bunu daha sık seçer.</p>
    </Card>
  );
}

function LatencyCard() {
  const activeProfileId = useStore((s) => s.settings.activeProfileId);
  const [trend, setTrend] = useState<ReturnType<typeof latencyTrend> | null>(null);

  useEffect(() => {
    let alive = true;
    const now = Date.now();
    getAttemptsSince(now - 14 * 86_400_000)
      .then((a) => alive && setTrend(latencyTrend(a, now)))
      .catch(() => alive && setTrend(null));
    return () => {
      alive = false;
    };
  }, [activeProfileId]);

  if (!trend) return null;
  return (
    <Card className="flex items-center gap-3">
      <Gauge size={22} className="shrink-0 text-teal" />
      <div className="min-w-0 flex-1 text-sm">
        <p className="font-bold">Tepki süresi (7 gün)</p>
        {trend.current === null ? (
          <p className="text-xs text-muted">Henüz ölçüm yok — Reflex ile başla.</p>
        ) : (
          <p className="text-xs text-muted">
            {trend.previous !== null ? `${formatSeconds(trend.previous)} → ` : ''}
            <span className="font-bold text-text">{formatSeconds(trend.current)}</span> · {trend.count} ölçüm
          </p>
        )}
      </div>
    </Card>
  );
}

function ModeCard({ icon, title, desc, onClick }: { icon: React.ReactNode; title: string; desc: string; onClick: () => void }) {
  return (
    <button type="button" onClick={onClick} className="block w-full text-left">
      <Card className="flex items-center gap-3 transition-transform hover:-translate-y-0.5">
        <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-primary text-white">{icon}</div>
        <div className="min-w-0 flex-1">
          <p className="font-bold">{title}</p>
          <p className="text-xs text-muted">{desc}</p>
        </div>
      </Card>
    </button>
  );
}
