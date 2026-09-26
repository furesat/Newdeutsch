// Lobby Noise (SPEAKING_LAB_SPEC §5.2): misafir cümlesi kalabalık uğultusu içinde,
// kontrollü SNR'de çalınır. Önce "Was hast du verstanden?", yanlışsa ikinci dinleme,
// sonra transcript (koltuk değneği değil, geri bildirim). Zorluk 2-down/1-up merdivenle ayarlanır.
import { useEffect, useRef, useState } from 'react';
import { Ear, Headphones, VolumeX } from 'lucide-react';
import { GUEST_LINES, SPEAKING_CHUNKS, type GuestLine } from '@/content/speaking';
import { addAttempt } from '@/lib/db';
import type { BlockResult } from '@/lib/labPlanner';
import { newStaircase, staircaseThreshold, stepStaircase, type Staircase } from '@/lib/noise';
import { LOBBY_VOICES, LobbyAudio, webAudioSupported } from '@/lib/noiseAudio';
import { Button, Card, ProgressBar } from '@/components/ui/primitives';
import { SpeakButton } from '@/components/ui/SpeakButton';
import { useStore } from '@/store/useStore';
import { cn } from '@/lib/utils';

type Phase = 'setup' | 'loading' | 'unavailable' | 'listening' | 'answer' | 'reveal' | 'done';

const NOT_UNDERSTOOD = 'Anlamadım';
/** Gürültüde anlamadığında kullanılacak onarım kalıbı (kalıp bankasından). */
const REPAIR = SPEAKING_CHUNKS.find((c) => c.id === 'rc-repair-01');

