# Accessibility (audit P2-04 / §7.8)

## Automated scan

Command: `npm run build && npx vite preview --port 4173` and then `npm run a11y`. This runs `scripts/a11y-scan.mjs`: axe-core 4.10, WCAG 2.0/2.1/2.2 A + AA rules, real Chromium, reduced motion, at 390 px and 1440 px.

**Routes:** /welcome, /impressum, /datenschutz, /onboarding, /app, /curriculum, /module/m01, /lesson/m01-l1, an A2 module test, /review, /mistakes, /dictionary, /grammar, /exam, /path, the level check, /sprechen, /settings, /spiele.

| Date | Result |
|---|---|
| 2026-10-20 before | 32 serious rule violations (see the list below) |
| 2026-10-20 after | 0 violations on all 19 routes × 2 widths |

**Fixed:**
- Status and article colours are now theme tokens that are ≥ 4.5:1 in light and dark. Before, teal/info/warn/danger/der/die/das were fixed hex values below AA in one of the themes.
- Avatar initials switch to dark text on light accents.
- Inactive tab labels have more contrast; inactive landing tour steps are no longer at 35 % opacity.
- Logo `aria-label` now sits on `role="img"`.
- The landing marquee is focusable when it scrolls.
- Progress bars have a name ("İlerleme / Fortschritt / Progress").
- Vocabulary lists use `role="list"` / `listitem`; before they were `<ul>` with `<div>` children.

## Manual checks (not done by the scan — status: NOT RUN)

A clean automated scan is **not** WCAG conformance. These need a person and real devices:
- Keyboard only: onboarding → first lesson → exercise → result; module test; review; every game (exit, pause, answer). Visible focus everywhere.
- VoiceOver (iOS/macOS), TalkBack (Android), NVDA (Windows):
  - reading order
  - correct/wrong feedback is announced
  - timers in the timed Goethe exams
  - dialogs (exit lesson, discard draft)
  - `lang="de"` on German text is read with a German voice
- Text zoom 200 % / 400 %, iOS Dynamic Type, landscape on small phones.
- Reduced motion: games (Glücksrad wheel, Wortschatz), landing animations, Cam page transitions.
- Microphone denied: lessons, speaking blocks (written fallback), Sprechen, the pronunciation check.
- Colour-blind check: right/wrong is never shown by colour alone (icons + text are present in exercises).
