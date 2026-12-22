# In Da Building — Seed Every Floor Properly + Massive-Dump Launch Plan
Prepared 2026-12-21. NO deploy/push/post made for this plan. Netlify credits untouched.
Live free: https://dbintl.github.io/in-da-building-v2/ · Backup: https://indabuildingapp.netlify.app/
Charles's direction: campaign very strongly, but first seed all floors properly, fix all flaws,
then spend remaining Netlify credit on ONE massive flawless dump.

---
## 1. FLAW AUDIT (current src/App.jsx, src/data.js, src/styles.css, index.html)

### Critical (block a strong campaign / taking money)
1. **No legal pages.** No Privacy Policy, Terms, Refund/Cancellation policy, or contact page anywhere
   (grep: only "privacy setup" as a service label). Stripe live subscriptions + collecting emails
   (waitlist, auth, intake) without these = dispute/chargeback and trust risk, and Meta ads review risk.
   Fix: add Privacy, Terms, Refund/Cancel (how to cancel a Stripe subscription — currently NO cancel
   path shown to members at all), Accessibility, Contact. Link in footer + checkout-adjacent copy.
2. **Paid tiers promise things that don't exist yet.** Copper "Workforce priority", Gold "suite tools /
   priority partner introductions", Platinum "Penthouse access / featured spotlight", partnerships
   "referral routing / quarterly impact reporting / dedicated manager" — none are implemented or staffed.
   Charging $9.99–$9,999 against unbuilt benefits is the #1 flaw. Fix: either seed real day-one
   deliverables per tier (see §2) or rewrite tier copy to exactly what exists + "founding" framing.
3. **No member state after payment.** Stripe payment links exist, but nothing connects payment → account:
   no webhook, no `members` table check, no gated content, no "welcome, you're Standard" state.
   A payer returns to the same free page. Fix (free): Stripe payment-link success URL → site `?joined=standard`
   thank-you state + Supabase `members` table (email, tier, stripe customer id entered via webhook later
   or manual reconciliation at first); minimum viable: success page + email capture + manual roster.
4. **Auth/intake/progress are device-only.** Intake, avatar, checklists, candles, tributes = localStorage.
   Copy says "profile can be saved to your account" — it cannot; no profile table write. Sign-up
   end-to-end still unproven by Charles. No password reset flow, no email-confirmation landing state,
   auth errors are raw Supabase strings. Fix: `profiles` table (id, display_name, city, status, goal_floor,
   avatar json, progress json) with RLS owner-only; save on intake finish + checklist toggle (debounced);
   friendly auth messages; test sign-up→confirm→sign-in→reset.
5. **Waitlist is now contradictory.** Site sells memberships AND pushes "VIP WAITLIST / Get VIP Floor
   Access / Request a Suite Invitation" (floor modal CTA, hero, suites) — visitor can't tell if it's
   open or waitlisted. Fix: reframe waitlist as "Free Resident List / building updates" or remove;
   floor modal CTA → membership section; suite CTA → partnership tiers/contact form.
6. **Bundle 3.4 MB JS** (dist/assets/index-*.js 3.4MB; src media base64: aiGraphics* ~2.28MB,
   heroImage 301KB, heroVideo 426KB). All 12 floor images + video load in one chunk — brutal on
   facility tablets / cheap phones / slow data, exactly the target audience. Fix: move media to
   `public/` files (or Supabase Storage free), lazy-load below fold, compress video/poster, code-split.
   Target <500KB initial JS. This also cuts Netlify bandwidth credits on the massive dump.
7. **Resource directory is thin and floor-blind.** 11 resources, categories Legal/Workforce/Public
   Assistance/Mental Health/Reentry/Family — but ZERO Workforce or Reentry-tagged entries actually
   populate those filters well (Workforce filter = empty result), and floors 02,04,05,08,09,10 have no
   resources at all. Contacts are plain text, not tel:/links. No "last verified" date shown.
   Fix: seed per §2, add `floor` + `url` + `verified` fields, tel: links, empty-state CTA to 211.

