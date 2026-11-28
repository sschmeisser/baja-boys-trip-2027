const CREW_ROUTES = {
  stefan: {
    badge: "Bay Area · SJC",
    name: "Stefan · San Jose (SJC → SAN)",
    airport: "T1 (Southwest) · T2 (Alaska)",
    flightsHtml: `
      <p><strong>Thu Apr 15:</strong> <code>1:35p</code> SW · <code>2:46p</code> AK · <em>Evening:</em> <code>6:59p</code> AK · <code>7:10p</code> SW · <code>7:59p</code> AK</p>
      <p><strong>Mon Apr 19 (≥ 3:30p):</strong> <code>3:34p</code> AK · <code>4:35p</code> SW · <code>5:11p</code> AK · <code>6:35p</code> SW</p>
    `,
    steps: [
      "<strong>Thu:</strong> Fly SJC → SAN (~1.5h) with Bobby and meet up at Ben's or our nearby IHG hotel for dinner and beers together.",
      "<strong>Fri 9:15 AM:</strong> Share Ubers to the <strong>San Ysidro walk-across border gate</strong> (Uber destination: <strong>PedEast</strong>) and meet Ben, Chris &amp; Omar outside the entrance.",
      "<strong>Fri ~9:45 AM:</strong> Walk across together, step one block past Farmacia Roma taxi stand, and grab 3 Ubers (~20 min) straight to the house."
    ],
    note: "<strong>Pack Light:</strong> Carry-on only—if you're surfing, boards, 4/3mm wetsuits, and booties are rented locally in Baja (just pack boardshorts/rashguard)."
  },
  bobby: {
    badge: "Bay Area · SJC",
    name: "Bobby · Fremont (via SJC → SAN)",
    airport: "SJC (~25 min drive)",
    flightsHtml: `
      <p><strong>Thu Apr 15:</strong> <code>1:35p</code> SW · <code>2:46p</code> AK · <em>Evening:</em> <code>6:59p</code> AK · <code>7:10p</code> SW</p>
      <p><strong>Mon Apr 19 (≥ 3:30p):</strong> <code>3:34p</code> AK · <code>4:35p</code> SW · <code>5:11p</code> AK</p>
    `,
    steps: [
      "<strong>Thu:</strong> Drive down I-880 to SJC to fly with Stefan into SAN, then link up at our IHG hotel near Ben's for dinner.",
      "<strong>Fri Morning:</strong> Share Ubers to the San Ysidro walk-across border gate (PedEast drop-off), meet Ben, Chris &amp; Omar outside, walk across together, and take 3 Ubers (~20 min) to Real del Mar.",
      "<strong>Mon:</strong> Leave the house at 10:30 AM, walk back north together, and reach SAN around 1:00 PM for afternoon flights home."
    ],
    note: "<strong>No Board Bag Needed:</strong> Rent boards and 4/3mm wetsuits locally near K-38 / Rosarito (just pack boardshorts/rashguard)."
  },
  carlos: {
    badge: "Central Valley · SMF / FAT",
    name: "Carlos · Modesto (SMF or FAT → SAN)",
    airport: "T1 (Southwest) · T2 (Alaska)",
    flightsHtml: `
      <p><strong>Thu Apr 15:</strong> <strong>SMF:</strong> <code>1:30p</code>, <code>4:55p</code>, <code>7:40p</code> SW · <code>5:03p</code> AK<br><strong>FAT:</strong> <code>4:28p</code> AK · <code>5:10p</code> SW · <code>6:45p</code> AK</p>
      <p><strong>Mon Apr 19 (≥ 3:30p):</strong> <strong>SMF:</strong> <code>4:10p</code>, <code>5:45p</code> SW · <code>4:18p</code>, <code>5:59p</code> AK<br><strong>FAT:</strong> <code>4:40p</code>, <code>7:00p</code> AK</p>
    `,
    steps: [
      "<strong>Thu:</strong> Drive CA-99 to SMF (~1.5h) or FAT (~1.6h) for a nonstop into SAN, then join everyone near Ben's for dinner.",
      "<strong>Fri Morning:</strong> Share Ubers to the San Ysidro walk-across border gate (PedEast), meet Ben, Chris &amp; Omar at the entrance, cross together as a group, and Uber (~20 min) south to the house.",
      "<strong>Mon:</strong> The ~4:10–4:40 PM nonstop returns get you back to Modesto around dinner time."
    ],
    note: "<strong>Airport Tip:</strong> Southwest uses SAN Terminal 1; Alaska uses SAN Terminal 2."
  },
  craig_jimmy: {
    badge: "Idaho · BOI",
    name: "Craig & Jimmy · Boise (BOI → SAN)",
    airport: "Nonstop Routes (~2h 20m)",
    flightsHtml: `
      <p><strong>Thu Apr 15:</strong> <code>11:30a</code> SW · <code>5:50p</code> SW · <code>7:11p</code> AK</p>
      <p><strong>Mon Apr 19:</strong> <code>6:33p</code> AK · <code>8:30p</code> SW</p>
    `,
    steps: [
      "<strong>Thu:</strong> Hop on the late-afternoon Southwest or 7:11 PM Alaska nonstop into SAN and meet everyone at our San Diego hotel/dinner.",
      "<strong>Fri Morning:</strong> Share Ubers to the San Ysidro walk-across border gate (PedEast), meet Ben, Chris &amp; Omar outside, walk across together, and grab Ubers (~20 min) to the house.",
      "<strong>Mon:</strong> Cross into San Diego around midday with the crew—plenty of time to grab lunch in town before heading to SAN for the 6:33 PM Alaska return."
    ],
    note: "<strong>Return Timing:</strong> Book the 6:33 PM Alaska flight or later Monday—anything earlier is too tight with the border walk."
  },
  seamus: {
    badge: "Pacific NW · PDX",
    name: "Seamus · Portland (PDX → SAN)",
    airport: "T1 (Southwest) · T2 (Alaska)",
    flightsHtml: `
      <p><strong>Thu Apr 15:</strong> <code>1:25p</code>, <code>4:05p</code> SW · <code>2:37p</code>, <code>5:46p</code>, <code>8:31p</code> AK</p>
      <p><strong>Mon Apr 19 (≥ 3:30p):</strong> <code>3:45p</code> SW · <code>4:18p</code>, <code>6:10p</code> AK</p>
    `,
    steps: [
      "<strong>Thu:</strong> Grab any afternoon or after-work nonstop PDX → SAN (~2h 35m) and link up near Ben's for dinner and beers.",
      "<strong>Fri Morning:</strong> Ride to the San Ysidro walk-across border gate (PedEast) with the flyers, meet Ben, Chris &amp; Omar at the entrance, cross on foot together, and take Ubers (~20 min) down to Real del Mar.",
      "<strong>Mon:</strong> Walk north back across the border around midday and reach SAN by ~1:00 PM for the 3:45 PM SW or 4:18 PM AK flight home."
    ],
    note: "<strong>Cash Tip:</strong> Convert some pesos ahead of Friday morning for street tacos, tolls, and boat tips."
  },
  chris_omar: {
    badge: "SoCal · LA Drive",
    name: "Chris & Omar · Los Angeles",
    airport: "Carpool I-5 → Park at Ben's",
    flightsHtml: `
      <p><strong>Drive Plan:</strong> Roll south down I-5 Thursday morning (before 10am) or evening (after 7pm) to dodge OC traffic.<br><em>Backup:</em> Amtrak Pacific Surfliner from LA Union Station into San Diego.</p>
    `,
    steps: [
      "<strong>Thu:</strong> Park at Ben's house for the weekend and meet the crew for casual dinner and drinks nearby.",
      "<strong>Fri 9:15 AM:</strong> Share an Uber with Ben to the San Ysidro walk-across border gate (PedEast), meet the flyers outside, walk across together, and Uber (~20 min) to Real del Mar.",
      "<strong>Mon:</strong> Reverse the trip—cross north with the group, hop in an Uber back to Ben's, grab your car, and cruise back up to LA."
    ],
    note: "<strong>Extra Space:</strong> Leaving the car at Ben's lets you bring any extra weekend gear cleanly from LA."
  },
  ben: {
    badge: "San Diego · Local Host",
    name: "Ben · San Diego",
    airport: "Thursday Crew Anchor",
    flightsHtml: `
      <p><strong>San Diego Base:</strong> Once we confirm your neighborhood, we'll book our Thursday IHG hotel nearby so everyone hangs together that night.</p>
    `,
    steps: [
      "<strong>Thu:</strong> Host Chris &amp; Omar's car for the weekend and rally the crew near your place for dinner and beers.",
      "<strong>Fri 9:15 AM:</strong> Uber down to the San Ysidro walk-across border gate (PedEast) with Chris and Omar, meet the flyers at the entrance, walk across together, and head to the house.",
      "<strong>Mon:</strong> Cross back north around midday with the group and head straight home by early afternoon."
    ],
    note: "<strong>Need From You:</strong> Drop your neighborhood/cross-streets in the group chat so we can grab the nearest IHG hotel."
  }
};

