// The First Ferry — the twin harbour scene, drawn as one picture.
// Both panels call drawHarbour(); the copy panel passes Vex's lies
// and each named object is stamped in place, inside the scene, so
// a difference is a gull turned round or a sign relettered — never
// a tile swapped in a wall. Coordinates are the 440x340 space the
// anchor table in catalogue.js uses.
import { ANCHORS, DAWNS, HARBOURS } from "./catalogue.js";

const INK = "#22304a";
const anchorById = Object.fromEntries(ANCHORS.map((a) => [a.id, a]));

// Base paint and Vex's repaint for every anchor that can change
// colour; unlisted anchors keep their harbour paint.
const PAINT = {
  sun: ["#ffd166", "#ff8fa3"], "cloud-west": ["#ffffff", "#ffd6a5"],
  "cloud-east": ["#fff7ea", "#cdb4db"], "gull-high": ["#ffffff", "#ffd166"],
  "gull-low": ["#f4f6f8", "#ffb4a2"], "lamp-room": ["#ffe29a", "#8ecae6"],
  "lighthouse-flag": ["#e63946", "#2a9d8f"], "window-west": ["#ffe29a", "#90e0a8"],
  "cottage-door": ["#2a9d8f", "#e63946"], "chimney-smoke": ["#e8edf2", "#ffb4a2"],
  "roof-flag": ["#f4a261", "#4361ee"], bunting: ["#e63946", "#2a9d8f"],
  "window-east": ["#ffd166", "#cdb4db"], "flower-box": ["#e63946", "#ffd166"],
  "harbour-clock": ["#fff7ea", "#ffd166"], "ferry-sign": ["#22304a", "#9d0208"],
  poster: ["#ffd166", "#90e0a8"], "ferry-flag": ["#4361ee", "#e63946"],
  "ferry-window": ["#ffe29a", "#8ecae6"], "life-ring": ["#e63946", "#4361ee"],
  sail: ["#fff7ea", "#ffb4a2"], buoy: ["#e63946", "#ffd166"],
  "awning-west": ["#e63946", "#2a9d8f"], "lantern-west": ["#ffd166", "#cdb4db"],
  "crate-stack": ["#c98a4b", "#7f5539"], barrel: ["#a9713d", "#4361ee"],
  "fish-basket": ["#d9a05b", "#2a9d8f"], cat: ["#f4a261", "#6d6875"],
  bicycle: ["#e63946", "#2a9d8f"], "rope-coil": ["#d9a05b", "#9d0208"],
  umbrella: ["#ffd166", "#e63946"], "lantern-east": ["#ffd166", "#90e0a8"],
  bucket: ["#4361ee", "#e63946"], "ground-gull": ["#ffffff", "#ffd166"],
  "flower-pot": ["#e76f51", "#4361ee"], "ferry-name": ["#fff7ea", "#ffd166"],
};
const ALT_TEXT = { "ferry-sign": "FERRY →", poster: "REGATTA!", "ferry-name": "FIRST FERRY" };
const TRUE_TEXT = { "ferry-sign": "← FERRY", poster: "REGATTA", "ferry-name": "DAWN STAR" };
const LIT_BY_DEFAULT = new Set(["lamp-room", "window-west", "window-east",
  "ferry-window", "lantern-west", "lantern-east", "buoy"]);

function dots(r, colour) {
  let s = "";
  for (const [x, y] of [[-r * .5, -r * .3], [0, r * .15], [r * .5, -r * .35],
    [-r * .25, r * .45], [r * .35, r * .4]])
    s += `<circle cx="${x}" cy="${y}" r="${r * .16}" fill="${colour}"/>`;
  return s;
}
function stripes(r, colour) {
  let s = "";
  for (let i = -2; i <= 2; i++)
    s += `<rect x="${i * r * .42 - r * .11}" y="${-r}" width="${r * .22}" height="${r * 2}" fill="${colour}" opacity=".55"/>`;
  return s;
}

