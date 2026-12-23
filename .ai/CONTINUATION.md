st: active
phase: review
last: "Picture rounds /eder/bilder (picture + sound, no translation, 11 topics, progress.pics). Before: Staff lessons and tests need no typing any more: choices.ts (reading, gaps, fixes), word tiles for sentences and dictation. Before: Teachers see only their hotel, all = Eder Collection (migration 0008, settings.team.hotel); the owner manages teachers in the panel (Teachers.tsx, team_teacher_grants). Before: teacher panel /eder/lehrer (0007 applied 2026-12-23, owner added); staff lessons load only for staff; before that full review of the staff section (texts, word orders, 192 Spanish keys, accessibility, course chunks)."
chg:
- f: src/features/team/{Pictures.tsx,PictureScene.tsx,pictures.ts,picturesCopy.ts}, src/content/team/{pictures.ts,pictureArt.json}
  a: add
  n: "Three stages per topic; pictures Microsoft Fluent Emoji (MIT)"
- f: src/features/team/{TeacherPanel.tsx,teacher.ts,teacherCopy.ts}, supabase/migrations/0007_team_teachers.sql, src/pages/Privacy.tsx
  a: add
  n: "Access checked in the database; only staff with settings.team.share; progress.quizLog"
- f: src/content/course.ts, src/content/team/ids.ts, src/features/team/useTeamContent.ts, src/App.tsx
  a: edit
  n: "loadTeamCourses(): team content is a dynamic chunk, App waits for it; tests load it in setup.ts"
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
