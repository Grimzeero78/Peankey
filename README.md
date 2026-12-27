# Peankey — Houses & Land for Sale worldwide

A mobile-first PWA where **anyone, anywhere** can find or list **houses,
apartments — and land for sale** — in any city on Earth. Same proven engine as
the Kenya platform, opened to the world:

- **Houses AND land** — post a rental house or a plot of land for sale. Land
  listings carry type, size (acres/hectares), ownership documents (title deed…),
  road access, water and electricity on site, fenced or not.
- **Country-targeted Boosts** — a month on top, only for people browsing the
  boosted listing's own country. Kenya boosts cost KES 200 by M-Pesa (admin
  confirms the payment); everywhere else they are free.
- **Search is never limited** — filter All / Houses / Land, any city, area or
  landmark worldwide (built-in world gazetteer + worldwide OpenStreetMap
  geocoding).
- **World map** — full-planet tiles; every listing is a price chip you can fly to.
- Local-currency pricing, international phone numbers (E.164), country +
  region/county + city on every listing.
- **No payments on-platform** — rent, deposits and land payments stay
  face-to-face. WhatsApp-first contact, landlord verification, in-app chat
  with read receipts.

## Stack
- Static frontend (`public/`) — vanilla JS PWA, Leaflet maps, no framework.
- Backend: Cloudflare Pages Functions (`functions/api/[[route]].js`) — one catch-all API.
- Database: Cloudflare D1 (binding `DB`). Auto-schema on first request
  (SCHEMA_VER 9). No seed data — the platform launches empty and real users
  fill it. `schema.sql` is the reference copy of the same schema.

## Land listings — how they work
The `listings` table gains `kind` ('house' | 'land'), `landSize` (free text),
`landDocs` (ownership paper). A land listing reuses `ptype` for the land type
(Plot / Residential / Farm / Commercial / Ranch), stores the asking price in
`rent`, forces `period` = 'One-off (sale)' and units to 1 — so "TAKEN" reads
as **Sold**. The create wizard reshapes itself: 8 steps for a house, 6 for
land (basics, location, pricing, land details, contact, photos). Cards,
detail pages, chats, the map and My Listings all render land properly
(LAND badge, size chip, For sale / Sold).

## Roles
- **Renter** — finds houses and land, chats, favourites.
- **Landlord** — posts houses/apartments to rent (verification → 5 listings).
- **Land seller** — posts land for sale. Same powers as a landlord, land-first identity
  (the register form and profile both show "Land seller"; a seller can also post a house).
- **Admin** — created once at `/#/setup` (link appears on the login card while no admin exists).

## Testing
`node scripts/whitehat_test.mjs` — 93-check white-hat suite (SQLi, XSS, IDOR, role guards
incl. the SELLER role, land listing validation, boost country targeting, rate limits,
payload caps, sessions, suspension). Run against a fresh `npx wrangler pages dev public --d1 DB`.
Latest evidence: `scripts/evidence-latest.txt` (93/93 PASS).

## Deploy (fresh account)
1. `npx wrangler d1 create peankey-db` → paste the id into `wrangler.toml`
   (or create the database + bind it as `DB` in the Pages dashboard).
2. `npx wrangler pages deploy --project-name=peankey --commit-dirty=true`
   (or push to GitHub and connect the repo in the dashboard).
3. First visit to `/#/setup` creates the admin account. Done. The schema
   builds itself on the first API hit.