/* CREW TABS */
const pills = document.querySelectorAll(".crew-pill");
const routeBadge = document.getElementById("route-badge");
const routeName = document.getElementById("route-name");
const routeAirport = document.getElementById("route-airport");
const routeFlights = document.getElementById("route-flights");
const routeSteps = document.getElementById("route-steps");
const routeNote = document.getElementById("route-note");

function selectMember(key) {
  const data = CREW_ROUTES[key];
  if (!data) return;
  pills.forEach((btn) => btn.setAttribute("aria-pressed", String(btn.dataset.member === key)));
  routeBadge.textContent = data.badge;
  routeName.textContent = data.name;
  routeAirport.textContent = data.airport;
  routeFlights.innerHTML = data.flightsHtml;
  routeSteps.innerHTML = data.steps.map((s) => `<li>${s}</li>`).join("");
  routeNote.innerHTML = data.note;
}
pills.forEach((btn) => btn.addEventListener("click", () => selectMember(btn.dataset.member)));

/* PHOTO LIGHTBOX */
const modal = document.getElementById("photo-modal");
const modalImg = document.getElementById("modal-img");
const modalCap = document.getElementById("modal-cap");
const modalClose = document.getElementById("modal-close");

document.querySelectorAll(".photo-tile").forEach((tile) => {
  tile.addEventListener("click", () => {
    modalImg.src = tile.dataset.full;
    modalImg.alt = tile.dataset.cap;
    modalCap.textContent = tile.dataset.cap;
    modal.showModal();
  });
});
modalClose?.addEventListener("click", () => modal.close());
modal?.addEventListener("click", (e) => { if (e.target === modal) modal.close(); });

