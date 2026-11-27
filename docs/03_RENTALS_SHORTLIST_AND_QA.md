# Rentals Shortlist & QA Audit Log (W3: Apr 16–19, 2027, 9 Guys)

Source dataset: `/home/stefan/Projects/airbnb/tahoe-cabin-finder/data/baja_all_listings.json` (2,165 listings scraped `2026-11-21`).  
**Crucial Pricing Caveat:** Raw scraped nightly rates had **no `adults=` parameter** (may exclude extra-guest fees for 9 adults), pulled Nov/Dec 2026 auto-dates, and exclude Mexico's **21% lodging/IVA tax** (except `B5` where 21% is shown) + **~14% Airbnb guest service fee** + cleaning. Budget **~1.35x–1.45x** raw base for real checkout, and **always verify live on Airbnb for 9 adults on Apr 16–19, 2027**.

---

## 1. QA-Verified Shortlist (Open `W3` Apr 16–19 & ≥ 9 Beds)

| Code | Property & Link | Area / Drive to Port | BR / Beds / BA / Cap | Rating (Rev) | Raw Base/Nt | Est. All-In / Dad (9) | Key Perks & Caveats |
| :--- | :--- | :--- | :--- | :---: | :---: | :---: | :--- |
| **A5** | [Casa del Angel](https://www.airbnb.com/rooms/48888016) | Playa Hermosa (gated Rincón del Mar), ~10m | **6 BR / 9 bd / 7 BA** / 14 | 4.98★ (115) **Superhost** | $672 | **~$300–$325** | **Every BR has own full bath!** Private pool, BBQ, 2 living rms, 24/7 guard, NO ext. cameras. *Caveat: No A/C listed; quiet hours.* |
| **A6** | [The Point House](https://www.airbnb.com/rooms/21882661) | Playa Hermosa (steps to Costco/Macroplaza), ~10m | **5 BR / 9 bd / 4 BA** / 16 | 4.86★ (114) **Superhost** | $471 | **~$215–$235** | A/C, bar, indoor fireplace, BBQ, 4-car garage, 2 living rms. *Caveat: No pool or hot tub.* |
| **A9** | [Gran Casa del Sol](https://www.airbnb.com/rooms/735583464648349650) | Estero Beach, ~15m S | **5 BR / 17 bd / ? BA** / 16 | 4.74★ (27) | $355 | **~$160–$180** | **Verified real Pool Table**, BBQ, 2 kitchens, terraces, NO ext. cameras. *Caveat: Bath count, A/C, Washer/Dryer, Essentials missing in metadata; NO swimming pool.* |
| **B4** | [Triton's Place](https://www.airbnb.com/rooms/721905457426434150) | Puerto Nuevo / Cantamar, ~50m N | **7 BR / 16 bd / 7 BA** / 16 | 4.82★ (28) | $719 | **~$335–$360** | **82-inch HDTV (Playoffs!)**, infinity pool + **2 jacuzzis**, volleyball, bonfire, BBQ, security guard, NO ext. cameras. *Caveat: Pool heating extra fee; 50m N of harbor.* |
| **B5** | [K-38 Oceanfront](https://www.airbnb.com/rooms/716007741487680196) | K-38 Surf (by Las Rocas), ~45m N | **8 BR / 17 bd / 5 BA** / 16 | 4.89★ (79) | $528 | **~$220–$240** | **Direct K-38 surf break**, rooftop fire pit + BBQ, outdoor jacuzzi. *Caveat: No A/C, heating, or smoke alarm listed; 2 connected homes; 45m N of harbor.* |

---

## 2. Rejected / Disqualified Audit Log (Do NOT Pitch Without Fixing Caveats)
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
