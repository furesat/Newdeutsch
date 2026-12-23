st: stable
phase: done
last: "Staff training deepened: 34 lessons, conversation step in every lesson, one more job lesson per department, facts tied to the right hotel."
chg:
- f: src/content/team/{more,replies}.ts, build.ts, departments.ts, team.ts, region.ts, tips.ts
  a: add
  n: "6 lessons, 102 reply situations; times now name the hotel; invented New Year sentence removed"
- f: src/features/team/{plan,useNextModule,TeamHome,copy}, src/pages/{LessonPage,ModuleDetail,Profile}.tsx, src/App.tsx, src/components/Layout.tsx
  a: edit
  n: "Next module follows the department path; due cards on /eder; /app -> /eder for staff not learning in Turkish"
- f: src/i18n/badges.ts, src/components/Celebration.tsx
  a: add
  n: "Badges in DE/EN/ES"
vfy:
- c: "npm run lint; npm test; npm run build"
  r: pass
- c: "Chromium: all 34 Spanish lessons and 13 module tests solved by clicking, fake Supabase"
  r: pass
- c: "Real accounts, real phones, native speakers"
  r: skip
next: ["Native Spanish and Pinzgau speakers read the lessons", "Custom SMTP before a whole team signs up by e-mail", "Hotel confirms times, dog and alcohol rules"]
avoid: ["No internal hotel information or prices in src/content/team", "Never commit the plain link key", "No guest mode for /eder"]
