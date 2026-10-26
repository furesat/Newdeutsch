-- Estate Wars (private two-player board game; separate from Deutsch da! data).
-- Tables are closed to every API role: RLS on, no policies, grants revoked. The only way in is the
-- estate_* functions below, which check a server-only secret (ESTATE_SERVER_SECRET on Vercel).
-- One-time setup after this migration (SQL editor, secret never committed):
--   insert into public.estate_server_keys (key_hash) values (encode(sha256(convert_to('<ESTATE_SERVER_SECRET>', 'UTF8')), 'hex'));
-- Purely additive: no existing table is touched.

create table if not exists public.estate_server_keys (
  key_hash text primary key check (key_hash ~ '^[0-9a-f]{64}$'),
  created_at timestamptz not null default now()
);

create table if not exists public.estate_games (
  id text primary key check (id ~ '^[a-z0-9]{10}$'),
  version integer not null default 1 check (version > 0),
  status text not null default 'lobby' check (status in ('lobby', 'playing', 'over')),
  state jsonb not null,
  invite_hash text check (invite_hash is null or invite_hash ~ '^[0-9a-f]{64}$'),
  channel text not null check (length(channel) between 16 and 64),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists estate_games_updated_idx on public.estate_games (updated_at);

create table if not exists public.estate_players (
  game_id text not null references public.estate_games (id) on delete cascade,
  seat smallint not null check (seat between 0 and 3),
  token_hash text not null unique check (token_hash ~ '^[0-9a-f]{64}$'),
  name text not null check (length(name) between 1 and 18),
  joined_at timestamptz not null default now(),
  last_seen timestamptz,
  primary key (game_id, seat)
);

create table if not exists public.estate_game_events (
  game_id text not null references public.estate_games (id) on delete cascade,
  seq integer not null,
  version integer not null,
  kind text not null,
  payload jsonb not null,
  created_at timestamptz not null default now(),
  primary key (game_id, seq)
);

create table if not exists public.estate_game_commands (
  game_id text not null references public.estate_games (id) on delete cascade,
  command_id text not null check (command_id ~ '^[A-Za-z0-9_-]{8,64}$'),
  seat smallint not null,
  type text not null,
  result_version integer not null,
  created_at timestamptz not null default now(),
  primary key (game_id, command_id)
);

alter table public.estate_server_keys enable row level security;
alter table public.estate_games enable row level security;
alter table public.estate_players enable row level security;
alter table public.estate_game_events enable row level security;
alter table public.estate_game_commands enable row level security;

revoke all on table public.estate_server_keys, public.estate_games, public.estate_players,
  public.estate_game_events, public.estate_game_commands from anon, authenticated;

-- ——— helpers ———

create or replace function public.estate_check_secret(p_secret text) returns void
language plpgsql security definer set search_path = public, pg_temp as $$
begin
  if p_secret is null or length(p_secret) < 32 or not exists (
    select 1 from public.estate_server_keys where key_hash = encode(sha256(convert_to(p_secret, 'UTF8')), 'hex')
  ) then
    raise exception 'estate: forbidden' using errcode = '42501';
  end if;
end $$;

-- ——— API ———

create or replace function public.estate_create(
  p_secret text, p_id text, p_state jsonb, p_invite_hash text, p_channel text, p_token_hash text, p_name text
) returns text
language plpgsql security definer set search_path = public, pg_temp as $$
begin
  perform public.estate_check_secret(p_secret);
  -- Housekeeping: finished or abandoned tables disappear after 60 days.
  delete from public.estate_games where updated_at < now() - interval '60 days';
  insert into public.estate_games (id, state, status, invite_hash, channel)
    values (p_id, p_state, coalesce(p_state->>'status', 'lobby'), p_invite_hash, p_channel);
  insert into public.estate_players (game_id, seat, token_hash, name, last_seen)
    values (p_id, 0, p_token_hash, p_name, now());
  return 'ok';
end $$;

create or replace function public.estate_load(p_secret text, p_id text) returns jsonb
language plpgsql security definer set search_path = public, pg_temp as $$
declare r jsonb;
begin
  perform public.estate_check_secret(p_secret);
  select jsonb_build_object(
    'id', g.id, 'version', g.version, 'state', g.state, 'invite_hash', g.invite_hash, 'channel', g.channel,
    'seats', coalesce((select jsonb_agg(jsonb_build_object('seat', p.seat, 'token_hash', p.token_hash, 'last_seen', p.last_seen) order by p.seat)
                       from public.estate_players p where p.game_id = g.id), '[]'::jsonb))
    into r
    from public.estate_games g where g.id = p_id;
  return r;
end $$;

create or replace function public.estate_join(
  p_secret text, p_id text, p_expected integer, p_seat smallint, p_token_hash text, p_name text,
  p_invite_hash text, p_state jsonb, p_events jsonb
) returns text
language plpgsql security definer set search_path = public, pg_temp as $$
declare g record;
begin
  perform public.estate_check_secret(p_secret);
  select version, invite_hash into g from public.estate_games where id = p_id for update;
  if not found then return 'missing'; end if;
  if g.invite_hash is null or g.invite_hash <> p_invite_hash then return 'invite'; end if;
  if exists (select 1 from public.estate_players where game_id = p_id and seat = p_seat) then return 'taken'; end if;
  if g.version <> p_expected then return 'conflict'; end if;
  insert into public.estate_players (game_id, seat, token_hash, name, last_seen) values (p_id, p_seat, p_token_hash, p_name, now());
  -- Invites are single-use: the link stops working once the seat is taken.
  update public.estate_games set state = p_state, status = coalesce(p_state->>'status', status), version = version + 1,
    invite_hash = null, updated_at = now() where id = p_id;
  insert into public.estate_game_events (game_id, seq, version, kind, payload)
    select p_id, (e->>'seq')::integer, p_expected + 1, coalesce(e->>'kind', 'info'), e
    from jsonb_array_elements(coalesce(p_events, '[]'::jsonb)) e
    on conflict do nothing;
  return 'ok';
end $$;

create or replace function public.estate_commit(
  p_secret text, p_id text, p_expected integer, p_state jsonb, p_events jsonb, p_command_id text, p_seat smallint, p_type text
) returns text
language plpgsql security definer set search_path = public, pg_temp as $$
declare v integer;
begin
  perform public.estate_check_secret(p_secret);
  -- Row lock: commands for one table are applied strictly one after another.
  select version into v from public.estate_games where id = p_id for update;
  if not found then return 'missing'; end if;
  if exists (select 1 from public.estate_game_commands where game_id = p_id and command_id = p_command_id) then return 'duplicate'; end if;
  if v <> p_expected then return 'conflict'; end if;
  insert into public.estate_game_commands (game_id, command_id, seat, type, result_version)
    values (p_id, p_command_id, p_seat, p_type, p_expected + 1);
  update public.estate_games set state = p_state, status = coalesce(p_state->>'status', status), version = version + 1,
    updated_at = now() where id = p_id;
  insert into public.estate_game_events (game_id, seq, version, kind, payload)
    select p_id, (e->>'seq')::integer, p_expected + 1, coalesce(e->>'kind', 'info'), e
    from jsonb_array_elements(coalesce(p_events, '[]'::jsonb)) e
    on conflict do nothing;
  return 'ok';
end $$;

create or replace function public.estate_rotate_invite(p_secret text, p_id text, p_invite_hash text) returns boolean
language plpgsql security definer set search_path = public, pg_temp as $$
begin
  perform public.estate_check_secret(p_secret);
  update public.estate_games g set invite_hash = p_invite_hash, updated_at = now()
    where g.id = p_id and g.status = 'lobby'
      and (select count(*) from public.estate_players p where p.game_id = g.id) < 2;
  return found;
end $$;

create or replace function public.estate_touch(p_secret text, p_id text, p_seat smallint) returns void
language plpgsql security definer set search_path = public, pg_temp as $$
begin
  perform public.estate_check_secret(p_secret);
  update public.estate_players set last_seen = now() where game_id = p_id and seat = p_seat;
end $$;

-- Functions: callable through the API gateway, but useless without the server secret.
revoke all on function public.estate_check_secret(text) from public, anon, authenticated;
revoke all on function public.estate_create(text, text, jsonb, text, text, text, text) from public;
revoke all on function public.estate_load(text, text) from public;
revoke all on function public.estate_join(text, text, integer, smallint, text, text, text, jsonb, jsonb) from public;
revoke all on function public.estate_commit(text, text, integer, jsonb, jsonb, text, smallint, text) from public;
revoke all on function public.estate_rotate_invite(text, text, text) from public;
revoke all on function public.estate_touch(text, text, smallint) from public;
grant execute on function public.estate_create(text, text, jsonb, text, text, text, text) to anon, authenticated, service_role;
grant execute on function public.estate_load(text, text) to anon, authenticated, service_role;
grant execute on function public.estate_join(text, text, integer, smallint, text, text, text, jsonb, jsonb) to anon, authenticated, service_role;
grant execute on function public.estate_commit(text, text, integer, jsonb, jsonb, text, smallint, text) to anon, authenticated, service_role;
grant execute on function public.estate_rotate_invite(text, text, text) to anon, authenticated, service_role;
grant execute on function public.estate_touch(text, text, smallint) to anon, authenticated, service_role;
