// The First Ferry — catalogue of harbours, dawns, tides and lies.
// Every count the game prints is derived here and audited by
// tools/verify.mjs: 32 harbours x 24 dawns x 16 tides = 12,288
// plates, 14 hidden lies a plate, 172,032 differences in all.
// A "kind" is one named scene object changed one named way, so the
// kind count is the number of anchor/kind pairs the generator can
// actually stamp, counted below from the anchor table itself.

export const HARBOURS = [
  "Lanternwick", "Gullmere", "Saltmarsh Row", "Porthallow", "Brinegate",
  "Mussel Cove", "Ferryholm", "Crabapple Quay", "Tidewell", "Oystermouth",
  "Kittiwake Bay", "Harbourmaster's Steps", "Velvet Dock", "Amberhaven",
  "North Lantern", "Pebblewick", "Saffron Port", "Mermaid Steps",
  "Copperhaven", "Driftwood Row", "Seal Point", "Marigold Dock",
  "Fogbell Harbour", "Pearlwick", "Anchor Lane", "Cinder Quay",
  "Willowhaven", "Tern Island", "Biscuit Bay", "Lantern Steps",
  "Honeywick", "First Light Port",
];

export const DAWNS = [
  ["Apricot Dawn", "#ffe3b3", "#ffb37a", "#ffd166", "#3d8fa8"],
  ["Rosewater", "#ffd9e0", "#ff9e9e", "#ffe29a", "#4a90a4"],
  ["Pale Gold", "#fff3c4", "#ffd98a", "#ffcf5c", "#57a7b8"],
  ["Lilac Mist", "#e6dcff", "#c9b8ff", "#ffe8a3", "#5b8fb9"],
  ["Mint Morning", "#d8f3dc", "#a8ddb5", "#fff0a6", "#3f9db0"],
  ["Coral Rise", "#ffe0d1", "#ffab91", "#ffd166", "#2f7f9f"],
  ["Butter Sky", "#fff8d6", "#ffe9a8", "#ffc94d", "#6bb3c4"],
  ["Peach Harbour", "#ffe5d4", "#ffc09f", "#ffe29a", "#478fa8"],
  ["Silver Dawn", "#eef2f5", "#cfdde8", "#ffe9a8", "#5f93ad"],
  ["Honey Light", "#fff0c2", "#ffcf87", "#ffb703", "#3d8fa8"],
  ["Blossom Air", "#ffeef5", "#ffc2d4", "#fff0a6", "#5aa7b8"],
  ["Saffron Sky", "#ffedbe", "#ffcf87", "#ff9f1c", "#2f7f9f"],
  ["Sea-Glass", "#d9f2ec", "#a3d9c9", "#ffe8a3", "#2a9d8f"],
  ["Ember Dawn", "#ffe3d3", "#ff9e7a", "#ffd166", "#38618c"],
  ["Vanilla Fog", "#fdf6e3", "#f0e0b6", "#ffcf5c", "#6ba3b8"],
  ["Plum First Light", "#f3e0ff", "#d8b4fe", "#ffe29a", "#4a7fa5"],
  ["Tangerine", "#ffe8cc", "#ffb26b", "#ffd166", "#2f7f9f"],
  ["Powder Blue", "#e0f2fe", "#bae6fd", "#fff0a6", "#3d8fa8"],
  ["Marigold Air", "#fff3c4", "#ffd166", "#ff9f1c", "#478fa8"],
  ["Dusky Rose", "#ffe0e6", "#f4a9b8", "#ffe29a", "#38618c"],
  ["Lemon Mist", "#fdffd6", "#eef0a8", "#ffcf5c", "#57a7b8"],
  ["Apricot Mist", "#ffe9d6", "#ffc8a2", "#ffd166", "#4a90a4"],
  ["Opal Dawn", "#f1faee", "#d8f3dc", "#ffe8a3", "#5aa7b8"],
  ["Copper Sunrise", "#ffe5d4", "#f4a261", "#ffd166", "#264653"],
];

export const TIDES = [
  "Low Water", "First Flood", "Half Tide", "High Water", "Slack Water",
  "Spring Tide", "Neap Tide", "Ebb Turn", "Flood Turn", "Moon Tide",
  "Wind Tide", "Harbour Swell", "Glass Calm", "Chop Water",
  "Lantern Tide", "Last Ebb",
];

