# OUTSIDE DA BUILDING — Street Mode MVP (2026-12-22)

Charles: "I want the app/game to have a gta feel especially when outside da building. Thats where accountability comes in affect"

## IP / safety boundary
GTA-*inspired feel* only: open block, HUD, minimap, wanted-style stars,
missions, day/night city. **100% original IP** — no Rockstar assets, names,
logos, maps, characters, fonts, or audio. No weapons, no violence gameplay,
no crime glorification. Police are never a gameplay target; tension comes
from choices and consequences. Age-appropriate, reentry-safe,
facility-tablet safe. Emergency help + tower open at every star level.

## What shipped locally (not deployed)
- `src/Outside.jsx` — lazy-loaded chunk (17.19 kB / gzip 6.90 kB), so the
  main bundle and cheap phones/tablets don't pay for the game up front.
- 2.5D Canvas street: Lisbon St-inspired block, glowing 11-floor tower,
  skyline, storefronts (Legal Aid, Sam's Barbershop, Corner Café,
  City Mart, Tech Repair, Healing Center), day/night toggle, stars/moon.
- Existing avatar customization walks the street (skin/hair/outfit/
  glasses/wheelchair drawn in canvas). Tap-to-move, on-screen joystick,
  Arrow/WASD, E to interact. Camera follows; minimap with door/NPC dots.
- HUD: 💵 Building Bucks (earned in-game only — never bought, never cash),
  ✊ Respect, ⭐ Accountability stars 0–5.
- Doors: tower → existing elevator/building; storefronts → existing floor
  modals/resources. Directory fallback always linked.
- NPCs: Ms. Dee (mentor), Neighbor Ray, Shopkeeper Ana, Young Jay —
  dialogue bubbles, mission hooks, mentor intervenes at high heat.

## Accountability system (the core)
Choices with consequences: help neighbor, clean block, de-escalate,
show up on time, restitution quest (stars ↓, respect ↑) vs escalate,
litter, blow off appointment (stars ↑, respect ↓).
- Stars decay **only** through positive action / showing up / restitution.
- **Never pay-to-clear.** Building Bucks cannot buy stars off.
- At 4–5 stars storefront doors lock; tower + emergency help never lock.
- Street record log; progress in `localStorage idb-outside`, profile-ready.
- Ties into existing Accountability simulator section (same heat language).

## Missions (floor-linked, completable)
Get Your ID (F01), Show Up: Job Interview (F02 via mentor),
Healing Check-In (F07), Family First (F06), First Sale (F08),
AI Course Starter (F10), Clean the Block (repeatable),
Curfew Check-In (Basement, repeatable). Rewards: Building Bucks + Respect,
star cleared for showing up.

## Performance / access
Lazy chunk, Canvas 2D (no WebGL), reduced-motion honored (no walk bob,
slower speed), touch + keyboard, focus-visible canvas, aria labels,
44px+ targets. Main JS 492.32 kB (gzip 141.59), CSS 15.27 kB,
Outside chunk 17.19 kB (gzip 6.90). Dist 2.8 MB incl. media.

## Verification (black-screen lesson)
- Build passes with full 46-char Supabase publishable key; 8/8 Stripe
  links present in bundle.
- jsdom cannot execute `type=module` bundles (root empty = harness limit,
  no app errors), so rendered-DOM proof via Vite SSR harness:
  App 85,154 chars, Outside 6,774 chars; hero, OUTSIDE button, street,
  Building Bucks, missions, choices, canvas, HUD, minimap, stars — all true.
- Preview server HTTP 200. Live deploy NOT done — Charles approves first,
  then verify rendering visually + phone retest.

## Next (Phase 2 ideas)
Persist street progress to Supabase profile; more blocks (Erie hometown
street), tenant storefronts as real businesses sign, seasonal events,
mentor check-in streaks, cooperative clean-up events, sound (muted default).

## v2 — Pittsburgh streets (2026-12-22, local only, NOT deployed)
Charles: Pittsburgh layout; gangs, solicitations, police patrolling,
drug dealers / sell drugs or guns, robberies; outside nothing like
inside (inside = working on your life); caught = lose Star Power,
police report back to In Da Building, fight to get floor access back,
attend a session to earn back graces; not caught = escaped another
day until it catches up; In Da Building help signs/ads everywhere;
buy clothes/brands, popular sneakers, gold, cars/bikes/skates;
link up with users, dates, spending reflects accounts.

### Implemented
- **Pittsburgh-inspired map** (3,600px world): North Side, Downtown
  (tower), The Strip, The Hill, Oakland, South Side; hills, 3 rivers
  with bridges, incline, tunnel, steep-street signs. Minimap in-canvas:
  district zones, rivers, police (red), player (gold). District travel
  buttons. Fictional gang territories (Riverbend Crew, Strip Runners,
  Hilltop Family, South Slope Set) color zones + lookout NPCs — no real
  gang names/colors.
