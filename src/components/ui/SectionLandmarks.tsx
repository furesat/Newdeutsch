import { useId, useState, type KeyboardEvent } from 'react';
import { cn } from '@/lib/utils';

type SectionTheme = 'learn' | 'review' | 'speak' | 'music' | 'exam' | 'travel' | 'profile';
type Motion = 'glow' | 'spin' | 'sway' | 'hop' | 'slide' | 'breathe' | 'float' | 'tilt';
type IconKey =
  | 'cathedral'
  | 'book'
  | 'tower'
  | 'clock'
  | 'cards'
  | 'hourglass'
  | 'fortress'
  | 'mic'
  | 'cafe'
  | 'opera'
  | 'vinyl'
  | 'notes'
  | 'castle'
  | 'laurel'
  | 'summit'
  | 'train'
  | 'tunnel'
  | 'station'
  | 'passport'
  | 'compass'
  | 'suitcase'
  | 'frauenkirche'
  | 'bridge'
  | 'gondola'
  | 'violin'
  | 'piano'
  | 'concertHall';

type Item = { icon: IconKey; label: string; motion: Motion };

const SETS: Record<SectionTheme, Item[]> = {
  learn: [
    { icon: 'cathedral', label: 'Kölner Dom', motion: 'glow' },
    { icon: 'book', label: 'Lernbuch', motion: 'sway' },
    { icon: 'tower', label: 'Berliner Fernsehturm', motion: 'breathe' },
  ],
  review: [
    { icon: 'clock', label: 'Prager Uhr', motion: 'spin' },
    { icon: 'cards', label: 'Lernkarten', motion: 'slide' },
    { icon: 'hourglass', label: 'Sanduhr', motion: 'tilt' },
  ],
  speak: [
    { icon: 'fortress', label: 'Festung Hohensalzburg', motion: 'glow' },
    { icon: 'mic', label: 'Mikrofon', motion: 'breathe' },
    { icon: 'cafe', label: 'Wiener Kaffee', motion: 'float' },
  ],
  music: [
    { icon: 'opera', label: 'Wiener Staatsoper', motion: 'glow' },
    { icon: 'vinyl', label: 'Schallplatte', motion: 'spin' },
    { icon: 'notes', label: 'Musiknoten', motion: 'float' },
  ],
  exam: [
    { icon: 'castle', label: 'Neuschwanstein', motion: 'glow' },
    { icon: 'laurel', label: 'Lorbeer', motion: 'breathe' },
    { icon: 'summit', label: 'Gipfel', motion: 'sway' },
  ],
  travel: [
    { icon: 'train', label: 'Alpenzug', motion: 'slide' },
    { icon: 'tunnel', label: 'Alpentunnel', motion: 'glow' },
    { icon: 'station', label: 'Bahnhofsuhr', motion: 'spin' },
  ],
  profile: [
    { icon: 'passport', label: 'Reisepass', motion: 'breathe' },
    { icon: 'compass', label: 'Kompass', motion: 'spin' },
    { icon: 'suitcase', label: 'Reisekoffer', motion: 'hop' },
  ],
};


const FOOTER_SETS: Partial<Record<SectionTheme, Item[]>> = {
  learn: [
    { icon: 'frauenkirche', label: 'Münchner Frauenkirche', motion: 'glow' },
    { icon: 'bridge', label: 'Heidelberger Brücke', motion: 'breathe' },
    { icon: 'gondola', label: 'Alpengondel', motion: 'sway' },
  ],
  music: [
    { icon: 'violin', label: 'Violine', motion: 'sway' },
    { icon: 'piano', label: 'Klavier', motion: 'hop' },
    { icon: 'concertHall', label: 'Elbphilharmonie', motion: 'glow' },
  ],
};

