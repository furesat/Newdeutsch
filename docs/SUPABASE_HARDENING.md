# Supabase hardening (audit P0-02)

Status: **applied to the live project on 2026-10-22** (owner approval in chat; project `lgdwdovhjdjloswrydvv`, the only project of the account, the one in `VITE_SUPABASE_URL`). Further live changes still need the owner.

## Live state (2026-10-22)

- **Backup first:** `backup.device_state_20261022` (0 rows) and `backup.device_profile_state_20261022` (281 rows). The `backup` schema is not exposed to the Data API; anon/authenticated have no rights on it.
- **0004 (lock):** anon/authenticated grants on `device_state` / `device_profile_state` revoked; `has_table_privilege('anon', …)` = false. The six old `using (true)` policies are still listed (dropping them timed out through the MCP); without grants they give no access. Drop them in the SQL editor when convenient.
- Before the lock `device_profile_state` was still written (94 rows in 3 days, last minutes before): signed-out sessions or old app builds. Those pushes now fail and the data stays on the device; account sync (`user_profile_state`) is unchanged.
- **0005 (AI quota):** `ai_usage`, `ai_usage_total` (RLS, no client rights) and `take_ai_quota` (execute: authenticated only) created.
- **0003 (academy):** tables + policies created; the owner account is the only row in `academy_members`.
- **Advisors after the change:** `take_ai_quota` is SECURITY DEFINER callable by signed-in users (intended; a signed-in user could call it directly and use up the shared daily total — low risk, the per-user limit is passed by the server only); "leaked password protection" is off (Auth setting, owner in the dashboard); `ai_usage*` have RLS without policies (intended: no client access).


## What the code does now

- **Signed-in learners:** sync only to `user_profile_state` (0002, RLS `auth.uid() = user_id`).
  - If that table is missing, nothing is uploaded.
  - Settings shows "Hesap yedeği henüz kurulmadı; verilerin bu cihazda güvende."
  - The open device tables are never written or read for an account (`src/lib/sync.ts`, test `src/lib/sync-account-safety.test.ts`).
- **Guests:** never sync.
- **No account** (signed out, or the session is still loading at startup): no cloud sync at all since 2026-10-22 — the startup reconcile used to read/write `device_profile_state` before the session was known; the device tables are locked and no longer used by the code.

## 1 · Read-only audit (owner, SQL editor of the DeutschDa project)

First confirm it is the right project: the URL matches `VITE_SUPABASE_URL` of the Vercel project. Then run:

```sql
-- policies on the learning tables
select schemaname, tablename, policyname, roles, cmd, qual, with_check
from pg_policies
where tablename in ('device_state', 'device_profile_state', 'user_profile_state', 'academy_members', 'academy_progress')
order by tablename, policyname;

-- grants for anon / authenticated
select table_name, grantee, privilege_type
from information_schema.role_table_grants
where table_schema = 'public' and grantee in ('anon', 'authenticated')
order by table_name, grantee, privilege_type;

-- RLS switched on?
select relname, relrowsecurity from pg_class
where relname in ('device_state', 'device_profile_state', 'user_profile_state');

-- how many legacy rows exist (counts only, no contents)
select 'device_state' as t, count(*) from public.device_state
union all select 'device_profile_state', count(*) from public.device_profile_state;
```

**Expected risk:** `device_*` show `using (true)` for `anon`. That means anyone with the public anon key can read every row.

## 2 · Lock the legacy tables

1. Take a backup (Database → Backups, or export the two tables).
2. Run `supabase/migrations/0004_lock_device_tables.sql`. It drops the open policies and revokes anon/authenticated. Rows stay in place.
3. Check again with the queries above. The device tables should have no policies and no anon/authenticated grants.

## 3 · Negative test (owner, test project or with two test accounts)

- With the anon key: `select * from device_profile_state` → permission denied / 0 rows.
- User A cannot `select`, `insert` or `update` user B's `user_profile_state` row.

## Open (U-01 / U-02 in the audit)

- The live project id has not been verified, and neither have Data API exposure, storage buckets or Auth settings.
- A later decision: delete the legacy rows after the owner has checked that no learner still needs them.