/* INTERACTIVE LEAFLET ROUTE MAP */
window.addEventListener("DOMContentLoaded", () => {
  const el = document.getElementById("trip-map");
  if (!el || typeof L === "undefined") return;

  const map = L.map(el, { scrollWheelZoom: false });
  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 18,
    attribution: "&copy; OpenStreetMap"
  }).addTo(map);

  const stops = [
    { c: [32.7338, -117.1933], col: "#0b2239", t: "San Diego (SAN & Thu Meetup)", d: "Thu arrival, Ben's house & nearby IHG hotel" },
    { c: [32.5425, -117.0294], col: "#0f766e", t: "San Ysidro Walk-Across Border (PedEast)", d: "24/7 pedestrian bridge: walk across together -> grab free FMM -> walk 1 block -> Ubers" },
    { c: [32.4486, -117.1023], col: "#d95d24", t: "Real del Mar Estate (Basecamp)", d: "20 min south of border · Pool table, kiosk bar, hot tub" },
    { c: [32.2756, -117.0186], col: "#b45309", t: "K-38 / Rosarito Surf", d: "Short Uber run · local board & wetsuit rentals" },
    { c: [31.8635, -116.6285], col: "#d95d24", t: "Ensenada Harbor", d: "Sat Sprinter -> Sergio's Boat · Sun Manzanilla dinner" }
  ];

  stops.forEach((s) => {
    L.circleMarker(s.c, {
      radius: 9, color: "#fff", weight: 2.5, fillColor: s.col, fillOpacity: 0.95
    }).addTo(map).bindPopup(`<strong>${s.t}</strong><br>${s.d}`);
  });

  L.polyline([[32.7338, -117.1933], [32.5425, -117.0294], [32.4486, -117.1023]], {
    color: "#0f766e", weight: 3.5, dashArray: "6 6"
  }).addTo(map);

  L.polyline([[32.4486, -117.1023], [32.2756, -117.0186], [31.8635, -116.6285]], {
    color: "#d95d24", weight: 3.5
  }).addTo(map);

  const views = {
    all: L.latLngBounds([[31.82, -117.25], [32.78, -116.58]]),
    border: L.latLngBounds([[32.42, -117.24], [32.77, -116.98]]),
    boat: L.latLngBounds([[31.83, -117.15], [32.48, -116.58]])
  };
  map.fitBounds(views.all, { padding: [22, 22] });

  document.querySelectorAll(".map-chip").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".map-chip").forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
      const b = views[btn.dataset.view];
      if (b) map.fitBounds(b, { padding: [22, 22] });
    });
  });
});
