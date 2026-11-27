import json
import math
import sys
from pathlib import Path

REPO_ROOT = Path("/home/stefan/Projects/airbnb/tahoe-cabin-finder")
sys.path.insert(0, str(REPO_ROOT))

from ui_backend.destinations import BAJA_COAST_PROFILE
from ui_backend.scorer import build_cabin_detail, deduplicate_listings

DATA_PATH = REPO_ROOT / "data" / "baja_all_listings.json"

GUYS_TRIP_PERK_POINTS = {
    "sportfishing_marina": {"points": 16, "category": "outdoor_adventure"},
    "golf_offroad_adventure": {"points": 10, "category": "outdoor_adventure"},
    "oceanfront_terrace_view": {"points": 9, "category": "outdoor_adventure"},
    "fire_pit": {"points": 9, "category": "outdoor_adventure"},
    "sandy_beach_walk": {"points": 6, "category": "outdoor_adventure"},
    "surf_boogie_kayak": {"points": 5, "category": "outdoor_adventure"},
    "beach_cruisers_yard": {"points": 4, "category": "outdoor_adventure"},
    "foodie_tacos_lobster": {"points": 15, "category": "hangout_vibe"},
    "outdoor_bbq_bar_kitchen": {"points": 14, "category": "hangout_vibe"},
    "valle_wine_craft_beer": {"points": 12, "category": "hangout_vibe"},
    "private_hot_tub": {"points": 10, "category": "hangout_vibe"},
    "rooftop_terrace_bbq": {"points": 10, "category": "hangout_vibe"},
    "swimming_pool": {"points": 8, "category": "hangout_vibe"},
    "walkable_tacos_boardwalk": {"points": 8, "category": "hangout_vibe"},
    "fast_wifi_ac": {"points": 6, "category": "hangout_vibe"},
    "pool_table": {"points": 14, "category": "game_room"},
    "sports_bar_big_screen": {"points": 11, "category": "game_room"},
    "multi_car_boat_parking": {"points": 10, "category": "game_room"},
    "poker_cards_yard_games": {"points": 9, "category": "game_room"},
    "home_theater": {"points": 8, "category": "game_room"},
    "dedicated_game_room": {"points": 8, "category": "game_room"},
    "ping_pong": {"points": 7, "category": "game_room"},
    "foosball": {"points": 6, "category": "game_room"},
    "board_games": {"points": 3, "category": "game_room"},
}

PRESETS = {
    "guys_balanced": {"game_room": 1.0, "hangout_vibe": 1.0, "outdoor_adventure": 1.0},
    "guys_hangout_games": {"game_room": 2.0, "hangout_vibe": 1.1, "outdoor_adventure": 0.6},
    "guys_fishing": {"game_room": 0.7, "hangout_vibe": 1.0, "outdoor_adventure": 2.0},
}

WEEKENDS = {
    "W1": {
        "label": "2027-04-02..05",
        "nights": ["2027-04-02", "2027-04-03", "2027-04-04"],
        "checkin": "2027-04-02",
        "checkout": "2027-04-05",
    },
    "W2": {
        "label": "2027-04-09..12",
        "nights": ["2027-04-09", "2027-04-10", "2027-04-11"],
        "checkin": "2027-04-09",
        "checkout": "2027-04-12",
    },
    "W3": {
        "label": "2027-04-16..19",
        "nights": ["2027-04-16", "2027-04-17", "2027-04-18"],
        "checkin": "2027-04-16",
        "checkout": "2027-04-19",
    },
    "W4": {
        "label": "2027-04-23..26",
        "nights": ["2027-04-23", "2027-04-24", "2027-04-25"],
        "checkin": "2027-04-23",
        "checkout": "2027-04-26",
    },
}

WAYPOINTS = {
    "port": (31.8615, -116.6285),
    "marina_coral": (31.8685, -116.6635),
    "san_miguel": (31.9000, -116.7180),
}

BUCKET_A_NEIGHBORHOODS = {
    "el_sauzal_san_miguel",
    "ensenada_playa_hermosa",
    "estero_beach",
    "punta_banda_bufadora",
    "bajamar_salsipuedes",
}

