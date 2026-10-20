-- 0004 — lock the legacy device tables (audit P0-02).
-- NOT applied automatically. The owner runs it in the Supabase SQL editor of the DeutschDa project
-- AFTER the read-only audit in docs/SUPABASE_HARDENING.md and after taking a backup.
--
-- Why: device_state / device_profile_state have RLS policies with using(true) / with check(true)
-- for anon + authenticated, so anyone with the public anon key can read every row.
-- Since the account sync (0002 user_profile_state) the app never writes these tables for
-- signed-in users; guests never sync. Rows already there are NOT deleted by this migration
-- (keep them until the owner decides; see docs/SUPABASE_HARDENING.md for an optional export).

begin;

drop policy if exists "device_state anon select" on public.device_state;
drop policy if exists "device_state anon insert" on public.device_state;
drop policy if exists "device_state anon update" on public.device_state;
drop policy if exists "device_profile_state anon select" on public.device_profile_state;
drop policy if exists "device_profile_state anon insert" on public.device_profile_state;
drop policy if exists "device_profile_state anon update" on public.device_profile_state;

-- RLS stays enabled and without policies → no access for anon/authenticated via the Data API.
alter table if exists public.device_state enable row level security;
alter table if exists public.device_profile_state enable row level security;
revoke all on table public.device_state from anon, authenticated;
revoke all on table public.device_profile_state from anon, authenticated;

commit;
