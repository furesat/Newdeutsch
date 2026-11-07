// Lebendiges Wien phase 3b: mahalle görünümünde diyalog, modülün binasının içinde geçer.
// İç mekân bina türüne göre çizilir (Kaffeehaus tezgâhı, Ordination bekleme salonu, Bahnhof peronu …), konuşanlar
// sahnede durur (cinsiyet/rol: önlük, beyaz önlük, şapka); seçili satırın konuşanı konuşma balonuyla öne çıkar.
// Pencere şu anki Viyana gökyüzünü gösterir. Tamamen süs: diyalog metni ve sesi aynen altta kalır.
import type { ReactNode } from 'react';
import type { BuildingKind } from '@/lib/brain/district';
import { SKY_COLORS } from '@/lib/brain/sky';
import type { SpeakerGender } from '@/lib/azureSpeech';
import { useViennaSky } from './SkyScene';

const W = 360;
const H = 190;
const WALL_BOTTOM = 124;

const WALL: Partial<Record<BuildingKind, string>> = {
  cafe: '#E9DCC2', bakery: '#F3E6CC', restaurant: '#E6D2B0', shop: '#EEF1F4', clothes: '#F2E4EA', kiosk: '#EFE7DA',
  doctor: '#E4F0EE', amt: '#E7E5DF', bank: '#E5E2DA', exam: '#E8E3D6', office: '#E3E8EE', school: '#E8E0C8',
  station: '#D6D0C4', hotel: '#E8DCC4', home: '#F1E3CF', flat: '#EADBC6', cinema: '#2A1E33', museum: '#EDE7DA',
};
const FLOOR: Partial<Record<BuildingKind, string>> = {
  cafe: '#8A5A3C', bakery: '#B9A27E', restaurant: '#7A4E32', shop: '#C9CDD3', clothes: '#D8C7B8', kiosk: '#A8977E',
  doctor: '#C7D6D3', amt: '#B9B4A8', bank: '#A79E8C', exam: '#B2A58B', office: '#9AA6B2', school: '#A88A62',
  station: '#8E8A84', hotel: '#8C2F2F', home: '#B08A5E', flat: '#9C7A56', cinema: '#3E2A42', museum: '#C8BFAE',
};

const T = (x: number, y: number, s: string, size = 8, fill = '#2B2B2B', weight = 800) => (
  <text x={x} y={y} textAnchor="middle" fontSize={size} fontWeight={weight} fill={fill} lang="de">
    {s}
  </text>
);

function Window({ sky }: { sky: ReturnType<typeof useViennaSky> }) {
  const [top, bottom] = SKY_COLORS[sky.phase];
  return (
    <g>
      <rect x={268} y={16} width={66} height={56} rx={3} fill="#F4EFE6" />
      <defs>
        <linearGradient id="interior-window" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={top} />
          <stop offset="1" stopColor={bottom} />
        </linearGradient>
      </defs>
      <rect x={272} y={20} width={58} height={48} fill="url(#interior-window)" />
      {sky.phase === 'night' ? (
        <g>
          <circle cx={318} cy={32} r={5} fill="#F3EED8" />
          <circle cx={290} cy={28} r={0.8} fill="#FFFFFF" />
          <circle cx={302} cy={44} r={0.7} fill="#FFFFFF" />
        </g>
      ) : (
        <circle cx={sky.phase === 'day' ? 316 : 286} cy={sky.phase === 'day' ? 32 : 58} r={6} fill={sky.phase === 'day' ? '#FFE27A' : '#FFB36B'} />
      )}
      {sky.season === 'winter' && [[280, 40], [296, 56], [322, 50], [310, 24]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={1} fill="#FFFFFF" />)}
      <path d="M301 20 V68 M272 44 H330" stroke="#F4EFE6" strokeWidth={2.4} />
    </g>
  );
}

const Plant = ({ x }: { x: number }) => (
  <g>
    <rect x={x - 6} y={104} width={12} height={14} rx={2} fill="#B5643B" />
    {[[-6, -8], [0, -14], [6, -8], [-3, -18], [4, -20]].map(([dx, dy], i) => <ellipse key={i} cx={x + dx} cy={104 + dy} rx={4} ry={7} fill={i % 2 ? '#3E8E41' : '#4FA35A'} />)}
  </g>
);
const Frame = ({ x, y, w, h, children }: { x: number; y: number; w: number; h: number; children?: ReactNode }) => (
  <g>
    <rect x={x} y={y} width={w} height={h} fill="#C9A14A" />
    <rect x={x + 3} y={y + 3} width={w - 6} height={h - 6} fill="#F6F0E2" />
    {children}
  </g>
);

