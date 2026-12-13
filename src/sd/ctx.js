/* ==========================================================================
   ctx.js — reference context (K) shim: store, page, legend, borrowStage,
   returnStage. Mirrors the reference app shell: there is ONE stage element
   (the section.card.stage with #hud / tools / #canvas / #legend inside it)
   that gets moved into the practice/blueprint stage containers and back.
   The replay callback passed to borrowStage is STORED, not called — the
   Replay tool button invokes it later (calling it during borrow crashes:
   the caller's stage variable is still in its TDZ).
   ========================================================================== */
import { Stage } from "./engine.js";
import { LEGEND, icon } from "./meta.js";

/* ---- store (localStorage-backed, key prefixed "sdt:") ---- */
const store = {
  get(e, t) {
    try {
      return JSON.parse(localStorage.getItem("sdt:" + e)) ?? t;
    } catch {
      return t;
    }
  },
  set(e, t) {
    try {
      localStorage.setItem("sdt:" + e, JSON.stringify(t));
    } catch {
      /* ignore */
    }
  },
};

/* ---- legend rendering: entries are keys, or [key, customLabel] ---- */
function legendHtml(entries) {
  return (entries || [])
    .map((e) => {
      const key = Array.isArray(e) ? e[0] : e;
      const L = LEGEND[key];
      const label = Array.isArray(e) ? e[1] : L?.[1];
      if (L) return `<span>${L[0]}${label ?? ""}</span>`;
      return `<span>${label ?? key}</span>`;
    })
    .join("");
}

/* ---- the one shared stage element + Stage instance ---- */
let stageEl = null;
let stage = null;
let borrowed = null; // { replay } stored by borrowStage

function pausePaint() {
  const btn = stageEl?.querySelector("#pause");
  if (!btn || !stage) return;
  btn.innerHTML = stage.paused
    ? `${icon("play", { size: 15, stroke: 2 })}<span>Play</span>`
    : `${icon("pause", { size: 15, stroke: 2 })}<span>Pause</span>`;
  btn.title = stage.paused ? "Play traffic (Space)" : "Pause traffic (Space)";
  btn.classList.toggle("is-on", !!stage.paused);
}

function buildStageEl() {
  const el = document.createElement("section");
  el.className = "card stage";
  el.innerHTML = `
    <div class="stage__hud" id="hud"></div>
    <div class="stage__tools">
      <button class="tool tool--fit" id="fit" title="Back to the whole diagram (0)" hidden>${icon("zoomIn", { size: 15, stroke: 2 })}<span>Fit</span></button>
      <button class="tool" id="replay" title="Replay this step (R)">${icon("replay", { size: 15, stroke: 2 })}<span>Replay</span></button>
      <button class="tool" id="pause" title="Pause traffic (Space)">${icon("pause", { size: 15, stroke: 2 })}<span>Pause</span></button>
      <button class="tool tool--expand" id="expand" title="Full screen" aria-label="Show the diagram full screen">${icon("expand", { size: 15, stroke: 2 })}</button>
    </div>
    <div class="stage__canvas" id="canvas"></div>
    <div class="stage__legend" id="legend"></div>`;
  el.querySelector("#replay").addEventListener("click", () => borrowed?.replay?.());
  el.querySelector("#pause").addEventListener("click", () => {
    if (!stage) return;
    stage.paused = !stage.paused;
    pausePaint();
  });
  el.querySelector("#fit").addEventListener("click", () => stage?.fit?.());
  el.querySelector("#expand").addEventListener("click", () => {
    const on = !el.classList.contains("is-full");
    el.classList.toggle("is-full", on);
    document.documentElement.classList.toggle("has-full", on);
    el.querySelector("#expand").innerHTML = icon(on ? "collapse" : "expand", { size: 15, stroke: 2 });
    stage?.refit?.();
  });
  return el;
}

function getStage() {
  if (stage) return stage;
  stageEl = buildStageEl();
  stage = new Stage(stageEl.querySelector("#canvas"));
  stage.onView = (away) => {
    const fit = stageEl?.querySelector("#fit");
    if (fit) fit.hidden = !away;
  };
  return stage;
}

/** Create the context. `page` is the container element the route fills. */
export function makeContext({ page } = {}) {
  const ctx = {
    page: page || document.body,
    store,
    legend: legendHtml,
    borrowStage(container, opts = {}) {
      borrowed = opts;
      const st = getStage();
      if (container && !container.contains(stageEl)) container.appendChild(stageEl);
      st.reset();
      st.paused = false;
      const hud = stageEl.querySelector("#hud");
      const legend = stageEl.querySelector("#legend");
      if (hud) hud.innerHTML = "";
      if (legend) legend.innerHTML = "";
      pausePaint();
      return st;
    },
    returnStage() {
      borrowed = null;
      if (stage) {
        stage.reset();
        stage.paused = true;
      }
      // Park the stage element outside the rendered views; it is moved
      // back into a stage container by the next borrowStage call.
      stageEl?.remove();
    },
  };
  return ctx;
}
