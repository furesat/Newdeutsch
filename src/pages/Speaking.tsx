import { useEffect, useState } from 'react';
import { AudioLines, BriefcaseBusiness, Ear, Phone, Gauge, Headphones, MessageSquareWarning, Presentation, Repeat, Timer, Zap } from 'lucide-react';
import { DIALECT_ITEMS, SPEAKING_CHUNKS } from '@/content/speaking';
import { getAttemptsSince, getCardsForModule, loadLabModel, saveLabModel } from '@/lib/db';
import { isDue } from '@/lib/srs';
import { BLITZ_ROUND_SIZE, BLITZ_SECONDS, formatSeconds, latencyTrend, pickNewChunks } from '@/lib/speaking';
import { applyBlockResult, planSession, type BlockResult, type PlanBlock, type SessionMinutes } from '@/lib/labPlanner';
import { SKILL_IDS, topErrorTags, type LearnerModel } from '@/lib/labModel';
import { errorTagLabel } from '@/lib/labAi';
import { DIAGNOSTIC_PARTS, DIAGNOSTIC_REPEAT_MS, diagnosticMinutes } from '@/lib/labDiagnostic';
import { DiagnosticSession } from '@/features/speaking/Diagnostic';
import { ReflexSession } from '@/features/speaking/Reflex';
import { BlitzSession, ChunkSession, DialectList, SubHeader } from '@/features/speaking/drills';
import { SessionPlayer } from '@/features/speaking/SessionPlayer';
import { AiAccessCard } from '@/features/speaking/AiAccessCard';
import { SpeakerEarSession, SpeakerEarSetup } from '@/features/speaking/SpeakerEar';
import { VoiceStation } from '@/features/speaking/VoiceStation';
import type { EarOptions } from '@/lib/earTrainer';
import { LabPrivacyCard } from '@/features/speaking/LabPrivacyCard';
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
import { PRACTICE_COPY as copy } from '@/content/speaking/practiceCopy';
import { TransferMission } from '@/features/speaking/TransferMission';
import { NativeLabHero } from '@/features/native/NativeLabHero';
import { WeekSpeakCard } from '@/features/native/WeekSpeakCard';
import { weekSpeakMinutes } from '@/lib/dailyActivity';
import { useLiveQuery } from 'dexie-react-hooks';
import { useCamUI } from '@/lib/camUI';
import { useT, type MessageKey } from '@/i18n';

type Mode = 'home' | 'calm' | 'session' | 'reflex' | 'interrupt' | 'explain' | 'shadow' | 'replay' | 'live' | 'diagnostic' | 'noise' | 'chunks' | 'blitz' | 'dialect' | 'speakers';

const DURATIONS: SessionMinutes[] = [5, 15, 30];

function startOfDayAgo(days: number): number {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  d.setDate(d.getDate() - days);
  return d.getTime();
}

