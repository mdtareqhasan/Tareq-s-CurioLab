/* Browser test — drives the real UI in Chromium. Run: node tests/browser.mjs */

import { chromium } from "playwright";
import { LANGS } from "../src/i18n.js";

const BASE = process.env.BASE || "http://localhost:8777";
const langCount = LANGS.length;

let pass = 0;
let fail = 0;
const failures = [];

function check(name, cond, detail = "") {
  if (cond) pass += 1;
  else {
    fail += 1;
    failures.push(`${name}${detail ? ` — ${detail}` : ""}`);
  }
}

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 960 } });

const consoleErrors = [];
page.on("console", (m) => {
  if (m.type() === "error") consoleErrors.push(m.text());
});
page.on("pageerror", (e) => consoleErrors.push(`pageerror: ${e.message}`));

/* ---------------------------------------------------------------- home */
await page.goto(BASE, { waitUntil: "networkidle" });

check("title set", (await page.title()).includes("CurioLab"));
check("hero heading rendered", (await page.locator("#hero-title").innerText()).length > 10);
check("2 topic picks", (await page.locator(".pick").count()) === 2);
check("2 course cards", (await page.locator("#course-grid .course").count()) === 2);
check("hero stats rendered", (await page.locator("#hero-stats .stat").count()) === 3);
check("chat fab visible", await page.locator("#chat-fab").isVisible());
check("top nav has 4 tabs", (await page.locator("#top-nav .nav__item").count()) === 4);
check("learn tab is active on home", await page.locator('#top-nav [data-nav="learn"]').evaluate((el) => el.classList.contains("is-active")));

/* the course cards carry isometric illustrations, not flat icons */
check("course cards have artwork", (await page.locator("#course-grid .course-art").count()) === 2);
check("course artwork is drawn in 3d", (await page.locator("#course-grid .course-art .face-top").count()) >= 4);
check("course artwork has depth", (await page.locator("#course-grid .course-art .face-left").count()) >= 4);
check("course artwork is shaded", (await page.locator("#course-grid .course-art .face-right").count()) >= 4);

/* every course illustration must fit inside its own viewBox */
const artOverflow = await page.evaluate(() => {
  const bad = [];
  for (const svg of document.querySelectorAll("#course-grid .course-art")) {
    const vb = svg.viewBox.baseVal;
    let b = null;
    for (const el of svg.querySelectorAll("path,circle,ellipse")) {
      // Flow dots ride `offset-path`, so their own geometry says nothing
      // about where they are drawn.
      if (el.classList.contains("flow-dot")) continue;
      const bb = el.getBBox();
      if (!bb.width && !bb.height) continue;
      b = b
        ? {
            x: Math.min(b.x, bb.x), y: Math.min(b.y, bb.y),
            w: Math.max(b.x + b.w, bb.x + bb.width) - Math.min(b.x, bb.x),
            h: Math.max(b.y + b.h, bb.y + bb.height) - Math.min(b.y, bb.y),
          }
        : { x: bb.x, y: bb.y, w: bb.width, h: bb.height };
    }
    if (!b) continue;
    if (b.x < -1 || b.y < -1 || b.x + b.w > vb.width + 1 || b.y + b.h > vb.height + 1) {
      bad.push(`${Math.round(b.x)},${Math.round(b.y)} ${Math.round(b.w)}x${Math.round(b.h)}`);
    }
  }
  return bad;
});
check("course artwork fits its viewBox", artOverflow.length === 0, artOverflow.join(" | "));

/* ---------------------------------------------------------------- picker */
await page.locator(".pick").first().click();
await page.waitForTimeout(500);
check("pick navigates to a lesson", page.url().includes("#/lesson/"), page.url());
check("lesson view active", await page.locator("#view-lesson").isVisible());
check("diagram svg present", (await page.locator("#stage-canvas svg").count()) === 1);

