st: stable
phase: done
pr: "#88 Animate Berlin, Wien and Zermatt landmarks"
last: "Home footer DACH icons are interactive: Berlin light pulse, Wien wheel spin, Zermatt snowfall; all reuse the existing pink/lavender/blue palette."
chg:
- f: src/components/ui/Landmarks.tsx
  a: edit
  n: "DachSkyline gets optional interactive mode with touch/click + keyboard activation; standalone Landmark remains unchanged"
- f: src/features/native/NativeHome.tsx
  a: edit
  n: "interactive mode enabled only for the home footer skyline"
- f: src/index.css
  a: edit
  n: "micro-animations + reduced-motion handling; existing draw-in excludes hitboxes/effect paths"
vfy:
- c: "PR #88 diff review"
  r: pass
- c: "Vercel preview for code head 7f46c41a08964ffac5897cc69ca6f6216a4dba49"
  r: skip — pending when checked
- c: "npm test / npm run lint / npm run build"
  r: skip — repository not available in a local runtime through the GitHub connector
next: ["USER: review PR #88; merge only on explicit instruction"]
avoid: ["production merge only on explicit user instruction", "keep classic/onboarding skyline non-interactive unless requested"]