/** Arka plan mobilyası ve duvar süsü (konuşanların arkasında). */
function Decor({ kind }: { kind: BuildingKind }): ReactNode {
  switch (kind) {
    case 'cafe':
      return (
        <g>
          <rect x={0} y={84} width={W} height={40} fill="#7A4E32" />
          <ellipse cx={180} cy={44} rx={30} ry={24} fill="#C9A14A" />
          <ellipse cx={180} cy={44} rx={25} ry={19} fill="#DCE6EA" />
          <path d="M150 0 V10 M180 0 V8 M210 0 V10" stroke="#8A6A2A" strokeWidth={1} />
          {[150, 180, 210].map((x) => <circle key={x} cx={x} cy={13} r={4} fill="#FFE9A8" className="district-lit" />)}
          <rect x={18} y={92} width={70} height={32} fill="#5A3A28" />
          <rect x={14} y={88} width={78} height={6} fill="#D9C7A8" />
          <rect x={36} y={74} width={20} height={14} rx={2} fill="#9AA3AE" />
          <circle cx={46} cy={78} r={2} fill="#2B2B2B" />
          <ellipse cx={180} cy={148} rx={22} ry={5} fill="#F2EEE6" />
          <rect x={178} y={150} width={4} height={18} fill="#2B2B2B" />
          <path d="M150 166 q-6 -26 6 -30 M210 166 q6 -26 -6 -30" fill="none" stroke="#3B2A22" strokeWidth={2.2} />
          <path d="M174 146 h6 v-4 h-6 z" fill="#FFFFFF" />
        </g>
      );
    case 'bakery':
      return (
        <g>
          {[30, 58, 86].map((y) => (
            <g key={y}>
              <rect x={14} y={y + 12} width={150} height={3} fill="#8A5A3C" />
              {[24, 48, 72, 96, 120, 144].map((x, i) => <ellipse key={x} cx={x} cy={y + 8} rx={9} ry={5} fill={(i + y) % 3 ? '#C9822F' : '#A8642A'} />)}
            </g>
          ))}
          <rect x={190} y={96} width={160} height={28} fill="#E9DCC2" />
          <rect x={190} y={88} width={160} height={10} fill="#BFD7E6" opacity={0.8} />
          {[205, 230, 255].map((x) => <path key={x} d={`M${x} 92 c-5 -6 -7 3 0 3 c7 0 5 -9 0 -3`} fill="none" stroke="#B06A2C" strokeWidth={2} />)}
        </g>
      );
    case 'restaurant':
      return (
        <g>
          <rect x={0} y={70} width={W} height={54} fill="#7A4E32" />
          {[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={i * 60 + 2} y={74} width={56} height={46} fill="none" stroke="#5E3A24" strokeWidth={1.2} />)}
          <Frame x={40} y={18} w={50} h={36}>
            <path d="M46 48 L60 30 L70 42 L78 34 L86 48 Z" fill="#6E8B3D" />
          </Frame>
          <rect x={140} y={140} width={80} height={6} fill="#C8102E" />
          {Array.from({ length: 8 }, (_, i) => <rect key={i} x={140 + i * 10} y={140} width={5} height={6} fill="#FFFFFF" />)}
          <rect x={146} y={146} width={4} height={22} fill="#5E3A24" />
          <rect x={210} y={146} width={4} height={22} fill="#5E3A24" />
          <ellipse cx={180} cy={138} rx={10} ry={3} fill="#FFFFFF" />
          <ellipse cx={180} cy={137} rx={6} ry={2} fill="#D9A441" />
          <rect x={232} y={30} width={2} height={14} fill="#2B2B2B" />
          <rect x={226} y={44} width={14} height={16} rx={2} fill="#FFD66B" className="district-lit" />
        </g>
      );
    case 'shop':
      return (
        <g>
          {[20, 100, 180].map((x, s) => (
            <g key={x}>
              <rect x={x} y={20} width={68} height={104} fill="#D5DBE1" />
              {[36, 62, 88].map((y, r) => (
                <g key={y}>
                  <rect x={x} y={y + 14} width={68} height={3} fill="#9AA3AE" />
                  {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={x + 4 + i * 13} y={y} width={10} height={14} fill={['#C8102E', '#E2B23C', '#3E8E41', '#2E86AB', '#F18F01'][(i + r + s) % 5]} />)}
                </g>
              ))}
            </g>
          ))}
          <rect x={262} y={98} width={90} height={26} fill="#6B7B8E" />
          <rect x={262} y={94} width={90} height={5} fill="#2B2B2B" />
          {T(306, 18, 'KASSA', 9, '#B3241D')}
        </g>
      );
    case 'clothes':
      return (
        <g>
          <rect x={20} y={30} width={150} height={3} fill="#6B6B6B" />
          {Array.from({ length: 8 }, (_, i) => (
            <g key={i}>
              <path d={`M${30 + i * 18} 33 v4`} stroke="#6B6B6B" strokeWidth={1} />
              <path d={`M${22 + i * 18} 40 h16 l3 34 h-22 z`} fill={['#B4577F', '#2E86AB', '#E2B23C', '#3E8E41', '#7B2D8E', '#C8102E', '#F4C6D7', '#2B2B2B'][i]} />
            </g>
          ))}
          <rect x={200} y={20} width={44} height={96} rx={20} fill="#C9A14A" />
          <rect x={205} y={25} width={34} height={86} rx={16} fill="#DCE6EA" />
          {T(110, 108, 'MODE', 10, '#8E5A73')}
        </g>
      );
    case 'kiosk':
      return (
        <g>
          <rect x={20} y={20} width={180} height={12} fill="#C8102E" />
          {T(110, 29.5, 'TABAK  TRAFIK', 8, '#FFFFFF')}
          {[44, 72, 100].map((y) =>
            [0, 1, 2, 3, 4, 5].map((i) => <rect key={`${y}-${i}`} x={26 + i * 28} y={y} width={22} height={22} fill={['#F4F1E8', '#E85D75', '#9AA8C4', '#F4C430', '#F4F1E8', '#2E86AB'][(i + y) % 6]} stroke="#9A9A9A" strokeWidth={0.5} />),
          )}
          <rect x={220} y={96} width={130} height={28} fill="#6F5E3E" />
        </g>
      );
    case 'doctor':
      return (
        <g>
          <rect x={20} y={88} width={130} height={36} fill="#FFFFFF" stroke="#B8C2CC" />
          <rect x={20} y={84} width={130} height={5} fill="#4F9A87" />
          {T(85, 78, 'ANMELDUNG', 9, '#2E4C7E')}
          <Frame x={180} y={22} w={34} h={48}>
            {['E', 'F P', 'T O Z'].map((r, i) => <text key={i} x={197} y={36 + i * 10} textAnchor="middle" fontSize={8 - i * 2} fontWeight={800} fill="#2B2B2B">{r}</text>)}
          </Frame>
          {[180, 206, 232].map((x) => <rect key={x} x={x} y={112} width={20} height={12} rx={2} fill="#4F9A87" />)}
          <Plant x={160} />
        </g>
      );
    case 'amt':
    case 'bank':
    case 'exam':
    case 'office':
      return (
        <g>
          {[16, 90, 164].map((x, i) => (
            <g key={x}>
              <rect x={x} y={30} width={64} height={60} fill="#CFD8DF" />
              <rect x={x + 4} y={34} width={56} height={52} fill="#E8F0F5" />
              <rect x={x} y={90} width={64} height={34} fill="#9AA3AE" />
              {T(x + 32, 26, kind === 'bank' ? `Schalter ${i + 1} · €` : kind === 'exam' ? `Raum ${i + 1}` : `Schalter ${i + 1}`, 7.5, '#3E3326')}
            </g>
          ))}
          <rect x={244} y={80} width={50} height={20} rx={2} fill="#1E2340" />
          {T(269, 94, kind === 'exam' ? 'Bitte Ruhe' : 'Nr. 42', 7.5, '#FFD66B')}
          <Plant x={320} />
        </g>
      );
    case 'school':
      return (
        <g>
          <rect x={60} y={18} width={190} height={70} rx={2} fill="#7A4E32" />
          <rect x={65} y={23} width={180} height={60} fill="#2F4A35" />
          {T(155, 50, 'Guten Morgen!', 14, '#F4F1E8', 600)}
          {T(155, 70, 'der · die · das', 9, '#C9D6C3', 500)}
          {[80, 230].map((x) => (
            <g key={x}>
              <rect x={x - 26} y={116} width={52} height={6} fill="#B48D66" />
              <rect x={x - 22} y={122} width={4} height={14} fill="#6B4A2E" />
              <rect x={x + 18} y={122} width={4} height={14} fill="#6B4A2E" />
            </g>
          ))}
        </g>
      );
    case 'station':
      return (
        <g>
          <rect x={0} y={30} width={W} height={70} fill="#C8102E" />
          <rect x={0} y={54} width={W} height={6} fill="#FFFFFF" />
          {[14, 74, 134, 194, 254, 314].map((x) => <rect key={x} x={x} y={36} width={40} height={16} rx={2} fill="#CFE6F3" />)}
          <rect x={0} y={100} width={W} height={24} fill="#5B6470" />
          <rect x={0} y={118} width={W} height={6} fill="#E2B23C" />
          <rect x={120} y={2} width={120} height={22} rx={2} fill="#1E2340" />
          {T(180, 12, 'Wien Hbf', 8, '#FFD66B')}
          {T(180, 21, '12:05  Gleis 7', 7, '#FFD66B', 600)}
        </g>
      );
    case 'hotel':
      return (
        <g>
          <rect x={90} y={88} width={180} height={36} fill="#6B4A2E" />
          <rect x={86} y={84} width={188} height={6} fill="#C9A14A" />
          {T(180, 106, 'REZEPTION', 9, '#F3E3B5')}
          <rect x={110} y={24} width={70} height={46} fill="#8A6A3A" />
          {Array.from({ length: 12 }, (_, i) => <circle key={i} cx={118 + (i % 6) * 11} cy={34 + Math.floor(i / 6) * 22} r={2} fill="#E9C46A" />)}
          <ellipse cx={240} cy={84} rx={6} ry={3} fill="#C9A14A" />
          <path d="M234 84 a6 6 0 0 1 12 0" fill="#E9C46A" />
          <Plant x={40} />
        </g>
      );
    case 'home':
    case 'flat':
      return (
        <g>
          <Frame x={70} y={20} w={56} h={40}>
            <circle cx={98} cy={40} r={8} fill="#E85D75" />
          </Frame>
          <rect x={40} y={92} width={130} height={32} rx={8} fill={kind === 'home' ? '#8E3A2E' : '#2E86AB'} />
          <rect x={44} y={80} width={122} height={20} rx={8} fill={kind === 'home' ? '#A8483A' : '#3E9AC0'} />
          <rect x={190} y={60} width={2} height={64} fill="#6B6B6B" />
          <path d="M180 60 h22 l-4 -14 h-14 z" fill="#FFE9A8" className="district-lit" />
          <ellipse cx={180} cy={166} rx={90} ry={10} fill="#C9A14A" opacity={0.5} />
        </g>
      );
    case 'cinema':
      return (
        <g>
          <rect x={30} y={12} width={300} height={86} fill="#F4F1E8" opacity={0.92} />
          <path d="M40 90 L120 40 L180 70 L240 30 L320 90 Z" fill="#2E86AB" opacity={0.6} />
          {Array.from({ length: 12 }, (_, i) => <rect key={i} x={20 + i * 28} y={104} width={22} height={20} rx={5} fill="#7A1F2B" />)}
        </g>
      );
    case 'museum':
      return (
        <g>
          <Frame x={30} y={18} w={70} h={54}>
            <path d="M36 66 Q60 30 94 66 Z" fill="#2E86AB" />
            <circle cx={80} cy={34} r={6} fill="#F4C430" />
          </Frame>
          <Frame x={130} y={26} w={50} h={64}>
            <ellipse cx={155} cy={52} rx={12} ry={15} fill="#C9A0DC" />
          </Frame>
          <Frame x={206} y={18} w={50} h={40}>
            <rect x={212} y={24} width={38} height={28} fill="#3E8E41" />
          </Frame>
          <rect x={110} y={110} width={100} height={10} fill="#6B4A2E" />
          <path d="M20 108 Q60 116 100 108" stroke="#C8102E" strokeWidth={2} fill="none" />
        </g>
      );
    default:
      return null;
  }
}

