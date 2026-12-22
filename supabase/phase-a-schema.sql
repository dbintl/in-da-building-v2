-- In Da Building Phase A schema — LOCAL FILE ONLY, NOT APPLIED (2026-12-21)
-- Apply later in Supabase SQL editor after Charles approval + QA. Review RLS before applying.
-- Existing: public.waitlist (insert policy for anon/authenticated).

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text, city text, status text, goal_floor text,
  avatar jsonb not null default '{}'::jsonb,
  progress jsonb not null default '{}'::jsonb,
  created_at timestamptz default now(), updated_at timestamptz default now()
);
alter table public.profiles enable row level security;
create policy "profiles owner read" on public.profiles for select using (auth.uid() = id);
create policy "profiles owner write" on public.profiles for all using (auth.uid() = id) with check (auth.uid() = id);

-- Tier is NEVER user-editable: only service role / webhook writes members.
create table if not exists public.members (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete set null,
  email text not null, tier text not null check (tier in ('standard','copper','gold','platinum','community','strategic','civic','founding')),
  status text not null default 'active' check (status in ('active','canceled','past_due','refunded')),
  stripe_customer_id text, stripe_subscription_id text,
  current_period_end timestamptz, created_at timestamptz default now(), updated_at timestamptz default now()
);
alter table public.members enable row level security;
create policy "members owner read" on public.members for select using (auth.uid() = user_id);
-- no insert/update/delete policies for anon/authenticated: service role (webhook/manual roster) only.

create table if not exists public.businesses (
  id uuid primary key default gen_random_uuid(),
  owner_user_id uuid references auth.users(id) on delete set null,
  name text not null, floor text not null, suite text, category text,
  phone text, website text, stripe_payment_link text,
  minimum_tier text not null default 'free',
  verified boolean not null default false,
  accepts_inquiries boolean not null default true,
  accepts_orders boolean not null default false,
  status text not null default 'recruiting' check (status in ('recruiting','active','paused','removed')),
  created_at timestamptz default now()
);
alter table public.businesses enable row level security;
create policy "businesses public read active" on public.businesses for select using (status in ('recruiting','active'));
create policy "businesses owner update" on public.businesses for update using (auth.uid() = owner_user_id) with check (auth.uid() = owner_user_id);

create table if not exists public.inquiries (
  id uuid primary key default gen_random_uuid(),
  business_id uuid references public.businesses(id) on delete set null,
  business_name text, floor text,
  sender_user_id uuid references auth.users(id) on delete set null,
  sender_name text not null, sender_email text not null, message text not null check (char_length(message) <= 2000),
  status text not null default 'new' check (status in ('new','routed','replied','closed','spam')),
  created_at timestamptz default now()
);
alter table public.inquiries enable row level security;
create policy "inquiries anyone insert" on public.inquiries for insert to anon, authenticated with check (true);
create policy "inquiries sender read" on public.inquiries for select using (auth.uid() = sender_user_id);
-- business-owner read policy to add once businesses.owner_user_id is populated; add rate limiting (Edge Function) before public campaign.

create table if not exists public.events (
  id uuid primary key default gen_random_uuid(),
  floor text, title text not null, description text,
  starts_at timestamptz, location text, url text,
  status text not null default 'planned' check (status in ('planned','scheduled','done','canceled')),
  created_at timestamptz default now()
);
alter table public.events enable row level security;
create policy "events public read" on public.events for select using (status in ('planned','scheduled'));
