// Peankey map helpers — Google Maps WITHOUT an embedded map library.
// The old build streamed live Google tiles through a bundled Leaflet fork: it
// froze on older phones, went stale, and a real map SDK costs money. The owner's
// call: sellers pin their plot in the REAL Google Maps app ("press & hold →
// Share → Copy link") and paste that link in the wizard; buyers see a light
// static map card (a few free tile images with the red pin baked in) that
// OPENS GOOGLE MAPS when tapped. Plain HTML/CSS here — no library to freeze.
'use strict';

// pull lat/lng out of any Google Maps URL shape:
//   https://www.google.com/maps/@-1.2920659,36.8219462,17z
//   https://www.google.com/maps/place/Something/@-1.2920659,36.8219462,17z
//   https://www.google.com/maps?q=-1.2920659,36.8219462
//   https://www.google.com/maps/place/.../...!3d-1.2920659!4d36.8219462...
//   https://maps.google.com/?ll=-1.2920659,36.8219462
// Short maps.app.goo.gl links carry NO coordinates — the caller sends those to
// /api/geo/gmresolve which follows the redirect server-side.
function parseGmLink(raw) {
  try {
    const s = decodeURIComponent(String(raw || '').trim());
    const dms = s.match(/!3d(-?\d{1,2}\.\d+)!4d(-?\d{1,3}\.\d+)/);
    if (dms) return { lat: +dms[1], lng: +dms[2] };
    const at = s.match(/@(-?\d{1,2}\.\d+),(-?\d{1,3}\.\d+)/);
    if (at) return { lat: +at[1], lng: +at[2] };
    let u = null; try { u = new URL(s); } catch (e) {}
    if (u) {
      const q = u.searchParams.get('q') || u.searchParams.get('query') || u.searchParams.get('ll') || u.searchParams.get('center') || '';
      const qm = q.match(/(-?\d{1,2}\.\d+)[,\s]+(-?\d{1,3}\.\d+)/);
      if (qm) return { lat: +qm[1], lng: +qm[2] };
    }
    const bare = s.match(/(^|[^\d!@.-])(-?\d{1,2}\.\d{4,})[, ]+(-?\d{1,3}\.\d{4,})/);
    if (bare && Math.abs(+bare[2]) <= 90 && Math.abs(+bare[3]) <= 180) return { lat: +bare[2], lng: +bare[3] };
  } catch (e) {}
  return null;
}

// is this at least a Google Maps link? (google.com/maps / maps.google.* / goo.gl
// short share links) — the wizard accepts ANY copied Google Maps link even when
// no coordinates can be read out of it; the buyer still gets a working
// "View on Google Maps" button on the listing.
function isGmUrl(raw) {
  try {
    const u = new URL(String(raw || '').trim());
    const h = u.hostname.toLowerCase();
    if (u.protocol !== 'https:') return false;
    return h === 'maps.google.com' || h === 'maps.app.goo.gl' || h === 'goo.gl' ||
      h.endsWith('.google.com') || h.endsWith('.goo.gl');
  } catch (e) { return false; }
}

// official free deep-links — these open the REAL Google Maps app/site
const gmapsUrl = (lat, lng) => `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`;
const gmapsDir = (lat, lng) => `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`;

// static map card: a 3x3 patch of tiles centred on the pin (Google tiles first,
// OSM swap-in if Google ever refuses a tile) + the same red pin the app uses.
// The caller wraps it in a link — tapping the card opens Google Maps.
function staticMapHTML(lat, lng, opts = {}) {
  const z = opts.zoom || 16;
  const n = Math.pow(2, z);
  const rad = lat * Math.PI / 180;
  const xf = (lng + 180) / 360 * n;
  const yf = (1 - Math.log(Math.tan(rad) + 1 / Math.cos(rad)) / Math.PI) / 2 * n;
  const x0 = Math.floor(xf), y0 = Math.floor(yf);
  const fx = +((xf - x0) * 256).toFixed(1), fy = +((yf - y0) * 256).toFixed(1);
  let tiles = '';
  for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
    const Y = y0 + dy;
    if (Y < 0 || Y >= n) continue; // above/below the poles — skip the row
    const X = ((x0 + dx) % n + n) % n;
    const g = `https://mt${(X + Y) % 4}.google.com/vt/lyrs=m&hl=en&x=${X}&y=${Y}&z=${z}&s=Ga`;
    const o = `https://tile.openstreetmap.org/${z}/${X}/${Y}.png`;
    tiles += `<img src="${g}" alt="" loading="lazy" style="position:absolute;left:${dx * 256}px;top:${dy * 256}px;width:256px;height:256px;border:0" onerror="this.onerror=null;this.src='${o}'">`;
  }
  return `<div style="position:absolute;left:calc(50% - ${fx}px);top:calc(50% - ${fy}px);width:768px;height:768px">${tiles}</div>
    <div style="position:absolute;left:50%;top:50%;transform:translate(-50%,-100%)"><div class="gpin-w"><div class="gpin"><i></i></div></div></div>`;
}
