st: stable
phase: done
last: "Staff area /eder: Spanish and German-in-German added (all lessons), basics module m00, account required, progress and membership travel with the account."
chg:
- f: src/content/team/{basics,es,de,tips,build,index}.ts, src/content/course.ts
  a: add
  n: "es-eder-mNN, m00 basics, tips per mother tongue; practiceCourse() feeds Artikel and Unterwegs in the learner's language"
- f: src/i18n/{es,index}.ts
  a: add
  n: "Spanish = partial layer over English; getLang() stays en, getAppLang() is es; texts redraw when a dictionary arrives"
- f: src/features/team/*, src/lib/teamAccess.ts, src/features/auth/{LoginScreen,AccountProfileGate,GuestGuard}.tsx, src/App.tsx
  a: edit
  n: "Link → account (no guest) → setup; settings.team per profile; retry instead of an empty profile when the cloud fails; push on online"
- f: src/pages/{Listen,Articles,Settings,Curriculum,Review,Vocabulary}.tsx, api/tts.ts, src/lib/smartPractice.ts
  a: edit
  n: "es/en meanings and voices"
vfy:
- c: "npm run lint; npm test; npm run build"
  r: pass
- c: "Chromium 390 es / 1440 en with a fake Supabase server: sign-up, setup, lesson, sync, sync failure, new phone without link, cloud down"
  r: pass
- c: "Real Google / e-mail sign-up on the live project; real phones; es/en Azure voices"
  r: skip
next: ["Native Spanish and Pinzgau speakers read the lessons", "Custom SMTP before a whole team signs up by e-mail", "Hotel confirms times and use of its name"]
avoid: ["No internal hotel information in src/content/team: it ships in the public bundle", "Never commit the plain link key", "No guest mode for /eder"]
