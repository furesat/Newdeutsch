st: stable
phase: done
last: "Estate Wars full-width mobile fit, measured labels, accessible 100–200% slider, CSS resin pawns and SVG houses/hotels"
chg:
- f: src/features/estate-wars/ui/{Game,Board,BoardZoom,Buildings}.tsx + format.ts + estate.css
  a: fix
  n: "box model, bounded glyph fitting, pawn lanes, zoom persistence, pre-resize pan anchor, inside-popover taps, synchronous resize coordinates and reduced-motion camera"
- f: src/features/estate-wars/tests/{mobile-size,turn-ui,pieces}.test.tsx
  a: test
  n: "frame regression, zoom keyboard/dismissal, miniature counts and border/gutter coordinates"
- f: scripts/estate-responsive.mjs, scripts/fixtures/estate-fit.tsx, scripts/estate-e2e.mjs
  a: test
  n: "36 layouts x fallback/Nunito; all 40 occupied tiles; camera/landing; current regional-map e2e assertions"
- f: docs/estate-wars/MOBILE_FIT_3D.md, docs/estate-wars/mobile-fit/*
  a: docs
  n: "root causes, reproducible checks, before/after screenshots and hardware limitations"
vfy:
- c: "npm run lint; TZ=Europe/Vienna npm test (175 files / 1317 tests); npm run validate:vocabulary; npm run build"
  r: pass
- c: "Chromium responsive matrix (9 widths x 4 maps), fallback and Nunito; all 40 tiles; camera/landing/manual zoom/reduced motion"
  r: pass
- c: "two independent phone contexts against local estate service: 19 e2e checks"
  r: pass
- c: "real iOS Safari/WebKit, live Supabase, low-power hardware"
  r: skip
route: "/private/estate-wars unchanged; private/noindex, excluded from sitemap; robots and sitemap inspected"
pr: "feat/estate-wars-mobile-fit-3d; DO NOT MERGE without Furkan's explicit instruction"
risk: "Existing nextActivity calendar-day test depends on host timezone; passes Europe/Vienna. Real-device Safari and live infrastructure remain unverified."
next: ["Inspect PR CI and preview; validate real iPhone Pro Safari gestures/address bar/rotation"]
avoid: ["No main commits or merge", "Do not alter economy, server rules, save schema, Supabase auth or audio"]
