// Lebendiges Wien — binanın üstünde süzülen 3D rozet: o yerin Viyana'daki simgesi (Melange fincanı, Viyana arması,
// Wiener Schnitzel, Brezel, Trafik gazetesi …). Rozet kalın bir madalyon olarak çizilir (kenar + ön yüz + parlama);
// hafifçe yüzer, azaltılmış harekette durur. Marka logosu yok; arma kamuya açık hanedanlık simgesidir.
import type { ReactNode } from 'react';
import type { BuildingKind } from '@/lib/brain/district';

/** İkonlar −9…9 kutusunda, rozet merkezine göre. */
const ICONS: Record<BuildingKind, ReactNode> = {
  // Sprachschule: açık kitap + konuşma balonu
  school: (
    <g>
      <path d="M-8 -3 Q-4 -6 0 -3 V7 Q-4 4 -8 7 Z" fill="#FFFFFF" stroke="#2E4C7E" strokeWidth={1} />
      <path d="M8 -3 Q4 -6 0 -3 V7 Q4 4 8 7 Z" fill="#F1F4FA" stroke="#2E4C7E" strokeWidth={1} />
      <path d="M-6 -1 H-2 M-6 1.5 H-2 M2 -1 H6 M2 1.5 H6" stroke="#9AA8C4" strokeWidth={0.7} />
      <path d="M1 -10 h8 a2 2 0 0 1 2 2 v3 a2 2 0 0 1 -2 2 h-4 l-2 2 v-2 h-2 a2 2 0 0 1 -2 -2 v-3 a2 2 0 0 1 2 -2 z" fill="#C8102E" />
      <text x={5} y={-6} textAnchor="middle" fontSize={3.6} fontWeight={900} fill="#FFFFFF" lang="de">Hallo</text>
    </g>
  ),
  // Kaffeehaus: Melange fincanı + tabak + su bardağı
  cafe: (
    <g>
      <ellipse cx={-1} cy={6} rx={8} ry={2.2} fill="#D9D2C4" stroke="#8C6B4A" strokeWidth={0.6} />
      <path d="M-7 -2 H5 L3.6 5 Q-1 7 -5.6 5 Z" fill="#FFFFFF" stroke="#8C6B4A" strokeWidth={0.8} />
      <ellipse cx={-1} cy={-2} rx={6} ry={1.6} fill="#E9D6B0" />
      <ellipse cx={-1} cy={-2.2} rx={3.6} ry={0.9} fill="#FFF7E6" />
      <path d="M5 -0.5 q3.5 0 3 3 q-0.4 2 -3.4 1.6" fill="none" stroke="#8C6B4A" strokeWidth={1} />
      <path d="M-3 -5 q-1.5 -2 0 -4 M1 -5 q-1.5 -2 0 -4" fill="none" stroke="#B9C2D6" strokeWidth={0.8} strokeLinecap="round" />
      <rect x={6.5} y={-8} width={3} height={7} rx={0.6} fill="#CFE6F3" stroke="#7FA6BF" strokeWidth={0.5} />
    </g>
  ),
  // Magistrat: Viyana arması (kırmızı kalkan, beyaz haç)
  amt: (
    <g>
      <path d="M-7 -8 H7 V0 Q7 6 0 9 Q-7 6 -7 0 Z" fill="#C8102E" stroke="#E9C46A" strokeWidth={1} />
      <rect x={-1.6} y={-8} width={3.2} height={16} fill="#FFFFFF" />
      <rect x={-7} y={-2.2} width={14} height={3.2} fill="#FFFFFF" />
      <path d="M-7 -8 H7 V0 Q7 6 0 9 Q-7 6 -7 0 Z" fill="none" stroke="#E9C46A" strokeWidth={1} />
    </g>
  ),
  // Familienhaus: ev + kalp
  home: (
    <g>
      <path d="M-8 0 L0 -7 L8 0 V8 H-8 Z" fill="#F0DCC2" stroke="#8E3A2E" strokeWidth={1} />
      <path d="M-9 0.5 L0 -8 L9 0.5" fill="none" stroke="#8E3A2E" strokeWidth={2} strokeLinejoin="round" />
      <path d="M0 6 C-5 2 -4 -2 -1.6 -1.6 Q-0.4 -1.4 0 0 Q0.4 -1.4 1.6 -1.6 C4 -2 5 2 0 6 Z" fill="#E85D75" />
    </g>
  ),
  // Bäckerei: Brezel
  bakery: (
    <g>
      <path
        d="M0 5 C-9 5 -10 -6 -4 -6 C0 -6 2 -1 0 2 C-2 -1 0 -6 4 -6 C10 -6 9 5 0 5 Z"
        fill="none"
        stroke="#B06A2C"
        strokeWidth={3}
        strokeLinejoin="round"
      />
      <path d="M-6 3 L-2 -1 M6 3 L2 -1" stroke="#B06A2C" strokeWidth={3} strokeLinecap="round" />
      {[[-6, -3], [-3, 4], [5, -4], [3, 3], [7, 0]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={0.6} fill="#FFFFFF" />)}
    </g>
  ),
  // Beisl: Wiener Schnitzel + limon dilimi
  restaurant: (
    <g>
      <ellipse cx={0} cy={1} rx={9.5} ry={6} fill="#FFFFFF" stroke="#9AA3AE" strokeWidth={0.8} />
      <path d="M-6 1 Q-6 -3 -1 -3.5 Q5 -4.5 6 0 Q6.5 4 0 4.5 Q-6 4.6 -6 1 Z" fill="#D9A441" stroke="#A8752A" strokeWidth={0.6} />
      {[[-3, 0], [0, -1.5], [2.5, 1], [-1, 2]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={0.7} fill="#B8862F" />)}
      <path d="M5 3 A3 3 0 0 1 9 -1 L5 3 Z" fill="#F4E04D" stroke="#C9B23A" strokeWidth={0.5} />
      <path d="M-8 -6 V-2 M-9 -6 V-3.5 M-7 -6 V-3.5" stroke="#9AA3AE" strokeWidth={0.6} />
    </g>
  ),
  // Supermarkt: alışveriş arabası
  shop: (
    <g>
      <path d="M-9 -6 H-6 L-3.5 4 H6 L8 -3 H-5" fill="none" stroke="#B3241D" strokeWidth={1.6} strokeLinejoin="round" />
      <rect x={-3.5} y={-4} width={10} height={5} fill="#E2B23C" />
      <rect x={-2} y={-6} width={3} height={3} fill="#3E8E41" />
      <rect x={2} y={-7} width={3} height={4} fill="#C8102E" />
      <circle cx={-2} cy={7} r={1.6} fill="#2B2B2B" />
      <circle cx={5} cy={7} r={1.6} fill="#2B2B2B" />
    </g>
  ),
  // Zinshaus: eski Viyana anahtarı
  flat: (
    <g transform="rotate(-35)">
      <circle cx={-5} cy={0} r={4} fill="none" stroke="#B8963F" strokeWidth={2} />
      <circle cx={-5} cy={0} r={1.4} fill="#B8963F" />
      <rect x={-1} y={-1} width={11} height={2} fill="#B8963F" />
      <rect x={6} y={1} width={1.8} height={3} fill="#B8963F" />
      <rect x={8.6} y={1} width={1.6} height={2.2} fill="#B8963F" />
    </g>
  ),
  // Bahnhof: tren önü
  station: (
    <g>
      <rect x={-7} y={-8} width={14} height={13} rx={3} fill="#C8102E" />
      <rect x={-5} y={-6} width={10} height={5} rx={1} fill="#CFE6F3" />
      <circle cx={-3.5} cy={2} r={1.2} fill="#FFE9A8" />
      <circle cx={3.5} cy={2} r={1.2} fill="#FFE9A8" />
      <rect x={-7} y={-1} width={14} height={1} fill="#FFFFFF" />
      <path d="M-5 5 L-8 9 M5 5 L8 9 M-6.5 7.5 H6.5" stroke="#5B6470" strokeWidth={1.2} />
    </g>
  ),
  // Kino: film kaydırağı + bant
  cinema: (
    <g>
      <circle cx={-1} cy={-1} r={7} fill="#2B2B2B" />
      {[0, 72, 144, 216, 288].map((a) => (
        <circle key={a} cx={-1 + 4 * Math.cos((a * Math.PI) / 180)} cy={-1 + 4 * Math.sin((a * Math.PI) / 180)} r={1.6} fill="#E6E9F5" />
      ))}
      <circle cx={-1} cy={-1} r={1} fill="#E6E9F5" />
      <path d="M5 4 Q8 6 9 9" fill="none" stroke="#2B2B2B" strokeWidth={2.4} />
      <path d="M5 4 Q8 6 9 9" fill="none" stroke="#FFD66B" strokeWidth={0.6} strokeDasharray="1 1" />
    </g>
  ),
  // Büro: evrak çantası
  office: (
    <g>
      <rect x={-8} y={-4} width={16} height={11} rx={2} fill="#6B4A2E" />
      <rect x={-3} y={-7} width={6} height={3.4} rx={1} fill="none" stroke="#6B4A2E" strokeWidth={1.4} />
      <rect x={-8} y={0} width={16} height={1.2} fill="#4E3521" />
      <rect x={-1.4} y={-0.6} width={2.8} height={2.6} rx={0.4} fill="#E9C46A" />
    </g>
  ),
  // Ordination: stetoskop
  doctor: (
    <g>
      <path d="M-5 -8 V-2 Q-5 3 0 3 Q5 3 5 -2 V-8" fill="none" stroke="#3F5A6E" strokeWidth={1.6} strokeLinecap="round" />
      <path d="M0 3 V5 Q0 9 4 9 Q7 9 7 5.5" fill="none" stroke="#3F5A6E" strokeWidth={1.6} />
      <circle cx={7} cy={3.8} r={2.6} fill="#B4C3CA" stroke="#3F5A6E" strokeWidth={1.2} />
      <circle cx={-5} cy={-8.4} r={1} fill="#3F5A6E" />
      <circle cx={5} cy={-8.4} r={1} fill="#3F5A6E" />
    </g>
  ),
  // Modegeschäft: askı + elbise
  clothes: (
    <g>
      <path d="M0 -8 q2 0 2 1.8 q0 1.2 -2 2 L-8 0 H8 L0 -4.2" fill="none" stroke="#5A3A4A" strokeWidth={1.2} strokeLinejoin="round" />
      <path d="M-3 0 L-6 9 H6 L3 0 Z" fill="#B4577F" />
      <path d="M-3 0 Q0 2 3 0" fill="none" stroke="#F4C6D7" strokeWidth={0.8} />
    </g>
  ),
  // Hotel: yatak + yıldız
  hotel: (
    <g>
      <rect x={-9} y={1} width={18} height={4} fill="#7A1F2B" />
      <rect x={-9} y={-5} width={2.4} height={12} fill="#5A3A28" />
      <rect x={6.6} y={-1} width={2.4} height={8} fill="#5A3A28" />
      <rect x={-6} y={-2} width={5} height={3} rx={1.2} fill="#FFFFFF" />
      <path d="M3 -8 l1 2 2.2 .3 -1.6 1.5 .4 2.2 -2 -1 -2 1 .4 -2.2 -1.6 -1.5 2.2 -.3 z" fill="#E9C46A" />
    </g>
  ),
  // Prüfungszentrum: mezuniyet kepi + sertifika
  exam: (
    <g>
      <rect x={-6} y={1} width={12} height={8} rx={1} fill="#FFF7E6" stroke="#B2A58B" strokeWidth={0.6} />
      <path d="M-4 4 H4 M-4 6 H2" stroke="#B2A58B" strokeWidth={0.7} />
      <circle cx={4} cy={7} r={1.4} fill="#C8102E" />
      <path d="M-9 -4 L0 -8 L9 -4 L0 0 Z" fill="#1E2340" />
      <path d="M-5 -2.4 V1 Q0 3 5 1 V-2.4" fill="#2B3150" />
      <path d="M8 -4 V2" stroke="#E9C46A" strokeWidth={0.8} />
      <circle cx={8} cy={2.4} r={0.9} fill="#E9C46A" />
    </g>
  ),
  // Bank: euro madeni para
  bank: (
    <g>
      <circle cx={0} cy={0} r={8} fill="#E9C46A" stroke="#B8963F" strokeWidth={1.2} />
      <circle cx={0} cy={0} r={6} fill="none" stroke="#C9A14A" strokeWidth={0.6} />
      <text x={0.4} y={3.6} textAnchor="middle" fontSize={10} fontWeight={900} fill="#8A6A2A">€</text>
    </g>
  ),
  // Stadtpark: ıhlamur ağacı + nota (Strauss)
  park: (
    <g>
      <rect x={-1.2} y={2} width={2.4} height={7} fill="#6B4A2E" />
      <circle cx={0} cy={-2} r={6} fill="#3B8048" />
      <circle cx={-3} cy={-4} r={3} fill="#4C9A5A" />
      <path d="M6 -9 V-3" stroke="#2B2B2B" strokeWidth={0.9} />
      <ellipse cx={4.8} cy={-2.6} rx={1.6} ry={1.1} fill="#2B2B2B" />
      <path d="M6 -9 q2 1 2 3" fill="none" stroke="#2B2B2B" strokeWidth={0.9} />
    </g>
  ),
  // Trafik: katlanmış gazete
  kiosk: (
    <g>
      <path d="M-8 -6 H6 V7 H-6 Q-8 7 -8 5 Z" fill="#F4F1E8" stroke="#6B6B6B" strokeWidth={0.7} />
      <path d="M6 -2 H8 V5 Q8 7 6 7" fill="#E6E1D4" stroke="#6B6B6B" strokeWidth={0.7} />
      <rect x={-6.4} y={-4.6} width={11} height={2.4} fill="#C8102E" />
      <rect x={-6.4} y={-1} width={5} height={4} fill="#9AA8C4" />
      <path d="M0 -0.5 H4.6 M0 1.2 H4.6 M0 3 H4.6 M-6.4 5 H4.6" stroke="#9A9A9A" strokeWidth={0.6} />
    </g>
  ),
  // Museum: ressam paleti + fırça
  museum: (
    <g>
      <path d="M0 -7 C7 -7 9 -1 7 2 C5.5 4 3 2.5 2 4.5 C1 7 -1 8 -4 7 C-9 5.5 -8 -7 0 -7 Z" fill="#E8D5B5" stroke="#9C7A4A" strokeWidth={0.7} />
      <circle cx={-3} cy={-3} r={1.4} fill="#C8102E" />
      <circle cx={1} cy={-4.4} r={1.4} fill="#2E86AB" />
      <circle cx={4.6} cy={-2} r={1.4} fill="#F4C430" />
      <circle cx={-4.4} cy={1.6} r={1.4} fill="#3E8E41" />
      <circle cx={0.6} cy={2.6} r={1.6} fill="#FFFFFF" stroke="#9C7A4A" strokeWidth={0.5} />
      <path d="M3 6 L9 -3" stroke="#6B4A2E" strokeWidth={1.2} strokeLinecap="round" />
    </g>
  ),
};

