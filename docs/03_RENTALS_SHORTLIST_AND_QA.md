# Rentals Shortlist, Live Pricing & QA Audit Log (W3: Apr 16–19, 2027, 9 Guys)

Source dataset: `/home/stefan/Projects/airbnb/tahoe-cabin-finder/data/baja_all_listings.json` (2,165 listings scraped `2026-11-21`), plus **live Playwright/Chromium Airbnb checkout verification** on `2026-11-27` for `2027-04-16` to `2027-04-19` (`adults=9`).

---

## 0. LOCKED HOUSE: Real del Mar Ocean-View Estate (`776948512391848224`)
Per Stefan's final criteria (**Pool Table is a must**, bartender-friendly bar setup is ideal, **A/C & Heating ignored**):

- **Property:** [Beautiful House with Ocean and Mountain View](https://www.airbnb.com/rooms/776948512391848224?adults=9&check_in=2027-04-16&check_out=2027-04-19) — **Real del Mar** (24/7 guard-gated community, **~20 min south of PedEast**, **~60 min north of Ensenada Harbor**)
- **Size & Rating:** **`5 BR / 11 beds / 3.5 BA` (cap 16)** · **`4.97★` (72 reviews)**
- **Live Price (`Apr 16–19, 2027`, 9 guests):** **`$3,345` total incl. Airbnb & cleaning fees** *(down from `$3,935` pre-price-check; add ~20% MX lodging/IVA taxes -> **`~$420–$445/dad`**)*
- **House Entertainment & Bartender Setup:**
  - **Pool Table + Mini Golf + Private 24h Hot Tub + Fire Pit**
  - **Outdoor Cocktail Kiosk:** Bar w/ sink, BBQ grill & wood-burning oven
  - **Lounge & AV:** 2 living rooms, HDTV w/ Apple TV, HBO Max, Disney+, Prime, Netflix, standard cable + Bluetooth/AUX sound system
  - Central A/C & heating upstairs, 2 fireplaces (`$100` optional gas)
- **Operational Notes & Caveats:**
  - **3.5 baths** across 9 guys (coordinate morning showers); basement bedrooms use floor fans (no heating).
  - **8 exterior security cameras**, HOA quiet hours, no live music.
  - **~60 min north of Ensenada Harbor** -> plan **~6:15 AM Saturday Sprinter departure** for Sergio's 12-Pack (requesting 7:30–8:00 AM boat start).

---

## 1. Live Airbnb W3 Check (`Apr 16–19, 2027`, 9 Adults — Nov 27, 2026 Run)
Live headless browser checks proved Nov 21 static scraped base rates diverged significantly on several properties:
- **`776948512391848224` (Real del Mar Estate — LOCKED):** **`$3,345`** live 3-nt incl. fees (`5 BR / 11 bd / 3.5 BA`, Pool Table + Cocktail Kiosk Bar + 24h Hot Tub).
- **`48888016` (Casa del Angel — `A5`):** **`$2,211`** live 3-nt (`6 BR / 9 bd / 7 BA`, Playa Hermosa, pool, no pool table).
- **`21882661` (The Point House — `A6`):** **`$1,550`** live 3-nt (`5 BR / 9 bd / 4 BA`, Playa Hermosa, bar, no pool/hot tub/pool table).
- **`986410379462136175` (Plaza Del Mar Home — `S1`):** **`$2,439`** live 3-nt (`6 BR / 9 bd / 5.5 BA`, La Misión, 75" TV, shared HOA pool).
- **`721905457426434150` (Triton's Place — `B4`):** Jumped from `$719/nt` raw to **`$5,890`** live 3-nt.
- **Other Live-Checked Candidates (`Apr 16–19, 2027`, 9 guests):**
  - `1642149147276430886`: `$2,690` live | `51508790`: `$2,397` live | `5337823`: `$2,150` live | `1155369575488804824`: `$1,988` live | `1078234283306643800`: `$1,024` live | `659646893948879133`: `$1,021` live
  - `14265498` (*Villa Crucero*): `$1,500` live (**host lives upstairs** — eliminated)
  - `735583464648349650` (*Gran Casa del Sol* — `A9`): `$1,038` live, **only 2 bathrooms confirmed** across 17 beds (too tight for 9 dads)

---

## 2. Historical Runner-Up Reference (`A5`, `A6`, `B4`, `S1` Before Real del Mar Lock)

**QA Gate Applied:** All finalists below are confirmed open on `2027-04-16` through `2027-04-19` (`available: true`, `availableForCheckin/Checkout: true`), have `Smoke alarm`, `Carbon monoxide alarm`, `Essentials`, `Washer`, `Dryer`, and `Hot water` active in JSON metadata, and are single-compound properties with verified bathroom counts. Where a finalist has an explicit metadata gap (e.g., `A5` missing `Heating` & `A/C`), it is flagged directly below for mandatory host confirmation before booking.

| Code | Property & Link | Area / Drive to Port | BR / Beds / BA / Cap | Rating (Rev) | Raw Base/Nt | Est. All-In / Dad (9) | Key Perks & Critical Dad Caveats |
| :--- | :--- | :--- | :--- | :---: | :---: | :---: | :--- |
| **A5** | [Casa del Angel](https://www.airbnb.com/rooms/48888016) | Playa Hermosa (gated Rincón del Mar), ~10m | **6 BR / 9 bd / 7 BA** / 14 | 4.98★ (115) **Guest Favorite** | $672 | **~$300–$325** | **7 BA (zero bath bottleneck)**, private pool (Jan–Nov), 2 living rms, 24/7 guard, dedicated workspace. **Caveats:** `Heating` & `A/C` marked *Not included*; bed sizes NOT listed; HOA quiet hours unspecified; exterior camera metadata contradiction (`available: false` yet subtitle mentions exterior-only cameras). |
| **A6** | [The Point House](https://www.airbnb.com/rooms/21882661) | Playa Hermosa (steps to Costco/Macroplaza), ~10m | **5 BR / 9 bd / 4 BA** / 16 | 4.86★ (114) **Guest Favorite** | $471 | **~$215–$235** | **100% QA-clean (`A/C` + `Heating` + `Smoke alarm` + `Essentials`)**, bar, fireplace, 4-car garage, 2 living rms. **Caveats:** **No pool / no hot tub for post-boat recovery**; **4 BA bottleneck** for 9 dads; bed sizes NOT listed. |
| **B4** | [Triton's Place](https://www.airbnb.com/rooms/721905457426434150) | Puerto Nuevo / Primo Tapia, **~50m N** | **7 BR / 16 bd / 7 BA** / 16 | 4.82★ (28) **Superhost** (`Value: 4.4`) | $719 | **~$335–$360** *(+heat & shuttle)* | **100% QA-clean (`A/C` + `Heating` + `Smoke alarm` + `Essentials`)**, **82" HDTV (Playoffs!)**, infinity pool + **2 jacuzzis**, volleyball, bonfire, NO ext. cameras, night guard. **Hidden Cost & Commute Penalties:** **Pool heating extra (`$300–$1,500`/stay, quote req.) + jacuzzis `$70/day`**; **50-min harbor commute** forces **4:45 AM boat wake-up** + **`+$50–$100+/dad` extra Ensenada shuttle cost**; reduced-rate fine print on essentials. |
| **S1** *(Sleeper)* | [Big Beautiful Plaza Del Mar Home](https://www.airbnb.com/rooms/986410379462136175) | La Misión (Plaza del Mar Arcos), **~30–35m N** | **6 BR / 9 bd / 5.5 BA** / 16 | 4.94★ (34) **Guest Favorite** | $734 | **~$330–$360** *(+shuttle)* | **Newly surfaced QA-clean 6BR sleeper (`Heating` + `Smoke alarm` + `Essentials` + `W/D`)**: **75" HDTV**, private-space desk w/ laptop stand, dining table for 10, all 6 BRs have private baths, exact bed sizes verified. **Caveats:** `A/C` *Not included*; **shared HOA pool** (`10 AM–9 PM`, **unheated**); daytime construction noise warning (`8 AM–6 PM`); Ring doorbell camera; ~30–35m N of harbor (`+$30–$60+/dad` shuttle vs. Ensenada). |

---

## 2. Full W3 Sleeper Scan Results (6 Target Coastal Zones)

Ran Python scan across all 2,165 listings in `baja_all_listings.json` using the repo's `classify_neighborhood()` definitions for `el_sauzal_san_miguel`, `ensenada_playa_hermosa`, `estero_beach`, `bajamar_salsipuedes`, `la_mision_la_fonda`, and `puerto_nuevo_cantamar` filtered for `W3` open (`2027-04-16` to `2027-04-19`), `maxGuestCapacity >= 9`, `beds >= 8`, `bedrooms >= 5`, `baths >= 4`, `starRating >= 4.7`. **10 total listings matched** (and 0 hidden QA-clean ≥6 BR houses existed in El Sauzal, Playa Hermosa, or Estero Beach):

1. **Promoted Sleeper (`S1`):** `986410379462136175` (*Big Beautiful Plaza Del Mar Home*, La Misión) — the **only** newly found ≥6 BR house with `Heating` + `Smoke alarm` + `Essentials` + `Washer/Dryer` + pool access.
2. **Other QA-Clean 5-BR Runners-Up (No Pool/Hot Tub):**
   - `1155369575488804824` (*Ocean-View Home with Private Beach*, Plaza del Mar / La Misión): `5 BR / 12 bd / 4.5 BA / cap 16`, `5.0★ (20)`, `$673.50/nt`, `Heating` + `Smoke alarm` + `Essentials` + `W/D`, `65" HDTV`, dedicated workspace in room with door, arcade/game console — **no pool/hot tub**, **no A/C**, parking camera, no bed-type breakdown.
   - `947902745997556218` (*Rosarito Beach, 5 BDR/5 Bath House- Remodeled*, Primo Tapia / Puerto Nuevo): `5 BR / 12 bd / 5 BA / cap 16`, `4.97★ (37)`, `$334.00/nt`, `AC` + `Heating` + `Smoke alarms in all rooms` + `Essentials` + `W/D`, `65" HDTV`, UV water filtration — **no pool/hot tub**, 50m N of harbor, exterior cameras around house, no bed-type breakdown.
3. **Filtered Out (Missing Heating / Essentials / Low Reviews):** `1645313363950822740` (6BR, Primo Tapia, 1 review, *no Heating, no Essentials, no Hot water, no W/D*), `42738114` (7BR, Primo Tapia, *no Heating, no A/C, no W/D*), `1642149147276430886` (5BR, Puerta del Mar, 4 reviews, *no Heating, no A/C, no W/D*), `8341687` (*Casa Blanco*, El Sauzal, 5BR/8bd — disqualified for **8 beds < 9 guys** + **9:00 PM outdoor noise curfew**). *(Note: `24676768` Casa Ballena B in Punta Banda south of Estero Beach is also W3-open, 6BR/13bd/4BA, 4.77★, QA-clean, but 30–45m south of Ensenada with open "sleeping areas" rather than 6 private bedrooms and no pool/hot tub.)*

---

## 3. Room-by-Room, Bed-Type & Bathroom Audit (9 Guys)

| Code | Counts (`bedInfo`) | Verified Bed-Type Breakdown (from JSON `description` & `photos` captions) | 9-Guy Room Split (Solo vs. Shared) | Bathroom Ratio & Bottleneck |
| :--- | :--- | :--- | :--- | :--- |
| **A5** | **6 BR / 9 bd / 7 BA** (cap 14) | **Bed sizes NOT listed in Airbnb copy or photo captions — ask host before booking.** Captions confirm 3 BRs on lower level (4 steps) + 3 BRs upstairs. | **Up to 3 solo BRs + 3 shared BRs (2 guys each)** — *contingent on verifying 3 rooms actually have 2 real beds each and bed sizes fit adults.* | **7 BA (`0.78 BA/dad`):** 6 en-suite full baths + 1 downstairs half bath. **Zero bottleneck.** |
| **A6** | **5 BR / 9 bd / 4 BA** (cap 16) | **Bed sizes NOT listed in Airbnb copy or photo captions — ask host before booking.** 3-floor home; 5 BRs total. | **At best 1 solo BR + 4 shared BRs (2 guys each)** — *must verify 4 rooms each hold 2 adult-sized beds (no toddler/bunk surprises).* | **4 BA (`0.44 BA/dad`, 2.25 guys/BA):** **Confirmed morning/post-boat bottleneck** before 6:00 AM charter departure. |
| **B4** | **7 BR / 16 bd / 7 BA** (cap 16; desc notes 8 BA incl. 2 pool half-BAs) | **Verified Rooms:**<br>• **BR #1 (Master Suite):** 1 King + en-suite (jacuzzi tub, double sinks)<br>• **BR #2:** *Bed size NOT listed* (uses hallway full BA)<br>• **BR #3 (Master Suite):** 1 King + A/C + private patio entrance + en-suite<br>• **BR #4:** *Bed size NOT listed*<br>• **BR #5 (Master Suite):** 1 King + A/C + heater + ocean view + double-rainfall en-suite<br>• **BR #6 (Kids Corner):** 1 Queen + 2 Single Twins (sleeps 4)<br>• **BR #7 ("Secret RM" below outhouse sunroom):** 1 King + 1 Queen sofa bed + full BA<br>• *Overflow/Non-BRs (ignore for adults):* Attic "treehouse" w/ ladder & short ceilings, sunroom queen sofa bed, playroom sofa couch, 3 LR sofa couches, 3 roll-out twin cots. | **5 solo BRs + 2 shared BRs (2 guys each)** across the 7 real bedrooms (e.g., BR #6 has Queen + 2 Twins; verify BR #2 & BR #4 bed sizes with host; #7 is in outhouse). | **7 BA (`0.78 BA/dad`):** Most suites en-suite + hallway bath + 2 outdoor pool half-baths + outdoor shower. **Low bottleneck** (confirm exact indoor shower count). |
| **S1** | **6 BR / 9 bd / 5.5 BA** (cap 16) | **Verified 100% in copy & photo captions:**<br>• **BR #1 (Downstairs Master):** 1 King + full BA<br>• **BR #2 (Downstairs):** 2 Singles + full BA<br>• **BR #3 (Downstairs):** 1 Full + 1 Single + full BA<br>• **BR #4 (Upstairs):** 1 Queen + full BA + balcony<br>• **BR #5 (Upstairs):** 1 Cal-King + full BA *(sliding connecting door to BR #6)*<br>• **BR #6 (Upstairs Master):** 1 Cal-King + 1 Queen + fireplace + full BA + ocean-view terraza<br>*(Plus 2 King air mattresses ignored for adult beds.)* | **3 solo BRs + 3 shared BRs (2 guys each)** cleanly mapped to real beds: BR #1 (King, solo), BR #4 (Queen, solo), BR #5 (Cal-King, solo), BR #2 (2 Singles, 2 guys), BR #3 (Full + Single, 2 guys), BR #6 (Cal-King + Queen, 2 guys). | **5.5 BA (`0.61 BA/dad`):** Every bedroom has a private full bathroom + 0.5 indoor bath + outdoor HOA pool bath. **Low bottleneck.** |

---

## 4. Hidden Cost, Commute & Recovery Penalties

- **`B4` (Triton's Place — Puerto Nuevo / Primo Tapia):**
  - **Pool & Jacuzzi Heating Fee Risk:** Description states infinity pool heating is an optional pass-through cost of **`$300–$1,500` per stay depending on season (written quote required)**, plus **`$70/day` for jacuzzi heating** (2 jacuzzis). Budget **`+$50–$180+/dad`** if you want warm water in April.
  - **Reduced-Rate Essentials Fine Print:** Description notes *"reduced rates from full price does not include essentials listed. $2200 usd p/n includes full amenities and essentials."* Confirm in writing that the ~$719/nt W3 rate includes linens, bath/beach towels, and toiletries.
  - **50-Min Harbor Commute + Shuttle & Wake-Up Penalty:** ~50 min north of Ensenada Marina Coral each way (`~1h 40m` round-trip). Forces a **~4:45 AM wake-up** for a 6:00 AM boat departure and adds **`+$50–$100+/dad`** in extra private van/shuttle transfer cost to/from Ensenada harbor & downtown dinners (host quotes San Diego Airport shuttle at `$85/person`, min 7–14 pax; verify local Ensenada rate).
- **`A6` (The Point House — Playa Hermosa):**
  - **No Pool / No Hot Tub for Post-Boat Recovery:** Zero pool or spa on-site (confirmed absent from both `amenities` and `description`). After 7–8 hours on the water, recovery is hot showers + living room/bar only.
- **`A5` (Casa del Angel — Playa Hermosa):**
  - **No Heating & No A/C Listed:** Both `Heating` and `Air conditioning` are marked `Not included` in JSON amenities. April coastal nights in Ensenada drop into the mid-50s °F; confirm space heaters/heavy bedding AND confirm whether the seasonal pool (`Jan–Nov`) has any heating.
- **`S1` (Big Beautiful Plaza Del Mar Home — La Misión):**
  - **Shared / Unheated Pool & Daytime Construction:** Pool (`10 AM–9 PM`, unheated) and wood BBQ are **shared HOA amenities**, `A/C` is *Not included*, description notes potential daytime HOA construction noise (`8 AM–6 PM`), and La Misión is ~30–35m north of Ensenada harbor (`+$30–$60+/dad` shuttle overhead vs. Playa Hermosa).

---

## 5. Playoffs TV, 9-Seat Living Room, Noise Curfew & Work-Call Wi-Fi Checklist

| Check Item | `A5` Casa del Angel | `A6` The Point House | `B4` Triton's Place | `S1` Plaza Del Mar Home |
| :--- | :--- | :--- | :--- | :--- |
| **NBA/NHL Playoffs TV (Size & Input)** | JSON: `TV with standard cable` only (**size & smart-TV/HDMI unknown — ask host**). | JSON: `TV with standard cable` only (**size & smart-TV/HDMI unknown — ask host**). | JSON: **`82" HDTV` w/ Fire TV, Netflix, premium cable** (verify ESPN/TNT/NBA/NHL & HDMI). | JSON: **`75" HDTV` w/ Netflix** (verify live sports streaming/HDMI input/Apple TV). |
| **9-Seat Living Room (Adult Comfort)** | Has 2 living rooms; **exact seat count NOT listed — ask host for photo/count**. | Has 2 living rooms + bar + 20 plastic chairs; **couch seating for 9 NOT verified**. | Has multiple living rooms + 3 sofa couches; **verify 9 seats facing the 82" TV**. | Main lounge w/ 75" TV + loft LR + dining table w/ 10 chairs; **verify 9 couch/lounge seats facing 75" TV**. |
| **Work-Call Wi-Fi (Mbps & Desk)** | `Wifi` + `Dedicated workspace` (ask Mbps & ISP for Friday calls). | `Wifi` only, **no dedicated workspace listed** (ask Mbps & quiet call spot). | `Wifi` + `Pocket wifi` + `Ethernet` (ask Mbps & indoor desk/call setup). | `Wifi` + `Dedicated workspace (private space w/ laptop stand)` (ask Mbps). |
| **Noise Curfew / HOA Quiet Hours** | **MANDATORY CHECK:** Gated `Fracc. Rincón del Mar` w/ 24/7 guard + `Quiet hours` + `No parties/events` — **exact curfew hour NOT listed**. | `No parties or events`, "quiet private area" — **ask exact quiet hours**. | No quiet-hours rule listed; 12–16 ft fenced compound + night guard — **confirm outdoor patio music hours**. | `Quiet hours` + `No parties/events` + 24/7 guard — **ask exact evening curfew hour + active construction status (`8 AM–6 PM`)**. |

**Pre-Booking Copy-Paste Questions to Send Finalist Hosts:**
1. *"For 9 adult men (Apr 16–19, 2027), please list the exact bed size (King/Queen/Full/Twin) in every individual bedroom so we know who gets a solo room vs. a shared room with two separate beds."* (`A5`, `A6`; plus BR #2 & BR #4 for `B4`).
2. *"What size is the main living-room TV, does it have a working HDMI port (for Apple TV/laptop) or live ESPN/TNT/sports channels for NBA/NHL Playoffs, and can 9 adults sit comfortably in front of it?"* (`A5`, `A6`, `B4`, `S1`).
3. *"What is your measured Wi-Fi download/upload speed (Mbps) for Friday afternoon video calls?"* (All finalists).
4. *"What is the exact evening quiet-hours curfew (e.g., 10 PM vs. 11 PM) for outdoor patio conversation?"* (`A5` Rincón del Mar, `S1` Plaza del Mar, `A6`).
5. **Property-specific checks:**
   - `A5`: *"Listing shows Heating and A/C not included—do you provide space heaters/extra blankets for April nights, is the pool heated, and where are the exterior cameras mentioned in the amenity subtitle?"*
   - `B4`: *"Please provide a written all-in quote for infinity pool heating + jacuzzi heating for Apr 16–19, 2027, and confirm in writing that full linens/towels/toiletries are included at the listed rate."*
   - `S1`: *"Is nearby HOA construction currently active next door, and can our group use the shared pool/BBQ normally during Apr 16–19?"*

---

## 6. Quarantined Pending Host Verification (Demoted From Primary Shortlist)

These listings were removed from primary finalists under consistent 45yo-dad QA standards. Do **not** pitch unless every missing safety/comfort item below is resolved in writing by the host:

- **`A9` (`735583464648349650`, [Gran Casa del Sol](https://www.airbnb.com/rooms/735583464648349650)) — Estero Beach (`5 BR / 17 bd / ? BA`, `4.74★` / 27 rev, `$355/nt` raw):**
  - **Why Quarantined:** **Missing bathroom count** in Airbnb `bedInfo`; **`Air conditioning`, `Heating`, `Essentials` (towels/sheets/soap/TP), `Washer`, and `Dryer` are ALL marked `Not included`** (`available: false`); no pool or hot tub; no bed-type breakdown; lowest `Location` sub-score (`4.6`). Only kept on watch because it has a real `Pool table` + `Smoke alarm` + `CO alarm` + `Hot water`.
- **`B5` (`716007741487680196`, [K-38 Oceanfront](https://www.airbnb.com/rooms/716007741487680196)) — K-38 / Rosarito (`8 BR / 17 bd / 5 BA`, `4.89★` / 79 rev, `$528/nt` raw):**
  - **Why Quarantined:** **`Smoke alarm`, `Heating`, and `Air conditioning` are ALL marked `Not included`** (Airbnb explicitly warns: *"This place may not have a smoke detector"*); **split 2-home layout** (`Unit A`: 1K, 1Q, 4T, 1Q + `Unit B`: 1K, 2Q, 1Q+2T, 4T); rooftop jacuzzi costs extra `$40/day`; locked laundry room (by request only); **~45 min north of Ensenada harbor** (`+$50–$100+/dad` shuttle + ~4:45 AM boat wake-up penalty).

---

## 7. Rejected / Disqualified Audit Log (Do NOT Pitch Without Fixing Caveats)

- **`B1` (`1217580690981845408`, Casa Dorada):** Best game-room house (6BR/8bd/6.5BA), **but BLOCKED on W3 (`2027-04-17`)** + 50–60m N of harbor.
- **`A1` (`8341687`, Casa Blanco):** Only **8 beds** for 9 guys + strict **9:00 PM outdoor noise/music curfew**.
- **`A7` (`23669001`, 6-Bedroom House):** Only **8 beds** for 9 guys + `Essentials` & `Smoke alarm` marked Not Included.
- **`A8` (`54393184`, Casa Medusa):** Only 4 BRs (includes bunk+futon & 2 futons), 5 perimeter cameras, no loud music.
- **`A2` (`43319148`, Private Villa Pool Spa):** Only **3 enclosed BRs** (open-concept upstairs w/ no walls) + full front/backyard cameras.
- **`A3` (`12138180`, casa loma dorada):** Only **6 beds** + 4 yard cameras + `$203/nt` was a 5-nt Dec promo (real 2-nt base `$395/nt`).
- **`A4` (`603104374234682856`, Casa Rosa Margarita):** Only **7 beds**, **false `swimming_pool`** match from `"pool table"`, no A/C, no heating, **no smoke alarm**.
- **`B2` (`19872436`, Casa De Los Santos):** Only **7 beds** + raw amenities flag **`Hot water: False`**.
- **`B3` (`763268050686648208`, Black Diamond Villa):** Only **7 beds**, **false `swimming_pool`** match, **`Shared hot tub`**, 7 reviews.
- **`34364790` (Hacienda Casa Blanca, Rosarito):** Extra **`$35/hr` to turn on jacuzzi** + **`$350` city music permit**.
- **`3471648` (Rosarito Beach Front):** Storm-collapsed lower deck, `$40/guest/day >6`, `$300` propane deposit, `$500` fines.
- **`618052317210029695` (Puntazul):** Pool/billiards/sauna are shared HOA clubhouse amenities, not in-house.
