# Mello's Art Floor

Built locally Dec 22, 2026 — **NOT deployed to Netlify**, no credits used.
Charles: Mello is an artist; a floor leaking with art, a section hers to operate out of with her friends.

## What it is (`#mello-art-floor`, menu + hero button)
- Photoreal hero: young artists painting together, gallery walls, hands on canvases, city sunset — no identifiable child face closeup (`public/media/mello-art.jpg`, 371KB)
- Dedication: **"For Mello — Rise Floor by Floor."**
- Studio rooms (honest invite placeholders): Mello's Studio, Friends' Table, Gallery Wall, Supply Closet — invite-only, parent-approved, moderated
- **Drawing Table:** working canvas, 9 colors, brush size, mouse + touch, title your piece, hang on gallery wall (localStorage, max 12), Save PNG to device, fresh page
- **Gallery Wall:** pieces saved on-device only, removable, grown-up approval before anything public
- **Art Challenges:** Paint Your City, Leaking With Art, Draw Your Building, Friend Portrait Swap, Legacy Piece — mark done, saved locally
- **Sell Your Art:** honest coming-soon, guardian approval + guardian-run payments only, no buyer contact with a young artist
- **Safe Studio Rules:** parent-approved invites only, no strangers/open chat, no public posting of minors' work without grown-up approval, moderation, art stays on device

## Privacy
No personal/family circumstances in app copy. Name + dedication only, per Charles's direction.

## Verified
- Vite build OK: MelloArtFloor lazy chunk 7.21 kB (gzip 2.87), main 540.05 kB
- SSR render 5,082 chars: hero, dedication, Drawing Table, Gallery Wall, Challenges, Safe Rules, guardian copy
- 8/8 building Stripe links intact; Supabase project ref present in bundle; hero + sitemap + robots in dist
- Zip `indabuildingapp-mello.zip` also carries MC realism, Legacy Rooms, XP Ladder, Tenant Doors, sitemap/robots

## Next needs Charles
Deploy decision (one deploy carries the whole local stack). Later: real friend invites + moderation backend, guardian-approved print/commission flow, Mello's own artwork on the wall when she chooses to share it.
