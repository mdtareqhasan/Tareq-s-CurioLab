/* ==========================================================================
   Well-Kept Secrets — lesson sheet
   --------------------------------------------------------------------------
   Recreates the reference lesson page (head, HUD chips, stage, legend,
   timeline, guide, goals) on top of the ported WKS stage engine
   (src/wks/engine.js), mirroring src/sd/view.js. English only, like the
   practice/blueprints/cheatsheets clones.
   ========================================================================== */

import { Stage, lessons, chapterMeta, icon } from "./engine.js";
import { LEGEND, METRICS, CALLOUTS } from "./meta.js";
import {
  WKS_LESSONS_BN,
  WKS_LESSON_SUMMARIES_BN,
  WKS_CHAPTERS_BN,
  WKS_METRICS_BN,
  WKS_LEGEND_BN,
  WKS_LEGEND_CUSTOM_BN,
} from "./bn-course.js";
import { WKS_STEPS_BN_ALL } from "./bn-all.js";
import { courseRouteSegment, lessonHref } from "../courses.js";

const $ = (sel, root = document) => root.querySelector(sel);

let stage = null;
let host = null;
let urlSync = null;

export function destroyWksStage() {
  if (stage) {
    stage.dead = true; // the WKS Stage has no destroy(); dead stops its rAF loop
    stage.destroy?.();
    stage = null;
  }
  host = null;
}

export function refitWksStage() {
  stage?.refit?.();
}

function stepFromHash(hash = window.location.hash) {
  const m = /#\/lesson\/[^/]+\/[^/]+\/(\d+)/.exec(hash);
  return m ? Math.max(0, Number(m[1]) - 1) : 0;
}

function syncUrlStep(i) {
  if (!urlSync) return;
  const want = `#/lesson/${courseRouteSegment(urlSync.courseId)}/${urlSync.slug}/${i + 1}`;
  if (window.location.hash === want) return;
  history.replaceState(null, "", want);
}

