// The First Ferry — hunt Harbourmaster Vex's lies in the twin
// harbour before the first sailing. Stake lanterns on a clean
// crossing, spend them on priced tools, and never let Vex seal
// the last berths. Screens: hunt, atlas of harbours, results.
import {
  ANCHORS, DAWNS, HARBOURS, KIND_COUNT, LIES_PER_PLATE, PLATES,
  STAMPS, TIDES, TOTAL_LIES, auditCatalogue, makePlate,
} from "./catalogue.js";
import { drawHarbour } from "./scene.js";

const stage = document.getElementById("stage");
const fmt = (n) => n.toLocaleString("en-GB");
const clock = (s) => `${Math.floor(s / 60)}:${String(Math.max(0, s % 60)).padStart(2, "0")}`;

const TOOLS = [
  { key: "loupe", icon: "🔍", name: "Loupe", price: 40,
    blurb: "rings one lie for 3s" },
  { key: "blink", icon: "👁️", name: "Blink", price: 65,
    blurb: "all lies flicker once" },
  { key: "bell", icon: "🔔", name: "Harbour bell", price: 90,
    blurb: "names one lying object" },
];

// One crossing. level raises the lie count and shortens the clock,
// so the hunt stays fair but never stays easy after ten finds.
const game = {
  screen: "hunt", level: 1, harbour: 31, dawn: 0, tide: 0,
  lies: [], found: new Map(), wrong: 0, streak: 0, bestStreak: 0,
  lanterns: 720, stake: 480, score: 0, seconds: 150, sealed: 0,
  hintId: null, blink: false, message: "", timer: null, over: false,
};

function lieCount() { return Math.min(18, 11 + game.level * 1 + 2); }
function left() { return game.lies.length - game.found.size; }
function liesMap() {
  return new Map(game.lies.map((l) => [l.anchor.id, l.stamp]));
}
function foundMap() {
  const m = new Map();
  game.lies.forEach((l, i) => { if (game.found.has(l.anchor.id)) m.set(l.anchor.id, i + 1); });
  return m;
}

function newCrossing(keepStake = true) {
  game.lies = makePlate(game.harbour, game.dawn, game.tide, lieCount());
  game.found = new Map(); game.wrong = 0; game.streak = 0;
  game.seconds = Math.max(90, 165 - game.level * 15);
  game.sealed = 0; game.hintId = null; game.blink = false; game.over = false;
  if (!keepStake) game.stake = 480;
  game.message = `Vex has repainted <b>${HARBOURS[game.harbour]}</b> in ` +
    `<b>${game.lies.length} places</b>. Click a lie in either picture — ` +
    `the ferry sails at <b>${clock(game.seconds)}</b>.`;
  startClock();
}

function startClock() {
  clearInterval(game.timer);
  if (new URLSearchParams(location.search).has("shot")) return;
  game.timer = setInterval(() => {
    if (game.screen !== "hunt" || game.over) return;
    game.seconds--;
    // Vex seals one berth every half minute of dithering.
    game.sealed = Math.min(9, Math.floor((165 - game.level * 15 - game.seconds) / 30));
    if (game.seconds <= 0) return finish(false);
    render();
  }, 1000);
}

function header() {
  return `<header>
    <div class="brand">
      <div class="eyebrow">The First Ferry · ${HARBOURS[game.harbour]} · ${DAWNS[game.dawn][0]}</div>
      <h1><span class="stake">Stake ${game.stake} lanterns</span> on a clean crossing —
      or Harbourmaster Vex <span class="loss">seals the last 9 berths</span></h1>
    </div>
    <div class="counter">
      <div class="big">FOUND <b>${game.found.size}/${game.lies.length}</b> · LEFT <b>${left()}</b></div>
      <div class="small">⛵ sails in ${clock(game.seconds)} · 🔒 ${game.sealed} berths sealed</div>
    </div>
  </header>`;
}

