import fs from "node:fs";

/* Generate scoped stylesheets for the Blueprints and Cheatsheets views,
   following the same pattern as _make-practice-css.tmp.mjs:
     1. styles/sd.css re-scoped (stage, chips, tokens) per view.
     2. Reference route CSS scoped per view (never unscoped — an unscoped
        copy of the reference stylesheet breaks every other page). */

function makeScoper(scope) {
  function scopeSelector(sel) {
    const s = sel.trim();
    if (!s) return s;
    if (s === ":root") return scope;
    if (s.startsWith(":root[data-theme=dark]")) {
      return "html[data-theme=dark] " + scope + s.slice(":root[data-theme=dark]".length);
    }
    if (s.startsWith(":root[data-layout=")) {
      const end = s.indexOf("]") + 1;
      return "html" + s.slice(":root".length, end) + " " + scope + s.slice(end);
    }
    if (s.startsWith(":root[data-section")) return null; // app shell, handled in sd-hub.css
    if (s.startsWith(":root")) return scope + s.slice(":root".length);
    if (s.startsWith(scope)) return s;
    return scope + " " + s;
  }
  function transform(css) {
    let out = "";
    let i = 0;
    while (i < css.length) {
      const brace = css.indexOf("{", i);
      if (brace < 0) {
        out += css.slice(i);
        break;
      }
      const prelude = css.slice(i, brace).trim();
      let depth = 0;
      let end = brace;
      for (; end < css.length; end++) {
        if (css[end] === "{") depth++;
        else if (css[end] === "}") {
          depth--;
          if (depth === 0) {
            end++;
            break;
          }
        }
      }
      const body = css.slice(brace + 1, end - 1);
      if (/^@(media|supports|container)/.test(prelude)) {
        out += `${prelude}{${transform(body)}}`;
      } else if (/^@/.test(prelude)) {
        out += `${prelude}{${body}}`;
      } else {
        const selectors = prelude.split(",").map(scopeSelector).filter(Boolean).join(",");
        if (selectors) out += `${selectors}{${body}}`;
      }
      i = end;
    }
    return out;
  }
  return transform;
}

const sd = fs.readFileSync("styles/sd.css", "utf8").replace(/^\uFEFF/, "");
const items = fs.readFileSync("_ref-items.css", "utf8");
const keyframes = `
@keyframes page-in { from { opacity: 0; } }
@keyframes fresh-in { from { opacity: 0; transform: translateY(4px); } }
@keyframes chip-flash { 0% { background: var(--green-tile); } 100% { background: var(--a-15); } }
`;

/* ---- Blueprints ---- */
fs.writeFileSync(
  "styles/blueprints-sd.css",
  `/* Generated from styles/sd.css — scoped to the blueprints view. */\n\n` +
    sd.replaceAll("#view-lesson", "#view-blueprints"),
);
{
  const transform = makeScoper("#view-blueprints");
  const bp = fs.readFileSync("_ref-blueprints.css", "utf8");
  const extra = `
#view-blueprints.active { display: flex; flex-direction: column; height: 100%; min-height: 0; }
#view-blueprints .pg { flex: 1; min-height: 0; overflow-y: auto; padding: 20px 28px 48px; }
#view-blueprints .bp { flex: 1; min-height: 0; }
#view-blueprints .bp__stage { position: relative; }
#view-blueprints .bp__stage .stage { margin-top: 0; }
#view-blueprints .bp__stage .stage__canvas { inset: 58px 14px 34px; }
#view-blueprints .stage__hud { inset-inline: 12px 210px; }
#view-blueprints .bp__stage .stage__hud { top: 12px; }
#view-blueprints .stage__tools { top: 12px; z-index: 2; gap: 8px; display: flex; position: absolute; inset-inline-end: 12px; }
#view-blueprints .stage__tools .tool { pointer-events: auto; }
#view-blueprints .stage__tools .tool.is-on { background: var(--green-tile); }
#view-blueprints .bp__stage .stage__legend { position: absolute; left: 14px; right: 14px; bottom: 8px; display: flex; flex-wrap: wrap; gap: 6px 14px; font-size: 11px; color: var(--muted); }
#view-blueprints .bp__stage .stage__legend span { display: inline-flex; align-items: center; gap: 6px; }
html[data-layout="stack"] #view-blueprints .bp__stage { top: 54px; }
${keyframes}`;
  fs.writeFileSync(
    "styles/blueprints.css",
    `/* Blueprints — hub tiles and the size-slider detail. Scoped to #view-blueprints. */\n\n${transform(items)}\n${transform(bp)}\n${extra}\n`,
  );
}

/* ---- Cheatsheets ---- */
fs.writeFileSync(
  "styles/cheatsheets-sd.css",
  `/* Generated from styles/sd.css — scoped to the cheatsheets view (tokens/cards). */\n\n` +
    sd.replaceAll("#view-lesson", "#view-cheatsheets"),
);
{
  const transform = makeScoper("#view-cheatsheets");
  const cs = fs.readFileSync("_ref-cheatsheets.css", "utf8");
  const extra = `
#view-cheatsheets .pg { padding: 20px 28px 48px; }
#view-cheatsheets .folder { flex: none; margin-inline-end: 11px; }
#view-cheatsheets .folder path { stroke-width: 1.1px; stroke-linejoin: round; }
#view-cheatsheets .folder__lip { fill: none; }
#view-cheatsheets .folder .folder__lip { stroke-opacity: 0.55; }
#view-cheatsheets .folder--sand path { fill: var(--c-d5b07a); stroke: var(--c-a4824e); }
#view-cheatsheets .folder--violet path { fill: var(--c-7c63d0); stroke: var(--c-5a43a6); }
#view-cheatsheets .folder--green path { fill: var(--c-3fa456); stroke: var(--c-2a7a3d); }
#view-cheatsheets .folder--orange path { fill: var(--c-e8834d); stroke: var(--c-b8602f); }
#view-cheatsheets .folder--blue path { fill: var(--c-2f86ce); stroke: var(--c-1f63a0); }
#view-cheatsheets .folder--teal path { fill: var(--c-2a9d8f); stroke: var(--c-1d7066); }
#view-cheatsheets .folder--rose path { fill: var(--c-d9577a); stroke: var(--c-a83a58); }
#view-cheatsheets .folder--slate path { fill: var(--c-64728a); stroke: var(--c-434e61); }
#view-cheatsheets .folder--olive path { fill: var(--c-8c9a3c); stroke: var(--c-626d26); }
${keyframes}`;
  fs.writeFileSync(
    "styles/cheatsheets.css",
    `/* Cheatsheets — module tiles and one-page summaries. Scoped to #view-cheatsheets. */\n\n${transform(items)}\n${transform(cs)}\n${extra}\n`,
  );
}

console.log("wrote blueprints-sd.css, blueprints.css, cheatsheets-sd.css, cheatsheets.css");
