-- Run once in the Supabase dashboard: SQL Editor -> New query -> Run.
-- Amounts are whole qəpik (1 ₼ = 100).

create extension if not exists btree_gist with schema extensions;

create table public.periods (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  start_date date not null,
  end_date date not null,
  amount integer not null check (amount > 0),
  created_at timestamptz not null default now(),
  check (end_date >= start_date),
  -- one user's periods must not overlap
  exclude using gist (user_id with =, daterange(start_date, end_date, '[]') with &&)
);

create table public.entries (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  date date not null,
  kind text not null check (kind in ('expense', 'income')),
  amount integer not null check (amount > 0),
  created_at timestamptz not null default now()
);

create index entries_user_date on public.entries (user_id, date);

-- Every user sees and changes only their own rows.
alter table public.periods enable row level security;
alter table public.entries enable row level security;

create policy "own periods" on public.periods for all to authenticated
  using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "own entries" on public.entries for all to authenticated
  using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);

grant select, insert, update, delete on public.periods, public.entries to authenticated;
