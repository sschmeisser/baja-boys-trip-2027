import json
import sys
from pathlib import Path

REPO_ROOT = Path("/home/stefan/Projects/airbnb/tahoe-cabin-finder")
sys.path.insert(0, str(REPO_ROOT))

from ui_backend.destinations import BAJA_COAST_PROFILE
from ui_backend.scorer import build_cabin_detail, deduplicate_listings

DATA_PATH = REPO_ROOT / "data" / "baja_all_listings.json"
raw = deduplicate_listings(json.loads(DATA_PATH.read_text()))

TARGET_IDS = {"8341687", "43319148", "12138180", "603104374234682856", "1217580690981845408", "19872436", "763268050686648208"}
TARGET_BUCKET_A = {"el_sauzal_san_miguel", "ensenada_playa_hermosa", "estero_beach"}

WEEKENDS = {
    "W1": ("2027-04-02", "2027-04-03", "2027-04-04", "2027-04-05"),
    "W2": ("2027-04-09", "2027-04-10", "2027-04-11", "2027-04-12"),
    "W3": ("2027-04-16", "2027-04-17", "2027-04-18", "2027-04-19"),
    "W4": ("2027-04-23", "2027-04-24", "2027-04-25", "2027-04-26"),
}

def check_wknds(raw_avail):
    by_date = {str(e.get("date")).strip(): e for e in (raw_avail or []) if isinstance(e, dict) and e.get("date")}
    open_w = []
    for wk, (fri, sat, sun, mon) in WEEKENDS.items():
        if not all(d in by_date for d in (fri, sat, sun)):
            continue
        f, s, su, m = by_date[fri], by_date[sat], by_date[sun], by_date.get(mon)
        if (all(r.get("available") is True and r.get("bookable") is not False for r in (f, s, su))
            and f.get("availableForCheckin") is not False
            and ((f.get("minNights") or 0) <= 3)
            and (m is None or m.get("availableForCheckout") is not False)):
            open_w.append(wk)
    return open_w

raw_by_id = {str(x.get("id")): x for x in raw}
cabins = [build_cabin_detail(r, profile=BAJA_COAST_PROFILE) for r in raw]

print(f"Built {len(cabins)} deduped cabins via BAJA_COAST_PROFILE")

print("\n=== TARGET 7 CABIN DETAILS VIA SCORER ===")
for c in cabins:
    if str(c.id) in TARGET_IDS:
        r = raw_by_id[str(c.id)]
        print(f"ID={c.id} | {c.title} | neighborhood={c.location.neighborhood_id} ({c.location.neighborhood_label})")
        print(f"  lat/lng=({c.location.latitude}, {c.location.longitude}) exact={r.get('location',{}).get('isExactLocation')} border_est={c.location.border_drive_minutes_est}m")
        print(f"  guests={c.max_guests} br={c.bedrooms} beds={c.beds} baths={c.baths} detached={c.is_detached} attached_suspect={c.attached_suspect} gated={c.security.is_gated_community} ({c.security.community_name})")
        print(f"  eff=${c.pricing.effective_price_per_night}/nt detail=${c.pricing.detail_price_per_night}/nt search=${c.pricing.search_all_in_per_night}/nt (search_tot={c.pricing.search_total_price}, nts={c.pricing.search_nights})")
        print(f"  pricing={r.get('pricing')}")
        print(f"  perks={[p.perk_id + ':' + p.source for p in c.perks]}")

print("\n=== SCANNING ALL >=8 BEDS, >=4 BEDROOMS IN el_sauzal_san_miguel, ensenada_playa_hermosa, estero_beach ===")
matches = []
for c in cabins:
    if c.location.neighborhood_id in TARGET_BUCKET_A and (c.beds or 0) >= 8 and (c.bedrooms or 0) >= 4:
        r = raw_by_id[str(c.id)]
        open_w = check_wknds(r.get("availability"))
        matches.append((len(open_w), c.rating or 0, c.reviews_count or 0, c, r, open_w))

matches.sort(key=lambda x: (-x[0], -x[1], -x[2]))
for _, _, _, c, r, open_w in matches:
    print(f"ID={c.id} | {c.title} | nb={c.location.neighborhood_id} | G={c.max_guests} BR={c.bedrooms} Beds={c.beds} BA={c.baths}")
    print(f"  ★{c.rating} ({c.reviews_count} rev) | SH={c.is_superhost} | Detached={c.is_detached} (att={c.attached_suspect}) | Gated={c.security.is_gated_community}")
    print(f"  eff=${c.pricing.effective_price_per_night}/nt | detail=${c.pricing.detail_price_per_night}/nt | search=${c.pricing.search_all_in_per_night}/nt | Open={open_w}")
    print(f"  bedInfo={r.get('bedInfo')} | pricing={r.get('pricing')}")
    print(f"  houseRules={[hr.get('title') for hr in (r.get('houseRules') or [])]}")
    print(f"  desc[:450]={(r.get('description') or '')[:450].replace(chr(10),' ')}")
    print("-" * 80)

print("\n=== ALSO CHECKING punta_banda_bufadora & bajamar_salsipuedes >=8 BEDS, >=4 BEDROOMS, >=4.85 RATING ===")
matches2 = []
for c in cabins:
    if c.location.neighborhood_id in {"punta_banda_bufadora", "bajamar_salsipuedes"} and (c.beds or 0) >= 8 and (c.bedrooms or 0) >= 4 and (c.rating or 0) >= 4.85:
        r = raw_by_id[str(c.id)]
        open_w = check_wknds(r.get("availability"))
        if open_w:
            matches2.append((len(open_w), c.rating or 0, c.reviews_count or 0, c, r, open_w))
matches2.sort(key=lambda x: (-x[0], -x[1], -x[2]))
for _, _, _, c, r, open_w in matches2:
    print(f"ID={c.id} | {c.title} | nb={c.location.neighborhood_id} | G={c.max_guests} BR={c.bedrooms} Beds={c.beds} BA={c.baths}")
    print(f"  ★{c.rating} ({c.reviews_count} rev) | SH={c.is_superhost} | eff=${c.pricing.effective_price_per_night}/nt | Open={open_w}")
    print(f"  pricing={r.get('pricing')}")
    print(f"  desc[:350]={(r.get('description') or '')[:350].replace(chr(10),' ')}")