export default function Speaking() {
  const [mode, setMode] = useState<Mode>('home');
  const [plan, setPlan] = useState<PlanBlock[]>([]);
  const [planning, setPlanning] = useState(false);
  const [diagPart, setDiagPart] = useState(0);
  // Gizlilik kartında AI açılıp kapanınca erişim kartı yeniden okunur.
  const [aiKey, setAiKey] = useState(0);
  const cam = useCamUI();
  const { t, lang } = useT();
  const activeProfileId = useStore((s) => s.settings.activeProfileId);
  const weekAttempts = useLiveQuery(() => getAttemptsSince(startOfDayAgo(6)), [activeProfileId], []);
  const [earRun, setEarRun] = useState<{ opts: EarOptions; count: number; prefer: string[] } | null>(null);
  const [earStation, setEarStation] = useState(false);
  const back = () => {
    setEarRun(null);
    setEarStation(false);
    setMode('home');
  };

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
  if (mode === 'calm') return <ExplainSession practiceMode="calm" header={<SubHeader title={copy.title[lang]} onBack={back} />} onDone={back} />;
  if (mode === 'reflex') return <ReflexSession header={<SubHeader title="Reflex" onBack={back} />} />;
  if (mode === 'interrupt') return <InterruptSession header={<SubHeader title={t('lab.interrupt')} onBack={back} />} />;
  const saveAndBack = (r: BlockResult) => {
    void loadLabModel()
      .then((m) => saveLabModel(applyBlockResult(m, r)))
      .catch(() => {})
      .finally(back);
  };

  if (mode === 'explain') return <ExplainSession header={<SubHeader title="Explain It" onBack={back} />} onDone={saveAndBack} />;
  if (mode === 'diagnostic') return <DiagnosticSession part={diagPart} onExit={back} />;
  if (mode === 'live') return <LiveConversationSession header={<SubHeader title="Gespräch Live" onBack={back} />} />;
  if (mode === 'replay') return <WorkReplay header={<SubHeader title={t('lab.replay')} onBack={back} />} />;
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
  if (mode === 'speakers' && earStation)
    return <VoiceStation header={<SubHeader title={t('vs.title')} onBack={() => setEarStation(false)} />} />;
  if (mode === 'speakers')
    return earRun ? (
      <SpeakerEarSession
        header={<SubHeader title={t('lab.ear')} onBack={back} />}
        options={earRun.opts}
        count={earRun.count}
        prefer={earRun.prefer}
        onDone={(r) => {
          setEarRun(null);
          saveAndBack(r);
        }}
      />
    ) : (
      <SpeakerEarSetup header={<SubHeader title={t('lab.ear')} onBack={back} />} onStart={(opts, count, prefer) => setEarRun({ opts, count, prefer })}
        onStation={() => setEarStation(true)}
      />
    );

  const modules: { mode: Mode; icon: typeof Phone; title: string; desc: string; tint: string }[] = [
    { mode: 'live', icon: Phone, title: 'Gespräch Live', desc: copy.liveDesc[lang], tint: '#6CC4B8' },
    { mode: 'reflex', icon: Zap, title: 'Reflex', desc: t('lab.d.reflex'), tint: '#9D8CFF' },
    { mode: 'interrupt', icon: MessageSquareWarning, title: t('lab.interrupt'), desc: t('lab.d.interrupt'), tint: '#F2789A' },
    { mode: 'explain', icon: Presentation, title: 'Explain It', desc: t('lab.d.explain'), tint: '#F4A97A' },
    { mode: 'shadow', icon: AudioLines, title: 'Shadow & Rebuild', desc: t('lab.d.shadow'), tint: '#5AC8FA' },
    { mode: 'noise', icon: Headphones, title: 'Lobby Noise', desc: t('lab.d.noise'), tint: '#7C8CFF' },
    { mode: 'chunks', icon: Repeat, title: t('lab.chunks'), desc: t('lab.d.chunks'), tint: '#6CC4B8' },
    { mode: 'blitz', icon: Timer, title: 'Blitz', desc: t('lab.d.blitz', { n: BLITZ_ROUND_SIZE, s: BLITZ_SECONDS }), tint: '#FF8A5B' },
    { mode: 'speakers', icon: Ear, title: t('lab.ear'), desc: t('lab.d.ear'), tint: '#F2789A' },
    { mode: 'dialect', icon: Ear, title: t('lab.dialect'), desc: t('lab.d.dialect', { n: DIALECT_ITEMS.length }), tint: '#F4A97A' },
  ];
  const scrollToModules = () => document.getElementById('lab-modules')?.scrollIntoView({ behavior: 'smooth' });

  // Cam tasarımı: iOS uygulaması ve mobil web (masaüstü düzeni aşağıda).
  if (cam) {
    return (
      <div className="space-y-4 px-4 pb-8 pt-2 lg:mx-auto lg:max-w-2xl">
        <PageHeader title="Sprechen" subtitle={copy.subtitle[lang]} />
        <NativeLabHero durations={DURATIONS} planning={planning} onStart={(m) => void startSession(m)} onFree={scrollToModules} />
        <div className="grid grid-cols-2 gap-3">
          <button type="button" onClick={() => setMode('calm')} className="glass flex min-h-[104px] flex-col justify-between rounded-[24px] p-4 text-left">
            <span className="h-2.5 w-2.5 rounded-full bg-[#F4A97A]" aria-hidden />
            <span>
              <span className="block text-[16px] font-semibold leading-tight">{copy.title[lang]}</span>
              <span className="block text-[12px] text-muted">{copy.start[lang]}</span>
            </span>
          </button>
          <button type="button" onClick={() => setMode('replay')} className="glass flex min-h-[104px] flex-col justify-between rounded-[24px] p-4 text-left">
            <span className="h-2.5 w-2.5 rounded-full bg-[#F2789A]" aria-hidden />
            <span>
              <span className="block text-[16px] font-semibold leading-tight">{t('lab.replay')}</span>
              <span className="block text-[12px] text-muted">{t('lab.replaySub')}</span>
            </span>
          </button>
        </div>
        <WeekSpeakCard days={weekSpeakMinutes(weekAttempts)} />
        <TransferMission />
        <DiagnosticCard
          onStart={(part) => {
            setDiagPart(part);
            setMode('diagnostic');
          }}
        />
        <LatencyCard />
        <FocusCard />
        <AiAccessCard key={aiKey} />
        <h2 id="lab-modules" className="px-1 pt-2 text-[13px] font-semibold uppercase tracking-wide text-muted">
          {t('lab.modules')}
        </h2>
        <div className="grid grid-cols-2 gap-3">
          {modules.map((m) => (
            <button
              key={m.mode}
              type="button"
              onClick={() => setMode(m.mode)}
              className="glass flex min-h-[112px] flex-col justify-between rounded-[24px] p-4 text-left"
            >
              <span className="grid h-9 w-9 place-items-center rounded-xl text-white" style={{ background: m.tint }}>
                <m.icon size={18} aria-hidden />
              </span>
              <span className="block text-[16px] font-semibold leading-tight">{m.title}</span>
            </button>
          ))}
        </div>
        <LabPrivacyCard onAiChange={() => setAiKey((k) => k + 1)} />
      </div>
    );
  }

  return (
    <div className="space-y-4 px-4 pb-8 pt-2">
      <PageHeader title="Speaking Lab" subtitle={copy.subtitle[lang]} />

      <button type="button" onClick={() => setMode('calm')} className="block w-full text-left" aria-label={copy.start[lang]}>
        <Card className="space-y-2 border-primary/40 bg-primary-soft">
          <h2 className="text-lg font-bold">{copy.title[lang]}</h2>
          <p className="text-sm text-muted">{copy.intro[lang]}</p>
          <span className="block font-semibold text-primary">{copy.start[lang]}</span>
        </Card>
      </button>

      <TransferMission />

      <section aria-labelledby="lab-start" className="space-y-2">
        <h2 id="lab-start" className="text-sm font-bold uppercase tracking-wide text-muted">
          {t('lab.howLong')}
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
              {t('lab.min', { n: m })}
            </button>
          ))}
          <button
            type="button"
            onClick={scrollToModules}
            className="rounded-xl border border-border bg-surface py-4 text-lg font-extrabold transition-transform active:scale-95"
          >
            Frei
          </button>
        </div>
        <p className="text-xs text-muted">{t('lab.autoPick')}</p>
      </section>

      <button
        type="button"
        onClick={() => setMode('replay')}
        className="flex w-full items-center gap-3 rounded-2xl border border-border bg-surface p-3 text-left transition-transform active:scale-[0.99]"
      >
        <BriefcaseBusiness size={22} className="shrink-0 text-primary" />
        <span className="min-w-0 flex-1">
          <span className="block font-bold">{t('lab.replay')}</span>
          <span className="block text-xs text-muted">{t('lab.replayDesc')}</span>
        </span>
      </button>

      <DiagnosticCard
        onStart={(part) => {
          setDiagPart(part);
          setMode('diagnostic');
        }}
      />
      <LatencyCard />
      <FocusCard />
      <AiAccessCard key={aiKey} />

      <h2 id="lab-modules" className="pt-2 text-sm font-bold uppercase tracking-wide text-muted">
        {t('lab.modules')}
      </h2>
      {modules.map((m) => (
        <ModeCard key={m.mode} icon={<m.icon size={22} />} title={m.title} desc={m.desc} onClick={() => setMode(m.mode)} />
      ))}
      <LabPrivacyCard onAiChange={() => setAiKey((k) => k + 1)} />
      <p className="px-1 text-xs text-muted">{t('lab.shortDay')}</p>
    </div>
  );
}