function themeFor(pathname: string): SectionTheme {
  if (/^\/(review|mistakes|artikel)(\/|$)/.test(pathname)) return 'review';
  if (pathname.startsWith('/sprechen')) return 'speak';
  if (pathname.startsWith('/music')) return 'music';
  if (pathname.startsWith('/exam') || /^\/c1\/test(\/|$)/.test(pathname)) return 'exam';
  if (pathname.startsWith('/unterwegs')) return 'travel';
  if (/^\/(profile|settings|more)(\/|$)/.test(pathname)) return 'profile';
  return 'learn';
}

function Art({ icon }: { icon: IconKey }) {
  switch (icon) {
    case 'cathedral':
      return (
        <>
          <path d="M20 54H90M28 54V30L34 18L40 30V54M70 54V30L76 18L82 30V54" />
          <path d="M34 18V8L40 18M76 18V8L82 18M40 54V34H70V54M47 34V24H63V34" />
          <path d="M49 43H61M52 49H58" opacity=".65" />
        </>
      );
    case 'book':
      return (
        <>
          <path d="M16 18C31 14 43 17 55 25V52C43 44 31 42 16 46V18Z" />
          <path d="M94 18C79 14 67 17 55 25V52C67 44 79 42 94 46V18Z" />
          <path d="M55 25V52M24 25C34 23 43 25 49 29M86 25C76 23 67 25 61 29" opacity=".65" />
        </>
      );
    case 'tower':
      return (
        <>
          <path d="M55 8V18M47 25H63M50 31L43 54M60 31L67 54M38 54H72" />
          <circle cx="55" cy="24" r="7" />
          <path d="M55 31V54M48 44H62" opacity=".65" />
        </>
      );
    case 'clock':
    case 'station':
      return (
        <>
          <circle cx="55" cy="31" r="20" />
          <circle cx="55" cy="31" r="2" />
          <path d="M55 31V19M55 31L66 36" />
          <path d="M55 7V11M55 51V55M31 31H35M75 31H79" opacity=".65" />
        </>
      );
    case 'cards':
      return (
        <>
          <rect x="24" y="18" width="43" height="30" rx="4" transform="rotate(-8 45.5 33)" />
          <rect x="43" y="14" width="43" height="30" rx="4" transform="rotate(8 64.5 29)" />
          <path d="M52 24H75M52 31H69" opacity=".65" />
        </>
      );
    case 'hourglass':
      return (
        <>
          <path d="M34 10H76M34 52H76M39 10C39 23 47 25 55 31C47 37 39 39 39 52M71 10C71 23 63 25 55 31C63 37 71 39 71 52" />
          <path d="M48 22H62L55 29L48 22ZM47 43H63L55 36L47 43Z" opacity=".65" />
        </>
      );
    case 'fortress':
      return (
        <>
          <path d="M16 54H94M24 54V29H36V21H48V29H62V17H75V29H87V54" />
          <path d="M31 37H38M50 37H57M68 34H76M30 54V45H40V54M68 54V43H78V54" opacity=".7" />
          <path d="M18 29L55 10L92 29" opacity=".55" />
        </>
      );
    case 'mic':
      return (
        <>
          <rect x="43" y="10" width="24" height="31" rx="12" />
          <path d="M36 31C36 43 44 49 55 49C66 49 74 43 74 31M55 49V56M45 56H65" />
          <path d="M79 23C84 27 84 35 79 39M31 23C26 27 26 35 31 39" opacity=".55" />
        </>
      );
    case 'cafe':
      return (
        <>
          <path d="M29 27H72V44C72 51 65 55 55 55H45C35 55 29 51 29 44V27Z" />
          <path d="M72 31H80C87 31 88 42 81 45H73" />
          <path d="M39 20C35 16 42 14 39 9M51 20C47 16 54 14 51 9M63 20C59 16 66 14 63 9" opacity=".65" />
        </>
      );
    case 'opera':
      return (
        <>
          <path d="M14 54H96M22 54V31H88V54M18 31L55 13L92 31M31 54V38M43 54V38M55 54V38M67 54V38M79 54V38" />
          <path d="M48 25H62M55 13V7" opacity=".65" />
        </>
      );
    case 'vinyl':
      return (
        <>
          <circle cx="55" cy="31" r="23" />
          <circle cx="55" cy="31" r="10" opacity=".65" />
          <circle cx="55" cy="31" r="2.5" />
          <path d="M55 8V12M78 31H74M38 14L41 18" opacity=".55" />
        </>
      );
    case 'notes':
      return (
        <>
          <path d="M45 13V42M45 18L72 13V36" />
          <ellipse cx="37" cy="45" rx="8" ry="5" />
          <ellipse cx="64" cy="39" rx="8" ry="5" />
          <path d="M45 25L72 20" opacity=".65" />
        </>
      );
    case 'castle':
      return (
        <>
          <path d="M18 55H92M27 55V31H36V21H45V31H56V16H66V31H78V24H86V55" />
          <path d="M56 16V8L68 11L56 14M35 40H42M61 39H68M76 38H82" opacity=".7" />
        </>
      );
    case 'laurel':
      return (
        <>
          <path d="M49 53C31 47 22 31 27 14M61 53C79 47 88 31 83 14" />
          <path d="M31 21L20 17M34 30L22 29M39 39L28 42M79 21L90 17M76 30L88 29M71 39L82 42" />
          <path d="M45 53H65" opacity=".65" />
        </>
      );
    case 'summit':
      return (
        <>
          <path d="M13 54L36 34L46 41L62 17L72 32L83 26L97 54" />
          <path d="M62 17V7L78 11L62 15M42 38L46 41L52 32M67 25L72 32L76 30" opacity=".7" />
        </>
      );
    case 'train':
      return (
        <>
          <path d="M20 48H90L84 22C83 18 79 15 75 15H35C31 15 27 18 26 22L20 48Z" />
          <path d="M31 24H79L82 36H28L31 24ZM29 48L24 55M81 48L86 55" />
          <circle cx="36" cy="43" r="3" />
          <circle cx="74" cy="43" r="3" />
        </>
      );
    case 'tunnel':
      return (
        <>
          <path d="M18 55V42C18 22 34 9 55 9C76 9 92 22 92 42V55" />
          <path d="M30 55V43C30 30 40 21 55 21C70 21 80 30 80 43V55M43 55V42M67 55V42" />
          <path d="M22 55H88" opacity=".65" />
        </>
      );
    case 'passport':
      return (
        <>
          <rect x="32" y="10" width="46" height="45" rx="4" />
          <circle cx="55" cy="31" r="9" />
          <path d="M46 31H64M55 22C51 26 51 36 55 40M55 22C59 26 59 36 55 40M40 47H70" opacity=".65" />
        </>
      );
    case 'compass':
      return (
        <>
          <circle cx="55" cy="31" r="23" />
          <path d="M55 10V15M55 47V52M34 31H39M71 31H76" opacity=".55" />
          <path d="M62 22L57 33L47 40L52 29L62 22Z" />
          <circle cx="55" cy="31" r="2" />
        </>
      );
    case 'suitcase':
      return (
        <>
          <rect x="27" y="19" width="56" height="34" rx="6" />
          <path d="M44 19V13C44 10 47 8 50 8H60C63 8 66 10 66 13V19M40 19V53M70 19V53" />
          <circle cx="38" cy="56" r="2.5" />
          <circle cx="72" cy="56" r="2.5" />
        </>
      );
    case 'frauenkirche':
      return (
        <>
          <path d="M17 55H93M27 55V25H42V55M68 55V25H83V55M42 55V34H68V55" />
          <path d="M27 25C27 15 31 10 35 8C39 10 42 15 42 25M68 25C68 15 72 10 76 8C80 10 83 15 83 25" />
          <path d="M51 43H59M51 49H59" opacity=".65" />
        </>
      );
    case 'bridge':
      return (
        <>
          <path d="M10 49H100M16 44C27 31 38 31 49 44C60 31 71 31 82 44C89 37 95 37 100 44" />
          <path d="M20 49V39M38 49V39M56 49V39M74 49V39M92 49V39" opacity=".7" />
          <path d="M14 31H96" opacity=".45" />
        </>
      );
    case 'gondola':
      return (
        <>
          <path d="M18 12L92 12M36 12L47 27M74 12L63 27" />
          <rect x="39" y="27" width="32" height="21" rx="5" />
          <path d="M46 34H54M57 34H65M55 48V55" opacity=".7" />
        </>
      );
    case 'violin':
      return (
        <>
          <path d="M61 8L52 27M52 27C43 22 35 28 39 36C42 41 48 40 51 43C54 46 53 52 59 54C68 57 74 47 69 39C66 34 60 33 56 31L65 11" />
          <path d="M65 11L72 7M57 32L66 41M46 34L61 49" opacity=".65" />
        </>
      );
    case 'piano':
      return (
        <>
          <path d="M17 20H93V52H17Z" />
          <path d="M27 20V52M37 20V52M47 20V52M57 20V52M67 20V52M77 20V52M87 20V52" opacity=".55" />
          <path d="M32 20V37M42 20V37M62 20V37M72 20V37M82 20V37" strokeWidth="4" />
        </>
      );
    case 'concertHall':
      return (
        <>
          <path d="M12 55H98M18 55V31L28 27L37 31L47 25L57 31L67 23L77 29L88 26V55" />
          <path d="M22 38H84M22 44H84M22 50H84" opacity=".55" />
          <path d="M18 31C28 20 38 21 47 25C57 15 68 18 77 29C84 24 89 25 92 31" opacity=".7" />
        </>
      );
  }
}