// One scene object, centred on 0,0. opts carries the lie, if any:
// repaint colour, pattern skin, lit state, lettering, pose tilt.
function drawObject(id, o) {
  const c = o.colour, ink = INK;
  const pat = o.pattern ? (o.pattern === "dots" ? dots(16, "#fff7ea") : stripes(16, "#22304a")) : "";
  switch (id) {
    case "sun": return `<g stroke="${c}" stroke-width="4" stroke-linecap="round">
      ${[0, 45, 90, 135, 180, 225, 270, 315].map((d) => {
        const a = d * Math.PI / 180;
        return `<line x1="${Math.cos(a) * 20}" y1="${Math.sin(a) * 20}" x2="${Math.cos(a) * 27}" y2="${Math.sin(a) * 27}"/>`;
      }).join("")}</g><circle r="17" fill="${c}" stroke="${ink}" stroke-width="2.5"/>
      <circle cx="-5" cy="-2" r="2" fill="${ink}"/><circle cx="6" cy="-2" r="2" fill="${ink}"/>
      <path d="M-6 5 Q0 10 7 5" fill="none" stroke="${ink}" stroke-width="2.5" stroke-linecap="round"/>`;
    case "cloud-west": case "cloud-east": return `<g fill="${c}" stroke="${ink}" stroke-width="2.5">
      <ellipse cx="-16" cy="4" rx="17" ry="10"/><ellipse cx="2" cy="-4" rx="20" ry="13"/>
      <ellipse cx="19" cy="5" rx="15" ry="9"/></g>`;
    case "gull-high": case "gull-low": return `<g fill="none" stroke="${ink}" stroke-width="3" stroke-linecap="round">
      <path d="M-16 ${o.pose ? 6 : -2} Q-6 ${o.pose ? -8 : -10} 0 0 Q7 ${o.pose ? -8 : -10} 16 ${o.pose ? 6 : -2}"/></g>
      <ellipse cx="0" cy="3" rx="7" ry="4.5" fill="${c}" stroke="${ink}" stroke-width="2"/>
      <path d="M7 2 L14 4 L7 6 Z" fill="#f4a261"/><circle cx="4" cy="1" r="1.6" fill="${ink}"/>`;
    case "lamp-room": return `<rect x="-11" y="-13" width="22" height="24" rx="3" fill="${o.lit ? c : "#5b6b82"}" stroke="${ink}" stroke-width="2.5"/>
      <path d="M-14 -13 L0 -24 L14 -13 Z" fill="#e63946" stroke="${ink}" stroke-width="2.5"/>
      ${o.lit ? `<path d="M12 -4 L34 -12 L34 6 L12 4 Z" fill="#ffe29a" opacity=".55"/>` : ""}
      <circle r="5" fill="${o.lit ? "#fff7ea" : "#33415c"}"/>`;
    case "lighthouse-flag": case "roof-flag": case "ferry-flag":
      return `<line x1="0" y1="12" x2="0" y2="-14" stroke="${ink}" stroke-width="3"/>
      <path d="M0 -14 L20 -8 L0 -2 Z" fill="${c}" stroke="${ink}" stroke-width="2"/>${pat}`;
    case "window-west": case "window-east": case "ferry-window":
      return `<rect x="-12" y="-13" width="24" height="26" rx="3" fill="${o.lit ? c : "#33415c"}" stroke="${ink}" stroke-width="2.5"/>
      <line x1="0" y1="-13" x2="0" y2="13" stroke="${ink}" stroke-width="2"/>
      <line x1="-12" y1="0" x2="12" y2="0" stroke="${ink}" stroke-width="2"/>${pat}
      ${o.lit ? `<circle cx="5" cy="-6" r="3" fill="#fff7ea" opacity=".9"/>` : ""}`;
    case "cottage-door": return `<rect x="-11" y="-18" width="22" height="36" rx="9" fill="${c}" stroke="${ink}" stroke-width="2.5"/>
      <circle cx="6" cy="1" r="2.6" fill="#ffd166" stroke="${ink}"/>${pat}
      <rect x="-7" y="-13" width="14" height="10" rx="2" fill="#fff7ea" opacity=".75"/>`;
    case "chimney-smoke": return `<g fill="${c}" stroke="${ink}" stroke-width="2" opacity=".95">
      <circle cx="0" cy="8" r="7"/><circle cx="${o.pose ? -9 : 7}" cy="-3" r="9"/>
      <circle cx="${o.pose ? -18 : 15}" cy="-14" r="7"/></g>`;
    case "bunting": {
      const cols = [c, "#ffd166", "#4361ee", "#2a9d8f", "#f4a261"];
      let s = `<path d="M-34 -8 Q0 6 34 -8" fill="none" stroke="${ink}" stroke-width="2"/>`;
      for (let i = 0; i < 7; i++) {
        const x = -30 + i * 10, y = -6 + Math.sin(i / 6 * Math.PI) * 7;
        s += `<path d="M${x} ${y} L${x + 8} ${y + 1} L${x + 4} ${y + 11} Z" fill="${cols[i % 5]}" stroke="${ink}"/>`;
      }
      return s + pat;
    }
    case "flower-box": return `<rect x="-17" y="2" width="34" height="10" rx="2" fill="#7f5539" stroke="${ink}" stroke-width="2"/>
      ${[-12, -4, 4, 12].map((x) => `<circle cx="${x}" cy="-4" r="5.5" fill="${c}" stroke="${ink}" stroke-width="1.8"/><circle cx="${x}" cy="-4" r="1.8" fill="#fff7ea"/>`).join("")}${pat}`;
    case "harbour-clock": {
      const a = (o.pose ? 140 : -50) * Math.PI / 180, b = (o.pose ? -20 : 65) * Math.PI / 180;
      return `<circle r="15" fill="${c}" stroke="${ink}" stroke-width="3"/>
      <line x1="0" y1="0" x2="${Math.cos(a) * 9}" y2="${Math.sin(a) * 9}" stroke="${ink}" stroke-width="3" stroke-linecap="round"/>
      <line x1="0" y1="0" x2="${Math.cos(b) * 12}" y2="${Math.sin(b) * 12}" stroke="#e63946" stroke-width="2.5" stroke-linecap="round"/>
      <circle r="2.2" fill="${ink}"/>`;
    }
    case "ferry-sign": return `<line x1="0" y1="24" x2="0" y2="-6" stroke="${ink}" stroke-width="4"/>
      <rect x="-31" y="-19" width="54" height="19" rx="4" fill="${c}" stroke="#fff7ea" stroke-width="2"/>
      <text x="-4" y="-5.5" text-anchor="middle" font-size="10.5" font-weight="800" fill="#fff7ea" font-family="Georgia,serif">${o.text}</text>`;
    case "poster": return `<rect x="-7" y="-19" width="24" height="38" rx="2" fill="${c}" stroke="${ink}" stroke-width="2.5"/>
      <circle cx="5" cy="-8" r="6" fill="#e63946"/><path d="M-4 12 L5 0 L14 12 Z" fill="#4361ee"/>
      <text x="5" y="17" text-anchor="middle" font-size="6.5" font-weight="800" fill="${ink}">${o.text}</text>${pat}`;
    case "life-ring": return `<circle r="14" fill="#fff7ea" stroke="${ink}" stroke-width="2.5"/>
      <circle r="7" fill="none" stroke="${ink}" stroke-width="2"/>
      ${[45, 135, 225, 315].map((d) => {
        const a = d * Math.PI / 180;
        return `<rect x="${Math.cos(a) * 10.5 - 5}" y="${Math.sin(a) * 10.5 - 4}" width="10" height="8" rx="2" fill="${c}" transform="rotate(${d + 90} ${Math.cos(a) * 10.5} ${Math.sin(a) * 10.5})"/>`;
      }).join("")}${pat}`;
    case "sail": return `<line x1="0" y1="20" x2="0" y2="-24" stroke="${ink}" stroke-width="3"/>
      <path d="M2 -23 L2 14 L24 14 Z" fill="${c}" stroke="${ink}" stroke-width="2.5"/>
      <path d="M-2 -16 L-2 14 L-17 14 Z" fill="#ffd166" stroke="${ink}" stroke-width="2"/>${pat}`;
    case "buoy": return `<path d="M-11 12 L0 -14 L11 12 Z" fill="${c}" stroke="${ink}" stroke-width="2.5"/>
      <rect x="-8" y="0" width="16" height="6" fill="#fff7ea"/>
      <circle cy="-17" r="4.5" fill="${o.lit ? "#ffe29a" : "#5b6b82"}" stroke="${ink}" stroke-width="2"/>
      <ellipse cy="15" rx="15" ry="3.5" fill="none" stroke="#fff7ea" stroke-width="2" opacity=".8"/>`;
    case "awning-west": return `<path d="M-34 6 L-26 -14 L26 -14 L34 6 Z" fill="${c}" stroke="${ink}" stroke-width="2.5"/>
      ${[-24, -12, 0, 12, 24].map((x) => `<path d="M${x} -13 L${x + 6} 5" stroke="#fff7ea" stroke-width="5" opacity=".8"/>`).join("")}${pat}
      <line x1="-28" y1="6" x2="-28" y2="24" stroke="${ink}" stroke-width="3"/>
      <line x1="28" y1="6" x2="28" y2="24" stroke="${ink}" stroke-width="3"/>`;
    case "lantern-west": case "lantern-east":
      return `<line x1="0" y1="20" x2="0" y2="-6" stroke="${ink}" stroke-width="3.5"/>
      <rect x="-8" y="-18" width="16" height="15" rx="4" fill="${o.lit ? c : "#5b6b82"}" stroke="${ink}" stroke-width="2.5"/>
      ${o.lit ? `<circle cy="-10" r="13" fill="#ffe29a" opacity=".35"/>` : ""}
      <path d="M-10 -18 L0 -25 L10 -18 Z" fill="${ink}"/>`;
    case "crate-stack": return `<g stroke="${ink}" stroke-width="2.5">
      <rect x="-18" y="-2" width="24" height="20" fill="${c}"/>
      <rect x="2" y="-2" width="20" height="20" fill="${c}" opacity=".85"/>
      <rect x="-9" y="-21" width="22" height="19" fill="${c}"/></g>
      <path d="M-18 -2 L6 18 M6 -2 L-18 18" stroke="${ink}" stroke-width="1.6" opacity=".6"/>${pat}`;
    case "barrel": return `<path d="M-12 -16 Q-16 0 -12 16 L12 16 Q16 0 12 -16 Z" fill="${c}" stroke="${ink}" stroke-width="2.5"/>
      <path d="M-14 -7 L14 -7 M-14 7 L14 7" stroke="${ink}" stroke-width="2.5"/>${pat}`;
    case "fish-basket": return `<path d="M-17 -4 L17 -4 L12 15 L-12 15 Z" fill="${c}" stroke="${ink}" stroke-width="2.5"/>
      <path d="M-14 -6 Q0 -14 14 -6" fill="none" stroke="${ink}" stroke-width="2.5"/>
      <path d="M-8 -7 Q0 -13 9 -7 L13 -11 L12 -4 Q2 1 -8 -7Z" fill="#8ecae6" stroke="${ink}" stroke-width="1.8"/>${pat}`;
    case "cat": return `<ellipse cx="0" cy="9" rx="16" ry="4" fill="${ink}" opacity=".22"
        transform="translate(${o.shadowFlip ? -13 : 13} 0)"/>
      <path d="M-13 8 Q-20 -8 -8 -13 L-6 -20 L-1 -14 L7 -15 L10 -21 L13 -12 Q19 0 13 9 Z"
        fill="${c}" stroke="${ink}" stroke-width="2.5"/>
      <path d="M13 6 Q26 ${o.pose ? -12 : 2} 21 ${o.pose ? -18 : -8}" fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round"/>
      <circle cx="3" cy="-8" r="1.9" fill="${ink}"/><circle cx="10" cy="-8" r="1.9" fill="${ink}"/>
      <path d="M-4 2 L8 2 M-4 7 L8 7" stroke="${ink}" stroke-width="1.6" opacity=".45"/>`;
    case "bicycle": return `<ellipse cx="0" cy="15" rx="26" ry="4" fill="${ink}" opacity=".2"
        transform="translate(${o.shadowFlip ? -12 : 12} 0)"/>
      <g fill="none" stroke="${ink}" stroke-width="2.6">
      <circle cx="-17" cy="7" r="10"/><circle cx="18" cy="7" r="10"/>
      <path d="M-17 7 L-4 -8 L14 -8 L18 7 L-2 7 L-4 -8 M14 -8 L19 -14 M-9 -12 L-3 -12"/></g>
      <path d="M-4 -8 L14 -8" stroke="${c}" stroke-width="4"/>
      <rect x="13" y="-19" width="13" height="9" rx="2" fill="#d9a05b" stroke="${ink}" stroke-width="2"/>`;
    case "rope-coil": return `<g fill="none" stroke="${c}" stroke-width="4">
      <ellipse rx="16" ry="7"/><ellipse rx="11" ry="5"/><ellipse rx="6" ry="3"/></g>
      <path d="M14 2 Q24 6 20 12" fill="none" stroke="${c}" stroke-width="3.5"/>${pat}`;
    case "umbrella": return `<line x1="0" y1="22" x2="0" y2="-8" stroke="${ink}" stroke-width="3.5"/>
      <path d="M-30 -6 Q0 ${o.pose ? -38 : -30} 30 -6 Q20 -13 10 -6 Q0 -13 -10 -6 Q-20 -13 -30 -6Z"
        fill="${c}" stroke="${ink}" stroke-width="2.5"/>${pat}`;
    case "bucket": return `<path d="M-12 -10 L12 -10 L9 14 L-9 14 Z" fill="${c}" stroke="${ink}" stroke-width="2.5"/>
      <path d="M-12 -10 Q0 -22 12 -10" fill="none" stroke="${ink}" stroke-width="2.5"/>
      <ellipse cy="-10" rx="12" ry="3" fill="#8ecae6"/>`;
    case "ground-gull": return `<ellipse cx="0" cy="13" rx="14" ry="3.5" fill="${ink}" opacity=".2"
        transform="translate(${o.shadowFlip ? -11 : 11} 0)"/>
      <ellipse cx="-2" cy="2" rx="15" ry="9" fill="${c}" stroke="${ink}" stroke-width="2.5"/>
      <circle cx="11" cy="${o.pose ? -9 : -5}" r="6.5" fill="${c}" stroke="${ink}" stroke-width="2.5"/>
      <path d="M17 ${o.pose ? -9 : -5} L26 ${o.pose ? -6 : -3} L17 ${o.pose ? -5 : -1} Z" fill="#f4a261"/>
      <circle cx="12" cy="${o.pose ? -10 : -6}" r="1.7" fill="${ink}"/>
      <path d="M-8 -2 Q2 -7 8 1" fill="none" stroke="${ink}" stroke-width="2"/>
      <line x1="-2" y1="10" x2="-2" y2="15" stroke="#f4a261" stroke-width="2.5"/>
      <line x1="4" y1="10" x2="4" y2="15" stroke="#f4a261" stroke-width="2.5"/>`;
    case "flower-pot": return `<path d="M-11 -2 L11 -2 L8 15 L-8 15 Z" fill="${c}" stroke="${ink}" stroke-width="2.5"/>
      ${[-8, 0, 8].map((x) => `<circle cx="${x}" cy="-9" r="5" fill="#e63946" stroke="${ink}" stroke-width="1.6"/>`).join("")}
      <path d="M0 -2 L0 -7 M-7 -2 L-8 -6 M7 -2 L8 -6" stroke="#2a9d8f" stroke-width="2.5"/>${pat}`;
    case "ferry-name": return `<rect x="-32" y="-9" width="64" height="18" rx="4" fill="${c}" stroke="${ink}" stroke-width="2.5"/>
      <text y="3.5" text-anchor="middle" font-size="8.6" font-weight="800" letter-spacing=".4"
        fill="${ink}" font-family="Georgia,serif">${o.text}</text>`;
    default: return `<circle r="10" fill="${c}" stroke="${ink}" stroke-width="2.5"/>`;
  }
}