/* ---------------------------------------------------------------- lesson chrome */
check("lesson title rendered", (await page.locator("#lesson-head .title").innerText()).length > 3);
check("crumbs rendered", (await page.locator("#lesson-head .crumb, #lesson-head .crumbs").first().innerText()).length > 8);
check("hud chips rendered", (await page.locator("#stage-hud .chip, #stage-hud .hud-chip").count()) >= 2);
check("hud chip has label + value", (await page.locator("#stage-hud .chip, #stage-hud .hud-chip").first().innerText()).split("\n").length >= 2);
check("timeline dots rendered", (await page.locator(".timeline__dot").count()) >= 3);
check("timeline rail present", (await page.locator(".timeline__rail").count()) === 1);
check("guide title rendered", (await page.locator(".guide__title").innerText()).length > 3);
check("guide body rendered", (await page.locator(".guide__body").innerText()).length > 30);
check("key idea callout present", (await page.locator(".callout--insight").count()) === 1);
check("goals list rendered", (await page.locator("#goals li").count()) >= 3);
check("back/next buttons present", (await page.locator("#back").count()) === 1 && (await page.locator("#next").count()) === 1);
check("legend rendered", (await page.locator("#stage-legend").innerText()).length > 4);
check("sidebar modules rendered", (await page.locator("#course-nav .mod").count()) >= 3);
check("sidebar module counts", (await page.locator("#course-nav .mod__count").count()) >= 3);
check("sidebar progress panel", (await page.locator("#progress-panel .bar").count()) === 1);
check("lesson step counter", (await page.locator("#tl-count").innerText()).match(/\d/).length > 0);

/* the stage must actually have height — a collapsed canvas hides every diagram */
const stageBox = await page.locator("#stage-canvas").boundingBox();
check("stage canvas has height", stageBox && stageBox.height > 200, `h=${stageBox?.height}`);
check("stage canvas has width", stageBox && stageBox.width > 300, `w=${stageBox?.width}`);

/* ---------------------------------------------------------------- stepping */
const before = await page.locator(".guide__title").innerText();
await page.locator("#next").click();
await page.waitForTimeout(450);
const after = await page.locator(".guide__title").innerText();
check("next advances the step", before !== after, `${before} -> ${after}`);
check("counter updated", (await page.locator("#tl-count").innerText()).match(/\d/).length > 0);
check("current timeline dot marked", (await page.locator(".timeline__steps li.is-current").count()) === 1);

await page.locator("#back").click();
await page.waitForTimeout(450);
check("back goes back", (await page.locator(".guide__title").innerText()) === before);

/* keyboard nav */
await page.keyboard.press("ArrowRight");
await page.waitForTimeout(400);
check("arrow key advances", (await page.locator(".guide__title").innerText()) !== before);

/* replay + pause */
await page.locator("#replay").click();
await page.waitForTimeout(350);
check("replay keeps the diagram", (await page.locator("#stage-canvas svg").count()) === 1);
await page.locator("#pause").click();
await page.waitForTimeout(200);
check("pause sets is-paused", await page.evaluate(() => document.body.classList.contains("is-paused") || document.querySelector("#pause")?.classList.contains("is-on")));
await page.locator("#pause").click();
await page.waitForTimeout(200);
check("pause toggles back", await page.evaluate(() => !document.body.classList.contains("is-paused") && !document.querySelector("#pause")?.classList.contains("is-on")));

/* clicking a timeline dot jumps to that step */
await page.locator(".timeline__steps button").nth(2).click();
await page.waitForTimeout(400);
check("timeline click jumps to step", (await page.locator(".guide__meta .eyebrow").innerText()).includes("3"));

/* ---------------------------------------------------------------- course */
await page.goto(`${BASE}/#/course/system-design`, { waitUntil: "networkidle" });
await page.waitForTimeout(400);
check("course view active", await page.locator("#view-course").isVisible());
check("course heading correct", (await page.locator("#course-head h1").innerText()) === "System Design");
check("chapters rendered", (await page.locator("#view-course .chapter").count()) === 9);
check("lesson links rendered", (await page.locator("#view-course .lesson-link").count()) === 40);