function footer() {
  return `<footer>
    <span>Atlas proof: <b>${fmt(HARBOURS.length)} harbours × ${DAWNS.length} dawns × ${TIDES.length} tides
    = ${fmt(PLATES)} plates</b> · ${LIES_PER_PLATE} lies a plate = <b>${fmt(TOTAL_LIES)} differences</b>
    · <b>${KIND_COUNT} kinds</b> of lie</span>
    <span class="keys">click a lie · 1/2/3 tools · A atlas · N next crossing</span>
  </footer>`;
}

function panel(copy) {
  const found = foundMap();
  const blinkFound = game.blink
    ? new Map(game.lies.map((l, i) => [l.anchor.id, i + 1])) : found;
  const svg = drawHarbour({
    harbour: game.harbour, dawn: game.dawn,
    lies: copy ? liesMap() : new Map(),
    found: copy ? blinkFound : found,
    hintId: copy ? game.hintId : null,
  });
  return `<div class="panel ${copy ? "copy" : ""}">
    <div class="label"><span>${copy ? "VEX'S COPY" : "FIRST LIGHT — TRUE"}</span>
    <span class="tag">${copy ? `${left()} LIES LEFT` : "study me"}</span></div>
    <div class="frame" data-panel="${copy ? "copy" : "true"}">${svg}</div>
  </div>`;
}

function rail() {
  const tools = TOOLS.map((t, i) => `
    <button data-tool="${t.key}" ${game.lanterns < t.price || game.over ? "disabled" : ""}>
      ${i + 1} ${t.icon} ${t.name}<span class="price">−${t.price} 🏮</span>
      <small>${t.blurb} · loss if wasted</small></button>`).join("");
  const stakes = `<div class="stakes">${[0, 240, 480].map((s) => `
    <button data-stake="${s}" class="${game.stake === s ? "chosen" : ""}">
      ${s} 🏮<small>${s === 0 ? "safe" : `pays ${s * 2}`}</small>
    </button>`).join("")}</div>`;
  return `<aside>
    <div class="rival"><div class="face">🧔‍♂️⚓</div>
      <div class="name">Harbourmaster Vex</div>
      <div class="threat">“Nine berths, painter. Find my ${game.lies.length} lies
      or the dawn fleet stays tied.”</div></div>
    <div class="meters">
      <div class="meter ${game.seconds <= 30 ? "warn" : ""}"><div class="v">${clock(game.seconds)}</div><div class="k">TO SAILING</div></div>
      <div class="meter"><div class="v">🔥${game.streak}</div><div class="k">STREAK</div></div>
      <div class="meter"><div class="v">${fmt(game.lanterns)}</div><div class="k">LANTERNS 🏮</div></div>
    </div>
    <div class="rail-title">PRICED TOOLS — LOSS IS REAL</div>${tools}
    <div class="rail-title">YOUR STAKE — CLEAN PAYS DOUBLE</div>${stakes}
  </aside>`;
}

function renderHunt() {
  stage.innerHTML = `${header()}
    <main><div class="twins">
      <div class="panels">${panel(false)}${panel(true)}</div>
      <div class="message"><span class="bell">🔔</span><span>${game.message}</span></div>
      <div class="ledger"><b>Named lies:</b> ${game.found.size
        ? game.lies.filter((l) => game.found.has(l.anchor.id))
          .map((l) => `${l.anchor.name} (${l.stamp})`).join(" · ")
        : "none yet — start with the sky, then the rooftops, then the quay."}
        <b>Still hiding:</b> ${left()} of ${game.lies.length}.</div>
    </div>${rail()}</main>${footer()}`;
  wireHunt();
}

