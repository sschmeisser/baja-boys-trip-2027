const CREW_ROUTES = {
  stefan: {
    name: "Stefan · San Jose (SJC → SAN)",
    teamLabel: "49ers",
    teamClass: "team-niners",
    airport: "~$288 RT · T1 (SW) or T2 (AK)",
    flightsHtml: `
      <p><strong>Thu Apr 15:</strong> <code>1:35p</code> SW ($144) · <code>2:46p</code> AK ($144) · <em>After work:</em> <code>6:59p</code> AK ($144) · <code>7:10p</code> SW ($144) · <code>7:59p</code> AK ($144)</p>
      <p><strong>Mon Apr 19 (≥ 3:30p):</strong> <code>3:34p</code> AK ($144) · <code>4:35p</code> SW ($144) · <code>5:11p</code> AK ($144) · <code>6:35p</code> SW ($144)</p>
    `,
    steps: [
      "<strong>Thu:</strong> Fly SJC → SAN (~1.5h) w/ Bobby; crash at IHG suite (Stefan's points) or Ben's.",
      "<strong>Fri 9:15 AM:</strong> Share Uber XL w/ flyers to San Ysidro <strong>PedEast</strong> (~20m).",
      "<strong>Fri 9:45 AM:</strong> You &amp; Chris guide everyone through PedEast → 3 Ubers (~20m) to Real del Mar."
    ],
    note: "<strong>Carry-on only:</strong> Surfers rent boards locally at K-38—fits 3 guys + bags cleanly per Uber."
  },
  bobby: {
    name: "Bobby · Fremont (via SJC → SAN)",
    teamLabel: "49ers",
    teamClass: "team-niners",
    airport: "~$288 RT · SJC (25m drive)",
    flightsHtml: `
      <p><strong>Thu Apr 15:</strong> <code>1:35p</code> SW ($144) · <code>2:46p</code> AK ($144) · <em>After work:</em> <code>6:59p</code> AK ($144) · <code>7:10p</code> SW ($144)</p>
      <p><strong>Mon Apr 19 (≥ 3:30p):</strong> <code>3:34p</code> AK ($144) · <code>4:35p</code> SW ($144) · <code>5:11p</code> AK ($144)</p>
    `,
    steps: [
      "<strong>Thu:</strong> Drive ~25m down I-880 to SJC &amp; fly w/ Stefan; stay at IHG suite or Ben's.",
      "<strong>Fri 9:15 AM:</strong> Uber XL w/ flyers to PedEast → walk across w/ Stefan &amp; Chris → 3 Ubers (20m) to house.",
      "<strong>Mon:</strong> 10:30 AM Uber to PedEast → arrive SAN ~1:00 PM for 3:34p AK or 4:35p SW home."
    ],
    note: "<strong>No board bag needed:</strong> Rent boards &amp; 4/3mm wetsuits locally near K-38."
  },
  carlos: {
    name: "Carlos · Modesto (SMF or FAT → SAN)",
    teamLabel: "Raiders (1 of 2!)",
    teamClass: "team-raiders",
    airport: "~$268 RT (SMF) · ~$308–$318 (FAT)",
    flightsHtml: `
      <p><strong>Thu Apr 15:</strong> <strong>SMF:</strong> <code>1:30p</code>, <code>4:55p</code>, <code>7:40p</code> SW ($134) · <code>5:03p</code> AK ($134)<br><strong>FAT:</strong> <code>4:28p</code> AK ($159) · <code>5:10p</code> SW ($154) · <code>6:45p</code> AK ($159)</p>
      <p><strong>Mon Apr 19:</strong> <strong>SMF:</strong> <code>4:10p</code>, <code>5:45p</code> SW ($134) · <code>4:18p</code>, <code>5:59p</code> AK ($134)<br><strong>FAT:</strong> <code>4:40p</code>, <code>7:00p</code> AK ($159)</p>
    `,
    steps: [
      "<strong>Thu:</strong> Drive CA-99 to SMF (~1.5h, $70 pkg) or FAT (~1.6h) → nonstop to SAN; stay at IHG suite or Ben's.",
      "<strong>Fri 9:15 AM:</strong> Uber XL to PedEast → walk across w/ Stefan &amp; Chris → 3 Ubers (20m) to house.",
      "<strong>Mon:</strong> ~4:10–4:40 PM return gets you back to Modesto around 7:30–8:00 PM."
    ],
    note: "<strong>Terminals:</strong> Southwest = SAN T1 · Alaska = SAN T2. Omar has your Raiders backup!"
  },
  craig_jimmy: {
    name: "Craig & Jimmy · Boise (BOI → SAN)",
    teamLabel: "49ers",
    teamClass: "team-niners",
    airport: "~$178–$328 RT · 5 Nonstops",
    flightsHtml: `
      <p><strong>Thu Apr 15:</strong> <code>11:30a</code> SW ($69!) · <code>5:50p</code> SW ($169) · <code>7:11p</code> AK ($69!)</p>
      <p><strong>Mon Apr 19:</strong> <code>6:33p</code> AK ($109!) · <code>8:30p</code> SW ($159)</p>
    `,
    steps: [
      "<strong>Thu:</strong> Grab Alaska <code>7:11p</code> ($69) + Mon <code>6:33p</code> ($109) = <strong>$178 RT nonstop</strong>; crash at IHG or Ben's.",
      "<strong>Fri 9:15 AM:</strong> Uber XL to PedEast → walk across w/ Stefan &amp; Chris → 3 Ubers (20m) to house.",
      "<strong>Mon:</strong> Cross PedEast by ~12:15 PM → zero stress before your 6:33 PM Alaska return."
    ],
    note: "<strong>Best deal in the crew:</strong> $178 RT nonstop. For Mon, only book <code>6:33p</code> AK or later — anything earlier is too tight after the border crossing."
  },
  seamus: {
    name: "Seamus · Portland (PDX → SAN)",
    teamLabel: "49ers",
    teamClass: "team-niners",
    airport: "~$358 RT · T1 (SW) or T2 (AK)",
    flightsHtml: `
      <p><strong>Thu Apr 15:</strong> <code>1:25p</code>, <code>4:05p</code> SW ($179) · <code>2:37p</code>, <code>5:46p</code>, <code>8:31p</code> AK ($179)</p>
      <p><strong>Mon Apr 19:</strong> <code>3:45p</code> SW ($179) · <code>4:18p</code>, <code>6:10p</code> AK ($179)</p>
    `,
    steps: [
      "<strong>Thu:</strong> Afternoon or after-work nonstop PDX → SAN (~2h 35m); crash at IHG suite or Ben's.",
      "<strong>Fri 9:15 AM:</strong> Uber XL w/ flyers to PedEast → walk across w/ Stefan &amp; Chris → 3 Ubers (20m) to house.",
      "<strong>Mon:</strong> Clear PedEast ~12:15 PM → SAN ~1:00 PM for 3:45p SW or 4:18p AK home."
    ],
    note: "<strong>Tip:</strong> Grab ~$150–$200 USD in Pesos ahead of Friday for street tacos &amp; boat tips."
  },
  chris_omar: {
    name: "Chris (49ers) & Omar (Raiders) · LA",
    teamLabel: "House Divided",
    teamClass: "team-split",
    airport: "Carpool I-5 · $0 Parking at Ben's",
    flightsHtml: `
      <p><strong>Drive Plan:</strong> Leave LA before 10am or after 7pm (~2–2.5h off-peak) → park free at Ben's Thu–Mon.<br><em>Backup:</em> Amtrak Surfliner from LA Union Station (~2h 45m, ~$36–$41/way).</p>
    `,
    steps: [
      "<strong>Thu:</strong> Park free at Ben's &amp; meet crew for dinner &amp; beers.",
      "<strong>Fri 9:15 AM:</strong> Uber XL w/ Ben to PedEast (~15m). Chris co-pilots first-timers through the crossing.",
      "<strong>Fri ~10:00 AM:</strong> 3 Ubers (~20m) to Real del Mar. <strong>Mon:</strong> Reverse — 3 Ubers to PedEast; back at Ben's car by ~1:15 PM."
    ],
    note: "<strong>Raiders Alert:</strong> Omar &amp; Carlos are outnumbered 7-to-2 on the pool table &amp; boat jackpot!"
  },
  ben: {
    name: "Ben · San Diego (Local Host)",
    teamLabel: "49ers",
    teamClass: "team-niners",
    airport: "Local SD Staging Anchor",
    flightsHtml: `
      <p><strong>Local Setup:</strong> Host Chris &amp; Omar's car ($0 parking) Thu–Mon + crash pad alongside Stefan's IHG suites.</p>
    `,
    steps: [
      "<strong>Thu:</strong> Stage LA car &amp; meet flyers for dinner.",
      "<strong>Fri 9:15 AM:</strong> Share Uber XL w/ Chris &amp; Omar to PedEast (~15m) → walk across → 3 Ubers (20m) to house.",
      "<strong>Mon:</strong> Uber to PedEast ~11:30 AM, walk north (Ready Lane w/ Passport Card), Uber home by ~1:15 PM."
    ],
    note: "<strong>MVP Move:</strong> Hosting the LA car saves everyone border lot logistics."
  }
};

