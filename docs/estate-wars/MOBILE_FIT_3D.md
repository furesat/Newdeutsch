# Estate Wars mobile fit and 3D pieces

Base: main `975d98cd94282c1443d1c7870384e55eea80372c`, including #306 and #307.
Branch: `feat/estate-wars-mobile-fit-3d`. Do not merge without Furkan's explicit instruction.

## Root causes and changes

- The measured board excluded an 8 px allowance but the rendered wooden frame added 12 px. Negative mobile margins also obscured the real outer width. The new measurement budgets the entire 12 px frame, removes the negative margin and retains safe-area padding.
- Grid tracks and nested flex children could expand to their min-content widths. Tracks now use `minmax(0, …)` and label/copy regions have explicit bounded width and height.
- Percent padding did not reserve the same space as the absolute colour band, especially across differently oriented cells. Absolute content insets now reserve the correct band area on every edge.
- Character-count font estimates ignored real glyphs, loaded fonts and available height. Labels now measure actual DOM width/height, wrap at spaces and presentation-only syllable hints, and fit through a bounded binary search. No line clamp, ellipsis or hidden replacement name is used. Full names remain in tile accessibility labels, deeds, purchase sheets and logs.
- The perimeter track ratio is 1.9:1, giving names and prices more vertical room. Pawn and camera coordinates account for the 2 px grid border and ten 1 px gutters.
- The zoom button opens a compact emerald/gold panel: 100–200%, 5% steps, current value and Sığdır. Manual zoom persists locally; board-only scrolling preserves the visible centre while zooming. The visible centre is captured before dimension changes, preventing scroll-clamp drift when zooming out near the right/bottom edges. Pointer events on the panel cannot select tiles or roll dice; taps on its non-focusable output/padding keep it open. Outside click, focus exit and Escape dismiss it; Escape restores trigger focus.
- Pawn travel and body lift are separate CSS layers. Coloured resin surfaces, highlights, bevel shading, contact shadow and landing compression preserve every existing pawn icon. Same-cell pawns are offset. Board resize updates pawn coordinates synchronously; only actual pawn travel is interpolated, avoiding temporary off-board scroll extents during zoom-out. An occupied non-corner tile reserves an outer pawn lane, while buildings remain on the inner colour band.
- Green houses and taller red hotels are small SVG miniatures with roof/front/side faces, windows and shadows. Existing `houses` values render 0–4 separate houses or one hotel at 5.

## Responsive verification

Chromium with touch/mobile emulation, 874 px viewport height. Each width passed for mixed, Cyprus, Austria and Istanbul maps, both with system fallback typography and the production Nunito 800 font.

| CSS width | Maps | Result |
|---|---:|---|
| 320 | 4 | pass |
| 360 | 4 | pass |
| 375 | 4 | pass |
| 390 | 4 | pass |
| 402 | 4 | pass |
| 430 | 4 | pass |
| 440 | 4 | pass |
| 768 | 4 | pass |
| 1024 | 4 | pass |

Checks use real DOM dimensions and text Range glyph rectangles, not screenshot matching: fitted board bounds/squareness, name scroll extents, glyph containment, neighbouring label intersections, price extents, pawn/building containment, building counts, label/price/building collisions, zoom scroll extents, page width and popover bounds. The script rejects tested label sizes below 4.5 CSS px; narrow phone boards still contain physically small print, so the slider remains useful for inspection.

Two pawns were placed on each of all 40 tiles at 402 px. A right/bottom pan followed by 200% → 150% zoom-out and non-focusable inside-popover taps have dedicated browser regressions. Follow-camera activation/release, landing effect, persisted manual zoom, 5% keyboard steps, outside/Escape dismissal and OS reduced-motion handling also passed.

Reproduce with Playwright available, as for the existing estate e2e script:

```sh
node scripts/estate-responsive.mjs /tmp/estate-shots
# Optional installed Chromium and downloaded production font:
ESTATE_BROWSER_EXECUTABLE=/path/to/chromium ESTATE_TEST_FONT=/path/to/Nunito-800.ttf node scripts/estate-responsive.mjs /tmp/estate-shots
```

## Gameplay regression and commands

- `npm run lint`: pass.
- `TZ=Europe/Vienna npm test`: 175 files, 1,317 tests passed.
- `npm run validate:vocabulary`: 9 tests passed.
- `npm run build`: pass; existing large application chunk warning remains.
- `scripts/estate-e2e.mjs`: all 19 checks passed against the local in-memory service using two independent phone browser contexts: invite, reused-invite rejection, starting turn, purchases, auction, trade, three houses, railway, doubles, disconnect/reload/reconnect, mortgage, resignation and persisted result.
- The existing e2e script's obsolete passive-turn text and pre-regional-map place names were updated to the current #306/#307 UI. Assertions were retained.
- One initial full test run under the host timezone failed the existing `nextActivity` calendar-day expectation (9 versus 10); the complete suite passes under Europe/Vienna. No unrelated learner logic or test was changed.

The engine, server, realtime/Supabase implementation, map data, prices, rents, save schema, audio implementation, dice and card animations are unchanged. No production dependency was added. Live Supabase and real devices were not exercised; local multiplayer tests do not prove live infrastructure health.

## Accessibility and performance

Native labelled range input, 44 px zoom controls, keyboard focus outline, ARIA expanded/controls and current value. Browser media preference and the existing explicit reduced-motion setting suppress camera motion. Existing audio and volume controls are retained.

Font fitting mutates a DOM style inside a fixed content box, not React state; ResizeObserver watches the bounded region and is disconnected on cleanup. No observer-loop errors occurred in browser tests. SVG structures and CSS shading add no WebGL runtime. Blur is static and limited to the small zoom panel. Low-power phone performance has not been measured on hardware.

## Before and after

Same 402 px fixture, Nunito font, two co-located pawns and sample house/hotel values. This intentionally exercises presentation values across properties, rather than representing a legal saved game.

| Main before | Feature after |
|---|---|
| ![Before](mobile-fit/before-402.webp) | ![After](mobile-fit/after-402.webp) |

Additional captures: [320 px](mobile-fit/after-320.webp), [1024 px](mobile-fit/after-1024.webp).

## Limits and handoff

No real iOS Safari or WebKit run. Verify actual iPhone Pro portrait/landscape rotation, Safari address-bar expansion/collapse, pinch/pan feel, large accessibility text, dynamic webfont arrival and low-power rendering on hardware. This report describes Chromium emulation only.

No public routes or metadata changed. Estate Wars remains private/noindex and excluded from the sitemap; robots/sitemap inspected. AGENTS.md and .ai/CONTINUATION.md updated. The PR must stay unmerged until explicitly requested.
