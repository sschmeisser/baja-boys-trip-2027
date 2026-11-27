const CREW_ROUTES = {
  stefan: {
    name: "Stefan · San Jose, CA (SJC)",
    teamLabel: "49ers",
    teamClass: "team-niners",
    airport: "Terminal 1 (SW) or Terminal 2 (Alaska)",
    steps: [
      "<strong>Thu Apr 15 · Fly SJC → SAN (~1h 30m):</strong> Pair up on the same nonstop with Bobby (Fremont is ~25m from SJC). Land 2–5 PM, or catch a Low-PTO 7:30–9:30 PM evening flight after work.",
      "<strong>Thu Night · San Diego Staging:</strong> Uber (~5–8 min) to Liberty Station or Little Italy hotel for dinner &amp; beers at Stone Brewing.",
      "<strong>Fri 9:00–9:30 AM · Roll to PedEast:</strong> Hop into 1 of 2 Uber XLs with the flyers straight to San Ysidro <strong>PedEast</strong> (~25 min, ~$15–$22/flyer total RT).",
      "<strong>Fri ~9:45 AM · Lead the Border Walk:</strong> Meet Ben, Chris &amp; Omar at PedEast. You &amp; Chris guide the crew through INM (free FMM stamp) out to Farmacia Roma &amp; our 14–16p Sprinter.",
      "<strong>Mon Return · Safe Flight Cutoff:</strong> Checkout 10:00–10:30 AM → PedEast crossing ~12:30 PM → arrive SAN ~1:15 PM. Book Monday return <strong>≥ 3:30–4:00 PM</strong>."
    ],
    note: "<strong>Pro Tip:</strong> Both Alaska (~330d) and Southwest (6–9 mo) already have April 2027 schedules open. Alaska waives oversize surfboard fees (≤50 lbs = 1 standard bag)."
  },
  bobby: {
    name: "Bobby · Fremont, CA (via SJC)",
    teamLabel: "49ers",
    teamClass: "team-niners",
    airport: "SJC (25m drive) · T1 (SW) or T2 (Alaska)",
    steps: [
      "<strong>Thu Apr 15 · Drive ~25 min down I-880 to SJC:</strong> Sync flights with Stefan out of SJC (smoother security &amp; closer than OAK).",
      "<strong>Thu · Fly SJC → SAN (~1h 30m):</strong> Land 2–5 PM (or take the post-work 7:30–9:30 PM Low-PTO flight).",
      "<strong>Thu Night · SD Basecamp:</strong> Uber to Liberty Station / Little Italy hotel with Stefan &amp; the crew.",
      "<strong>Fri 9:00–9:30 AM · Uber XL to PedEast:</strong> Share Uber XL to San Ysidro PedEast (~25 min). Walk across together with Stefan &amp; Chris leading the way, get your free FMM stamp, and board the Sprinter at Farmacia Roma.",
      "<strong>Mon Return · Safe Flight Cutoff:</strong> Clear PedEast by ~12:30 PM → at SAN ~1:15 PM. Book Monday return <strong>≥ 3:30–4:00 PM</strong>."
    ],
    note: "<strong>Fishing Captain Note:</strong> Bringing a rod or board? Alaska Airlines waives oversize surfboard fees (standard checked bag rate under 50 lbs)."
  },
  carlos: {
    name: "Carlos · Modesto, CA (SMF or FAT)",
    teamLabel: "Raiders (1 of 2!)",
    teamClass: "team-raiders",
    airport: "SMF (~$70 pkg) or FAT · Nonstop to SAN",
    steps: [
      "<strong>Thu Apr 15 · Drive to SMF (~1.5h N) or FAT (~1.6h S):</strong> SMF saves ~$20–$25 on 5-day economy parking (~$70 total) and skips Bay Area pass traffic.",
      "<strong>Thu · Fly Nonstop to SAN (~1h 20m):</strong> Alaska &amp; Southwest both run frequent nonstops from SMF and FAT. Land 2–5 PM or take the Low-PTO evening bank.",
      "<strong>Thu Night · SD Basecamp:</strong> Uber 5–8 min to Liberty Station / Little Italy hotel (Omar will back up your Raiders jersey!).",
      "<strong>Fri 9:00–9:30 AM · Uber XL to PedEast:</strong> Ride with the flyers to PedEast, follow Stefan &amp; Chris through the INM FMM booth, and step out to Farmacia Roma to meet the Sprinter.",
      "<strong>Mon Return · Doorstep Reality Check:</strong> PedEast clears ~12:30 PM → book SAN departure <strong>≥ 3:30–4:00 PM</strong> so you land SMF/FAT early evening and make the 1.5h drive back to Modesto at a sane hour."
    ],
    note: "<strong>Tip:</strong> Confirm Terminal 1 (Southwest) vs. Terminal 2 (Alaska) at SAN so we coordinate Thu afternoon rides."
  },
  craig_jimmy: {
    name: "Craig & Jimmy · Boise, ID (BOI)",
    teamLabel: "49ers",
    teamClass: "team-niners",
    airport: "BOI → SAN (~2h 25m nonstop)",
    steps: [
      "<strong>Thu Apr 15 · Fly BOI → SAN Nonstop:</strong> Alaska (~1/day direct) &amp; Southwest operate BOI–SAN (1-stop backups via SLC/SEA/SMF/OAK). Book early together for the same flight!",
      "<strong>Thu Night · SD Basecamp:</strong> Uber 5–8 min to Liberty Station / Little Italy hotel for dinner &amp; beers.",
      "<strong>Fri 9:00–9:30 AM · Uber XL to PedEast:</strong> Ride to San Ysidro PedEast with the flyers. Stefan &amp; Chris walk everyone through the free FMM stamp &amp; X-ray to our waiting Sprinter at Farmacia Roma.",
      "<strong>Mon Return · CRITICAL BOISE CUTOFF:</strong> We leave Ensenada 10:00–10:30 AM → clear PedEast ~12:30 PM → arrive SAN ~1:15 PM. Book Monday flights <strong>≥ 3:30–4:00 PM</strong> (if the BOI nonstop leaves earlier, grab a late-afternoon 1-stop via SLC/SEA/SMF so you aren't sweating the border)."
    ],
    note: "<strong>Surfboards / Gear:</strong> On Alaska, surfboards count as a standard checked bag (≤50 lbs, no oversize fee). Bring a Passport Book!"
  },
  seamus: {
    name: "Seamus · Portland, OR (PDX)",
    teamLabel: "49ers",
    teamClass: "team-niners",
    airport: "PDX → SAN (3–5 daily nonstops, ~2h 30m)",
    steps: [
      "<strong>Thu Apr 15 · Fly PDX → SAN Nonstop:</strong> Lots of daily options on Alaska (T2) and Southwest (T1) from morning through 9:30 PM.",
      "<strong>Thu Night · SD Basecamp:</strong> Uber 5–8 min to Liberty Station / Little Italy hotel (great hotel Wi-Fi if you need a 7–9 AM Friday work window).",
      "<strong>Fri 9:00–9:30 AM · Uber XL to PedEast:</strong> Ride with the flyers to San Ysidro PedEast, walk across with Stefan &amp; Chris guiding, stamp free FMM, and hop on the Sprinter at Farmacia Roma.",
      "<strong>Mon Return · Safe Flight Cutoff:</strong> Clear PedEast ~12:30 PM → at SAN ~1:15 PM. Book an afternoon/evening PDX nonstop <strong>≥ 3:30–4:00 PM</strong>."
    ],
    note: "<strong>Treasurer Tip:</strong> Remember to bring $150–$200 USD in MXN Pesos cash before Friday morning or grab Pesos at an ATM/bank ahead of the trip."
  },
  chris_omar: {
    name: "Chris (49ers) & Omar (Raiders) · Los Angeles",
    teamLabel: "House Divided (1 Niners / 1 Raiders)",
    teamClass: "team-split",
    airport: "Drive I-5 Carpool → Park Free at Ben's",
    steps: [
      "<strong>Thu Apr 15 · Carpool LA → San Diego:</strong> Leave morning (<10am) or evening (>7pm) to dodge OC/Camp Pendleton I-5 traffic. Park <strong>for $0 at Ben's house</strong> in SD (saves $144 border lot fees!).",
      "<strong>Thu Night · Meet the Flyers:</strong> Grab dinner &amp; beers with everyone at Liberty Station / Little Italy (crash at Ben's or nearby).",
      "<strong>Fri ~9:15 AM · Shared Uber XL from Ben's to PedEast:</strong> Ben, Chris &amp; Omar share 1 Uber XL straight to San Ysidro PedEast (~15–20 min)—no overnight border parking needed.",
      "<strong>Fri ~9:45 AM · Border Co-Pilot (Chris):</strong> Since Chris has walked PedEast before, he helps Stefan shepherd the first-timers through INM (free FMM stamp) to Farmacia Roma.",
      "<strong>Mon Return · PedEast → Ben's → LA:</strong> Walk back through PedEast ~12:30 PM, Uber XL to Ben's house, grab your car &amp; cruise back to LA."
    ],
    note: "<strong>Bonus:</strong> Extra luggage, coolers, or boards that don't need to cross into Baja can stay safely locked at Ben's house all weekend."
  },
  ben: {
    name: "Ben · San Diego, CA (Local Host)",
    teamLabel: "49ers",
    teamClass: "team-niners",
    airport: "Local Basecamp & Border Captain",
    steps: [
      "<strong>Thu Apr 15 · Stage Chris &amp; Omar's Car:</strong> Host LA carpool vehicle at your place ($0 overnight parking) and link up with the 6 flyers for Thu dinner at Liberty Station / Little Italy.",
      "<strong>Fri ~9:15 AM · Ben + Chris + Omar to PedEast:</strong> Take 1 shared Uber XL (or household drop-off) from your place directly to San Ysidro PedEast to meet the 6 flyers.",
      "<strong>Fri ~9:45 AM · Walk PedEast Together:</strong> Follow Stefan &amp; Chris through the PedEast hall, grab your free FMM tourist stamp at INM, and board the 14–16p Sprinter at Farmacia Roma.",
      "<strong>Mon ~12:30 PM · PedEast Return:</strong> Walk back northbound (use Ready Lane if holding a Passport Card), Uber back to your place with Chris &amp; Omar—home by ~1:30 PM!"
    ],
    note: "<strong>Transport Captain Role:</strong> Having a local anchor eliminates ~$144/car border parking and gives everyone a stress-free SD staging point."
  }
};

const pills = document.querySelectorAll(".crew-pill");
const routeTeam = document.getElementById("route-team");
const routeName = document.getElementById("route-name");
const routeAirport = document.getElementById("route-airport");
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
  routeSteps.innerHTML = data.steps.map((s) => `<li>${s}</li>`).join("");
  routeNote.innerHTML = data.note;
}

pills.forEach((btn) => {
  btn.addEventListener("click", () => selectMember(btn.dataset.member));
});

// 30-second interactive vote builder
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
    `1) Dates: ${dates}\n` +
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
