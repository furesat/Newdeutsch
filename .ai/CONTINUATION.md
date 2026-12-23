st: active
phase: review
last: "Full review of the staff section: 34 lessons re-read in 4 languages, other correct word orders accepted (orders.ts), Spanish app texts completed for lessons/settings/dictionary/exam, accessibility fixes, course content split into own chunks."
chg:
- f: src/content/team/*.ts, src/content/team/orders.ts
  a: edit
  n: "One name per person across lessons; wording fixes tr/en/es/de; ORDER_ALTS for word-order items (type: alts)"
- f: src/i18n/es.ts, src/components/ui/SpeakButton.tsx, src/pages/LessonPage.tsx, src/features/lesson/blocks.tsx
  a: edit
  n: "192 Spanish keys; speak button label follows the UI language, larger touch area; single main landmark, h2 block headings"
- f: vite.config.ts
  a: edit
  n: "course-a1/a2/b1/en chunks: main was close to the 2 MiB PWA precache limit"
vfy:
- c: "npm run lint; npm test; npm run build"
  r: pass
- c: "Chromium phone size, Spanish account on a fake Supabase: full round, axe check in light and dark"
  r: pass
- c: "Real accounts, real phones, native speakers"
  r: skip
next: ["Native Spanish and Pinzgau speakers read the lessons", "Custom SMTP before a whole team signs up by e-mail", "Hotel confirms times and alcohol rules"]
avoid: ["No internal hotel information in src/content/team; no prices except the confirmed dog fee", "Never commit the plain link key", "No guest mode for /eder"]