// Clicking either twin counts: convert the click into scene
// coordinates, take the nearest unfound lie inside its ring, and
// name the object and the lie so every find teaches the next.
function wireHunt() {
  stage.querySelectorAll(".frame").forEach((frame) => {
    frame.addEventListener("click", (ev) => {
      if (game.over) return;
      const box = frame.getBoundingClientRect();
      const x = (ev.clientX - box.left) / box.width * 440;
      const y = (ev.clientY - box.top) / box.height * 340;
      let best = null, bestD = Infinity;
      for (const lie of game.lies) {
        if (game.found.has(lie.anchor.id)) continue;
        const d = Math.hypot(lie.anchor.x - x, lie.anchor.y - y);
        if (d < lie.anchor.r + 12 && d < bestD) { best = lie; bestD = d; }
      }
      if (best) return findLie(best);
      game.wrong++; game.streak = 0; game.seconds = Math.max(1, game.seconds - 8);
      game.message = `✗ <b>That part is honest.</b> −8 seconds, streak lost — ` +
        `Vex chalks wrong mark <b>${game.wrong}</b> beside your stake.`;
      render();
      stage.querySelectorAll(".frame").forEach((f) => f.classList.add("shake"));
    });
  });
  stage.querySelectorAll("[data-tool]").forEach((b) =>
    b.addEventListener("click", () => useTool(b.dataset.tool)));
  const atlasBtn = stage.querySelector("#atlasBtn");
  if (atlasBtn) atlasBtn.addEventListener("click", () => { game.screen = "atlas"; render(); });
  stage.querySelectorAll("[data-stake]").forEach((b) =>
    b.addEventListener("click", () => {
      game.stake = Number(b.dataset.stake);
      game.message = game.stake
        ? `Stake set: <b>${game.stake} lanterns</b>. Clean crossing (≤1 wrong mark) pays <b>${game.stake * 2}</b>; sloppy loses the stake.`
        : `No stake. A safe crossing, and Vex keeps his lanterns.`;
      render();
    }));
}

function findLie(lie) {
  game.found.set(lie.anchor.id, true);
  game.streak++; game.bestStreak = Math.max(game.bestStreak, game.streak);
  const pay = 60 + game.streak * 15;
  game.score += pay; game.lanterns += pay;
  if (game.hintId === lie.anchor.id) game.hintId = null;
  game.message = `✓ <b>${lie.anchor.name}</b> — ${STAMPS[lie.stamp]}. ` +
    `<b>+${pay} 🏮</b>, streak 🔥${game.streak}, <b>${left()} lies left</b>.`;
  if (left() === 0) return finish(true);
  render();
}

function useTool(key) {
  const tool = TOOLS.find((t) => t.key === key);
  const unfound = game.lies.filter((l) => !game.found.has(l.anchor.id));
  if (!tool || game.lanterns < tool.price || !unfound.length || game.over) return;
  game.lanterns -= tool.price;
  const target = unfound[Math.floor(Math.random() * unfound.length)];
  if (key === "loupe") {
    game.hintId = target.anchor.id;
    game.message = `🔍 Loupe −${tool.price} 🏮: one lie is ringed in gold on Vex's copy. Three seconds — look now.`;
    setTimeout(() => { game.hintId = null; if (game.screen === "hunt") render(); }, 3000);
  } else if (key === "blink") {
    game.blink = true;
    game.message = `👁️ Blink −${tool.price} 🏮: every lie flickered. Trust the after-image, not the wish.`;
    setTimeout(() => { game.blink = false; if (game.screen === "hunt") render(); }, 1100);
  } else {
    game.message = `🔔 Bell −${tool.price} 🏮: Vex mutters about <b>${target.anchor.name}</b> — it is ${STAMPS[target.stamp]}.`;
  }
  render();
}

function finish(won) {
  game.over = true; clearInterval(game.timer);
  const clean = game.wrong <= 1;
  game.payout = won && clean ? game.stake * 2 : won ? game.stake : -game.stake;
  if (won) game.lanterns += Math.max(0, game.payout);
  else game.lanterns = Math.max(0, game.lanterns - game.stake);
  game.won = won; game.clean = clean; game.screen = "results";
  render();
}

