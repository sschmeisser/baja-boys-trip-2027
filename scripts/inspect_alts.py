import json
from pathlib import Path

DATA_PATH = Path("/home/stefan/Projects/airbnb/tahoe-cabin-finder/data/baja_all_listings.json")
raw_by_id = {str(x.get("id")): x for x in json.loads(DATA_PATH.read_text())}

IDS = ["48888016", "21882661", "23669001", "1547151128038901479", "54393184"]
for lid in IDS:
    x = raw_by_id.get(lid)
    if not x:
        continue
    print(f"\n=== {lid}: {x.get('title')} ===")
    print(f"URL: {x.get('propertyUrl')} | BedInfo: {x.get('bedInfo')} | Cap: {x.get('maxGuestCapacity')}")
    print(f"Rating: {x.get('starRating')} ({x.get('reviewsCount')}) | Superhost: {x.get('hostDetails',{}).get('isSuperhost')}")
    print(f"Location: {x.get('location')}")
    print(f"Price: {x.get('price')} ({x.get('priceQualifier')}) | CostPerNight: {x.get('costPerNight')} | Pricing: {x.get('pricing')}")
    print(f"HouseRules: {[h.get('title') for h in (x.get('houseRules') or [])]}")
    print(f"NotIncluded: {[a.get('title') for a in (x.get('amenities') or []) if a.get('available') is False]}")
    print(f"KeyAmenities: {[a.get('title') for a in (x.get('amenities') or []) if a.get('available') and any(k in a.get('title','').lower() for k in ['pool','hot tub','camera','decibel','ac','air cond','billiard','ping pong','grill','bar','fire'])]}")
    print(f"Description:\n{x.get('description')}\n")
