import json
from pathlib import Path
from datetime import datetime, date

DATA_PATH = Path("/home/stefan/Projects/airbnb/tahoe-cabin-finder/data/baja_all_listings.json")
listings = json.loads(DATA_PATH.read_text())

TARGET_IDS = {
    "A1": "8341687",
    "A2": "43319148",
    "A3": "12138180",
    "A4": "603104374234682856",
    "B1": "1217580690981845408",
    "B2": "19872436",
    "B3": "763268050686648208",
}

WEEKENDS = {
    "W1 (Apr 2-5, 2027)": ("2027-04-02", "2027-04-03", "2027-04-04", "2027-04-05"),
    "W2 (Apr 9-12, 2027)": ("2027-04-09", "2027-04-10", "2027-04-11", "2027-04-12"),
    "W3 (Apr 16-19, 2027)": ("2027-04-16", "2027-04-17", "2027-04-18", "2027-04-19"),
    "W4 (Apr 23-26, 2027)": ("2027-04-23", "2027-04-24", "2027-04-25", "2027-04-26"),
}

by_id = {str(x.get("id")): x for x in listings}

print(f"Total listings in baja_all_listings.json: {len(listings)}")
dest_counts = {}
for x in listings:
    d = x.get("_destination_id")
    dest_counts[d] = dest_counts.get(d, 0) + 1
print("Destination counts:", dest_counts)
print("=" * 100)

for code, lid in TARGET_IDS.items():
    x = by_id.get(lid)
    if not x:
        print(f"MISSING LISTING {code}: {lid}")
        continue
    print(f"\n### {code}: {lid} — {x.get('title')} ###")
    print(f"URL: {x.get('propertyUrl')}")
    print(f"Destination ID: {x.get('_destination_id')} | RoomType: {x.get('roomType')} | PropertyType: {x.get('propertyType')}")
    print(f"StarRating: {x.get('starRating')} | ReviewsCount: {x.get('reviewsCount')} | MaxGuestCapacity: {x.get('maxGuestCapacity')} | PetsAllowed: {x.get('petsAllowed')} | InstantBook: {x.get('canInstantBook')}")
    print(f"ScrapedAt: {x.get('_scraped_at')} | AvailabilityFetchedAt: {x.get('_availability_fetched_at')}")
    print(f"Dates (search): {x.get('dates')}")
    print(f"OverviewItems: {x.get('overviewItems')}")
    print(f"BedInfo: {json.dumps(x.get('bedInfo'), ensure_ascii=False)}")
    print(f"Price: {json.dumps(x.get('price'), ensure_ascii=False)}")
    print(f"OriginalPrice: {x.get('originalPrice')} | PriceQualifier: {x.get('priceQualifier')} | CostPerNight: {json.dumps(x.get('costPerNight'), ensure_ascii=False)}")
    print(f"Pricing breakdown: {json.dumps(x.get('pricing'), ensure_ascii=False)}")
    print(f"Location: {json.dumps(x.get('location'), ensure_ascii=False)}")
    print(f"HostDetails: {json.dumps(x.get('hostDetails'), ensure_ascii=False)}")
    print(f"HostOverviewItems: {json.dumps(x.get('hostOverviewItems'), ensure_ascii=False)}")
    print(f"HouseRules: {json.dumps(x.get('houseRules'), ensure_ascii=False)}")
    print(f"Amenities: {json.dumps(x.get('amenities'), ensure_ascii=False)}")
    print(f"Description:\n{x.get('description')}\n")

    # Availability check
    avail = x.get("availability") or []
    avail_map = {a.get("date"): a for a in avail if isinstance(a, dict) and a.get("date")}
    print(f"Availability entries total: {len(avail_map)} (range: {min(avail_map.keys()) if avail_map else None} .. {max(avail_map.keys()) if avail_map else None})")
    for wname, (fri, sat, sun, mon) in WEEKENDS.items():
        days_info = []
        for d_str in (fri, sat, sun, mon):
            rec = avail_map.get(d_str)
            if rec is None:
                days_info.append(f"{d_str}: MISSING")
            else:
                days_info.append(
                    f"{d_str}: avail={rec.get('available')}, book={rec.get('bookable')}, "
                    f"minN={rec.get('minNights')}, maxN={rec.get('maxNights')}, "
                    f"ci={rec.get('availableForCheckin')}, co={rec.get('availableForCheckout')}"
                )
        # Check whether Fri-Mon 3-night stay is cleanly bookable
        f_rec = avail_map.get(fri) or {}
        s_rec = avail_map.get(sat) or {}
        su_rec = avail_map.get(sun) or {}
        m_rec = avail_map.get(mon) or {}
        nights_ok = all(r.get("available") is True for r in (f_rec, s_rec, su_rec))
        ci_ok = f_rec.get("availableForCheckin") is True
        co_ok = m_rec.get("availableForCheckout") is True
        min_n = f_rec.get("minNights")
        min_ok = (min_n is None) or (min_n <= 3)
        verdict = "BOOKABLE" if (nights_ok and ci_ok and co_ok and min_ok) else "NOT_BOOKABLE_OR_CONFLICT"
        print(f"  {wname} -> {verdict}")
        for line in days_info:
            print(f"    {line}")
    print("=" * 100)

