create table if not exists public.app_data (
  data_key text primary key,
  value jsonb not null,
  updated_at timestamptz not null default now(),
  updated_by uuid not null references auth.users (id) on delete cascade
);

alter table public.app_data enable row level security;

drop policy if exists "Authenticated users manage app data"
  on public.app_data;

create policy "Authenticated users manage app data"
  on public.app_data
  for all
  to authenticated
  using (auth.uid() is not null)
  with check (auth.uid() = updated_by);

grant select, insert, update, delete on public.app_data to authenticated;
