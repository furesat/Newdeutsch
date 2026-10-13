st: stable
phase: done
last: "Landing start CTA fix: signed-out + onboarded visitors were sent to / (landing again); now go to the sign-in screen"
chg:
- f: src/pages/Landing.tsx
  a: fix
  n: "start() uses signInPath when auth.status === signedOut"
vfy:
- c: "npm test / npm run lint / npm run build"
  r: pass
- c: "Chromium 390 de, fake Supabase, onboarded true/false, hero + bottom CTA"
  r: pass
risk: ["src/test/app.test.tsx landing test flaked once under full-suite load (passed alone + 2 reruns)"]
next: ["B1 module 11 per docs/B1_COURSE_PLAN.md", "user: run supabase/migrations/0002_user_profile_state.sql in Supabase SQL Editor"]
avoid: ["never merge docs/goethe-sources into main or copy Goethe questions/examples/audio into the app (copyright); use only as reference", "do not decorate active lesson/exam flows unless explicitly requested", "no liquid-glass lens layer on chips/tabs (tried + reverted 2026-10-05: user found it ugly and slow — extra backdrop-filters)", before public launch: set LAB_ACCESS_CODE again (open mode exposes Azure/Gemini quota)", "api/ runtime imports: relative paths must end in .js, no @/ aliases (Vercel native ESM)", "Goethe A1: do not copy official exam questions/recordings or imply Goethe endorsement; writing/speaking results are self-assessed estimates", "never translate(lang) for a de/en dict that may not be loaded — use LANG_NAMES / loadLang first", "no @/i18n import in src/lib/labFeedback.ts, labReplay.ts, content/speaking/liveScenarios.ts (shared with api/ serverless)", "do not translate lesson/song/C1 content (Turkish course for Turkish speakers)", "every new UI string needs tr+de+en", "do not use public/images/learning-generated/03-lernen-motivation.avif", "no precaching of photos", "keep classic look untouched (html.cam only)", "never Sie in Speaking Lab content", "production merge only on explicit user instruction"]
