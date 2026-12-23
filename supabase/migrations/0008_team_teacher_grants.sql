-- Deutsch da! — the owner gives and removes teacher access in the app; each teacher sees one hotel (after 0007).
-- team_teachers (0007) now means OWNER: sees the whole Eder Collection and manages the teachers.
--   Rows there are still added only here in the SQL Editor. Do not add ordinary teachers to it.
-- team_teacher_grants: teachers, by e-mail. hotel = 'eder', 'frida', 'sepp', or 'all' (every hotel, but no managing).
--   No direct access for anybody; only the functions below read or write it. A grant works as soon as somebody
--   signs in with that CONFIRMED e-mail, so it can be given before the person has an account.
-- team_role():          'owner', 'all', 'eder', 'frida', 'sepp' or null for the signed-in user.
-- team_overview():      filters by the role, the "waiting" count included. Staff without a hotel: only owner / 'all'.
-- team_grants(), team_grant_set(), team_grant_remove(): owner only (error 42501 for everybody else).
--
-- Needs "Confirm email" switched ON in Supabase Auth: otherwise anyone could sign up with a teacher's address.
-- Run: Supabase → SQL Editor → paste this whole file → Run (safe to run again).

create table if not exists public.team_teacher_grants (
  email      text primary key check (email = lower(btrim(email)) and length(email) <= 254),
  hotel      text not null check (hotel in ('all', 'eder', 'frida', 'sepp')),
  created_at timestamptz not null default now()
);
alter table public.team_teacher_grants enable row level security;
revoke all on public.team_teacher_grants from anon, authenticated;

create or replace function public.team_role()
returns text
language sql
stable
security definer
set search_path = ''
as $$
  select case
    when exists (select 1 from public.team_teachers t where t.user_id = auth.uid()) then 'owner'
    else (
      select g.hotel
      from auth.users u
      join public.team_teacher_grants g on g.email = lower(u.email)
      where u.id = auth.uid() and u.email_confirmed_at is not null
    )
  end;
$$;

create or replace function public.team_overview()
returns jsonb
language plpgsql
stable
security definer
set search_path = ''
as $$
declare
  result jsonb;
  team_role text := public.team_role();
  scope text;
begin
  if team_role is null then
    raise exception 'not a teacher' using errcode = '42501';
  end if;
  scope := case when team_role = 'owner' then 'all' else team_role end;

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
    'owner', team_role = 'owner',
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

create or replace function public.team_grants()
returns jsonb
language plpgsql
stable
security definer
set search_path = ''
as $$
begin
  if public.team_role() is distinct from 'owner' then
    raise exception 'not the owner' using errcode = '42501';
  end if;
  return (
    select coalesce(jsonb_agg(jsonb_build_object(
      'email', g.email,
      'hotel', g.hotel,
      'joined', exists (select 1 from auth.users u where lower(u.email) = g.email and u.email_confirmed_at is not null)
    ) order by g.email), '[]'::jsonb)
    from public.team_teacher_grants g
  );
end;
$$;

create or replace function public.team_grant_set(p_email text, p_hotel text)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  mail text := lower(btrim(coalesce(p_email, '')));
begin
  if public.team_role() is distinct from 'owner' then
    raise exception 'not the owner' using errcode = '42501';
  end if;
  if mail !~ '^[^@[:space:]]+@[^@[:space:]]+[.][^@[:space:]]+$' or length(mail) > 254 then
    raise exception 'invalid e-mail' using errcode = '22023';
  end if;
  insert into public.team_teacher_grants (email, hotel) values (mail, p_hotel)
  on conflict (email) do update set hotel = excluded.hotel;
end;
$$;

create or replace function public.team_grant_remove(p_email text)
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  if public.team_role() is distinct from 'owner' then
    raise exception 'not the owner' using errcode = '42501';
  end if;
  delete from public.team_teacher_grants where email = lower(btrim(coalesce(p_email, '')));
end;
$$;

revoke all on function public.team_role(), public.team_overview(), public.team_grants(), public.team_grant_set(text, text), public.team_grant_remove(text) from public, anon;
grant execute on function public.team_role(), public.team_overview(), public.team_grants(), public.team_grant_set(text, text), public.team_grant_remove(text) to authenticated;