BUCKET_B_NEIGHBORHOODS = {
    "la_mision_la_fonda",
    "puerto_nuevo_cantamar",
    "k38_las_gaviotas",
    "popotla_calafia",
    "rosarito_beach",
}

BUCKET_B_STRONG_ENTERTAINMENT = {
    "pool_table",
    "dedicated_game_room",
    "private_hot_tub",
    "swimming_pool",
    "outdoor_bbq_bar_kitchen",
    "rooftop_terrace_bbq",
    "sports_bar_big_screen",
    "home_theater",
    "ping_pong",
    "foosball",
    "poker_cards_yard_games",
    "surf_boogie_kayak",
}


def js_round(x: float) -> int:
    return int(math.floor(x + 0.5))


def haversine_miles(lat1: float, lon1: float, lat2: float, lon2: float) -> float:
    r = 3958.7613
    phi1, phi2 = math.radians(lat1), math.radians(lat2)
    dphi = math.radians(lat2 - lat1)
    dlambda = math.radians(lon2 - lon1)
    a = math.sin(dphi / 2) ** 2 + math.cos(phi1) * math.cos(phi2) * math.sin(dlambda / 2) ** 2
    return 2 * r * math.atan2(math.sqrt(a), math.sqrt(1 - a))


def rough_drive_minutes(miles: float) -> int:
    if miles <= 2.0:
        return max(3, round(miles / 22.0 * 60))
    if miles <= 10.0:
        return round(miles / 30.0 * 60)
    return round(miles / 42.0 * 60)


def compute_guys_trip_rescore(cabin, weights, verified_amenities_only=False):
    cat_raw = {"game_room": 0.0, "hangout_vibe": 0.0, "outdoor_adventure": 0.0}
    rescored_perks = []

    for perk in cabin.perks:
        spec = GUYS_TRIP_PERK_POINTS.get(perk.perk_id)
        if not spec:
            continue
        mult = 1.0 if perk.source == "amenity" else 0.72
        eff_pts = js_round(spec["points"] * mult * 10) / 10.0
        if perk.source == "amenity" or not verified_amenities_only:
            cat_raw[spec["category"]] += eff_pts
        rescored_perks.append(
            {
                "perk_id": perk.perk_id,
                "label": perk.label,
                "category": spec["category"],
                "source": perk.source,
                "base_points": spec["points"],
                "effective_points": eff_pts,
                "evidence": perk.evidence,
            }
        )

    baths = cabin.baths or 0
    bedrooms = cabin.bedrooms or 0
    beds = cabin.beds or 0
    is_gated = bool(cabin.security and cabin.security.is_gated_community)

    comfort_bonus = 0
    if baths >= 3:
        comfort_bonus += 7
    elif baths >= 2.5:
        comfort_bonus += 3
    if bedrooms >= 4:
        comfort_bonus += 6
    if beds >= 8:
        comfort_bonus += 7
    elif beds >= 6:
        comfort_bonus += 4
    if is_gated:
        comfort_bonus += 4

    weighted_sum = (
        weights["game_room"] * cat_raw["game_room"]
        + weights["hangout_vibe"] * cat_raw["hangout_vibe"]
        + weights["outdoor_adventure"] * cat_raw["outdoor_adventure"]
    )

    active_categories = 0
    if cat_raw["game_room"] > 0 and weights["game_room"] > 0:
        active_categories += 1
    if cat_raw["hangout_vibe"] > 0 and weights["hangout_vibe"] > 0:
        active_categories += 1
    if cat_raw["outdoor_adventure"] > 0 and weights["outdoor_adventure"] > 0:
        active_categories += 1
    variety_bonus = 10 if active_categories == 3 else (5 if active_categories == 2 else 0)

    avg_weight = max(
        0.4,
        (weights["game_room"] + weights["hangout_vibe"] + weights["outdoor_adventure"]) / 3.0,
    )
    denominator = 82.0 * avg_weight
    raw_unclamped = (
        round((100.0 * (weighted_sum + variety_bonus + comfort_bonus)) / denominator, 1)
        if (weighted_sum + comfort_bonus > 0)
        else 0.0
    )
    raw_total = js_round(raw_unclamped) if (weighted_sum + comfort_bonus > 0) else 0
    total_score = max(0, min(100, raw_total))
    rescored_perks.sort(key=lambda p: (-p["effective_points"], -p["base_points"], p["perk_id"]))
    return total_score, raw_unclamped, cat_raw, comfort_bonus, variety_bonus, rescored_perks


