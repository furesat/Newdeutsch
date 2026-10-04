st: stable
phase: done
pr: "#76 https://github.com/furesat/Newdeutsch/pull/76 — open, mergeable; codex/goethe-a1-four-more → main; body done; not merged"
last: "Verified PR #69 merged; current main bbaa48c already had TEST_02. Added four original adult A1 models (3–6), now six total. Practice has no deadline/clock interval and free navigation across Hören/Lesen/Schreiben/Sprechen before submission; existing drafts/results/mistakes stay per model. Earlier main features preserved: Konuşmacı kulağı v2 / recording station / Gemini regional style; Yolda Almanca, Artikel-Trainer, Hata Defteri, lazy UI languages; shared speechPlayer and open-mode auth unchanged."
chg:
- f: src/content/goetheA1Test0{3,4,5,6}.ts, src/content/goetheTests.ts
  a: add
  n: "4 full original models: 15 hearing (6/4/5), 15 reading (5/5/5), five form fields, 3-point ~30-word letter, five oral rounds; unique c/d/e/f ids; GoetheTest registry reused"
- f: src/features/goethe/{GoetheA1,Documents,copy}.tsx/ts, src/lib/goetheA1.ts
  a: fix
  n: "practice: 4 sections immediately, direct 15-question selectors and five oral cards, no forced written delivery before speaking; one confirmed finish; legacy oral-ready/oral practice drafts reopen as written; answer navigation does not abort timed exam track; native object pictures; new copy TR/DE/EN"
- f: public/images/goethe-a1/test-*.webp, docs/{GOETHE_A1.md,goethe-a1-image-prompts.json}, src/test/goethe-a1-tests.test.ts, src/test/goethe-a1-ui.test.tsx
  a: add
  n: "20 paired reading-ad assets (~1.6 MB), only necessary raster visuals, imagegen → WebP q88, full German alternatives and zoom; test structure/assets/independent grading/legacy drafts/arbitrary practice navigation/timed track regression"
vfy:
- c: "npm test"
  r: pass (395 tests, 73 files)
- c: "npm run lint"
  r: pass
- c: "npm run build; then git checkout vite.config.d.ts"
  r: pass
- c: "Chromium 390px / 1440px: all models 3–6 and all 20 advert pairs, zoom/Escape, arbitrary question/card/section jumps, answer persistence on reload, complete practice result, TR/DE/EN"
  r: pass (no page errors; speech mocked)
- c: "live Azure / physical microphone / iPhone background audio"
  r: skip (needs device/live service) — to verify
next: ["USER: optionally set GEMINI_TTS_MODEL in Vercel (TTS model name from AI Studio) to enable Konuşmacı kulağı AI accent; verify accent quality", "USER: run the device_profile_state block of supabase/migrations/0001_device_state.sql in Supabase SQL Editor (prod only has v1 device_state; MCP apply_migration timed out twice) — until then cloud sync 404s", "next feature: 5 Yazma Atölyesi (AI-corrected writing; reuse Codex Goethe letter endpoint if merged, fixes → Hata Defteri FixItem source writing)", "then feature 4 A1 Konuşma Arkadaşı", "Yolda Almanca on device: verify background playback continues between items (timers in background WKWebView) and Media Session controls; music handlers are only re-registered on next song", "Goethe AI letter assessment: ASSIGNED TO ChatGPT/Codex by user — do not start here unless asked; more mock tests = new GoetheTest file + add to GOETHE_TESTS (unique question ids)", "FEATURE ROADMAP: 1 Hata defteri DONE; 2 DONE (/artikel); 2 Artikel-Trainer der/die/das — 174 nouns with article in modules, rule hints, SRS per noun; 3 Eller-serbest dinleme modu — lesson vocab/dialogue audio playlist via /api/tts, background + lock screen; 4 A1 konuşma arkadaşı — module-bound AI chat with dialogue characters, new guarded endpoint; 5 Yazma atölyesi — AI-corrected writing A1 SMS → hotel guest email → C1 Stellungnahme (exam write = self-checklist today); errors from 4/5 feed 1", "C1 lesson section titles come from markdown (content, stays TR)", "use manifest alt texts (de/tr/en) if any generated image becomes informative", "user: Xcode re-run for new icon", "desktop: consider wider center column on xl for Cam pages"]
avoid: ["before public launch: set LAB_ACCESS_CODE again (open mode exposes Azure/Gemini quota)", "api/ runtime imports: relative paths must end in .js, no @/ aliases (Vercel native ESM)", "Goethe A1: do not copy official exam questions/recordings or imply Goethe endorsement; writing/speaking results are self-assessed estimates", "never translate(lang) for a de/en dict that may not be loaded — use LANG_NAMES / loadLang first", "no @/i18n import in src/lib/labFeedback.ts, labReplay.ts, content/speaking/liveScenarios.ts (shared with api/ serverless)", "do not translate lesson/song/C1 content (Turkish course for Turkish speakers)", "every new UI string needs tr+de+en", "do not use public/images/learning-generated/03-lernen-motivation.avif", "no precaching of photos", "keep classic look untouched (html.cam only)", "never Sie in Speaking Lab content", "production merge only on explicit user instruction"]
risk: "Client-only metadata: non-JavaScript crawlers/share previews still read the static Turkish head; no SSR or prerender."
