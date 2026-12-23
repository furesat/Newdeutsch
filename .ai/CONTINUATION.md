st: stable
phase: done
last: "Staff listening round /eder/hoeren added and dog rule live (PR #331); hotel times unified."
chg:
- f: src/features/team/{EarRound.tsx,plan.ts,copy.ts,TeamHome.tsx}, src/App.tsx, src/lib/pageMeta.ts
  a: add
  n: "Hear a guest or colleague, choose the answer; finished lessons only, half from the own job"
- f: src/content/team/{more,replies}.ts
  a: edit
  n: "Dogs at the Frida: two at a time, 30 euros per night (confirmed by the owner)"
- f: src/content/team/{region,es,de}.ts
  a: edit
  n: "Check-in 15 and check-out 11 in all three hotels (owner; websites of Eder and Sepp said otherwise)"
vfy:
- c: "npm run lint; npm test; npm run build"
  r: pass
- c: "Chromium phone size, Spanish account on a fake Supabase: full round"
  r: pass
- c: "Real accounts, real phones, native speakers"
  r: skip
next: ["Native Spanish and Pinzgau speakers read the lessons", "Custom SMTP before a whole team signs up by e-mail", "Hotel confirms times and alcohol rules"]
avoid: ["No internal hotel information in src/content/team; no prices except the confirmed dog fee", "Never commit the plain link key", "No guest mode for /eder"]