# Scan Bucket A for >=8 beds and >=4 bedrooms
print("\n### SCANNING BUCKET A (el_sauzal_san_miguel, ensenada_playa_hermosa, estero_beach) FOR >=8 BEDS & >=4 BEDROOMS ###")
BUCKET_A_DESTS = {"el_sauzal_san_miguel", "ensenada_playa_hermosa", "estero_beach"}
import re

def parse_overview(items):
    guests = bedrooms = beds = baths = None
    for it in (items or []):
        s = str(it).lower()
        m = re.search(r"(\d+(?:\.\d+)?)", s)
        if not m:
            continue
        val = float(m.group(1))
        if "guest" in s:
            guests = val
        elif "bedroom" in s:
            bedrooms = val
        elif "bed" in s:
            beds = val
        elif "bath" in s:
            baths = val
    return guests, bedrooms, beds, baths

alts = []
for x in listings:
    if x.get("_destination_id") not in BUCKET_A_DESTS:
        continue
    guests, bedrooms, beds, baths = parse_overview(x.get("overviewItems"))
    if (beds or 0) >= 8 and (bedrooms or 0) >= 4:
        # Check April 2027 weekend availability
        avail_map = {a.get("date"): a for a in (x.get("availability") or []) if isinstance(a, dict)}
        open_wknds = []
        for wcode, (fri, sat, sun, mon) in [("W1", ("2027-04-02","2027-04-03","2027-04-04","2027-04-05")),
                                            ("W2", ("2027-04-09","2027-04-10","2027-04-11","2027-04-12")),
                                            ("W3", ("2027-04-16","2027-04-17","2027-04-18","2027-04-19")),
                                            ("W4", ("2027-04-23","2027-04-24","2027-04-25","2027-04-26"))]:
            f_rec = avail_map.get(fri) or {}
            s_rec = avail_map.get(sat) or {}
            su_rec = avail_map.get(sun) or {}
            m_rec = avail_map.get(mon) or {}
            if (all(r.get("available") is True for r in (f_rec, s_rec, su_rec))
                and f_rec.get("availableForCheckin") is True
                and m_rec.get("availableForCheckout") is True
                and ((f_rec.get("minNights") or 0) <= 3)):
                open_wknds.append(wcode)
        alts.append((len(open_wknds), str(x.get("id")), x.get("title"), x.get("_destination_id"),
                     guests, bedrooms, beds, baths, x.get("starRating"), x.get("reviewsCount"),
                     x.get("price"), x.get("costPerNight"), x.get("pricing"), x.get("bedInfo"), open_wknds))

alts.sort(key=lambda r: (-r[0], -(r[6] or 0), -(r[5] or 0)))
for a in alts:
    print(f"ID={a[1]} | {a[2]} | dest={a[3]} | G={a[4]} BR={a[5]} Beds={a[6]} BA={a[7]} | ★{a[8]} ({a[9]} rev) | Open={a[14]}")
    print(f"   price={a[10]} | costPerNight={a[11]} | pricing={a[12]}")
    print(f"   bedInfo={a[13]}")
