st: active
phase: active
last: "Sales readiness phase 1: Las Eders logo in the staff area, neutral default profile, songs switch removes songs from UI and build, self-hosted app fonts, all lessons walked through in the browser. Includes PR #337: staff lessons without typing (choices.ts, word tiles) and picture rounds /eder/bilder."
chg:
- f: public/images/{vocab,lessons,c1-lessons,modules}, src/lib/scenes.ts, src/content/covers.json
  a: add
  n: "Word cards 128/128; covers 37/223, the rest wait for the ChatGPT limit (resets 2026-12-26 23:49 CET)"
- f: src/features/team/LasEdersLogo.tsx, public/images/brand/las-eders.svg
  a: add
  n: "Original green on white, never recolour"
- f: src/types/progress.ts, src/content/romantic.ts, src/features/auth/AccountProfileGate.tsx
  a: fix
  n: "No real names in the bundle; SEED_PROFILE_IDS keeps old installs working"
- f: vite.config.ts, src/lib/turkishOnly.ts, src/components/Layout.tsx, src/pages/{Landing,Dashboard}.tsx
  a: edit
  n: "VITE_SONGS_AUDIO=off: no songs in menus, landing, sitemap, manifest or dist"
- f: src/features/team/{Pictures.tsx,PictureScene.tsx,pictures.ts,picturesCopy.ts}, src/content/team/{pictures.ts,pictureArt.json,choices.ts}
  a: add
  n: "Picture + sound, 11 topics, progress.pics; pictures Microsoft Fluent Emoji (MIT)"
- f: docs/SALES_READINESS.md
  a: docs
  n: "Open points, most need the owner"
vfy:
- c: "npm run lint; npm test; npm run build"
  r: pass
- c: "axe scan, 25 pages, light and dark"
  r: fail (14 colour-contrast findings, older than this change: accent Gül with white text)
- c: "Chromium: 484 routes, 2840 lesson steps, 390 px and 1440 px"
  r: pass
- c: "Real accounts, real phones, native speakers"
  r: skip
next: ["Make the 186 missing covers from docs/image-prompts/education.json, then scripts/education-image-thumbs.py", "Hotel pilot: one staff member and one teacher, link to first test result on real phones", "Owner: logo and staff-data agreement with the hotel, songs, Impressum address (docs/SALES_READINESS.md)", "Native Spanish and Pinzgau speakers read the lessons", "Custom SMTP before a whole team signs up by e-mail", "Hotel confirms times and alcohol rules"]
avoid: ["No offer page, price or payment: owner decided on 2026-12-25 that there is no paid sale for now", "No internal hotel information in src/content/team; no prices except the confirmed dog fee", "Never commit the plain link key", "No guest mode for /eder", "No real names or e-mail in defaultProfiles"]