// Wrap one anchor with its lie: vanish leaves only a faint ghost
// outline where the object stood, twin adds a second copy beside
// it, the rest transform or repaint the object in place.
function placeAnchor(id, stamp) {
  const a = anchorById[id];
  const [base, alt] = PAINT[id] || ["#ffd166", "#e63946"];
  const o = {
    colour: stamp === "repaint" ? alt : base,
    pattern: stamp === "pattern" ? "dots" : null,
    lit: LIT_BY_DEFAULT.has(id) !== (stamp === "relight"),
    text: stamp === "reletter" ? ALT_TEXT[id] : TRUE_TEXT[id],
    pose: stamp === "pose",
    shadowFlip: stamp === "shadow",
  };
  if (stamp === "vanish")
    return `<g transform="translate(${a.x} ${a.y})" opacity=".16">
      <circle r="${a.r * .62}" fill="none" stroke="${INK}" stroke-width="2" stroke-dasharray="4 5"/></g>`;
  let tf = `translate(${a.x} ${a.y})`;
  if (stamp === "shift") tf += " translate(13 -5)";
  if (stamp === "mirror") tf += " scale(-1 1)";
  if (stamp === "grow") tf += " scale(1.38)";
  if (stamp === "shrink") tf += " scale(.62)";
  if (stamp === "pose" && !["cat", "ground-gull", "gull-high", "gull-low",
    "harbour-clock", "umbrella", "chimney-smoke"].includes(id)) tf += " rotate(16)";
  const body = drawObject(id, o);
  const twin = stamp === "twin"
    ? `<g transform="translate(${a.x + a.r + 12} ${a.y + 4}) scale(.82)">${body}</g>` : "";
  return `<g transform="${tf}">${body}</g>${twin}`;
}

