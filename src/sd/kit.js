/* ==========================================================================
   kit.js — adapter that exposes the reference index chunk's exports under
   the names the ported route bundles import.
   Mapping (reference export name -> this export), verified against how
   each alias is actually used in the three route bundles:
     _  = course (module list: practice/cheatsheets do `_.find(t=>t.id===…)`)
     a  = number format
     b  = icon
     d  = sceneDb
     f  = sceneDown
     g  = sceneZone
     h  = sceneBlock
     i  = getLang
     l  = sceneBalancer
     m  = scenePanel
     p  = sceneLink
     r  = lessons registry (object keyed by lesson id)
     s  = translate (t)
     u  = sceneCrowd
     v  = lesson lookup by id/title
     y  = folder(tone) svg (cheatsheets calls it as `y(color)`)
   ========================================================================== */
import { icon } from "./meta.js";
import {
  sceneBlock,
  sceneBalancer,
  sceneCrowd,
  sceneDb,
  sceneLink,
  scenePanel,
  sceneZone,
  sceneDown,
  lessons,
  course,
} from "./engine.js";

/** Current language code (en/bn). */
function getLang() {
  try {
    return localStorage.getItem("dtl:lang") || "en";
  } catch (e) {
    return "en";
  }
}

/** Locale-aware number formatter. */
function num(e, t) {
  return new Intl.NumberFormat(t || getLang()).format(e);
}

/** translate: replace {key} placeholders; identity for English. */
function tr(str, opts) {
  if (typeof str !== "string") return str;
  if (opts) for (const k in opts) str = str.split("{" + k + "}").join(String(opts[k]));
  return str;
}

/** Look up a lesson by id (or title). */
function lessonLookup(key) {
  let l = null;
  if (lessons) {
    if (typeof lessons.get === "function") {
      l = lessons.get(key) || null;
    } else if (Array.isArray(lessons)) {
      l = lessons.find((x) => x && (x.id === key || x.title === key)) || null;
    } else if (typeof lessons === "object") {
      for (const k in lessons) if (k === key) l = lessons[k];
    }
  }
  if (!l) {
    const all = typeof lessons === "object" ? Object.values(lessons || {}) : [];
    l = all.find((x) => x && (x.id === key || x.title === key)) || null;
  }
  return l || {};
}

/** Folder glyph used for module tiles (reference: `<svg class="folder folder--{tone}">`). */
function folder(tone) {
  return `<svg class="folder folder--${tone}" width="20" height="16" viewBox="0 0 20 16" aria-hidden="true"><path d="M1.2 3.2A2 2 0 0 1 3.2 1.2h4.1l2 2.2h7.5a2 2 0 0 1 2 2v8.4a2 2 0 0 1-2 2H3.2a2 2 0 0 1-2-2Z"></path><path class="folder__lip" d="M1.2 6.2h17.6"></path></svg>`;
}

export const _ = course;
export const b = icon;
export const a = num;
export const d = sceneDb;
export const f = sceneDown;
export const g = sceneZone;
export const h = sceneBlock;
export const i = getLang;
export const l = sceneBalancer;
export const m = scenePanel;
export const p = sceneLink;
export const r = lessons;
export const s = tr;
export const u = sceneCrowd;
export const v = lessonLookup;
export const y = folder;