- **Police patrols**: 4 cars, flashing lights, moving vision cones;
  proximity raises catch chance. Police never a gameplay target.
- **18+ gate + Safe Mode**: self-attest 18+ unlocks street layer;
  under-18/Safe Mode hides crime, solicitation, dating, gang zones.
  Facility/minor safe. Non-graphic: solicitation = dialogue choice
  (decline / offer help referral / accept, adult NPCs, no explicit
  content); drug/gun/robbery/gang/corner = abstract risk choices,
  no real-crime instructions, no gore.
- **Accountability loop**: caught -> fine (can debt the account),
  respect/Star Power down, heat stars up, police report to Building,
  floor clearance 3->0 (floors lock; emergency/Basement/tower never),
  sessions owed. Earn back: Healing/Legal/Mentor sessions, restitution,
  clean days (Next Day button). Not caught -> payout + heat memory;
  Next Day rolls catch-up events: camera footage, witness, gang debt
  collection, health/relationship cost. Escalating risk with stars,
  heat memory, patrol proximity.
- **Help everywhere**: 8 rotating billboards (988, 211, floor doors),
  Help Kiosk door, crisis copy in dialogs.
- **Shops/accounts**: Clothes, Sneakers, Gold, Rides — brand-inspired
  generic labels, no real logos. Buy/equip changes avatar (outfit,
  shoes, chain, watch, grill); skates/bike/e-bike/car/dream whip change
  speed + drawn vehicle. Balance/earned/spent HUD, insufficient-funds
  blocks, low-balance + debt warnings. Earn via missions/shifts/business.
- **Social**: NPC link-ups, 4 consent-forward adult dates (spend =
  account, connection levels), crew invite + real-user multiplayer as
  honest placeholder (no fake users).
- Preserved: inside building, localization, avatar, 8 Stripe links,
  lazy chunk, mobile joystick/tap/keyboard, reduced-motion.

### v2 verification
- Build passes, full 46-char Supabase publishable key, 8/8 Stripe links.
- Main JS 492.32 kB (gzip 141.59), Outside chunk 41.65 kB (gzip 14.92),
  CSS 15.37 kB.
- SSR rendered proof: Outside 11,431 chars — Pittsburgh, Star Power,
  clearance, age gate, shops, canvas, HUD, missions, all 6 districts
  present; crime layer correctly hidden before age attestation.
  App 85,210 chars — hero, OUTSIDE button, 988 banner present.
  Preview HTTP 200.
- Zip: indabuildingapp-outside-v2.zip. NOT deployed — Charles approves,
  then visual verify + phone retest.

## v3 — Photorealistic visual overhaul (2026-12-22, local only, NOT deployed)
Charles: stick figures/Atari look removed; real 2027 graphics, real-person feel; do not deploy yet.
- Canvas people/shapes deleted entirely. Outside is now photorealistic scene layers:
  generated Pittsburgh dusk tower street (Downtown), South Side night (South),
  district crops/filters for North/Strip/Hill/Oakland, parallax pan by player
  position, district crossfade/zoom, rain + light-sweep overlays, vignette/DOF.
- Cinematic glass/gold HUD: district pill, clock, OBJECTIVE panel, billboard,
  storefront glass markers, NPC realistic portrait chips, police-patrol warning,
  glass minimap (districts/rivers/police/player), controls hint.
- Realistic character portraits cropped from generated character sheet
  (man/woman full-body, face crops for NPCs, gold detail). Avatar body selects
  portrait; equipped shoes/chain/vehicle reflected in name plate. Kid bodies
  show no adult portrait (safe).
- Shops use photorealistic sneaker-store / gold / street hero images.
- Assets: public/media/outside-*.jpg (12 files, ~13–273 KB each, lazy-loaded,
  district scenes preloaded lazily). Source webps in assets/outside-v3/.
  Note: generated scenes contain baked signage; crops + our HUD cover baked
  game-HUD text. Brand-inspired only in shop copy; scene signage is generic/
  Pittsburgh-local flavor from generation — review before public campaign use.
- ALL v2 systems preserved: Pittsburgh districts, fictional gangs, police
  patrol/heat, 18+ crime choices, solicitation, caught/not-caught loop,
  floor locks/sessions, shops/vehicles/dates/accounts, billboards/help,
  Safe Mode, missions, accountability choices, street record.
- Build: main JS 492.32 kB (gzip 141.59), Outside chunk 36.14 kB (gzip 12.86),
  CSS 22.96 kB (gzip 5.70). Full 46-char Supabase publishable key, 8/8 Stripe links.
