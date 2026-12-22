# MC Studio — Floor 05 Talent & Media (local build, NOT deployed)

Built 2026-12-22 from Charles's ChatGPT MC Studio concept (see MISSED-DETAILS.md). **Not on Netlify** — Charles said don't put it on Netlify yet. Local zip: `indabuildingapp-mc-studio.zip`, build in `dist-mc/`.

## Live in this build (`#mc-studio`, menu + hero buttons)
- **Mic Check** — optional browser mic permission, live level meter, stop anytime. No recording, no upload.
- **Freestyle Mode** — 30/60/90s timer, rotating prompts (Lewiston/Erie/building themes), XP on finish.
- **Flow Coach** — local heuristics on your bars: bars/words/syllables per bar vs BPM pocket, end-rhyme matches, breath tips. Nothing uploads.
- **Lyric Pad** — localStorage on device, copy bars, send to Coach.
- **Beat Lab** — original WebAudio-generated beats (kick/snare/hats/bass/pluck), 70–120 BPM, A/C/D/G minor. No samples, no copyrighted tracks.
- **Hook Generator** — template hooks from your topic, send to Lyric Pad.
- **Battle Arena** — honest coming-soon: entry $1–$5 / prizes $50–$500 planned, AI judge + leaderboard planned. No fake users, no money taken today.
- **Progress Tracker** — XP (mic 10, freestyle 25, lyrics 20, coach 10, beat 15, hook 15), levels New Voice → Headliner, saved on device.
- Mascot: cartoon dog in hoodie + headphones (inline SVG), dark neon purple/cyan, mobile-first.

## Tiers (honest)
Free $0 = everything above today. Pro $9.99 / Studio $19.99 are planned MC tiers; buttons today join existing Standard ($9.99) / Copper ($19.99) building memberships at the same prices, labeled as such in-app. Separate MC Stripe products can replace links later with Charles's approval.

## Verify
Vite build OK; MCStudio lazy chunk 13.23 kB (gzip 5.15); main 538.20 kB. SSR render 3,572 chars, Mic/Battle/tiers present. 8/8 Stripe links in bundle; Supabase publishable key present (recovered from prior bundle, rebuilt in). Preview: `mc-studio-preview.jpg`.

## Next (needs Charles)
Deploy decision (Netlify credits), real voice recording/transcription (needs backend + consent), battle rules/payouts/judges before any entry money, separate Pro/Studio Stripe products if wanted.

## Realism update 2026-12-22 (local, NOT deployed)
Charles rejected the emoji/cartoon dog mascot. Removed Dog SVG + all emoji icons from MC Studio (tabs, coach, progress, menu/hero buttons now text labels). New photorealistic hero: real MC in recording booth, headphones, condenser mic, purple/cyan neon, no text/logos — `public/media/mc-studio.jpg` (1600×896, 157KB), used as hero photo + tier strip. All features kept. Combined build `dist-mc-legacy/`, zip `indabuildingapp-mc-legacy.zip`, preview `mc-studio-realism-preview.jpg`. Verified: MCStudio chunk 12.34kB, SSR 2,730 chars, 8/8 Stripe, Supabase key present.