function Park({ sky }: { sky: ReturnType<typeof useViennaSky> }) {
  const [top, bottom] = SKY_COLORS[sky.phase];
  const leaf = sky.season === 'autumn' ? '#D9822B' : sky.season === 'spring' ? '#7DBB6E' : sky.season === 'winter' ? '#E8EEF5' : '#3E934D';
  return (
    <g>
      <defs>
        <linearGradient id="interior-park" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={top} />
          <stop offset="1" stopColor={bottom} />
        </linearGradient>
      </defs>
      <rect width={W} height={WALL_BOTTOM} fill="url(#interior-park)" />
      {[40, 110, 300].map((x, i) => (
        <g key={x}>
          <rect x={x - 3} y={70} width={6} height={54} fill="#5A3E2B" />
          <circle cx={x} cy={60 - i * 4} r={26} fill={leaf} />
        </g>
      ))}
      <ellipse cx={210} cy={112} rx={30} ry={8} fill="#8FA9B8" />
      <ellipse cx={210} cy={110} rx={24} ry={6} fill="#5DA9D6" />
      <rect x={208} y={90} width={4} height={20} fill="#D9D2C4" />
    </g>
  );
}

const SKIN = ['#F1C9A5', '#D9A07A', '#A86B4A'];
const HAIR = ['#3B2A22', '#C9822F', '#2B2B2B', '#8A5A3C'];
const SHIRT = ['#2E86AB', '#C8102E', '#3E8E41', '#7B2D8E'];