await page.locator(".lesson-link").nth(3).click();
await page.waitForTimeout(500);
check("lesson link navigates", page.url().includes("#/lesson/System%20Design/"), page.url());

/* ---------------------------------------------------------------- all courses */
for (const [slug, lessons, chapters] of [
  ["system-design", 40, 9],
  ["well-kept-secrets", 80, 14],
]) {
  await page.goto(`${BASE}/#/course/${slug}`, { waitUntil: "networkidle" });
  await page.waitForTimeout(300);
  const n = await page.locator("#view-course .lesson-link").count();
  const c = await page.locator("#view-course .chapter").count();
  check(`${slug}: ${lessons} lessons`, n === lessons, `got ${n}`);
  check(`${slug}: ${chapters} chapters`, c === chapters, `got ${c}`);
}

/* ---------------------------------------------------------------- nav tabs */
await page.goto(BASE, { waitUntil: "networkidle" });
await page.locator('#top-nav [data-nav="practice"]').click();
await page.waitForTimeout(400);
check("practice tab routes", page.url().includes("#/practice"), page.url());
check("practice view active", await page.locator("#view-practice").isVisible());
check(
  "practice heading",
  (await page.locator("#view-practice .pg__title").innerText()) === "Put it to work",
);
check("23 practice cards", (await page.locator("#view-practice .pr-card").count()) === 23);
check("4 practice groups", (await page.locator("#view-practice .pg-sec").count()) === 4);
check(
  "practice card links to its exercise",
  (await page.locator("#view-practice .pr-card").first().getAttribute("href")) ===
    "#/practice/db-melting",
);
check("hub hides the course sidebar", !(await page.locator("#sidebar").isVisible()));
check("practice tab is active", await page.locator('#top-nav [data-nav="practice"]').evaluate((el) => el.classList.contains("is-active")));

/* a practice card opens its exercise page */
await page.locator("#view-practice .pr-card").first().click();
await page.waitForTimeout(500);
check("practice card opens the exercise", page.url().includes("#/practice/db-melting"), page.url());
check("practice exercise renders", await page.locator("#view-practice").isVisible());
/* leaving the hub for a lesson restores the sidebar */
await page.goto(`${BASE}/#/lesson/system-design/caching`, { waitUntil: "networkidle" });
await page.waitForTimeout(400);
check("lesson restores the sidebar", await page.locator("#sidebar").isVisible());

await page.goto(`${BASE}/#/blueprints`, { waitUntil: "networkidle" });
await page.waitForTimeout(400);
check("blueprints view active", await page.locator("#view-blueprints").isVisible());
check(
  "blueprints heading",
  (await page.locator("#view-blueprints .pg__title").innerText()) ===
    "Whole systems, at every size",
);
check("6 blueprint cards", (await page.locator("#view-blueprints .bp-tile").count()) === 6);
check(
  "blueprint card links to its blueprint",
  (await page.locator("#view-blueprints .bp-tile").first().getAttribute("href")) ===
    "#/blueprints/saas",
);

await page.goto(`${BASE}/#/cheatsheets`, { waitUntil: "networkidle" });
await page.waitForTimeout(400);
check("cheatsheets view active", await page.locator("#view-cheatsheets").isVisible());
check(
  "cheatsheets heading",
  (await page.locator("#view-cheatsheets .pg__title").innerText()) === "The course on a page",
);
check("2 cheatsheet groups", (await page.locator("#view-cheatsheets .cs-group").count()) === 2);
check("13 cheatsheet tiles", (await page.locator("#view-cheatsheets .cs-tile").count()) === 13);
check(
  "module tile links to its cheatsheet",
  (await page.locator("#view-cheatsheets .cs-tile").first().getAttribute("href")) ===
    "#/cheatsheets/foundations",
);

await page.locator('#top-nav [data-nav="learn"]').click();
await page.waitForTimeout(400);
check("learn tab returns home", await page.locator("#view-home").isVisible());