def check_weekends(raw_avail):
    if not isinstance(raw_avail, list) or len(raw_avail) == 0:
        return {"has_calendar": False, "has_april_2027": False, "weekends": {}}

    by_date = {}
    for entry in raw_avail:
        if isinstance(entry, dict) and entry.get("date"):
            by_date[str(entry["date"]).strip()] = entry

    april_dates = [d for d in by_date if d.startswith("2027-04-")]
    has_april = len(april_dates) >= 20

    wk_status = {}
    for wk_id, spec in WEEKENDS.items():
        nights = spec["nights"]
        checkin_d = spec["checkin"]
        checkout_d = spec["checkout"]

        missing_nights = [d for d in nights if d not in by_date]
        if missing_nights:
            wk_status[wk_id] = {
                "status": "NO_DATA",
                "open": False,
                "min_nights": None,
                "reason": f"missing {missing_nights}",
            }
            continue

        night_recs = [by_date[d] for d in nights]
        checkin_rec = by_date[checkin_d]
        checkout_rec = by_date.get(checkout_d)

        nights_ok = all(
            (r.get("available") is True) and (r.get("bookable") is not False)
            for r in night_recs
        )
        checkin_ok = checkin_rec.get("availableForCheckin") is not False
        min_nights = checkin_rec.get("minNights")
        min_nights_ok = (min_nights is None) or (min_nights <= 3)
        checkout_ok = True
        if checkout_rec is not None:
            checkout_ok = checkout_rec.get("availableForCheckout") is not False

        is_open = nights_ok and checkin_ok and min_nights_ok and checkout_ok
        wk_status[wk_id] = {
            "status": "OPEN" if is_open else "BLOCKED",
            "open": is_open,
            "min_nights": min_nights,
        }

    return {"has_calendar": True, "has_april_2027": has_april, "weekends": wk_status}


