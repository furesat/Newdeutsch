st: stable
phase: split
pr: "#70 merged to main 2026-10-03; production /api/lab-auth 200 configured/ai/live true"
last: "Konuşmacı kulağı v2 all 3 phases: Austrian/dialect/phone/daily content + meaning/detail/accent tasks + phone filter + adaptive accents; recording station (Dexie v6 voices, consent, device-only); experimental Gemini TTS regional style (api/lab-tts, GEMINI_TTS_MODEL); earlier: open mode: no LAB_ACCESS_CODE → all /api authorized, access card hidden (user request, personal use; re-set code before public launch); Azure Speech resource recreated by user (old trial expired) → voice works; fix: robotic voice — azureSpeech marked Azure unavailable for the whole session after one failure (401 without access cookie / old 500s / autoplay block); now 30 s back-off, autoplay block not counted, reset after access code; access card also in Settings → Ses; earlier fix: Vercel functions crashed (ERR_MODULE_NOT_FOUND, ESM needs .js in relative imports) → all api imports + liveScenarios chain use .js, guard test src/test/api-esm-imports.test.ts; Supabase prod lacks device_profile_state (only 0001 v1 applied) → needs migration; feature 3 Yolda Almanca done (/unterwegs); earlier: 2 Artikel-Trainer (/artikel), Goethe A1 two mock tests, 1 Hata Defteri"
chg:
- f: src/lib/speechPlayer.ts, src/features/goethe/audio.ts
  a: edit
  n: "shared abortable speech player (Azure /api/tts by voice + device fallback by lang, bounded cache); playGoethe now a thin wrapper (same behaviour, tests unchanged)"
- f: api/tts.ts
  a: edit
  n: "tr-TR voices get xml:lang tr-TR (Turkish meaning in listening); voice tr-TR-EmelNeural to verify"
- f: src/lib/listening.ts (+test), src/pages/Listen.tsx, src/test/listen-page.test.tsx
  a: add
  n: "playlist from an unlocked module: vocab (DE→pause→TR→DE or TR→3 s recall→DE→DE) + dialogue lines; slow/normal; prev/next/pause/loop; Media Session metadata + play/pause/next/prev (lock screen, headphones); pauses music"
- f: src/App.tsx, src/lib/pageMeta.ts, src/pages/More.tsx, src/i18n/*, AGENTS.md
  a: add
  n: "/unterwegs noindex route, More item, listen.* keys"
vfy:
- c: "npm test / npm run lint / npm run build"
  r: pass (360)
- c: "Chromium 402px /unterwegs (api/tts 503 → device voice) setup + playing"
  r: pass (de/tr/de sequence, no page errors)
- c: "iPhone lock screen / background continuation; Azure tr-TR voice"
  r: skip (needs device / live Azure) — to verify
next: ["USER: optionally set GEMINI_TTS_MODEL in Vercel (TTS model name from AI Studio) to enable Konuşmacı kulağı AI accent; verify accent quality", "USER: run the device_profile_state block of supabase/migrations/0001_device_state.sql in Supabase SQL Editor (prod only has v1 device_state; MCP apply_migration timed out twice) — until then cloud sync 404s", "next feature: 5 Yazma Atölyesi (AI-corrected writing; reuse Codex Goethe letter endpoint if merged, fixes → Hata Defteri FixItem source writing)", "then feature 4 A1 Konuşma Arkadaşı", "Yolda Almanca on device: verify background playback continues between items (timers in background WKWebView) and Media Session controls; music handlers are only re-registered on next song", "Goethe AI letter assessment: ASSIGNED TO ChatGPT/Codex by user — do not start here unless asked; more mock tests = new GoetheTest file + add to GOETHE_TESTS (unique question ids)", "FEATURE ROADMAP: 1 Hata defteri DONE; 2 DONE (/artikel); 2 Artikel-Trainer der/die/das — 174 nouns with article in modules, rule hints, SRS per noun; 3 Eller-serbest dinleme modu — lesson vocab/dialogue audio playlist via /api/tts, background + lock screen; 4 A1 konuşma arkadaşı — module-bound AI chat with dialogue characters, new guarded endpoint; 5 Yazma atölyesi — AI-corrected writing A1 SMS → hotel guest email → C1 Stellungnahme (exam write = self-checklist today); errors from 4/5 feed 1", "C1 lesson section titles come from markdown (content, stays TR)", "use manifest alt texts (de/tr/en) if any generated image becomes informative", "user: Xcode re-run for new icon", "desktop: consider wider center column on xl for Cam pages"]
avoid: ["before public launch: set LAB_ACCESS_CODE again (open mode exposes Azure/Gemini quota)", "api/ runtime imports: relative paths must end in .js, no @/ aliases (Vercel native ESM)", "Goethe A1: do not copy official exam questions/recordings or imply Goethe endorsement; writing/speaking results are self-assessed estimates", "never translate(lang) for a de/en dict that may not be loaded — use LANG_NAMES / loadLang first", "no @/i18n import in src/lib/labFeedback.ts, labReplay.ts, content/speaking/liveScenarios.ts (shared with api/ serverless)", "do not translate lesson/song/C1 content (Turkish course for Turkish speakers)", "every new UI string needs tr+de+en", "do not use public/images/learning-generated/03-lernen-motivation.avif", "no precaching of photos", "keep classic look untouched (html.cam only)", "never Sie in Speaking Lab content", "production merge only on explicit user instruction"]
risk: "Client-only metadata: non-JavaScript crawlers/share previews still read the static Turkish head; no SSR or prerender."