const R = 14;
const DEPTH = 3.6;

/** Süzülen madalyon: gölge, kenar (kalınlık), ön yüz, parlama. `delay` rozetler aynı anda zıplamasın diye. */
export function Emblem({ kind, x, y, delay = 0 }: { kind: BuildingKind; x: number; y: number; delay?: number }) {
  return (
    <g aria-hidden>
      <ellipse cx={x} cy={y + 26} rx={10} ry={3} fill="#000000" opacity={0.28} className="district-shadow" style={{ animationDelay: `${delay}s` }} />
      <g className="district-float" style={{ animationDelay: `${delay}s` }}>
        <g transform={`translate(${x} ${y}) scale(1.12)`}>
          {/* kenar: sağ alta kaydırılmış, koyu altın */}
          <ellipse cx={DEPTH} cy={DEPTH * 0.6} rx={R} ry={R} fill="#8A6A2A" />
          <rect x={0} y={-R + DEPTH * 0.6} width={DEPTH} height={2 * R} fill="#8A6A2A" />
          {/* ön yüz */}
          <circle r={R} fill="url(#district-emblem-face)" stroke="url(#district-emblem-rim)" strokeWidth={2} />
          <circle r={R - 2.6} fill="none" stroke="#FFFFFF" strokeOpacity={0.5} strokeWidth={0.6} />
          {ICONS[kind]}
          {/* parlama */}
          <path d={`M${-R * 0.72} ${-R * 0.25} A${R * 0.78} ${R * 0.78} 0 0 1 ${-R * 0.1} ${-R * 0.76}`} fill="none" stroke="#FFFFFF" strokeOpacity={0.7} strokeWidth={1.6} strokeLinecap="round" />
        </g>
      </g>
    </g>
  );
}

/** Madalyon renk geçişleri; District SVG'sinde bir kez tanımlanır. */
export function EmblemDefs() {
  return (
    <defs>
      <radialGradient id="district-emblem-face" cx="35%" cy="30%" r="80%">
        <stop offset="0%" stopColor="#FFFDF6" />
        <stop offset="70%" stopColor="#F1E4C6" />
        <stop offset="100%" stopColor="#D9C59A" />
      </radialGradient>
      <linearGradient id="district-emblem-rim" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#FFE9A8" />
        <stop offset="55%" stopColor="#C9A14A" />
        <stop offset="100%" stopColor="#8A6A2A" />
      </linearGradient>
    </defs>
  );
}
