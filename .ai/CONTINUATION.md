st: stable
phase: done
last: "Estate Wars phone-size check of the new design on main (iPhone SE 320×568, iPhone 13, iPhone 14 Pro Max, Pixel 7) + game-over name fix"
chg:
- f: src/features/estate-wars/ui/Game.tsx
  a: fix
  n: "game-over ranking: only the name truncates, (sen)/iflas tags shrink-0; panel p-4 below 360 px (was 'Furkan (…' at 320 px)"
vfy:
- c: "estate-e2e (19 checks) on iPhone SE, iPhone 13, iPhone 14 Pro Max, Pixel 7 device profiles, screenshots reviewed"
  r: pass
- c: "npm run lint; vitest src/features/estate-wars (156)"
  r: pass
next:
- "real iOS Safari check of banners/rail/auction clock still to verify"
risk:
- "320×568 only: board (316 px, sized by width) is taller than its box (≈290 px) so the bottom row sits under the action panel until scrolled; pre-existing (worse before the redesign: 285 px), not changed"
- "auction close runs on heartbeats only: with no player polling, an expired auction waits until someone reconnects"
avoid:
- "no XP, levels, daily streaks, chests, tournaments, skyline score or bank transfers from the design mockups"
- "no Monopoly name, logo or mascot"
- "game UI stays Turkish-only (own copy, not src/i18n)"
