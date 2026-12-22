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
