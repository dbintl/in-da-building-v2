# In Da Building — Indabuildingapp v1

A React (Vite) rebuild of In Da Building: a 10-floor virtual skyscraper where each floor is a life domain, with starter checklists, a custom avatar picker, community/storefront sections, and optional Supabase email auth. This code is yours — no Famous.ai paywall.

## The 10 floors
Doc-based (from `dbintl/in-da-building-v2/floors/`):
- Floor 4 — Financial Readiness & Stability
- Floor 5 — Entrepreneurship & Ownership
- Floor 6 — Operations & Execution
- Floor 7 — Growth, Distribution & Exposure

Inferred from the original app description (resources, talent development, wellness, music networking, avatars, storefront) — rename freely:
- Floor 1 — Resources & Essentials
- Floor 2 — Talent Development
- Floor 3 — Wellness
- Floor 8 — Community & Mentorship
- Floor 9 — Creative Studio
- Floor 10 — Storefront & Legacy

## Run it locally
```bash
npm install
npm run dev
```
Without Supabase keys the app runs in **demo mode**: floors, checklists (saved in localStorage), and avatar all work; sign-in is disabled with an explanatory note.

## Connect your Supabase project
Your project: `indabuildingapp` — ref `pkazzmuxohkxqwahjrnv`, URL `https://pkazzmuxohkxqwahjrnv.supabase.co` (email auth enabled).

1. Supabase Dashboard → your project → **Project Settings → API**.
2. Copy the **publishable/anon key** (never the service-role key).
3. `cp .env.example .env.local` and paste the key as `VITE_SUPABASE_ANON_KEY`.
4. Restart `npm run dev`. Sign up / sign in should now work. In Supabase → Authentication → URL Configuration, add your site URL(s) (localhost + your deployed domain) so email confirmation links return correctly.

## Deploy free
**Vercel:** push this folder to GitHub → vercel.com → Add New Project → import the repo → add env vars `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` → Deploy. Then add the Vercel URL in Supabase Auth URL Configuration, and optionally point `indabuildingapp.com` DNS at Vercel.
**Netlify:** same idea — import repo, build command `npm run build`, publish directory `dist`, add the two env vars.

Note: free Supabase projects pause after ~1 week of inactivity — restoring is one click in *your own* dashboard, no payment needed.

## Next steps (v2 ideas)
- Save checklist progress + avatar to Supabase (profiles table) so it syncs across devices
- Community directory: artist/mentor/fan profiles and collaboration requests
- Storefront listings table + checkout
- Intro music, richer building visuals/avatars

## V2 (Wegic-inspired redesign, 2026-12-21)
Original code recreating the look/structure Charles liked on Wegic — no Wegic assets used.
12 levels (Basement + Floors 01–11), floor directory with filters/detail modal/checklists,
Business Suites, Assistance Directory, Heritage, Accountability simulator, Memorial Sanctuary,
VIP Waitlist, 3-step Intake + Avatar Builder, Supabase email auth.

### Placeholders needing Charles's real data
- Assistance Directory entries marked "(sample)" in `src/data.js` — replace with verified
  local resources and real contact info (988 lifeline entry is real).
- Supabase `waitlist` table (columns: first_name, last_name, email, joining_as,
  floor_interest) — create it in Supabase so waitlist sign-ups save server-side;
  until then they save to the visitor's device with a graceful message.
- Suite pricing (currently "shared with beta invitations"), partner/sponsor details,
  memorial tribute moderation (currently device-local), profile sync to Supabase.