/* ---------------------------------------------------------------- search */
await page.keyboard.press("Control+k");
await page.waitForTimeout(300);
check("ctrl+k opens search", await page.locator("#search-overlay").isVisible());
await page.locator("#search-input").fill("caching");
await page.waitForTimeout(300);
check("search finds results", (await page.locator(".sx__item").count()) > 0);
await page.keyboard.press("Enter");
await page.waitForTimeout(500);
check("search enter navigates", page.url().includes("#/lesson/"), page.url());
check("search closed after enter", !(await page.locator("#search-overlay").isVisible()));

/* ---------------------------------------------------------------- every lesson renders */
await page.goto(`${BASE}/#/course/system-design`, { waitUntil: "networkidle" });
await page.waitForTimeout(300);
const slugs = await page.locator(".lesson-link").evaluateAll((els) =>
  els.map((e) => e.getAttribute("href")),
);
const renderFailures = [];
for (const href of slugs) {
  await page.goto(`${BASE}/${href}`, { waitUntil: "domcontentloaded" });
  await page.waitForTimeout(140);
  const svg = await page.locator("#stage-canvas svg").count();
  const txt = (await page.locator(".guide__title").innerText().catch(() => "")).trim();
  const guideTxt = (await page.locator(".guide__body").innerText().catch(() => "")).trim();
  if (svg !== 1 || txt.length < 2 || guideTxt.length < 20) renderFailures.push(href);
}
check("all 40 system-design lessons render a diagram + text", renderFailures.length === 0, renderFailures.join(", "));

/* every lesson in every course */
const allFailures = [];
for (const [slug, expected] of [
  ["well-kept-secrets", 80],
]) {
  await page.goto(`${BASE}/#/course/${slug}`, { waitUntil: "networkidle" });
  await page.waitForTimeout(250);
  const links = await page.locator(".lesson-link").evaluateAll((els) =>
    els.map((e) => e.getAttribute("href")),
  );
  check(`${slug} has ${expected} links`, links.length === expected, `got ${links.length}`);
  for (const href of links) {
    await page.goto(`${BASE}/${href}`, { waitUntil: "domcontentloaded" });
    await page.waitForTimeout(120);
    const svg = await page.locator("#stage-canvas svg").count();
    const guideTxt = (await page.locator(".guide__body").innerText().catch(() => "")).trim();
    if (svg !== 1 || guideTxt.length < 20) allFailures.push(href);
  }
}
check("all 80 lessons in the other course render a diagram + text", allFailures.length === 0, allFailures.slice(0, 6).join(", "));

/* ---------------------------------------------------------------- svg overflow audit */
await page.goto(`${BASE}/#/`, { waitUntil: "networkidle" });
await page.waitForTimeout(400);
const overflow = await page.evaluate(() => {
  const svg = document.querySelector("svg.diagram");
  if (!svg) return { error: "no svg" };
  const box = svg.getBBox();
  const vb = svg.viewBox.baseVal;
  return {
    x: Math.round(box.x),
    y: Math.round(box.y),
    w: Math.round(box.width),
    h: Math.round(box.height),
    vbW: vb.width,
    vbH: vb.height,
  };
});
check("svg has a bbox", !overflow.error, JSON.stringify(overflow));
check(
  "svg content stays inside the viewBox",
  overflow.x >= -4 && overflow.y >= -4 &&
    overflow.x + overflow.w <= overflow.vbW + 4 &&
    overflow.y + overflow.h <= overflow.vbH + 4,
  JSON.stringify(overflow),
);

/* every scene must fit its viewBox */
const sceneReport = await page.evaluate(async () => {
  const mod = await import("/src/scenes.js");
  const bad = [];
  for (const id of mod.SCENE_IDS) {
    const holder = document.createElement("div");
    holder.style.cssText = "position:absolute;left:-9999px;width:640px;height:380px";
    holder.innerHTML = mod.renderScene(id);
    document.body.appendChild(holder);
    const svg = holder.querySelector("svg");
    const vb = svg.viewBox.baseVal;
    const b = svg.getBBox();
    if (
      b.x < -4 || b.y < -4 ||
      b.x + b.width > vb.width + 4 ||
      b.y + b.height > vb.height + 4
    ) {
      bad.push(`${id} (${Math.round(b.x)},${Math.round(b.y)} ${Math.round(b.width)}x${Math.round(b.height)})`);
    }
    holder.remove();
  }
  return bad;
});
check("all scenes fit inside the viewBox", sceneReport.length === 0, sceneReport.join(" | "));

