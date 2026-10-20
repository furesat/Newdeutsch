// "Herr Glitzer" — the show's own (fictional) host: glitter jacket, big moustache, microphone.
// Lines are German (learning content) with a translation in the UI language.
import type { UiLang } from '@/i18n';
import { cn } from '@/lib/utils';

export type HostEvent =
  | 'welcome'
  | 'roundStart'
  | 'multiplier'
  | 'bigHit'
  | 'miss'
  | 'bankrupt'
  | 'loseTurn'
  | 'joker'
  | 'win'
  | 'lose'
  | 'final'
  | 'finalWin'
  | 'finalLose'
  | 'showEnd'
  | 'record';

type Line = { de: string; tr: string; en: string };

export const HOST_LINES: Record<HostEvent, Line[]> = {
  welcome: [
    { de: 'Herzlich willkommen beim Glücksrad! Ich bin Herr Glitzer.', tr: "Çarkıfelek'e hoş geldin! Ben Bay Glitzer.", en: "Welcome to the Wheel of Fortune! I'm Mr Glitzer." },
    { de: 'Hallo und servus! Bist du bereit für die große Show?', tr: 'Merhaba! Büyük şova hazır mısın?', en: 'Hello and hi! Are you ready for the big show?' },
  ],
  roundStart: [
    { de: 'Auf geht’s in Runde {n}!', tr: 'Haydi {n}. tura!', en: 'On to round {n}!' },
    { de: 'Runde {n} – jetzt wird’s spannend!', tr: '{n}. tur – şimdi heyecan başlıyor!', en: 'Round {n} – now it gets exciting!' },
  ],
  multiplier: [{ de: 'Achtung: Jetzt gibt es mehr Punkte – mal {m}!', tr: 'Dikkat: Artık puanlar {m} katı!', en: 'Heads up: points are now ×{m}!' }],
  bigHit: [
    { de: 'Wahnsinn! Was für ein Treffer!', tr: 'İnanılmaz! Ne vuruş ama!', en: 'Amazing! What a hit!' },
    { de: 'Bravo, das läuft ja wie geschmiert!', tr: 'Bravo, her şey yağ gibi gidiyor!', en: 'Bravo, this is going like clockwork!' },
  ],
  miss: [
    { de: 'Leider nicht. Versuch’s noch einmal!', tr: 'Maalesef yok. Bir daha dene!', en: 'Sadly not. Try again!' },
    { de: 'Nicht dabei – aber nur Mut!', tr: 'Bu harf yok – ama cesaretini kaybetme!', en: 'Not in there – keep your courage!' },
  ],
  bankrupt: [
    { de: 'Autsch! Das tut weh!', tr: 'Ah! Bu acıttı!', en: 'Ouch! That hurts!' },
    { de: 'Oje, Bankrott! Aber Kopf hoch!', tr: 'Eyvah, iflas! Ama moralini bozma!', en: 'Oh no, bankrupt! Chin up!' },
  ],
  loseTurn: [{ de: 'Einmal aussetzen – das passiert den Besten!', tr: 'Bir tur pas – en iyilerin de başına gelir!', en: 'Lose a turn – happens to the best!' }],
  joker: [{ de: 'Ein Joker! Heute ist dein Glückstag!', tr: 'Joker! Bugün senin şanslı günün!', en: "A joker! It's your lucky day!" }],
  win: [
    { de: 'Richtig! Das Publikum tobt!', tr: 'Doğru! Seyirciler çılgına döndü!', en: 'Correct! The crowd goes wild!' },
    { de: 'Sehr gut gemacht!', tr: 'Çok iyi iş çıkardın!', en: 'Very well done!' },
  ],
  lose: [{ de: 'Schade! Aber die Show geht weiter!', tr: 'Yazık! Ama şov devam ediyor!', en: 'Too bad! But the show goes on!' }],
  final: [{ de: 'Das große Finale! Wähle drei Konsonanten und einen Vokal.', tr: 'Büyük final! Üç ünsüz ve bir ünlü seç.', en: 'The grand finale! Pick three consonants and one vowel.' }],
  finalWin: [{ de: 'Unglaublich! Du hast das Finale gewonnen!', tr: 'İnanılmaz! Finali kazandın!', en: 'Unbelievable! You won the finale!' }],
  finalLose: [{ de: 'Knapp daneben! Trotzdem eine tolle Show!', tr: 'Kıl payı! Yine de harika bir şovdu!', en: 'So close! Still a great show!' }],
  showEnd: [{ de: 'Danke fürs Mitspielen! Bis zum nächsten Mal!', tr: 'Oynadığın için teşekkürler! Bir dahaki sefere!', en: 'Thanks for playing! See you next time!' }],
  record: [{ de: 'Neuer Rekord! Applaus, Applaus!', tr: 'Yeni rekor! Alkışlar!', en: 'New record! Applause, applause!' }],
};

export interface HostSay {
  event: HostEvent;
  de: string;
  tr: string;
  en: string;
  key: number;
}

let seq = 0;
export function hostLine(event: HostEvent, vars: Record<string, string | number> = {}, rnd = Math.random): HostSay {
  const list = HOST_LINES[event];
  const l = list[Math.floor(rnd() * list.length)];
  const fill = (s: string) => Object.entries(vars).reduce((acc, [k, v]) => acc.split(`{${k}}`).join(String(v)), s);
  return { event, de: fill(l.de), tr: fill(l.tr), en: fill(l.en), key: ++seq };
}

