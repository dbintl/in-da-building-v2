# MEGA VISION — Seasons, Mall, Legal, Recovery, Civic, Library, Globe
(2026-12-22, local build — NOT deployed, nobody contacted)

Charles: "Every season should change the games circumstances to weather,
every holiday time deserves the automatic holiday themes and if we get
every vendor on the planet in da building you could shop from da building
even Mercedes, pizza hut, uber, by gold directly from the stores who sell
them, link with super attorney for legal battles or Intakes, have a
recovery center come pick you up if you are an addict in search for
rehabilitation. See whats open for grants, housing report a crime. Every
city has a police station we should be able to walk inside confidentially
and report, or a city hall to make appointments at doctor's offices, pcp's
and specialist referrals, I want this app to act like edovo with book
readings, educational materials available for download, courses ready to
be taken facilitated by real teachers to sign up or contract with our
services etc ...teamwork makes the dream work Muse, let's make it rain
on the globe"

## Honesty rule (everywhere)
No claimed partnerships. Mercedes-class / Pizza Hut-class / Uber-class /
Edovo-like are CATEGORIES with invite doors marked Recruiting / Invite
target / Invite pending until a real vendor signs. Forms save on-device
(demo intake/dispatch) until backend + partner agreements go live.
Emergencies always route to real 911 / 988 / 741741 / SAMHSA
1-800-662-4357 / 211. Residents never pay a door that isn't real.

## Built (`src/Mega.jsx`, lazy chunk, linked in menu + hero)
1. **Seasons/weather engine** (`#seasons`) — real date + user community
   climate (southern states read mild winter as fall), spring/summer/
   fall/winter scene filters over Charles's tower art, petal/heat/leaf/
   snow particle FX (reduced-motion honored), deterministic daily
   weather per city, circumstances (cooling/warming centers, storm,
   garden, leaf crews), 3 seasonal work missions per season, season
   preview pills. **Automatic holiday themes** with respectful opt-out:
   New Year, MLK Day (service), Black History Month, Valentine's,
   Ramadan + Eid al-Fitr (approx. windows, moon-sighting note), Easter
   (computus), Juneteenth, July 4, Labor Day, Halloween, Thanksgiving,
   Hanukkah (approx. window), Christmas, Kwanzaa — theme + holiday
   mission each; upcoming-holidays list.
2. **Global Vendor Mall** (`#mall`) — Auto Row (Mercedes-class luxury
   invite target, Everyday Motors, bikes/skates), Food Court (Pizza
   Hut-class invite target, local eats, grocery), Rides & Delivery
   (Uber-class invite target, delivery jobs, moving), Gold & Jewelry
   (gold direct from licensed dealers, spot-price board), Sneakers &
   Clothes (incl. Xclusive Wear by Lee Lee invite-pending door),
   Pharmacy & Care. Vendor door template: knock/inquiry/order request,
   tap-to-call + website activate with signed tenant; commission model
   (tenant keeps checkout; building earns rent/commission); tenant
   onboarding application + founding local-first doors.
3. **Super Attorney Legal Center** (`#legal-recovery`) — confidential
   intake (housing, criminal/reentry, record clearing, family, benefits,
   civil rights, injury, immigration), urgency triage, free legal-aid
   vs private marketplace, contract-attorney signup. Disclaimer: not a
   law firm, no attorney-client relationship until licensed attorney
   accepts. No case numbers/SSNs/documents until secure intake.
4. **Recovery Pickup** — one-tap real help (911, SAMHSA 1-800-662-4357,
   988/741741, 211 local beds), simulated pickup request (detox /
   residential / outpatient / peer coach / meeting), recovery-center +
   peer-coach door signup. Clear: never wait on the app in an emergency.
5. **Grants & Housing Open Board** (`#grants-civic`) — seeded verified
   programs: Lewiston Business Opportunity Grant, MaineCF, Lewiston
   CDBG, NVME mini-grant, Grants.gov, Benefits.gov, HUD, MaineHousing,
   Erie + Pittsburgh housing authorities; who/where eligibility filter;
   verify-on-official-page warning; housing listings Recruiting with
   anti-scam deposit warning.
6. **Civic District** — Police Station confidential/anonymous report
   (demo intake, 911 + non-emergency/311 real guidance), City Hall +
   doctor/PCP/specialist/dentist/mental-health/benefits appointment
   requests.
7. **Learning Library** (`#library`, Edovo-like, original) — 6 books
   with excerpts + downloadable TXT **and PDF** in `public/library/`
   (Douglass, Du Bois, Washington, Aurelius public domain; original
   Building Basics Workbook + Reentry Ready Guide), 8 courses
   (literacy/GED, math/money, digital/AI, work readiness, business,
   recovery/wellness, know-your-rights, college bridge), enroll +
   progress + downloadable certificate, real-teacher sign-up/contract
   portal, tablet/offline downloads; facility access/credits only where
   facility/college approves — never promised otherwise.
8. **Global rain** (`#global`) — 16-city unlock map (Lewiston/Erie/
   Pittsburgh lit; Philly→LA recruiting; Toronto/London/Lagos/Accra/
   Kingston/Manila roadmap), language + currency selectors
   (placeholders), emergency help + memorials free in every city.

## Partner outreach roadmap (NO contact made — Charles approval each)
- **Auto/food/rides anchors** (Mercedes-class dealers, pizza chains,
  rideshare): pitch deck + demo → local franchise/dealer first (faster
  yes than corporate) → founding-door offer → signed tenant replaces
  category door with real brand, phone, checkout.
- **Gold dealers**: licensed local dealers, spot-price transparency,
  compliance review before any buy/sell facilitation.
- **Attorneys**: legal-aid orgs first (Pine Tree, Northwestern Legal),
  then reduced-fee/pro-bono panel, then private marketplace; bar-rule
  advertising review.
- **Recovery centers**: SAMHSA-listed local providers + peer-coach orgs;
  transport liability/insurance review before real dispatch.
- **Publishers/teachers**: public-domain first (done), then teacher
  contracts, then Edovo-style facility-tablet publishers/colleges for
  accredited credits (Pell-eligible PEP route).
- **Civic**: city hall / police non-emergency / clinics as information
  doors first; formal MOUs before any report/appointment routing.
- Sequencing: traction (users, first tenant, gameplay video) →
  local doors → regional anchors → national/global brands.

## Verification
- Build passes: main JS 525.33 kB (gzip 152.55), Mega chunk 32.71 kB
  (gzip 12.36), Outside 62.08 kB, CSS 31.29 kB; full 46-char Supabase
  publishable key; 8/8 Stripe links; 12 library downloads in dist.
- SSR rendered proof: App 109,349 raw chars (hero, 988, Outside,
  Memorials, Rooftop, Vendor Mall + Library CTAs); Mega 31,114 raw /
  12,057 text chars — Winter in Lewiston, Christmas, Kwanzaa, Global
  Vendor Mall, Mercedes-class, Food Court, Rides & Delivery, Gold &
  Jewelry, Super Attorney, Recovery Pickup, SAMHSA number, Grants &
  Housing, Police Station, City Hall, Learning Library, Douglass,
  teacher signup, Make It Rain, Recruiting honesty copy all present.
- Preview server: root 200, library PDF 200, title correct.
- Preview: `mega-preview.jpg` · Zip: `indabuildingapp-mega.zip`

## Next
Charles approval → Netlify deploy → visual verify + phone retest.
Backend wiring (Supabase tables for intakes/inquiries, secure legal/
recovery handling, partner agreements) before any real dispatch,
appointment, order, or report routing.
