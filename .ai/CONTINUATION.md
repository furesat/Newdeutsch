st: stable
phase: split
last: "IT-Techniker Akademie phase 1: private /akademie with server-checked membership, engine, Windows 11 / Netzwerk / Entra ID starter lessons"
chg:
- f: supabase/migrations/0003_academy.sql
  a: db
  n: "academy_members (owner-managed) + academy_progress, RLS member-only"
- f: api/academy.ts, api/_academy.ts
  a: auth
  n: "Supabase bearer token + academy_members lookup with the user's token; content only for members"
- f: src/academy/**, src/features/academy/**
  a: add
  n: "engine (stages A–F, SRS, adaptive tests, daily plan, simulator, lab checks), 9 lessons, 9 cases, 8 labs; docs/IT_ACADEMY.md"
vfy:
- c: "npm test"
  r: pass
- c: "npm run lint"
  r: pass
- c: "npm run build"
  r: pass
- c: "Chromium 390/1440 tr/de/en, mocked session + /api/academy"
  r: pass
- c: "live Supabase RLS / Gemini"
  r: skip
  n: "to verify after owner runs 0003 SQL + inserts own user id"
route: "/akademie/* noindex, not in sitemap/robots"
next:
- "Owner: run supabase/migrations/0003_academy.sql and insert own academy_members row (docs/IT_ACADEMY.md)"
- "Academy phase 2: Modul 4 Microsoft 365 (Admin Center, Lizenzen, Exchange Online, Outlook, Teams, OneDrive/SharePoint, Intune) lessons + cases + labs"
- "Academy phase 3: Modul 5 AD DS & Windows Server; phase 4: Modul 6 Berufsalltag (Ticket, Remote Support, Drucker, Startprobleme); phase 5: Modul 7 IT-Deutsch deep dive (Eskalation, Status an Führungskräfte, Ticket-Texte)"
- "Still open from before: B1-specific Goethe exam engine + 20 original exams (docs/GOETHE_A2_EXPANSION.md)"
avoid:
- "Never import src/academy/content from client code (guard test); never add academy membership writes to the app"
- "Academy labs never execute anything on real systems; keep risk acknowledgement"
- "No fake pronunciation scores; AI feedback labelled as estimate"
- "Before public launch restore LAB_ACCESS_CODE; open mode exposes Azure/Gemini quota"
- "API relative runtime imports end in .js; no @ aliases in shared server code (src/academy/{ai,types,content} included)"
- "New UI copy requires TR/DE/EN; German task text stays German"
- "Speaking Lab keeps du/ihr; academy customers and exam tasks use Sie"
