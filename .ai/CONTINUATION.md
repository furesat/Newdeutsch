st: stable
phase: done
pr: "#90 Add footer landmark round to uncovered menus"
last: "Landmark motion refactored from generic movement to icon-specific semantic micro-interactions across existing header strips and new footer strips."
chg:
- f: src/components/ui/SectionLandmarks.tsx
  a: edit
  n: "generic motion enum replaced by icon-specific actions; dedicated SVG effect layers added for mic waves, violin bow/strings, piano keys, vinyl+note, clock hands, card shuffle, hourglass sand, train wheels, tunnel light, coffee steam, passport stamp, suitcase tag/handle, compass needle, building lights, bridge water, gondola cabin, summit snow and related icons"
- f: src/index.css
  a: edit
  n: "600–1100 ms semantic animations; click/tap replay by keyed SVG remount; subtle random idle pulse every 10–15 s; reduced-motion disables all child effects"
- f: src/components/Layout.tsx
  a: edit
  n: "footer strip remains on /module/:id, /c1/module/:moduleId and /music/:id; active lesson/test/onboarding flows stay uncluttered"
vfy:
- c: "branch source audit: 27 icon action mappings, no remaining section-motion-* or old pulse-a/b refs"
  r: pass
- c: "Vercel preview"
  r: pending
- c: "npm test / npm run lint / npm run build"
  r: skip — GitHub connector has no local checkout runtime
next: ["review Vercel preview; merge only on explicit user instruction"]
avoid: ["production merge only on explicit user instruction", "do not decorate active lesson/exam flows unless explicitly requested"]
