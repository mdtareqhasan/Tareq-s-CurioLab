import fs from "node:fs";

const lines = fs.readFileSync("_ref-practice-bundle.pretty.js", "utf8").split(/\r?\n/);
// Data region: from `var te =` (line 18) through the exercise registry (line 3556).
const start = lines.findIndex((l) => l.startsWith("var te ="));
const end = lines.findIndex((l) => l.includes("  sn = (e) =>"));
if (start < 0 || end < 0) throw new Error(`bad range ${start} ${end}`);
const body = lines.slice(start, end).join("\n");

const header = `/* ==========================================================================
   Practice — exercise data
   --------------------------------------------------------------------------
   Ported from the reference practice module (Designed to Scale). The scene
   setups use the same isometric engine as the lessons; everything below is
   plain data plus the pure generators behind the maths drills.
   ========================================================================== */

import {
  lessons as d,
  sceneCrowd as p,
  sceneBlock as o,
  sceneLink as u,
  sceneBalancer as c,
  scenePanel as l,
} from "./engine.js";
import { format as f, num as r } from "./practice-utils.js";

`;

const footer = `

/* The registry, grouped the way the hub renders it. */
export const exercises = G;
export const sections = on;
`;

fs.writeFileSync("src/sd/practice-data.js", header + body + footer);
console.log("start", start + 1, "end", end, "lines", body.split("\n").length);