// The twelve ways Harbourmaster Vex can lie about a scene object.
// Each stamp is drawn in scene.js; the verb is what the codex says.
export const STAMPS = {
  repaint: "repainted a stranger's colour",
  vanish: "quietly taken away",
  mirror: "turned to face the other way",
  grow: "grown a size too grand",
  shrink: "shrunk a size too small",
  shift: "nudged along the quay",
  pattern: "stripes traded for spots",
  relight: "lit when it should sleep, or dark when it should glow",
  reletter: "relettered by a careful hand",
  shadow: "its shadow falls the wrong way",
  twin: "given an uninvited twin",
  pose: "caught in the wrong pose",
};

// Scene anchors: [id, spoken name, x, y, radius, allowed stamps].
// Coordinates live in the 440x340 twin-scene space scene.js draws.
// Every anchor is a real object in the picture — a gull, a sign, a
// cat — never a cell in a catalogue wall.
const A = (id, name, x, y, r, stamps) => ({ id, name, x, y, r, stamps });
export const ANCHORS = [
  A("sun", "the rising sun", 388, 44, 26, ["repaint", "grow", "shrink", "shift", "twin"]),
  A("cloud-west", "the west cloud", 92, 42, 30, ["repaint", "vanish", "mirror", "grow", "shift", "twin"]),
  A("cloud-east", "the east cloud", 248, 32, 28, ["repaint", "vanish", "mirror", "shrink", "shift"]),
  A("gull-high", "the high gull", 170, 64, 18, ["mirror", "vanish", "grow", "pose", "twin", "repaint"]),
  A("gull-low", "the low gull", 324, 76, 18, ["mirror", "vanish", "shrink", "pose", "shift"]),
  A("lamp-room", "the lighthouse lamp", 44, 84, 20, ["relight", "repaint", "grow", "vanish"]),
  A("lighthouse-flag", "the lighthouse flag", 66, 60, 16, ["repaint", "mirror", "pattern", "vanish", "pose"]),
  A("window-west", "the west cottage window", 132, 140, 18, ["relight", "repaint", "pattern", "vanish", "grow"]),
  A("cottage-door", "the cottage door", 166, 172, 20, ["repaint", "mirror", "pattern", "shift", "vanish"]),
  A("chimney-smoke", "the chimney smoke", 192, 96, 18, ["vanish", "mirror", "grow", "repaint", "pose"]),
  A("roof-flag", "the roof flag", 148, 106, 16, ["repaint", "mirror", "pattern", "vanish"]),
  A("bunting", "the harbour bunting", 234, 114, 24, ["repaint", "pattern", "vanish", "mirror", "shift"]),
  A("window-east", "the east cottage window", 288, 136, 18, ["relight", "repaint", "pattern", "shrink", "vanish"]),
  A("flower-box", "the flower box", 288, 160, 18, ["repaint", "vanish", "grow", "pattern", "twin"]),
  A("harbour-clock", "the harbour clock", 340, 116, 18, ["pose", "repaint", "grow", "vanish", "mirror"]),
  A("ferry-sign", "the FERRY sign", 376, 162, 24, ["reletter", "repaint", "mirror", "shift", "vanish"]),
  A("poster", "the regatta poster", 410, 146, 18, ["reletter", "repaint", "pattern", "vanish", "mirror"]),
  A("ferry-flag", "the ferry flag", 266, 192, 16, ["repaint", "mirror", "pattern", "vanish", "pose"]),
  A("ferry-window", "the ferry window", 236, 226, 18, ["relight", "repaint", "vanish", "grow", "pattern"]),
  A("life-ring", "the life ring", 308, 230, 18, ["repaint", "pattern", "vanish", "grow", "shift"]),
  A("sail", "the little sail", 348, 200, 22, ["repaint", "mirror", "pattern", "shrink", "vanish"]),
  A("buoy", "the harbour buoy", 402, 252, 18, ["repaint", "vanish", "grow", "shift", "twin", "relight"]),
  A("awning-west", "the market awning", 84, 236, 26, ["repaint", "pattern", "mirror", "vanish", "grow"]),
  A("lantern-west", "the west lantern", 128, 224, 16, ["relight", "repaint", "vanish", "grow", "twin"]),
  A("crate-stack", "the crate stack", 56, 292, 22, ["repaint", "vanish", "grow", "shift", "twin", "pattern"]),
  A("barrel", "the herring barrel", 104, 296, 18, ["repaint", "pattern", "vanish", "shrink", "twin"]),
  A("fish-basket", "the fish basket", 148, 300, 18, ["repaint", "vanish", "grow", "shift", "pattern"]),
  A("cat", "the quay cat", 198, 300, 20, ["mirror", "pose", "repaint", "vanish", "shadow", "grow"]),
  A("bicycle", "the harbour bicycle", 244, 294, 24, ["repaint", "mirror", "vanish", "shift", "shadow"]),
  A("rope-coil", "the rope coil", 286, 308, 18, ["repaint", "vanish", "grow", "pattern", "twin"]),
  A("umbrella", "the stall umbrella", 334, 280, 24, ["repaint", "pattern", "mirror", "vanish", "pose"]),
  A("lantern-east", "the east lantern", 382, 226, 16, ["relight", "repaint", "vanish", "shrink", "twin"]),
  A("bucket", "the bait bucket", 34, 316, 16, ["repaint", "vanish", "grow", "shift", "twin"]),
  A("ground-gull", "the gull on the quay", 416, 306, 18, ["mirror", "pose", "repaint", "vanish", "shadow"]),
  A("flower-pot", "the flower pot", 170, 318, 16, ["repaint", "vanish", "grow", "pattern", "twin"]),
  A("ferry-name", "the ferry's name board", 272, 248, 22, ["reletter", "repaint", "mirror", "vanish"]),
];