// The still harbour behind the anchors: sky, hills, cottages, sea,
// ferry hull and quay. Identical on both twins by construction —
// only stamped anchors differ, so every visible change is a lie
// the player can click.
function backdrop(dawn, harbour) {
  const [, skyTop, skyLow, , sea] = DAWNS[dawn];
  const roofs = ["#e63946", "#4361ee", "#2a9d8f", "#f4a261"];
  const walls = ["#fff1d6", "#ffe5ec", "#e0fbfc", "#fefae0"];
  // Cottages are placed under their anchors: west window and door
  // share the wide cottage, east window sits over its flower box,
  // the clock crowns its own narrow tower, sign and poster share
  // the harbourmaster's house at the right.
  const cottages = [
    [148, 80, 118], [238, 62, 128], [300, 62, 120], [386, 76, 124],
  ];
  let houses = "";
  cottages.forEach(([x, w, top], i) => {
    houses += `<rect x="${x - w / 2}" y="${top}" width="${w}" height="${198 - top}" fill="${walls[(i + harbour) % 4]}" stroke="${INK}" stroke-width="2.5"/>
      <path d="M${x - w / 2 - 6} ${top} L${x} ${top - 28} L${x + w / 2 + 6} ${top} Z" fill="${roofs[(i + harbour) % 4]}" stroke="${INK}" stroke-width="2.5"/>
      <rect x="${x + w / 2 - 16}" y="${top - 24}" width="11" height="20" fill="#b08968" stroke="${INK}" stroke-width="2"/>`;
    // Honest backdrop windows, identical on both twins.
    for (const dx of [-w / 4 - 4, w / 4 - 6])
      houses += `<rect x="${x + dx}" y="${top + 34}" width="13" height="16" rx="2" fill="#bfe3ee" stroke="${INK}" stroke-width="1.8"/>`;
  });
  houses += `<rect x="326" y="104" width="28" height="94" fill="#fff1d6" stroke="${INK}" stroke-width="2.5"/>
    <path d="M322 104 L340 84 L358 104 Z" fill="#38618c" stroke="${INK}" stroke-width="2.5"/>
    <rect x="334" y="150" width="12" height="20" rx="5" fill="#7f5539" stroke="${INK}" stroke-width="2"/>`;
  let waves = "";
  for (let i = 0; i < 9; i++)
    waves += `<path d="M${18 + i * 48} ${246 + (i % 3) * 7} q10 -6 20 0 q10 6 20 0" fill="none" stroke="#ffffff" stroke-width="2.4" opacity=".65"/>`;
  let cobbles = "";
  for (let i = 0; i < 12; i++)
    cobbles += `<ellipse cx="${24 + i * 37}" cy="${326 - (i % 2) * 9}" rx="15" ry="4.5" fill="#e8dcc4" opacity=".8"/>`;
  return `
  <defs><linearGradient id="sky${dawn}" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="${skyTop}"/><stop offset="1" stop-color="${skyLow}"/>
  </linearGradient></defs>
  <rect width="440" height="340" fill="url(#sky${dawn})"/>
  <path d="M0 128 Q90 84 180 118 T440 108 L440 200 L0 200 Z" fill="#95b8a2" opacity=".75"/>
  <path d="M0 150 Q120 112 240 140 T440 132 L440 205 L0 205 Z" fill="#6f9e83" opacity=".8"/>
  ${houses}
  <g><rect x="30" y="96" width="28" height="104" fill="#fff7ea" stroke="${INK}" stroke-width="2.5"/>
    <path d="M30 128 L58 118 L58 140 L30 150 Z M30 168 L58 158 L58 180 L30 190 Z" fill="#e63946"/>
    <rect x="24" y="196" width="40" height="10" fill="#7f5539" stroke="${INK}" stroke-width="2"/></g>
  <rect x="0" y="196" width="440" height="72" fill="${sea}"/>
  ${waves}
  <g><path d="M192 250 L360 250 L338 278 L216 278 Z" fill="#22304a"/>
    <path d="M192 250 L360 250 L354 260 L200 260 Z" fill="#e63946"/>
    <rect x="212" y="210" width="118" height="42" rx="6" fill="#fff7ea" stroke="${INK}" stroke-width="2.5"/>
    <rect x="212" y="210" width="118" height="11" fill="#2a9d8f"/>
    <line x1="266" y1="210" x2="266" y2="182" stroke="${INK}" stroke-width="3.5"/>
    <rect x="312" y="188" width="15" height="28" fill="#22304a"/>
    <rect x="312" y="188" width="15" height="7" fill="#ffd166"/>
    <circle cx="320" cy="180" r="6" fill="#e8edf2" opacity=".9"/>
    <circle cx="328" cy="169" r="8" fill="#e8edf2" opacity=".75"/>
    ${[252, 286].map((x) => `<circle cx="${x}" cy="236" r="6" fill="#bfe3ee" stroke="${INK}" stroke-width="2"/>`).join("")}
    <path d="M330 252 L372 252 L362 264 L338 264 Z" fill="#7f5539" stroke="${INK}" stroke-width="2"/></g>
  <path d="M322 252 q14 10 30 2 M210 282 q60 12 130 0" fill="none" stroke="#ffffff" stroke-width="3" opacity=".7"/>
  <rect x="0" y="268" width="440" height="72" fill="#f2e3c2"/>
  <rect x="0" y="268" width="440" height="9" fill="#c98a4b"/>
  ${cobbles}
  <g><rect x="44" y="240" width="86" height="34" fill="#ffe5ec" stroke="${INK}" stroke-width="2.5"/>
    <rect x="350" y="264" width="76" height="30" fill="#e0fbfc" stroke="${INK}" stroke-width="2.5"/>
    ${[58, 76, 94, 112].map((x) => `<circle cx="${x}" cy="256" r="6" fill="#f4a261" stroke="${INK}" stroke-width="1.6"/>`).join("")}
    ${[362, 380, 398].map((x) => `<rect x="${x}" y="272" width="13" height="13" fill="#ffd166" stroke="${INK}" stroke-width="1.6"/>`).join("")}
    <line x1="44" y1="62" x2="66" y2="62" stroke="${INK}" stroke-width="2.5"/></g>
  <path d="M8 284 q30 8 58 0 M368 292 q30 8 58 0" fill="none" stroke="#c98a4b" stroke-width="2.5" opacity=".7"/>`;
}

