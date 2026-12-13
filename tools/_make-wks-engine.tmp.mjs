import fs from "node:fs";

/* Generate src/wks/engine.js + src/wks/meta.js from the reference bundle
   (pretty-printed as _wksref.pretty.js; regenerate with prettier from
   _wksref-index.js downloaded from well-kept-secrets.vercel.app/assets).
   Mirrors how src/sd/engine.js was sliced from the SD bundle:
     engine = helpers/icons/builders/course/lessons + Stage class
     meta   = callouts + legend + metrics segment
   Line numbers below were verified against the pretty bundle; the script
   asserts on the boundary lines so a bundle change fails loudly. */

const lines = fs.readFileSync("D:/Learning Application/_wksref.pretty.js", "utf8").split("\n");
const at = (n) => lines[n - 1] || "";
const assert = (cond, msg) => {
  if (!cond) throw new Error("ASSERT FAIL: " + msg);
};

const CORE_START = 32; // var e = (e) => ... (first helpers after preload IIFE)
const CORE_END = 48637; // last line of Stage class Tj (before function Bj)
const META_START = 54782; // tN = {   (callouts)
const META_END = 55903; // },      (end of oN metrics)

assert(at(CORE_START).startsWith("var e ="), "core start: " + at(CORE_START));
assert(at(48638).startsWith("function Bj"), "core end next: " + at(48638));
assert(at(META_START).trim().startsWith("tN = {"), "meta start: " + at(META_START));
assert(at(META_END).trim() === "},", "meta end: " + at(META_END));
assert(at(META_END + 1).trim().startsWith("sN = {"), "meta end next: " + at(META_END + 1));

const core = lines.slice(CORE_START - 1, CORE_END).join("\n");
fs.mkdirSync("D:/Learning Application/src/wks", { recursive: true });
fs.writeFileSync(
  "D:/Learning Application/src/wks/engine.js",
  `/* ==========================================================================
   Well-Kept Secrets — engine and lesson data, sliced from the reference
   bundle (well-kept-secrets.vercel.app, Dilum Sanjaya) exactly as
   src/sd/engine.js was sliced from the System Design bundle. Minified
   names are preserved; the exports at the bottom name what the app uses:
   Stage (Tj), chapterMeta (o), course (s), lessons (bD), icon (i),
   folder (r), plus G/ZD/Y which src/wks/meta.js needs.
   ========================================================================== */

${core}

export { Tj as Stage, o as chapterMeta, s as course, bD as lessons, i as icon, r as folder, G as wksG, ZD as wksZD, Y as wksY };
`,
);

const metaSegment = lines
  .slice(META_START - 1, META_END)
  .join("\n")
  .replace(/,\s*$/, "");
fs.writeFileSync(
  "D:/Learning Application/src/wks/meta.js",
  `/* ==========================================================================
   Well-Kept Secrets — HUD metrics, legend swatches and callouts, sliced
   from the reference bundle segment: tN (callouts), nN (legend),
   rN/Z/iN/aN (formatters), oN (metrics). G/ZD/Y come from engine.js
   (identity translate for English, number format, packet swatch svg).
   ========================================================================== */
import { wksG as G, wksZD as ZD, wksY as Y } from "./engine.js";

var ${metaSegment}

export { tN as CALLOUTS, nN as LEGEND, oN as METRICS };
`,
);

console.log("wrote src/wks/engine.js and src/wks/meta.js");
console.log("core lines:", CORE_END - CORE_START + 1, "meta lines:", META_END - META_START + 1);
