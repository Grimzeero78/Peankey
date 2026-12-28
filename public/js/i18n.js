// Peankey — world languages. The app ALWAYS opens in English; anyone can switch
// in one tap from the globe button (settings) — suggested language first.
// 22 languages ≈ 90% of humanity. Untranslated deep strings fall back to
// English gracefully — the dictionary grows release by release.
'use strict';
// nat = the language's own name (shown big); eng = English name (shown small,
// also matches the picker search so an English speaker can find 'Japanese').
const LANGS = {
  en:{ nat:'English', eng:'English', dir:'ltr' }, sw:{ nat:'Kiswahili', eng:'Swahili', dir:'ltr' }, es:{ nat:'Español', eng:'Spanish', dir:'ltr' },
  fr:{ nat:'Français', eng:'French', dir:'ltr' }, pt:{ nat:'Português', eng:'Portuguese', dir:'ltr' }, ar:{ nat:'العربية', eng:'Arabic', dir:'rtl' },
  hi:{ nat:'हिन्दी', eng:'Hindi', dir:'ltr' }, bn:{ nat:'বাংলা', eng:'Bengali', dir:'ltr' }, zh:{ nat:'中文', eng:'Chinese', dir:'ltr' },
  ru:{ nat:'Русский', eng:'Russian', dir:'ltr' }, ur:{ nat:'اردو', eng:'Urdu', dir:'rtl' }, id:{ nat:'Bahasa Indonesia', eng:'Indonesian', dir:'ltr' },
  de:{ nat:'Deutsch', eng:'German', dir:'ltr' }, ja:{ nat:'日本語', eng:'Japanese', dir:'ltr' }, ko:{ nat:'한국어', eng:'Korean', dir:'ltr' },
  vi:{ nat:'Tiếng Việt', eng:'Vietnamese', dir:'ltr' }, tr:{ nat:'Türkçe', eng:'Turkish', dir:'ltr' }, it:{ nat:'Italiano', eng:'Italian', dir:'ltr' },
  fa:{ nat:'فارسی', eng:'Persian', dir:'rtl' }, fil:{ nat:'Filipino', eng:'Filipino', dir:'ltr' }, pl:{ nat:'Polski', eng:'Polish', dir:'ltr' }, nl:{ nat:'Nederlands', eng:'Dutch', dir:'ltr' },
};
// English source strings — every other language translates these keys.
const STR = {
  processing:'Processing image…', road_l:'Road access', utilities_t:'Utilities', backup_l:'Backup power', verified_ll:'Verified landlord', your_listing:'This is your listing.', your_country:'your country', shown_other:'shown to the other side',
  account_l:'Account', admin_panel:'Admin panel', admin_panel_d:'Verifications, boosts, reports, users', all_occ_d:'Save this listing or message the landlord — be first in line when a unit opens.', all_occ_n:'all {u} occupied', all_occ_t:'All units here are occupied right now.', all_taken:'All taken', anyone:'Anyone', auth_login_tag:'Houses, apartments & land for sale across the world — chat with owners directly, never pay before viewing.', auth_reg_tag:'Create a free account — find a house or land anywhere in the world or list your own.', available_b:'Available', balcony_l:'Balcony', bath_l:'Bathrooms', boost_again:'Boost again', boost_b:'Boost', boost_free_n:'Boost it free for {n} days', boost_seen:'Boost gets you seen:', boost_seen_d:'one tap (or M-Pesa in Kenya) pins a listing at the top of results in its country for {n} days — renters browsing that country see it first. Tap Boost on any listing below.', boost_top_c:'Get seen first in {c}.', boosted_p:'Boosted', boosted_till:'Boosted till {d}', built_in:'Built-in', call_b:'Call', caution_ok:'I understand — show me houses', caution_p:'Peankey never handles your rent. Never send money — by transfer, app or cash — before you have physically visited the house and met the landlord or caretaker in person.', caution_signs_d:'a "viewing fee", refusing to meet in person, or pressure to pay before you have seen the house.', caution_signs_t:'Scam signs:', caution_t:'Before you pay anyone', ceiling_l:'Ceiling', chats_fail:'Could not load chats', chat_safety:'Agree on a viewing first. Never send money before you have seen the room.', conv_nf:'Conversation not found', copied_clip:'Copied to clipboard', copy:'Copy', could_not_copy:'Could not copy', cp_q:'Search countries or codes…', cp_t:'Choose the country', create_an_account:'Create an account', del_all:'Delete for everyone', del_all_d:'This message will be removed for both of you. This cannot be undone.', del_all_q:'Delete for everyone?', del_me:'Delete for me', del_listing_d:'It will be removed from Peankey. You cannot undo this.', del_listing_q:'Delete this listing?', directions:'Directions', edit_profile:'Edit profile', edited:'edited', editing_msg:'Editing message', electricity_l:'Electricity', earn_badge:'Earn the green Verified badge — renters contact verified landlords first', fav_t:'Favourites', favourites:'Favourites', favourites_d:'Rooms you saved for later', floor_finish:'Floor finish', floor_n:'Floor', free_plan2:'Posting is free and unlimited — list as many houses and plots as you like. Your first 2 boosts are on us.', full_w:'Full', furnishing_l:'Furnishing', garbage_l:'Garbage', guide:'Getting started guide', guide_d:'How it works — the guide from your first day', hot_shower:'Hot shower', id_photo:'ID photo', inside_t:'Inside the unit', joined:'joined', key_facts:'Key facts', landlord_tools:'Landlord tools', link_copied:'Link copied', listing_deleted:'Listing deleted', listing_nf:'Listing not found', location_hint:'Live Google Maps — every road, estate and shop is named. Tap Satellite to see the compound and gate clearly.', location_t:'Location', map_hint:'Live world map — pan to any country, roads and shops all named. Tap a house below to fly to its exact spot.', map_ph:'Search a place — e.g. Dubai Marina, London, Lagos', map_t:'Map of houses worldwide', may_removed:'It may have been removed.', msg_actions:'Message actions', msg_app:'Message in app', move_in_fees:'Move-in fees', my_listings:'My listings', my_listings_d:'Edit, mark taken, or boost your rooms', my_profile:'My profile', name_ph:'e.g. John Smith', new_b:'New', new_conv:'New conversation', never_pay_d:'Visit the house and meet the landlord or caretaker in person before sending any deposit — cash or bank transfer.', never_pay_side:'Never send a deposit before viewing the room in person.', no_acct_found:'No account found with that username.', no_chats_d:'Open any listing and tap "Message in app" to start talking to the landlord.', no_chats_t:'No chats yet', no_favs_d:'Tap the Save button on any listing to keep it here.', no_favs_t:'No favourites yet', no_houses_rad:'No houses within {r} km of this spot', no_list_d:'Post your first vacant room — it takes about 2 minutes.', no_list_y:'No listings yet', no_pin_yet:'The landlord has not pinned this property on the map yet. Ask for directions in the chat.', no_b:'No', none_b:'None', not_pinned_yet:'This house is not pinned yet — ask the landlord in chat', not_specified:'Not specified', not_verified_note:'This landlord is not verified yet. Always view the room in person before paying anything.', negotiable:'Negotiable', of_vacant:'of {u} vacant', open_gmaps:'Open in Google Maps', open_listing:'Open listing', own_bath:'Own bathroom', own_doc:'Ownership doc', own_kitchen:'Own kitchen', page_not_found:'Page not found', page_not_found_d:'The link may be wrong. Use the navigation below.', parking_l:'Parking', pets_l:'Pets', phone_cc:'include your country code', phone_ph:'e.g. +254 712 345 678 or +44 7700 900123', place_nf:'Place not found — try a city, area or road name', post_listing:'Post a listing', post_new_d:'Houses and land — free, unlimited', post_new_l:'Post a new listing', pref_tenants:'Preferred tenants', pricing_t:'Pricing & terms', privacy_d:'How Peankey handles your data', privacy_safety:'Privacy & safety', profile_saved:'Profile saved', quick_actions:'Quick actions', reason_l:'Reason', removed_fav:'Removed from favourites', reopen_all:'Reopen all', report_details:'Details (optional)', report_ph:'Tell us what is wrong…', report_send:'Send report', report_sent:'Report sent. Our team will review it.', report_t:'Report this listing', role_admin:'Admin', role_landlord:'Landlord', role_renter:'Renter', role_seller:'Land seller', seller_l:'Land seller', saved_b:'Saved', saved_fav:'Saved to favourites', saved_full:'Saved — all occupied', saved_vac:'Saved — {n} vacant', save_b:'Save', save_changes:'Save changes', sec_t:'Security & tenants', settings:'Settings', share_b:'Share', show_hint:'Show my hint', signed_in_as:'Signed in as', signed_out:'Signed out', signin_req:'Sign in required', signin_req_d:'Sign in to see your saved rooms.', similar_h:'Similar houses', submit_verify:'Submit for verification', tank_l:'Storage tank', theme:'Theme', theme_dark:'Dark mode', theme_dark_s:'Dark', theme_light:'Light mode', theme_light_s:'Light', theme_sub:'Light, dark, or follow this device', theme_sys:'System default', theme_sys_s:'System', type_l:'Type', units_l:'Units in compound', upload_both:'Upload both photos first', user_f:'User', vac_this:'Yes — this one', vac_zero:'0 — all occupied', vacancy:'VACANCY', vacant_now:'Vacant now', verify_docs:'Verified landlords get a green badge on every listing — renters contact them first. Upload a photo of your government ID or passport and a proof of ownership (title deed, utility bill, or a signed note from the property owner).', verify_profile:'verify in your Profile', verify_sent:'Submitted! The admin will review your documents.', verify_t:'Landlord verification', v_approved:'Verified landlord', v_none:'Not verified', v_pending:'Verification under review', v_rejected:'Rejected', view_b:'View', ver_ok:'Verified — green badge on every listing.', wardrobes:'Wardrobes', water_l:'Water', water_sched:'Water schedule', welcome_w:'Welcome', wifi_l:'WiFi', yes_b:'Yes', yes_ensuite:'Yes — en-suite', yes_inside_unit:'Yes, inside the unit', you_deleted:'You deleted this message', msg_deleted:'This message was deleted', type_msg:'Type a message…', username:'Username', username_ph:'3–20 letters, numbers or _', confirm_ph:'Type the password again', hint_ph:'e.g. my nickname + year I finished school', pw_common:'That password is too common — pick a harder one', pw_mismatch:'Passwords do not match', forgot_t:'Password hint', forgot_d:'Enter your username and we will show you the hint you saved when registering.', your_hint:'Your hint:', signout_d:'End this session on this device',
  nav_home:'Home', nav_search:'Search', nav_map:'Map', nav_chats:'Chats', nav_post:'Post', nav_profile:'Profile', nav_admin:'Admin',
  signin:'Sign in', signout:'Sign out', create_account:'Create account',
  hero_title:'Find a house or land anywhere in the world', hero_sub:'Houses, apartments, family homes and land for sale in every country — chat with the owner directly, view first, pay later.', hero_ph:'Search city, area, landmark…',
  how_t:'How Peankey works', how1_t:'Search & compare', how1_d:'Real prices, real photos, exact map pins — in Lagos, London, Dubai or any city on Earth.',
  how2_t:'Chat with the landlord', how2_d:'Message in the app or tap WhatsApp — agree on a viewing time. No agents, no middlemen.',
  how3_t:'View first, pay later', how3_d:'Never send money before you have seen the house in person. That is the Peankey rule.',
  safety_home:'Peankey never collects rent. Any payment happens face-to-face with the landlord after a viewing. Report anything suspicious.',
  near_in:'Houses in {c}', near_you:'Houses near you', around_you_t:'Houses around you', around_you_d:'Allow location and Peankey shows vacant houses nearest to you first — in any town.', use_loc:'Use my location',
  boosted_now:'Boosted right now', newest_ww:'Newest worldwide', see_all:'See all', open_map:'Open map',
  empty_country_t:'Nothing in {c} yet', empty_country_d:'Be the first to post a vacant house or land for sale here — it takes 2 minutes.',
  region_l:'County / region', region_note:'county, state or province', region_ph:'Choose your county / region', region_other:'Other — type it', region_other_ph:'Type the county / town name…', region_other_hint:'Not on the list? Just type it — buyers who search that name will find your listing.', region_all:'All regions', optional_w:'optional', v_region:'Choose the county / region',
  region_auto_pin:'This pin is in {c} county — buyers tapping {c} will see it', region_auto_town:'{t} is in {c} county — buyers tapping {c} will see it', region_auto_none:'Buyers will find this by searching "{t}"',
  all_countries:'All countries', other_countries:'Other countries', region_reg_hint:'So the app opens on homes from YOUR country — its counties and regions.',
  have_house:'Have a house — or land to sell?', post_free:'Post it on Peankey and reach buyers and renters in every country on Earth — posting is free and unlimited, and your first 2 boosts are on us.',
  i_am:'I am a…', renter:'Renter', landlord_l:'Landlord', full_name:'Full name', whatsapp_l:'WhatsApp number', username_l:'Username',
  password_l:'Password', confirm_l:'Confirm password', hint_l:'Password hint', hint_help:'Shown to you if you forget your password. Don\'t make it the same as the password.',
  forgot:'Forgot password?', no_acct:'New to Peankey?', have_acct:'Already have an account?',
  pw_ph:'8+ chars with an uppercase, a lowercase and a number', pw_len:'8+ characters', pw_case:'UPPER & lower', pw_digit:'a number 0-9',
  pw_needs:'Your password needs 4 things:', pw_notcommon:'not an easy-to-guess word', pw_show:'Show password', pw_hide:'Hide password',
  phone_auto:'Your country code is already set — tap the flag to change it', phone_ph_local:'e.g. 712 345 678',
  dial_t:'Country code', dial_q:'Search country or code…', dial_none:'Set code',
  near_km_t:'Houses within {r} km of you', near_km_empty:'No houses within {r} km of you yet', near_km_d:'Only homes you can visit in person belong here — open the map to widen your hunt.',
  pw_weak:'Weak', pw_ok:'Okay', pw_strong:'Strong',
  filters:'Filters', f_country:'Country', anywhere:'Anywhere worldwide', f_type:'Property type', f_price:'Price', f_min:'Min', f_max:'Max',
  f_kind:'Show', k_any:'All (houses & land)', k_house:'Houses / rentals', k_land:'Land for sale',
  kind_q:'What are you listing? First — house or land?', kind_house_d:'Rent out a house, apartment or room', kind_land_d:'Sell a plot, farm or ranch — one price, one-off', kind_house:'House / rental', kind_land:'Land for sale', kind_l:'Listing',
  land_badge:'LAND', land_for_sale:'For sale', land_sold:'SOLD', land_one_off:'sale, one-off',
  land_type_l:'Type of land', land_size_l:'Size', land_size_ph:'e.g. 0.5 acres, 50×100 ft, 2 hectares', v_land_size:'Enter the size — e.g. 0.5 acres',
  land_docs_l:'Ownership documents', land_docs_hint:'The paper that proves the land is yours — buyers will ask for it.',
  land_fenced_q:'Fenced', land_water_l:'Water on site', land_elec_l:'Electricity on site',
  gated_q:'Gated estate / controlled entrance', land_water_hint:'Buyers always ask: is water on the plot?', land_elec_hint:'Is power connected, or is the transformer close by?',
  w_land_plot:'The plot — what buyers ask first', land_neg_check:'Price is negotiable',
  land_status:'Status', land_mark_sold:'Mark as sold', land_sell_again:'Put up for sale again',
  price_l:'Asking price', v_price:'Enter the asking price', land_price_hint:'The one-off sale price — type the digits and the commas fall in place (1,500,000 = one million five hundred thousand). Buyers contact you directly, Peankey never takes a cut.',
  w_land_t:'Land details', title_ph_land:'e.g. 0.5 Acre Plot with Title Deed — Karen',
  f_amen:'Amenities', f_sort:'Sort by', s_new:'Newest (boosted first)', s_near:'Nearest to me', s_low:'Price: low to high', s_high:'Price: high to low',
  water_incl:'Water included', wifi_incl:'WiFi included', ens_own:'Own bathroom (en-suite)', kit_own:'Own kitchen', parking_f:'Parking', guard_f:'Security guard', backup_f:'Backup power',
  found:'listings found', nothing_m:'Nothing matched',
  w_basics:'Basics', w_location:'Location', w_pricing:'Pricing', w_utilities:'Utilities', w_inside:'Inside', w_tenants:'Tenants', w_avail:'Availability', w_photos:'Photos',
  w_land_basics:'The land & where it is', w_land_price:'Price & papers', type_hint_pick_kind:'Pick House or Land above first — then the types here match it',
  next:'Next', back:'Back', publish:'Publish listing', save_now:'Save changes now',
  rent_l:'Rent', deposit_l:'Deposit', floor_l:'Floor number', floor_hint:'Type any floor — 0 or empty = ground floor, -1 = basement. High-rise? Type 14, 25, 40…',
  country_l:'Country', city_l:'Town / location',
  rent_d:'Rent', deposit_d:'Deposit', avail_from:'Available from', contact_l:'Contact', verified:'Verified', views:'views',
  save:'Save', cancel:'Cancel', del:'Delete', edit:'Edit', send:'Send', loading:'Loading…',
  never_pay:'Never send money before you have seen the house in person.', report_l:'Report',
  pick_lang:'Language', lang_suggested:'Suggested for your country', lang_all:'All languages', lang_search:'Search languages…',
  // ---- admin panel ----
  st_users:'Users', st_landlords:'Landlords', st_listings:'Listings', st_avail_now:'Available now', st_verif_wait:'Verifications waiting', st_boosts:'Active boosts', st_reports:'Open reports', st_views:'Total views',
  adm_notice:'Kenya boosts wait on you in the <b>Boosts</b> tab — match the M-Pesa payment, then approve. Orange badges on <b>Verifications</b> and <b>Reports</b> mean someone is waiting on you.',
  err_b:'Error', tap_full:'Tap to open full size', adm_doc_hint:'Tap a document to open it full size. Compare the face to the ID and the name to the ownership document.',
  approve_b:'Approve', reject_b:'Reject', adm_no_verif:'No pending verifications', adm_no_verif_d:'Landlord verification requests will appear here.',
  rej_verif_t:'Reject verification', reason_shown:'Reason shown to the landlord', rej_ph:'e.g. ID photo is blurred', rejected_toast:'Rejected', approved_toast:'Approved — the landlord is now verified',
  adm_requested:'requested', adm_active_until:'active until', adm_no_boosts:'No boosts yet', adm_no_boosts_d:'Boost requests and live boosts appear here.',
  adm_by:'by', adm_code:'M-Pesa code', adm_sender:'Sender name', adm_pay_hint:'Check that KES {a} arrived on the Peankey M-Pesa number — match the code or the sender name, then approve. The boost then runs a month.', adm_approve:'Approve boost', adm_decline:'Decline', adm_boost_ok:'Boost approved — live for a month', adm_boost_no:'Request declined',
  adm_on:'on', adm_lstatus:'Listing status:', hide_listing:'Hide listing', del_forever:'Delete forever', dismiss_report:'Dismiss report',
  adm_no_reports:'No open reports', adm_no_reports_d:'Renter reports will appear here.',
  del_listing_forever_q:'Delete this listing forever?', adm_del_listing_d:'It will be wiped completely — the listing, its photos and every chat about it. It will NOT remain on any list, and the report closes with it. This cannot be undone.',
  deleted_for_good:'Deleted for good', done_b:'Done', hide_b:'Hide', restore_b:'Restore', adm_no_listings:'No listings', adm_no_listings_d:'Nothing has been posted yet.',
  suspended_b:'Suspended', suspend_b:'Suspend', unsuspend_b:'Unsuspend', del_account:'Delete account', del_acct_forever_q:'Delete this account forever?',
  adm_del_user_d:'The user and everything they own will be wiped — their listings, photos and all their chats. They will NOT remain on the list. This cannot be undone.',
  acct_deleted_good:'Account deleted for good',
  // ---- first-run admin setup ----
  setup_tag:'One-time setup — secure your platform before renters and landlords join.', setup_pill:'One-time setup', setup_h1:'Create the admin account',
  setup_sub:'This page only works once — the first account created here becomes the platform Admin. Do this right after deploying.',
  setup_name:'Admin name', setup_name_ph:'e.g. Isaac', setup_phone_ph:'e.g. +2547… (country code)', setup_user_ph:'admin', setup_go:'Create admin & sign in', st_sellers:'Land sellers', setup_link:'First-run setup — create the platform admin', back_home:'Back to home',
  // ---- welcome guide ----
  welc_to:'Welcome to', welc_sk_sub:'Your account is ready — here is how to find a house safely.', welc_ll_sub:'Your account is ready — here is how to rent out fast and safe.',
  welc_scam_t:'Never send money before you SEE the house.', welc_scam_d:'No deposit, no booking fee, no reservation — nothing. Visit the house first, then pay the landlord directly.',
  welc_g1:'<b>Search</b> — type a city or country in the search bar, or tap <b>Use my location</b> to see vacant houses nearest to you first.',
  welc_g2:'<b>Open &amp; compare</b> — check the photos, rent, deposit, water and electricity on every listing before you chat.',
  welc_g3:'<b>Chat</b> — message the landlord in the app or on WhatsApp. Ask anything — when to view, what is included.',
  welc_g4:'<b>Visit &amp; view</b> — go see the house in daylight, ideally with a friend. A real landlord will welcome this.',
  welc_g5:'<b>Pay only after viewing</b> — deposit and rent go directly to the landlord, never through Peankey.',
  welc_flags_t:'Red flags — walk away',
  welc_f1:'Anyone rushing you to send money for a house you have not seen.', welc_f2:'“Pay first to book” stories, or rent too cheap for that area.', welc_f3:'Refusing a video call or a physical viewing.',
  welc_report:'See a fake listing? Open it and tap <b>Report</b> — every report is reviewed by the admin.', welc_find_btn:'Find houses near me',
  welc_ll_t:'Your 4 steps to renting out faster',
  welc_l1:'<b>Get verified</b> — Profile → verification: upload your ID and an ownership photo. The admin approves it, you earn the green badge. Renters trust the badge — verified landlords get more chats.',
  welc_l2:'<b>Post your house</b> — tap <b>Post a new listing</b>: 8 quick steps. Pick the country & city, pin your exact gate on the map, add 3+ clear daylight photos.',
  welc_l3:'<b>Boost</b> — one tap pins your listing at the <b>top for {n} days</b> for everyone browsing your country. Your first 2 boosts are free; after that KES 200 by M-Pesa in Kenya (free outside Kenya).',
  welc_l4:'<b>Reply fast</b> — houses whose landlord answers quickly rent much faster. Chats land in your Chats tab.',
  welc_ll_note:'<b>Be the landlord renters trust:</b> never ask for money before a viewing, and meet tenants at the house in daylight. Peankey never collects money on your behalf.',
  welc_post_btn:'Post my first house', welc_verify_btn:'Verify me',
  // ---- create wizard ----
  ll_only_t:'Landlords only', ll_only_d:'Only landlord accounts can post listings. Create a landlord account to list your rooms.', cant_edit:'Cannot edit', not_yours:'Not your listing.',
  step_of:'Step {n}', title_l:'Listing title', title_ph:'e.g. Bright 1 Bedroom — Dubai Marina', country_note:'(renters browse and filter by country)', choose_country_ph:'Choose the country…',
  city_ph:'e.g. Nanyuki, Nakuru, London', boost_target_hint:'Boosts are targeted to the country — renters browsing {c} see boosted houses on top.',
  units_hint:'Renters see exactly this — how many vacant rooms are available to move into right now. Update the count anytime in <b>My listings</b> as rooms fill.',
  units_vac_l:'How many vacant units are available?',
  floor_ph:'e.g. 0 = ground, 14 = 14th floor (any number OK)', area_l:'Area / neighbourhood (optional)', area_ph:'e.g. Marina, Downtown, Block C',
  landmark_l:'Nearest landmark (optional)', landmark_ph:'e.g. opposite the mall, near the metro station',
  pin_exact_t:'Pin the exact spot on Google Maps', pin_exact_d:'Drag the red pin to your compound gate — or tap the map and the pin jumps there. This is the same Google map renters see on your listing. Switch to <b>Satellite</b> to see houses and gates clearly.',
  gm_t:'Pin the exact spot on Google Maps', gm_d:'So buyers can see the exact spot on Google Maps — it takes less than a minute, right from your phone.',
  gm_how_t:'How to get the link — 4 easy steps', gm_s1:'Open the <b>Google Maps</b> app', gm_s2:'Find the exact spot — search the place name, or press & hold to drop a <b>red pin</b>', gm_s3:'Copy the link — tap <b>Share</b> → <b>Copy link</b>, or just copy the link at the top of the screen', gm_s4:'Come back here and paste the link below',
  gm_open:'Open Google Maps', gm_link_ph:'Paste your Google Maps link here…', gm_use_b:'Use link', gm_pinned:'Spot pinned — buyers will see the map card on your listing.',
  gm_bad:'That link has no pin in it. In Google Maps: press & hold on the spot → Share → Copy link, then paste that link.', gm_resolving:'Reading the link…', gm_saved:'Link saved — buyers will see a "View on Google Maps" button on your listing.',
  loc_card_d:'Tap the map to open the exact spot in Google Maps — directions and satellite view live there.',
  pick_q_ph:'Search a place, e.g. {t}', search_b:'Search', use_loc_cur:'Use my current location', opt_lat:'lat (optional)', opt_lng:'lng (optional)', period_l:'Payment period',
  fees_l:'Move-in fees (optional)', fees_ph:'e.g. Water connection {s}20 — or "None"', dep_ph:'leave empty if none', negotiable_check:'Rent is negotiable',
  terms_l:'Payment terms & house rules (optional)', terms_ph:'e.g. Rent due by 5th of the month. One month deposit.',
  water_cost_l:'Water cost', water_cost_ph:'e.g. {s}10 per month — optional', wsched_l:'Water schedule (if rationed)', wsched_ph:'e.g. Tuesday & Friday evenings', tank_q:'Has storage tank / backup tank?',
  elec_cost_l:'Electricity cost', elec_cost_ph:'e.g. {s}15 per month, shared — optional', prepaid_hint:'Prepaid meter? Leave the cost empty — each tenant tops up their own meter.',
  wifi_cost_l:'WiFi cost', wifi_cost_ph:'e.g. {s}15 per month shared — optional', wifi_prov_l:'WiFi provider (optional)', wifi_prov_ph:'e.g. Starlink, Jio, Comcast, local ISP',
  ens_q:'Own bathroom (en-suite)?', kit_q:'Own kitchen inside the unit?', park_q:'Parking space available?', balc_q:'Balcony?', ceil_q:'Ceiling board?', ward_q:'Built-in wardrobes?', shower_q:'Hot shower?',
  sec_choose:'Security (choose all that apply)', pref_l:'Preferred tenants (optional)', pref_hint:'Who the house suits best — leave as Anyone if there is no preference', pets_q:'Pets allowed?',
  avail_hint:'Pick "Available now" if the room is vacant today.', contact_l2:'Contact phone / WhatsApp (optional)', contact_ph:'Include country code, e.g. +44 7700 900123',
  phone_priv:'Your number is only shown to signed-in users. Peankey never collects any payment on your behalf.',
  photos_l:'Photos (1–8) — first photo is the cover, add up to 8 any time', photos_hint:'Photos are compressed in your browser before upload. Add clear daylight photos — listings with good photos get 3× more chats.',
  review_t:'Review', editing_hint:'Editing — jump to any section above and save from there. No need to walk through all 8 steps.',
  v_title:'Give your listing a title (at least 4 characters)', v_ptype:'Choose the property type', v_country:'Choose the country', v_city:'Enter the town / location', v_rent:'Enter the rent', v_phone:'Add a valid contact phone number', v_photos:'Add at least 1 photo',
  v_land_type:'Choose the type of land',
  spot_pinned:'Spot pinned — renters will see this exact spot on the map.', spot_tip:'<b>Tip:</b> pick the country & city on Step 1 so renters can find it.', pin_moved:'Pin moved — spot saved',
  geo_unsupported:'Geolocation is not supported on this device', getting_loc:'Getting your location…', loc_fail:'Could not get your location — check location permission',
  searching:'Searching…', place_nf2:'Place not found — try the map or GPS instead', map_load_fail:'Map could not load — check your internet connection and reopen this step.',
  cover_b:'Cover', add_photo:'Add photo', max_photos:'Maximum 8 photos', rev_title:'Title', area_s:'Area', n_added:'{n} added',
  saving:'Saving…', publishing:'Publishing…', listing_updated:'Listing updated', listing_published:'Listing published!',
  w_photos_pub:'Photos & publish', w_avail_contact:'Availability & contact',
  // ---- boost page ----
  boost_owner_only:'Only the owner can boost this listing.', boost_title:'Boost "{t}"',
  boosted_until_c:'This listing is boosted until <b>{d}</b> — renters browsing <b>{c}</b> see it at the top.',
  boost_what_t:'What a boost does',
  boost_what_d:'Your listing jumps to the <b>top of results in {c}</b> with an orange BOOSTED badge for {n} days — on the home page, search results and the map for everyone browsing {c}. Renters in other countries are not affected unless they search {c} themselves. Boosted listings get the most views and chats.',
  boost_free_t:'Free boost', boost_free_d:'No payment needed — one tap and it is live for a month.', free_left_d:'No payment needed — your first 2 boosts are free and this one is on us. One tap and it is live for a month.', boost_btn:'Boost free for {n} days',
  boost_pend_n:'Payment received — waiting for the admin to confirm your M-Pesa payment. Your boost starts right after confirmation.',
  boost_pay_t:'How to pay — KES {a} for {n} days',
  boost_pay_s1_t:'Open M-Pesa', boost_pay_s1_d:'Go to Send Money (Pochi / Send to mobile).',
  boost_pay_s2_t:'Send KES {a}', boost_pay_s2_d:'To number <b>{num}</b> — <b>{nm}</b>.',
  boost_pay_s3_t:'Confirm below', boost_pay_s3_d:'Enter the M-Pesa confirmation code or the name you sent from, then tap "I have sent the money". The admin will activate your boost.',
  boost_code_l:'M-Pesa confirmation code (fastest — copy it from the SMS)', boost_name_l:'Name the money was sent from (if you did not note the code)', boost_name_ph:'e.g. Grace Wanjiru — the name on M-Pesa',
  boost_paid_btn:'I have sent the money', boost_pay_where:'Payments go directly to <b>{nm}</b>, not to Peankey.', boost_need_trail:'Add the M-Pesa code or the name you sent from — the admin needs one to find your payment', boost_sent_toast:'Sent! The admin will confirm your payment shortly.', boost_paid_n:'Boost it — first 2 are free',
  boost_safety:'Rent and deposits are NEVER paid through this platform — always view the house first.', back_to_listing:'Back to listing', boost_active:'Boost active for {n} days!',
  // ---- listing detail / privacy ----
  worldwide:'Worldwide', map_fail_t:'Map failed to load.', map_fail_d:'Check your internet connection and refresh.',
  pv_store_t:'What we store', pv_store_d:'Your username, name, phone/WhatsApp number, role, and — for landlords — the verification documents you upload. Listing photos and details you post. Chat messages you send. Nothing else. No email, no tracking pixels.',
  pv_seen_t:'Who can see it', pv_seen_d:'Listing content is public. Your phone number is shown to signed-in users on your listings and in chats so renters can reach you. Your verification documents are only visible to the admin. Chats are only visible to you and the other person. If you share your location, it stays on your device — it is never sent to our servers.',
  pv_rule_t:'The golden rule', pv_rule_d:'Peankey never collects rent, deposit, or any payment. All money matters happen face-to-face after a viewing. If anyone asks you to pay through the app or before a viewing, report them.',
  pv_data_t:'Data protection', pv_data_d:'We collect the minimum data needed to run the service. You may ask for your data to be deleted at any time — contact the site admin.',
  // ---- map page / search ----
  within_l:'Within:', any_t:'Any', loading_map:'Loading map…', map_empty_t:'Nothing on the map yet', map_empty_d:'Pinned houses will appear here — try a bigger radius or another city.',
  search_fail:'Search failed', try_again:'Try again', allow_loc_first:'Allow location first — tap "Use my location" on the home page', cta_boost_d:'one tap pins a listing at the <b>top for {n} days</b> for everyone browsing your country — your first 2 boosts are free, then KES 200 by M-Pesa in Kenya (free outside Kenya).',
  // ---- chat quick replies ----
  qr1:'Is it still available?', qr2:'Can I view it this weekend?', qr3:'What is the total monthly cost?', qr4:'Is water included in the rent?',
  qr5:'Yes, it is available.', qr6:'When would you like to come for viewing?', qr7:'Viewings: Mon–Sat, 8 AM – 6 PM.', qr8:'Deposit is one month rent.',
  // ---- ui helpers (cards, time, floors, amenities) ----
  geo_no_browser:'Your browser does not support location', loc_denied:'Location permission denied — choose your town below instead', no_country:'No country matches "{q}"',
  card_all_occ:'All {u} units occupied', card_occupied:'Occupied', card_vac_of:'{v} of {u} units vacant', badge_all_occ:'ALL OCCUPIED', badge_vacant:'VACANT', badge_of:'of {u}',
  ta_now:'just now', ta_m:'{n}m ago', ta_h:'{n}h ago', ta_d:'{n}d ago', ta_away:'{d} away',
  fl_ground:'Ground floor', fl_basement:'Basement', fl_basement2:'Basement 2', fl_nth:'{n} floor',
  now_b:'Now', sat_b:'Satellite', per_mo:'month', per_sem:'semester', per_yr:'year',
  am_water:'Water incl.', am_power:'Power incl.', am_ensuite:'En-suite', am_kitchen:'Own kitchen', am_parking:'Parking', am_backup:'{x} backup', am_guard:'Guard',
  // ---- stored value labels (DB keeps English; UI translates) ----
  v_single_room:'Single Room', v_bedsitter:'Bedsitter', v_studio:'Studio', v_1_bedroom:'1 Bedroom', v_2_bedroom:'2 Bedroom', v_3_bedroom:'3 Bedroom', v_4_bedroom:'4+ Bedroom', v_apartment:'Apartment', v_house:'House', v_villa:'Villa',
  v_furnished:'Furnished', v_semi_furnished:'Semi-furnished', v_unfurnished:'Unfurnished',
  v_per_month:'Per Month', v_per_year:'Per Year',
  v_included_in_rent:'Included in rent', v_pay_separately:'Pay separately', v_rationed:'Rationed', v_own_meter:'Own meter', v_shared_meter:'Shared meter', v_prepaid:'Prepaid',
  v_available_but_paid_separately:'Available but paid separately', v_not_available:'Not available',
  v_included:'Included', v_not_included:'Not included', v_none:'None', v_solar:'Solar', v_generator:'Generator',
  v_anyone:'Anyone', v_family:'Family', v_singles_couples:'Singles / couples', v_working_professionals:'Working professionals',
  v_paved_tarmac:'Paved / tarmac', v_gravel_dirt:'Gravel / dirt', v_footpath_only:'Footpath only',
  v_piped_water:'Piped water', v_borehole_well:'Borehole / well', v_river_stream_nearby:'River / stream nearby', v_not_yet:'Not yet',
  v_connected:'Connected', v_transformer_nearby:'Transformer nearby', v_not_yet_connected:'Not yet connected',
  v_tarmac_road:'Tarmac road', v_gravel_murram_road:'Gravel / murram road', v_no_road_yet:'No road yet', v_gated:'Gated',
  v_guard:'Guard', v_gate_lock:'Gate lock', v_cctv:'CCTV',
  v_available_now:'Available now', v_within_a_week:'Within a week', v_within_a_month:'Within a month', v_next_month:'Next month', v_pick_a_date:'Pick a date…',
  hide_b:'Hide', show_b:'Show', hidden_pill:'Hidden — renters cannot see it',
  hide_q:'Hide this listing?', hide_d:'Renters will not see it anywhere — browse, search, map or its link. It stays right here on this page and you can bring it back with Show.',
  hidden_toast:'Listing hidden — only you can see it here', shown_toast:'Listing is live again — renters can see it',
  del_forever:'Delete forever', del_forever_d:'Everything about it is wiped — the listing, its photos, its chats, favourites and boosts. There is no way back. If you only want it out of sight for a while, use Hide instead.',
  del_gone:'Listing deleted for good',
  vac_updating:'Updating vacancy…', net_fail:'Network problem — the vacancy was not saved. Try again.',
  report_hidden_t:'Report sent — that listing has been hidden until the admin checks the reports.',
  owner_hidden_t:'This listing is hidden.', owner_hidden_d:'Renters cannot see it anywhere. Show it again from'
};
// translations — key-per-language; missing keys fall back to English
const I18N = {
sw:{
  processing:'Inachakata picha…', road_l:'Barabara', utilities_t:'Huduma',
  backup_l:'Umeme wa akiba', verified_ll:'Mmiliki amethibitishwa', your_listing:'Hili ni tangazo lako.',
  your_country:'nchi yako', shown_other:'inaonekana kwa upande mwingine', account_l:'Akaunti',
  admin_panel:'Paneli ya msimamizi', admin_panel_d:'Uthibitisho, boost, ripoti, watumiaji', all_occ_d:'Hifadhi tangazo hili au ujumbe mmiliki — kuwa wa kwanza mstari upofunguke.',
  all_occ_n:'vyote {u} vimechukuliwa', all_occ_t:'Vyote hapa vimechukuliwa kwa sasa.', all_taken:'Vyote vimechukuliwa',
  anyone:'Mtu yeyote', auth_login_tag:'Nyumba na vyumba vya kupangisha duniani kote — zungumza na mwenye nyumba moja kwa moja, usilipe kabla ya kuangalia.', auth_reg_tag:'Fungua akaunti bure — tafuta nyumba duniani kote au weka yako.', role_seller:'Muuzaji wa ardhi', seller_l:'Muuzaji wa ardhi', st_sellers:'Wauza ardhi', setup_link:'Mipangilio ya kwanza — tengeneza msimamizi', back_home:'Rudi mwanzo', kind_house_d:'Pangisha nyumba, apatimenti au chumba', kind_land_d:'Uza kiwanja, shamba au ranchi — bei moja, mara moja',
  available_b:'Inapatikana', balcony_l:'Balkoni', bath_l:'Bafu',
  boost_again:'Inua tena', boost_b:'Inua', boost_free_n:'Inua bure kwa siku {n}',
  boost_seen:'Kuinua hukuonekana:', boost_seen_d:'gusa mara moja (au lipa M-Pesa Kenya) tangazo lako liwe juu kabisa ya matokeo nchini kwa siku {n} — wapangaji wanaotafuta nchi hiyo wakione kwanza. Gusa Inua kwenye tangazo lolote hapa chini.', boost_top_c:'Waonekane kwanza {c}.',
  boosted_p:'Imeinuliwa', boosted_till:'Imeinuliwa hadi {d}', built_in:'Zilizojengwa ndani',
  call_b:'Piga simu', caution_ok:'Naelewa — nionyeshe nyumba', caution_p:'Peankey haishughuliki kodi yako. Usitume pesa — kwa uhamisho, app au pesa taslimu — kabla hujaenda nyumbani na kumwona mmiliki au mlezi ana kwa ana.',
  caution_signs_d:'"ada ya kuangalia", kukataa kukutana ana kwa ana, au shinikizo la kulipa kabla hujaona nyumba.', caution_signs_t:'Dalili za utapeli:', caution_t:'Kabla ya kulipa mtu yeyote',
  ceiling_l:'Dari', chats_fail:'Imeshindikana kupakia mazungumzo', chat_safety:'Kubaliana kwanza na muda wa kuangalia. Usitume pesa kabla hujaona chumba.',
  conv_nf:'Mazungumzo hayapatikani', copied_clip:'Imenakiliwa', copy:'Nakili',
  could_not_copy:'Imeshindikana kunakili', cp_q:'Tafuta nchi au kifupi…', cp_t:'Chagua nchi',
  create_an_account:'Fungua akaunti', del_all:'Futa kwa wote', del_all_d:'Ujumbe huu utaondolewa kwa wote wawili. Hawezi kurejeshwa.',
  del_all_q:'Futa kwa wote?', del_me:'Futa kwangu', del_listing_d:'Litaondolewa Peankey. Hawezi kurejeshwa.',
  del_listing_q:'Ufute tangazo hili?', directions:'Mwelekeo', edit_profile:'Badilisha wasifu',
  edited:'imebadilishwa', editing_msg:'Kuhariri ujumbe', electricity_l:'Umeme',
  earn_badge:'Pata beji ya kijani ya Mwenye nyumba Amethibitishwa — wapangaji huwaambia wanaothibitishwa kwanza', fav_t:'Vipendwa', favourites:'Vipendwa',
  favourites_d:'Vyumba ulivyohifadhi kwa baadaye', floor_finish:'Sakafu', floor_n:'Ghorofa',
  free_plan2:'Kutangaza ni bure bila kikomo — weka nyumba na mashamba mangapi unavyotaka. Inua 2 za kwanza ni bure.', full_w:'Imejaa', furnishing_l:'Vifaa',
  garbage_l:'Takataka', guide:'Mwongozo wa kuanza', guide_d:'Inafanyaje kazi — mwongozo wa siku yako ya kwanza',
  hot_shower:'Maji moto', id_photo:'Picha ya kitambulisho', inside_t:'Ndani ya chumba',
  joined:'amejiunga', key_facts:'Mambo muhimu', landlord_tools:'Zana za mmiliki',
  link_copied:'Kiungo kimenakiliwa', listing_deleted:'Tangazo limefutwa', listing_nf:'Tangazo halipatikani',
  location_hint:'Ramani ya Google hai — kila barabara, mtaa na duka vina jina. Gusa Satellite kuona compound na gate vizuri.', location_t:'Mahali', map_hint:'Ramani ya dunia hai — tembea nchi yoyote, barabara na maduka vina majina. Gusa nyumba hapa chini kuruka mahali pale.',
  map_ph:'Tafuta mahali — mf. Dubai Marina, London, Lagos', map_t:'Ramani ya nyumba duniani', may_removed:'Huenda imeondolewa.',
  msg_actions:'Vitendo vya ujumbe', msg_app:'Ujumbe ndani ya app', move_in_fees:'Ada za kuhamia',
  my_listings:'Tangazo zangu', my_listings_d:'Badilisha, weka alama imechukuliwa, au inua vyumba vyako', my_profile:'Wasifu wangu',
  name_ph:'mf. John Smith', new_b:'Mpya', new_conv:'Mazungumzo mapya',
  never_pay_d:'Tembelea nyumba na kumwona mmiliki au mlezi ana kwa ana kabla ya kutuma amana yoyote — pesa taslimu au benki.', never_pay_side:'Usitume amana kabla ya kuangalia chumba ana kwa ana.', no_acct_found:'Hakuna akaunti yenye jina hilo la mtumiaji.',
  no_chats_d:'Fungua tangazo lolote uguse "Ujumbe ndani ya app" kuanza kuzungumza na mmiliki.', no_chats_t:'Hakuna mazungumzo bado', no_favs_d:'Gusa kitufe Hifadhi kwenye tangazo lolote kukiweka hapa.',
  no_favs_t:'Hakuna vipendwa bado', no_houses_rad:'Hakuna nyumba ndani ya km {r} ya mahali hapa', no_list_d:'Weka chumba chako cha kwanza — inachukua dakika 2.',
  no_list_y:'Hakuna tangazo bado', no_pin_yet:'Mmiliki hajaipanga mahali ramani bado. Uliza mwelekeo kwenye chat.', no_b:'Hapana',
  none_b:'Hakuna', not_pinned_yet:'Nyumba hii haijapangwa ramani — uliza mmiliki kwenye chat', not_specified:'Haijaainishwa',
  not_verified_note:'Mmiliki haja thibitishwa bado. Angalia chumba ana kwa ana kabla ya kulipa chochote.', negotiable:'Inabadilishana', of_vacant:'kati ya {u} ziko wazi',
  open_gmaps:'Fungua Google Maps', open_listing:'Fungua tangazo', own_bath:'Bafu ya ndani',
  own_doc:'Waraka wa umiliki', own_kitchen:'Jiko la ndani', page_not_found:'Ukurasa haupatikani',
  page_not_found_d:'Huenda kiungo kiko makosa. Tumia urambazaji chini.', parking_l:'Maegesho', pets_l:'Wanyama',
  phone_cc:'weka code ya nchi yako', phone_ph:'mf. +254 712 345 678 au +44 7700 900123', place_nf:'Mahali hapapatikani — jaribu mji, eneo au barabara',
  post_listing:'Weka tangazo', post_new_d:'Nyumba na ardhi — bure, bila kikomo', post_new_l:'Weka tangazo jipya',
  pref_tenants:'Wapangaji unaopendelea', pricing_t:'Bei & masharti', privacy_d:'Peankey inavyotunza data yako',
  privacy_safety:'Faragha & usalama', profile_saved:'Wasifu umehifadhiwa', quick_actions:'Vitendo vya haraka',
  reason_l:'Sababu', removed_fav:'Imeondolewa kwenye vipendwa', reopen_all:'Fungua vyote',
  report_details:'Maelezo (si lazima)', report_ph:'Tuambie kuna nini kibaya…', report_send:'Tuma ripoti',
  report_sent:'Ripoti imetumwa. Timu yetu itaipitia.', report_t:'Ripoti tangazo hili', role_admin:'Msimamizi',
  role_landlord:'Mwenye nyumba', role_renter:'Mpangaji', saved_b:'Imehifadhiwa',
  saved_fav:'Imehifadhiwa kwenye vipendwa', saved_full:'Imehifadhiwa — vyote vimechukuliwa', saved_vac:'Imehifadhiwa — {n} ziko wazi',
  save_b:'Hifadhi', save_changes:'Hifadhi mabadiliko', sec_t:'Usalama & wapangaji',
  settings:'Mipangilio', share_b:'Shiriki', show_hint:'Onyesha kidokezo changu',
  signed_in_as:'Umeingia kama', signed_out:'Umetoka', signin_req:'Ni lazima kuingia',
  signin_req_d:'Ingia kuona vyumba ulivyohifadhi.', similar_h:'Nyumba zinazofanana', submit_verify:'Tuma kuthibitishwa',
  tank_l:'Tangi la maji', theme:'Mandhari', theme_dark:'Hali ya giza',
  theme_dark_s:'Giza', theme_light:'Hali ya mwanga', theme_light_s:'Mwanga',
  theme_sub:'Mwanga, giza, au fuata kifaa hiki', theme_sys:'Fuata kifaa', theme_sys_s:'Kifaa',
  type_l:'Aina', units_l:'Vyumba kwenye compound', upload_both:'Pakia picha zote mbili kwanza',
  user_f:'Mtumiaji', vac_this:'Ndiyo — hii', vac_zero:'0 — vyote vimechukuliwa',
  vacancy:'UPATIKANAJI', vacant_now:'Ziko wazi sasa', verify_docs:'Wamiliki waliothibitishwa hupata beji ya kijani kwenye kila tangazo — wapangaji huwashirikiana nao kwanza. Pakia picha ya kitambulisho chako cha serikali au pasipoti na uthibitisho wa umiliki (hati ya ardhi, bili ya maji/umeme, au barua iliyosainiwa na mmiliki wa eneo).',
  verify_profile:'thibitisha kwenye Wasifu wako', verify_sent:'Imetumwa! Msimamizi atapitia hati zako.', verify_t:'Uthibitisho wa mmiliki',
  v_approved:'Mmiliki amethibitishwa', v_none:'Haja thibitishwa', v_pending:'Uthibitisho unapitiwa',
  v_rejected:'Umekataliwa', view_b:'Ona', ver_ok:'Ame thibitishwa — beji ya kijani kwenye kila tangazo.',
  wardrobes:'Malo', water_l:'Maji', water_sched:'Ratiba ya maji',
  welcome_w:'Karibu', wifi_l:'WiFi', yes_b:'Ndiyo',
  yes_ensuite:'Ndiyo — ya ndani', yes_inside_unit:'Ndiyo, ndani ya chumba', you_deleted:'Umefuta ujumbe huu',
  msg_deleted:'Ujumbe umefutwa', type_msg:'Andika ujumbe…', username:'Jina la mtumiaji',
  username_ph:'herufi 3–20, namba au _', confirm_ph:'Andika neno la siri tena', hint_ph:'mf. jina langu la utoto + mwaka nilimaliza shule',
  pw_common:'Neno hili la siri rahisi sana — gumua zaidi', pw_mismatch:'Maneno ya siri hayalingani', forgot_t:'Kidokezo cha neno la siri',
  forgot_d:'Andika jina lako la mtumiaji, tutakuonyesha kidokezo ulichoweka wakati wa kufungua akaunti.', your_hint:'Kidokezo chako:', signout_d:'Maliza session kwenye kifaa hiki',
  nav_home:'Nyumbani', nav_search:'Tafuta', nav_map:'Ramani',
  nav_chats:'Mazungumzo', nav_post:'Weka', nav_profile:'Wasifu',
  nav_admin:'Msimamizi', signin:'Ingia', signout:'Toka',
  create_account:'Fungua akaunti', hero_title:'Tafuta nyumba duniani kote', hero_sub:'Vyumba, nyumba za kufaizi na za familia katika kila nchi — zungumza na mwenye nyumba moja kwa moja, angalia kwanza, lipa baadaye.',
  hero_ph:'Tafuta mji, eneo, alama…', how_t:'Peankey inafanyaje kazi', how1_t:'Tafuta & linganisha',
  how1_d:'Bei halisi, picha halisi, ramani kamili — Lagos, London, Dubai au mji wowote duniani.', how2_t:'Zungumza na mwenye nyumba', how2_d:'Tuma ujumbe au bonyeza WhatsApp — anakubali muda wa kuangalia nyumba. Hakuna mamlaka.',
  how3_t:'Angalia kwanza, lipa baadaye', how3_d:'Usitume pesa kabla ya kuona nyumba mwenyewe. Hiyo ni kanuni ya Peankey.', safety_home:'Peankey haikusanyi kodi. Malipo yote hufanyika ana kwa ana na mwenye nyumba. Ripoti kitu chochote kinachoshuku.',
  near_in:'Nyumba {c}', near_you:'Nyumba karibu nawe', around_you_t:'Nyumba zilizo karibu nawe',
  around_you_d:'Ruhusu eneo lako na Peankey itaonyesha nyumba zilizo wazi zenye kukaribiana nawe kwanza.', use_loc:'Tumia mahali nilipo', boosted_now:'Zilizoinuliwa sasa',
  newest_ww:'Mpya duniani', see_all:'Ona zote', open_map:'Fungua ramani',
  empty_country_t:'Hakuna nyumba {c} bado', empty_country_d:'Kuwa wa kwanza kuweka nyumba isiyo na mtu hapa — inachukua dakika 2.', have_house:'Una nyumba isiyo na mtu?',
  region_l:'Kaunti / mkoa', region_note:'kaunti, jimbo au mkoa', region_ph:'Chagua kaunti / mkoa yako', region_other:'Nyingine — andika', region_other_ph:'Andika jina la kaunti au mji…', region_other_hint:'Haipo kwenye orodha? Andika tu — wanaotafuta jina hilo wataona tangazo lako.', region_all:'Maeneo yote', optional_w:'si ya lazima', v_region:'Chagua kaunti / mkoa',
  region_auto_pin:'Pin hii iko katika kaunti ya {c} — wanunuzi wakibofya {c} wataiona', region_auto_town:'{t} iko katika kaunti ya {c} — wanunuzi wakibofya {c} wataiona', region_auto_none:'Wanunuzi wataiona kwa kutafuta "{t}"',
  all_countries:'Nchi zote', other_countries:'Nchi nyingine', region_reg_hint:'Ili app ifunguke nyumba za NCHI YAKO kwanza — kaunti na mikoa yake.',
  post_free:'Iweke Peankey na wapangaji wote duniani wauone — kutangaza ni bure bila kikomo, na inua 2 za kwanza ni bure.', i_am:'Mimi ni…', renter:'Ninatafuta nyumba',
  landlord_l:'Mwenye nyumba', full_name:'Jina kamili', whatsapp_l:'Namba ya WhatsApp',
  username_l:'Jina la mtumiaji', password_l:'Neno la siri', confirm_l:'Thibitisha neno la siri',
  hint_l:'Kidokezo cha neno la siri', hint_help:'Kinaonyeshwa kwako ukisahau. Usikitike sawa na neno la siri.', forgot:'Umesahau neno la siri?',
  no_acct:'Mgeni Peankey?', have_acct:'Una akaunti tayari?', pw_ph:'Herufi 8+ na kubwa, ndogo na namba',
  pw_len:'Herufi 8+', pw_case:'Kubwa & ndogo', pw_digit:'namba 0-9',
  pw_needs:'Nenosiri lako linahitaji vitu 4:', pw_notcommon:'si neno rahisi kubahatisha', pw_show:'Onyesha nenosiri',
  pw_hide:'Ficha nenosiri', phone_auto:'Code ya nchi yako imewekwa — gusa bendera kubadilisha', phone_ph_local:'mf. 712 345 678',
  dial_t:'Code ya nchi', dial_q:'Tafuta nchi au code…', dial_none:'Weka code',
  near_km_t:'Nyumba ndani ya km {r} kutoka kwako', near_km_empty:'Hakuna nyumba bado ndani ya km {r} kutoka kwako', near_km_d:'Hapa huonyeshwa tu nyumba unazoweza kutembelea binafsi — fungua ramani kupanua utafutaji wako.',
  pw_weak:'Dhaifu', pw_ok:'Wastani', pw_strong:'Imara',
  filters:'Vichujio', f_country:'Nchi', anywhere:'Dunia nzima',
  f_type:'Aina ya nyumba', f_price:'Bei', f_min:'Chini',
  f_max:'Juu', f_amen:'Huduma', f_sort:'Panga kwa',
  s_new:'Mpya (zilizoinuliwa kwanza)', s_near:'Zilizo karibu nami', s_low:'Bei: ndogo kwanza',
  s_high:'Bei: kubwa kwanza', water_incl:'Maji yamo', wifi_incl:'WiFi yamo',
  ens_own:'Bafu ya ndani', kit_own:'Jiko la ndani', parking_f:'Maegesho',
  guard_f:'Walinzi', backup_f:'Umeme wa akiba', found:'nyumba zimepatikana',
  nothing_m:'Hakuna iliyolingana', w_basics:'Msingi', w_location:'Mahali', w_land_basics:'Ardhi na mahali ilipo', w_land_price:'Bei na hati', type_hint_pick_kind:'Chagua Nyumba au Ardhi hapo juu kwanza — aina hizi zitabadilika',
  w_land_plot:'Ploti — wanunuzi huuliza kwanza', land_neg_check:'Bei inaweza kubishaniwa', gated_q:'Estate yenye gate / usalama',
  price_l:'Bei ya mauzo', v_price:'Andika bei ya mauzo', land_price_hint:'Bei ya mauzo — andika namba, koma zinajichora zenyewe (1,500,000 = milioni moja laki tano). Wanunuzi wanawasiliana nawe moja kwa moja — Peankey hachukui kamwe.',
  land_water_hint:'Wanunuzi huuliza kila mara: kuna maji kwenye ploti?', land_elec_hint:'Umeme umeunganishwa, au transformer iko karibu?',
  gm_t:'Weka alama ya mahali kamili kwenye Google Maps', gm_d:'Ili wanunuzi wone mahali kamili kwenye Google Maps — huchukua chini ya dakika moja, moja kwa moja kwenye simu yako.',
  gm_how_t:'Jinsi ya kupata link — hatua 4 rahisi', gm_s1:'Fungua programu ya <b>Google Maps</b>', gm_s2:'Pata mahali kamili — tafuta jina la mahali, au bonyeza na shikilia uweke <b>pin nyekundu</b>', gm_s3:'Nakili link — gusa <b>Share</b> → <b>Copy link</b>, au nakili link iliyo juu ya skrini', gm_s4:'Rudi hapa uweke link hapa chini',
  gm_open:'Fungua Google Maps', gm_link_ph:'Weka link yako ya Google Maps hapa…', gm_use_b:'Tumia link', gm_pinned:'Mahali pamewekwa alama — wanunuzi wataona kadi ya ramani kwenye tangazo lako.',
  gm_bad:'Link hiyo haina pin. Kwenye Google Maps: bonyeza na shikilia mahali → Share → Copy link, kisha weka link hiyo.', gm_resolving:'Ninasoma link…', gm_saved:'Link imehifadhiwa — wanunuzi wataona kitufe cha "View on Google Maps" kwenye tangazo lako.',
  loc_card_d:'Gusa ramani kufungua mahali kamili kwenye Google Maps — mwelekeo na satellite viko pale.',
  w_pricing:'Bei', w_utilities:'Huduma', w_inside:'Ndani',
  w_tenants:'Wapangaji', w_avail:'Upatikanaji', w_photos:'Picha',
  next:'Endelea', back:'Rudi', publish:'Weka tangazo',
  save_now:'Hifadhi sasa', rent_l:'Kodi', deposit_l:'Amana',
  floor_l:'Ghorofa', floor_hint:'Andika ghorofa yoyote — 0 au wazi = chini, -1 = chini ya ardhi. Ghorofa kubwa? Andika 14, 25, 40…', country_l:'Nchi',
  city_l:'Mji / eneo', rent_d:'Kodi', deposit_d:'Amana',
  avail_from:'Inapatikana kuanzia', contact_l:'Mawasiliano', verified:'Amethibitishwa',
  views:'viewi', save:'Hifadhi', cancel:'Ghairi',
  del:'Futa', edit:'Badilisha', send:'Tuma',
  loading:'Inapakia…', never_pay:'Usitume pesa kabla ya kuona nyumba mwenyewe.', report_l:'Ripoti',
  pick_lang:'Lugha', lang_suggested:'Lugha ya nchi yako', lang_all:'Lugha zote',
  lang_search:'Tafuta lugha…', st_users:'Watumiaji', st_landlords:'Wenye nyumba',
  st_listings:'Matangazo', st_avail_now:'Zinapatikana sasa', st_verif_wait:'Uthibitishaji unaosubiri',
  st_boosts:'Inua zinazoendelea', st_reports:'Ripoti zilizo wazi', st_views:'Jumla ya mitazamo',
  adm_notice:'Inua ni <b>bure wakati wa uzinduzi</b> — kichupo cha Inua kinaonyesha ni matangazo gani yameinuliwa kwa sasa. Beji za rangi ya machungwa kwenye <b>Uthibitishaji</b> na <b>Ripoti</b> zina maana kuna mtu anakusubiri.', err_b:'Hitilafu', tap_full:'Bofya kufungua kwa ukubwa kamili',
  adm_doc_hint:'Bofya hati kuifungua kwa ukubwa kamili. Linganisha uso na kitambulisho, na jina na hati ya umiliki.', approve_b:'Idhinisha', reject_b:'Kataa',
  adm_no_verif:'Hakuna uthibitishaji unaosubiri', adm_no_verif_d:'Maombi ya uthibitishaji ya wenye nyumba yataonekana hapa.', rej_verif_t:'Kataa uthibitishaji',
  reason_shown:'Sababu inayoonyeshwa kwa mwenye nyumba', rej_ph:'k.m. picha ya kitambulisho haiko wazi', rejected_toast:'Imekataliwa',
  approved_toast:'Imeidhinishwa — mwenye nyumba sasa amethibitishwa', adm_requested:'aliomba', adm_active_until:'inatumika hadi',
  adm_no_boosts:'Hakuna inua bado', adm_no_boosts_d:'Maombi ya inua na inua zilizo hai yataonekana hapa.', adm_on:'kwenye',
  adm_by:'kwa', adm_code:'Code ya M-Pesa', adm_sender:'Jina la mtuma', adm_pay_hint:'Hakikisha KES {a} imefika kwa namba ya Peankey ya M-Pesa — linganisha code au jina la mtuma, kisha idhinisha. Inua itatumika mwezi mzima.', adm_approve:'Idhinisha inua', adm_decline:'Kataa', adm_boost_ok:'Inua imeidhinishwa — hai kwa mwezi', adm_boost_no:'Ombi limekataliwa',
  adm_lstatus:'Hali ya tangazo:', hide_listing:'Ficha tangazo', del_forever:'Futa milele',
  dismiss_report:'Ondoa ripoti', adm_no_reports:'Hakuna ripoti zilizo wazi', adm_no_reports_d:'Ripoti za wapangaji zitaonekana hapa.',
  del_listing_forever_q:'Ufute tangazo hili milele?', adm_del_listing_d:'Litafutwa kabisa — tangazo hili, picha zake na kila mazungumzo kuhusu lito. HALITABAKI kwenye orodha yoyote, na ripoti itafungwa pamoja nalo. Hili haliwezi kutenduliwa.', deleted_for_good:'Kimefutwa kabisa',
  done_b:'Sawa', hide_b:'Ficha', restore_b:'Rejesha',
  adm_no_listings:'Hakuna matangazo', adm_no_listings_d:'Hakuna kilichotangazwa bado.', suspended_b:'Imesimamishwa',
  suspend_b:'Simamisha', unsuspend_b:'Acha kusimamisha', del_account:'Futa akaunti',
  del_acct_forever_q:'Ufute akaunti hii milele?', adm_del_user_d:'Mtumiaji na kila kitu anachomiliki kitafutwa — matangazo yake, picha zake na mazungumzo yake yote. HATATABAKI kwenye orodha. Hili haliwezi kutenduliwa.', acct_deleted_good:'Akaunti imefutwa kabisa',
  setup_tag:'Usanidi wa mara moja — linda jukwaa lako kabla ya wapangaji na wenye nyumba kujiunga.', setup_pill:'Usanidi wa mara moja', setup_h1:'Unda akaunti ya msimamizi',
  setup_sub:'Ukurasa huu unafanya kazi mara moja tu — akaunti ya kwanza kuundwa hapa inakuwa Msimamizi wa jukwaa. Fanya hivi mara moja tu unapoweka mfumo mtandaoni.', setup_name:'Jina la msimamizi', setup_name_ph:'k.m. Isaac',
  setup_phone_ph:'k.m. +2547… (msimbo wa nchi)', setup_user_ph:'admin', setup_go:'Unda admin & ingia',
  welc_to:'Karibu', welc_sk_sub:'Akaunti yako iko tayari — hivi ndivyo utakavyopata nyumba kwa usalama.', welc_ll_sub:'Akaunti yako iko tayari — hivi ndivyo utakavyopangisha kwa haraka na kwa usalama.',
  welc_scam_t:'Usitume pesa kabla ya KUONA nyumba.', welc_scam_d:'Hakuna amana, hakuna ada ya booking, hakuna kutenga nafasi — hakuna kitu. Tembelea nyumba kwanza, kisha lipa mwenye nyumba moja kwa moja.', welc_g1:'<b>Tafuta</b> — andika jina la mji au nchi kwenye sehemu ya kutafuta, au bofya <b>Tumia eneo langu</b> kuona kwanza nyumba zilizo wazi zilizo karibu nawe.',
  welc_g2:'<b>Fungua &amp; linganisha</b> — angalia picha, kodi, amana, maji na umeme kwenye kila tangazo kabla ya kuzungumza.', welc_g3:'<b>Zungumza</b> — tuma ujumbe kwa mwenye nyumba ndani ya app au kwa WhatsApp. Uliza chochote — lini kutembelea, kilichojumuishwa.', welc_g4:'<b>Tembelea &amp; angalia</b> — nenda uone nyumba mchana, kwa upendeleo ukiwa na rafiki. Mwenye nyumba wa kweli atashangilia hili.',
  welc_g5:'<b>Lipa baada ya kutembelea tu</b> — amana na kodi zinaenda moja kwa moja kwa mwenye nyumba, si kwa njia ya Peankey.', welc_flags_t:'Ishara za hatari — acha kabisa', welc_f1:'Yeyote anayekuharakisha kutuma pesa kwa nyumba usiyoiiona.',
  welc_f2:'Hadithi za “Lipa kwanza ili kuweka nafasi”, au kodi ya bei ndogo mno kwa eneo hilo.', welc_f3:'Kukataa simu ya video au kutembelewa ana kwa ana.', welc_report:'Umeona tangazo la uongo? Lifungue kisha ubofye <b>Ripoti</b> — kila ripoti hukaguliwa na msimamizi.',
  welc_find_btn:'Tafuta nyumba karibu na mimi', welc_ll_t:'Hatua zako 4 za kupangisha kwa haraka zaidi', welc_l1:'<b>Jithibitishe</b> — Wasifu → uthibitishaji: pakia kitambulisho chako na picha ya umiliki. Msimamizi anaidhinisha, unapata beji ya kijani. Wapangaji wanaamini beji — wenye nyumba waliothibitishwa hupata mazungumzo mengi zaidi.',
  welc_l2:'<b>Tangaza nyumba yako</b> — bofya <b>Tangaza tangazo jipya</b>: hatua 8 za haraka. Chagua nchi & mji, weka alama kamili ya lango lako kwenye ramani, ongeza picha 3+ za wazi za mchana.', welc_l3:'<b>Inua</b> — kubofya mara moja kunaweka tangazo lako <b>juu kwa siku {n}</b> kwa kila anayetembelea nchi yako. Inua 2 za kwanza ni bure; baada ya hapo KES 200 kwa M-Pesa Kenya (bure nje ya Kenya).', welc_l4:'<b>Jibu kwa haraka</b> — nyumba ambazo mwenye nyumba anajibu kwa haraka hupangwa haraka zaidi. Mazungumzo huja kwenye kichupo chako cha Mazungumzo.',
  welc_ll_note:'<b>Kuwa mwenye nyumba wapangaji wanaomwamini:</b> usiombe pesa kabla ya kutembelea, na kukutana na wapangaji nyumbani mchana. Peankey hikusanya pesa kwa niaba yako kamwe.', welc_post_btn:'Tangaza nyumba yangu ya kwanza', welc_verify_btn:'Nithibitishe',
  ll_only_t:'Wenye nyumba tu', ll_only_d:'Ni akaunti za wenye nyumba pekee zinazoweza kutangaza. Fungua akaunti ya mwenye nyumba ili kutangaza vyumba vyako.', cant_edit:'Haiwezi kuhariri',
  not_yours:'Si tangazo lako.', step_of:'Hatua {n}/8', title_l:'Kichwa cha tangazo',
  title_ph:'k.m. Chumba 1 chenye mwanga — Dubai Marina', country_note:'(wapangaji hutafuta na kuchuja kwa nchi)', choose_country_ph:'Chagua nchi…',
  city_ph:'k.m. Nanyuki, Nakuru, London', boost_target_hint:'Inua zinalenga nchi — wapangaji wanaotembelea {c} huona nyumba zilizoinuliwa juu.', units_hint:'Wapangaji huona hivi hasa — ni vyumba tupu ngapi vinavyopatikana kwa kuhamia sasa hivi. Sasisha idadi wakati wowote kwenye <b>Matangazo yangu</b> kadiri vyumba vinapojaa.',
  units_vac_l:'Ni vyumba tupu ngapi vinavyopatikana?', floor_ph:'k.m. 0 = ghorofa ya chini, 14 = ghorofa ya 14 (namba yoyote inafaa)', area_l:'Eneo / mtaa (si lazima)',
  area_ph:'k.m. Marina, Downtown, Block C', landmark_l:'Alama iliyo karibu (si lazima)', landmark_ph:'k.m. kinyume na mall, karibu na stesheni ya metro',
  pin_exact_t:'Weka alama ya mahali kamili kwenye Google Maps', pin_exact_d:'Vuta pin nyekundu hadi lango la ploti yako — au bofya ramani naye pin huaruka hapo. Hii ni ramani ile ile ya Google wapangaji wanaoona kwenye tangazo lako. Badilisha kuwa <b>Satellite</b> kuona nyumba na malango kwa uwazi.', pick_q_ph:'Tafuta mahali, k.m. {t}',
  search_b:'Tafuta', use_loc_cur:'Tumia eneo langu la sasa', opt_lat:'lat (si lazima)',
  opt_lng:'lng (si lazima)', period_l:'Kipindi cha malipo', fees_l:'Ada za kuingia (si lazima)',
  fees_ph:'k.m. Kuunganisha maji {s}20 — au "Hakuna"', dep_ph:'iache wazi kama hakuna', negotiable_check:'Kodi inaweza kubishaniwa',
  terms_l:'Masharti ya malipo & kanuni za nyumba (si lazima)', terms_ph:'k.m. Kodi inalipwa ifikapo tarehe 5 ya mwezi. Amana ya mwezi mmoja.', water_cost_l:'Gharama ya maji',
  water_cost_ph:'k.m. {s}10 kwa mwezi — si lazima', wsched_l:'Ratiba ya maji (kama yanagawiwa)', wsched_ph:'k.m. Jumanne & Ijumaa jioni',
  tank_q:'Ina tangi la kuhifadhi / la akiba?', elec_cost_l:'Gharama ya umeme', elec_cost_ph:'k.m. {s}15 kwa mwezi, inashirikishwa — si lazima',
  prepaid_hint:'Mita ya kulipia mapema? Iache gharama wazi — kila mpangaji anajilipia mita yake mwenyewe.', wifi_cost_l:'Gharama ya WiFi', wifi_cost_ph:'k.m. {s}15 kwa mwezi ikishirikishwa — si lazima',
  wifi_prov_l:'Mtoa huduma wa WiFi (si lazima)', wifi_prov_ph:'k.m. Starlink, Jio, Comcast, ISP ya karibu', ens_q:'Bafu la binafsi (en-suite)?',
  kit_q:'Jiko binafsi ndani ya chumba?', park_q:'Eneo la kuweka gari lipo?', balc_q:'Balkoni?',
  ceil_q:'Bodi ya silingi?', ward_q:'Kabati za nguo zilizojengwa ndani?', shower_q:'Shower ya maji ya moto?',
  sec_choose:'Usalama (chagua zote zinazohusika)', pref_l:'Wapangaji unaopendelea (si lazima)', pref_hint:'Nyumba hii inafaa nani zaidi — iache kama Yeyote kama hakuna upendeleo',
  pets_q:'Wanyama wa kipenzi wanaruhusiwa?', avail_hint:'Chagua "Inapatikana sasa" kama chumba kiko wazi leo.', contact_l2:'Simu / WhatsApp ya mawasiliano (si lazima)',
  contact_ph:'Weka msimbo wa nchi, k.m. +44 7700 900123', phone_priv:'Namba yako inaonyeshwa kwa watumiaji walioingia tu. Peankey hikusanya malipo yoyote kwa niaba yako kamwe.', photos_l:'Picha (1–8) — picha ya kwanza ndiyo jalada, ongeza hadi 8 wakati wowote',
  photos_hint:'Picha zinabanishwa kwenye kivinjari chako kabla ya kupakiwa. Weka picha za wazi za mchana — matangazo yenye picha nzuri hupata mazungumzo mara 3 zaidi.', review_t:'Kagua', editing_hint:'Unahariri — ruka hadi sehemu yoyote hapo juu kisha hifadhi kutoka hapo. Hakuna haja ya kupita hatua zote 8.',
  v_title:'Weka kichwa kwa tangazo lako (angalau herufi 4)', v_ptype:'Chagua aina ya nyumba', v_country:'Chagua nchi',
  v_city:'Andika mji au eneo', v_rent:'Andika kodi', v_phone:'Weka namba ya simu sahihi ya mawasiliano',
  v_photos:'Weka picha 1 angalau', spot_pinned:'Mahali pamewekwa alama — wapangaji wataona mahali hiki kamili kwenye ramani.', spot_tip:'<b>Kidokezo:</b> chagua nchi & mji kwenye Hatua 1 ili wapangaji waweze kuipata.',
  pin_moved:'Pin imehamishwa — mahali pamehifadhiwa', geo_unsupported:'Kifaa hiki hakihimidi huduma ya eneo', getting_loc:'Inapata eneo lako…',
  loc_fail:'Haikuweza kupata eneo lako — angalia ruhusa ya eneo', searching:'Inatafuta…', place_nf2:'Mahali hapapatikani — jaribu ramani au GPS badala yake',
  map_load_fail:'Ramani haikupakiwa — angalia muunganisho wako wa intaneti kisha fungua tena hatua hii.', cover_b:'Jalada', add_photo:'Ongeza picha',
  max_photos:'Kiwango cha juu: picha 8', rev_title:'Kichwa', area_s:'Eneo',
  n_added:'{n} zimeongezwa', saving:'Inahifadhi…', publishing:'Inatangaza…',
  listing_updated:'Tangazo limesasishwa', listing_published:'Tangazo limetangazwa!', w_photos_pub:'Picha & kutangaza',
  w_avail_contact:'Upatikanaji & mawasiliano', boost_owner_only:'Ni mmiliki tu anaweza kuinua tangazo hili.', boost_title:'Inua "{t}"',
  boosted_until_c:'Tangazo hili limeinuliwa hadi <b>{d}</b> — wapangaji wanaotembelea <b>{c}</b> huiona juu kabisa.', boost_what_t:'Inua hufanya nini', boost_what_d:'Tangazo lako linaruka <b>juu kabisa ya matokeo kwa {c}</b> kwa beji ya rangi ya machungwa ya BOOSTED kwa siku {n} — kwenye ukurasa wa mwanzo, matokeo ya utafutaji na ramani kwa kila mtu anayetembelea {c}. Wapangaji wa nchi nyingine hawaathiriki isipokuwa wakitafuta {c} wenyewe. Matangazo yaliyoinuliwa hupata mitazamo na mazungumzo mengi zaidi.',
  boost_free_t:'Inua bure', boost_free_d:'Hakuna malipo — bofya mara moja nayo iko hai kwa mwezi.', free_left_d:'Hakuna malipo — inua 2 za kwanza ni bure na hii ni yako. Bofya mara moja nayo iko hai kwa mwezi.', boost_btn:'Inua bure kwa siku {n}',
  boost_pend_n:'Malipo yamepokelewa — tunasubiri msimamizi athibitishe malipo yako ya M-Pesa. Inua yako ianzwa mara moja baada ya uthibitisho.',
  boost_pay_t:'Jinsi ya kulipa — KES {a} kwa siku {n}',
  boost_pay_s1_t:'Fungua M-Pesa', boost_pay_s1_d:'Nenda kwa Send Money (Pochi / Tuma kwa simu).',
  boost_pay_s2_t:'Tuma KES {a}', boost_pay_s2_d:'Kwa namba <b>{num}</b> — <b>{nm}</b>.',
  boost_pay_s3_t:'Thibitisha hapa chini', boost_pay_s3_d:'Weka code ya uthibitisho wa M-Pesa au jina ulilotuma nayo, kisha bonyeza "Nimetuma pesa". Msimamizi atawasha inua yako.',
  boost_code_l:'Code ya uthibitisho wa M-Pesa (haraka zaidi — copy kutoka SMS)', boost_name_l:'Jina pesa ilitumwa nayo (kama hukumbuki code)', boost_name_ph:'k.m. Grace Wanjiru — jina kwa M-Pesa',
  boost_paid_btn:'Nimetuma pesa', boost_pay_where:'Malipo yanakwenda moja kwa moja kwa <b>{nm}</b>, si kwa Peankey.', boost_need_trail:'Weka code ya M-Pesa au jina ulilotuma nayo — msimamizi anahitaji moja kupata malipo yako', boost_sent_toast:'Imetumwa! Msimamizi athibitishe malipo yako hivi karibuni.', boost_paid_n:'Inua — 2 za kwanza ni bure',
  boost_safety:'Kodi na amana HAZILIPWI kwa njia ya jukwaa hili — tembelea nyumba kwanza kila wakati.', back_to_listing:'Rudi kwenye tangazo', boost_active:'Inua iko hai kwa siku {n}!',
  worldwide:'Dunia nzima', map_fail_t:'Ramani haikupakiwa.', map_fail_d:'Angalia muunganisho wako wa intaneti kisha pakia upya.',
  pv_store_t:'Tunachohifadhi', pv_store_d:'Jina lako la mtumiaji, jina lako, namba yako ya simu/WhatsApp, wadhifa wako, na — kwa wenye nyumba — hati za uthibitishaji unazopakia. Picha na maelezo ya matangazo unayotangaza. Ujumbe unaotuma kwenye mazungumzo. Hakuna kitu kingine. Hakuna barua pepe, hakuna pikseli za kufuatilia.', pv_seen_t:'Nani anaweza kuiona',
  pv_seen_d:'Maudhui ya matangazo ni ya umma. Namba yako ya simu inaonyeshwa kwa watumiaji walioingia kwenye matangazo yako na kwenye mazungumzo ili wapangaji waweze kukufikia. Hati zako za uthibitishaji zinaonekana kwa msimamizi pekee. Mazungumzo yanaonekana kwako na mtu mwingine tu. Ukishiriki eneo lako, linabaki kwenye kifaa chako — halitumwi kwa seva zetu kamwe.', pv_rule_t:'Kanuni ya dhahabu', pv_rule_d:'Peankey hukusanya kodi, amana au malipo yoyote kamwe. Mambo yote ya pesa hufanyika ana kwa ana baada ya kutembelea nyumba. Kama mtu yeyote anakuomba ulipe kwa app au kabla ya kutembelea, mripoti.',
  pv_data_t:'Ulinzi wa data', pv_data_d:'Tunakusanya data ndogo tu inayohitajika kuendesha huduma. Unaweza kuomba data yako ifutwe wakati wowote — wasiliana na msimamizi wa tovuti.', within_l:'Ndani ya:',
  any_t:'Yoyote', loading_map:'Inapakia ramani…', map_empty_t:'Hakuna kitu kwenye ramani bado',
  map_empty_d:'Nyumba zilizowekewa alama zitaonekana hapa — jaribu eneo kubwa zaidi au mji mwingine.', search_fail:'Utafutaji umeshindikana', try_again:'Jaribu tena',
  allow_loc_first:'Ruhusu eneo kwanza — bofya "Tumia eneo langu la sasa" kwenye ukurasa wa mwanzo', cta_boost_d:'gusa mara moja kunaweka tangazo <b>juu kwa siku {n}</b> kwa kila anayetembelea nchi yako — inua 2 za kwanza ni bure, kisha KES 200 kwa M-Pesa Kenya (bure nje ya Kenya).', qr1:'Je, bado inapatikana?',
  qr2:'Naweza kuitembelea wikendi hii?', qr3:'Gharama ya jumla ya mwezi ni ngapi?', qr4:'Je, maji yamemo kwenye kodi?',
  qr5:'Ndiyo, inapatikana.', qr6:'Unapenda kuja kuitembelea lini?', qr7:'Kutembelea: Jumatatu–Jumamosi, 8 AM – 6 PM.',
  qr8:'Amana ni kodi ya mwezi mmoja.', geo_no_browser:'Kivinjari chako hakihimidi huduma ya eneo', loc_denied:'Ruhusa ya eneo imekataliwa — badala yake chagua mji wako hapa chini',
  no_country:'Hakuna nchi inayolingana na "{q}"', card_all_occ:'Vyumba vyote {u} vimekaliwa', card_occupied:'Kimekaliwa',
  hide_b:'Ficha', show_b:'Onyesha', hidden_pill:'Imefichwa — wapangaji hawauoni',
  hide_q:'Ufiche tangazo hili?', hide_d:'Hakuna mtumiaji auutaona popote — utafutaji, ramani au kiungo chake. Kitaendelea kuonekana hapa kwenye Orodha yangu na unaweza kulionyesha tena kwa Onyesha.',
  hidden_toast:'Tangazo limefichwa — ni wewe tu unauona', shown_toast:'Tangazo lipo hai tena — wapangaji wanauona',
  del_forever:'Futa kabisa', del_forever_d:'Kila kitu kinachohusiana nalo kitafutwa — tangazo, picha zake, mazungumzo yake, vipendwa na boosts. Hakuna kurejesha. Ukitaka kuliondoa machoni tu kwa muda, tumia Ficha badala yake.',
  del_gone:'Tangazo limefutwa kabisa',
  vac_updating:'Nasasisha upatikanaji…', net_fail:'Mtandao una shida — upatikanaji haujahifadhiwa. Jaribu tena.',
  report_hidden_t:'Ripoti imetumwa — tangazo hilo limefichwa mpaka msimamizi aiangalie.',
  owner_hidden_t:'Tangazo hili limefichwa.', owner_hidden_d:'Hakuna mtumiaji auutaona popote. Lioneshe tena kutoka',
  card_vac_of:'{v} kati ya {u} viko wazi', badge_all_occ:'VYOTE VIMEKALIWA', badge_vacant:'WAZI',
  badge_of:'kati ya {u}', ta_now:'sasa hivi', ta_m:'dakika {n} zilizopita',
  ta_h:'masaa {n} yaliyopita', ta_d:'siku {n} zilizopita', ta_away:'bado {d}',
  fl_ground:'Ghorofa ya chini', fl_basement:'Chini ya ardhi', fl_basement2:'Chini ya ardhi 2',
  fl_nth:'Ghorofa ya {n}', now_b:'Sasa', sat_b:'Satellite',
  per_mo:'mwezi', per_sem:'semester', per_yr:'mwaka',
  am_water:'Maji yamemo', am_power:'Umeme umemo', am_ensuite:'En-suite',
  am_kitchen:'Jiko binafsi', am_parking:'Maegesho', am_backup:'{x} ya akiba',
  am_guard:'Mlinzi', v_single_room:'Chumba Kimoja', v_bedsitter:'Bedsitter',
  v_studio:'Studio', v_1_bedroom:'Chumba cha kulala 1', v_2_bedroom:'Vyumba vya kulala 2',
  v_3_bedroom:'Vyumba vya kulala 3', v_4_bedroom:'Vyumba vya kulala 4+', v_apartment:'Fleti',
  v_house:'Nyumba', v_villa:'Vila', v_furnished:'Imewekewa vifaa',
  v_semi_furnished:'Imewekewa vifaa vya kiasi', v_unfurnished:'Haijawekewa vifaa', v_per_month:'Kwa Mwezi',
  v_per_year:'Kwa Mwaka', v_included_in_rent:'Yamejumuishwa kwenye kodi', v_pay_separately:'Inalipwa kando',
  v_rationed:'Yanagawiwa', v_own_meter:'Mita binafsi', v_shared_meter:'Mita ya pamoja',
  v_prepaid:'Prepaid', v_available_but_paid_separately:'Inapatikana lakini inalipwa kando', v_not_available:'Haipatikani',
  v_included:'Yamejumuishwa', v_not_included:'Hayajajumuishwa', v_solar:'Solar',
  v_generator:'Jenereta', v_anyone:'Yeyote', v_family:'Familia',
  v_singles_couples:'Wanaoishi peke yao / wanandoa', v_working_professionals:'Wafanyakazi', v_paved_tarmac:'Barabara ya lami',
  v_gravel_dirt:'Kokoto / udongo', v_footpath_only:'Njia ya miguu pekee', v_guard:'Mlinzi',
  v_gate_lock:'Kufuli la lango', v_cctv:'CCTV', v_available_now:'Inapatikana sasa',
  v_within_a_week:'Ndani ya wiki moja', v_within_a_month:'Ndani ya mwezi mmoja', v_next_month:'Mwezi ujao',
  v_pick_a_date:'Chagua tarehe…'
}
};
// ---- lazy language packs ----
// English + Kiswahili ship inline (Kenya is the home market — Swahili must be
// instant). Every other language is one small file under /js/lang/, loaded the
// moment it is picked. Until a pack lands t() falls back to English, so a slow
// or failed download can never blank the app — it just shows English.
function ensureLang(l) {
  return new Promise(res => {
    try {
      if (!l || l === 'en' || !LANGS[l] || I18N[l]) return res();
      if (document.getElementById('lang-pack-' + l)) return res(); // already loading
      const s = document.createElement('script');
      s.id = 'lang-pack-' + l;
      s.src = '/js/lang/' + l + '.js';
      s.onload = () => res();
      s.onerror = () => res(); // pack failed — stay English, never blank
      document.head.appendChild(s);
    } catch (e) { res(); }
  });
}
function currentLang() {
  try { const v = localStorage.getItem('pk_lang'); if (v && LANGS[v]) return v; } catch (e) {}
  return '';
}
function t(k, vars) {
  const lang = currentLang();
  const dict = lang && I18N[lang] ? I18N[lang] : null;
  let s = (dict && dict[k] != null) ? dict[k] : STR[k];
  if (s == null) s = k;
  if (vars) for (const [p, v] of Object.entries(vars)) s = s.replace('{' + p + '}', v);
  return s;
}
function autoLang(cc) {
  // CHANGED per owner decision: the app ALWAYS opens in English — no country
  // auto-switch, not even Swahili in Kenya. The globe button (settings) is the
  // only way to change language; it still shows "Suggested for your country".
  return false;
}
function setLang(l, inPlace) {
  try { if (l && LANGS[l]) localStorage.setItem('pk_lang', l); else localStorage.removeItem('pk_lang'); } catch (e) {}
  applyI18n(); // html lang + rtl direction right away
  // pull the language pack first (non-en/sw): labels re-translate on arrival
  ensureLang(l);
  if (inPlace && typeof route === 'function') {
    // Re-render the page BEHIND the modal in place — NO location.reload(), so an
    // open language picker survives with every option still visible (owner rule:
    // after changing language the options must not disappear).
    try { route(); return; } catch (e) { /* fall through to the reload */ }
  }
  location.reload(); // fallback for callers outside the picker
}
function applyI18n() {
  const lang = currentLang() || 'en';
  const meta = LANGS[lang] || LANGS.en;
  document.documentElement.lang = lang;
  document.documentElement.dir = meta.dir; // rtl flips the whole layout for Arabic/Urdu/Persian
}
// the globe button — redesigned picker: suggested-for-your-country card first,
// then a searchable list (native name + English name + RTL tag + check mark).
// Selecting a language applies it IN PLACE (no reload): the check moves, every
// label in the picker re-translates, and all options stay right where they were.
function openLangPicker() {
  const cc = (state && state.cc) || '';
  const sug = defaultLangOfCc(cc);
  const hasSug = sug !== 'en' && !!LANGS[sug];
  let q = '';
  const row = k => `<button type="button" class="lrow${currentLang() === k ? ' on' : ''}" data-lang="${k}">
    <b class="l-nat">${LANGS[k].nat}</b><small class="l-eng">${LANGS[k].eng}</small>
    ${LANGS[k].dir === 'rtl' ? '<span class="mini-tag">RTL</span>' : ''}
    <span class="l-check">${currentLang() === k ? ic('check') : ''}</span></button>`;
  const sugRow = () => hasSug ? `<button type="button" class="lrow sug${currentLang() === sug ? ' on' : ''}" data-lang="${sug}">
    ${flagImg(countryOfCc(cc))}<b class="l-nat">${LANGS[sug].nat}</b><small class="l-eng">${LANGS[sug].eng}</small>
    <span class="l-check">${currentLang() === sug ? ic('check') : ''}</span></button>` : '';
  const body = () => `
    <h3>${esc(t('pick_lang'))}</h3>
    ${sugRow()}
    <input class="inp" id="lp-q" placeholder="${esc(t('lang_search'))}" style="margin:10px 0 12px" autocomplete="off">
    <p class="hint-t">${esc(t('lang_all'))} · ${Object.keys(LANGS).length}</p>
    <div id="lp-list" style="max-height:44vh;overflow:auto;margin-top:8px;padding-right:2px">${Object.keys(LANGS).filter(k => !q || LANGS[k].nat.toLowerCase().includes(q) || LANGS[k].eng.toLowerCase().includes(q) || k.startsWith(q)).map(row).join('') || `<p class="hint-t" style="padding:14px;text-align:center">${esc(q)}</p>`}</div>`;
  const bind = m => {
    m.querySelectorAll('[data-lang]').forEach(b => b.onclick = () => {
      setLang(b.dataset.lang, true); // page re-renders in place — modal stays open
      m.innerHTML = body();          // rebuild picker: check moves, labels translate, options NEVER disappear
      bind(m);
      const nq = m.querySelector('#lp-q'); if (nq) nq.oninput = () => { q = nq.value.trim().toLowerCase(); m.querySelector('#lp-list').innerHTML = Object.keys(LANGS).filter(k => !q || LANGS[k].nat.toLowerCase().includes(q) || LANGS[k].eng.toLowerCase().includes(q) || k.startsWith(q)).map(row).join('') || `<p class="hint-t" style="padding:14px;text-align:center">${esc(q)}</p>`; };
    });
  };
  modal(body(), m => {
    bind(m);
    const qi = m.querySelector('#lp-q');
    qi.oninput = () => { q = qi.value.trim().toLowerCase(); m.querySelector('#lp-list').innerHTML = Object.keys(LANGS).filter(k => !q || LANGS[k].nat.toLowerCase().includes(q) || LANGS[k].eng.toLowerCase().includes(q) || k.startsWith(q)).map(row).join('') || `<p class="hint-t" style="padding:14px;text-align:center">${esc(q)}</p>`; };
  });
}
