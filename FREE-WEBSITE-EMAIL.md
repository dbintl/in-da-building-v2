# Free Website + Business Email — $0 Routes for Charles / In Da Building
Research only, 2026-12-22. No signup/purchase. Charles cannot afford $13/yr domain.

## Bottom line — best $0 path
**Northwest Registered Agent free first domain + Zoho Mail Forever Free + current Netlify app (or Cloudflare Pages mirror).**

1. **Northwest free domain:** Official page says first domain free up to $25 value, renewals free as long as domain stays with Northwest, no LLC required first ("secure your domain" before LLC), WHOIS privacy free. `indabuildingapp.com` was available $13/yr at WordPress, so it should fall under $25 cap at Northwest — verify in cart, total must read **$0.00**, decline all upsells (LLC, registered agent $125/yr renewal, email, website, phone).
   - Source: https://www.northwestregisteredagent.com/domains
   - Caveats from Dec 2026 reports (verify at checkout): card may be requested for identity check (stated not charged), email/phone verification within ~3 days or domain reclaimed, 60-day transfer lock, free renewal ends if transfer out. Charles enters card/identity himself; stop if total ≠ $0 or any paid plan attached.
   - This is a **real .com he controls** with DNS/nameserver editing — only free route with full Microsoft credibility: registrar invoice/ownership record, purchase+expiry dates, website domain = email domain.
   - WHOIS privacy hides personal info (good) but may trigger Microsoft invoice request — keep Northwest invoice/account screenshot showing name/domain/dates ready. Do not publish home address.
2. **Zoho Mail Forever Free:** `charles@indabuildingapp.com`, $0, ≤5 users, 5GB, 1 domain, web/mobile only, no IMAP. Needs DNS TXT verification + MX/SPF/DKIM/DMARC — doable at Northwest DNS or delegate nameservers to Cloudflare free DNS.
3. **Website:** Keep current Netlify app, add custom domain indabuildingapp.com + www (free SSL). No new Wegic site needed — current app already Wegic-feel (see below). Optional Cloudflare Pages mirror later to escape Netlify credits.
4. **Microsoft verification:** primary contact charles@indabuildingapp.com, website https://indabuildingapp.com, legal name Charles Jose Mitchell exact-match, D-U-N-S free or official docs, domain invoice if asked. Typically 3–5 business days.

If Northwest checkout demands payment/paid plan: **stop, do not pay.** Fallback = eu.org application (slow, weak credibility) while keeping Netlify site; do not submit Microsoft verification on a free subdomain if avoidable — appeals limited (3/type).

## Free domain/subdomain options compared
| Option | Example | DNS MX/TXT for Zoho | Eligibility / approval | Commercial? | Microsoft credibility | Verdict |
|---|---|---|---|---|---|---|
| **Northwest free first domain** | indabuildingapp.com | Yes, full DNS/NS | Instant if cart $0; identity verify ~3 days; card check possible | Yes, business domain | **High** — real registrar domain, invoice/expiry | **Recommended** |
| eu.org | indabuilding.eu.org | Yes, delegate own NS (Cloudflare/deSEC/HE free DNS) | Manual volunteer review, days–weeks–months, no guarantee; contact form warns Gmail may not receive validation | Small commercial accepted only "very last resort"; mainly individuals/nonprofits | Low–medium: no purchase invoice/expiry, parent not his, abuse reputation, spam filters distrust | Fallback only, apply parallel if Northwest fails |
| is-a.dev | indabuilding.is-a.dev | MX/TXT/CNAME yes via GitHub PR JSON; NS only approved +30 days held | PR review hours–3 days, volunteers | **No — terms prohibit commercial/for-profit; root must be software-dev non-commercial** | Low; also ToS violation for memberships/Stripe | **Do not use** |
| js.org | indabuilding.js.org | **CNAME only, no MX/TXT** | PR, ~24h | No — JS ecosystem only, no portfolios/commercial | None for email | **Cannot do email** |
| InfinityFree subdomain | indabuilding.rf.gd / .great-site.net etc | **No MX/SPF on new free subdomains** (forum staff confirmed); MX only custom domains | Instant | Hosting ok, email no | None | Website only, not email |
| Neocities | indabuilding.neocities.org | No DNS control; custom domain $5/mo Supporter | Instant | Static personal | None | Website mirror only |
| GitHub Pages | dbintl.github.io/... | No MX; custom domain CNAME if own domain | Instant, public repo free | **Not allowed online business/ecommerce** per GitHub | None; current mirror already stale/truncated key | Emergency mirror only |
| Netlify subdomain | indabuildingapp.netlify.app | No MX possible, not his domain | Already live | Yes | Website yes, email impossible | Keep site, add real domain |
| Cloudflare Pages | indabuilding.pages.dev | No MX on pages.dev; custom domain yes | Instant, no card | Yes | Website strong, email needs own domain | Best free host upgrade/mirror |
| DigitalPlat (.dpdns.org/.qzz.io/.us.kg) | indabuilding.dpdns.org | Yes, own NS, Cloudflare-compatible some suffixes | Dashboard review, 1 slot, some suffix KYC $2–3 | Project/individual rules, unclear commercial | Low, new/abuse-prone namespace | Not for Microsoft |
| .pp.ua (NIC.UA) | indabuilding.pp.ua | Yes, own NS, real zone | Free register/renew, card identity + phone/Telegram activation 5 days, public WHOIS no privacy | Restrictions resale/parking/ads | Low–medium, Ukrainian zone, public personal data | Avoid — privacy |
| Vercel Hobby | *.vercel.app | No MX | Blocked passkey 2FA for Charles anyway | **Non-commercial only** | None | Out |

