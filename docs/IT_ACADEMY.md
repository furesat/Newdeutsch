# IT-Techniker Akademie (private)

Private area at `/akademie/*` to learn Junior IT-Techniker / IT-Support skills and professional IT German (target B2/C1) at the same time.

## Access (real authorization, not a hidden menu)

- `supabase/migrations/0003_academy.sql`: `academy_members` (who may open it) + `academy_progress` (one jsonb row per member). RLS on both; authenticated users can only **read their own** membership row and have **no** insert/update/delete grant on it. Progress is readable/writable only by the member and only while they are in `academy_members`. No anon grants, no service-role key.
- `api/academy.ts` + `api/_academy.ts`: every request needs `Authorization: Bearer <Supabase access token>`. The server checks the token with Supabase Auth (`/auth/v1/user`) and then reads `academy_members` **with the user's own token** (so RLS decides). Non-members get 401/403 and no content.
- Lesson content lives in `src/academy/content/` and is imported **only** by `api/academy.ts` (guard test in `src/test/academy-content.test.ts`). It is not in the client bundle; the browser receives it only after the membership check.
- Menu entries (desktop sidebar, More tab) render only after the server confirmed membership. Guests and local/no-Supabase mode never see the academy. Google / Microsoft / e-mail / passkey sign-in are unchanged.

### Owner setup (manual, once)

1. Supabase → SQL Editor → run `supabase/migrations/0003_academy.sql`.
2. Add yourself with the e-mail you sign in with (to verify — not guessed):
   ```sql
   insert into public.academy_members (user_id)
   select id from auth.users where email = 'deine-adresse@example.com'
   on conflict do nothing;
   ```
3. Optional AI (customer role-play, two-part feedback, lab explanations): the existing `GEMINI_API_KEY` + `GEMINI_MODEL` on Vercel. Without them everything works deterministically. AI calls use the existing best-effort daily cap (`LAB_DAILY_AI_CALLS`); costs follow your Gemini plan.

## Learning engine (`src/academy/engine.ts`)

- Lesson stages A–F: Verstehen (DE + optional TR), Fachwortschatz (10–15 terms, TTS via `/api/tts`, real Azure pronunciation assessment via the existing `PronunciationPractice`, SRS cards), Praxis (decision steps; wrong/risky choices explained, you only move on with the right decision), Kundengespräch (simulator), Feedback, Wissenstest (choice / spot-the-line / order; order adapts to topic mastery).
- Simulator: hidden facts per case; the customer reveals a fact only when asked (regex triggers on umlaut-folded input; some facts are gated by `after`). With AI, Gemini plays the customer from the same facts (validated; gated or unknown facts are dropped). Diagnosis + actions → deterministic technical score (required facts, diagnosis, good/risky actions) and a transparent language checklist (Sie, polite forms, questions, terms, summary). Optional AI feedback adds corrections and B2/C1 alternatives, labelled as an estimate.
- Windows 365 Labor: the app never touches the Cloud PC. The learner runs the command and pastes the output; regex rules (German and English Windows output) and follow-up checks against the pasted output decide. Risky tasks require an explicit acknowledgement. Optional AI explanation of the output / screenshot.
- Spaced repetition: `term:<id>` and `q:<id>` (wrongly answered questions come back the next day). Daily plans 20/40/60 min, study minutes, weak topics, error history, IT and German progress.
- Progress: Supabase `academy_progress` (RLS) + local cache `deutschweg:academy:<userId>` (newest wins). Not part of profile backups or `user_profile_state`.

## Content status

| Module | Status |
|---|---|
| 1 Windows 11 Administration | 3 lessons (Geräte-Manager/Treiber; Ereignisanzeige/Task-Manager; Dienste/Anmeldeinformationen/PowerShell) |
| 2 Netzwerktechnik | 3 lessons (IP/Subnetz/DHCP; DNS; Diagnose/Firewall/VPN) |
| 3 Microsoft Entra ID | 3 lessons (Entra ID vs. AD DS + Gruppen; Kennwort/MFA/Anmeldeprotokolle; Rollen/Unternehmensanwendungen/SSO) |
| 4 Microsoft 365 Administration | 3 lessons (Admin Center/Benutzer/Lizenzen; Exchange Online/Outlook-Troubleshooting; Teams/OneDrive/SharePoint/Intune) |
| 5 Active Directory & Windows Server | 3 lessons (DC/OUs/Benutzer, AGDLP, Kontosperre 4740; Gruppenrichtlinien LSDOU/gpresult; DNS- und DHCP-Server) |
| 6 IT-Support im Berufsalltag | 3 lessons (Tickets/Priorität/Dokumentation; Fernwartung, Betrugsanrufe, Softwareinstallation; Startprobleme, BitLocker, Hardwarediagnose) |
| 7 Professionelles IT-Deutsch | runs inside every lesson; own module planned |

18 lessons, 18 simulator cases, 17 lab tasks, 238 terms, 109 test questions.

## Adding content

Add a lesson object to a module file (`windows.ts`, `network.ts`, `entra.ts` or a new one), reference an existing or new scenario/lab, and set the module to `status: 'ready'` in `content/index.ts`. Scenario triggers must be lowercase and umlaut-folded (`ae/oe/ue/ss`). Run `npm test`: the content test checks ids, stage completeness and regexes, and that natural questions reach every required fact (add sample questions for new cases).

## Pending — paused by the owner (2026-10-20)

**Modul 7 „Professionelles IT-Deutsch“ is the last open phase. The owner asked to wait; start it only when they ask again.**

Planned scope (same structure as modules 1–6: 3 lessons, 3 simulator cases, labs where useful, tests):
1. Fragen zur Fehleranalyse und Vorgehen ankündigen (Kundengespräch auf B2/C1, Konjunktiv-Höflichkeit, Rückfragen, aktives Zuhören)
2. Eskalation an Kollegen und Übergabe (2nd Level, Lieferant/Hersteller; schriftlich + mündlich)
3. Status an Führungskräfte und Ticket-/Störungstexte (Störungsmeldung, Statusupdate, Abschlussbericht, E-Mail an alle Benutzer)

Then set `m7-itdeutsch` to `status: 'ready'` in `src/academy/content/index.ts` and update tests/docs as in the earlier phases.