def main():
    with open(DATA_PATH, "r", encoding="utf-8") as f:
        raw_items = json.load(f)

    deduped = deduplicate_listings(raw_items)
    built = [(item, build_cabin_detail(item, profile=BAJA_COAST_PROFILE)) for item in deduped]

    base_no_price = [
        (item, cabin)
        for item, cabin in built
        if (not cabin.attached_suspect)
        and (cabin.max_guests is not None and cabin.max_guests >= 8)
        and (cabin.beds is not None and cabin.beds >= 6)
    ]

    primary_matches = []
    splurge_matches = []
    none_price_matches = []
    max_eff = 0.0
    max_detail = 0.0
    for item, cabin in base_no_price:
        eff = cabin.pricing.effective_price_per_night
        det = cabin.pricing.detail_price_per_night or 0.0
        if det > max_detail:
            max_detail = det
        if eff is None:
            none_price_matches.append((item, cabin))
        else:
            if eff > max_eff:
                max_eff = eff
            if eff <= 1000:
                primary_matches.append((item, cabin))
            elif eff <= 1600:
                splurge_matches.append((item, cabin))

    print(f"Total raw={len(raw_items)}, deduped={len(deduped)}")
    print(f"Guys Trip base matches (not attached, >=8 guests, >=6 beds): {len(base_no_price)}")
    print(f"  Primary <= $1,000/nt: {len(primary_matches)} | Splurge $1,001-$1,600: {len(splurge_matches)} | None: {len(none_price_matches)}")
    print(f"  Max effective price among base matches: ${max_eff:.2f}/nt | Max detail price: ${max_detail:.2f}/nt")

    def enrich(pairs):
        wk_open_counts = {w: 0 for w in WEEKENDS}
        any_open = 0
        out = []
        for item, cabin in pairs:
            av = check_weekends(item.get("availability"))
            open_wks = [w for w in WEEKENDS if av["weekends"].get(w, {}).get("open")]
            for w in open_wks:
                wk_open_counts[w] += 1
            if open_wks:
                any_open += 1

            scores = {}
            raw_scores = {}
            top_perks = None
            for pname, wdict in PRESETS.items():
                sc, raw_sc, cat_raw, comfort_b, var_b, rperks = compute_guys_trip_rescore(cabin, wdict)
                scores[pname] = sc
                raw_scores[pname] = raw_sc
                if pname == "guys_balanced":
                    top_perks = rperks

            lat, lng = cabin.location.latitude, cabin.location.longitude
            dists = {}
            if lat is not None and lng is not None:
                for k, (wlat, wlng) in WAYPOINTS.items():
                    mi = haversine_miles(lat, lng, wlat, wlng)
                    dists[k] = (round(mi, 1), rough_drive_minutes(mi))
            else:
                for k in WAYPOINTS:
                    dists[k] = (None, None)

            out.append({
                "item": item,
                "cabin": cabin,
                "avail": av,
                "open_wks": open_wks,
                "scores": scores,
                "raw_scores": raw_scores,
                "perks": top_perks,
                "dists": dists,
            })
        return out, wk_open_counts, any_open

    primary_enriched, wk_counts, any_open = enrich(primary_matches)
    print(f"Availability (n={len(primary_matches)}): Open >=1 wk={any_open} | W1={wk_counts['W1']} | W2={wk_counts['W2']} | W3={wk_counts['W3']} | W4={wk_counts['W4']}")

    def qualifies_rating(cabin):
        return True if cabin.rating is None else (cabin.rating >= 4.5)

    bucket_a = [
        r for r in primary_enriched
        if r["open_wks"] and qualifies_rating(r["cabin"]) and r["cabin"].location.neighborhood_id in BUCKET_A_NEIGHBORHOODS
    ]
    bucket_a.sort(key=lambda r: (
        -max(r["raw_scores"]["guys_balanced"], r["raw_scores"]["guys_fishing"]),
        -(r["cabin"].rating or 4.7),
    ))

    bucket_b = []
    for r in primary_enriched:
        if not r["open_wks"] or not qualifies_rating(r["cabin"]):
            continue
        if r["cabin"].location.neighborhood_id not in BUCKET_B_NEIGHBORHOODS:
            continue
        perk_ids = {p["perk_id"] for p in r["perks"]}
        strong_hits = perk_ids & BUCKET_B_STRONG_ENTERTAINMENT
        if len(strong_hits) >= 2 or ("pool_table" in perk_ids) or ("dedicated_game_room" in perk_ids):
            bucket_b.append(r)
    bucket_b.sort(key=lambda r: (
        -r["raw_scores"]["guys_hangout_games"],
        -r["raw_scores"]["guys_balanced"],
        -(r["cabin"].rating or 4.7),
    ))

    other_open = [
        r for r in primary_enriched
        if r["open_wks"]
        and qualifies_rating(r["cabin"])
        and r["cabin"].location.neighborhood_id not in BUCKET_A_NEIGHBORHOODS
        and r["cabin"].location.neighborhood_id not in BUCKET_B_NEIGHBORHOODS
    ]
    other_counts = {}
    for r in other_open:
        nid = r["cabin"].location.neighborhood_id
        other_counts[nid] = other_counts.get(nid, 0) + 1

    print(f"Bucket A qualifying: {len(bucket_a)}")
    print(f"Bucket B qualifying: {len(bucket_b)}")
    print(f"Other neighborhoods qualifying: {other_counts}")

    # Also check Bucket A listings specifically with pool_table or dedicated_game_room or private_hot_tub + pool
    bucket_a_games = [
        r for r in bucket_a
        if {"pool_table", "dedicated_game_room", "ping_pong", "foosball"} & {p["perk_id"] for p in r["perks"]}
    ]
    print(f"Bucket A with game-room perks (pool_table/game_room/ping_pong/foosball): {len(bucket_a_games)}")

    def print_candidate(idx, rec, tag):
        cabin = rec["cabin"]
        av = rec["avail"]
        scores = rec["scores"]
        rscores = rec["raw_scores"]
        dists = rec["dists"]
        eff = cabin.pricing.effective_price_per_night
        wk_strs = []
        for w in WEEKENDS:
            st = av["weekends"].get(w, {})
            mn = st.get("min_nights")
            mn_tag = f"(min{mn})" if mn else ""
            wk_strs.append(f"{w}:{st.get('status')}{mn_tag}")
        perk_strs = [f"{p['perk_id']}[{p['source'][0]}:{p['effective_points']}]" for p in rec["perks"]]
        desc_clean = " ".join((cabin.description or "").split())[:900]
        print(f"\n--- [{tag} #{idx}] {cabin.title} ---")
        print(f"ID: {cabin.id} | URL: {cabin.url}")
        print(f"Neighborhood: {cabin.location.neighborhood_label} ({cabin.location.neighborhood_id}) | CityArea: {cabin.location.city_area} | Lat/Lng: ({cabin.location.latitude}, {cabin.location.longitude}) | ExactLoc: {cabin.location.is_exact_location}")
        print(f"Type: {cabin.property_type} / {cabin.room_type} | Detached: {cabin.is_detached} | Gated: {cabin.security.is_gated_community} ({cabin.security.community_name})")
        print(f"Cap: guests={cabin.max_guests} | br={cabin.bedrooms} | beds={cabin.beds} | baths={cabin.baths} | '{cabin.bed_info_text}'")
        print(f"Rating: {cabin.rating} ({cabin.reviews_count} rev) | Superhost: {cabin.is_superhost} | GuestFav: {cabin.is_guest_favorite}")
        print(f"Price: eff=${eff}/nt | detail=${cabin.pricing.detail_price_per_night}/nt (tot=${cabin.pricing.detail_total_price}, qual={cabin.pricing.detail_qualifier}) | search=${cabin.pricing.search_all_in_per_night}/nt (tot=${cabin.pricing.search_total_price}, nts={cabin.pricing.search_nights})")
        if cabin.pricing.detail_breakdown:
            print("Breakdown:", ", ".join(f"{b.description}: {b.price}" for b in cabin.pricing.detail_breakdown))
        print(f"Scores (clamped / raw): bal={scores['guys_balanced']} ({rscores['guys_balanced']}) | games={scores['guys_hangout_games']} ({rscores['guys_hangout_games']}) | fish={scores['guys_fishing']} ({rscores['guys_fishing']})")
        print(f"Weekends: {' | '.join(wk_strs)}")
        print(f"Dist: Port={dists['port'][0]}mi (~{dists['port'][1]}m) | MarinaCoral={dists['marina_coral'][0]}mi (~{dists['marina_coral'][1]}m) | SanMiguel={dists['san_miguel'][0]}mi (~{dists['san_miguel'][1]}m) | Border={cabin.location.border_drive_minutes_est}m")
        print(f"Beach: {cabin.location.beach_access.tier_label if cabin.location.beach_access else 'None'} | WaterAdv: {cabin.location.water_quality_advisory}")
        print(f"Perks ({len(perk_strs)}): {', '.join(perk_strs)}")
        print(f"HouseRules: {cabin.house_rules}")
        print(f"Desc[:900]: {desc_clean}")

    print("\n" + "=" * 80)
    print("TOP 15 BUCKET A (Sorted by Unclamped Score)")
    print("=" * 80)
    for i, r in enumerate(bucket_a[:15], 1):
        print_candidate(i, r, "A")

    print("\n" + "=" * 80)
    print("BUCKET A WITH GAME ROOMS (Not already in Top 15)")
    print("=" * 80)
    top15_a_ids = {r["cabin"].id for r in bucket_a[:15]}
    extra_a = [r for r in bucket_a_games if r["cabin"].id not in top15_a_ids]
    for i, r in enumerate(extra_a[:5], 1):
        print_candidate(i, r, "A_GAME")

    print("\n" + "=" * 80)
    print("TOP 12 BUCKET B (Sorted by Unclamped Hangout+Games Score)")
    print("=" * 80)
    for i, r in enumerate(bucket_b[:12], 1):
        print_candidate(i, r, "B")


if __name__ == "__main__":
    main()
