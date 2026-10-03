st: stable
phase: done
last: "Goethe A1 adult preparation/simulation complete: original full test, 10 visual adverts, timed 65+15 minutes and untimed practice, answer sheet, submission locks, exact score conversion, self-assessed writing/speaking, profile draft/history"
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
- c: npm test
  r: pass (330 tests, 62 files)
- c: npm run lint
  r: pass
- c: npm run build
  r: pass (existing large-chunk warning)
- c: git checkout vite.config.d.ts
  r: pass
- c: Chromium mobile 390px / desktop 1440px
  r: pass (full practice flow, adverts/zoom/Escape, no overflow/page errors, TR/DE/EN; audio mocked)
- c: sitemap / robots / generated text and image inspection / git diff --check
  r: pass
next: ["review Goethe PR; do not merge without explicit instruction", "parallel UI/features PR #66 remains open", "separate meta/lazy-language integration PR #68 remains open"]
avoid: ["do not copy official exam questions/recordings or imply Goethe endorsement", "writing/speaking results are self-assessed estimates, not official examiner scores", "do not translate existing lesson/song/C1 content", "keep classic look and exam flow intact", "no precaching photos", "never use public/images/learning-generated/03-lernen-motivation.avif", "no @/i18n in existing server-shared lab files", "production merge only on explicit instruction"]
risk: "Solo speaking with fixed partner prompts differs from the real group exam with two examiners. Hearing uses synthetic speech, needs audible device/service audio and an open tab; interrupted/reloaded listening is flagged and deadlines keep running. Native microphone/German voice quality requires target-device verification."
route: /exam?mode=goethe-a1 (existing /exam metadata/sitemap)
pr: codex/goethe-a1-simulation -> main; body done; do not merge