function Person({ x, name, gender, index, active }: { x: number; name: string; gender: SpeakerGender; index: number; active: boolean }) {
  const by = 176;
  const coat = /arzt|ärztin|apothek|kranken|pfleg/i.test(name);
  const apron = /kellner|ober\b|verkäufer|bäcker|kassier|koch|köchin/i.test(name);
  const cap = /schaffner|polizist/i.test(name);
  const skin = SKIN[index % 3];
  const hair = HAIR[(index + 1) % 4];
  const shirt = coat ? '#FFFFFF' : SHIRT[index % 4];
  const f = gender === 'f';
  const label = name.length > 12 ? `${name.slice(0, 11)}…` : name;
  return (
    <g>
      {active && <ellipse cx={x} cy={by + 2} rx={24} ry={6} fill="#FFD66B" opacity={0.55} />}
      <ellipse cx={x} cy={by + 2} rx={16} ry={3.5} fill="#000000" opacity={0.22} />
      <g className={active ? 'district-speaker' : undefined}>
        <rect x={x - 8} y={by - 26} width={6} height={26} rx={2} fill="#2B3150" />
        <rect x={x + 2} y={by - 26} width={6} height={26} rx={2} fill="#2B3150" />
        {f ? (
          <path d={`M${x - 14} ${by - 22} L${x - 11} ${by - 56} Q${x} ${by - 62} ${x + 11} ${by - 56} L${x + 14} ${by - 22} Z`} fill={shirt} />
        ) : (
          <rect x={x - 13} y={by - 58} width={26} height={36} rx={7} fill={shirt} />
        )}
        {coat && <path d={`M${x} ${by - 58} V${by - 24}`} stroke="#B8C2CC" strokeWidth={1} />}
        {coat && <path d={`M${x - 6} ${by - 50} q6 10 12 0`} fill="none" stroke="#3F5A6E" strokeWidth={1.2} />}
        {apron && <rect x={x - 10} y={by - 44} width={20} height={22} rx={2} fill={/bäcker/i.test(name) ? '#F4F1E8' : '#2B2B2B'} />}
        <rect x={x - 18} y={by - 56} width={6} height={22} rx={3} fill={shirt} />
        <rect x={x + 12} y={by - 56} width={6} height={22} rx={3} fill={shirt} />
        <circle cx={x - 15} cy={by - 33} r={3} fill={skin} />
        <circle cx={x + 15} cy={by - 33} r={3} fill={skin} />
        {f && <rect x={x - 13} y={by - 72} width={6} height={20} rx={3} fill={hair} />}
        {f && <rect x={x + 7} y={by - 72} width={6} height={20} rx={3} fill={hair} />}
        <circle cx={x} cy={by - 70} r={11} fill={skin} />
        {f ? (
          <path d={`M${x - 12} ${by - 70} Q${x - 10} ${by - 86} ${x} ${by - 84} Q${x + 10} ${by - 86} ${x + 12} ${by - 70} Q${x + 4} ${by - 78} ${x - 12} ${by - 70} Z`} fill={hair} />
        ) : (
          <path d={`M${x - 11} ${by - 72} Q${x - 10} ${by - 84} ${x} ${by - 83} Q${x + 10} ${by - 84} ${x + 11} ${by - 72} Q${x} ${by - 78} ${x - 11} ${by - 72} Z`} fill={hair} />
        )}
        {cap && <path d={`M${x - 12} ${by - 76} h24 v-6 q-12 -6 -24 0 z`} fill="#1E2340" />}
        <circle cx={x - 4} cy={by - 70} r={1.3} fill="#2B2B2B" />
        <circle cx={x + 4} cy={by - 70} r={1.3} fill="#2B2B2B" />
        <path d={active ? `M${x - 3} ${by - 65} q3 4 6 0 z` : `M${x - 3} ${by - 65} q3 2 6 0`} fill={active ? '#8A3A2E' : 'none'} stroke="#8A3A2E" strokeWidth={1} />
        {active && (
          <g>
            <path d={`M${x + 10} ${by - 98} h28 a6 6 0 0 1 6 6 v8 a6 6 0 0 1 -6 6 h-18 l-6 6 v-6 h-4 a6 6 0 0 1 -6 -6 v-8 a6 6 0 0 1 6 -6 z`} fill="#FFFFFF" stroke="#2B3150" strokeWidth={0.8} />
            {[0, 1, 2].map((i) => <circle key={i} cx={x + 18 + i * 7} cy={by - 88} r={1.7} fill="#2B3150" />)}
          </g>
        )}
      </g>
      <rect x={x - 30} y={by + 4} width={60} height={11} rx={4} fill="#0E1328" opacity={0.85} />
      <text x={x} y={by + 12.5} textAnchor="middle" fontSize={7.5} fontWeight={700} fill="#F3E3B5" lang="de">
        {label}
      </text>
    </g>
  );
}

