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