Sources: eu.org policy https://nic.eu.org/policy.html ; is-a.dev terms https://is-a.dev/terms + docs https://docs.is-a.dev/domain-structure/ ; js.org https://github.com/js-org/js.org/blob/master/README.md ; InfinityFree forum MX denial; Neocities free 1GB/200GB custom domain paid; Cloudflare Pages free unlimited static, 500 builds/mo, 100 custom domains; GitHub Pages/Vercel commercial bans; Zoho https://www.zoho.com/mail/help/adminconsole/add-domains.html

## Free website hosts — Wegic feel
Current app **already is the Wegic-feel site**: README "V2 Wegic-inspired redesign", original code recreating Wegic look (dark cyber skyscraper, near-black, white headlines, amber/gold, per-floor neon, INTAKE header), plus brand logo/rooftop, memorials, Outside Pittsburgh, mega layer, audio — far beyond a Wegic landing page. **Do not rebuild a separate Wegic site**; it would split traffic, Stripe, Supabase, SEO, and Microsoft website proof. If Charles wants fresher landing, restyle hero/landing inside current app and deploy once (batch, protect credits).

| Host | Free | Commercial | Custom domain | Fit |
|---|---|---|---|---|
| Netlify (current) | 300 credits/mo, 15/production deploy, 57 left reset Jan 5 | Yes | Yes free SSL | Stay; batch deploys |
| Cloudflare Pages | Unlimited static requests/bandwidth, 500 builds/mo, 20k files, 25MiB/file | Yes | Yes, 100/project | Best mirror/future primary, no credit anxiety; apex needs Cloudflare NS |
| GitHub Pages | 1GB, 100GB soft | **No business** | Yes | Mirror only, fix truncated Supabase key if used |
| Neocities | 1GB, 200GB/mo, ad-free | Personal static | $5/mo | Cute mirror, file-type limits, no app backend |
| InfinityFree | 5GB, PHP/MySQL, 50k hits/day, no ads | Yes-ish | Yes if own domain | WordPress possible but slower, forum support, hit cap, no email — downgrade from Netlify |
| Vercel | Hobby non-commercial, blocked 2FA | No | Yes | Out |

## Exact $0 sequence (Charles approves each gate)
1. Northwest domains search indabuildingapp.com → cart total $0.00, first domain free ≤$25, no LLC/agent/email/website add-ons. Charles creates account, enters identity/card himself if asked, verifies email/phone same day. Screenshot invoice + expiry.
2. DNS: either Northwest DNS records or nameservers → Cloudflare free (better DNS + Pages option). Add Zoho TXT verify, MX mx/mx2/mx3.zoho.com, SPF, DKIM, DMARC p=none. Test send/receive.
3. Zoho Mail Forever Free signup, org In Da Building, mailbox charles@ (individual, not info@), Charles sets password himself.
4. Netlify add indabuildingapp.com + www, DNS A/CNAME per Netlify, verify HTTPS + render on phone before updating Stripe/Supabase/social URLs.
5. Free D-U-N-S application parallel (sole proprietor Charles Jose Mitchell dba In Da Building, exact match).
6. Microsoft Partner Center verification with charles@ + https://indabuildingapp.com + DUNS/docs + domain invoice ready.
7. Keep domain at Northwest to keep renewals free; calendar verify identity/renewal notices; never transfer out without budgeting renewal.

## Risks
- Northwest free offer can change; card/identity friction; upsell traps ($125/yr agent). Mitigation: $0 cart screenshot, decline all, cancel nothing needed if never enrolled.
- WHOIS privacy vs Microsoft proof: invoice solves.
- Zoho free: no IMAP, 5 users, US data center eligibility confirm at signup.
- Free subdomains: termination anytime, non-commercial terms, no invoice/expiry, deliverability distrust — weak for Microsoft, grants, tenants, Stripe trust.
- Netlify credits: batch deploys; Cloudflare Pages mirror de-risks.
- Legal name: sole proprietor, no LLC claim unless formed; benefits counseling before income (private context, not external).