/* CREW TABS */
const pills = document.querySelectorAll(".crew-pill");
const routeTeam = document.getElementById("route-team");
const routeName = document.getElementById("route-name");
const routeAirport = document.getElementById("route-airport");
const routeFlights = document.getElementById("route-flights");
const routeSteps = document.getElementById("route-steps");
const routeNote = document.getElementById("route-note");

function selectMember(key) {
  const data = CREW_ROUTES[key];
  if (!data) return;
  pills.forEach((btn) => btn.setAttribute("aria-pressed", String(btn.dataset.member === key)));
  routeTeam.textContent = data.teamLabel;
  routeTeam.className = `team-badge ${data.teamClass}`;
  routeName.textContent = data.name;
  routeAirport.textContent = data.airport;
  routeFlights.innerHTML = data.flightsHtml;
  routeSteps.innerHTML = data.steps.map((s) => `<li>${s}</li>`).join("");
  routeNote.innerHTML = data.note;
}
pills.forEach((btn) => btn.addEventListener("click", () => selectMember(btn.dataset.member)));

/* PHOTO LIGHTBOX (<dialog>) */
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
    { c: [32.7338, -117.1933], col: "#0b2239", t: "SAN Airport & IHG Suites", d: "Thu Apr 15 arrival + Hotel Circle / IHG points stay" },
    { c: [32.5425, -117.0294], col: "#0f766e", t: "PedEast Border Crossing (24/7)", d: "Fri 9:45a walk across -> grab free FMM -> 3 Ubers" },
    { c: [32.4486, -117.1023], col: "#d95d24", t: "Real del Mar Estate (BASECAMP)", d: "20m S of border! Pool table, kiosk bar, hot tub" },
    { c: [32.2756, -117.0186], col: "#b45309", t: "K-38 Surf Break", d: "20m via Uber · rent boards & 4/3mm wetsuits locally" },
    { c: [31.8635, -116.6285], col: "#d95d24", t: "Ensenada Harbor", d: "Sat Sprinter -> Sergio's 50-ft Boat · Sun Manzanilla" }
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