/* the flow dots must actually travel along their wires */
const dotPositions = await page.evaluate(async () => {
  const read = () =>
    [...document.querySelectorAll(".flow-dot")].map((c) => {
      const r = c.getBoundingClientRect();
      return `${Math.round(r.x)},${Math.round(r.y)}`;
    });
  const first = read();
  await new Promise((r) => setTimeout(r, 600));
  return { first, second: read() };
});
check(
  "flow dots animate along their path",
  dotPositions.first.length > 0 &&
    dotPositions.first.join("|") !== dotPositions.second.join("|"),
  JSON.stringify(dotPositions),
);

/* ---------------------------------------------------------------- chatbot */
await page.goto(BASE, { waitUntil: "networkidle" });
await page.locator("#chat-fab").click();
await page.waitForTimeout(400);
check("chat panel opens", await page.locator("#chat-panel").isVisible());
check("greeting shown", (await page.locator(".msg.bot").first().innerText()).length > 20);

await page.locator("#chat-input-field").fill("explain load balancing");
await page.locator("#chat-form button[type=submit]").click();
await page.waitForTimeout(800);
const msgs = await page.locator(".msg").count();
check("user + bot messages added", msgs >= 3, `got ${msgs}`);
check(
  "bot answered about load balancing",
  /load balancing|load balancer/i.test(await page.locator(".msg.bot").last().innerText()),
);

/* suggestion chips */
await page.locator(".suggest").first().click();
await page.waitForTimeout(800);
check("suggestion chip sends", (await page.locator(".msg").count()) > msgs);

/* ---------------------------------------------------------------- language menu */
await page.goto(BASE, { waitUntil: "networkidle" });
await page.locator("#lang-btn").click();
await page.waitForTimeout(250);
check("language menu opens", (await page.locator(".menu-item").count()) === langCount);
await page.locator('[data-lang="bn"]').click();
await page.waitForTimeout(350);
check("bangla sets dir=ltr", (await page.getAttribute("html", "dir")) === "ltr");
const bnHeroMenu = await page.locator("#hero-title").innerText();
check("bangla hero rendered from menu", /[ঀ-৿]/.test(bnHeroMenu), bnHeroMenu);

await page.locator("#lang-btn").click();
await page.waitForTimeout(200);
await page.locator('[data-lang="en"]').click();
await page.waitForTimeout(300);
check("switching back to english sets dir=ltr", (await page.getAttribute("html", "dir")) === "ltr");

/* bangla */
await page.goto(`${BASE}/?lang=bn`, { waitUntil: "networkidle" });
await page.waitForTimeout(400);
const bnHero = await page.locator("#hero-title").innerText();
check("bangla hero rendered", /[ঀ-৿]/.test(bnHero), bnHero);
const bnPick = await page.locator(".pick-title").first().innerText();
check("bangla picker rendered", /[ঀ-৿]/.test(bnPick), bnPick);
check("html lang attr = bn", (await page.getAttribute("html", "lang")) === "bn");

/* the lesson page is translated too — a Well-Kept Secrets lesson with
   hand-written Bangla steps */
await page.goto(`${BASE}/?lang=bn#/lesson/well-kept-secrets/what-runs-on-crypto`, { waitUntil: "networkidle" });
await page.waitForTimeout(500);
check("bangla lesson guide", /[ঀ-৿]/.test(await page.locator(".guide__meta .eyebrow").innerText()));

