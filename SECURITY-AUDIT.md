# Peankey (Global) — White-Hat Security Audit & Capacity Report

**Date:** 27 Dec 2026 (land edition + live D1 edition) · **Scope:** full API (`functions/api/[[route]].js`), client JS, headers, auth flows
**Method:** manual code review + automated attack suite (`scripts/whitehat_test.mjs`, 93 assertions) against a local instance of the land build, plus a **live production run** (`scripts` in the workspace root, 66/66 assertions) against `peankey.pages.dev` with the real D1 database attached.

**Result: 93 / 93 local PASSED · 66 / 66 live PASSED.** All attempted attacks were blocked or rendered harmless.

## Live D1 edition additions (27 Dec 2026, production)

- **D1 binding wired via `wrangler.toml`** (`database_id` pasted from the dashboard) — the dashboard "Add binding" button is disabled for config-managed Pages projects, so the binding ships in the repo config and is applied on every `wrangler pages deploy`. Schema v10 auto-built on the first API hit.
- **Free-plan model changed (owner decision)**: posting is **uncapped** (was 2 listings / 5 verified); the free "2" is now a **boost allowance** — every user gets 2 free boosts (marked `boosts.free = 1`), even on Kenya listings; after that Kenya boosts cost KES 200 via the paybill/admin-confirm flow (abroad stays free). A light anti-spam guard (10 posts/hour/user) replaced the plan cap.
- **Live white-hat results (66/66)**: no posting cap regression; free-boost allowance counts exactly (2 marked free, `freeLeft` correct, Uganda boosts don't consume it); M-Pesa code replay blocked; hidden listings can't be boosted; SQLi (login/search/bearer token) inert; XSS payload stored as data and round-trips (frontend escapes); SVG/URL photos rejected; IDOR blocked across listings/chats/settings; tokens die on logout; settings GET leaks only paybill keys; register rate limit returns 429.
- **Live UI/usability results**: register shows all 3 roles (Renter / Landlord / Land seller); first-opening country grid renders as wrapped popular-countries chips + searchable globe picker (no overflow, filter works); the create wizard asks house-or-land first and reshapes (8 house steps vs 6 land steps with land-only fields); the boost page shows the free card while allowance remains, then the KES 200 paybill steps; publish → detail → boost → My listings all verified in a real browser.

## Land edition additions (27 Dec 2026)

- **LAND SELLER role** (`SELLER`): registration only accepts `SEEKER | LANDLORD | SELLER` — a `role: "ADMIN"` (or object) in `/api/register` is silently demoted to `SEEKER`. Sellers share the landlord permission surface (post/edit/boost/verify) and nothing more: admin endpoints stay 403. Suspended sellers cannot post land; reinstatement restores posting.
- **Land listing hardening**: `kind` is whitelisted to `house | land` before it ever reaches the DB (anything else becomes `house`); `landSize` capped at 40 chars, `landDocs` at 60; land without a size is rejected; `units` forced to 1 and `period` to `One-off (sale)` so no house-only surface can render junk on a land listing. IDOR on land listings (edit/toggle/boost/hide/delete by another poster) all 404.
- **Boost targeting on land**: Kenya land boosts follow the same M-Pesa pending-approval flow; boosts stay inside the boosted listing's country.
- **Upload filter unchanged**: evil photo entries (`data:text/html`, raw SVG, `javascript:`) are silently dropped and the 3-valid-photo minimum applies to what REMAINS, so an evil+2 payload cannot publish.

## 0. Launch integrity — real platform, zero demo data

- The demo landlord account (`demo`) and all 14 seeded sample listings + 16 placeholder photos were **deleted from the production D1 database** and the seed block was **removed from `schema.sql`** — the platform now ships empty and only real users can create data.
- The only account on the live database is the real admin (`bridgetisaacadd`).
- CSP no longer allows any third-party photo host (`picsum.photos` origins removed from `_headers`); every image on the platform is user-uploaded and served from `'self'`/data URLs only.

## 1. Findings fixed during the PeankeyKE audit (inherited by this build)

| # | Severity | Finding | Fix |
|---|----------|---------|-----|
| 1 | High | `/api/me` (GET) answered `200 ok` for **forged/expired tokens** and for **suspended** accounts | Now `401` without a valid session, `403` for suspended accounts |
| 2 | Medium | Fresh installs lacked chat `edited`/`deleted`/`hiddenFor` columns — message edit/delete crashed with 500 | Columns are part of the base schema |
| 3 | Low | `POST /api/setup` had no rate limit before the admin was claimed | Rate limited to 5 attempts/hour/IP, permanently locked after the first claim via a unique-row race guard |
| 4 | Low | `POST /api/listings/:id/boost` had no rate limit | Rate limited to 5/hour/user |
| 5 | Low | No request-body size cap | All requests > 16 MB rejected with `413` |

## 2. Global edition — new surfaces audited on 7 Nov 2026

- **`GET /api/geo`** (visitor country for the Peankey <CC> wordmark): returns `request.cf.country` only — no user input, no DB, no storage. No injection or enumeration surface. ✔ tested
- **Country field on listings** (`country` required at create, filterable in browse): fully parameterised; SQLi through `country=` tested and harmless. ✔
- **Free instant boost** (no payments): owner-only, one active boost per listing, 5/hour/user rate limit, 7-day window. **Country targeting verified in both directions** — a boost jumps the queue only for renters browsing the boosted listing's own country or town; it never leaks into other countries' feeds. ✔ 8 assertions
- **International phone validation** (`^\+[1-9]\d{6,14}$`): local-only formats (e.g. `07…`) are rejected; numbers normalise to digits-only for WhatsApp links. ✔
- **Hint ≠ password** enforced at registration and at setup. ✔
- No payment processing exists anywhere in the global codebase — boosts are free, the platform never handles money (all UI surfaces repeat the "view first, never send money before viewing" rule as anti-scam education).

## 3. Attacks tested and blocked (automated suite, 82 assertions)

**Authentication & sessions**
- Brute-force login: locked after 15/min/IP and 8/min/username (`429`) ✔
- Registration flood: locked after 8/hour/IP ✔ · setup hammering: locked after 5/hour/IP ✔
- Constant-time hash compare; generic "Wrong username or password" (no user enumeration)
- Passwords: PBKDF2-SHA-256, 100 000 iterations, per-user 128-bit salt
- Sessions: 40-char CSPRNG tokens, 30-day expiry, server-side revocation — **token is dead after logout** ✔ · forged tokens rejected ✔ · suspended accounts blocked on every endpoint ✔

**Injection**
- SQL injection via search `q`, `town`, `country`, UNION SELECT, `DROP TABLE`/`DELETE FROM` payloads — all parameterised (`.bind()`), zero string-built SQL values; every table survived ✔
- XSS: `<img onerror>`, `<script>` payloads stored as inert data; every render path escapes via `esc()`; API responses are `application/json` + `X-Content-Type-Options: nosniff` ✔

**Access control (IDOR)**
- Edit / delete / status-toggle / boost of another user's listing → blocked ✔ (admins included)
- Seeker attempting landlord-only actions → `403` ✔
- Opening or editing a stranger's conversation → `404` ✔
- Non-admin hitting admin endpoints → `401/403` ✔
- Deleted messages: text wiped server-side (tombstone), `hiddenFor` respected per viewer ✔

**Abuse prevention**
- Uploads: strict raster-image regex only (`png/jpg/webp/gif`) — **SVG and HTML uploads rejected** ✔
- 3–8 photos enforced; listing photos client-compressed to ≤150 KB, docs ≤260 KB; per-field length caps; 2-listing free cap / 5 verified
- View counter deduped 1 per IP per listing per 6 h; typing pings throttled; message 30/min; conv creation 10/min; browse reads 240/min/IP
- 17 MB body rejected with `413` ✔

**Headers** (`public/_headers`)
- `Content-Security-Policy`: self-only scripts, **zero third-party image hosts**, OSM/geolocation tiles only for the world map
- `X-Frame-Options: DENY`, `frame-ancestors 'none'` (no clickjacking) · `Referrer-Policy: strict-origin-when-cross-origin`
- `Permissions-Policy: geolocation=(self), camera=(), microphone=(), payment=()` — location never leaves the device without consent

**Admin claim safety**
- One-time setup: unique `admin_locked` settings row makes the claim race-proof; second attempt `403`; rate limited ✔

## 3b. Password policy & brute-force defence (7 Nov 2026)

- **Strong passwords enforced on both the client and the server** (the API is the source of truth): minimum 8 characters, at least one UPPERCASE + one lowercase letter, at least one digit, and a blocklist of 30 of the most common passwords with leetspeak normalisation (`p4ssw0rd`, `P@ssword123` are caught).
- Live strength meter on register + setup forms: colour bar (weak / okay / strong) with per-requirement ticks (8+ characters, UPPER & lower, a number 0-9) in every supported language.
- Layered with the existing brute-force controls: login locked at 15/min/IP **and** 8/min/username, registration capped at 12/hour/IP, PBKDF2-SHA-256 with 100,000 iterations per guess, generic "Wrong username or password" (no user enumeration), constant-time comparison.
- Verified by the automated suite: 87/87 assertions pass including 5 new password-policy attacks (short password, no uppercase, no digit, common password, strong accepted).

## 3c. World localisation (7 Nov 2026)

- **195 countries** in the gazetteer — every country's flag, ISO code, **local currency** (₹ India, KSh Kenya, £ UK, ₦ Nigeria…) and most-spoken language.
- **Rent and deposits always display in the listing's own currency** — a house in India shows ₹65,000 to everybody, never USD. The create wizard labels the input with the local symbol as soon as the landlord picks the country.
- **Floors are a free number** (0 = ground, −1 = basement, up to 300) — Mumbai's 25th-floor flats and Dubai high-rises are no longer forced into a 1–10 dropdown; the listing page renders "25th floor".
- **Country-first feed**: the home page and search open on the visitor's own country (Cloudflare edge country → e.g. a renter in Kenya sees Kenyan homes — a flat in India can never appear as "near you"). Worldwide sections are clearly labelled "Newest worldwide".
- **22 languages** covering ≈90% of humanity (English, Kiswahili, Español, Français, Português, العربية, हिन्दी, বাংলা, 中文, Русский, اردو, Bahasa Indonesia, Deutsch, 日本語, 한국어, Tiếng Việt, Türkçe, Italiano, فارسی, Filipino, Polski, Nederlands). First visit auto-opens in the visitor's main language; the globe button switches instantly; Arabic/Urdu/Persian render right-to-left.

## 4. Residual risks (accepted, documented)

- **Password hints** are recoverable via `/api/hint/:username` (rate limited 10/min/IP). By design it lets real users recover accounts; it also reveals whether a username exists. Hints can never be the password (enforced server-side).
- **Rate limiting is per-isolate** (in-memory). Distributed floods are absorbed by Cloudflare's edge; per-isolate windows are a defence-in-depth layer, not the only one.
- **Photos are stored as data URLs in D1** (≤150 KB each, compressed client-side). Safe under the strict MIME + size caps, but at large scale an R2 bucket is the natural next step (see capacity table).

## 5. Capacity — can the account hold the people?

Account `507a35f3…` runs the **Cloudflare Free plan** (no paid subscriptions). Measured headroom:

| Resource | Free-plan limit | Used today | Real-world meaning |
|---|---|---|---|
| D1 storage (all 7 DBs share) | **5 GB** | ~7.3 MB | ≈ **4,000–6,000 photo listings** (≈450 KB photos/listing) + hundreds of thousands of user/message rows |
| D1 rows written | **100,000 / day** | ~0 | ≈ 20,000 new listings/day, or ~100k chat messages/day |
| D1 rows read | **5 million / day** | thousands | ≈ 25,000–50,000 browse/search requests/day |
| Pages Functions invocations | **100,000 / day** | — | ≈ 10,000–15,000 active visitors/day (≈8 API calls per visit) |
| Static asset requests + bandwidth | **Unlimited** | — | Photos/pages serve at the edge with no cap, no cost |
| D1 databases | 10 per account | 7 | 3 slots free |

**Verdict:** the free plan comfortably carries the launch phase — thousands of registered users, a few thousand live listings, ~10k daily visitors — with every security control active. The first ceiling you will feel at scale is API invocations (100k/day).

**The day you outgrow it — $5/month Workers Paid:**
- Functions: 100k/day → **10 million/month** (≈ 100×)
- D1: 5M reads/day → **25 billion rows read/month**, 50M writes/month
- Photos move from D1 data URLs to **R2 storage (10 GB free tier, zero egress fees)** — a small code change in `functions/api/[[route]].js` upload paths, everything else stays.

## 6. How to re-run the audit

```bash
cd Peankey && npm install
npx wrangler pages dev public --d1 DB=peankey-local --persist-to .wrangler/state --port 8794 &
node scripts/whitehat_test.mjs   # 87 assertions, expects 87 passed / 0 failed
```

## 7. Live D1 edition #2 — white-screen root cause + posting-speed pass (27 Dec 2026, production)

**User report: "the code has bugs, it's white blank."** Root cause found and fixed on the live deployment:

### 7.1 White blank page — root cause
The v5 service worker cached every subresource opportunistically (`cache.put` on each fetch). On a flaky/mobile connection a **partial (truncated) download was cached and replayed from cache forever** — a 601,549-byte copy of the 766,324-byte `i18n.js` (165,825 bytes missing mid-file) was measured being served to the browser. A truncated script = SyntaxError = `t` never declared → `buildNav()`/`route()` throw `t is not defined` → **#view never paints: the whole app is white blank**. The same mechanism also served stale pre-rebrand files mixed with new ones (`window.t` observed clobbered by a DOM element from an older cached bundle).

### 7.2 Fixes shipped
1. **`sw.js` v6** — the fetch handler now answers ONLY navigation requests (HTML shell, network-first, cached-shell offline). Every JS/CSS/img/API request passes through untouched (browser + Cloudflare edge handle them). A bad or half-downloaded file can never be pinned in a cache and replayed. Full shell precached per-file (one failure can't abort install); cache version bump wipes every poisoned cache on activate — existing visitors self-heal on next visit.
2. **`index.html` self-heal guard** — if `t` is missing after load (any legacy poisoned state), the page unregisters all service workers, deletes every cache and reloads once, automatically.
3. **`i18n.js` split: 766 KB → 70 KB** (−89%) — English + Kiswahili inline (Kenya home market), 19 other languages moved to lazy `/js/lang/<code>.js` packs (25–55 KB each) loaded only when picked via `ensureLang()`; a failed pack falls back to English, never a blank page. First paint is much lighter on mobile data.

### 7.3 Posting made fast (owner request)
- County/region made OPTIONAL for house and land — city + country locate the listing; verified the land wizard advances 1 → 2 → 3 without picking a county. Labelled "optional" (EN/SW).
- Photo minimum **3 → 1** (server POST/PUT + wizard check + EN/SW labels): an owner with one clear photo posts immediately.
- Land flow re-verified end-to-end in the browser on production: 3 steps, no rent-flavoured fields, publish OK, review shows land-only facts.
- Test suite now self-cleans: every listing it creates is deleted at the end (owner rule: no QA clutter on the live site). The ~20 legacy `QA …` rows from earlier runs still need the owner admin (login page → First-run setup → Admin → Listings).

### 7.4 Verification (all on current code, after fixes)
- **Live white-hat suite: 68 passed / 0 failed** (was 66/66 before; photo rule updated + favourites POST fixed in the suite itself + 2 cleanup assertions added).
- **Transaction chain (fresh local D1): 32/32** — free boosts 1–2, paid boost → PENDING → admin sees M-Pesa code → approve → ACTIVE 30 days, duplicate code rejected, decline path, verification queue, reports, chat edit/delete, vacancy status.
- Browser UI: mobile home, kind cards, land wizard (region-optional advance), 1-photo publish, free boost activation ("Boost active for 30 days!"), BOOSTED badge on listing, French language pack lazy-load renders in place, English restored.

### 7.5 Deployment note
The GitHub → Cloudflare Pages build hook stopped firing (last git-triggered deploy 10:29 UTC). Deployments are done via `wrangler pages deploy public --project-name peankey --branch main` until the hook is restored (check the GitHub App connection in Cloudflare dashboard → Pages → peankey → Settings → Build & deployments).

## 8. Land buyer fields + Google Maps pin flow (27 Dec 2026, later)

### 8.1 Changes audited
- Land wizard grew a dedicated "The plot — what buyers ask first" step: Water on site (Piped / Borehole / River / Not yet), Electricity on site (Connected / Transformer nearby / Not yet), Road access (Tarmac / Gravel-murram / Footpath / None), Fenced, Gated estate. The negotiable checkbox on land says **Price is negotiable** (the "Rent is negotiable" wording is house-only now).
- Server: land rows accept land-flavoured water/elec/road; rental values AND the rental schema defaults ('Included in rent', 'Paved / tarmac') are stripped on POST and PUT — verified by suite assertions that a sale row can never carry rental wording.
- `gated` rides inside the security JSON column next to `Fenced` — **no new DB column, no schema migration**.
- Map: bundled Leaflet + vendor files + the Explore map page REMOVED. Wizard pin = paste a Google Maps share link (client parser reads @lat,lng / q= / ll= / !3d!4d; short maps.app.goo.gl links resolve server-side). Listing page = static 9-tile map card (Google tiles, OSM fallback) that opens Google Maps. Bottom nav is 4 tabs (Home / Search / Chats / Profile).
- New endpoint `GET /api/geo/gmresolve?url=`: SSRF guard (Google share/map hosts ONLY — evil.example.com rejected, verified live), rate limit 30/h/IP, graceful "No pin found" error for pin-less links, redirect target host re-validated after following.
- CSP img-src gained https://tile.openstreetmap.org (fallback tiles); sw.js CACHE bumped to v7 (old caches wiped on activate). `bare /geo` path check fixed so /geo/gmresolve is reachable.

### 8.2 Verification
- **White-hat suite (fresh local D1): 84 passed / 0 failed** — updated to the current product rules (FastLion7 password policy, international-format phone with local 07… REJECTED, min-1 photos with evil images FILTERED (svg/html never stored — checked via detail fetch), country-targeted boosts with the free-quota burn (2 free instant) then the 3rd Kenya boost goes PENDING → admin approve, UK-feed leak check with a newer London listing, legacy town-bt fallback, XSS/SQLi/IDOR/chat/rate-limit/session/suspension suites unchanged and green).
- **Transaction chain (fresh local D1): 33/33** — land keeps water/elec/road/fence/gate, no rental junk anywhere, sale essentials intact, boost/verify/report/chat/vacancy chains green.
- **Live suite: 68/68 core + cleanup** — 18 legacy QA listings from earlier suite runs deleted via owner login (suite password Fastrun7), sweep confirms **0 QA rows left; only the 2 real listings remain**.
- **Live endpoint probes**: gmresolve long @link → {lat:-1.2920659,lng:36.8219462}; evil host → "Only Google Maps links can be resolved"; pin-less link → friendly "No pin found"; bare /geo unaffected.
- **Browser e2e on production (390px)**: register land seller → 4-step land wizard (Land & where → The plot → Price & papers → Photos) → pasted `maps.google.com/@-1.3528,36.9328` pin parsed instantly ("Spot pinned", 9 tiles + red pin rendered, card links to Google Maps deep link) → review rows show Water/Electricity/Road/Fenced/Gated + "Price is negotiable" → published → detail page shows LAND badge, one-off price, static map card (9/9 tiles loaded, no CSP blocks), "The plot" section with all answers, no console errors.

### 8.3 Notes
- GitHub Dependabot reports 18 vulnerabilities on the repo — all in devDependencies (wrangler toolchain), none shipped to the site (Peankey's runtime bundle has zero npm dependencies).
- The 2 remaining live listings are the user's own test listing(s) — untouched by design.

## 9 — UX round 3 (2026-12-28): money commas, "Other — type it" county, Google Maps how-to, Town/location, near-you-first home

### 9.1 What shipped (commit c7d85a5 + brand fix)
- **Money inputs group with commas while typing** (rent, land asking price, deposit, utility costs): text input + numeric keypad, digits regroup live (`1500000` → `1,500,000`), L keeps raw digits — backend value unchanged. Land price cap raised 10,000,000 → 2,000,000,000 (old clamp silently repriced expensive plots); house rent still capped at 10M (both asserted in suite).
- **County select: "Other — type it"** — picking it reveals a free-text box whose value IS the region (edit flow re-selects Other for previously typed names). `region=Nanyuki` search matches region OR town; q search finds the town too (suite-asserted). Nanyuki + 16 more Kenyan market towns added to the gazetteer (town autocomplete, GPS nearest-town, town near-you feed).
- **Google Maps how-to**: 4-step numbered guide ("Open the app → press & hold the spot → Share → Copy link → paste here") rendered directly in the pin block, EN + SW.
- **"City" label removed** → "Town / location" (placeholder now e.g. Nanyuki, Nakuru, London); backend error wording updated.
- **Home feed order: near-you FIRST, then your country**, then boosted, then newest worldwide. Near-you = GPS 7 km radius, falling back to the renter's town feed (dedicated server query, region OR town match), else the share-location invite. Feed country now follows the same tune as the hero chips (hand pick > profile > GPS > edge).
- **Brand bug fix**: the edge-country suffix painted straight after the wordmark — visitors read "PEANKEYHK"/"PEANKEYKE" as one broken brand. Suffix removed from splash, topbars and auth cards (state.cc retained for near-you/language tuning only).

### 9.2 Verification
- White-hat suite on fresh local D1: **103/103 PASS** (7 new assertions: 25M land price stored verbatim, typed region stored + searchable via region= and q=, house cap 10M intact, town error wording, free-boost-quota land boost flow 1→2→pending, min-1 photo evil-drop semantics). 4 stale expectations in the committed suite (min-3 photo era + pre-free-boost era) modernised to current product truth.
- **Deliberately did NOT run the row-creating live suite on prod this round** (owner asked for test users to be removed; the live suite self-deletes listings but leaves throwaway accounts). Prod-specific surface verified read-only: setup closed (admin claimed), geo, settings/paybill, listing detail, v9 SW, new JS grep-verified live.
- Browser smoke on prod: home sections near-you→country→boosted→newest, 48 Kenya county chips paint instantly (no spinner), detail page Google Maps card + "Open in Google Maps", search region chips, brand "PEANKEY" clean; no console errors. Full land wizard e2e (typed Nanyuki region, comma price, GM link pin, publish, detail) exercised on local dev, no console errors.
- Dependabot: 18 vulns — devDependencies only (unchanged from last audit).

## 10 — UX round 4 (2026-12-28): "copy the URL" always works + Search Console meta tag

### 10.1 User report
The Google Maps paste step rejected links with "That link has no pin in it…" ("no location is pinned"). The only flow that worked for the owner was copying the URL straight from Google Maps — often a place URL with NO coordinates inside (nothing was press-and-held, so no pin was dropped).

### 10.2 Fix (owner's rule: copying the link must ALWAYS work)
- **Any https Google Maps link is accepted** (`isGmUrl`: google.com / maps.google.com / goo.gl hosts). Coordinates-first as before: `@lat,lng`, `!3d!4d`, `q=` params, server-side gmresolve for short share links. When NO coordinates can be read, the link is saved as-is in the NEW `listings.mapUrl` column and the wizard shows "Link saved — buyers will see a View on Google Maps button" — never an error.
- **Detail page**: with coords → static map card (unchanged); WITHOUT coords but with mapUrl → dashed "Open in Google Maps" card (click-through to the pasted link); neither → old "not pinned yet" hint. Wizard preview mirrors both states.
- **Guide reworded (EN+SW)**: step 2 is now "search the place name OR press & hold to drop a pin", step 3 "copy the link — Share → Copy link, or just copy the link at the top". The plain copy-URL path is first-class, not a failure.
- **Server (schema v10 → v11)**: `mapUrl TEXT NOT NULL DEFAULT ''` via the proven ALTER migration (runs on first API hit). Only https links on Google hosts are ever stored (javascript:/evil.example.com stripped server-side — XSS door closed); cap 400 chars. CARD_COLS + detail `SELECT l.*` carry it to cards and detail.
- **Search Console**: `<meta name="google-site-verification" content="itMaFFW…">` filled into public/index.html (empty placeholder shipped in round 3).
- sw CACHE v9 → v10 (installed PWAs pull the new JS).

### 10.3 Verification
- White-hat suite on fresh local D1: **103/103 PASS**. Transaction chain: **33/33 PASS**. New mapUrl probe suite: **14/14 PASS** (plain place URL stored verbatim, lat/lng stay null, public card carries mapUrl, coords listing keeps pin, evil-domain stripped to '', javascript: stripped on PUT, probe rows self-deleted).
- node --check on all six touched files. gmresolve untouched (SSRF guard intact — it only ever fetches Google hosts).
- Prod verified read-only after deploy (owner's no-test-users rule): meta tag in served HTML, gm_saved/isGmUrl/mapUrl grep in served JS, v10 SW, schema migration implicitly verified by posting-free API checks.

### 10.4 Browser e2e (local dev, 390px, full land wizard)
- Register land seller → wizard step 1 → pasted a PLAIN copied Google Maps place URL (`/maps/place/Nanyuki,+Kenya`, zero coordinates) → **"Link saved — buyers will see a View on Google Maps button on your listing"** + dashed open-card preview; a non-Google link (bing) still gets the honest refusal toast; typed county (Other → Laikipia) intact; rent `1500000` renders as **1,500,000** live; photo → publish → detail page shows the dashed "Open in Google Maps" card with href = the pasted link; **zero console errors**; e2e listing self-deleted (no test rows). Screenshots: gm-e2e-link-saved.png / gm-e2e-detail.png.
- Prod read-only smoke: home renders (PEANKEY brand), listing 66 detail shows the coordinates map card, meta verification tag in served DOM — 0 console errors.

## 11 — Post-cutoff full check battery (2026-12-28, later run)

Context: the previous session was cut off after the round-4 commit; the owner asked to "run the checks". All suites re-run from scratch against the deployed build (no code changes needed — the commit was already live).

- **Deploy state**: local HEAD = origin/main = `c8076a7`; production serves the round-4 build (meta tag in served HTML, sw v10, `mapUrl` flow present in served views-create.js).
- **Live regression on production** (`peankey-live-test.mjs`): **69/69 PASS**, suite self-cleaned its 5 listings (0 QA rows left; the 3 remaining live rows — dubs / depo / cjown — are the owner's own posts and were left untouched).
- **White-hat on fresh local D1** (repo suite, port 8799): **103/103 PASS**. Transaction chain (fresh D1, port 8794): **33/33 PASS**. mapUrl probe: **14/14 PASS**.
- **Browser e2e re-run (local dev, 390px, land wizard)**: seller registered → step 1 pasted a coords place URL → parsed to a real pin (lat/lng stored, map card + Directions on detail); edit flow → pasted a NO-coords link (`maps.google.com/?q=Nanyuki+Kenya`) → "Link saved" → **stored verbatim in mapUrl**, coords correctly cleared; plot answers (water/elec/road + fenced/gated) saved and rendered on the detail page; price commas live (2500000 → 2,500,000); publish + edit-save verified via server log (POST/PUT 200); e2e listing deleted afterwards.
- **Browser smoke on production**: Kenya home = 48 county chips instant (no spinner), nearby→country→boosted→newest sections, real listing detail renders with chat/call CTAs, **0 console errors**, 0 page errors.
- **Known limitation (not a bug)**: the live suite leaves its throwaway accounts behind (no self-delete endpoint exists; deletion is admin-only). They own no listings and are invisible to visitors; purging them needs one pass of the owner admin's Users tab.
- Note for future runs: run the three local suites against SEPARATE fresh dev servers (one suite exhausts the register rate limit for the next on the same instance).

## 12 — UX round 5 (2026-12-28): the county is never asked (byd.com-style auto-location)

### 12.1 User ask
byd.com redirects you to /ke — "it knows directly your location". Same idea for the listing form: BOTH wizards must stop asking for the county entirely (leave Town/location, the thing the user actually sees next to the map pin). The app should derive the county itself from the town name or the pinned coordinates — "if user puts location as Nanyuki or the coordinates in Nanyuki the app should know Nanyuki is in Laikipia county, so if user clicks Laikipia it should get them the listings".

### 12.2 What shipped (commit 31b4cb6, sw v11)
- **Both wizards (house + land)**: the county/region select + "Other — type it" box REMOVED. Step 1 is now Country → Town/location (+ optional map pin). Nothing else moved.
- **Live county hint** under the Town field (EN+SW): typing "Nanyuki" paints "Nanyuki is in Laikipia county — buyers tapping Laikipia will see it"; a map pin paints "This pin is in {c} county…"; an unrecognized town paints "Buyers will find this by searching \"{t}\"". Updates as you type and when a pin/link lands.
- **world.js**: `KE_TOWN_COUNTY` — ~95 Kenyan towns → counties (spellings match REGIONS['Kenya'] character-for-character so chip queries hit); `regionForTown()` (exact normalized match, else the town may BE the county name); `regionForPoint()` (nearest gazetteer town of the SAME country within 50 km → its county); +45 county-seat entries added to CITIES so pins anywhere in Kenya resolve (Nyahururu lng corrected).
- **publish()**: region = pin inference first, else town inference, else whatever the listing already carried (edit flow).
- **Server (functions/api/[[route]].js)**: `KE_TOWN_REGION` mirror map + inference inside `listingCols()` so the guarantee holds for ANY client: POST with no/empty region + Kenyan town → county derived; PUT without a region key re-infers only when the town itself changed; an EXPLICIT region from the client always wins (mobile app / older builds unaffected). No schema change (region column already exists, SCHEMA_VER stays 11).
- **Detail page**: county line ("Laikipia county") above the map card when a region exists.

### 12.3 Verification
- White-hat suite on fresh local D1: **108/108** (4b rewritten to the new truth: Nanyuki-without-region → Laikipia stored; region=Laikipia chip query finds it; Naivasha → Nakuru; explicit region stored verbatim (app back-compat); unknown town → '' but still findable by town search; house Nakuru → Nakuru auto too). Txn 33/33. mapUrl probe 14/14.
- Browser e2e (local, 390px): land wizard shows NO county select, hint correct for Nanyuki and Naivasha, price commas still live (2,500,000), publish → API row carries region=Laikipia + water/elec/road/fenced/gated; **home chip Laikipia → #/search → the Nanyuki plot found**; detail shows "Laikipia county"; 0 console errors.
- Live production: **69/69** (listing creation with the inference live; suite self-cleaned its 5 rows — no QA clutter). Prod smoke: 48 Kenya county chips instant, Laikipia chip present and opens the region-filtered search, sw v11, Search Console meta tag intact, 0 console errors.
- Note: the three suites now run against SEPARATE fresh dev servers (a suite's register flood trips the next suite's rate limit on a shared instance).