function useLabModel(): LearnerModel | null {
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
  return model;
}

/** Başlangıç ölçümü: sıradaki parça ya da 6 hafta sonra tekrar önerisi. */
function DiagnosticCard({ onStart }: { onStart: (part: number) => void }) {
  const model = useLabModel();
  const { t } = useT();
  if (!model) return null;
  const { partsDone, completedAt } = model.diagnostic;
  const due = partsDone >= 3 && completedAt !== undefined && Date.now() - completedAt > DIAGNOSTIC_REPEAT_MS;
  if (partsDone >= 3 && !due) return null;
  const part = partsDone >= 3 ? 0 : partsDone;
  return (
    <button type="button" onClick={() => onStart(part)} className="block w-full text-left">
      <Card className="space-y-1 border-primary/40 bg-primary-soft transition-transform hover:-translate-y-0.5">
        <p className="font-bold">{due ? t('lab.rediag') : t('lab.diag')}</p>
        <p className="text-xs text-muted">
          {t('lab.diagLine', { t: t(`lab.diag.${part}` as MessageKey), m: diagnosticMinutes(DIAGNOSTIC_PARTS[part]), p: part + 1 })}
        </p>
      </Card>
    </button>
  );
}

/** Beceri profili + bugünün odağı + sık hatalar (henüz ölçüm yoksa gizli). */
function FocusCard() {
  const model = useLabModel();
  const { t, lang } = useT();
  const skill = (id: string) => t(`skill.${id}` as MessageKey);
  if (!model) return null;
  const complete = model.diagnostic.partsDone >= 3;
  const measured = SKILL_IDS.filter((id) => model.skills[id].confidence > 0);
  const errors = topErrorTags(model);
  if (!measured.length && !errors.length) return null;
  const shown = complete ? SKILL_IDS : measured;
  const weakest = [...measured].sort((a, b) => model.skills[a].score - model.skills[b].score)[0];
  return (
    <Card className="space-y-2 text-sm">
      <p className="font-bold">{t('lab.skills')}</p>
      <p className="text-sm text-muted">{copy.measures[lang]}</p>
      <ul className="space-y-1.5">
        {shown.map((id) => {
          const ok = model.skills[id].confidence > 0;
          return (
            <li key={id}>
              <div className="flex justify-between text-xs">
                <span className={cn(id === weakest && 'font-bold text-warn')}>{skill(id)}</span>
                <span className="tabular-nums">{ok ? Math.round(model.skills[id].score) : t('lab.notMeasured')}</span>
              </div>
              <div className="h-1.5 rounded-full bg-surface-2">
                <div className="h-1.5 rounded-full bg-teal" style={{ width: `${ok ? model.skills[id].score : 0}%` }} />
              </div>
            </li>
          );
        })}
      </ul>
      {weakest && <p className="text-xs text-muted">{t('lab.focus', { s: skill(weakest) })}</p>}
      {errors.length > 0 && (
        <p className="text-xs text-muted">
          {t('lab.errors', { list: errors.map((e) => `${errorTagLabel(e)} ×${model.errorStats[e]?.count ?? 0}`).join(' · ') })}
        </p>
      )}
    </Card>
  );
}

function LatencyCard() {
  const { t } = useT();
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

  if (!trend || trend.current === null) return null;
  return (
    <Card className="flex items-center gap-3">
      <Gauge size={22} className="shrink-0 text-teal" />
      <div className="min-w-0 flex-1 text-sm">
        <p className="font-bold">{t('lab.latency')}</p>
        {trend.current === null ? (
          <p className="text-xs text-muted">{t('lab.noLatency')}</p>
        ) : (
          <p className="text-xs text-muted">
            {trend.previous !== null ? `${formatSeconds(trend.previous)} → ` : ''}
            <span className="font-bold text-text">{formatSeconds(trend.current)}</span> · {t('lab.nMeasures', { n: trend.count })}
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
