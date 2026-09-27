// Gespräch Live (SPEAKING_LAB_SPEC §5.6): Gemini ile gerçek zamanlı sesli rol oyunu.
// Konuşma sırasında düzeltme yok; bitince döküm üzerinden tek ana hata geri bildirimi.
import { useEffect, useRef, useState } from 'react';
import { AlertCircle, Mic, PhoneOff } from 'lucide-react';
import { LIVE_ROLE_LABELS, LIVE_SCENARIOS, type LiveScenario } from '@/content/speaking';
import { AI_DISABLED_TEXT, AI_ERROR_TEXT, getAccessStatus, requestLiveToken, type AccessStatus, type AiError } from '@/lib/labAi';
import type { LiveEvent } from '@/lib/liveAudio';
import { LiveConversation as LiveClient, liveSupported } from '@/lib/liveClient';
import { Button, Card, Chip, EmptyState } from '@/components/ui/primitives';
import { useStore } from '@/store/useStore';
import { cn } from '@/lib/utils';
import { AiFeedback } from './AiFeedback';

type Stage = 'pick' | 'connecting' | 'live' | 'done' | 'error';

interface Turn {
  who: 'me' | 'ai';
  text: string;
}

/** Transkripsiyon parçalarını konuşmacı değiştikçe yeni satıra ekler. */
export function appendTurn(turns: Turn[], who: Turn['who'], piece: string): Turn[] {
  if (!piece) return turns;
  const last = turns[turns.length - 1];
  if (last && last.who === who) return [...turns.slice(0, -1), { who, text: `${last.text}${piece}` }];
  return [...turns, { who, text: piece.trimStart() }];
}

export function turnsToTranscript(turns: Turn[]): string {
  return turns.map((t) => `${t.who === 'me' ? 'REZEPTIONIST' : 'PARTNER'}: ${t.text.trim()}`).join('\n');
}

