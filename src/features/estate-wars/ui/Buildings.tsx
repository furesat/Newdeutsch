import type { PropState } from '../engine';

/** Tiny opaque SVG architecture, scaled as a group to fit the existing colour band. */
export function Buildings({ p }: { p: PropState }) {
  const hotel = p.houses === 5;
  return <span className="ew-buildings" data-count={p.houses} aria-hidden="true">
    {Array.from({ length: hotel ? 1 : p.houses }, (_, i) => <svg key={i}
      className={hotel ? 'ew-building ew-building-hotel' : 'ew-building'} viewBox="0 0 24 24">
      <ellipse cx="12" cy="21.5" rx="11" ry="2" fill="#071a12" opacity=".35" />
      {hotel ? <>
        <path d="M3 7 17 5 22 9 8 11Z" fill="#ffaaa0" />
        <path d="M3 7 17 5 17 19 3 22Z" fill="#d84235" />
        <path d="M17 5 22 9 22 21 17 19Z" fill="#7b1a21" />
        <path d="M2 6 17 3 23 8 17 9 3 11Z" fill="#ed6654" />
        <path d="M2 6 17 3 17 5 2 8Z" fill="#ffb1a1" />
        <path d="m6 12 3-.6v2.5l-3 .6Zm6-1.2 3-.6v2.5l-3 .6ZM6 16l3-.6v2.5l-3 .6Zm6-1.2 3-.6v2.5l-3 .6Z" fill="#ffe6a1" />
        <path d="m10 19 3-.6v2l-3 .6Z" fill="#47151a" />
      </> : <>
        <path d="m3 11 7-7 9 4-7 7Z" fill="#9ceca0" />
        <path d="m12 15 7-7 4 6-7 4Z" fill="#166239" />
        <path d="m3 11 9 4v7l-9-4Z" fill="#49b867" />
        <path d="m12 15 11-1v6l-11 2Z" fill="#247b46" />
        <path d="m2 11 8-9 10 5-1 2-9-4-6 8Z" fill="#287947" />
        <path d="m10 2 10 5 4 7-2 1-4-7Z" fill="#12482d" />
        <path d="m5 13 3 1.4v3L5 16Z" fill="#ffe9b0" />
        <path d="m14 17 3-.5V21l-3 .5Z" fill="#123b27" />
      </>}
    </svg>)}
  </span>;
}