export const PLATES = HARBOURS.length * DAWNS.length * TIDES.length;
export const LIES_PER_PLATE = 14;
export const TOTAL_LIES = PLATES * LIES_PER_PLATE;
export const KIND_COUNT = ANCHORS.reduce((n, a) => n + a.stamps.length, 0);

// Small deterministic hash so a plate always tells the same lies.
export function plateSeed(harbour, dawn, tide) {
  let h = 2166136261;
  const mix = (n) => { h ^= n + 0x9e3779b9; h = Math.imul(h, 16777619); };
  mix(harbour * 131 + 7); mix(dawn * 137 + 11); mix(tide * 139 + 13);
  return h >>> 0;
}

export function rngFrom(seed) {
  let s = seed || 1;
  return () => {
    s ^= s << 13; s ^= s >>> 17; s ^= s << 5; s >>>= 0;
    return s / 4294967296;
  };
}

// Build one plate: pick LIES_PER_PLATE anchors at least 34px apart
// (so rings never overlap), stamp each with one allowed lie.
export function makePlate(harbour, dawn, tide, lieCount = LIES_PER_PLATE) {
  const rand = rngFrom(plateSeed(harbour, dawn, tide) ^ (lieCount * 2654435761));
  const order = ANCHORS.map((a, i) => [rand(), i]).sort((p, q) => p[0] - q[0]);
  const chosen = [];
  for (const [, i] of order) {
    const a = ANCHORS[i];
    if (chosen.every((c) => Math.hypot(c.x - a.x, c.y - a.y) >= 34)) chosen.push(a);
    if (chosen.length === lieCount) break;
  }
  // Separation can starve late picks on crowded plates; top up with
  // the farthest remaining anchors so every plate is always full.
  if (chosen.length < lieCount) {
    const rest = ANCHORS.filter((a) => !chosen.includes(a))
      .sort((p, q) => Math.min(...chosen.map((c) => Math.hypot(c.x - q.x, c.y - q.y)))
        - Math.min(...chosen.map((c) => Math.hypot(c.x - p.x, c.y - p.y))));
    while (chosen.length < lieCount && rest.length) chosen.push(rest.shift());
  }
  return chosen.map((a, i) => ({
    n: i + 1,
    anchor: a,
    stamp: a.stamps[Math.floor(rand() * a.stamps.length)],
  }));
}

export function plateSignature(harbour, dawn, tide) {
  return makePlate(harbour, dawn, tide)
    .map((l) => `${l.anchor.id}:${l.stamp}`).sort().join("|");
}

// Audit every plate the way tools/verify.mjs does, in the browser
// too, so the atlas footer prints a proven number, not a claim.
export function auditCatalogue() {
  const signatures = new Set();
  const kindsUsed = new Set();
  let lies = 0, minGap = Infinity;
  for (let h = 0; h < HARBOURS.length; h++)
    for (let d = 0; d < DAWNS.length; d++)
      for (let t = 0; t < TIDES.length; t++) {
        const plate = makePlate(h, d, t);
        lies += plate.length;
        signatures.add(plate.map((l) => `${l.anchor.id}:${l.stamp}`).sort().join("|"));
        for (const l of plate) kindsUsed.add(`${l.anchor.id}:${l.stamp}`);
        for (let i = 0; i < plate.length; i++)
          for (let j = i + 1; j < plate.length; j++)
            minGap = Math.min(minGap, Math.hypot(
              plate[i].anchor.x - plate[j].anchor.x,
              plate[i].anchor.y - plate[j].anchor.y));
      }
  return { plates: PLATES, lies, kinds: kindsUsed.size,
    uniquePlates: signatures.size, minGap: Math.round(minGap) };
}
