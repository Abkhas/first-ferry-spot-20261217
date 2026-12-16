# The First Ferry — stake 480 lanterns on a clean crossing, or Harbourmaster Vex seals the last 9 berths

[![make.fun](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/c/best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/Abkhas/first-ferry-spot-20261217/rank.svg)](https://make.fun/c/best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/Abkhas/first-ferry-spot-20261217/reward.svg)](https://make.fun/c/best-spot-the-difference-game-20261216-0400)

**Stake 480 lanterns on a clean crossing — or Harbourmaster Vex
seals the last 9 berths.** Every dawn the harbour is painted twice:
First Light, true, and Vex's copy, lying in 14 places. The lies
live inside the picture — the quay cat turned round, the FERRY
sign relettered, a cottage window lit that should sleep, the
life ring repainted, a gull given an uninvited twin, the harbour
clock telling the wrong hour, a shadow falling the wrong way.
Click a lie in either twin; found lies ring in red on both, and
the counter always says how many remain.

The atlas behind the scene: **32 harbours × 24 dawns × 16 tides =
12,288 plates**, 14 lies a plate, **172,032 differences** across
**182 kinds** of lie (36 scene objects × their allowed stamps,
counted from the anchor table). `node tools/verify.mjs` audits
every plate: all 12,288 signatures unique, every kind used, lie
centres at least 38px apart, and the atlas screen re-runs the
same audit live in the browser. The backdrop — sky, cottages,
sea, ferry hull, quay — is identical on both twins by
construction, so every visible change is a clickable lie.

Every crossing is a priced decision. Stake 0, 240 or 480
lanterns: a clean crossing (at most one wrong mark) pays the
stake doubled, a sloppy one returns it, and sailing time running
out forfeits it. Tools cost real lanterns — Loupe 40 rings one
lie in gold for three seconds, Blink 65 flickers every lie once,
the Harbour bell 90 names one lying object and how it lies.
Wrong clicks cost 8 seconds and the streak; Vex seals one berth
every half minute, nine seals and the fleet stays tied. Levels
raise the lie count from 14 toward 18 and shorten the clock, so
the hunt stays fair but never stays easy after ten finds.

Play: open `game/index.html` in a desktop browser. Click lies,
keys 1/2/3 for tools, A for the atlas of harbours, H to hunt,
N for the next crossing. No network, no build step.

Source layout: `game/src/catalogue.js` (harbours, dawns, anchors,
stamps, plate generator and audit), `game/src/scene.js` (the twin
harbour picture and every stamped object), `game/src/main.js`
(hunt, tools, stake, atlas and results screens), `game/src/style.css`,
`tools/verify.mjs` (catalogue audit), `main.ts` (dossier entry).
MIT licensed.
