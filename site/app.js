const CREW_ROUTES = {
  stefan: {
    name: "Stefan · San Jose (SJC → SAN)",
    teamLabel: "49ers",
    teamClass: "team-niners",
    airport: "~$288 RT · T1 (SW) or T2 (Alaska)",
    flightsHtml: `
      <p><strong>Thu Apr 15 Outbound (Afternoon or After-Work):</strong><br>
      • <code>1:35 PM – 3:05 PM</code> Southwest ($144) · <code>2:46 PM – 4:12 PM</code> Alaska ($144)<br>
      • <em>Low-PTO Evening:</em> <code>6:59 PM – 8:27 PM</code> Alaska ($144) · <code>7:10 PM – 8:45 PM</code> Southwest ($144) · <code>7:59 PM – 9:30 PM</code> Alaska ($144)</p>
      <p><strong>Mon Apr 19 Return (Safe ≥ 3:30 PM Cutoff):</strong><br>
      • <code>3:34 PM – 5:06 PM</code> Alaska ($144) · <code>4:35 PM – 6:00 PM</code> Southwest ($144) · <code>5:11 PM – 6:42 PM</code> Alaska ($144) · <code>6:35 PM – 8:00 PM</code> Southwest ($144)</p>
    `,
    steps: [
      "<strong>Thu Apr 15 · Fly SJC → SAN (~1h 30m):</strong> Pair up on the same flight with Bobby (Fremont is ~25 min from SJC).",
      "<strong>Thu Night · SD Crash Pad:</strong> Uber 10–20 min south from SAN to Ben's place, our Chula Vista/National City motel, or a shared Thursday-night house between the airport and border.",
      "<strong>Fri 9:00–9:30 AM · Uber XL to PedEast:</strong> Share an Uber XL with the other flyers straight to San Ysidro <strong>PedEast</strong> (~15–20 min from South Bay).",
      "<strong>Fri ~9:45 AM · Walk Across:</strong> Meet Ben, Chris &amp; Omar at PedEast. You &amp; Chris guide the first-timers through INM (free FMM stamp) out to Farmacia Roma &amp; our 14–16p Sprinter."
    ],
    note: "<strong>Bag / Board Note:</strong> Alaska waives oversize surfboard fees (counts as 1 standard bag ≤50 lbs, ~$35/way). Southwest charges checked bags on base fares (~$35–$45)."
  },
  bobby: {
    name: "Bobby · Fremont (via SJC → SAN)",
    teamLabel: "49ers",
    teamClass: "team-niners",
    airport: "~$288 RT · SJC (25m drive)",
    flightsHtml: `
      <p><strong>Thu Apr 15 Outbound (Pair w/ Stefan from SJC):</strong><br>
      • <code>1:35 PM – 3:05 PM</code> Southwest ($144) · <code>2:46 PM – 4:12 PM</code> Alaska ($144)<br>
      • <em>After-Work Evening:</em> <code>6:59 PM – 8:27 PM</code> Alaska ($144) · <code>7:10 PM – 8:45 PM</code> Southwest ($144)</p>
      <p><strong>Mon Apr 19 Return:</strong><br>
      • <code>3:34 PM – 5:06 PM</code> Alaska ($144) · <code>4:35 PM – 6:00 PM</code> Southwest ($144) · <code>5:11 PM – 6:42 PM</code> Alaska ($144)</p>
    `,
    steps: [
      "<strong>Thu Apr 15 · Drive ~25 min down I-880 to SJC:</strong> Link up with Stefan for the 1h 30m flight to SAN.",
      "<strong>Thu Night · SD Crash Pad:</strong> Uber south from SAN to Ben's, our South Bay motel, or our shared Thursday-night house.",
      "<strong>Fri 9:00–9:30 AM · Uber XL to PedEast:</strong> Share Uber XL with flyers to San Ysidro PedEast. Follow Stefan &amp; Chris through INM (free FMM stamp) to the Sprinter at Farmacia Roma.",
      "<strong>Mon Return:</strong> Clear PedEast ~12:30 PM → arrive SAN ~1:15 PM for the 3:34 PM Alaska or 4:35 PM Southwest flight home."
    ],
    note: "<strong>Fishing Captain Note:</strong> Bringing surfboards or rods? Alaska Airlines counts a surfboard bag (≤50 lbs) as a standard checked bag with zero oversize fee."
  },
  carlos: {
    name: "Carlos · Modesto (SMF or FAT → SAN)",
    teamLabel: "Raiders (1 of 2!)",
    teamClass: "team-raiders",
    airport: "~$268 RT (SMF) or ~$308–$318 RT (FAT)",
    flightsHtml: `
      <p><strong>Thu Apr 15 Outbound (SMF ~1.5h N, $70 5-day pkg):</strong><br>
      • <strong>SMF:</strong> <code>1:30 PM – 3:05 PM</code> SW ($134) · <code>4:55 PM – 6:30 PM</code> SW ($134) · <code>5:03 PM – 6:39 PM</code> AK ($134) · <code>7:40 PM – 9:15 PM</code> SW ($134)<br>
      • <strong>FAT Alt (~1.6h S):</strong> <code>4:28 PM – 5:53 PM</code> AK ($159) · <code>5:10 PM – 6:30 PM</code> SW ($154) · <code>6:45 PM – 8:18 PM</code> AK ($159)</p>
      <p><strong>Mon Apr 19 Return:</strong><br>
      • <strong>SMF:</strong> <code>4:10 PM – 5:50 PM</code> SW ($134) · <code>4:18 PM – 6:09 PM</code> AK ($134) · <code>5:45 PM – 7:30 PM</code> SW ($134)<br>
      • <strong>FAT:</strong> <code>4:40 PM – 6:02 PM</code> AK ($159) · <code>7:00 PM – 8:25 PM</code> AK ($159)</p>
    `,
    steps: [
      "<strong>Thu Apr 15 · Drive CA-99 to SMF (~1.5h) or FAT (~1.6h):</strong> Both have nonstops and skip Bay Area bridge/pass traffic.",
      "<strong>Thu Night · SD Crash Pad:</strong> Uber south from SAN to Ben's, our South Bay motel, or shared Thu house (Omar brings the other Raiders jersey!).",
      "<strong>Fri 9:00–9:30 AM · Uber XL to PedEast:</strong> Meet Ben/Chris/Omar at PedEast, walk across with Stefan &amp; Chris for your free FMM stamp, and board our Sprinter at Farmacia Roma.",
      "<strong>Mon Return · Modesto Drive:</strong> Take the ~4:10–4:40 PM flight back to SMF/FAT so you finish the 1.5h drive to Modesto around 7:30–8:00 PM instead of midnight."
    ],
    note: "<strong>Tip:</strong> Southwest uses SAN Terminal 1; Alaska uses SAN Terminal 2. SMF economy parking runs ~$14/day (~$70 Thu–Mon)."
  },
  craig_jimmy: {
    name: "Craig & Jimmy · Boise (BOI → SAN)",
    teamLabel: "49ers",
    teamClass: "team-niners",
    airport: "~$178–$328 RT · 5 Nonstops on Thu!",
    flightsHtml: `
      <p><strong>Thu Apr 15 Outbound (BOI → SAN Nonstops):</strong><br>
      • <code>11:30 AM – 12:45 PM</code> Southwest ($69!) · <code>5:50 PM – 7:05 PM</code> Southwest ($169)<br>
      • <em>Low-PTO Evening:</em> <code>7:11 PM – 8:34 PM</code> Alaska ($69!)</p>
      <p><strong>Mon Apr 19 Return (SAN → BOI Nonstops ≥ 3:30 PM):</strong><br>
      • <code>6:33 PM – 9:59 PM</code> Alaska ($109!) · <code>8:30 PM – 11:45 PM</code> Southwest ($159)<br>
      • <em>(Note: 2:00 PM SW &amp; 10:20 AM AK are too early for the border crossing.)</em></p>
    `,
    steps: [
      "<strong>Thu Apr 15 · Fly BOI → SAN Nonstop (~2h 20m):</strong> Book the same flight early—Alaska <code>7:11 PM</code> ($69) + Mon <code>6:33 PM</code> ($109) is <strong>$178 RT nonstop</strong>!",
      "<strong>Thu Night · SD Crash Pad:</strong> Uber south from SAN to Ben's, our South Bay motel, or shared Thursday-night house.",
      "<strong>Fri 9:00–9:30 AM · Uber XL to PedEast:</strong> Ride with the flyers to PedEast, walk across with Stefan &amp; Chris guiding, get your free FMM stamp, and hop in the Sprinter at Farmacia Roma.",
      "<strong>Mon Return:</strong> We leave Ensenada 10:00–10:30 AM → cross PedEast ~12:30 PM → arrive SAN ~1:15 PM with plenty of buffer before the <strong>6:33 PM Alaska</strong> nonstop back to Boise."
    ],
    note: "<strong>Boise Steal:</strong> That $69 Thu evening Alaska outbound + $109 Mon 6:33 PM Alaska return ($178 RT) lets you work most of Thursday AND avoid sweating Monday's border."
  },
  seamus: {
    name: "Seamus · Portland (PDX → SAN)",
    teamLabel: "49ers",
    teamClass: "team-niners",
    airport: "~$358 RT · T1 (SW) or T2 (Alaska)",
    flightsHtml: `
      <p><strong>Thu Apr 15 Outbound (PDX → SAN Nonstops):</strong><br>
      • <code>1:25 PM – 3:55 PM</code> Southwest ($179) · <code>2:37 PM – 5:12 PM</code> Alaska ($179)<br>
      • <code>4:05 PM – 6:35 PM</code> Southwest ($179) · <code>5:46 PM – 8:23 PM</code> Alaska ($179) · <code>8:31 PM – 11:04 PM</code> Alaska ($179)</p>
      <p><strong>Mon Apr 19 Return (Safe ≥ 3:30 PM Cutoff):</strong><br>
      • <code>3:45 PM – 6:15 PM</code> Southwest ($179) · <code>4:18 PM – 6:57 PM</code> Alaska ($179) · <code>6:10 PM – 8:50 PM</code> Alaska ($179)</p>
    `,
    steps: [
      "<strong>Thu Apr 15 · Fly PDX → SAN Nonstop (~2h 35m):</strong> Tons of afternoon &amp; after-work options on Alaska and Southwest.",
      "<strong>Thu Night · SD Crash Pad:</strong> Uber south from SAN to Ben's, our South Bay motel, or shared Thu-night house.",
      "<strong>Fri 9:00–9:30 AM · Uber XL to PedEast:</strong> Ride with the flyers to San Ysidro PedEast, follow Stefan &amp; Chris through INM (free FMM stamp), and meet the Sprinter at Farmacia Roma.",
      "<strong>Mon Return:</strong> Clear PedEast ~12:30 PM → at SAN ~1:15 PM for the <strong>3:45 PM SW</strong> or <strong>4:18 PM Alaska</strong> nonstop home to PDX."
    ],
    note: "<strong>Tip:</strong> Grab ~$150–$200 USD in MXN Pesos cash ahead of Friday morning for street tacos, boat tips, and tolls."
  },
  chris_omar: {
    name: "Chris (49ers) & Omar (Raiders) · Los Angeles",
    teamLabel: "House Divided",
    teamClass: "team-split",
    airport: "Carpool I-5 → Park Free at Ben's",
    flightsHtml: `
      <p><strong>Drive Plan (LA → San Diego):</strong><br>
      • Leave LA Thu morning (&lt;10am) or evening (&gt;7pm) to dodge OC / Camp Pendleton I-5 gridlock (~2h–2.5h off-peak).<br>
      • <em>Backup if solo/traffic:</em> Amtrak Pacific Surfliner from LA Union Station to SD (~2h 45m, ~$36–$41/way).</p>
    `,
    steps: [
      "<strong>Thu Apr 15 · Park Free at Ben's House:</strong> Zero overnight border parking fees ($144 saved!). Extra LA gear stays safely at Ben's.",
      "<strong>Thu Night · Crew Meetup:</strong> Hang at Ben's or link up with the flyers at our South Bay / Chula Vista basecamp.",
      "<strong>Fri ~9:15 AM · Shared Uber XL to PedEast:</strong> Ben, Chris &amp; Omar share 1 Uber XL from Ben's straight to San Ysidro PedEast (~15–20 min).",
      "<strong>Fri ~9:45 AM · Border Co-Pilot (Chris):</strong> Since Chris has walked PedEast before, he helps Stefan walk the first-timers through INM (free FMM) out to Farmacia Roma.",
      "<strong>Mon Return:</strong> Walk back through PedEast ~12:30 PM, Uber XL to Ben's, grab the car &amp; cruise back to LA."
    ],
    note: "<strong>Raiders Alert:</strong> Omar &amp; Carlos are outnumbered 7-to-2—better bring your A-game for the Saturday yellowtail jackpot!"
  },
  ben: {
    name: "Ben · San Diego (Local Host)",
    teamLabel: "49ers",
    teamClass: "team-niners",
    airport: "Local Staging & Border Captain",
    flightsHtml: `
      <p><strong>Local Setup:</strong><br>
      • Stage Chris &amp; Omar's car at your place Thu–Mon ($0 parking) + host any early flyers if you have couch/guest space.<br>
      • No flights, no hotel needed—just get Ben + Chris + Omar to PedEast Friday by 9:30–9:45 AM.</p>
    `,
    steps: [
      "<strong>Thu Apr 15 · Host / Rally Point:</strong> Stage Chris &amp; Omar's car and meet up with the flyers in South Bay or at your place.",
      "<strong>Fri ~9:15 AM · Roll to PedEast:</strong> Share 1 Uber XL (or household drop-off) with Chris &amp; Omar to San Ysidro PedEast.",
      "<strong>Fri ~9:45 AM · Walk PedEast Together:</strong> Walk across with Stefan &amp; Chris leading the way, get your free FMM stamp, and hop in the Sprinter at Farmacia Roma.",
      "<strong>Mon ~12:30 PM · PedEast Return:</strong> Walk back northbound (tap Passport Card in Ready Lane if you have one), Uber back to your house with Chris &amp; Omar—home by ~1:30 PM!"
    ],
    note: "<strong>Local MVP:</strong> Staging Chris &amp; Omar's car at your house eliminates border lot costs and hassle for the whole SoCal crew."
  }
};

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

  pills.forEach((btn) => {
    btn.setAttribute("aria-pressed", String(btn.dataset.member === key));
  });

  routeTeam.textContent = data.teamLabel;
  routeTeam.className = `team-badge ${data.teamClass}`;
  routeName.textContent = data.name;
  routeAirport.textContent = data.airport;
  routeFlights.innerHTML = data.flightsHtml;
  routeSteps.innerHTML = data.steps.map((s) => `<li>${s}</li>`).join("");
  routeNote.innerHTML = data.note;
}

