/* ==========================================================================
   System Design — lesson sheet
   --------------------------------------------------------------------------
   Recreates the reference lesson page (head, HUD chips, stage, legend,
   timeline, guide, goals) and drives the original isometric stage engine so
   every figure and animation is the real thing.

   The visual design comes from styles/sd.css, which is the reference
   stylesheet scoped to #view-lesson.
   ========================================================================== */

import { Stage, lessons, chapterMeta } from "./engine.js";
import { icon, LEGEND, METRICS, CALLOUTS, LEVELS } from "./meta.js";
import { SD_BN } from "./bn.js";
import { SD_BN_FIXED_LESSONS, SD_BN_FIXED_TEXT, SD_BN_FIXED_UI } from "./bn-fixed.js";
import { EASY_BN_SUMMARIES, EASY_BN_TITLES } from "./easy-bn.js";
import { CHAPTERS_BN, LESSONS_BN } from "../content-bn.js";
import { courseRouteSegment, lessonHref } from "../courses.js";

const $ = (sel, root = document) => root.querySelector(sel);

/** One stage instance at a time — the engine runs its own rAF loop. */
let stage = null;
let host = null;

/** Where the current lesson lives, so the step can be written to the URL. */
let urlSync = null;

export function destroyStage() {
  if (stage) {
    stage.destroy();
    stage = null;
  }
  host = null;
}

/** Re-measure the stage after the sheet or viewport changes size. */
export function refitStage() {
  stage?.refit?.();
}

/**
 * The reference site keeps the step in the URL — `#/sharding/1` — so every
 * step of every lesson is linkable. This clone uses a course prefix, so the
 * step lands as `#/lesson/system-design/sharding/1`.
 */
export function stepFromHash(hash = window.location.hash) {
  const m = /#\/lesson\/[^/]+\/[^/]+\/(\d+)/.exec(hash);
  return m ? Math.max(0, Number(m[1]) - 1) : 0;
}

/** Write the current step back into the URL without adding a history entry. */
function syncUrlStep(i) {
  if (!urlSync) return;
  const want = `#/lesson/${courseRouteSegment(urlSync.courseId)}/${urlSync.slug}/${i + 1}`;
  if (window.location.hash === want) return;
  history.replaceState(null, "", want);
}

