-- 0005 — shared, per-user AI quota (audit P0-03). NOT applied automatically: the owner runs it
-- in the Supabase SQL editor. Until then the API keeps its old per-instance cap.
--
-- take_ai_quota(action, per_user_limit, global_limit) is called by /api/lab-* WITH THE USER'S OWN
-- token. It counts per (user, day, action) and per (day, action) for all users, and returns false
-- once either limit is reached. No table is readable or writable by clients directly.

begin;

create table if not exists public.ai_usage (
  user_id uuid not null references auth.users (id) on delete cascade,
  day date not null,
  action text not null check (char_length(action) between 1 and 32),
  count integer not null default 0,
  primary key (user_id, day, action)
);

create table if not exists public.ai_usage_total (
  day date not null,
  action text not null check (char_length(action) between 1 and 32),
  count integer not null default 0,
  primary key (day, action)
);

alter table public.ai_usage enable row level security;
alter table public.ai_usage_total enable row level security;
revoke all on table public.ai_usage from anon, authenticated;
revoke all on table public.ai_usage_total from anon, authenticated;

create or replace function public.take_ai_quota(p_action text, p_limit integer, p_global_limit integer)
returns boolean
language plpgsql
security definer
set search_path = public
as $$
declare
  uid uuid := auth.uid();
  today date := (now() at time zone 'utc')::date;
  mine integer;
  total integer;
begin
  if uid is null or p_limit < 1 or p_global_limit < 1 then
    return false;
  end if;

  insert into public.ai_usage_total (day, action, count) values (today, p_action, 0)
    on conflict (day, action) do nothing;
  select count into total from public.ai_usage_total where day = today and action = p_action for update;
  if total >= p_global_limit then
    return false;
  end if;

  insert into public.ai_usage (user_id, day, action, count) values (uid, today, p_action, 0)
    on conflict (user_id, day, action) do nothing;
  select count into mine from public.ai_usage where user_id = uid and day = today and action = p_action for update;
  if mine >= p_limit then
    return false;
  end if;

  update public.ai_usage set count = count + 1 where user_id = uid and day = today and action = p_action;
  update public.ai_usage_total set count = count + 1 where day = today and action = p_action;
  return true;
end;
$$;

revoke all on function public.take_ai_quota(text, integer, integer) from public, anon;
grant execute on function public.take_ai_quota(text, integer, integer) to authenticated;

commit;