/* the teaching content itself is translated, not just the chrome */
const bnTitle = await page.locator("#lesson-head .title").innerText();
check("bangla lesson title", /[ঀ-৿]/.test(bnTitle), bnTitle);
const bnBody = await page.locator(".guide__body").innerText();
check("bangla lesson body", /[ঀ-৿]/.test(bnBody), bnBody.slice(0, 60));
const bnStepLabel = await page.locator(".timeline__label").first().innerText();
check("bangla timeline labels", /[ঀ-৿]/.test(bnStepLabel), bnStepLabel);
const bnSubtitle = await page.locator("#lesson-head .subtitle").innerText();
check("bangla lesson intro", /[ঀ-৿]/.test(bnSubtitle), bnSubtitle.slice(0, 60));

/* the WKS HUD chips and legend rows follow the Bangla course dictionary */
const bnWksChips = await page.locator(".chip__label").allInnerTexts();
check(
  "bangla wks metric chip labels",
  bnWksChips.length > 0 && bnWksChips.every((t) => /[ঀ-৿]/.test(t)),
  bnWksChips.join(" | "),
);
const bnWksLegend = await page.locator("#stage-legend").innerText();
check("bangla wks diagram legend", /[ঀ-৿]/.test(bnWksLegend), bnWksLegend.replace(/\s+/g, " ").slice(0, 80));

/* the SD lesson viewer's chrome is translated too — callout titles, goals
   and guide copy in Bangla (scene labels stay English by design) */
await page.goto(`${BASE}/?lang=bn#/lesson/System%20Design/caching`, { waitUntil: "networkidle" });
await page.waitForTimeout(500);
check("bangla lesson key idea", /[ঀ-৿]/.test(await page.locator(".callout--warn .callout__title").innerText()));
const bnGuideBody = await page.locator(".guide__body").innerText();
check("bangla lesson body", /[ঀ-৿]/.test(bnGuideBody), bnGuideBody.slice(0, 60));
const bnSdTitle = await page.locator("#lesson-head .title").innerText();
check("bangla lesson title", /[ঀ-৿]/.test(bnSdTitle), bnSdTitle);
const bnGoals = await page.locator("#goals li").first().innerText();
check("bangla lesson goals", /[ঀ-৿]/.test(bnGoals), bnGoals);

/* the course page and sidebar are translated */
await page.goto(`${BASE}/?lang=bn#/course/system-design`, { waitUntil: "networkidle" });
await page.waitForTimeout(500);
const bnCourseTitle = await page.locator("#course-head h1").innerText();
check("bangla course title", /[ঀ-৿]/.test(bnCourseTitle), bnCourseTitle);
const bnLessonLink = await page.locator(".lesson-label").first().innerText();
check("bangla lesson links", /[ঀ-৿]/.test(bnLessonLink), bnLessonLink);

/* English is untouched by the translation layer */
await page.goto(`${BASE}/?lang=en#/lesson/System%20Design/caching`, { waitUntil: "networkidle" });
await page.waitForTimeout(500);
const enTitle = await page.locator("#lesson-head .title").innerText();
check("english lesson title unchanged", enTitle === "Caching", enTitle);
const enBody = await page.locator(".guide__body").innerText();
check("english lesson body unchanged", !/[ঀ-৿]/.test(enBody), enBody.slice(0, 60));
const enSceneLabels = await page.locator("#stage-canvas svg text").allTextContents();
check(
  "english diagram labels unchanged",
  enSceneLabels.length > 0 && enSceneLabels.every((t) => !/[ঀ-৿]/.test(t)),
  enSceneLabels.join(" | ").slice(0, 120),
);
const enMetricLabels = await page.locator(".chip__label").allInnerTexts();
check(
  "english metric chips unchanged",
  enMetricLabels.length > 0 && enMetricLabels.every((t) => !/[ঀ-৿]/.test(t)),
  enMetricLabels.join(" | "),
);

await page.goto(`${BASE}/?lang=bn#/lesson/well-kept-secrets/what-runs-on-crypto`, { waitUntil: "networkidle" });
await page.waitForTimeout(500);

