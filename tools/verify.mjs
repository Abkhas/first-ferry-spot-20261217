// Audit the catalogue: every plate, every lie, every kind.
// Run: node tools/verify.mjs — exits non-zero on any shortfall.
import {
  ANCHORS, KIND_COUNT, LIES_PER_PLATE, PLATES, TOTAL_LIES, auditCatalogue,
} from "../game/src/catalogue.js";

const audit = auditCatalogue();
const checks = [
  ["plates", audit.plates, PLATES],
  ["differences", audit.lies, TOTAL_LIES],
  ["kinds used", audit.kinds, KIND_COUNT],
  ["unique plates", audit.uniquePlates, PLATES],
];
let failed = 0;
for (const [name, got, want] of checks) {
  const ok = got === want;
  if (!ok) failed++;
  console.log(`${ok ? "PASS" : "FAIL"} ${name}: ${got} (want ${want})`);
}
console.log(`anchors: ${ANCHORS.length}, lies a plate: ${LIES_PER_PLATE}, ` +
  `min lie-centre gap: ${audit.minGap}px`);
if (audit.minGap < 30) { console.log("FAIL min gap under 30px"); failed++; }
process.exit(failed ? 1 : 0);