const esc = (s) => String(s).replace(/"/g, "&quot;");
const isBlock = (html) => /^<(p|ul|ol|table|div|figure|pre|h\d)\b/i.test(html);
const localizePeople = (value) =>
  String(value)
    .replace(/\bAlice's\b/g, "আরিফের")
    .replace(/\bAlice\b/g, "আরিফ")
    .replace(/\bEve\b/g, "ইভা")
    .replace(/\bBob\b/g, "বাবু");

/* Keep the words developers actually use in English. The surrounding Bengali
   prose explains the idea; these terms stay searchable and familiar in code. */
const preserveTechnicalTerms = (value) =>
  String(value)
    .replace(/রিকোয়েস্ট|রিকোয়েস্ট|অনুরোধ/g, "request")
    .replace(/ডেভেলপার/g, "developer")
    .replace(/সার্ভার/g, "server")
    .replace(/ডেটাবেস|ডাটাবেস/g, "database")
    .replace(/সার্ভিস/g, "service")
    .replace(/ব্রাউজার/g, "browser")
    .replace(/লোড ব্যালান্সার/g, "load balancer")
    .replace(/ক্যাশিং|ক্যাশ/g, "cache")
    .replace(/শার্ডিং|শার্ড/g, "sharding")
    .replace(/কিউ/g, "queue")
    .replace(/রেপ্লিকা/g, "replica")
    .replace(/কনসেনসাস/g, "consensus")
    .replace(/লেটেন্সি/g, "latency")
    .replace(/থ্রুপুট/g, "throughput")
    .replace(/ডেভেলপমেন্ট/g, "development")
    .replace(/ডিপ্লয়মেন্ট|ডিপ্লয়মেন্ট/g, "deployment")
    .replace(/স্কেলিং/g, "scaling")
    .replace(/স্টোরেজ/g, "storage")
    .replace(/রেপ্লিকেশন/g, "replication")
    .replace(/পার্টিশনিং/g, "partitioning")
    .replace(/নেটওয়ার্ক|নেটওয়ার্ক/g, "network")
    .replace(/কোয়েরি|কুয়েরি|কুয়েরি/g, "query")
    .replace(/রিড/g, "read")
    .replace(/রাইট/g, "write")
    .replace(/ইউজার|ব্যবহারকারী/g, "user");

function guideBody(step) {
  return (step.body || [])
    .map((chunk) => {
      const copy = preserveTechnicalTerms(localizePeople(chunk));
      return isBlock(copy) ? copy : `<p>${copy}</p>`;
    })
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

function legendHtml(keys, tr = (s) => s) {
  return (keys || [])
    .map((entry) => {
      const [key, label] = Array.isArray(entry) ? entry : [entry, null];
      const def = LEGEND[key];
      if (!def) return "";
      const text = tr(label ?? def[1]);
      return `<span>${def[0]}${text}</span>`;
    })
    .join("");
}

function chipValue(def, value, data) {
  if (typeof value === "string" && typeof data.t === "function") {
    return data.t(value);
  }
  return def.fmt ? def.fmt(value) : value;
}

/* ------------------------------------------------------------------ */
/* Rendering                                                           */
/* ------------------------------------------------------------------ */

export function renderSdLesson(course, lesson, opts = {}) {
  const data = lessons[lesson.slug];
  if (!data) return false;

  urlSync = { courseId: course.id, slug: lesson.slug };

  /* Bangla copy is machine-translated from the same lesson data, with
     hand-fixed lessons/text/ui from bn-fixed.js taking precedence. Scene
     labels stay in English so the technical vocabulary remains searchable. */
  const bangla = opts.lang === "bn";
  const bnRaw = bangla ? SD_BN.lessons[lesson.slug] : null;
  const bn = bnRaw
    ? { ...bnRaw, ...(SD_BN_FIXED_LESSONS[lesson.slug] || {}) }
    : bnRaw;
  const ui = { ...SD_BN.ui, ...SD_BN_FIXED_UI };
  const copy = (value) => (bangla ? preserveTechnicalTerms(localizePeople(value)) : value);
  const tr = (s) => copy(bangla ? SD_BN_FIXED_TEXT[s] || SD_BN.text[s] || s : s);
  const title = copy(
    (bangla && EASY_BN_TITLES[lesson.slug]) ||
      (bangla && LESSONS_BN[lesson.slug]) ||
      data.title
  );
  const summary = copy(
    bangla ? EASY_BN_SUMMARIES[lesson.slug] || (bn && bn.summary) || data.summary : data.summary,
  );

  const moduleIdx = course.chapters.findIndex((ch) =>
    ch.lessons.some((l) => l.slug === lesson.slug),
  );
  const mod = course.chapters[moduleIdx];
  const flat = course.chapters.flatMap((ch) => ch.lessons);
  const lessonNo = flat.findIndex((l) => l.slug === lesson.slug) + 1;
  const modLessons = mod ? mod.lessons : [];
  const modNo = modLessons.findIndex((l) => l.slug === lesson.slug) + 1;

  const steps = data.steps;
  const scenes = steps.map((s) => s.scene);

  /* ---- head ---- */
  const head = $("#lesson-head");
  const modTitle = copy(mod ? (bangla && CHAPTERS_BN[mod.id]) || mod.title : course.title);
  const modLabel = mod && mod.num ? `${mod.num}. ${modTitle}` : modTitle;
  const crumbTeacher = bangla
    ? `${modLabel} <span>/</span> ${ui.lesson} ${modNo} / ${modLessons.length}`
    : `${modLabel} <span>/</span> Lesson ${modNo} of ${modLessons.length}`;
  if (head) {
    head.innerHTML = `
      <div class="crumb">${crumbTeacher}</div>
      <div class="lesson-head__row">
        <h1 class="title">${title}</h1>
        <div class="tags">
          <span class="tag tag--sand">${icon("clock", { size: 13, stroke: 2 })}${data.minutes} ${bangla ? ui.min : "min"}</span>
          <span class="tag tag--mint">${icon("signal", { size: 13, stroke: 2 })}${tr(LEVELS[data.level] || data.level)}</span>
          <span class="tag tag--violet">${icon("listOrdered", { size: 13, stroke: 2 })}${steps.length} ${bangla ? ui.steps : "steps"}</span>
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
      .map(
        (key) => `<div class="chip" data-k="${key}" data-level="none">
          <span class="chip__label">${icon(METRICS[key].icon, { size: 12, stroke: 2 })}${tr(METRICS[key].label)}</span>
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
    legend.innerHTML = legendHtml(data.legend, tr);
    legend.classList.remove("is-fresh");
    void legend.offsetWidth;
    legend.classList.add("is-fresh");
  }
  /* ---- timeline ---- */
  const timeline = $("#timeline");
  if (timeline) {
    timeline.innerHTML = `
      <div class="timeline__head">
        <span class="eyebrow">${bangla ? ui.inThisLesson : "In this lesson"}</span>
        <span class="timeline__count" id="tl-count"></span>
      </div>
      <div class="timeline__track" style="--n:${steps.length}">
        <div class="timeline__rail"><span id="tl-fill"></span></div>
        <ol class="timeline__steps">
          ${steps
            .map(
              (s, i) => `<li><button data-step="${i}" title="${esc(bangla && bn ? bn.steps[i].title : s.title)}">
                <span class="timeline__dot chapter-dot--${chapterMeta[s.chapter]?.tone || "sand"}">${i + 1}</span>
                <span class="timeline__label">${copy(bangla && bn ? bn.steps[i].short : s.short)}</span>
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
    goals.innerHTML = `
      <div class="eyebrow">${bangla ? ui.youllLearn : "You’ll learn"}</div>
      <ul>${(data.goals || [])
        .map(
          (g, gi) =>
            `<li><span class="check">${icon("check", { size: 11, stroke: 3 })}</span>${copy(bangla && bn ? bn.goals[gi] : g.text)}</li>`,
        )
        .join("")}</ul>`;
    goals.classList.remove("is-fresh");
    void goals.offsetWidth;
    goals.classList.add("is-fresh");
  }

  /* ---- stage ---- */
  destroyStage();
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

  const prevLesson =
    flat[flat.findIndex((l) => l.slug === lesson.slug) - 1] || null;
  const nextLesson =
    flat[flat.findIndex((l) => l.slug === lesson.slug) + 1] || null;

  /* ---- chips ---- */
  const lastMetrics = {};
  function paintChips(metrics, animate) {
    for (const key of data.metrics || []) {
      const def = METRICS[key];
      const chip = $(`.chip[data-k="${key}"]`, hud);
      if (!chip) continue;
      const valueEl = $(".chip__value", chip);
      const value = metrics ? metrics[key] : undefined;
      const before = lastMetrics[key];
      const from = typeof value === "string"
        ? tr(value)
        : def.fmt
          ? def.fmt(value)
          : value;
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
        valueEl.textContent = chipValue(def, before, data);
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
          valueEl.textContent = chipValue(def, before + (value - before) * e, data);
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

  function paintGuide(i, dir = 0) {
    const step = steps[i];
    const bs = bangla && bn ? bn.steps[i] : null;
    const chapter = chapterMeta[step.chapter] || { label: "Step", tone: "sand" };
    const isLast = i === steps.length - 1;
    const nextTitle = nextLesson
      ? copy(
          (bangla && EASY_BN_TITLES[nextLesson.slug]) ||
            (bangla && LESSONS_BN[nextLesson.slug]) ||
            nextLesson.title
        )
      : null;
    const nextLabel = isLast
      ? nextLesson
        ? nextTitle.length <= 15
          ? `${ui.next}: ${nextTitle}`
          : nextTitle
        : bangla
          ? ui.finish
          : "Finish lesson"
      : bangla
        ? `${ui.next}: ${(bn ? bn.steps[i + 1].short : steps[i + 1].short)}`
        : `Next: ${steps[i + 1].short}`;

    const callout = step.callout
      ? `<div class="callout callout--${step.callout.kind}">
           <div class="callout__icon">${icon(CALLOUTS[step.callout.kind].icon, { size: 16, stroke: 2 })}</div>
           <div><div class="callout__title">${tr(CALLOUTS[step.callout.kind].title)}</div><p>${copy(bs ? bs.callout : step.callout.text)}</p></div>
         </div>`
      : "";

    const changeList = bs ? bs.changes : step.changes;
    const changes = changeList?.length
      ? `<div class="changes"><div class="eyebrow">${bangla ? ui.whatChanged : "What changed"}</div><ul>${changeList
          .map((item) => changeItem(copy(item)))
          .join("")}</ul></div>`
      : "";

    /* The outgoing card is cloned and animated away, like the reference. */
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
        <span class="eyebrow">${bangla ? ui.stepOf.replace("{i}", i + 1).replace("{n}", steps.length) : `Step ${i + 1} / ${steps.length}`}</span>
        <div class="guide__meta-end"><span class="chapter chapter--${chapter.tone}">${tr(chapter.label)}</span></div>
      </div>
      <div class="guide__content">
        <h2 class="guide__title">${copy(bs ? bs.title : step.title)}</h2>
        <div class="guide__body">${guideBody(bs || step)}</div>
        ${callout}
        ${changes}
      </div>
      <div class="guide__nav">
        <button class="btn-ghost" id="back" ${i === 0 ? "disabled" : ""}>${icon("arrowLeft", { size: 15, stroke: 2.2 })}${bangla ? ui.back : "Back"}</button>
        <button class="btn-pop btn-next${nextLabel.length > 21 ? " is-long" : ""}" id="next"><span class="btn-next__label">${nextLabel}</span>${icon(isLast && !nextLesson ? "check" : "arrowRight", { size: 15, stroke: 2.2 })}</button>
      </div>
      <div class="guide__hint">${icon("keyboard", { size: 14, stroke: 1.8 })}<span>${
        bangla
          ? `<kbd>←</kbd> <kbd>→</kbd> ${ui.step} · <kbd>R</kbd> ${ui.replay} · <kbd>Space</kbd> ${ui.pause}`
          : `<kbd>←</kbd> <kbd>→</kbd> step · <kbd>R</kbd> replay · <kbd>Space</kbd> pause`
      }</span></div>`;

    const content = $(".guide__content", guide);
    content.style.setProperty("--slide", `${dir * 36}px`);
    content.classList.remove("is-in");
    void content.offsetWidth;
    content.classList.add("is-in");

    /* The chapter chip only slides in when the chapter actually changes. */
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
    if (fsCount) fsCount.textContent = bangla ? ui.stepOf.replace("{i}", i + 1).replace("{n}", steps.length) : `Step ${i + 1} of ${steps.length}`;
    if (fsTitle) fsTitle.textContent = copy(bs ? bs.title : step.title);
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

    if (stage) stage.goTo(step.scene);

    paintChips(step.metrics, animate && prev !== undefined);
    paintGuide(i, dir);

    syncUrlStep(i);

    /* timeline state */
    const items = timeline?.querySelectorAll(".timeline__steps li") || [];
    items.forEach((li, k) => {
      li.classList.toggle("is-current", k === i);
      li.classList.toggle("is-done", k < i);
    });
    const fill = document.getElementById("tl-fill");
    if (fill) fill.style.width = steps.length > 1 ? `${(i / (steps.length - 1)) * 100}%` : "0%";
    const count = document.getElementById("tl-count");
    if (count) count.textContent = bangla ? ui.stepOf.replace("{i}", i + 1).replace("{n}", steps.length) : `Step ${i + 1} of ${steps.length}`;

    /* goals state */
    goals?.querySelectorAll("li").forEach((li, k) => {
      const hit = i >= (data.goals[k]?.step ?? 0);
      li.classList.toggle("is-hit", hit);
      $(".check", li)?.classList.toggle("is-on", hit);
    });

    document.title = `${title} · System Design`;

    if (i === steps.length - 1) opts.markDone?.(lesson.slug);
  }

  /* ---- tools ---- */
  const replay = $("#replay");
  if (replay) {
    const label = replay.querySelector("span");
    if (label) label.textContent = bangla ? ui.replay : "Replay";
    replay.title = bangla ? `${ui.replay} (R)` : "Replay this step (R)";
    replay.onclick = () => {
      const step = steps[paint.index ?? 0];
      if (!stage || !step) return;
      stage.goTo(step.scene);
    };
  }

  const pause = $("#pause");
  if (pause) {
    const paintPause = () => {
      pause.innerHTML = stage?.paused
        ? `${icon("play", { size: 15, stroke: 2 })}<span>${bangla ? ui.resume : "Play"}</span>`
        : `${icon("pause", { size: 15, stroke: 2 })}<span>${bangla ? ui.pause : "Pause"}</span>`;
      pause.title = stage?.paused
        ? bangla
          ? `${ui.resume} (Space)`
          : "Play traffic (Space)"
        : bangla
          ? `${ui.pause} (Space)`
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
    if (stage) fit.hidden = true;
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

  /* Open on the step the URL asks for, if any. */
  const startStep = Math.min(
    steps.length - 1,
    Number.isFinite(opts.step) && opts.step > 0 ? opts.step : stepFromHash(),
  );
  paint(startStep, { animate: false });
  return true;
}
