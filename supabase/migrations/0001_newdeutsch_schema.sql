create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text,
  native_language text not null default 'tr',
  target_country text not null default 'AT',
  current_level text not null default 'A1' check (current_level in ('A1','A2','B1','B2','C1')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.course_levels (
  id text primary key check (id in ('A1','A2','B1','B2','C1')),
  title text not null,
  cefr_order int not null unique,
  is_published boolean not null default false
);

create table if not exists public.lesson_modules (
  id uuid primary key default gen_random_uuid(),
  level_id text not null references public.course_levels(id) on delete cascade,
  slug text not null,
  title text not null,
  source_markdown text not null,
  module_order int not null,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique(level_id, slug)
);

create table if not exists public.lesson_sections (
  id uuid primary key default gen_random_uuid(),
  module_id uuid not null references public.lesson_modules(id) on delete cascade,
  slug text not null,
  title text not null,
  heading_level int not null check (heading_level between 1 and 6),
  markdown_content text not null,
  section_order int not null,
  feature_kind text not null default 'reading',
  unique(module_id, slug)
);

create table if not exists public.flashcards (
  id uuid primary key default gen_random_uuid(),
  section_id uuid references public.lesson_sections(id) on delete cascade,
  front text not null,
  back text not null,
  pronunciation text,
  tags text[] not null default array[]::text[],
  created_at timestamptz not null default now()
);

create table if not exists public.user_progress (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  module_id uuid references public.lesson_modules(id) on delete cascade,
  section_id uuid references public.lesson_sections(id) on delete cascade,
  status text not null default 'not_started' check (status in ('not_started','in_progress','completed','mastered')),
  score numeric(5,2) not null default 0,
  streak_count int not null default 0,
  notes text,
  last_studied_at timestamptz,
  updated_at timestamptz not null default now(),
  unique(user_id, module_id, section_id)
);

create table if not exists public.offline_sync_logs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.profiles(id) on delete cascade,
  client_event_id text not null unique,
  entity_type text not null,
  entity_id text not null,
  operation text not null check (operation in ('insert','update','delete','upsert')),
  payload jsonb not null,
  sync_status text not null default 'pending' check (sync_status in ('pending','synced','failed','conflict')),
  error_message text,
  created_at timestamptz not null default now(),
  synced_at timestamptz
);

insert into public.course_levels(id,title,cefr_order,is_published) values
('A1','A1 · Sıfırdan Temel Almanca',1,true),
('A2','A2 · Günlük Yaşam ve Üniversiteye Hazırlık',2,false),
('B1','B1 · Bağımsız Kullanıcı Temeli',3,false),
('B2','B2 · Üniversite Eşiği',4,false),
('C1','C1 · Akademik Akıcılık',5,false)
on conflict (id) do update set title=excluded.title, cefr_order=excluded.cefr_order;

alter table public.profiles enable row level security;
alter table public.user_progress enable row level security;
alter table public.offline_sync_logs enable row level security;
alter table public.course_levels enable row level security;
alter table public.lesson_modules enable row level security;
alter table public.lesson_sections enable row level security;
alter table public.flashcards enable row level security;

create policy "public can read published levels" on public.course_levels for select using (true);
create policy "public can read lessons" on public.lesson_modules for select using (true);
create policy "public can read sections" on public.lesson_sections for select using (true);
create policy "public can read flashcards" on public.flashcards for select using (true);
create policy "users own profile" on public.profiles for all using (auth.uid() = id) with check (auth.uid() = id);
create policy "users own progress" on public.user_progress for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "users own sync logs" on public.offline_sync_logs for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