// Draw one twin. lies: Map anchorId -> stamp (empty for the true
// picture). found: Map anchorId -> ring number. hintId pulses.
export function drawHarbour({ harbour, dawn, lies, found, hintId }) {
  let s = backdrop(dawn, harbour);
  for (const a of ANCHORS) s += placeAnchor(a.id, lies.get(a.id) || null);
  for (const [id, n] of found) {
    const a = anchorById[id];
    s += `<g><circle cx="${a.x}" cy="${a.y}" r="${a.r + 4}" fill="none" stroke="#e63946" stroke-width="4"/>
      <circle cx="${a.x + a.r + 2}" cy="${a.y - a.r - 2}" r="10" fill="#e63946" stroke="#fff7ea" stroke-width="2.5"/>
      <text x="${a.x + a.r + 2}" y="${a.y - a.r + 2}" text-anchor="middle" font-size="11"
        font-weight="800" fill="#fff7ea">${n}</text></g>`;
  }
  if (hintId && anchorById[hintId]) {
    const a = anchorById[hintId];
    s += `<circle cx="${a.x}" cy="${a.y}" r="${a.r + 10}" fill="none" stroke="#ffb703"
      stroke-width="4" stroke-dasharray="7 6"><animate attributeName="r"
      values="${a.r + 6};${a.r + 14};${a.r + 6}" dur="1.1s" repeatCount="indefinite"/></circle>`;
  }
  return `<svg viewBox="0 0 440 340" role="img" aria-label="harbour scene">${s}</svg>`;
}
