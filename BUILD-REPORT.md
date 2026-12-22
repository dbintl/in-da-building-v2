# In Da Building — Phase A Build Report
Built locally 2026-12-21 (Charles approved). **NOT pushed, NOT deployed.** Netlify credits untouched.
Build: `VITE_SUPABASE_URL=https://pkazzmuxohkxqwahjrnv.supabase.co VITE_SUPABASE_ANON_KEY=<publishable key from live Netlify bundle> npm run build` ✅ passes.

## Bundle
- Before: JS **3,488.96 kB** (gzip 2,428 kB) — all media base64 in one chunk.
- After: JS **447.39 kB** (gzip **128.86 kB**), CSS 13.14 kB. Media extracted to `public/media/` (18 files, 2.3 MB total, lazy-loaded images, hero video preload=metadata, poster kept). Charles's hero image/video preserved.
- `src/heroImage.js`, `heroVideo.js`, `aiGraphics*.js` now export `media/...` URLs instead of base64.

## ⚠️ Flaw found in current LIVE Pages site
The live GitHub Pages bundle contains a **truncated Supabase publishable key** (`sb_publishable_` only) — sign-in/waitlist on https://dbintl.github.io/in-da-building-v2/ are effectively broken. The Netlify bundle has the full key. This local build uses the full key. Fix lands with the next approved deploy; do not campaign until then.

## What was built
1. **Legal**: Privacy, Terms, Refund & Cancellation sections (Charles Jose Mitchell, sole proprietor dba In Da Building, Lewiston ME; plain language, not legal advice), footer links, persistent crisis banner (988 / 741741 / Maine Crisis Line), legal/medical disclaimers on Floors 01/07, cancel path (Stripe receipt manage link or contact from payment email), 14-day error/mistake refund draft — **Charles must confirm refund terms**.
2. **Tier honesty**: membership/partnership features rewritten to day-one seeded value; unbuilt benefits labeled "as tenants/events/metrics launch — not day one/guaranteed". Prices + all 8 Stripe links unchanged (verified in bundle).
3. **Waitlist reframe**: VIP Waitlist → Get Started / founding list (free), nav updated, consent checkbox, `#waitlist` anchor kept as alias. No "VIP" copy remains.
4. **Floor seeding**: `FLOOR_SEED` (first event TBA, recruit targets, day-one value per floor), 20 extra verified resources (VOA reentry, CareerCenter/JobLink, Lewiston Adult Ed HiSET, Tree Street Youth, SAMHSA, Crisis Text Line, SCORE/SBDC/SBA, NASA STEM, Microsoft Learn/freeCodeCamp, etc.), every floor now has resources, `floor`/`tel`/`url`/`verified` fields, tap-to-call, Workforce/Education/Business/STEM/Technology filters populated, suites labeled **RECRUITING TENANT** (never claimed partners). Plan items flagged "verify" were NOT published with phone numbers.
5. **Avatar + building MVP**: 2D layered SVG avatar creator (woman/man/girl/boy, 6 skin tones, braids/locs/short/curly/covered/hat/bald, hair/outfit colors, wheelchair/cane, glasses), saved `localStorage idb-avatar2` (Supabase profile-ready JSON). Elevator panel (B–11), riding animation (reduced-motion safe), hallway doors: real resource doors free with inquiry form + tap-to-call + website/order link; suite doors clearance-locked (Standard+, Penthouse Platinum/Partner) with upgrade path. Directory fallback remains.
6. **Member state**: `?joined=<tier>` return handling → welcome banner + clearance stored locally; password-reset flow; friendly auth errors; honest device-vs-account saving copy.
7. **Meta/a11y**: OG/Twitter/canonical/theme-color/JSON-LD, favicon.svg, noscript fallback, analytics placeholder comment (free Cloudflare/GoatCounter, no pixels), modal Escape/role=dialog/aria-modal/autofocus, aria-pressed/expanded, focus-visible outlines, 44px+ pills/lift buttons, reduced-motion.
8. **Supabase SQL** (local only, NOT applied): `supabase/phase-a-schema.sql` — profiles, members (tier service-role only), businesses, inquiries, events + RLS.

## Changed/added files
`src/App.jsx` (rewritten), `src/data.js`, `src/styles.css`, `index.html`, `src/heroImage.js`, `src/heroVideo.js`, `src/aiGraphics.js`–`aiGraphics4.js` (URL exports), `public/media/*` (18), `public/favicon.svg`, `supabase/phase-a-schema.sql`, `BUILD-REPORT.md`. `dist/` rebuilt locally.

## Remaining / TODO before QA gate
- **Stripe payment links**: set each link's after-payment redirect to `<site>/?joined=<tier>` (standard/copper/gold/platinum/community/strategic/civic/founding) — live Stripe change, needs Charles approval. Until then payers won't auto-return with clearance.
- Apply `supabase/phase-a-schema.sql` (Charles approval), then wire profile save/load + inquiry routing + manual member roster; Stripe webhook = Phase 2.
- Charles: confirm prices, refund window (14 days drafted), contact email for privacy/cancel requests (none published yet — copy routes via signup/payment email), event dates, avatar style.
- Verify-before-publish list from plan (Maine Prisoner Reentry Network, R.E.S.T. Center, NAMI Maine, Lewiston Public Library programs, Maine STEM/Challenger) — phone-check before adding.
- QA gate: Charles sign-up→confirm→sign-in→reset E2E; Stripe test + live self-purchase/refund/cancel; every CTA/phone re-verified; cheap-Android/tablet widths; OG preview in FB/IG debuggers; 5 testers incl. Molly; analytics snippet added (free) before campaign.
- Deploy decision unchanged: one massive Netlify dump after QA gate; Pages mirror must include `public/media` (dist root) — previous gh-pages push only had index+assets, so media paths need the full dist next time.

## Blockers needing Charles
Refund terms + prices confirm · contact email to publish · Stripe success-URL change approval · Supabase schema apply approval · event dates · sign-up E2E test.