### Major
8. **Every floor is a brochure, not a place.** Each floor = overview + 4 generic services + 2 named
   suites ("VIP READY" badges on empty suites) + 4 checklist items. No content, events, people,
   deadlines, or next actions with real destinations. "Book studio time / Meet a mentor / Join a
   healing circle" checklists lead nowhere. Fix: §2 seeding (resources, first event, tenant to recruit).
9. **Accessibility gaps.** Modals: no focus trap, no Escape-to-close, no role=dialog/aria-modal,
   background scroll not locked. Burger menu no aria-expanded. Tabs no tablist semantics. Emoji-only
   avatar chips/swatches weak labels. No prefers-reduced-motion (autoplay hero video + glows).
   Color-only floor coding. Fix list is small and free.
10. **SEO/social meta missing.** index.html has title+description only: no Open Graph/Twitter card
    (campaign shares will preview blank), no favicon, no canonical, no theme-color, no JSON-LD.
    SPA with no prerender = crawlers see empty #root. Fix: OG tags + share image (tower image),
    favicon, and consider prerendering static HTML shell text for the massive dump.
11. **No analytics / no funnel measurement.** Campaign-strong with zero measurement = blind spend.
    Free route: Plausible self-host is not free-tier simple; use Cloudflare Web Analytics (free) or
    GoatCounter free, plus UTM discipline on every campaign link. Add before any ad dollar.
12. **Trust/safety copy gaps.** No "not legal/medical advice" disclaimer on Floor 01/07, no crisis
    banner persistence (988 only inside Floor 07 overview + directory), memorial tributes are
    unmoderated local-only (fine now, but copy implies public), accountability "heat" simulator
    could read as mocking — needs Charles's voice check. Facility-tablet claim is untested
    (no tablet partner, possible blocked domains: github.io/stripe/supabase).
13. **Mobile polish.** Only 3 breakpoints (820/640/560); tower floor names hidden <560px (radar becomes
    numbers only); modal max-height/scroll unverified; tap targets on pills/chips likely <44px.
14. **Data hygiene.** Waitlist inserts have no dedupe/consent checkbox; intake collects status
    ("Returning citizen", "facility tablet") — sensitive, stored only locally today, but once saved
    to Supabase needs explicit consent + privacy copy. No export/backup routine for waitlist/members.

### Minor
15. "VIP READY" on every floor/suite dilutes meaning. Stats "12/1/∞" fine. Heritage = 3 short tabs,
    no sources/photos. Footer lacks contact email, legal links, social links. No 404 page on Pages.
    Prices were assistant-set starting prices — Charles to confirm before campaign. Domain
    indabuildingapp.com not pointed anywhere; Stripe website field = Netlify URL (update at dump).

Live-site verification note: text-fetch of the Pages URL returned no readable text (JS SPA shell,
HTTP 200) — consistent with flaw #10; not evidence the site is down. Parent previously verified
all 8 Stripe links in the live bundle.

---
## 2. SEEDING CONTENT PER FLOOR
Rule: every floor gets (a) verified resources, (b) a real starter checklist with destinations,
(c) suite tenants/partner types to recruit (named orgs = recruit targets, NOT claimed partners),
(d) first event/content piece, (e) day-one member value. Maine/Lewiston first, then nationwide.
Existing verified directory (11 entries, checked 2026-12-21) stays; additions below verified 2026-12-21.

### Basement — System Core / Onboarding
- Seed: 10-minute guided tour (video or step cards), "pick your floor" quiz → routing, resident
  handbook page (rules, how membership/cancel works, emergency-free promise), accessibility settings.
- Checklist: create account → intake → avatar → pick first floor → save 988/211 → join free list.
- Recruit: volunteer welcome-desk hosts (2–3 founding residents), a benefits navigator.
- First event: "Open House / Move-In Day" livestream tour with Charles.
- Day one: account, avatar, goal plan, routed floor, emergency numbers saved.

