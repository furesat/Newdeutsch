st: active
phase: active
last: "Place for drawn lesson videos: list, player on the first step of a lesson, first video for m01-l1 (4:34, five chapters with jump buttons). New videos come as pull requests from Singra (singra_lesson_video)."
chg:
- f: src/content/videos.json, public/videos/lessons, src/lib/lessonVideo.ts, src/features/lesson/LessonVideo.tsx, src/pages/LessonPage.tsx
  a: add
  n: "Video replaces the cover on step 1; lessons without a video stay as they were; not precached"
- f: src/i18n/{tr,de,en,es}.ts
  a: edit
  n: "lesson.video, lesson.videoError"
- f: docs/LESSON_VIDEOS.md, src/test/lesson-video.test.tsx
  a: add
  n: "How a video arrives; every listed video needs its lesson and three files"
vfy:
- c: "npm run lint; npm test; npm run build"
  r: pass
- c: "Chromium 390 px and 1280 px: m01-l1 plays with captions track"
  r: pass
- c: "Real iPhone, native speakers"
  r: skip
next: ["Videos for the other lessons through Singra", "Make the 186 missing covers from docs/image-prompts/education.json, then scripts/education-image-thumbs.py", "Owner: songs off in Vercel, postal address, price and buyer, terms, logo permission (docs/SALES_READINESS.md)", "Then phase 2: offer page and payment or invoice", "Native Spanish and Pinzgau speakers read the lessons", "Custom SMTP before a whole team signs up by e-mail", "Hotel confirms times and alcohol rules"]
avoid: ["No macOS voices in videos (licence: personal use only)", "No internal hotel information in src/content/team; no prices except the confirmed dog fee", "Never commit the plain link key", "No guest mode for /eder", "No real names or e-mail in defaultProfiles"]
