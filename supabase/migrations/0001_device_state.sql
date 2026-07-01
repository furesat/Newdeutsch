-- DeutschWeg A1 — cloud sync table (NO AUTH yet).
-- A single row per device holds the full backup bundle (progress, settings,
-- SRS cards) as JSON. The client keys rows by a random device id stored in
-- localStorage. Last-write-wins by updated_at.
--
-- ⚠️ SECURITY NOTE: Because there is no authentication yet, the policies below
-- allow the anonymous (anon) role to read/write this table. Anyone holding the
-- public anon key could in principle read/write rows. device_id is a random
-- UUID, but this is NOT private. This is a deliberate temporary setup — replace
-- the permissive policies with auth-scoped ones (auth.uid()) when login is added.

create table if not exists public.device_state (
  device_id  text primary key,
  data       jsonb not null,
  updated_at timestamptz not null default now()
);

alter table public.device_state enable row level security;

-- Temporary unauthenticated access for the anon (and authenticated) roles.
drop policy if exists "device_state anon select" on public.device_state;
create policy "device_state anon select"
  on public.device_state for select
  to anon, authenticated
  using (true);

drop policy if exists "device_state anon insert" on public.device_state;
create policy "device_state anon insert"
  on public.device_state for insert
  to anon, authenticated
  with check (true);

drop policy if exists "device_state anon update" on public.device_state;
create policy "device_state anon update"
  on public.device_state for update
  to anon, authenticated
  using (true)
  with check (true);

-- v2 cloud shape: one row per stable local profile id. The legacy device_state
-- table remains for backward-compatible reads/imports; new writes use this
-- profile-scoped table so one profile cannot overwrite another profile.
create table if not exists public.device_profile_state (
  device_id             text not null,
  profile_id            text not null,
  profile_name_snapshot text not null default '',
  data                  jsonb not null,
  updated_at            timestamptz not null default now(),
  primary key (device_id, profile_id)
);

alter table public.device_profile_state enable row level security;

drop policy if exists "device_profile_state anon select" on public.device_profile_state;
create policy "device_profile_state anon select"
  on public.device_profile_state for select
  to anon, authenticated
  using (true);

drop policy if exists "device_profile_state anon insert" on public.device_profile_state;
create policy "device_profile_state anon insert"
  on public.device_profile_state for insert
  to anon, authenticated
  with check (true);

drop policy if exists "device_profile_state anon update" on public.device_profile_state;
create policy "device_profile_state anon update"
  on public.device_profile_state for update
  to anon, authenticated
  using (true)
  with check (true);