export interface InteriorSpeaker {
  name: string;
  gender: SpeakerGender;
}

export function DialogueInterior({ kind, speakers, active, label, now }: { kind: BuildingKind; speakers: InteriorSpeaker[]; active?: string; label: string; now?: Date }) {
  const sky = useViennaSky(now);
  const shown = speakers.slice(0, 3);
  const xs = shown.length === 1 ? [180] : shown.length === 2 ? [118, 242] : [86, 180, 274];
  const outdoor = kind === 'park';
  const windowed = !outdoor && kind !== 'cinema' && kind !== 'station';
  return (
    <figure className="mb-3 overflow-hidden rounded-[18px]" aria-label={label}>
      <svg viewBox={`0 0 ${W} ${H}`} className="block w-full" aria-hidden>
        {outdoor ? (
          <Park sky={sky} />
        ) : (
          <rect width={W} height={WALL_BOTTOM} fill={WALL[kind] ?? '#E8E0D0'} />
        )}
        <polygon points={`0,${H} ${W},${H} ${W - 30},${WALL_BOTTOM} 30,${WALL_BOTTOM}`} fill={outdoor ? (sky.season === 'winter' ? '#E6ECF2' : '#6FA05A') : FLOOR[kind] ?? '#B9A27E'} />
        <rect x={0} y={WALL_BOTTOM} width={30} height={H - WALL_BOTTOM} fill={outdoor ? (sky.season === 'winter' ? '#E6ECF2' : '#6FA05A') : FLOOR[kind] ?? '#B9A27E'} />
        <rect x={W - 30} y={WALL_BOTTOM} width={30} height={H - WALL_BOTTOM} fill={outdoor ? (sky.season === 'winter' ? '#E6ECF2' : '#6FA05A') : FLOOR[kind] ?? '#B9A27E'} />
        {!outdoor && [0.25, 0.5, 0.75].map((t) => <path key={t} d={`M${30 + (W - 60) * t} ${WALL_BOTTOM} L${W * t} ${H}`} stroke="#000000" strokeOpacity={0.08} />)}
        {windowed && <Window sky={sky} />}
        <Decor kind={kind} />
        {shown.map((s, i) => (
          <Person key={s.name} x={xs[i]} name={s.name} gender={s.gender} index={i} active={s.name === active} />
        ))}
      </svg>
    </figure>
  );
}

export default DialogueInterior;