- Rendered verification: SSR Outside 14,890 chars — scene-img, downtown photo,
  player portrait, minimap, OBJECTIVE, Star Power, Clearance, Safe Mode, shop
  image present; no canvas/stick figures. Preview server HTTP 200 (page + scene img).
- Preview composite: outside-v3-preview.jpg. Zip: indabuildingapp-outside-v3.zip.
- Needs Charles approval before any Netlify deploy; then visual verify + phone retest.

## v3.1 district scenes (2026-12-22, local only, NOT deployed)
- Each district now has its own generated photorealistic scene (no crops/hue-filters): Strip = Penn Ave Produce Row morning markets (`outside-strip.jpg`), Hill = Wylie Ave steep street/corner market/skyline (`outside-hill.jpg`), Oakland = Cathedral of Learning evening classes (`outside-oakland.jpg`), North Side = riverwalk/stadium/food trucks/yellow bridge (`outside-northside.jpg`); Downtown tower + South Side Carson St retained. Optimized 1600×900 JPG ~300 KB each, lazy-loaded.
- District-specific objectives ("Find the loading dock contact", "Meet Marcus at the corner store", "Meet at the library steps", "Follow the river toward the bridge"), NPCs (Riverwalk Rosa, Dock Foreman Earl, Marcus, Tutor Priya), storefront markers (Riverwalk, Food Trucks, Produce Row, Hill Corner Market, Library Steps), and missions (Dock Shift, Meet Marcus, Evening Classes, Riverwalk Help; current-district missions sort first).
- Travel transitions: "🌉 CROSSING TO <DISTRICT>" cinematic overlay + objective; day/night filter variants per scene; reduced-motion honored.
- All v2/v3 systems preserved. Build: main 492.32 kB (gzip 141.59), Outside chunk 39.26 kB (gzip 13.79), CSS 23.70 kB; 8/8 Stripe links; full Supabase publishable key. SSR rendered proof 16,223 chars (district missions/objective/HUD/minimap present; NPC/marker chips render per current district, verified in bundle).
- Note: generated scenes contain baked game-HUD/signage text; our HUD overlays cover corners. Review before public campaign use.
- Files: `indabuildingapp-outside-v31.zip`, `outside-v31-preview.jpg`. Needs Charles approval before deploy.

## v3.2 Work for Da Building missions (2026-12-22, local only, NOT deployed)
Charles: outside users still do work for In Da Building — simple things like picking up food for a boss/manager.
- **Job board**: tower-lobby board card in the Building section (active job / completed / trust / streak summary, links to `#work-board`) + full board in Outside with work-phone HUD overlay in the photorealistic scene (objective, timer, item condition bar, wanted warning).
- **15 work jobs** from the Boss (Penthouse), Legal/Workforce/Healing/Family/Business/AI floor managers, and tenant businesses: food pickup for manager (keep it hot), boss coffee run, Legal Aid document delivery, Strip supplies run, escort new resident to intake, flyer drop help signs, clean block shift, barbershop appointment run, sealed pharmacy pickup (no med details), tenant package, Family event setup, tech repair pickup, donation drop Healing, tenant catering, library books.
- **Loop**: accept → objective markers + district travel → pickup NPC dialogue → carry item on phone HUD (timer + condition) → temptation/distraction en route (18+ street shortcut with police risk vs Safe-Mode hangout distraction; stay-on-task earns Respect) → deliver. On time + good condition = full Bucks/Respect/Star Power (star cleared) + manager trust; late/damaged = reduced pay/trust; abandon/keep item = trust broken + restitution session owed. Police stop risk while working when wanted/patrol near — caught fails the job and triggers the existing police-report/floor-lock loop.
- **Manager trust**: per-manager levels New Runner → Trusted → Reliable → Lead Runner → Floor Captain; trust unlocks better jobs (boss coffee, pharmacy, tech, catering) and tenant doors; on-time deliveries earn session credit and can restore floor clearance. **Playable resume**: completed/on-time %/earnings/streak/badges/history + copyable work-record summary. Repeatable shifts + 3 rotating daily jobs (refresh on Next Day). All work missions Safe-Mode appropriate.
- Preserved: v3.1 photorealistic districts/visuals, Pittsburgh, gangs, police/heat, 18+ layer, accountability loop, shops/vehicles/dates/accounts, localization, inside building.
- Build: main JS 493.25 kB (gzip 141.97), Outside chunk 62.08 kB (gzip 20.54), CSS 25.02 kB (gzip 6.14); 8/8 Stripe links; full 46-char Supabase publishable key. SSR rendered proof: Outside 30,790 chars (job board, food pickup, daily, playable resume, Safe Mode), App 85,807 chars (hero, 988, tower lobby job board). Preview server HTTP check in report.
- Files: `indabuildingapp-outside-v32.zip`, `work-missions-preview.jpg`. Needs Charles approval before any Netlify deploy; then visual verify + phone retest.