function shuffle<T>(arr: T[]): T[] {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function LobbyNoiseSession({
  header,
  count = 8,
  onDone,
}: {
  header: React.ReactNode;
  count?: number;
  onDone: (r: BlockResult) => void;
}) {
  const markActive = useStore((s) => s.markActiveToday);
  const addXp = useStore((s) => s.addXp);
  const [round] = useState(() => shuffle(GUEST_LINES).slice(0, count));
  const [idx, setIdx] = useState(0);
  const [phase, setPhase] = useState<Phase>('setup');
  const [stair, setStair] = useState<Staircase>(() => newStaircase());
  const [listens, setListens] = useState(0);
  const [firstCorrect, setFirstCorrect] = useState<boolean | null>(null);
  const [picked, setPicked] = useState<string | null>(null);
  const [knew, setKnew] = useState(0);
  const [noiseKind, setNoiseKind] = useState<'babble' | 'pink' | null>(null);
  const audio = useRef<LobbyAudio | null>(null);
  const speech = useRef<AudioBuffer | null>(null);
  const itemStart = useRef(Date.now());

  useEffect(() => () => audio.current?.close(), []);

  const line: GuestLine | undefined = round[idx];
  const [options, setOptions] = useState<string[]>([]);

  async function loadItem(i: number) {
    const l = round[i];
    if (!l || !audio.current) return;
    setPhase('loading');
    setListens(0);
    setFirstCorrect(null);
    setPicked(null);
    setOptions([...shuffle([l.tr, ...l.distractors]), NOT_UNDERSTOOD]);
    itemStart.current = Date.now();
    try {
      speech.current = await audio.current.loadSpeech(l.de, LOBBY_VOICES[i % LOBBY_VOICES.length]);
      play();
    } catch {
      setPhase('unavailable');
    }
  }

  function play() {
    if (!audio.current || !speech.current) return;
    setPhase('listening');
    setListens((n) => n + 1);
    audio.current.play(speech.current, stair.snrDb, () => setPhase('answer'));
  }

  async function start() {
    if (!webAudioSupported()) {
      setPhase('unavailable');
      return;
    }
    const a = new LobbyAudio();
    audio.current = a;
    setPhase('loading');
    try {
      await a.resume();
      // Uğultu cümleleri: dinleme cümlelerinden bağımsız, kalıp bankasından.
      const babble = shuffle(SPEAKING_CHUNKS.filter((c) => !c.de.includes('…')))
        .slice(0, LOBBY_VOICES.length)
        .map((c) => c.de);
      setNoiseKind(await a.prepareNoise(babble));
      await loadItem(0);
    } catch {
      setPhase('unavailable');
    }
  }

  async function choose(option: string) {
    if (!line) return;
    const correct = option === line.tr;
    setPicked(option);
    if (firstCorrect === null) {
      // Merdiven yalnızca ilk cevapla ilerler.
      setFirstCorrect(correct);
      setStair((s) => stepStaircase(s, correct));
      if (correct) setKnew((k) => k + 1);
      void addAttempt({
        id: `noise-${itemStart.current}-${line.id}`,
        exerciseType: 'noise-sentence',
        contentId: line.id,
        startedAt: itemStart.current,
        durationMs: Date.now() - itemStart.current,
        metrics: { snrDb: stair.snrDb },
        correct,
      }).catch(() => {});
      if (!correct) return; // "Was hast du verstanden?" → ikinci dinleme
    }
    setPhase('reveal');
  }

  function next() {
    if (idx + 1 >= round.length) {
      audio.current?.stop();
      markActive();
      addXp(knew * 2);
      setPhase('done');
      return;
    }
    setIdx((i) => i + 1);
    void loadItem(idx + 1);
  }

  if (phase === 'setup') {
    return (
      <div className="space-y-4 px-4 pb-8 pt-2">
        {header}
        <Card className="space-y-2 text-sm">
          <p className="font-bold">Lobby Noise</p>
          <p className="text-muted">
            Misafir cümlesi resepsiyon uğultusu içinde çalınır. Anlamını seç; anlamazsan bir kez daha dinlersin, sonra metni
            görürsün. Doğru bildikçe gürültü artar, zorlandıkça azalır.
          </p>
          <p className="flex items-center gap-2 text-xs text-muted">
            <Headphones size={14} /> Kulaklıkla daha iyi olur. Ses servisi (Azure) gerekir.
          </p>
        </Card>
        <Button full size="lg" onClick={() => void start()}>
          <Ear size={18} className="mr-2" /> Başla ({round.length} cümle)
        </Button>
      </div>
    );
  }

  if (phase === 'unavailable') {
    return (
      <div className="space-y-4 px-4 pb-8 pt-2">
        {header}
        <Card className="space-y-2 text-center">
          <VolumeX size={36} className="mx-auto text-muted" />
          <p className="font-bold">Ses servisi şu an kullanılamıyor</p>
          <p className="text-sm text-muted">
            Gürültü eğitimi için sesin sunucudan (Azure) gelmesi gerekir; cihazın kendi sesiyle gürültü seviyesi ölçülemez.
            İnternet bağlantını kontrol et; sunucuda erişim kodu açıksa önce Speaking Lab ana ekranından kodunu gir.
          </p>
          <Button full onClick={() => onDone({ kind: 'noise', total: 0 })}>
            Devam
          </Button>
        </Card>
      </div>
    );
  }

  if (phase === 'done') {
    const threshold = staircaseThreshold(stair);
    return (
      <div className="space-y-4 px-4 pb-8 pt-2">
        {header}
        <Card className="space-y-3 text-center">
          <p className="text-sm text-muted">Gürültü eşiğin</p>
          <p className="text-3xl font-extrabold">{threshold.toLocaleString('tr-TR')} dB</p>
          <p className="text-sm text-muted">
            İlk dinlemede {knew} / {round.length} doğru. Eşik ne kadar düşükse o kadar gürültülü ortamda anlıyorsun.
          </p>
          {noiseKind === 'pink' && <p className="text-xs text-muted">Bu turda uğultu yerine düz gürültü kullanıldı.</p>}
          <Button full onClick={() => onDone({ kind: 'noise', thresholdDb: threshold, knew, total: round.length })}>
            Devam
          </Button>
        </Card>
      </div>
    );
  }

  return (
    <div className="flex min-h-[calc(100dvh-5rem)] flex-col px-4 pt-2">
      {header}
      <ProgressBar value={(idx / round.length) * 100} className="mb-2" />
      <p className="mb-4 text-xs text-muted">Seviye: {stair.snrDb > 0 ? '+' : ''}{stair.snrDb} dB SNR</p>

      <Card className="space-y-3">
        {phase === 'loading' && <p className="py-6 text-center font-bold text-muted">Hazırlanıyor…</p>}
        {phase === 'listening' && (
          <p className="py-6 text-center text-lg font-bold" aria-live="polite">
            <Ear size={20} className="mr-2 inline" /> Dinle…
          </p>
        )}
        {(phase === 'answer' || phase === 'reveal') && (
          <>
            <p className="text-lg font-bold">
              {firstCorrect === false && phase === 'answer' ? 'Bir kez daha dinle — ne istedi?' : 'Was hast du verstanden?'}
            </p>
            <div className="grid gap-2">
              {options.map((o) => {
                const isRight = line && o === line.tr;
                return (
                  <button
                    key={o}
                    type="button"
                    disabled={phase === 'reveal'}
                    onClick={() => void choose(o)}
                    className={cn(
                      'rounded-xl border px-3 py-3 text-left text-sm font-semibold transition-colors',
                      phase === 'reveal' && isRight && 'border-teal bg-teal/15',
                      phase === 'reveal' && picked === o && !isRight && 'border-danger bg-danger/10',
                      phase !== 'reveal' && 'border-border hover:bg-surface-2',
                    )}
                  >
                    {o}
                  </button>
                );
              })}
            </div>
          </>
        )}
      </Card>

      {phase === 'reveal' && line && (
        <Card className="mt-4 space-y-2 border-primary/40 bg-primary-soft">
          <div className="flex items-start gap-2">
            <p className="flex-1 font-bold" lang="de">
              {line.de}
            </p>
            <SpeakButton text={line.de} size={22} />
          </div>
          <p className="text-sm text-muted">{line.tr}</p>
          {firstCorrect === false && REPAIR && (
            <p className="rounded-lg bg-surface p-2 text-sm">
              <span className="font-bold">İşte anlamadığında: </span>
              <span lang="de">{REPAIR.de}</span>
            </p>
          )}
        </Card>
      )}

      <div className="mt-auto pb-6 pt-5">
        {phase === 'answer' && firstCorrect === false && listens < 2 ? (
          <Button full size="lg" variant="secondary" onClick={play}>
            Tekrar dinle
          </Button>
        ) : phase === 'answer' && firstCorrect === false ? (
          <Button full size="lg" variant="secondary" onClick={() => setPhase('reveal')}>
            Metni göster
          </Button>
        ) : phase === 'reveal' ? (
          <Button full size="lg" onClick={next}>
            {idx + 1 >= round.length ? 'Bitir' : 'Sonraki'}
          </Button>
        ) : null}
      </div>
    </div>
  );
}