export function HostFigure({ talking, className }: { talking: boolean; className?: string }) {
  return (
    <svg viewBox="0 0 120 150" className={cn('gr-host', className)} aria-hidden>
      <defs>
        <linearGradient id="gr-jacket" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#9B5DE5" />
          <stop offset="55%" stopColor="#6A1B9A" />
          <stop offset="100%" stopColor="#FFC83D" />
        </linearGradient>
        <radialGradient id="gr-skin" cx="0.45" cy="0.4" r="0.7">
          <stop offset="0%" stopColor="#FAD7B5" />
          <stop offset="100%" stopColor="#E3A97E" />
        </radialGradient>
      </defs>
      {/* Jacket + shoulders */}
      <path d="M14 150 Q16 104 60 98 Q104 104 106 150 Z" fill="url(#gr-jacket)" />
      {/* Glitter */}
      {[[28, 122], [44, 136], [82, 128], [94, 140], [72, 114], [36, 108], [88, 112]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={1.8} fill="#FFF3C4" className="gr-glitter" style={{ animationDelay: `${i * 0.23}s` }} />
      ))}
      {/* Shirt + lapels */}
      <path d="M48 99 L60 128 L72 99 Z" fill="#FFFFFF" />
      <path d="M48 99 L60 128 L42 112 Z M72 99 L60 128 L78 112 Z" fill="#2A0E61" opacity={0.6} />
      {/* Bow tie */}
      <path d="M50 102 L60 107 L50 112 Z M70 102 L60 107 L70 112 Z" fill="#FF4D6D" />
      <circle cx={60} cy={107} r={2.6} fill="#C9184A" />
      {/* Neck */}
      <rect x={53} y={86} width={14} height={14} rx={5} fill="#E3A97E" />
      {/* Head */}
      <ellipse cx={60} cy={60} rx={27} ry={31} fill="url(#gr-skin)" />
      <ellipse cx={33} cy={63} rx={4.5} ry={7} fill="#E3A97E" />
      <ellipse cx={87} cy={63} rx={4.5} ry={7} fill="#E3A97E" />
      {/* Slick hair with shine */}
      <path d="M33 54 Q31 26 58 25 Q88 24 88 52 Q80 36 64 37 Q50 33 42 44 Q38 48 33 54 Z" fill="#2B1B12" />
      <path d="M52 30 Q64 27 74 32" stroke="#6B4A36" strokeWidth={2.5} fill="none" strokeLinecap="round" />
      {/* Eyebrows (raised, showman) */}
      <path d="M43 49 Q49 44 55 48" stroke="#2B1B12" strokeWidth={2.6} fill="none" strokeLinecap="round" />
      <path d="M65 48 Q71 44 77 49" stroke="#2B1B12" strokeWidth={2.6} fill="none" strokeLinecap="round" />
      {/* Eyes with twinkle */}
      <ellipse cx={49} cy={56} rx={3.4} ry={4} fill="#1A0840" />
      <ellipse cx={71} cy={56} rx={3.4} ry={4} fill="#1A0840" />
      <circle cx={50.2} cy={54.6} r={1.1} fill="#FFFFFF" />
      <circle cx={72.2} cy={54.6} r={1.1} fill="#FFFFFF" />
      {/* Cheeks */}
      <ellipse cx={42} cy={68} rx={5} ry={3} fill="#FF8C9E" opacity={0.45} />
      <ellipse cx={78} cy={68} rx={5} ry={3} fill="#FF8C9E" opacity={0.45} />
      {/* Nose */}
      <path d="M60 58 Q56 68 60 70 Q63 70 64 68" stroke="#C98B62" strokeWidth={2} fill="none" strokeLinecap="round" />
      {/* Mouth: open when talking */}
      {talking ? (
        <ellipse cx={60} cy={80} rx={7} ry={5} fill="#7A1F2B" className="gr-talk" />
      ) : (
        <path d="M51 78 Q60 86 69 78" stroke="#7A1F2B" strokeWidth={2.6} fill="none" strokeLinecap="round" />
      )}
      {/* Big curled moustache */}
      <path d="M60 73 Q52 68 44 72 Q36 76 33 70 Q35 79 45 79 Q54 79 60 75 Q66 79 75 79 Q85 79 87 70 Q84 76 76 72 Q68 68 60 73 Z" fill="#3B2416" />
      {/* Microphone in hand */}
      <g transform="rotate(-18 96 112)">
        <rect x={93} y={104} width={6} height={28} rx={3} fill="#3F3F46" />
        <circle cx={96} cy={100} r={7.5} fill="#A1A1AA" />
        <path d="M89 100 h15 M96 93 v15" stroke="#71717A" strokeWidth={1} />
      </g>
      <ellipse cx={96} cy={126} rx={7} ry={6} fill="#E3A97E" />
    </svg>
  );
}

export function HostBar({ say, lang, talking, label }: { say: HostSay | null; lang: UiLang; talking: boolean; label: string }) {
  return (
    <div className="flex items-end gap-2" aria-live="polite" aria-label={label}>
      <div key={`f${say?.key ?? 0}`} className="gr-host-in shrink-0">
        <HostFigure talking={talking} className="h-20 w-16 md:h-24 md:w-20" />
      </div>
      {say && (
        <div key={`b${say.key}`} className="gr-bubble relative mb-3 min-w-0 max-w-md rounded-2xl rounded-bl-sm border-2 border-[#FFC83D] bg-white px-3 py-2 text-[#2A0E61] shadow-[0_6px_0_rgba(0,0,0,0.25)]">
          <p className="text-[11px] font-bold uppercase tracking-widest text-[#9B5DE5]">Herr Glitzer</p>
          <p lang="de" className="font-bold leading-snug">{say.de}</p>
          {lang !== 'de' && <p lang={lang} className="text-sm leading-snug text-[#2A0E61]/70">{say[lang]}</p>}
        </div>
      )}
    </div>
  );
}
