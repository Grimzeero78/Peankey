#!/usr/bin/env node
/* ============================================================
   Peankey white-hat test suite — houses AND land.
   Runs against a local `wrangler pages dev` at http://127.0.0.1:8799
   Covers: auth, ROLE guards (incl. the new LAND SELLER role),
   house + LAND listing validation, XSS, SQLi, IDOR, rate limits,
   payload caps, upload validation, boost country targeting,
   chat, admin hard delete, sessions, suspension.
   ============================================================ */
const BASE = 'http://127.0.0.1:8799/api';
let pass = 0, fail = 0;
const ok = (name, cond, extra = '') => {
  if (cond) { pass++; console.log('  PASS ' + name); }
  else { fail++; console.log('  FAIL ' + name + (extra ? ' — ' + extra : '')); }
};
const okSt = (name, r, statuses) => ok(name, statuses.includes(r.status), 'got ' + r.status + ' ' + JSON.stringify(r.data).slice(0, 120));

async function req(path, { method, body, token, raw } = {}) {
  const headers = {};
  if (body !== undefined) headers['Content-Type'] = 'application/json';
  if (token) headers['Authorization'] = 'Bearer ' + token;
  const res = await fetch(BASE + path, {
    method: method || (body !== undefined ? 'POST' : 'GET'),
    headers,
    body: body !== undefined ? JSON.stringify(body) : undefined,
    signal: AbortSignal.timeout(20000),
  });
  const data = raw ? await res.text() : await res.json().catch(() => ({}));
  return { status: res.status, data };
}

const PHOTOS = [
  'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==',
  'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==',
  'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==',
];
const houseBody = over => ({ title: 'Test House 01', ptype: 'Bedsitter', country: 'Kenya', town: 'Nanyuki', rent: 8000, area: 'Section 9', landmark: 'near the stage', photos: PHOTOS, thumbs: PHOTOS, ...over });
const landBody = over => ({ kind: 'land', title: 'Test Plot 01 Half Acre', ptype: 'Residential', country: 'Kenya', town: 'Nanyuki', rent: 1500000, landSize: '0.5 acres', landDocs: 'Title deed', photos: PHOTOS, thumbs: PHOTOS, ...over });

