-- Exotic Fruit Store: fruits catalog + admin allow-list.
-- Run once in the Supabase dashboard: SQL Editor -> New query -> paste -> Run.

-- ---------------------------------------------------------------------------
-- Types
-- ---------------------------------------------------------------------------
create type public.fruit_unit as enum ('each', 'lb');

-- ---------------------------------------------------------------------------
-- Tables
-- ---------------------------------------------------------------------------
create table public.fruits (
  id          uuid primary key default gen_random_uuid(),
  slug        text not null unique
              check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  name        text not null check (length(btrim(name)) > 0),
  description text not null default '',
  origin      text not null,
  -- Integer cents (899 = $8.99). Matches `priceCents` in src/types/fruit.ts.
  price_cents integer not null check (price_cents >= 0),
  unit        public.fruit_unit not null,
  in_stock    boolean not null default true,
  season      text,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

-- Users listed here may create/update/delete fruits. Managed from the SQL
-- Editor only (no RLS policies, so the API cannot read or write it directly).
create table public.admins (
  user_id uuid primary key references auth.users (id) on delete cascade
);

-- ---------------------------------------------------------------------------
-- Functions / triggers
-- ---------------------------------------------------------------------------
create function public.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger fruits_set_updated_at
  before update on public.fruits
  for each row execute function public.set_updated_at();

-- security definer so RLS policies can consult `admins` even though callers
-- have no direct access to it. Empty search_path + qualified names per
-- Supabase's hardening guidance.
create function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.admins where user_id = (select auth.uid())
  );
$$;

revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to anon, authenticated;

-- ---------------------------------------------------------------------------
-- Row Level Security
-- ---------------------------------------------------------------------------
alter table public.fruits enable row level security;
alter table public.admins enable row level security;  -- no policies = no API access

-- Public catalog: everyone can read every fruit (out-of-stock included).
create policy "fruits are publicly readable"
  on public.fruits for select
  to anon, authenticated
  using (true);

-- Only admins can write.
create policy "admins can insert fruits"
  on public.fruits for insert
  to authenticated
  with check (public.is_admin());

create policy "admins can update fruits"
  on public.fruits for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

create policy "admins can delete fruits"
  on public.fruits for delete
  to authenticated
  using (public.is_admin());