function renderResults() {
  const all = new Map(game.lies.map((l, i) => [l.anchor.id, i + 1]));
  const svg = (copy) => drawHarbour({ harbour: game.harbour, dawn: game.dawn,
    lies: copy ? liesMap() : new Map(), found: all, hintId: null });
  stage.innerHTML = `${header()}
    <div class="results-wrap">
      <div class="twins"><div class="panels">
        <div class="panel"><div class="label"><span>FIRST LIGHT — TRUE</span><span class="tag">all ${game.lies.length} ringed</span></div>
          <div class="frame">${svg(false)}</div></div>
        <div class="panel copy"><div class="label"><span>VEX'S COPY</span><span class="tag">${game.won ? "caught" : "sailed without you"}</span></div>
          <div class="frame">${svg(true)}</div></div>
      </div>
      <div class="message"><span class="bell">⛵</span><span>${game.won
        ? `Every lie named: ${game.lies.slice(0, 4).map((l) => l.anchor.name).join(", ")} and ${game.lies.length - 4} more.`
        : `The ferry sailed with ${left()} lies still aboard. Vex seals the berths and keeps the dawn.`}</span></div>
      <div class="ledger"><b>Vex's ledger — every lie named:</b>
        ${game.lies.map((l, i) => `${i + 1}. ${l.anchor.name} (${l.stamp})`).join(" · ")}</div></div>
      <div class="verdict">
        <h2>${game.won ? (game.clean ? "Clean crossing! 🏮" : "Crossing made — barely") : "Vex seals the berths 🔒"}</h2>
        <div class="row"><span>Lies found</span><b>${game.found.size}/${game.lies.length}</b></div>
        <div class="row"><span>Wrong marks</span><b>${game.wrong}</b></div>
        <div class="row"><span>Best streak</span><b>🔥${game.bestStreak}</b></div>
        <div class="row"><span>Stake ${game.stake} 🏮</span><b>${game.payout >= 0 ? "+" : ""}${game.payout} 🏮</b></div>
        <div class="row"><span>Lanterns</span><b>${fmt(game.lanterns)} 🏮</b></div>
        <p>${game.won && game.clean
          ? "No more than one wrong mark: Vex pays double and unseals every berth, grumbling."
          : game.won ? "Found them all, but the chalk marks cost the bonus. Stake returned, pride dented."
          : "Stake forfeited. The next dawn is already repainting itself — hunt it faster."}</p>
        <button id="next">⛵ Next crossing — level ${game.level + 1}, ${Math.min(18, lieCount() + 1)} lies</button>
        <button id="atlas">🗺️ Atlas of ${HARBOURS.length} harbours</button>
      </div>
    </div>${footer()}`;
  stage.querySelector("#next").addEventListener("click", nextCrossing);
  stage.querySelector("#atlas").addEventListener("click", () => { game.screen = "atlas"; render(); });
}

function nextCrossing() {
  game.level++;
  game.harbour = (game.harbour + 7) % HARBOURS.length;
  game.dawn = (game.dawn + 5) % DAWNS.length;
  game.tide = (game.tide + 3) % TIDES.length;
  game.screen = "hunt"; newCrossing(); render();
}

// Atlas: eight harbours as real mini scenes, the lie kinds named,
// and the catalogue audit run live so the proof is computed.
function renderAtlas() {
  const audit = auditCatalogue();
  const cards = [0, 5, 9, 13, 17, 21, 26, 31].map((h, i) => {
    const lies = makePlate(h, (h * 3) % DAWNS.length, h % TIDES.length);
    const svg = drawHarbour({ harbour: h, dawn: (h * 3) % DAWNS.length,
      lies: new Map(lies.map((l) => [l.anchor.id, l.stamp])),
      found: new Map(lies.slice(0, 4).map((l, j) => [l.anchor.id, j + 1])),
      hintId: null });
    return `<div class="atlas-card">${svg}<div class="cap">${HARBOURS[h]}
      <small>${DAWNS[(h * 3) % DAWNS.length][0]} · ${TIDES[h % TIDES.length]} · ${LIES_PER_PLATE} lies hidden</small></div></div>`;
  }).join("");
  const kinds = Object.entries(STAMPS).map(([k, v]) => `<b>${k}</b> — ${v}`).join(" · ");
  stage.innerHTML = `${header()}
    <main style="flex-direction:column">
      <div class="atlas-grid">${cards}</div>
      <div class="proof">🗺️ <b>${fmt(HARBOURS.length)} harbours × ${DAWNS.length} dawns × ${TIDES.length} tides
        = ${fmt(audit.plates)} plates</b>, audited live: <b>${fmt(audit.lies)}/${fmt(TOTAL_LIES)} differences proven</b>,
        <b>${audit.kinds} kinds</b> of lie across ${ANCHORS.length} scene objects, every plate signature unique
        (${fmt(audit.uniquePlates)}/${fmt(audit.plates)}), lie centres ≥${audit.minGap}px apart.
        Twelve stamps: ${kinds}. <b>Press H to hunt.</b></div>
    </main>${footer()}`;
}