export function SectionLandmarks({
  pathname,
  className,
  variant = 'header',
}: {
  pathname: string;
  className?: string;
  variant?: 'header' | 'footer';
}) {
  const id = useId().replace(/:/g, '');
  const theme = themeFor(pathname);
  const items = variant === 'footer' ? (FOOTER_SETS[theme] ?? SETS[theme]) : SETS[theme];
  const [pulse, setPulse] = useState([0, 0, 0]);

  const trigger = (index: number) => {
    setPulse((current) => current.map((value, i) => (i === index ? value + 1 : value)));
  };

  const onKey = (event: KeyboardEvent<SVGGElement>, index: number) => {
    if (event.key !== 'Enter' && event.key !== ' ') return;
    event.preventDefault();
    trigger(index);
  };

  return (
    <svg
      viewBox="0 0 330 62"
      className={cn('section-landmarks landmark-glow w-full max-w-[360px]', variant === 'footer' && 'section-landmarks-footer', className)}
      fill="none"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      role="group"
      aria-label="DeutschWeg"
    >
      <defs>
        <linearGradient id={`section-${id}`} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="330" y2="0">
          <stop offset="0" stopColor="#F2789A" />
          <stop offset="0.5" stopColor="#B384F0" />
          <stop offset="1" stopColor="#7C9CF2" />
        </linearGradient>
      </defs>
      {items.map((item, index) => {
        const state = pulse[index] === 0 ? '' : pulse[index] % 2 ? 'section-pulse-a' : 'section-pulse-b';
        return (
          <g
            key={item.icon}
            transform={`translate(${index * 110} 0)`}
            stroke={`url(#section-${id})`}
            className="section-landmark-hit"
            role="button"
            tabIndex={0}
            aria-label={item.label}
            onClick={() => trigger(index)}
            onKeyDown={(event) => onKey(event, index)}
          >
            <rect x="0" y="0" width="110" height="62" fill="transparent" stroke="none" className="section-landmark-hitbox" />
            <g className={cn('section-landmark-art', `section-motion-${item.motion}`, state)}>
              <Art icon={item.icon} />
            </g>
          </g>
        );
      })}
    </svg>
  );
}