### 01 Legal Aid & Reentry
- Resources: Pine Tree Legal Lewiston (existing, (207) 784-1558); VOA Northern New England reentry
  (207) 373-1140, Brunswick/Belfast MCRRC [voanne.org]; Maine Prisoner Reentry Network (Augusta
  Reentry & Recovery Center — verify phone before publishing); add: Maine courts self-help,
  LawHelp.org (nationwide), ID/documents checklist (birth certificate, SS card, Maine ID steps).
- Checklist: list legal questions → gather documents → call legal aid → reentry plan (housing, work, ID).
- Recruit: legal-aid org suite, reentry coach, bail/fines clinic, record-sealing clinic partner.
- First event: "Know Your Rights + Record Sealing Info Session" (info only, not legal advice).
- Day one: rights one-pager, document checklist, legal-aid call script, reentry roadmap template.

### 02 Workforce & Training
- Resources: Lewiston CareerCenter, 5 Mollison Way, hotline 207-623-7981, Maine JobLink
  [myworksourcemaine.gov]; CareerOneStop American Job Center finder (nationwide); fidelity bonding +
  WOTC explainer for employers hiring returning citizens.
- Checklist: resume draft → JobLink account → pick training path → apply to 3 openings → interview prep.
- Recruit: 3–5 local employers (warehouse, healthcare support, construction, food service), trade program.
- First event: "Resume + JobLink Sign-Up Night" (virtual, CareerCenter guest if willing).
- Day one: resume template, JobLink account, 3 matched openings list, interview checklist.

### 03 Public Assistance & Civic Support
- Resources: existing 211 Maine, Community Concepts, Lewiston Housing Authority, DHHS/OFI,
  Good Shepherd; add BenefitsCheckUp / USA.gov benefits finder (nationwide), voter registration
  (Maine same-day), LIHEAP/heating via Community Concepts.
- Checklist: benefits screen → document list → apply to one program → track application → register to vote.
- Recruit: community action agency suite, housing navigator, tax-help (VITA) partner.
- First event: "Benefits & Heating Help Clinic" before winter bills peak.
- Day one: personal benefits list, application tracker, document folder checklist.

