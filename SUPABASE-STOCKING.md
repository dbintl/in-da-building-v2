# Supabase Stocking — Dec 22, 2026

Project: indabuildingapp (ref pkazzmuxohkxqwahjrnv), https://pkazzmuxohkxqwahjrnv.supabase.co
Auth Site URL https://indabuildingapp.com, redirects indabuildingapp.com/** + Netlify + Pages (set Dec 22).
Public health probe Dec 22: auth health endpoint responded 401 without apikey (endpoint reachable; not a full health proof).
Existing live table: public.waitlist (insert RLS).

## NOT applied yet — awaiting Charles approval
Bundle ready: `supabase/all-stockings.sql` (174 lines) = phase-a + localization + tenant-doors.
Apply path: Supabase Dashboard → SQL Editor → paste bundle → Run. Review first; policies may error if re-run.

## Tables in bundle
- profiles — owner read/write RLS (auth.uid()=id)
- members — owner read only; tier writes service-role/webhook only
- businesses — public read recruiting/active; owner update
- inquiries — anyone insert; sender read
- events — public read planned/scheduled
- analytics_events — anon insert only, no public read; consent-gated client
- community_submissions — anyone insert, moderated, no auto-publish
- tenant_doors — insert pending-moderation only, no public read
- tenant_inquiries — insert queued only, no public read

## After applying
1. Test waitlist + tenant inquiry insert with anon key.
2. Add rate-limit/captcha before public promotion.
3. Stripe webhook → members tier (Phase 2, secret key server-side only).
