-- 2–4 human/bot slots. Existing RLS and server-secret checks are preserved.
-- No bot token rows or client table grants. Scheduling lives in the CAS snapshot JSON.

create or replace function public.estate_join(
  p_secret text, p_id text, p_expected integer, p_seat smallint, p_token_hash text, p_name text,
  p_invite_hash text, p_state jsonb, p_events jsonb
) returns text
language plpgsql security definer set search_path = public, pg_temp as $$
declare g record;
begin
  perform public.estate_check_secret(p_secret);
  select version, invite_hash, state into g from public.estate_games where id = p_id for update;
  if not found then return 'missing'; end if;
  if g.state->>'status' <> 'lobby' or p_seat not between 1 and 3 then return 'taken'; end if;
  if coalesce(g.state->'players'->p_seat->>'kind', 'human') = 'bot' then return 'taken'; end if;
  if g.invite_hash is null or g.invite_hash <> p_invite_hash then return 'invite'; end if;
  if g.version <> p_expected then return 'conflict'; end if;
  if exists (select 1 from public.estate_players where game_id = p_id and seat = p_seat) then return 'taken'; end if;
  insert into public.estate_players (game_id, seat, token_hash, name, last_seen) values (p_id, p_seat, p_token_hash, p_name, now());
  -- A shared lobby invite lasts only until the configured human slots are full.
  -- The legacy two-player invite remains single-use. Bot seats never get a token row.
  update public.estate_games set state = p_state, status = coalesce(p_state->>'status', status), version = version + 1,
    invite_hash = case when jsonb_array_length(p_state->'players') < (p_state->'settings'->>'maxPlayers')::integer
      or exists(select 1 from jsonb_array_elements(p_state->'players') p where coalesce(p->>'kind','human') = 'human' and p->>'joined' = 'false')
      then p_invite_hash else null end, updated_at = now() where id = p_id;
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
      and (jsonb_array_length(g.state->'players') < (g.state->'settings'->>'maxPlayers')::integer
        or exists(select 1 from jsonb_array_elements(g.state->'players') p where coalesce(p->>'kind','human') = 'human' and p->>'joined' = 'false'));
  return found;
end $$;

revoke all on function public.estate_join(text, text, integer, smallint, text, text, text, jsonb, jsonb) from public;
revoke all on function public.estate_rotate_invite(text, text, text) from public;
grant execute on function public.estate_join(text, text, integer, smallint, text, text, text, jsonb, jsonb) to anon, authenticated, service_role;
grant execute on function public.estate_rotate_invite(text, text, text) to anon, authenticated, service_role;