await page.locator("#chat-fab").click();
await page.waitForTimeout(300);
await page.locator("#chat-input-field").fill("কোথা থেকে শুরু করব?");
await page.locator("#chat-form button[type=submit]").click();
await page.waitForTimeout(800);
const bnReply = await page.locator(".msg.bot").last().innerText();
check("bangla chatbot reply", /[ঀ-৿]/.test(bnReply), bnReply.slice(0, 60));

/* ---------------------------------------------------------------- theme */
await page.goto(BASE, { waitUntil: "networkidle" });
const themeBefore = await page.getAttribute("html", "data-theme");
await page.locator("#theme-btn").click();
await page.waitForTimeout(300);
const themeAfter = await page.getAttribute("html", "data-theme");
check("theme toggles", themeBefore !== themeAfter, `${themeBefore} -> ${themeAfter}`);

/* dark mode still renders the lesson */
await page.goto(`${BASE}/#/lesson/System%20Design/caching`, { waitUntil: "networkidle" });
await page.waitForTimeout(500);
check("dark lesson renders diagram", (await page.locator("#stage-canvas svg").count()) === 1);
const darkStage = await page.locator("#stage-canvas").boundingBox();
check("dark lesson stage has height", darkStage && darkStage.height > 200, `h=${darkStage?.height}`);

/* ---------------------------------------------------------------- responsive */
for (const [w, h, label] of [
  [390, 844, "mobile"],
  [820, 1180, "tablet"],
]) {
  await page.setViewportSize({ width: w, height: h });
  await page.goto(BASE, { waitUntil: "networkidle" });
  await page.waitForTimeout(300);
  const ov = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  check(`${label}: no horizontal overflow`, ov <= 1, `overflow ${ov}px`);
  check(`${label}: picker visible`, await page.locator(".pick").first().isVisible());

  await page.goto(`${BASE}/#/lesson/system-design/load-balancing`, { waitUntil: "networkidle" });
  await page.waitForTimeout(400);
  const lov = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  check(`${label}: lesson no horizontal overflow`, lov <= 1, `overflow ${lov}px`);
}
await page.setViewportSize({ width: 1440, height: 960 });

/* ---------------------------------------------------------------- deep link */
await page.goto(`${BASE}/?lang=en#/lesson/System%20Design/load-balancing`, { waitUntil: "networkidle" });
await page.waitForTimeout(400);
check("deep link renders lesson", (await page.locator("#lesson-head .title").innerText()) === "Load Balancing");
check("deep link renders diagram", (await page.locator("#stage-canvas svg").count()) === 1);

await page.goto(`${BASE}/#/lesson/system-design/nonexistent`, { waitUntil: "networkidle" });
await page.waitForTimeout(400);
check("bad lesson route falls back home", await page.locator("#view-home").isVisible());

/* ---------------------------------------------------------------- progress stat */
await page.goto(`${BASE}/?lang=en#/lesson/system-design/request-lifecycle`, { waitUntil: "networkidle" });
await page.waitForTimeout(500);
const dots = await page.locator(".timeline__dot").count();
for (let i = 0; i < dots; i += 1) {
  await page.locator("#next").click();
  await page.waitForTimeout(200);
}
await page.goto(`${BASE}/?lang=en`, { waitUntil: "networkidle" });
await page.waitForTimeout(400);
check("completed stat appears after finishing", (await page.locator("#hero-stats .stat").count()) === 4);
const statLabels = await page.locator("#hero-stats .stat span").allInnerTexts();
check(
  "completed stat labelled",
  statLabels.some((l) => l.toLowerCase() === "completed"),
  statLabels.join(","),
);

/* ---------------------------------------------------------------- console */
const realErrors = consoleErrors.filter(
  (e) => !/favicon|apple-touch-icon|404/i.test(e),
);
check("no console errors", realErrors.length === 0, realErrors.slice(0, 3).join(" | "));

await browser.close();

console.log(`\n${pass} passed, ${fail} failed\n`);
if (failures.length) {
  console.log("Failures:");
  for (const f of failures) console.log(`  ✗ ${f}`);
  process.exit(1);
}
console.log("All browser checks passed.");