export function LiveConversationSession({ header }: { header: React.ReactNode }) {
  const markActive = useStore((s) => s.markActiveToday);
  const addXp = useStore((s) => s.addXp);
  const [status, setStatus] = useState<AccessStatus | null | undefined>(undefined);
  const [stage, setStage] = useState<Stage>('pick');
  const [scenario, setScenario] = useState<LiveScenario | null>(null);
  const [error, setError] = useState<AiError | 'mic' | 'connection' | null>(null);
  const [turns, setTurns] = useState<Turn[]>([]);
  const [showText, setShowText] = useState(false);
  const [left, setLeft] = useState(0);
  const client = useRef<LiveClient | null>(null);
  const deadline = useRef(0);
  const stageRef = useRef<Stage>('pick');
  stageRef.current = stage;

  useEffect(() => {
    let alive = true;
    void getAccessStatus().then((s) => alive && setStatus(s));
    return () => {
      alive = false;
      client.current?.stop();
    };
  }, []);

  // Oturum süresi (istemci tarafı üst sınır).
  useEffect(() => {
    if (stage !== 'live') return;
    const id = window.setInterval(() => {
      const ms = deadline.current - Date.now();
      setLeft(Math.max(0, Math.ceil(ms / 1000)));
      if (ms <= 0) client.current?.stop();
    }, 500);
    return () => window.clearInterval(id);
  }, [stage]);

  async function start(s: LiveScenario) {
    setScenario(s);
    setTurns([]);
    setError(null);
    setStage('connecting');
    const t = await requestLiveToken(s.id);
    if (typeof t === 'string') {
      setError(t);
      setStage('error');
      return;
    }
    const c = new LiveClient({
      onReady: () => {
        deadline.current = Date.now() + t.maxMinutes * 60_000;
        setLeft(t.maxMinutes * 60);
        setStage('live');
      },
      onEvent: (ev: LiveEvent) => {
        if (ev.inputText) setTurns((x) => appendTurn(x, 'me', ev.inputText!));
        if (ev.outputText) setTurns((x) => appendTurn(x, 'ai', ev.outputText!));
      },
      onClose: (reason) => {
        client.current = null;
        // Bağlanırken kapanırsa hata; konuşma başladıysa normal bitiş sayılır.
        if (reason === 'error' && stageRef.current === 'connecting') {
          setError('connection');
          setStage('error');
          return;
        }
        setStage('done');
      },
    });
    client.current = c;
    try {
      await c.start(t.token, t.model);
    } catch {
      c.stop();
      setError('mic');
      setStage('error');
    }
  }

  function end() {
    client.current?.stop();
  }

  useEffect(() => {
    if (stage !== 'done') return;
    markActive();
    addXp(10);
  }, [stage, markActive, addXp]);

  if (status === undefined) return <div className="px-4 pt-2">{header}</div>;
  if (!liveSupported() || !status || !status.configured || !status.liveConfigured || !status.authorized) {
    return (
      <div className="px-4 pt-2">
        {header}
        <EmptyState
          icon="🎙️"
          title="Canlı konuşma kullanılamıyor"
          desc={
            !liveSupported()
              ? 'Bu tarayıcı canlı ses bağlantısını desteklemiyor.'
              : !status
                ? AI_ERROR_TEXT.offline
                : status.disabled
                  ? AI_DISABLED_TEXT
                  : !status.configured || !status.liveConfigured
                    ? 'Sunucuda canlı konuşma ayarlı değil (GEMINI_API_KEY / GEMINI_LIVE_MODEL).'
                    : AI_ERROR_TEXT.unauthorized
          }
        />
      </div>
    );
  }

  if (stage === 'pick' || stage === 'error') {
    return (
      <div className="space-y-3 px-4 pb-8 pt-2">
        {header}
        <p className="text-sm text-muted">
          Gemini bir misafiri, şefini ya da meslektaşını oynar. Gerçek biri gibi konuşur, bazen sözünü keser ya da yanlış anlar.
          Konuşma sırasında düzeltme yok; bitince geri bildirim alırsın. Oturum en fazla birkaç dakika sürer.
        </p>
        {error && (
          <p className="flex items-start gap-2 text-sm text-danger" role="alert">
            <AlertCircle size={16} className="mt-0.5 shrink-0" />
            {error === 'mic'
              ? 'Mikrofona erişilemedi.'
              : error === 'connection'
                ? 'Canlı bağlantı kurulamadı. Biraz sonra tekrar dene.'
                : AI_ERROR_TEXT[error]}
          </p>
        )}
        <ul className="space-y-2">
          {LIVE_SCENARIOS.map((s) => (
            <li key={s.id}>
              <button type="button" className="block w-full text-left" onClick={() => void start(s)}>
                <Card className="space-y-1 transition-transform hover:-translate-y-0.5">
                  <div className="flex items-center gap-2">
                    <p className="flex-1 font-bold">{s.title}</p>
                    <Chip>{LIVE_ROLE_LABELS[s.role]}</Chip>
                  </div>
                  <p className="text-xs text-muted">{s.briefTr}</p>
                </Card>
              </button>
            </li>
          ))}
        </ul>
        <p className="text-[11px] text-muted">Konuşman canlı olarak Gemini'ye gönderilir; cihazda kayıt tutulmaz.</p>
      </div>
    );
  }

  if (stage === 'done' && scenario) {
    const transcript = turnsToTranscript(turns);
    return (
      <div className="space-y-4 px-4 pb-8 pt-2">
        {header}
        <Card className="space-y-2">
          <p className="text-lg font-bold">Konuşma bitti</p>
          <p className="text-sm text-muted">Hedef: {scenario.goalTr}</p>
          {turns.length > 0 ? (
            <ul className="max-h-72 space-y-1 overflow-y-auto text-sm" lang="de">
              {turns.map((t, i) => (
                <li key={i} className={cn(t.who === 'me' ? 'text-text' : 'text-muted')}>
                  <span className="font-semibold">{t.who === 'me' ? 'Sen' : LIVE_ROLE_LABELS[scenario.role]}:</span> {t.text}
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-muted">Döküm alınamadı.</p>
          )}
          {turns.some((t) => t.who === 'me') && (
            <AiFeedback
              transcript={transcript}
              task={{ kind: 'live', title: `${scenario.title}: ${scenario.goalTr}`, points: [scenario.goalTr] }}
            />
          )}
        </Card>
        <Button full onClick={() => setStage('pick')}>
          Yeni konuşma
        </Button>
      </div>
    );
  }

  return (
    <div className="flex min-h-[calc(100dvh-5rem)] flex-col px-4 pt-2">
      {header}
      {scenario && (
        <Card className="space-y-1">
          <div className="flex items-center gap-2">
            <p className="flex-1 font-bold">{scenario.title}</p>
            <Chip>{LIVE_ROLE_LABELS[scenario.role]}</Chip>
          </div>
          <p className="text-xs text-muted">{scenario.briefTr}</p>
          <p className="text-xs font-semibold">Hedef: {scenario.goalTr}</p>
        </Card>
      )}

      <div className="flex flex-1 flex-col items-center justify-center gap-3 py-6 text-center">
        <Mic size={44} className={cn(stage === 'live' ? 'text-teal' : 'text-muted')} />
        <p className="font-semibold" aria-live="polite">
          {stage === 'connecting' ? 'Bağlanıyor…' : 'Konuş — sen başlayabilirsin ya da karşındakini bekle.'}
        </p>
        {stage === 'live' && (
          <p className="tabular-nums text-sm text-muted">
            Kalan: {Math.floor(left / 60)}:{String(left % 60).padStart(2, '0')}
          </p>
        )}
      </div>

      {showText && turns.length > 0 && (
        <ul className="mb-3 max-h-48 space-y-1 overflow-y-auto rounded-xl bg-surface-2 p-2 text-sm" lang="de">
          {turns.slice(-6).map((t, i) => (
            <li key={i} className={t.who === 'me' ? '' : 'text-muted'}>
              <span className="font-semibold">{t.who === 'me' ? 'Sen' : 'Gemini'}:</span> {t.text}
            </li>
          ))}
        </ul>
      )}

      <div className="space-y-2 pb-6">
        <button type="button" className="w-full text-center text-xs font-semibold text-primary" onClick={() => setShowText((v) => !v)} aria-pressed={showText}>
          {showText ? 'Metni gizle (dinleme için daha iyi)' : 'Metni göster'}
        </button>
        <Button full size="lg" variant="danger" onClick={end}>
          <PhoneOff size={18} className="mr-2" /> Bitir
        </Button>
      </div>
    </div>
  );
}