### 04 Education & Courses
- Resources: Lewiston Adult Education, 145 Birch St, (207) 795-4141 — HiSET (Maine's GED replacement)
  + adult diploma free for Maine residents 17+ [maine.gov/doe]; Central Maine Community College (Auburn);
  TRIO Upward Bound serving Lewiston HS; Khan Academy + GCFGlobal (free, nationwide).
- Checklist: set goal → enroll HiSET/diploma or one free course → study schedule → finish lesson 1.
- Recruit: adult-ed liaison, CMCC advisor, volunteer tutors.
- First event: "Finish Your Diploma / HiSET Info Night".
- Day one: enrolled or waitlisted with a date, study plan, first lesson done.

### 05 Talent & Media
- Resources: local library media resources (verify Lewiston Public Library programs), free tools list
  (BandLab, CapCut, Canva free), copyright/royalties basics one-pager, showcase submission form.
- Checklist: artist profile → link your work → rights basics → submit to showcase → connect mentor.
- Recruit: 5 founding artists, a producer/engineer mentor, a videographer for building content.
- First event: "First Showcase — Open Mic / Talent Drop" (online submissions, curated post).
- Day one: artist profile page, work featured in rotation, feedback thread.

### 06 Community & Family
- Resources: Tree Street Youth, 144 Howe St Lewiston, (207) 513-6866, free afterschool + meals
  [treestreetyouth.org]; Boys & Girls Clubs Auburn/Lewiston clubhouse + Lewiston Teen Center
  [bgcmaine.org]; existing housing/food entries; parenting support via 211.
- Checklist: family needs list → youth program match → one community event → mentor connection.
- Recruit: youth org suite, family navigator, faith/community groups (opt-in, non-proselytizing rules).
- First event: "Family Night — Resources + Youth Showcase".
- Day one: family resource map, youth program referral, event invite.

### 07 Mental Health & Healing
- Resources: 988 + Maine Crisis Line 1-888-568-1112 (existing); SAMHSA National Helpline
  1-800-662-4357, Crisis Text Line text HOME to 741741 [samhsa.gov/find-help/helplines];
  R.E.S.T. Center Lewiston recovery community center (verify phone); NAMI Maine (verify).
- Checklist: save 988 → pick support option → wellness plan → join circle (when staffed).
- Recruit: licensed counselor advisor (not providing therapy in-app), peer recovery coach, healing-circle facilitator.
- First event: "Healing Circle — Ground Rules + First Session" (facilitated, opt-in, no recording).
- Day one: crisis card, wellness plan template, referral list. Clear "not therapy / not emergency care" copy.

### 08 Entrepreneurship & Small Business
- Resources: SCORE Maine free mentoring 207-772-1147 (Portland; Androscoggin chapter Auburn),
  Maine SBDC 207-780-4420, SBA Maine District 207-622-8551 [sba.gov / maine.gov DECD];
  Maine business registration steps, EIN how-to (Charles's own story), free templates.
- Checklist: idea one-pager → simple plan → licensing check → SCORE mentor request → first sale goal.
- Recruit: SCORE/SBDC liaison, local bank/CDFI, 5 founding small businesses for suites.
- First event: "Start It Night — EIN, Registration & First Customer".
- Day one: business one-pager, mentor request sent, licensing checklist.

### 09 Space & Global Frontier
- Resources: NASA learning resources + STEM Gateway (internships, challenges, expert engagements)
  [nasa.gov/learning-resources]; citizen-science projects; Maine STEM / Challenger-type programs (verify);
  global exchange + passport basics.
- Checklist: pick STEM topic → join a NASA challenge/citizen-science project → research space career → share project.
- Recruit: STEM teacher/mentor, astronomy club, youth robotics team.
- First event: "Space Night — NASA Challenge Kickoff + Telescope/Stream Party".
- Day one: enrolled in a real NASA/citizen-science activity, project page started.

### 10 AI Career Hub & Tech Incubator
- Resources: Microsoft Learn AI paths (free), Grow with Google no-cost AI workshops (AI Essentials is
  paid after trial — label honestly), freeCodeCamp, IBM SkillsBuild (free badges); portfolio template.
- Checklist: AI basics lesson → prompt-skills practice → build small project → portfolio page → showcase.
- Recruit: tech mentor, local employer with AI-adjacent roles, coding-club lead.
- First event: "AI Basics for Everybody — Build Your First Tool" (hands-on, phones OK).
- Day one: first lesson done, one AI tool built for their own goal, portfolio started.

### 11 Penthouse — Elite Partnerships
- Seed: partner deck (one-pager PDF), impact dashboard mock (residents, floors, outcomes — real numbers
  only), founding-partner wall, quarterly briefing calendar, suite inventory with honest status
  (available / founding / occupied).
- Checklist (partner): review tiers → intro call → choose suite/floor → sign simple MOU → launch listing.
- Recruit: anchor sponsor, employer partner, civic/agency partner, media partner — in that order.
- First event: "Founding Partners Briefing" (invite-only, Charles hosts, Molly-type stakeholders).
- Day one (partner): listing live, intro post, referral routing contact, reporting date set.

Cross-floor seeding assets to build once: resident handbook, crisis card, document folder checklist,
resume template, business one-pager, partner deck, event calendar (Supabase `events` table),
announcements feed (`posts` table), moderation rules. All free-tier Supabase.

---
## 3. STAGED PLAN

### Phase A — Seed + fix locally (FREE, no deploys except Pages test pushes if Charles approves)
Order: (1) legal pages + cancel path + disclaimers; (2) tier-copy honesty rewrite + success state;
(3) profiles/members/events/posts tables + save intake/progress; (4) resource seeding §2 with
floor/url/verified fields + tel links; (5) media out of bundle (public/ files, lazy, compress);
(6) OG/meta/favicon + analytics (free); (7) accessibility fixes; (8) waitlist reframing.
Keep building on GitHub/Pages; Netlify untouched. Cost: $0. Charles decisions: prices confirm,
refund policy terms, partner names he can actually recruit, event dates.

### Phase B — QA "no-flaws" gate (all must pass before Netlify credit is spent)
- [ ] Charles sign-up → confirm email → sign-in → reset password → intake saved → progress persists across devices
- [ ] Test purchase each tier in Stripe test mode; live $9.99 self-purchase + refund + cancel path works
- [ ] Every button/link on every floor resolves to a real destination (no dead CTAs); every phone number re-verified
- [ ] Mobile (cheap Android) + tablet widths; modal keyboard/Escape/focus; reduced-motion; contrast check
- [ ] Initial load <500KB JS, LCP acceptable on 4G; images lazy; video poster-first
- [ ] Legal pages live and linked; crisis numbers correct; disclaimers present
- [ ] Analytics firing; UTM template ready; OG preview correct in FB/IG share debuggers
- [ ] Supabase RLS checked (profiles owner-only, waitlist insert-only), backups/export routine set
- [ ] 5 friendly testers (incl. Molly feedback) complete intake + one floor checklist unaided

### Phase C — One massive Netlify dump (spend the credit once, on purpose)
Bundle everything into a single main-branch deploy: seeded floors, legal, performance, OG, analytics.
Before: decide custom domain indabuildingapp.com → Netlify (verify registrar/DNS/email impact first;
update Supabase Site URL/redirects + Stripe website field + all campaign links in the same window).
Set Netlify env vars, disable auto-deploy on every push afterward (deploy only on release tags/manual),
keep GitHub Pages as mirror/backup. Rollback = previous Netlify deploy + Pages link. Cost: existing
free credit only; no paid plan.

### Phase D — Strong campaign (only after Phase B gate)
1. Organic first: FB + IG launch post/Story tagging closest people, Messenger DMs to top 15
   (wording pre-approved), partner cross-posts, founding-artist/employer spotlights per floor.
2. Events as content engine: one floor event/week (§2 first events), each = post + Story + DM invite.
3. Meta ads paused-first: build campaigns in Business Manager, Charles approves budget before any
   spend; start tiny (e.g. $5/day Lewiston/Androscoggin, traffic → free list, not straight to paid),
   kill/scale by analytics. No ad spend until funnel + cancel/refund path proven.
4. Partner pipeline: Community Partner targets (youth, legal, workforce orgs) before Strategic/Civic;
   founding annual only with deck + impact numbers.
5. Weekly rhythm: new resource verified, one resident story (consented), one event, metrics review.

### Costs / free routes
GitHub Pages free · Netlify free credit (one dump) · Supabase free tier · Stripe % per transaction
only · Cloudflare/GoatCounter analytics free · Meta organic free, ads only with explicit budget.
No Famous.ai/Wegic/paid builders. Watch: Supabase free limits, Netlify bandwidth (hence Phase A #5),
domain renewal for indabuildingapp.com (already owned; verify expiry).

## Sources verified 2026-12-21 (new additions)
- Lewiston CareerCenter / Maine JobLink: https://www.myworksourcemaine.gov/locations/lewiston-careercenter
- Lewiston Adult Education (HiSET, (207) 795-4141): https://www1.maine.gov/doe/learning/adulted/providers
- SCORE Maine / SBDC / SBA Maine: https://legacy.sba.gov/local-assistance/district?district=65 ·
  https://www.maine.gov/decd/business-development/resource-compass/connections
- VOA Northern New England reentry: https://www.voanne.org/locations/maine-coastal-regional-reentry-center/
- SAMHSA helplines / Crisis Text Line: https://www.samhsa.gov/find-help/helplines
- NASA STEM: https://www.nasa.gov/learning-resources/navigate-nasa-learning-resources/
- Tree Street Youth: https://treestreetyouth.org/ · Boys & Girls Clubs: https://www.bgcmaine.org/
- Free AI learning cost check: Microsoft Learn/Grow with Google workshops free; Google AI Essentials
  paid after trial — label honestly. https://evolvv.io/insights/where-to-learn-ai-for-free
Items marked "verify" must be phone-checked before publishing. Existing 11 directory entries were
verified 2026-12-21 earlier and are carried over unchanged.