const esc = (s) => String(s).replace(/"/g, "&quot;");
const LEVELS = { beginner: "Beginner", intermediate: "Intermediate", advanced: "Advanced" };
const isBlock = (html) => /^<(p|ul|ol|table|div|figure|pre|h\d)\b/i.test(html);

function guideBody(step) {
  return (step.body || [])
    .map((chunk) => (isBlock(chunk) ? chunk : `<p>${chunk}</p>`))
    .join("");
}

function changeItem(text) {
  const kind = text.startsWith("+")
    ? "add"
    : text.startsWith("−") || text.startsWith("-")
      ? "del"
      : "mod";
  const glyph = { add: "+", del: "−", mod: "~" }[kind];
  return `<li class="chg chg--${kind}"><b>${glyph}</b><span>${text.slice(2)}</span></li>`;
}

function legendHtml(keys, bangla = false) {
  return (keys || [])
    .map((entry) => {
      const [key, label] = Array.isArray(entry) ? entry : [entry, null];
      const def = LEGEND[key];
      if (!def) return "";
      const text = bangla
        ? (label && WKS_LEGEND_CUSTOM_BN[label]) || WKS_LEGEND_BN[key] || label || def[1]
        : label ?? def[1];
      return `<span>${def[0]}${text}</span>`;
    })
    .join("");
}

export function renderWksLesson(course, lesson, opts = {}) {
  const data = lessons[lesson.slug];
  if (!data) return false;

  urlSync = { courseId: course.id, slug: lesson.slug };
  const bangla = opts.lang === "bn";
  const bnLesson = bangla ? WKS_STEPS_BN_ALL[lesson.slug] || null : null;
  const bnStep = (i) => (bnLesson ? bnLesson.steps?.[i] || null : null);
  const title = (bangla && WKS_LESSONS_BN[lesson.slug]) || data.title;
  const summary =
    (bangla && WKS_LESSON_SUMMARIES_BN[lesson.slug]) || data.summary;

  const moduleIdx = course.chapters.findIndex((ch) =>
    ch.lessons.some((l) => l.slug === lesson.slug),
  );
  const mod = course.chapters[moduleIdx];
  const flat = course.chapters.flatMap((ch) => ch.lessons);
  const modLessons = mod ? mod.lessons : [];
  const modNo = modLessons.findIndex((l) => l.slug === lesson.slug) + 1;

  const steps = data.steps;
  const scenes = steps.map((s) => s.scene);

  /* ---- head ---- */
  const head = $("#lesson-head");
  const modTitle = (bangla && mod && WKS_CHAPTERS_BN[mod.id]) || mod?.title || course.title;
  const modLabel = mod && mod.num ? `${mod.num}. ${modTitle}` : modTitle;
  if (head) {
    head.innerHTML = `
      <div class="crumb">${modLabel} <span>/</span> ${bangla ? `পাঠ ${modNo} / ${modLessons.length}` : `Lesson ${modNo} of ${modLessons.length}`}</div>
      <div class="lesson-head__row">
        <h1 class="title">${title}</h1>
        <div class="tags">
          <span class="tag tag--sand">${icon("clock", { size: 13, stroke: 2 })}${data.minutes} ${bangla ? "মিনিট" : "min"}</span>
          <span class="tag tag--mint">${icon("signal", { size: 13, stroke: 2 })}${LEVELS[data.level] || data.level}</span>
          <span class="tag tag--violet">${icon("listOrdered", { size: 13, stroke: 2 })}${steps.length} ${bangla ? "ধাপ" : "steps"}</span>
        </div>
      </div>
      <p class="subtitle" title="${esc(summary)}">${summary}</p>`;
    head.classList.remove("is-fresh");
    void head.offsetWidth;
    head.classList.add("is-fresh");
  }

  /* ---- HUD chips ---- */
  const hud = $("#stage-hud");
  if (hud) {
    hud.innerHTML = (data.metrics || [])
      .filter((key) => METRICS[key])
      .map(
        (key) => `<div class="chip" data-k="${key}" data-level="none">
          <span class="chip__label">${icon(METRICS[key].icon, { size: 12, stroke: 2 })}${bangla ? WKS_METRICS_BN[key] || METRICS[key].label : METRICS[key].label}</span>
          <span class="chip__value">—</span>
        </div>`,
      )
      .join("");
    hud.classList.remove("is-fresh");
    void hud.offsetWidth;
    hud.classList.add("is-fresh");
  }

  /* ---- legend ---- */
  const legend = $("#stage-legend");
  if (legend) {
    legend.innerHTML = legendHtml(data.legend, bangla);
    legend.classList.remove("is-fresh");
    void legend.offsetWidth;
    legend.classList.add("is-fresh");
  }

  /* ---- timeline ---- */
  const timeline = $("#timeline");
  if (timeline) {
    timeline.innerHTML = `
      <div class="timeline__head">
        <span class="eyebrow">${bangla ? "এই lesson-এ" : "In this lesson"}</span>
        <span class="timeline__count" id="tl-count"></span>
      </div>
      <div class="timeline__track" style="--n:${steps.length}">
        <div class="timeline__rail"><span id="tl-fill"></span></div>
        <ol class="timeline__steps">
          ${steps
            .map(
              (s, i) => `<li><button data-step="${i}" title="${esc(bnStep(i)?.title || s.title)}">
                <span class="timeline__dot chapter-dot--${chapterMeta[s.chapter]?.tone || "sand"}">${i + 1}</span>
                <span class="timeline__label">${bnStep(i)?.short || s.short}</span>
              </button></li>`,
            )
            .join("")}
        </ol>
      </div>`;
    timeline.querySelectorAll("[data-step]").forEach((btn) => {
      btn.addEventListener("click", () => paint(Number(btn.dataset.step)));
    });
    const tight = () => {
      const track = $(".timeline__steps", timeline);
      if (!track) return;
      const w = track.clientWidth / Math.max(1, track.children.length);
      timeline.classList.toggle("is-tight", w > 0 && w < 70);
    };
    tight();
    if (!timeline.dataset.bound) {
      timeline.dataset.bound = "1";
      window.addEventListener("resize", tight);
    }
    timeline.classList.remove("is-fresh");
    void timeline.offsetWidth;
    timeline.classList.add("is-fresh");
  }

  /* ---- goals ---- */
  const goals = $("#goals");
  if (goals) {
    const goalTexts = bnLesson?.goals || (data.goals || []).map((g) => g.text);
    goals.innerHTML = goalTexts.length
      ? `
      <div class="eyebrow">${bangla ? "আপনি শিখবেন" : "You’ll learn"}</div>
      <ul>${goalTexts
        .map(
          (text) =>
            `<li><span class="check">${icon("check", { size: 11, stroke: 3 })}</span>${text}</li>`,
        )
        .join("")}</ul>`
      : "";
    goals.classList.remove("is-fresh");
    void goals.offsetWidth;
    goals.classList.add("is-fresh");
  }

  /* ---- stage ---- */
  destroyWksStage();
  host = $("#stage-canvas");
  if (host) {
    host.innerHTML = "";
    stage = new Stage(host);
    const fitBtn = $("#fit");
    stage.onView = (away) => {
      if (fitBtn) fitBtn.hidden = !away;
    };
    stage.frame(scenes);
  }

  const flatIdx = flat.findIndex((l) => l.slug === lesson.slug);
  const nextLesson = flat[flatIdx + 1] || null;

  /* ---- chips ---- */
  const lastMetrics = {};
  function paintChips(metrics, animate) {
    for (const key of data.metrics || []) {
      const def = METRICS[key];
      const chip = $(`.chip[data-k="${key}"]`, hud);
      if (!chip || !def) continue;
      const valueEl = $(".chip__value", chip);
      const value = metrics ? metrics[key] : undefined;
      const before = lastMetrics[key];
      const from = def.fmt ? def.fmt(value) : value;
      chip.dataset.level = def.level ? def.level(value) : "none";
      lastMetrics[key] = value;

      const changed = before !== undefined && before !== value;
      if (changed && animate) {
        chip.classList.remove("is-changed");
        void chip.offsetWidth;
        chip.classList.add("is-changed");
      }

      const widthBefore = chip.offsetWidth;
      chip.style.width = "";
      valueEl.textContent = from;
      const widthAfter = chip.offsetWidth;
      const numeric =
        animate &&
        typeof before === "number" &&
        typeof value === "number" &&
        before !== value;

      if (!animate || (!numeric && widthBefore === widthAfter)) {
        chip.anim = null;
        continue;
      }
      if (numeric) {
        valueEl.textContent = def.fmt ? def.fmt(before) : before;
      } else if (changed) {
        valueEl.classList.remove("is-swap");
        void valueEl.offsetWidth;
        valueEl.classList.add("is-swap");
      }
      chip.style.width = `${widthBefore}px`;
      const token = (chip.anim = {});
      const start = performance.now();
      const dur = numeric ? 900 : 480;
      const tick = (now) => {
        if (chip.anim !== token) return;
        const t = Math.min(1, (now - start) / dur);
        const e = 1 - (1 - t) ** 3;
        if (numeric) {
          valueEl.textContent = def.fmt ? def.fmt(before + (value - before) * e) : before + (value - before) * e;
        }
        chip.style.width = `${widthBefore + (widthAfter - widthBefore) * e}px`;
        if (t < 1) requestAnimationFrame(tick);
        else {
          chip.style.width = "";
          valueEl.textContent = from;
        }
      };
      requestAnimationFrame(tick);
    }
  }

  /* ---- guide ---- */
  const guide = $("#guide");
  let lastChapter = null;

  const CHAPTER_LABELS_BN = {
    setup: "শুরু",
    problem: "সমস্যা",
    solution: "সমাধান",
    technique: "কৌশল",
    tradeoff: "Trade-off",
    insight: "মূল ধারণা",
    recap: "Recap",
  };
  const CALLOUT_TITLES_BN = {
    warn: "সাবধান",
    tip: "জেনে রাখুন",
    insight: "মূল ধারণা",
    next: "সামনে যা আসছে",
  };

  function paintGuide(i, dir = 0) {
    const step = steps[i];
    const bs = bnStep(i);
    const chapter = chapterMeta[step.chapter] || { label: "Step", tone: "sand" };
    const chapterLabel = bangla ? CHAPTER_LABELS_BN[step.chapter] || chapter.label : chapter.label;
    const isLast = i === steps.length - 1;
    const nextLessonTitle = nextLesson
      ? (bangla && WKS_LESSONS_BN[nextLesson.slug]) || nextLesson.title
      : null;
    const nextLabel = isLast
      ? nextLesson
        ? nextLessonTitle.length <= 15
          ? bangla
            ? `পরের: ${nextLessonTitle}`
            : `Next: ${nextLessonTitle}`
          : nextLessonTitle
        : bangla
          ? "Lesson শেষ"
          : "Finish lesson"
      : bangla
        ? `পরের: ${bnStep(i + 1)?.short || steps[i + 1].short}`
        : `Next: ${steps[i + 1].short}`;

    const callout = step.callout && CALLOUTS[step.callout.kind]
      ? `<div class="callout callout--${step.callout.kind}">
           <div class="callout__icon">${icon(CALLOUTS[step.callout.kind].icon, { size: 16, stroke: 2 })}</div>
           <div><div class="callout__title">${bangla ? CALLOUT_TITLES_BN[step.callout.kind] || CALLOUTS[step.callout.kind].title : CALLOUTS[step.callout.kind].title}</div><p>${bs?.callout || step.callout.text}</p></div>
         </div>`
      : "";

    const changeList = bs?.changes || step.changes;
    const changes = changeList?.length
      ? `<div class="changes"><div class="eyebrow">${bangla ? "কী বদলালো" : "What changed"}</div><ul>${changeList
          .map((item) => changeItem(item))
          .join("")}</ul></div>`
      : "";

    const oldContent = dir ? $(".guide__content", guide) : null;
    const oldRect =
      oldContent && {
        top: oldContent.offsetTop,
        left: oldContent.offsetLeft,
        width: oldContent.offsetWidth,
        height: oldContent.offsetHeight,
        scroll: oldContent.scrollTop,
      };
    const oldClone = oldContent && oldContent.cloneNode(true);
    guide.querySelectorAll(".guide__ghost").forEach((el) => el.remove());

    guide.innerHTML = `
      <div class="guide__meta">
        <span class="eyebrow">${bangla ? `ধাপ ${i + 1} / ${steps.length}` : `Step ${i + 1} / ${steps.length}`}</span>
        <div class="guide__meta-end"><span class="chapter chapter--${chapter.tone}">${chapterLabel}</span></div>
      </div>
      <div class="guide__content">
        <h2 class="guide__title">${bs?.title || step.title}</h2>
        <div class="guide__body">${guideBody(bs ? { body: bs.body } : step)}</div>
        ${callout}
        ${changes}
      </div>
      <div class="guide__nav">
        <button class="btn-ghost" id="back" ${i === 0 ? "disabled" : ""}>${icon("arrowLeft", { size: 15, stroke: 2.2 })}${bangla ? "পিছনে" : "Back"}</button>
        <button class="btn-pop btn-next${nextLabel.length > 21 ? " is-long" : ""}" id="next"><span class="btn-next__label">${nextLabel}</span>${icon(isLast && !nextLesson ? "check" : "arrowRight", { size: 15, stroke: 2.2 })}</button>
      </div>
      <div class="guide__hint">${icon("keyboard", { size: 14, stroke: 1.8 })}<span><kbd>←</kbd> <kbd>→</kbd> ${bangla ? "ধাপ" : "step"} · <kbd>R</kbd> ${bangla ? "আবার চালাও" : "replay"} · <kbd>Space</kbd> ${bangla ? "থামাও" : "pause"}</span></div>`;

    const content = $(".guide__content", guide);
    content.style.setProperty("--slide", `${dir * 36}px`);
    content.classList.remove("is-in");
    void content.offsetWidth;
    content.classList.add("is-in");

    const chip = $(".guide__meta .chapter", guide);
    if (dir && lastChapter !== step.chapter) {
      chip?.style.setProperty("--slide", `${dir * 14}px`);
      chip?.classList.add("is-in");
    }
    lastChapter = step.chapter;

    if (oldClone && oldRect) {
      oldClone.className = "guide__content guide__ghost";
      oldClone.style.cssText = `top:${oldRect.top}px;left:${oldRect.left}px;width:${oldRect.width}px;height:${oldRect.height}px;--slide:${-dir * 36}px`;
      guide.appendChild(oldClone);
      oldClone.scrollTop = oldRect.scroll;
      setTimeout(() => oldClone.remove(), 200);
    }

    $("#back", guide).onclick = () => {
      if (i > 0) paint(i - 1);
    };
    $("#next", guide).onclick = () => {
      if (i < steps.length - 1) paint(i + 1);
      else if (nextLesson) {
        opts.markDone?.(lesson.slug);
        window.location.hash = lessonHref(course, nextLesson.slug);
      } else {
        opts.markDone?.(lesson.slug);
      }
    };

    const fsCount = $("#fs-count");
    const fsTitle = $("#fs-title");
    if (fsCount) fsCount.textContent = bangla ? `ধাপ ${i + 1} / ${steps.length}` : `Step ${i + 1} of ${steps.length}`;
    if (fsTitle) fsTitle.textContent = bs?.title || step.title;
    const fsNextLabel = $("#fs-next .btn-next__label");
    if (fsNextLabel) fsNextLabel.textContent = bangla ? "পরের" : "Next";
    const fsBack = $("#fs-back");
    if (fsBack) fsBack.disabled = i === 0;
  }

  /* ---- paint a step ---- */
  function paint(i, { animate = true } = {}) {
    const step = steps[i];
    if (!step) return;
    const prev = paint.index;
    paint.index = i;
    const rtl = document.documentElement.dir === "rtl" ? -1 : 1;
    const dir = prev === undefined ? 0 : Math.sign(i - prev) * rtl;

    if (stage && step.scene) stage.goTo(step.scene);

    // WKS steps only carry the metrics that changed; the rest keep their
    // last value (fold steps 0..i, latest wins).
    const mergedMetrics = {};
    for (let k = 0; k <= i; k++) Object.assign(mergedMetrics, steps[k].metrics || {});
    paintChips(mergedMetrics, animate && prev !== undefined);
    paintGuide(i, dir);

    syncUrlStep(i);

    const items = timeline?.querySelectorAll(".timeline__steps li") || [];
    items.forEach((li, k) => {
      li.classList.toggle("is-current", k === i);
      li.classList.toggle("is-done", k < i);
    });
    const fill = document.getElementById("tl-fill");
    if (fill) fill.style.width = steps.length > 1 ? `${(i / (steps.length - 1)) * 100}%` : "0%";
    const count = document.getElementById("tl-count");
    if (count) count.textContent = bangla ? `ধাপ ${i + 1} / ${steps.length}` : `Step ${i + 1} of ${steps.length}`;

    goals?.querySelectorAll("li").forEach((li, k) => {
      const hit = i >= (data.goals?.[k]?.step ?? Infinity);
      li.classList.toggle("is-hit", hit);
      $(".check", li)?.classList.toggle("is-on", hit);
    });

    document.title = `${title} · Cryptography & Digital Security`;

    if (i === steps.length - 1) opts.markDone?.(lesson.slug);
  }

  /* ---- tools ---- */
  const replay = $("#replay");
  if (replay) {
    const label = replay.querySelector("span");
    if (label) label.textContent = bangla ? "আবার চালাও" : "Replay";
    replay.title = bangla ? "এই ধাপটা আবার চালাও (R)" : "Replay this step (R)";
    replay.onclick = () => {
      const step = steps[paint.index ?? 0];
      if (!stage || !step?.scene) return;
      stage.goTo(step.scene);
    };
  }

  const pause = $("#pause");
  if (pause) {
    const paintPause = () => {
      pause.innerHTML = stage?.paused
        ? `${icon("play", { size: 15, stroke: 2 })}<span>${bangla ? "চালাও" : "Play"}</span>`
        : `${icon("pause", { size: 15, stroke: 2 })}<span>${bangla ? "থামাও" : "Pause"}</span>`;
      pause.title = stage?.paused
        ? bangla
          ? "Traffic চালাও (Space)"
          : "Play traffic (Space)"
        : bangla
          ? "Traffic থামাও (Space)"
          : "Pause traffic (Space)";
      pause.classList.toggle("is-on", !!stage?.paused);
    };
    paintPause();
    pause.onclick = () => {
      if (!stage) return;
      stage.paused = !stage.paused;
      paintPause();
    };
  }

  const fit = $("#fit");
  if (fit) {
    fit.onclick = () => stage?.fit?.();
  }

  const expand = $("#expand");
  if (expand) {
    expand.onclick = () => {
      const stageEl = $("#stage");
      if (!stageEl) return;
      const on = !stageEl.classList.contains("is-full");
      stageEl.classList.toggle("is-full", on);
      document.documentElement.classList.toggle("has-full", on);
      expand.innerHTML = icon(on ? "collapse" : "expand", { size: 15, stroke: 2 });
      expand.title = on ? "Exit full screen" : "Full screen";
      stage?.refit?.();
    };
  }

  const fsBack = $("#fs-back");
  if (fsBack) fsBack.onclick = () => $("#back", guide)?.click();
  const fsNext = $("#fs-next");
  if (fsNext) fsNext.onclick = () => $("#next", guide)?.click();

  const startStep = Math.min(
    steps.length - 1,
    Number.isFinite(opts.step) && opts.step > 0 ? opts.step : stepFromHash(),
  );
  paint(startStep, { animate: false });
  return true;
}
