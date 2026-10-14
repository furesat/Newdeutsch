-- Deutsch da! — IT-Techniker Akademie (private, members only).
-- academy_members: who may open the academy. Rows are added ONLY by the project owner (SQL Editor);
--   authenticated users can read just their own row, never insert/update/delete.
-- academy_progress: one row per member with the learning progress (jsonb), readable/writable only by
--   that member AND only while they are in academy_members.
-- The lesson content itself is not stored here; /api/academy delivers it after checking membership
-- with the user's own token (so these RLS rules decide access).
--
-- Run: Supabase → SQL Editor → paste this whole file → Run (safe to run again).
-- Then add yourself (replace the e-mail with the one you sign in with):
--   insert into public.academy_members (user_id)
--   select id from auth.users where email = 'deine-adresse@example.com'
--   on conflict do nothing;

create table if not exists public.academy_members (
  user_id    uuid primary key references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);

alter table public.academy_members enable row level security;
revoke all on public.academy_members from anon, authenticated;
grant select on public.academy_members to authenticated;

drop policy if exists "academy_members own select" on public.academy_members;
create policy "academy_members own select"
  on public.academy_members for select
  to authenticated
  using (auth.uid() = user_id);

create table if not exists public.academy_progress (
  user_id    uuid primary key references public.academy_members (user_id) on delete cascade,
  data       jsonb not null,
  updated_at timestamptz not null default now()
);

alter table public.academy_progress enable row level security;
revoke all on public.academy_progress from anon, authenticated;
grant select, insert, update on public.academy_progress to authenticated;

drop policy if exists "academy_progress member select" on public.academy_progress;
create policy "academy_progress member select"
  on public.academy_progress for select
  to authenticated
  using (auth.uid() = user_id and exists (select 1 from public.academy_members m where m.user_id = auth.uid()));

drop policy if exists "academy_progress member insert" on public.academy_progress;
create policy "academy_progress member insert"
  on public.academy_progress for insert
  to authenticated
  with check (auth.uid() = user_id and exists (select 1 from public.academy_members m where m.user_id = auth.uid()));

drop policy if exists "academy_progress member update" on public.academy_progress;
create policy "academy_progress member update"
  on public.academy_progress for update
  to authenticated
  using (auth.uid() = user_id and exists (select 1 from public.academy_members m where m.user_id = auth.uid()))
  with check (auth.uid() = user_id and exists (select 1 from public.academy_members m where m.user_id = auth.uid()));
