# Tenant Doors — Real Inquiries (local build, 2026-12-22)

**Status: built locally, NOT deployed to Netlify. No credits used.**

## What it is
`#tenant-doors` (menu + hero button), lazy component `src/TenantDoors.jsx`,
photoreal hero `public/media/tenant-doors.jpg` (real people, glass storefronts, gold lobby).

## Doors shown (honest status)
All doors are **recruiting / invite-pending** — no claimed partners:
- **Xclusive Wear by Lee Lee** (Erie, Floor 08) — invite pending, door reserved
- Lewiston food, barber/beauty, family services doors — recruiting
- Erie legal & reentry door — recruiting
- Pittsburgh workforce, media doors — recruiting
- Nationwide tech door — recruiting
Filter by city: Lewiston / Erie / Pittsburgh / Nationwide.

## Real inquiry system
- Per-door inquiry form: name, email, interest (question / order / appointment / job / partnership), message.
- Inquiries queue on device (`idb-tenant-inquiries`); unclaimed-door inquiries are held and
  delivered when the tenant claims — the UI says so plainly, nobody fakes a reply.
- Tap-to-call `tel:` links activate when a claimed tenant adds a phone.
- Tenant checkout button appears only with the tenant's **own** Stripe link.
  **Tenant money never runs through Charles's Stripe.**

## Claim-a-door form
Business name, city, category, floor, contact email, phone (optional → tap-to-call),
website, offer, tenant's own Stripe payment link (validated `buy.stripe.com` /
`checkout.stripe.com`, or blank). Submissions go to a **moderation queue**
(`idb-tenant-queue`, pending-moderation) — nothing publishes until Charles approves
and ownership is verified by email.

## Backend (local only)
`supabase/tenant-doors.sql` — `tenant_doors` + `tenant_inquiries`, RLS insert-only
for anon/authenticated, **no public read** (contact details stay private),
moderation via service role/dashboard. Apply only with Charles's approval;
add rate limiting/captcha before public launch. Approved public directory must
expose only public fields, never contact_email.

## Pricing (door ladder)
| Tier | Price | Gets |
|---|---|---|
| Micro Door | $9.99/mo | One claimed door, inquiry form, tap-to-call, own checkout link |
| Community Partner | $299/mo | Tracked referrals, floor spotlight, event hosting |
| Strategic Partner | $999/mo | Employer/education/health pipeline, multi-city doors |
| Civic & Anchor | $2,499/mo | Anchor presence, city programs, co-branded floors |
| Founding Anchor | $9,999/yr | Founding name, first doors in new cities |

## Onboarding steps
1. Business submits claim form (or Charles invites — e.g. Lee Lee).
2. Verify ownership by email to the business contact; check offer/category fit.
3. Charles approves in moderation; door flips recruiting → claimed with phone,
   website, and tenant's own Stripe link.
4. Held inquiries for that door are delivered to the tenant.
5. Tenant picks pricing tier; building membership paid via existing building links,
   tenant sales paid via tenant's own link. Benefits counseling before income steps.
6. Track inquiries/orders per door; spotlight performing doors in campaign posts.

## Verified
Vite build OK — TenantDoors lazy chunk 12.46 kB (gzip 4.15), main 539.56 kB.
SSR render 9,537 chars (Lee Lee invite, claim form, pricing, queue, cities).
8/8 building Stripe links intact in bundle; Supabase publishable key present;
hero image in `dist-tenant/media/tenant-doors.jpg` (309 KB).

Files: `src/TenantDoors.jsx`, `supabase/tenant-doors.sql`,
`tenant-doors-preview.jpg`, `indabuildingapp-tenant.zip`, build `dist-tenant/`.
Next needs Charles: deploy decision, apply SQL decision, Lee Lee invite approval.
