-- Deutsch da! — hesap bazlı profil kaydı (giriş yapmış kullanıcılar).
-- Her satır: bir hesabın (auth.users) bir profili. İçinde ilerleme, kelimeler, SRS kartları,
-- başlangıç cevapları (journey), Hata Defteri, Artikel kutuları ve konuşma modeli bulunur.
-- Güvenlik: RLS açık; yalnızca giriş yapmış kullanıcı (authenticated) ve yalnızca kendi satırları.
-- Anonim (anon) erişim YOK. Ses kayıtları buraya hiç yazılmaz.
--
-- Çalıştırma: Supabase → SQL Editor → bu dosyanın tamamını yapıştır → Run. Tekrar çalıştırmak güvenlidir.

create table if not exists public.user_profile_state (
  user_id               uuid not null references auth.users (id) on delete cascade,
  profile_id            text not null,
  profile_name_snapshot text not null default '',
  data                  jsonb not null,
  updated_at            timestamptz not null default now(),
  primary key (user_id, profile_id)
);

alter table public.user_profile_state enable row level security;

revoke all on public.user_profile_state from anon;
grant select, insert, update, delete on public.user_profile_state to authenticated;

drop policy if exists "user_profile_state own select" on public.user_profile_state;
create policy "user_profile_state own select"
  on public.user_profile_state for select
  to authenticated
  using (auth.uid() = user_id);

drop policy if exists "user_profile_state own insert" on public.user_profile_state;
create policy "user_profile_state own insert"
  on public.user_profile_state for insert
  to authenticated
  with check (auth.uid() = user_id);

drop policy if exists "user_profile_state own update" on public.user_profile_state;
create policy "user_profile_state own update"
  on public.user_profile_state for update
  to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

drop policy if exists "user_profile_state own delete" on public.user_profile_state;
create policy "user_profile_state own delete"
  on public.user_profile_state for delete
  to authenticated
  using (auth.uid() = user_id);
