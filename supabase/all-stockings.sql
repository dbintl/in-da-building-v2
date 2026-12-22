-- In Da Building Supabase stockings bundle Dec 22 2026
-- Review before applying. Idempotent create-if-not-exists; policies may error if already exist.

-- ===== supabase/phase-a-schema.sql =====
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

-- ===== supabase/localization-analytics.sql =====
-- In Da Building localization + privacy-safe analytics — LOCAL FILE ONLY, NOT APPLIED (2026-12-21)
-- Apply later in Supabase SQL editor after Charles approval + QA. Review RLS before applying.
-- Privacy design: analytics is opt-in in the app, coarse city/state only, no GPS,
-- no email/name on events, insert-only for anon, read service-role only, never sold.

-- Profile community fields (current + hometown, profile-ready)
alter table public.profiles add column if not exists current_city text;
alter table public.profiles add column if not exists current_state text check (current_state is null or char_length(current_state) = 2);
alter table public.profiles add column if not exists current_zip text check (current_zip is null or current_zip ~ '^[0-9]{5}$');
alter table public.profiles add column if not exists hometown_city text;
alter table public.profiles add column if not exists hometown_state text check (hometown_state is null or char_length(hometown_state) = 2);
alter table public.profiles add column if not exists hometown_zip text check (hometown_zip is null or hometown_zip ~ '^[0-9]{5}$');
alter table public.profiles add column if not exists community_show text not null default 'current'
  check (community_show in ('current','hometown','both'));
alter table public.profiles add column if not exists facility_tablet boolean not null default false;
-- profiles RLS already owner-only in phase-a-schema.sql.

-- Anonymous aggregate analytics events
create table if not exists public.analytics_events (
  id bigint generated always as identity primary key,
  event text not null check (event in ('page_view','floor_view','resource_click','join_click','community_set','resource_submit','intake_complete')),
  floor text check (floor is null or floor in ('basement','f01','f02','f03','f04','f05','f06','f07','f08','f09','f10','f11')),
  tier text,
  resource text check (resource is null or char_length(resource) <= 120),
  city text check (city is null or char_length(city) <= 80),  -- coarse, user-entered
  state text check (state is null or char_length(state) = 2), -- coarse, user-entered
  session_id text check (session_id is null or char_length(session_id) <= 64),
  created_at timestamptz not null default now()
);
alter table public.analytics_events enable row level security;
create policy "analytics anon insert only" on public.analytics_events
  for insert to anon, authenticated with check (true);
-- No select/update/delete policies: reads are service-role only (aggregate dashboards).
create index if not exists analytics_events_created_idx on public.analytics_events (created_at desc);
create index if not exists analytics_events_event_state_idx on public.analytics_events (event, state);
-- Retention suggestion: aggregate monthly, delete raw events older than 13 months.

-- Community resource/business submissions (moderated; nothing auto-publishes)
create table if not exists public.community_submissions (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) <= 160),
  kind text not null default 'Community resource',
  floor text check (floor is null or floor in ('basement','f01','f02','f03','f04','f05','f06','f07','f08','f09','f10','f11')),
  city text, state text check (state is null or char_length(state) = 2),
  zip text check (zip is null or zip ~ '^[0-9]{5}$'),
  phone text, url text,
  description text not null check (char_length(description) <= 2000),
  submitter_email text not null, -- verification only, never published
  status text not null default 'pending_moderation'
    check (status in ('pending_moderation','verified','published','rejected','spam')),
  created_at timestamptz not null default now(),
  reviewed_at timestamptz
);
alter table public.community_submissions enable row level security;
create policy "submissions anyone insert" on public.community_submissions
  for insert to anon, authenticated with check (status = 'pending_moderation');
-- No public select: moderation queue is service-role only. Published doors are
-- copied into public.businesses / app data after verification.
-- Add rate limiting (Edge Function / captcha) before public campaign.

-- ===== supabase/tenant-doors.sql =====
-- Tenant Doors backend (LOCAL ONLY — do not apply without Charles's approval)
-- Insert-only for anon/authenticated; NO public read (contact emails/phones stay private).
-- Moderation + tenant delivery happen with service role / dashboard review.
create table if not exists public.tenant_doors (
  id uuid primary key default gen_random_uuid(),
  business_name text not null,
  city text not null,
  category text not null,
  contact_email text not null,
  phone text,
  website text,
  offer text,
  floor text not null,
  tenant_stripe_link text check (tenant_stripe_link is null or tenant_stripe_link like 'https://buy.stripe.com/%' or tenant_stripe_link like 'https://checkout.stripe.com/%'),
  status text not null default 'pending-moderation' check (status in ('pending-moderation','approved','rejected','invite-pending')),
  created_at timestamptz not null default now()
);
create table if not exists public.tenant_inquiries (
  id uuid primary key default gen_random_uuid(),
  door_id uuid references public.tenant_doors(id),
  door_name text not null,
  sender_name text not null,
  sender_email text not null,
  interest text not null default 'Question',
  message text not null,
  status text not null default 'queued' check (status in ('queued','delivered','replied','spam')),
  created_at timestamptz not null default now()
);
alter table public.tenant_doors enable row level security;
alter table public.tenant_inquiries enable row level security;
-- Anyone may submit a claim/inquiry; nobody public may read them back.
drop policy if exists tenant_doors_insert on public.tenant_doors;
create policy tenant_doors_insert on public.tenant_doors for insert to anon, authenticated with check (status = 'pending-moderation');
drop policy if exists tenant_inquiries_insert on public.tenant_inquiries;
create policy tenant_inquiries_insert on public.tenant_inquiries for insert to anon, authenticated with check (status = 'queued');
-- No select/update/delete policies for anon/authenticated: reads are service-role/dashboard only.
-- Approved public door directory should be a separate view/table with only public fields
-- (name, city, floor, category, offer, public phone/website/tenant_stripe_link), never contact_email.
-- Add rate limiting / captcha before public launch.