pills.forEach((btn) => {
  btn.addEventListener("click", () => selectMember(btn.dataset.member));
});

const voteForm = document.getElementById("vote-form");
const votePreview = document.getElementById("vote-preview");
const copyBtn = document.getElementById("copy-vote-btn");
const copyStatus = document.getElementById("copy-status");

function updateVotePreview() {
  const who = document.getElementById("vote-who").value;
  const dates = document.getElementById("vote-dates").value;
  const h1 = document.getElementById("vote-house1").value;
  const h2 = document.getElementById("vote-house2").value;
  const shuttle = document.getElementById("vote-shuttle").value;
  const dinner = document.getElementById("vote-dinner").value;

  votePreview.textContent =
    `${who} Vote (Baja Apr 15-19):\n` +
    `1) Dates/Thu Stay: ${dates}\n` +
    `2) Houses: #1 ${h1} | #2 ${h2}\n` +
    `3) Shuttle: ${shuttle} | Dinner: ${dinner}\n` +
    `Good for $450 deposit once poll closes!`;
}

voteForm.addEventListener("change", () => {
  copyStatus.textContent = "";
  updateVotePreview();
});

copyBtn.addEventListener("click", async () => {
  const text = votePreview.textContent;
  try {
    await navigator.clipboard.writeText(text);
    copyStatus.textContent = "Copied! Paste into group chat.";
  } catch {
    copyStatus.textContent = "Tap & hold the black box above to copy.";
  }
});

updateVotePreview();
