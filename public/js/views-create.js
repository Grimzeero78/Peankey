// Peankey — create/edit listing wizard (houses AND land)
// MONEY_KEYS — money inputs are plain text fields that group digits with commas
// while you type (1,500,000) so nobody has to count zeros. L always keeps the RAW
// digits; the commas live only in what the user sees.
const MONEY_KEYS = ['rent', 'deposit', 'waterCost', 'elecCost', 'wifiCost'];
const grpMoney = d => { const s = String(d == null ? '' : d).replace(/[^\d]/g, '').slice(0, 12); return s ? Number(s).toLocaleString('en-US') : ''; };

const LBLANK = () => ({
  kind: 'house', title: '', ptype: 'Studio', landSize: '', landDocs: 'Title deed', fenced: 'No', gated: 'No',
  units: 1, furnishing: 'Unfurnished', floor: 'Ground',
  country: '', region: '', regionOther: '', town: '', area: '', landmark: '', lat: null, lng: null, mapUrl: '', road: 'Paved / tarmac',
  rent: '', period: 'Per Month', deposit: '', fees: 'None', negotiable: false, terms: '',
  water: 'Included in rent', waterCost: '', waterSched: '', waterTank: 'No',
  elec: 'Own meter', elecCost: '', wifi: 'Not available', wifiCost: '', wifiProvider: '',
  garbage: 'Included', backup: 'None',
  bath: '1', ensuite: 'No', kitchen: 'No', parking: 'No', balcony: 'No', tile: 'Tiled', ceiling: 'Yes',
  wardrobe: 'No', hotShower: 'No',
  security: [], tenantPref: 'Anyone', pets: 'No',
  availableFrom: 'Available now', contactPhone: '', photos: [], thumbs: [],
});

