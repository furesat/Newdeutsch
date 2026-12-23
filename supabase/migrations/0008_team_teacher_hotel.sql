-- Deutsch da! — teachers see only their own hotel (after 0007).
-- team_teachers.hotel: 'all' = every hotel of the Eder Collection (the owner), or one hotel: 'eder', 'frida', 'sepp'.
-- team_overview() filters by it, including the "waiting" count. People who have not chosen a hotel yet are
-- visible only to 'all'.
--
-- Run: Supabase → SQL Editor → paste this whole file → Run (safe to run again).
-- Then add a teacher for one hotel (the person must have signed in once):
--   insert into public.team_teachers (user_id, hotel)
--   select id, 'frida' from auth.users where email = 'teacher@example.com'
--   on conflict (user_id) do update set hotel = excluded.hotel;

alter table public.team_teachers add column if not exists hotel text;
-- Only the owner was in the table before this migration.
update public.team_teachers set hotel = 'all' where hotel is null;
alter table public.team_teachers alter column hotel set not null;
alter table public.team_teachers drop constraint if exists team_teachers_hotel_check;
alter table public.team_teachers add constraint team_teachers_hotel_check check (hotel in ('all', 'eder', 'frida', 'sepp'));

create or replace function public.team_overview()
returns jsonb
language plpgsql
stable
security definer
set search_path = ''
as $$
declare
  result jsonb;
  scope text;
begin
  select t.hotel into scope from public.team_teachers t where t.user_id = auth.uid();
  if scope is null then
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
      and (scope = 'all' or s.data #>> '{snapshot,learning,team,hotel}' = scope)
  ),
  shared as (
    select * from staff where learning #>> '{team,share}' = 'true'
  )
  select jsonb_build_object(
    'scope', scope,
    'waiting', (select count(*) from staff) - (select count(*) from shared),
    'people', coalesce(jsonb_agg(jsonb_build_object(
      'key',     p.key,
      'name',    left(coalesce(p.profile ->> 'name', ''), 60),
      'hotel',   p.learning #>> '{team,hotel}',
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
