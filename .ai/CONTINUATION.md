st: stable
phase: split
last: "feature 1 Hata Defteri done (/mistakes); next features 2 Artikel-Trainer, 3 dinleme modu, 5 yazma atölyesi, 4 konuşma arkadaşı; merged codex Goethe A1 simulation (/exam?mode=goethe-a1) + OG locale alignment"
chg:
- f: src/content/goetheA1.ts, src/lib/goetheA1.ts, src/features/goethe/
  a: add
  n: "15 hearing + 15 reading, form/letter, five oral rounds; 20-minute automatic track with 2/1/2 repetitions and examples; wall-clock expiry and validated resume; TR/DE/EN UI; synthetic DE speech via existing TTS proxy/device fallback; no solutions before submission; optional mic recording reused and cleaned up"
- f: public/images/goethe-a1/, docs/GOETHE_A1.md, docs/goethe-a1-image-prompts.json
  a: add
  n: "five paired adverts, ten original newspaper-like ads, ~500 KB; mobile readable stacked cards + zoom, full German alt; native notices/emails/form/action cards; official format sources and reproduction prompts"
- f: src/pages/Exam.tsx, src/store/useStore.ts, src/types/progress.ts
  a: edit
  n: "existing /exam?mode=goethe-a1 lazy feature; classic flow retained; draft and ten estimates inside existing profile progress; stale-profile guard; estimates do not affect curriculum quiz scores/XP/badges; text follows existing backup settings, recordings never uploaded/persisted"
- f: src/test/goethe-a1.test.ts, src/test/goethe-a1-ui.test.tsx, src/test/goethe-audio.test.ts
  a: add
  n: "29 new model/UI/audio tests"
vfy:
- c: "npm test / npm run lint / npm run build"
  r: pass (269)
- c: "Chromium 402px /curriculum C1, /c1/module/c1-m3, /sprechen calm rehearsal"
  r: pass (no page errors)
next: ["FEATURE ROADMAP (proposed, user to pick): 1 Hata defteri — wrong exercise/test/song answers stored profile-scoped + spaced re-test session (recordExercise today stores only a boolean); 2 Artikel-Trainer der/die/das — 174 nouns with article in modules, rule hints, SRS per noun; 3 Eller-serbest dinleme modu — lesson vocab/dialogue audio playlist via /api/tts, background + lock screen; 4 A1 konuşma arkadaşı — module-bound AI chat with dialogue characters, new guarded endpoint; 5 Yazma atölyesi — AI-corrected writing A1 SMS → hotel guest email → C1 Stellungnahme (exam write = self-checklist today); errors from 4/5 feed 1", "C1 lesson section titles come from markdown (content, stays TR)", "use manifest alt texts (de/tr/en) if any generated image becomes informative", "user: Xcode re-run for new icon", "desktop: consider wider center column on xl for Cam pages"]
avoid: ["Goethe A1: do not copy official exam questions/recordings or imply Goethe endorsement; writing/speaking results are self-assessed estimates", "never translate(lang) for a de/en dict that may not be loaded — use LANG_NAMES / loadLang first", "no @/i18n import in src/lib/labFeedback.ts, labReplay.ts, content/speaking/liveScenarios.ts (shared with api/ serverless)", "do not translate lesson/song/C1 content (Turkish course for Turkish speakers)", "every new UI string needs tr+de+en", "do not use public/images/learning-generated/03-lernen-motivation.avif", "no precaching of photos", "keep classic look untouched (html.cam only)", "never Sie in Speaking Lab content", "production merge only on explicit user instruction"]
risk: "Client-only metadata: non-JavaScript crawlers/share previews still read the static Turkish head; no SSR or prerender."