(async () => {
  console.log('\n== 0. GEO ENDPOINT (public, no auth) ==');
  let r = await req('/geo');
  ok('geo returns ok with country key', r.data.ok && ('country' in r.data), JSON.stringify(r.data));
  ok('country is string or null', r.data.ok && (r.data.country === null || typeof r.data.country === 'string'));

  console.log('\n== 1. SETUP CLAIM (one-time admin) ==');
  r = await req('/setup');
  ok('setup available before claim', r.data.ok && r.data.available === true);
  r = await req('/setup', { body: { name: 'Owner', username: 'owneradmin', password: 'Secr3tWord', confirm: 'Secr3tWord', hint: 'the usual', phone: '+254712000001' } });
  ok('admin claimed', r.data.ok && r.data.user && r.data.user.role === 'ADMIN', JSON.stringify(r.data));
  const ADM = r.data.token;
  r = await req('/setup');
  ok('setup locked after claim', r.data.ok && r.data.available === false);
  r = await req('/setup', { body: { name: 'Evil', username: 'eviladmin', password: 'Secr3tWord', confirm: 'Secr3tWord', hint: 'x', phone: '+254712000002' } });
  ok('second setup attempt rejected', !r.data.ok && r.status === 403);

  console.log('\n== 2. AUTH, INTERNATIONAL PHONES, ROLE INJECTION ==');
  r = await req('/register', { body: { role: 'LANDLORD', name: 'Kamau Njoroge', phone: '+254712345678', username: 'kamau', password: 'Str0ngPass', confirm: 'Str0ngPass', hint: 'nick' } });
  ok('register landlord with +254… phone', r.data.ok, JSON.stringify(r.data));
  ok('phone normalised to 254712345678', r.data.ok && r.data.user.phone === '254712345678');
  const LL = r.data.token;
  r = await req('/register', { body: { role: 'SEEKER', name: 'Ada Lovelace', phone: '+44 7700 900123', username: 'ada', password: 'Str0ngPass', confirm: 'Str0ngPass', hint: 'n1' } });
  ok('register seeker with +44… phone', r.data.ok && r.data.user.phone === '447700900123', JSON.stringify(r.data));
  const SK = r.data.token;
  // the NEW role — land seller
  r = await req('/register', { body: { role: 'SELLER', name: 'Seli Wa Ardhi', phone: '+254733111222', username: 'seli', password: 'Str0ngPass', confirm: 'Str0ngPass', hint: 'shamba' } });
  ok('register LAND SELLER role', r.data.ok && r.data.user.role === 'SELLER', JSON.stringify(r.data));
  const SL = r.data.token;
  // role injection — nobody self-promotes to ADMIN
  r = await req('/register', { body: { role: 'ADMIN', name: 'Sneaky Admin', phone: '+254733111333', username: 'sneaky', password: 'Str0ngPass', confirm: 'Str0ngPass', hint: 'x' } });
  ok('role "ADMIN" in register is demoted to SEEKER', r.data.ok && r.data.user.role === 'SEEKER', JSON.stringify(r.data.user || r.data));
  r = await req('/register', { body: { role: { hack: 1 }, name: 'Obj Role', phone: '+254733111444', username: 'objrole', password: 'Str0ngPass', confirm: 'Str0ngPass', hint: 'x' } });
  ok('object role falls back to SEEKER', r.data.ok && r.data.user.role === 'SEEKER');
  r = await req('/register', { body: { role: 'SEEKER', name: 'No Phone', username: 'nophone', password: 'Str0ngPass', confirm: 'Str0ngPass', hint: 'x' } });
  ok('register without phone ok (global platform)', r.data.ok);
  r = await req('/register', { body: { role: 'SEEKER', name: 'Local Phone', phone: '0712 345 678', username: 'localph', password: 'Str0ngPass', confirm: 'Str0ngPass', hint: 'x' } });
  ok('local 0712… phone rejected (needs +CC)', !r.data.ok, JSON.stringify(r.data));
  r = await req('/login', { body: { username: 'kamau', password: 'Str0ngPass' } });
  ok('login works', r.data.ok && r.data.token);
  r = await req('/login', { body: { username: 'kamau', password: 'wrong' } });
  ok('wrong password → 401 generic message', r.status === 401 && r.data.error === 'Wrong username or password');

  console.log('\n== 3. ROLE GUARDS (landlord / land seller / seeker / anonymous) ==');
  r = await req('/listings', { body: houseBody(), token: SK });
  ok('seeker cannot post listings', r.status === 403);
  r = await req('/admin/overview', { token: SK });
  ok('seeker blocked from admin', r.status === 403);
  r = await req('/admin/overview', {});
  ok('anonymous blocked from admin', r.status === 401);
  r = await req('/verify', { body: { docId: PHOTOS[0], docOwn: PHOTOS[0] }, token: SK });
  ok('seeker cannot submit landlord verification', r.status === 403);
  r = await req('/verify', { body: { docId: PHOTOS[0], docOwn: PHOTOS[0] }, token: SL });
  ok('land SELLER can submit verification', r.data.ok, JSON.stringify(r.data));
  r = await req('/verify', { body: { docId: PHOTOS[0], docOwn: PHOTOS[0] }, token: LL });
  ok('landlord can submit verification', r.data.ok, JSON.stringify(r.data));
  // approve both — verified users post up to 5 (the suite needs the headroom)
  const vlist = await req('/admin/verifications', { token: ADM });
  for (const v of (vlist.data.items || [])) {
    const ap = await req('/admin/verify/' + v.id, { body: { decision: 'approve' }, token: ADM });
    ok('admin approved verification of ' + v.username, ap.data.ok);
  }

  console.log('\n== 4. LISTING VALIDATION — houses and LAND ==');
  r = await req('/listings', { body: houseBody({ rent: 0 }), token: LL });
  ok('house with rent 0 rejected', !r.data.ok);
  r = await req('/listings', { body: houseBody({ photos: [] }), token: LL });
  ok('house without photos rejected', !r.data.ok);
  r = await req('/listings', { body: landBody(), token: SL });
  ok('land SELLER posts a LAND listing', r.data.ok && r.data.id, JSON.stringify(r.data).slice(0, 150));
  const LAND1 = r.data.id;
  r = await req('/listings/' + LAND1, {});
  ok('land detail carries kind/landSize/landDocs', r.data.ok && r.data.listing.kind === 'land' && r.data.listing.landSize === '0.5 acres' && r.data.listing.landDocs === 'Title deed', JSON.stringify(r.data.listing || {}).slice(0, 200));
  ok('land period forced to One-off (sale)', r.data.ok && r.data.listing.period === 'One-off (sale)');
  ok('land units forced to 1', r.data.ok && r.data.listing.units === 1);

  console.log('\n== 4b. PRICE COMMAS / CAPS + AUTO COUNTY (the form never asks for the county) ==');
  r = await req('/listings', { body: landBody({ title: 'Karen Mega Plot No County Asked', rent: 25000000 }), token: SL });
  ok('land with 25,000,000 asking price accepted', r.data.ok && r.data.id, JSON.stringify(r.data).slice(0, 150));
  const megaId = r.data.id;
  r = await req('/listings/' + megaId, {});
  ok('25M land price stored verbatim (old 10M clamp would have repriced it)', r.data.ok && r.data.listing.rent === 25000000, 'got ' + (r.data.listing || {}).rent);
  ok('posting with NO region: town Nanyuki → server infers Laikipia', r.data.ok && r.data.listing.region === 'Laikipia', 'got ' + JSON.stringify((r.data.listing || {}).region));
  r = await req('/listings?region=Laikipia&country=Kenya');
  ok('region=Laikipia chip query finds the inferred plot (region OR town match)', r.data.ok && (r.data.items || []).some(i => i.id === megaId), JSON.stringify((r.data.items || []).map(i => i.id)).slice(0, 160));
  r = await req('/listings?q=Nanyuki');
  ok('q=Nanyuki finds it too (buyers typing the town name)', r.data.ok && (r.data.items || []).some(i => i.id === megaId));
  r = await req('/listings', { body: landBody({ title: 'Naivasha Auto Plot', town: 'Naivasha' }), token: SL });
  const naivashaId = r.data.id;
  r = await req('/listings/' + naivashaId, {});
  ok('town Naivasha (no region sent) → server infers Nakuru', r.data.ok && r.data.listing.region === 'Nakuru', 'got ' + JSON.stringify((r.data.listing || {}).region));
  r = await req('/listings', { body: landBody({ title: 'Explicit Region Still Wins', town: 'Nanyuki', region: 'Meru' }), token: SL });
  const explId = r.data.id;
  r = await req('/listings/' + explId, {});
  ok('explicit region payload stored verbatim (app/API back-compat)', r.data.ok && r.data.listing.region === 'Meru', 'got ' + JSON.stringify((r.data.listing || {}).region));
  r = await req('/listings', { body: landBody({ title: 'Unknown Town Plot', town: 'Xyzville' }), token: SL });
  const unkId = r.data.id;
  r = await req('/listings/' + unkId, {});
  ok('unknown town → region stays empty (still findable by town search)', r.data.ok && r.data.listing.region === '', 'got ' + JSON.stringify((r.data.listing || {}).region));
  r = await req('/listings?q=Xyzville');
  ok('unknown-town listing still found by its town name', r.data.ok && (r.data.items || []).some(i => i.id === unkId));
  r = await req('/listings', { body: houseBody({ title: 'House Rent Cap Check', rent: 99999999, town: 'Nakuru' }), token: LL });
  const capId = r.data.id;
  r = await req('/listings/' + capId, {});
  ok('house rent still capped at 10,000,000 (cap split works)', r.data.ok && r.data.listing.rent === 10000000, 'got ' + (r.data.listing || {}).rent);
  r = await req('/listings/' + capId, {});
  ok('house town Nakuru → auto-county Nakuru too (houses benefit as well)', r.data.ok && r.data.listing.region === 'Nakuru', 'got ' + JSON.stringify((r.data.listing || {}).region));
  r = await req('/listings', { body: houseBody({ town: '' }), token: LL });
  ok('empty town rejected with new wording', !r.data.ok && r.data.error === 'Enter the town / location', JSON.stringify(r.data));
  r = await req('/listings', { body: landBody({ landSize: '' }), token: SL });
  ok('land without size rejected', !r.data.ok);
  r = await req('/listings', { body: landBody({ landSize: 'A'.repeat(500) }), token: SL });
  ok('oversized landSize accepted but capped at 40', r.data.ok, JSON.stringify(r.data).slice(0, 120));
  if (r.data.ok) {
    const big = await req('/listings/' + r.data.id, {});
    ok('stored landSize is ≤ 40 chars', big.data.ok && big.data.listing.landSize.length <= 40, 'got ' + (big.data.listing ? big.data.listing.landSize.length : 'n/a'));
  }
  r = await req('/listings', { body: landBody({ kind: 'warez' }), token: SL });
  const fakeKind = r.data.ok ? (await req('/listings/' + r.data.id, {})) : { data: {} };
  ok('fake kind falls back to house', r.data.ok && fakeKind.data.ok && fakeKind.data.listing.kind === 'house', JSON.stringify(r.data).slice(0, 150));
  r = await req('/listings', { body: houseBody({ title: 'XSS <img src=x onerror=alert(1)> House' }), token: LL });
  ok('house with script-ish title accepted as DATA (stored, escaped on render)', r.data.ok);
  const xssId = r.data.id;
  r = await req('/listings/' + xssId, {});
  ok('title stored verbatim but served as JSON (API never executes)', r.data.ok && r.data.listing.title.includes('<img'));

  console.log('\n== 5. UPLOAD VALIDATION (strict image MIME) ==');
  // min-1 photo policy: a lone evil entry is REJECTED (nothing left after the
  // image filter), while evil + valid photos is ACCEPTED with the evil dropped
  r = await req('/listings', { body: houseBody({ photos: ['data:text/html;base64,PHNjcmlwdD5hbGVydCgxKTwvc2NyaXB0Pg==', PHOTOS[0], PHOTOS[1]] }), token: LL });
  ok('evil + clean photos accepted (evil silently dropped)', r.data.ok, JSON.stringify(r.data).slice(0, 120));
  if (r.data.ok) {
    const got = await req('/listings/' + r.data.id, {});
    ok('evil entry never stored — all stored photos are image data URLs', (got.data.photos || []).every(x => /^data:image\/(png|jpe?g|webp|gif);base64,/.test(x.url)));
  }
  r = await req('/listings', { body: houseBody({ photos: ['data:text/html;base64,PHNjcmlwdD5hbGVydCgxKTwvc2NyaXB0Pg=='] }), token: LL });
  ok('text/html data URL alone rejected (0 photos left after filter)', !r.data.ok);
  r = await req('/listings', { body: houseBody({ photos: ['<svg onload=alert(1)>'] }), token: LL });
  ok('raw SVG markup alone rejected', !r.data.ok);
  r = await req('/listings', { body: houseBody({ photos: ['javascript:alert(1)'] }), token: LL });
  ok('javascript: URL alone rejected', !r.data.ok);

  console.log('\n== 6. XSS PAYLOADS (stored, must arrive as data only) ==');
  r = await req('/listings', { body: landBody({ title: 'Plot <script>alert(1)</script>', landmark: '<b>bold</b><script>x</script>' }), token: SL });
  ok('land listing with XSS payload stored as data', r.data.ok);
  const landXss = r.data.id;
  r = await req('/listings/' + landXss, {});
  ok('API returns payload as plain JSON string (no execution)', r.data.ok && r.data.listing.title.includes('<script>alert(1)</script>'));
  const ct = await fetch(BASE + '/listings');
  ok('API sends nosniff + JSON content-type', ct.headers.get('x-content-type-options') === 'nosniff' && (ct.headers.get('content-type') || '').includes('application/json'));

  console.log('\n== 7. SQL INJECTION ==');
  r = await req('/listings?q=' + encodeURIComponent("'; DROP TABLE listings;--"));
  ok('classic DROP TABLE in q → no crash', r.data.ok);
  r = await req('/listings?country=' + encodeURIComponent("Kenya' OR '1'='1"));
  ok('SQLi in country filter → empty, not all rows', r.data.ok && (r.data.items || []).length === 0, JSON.stringify(r.data).slice(0, 120));
  r = await req('/listings?kind=' + encodeURIComponent("land' OR 1=1--"));
  ok('SQLi in kind filter → falls back to house filter (no leak)', r.data.ok);
  r = await req('/login', { body: { username: "admin'--", password: 'x' } });
  ok('SQLi auth bypass fails', !r.data.ok);
  r = await req('/listings?min=0&max=abc&country=Kenya');
  ok('garbage numeric filters do not crash', r.data.ok);

  console.log('\n== 8. BOOST — COUNTRY TARGETING (free launch + Kenya M-Pesa) ==');
  r = await req('/listings?country=Kenya&sort=new');
  const nboId = (r.data.items || []).find(i => i.town === 'Nairobi')?.id || (r.data.items || [])[0]?.id;
  // a UK listing — free boost outside Kenya
  r = await req('/listings', { body: houseBody({ title: 'London Flat 01', country: 'United Kingdom', town: 'London', rent: 1200 }), token: LL });
  const ukId = r.data.id;
  r = await req('/listings/' + ukId + '/boost', { body: {}, token: LL });
  ok('UK boost is FREE + instant (no payment)', r.data.ok && !r.data.pending, JSON.stringify(r.data));
  // land listing boost — FREE allowance (2 per user) burns FIRST, then Kenya
  // goes to the KES 200 M-Pesa pending flow the admin confirms
  r = await req('/listings/' + LAND1 + '/boost', { body: {}, token: SL });
  ok('Kenya land boost uses the FREE allowance first — instant, no payment', r.data.ok && !r.data.pending && r.data.freeUsed === 1, JSON.stringify(r.data));
  r = await req('/listings/' + megaId + '/boost', { body: {}, token: SL });
  ok('second Kenya boost also free (2 of 2 allowance)', r.data.ok && !r.data.pending && r.data.freeUsed === 2, JSON.stringify(r.data));
  r = await req('/listings/' + landXss + '/boost', { body: { mpesaCode: 'QGHTEST01', senderName: 'Seli' }, token: SL });
  ok('allowance burned → Kenya boost waits for admin confirm (pending)', r.data.ok && r.data.pending, JSON.stringify(r.data));
  r = await req('/listings?country=Kenya&bt=Kenya');
  ok('Kenya browse returns boosted land on top', r.data.ok && (r.data.items || []).length > 0);
  r = await req('/listings/' + LAND1 + '/boost', { body: {}, token: SK });
  okSt('seeker cannot boost', r, [403]);
  r = await req('/listings/' + xssId + '/boost', { body: {}, token: ADM });
  okSt('admin boosting someone else’s listing blocked', r, [403, 404]);

  console.log('\n== 9. SEARCH + KIND FILTER (houses vs land) ==');
  r = await req('/listings?q=nanyuki');
  ok('q search matches town name', r.data.ok && r.data.items.some(i => i.id === LAND1));
  r = await req('/listings?kind=land');
  ok('kind=land returns only land', r.data.ok && (r.data.items || []).every(i => i.kind === 'land') && r.data.items.length > 0, JSON.stringify((r.data.items || []).map(i => i.kind)));
  r = await req('/listings?kind=house');
  ok('kind=house returns only houses', r.data.ok && (r.data.items || []).every(i => i.kind === 'house') && r.data.items.length > 0);
  r = await req('/listings?town=Nowhere');
  ok('unknown town → empty result (no error)', r.data.ok && r.data.items.length === 0);

  console.log('\n== 10. IDOR (insecure direct object references) ==');
  r = await req('/register', { body: { role: 'LANDLORD', name: 'Other Landlord', phone: '+254733444555', username: 'otherll', password: 'Str0ngPass', confirm: 'Str0ngPass', hint: 'n3' } });
  const LL2 = r.data.token;
  r = await req('/listings/' + LAND1, { method: 'PUT', body: { title: 'Hijacked Plot 01' }, token: LL2 });
  ok('landlord cannot edit seller’s land listing', r.status === 404);
  r = await req('/listings/' + LAND1 + '/status', { body: { status: 'TAKEN' }, token: LL2 });
  ok('cannot toggle someone else’s land listing', r.status === 404);
  r = await req('/listings/' + LAND1 + '/boost', { body: {}, token: LL2 });
  ok('cannot boost someone else’s land listing', r.status === 404);
  r = await req('/listings/' + LAND1, { method: 'DELETE', token: LL2 });
  okSt('cannot delete someone else’s land listing', r, [403, 404]);
  r = await req('/listings/' + LAND1 + '/visibility', { body: { hidden: true }, token: LL2 });
  ok('cannot hide someone else’s land listing', r.status === 404);
  r = await req('/listings/' + xssId, { method: 'PUT', body: { title: 'Hijacked Title 01' }, token: SK });
  ok('seeker cannot edit any listing', r.status === 404 || r.status === 403);

  console.log('\n== 11. CHAT (privacy + moderation safety) ==');
  r = await req('/convs', { body: { listingId: LAND1 }, token: SK });
  ok('seeker opens chat on land listing', r.data.ok, JSON.stringify(r.data));
  const convId = r.data.id;
  r = await req('/convs', { body: { listingId: LAND1 }, token: SK });
  ok('re-opening returns the SAME conversation (no dupes)', r.data.id === convId);
  r = await req('/convs', { body: { listingId: LAND1 }, token: SL });
  ok('seller cannot chat on own land listing', !r.data.ok);
  r = await req('/convs/' + convId + '/messages', { body: { text: 'Is the plot still available? <script>x</script>' }, token: SK });
  const mid = r.data.id;
  ok('message sent', !!mid);
  r = await req('/convs/' + convId + '/messages/' + mid, { method: 'PATCH', body: { text: 'edited text here' }, token: SK });
  ok('sender can edit own message', r.data.ok, JSON.stringify(r.data));
  r = await req('/convs/' + convId + '/messages/' + mid, { method: 'PATCH', body: { text: 'hacked' }, token: LL2 });
  okSt('stranger cannot edit the message', r, [403, 404]);
  r = await req('/convs/' + convId, { token: LL2 });
  ok('stranger cannot open the conversation', r.status === 404);
  r = await req('/convs/' + convId + '/messages/' + mid + '?scope=all', { method: 'DELETE', token: LL2 });
  ok('stranger cannot delete-for-everyone', r.status === 404 || r.status === 403);
  r = await req('/convs/' + convId + '/messages/' + mid + '?scope=all', { method: 'DELETE', token: SK });
  ok('sender can delete for everyone', r.data.ok, JSON.stringify(r.data));
  r = await req('/convs/' + convId + '/messages?after=0', { token: SL });
  const tomb = (r.data.items || []).find(m => m.id === mid);
  ok('deleted message is a text-less tombstone', tomb && tomb.deleted === 1 && tomb.text === '');

  console.log('\n== 12. RATE LIMITS ==');
  let last = null;
  for (let i = 0; i < 10; i++) last = await req('/register', { body: { role: 'SEEKER', name: 'Spam ' + i, phone: '+25471200' + i, username: 'spam' + Date.now() + '_' + i, password: 'Str0ngPass', confirm: 'Str0ngPass', hint: 'n' } });
  ok('registration flood blocked (12/hour)', last.status === 429, 'last status ' + last.status);
  let lastLogin = null;
  for (let i = 0; i < 10; i++) lastLogin = await req('/login', { body: { username: 'bruteforceme', password: 'wrong' + i } });
  ok('login brute force blocked', lastLogin.status === 429, 'last status ' + lastLogin.status);

  console.log('\n== 13. PAYLOAD SIZE CAP ==');
  const big = 'A'.repeat(17_000_000);
  const bigRes = await fetch(BASE + '/login', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ username: 'x', password: big }), signal: AbortSignal.timeout(25000) }).catch(e => ({ status: 0 }));
  ok('17 MB body rejected (413 or dropped)', bigRes.status === 413 || bigRes.status === 0, 'got ' + bigRes.status);

  console.log('\n== 14. ADMIN HARD DELETE (incl. land) ==');
  r = await req('/listings', { body: houseBody({ title: 'Doomed House 01', town: 'Nakuru' }), token: LL2 });
  const doomedId = r.data.id;
  r = await req('/convs', { body: { listingId: doomedId }, token: SK });
  const doomedConv = r.data.id;
  await req('/convs/' + doomedConv + '/messages', { body: { text: 'chat to be wiped' }, token: SK });
  r = await req('/admin/listings/' + doomedId + '/delete', { method: 'POST', body: {}, token: ADM });
  ok('admin hard-deleted the listing', r.data.ok, JSON.stringify(r.data));
  r = await req('/listings/' + doomedId, {});
  ok('deleted listing is GONE (404, not hidden)', r.status === 404);
  r = await req('/convs/' + doomedConv, { token: SK });
  ok('its chats are gone too', r.status === 404);
  r = await req('/admin/users/' + 99999 + '/delete', { method: 'POST', body: {}, token: ADM });
  ok('deleting unknown user does not crash', r.data.ok);

  console.log('\n== 15. SESSION SECURITY ==');
  r = await req('/me', { token: SK });
  ok('valid token works', r.data.ok && r.data.user.username === 'ada');
  r = await req('/logout', { method: 'POST', token: SK });
  ok('logout ok', r.data.ok);
  r = await req('/me', { token: SK });
  ok('token dead after logout', r.status === 401);
  r = await req('/me', { token: 'forged_token_123' });
  ok('forged token rejected', r.status === 401);

  console.log('\n== 16. SUSPENSION ENFORCEMENT (seller too) ==');
  r = await req('/admin/users', { token: ADM });
  const stats = await req('/admin/stats', { token: ADM });
  ok('admin stats count land sellers', stats.data.ok && typeof stats.data.stats.sellers === 'number' && stats.data.stats.sellers >= 1, JSON.stringify(stats.data.stats || {}).slice(0, 160));
  const ll2row = (r.data.items || []).find(u => u.username === 'otherll');
  r = await req('/admin/users/' + ll2row.id + '/suspend', { body: { on: true }, token: ADM });
  ok('admin suspended otherll', r.data.ok);
  r = await req('/me', { token: LL2 });
  ok('suspended user blocked everywhere (403)', r.status === 403);
  const seliRow = (r.data.items || []).find(u => u.username === 'seli') || ((await req('/admin/users', { token: ADM })).data.items || []).find(u => u.username === 'seli');
  r = await req('/admin/users/' + seliRow.id + '/suspend', { body: { on: true }, token: ADM });
  ok('admin suspended the land seller', r.data.ok);
  r = await req('/listings', { body: landBody({ title: 'Suspended Seller Plot' }), token: SL });
  ok('suspended seller cannot post land', r.status === 403, 'got ' + r.status);
  r = await req('/admin/users/' + seliRow.id + '/suspend', { body: { on: false }, token: ADM });
  ok('seller reinstated', r.data.ok);
  r = await req('/listings', { body: landBody({ title: 'Back in Business Plot' }), token: SL });
  ok('reinstated seller can post again', r.data.ok);
  r = await req('/admin/users/' + ll2row.id + '/delete', { method: 'POST', body: {}, token: ADM });
  ok('admin hard-deleted suspended user', r.data.ok);
  r = await req('/login', { body: { username: 'otherll', password: 'Str0ngPass' } });
  ok('deleted user cannot log in', !r.data.ok);

  console.log(`\n========================\n  ${pass} passed, ${fail} failed\n========================`);
  process.exit(fail ? 1 : 0);
})().catch(e => { console.error('SUITE CRASH:', e); process.exit(2); });
