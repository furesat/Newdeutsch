st: stable
phase: done
last: "Section-specific animated neon icon strips added under main page headers; home keeps its existing Berlin/Wien/Zermatt footer interactions."
chg:
- f: src/components/ui/SectionLandmarks.tsx
  a: add
  n: "7 route themes, 3 interactive line-art icons each, same pink/lavender/blue palette; tap/click/keyboard micro-animations"
- f: src/components/Layout.tsx
  a: edit
  n: "PageHeader automatically shows the matching icon strip under the title for curriculum, review, speaking, music, exam, vocabulary, dictionary, grammar, profile, more and other PageHeader screens"
- f: src/pages/Settings.tsx, src/pages/C1Curriculum.tsx, src/pages/C1Reference.tsx
  a: edit
  n: "custom headers also receive matching strips"
- f: src/index.css
  a: edit
  n: "glow/spin/sway/hop/slide/breathe/float/tilt animations + reduced-motion support"
vfy:
- c: "GitHub diff / route mapping review"
  r: pass
- c: "npm test / npm run lint / npm run build"
  r: skip — GitHub connector has no local checkout runtime
next: ["review preview and merge PR only on explicit user instruction"]
avoid: ["production merge only on explicit user instruction", "do not add strips inside distraction-sensitive active lesson/exam step headers unless requested"]
