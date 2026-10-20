# Supabase hardening (audit P0-02)

Status: **code fixed, live database not changed**. Live changes need the owner. Never let an agent run these against production.

## What the code does now

- **Signed-in learners:** sync only to `user_profile_state` (0002, RLS `auth.uid() = user_id`).
  - If that table is missing, nothing is uploaded.
  - Settings shows "Hesap yedeği henüz kurulmadı; verilerin bu cihazda güvende."
  - The open device tables are never written or read for an account (`src/lib/sync.ts`, test `src/lib/sync-account-safety.test.ts`).
- **Guests:** never sync.
- **Old device-only mode** (neither signed in nor guest; only when Supabase is configured without the login gate): still uses `device_profile_state`.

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
