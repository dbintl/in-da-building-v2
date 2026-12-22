# MEMORIALS — Say Their Names (2026-12-22, local only, NOT deployed)

Charles: every user who logs in should see memorials of people who fell
victim to the streets; start Erie, PA; RIP Chello; stores like Xclusive
Wear by Lee Lee; showcase Erie like Lewiston; Pittsburgh memorials next;
users can buy plots, rename streets, make banners. Share with Lee Lee
after Netlify deploy — deploy decision later. Nobody messaged.

## Built
- `src/Memorials.jsx` — MemorialMoment (login + first-entry modal, Erie
  first, Lewiston/Pittsburgh tabs, skip + opt-out, crisis resources) and
  Memorial Sanctuary section (search, light candle, moderated messages,
  anniversary reminders opt-in + anniversary-today banner, submit-a-name
  with family-consent + moderation, family correction/removal honored).
- Erie Showcase: photorealistic Erie bayfront scene
  (`public/media/erie-bayfront.jpg`, generated), store doors recruiting:
  Xclusive Wear by Lee Lee (invite pending, no partnership claimed),
  Erie Corner Store, Barbershop Row, Bayfront Eats.
- Plots/banners/street rename pricing (Charles, 2026-12-22): plots and
  things like that cost real money UNLESS Platinum membership.
  Memorial Plot $9.99, Banner $29.99, Street Rename (fictional in-game
  streets) $99.99 — OR included free ($0) with Platinum and Partner
  tiers (community/strategic/civic/founding). Building Bucks alone do
  NOT buy plots/banners/renames; candles and messages remain free.
  UI: "👑 PLATINUM INCLUDED" badge, per-tier included/price labels,
  upgrade path to existing Platinum Stripe link
  (buy.stripe.com/3cI3cn5en3JTd2g7HPdUY03, $99.99/mo), Platinum feature
  list updated in src/data.js. Entitlement placeholder reads App tier
  prop / saved idb-tier / ?joined=<tier> member state; server-side
  Stripe webhook + members-table verification must replace it before
  live sales. Card checkout is Stripe-ready placeholder — NO live
  charge, no new payment link created. Real-money sales require
  Charles approval of pricing, proceeds split (families/community
  fund vs operations), legal/fiscal + benefits review, moderation
  policy. Grief is never just revenue.
- Grief-safe: skip/opt-out, Safe Mode compatible, no crime gameplay near
  memorials, 988/741741/211 + Erie Safe Harbor 814-456-2014.

## Verified names seeded (reputable public sources only)
### Erie, PA
- Marchello “Chello” Woodard, 43, July 2, 2025 — Erie Times-News/GoErie:
  https://www.goerie.com/story/news/crime/2026/10/14/seelinger-found-not-guilty-erie-jury-acquits-state-parole-agent-fatal-shooting-parolee-woodard/92246801007/
  and opinion/vigil context:
  https://www.goerie.com/story/opinion/2026/10/25/benedictines-how-erie-can-respond-after-weeks-of-violence-and-grief-opinion/92337002007/
  (In-app copy honors his life; no graphic detail, no case relitigation.)
- Armoni Cantu, 17, Dec 17, 2024 — GoErie:
  https://www.goerie.com/story/news/crime/2026/10/27/fatal-erie-pa-drive-by-shooting-driver-sentenced-20-to-40-years-armoni-cantu/92442472007/
- Perry Street, Oct 9, 2026 — Angelina, Isiah, Amari’anna, Kyrie,
  Jonathan, Matthew Jr. and Michelle Stone, Lora Roberts, Twila Tanner —
  Benedictine Sisters of Erie Take Back the Site vigil:
  https://eriebenedictines.org/news-stories.html/article/2026/11/20/take-back-the-site-vigil-nov-23
  Ages cross-checked with GIFFORDS/Newtown Action Alliance memorials.
  Note: coroner withheld children's names per PA law in some reporting;
  names above are from the public family/community vigil — family
  removal/correction honored immediately on request.
- Michael A. Webb Mendralla Jr., killed Dec 2 (vigil Jan 12) —
  Benedictines for Peace: https://mailchi.mp/eriebenedictines/gzz-vol5-no1-jan2026
### Pittsburgh, PA
- Antwon Rose II, 17, June 19, 2018, East Pittsburgh — WESA:
  https://www.wesanews.org/identity-justice/2018-06-25/loved-ones-say-goodbye-to-antwon-rose
- Tree of Life 11, Oct 27, 2018 — Joyce Fienberg, Richard Gottfried,
  Rose Mallinger, Jerry Rabinowitz, Cecil Rosenthal, David Rosenthal,
  Bernice Simon, Sylvan Simon, Daniel Stein, Irving Younger, Melvin Wax —
  Congressional Record:
  https://www.congress.gov/congressional-record/volume-169/issue-108/house-section/article/H2998-2
  Pittsburgh Magazine:
  https://www.pittsburghmagazine.com/prayers-appeals-for-better-gun-control-to-mark-fifth-anniversary-of-one-of-pittsburghs-darkest-days/
### Lewiston, ME
- No names seeded — none verified in this pass. Submission + family
  verification only. Honest empty wall beats invented names.

## Lee Lee / Xclusive Wear (read-only check, NOT messaged)
- Charles's Facebook friend: Lee Lee — https://facebook.com/lee.stepp.7
  (matches Xclusive Wear founder post author).
- Public listings: Xclusive Wear, 117/129 W. 18th St, Erie, PA 16501;
  other Erie locations listed closed/temporarily closed in some
  directories — verify current status with Lee Lee before publishing
  hours/address/phone. In-app door says RECRUITING/invite pending.

## Verification
- Build passes; main JS 510.94 kB (gzip 147.96), Outside chunk 62.08 kB
  (gzip 20.53), CSS 26.09 kB; full 46-char Supabase publishable key;
  8/8 Stripe links intact.
- SSR rendered proof (pricing update): Memorials free tier 14,679 chars
  (PLATINUM INCLUDED badge, $9.99 price, Platinum upgrade link, Bucks
  cannot buy, candles free, Chello present); Platinum tier 14,307
  chars (Included with Platinum — $0, no upgrade prompt, no Bucks
  pricing). Earlier App SSR 98,824 chars with Say their names, Xclusive
  Wear, Erie Showcase, submit, 988, Safe Harbor present.
- Preview: memorials-preview.jpg. Zip: indabuildingapp-memorials.zip.
- NOT deployed, nothing posted/messaged. Next: Charles approval ->
  Netlify deploy -> visual verify + phone retest -> share with Lee Lee.
