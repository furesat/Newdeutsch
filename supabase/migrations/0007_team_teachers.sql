-- Deutsch da! — teacher panel for the hotel staff area (/eder/lehrer).
-- team_teachers: who may see the staff overview. Rows are added ONLY by the project owner (SQL Editor);
--   a signed-in user can read just their own row, never insert/update/delete.
-- team_overview(): the only way a teacher reads other people's learning state. It returns a small extract
--   of user_profile_state, and only for staff profiles (membership tag "eder:…") that have confirmed the
--   notice "your teacher can see this" (membership.share = true). Everybody else is only counted.
--   Not returned: e-mail, user id, notes, saved words, mistakes, speaking model, answers, general course.
-- The RLS rules of user_profile_state stay as they are (own rows only).
--
-- Run: Supabase → SQL Editor → paste this whole file → Run (safe to run again).
-- Since 0008 a row here means OWNER (sees all hotels, manages teachers). Teachers are added in the app.
-- Add the owner (replace the e-mail with the one used to sign in):
--   insert into public.team_teachers (user_id)
--   select id from auth.users where email = 'teacher@example.com'
--   on conflict do nothing;

create table if not exists public.team_teachers (
  user_id    uuid primary key references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);

alter table public.team_teachers enable row level security;
revoke all on public.team_teachers from anon, authenticated;
grant select on public.team_teachers to authenticated;

drop policy if exists "team_teachers own select" on public.team_teachers;
create policy "team_teachers own select"
  on public.team_teachers for select
  to authenticated
  using ((select auth.uid()) = user_id);

create or replace function public.team_overview()
returns jsonb
language plpgsql
stable
security definer
set search_path = ''
as $$
declare
  result jsonb;
begin
  if not exists (select 1 from public.team_teachers t where t.user_id = auth.uid()) then
    raise exception 'not a teacher' using errcode = '42501';
  end if;

  with staff as (
    select
      md5(s.user_id::text || ':' || s.profile_id) as key,
      s.updated_at,
      s.data #> '{snapshot,profile}'          as profile,
      s.data #> '{snapshot,learning}'         as learning,
      s.data #> '{snapshot,progress}'         as progress
    from public.user_profile_state s
    where s.data #>> '{snapshot,learning,team,tag}' like 'eder:%'
  ),
  shared as (
    select * from staff where learning #>> '{team,share}' = 'true'
  )
  select jsonb_build_object(
    'waiting', (select count(*) from staff) - (select count(*) from shared),
    'people', coalesce(jsonb_agg(jsonb_build_object(
      'key',     p.key,
      'name',    left(coalesce(p.profile ->> 'name', ''), 60),
      'dept',    p.learning #>> '{team,dept}',
      'lang',    coalesce(p.learning ->> 'courseLang', 'tr'),
      'synced',  p.updated_at,
      -- Client-written JSON: every part is type-checked so that one broken row cannot break the list.
      'lessons', (
        select coalesce(jsonb_agg(l.k), '[]'::jsonb)
        from jsonb_each(case when jsonb_typeof(p.progress -> 'completedLessons') = 'object' then p.progress -> 'completedLessons' else '{}'::jsonb end) as l(k, v)
        where l.k ~ '^((en|es|de)-)?eder-m[0-9]{2}-l[0-9]{1,2}$' and l.v = 'true'::jsonb
      ),
      'tests', (
        select coalesce(jsonb_object_agg(q.k, q.v), '{}'::jsonb)
        from jsonb_each(case when jsonb_typeof(p.progress -> 'quizScores') = 'object' then p.progress -> 'quizScores' else '{}'::jsonb end) as q(k, v)
        where q.k ~ '^((en|es|de)-)?eder-m[0-9]{2}-test$' and jsonb_typeof(q.v) = 'number'
      ),
      'log', (
        select coalesce(jsonb_object_agg(g.k, g.v), '{}'::jsonb)
        from jsonb_each(case when jsonb_typeof(p.progress -> 'quizLog') = 'object' then p.progress -> 'quizLog' else '{}'::jsonb end) as g(k, v)
        where g.k ~ '^((en|es|de)-)?eder-m[0-9]{2}-test$' and jsonb_typeof(g.v) = 'object'
      ),
      'days', (
        select coalesce(jsonb_agg(d.v), '[]'::jsonb)
        from jsonb_array_elements_text(case when jsonb_typeof(p.progress -> 'activeDates') = 'array' then p.progress -> 'activeDates' else '[]'::jsonb end) as d(v)
        where d.v ~ '^[0-9]{4}-[0-9]{2}-[0-9]{2}$'
      )
    )), '[]'::jsonb)
  )
  into result
  from shared p;

  return result;
end;
$$;

revoke all on function public.team_overview() from public, anon;
grant execute on function public.team_overview() to authenticated;
