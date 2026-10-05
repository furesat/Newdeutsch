st: stable
phase: done
last: "Second landmark pass: footer-style animated icon strips cover menu/study routes that did not have the new header strips."
chg:
- f: src/components/ui/SectionLandmarks.tsx
  a: edit
  n: "footer variant added; new learn set = Münchner Frauenkirche / Heidelberger Brücke / Alpengondel; new music set = Violine / Klavier / Elbphilharmonie"
- f: src/components/Layout.tsx
  a: edit
  n: "footer strip rendered at bottom of /module/:id, /c1/module/:moduleId and /music/:id; active lesson/test/onboarding flows stay uncluttered"
- f: src/index.css
  a: edit
  n: "footer spacing/entry animation; existing tap animations and reduced-motion rules reused"
vfy:
- c: "GitHub source/diff review"
  r: pass
- c: "Vercel preview build"
  r: pending
- c: "npm test / npm run lint / npm run build"
  r: skip — GitHub connector has no local checkout runtime
next: ["review preview; merge only on explicit user instruction"]
avoid: ["production merge only on explicit user instruction", "do not decorate active lesson or exam flows unless explicitly requested"]
