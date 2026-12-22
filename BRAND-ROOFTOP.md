# Brand + Rooftop — Charles art incorporated (2026-12-22, local, NOT deployed)

Charles uploaded three brand images; all three are now visible in the app.
Credit everywhere: **Brand art provided by Charles**.

## Assets (optimized)
- `public/media/brand-tower.jpg` (84 KB) — photo 1, photorealistic tower poster
- `public/media/brand-logo.png` (110 KB) — photo 2, neon logo "RISE FLOOR BY FLOOR"
- `public/media/rooftop.jpg` (218 KB) — photo 3, rooftop "Changing Lives, Floor by Floor"

## Where each photo lives
1. **Tower poster** — hero-adjacent brand poster section ("Every floor lit.
   Everybody has a place."), OG/Twitter social image, loading/boot screen
   backdrop, memorial login-moment backdrop strip ("Every floor lit in
   their honor").
2. **Neon logo** — header building logo next to INTAKE (replaces emoji mark;
   text collapses on small phones, logo stays), intake modal, tower-radar
   base, brand poster, rooftop scene caption, footer, favicon/apple-touch.
3. **Rooftop** — new **Floor 12 Rooftop** above the Penthouse (`#rooftop`),
   linked from header menu, hero CTA, tower radar "R" row, and elevator
   "R" button.

## Rooftop place (`src/Rooftop.jsx`)
- Scene mirrors Charles's art: diverse community under the moon, neon tower.
- 12 NPCs mirroring the people: Ms. Dee (mentor), Elder James, Marcus
  (returning citizen), Tasha + daughter, Young Jay, Tutor Priya, Shopkeeper
  Ana, Neighbor Ray, Riverwalk Rosa, Keisha (artist), Dre (barber), Hope
  (wheelchair user) — tap to talk, dialogue each.
- Avatar joins the group ("Ride to the Rooftop & Join the Group", saved).
- Events/missions + RSVP (saved): Community Night, Memorial Candle Vigil,
  Tenant Mixer, Graduation Celebration.
- Photo mode: caption + downloadable rooftop snapshot card now; full poses/
  angles/group shots honestly labeled roadmap.
- Rooftop rule: nobody turned away, no gameplay on the vigil, 988/741741/211.

## Verification
- Build passes; main JS 524.26 kB (gzip 152.23), Outside chunk 62.08 kB,
  CSS 29.30 kB; full 46-char Supabase publishable key; 8/8 Stripe links.
- SSR rendered proof: App 108,462 chars + Rooftop 6,614 chars — brand logo,
  brand tower, INTAKE, RISE FLOOR BY FLOOR, rooftop section, Changing Lives,
  people, events, photo mode, join group, credits, crisis, Outside,
  Memorials all present.
- Preview: `brand-rooftop-preview.jpg` · Zip: `indabuildingapp-brand-rooftop.zip`

## Next
Charles approval → Netlify deploy → visual verify + phone retest.