async function viewCreate(id) {
  if (!state.user) { location.hash = '#/login'; return; }
  if (!isPoster(state.user)) {
    document.getElementById('view').innerHTML = emptyBox(t('ll_only_t'), t('ll_only_d'));
    return;
  }
  const v = document.getElementById('view');
  const gen = routeGen; // if the user navigates away mid-fetch, don't paint over the new page
  let L = LBLANK();
  let editingId = null;

  if (id) {
    v.innerHTML = `<div class="pageload"><div class="skel" style="height:200px"></div><div class="skel" style="height:60px"></div></div>`;
    const r = await api('/listings/' + id);
    if (stale(gen)) return;
    if (!r.ok || !r.isOwner) { v.innerHTML = emptyBox(t('cant_edit'), r.error || t('not_yours')); return; }
    L = { ...L, ...r.listing, security: parseSecurity(r.listing.security),
      photos: (r.photos || []).map(p => p.url), thumbs: (r.photos || []).map(p => p.thumb || '') };
    if (L.kind !== 'land') L.kind = 'house';
    else L.fenced = (Array.isArray(L.security) && L.security.includes('Fenced')) ? 'Yes' : 'No'; // fenced rides in the security JSON column — no extra table surgery
    // gated rides in the security JSON too (same trick as fenced — no new column)
    L.gated = (Array.isArray(L.security) && L.security.includes('Gated')) ? 'Yes' : 'No';
    // normalize pre-v3 wording into the new nationwide fields (bath = count, ensuite/kitchen = Yes/No)
    if (L.kitchen === 'Own') L.kitchen = 'Yes';
    if (L.bath === 'Ensuite (own)') { L.ensuite = 'Yes'; L.bath = '1'; }
    if (L.bed === 'Yes' && L.furnishing === 'Unfurnished') L.furnishing = 'Semi-furnished';
    // a region typed by hand ("Nanyuki", "Kitengela"…) is not in the county list —
    // put the edit form back on the "Other — type it" option with the name filled in
    const rgs = regionsOf(L.country);
    if (L.region && rgs.length && !rgs.includes(L.region)) { L.regionOther = L.region; L.region = '__o'; }
    editingId = id;
  }
  let step = 0;

  const yesNo = (k, label) => `
    <label class="lbl">${label}</label>
    <div class="seg" data-k="${k}"><button type="button" data-v="No" class="${L[k] !== 'Yes' ? 'on' : ''}">${esc(t('no_b'))}</button><button type="button" data-v="Yes" class="${L[k] === 'Yes' ? 'on' : ''}">${esc(t('yes_b'))}</button></div>`;
  const sel = (k, label, opts, hint) => `
    <label class="lbl">${label}</label>
    <select class="inp" data-k="${k}">${opts.map(o => `<option value="${esc(o)}" ${L[k] === o ? 'selected' : ''}>${esc(tv(o))}</option>`).join('')}</select>
    ${hint ? `<p class="hint-t">${hint}</p>` : ''}`;
  const txt = (k, label, ph, type = 'text') => {
    // money fields: text input with numeric keypad — commas are drawn for the
    // user while typing so "1,500,000" reads as one-million-five-hundred-thousand
    if (MONEY_KEYS.includes(k)) return `
    <label class="lbl">${label}</label>
    <input class="inp" data-k="${k}" type="text" inputmode="numeric" autocomplete="off" placeholder="${esc(ph || '')}" value="${esc(grpMoney(L[k]))}">`;
    return `
    <label class="lbl">${label}</label>
    <input class="inp" data-k="${k}" type="${type}" ${type === 'number' ? 'min="0"' : ''} placeholder="${esc(ph || '')}" value="${esc(L[k] == null ? '' : L[k])}">`;
  };
  // land selects show an honest "Not specified" option while the seller has not
  // picked a value — a select that silently adopts its first option would LIE
  // about the plot (old listings edited after the update stay blank until picked)
  const selLand = (k, label, opts) => `
    <label class="lbl">${label}</label>
    <select class="inp" data-k="${k}">
      ${!L[k] ? `<option value="" selected>${esc(t('not_specified'))}</option>` : ''}
      ${opts.map(o => `<option value="${esc(o)}" ${L[k] === o ? 'selected' : ''}>${esc(tv(o))}</option>`).join('')}
    </select>`;

  // ---- kind picker: a house to rent, or land for sale. Two big cards — the
  // wizard reshapes itself the moment you tap one ----
  const kindSel = () => `
    <label class="lbl">${esc(t('kind_q'))}</label>
    <div class="kind-pick" id="w-kind">
      <button type="button" data-v="house" class="kind-card${L.kind !== 'land' ? ' on' : ''}">
        ${ic('home')}
        <b>${esc(t('kind_house'))}</b>
        <small>${esc(t('kind_house_d'))}</small>
      </button>
      <button type="button" data-v="land" class="kind-card${L.kind === 'land' ? ' on' : ''}">
        ${ic('land')}
        <b>${esc(t('kind_land'))}</b>
        <small>${esc(t('kind_land_d'))}</small>
      </button>
    </div>`;

  // ---- the optional exact-spot block (shared by the house location step and the
  // land basics step). No in-app map: the seller pins the spot in the REAL Google
  // Maps app, pastes the share link, and a map card that opens Google Maps appears.
  // Standing on the plot? "Use my current location" pins it in one tap. ----
  const pinBlock = () => `
      <div class="sec-block" style="margin-top:14px;padding:13px">
        <h3 style="font-size:14.5px">${ic('pin')} ${esc(t('gm_t'))}</h3>
        <p class="hint-t">${t('gm_d')}</p>
        <div class="gm-how">
          <b>${ic('pin')} ${esc(t('gm_how_t'))}</b>
          <ol>
            <li>${t('gm_s1')}</li>
            <li>${t('gm_s2')}</li>
            <li>${t('gm_s3')}</li>
            <li>${t('gm_s4')}</li>
          </ol>
        </div>
        <div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap">
          <button class="btn btn-outline btn-sm" id="gm-open" type="button">${ic('pin')} ${esc(t('gm_open'))}</button>
          <button class="btn btn-outline btn-sm" id="pick-gps" type="button">${ic('search')} ${esc(t('use_loc_cur'))}</button>
        </div>
        <div style="display:flex;gap:8px;margin-top:10px">
          <input class="inp" id="gm-link" placeholder="${esc(t('gm_link_ph'))}" autocomplete="off" inputmode="url">
          <button class="btn btn-primary btn-sm" id="gm-use" type="button" style="flex:none">${esc(t('gm_use_b'))}</button>
        </div>
        <p class="hint-t" id="pick-walk" style="margin-top:8px"></p>
        <div id="gm-preview" style="margin-top:4px"></div>
      </div>`;

  const countryBlock = () => `
      <label class="lbl">${esc(t('country_l'))} <span style="font-weight:500">${esc(t('country_note'))}</span></label>
      <button type="button" class="inp country-pick" id="cp-btn" style="display:flex;align-items:center;gap:10px;text-align:left">
        ${L.country ? flagImg(L.country) + '<b style="flex:1">' + esc(L.country) + '</b><span style="display:inline-flex;transform:rotate(90deg);color:var(--ink3)">' + ic('chev') + '</span>' : '<span style="flex:1;color:var(--ink3)">' + esc(t('choose_country_ph')) + '</span><span style="display:inline-flex;transform:rotate(90deg);color:var(--ink3)">' + ic('chev') + '</span>'}
      </button>
      ${regionsOf(L.country).length ? `<label class="lbl">${esc(t('region_l'))} <span style="font-weight:500">${esc(t('region_note'))} — ${esc(t('optional_w'))}</span></label>
      <select class="inp" data-k="region">
        <option value="" ${!L.region ? 'selected' : ''}>${esc(t('region_ph'))}</option>
        ${regionsOf(L.country).map(r => `<option value="${esc(r)}" ${L.region === r ? 'selected' : ''}>${esc(r)}</option>`).join('')}
        <option value="__o" ${L.region === '__o' ? 'selected' : ''}>${esc(t('region_other'))}</option>
      </select>
      <div id="region-other-box" style="display:${L.region === '__o' ? '' : 'none'};margin-top:8px">
        <input class="inp" data-k="regionOther" maxlength="60" placeholder="${esc(t('region_other_ph'))}" value="${esc(L.regionOther || '')}">
        <p class="hint-t">${esc(t('region_other_hint'))}</p>
      </div>` : ''}
      <label class="lbl">${esc(t('city_l'))}</label>
      <input class="inp" data-k="town" list="city-list" placeholder="${esc(t('city_ph'))}" value="${esc(L.town == null ? '' : L.town)}">
      <datalist id="city-list">${CITIES.map(c => `<option value="${esc(c.n)}">${esc(c.c)}</option>`).join('')}</datalist>
      <p class="hint-t">${esc(t('boost_target_hint').replace('{c}', L.country || t('your_country')))}</p>`;

  // ================= HOUSE steps (the classic 8) =================
  const HOUSE_STEPS = [
    { t: t('w_basics'), html: () => `
      ${kindSel()}
      ${txt('title', t('title_l'), t('title_ph'))}
      ${sel('ptype', t('f_type'), TYPES)}
      ${countryBlock()}
      ${txt('units', t('units_vac_l'), '6', 'number')}
      <p class="hint-t">${t('units_hint')}</p>
      ${sel('furnishing', t('furnishing_l'), FURN)}
      ${txt('floor', t('floor_l'), t('floor_ph'), 'number')}
      <p class="hint-t">${esc(t('floor_hint'))}</p>`,
      // region is OPTIONAL now — city + country locate the listing; the county
      // dropdown is a bonus, never a wall between the owner and publishing
      check: () => { if ((L.title || '').trim().length < 4) return t('v_title'); if (!L.ptype) return t('v_ptype'); if (!L.country) return t('v_country'); if (!(L.town || '').trim()) return t('v_city'); } },
    { t: t('w_location'), html: () => `
      ${txt('area', t('area_l'), t('area_ph'))}
      ${txt('landmark', t('landmark_l'), t('landmark_ph'))}
      ${sel('road', t('road_l'), ROADS)}
      ${pinBlock()}` },
    { t: t('w_pricing'), html: () => `
      ${txt('rent', t('rent_l') + (L.country ? ' (' + (curSym(L.country) || curCode(L.country)) + ' — ' + esc(L.country) + ')' : ''), '8,500')}
      ${sel('period', t('period_l'), PERIODS)}
      ${txt('deposit', t('deposit_l') + (L.country ? ' (' + (curSym(L.country) || curCode(L.country)) + ')' : '') + ' — optional', t('dep_ph'))}
      ${txt('fees', t('fees_l'), t('fees_ph').replace('{s}', curSym(L.country) || '$'))}
      <label class="check"><input type="checkbox" id="w-neg" ${L.negotiable ? 'checked' : ''}> ${esc(t('negotiable_check'))}</label>
      <label class="lbl">${esc(t('terms_l'))}</label>
      <textarea class="inp" data-k="terms" placeholder="${esc(t('terms_ph'))}"> ${esc(L.terms)}</textarea>`,
      check: () => { if (!L.rent || Number(L.rent) < 1) return t('v_rent'); if ((L.contactPhone || state.user.phone || '').replace(/[\s-]/g, '').length < 9) return t('v_phone'); } },
    { t: t('w_utilities'), html: () => `
      ${sel('water', t('water_l'), WATER)}
      <div id="w-wcost">${txt('waterCost', t('water_cost_l'), t('water_cost_ph').replace(/\{s\}/g, curSym(L.country) || '$'))}</div>
      <div id="w-sched-box">${txt('waterSched', t('wsched_l'), t('wsched_ph'))}</div>
      ${yesNo('waterTank', t('tank_q'))}
      ${sel('elec', t('electricity_l'), ELEC)}
      <div id="w-ecost">${txt('elecCost', t('elec_cost_l'), t('elec_cost_ph').replace(/\{s\}/g, curSym(L.country) || '$'))}</div>
      <p class="hint-t">${esc(t('prepaid_hint'))}</p>
      ${sel('wifi', t('wifi_l'), WIFI)}
      <div id="w-wificost">${txt('wifiCost', t('wifi_cost_l'), t('wifi_cost_ph').replace(/\{s\}/g, curSym(L.country) || '$'))}</div>
      ${txt('wifiProvider', t('wifi_prov_l'), t('wifi_prov_ph'))}
      ${sel('garbage', t('garbage_l'), GARBAGE)}
      ${sel('backup', t('backup_l'), BACKUP)}` },
    { t: t('w_inside'), html: () => `
      ${sel('bath', t('bath_l'), BATHS)}
      ${yesNo('ensuite', t('ens_q'))}
      ${yesNo('kitchen', t('kit_q'))}
      ${yesNo('parking', t('park_q'))}
      ${yesNo('balcony', t('balc_q'))}
      ${sel('tile', t('floor_finish'), ['Tiled', 'Not tiled'])}
      ${yesNo('ceiling', t('ceil_q'))}
      ${yesNo('wardrobe', t('ward_q'))}
      ${yesNo('hotShower', t('shower_q'))}` },
    { t: t('sec_t'), html: () => `
      <label class="lbl">${esc(t('sec_choose'))}</label>
      <div class="chips" id="w-sec">${SECURITY.map(s => `<button type="button" class="chip ${L.security.includes(s) ? 'on' : ''}" data-v="${esc(s)}">${esc(tv(s))}</button>`).join('')}</div>
      ${sel('tenantPref', t('pref_l'), TENANTS, esc(t('pref_hint')))}
      ${yesNo('pets', t('pets_q'))}` },
    { t: t('w_avail_contact'), html: () => `
      <label class="lbl">${esc(t('avail_from'))}</label>
      <select class="inp" id="w-avail">${AVAIL_OPTIONS.map(o => `<option value="${esc(o)}" ${L.availableFrom === o || (!AVAIL_OPTIONS.includes(L.availableFrom) && o === 'Available now' && !L.availableFrom) ? 'selected' : ''}>${esc(tv(o))}</option>`).join('')}</select>
      <div id="w-avail-date" style="display:none">
        <input class="inp" type="date" data-k="availableFrom" value="${/^\d{4}-\d{2}-\d{2}/.test(L.availableFrom || '') ? esc(L.availableFrom) : ''}">
      </div>
      <p class="hint-t">${esc(t('avail_hint'))}</p>
      ${txt('contactPhone', t('contact_l2'), t('contact_ph'))}
      <div class="notice notice-g" style="margin-top:14px">${ic('shield')}<span>${esc(t('phone_priv'))}</span></div>` },
    { t: t('w_photos_pub'), html: () => `
      <label class="lbl">${esc(t('photos_l'))}</label>
      <div class="photo-grid" id="w-photos"></div>
      <input type="file" id="w-file" accept="image/*" multiple hidden>
      <p class="hint-t" style="margin-top:8px">${esc(t('photos_hint'))}</p>
      <div class="sec-block" style="margin-top:14px"><h3>${esc(t('review_t'))}</h3><div id="w-review"></div></div>`,
      check: () => { if (L.photos.length < 1) return t('v_photos'); } },
  ];

  // ================= LAND steps (4) — fast, sale-only questions =================
  // Owner rule: posting land must be FAST and must answer exactly what a land
  // buyer asks first — is there water, electricity, a fence, a road, a gate —
  // plus price & papers. No rent-flavoured fields anywhere (the negotiable
  // checkbox says PRICE, never rent). The optional Google-Maps pin lives on the
  // first screen so a seller who wants it never hunts for it.
  const LAND_STEPS = [
    { t: t('w_land_basics'), html: () => `
      ${kindSel()}
      ${txt('title', t('title_l'), t('title_ph_land'))}
      ${sel('ptype', t('land_type_l'), LAND_TYPES)}
      ${txt('landSize', t('land_size_l'), t('land_size_ph'))}
      ${countryBlock()}
      ${txt('area', t('area_l'), t('area_ph'))}
      ${pinBlock()}`,
      // land posts FAST: county/region stays optional — only title, type, size,
      // country and city are needed (map pin optional on this same screen)
      check: () => { if ((L.title || '').trim().length < 4) return t('v_title'); if (!L.ptype) return t('v_ptype'); if (!(L.landSize || '').trim()) return t('v_land_size'); if (!L.country) return t('v_country'); if (!(L.town || '').trim()) return t('v_city'); } },
    { t: t('w_land_plot'), html: () => `
      ${selLand('water', t('land_water_l'), LAND_WATER)}
      <p class="hint-t">${esc(t('land_water_hint'))}</p>
      ${selLand('elec', t('land_elec_l'), LAND_ELEC)}
      <p class="hint-t">${esc(t('land_elec_hint'))}</p>
      ${selLand('road', t('road_l'), LAND_ROADS)}
      ${yesNo('fenced', t('land_fenced_q'))}
      ${yesNo('gated', t('gated_q'))}` },
    { t: t('w_land_price'), html: () => `
      ${txt('rent', t('price_l') + (L.country ? ' (' + (curSym(L.country) || curCode(L.country)) + ' — ' + esc(L.country) + ')' : ''), '1,500,000')}
      <p class="hint-t">${esc(t('land_price_hint'))}</p>
      <label class="check"><input type="checkbox" id="w-neg" ${L.negotiable ? 'checked' : ''}> ${esc(t('land_neg_check'))}</label>
      ${sel('landDocs', t('land_docs_l'), LAND_DOCS, esc(t('land_docs_hint')))}
      ${txt('contactPhone', t('contact_l2'), t('contact_ph'))}
      <div class="notice notice-g" style="margin-top:14px">${ic('shield')}<span>${esc(t('phone_priv'))}</span></div>`,
      check: () => { if (!L.rent || Number(L.rent) < 1) return t('v_price'); if ((L.contactPhone || state.user.phone || '').replace(/[\s-]/g, '').length < 9) return t('v_phone'); } },
    HOUSE_STEPS[7], // photos & publish — same for land
  ];

  const steps = () => L.kind === 'land' ? LAND_STEPS : HOUSE_STEPS;
  const stepKeys = () => L.kind === 'land'
    ? ['w_land_basics', 'w_land_plot', 'w_land_price', 'w_photos_pub']
    : ['w_basics', 'w_location', 'w_pricing', 'w_utilities', 'w_inside', 'sec_t', 'w_avail_contact', 'w_photos_pub'];

  function render() {
    const STEPS = steps();
    const st = STEPS[step];
    const last = STEPS.length - 1;
    v.innerHTML = `
      <div class="wiz-progress">
        <span class="wiz-step">${esc(t('step_of').replace('{n}', step + 1))}</span>
        <div class="wiz-bar"><i style="width:${((step + 1) / STEPS.length) * 100}%"></i></div>
        <span class="wiz-step">${esc(st.t)}</span>
      </div>
      <div class="wiz-steps">${stepKeys().map((nm, i) =>
        `<button type="button" class="ws ${i === step ? 'on' : (i < step ? 'done' : '')}" data-step="${i}"><b>${i + 1}</b> ${esc(t(nm))}</button>`).join('')}</div>
      <div class="wiz-card"><h2>${esc(st.t)}</h2><div id="wiz-fields">${st.html()}</div>
        ${editingId && step < last ? `<button class="btn btn-outline btn-block" id="wz-save" style="margin-top:14px">${ic('check')} ${esc(t('save_now'))}</button>
        <p class="hint-t" style="margin-top:6px">${esc(t('editing_hint'))}</p>` : ''}
        <div class="wiz-nav">
          ${step > 0 ? `<button class="btn btn-outline" id="wz-back">${esc(t('back'))}</button>` : `<button class="btn btn-outline" id="wz-cancel">${esc(t('cancel'))}</button>`}
          <button class="btn btn-green" id="wz-next">${step === last ? (editingId ? esc(t('save_changes')) : esc(t('publish'))) : esc(t('next'))}</button>
        </div>
      </div>`;

    // tappable section chips — jump straight to the section you want (e.g. straight to
    // the last section when editing). Moving BACK is always free; moving forward first checks
    // the fields on the section you are leaving so required data is never skipped.
    v.querySelectorAll('.ws').forEach(b => b.onclick = () => {
      const t2 = +b.dataset.step;
      if (t2 === step) return;
      if (t2 > step) {
        const err = validate(step);
        if (err) { toast(err, true); window.scrollTo({ top: 0, behavior: 'smooth' }); return; }
      }
      step = t2; render(); window.scrollTo({ top: 0 });
    });

    // house / land switch — one tap at the top; the wizard reshapes itself
    const kSel = v.querySelector('#w-kind');
    if (kSel) kSel.querySelectorAll('button').forEach(b => b.onclick = () => {
      const nv = b.dataset.v;
      if (nv === L.kind) return;
      L.kind = nv;
      // the type list swaps with the kind (Plot vs Studio…) — reset it so the
      // stored value always matches what the select is showing (a land listing
      // must never carry a house type like "Studio" from a half-filled form)
      L.ptype = nv === 'land' ? 'Plot' : 'Studio';
      if (nv === 'land') {
        L.period = 'One-off (sale)'; L.units = 1; L.landDocs = L.landDocs || 'Title deed';
        // land gets LAND-flavoured utility values — a rental answer that was already
        // typed for a house is blanked so the seller picks the land one fresh
        if (WATER.includes(L.water)) L.water = '';
        if (ELEC.includes(L.elec)) L.elec = '';
        if (ROADS.includes(L.road)) L.road = '';
      } else {
        L.period = 'Per Month';
        if (L.water && !WATER.includes(L.water)) L.water = 'Included in rent';
        if (L.elec && !ELEC.includes(L.elec)) L.elec = 'Own meter';
        if (L.road && !ROADS.includes(L.road)) L.road = 'Paved / tarmac';
      }
      step = 0; render();
    });

    // bind generic inputs
    v.querySelectorAll('[data-k]').forEach(el => {
      const k = el.dataset.k;
      // money fields keep RAW digits in L; the commas are drawn only in the field
      if (MONEY_KEYS.includes(k)) {
        el.addEventListener('input', () => {
          const digits = (el.value || '').replace(/[^\d]/g, '').slice(0, 12);
          const grp = digits ? Number(digits).toLocaleString('en-US') : '';
          if (el.value !== grp) el.value = grp;
          L[k] = digits;
        });
        return;
      }
      const ev = el.tagName === 'SELECT' || el.type === 'date' ? 'change' : 'input';
      // a select always LOOKS selected — adopt its visible value so validation matches what the user sees
      if (el.tagName === 'SELECT' && !L[k]) L[k] = el.value;
      el.addEventListener(ev, () => { L[k] = el.value; });
    });
    // county list has no Nanyuki? "Other — type it" reveals a free-text box that
    // becomes the listing's county/area so ANY place name can be used
    const regSel = v.querySelector('[data-k="region"]');
    const regBox = v.querySelector('#region-other-box');
    if (regSel && regBox) regSel.addEventListener('change', () => {
      regBox.style.display = regSel.value === '__o' ? '' : 'none';
      if (regSel.value === '__o') { const i = regBox.querySelector('input'); if (i) setTimeout(() => i.focus(), 0); }
    });
    v.querySelectorAll('.seg[data-k]').forEach(seg => seg.querySelectorAll('button').forEach(b => b.onclick = () => {
      seg.querySelectorAll('button').forEach(x => x.classList.remove('on'));
      b.classList.add('on'); L[seg.dataset.k] = b.dataset.v;
    }));
    // country flag picker — writes straight into the wizard state and re-draws
    // the step so the boost/currency hints pick the new country up instantly
    const cpBtn = v.querySelector('#cp-btn');
    if (cpBtn) cpBtn.onclick = () => openCountryPicker(L.country, n => { if (n !== L.country) L.region = ''; L.country = n; render(); });
    const neg = v.querySelector('#w-neg'); if (neg) neg.onchange = () => { L.negotiable = neg.checked; };
    // ---- utilities: conditional cost fields ----
    const wcostBox = v.querySelector('#w-wcost'), ecostBox = v.querySelector('#w-ecost'), wificostBox = v.querySelector('#w-wificost');
    const wsel = v.querySelector('[data-k="water"]'), esel = v.querySelector('[data-k="elec"]'), wifisel = v.querySelector('[data-k="wifi"]');
    const syncUtilBoxes = () => {
      if (wcostBox) wcostBox.style.display = L.water === 'Included in rent' ? 'none' : '';
      if (ecostBox) ecostBox.style.display = (L.elec === 'Included in rent' || L.elec === 'Own meter' || L.elec === 'Prepaid') ? 'none' : '';
      if (wificostBox) wificostBox.style.display = L.wifi === 'Available but paid separately' ? '' : 'none';
    };
    syncUtilBoxes();
    if (wsel) wsel.addEventListener('change', syncUtilBoxes);
    if (esel) esel.addEventListener('change', syncUtilBoxes);
    if (wifisel) wifisel.addEventListener('change', syncUtilBoxes);
    const schedBox = v.querySelector('#w-sched-box');
    if (schedBox) { schedBox.style.display = L.water === 'Rationed' ? '' : 'none'; if (wsel) wsel.addEventListener('change', () => schedBox.style.display = L.water === 'Rationed' ? '' : 'none'); }
    // ---- availability: preset options, date only when picked ----
    const availSel = v.querySelector('#w-avail'), availDate = v.querySelector('#w-avail-date');
    if (availSel && availDate) {
      if (/^\d{4}-\d{2}-\d{2}/.test(L.availableFrom || '')) availSel.value = 'Pick a date…';
      availDate.style.display = availSel.value === 'Pick a date…' ? '' : 'none';
      availSel.addEventListener('change', () => {
        availDate.style.display = availSel.value === 'Pick a date…' ? '' : 'none';
        if (availSel.value !== 'Pick a date…') L.availableFrom = availSel.value;
      });
    }
    const secBox = v.querySelector('#w-sec'); if (secBox) secBox.onclick = e => {
      const b = e.target.closest('.chip'); if (!b) return;
      b.classList.toggle('on');
      const val = b.dataset.v;
      if (b.classList.contains('on')) { if (!L.security.includes(val)) L.security.push(val); }
      else L.security = L.security.filter(x => x !== val);
    };

    // the Google-pin block lives wherever the step renders it (house: step 2, land: step 1)
    if (v.querySelector('#gm-link')) wireLocation();
    if (step === steps().length - 1) wirePhotos();

    const back = v.querySelector('#wz-back') || v.querySelector('#wz-cancel');
    back.onclick = () => {
      if (back.id === 'wz-cancel' && step === 0) { location.hash = editingId ? '#/listing/' + editingId : '#/mylistings'; return; }
      step--; render();
    };
    const saveBtn = v.querySelector('#wz-save');
    if (saveBtn) saveBtn.onclick = () => publish(saveBtn);
    v.querySelector('#wz-next').onclick = () => {
      const err = validate(step);
      if (err) { toast(err, true); window.scrollTo({ top: 0, behavior: 'smooth' }); return; }
      if (step === last) publish(); else { step++; render(); window.scrollTo({ top: 0 }); }
    };
  }

  // the region that gets SAVED — the picked county, or the name typed by hand
  const regionVal = () => L.region === '__o' ? (L.regionOther || '').trim() : (L.region || '');

  function validate(s) {
    const STEPS = steps();
    if (!STEPS[s] || !STEPS[s].check) return null;
    return STEPS[s].check();
  }

  // ----- Google Maps pin: paste the share link, GPS, or tap a previous pin -----
  function wireLocation() {
    const statusEl = v.querySelector('#pick-walk');
    const prev = v.querySelector('#gm-preview');
    const linkIn = v.querySelector('#gm-link');
    if (!statusEl || !prev || !linkIn) return;
    const paint = () => {
      if (L.lat != null && L.lng != null) {
        prev.innerHTML = `
        <a class="gm-shot" href="${gmapsUrl(L.lat, L.lng)}" target="_blank" rel="noopener" style="display:block;position:relative;overflow:hidden;border-radius:12px;height:190px;border:1px solid var(--line);background:var(--panel)">
          ${staticMapHTML(L.lat, L.lng, { zoom: 16 })}
          <span style="position:absolute;left:10px;bottom:10px;background:#fff;color:#111;border-radius:999px;padding:5px 12px;font-size:12px;font-weight:700;box-shadow:0 2px 8px rgba(0,0,0,.25);display:inline-flex;align-items:center;gap:6px">${ic('pin')} ${esc(t('open_gmaps'))}</span>
        </a>`;
        return;
      }
      if (L.mapUrl) {
        // a copied Google Maps link with no coordinates inside — still accepted:
        // buyers get a working "Open in Google Maps" card on the listing
        prev.innerHTML = `
        <a class="gm-shot" href="${esc(L.mapUrl)}" target="_blank" rel="noopener" style="display:flex;align-items:center;justify-content:center;gap:8px;border-radius:12px;height:88px;border:1px dashed var(--line);background:var(--panel);text-decoration:none;color:var(--ink);font-weight:700;font-size:14px">
          ${ic('pin')} ${esc(t('open_gmaps'))}
        </a>`;
        return;
      }
      prev.innerHTML = '';
    };
    const setPos = (lat, lng) => {
      L.lat = +(+lat).toFixed(6); L.lng = +(+lng).toFixed(6);
      L.mapUrl = ''; // a real pin beats a plain link — the deep link comes from the coords
      statusEl.innerHTML = `${ic('check')} ${esc(t('gm_pinned'))}`;
      paint();
    };
    const useLink = async () => {
      const raw = (linkIn.value || '').trim();
      if (!raw) { toast(t('gm_bad'), true); return; }
      let hit = parseGmLink(raw);
      if (!hit) {
        // short maps.app.goo.gl share links carry no coordinates — resolve server-side
        toast(t('gm_resolving'));
        try {
          const r = await api('/geo/gmresolve?url=' + encodeURIComponent(raw));
          if (r.ok && r.lat != null) hit = { lat: r.lat, lng: r.lng };
        } catch (e) {}
      }
      if (hit) { setPos(hit.lat, hit.lng); return; }
      // coordinates or not — ANY copied Google Maps link is accepted (the owner's
      // rule: "copy the url" must always work). The link is stored as-is and the
      // listing gets a working "View on Google Maps" button.
      if (isGmUrl(raw)) {
        L.lat = null; L.lng = null; L.mapUrl = raw;
        statusEl.innerHTML = `${ic('check')} ${esc(t('gm_saved'))}`;
        paint();
        return;
      }
      toast(t('gm_bad'), true);
    };
    v.querySelector('#gm-use').onclick = useLink;
    linkIn.addEventListener('change', useLink); // paste + leave the field = parse instantly
    linkIn.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); useLink(); } });
    v.querySelector('#gm-open').onclick = () => window.open('https://www.google.com/maps', '_blank', 'noopener');
    v.querySelector('#pick-gps').onclick = () => {
      if (!navigator.geolocation) { toast(t('geo_unsupported'), true); return; }
      toast(t('getting_loc'));
      navigator.geolocation.getCurrentPosition(
        p => setPos(p.coords.latitude, p.coords.longitude),
        () => toast(t('loc_fail'), true)
      );
    };
    if (L.lat != null && L.lng != null) {
      statusEl.innerHTML = `${ic('check')} ${esc(t('gm_pinned'))}`;
      paint();
    } else if (L.mapUrl) {
      statusEl.innerHTML = `${ic('check')} ${esc(t('gm_saved'))}`;
      paint();
    }
  }

  // ----- photos -----
  function wirePhotos() {
    const grid = v.querySelector('#w-photos');
    const fileIn = v.querySelector('#w-file');
    const draw = () => {
      grid.innerHTML = L.photos.map((src, i) => `
        <div class="photo-cell"><img src="${src}"><button class="photo-x" data-i="${i}" type="button">✕</button>
          ${i === 0 ? `<span class="mini-tag" style="position:absolute;bottom:4px;left:4px">${esc(t('cover_b'))}</span>` : ''}</div>`).join('')
        + (L.photos.length < 8 ? `<button class="photo-add" id="ph-add" type="button">${ic('camera')}<span>${esc(t('add_photo'))}</span></button>` : '');
      grid.querySelectorAll('.photo-x').forEach(b => b.onclick = () => { const i = +b.dataset.i; L.photos.splice(i, 1); L.thumbs.splice(i, 1); draw(); });
      grid.querySelector('#ph-add').onclick = () => fileIn.click();
      drawReview();
    };
    fileIn.onchange = async () => {
      const files = [...fileIn.files].filter(f => f.type.startsWith('image/'));
      for (const f of files) {
        if (L.photos.length >= 8) { toast(t('max_photos'), true); break; }
        toast(t('processing'));
        try {
          const full = await compressTo(f, 150, 1150, 0.72);
          let th = '';
          try { th = await shrinkDataUrl(full, 340, 0.6); } catch (e2) { /* card falls back to full */ }
          L.photos.push(full); L.thumbs.push(th);
        } catch (e) { toast(e.message, true); }
      }
      fileIn.value = '';
      draw();
    };
    function drawReview() {
      const rv = v.querySelector('#w-review'); if (!rv) return;
      const rows = L.kind === 'land' ? [
        [t('rev_title'), L.title], [t('land_type_l'), tv(L.ptype)], [t('land_size_l'), L.landSize],
        [t('location_t'), [regionVal(), L.town, L.country].filter(Boolean).join(', ')],
        [t('area_s'), L.area || ''],
        [t('price_l'), L.rent ? cur(L.rent, L.country) : ''],
        [t('land_neg_check'), L.negotiable ? t('yes_b') : ''],
        [t('land_docs_l'), tv(L.landDocs)],
        [t('land_water_l'), tv(L.water)], [t('land_elec_l'), tv(L.elec)], [t('road_l'), tv(L.road)],
        [t('land_fenced_q'), L.fenced === 'Yes' ? t('yes_b') : ''],
        [t('gated_q'), L.gated === 'Yes' ? t('yes_b') : ''],
        [t('w_photos'), t('n_added').replace('{n}', L.photos.length)],
      ] : [
        [t('rev_title'), L.title], [t('type_l'), tv(L.ptype)], [t('location_t'), [regionVal(), L.town, L.country].filter(Boolean).join(', ')],
        [t('area_s'), L.area ? L.area + (L.landmark ? ' — ' + L.landmark : '') : ''],
        [t('rent_l'), L.rent ? cur(L.rent, L.country) + ' / ' + perLong(L.period) : ''],
        [t('deposit_l'), L.deposit ? cur(L.deposit, L.country) : t('none_b')],
        [t('water_l'), tv(L.water)], [t('electricity_l'), tv(L.elec)], ['WiFi', tv(L.wifi)], [t('bath_l'), L.bath],
        [t('own_bath'), L.ensuite === 'Yes' ? t('yes_b') : ''], [t('own_kitchen'), L.kitchen === 'Yes' ? t('yes_b') : ''],
        [t('parking_l'), L.parking === 'Yes' ? t('yes_b') : ''],
        [t('pref_tenants'), tv(L.tenantPref)], [t('pets_l'), tv(L.pets)], [t('avail_from'), L.availableFrom ? tv(L.availableFrom) : t('now_b')], [t('w_photos'), t('n_added').replace('{n}', L.photos.length)],
      ];
      rv.innerHTML = rows.filter(r2 => r2[1]).map(r2 => `<div class="rev-row"><span class="k">${r2[0]}</span><span class="v">${esc(r2[1])}</span></div>`).join('');
    }
    draw();
  }

  async function publish(btn) {
    const b = btn || v.querySelector('#wz-next');
    // quick required-field check before saving from the middle of the wizard
    for (let s = 0; s < steps().length - 1; s++) { const err = validate(s); if (err) { toast(err, true); return; } }
    const bHtml = b.innerHTML;
    b.disabled = true; b.textContent = editingId ? t('saving') : t('publishing');
    if (!L.contactPhone) L.contactPhone = state.user.phone || '';
    // "Other — type it": the typed name IS the region (never store the __o marker)
    L.region = regionVal();
    if (L.kind === 'land') {
      // land: price is the asking price, period is one-off, and the house-only
      // fields carry neutral defaults so nothing house-shaped ever renders
      L.period = 'One-off (sale)';
      L.units = 1; L.unitsVacant = 1; L.deposit = 0;
      L.furnishing = 'Unfurnished'; L.floor = 'Ground'; L.bath = '1';
      L.tenantPref = 'Anyone'; L.pets = 'No'; L.wifi = 'Not available';
      L.security = [...(L.fenced === 'Yes' ? ['Fenced'] : []), ...(L.gated === 'Yes' ? ['Gated'] : [])];
      // rent-flavoured values can never ride onto a sale — water/electricity/road
      // themselves are land-buyer answers and are kept in their LAND wording
      if (WATER.includes(L.water)) L.water = '';
      if (ELEC.includes(L.elec)) L.elec = '';
      if (ROADS.includes(L.road)) L.road = '';
      L.waterCost = ''; L.elecCost = ''; L.waterSched = ''; L.wifiCost = ''; L.wifiProvider = '';
      L.garbage = ''; L.backup = '';
      L.landmark = ''; L.availableFrom = ''; L.terms = '';
    }
    // clear costs that don't apply (keeps listings honest and tidy)
    if (L.water === 'Included in rent') L.waterCost = '';
    if (L.water !== 'Rationed') L.waterSched = '';
    if (L.elec === 'Included in rent' || L.elec === 'Own meter' || L.elec === 'Prepaid') L.elecCost = '';
    if (L.wifi !== 'Available but paid separately') L.wifiCost = '';
    if (L.availableFrom === 'Pick a date…' && !/^\d{4}-\d{2}-\d{2}/.test(L.availableFrom || '')) L.availableFrom = 'Available now';
    // make sure every photo has a small thumb (older edits load photos without one)
    for (let i = 0; i < L.photos.length; i++) {
      if (!L.thumbs[i] || L.thumbs[i].length >= L.photos[i].length) {
        try { L.thumbs[i] = await shrinkDataUrl(L.photos[i], 340, 0.6); } catch (e) { L.thumbs[i] = ''; }
      }
    }
    const body = { ...L, photos: L.photos, thumbs: L.thumbs };
    const res = editingId
      ? await api('/listings/' + editingId, { method: 'PUT', body })
      : await api('/listings', { body });
    if (res.ok) {
      toast(editingId ? t('listing_updated') : t('listing_published'));
      location.hash = '#/listing/' + (editingId || res.id);
    } else { toast(res.error, true); b.disabled = false; b.innerHTML = bHtml; }
  }

  render();
}