function render() {
  if (game.screen === "atlas") renderAtlas();
  else if (game.screen === "results") renderResults();
  else renderHunt();
}

document.addEventListener("keydown", (ev) => {
  const k = ev.key.toLowerCase();
  if (k === "1" || k === "2" || k === "3") useTool(TOOLS[Number(k) - 1].key);
  else if (k === "a") { game.screen = "atlas"; render(); }
  else if (k === "h") { game.screen = "hunt"; render(); }
  else if (k === "n") nextCrossing();
});

// Screenshot presets: live hunts at 30-50% progress, never a cold
// menu — found rings on the scene, several lies still unfound.
function preset(name) {
  if (name === "cover") {
    Object.assign(game, { harbour: 31, dawn: 0, tide: 0, level: 2,
      stake: 480, lanterns: 1_240, streak: 5, bestStreak: 5, seconds: 107, sealed: 1 });
    game.lies = makePlate(game.harbour, game.dawn, game.tide, 14);
    game.lies.slice(0, 5).forEach((l) => game.found.set(l.anchor.id, true));
    game.message = `✓ <b>${game.lies[4].anchor.name}</b> — ${STAMPS[game.lies[4].stamp]}. ` +
      `<b>9 lies left</b> and Vex has sealed <b>1 berth</b>. Stake <b>480 🏮</b> rides on a clean crossing.`;
  } else if (name === "hunt2") {
    Object.assign(game, { harbour: 9, dawn: 1, tide: 4, level: 4,
      stake: 480, lanterns: 980, streak: 7, bestStreak: 7, seconds: 74, sealed: 3, wrong: 1 });
    game.lies = makePlate(game.harbour, game.dawn, game.tide, 16);
    game.lies.slice(0, 7).forEach((l) => game.found.set(l.anchor.id, true));
    game.hintId = game.lies[9].anchor.id;
    game.message = `🔍 Loupe −40 🏮 rings one lie in gold. <b>9 left</b>, 🔥7 streak, ` +
      `Vex has sealed <b>3 berths</b> — one more wrong mark loses the <b>480 🏮</b> stake bonus.`;
  } else if (name === "atlas") {
    Object.assign(game, { harbour: 31, dawn: 0, level: 2, seconds: 107, sealed: 1 });
    game.lies = makePlate(game.harbour, game.dawn, game.tide, 14);
    game.lies.slice(0, 5).forEach((l) => game.found.set(l.anchor.id, true));
    game.screen = "atlas";
  } else if (name === "results") {
    Object.assign(game, { harbour: 17, dawn: 6, tide: 2, level: 3,
      stake: 480, lanterns: 2_180, streak: 9, bestStreak: 11, seconds: 38,
      sealed: 2, wrong: 1, won: true, clean: true, payout: 960, over: true });
    game.lies = makePlate(game.harbour, game.dawn, game.tide, 14);
    game.lies.forEach((l) => game.found.set(l.anchor.id, true));
    game.screen = "results";
  }
}

const shot = new URLSearchParams(location.search).get("shot");
if (shot) preset(shot); else newCrossing();
render();
