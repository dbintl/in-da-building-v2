# XP Ladder — built locally 2026-12-22, NOT deployed

Charles's original XP ladder from his ChatGPT MVP (Sep 2025), realism style, no emoji faces.

## Ladder
| XP | Floor | Unlock |
|---|---|---|
| 0 | Lobby | Profile, chat, intake, emergency help — always open |
| 100 | Creative Studio | Portfolio, MC Studio sessions |
| 250 | Music Room | Upload/collaborate, Beat Lab, battles when live |
| 500 | Business Lounge | Networking, pitch nights, tenant intros |
| 750 | Education Hub | Courses, mentorship, certificates |
| 1000 | Health & Wellness | Fitness/mental-health programs |
| 1500 | Game Room | Tournaments, Outside ranked seasons when live |
| 2500 | Rooftop Terrace | Exclusive events, hosting |
| 5000 | Penthouse VIP | VIP/investor, Founding circle |

Emergency help / Lobby / crisis resources are NEVER XP-locked.

## Systems
- Daily quests (5) + weekly challenges (3), claim once per day/week, XP + Building Bucks, check-in streaks
- Badges: First Step, Creative Key, 3/7-day streaks, Business/Rooftop/Penthouse
- Monthly tournaments: honest coming-soon, no fake brackets/prizes/entry money
- Leaderboard: local device only, no invented users; opt-in real boards with account sync
- Room decoration bought with Building Bucks (50–500); Bucks never buy memorial plots/banners/help
- Links: avatar customization (#building), seasonal events (#seasons), Outside earning, Rooftop
- State: localStorage `idb-xp` (xp, bucks, streak, daily/weekly claims, decor)

## Files
- `src/XPLadder.jsx` lazy, `#xp-ladder`, menu + hero buttons, wired in `src/App.jsx`, styles `src/styles.css`
- `public/media/xp-ladder.jpg` photorealistic hero (real people climbing lit tower floors, 347KB)
- `xp-ladder-preview.jpg`, build `dist-xp/`, zip `indabuildingapp-xp.zip`

## Verified
Vite build OK, XPLadder chunk 8.81kB (gzip 3.49), main 539.09kB; SSR 8,751 chars all sections; 8/8 Stripe links; Supabase publishable key present; hero in bundle.
No Netlify deploy, no credits used. Next: Charles deploy decision; account-sync XP/leaderboards with profiles backend.
