import fs from "node:fs";

/* 1. The System Design stylesheet, re-scoped to the practice view. This brings
      the stage, chips, tags, tiles and buttons with the exact same design. */
const sd = fs.readFileSync("styles/sd.css", "utf8").replace(/^\uFEFF/, "");
fs.writeFileSync(
  "styles/practice-sd.css",
  `/* Generated from styles/sd.css — the same System Design sheet, scoped to
   the practice view so the diagrams and chips match the lessons. */\n\n` +
    sd.replaceAll("#view-lesson", "#view-practice"),
);

/* 2. The reference practice stylesheet, scoped to #view-practice. */
function scopeSelector(sel) {
  const s = sel.trim();
  if (!s) return s;
  if (s === ":root") return "#view-practice";
  if (s.startsWith(":root[data-theme=dark]")) {
    return "html[data-theme=dark] #view-practice" + s.slice(":root[data-theme=dark]".length);
  }
  if (s.startsWith(":root[data-layout=")) {
    const end = s.indexOf("]") + 1;
    return "html" + s.slice(":root".length, end) + " #view-practice" + s.slice(end);
  }
  // App-shell layout rules (:root[data-section] …) are already handled by
  // styles/sd-hub.css; keeping them would target the wrong DOM here.
  if (s.startsWith(":root[data-section")) return null;
  if (s.startsWith(":root")) return "#view-practice" + s.slice(":root".length);
  if (s.startsWith("#view-practice")) return s;
  return "#view-practice " + s;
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
      const selectors = prelude
        .split(",")
        .map(scopeSelector)
        .filter(Boolean)
        .join(",");
      if (selectors) out += `${selectors}{${body}}`;
    }
    i = end;
  }
  return out;
}

const practice = fs.readFileSync("_ref-practice.css", "utf8");
const items = fs.readFileSync("_ref-items.css", "utf8");

const extra = `
/* --------------------------------------------------------------------------
   Page shell
   -------------------------------------------------------------------------- */

#view-practice.active {
  display: flex;
  flex-direction: column;
  height: 100%;
  min-height: 0;
}

#view-practice .pg {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding: 20px 28px 48px;
}

#view-practice .pp {
  flex: 1;
  min-height: 0;
}

#view-practice .pp__stage .stage {
  margin-top: 0;
}

#view-practice .pp__stage .stage__canvas {
  inset: 58px 14px 34px;
}

#view-practice .stage__hud {
  inset-inline: 12px 210px;
}

#view-practice .pp__stage {
  position: relative;
}

#view-practice .pp__stage .stage__legend {
  position: absolute;
  left: 14px;
  right: 14px;
  bottom: 8px;
  display: flex;
  flex-wrap: wrap;
  gap: 6px 14px;
  font-size: 11px;
  color: var(--muted);
}

#view-practice .pp__stage .stage__legend span {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

/* Stage tools, matching the lesson sheet. */
#view-practice .stage__tools {
  top: 12px;
  z-index: 2;
  gap: 8px;
  display: flex;
  position: absolute;
  inset-inline-end: 12px;
}

#view-practice .stage__tools .tool {
  pointer-events: auto;
}

#view-practice .stage__tools .tool.is-on {
  background: var(--green-tile);
}

#view-practice .pp__stage .stage__hud {
  top: 12px;
}

#view-practice .pp__panel {
  overflow: hidden;
}

#view-practice .pp__scroll {
  scrollbar-gutter: stable;
}

#view-practice .pp__q {
  max-height: 100%;
  overflow-y: auto;
}

#view-practice .pp__side {
  max-height: 100%;
  overflow-y: auto;
}

#view-practice .pp__review th:first-child {
  text-align: start;
}

#view-practice .pp__recap {
  list-style: none;
  margin: 0;
  padding: 0;
}

#view-practice .pp__recap li {
  display: flex;
}

#view-practice .pp__recap .see {
  margin-inline-start: auto;
}

#view-practice .pp__review td:first-child .i {
  display: inline-block;
  vertical-align: -2px;
  margin-inline-end: 6px;
}

#view-practice .verdict__see .see,
#view-practice .pp__review .see,
#view-practice .pp__recap .see {
  white-space: nowrap;
}

#view-practice .pp__error:empty {
  display: none;
}

@keyframes page-in {
  from { opacity: 0; }
}
@keyframes fresh-in {
  from { opacity: 0; transform: translateY(4px); }
}
@keyframes chip-flash {
  0% { background: var(--green-tile); }
  100% { background: var(--a-15); }
}

/* the local topbar is 54px tall; keep the sticky stage below it */
html[data-layout="stack"] #view-practice .pp__stage {
  top: 54px;
}

/* The practice pages own the full width: no course sidebar. */
body.is-practice .sidebar {
  display: none;
}
body.is-practice .body {
  grid-template-columns: minmax(0, 1fr);
}
body.is-practice .sidebar,
body.is-practice .drawer-backdrop {
  display: none;
}
`;

fs.writeFileSync(
  "styles/practice.css",
  `/* ==========================================================================
   Practice — hub, exercise cards and the four exercise layouts.
   Ported from the reference stylesheet and scoped to #view-practice.
   ========================================================================== */

${transform(items)}
${transform(practice)}
${extra}
`,
);

console.log("wrote practice-sd.css and practice.css");
