st: stable
phase: done
last: "Staff area /eder for Eder Hotels: private link, 12 modules / 24 lessons in TR + EN on the existing lesson engine."
chg:
- f: src/content/team/*, src/content/course.ts, src/types/content.ts
  a: add
  n: "Course.team; eder-mNN / en-eder-mNN; excluded from level choice and the public dictionary"
- f: src/lib/teamAccess.ts, src/features/team/*, src/App.tsx, src/features/auth/GuestGuard.tsx
  a: add
  n: "Link gate (SHA-256 only), join screen, staff home, phrase finder, dialect round; staff guests open A1-B1 + review tools"
- f: src/pages/{ModuleDetail,More}.tsx, src/components/{Layout,ui/TappableText}.tsx, src/lib/{scenes,pageMeta,moduleAccess}.ts, vite.config.ts
  a: edit
  n: "Entries, pictures, noindex metadata, separate team-content chunk (main chunk is close to the 2 MiB PWA limit)"
- f: docs/EDER_TEAM.md, src/test/{team.test.tsx,page-meta.test.ts}, AGENTS.md, .ai/MAP.md
  a: docs
  n: "Fact sources, link rotation, guards"
vfy:
- c: "npm run lint; npm test; npm run validate:vocabulary; npm run build"
  r: pass
- c: "Chromium 390 tr / 1440 en with fake Supabase: locked page, link, join, home, search, lesson steps, module, reload"
  r: pass
- c: "Live link on real phones; TTS of dialect spellings"
  r: skip
next: ["Native Pinzgau speaker reads eder-m11/m12", "Hotel confirms times and approves use of its name", "More explanation languages when the team needs them"]
avoid: ["No internal hotel information in src/content/team: it ships in the public bundle", "Never commit the plain link key"]
