/* ==========================================================================
   Main application controller
   ========================================================================== */

import { COURSES, LESSON_INDEX, getCourse, getLesson, lessonsOf, TOTAL_LESSONS, courseRouteSegment, resolveCourseRoute, courseHref, lessonHref } from "./courses.js";
import {
  getContent,
  COURSES_BN,
  CHAPTERS_BN,
  LESSONS_BN,
  lessonTitleBn,
} from "./content.js";
import { renderScene, renderHeroScene, renderCourseArt } from "./scenes.js";
import { renderSdLesson, destroyStage, refitStage } from "./sd/view.js";
import { renderWksLesson, destroyWksStage } from "./wks/view.js";
import { mountRefSection, unmountRefSection } from "./sd/refsections.js";

import { detect, isRTL, makeT, meta, normalize, save, LANGS } from "./i18n.js";
import { answer, suggestions } from "./chat.js";
import { EASY_BN_TITLES } from "./sd/easy-bn.js";
import { WKS_COURSE_BN, WKS_CHAPTERS_BN, WKS_CHAPTER_DESCRIPTIONS_BN, WKS_LESSONS_BN } from "./wks/bn-course.js";

/* ==========================================================================
   State
   ========================================================================== */

const state = {
  lang: "en",
  t: makeT("en"),
  theme: "light",
  route: { name: "home", params: {} },
  step: 0,
  progress: loadProgress(),
  openMods: new Set(),
  paused: false,
};

/** Chapter tones cycle through the source's seven-colour palette. */
const TONES = ["sand", "red", "green", "blue", "amber", "violet", "ink"];

/** Sidebar folders follow the reference course: a rainbow per module. */
const FOLDER_TONES = [
  "sand",
  "green",
  "violet",
  "orange",
  "blue",
  "teal",
  "rose",
  "olive",
  "slate",
];

function folderToneFor(index) {
  return FOLDER_TONES[index % FOLDER_TONES.length];
}

/** Two-tone folder glyph for the course tree. */
function folderIcon(tone) {
  return `<svg class="mod__folder folder--${tone}" viewBox="0 0 20 16" width="20" height="16" aria-hidden="true">
    <path d="M1.2 3.2A2 2 0 0 1 3.2 1.2h4.1l2 2.2h7.5a2 2 0 0 1 2 2v8.4a2 2 0 0 1-2 2H3.2a2 2 0 0 1-2-2Z"/>
    <path class="folder__lip" d="M1.2 6.2h17.6"/>
  </svg>`;
}

function toneFor(index) {
  return TONES[index % TONES.length];
}

function loadProgress() {
  try {
    const raw = window.localStorage.getItem("dtl:progress");
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return typeof parsed === "object" && parsed ? parsed : {};
  } catch {
    return {};
  }
}

function saveProgress() {
  try {
    window.localStorage.setItem("dtl:progress", JSON.stringify(state.progress));
  } catch {
    /* storage blocked — progress is session-only */
  }
}

function isDone(courseId, slug) {
  return Boolean(state.progress[`${courseId}/${slug}`]);
}

function markDone(courseId, slug, done = true) {
  const key = `${courseId}/${slug}`;
  if (done) state.progress[key] = Date.now();
  else delete state.progress[key];
  saveProgress();
}

/* ==========================================================================
   Theme
   ========================================================================== */

const THEME_KEY = "dtl:theme";

function applyTheme(theme) {
  state.theme = theme;
  document.documentElement.setAttribute("data-theme", theme);
  try {
    window.localStorage.setItem(THEME_KEY, theme);
  } catch {
    /* storage blocked */
  }
  const btn = document.getElementById("theme-btn");
  if (btn) {
    const label = theme === "dark" ? state.t("nav.theme.dark") : state.t("nav.theme.light");
    btn.setAttribute("aria-label", `${state.t("nav.theme")}: ${label}`);
    const span = btn.querySelector(".theme-label");
    if (span) span.textContent = label;
  }
}

function initTheme() {
  let theme = "light";
  try {
    const saved = window.localStorage.getItem(THEME_KEY);
    if (saved === "light" || saved === "dark") theme = saved;
  } catch {
    /* storage blocked */
  }
  applyTheme(theme);
}

/* ==========================================================================
   Language
   ========================================================================== */

function applyLang(code, { updateURL = true } = {}) {
  const resolved = normalize(code) || "en";
  state.lang = resolved;
  state.t = makeT(resolved);

  document.documentElement.setAttribute("lang", resolved);
  document.documentElement.setAttribute("dir", isRTL(resolved) ? "rtl" : "ltr");
  save(resolved);

  const m = meta(resolved);
  for (const btn of document.querySelectorAll(".lang-label")) {
    btn.textContent = m.code.toUpperCase();
  }
  for (const btn of document.querySelectorAll(".lang__btn")) {
    btn.setAttribute("aria-label", `${state.t("nav.language")}: ${m.en}`);
  }
  const drawer = document.getElementById("lang-btn-2");
  if (drawer) {
    const code = drawer.querySelector(".lang__code");
    if (code) code.textContent = m.native;
  }

  if (updateURL) {
    try {
      const url = new URL(window.location.href);
      url.searchParams.set("lang", resolved);
      window.history.replaceState({}, "", url);
    } catch {
      /* history unavailable */
    }
  }

  render();
}

/* ------------------------------------------------------------------
   Content translation helpers

   Only Bangla carries translated lesson content. Everything else falls
   back to the English original, so no lesson is ever missing a title.
   ------------------------------------------------------------------ */

const isBangla = () => state.lang === "bn";

/** Bengali explains the idea; common engineering terms remain English. */
function keepTechnicalTerms(value) {
  return String(value)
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
    .replace(/কোয়েরি|কুয়েরি|কুয়েরি/g, "query")
    .replace(/স্কেলিং/g, "scaling")
    .replace(/স্টোরেজ/g, "storage")
    .replace(/রেপ্লিকেশন/g, "replication")
    .replace(/পার্টিশনিং/g, "partitioning")
    .replace(/নেটওয়ার্ক|নেটওয়ার্ক/g, "network")
    .replace(/রিড/g, "read")
    .replace(/রাইট/g, "write")
    .replace(/ইউজার|ব্যবহারকারী/g, "user");
}

/** The course's display title in the active language. */
function courseTitle(course) {
  const title = WKS_COURSE_BN.title && course.id === "well-kept-secrets" ? WKS_COURSE_BN.title : COURSES_BN[course.id]?.title;
  return (isBangla() && title && keepTechnicalTerms(title)) || course.title;
}

/** The course's tagline in the active language. */
function courseTagline(course) {
  const tagline = course.id === "well-kept-secrets" ? WKS_COURSE_BN.tagline : COURSES_BN[course.id]?.tagline;
  return (isBangla() && tagline && keepTechnicalTerms(tagline)) || course.tagline;
}

/** The course's description in the active language. */
function courseDescription(course) {
  const description = course.id === "well-kept-secrets" ? WKS_COURSE_BN.description : COURSES_BN[course.id]?.description;
  return (isBangla() && description && keepTechnicalTerms(description)) || course.description;
}

/** A chapter's title in the active language. */
function chapterTitle(chapter) {
  const title = WKS_CHAPTERS_BN[chapter.id] || CHAPTERS_BN[chapter.id];
  return (isBangla() && title && keepTechnicalTerms(title)) || chapter.title;
}

/** A lesson's title in the active language. */
function lessonTitle(lesson, courseId) {
  if (!isBangla()) return lesson.title;
  return keepTechnicalTerms(
    (courseId === "well-kept-secrets" && WKS_LESSONS_BN[lesson.slug]) ||
      EASY_BN_TITLES[lesson.slug] ||
      (courseId && lessonTitleBn(courseId, lesson.slug)) ||
      LESSONS_BN[lesson.slug] ||
      lesson.title
  );
}

function renderLangMenu() {
  const pop = document.getElementById("lang-pop");
  if (!pop) return;
  const current = state.lang;
  pop.innerHTML = LANGS.map(
    (l) => `
    <button class="menu-item" role="menuitemradio" data-lang="${l.code}"
            aria-checked="${l.code === current}">
      <svg class="tick" viewBox="0 0 14 14" width="13" height="13" fill="none"
           stroke="currentColor" stroke-width="2.2" stroke-linecap="round"
           stroke-linejoin="round"><path d="M2 7.5 5.5 11 12 3.5"/></svg>
      <span>${l.native}</span>
      <span class="muted-2">${l.en}</span>
    </button>`,
  ).join("");
}

/* ==========================================================================
   Router
   ========================================================================== */

function parseHash() {
  const raw = window.location.hash.replace(/^#\/?/, "");
  const parts = raw.split("/").filter(Boolean);
  if (parts.length === 0) return { name: "home", params: {} };

  if (parts[0] === "course" && parts[1]) {
    const resolved = resolveCourseRoute(parts[1]);
    return { name: "course", params: { courseId: resolved ? resolved.id : parts[1] } };
  }
  if (parts[0] === "lesson" && parts[1] && parts[2]) {
    const step = parts[3] ? Math.max(0, Number(parts[3]) - 1) : 0;
    const resolvedCourse = resolveCourseRoute(parts[1]);
    const courseId = resolvedCourse ? resolvedCourse.id : parts[1];
    return {
      name: "lesson",
      params: { courseId, lessonSlug: legacyWksSlug(courseId, parts[2]), step: Number.isFinite(step) ? step : 0 },
    };
  }
  if (SECTIONS.has(parts[0])) {
    if (parts[1]) return { name: parts[0], params: { id: parts[1], sub: parts[2] } };
    return { name: parts[0], params: {} };
  }
  // Reference-style lesson deep links: #/<lesson-slug>/<step>, generated by
  // the practice/blueprints/cheatsheets templates (tags, "see" pills…) and
  // by the Well-Kept Secrets course itself.
  const refCourseId = SD_SLUGS.has(parts[0])
    ? "system-design"
    : WKS_SLUGS.has(parts[0]) || LEGACY_WKS_SLUGS[parts[0]]
      ? "well-kept-secrets"
      : null;
  if (refCourseId) {
    const step = parts[1] ? Math.max(0, Number(parts[1]) - 1) : 0;
    return {
      name: "lesson",
      params: {
        courseId: refCourseId,
        lessonSlug: legacyWksSlug(refCourseId, parts[0]),
        step: Number.isFinite(step) ? step : 0,
      },
    };
  }
  if (parts[0] === "chat") return { name: "chat", params: {} };
  return { name: "home", params: {} };
}

/** System Design lesson slugs (for reference-style #/<slug>/<step> links). */
const SD_SLUGS = new Set(lessonsOf("system-design").map((l) => l.slug));

/** Well-Kept Secrets lesson slugs (same reference-style links). */
const WKS_SLUGS = new Set(lessonsOf("well-kept-secrets").map((l) => l.slug));

/** Pre-clone WKS slugs still referenced by the chatbot/Bangla dictionaries,
    mapped to their nearest lessons in the reference registry. */
const LEGACY_WKS_SLUGS = {
  "simple-shift": "caesar-to-enigma",
  caesar: "caesar-to-enigma",
  frequency: "keys-brute-force",
  "one-time-pad": "randomness",
  enigma: "caesar-to-enigma",
  symmetric: "key-exchange",
  asymmetric: "rsa",
  "diffie-hellman": "key-exchange",
  "key-management": "certificates",
  https: "tls-handshake",
  cookies: "sessions-cookies",
  passwords: "password-storage",
  "two-factor": "phishing-2fa",
  "web-attacks": "sql-injection",
  bitcoin: "bitcoin-transaction",
  mining: "breaking-bitcoin",
  scada: "stuxnet",
  nuclear: "one-bad-update",
  "ai-safety": "ai-agents",
  quantum: "qubits",
  "post-quantum": "pq-migration",
  "weak-keys": "keys-brute-force",
  "side-channel": "breaking-bitcoin",
  "human-error": "phishing-2fa",
  "trust-models": "certificates",
};

function legacyWksSlug(courseId, slug) {
  return courseId === "well-kept-secrets" ? LEGACY_WKS_SLUGS[slug] || slug : slug;
}

function navigate(hash) {
  if (window.location.hash === hash) {
    handleRoute();
  } else {
    window.location.hash = hash;
  }
}

function handleRoute() {
  state.route = parseHash();
  state.step = 0;

  if (state.route.name === "chat") {
    openChat(true);
  } else {
    closeChat();
  }

  document.documentElement.classList.remove("is-drawer");
  closeSearch();

  render();
  const main = document.getElementById("main");
  if (main) main.scrollTo({ top: 0, behavior: "instant" });
  else window.scrollTo({ top: 0, behavior: "instant" });
}

/* ==========================================================================
   Rendering
   ========================================================================== */

const el = {
  home: () => document.getElementById("view-home"),
  course: () => document.getElementById("view-course"),
  lesson: () => document.getElementById("view-lesson"),
  practice: () => document.getElementById("view-practice"),
  blueprints: () => document.getElementById("view-blueprints"),
  cheatsheets: () => document.getElementById("view-cheatsheets"),
};

/** The top-nav sections, in the order they appear in the bar. */
const SECTIONS = new Set(["practice", "blueprints", "cheatsheets"]);

/** Which top-nav tab is highlighted for a given route. */
const SECTION_OF_ROUTE = {
  home: "learn",
  course: "learn",
  lesson: "learn",
  practice: "practice",
  blueprints: "blueprints",
  cheatsheets: "cheatsheets",
};

function showView(name) {
  for (const key of ["home", "course", "lesson", "practice", "blueprints", "cheatsheets"]) {
    const node = el[key]();
    if (node) node.classList.toggle("active", key === name);
  }

  // On the hub pages the reference drops the course sidebar and gives the
  // page the full width. `data-section` is what its stylesheet keys off.
  if (SECTIONS.has(name)) document.documentElement.dataset.section = name;
  else delete document.documentElement.dataset.section;
}

/** Static topbar/search chrome lives in index.html — translate it here so
    it follows the active language (nav tabs, search hint + placeholder). */
function renderChromeText() {
  const t = state.t;
  const NAV_KEYS = {
    learn: "nav.learn",
    practice: "nav.practice",
    blueprints: "nav.blueprints",
    cheatsheets: "nav.cheatsheets",
  };
  for (const btn of document.querySelectorAll("#top-nav .nav__item")) {
    const key = NAV_KEYS[btn.dataset.nav];
    if (key) btn.textContent = t(key);
  }
  const hint = document.querySelector(".search__hint");
  if (hint) hint.textContent = t("search.hint");
  const input = document.getElementById("search-input");
  if (input) input.placeholder = t("search.placeholder");
  const empty = document.getElementById("search-empty");
  if (empty) {
    empty.innerHTML = `<span class="sx__empty-title">${t("search.empty.title")}</span> ${t("search.empty.text")}`;
  }
  const aboutLabel = document.getElementById("about-btn-label");
  if (aboutLabel) aboutLabel.textContent = isBangla() ? "আমার সম্পর্কে" : "About me";
}

let toastTimer = null;

/** Coming-soon toast for Practice/Blueprints/Cheatsheets outside System Design. */
function showComingSoon(section) {
  let el = document.getElementById("toast");
  if (!el) {
    el = document.createElement("div");
    el.id = "toast";
    el.className = "toast";
    el.setAttribute("role", "status");
    document.body.appendChild(el);
  }
  const key = { practice: "nav.practice", blueprints: "nav.blueprints", cheatsheets: "nav.cheatsheets" }[section];
  const label = key ? state.t(key) : section;
  el.textContent = isBangla() ? `${label} শীঘ্রই আসছে` : `${label} is coming soon`;
  el.classList.add("is-show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("is-show"), 2400);
}

function closeAbout() {
  const pop = document.getElementById("about-pop");
  const btn = document.getElementById("about-btn");
  if (pop) pop.hidden = true;
  if (btn) btn.setAttribute("aria-expanded", "false");
}

/** Highlight the active top-nav tab. */
function syncNavTab() {
  const active = SECTION_OF_ROUTE[state.route.name] || "learn";
  for (const btn of document.querySelectorAll("#top-nav .nav__item")) {
    btn.classList.toggle("is-active", btn.dataset.nav === active);
  }
}

function render() {
  const { name, params } = state.route;

  // The isometric stage only lives on System Design lesson pages.
  if (!(name === "lesson" && params.courseId === "system-design")) destroyStage();
  if (!(name === "lesson" && params.courseId === "well-kept-secrets")) destroyWksStage();
  if (!SECTIONS.has(name)) unmountRefSection();

  if (name === "course") {
    const course = getCourse(params.courseId);
    if (!course) {
      navigate("#/");
      return;
    }
    showView("course");
    renderCourse(course);
    renderSidebar(course, null);
  } else if (name === "lesson") {
    const course = getCourse(params.courseId);
    const lesson = getLesson(params.courseId, params.lessonSlug);
    if (!course || !lesson) {
      navigate("#/");
      return;
    }
    showView("lesson");
    if (course.id === "system-design" || course.id === "well-kept-secrets") {
      const renderIsometric = course.id === "system-design" ? renderSdLesson : renderWksLesson;
      renderIsometric(course, lesson, {
        lang: state.lang,
        step: params.step || 0,
        markDone: (slug) => {
          markDone(course.id, slug);
          renderSidebar(course, lesson);
        },
      });
    } else {
      renderLesson(course, lesson);
    }
    renderSidebar(course, lesson);
  } else if (SECTIONS.has(name)) {
    showView(name);
    void mountRefSection(name, params.id, params.sub);
    renderSidebar(null, null);
  } else {
    showView("home");
    renderHome();
    renderSidebar(null, null);
  }

  syncNavTab();
  renderChromeText();
  renderLangMenu();
  renderChatHeader();
}

/* ---------------------------- home ---------------------------- */

const PICKS = [
  {
    topic: "system-design",
    ico: "nodes",
    labelKey: "picker.system",
    descKey: "picker.system.desc",
    accent: "green",
  },
  {
    topic: "security",
    ico: "lock",
    labelKey: "picker.security",
    descKey: "picker.security.desc",
    accent: "violet",
  },
];

function pickIcon(name) {
  const paths = {
    nodes:
      '<circle cx="8" cy="8" r="4"/><circle cx="22" cy="8" r="4"/><circle cx="8" cy="22" r="4"/><circle cx="22" cy="22" r="4"/><path d="M12 8h6M8 12v6M22 12v6M12 22h6"/>',
    lock:
      '<rect x="6" y="14" width="16" height="11" rx="3"/><path d="M10 14V9a4 4 0 0 1 8 0v5"/><circle cx="14" cy="19.5" r="1.6"/>',
    circuit:
      '<circle cx="6" cy="14" r="2.4"/><circle cx="24" cy="8" r="2.4"/><circle cx="24" cy="20" r="2.4"/><path d="M8.4 14h6.6v-6h6.6M15 14v6h6.6"/><rect x="13" y="10" width="4" height="8" rx="1"/>',
    plug:
      '<path d="M9 3v7M15 3v7"/><path d="M6 10h12v4a6 6 0 0 1-6 6 6 6 0 0 1-6-6z"/><path d="M12 20v4"/>',
  };
  return `<svg viewBox="0 0 30 30" width="18" height="18" fill="none" stroke="currentColor"
    stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${paths[name] || paths.nodes}</svg>`;
}

function renderHome() {
  const t = state.t;
  const doneCount = Object.keys(state.progress).length;

  const pickerEl = document.getElementById("picker-grid");
  if (pickerEl) {
    pickerEl.innerHTML = PICKS.map((p) => {
      const courses = COURSES.filter((c) => c.topics.includes(p.topic));
      const count = courses.reduce((n, c) => n + lessonsOf(c.id).length, 0);
      return `
      <button class="pick" data-topic="${p.topic}" data-accent="${p.accent}" aria-pressed="false">
        <span class="pick-ico">${pickIcon(p.ico)}</span>
        <span class="pick-title">${t(p.labelKey)}</span>
        <span class="pick-desc">${t(p.descKey)}</span>
        <span class="pick-count">${t("courses.lessons", { n: count })}</span>
      </button>`;
    }).join("");
  }

  const coursesEl = document.getElementById("course-grid");
  if (coursesEl) {
    coursesEl.innerHTML = COURSES.map((c) => {
      const lessons = lessonsOf(c.id);
      const done = lessons.filter((l) => isDone(c.id, l.slug)).length;
      const started = done > 0;
      const pct = lessons.length ? Math.round((done / lessons.length) * 100) : 0;
      return `
      <article class="course" data-accent="${c.accent || ""}">
        ${renderCourseArt(c.art, c.accent)}
        <div class="course-body">
          <h3>${courseTitle(c)}</h3>
          <p>${courseDescription(c)}</p>
          <div class="course-meta">
            <span class="chip">${t("course.chapters", { n: c.chapters.length })}</span>
            <span class="chip">${t("courses.lessons", { n: lessons.length })}</span>
            <span class="chip">${t("course.level.beginner")}</span>
          </div>
        </div>
        <div class="course-foot">
          <span>${started ? `${done} ${t("lesson.completed")} · ${pct}%` : t("courses.lessons", { n: lessons.length })}</span>
          <button class="btn btn-sm btn-pop" data-course="${c.slug}">
            ${started ? t("courses.continue") : t("courses.start")}
          </button>
        </div>
      </article>`;
    }).join("");
  }

  const statsEl = document.getElementById("hero-stats");
  if (statsEl) {
    const stats = [
      [COURSES.length, t("hero.stat.courses")],
      [TOTAL_LESSONS, t("hero.stat.lessons")],
      [LANGS.length, t("hero.stat.langs")],
    ];
    // Only show progress once the learner has actually started something
    if (doneCount > 0) {
      stats.push([doneCount, t("hero.stat.done")]);
    }
    statsEl.innerHTML = stats
      .map(([n, label]) => `<div class="stat"><b>${n}</b><span>${label}</span></div>`)
      .join("");
  }

  const heroPanel = document.getElementById("hero-panel");
  if (heroPanel) heroPanel.innerHTML = renderHeroScene();

  const heroTitle = document.getElementById("hero-title");
  if (heroTitle) heroTitle.innerHTML = t("hero.title");
  const heroLede = document.getElementById("hero-lede");
  if (heroLede) heroLede.textContent = t("hero.lede");
  const pickerTitle = document.getElementById("picker-title");
  if (pickerTitle) pickerTitle.textContent = t("picker.title");
  const pickerSub = document.getElementById("picker-sub");
  if (pickerSub) pickerSub.textContent = t("picker.sub");
  const ctaPrimary = document.getElementById("cta-primary");
  if (ctaPrimary) ctaPrimary.textContent = t("hero.cta.primary");
  const ctaSecondary = document.getElementById("cta-secondary");
  if (ctaSecondary) ctaSecondary.textContent = t("hero.cta.secondary");
  const coursesTitle = document.getElementById("courses-title");
  if (coursesTitle) coursesTitle.textContent = t("courses.title");
  const coursesSub = document.getElementById("courses-sub");
  if (coursesSub) coursesSub.textContent = t("courses.sub");
}

/* ---------------------------- course ---------------------------- */

/** Emoji per chapter, shown on the course page chapter cards. */
const CHAPTER_EMOJI = {
  foundations: "🧭", scaling: "📈", data: "🗄️", communication: "🔌",
  reliability: "🛡️", architecture: "🏛️", security: "🔒", shipping: "🚢", design: "🎨",
  stakes: "🌆", "secret-codes": "🔐", "public-keys": "🗝️", https: "🌐",
  wifi: "📶", logins: "👤", "breaking-software": "🐛", money: "💳",
  cryptocurrency: "🪙", infrastructure: "🏗️", ai: "🤖", quantum: "⚛️",
  "post-quantum": "🛡️", "whole-systems": "🌍",
  "e-basics": "⚡", "e-resistors": "🔥", "e-leds": "💡", "e-caps": "🔋",
  "e-switches": "🔘", "e-transistors": "🎛️", "e-sensors": "📡",
  "e-opamps": "🔊", "e-555": "⏱️", "e-logic": "🧩",
  "w-first": "🏠", "w-house": "🔌", "w-board": "🧰", "w-lights": "💡",
  "w-motors": "⚙️", "w-heat": "🌡️", "w-alt": "☀️",
};

function renderCourse(course) {
  const t = state.t;
  const lessons = lessonsOf(course.id);
  const done = lessons.filter((l) => isDone(course.id, l.slug)).length;
  const pct = lessons.length ? Math.round((done / lessons.length) * 100) : 0;
  const sdChapterDescriptions = {
    foundations: { en: "Start with the path of one request: browser, network, application and database.", bn: "একটি অনুরোধ ব্রাউজার থেকে ডেটাবেসে কীভাবে যায়—সেই পুরো পথটি বুঝুন।" },
    scaling: { en: "Learn how to handle more traffic without making every machine bigger.", bn: "মেশিন বড় না করেও কীভাবে বেশি ট্রাফিক সামলানো যায় তা শিখুন।" },
    data: { en: "Choose the right way to store, copy and distribute data at scale.", bn: "বড় সিস্টেমে ডেটা রাখা, কপি করা এবং ভাগ করার সঠিক কৌশল বেছে নিন।" },
    communication: { en: "Move work between services reliably with APIs, queues and events.", bn: "API, কিউ ও ইভেন্ট দিয়ে সার্ভিসগুলোর মধ্যে নির্ভরযোগ্যভাবে কাজ পাঠান।" },
    reliability: { en: "Design for failure, recovery and the messy reality of production.", bn: "ব্যর্থতা, পুনরুদ্ধার এবং production-এর বাস্তব সমস্যার জন্য নকশা করুন।" },
    architecture: { en: "Compare monoliths, microservices and event-driven systems.", bn: "মনোলিথ, মাইক্রোসার্ভিস ও ইভেন্ট-ড্রিভেন সিস্টেমের পার্থক্য বুঝুন।" },
    security: { en: "Keep users, services and sensitive data protected by default.", bn: "ব্যবহারকারী, সার্ভিস এবং সংবেদনশীল ডেটাকে শুরু থেকেই নিরাপদ রাখুন।" },
    shipping: { en: "Test, deploy and evolve a system without breaking its users.", bn: "ব্যবহারকারীর অভিজ্ঞতা না ভেঙে test, deploy ও system পরিবর্তন করুন।" },
    design: { en: "Bring the pieces together in realistic system-design exercises.", bn: "বাস্তব system-design অনুশীলনে সব ধারণা একসঙ্গে প্রয়োগ করুন।" },
  };
  const chapterDescription = (ch) =>
    (isBangla() && ch.id in WKS_CHAPTER_DESCRIPTIONS_BN && WKS_CHAPTER_DESCRIPTIONS_BN[ch.id]) ||
    sdChapterDescriptions[ch.id]?.[isBangla() ? "bn" : "en"] ||
    (!isBangla() && ch.summary) ||
    "";

  const head = document.getElementById("course-head");
  if (head) {
    head.innerHTML = `
      <div class="course-head-main">
        <nav class="crumbs">
          <a href="#/">${t("nav.home")}</a> <span class="sep">/</span> <span>${t("nav.courses")}</span>
        </nav>
        <div class="course-kicker">${courseTagline(course)}</div>
        <h1>${courseTitle(course)}</h1>
        <p>${courseDescription(course)}</p>
        <div class="course-head-progress" aria-label="${pct}% ${t("lesson.progress")}">
          <span><i style="width:${pct}%"></i></span><b>${pct}%</b>
        </div>
      </div>
      <div class="card course-head-stats">
        <div class="stat"><b>${lessons.length}</b><span>${t("course.lessons", { n: lessons.length })}</span></div>
        <div class="stat"><b>${course.chapters.length}</b><span>${t("course.chapters", { n: course.chapters.length })}</span></div>
        <div class="stat"><b>${pct}%</b><span>${t("lesson.progress")}</span></div>
      </div>`;
  }

  const body = document.getElementById("course-body");
  if (body) {
    body.innerHTML = course.chapters
      .map((ch, ci) => {
        const chDone = ch.lessons.filter((l) => isDone(course.id, l.slug)).length;
        const tone = toneFor(ci);
        return `
        <section class="chapter chapter-card" data-tone="${tone}">
          <div class="chapter-head">
            <span class="chapter-emoji" aria-hidden="true">${CHAPTER_EMOJI[ch.id] || "📘"}</span>
            <div class="chapter-heading"><h3>${String(ci + 1).padStart(2, "0")}. ${chapterTitle(ch)}</h3><p>${chapterDescription(ch)}</p></div>
            <span class="chip">${chDone}/${ch.lessons.length}</span>
          </div>
          <div class="lesson-list">
            ${ch.lessons
              .map((l) => {
                const completed = isDone(course.id, l.slug);
                return `
              <a class="lesson-link ${completed ? "done" : ""}" href="${lessonHref(course, l.slug)}">
                <span class="lesson-num">${completed ? "✓" : CHAPTER_EMOJI[ch.id] || "📘"}</span>
                <span class="lesson-label">${lessonTitle(l, course.id)}</span>
                ${isBangla() ? `<span class="lesson-en">${l.title}</span>` : ""}
              </a>`;
              })
              .join("")}
          </div>
        </section>`;
      })
      .join("");
  }
}

/* ---------------------------- hubs ---------------------------- */

/** Blueprints: six reference architectures, each anchored to a lesson. */
function renderBlueprints() {
  const shell = document.getElementById("blueprint-hub");
  if (!shell) return;
  renderBlueprintsHub(shell, isBangla());
}

/** Cheatsheets: the course on a page, module by module. */
function renderCheatsheets() {
  const shell = document.getElementById("cheatsheet-hub");
  if (!shell) return;
  renderCheatsheetsHub(shell, isBangla());
}

/* ---------------------------- sidebar ---------------------------- */

function renderSidebar(course, lesson) {
  const t = state.t;
  const nav = document.getElementById("course-nav");
  const titleEl = document.getElementById("sidebar-title");
  const metaEl = document.getElementById("sidebar-meta");
  const progressEl = document.getElementById("progress-panel");
  if (!nav) return;

  if (!course) {
    // On the home page the sidebar lists every course
    if (titleEl) titleEl.textContent = t("nav.courses");
    if (metaEl) metaEl.textContent = "";
    nav.innerHTML = COURSES.map((c, ci) => {
      const lessons = lessonsOf(c.id);
      const done = lessons.filter((l) => isDone(c.id, l.slug)).length;
      return `
      <section class="mod">
        <a class="mod__head mod__link" href="${courseHref(c)}">
          <span class="mod__num">${String(ci + 1).padStart(2, "0")}</span>
          ${folderIcon(folderToneFor(ci))}
          <span class="mod__title">${courseTitle(c)}</span>
          <span class="mod__count">${done}/${lessons.length}</span>
          <span class="mod__go" aria-hidden="true">
            <svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M3 8h10M9 3.5 13.5 8 9 12.5"/>
            </svg>
          </span>
        </a>
      </section>`;
    }).join("");

    if (progressEl) {
      const total = TOTAL_LESSONS;
      const done = Object.keys(state.progress).length;
      const pct = total ? Math.round((done / total) * 100) : 0;
      progressEl.innerHTML = `
        <button class="progress__head" type="button" aria-expanded="false">
          <span class="eyebrow">${t("lesson.progress")}</span>
          <span class="progress__pct">${done} / ${total}</span>
          <svg class="progress__chev" viewBox="0 0 16 16" fill="none" stroke="currentColor"
               stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M6 3.5L10.5 8 6 12.5"/>
          </svg>
        </button>
        <div class="progress__body"><div class="progress__clip">
          <div class="bar"><span style="width:${pct}%"></span></div>
          <ul class="progress__list">
            ${COURSES.map((c) => {
              const lessons = lessonsOf(c.id);
              const d = lessons.filter((l) => isDone(c.id, l.slug)).length;
              return `<li>
                <span class="check ${d ? "is-on" : ""}">${checkIcon()}</span>
                <span class="progress__label">${courseTitle(c)}</span>
                <span class="progress__count">${d}/${lessons.length}</span>
              </li>`;
            }).join("")}
          </ul>
        </div></div>`;
    }
    return;
  }

  const lessons = lessonsOf(course.id);
  const chapterIndex = course.chapters.findIndex((ch) =>
    ch.lessons.some((l) => l.slug === lesson?.slug),
  );

  if (titleEl) titleEl.textContent = courseTitle(course);
  if (metaEl) {
    metaEl.textContent = state.t("courses.lessons", { n: lessons.length });
  }

  nav.innerHTML = course.chapters
    .map((ch, ci) => {
      const done = ch.lessons.filter((l) => isDone(course.id, l.slug)).length;
      const contains = lesson ? ch.lessons.some((l) => l.slug === lesson.slug) : false;
      const open = state.openMods.has(ch.id) || contains || chapterIndex < 0;
      return `
      <section class="mod ${open ? "is-open" : ""}" data-mod="${ch.id}" data-tone="${ch.color || folderToneFor(ci)}">
        <button class="mod__head" data-mod="${ch.id}" aria-expanded="${open}">
          <svg class="mod__chev" viewBox="0 0 16 16" fill="none" stroke="currentColor"
               stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M6 3.5L10.5 8 6 12.5"/>
          </svg>
          ${folderIcon(ch.color || folderToneFor(ci))}
          <span class="mod__title">${String(ci + 1).padStart(2, "0")}. ${chapterTitle(ch)}</span>
          <span class="mod__count">${done}/${ch.lessons.length}</span>
        </button>
        <div class="mod__body"><div class="mod__clip">
          <ul class="mod__lessons">
            ${ch.lessons
              .map((l) => {
                const completed = isDone(course.id, l.slug);
                const current = lesson && l.slug === lesson.slug;
                return `
              <li class="mod__lesson ${completed ? "is-done" : ""} ${current ? "is-current" : ""}"
                  data-lesson="${l.slug}">
                <a href="${lessonHref(course, l.slug)}">
                  <span class="lesson__mark">${completed ? checkIcon() : dotIcon()}</span>
                  <span class="lesson__title">${lessonTitle(l, course.id)}</span>
                </a>
              </li>`;
              })
              .join("")}
          </ul>
        </div></div>
      </section>`;
    })
    .join("");

  // Keep the current lesson visible in the scrolling chapter tree.
  if (lesson) {
    requestAnimationFrame(() => {
      const cur = nav.querySelector(".mod__lesson.is-current");
      if (!cur) return;
      const navRect = nav.getBoundingClientRect();
      const curRect = cur.getBoundingClientRect();
      nav.scrollTop += curRect.top - navRect.top - nav.clientHeight / 2 + curRect.height / 2;
    });
  }

  if (progressEl) {
    const done = lessons.filter((l) => isDone(course.id, l.slug)).length;
    const pct = lessons.length ? Math.round((done / lessons.length) * 100) : 0;
    progressEl.innerHTML = `
      <button class="progress__head" type="button" aria-expanded="false">
        <span class="eyebrow">${t("lesson.progress")}</span>
        <span class="progress__pct">${done} / ${lessons.length}</span>
        <svg class="progress__chev" viewBox="0 0 16 16" fill="none" stroke="currentColor"
             stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M6 3.5L10.5 8 6 12.5"/>
        </svg>
      </button>
      <div class="progress__body"><div class="progress__clip">
        <div class="bar"><span style="width:${pct}%"></span></div>
        <ul class="progress__list">
          ${course.chapters
            .map((ch, ci) => {
              const d = ch.lessons.filter((l) => isDone(course.id, l.slug)).length;
              return `<li>
                <span class="check ${d ? "is-on" : ""}">${checkIcon()}</span>
                <span class="progress__label">${String(ci + 1).padStart(2, "0")}. ${chapterTitle(ch)}</span>
                <span class="progress__count">${d}/${ch.lessons.length}</span>
              </li>`;
            })
            .join("")}
        </ul>
      </div></div>`;
  }
}

function checkIcon() {
  return `<svg viewBox="0 0 14 14" width="13" height="13" fill="none" stroke="currentColor"
    stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M2 7.4 5.4 11 12 3.4"/></svg>`;
}

function dotIcon() {
  return `<svg viewBox="0 0 14 14" width="13" height="13" fill="none" stroke="currentColor"
    stroke-width="1.6" aria-hidden="true"><circle cx="7" cy="7" r="3.1"/></svg>`;
}

/* ---------------------------- lesson ---------------------------- */

/** Rough reading time, one minute per ~45 words of explanation. */
function estimateMinutes(steps) {
  const words = steps.reduce(
    (n, s) => n + (s.title || "").split(/\s+/).length + (s.body || "").split(/\s+/).length,
    0,
  );
  return Math.max(3, Math.round(words / 45));
}

function renderLesson(course, lesson) {
  const t = state.t;
  const content = getContent(course.id, lesson.slug, state.lang);
  const steps = content?.steps || [];
  const lessons = lessonsOf(course.id);
  const idx = lessons.findIndex((l) => l.slug === lesson.slug);
  const prev = idx > 0 ? lessons[idx - 1] : null;
  const next = idx < lessons.length - 1 ? lessons[idx + 1] : null;
  const completed = isDone(course.id, lesson.slug);
  const pct = Math.round(((idx + 1) / lessons.length) * 100);
  const minutes = estimateMinutes(steps);
  const chapterIdx = course.chapters.findIndex((ch) => ch.id === lesson.chapterId);

  /* ---- head ---- */
  const head = document.getElementById("lesson-head");
  if (head) {
    head.innerHTML = `
      <nav class="crumbs">
        <a href="#/">${t("nav.home")}</a> <span class="sep">/</span>
        <a href="${courseHref(course)}">${courseTitle(course)}</a> <span class="sep">/</span>
        <span>${String(chapterIdx + 1).padStart(2, "0")}. ${chapterTitle(course.chapters[chapterIdx] || { id: "", title: lesson.chapterTitle })}</span>
        <span class="sep">/</span>
        <span>${t("lesson.step", { i: idx + 1, n: lessons.length })}</span>
      </nav>
      <div class="lesson-head__row">
        <h1 class="title">${lessonTitle(lesson, course.id)}</h1>
        <div class="tags">
          <span class="tag tag--sand">⏱ ${minutes} min</span>
          <span class="tag tag--mint">${t("course.level.beginner")}</span>
          <span class="tag tag--violet">${steps.length} ${t("lesson.steps").toLowerCase()}</span>
        </div>
      </div>
      <p class="subtitle">${content?.intro || lessonTitle(lesson, course.id)}</p>`;
  }

  /* ---- HUD metric chips ---- */
  const hud = document.getElementById("stage-hud");
  const metrics = lessonMetrics(course, lesson, steps);
  if (hud) {
    hud.innerHTML = metrics
      .map(
        (m) => `
      <div class="hud-chip" data-level="${m.level || "none"}">
        <span class="hud-chip__label">${m.label}</span>
        <span class="hud-chip__value">${m.value}</span>
      </div>`,
      )
      .join("");
  }

  /* ---- legend ---- */
  const legend = document.getElementById("stage-legend");
  if (legend) {
    const legendHtml = SCENE_LEGENDS[lesson.slug] || SCENE_LEGENDS.default;
    legend.innerHTML = isBangla() ? translateLegend(legendHtml) : legendHtml;
  }

  /* ---- timeline ---- */
  const timeline = document.getElementById("timeline");
  if (timeline) {
    timeline.innerHTML = `
      <div class="timeline__head">
        <span class="eyebrow">${t("lesson.inthis")}</span>
        <span class="timeline__count" id="tl-count"></span>
      </div>
      <div class="timeline__track" style="--n:${steps.length}">
        <div class="timeline__rail"><span id="tl-fill"></span></div>
        <ol class="timeline__steps">
          ${steps
            .map(
              (s, i) => `
            <li><button data-step="${i}" title="${s.title}">
              <span class="timeline__dot">${i + 1}</span>
              <span class="timeline__label">${s.title}</span>
            </button></li>`,
            )
            .join("")}
        </ol>
      </div>`;
  }

  /* ---- canvas ---- */
  const stage = document.getElementById("stage-canvas");
  const guide = document.getElementById("guide");
  const goals = document.getElementById("goals");

  if (goals) {
    goals.innerHTML = `
      <div class="eyebrow">${t("lesson.youlllearn")}</div>
      <ul>
        ${steps
          .map(
            (s, i) => `
          <li data-goal="${i}">
            <span class="check">${checkIcon()}</span>
            <span>${s.title}</span>
          </li>`,
          )
          .join("")}
      </ul>`;
  }

  function paintStep() {
    const step = steps[state.step];
    if (!step) return;

    if (stage) {
      stage.classList.add("swapping");
      window.setTimeout(() => {
        stage.innerHTML = renderScene(step.scene, state.lang);
        stage.classList.remove("swapping");
      }, 120);
    }

    if (guide) {
      const isLast = state.step === steps.length - 1;
      const nextLabel = isLast
        ? next
          ? t("lesson.nextlesson", { title: next.title })
          : t("lesson.finish")
        : t("lesson.nextstep", { title: steps[state.step + 1].title });

      guide.innerHTML = `
        <div class="guide__meta">
          <span class="eyebrow">${t("lesson.stepof", { i: state.step + 1, n: steps.length })}</span>
          <div class="guide__meta-end">
            <span class="tag tag--${toneFor(chapterIdx)}">${
              chapterTitle(course.chapters[chapterIdx] || { id: "", title: lesson.chapterTitle })
            }</span>
          </div>
        </div>
        <div class="guide__content">
          <h2 class="guide__title">${step.title}</h2>
          <div class="guide__body">
            <p>${step.body}</p>
          </div>
          ${step.formula ? `<code class="guide__formula">${step.formula}</code>` : ""}
          ${step.note ? `<div class="callout callout--warn"><div class="callout__icon">!</div><div><div class="callout__title">${t("lesson.note")}</div><p>${step.note}</p></div></div>` : ""}
          <div class="callout callout--insight">
            <div class="callout__icon">
              <svg viewBox="0 0 16 16" width="15" height="15" fill="none" stroke="currentColor"
                   stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M8 1.8a4.2 4.2 0 0 0-2.6 7.4c.4.3.6.7.6 1.1v.5h4v-.5c0-.4.2-.8.6-1.1A4.2 4.2 0 0 0 8 1.8Z"/>
                <path d="M6.4 13.4h3.2M7 14.6h2"/>
              </svg>
            </div>
            <div>
              <div class="callout__title">${t("lesson.keyidea")}</div>
              <p>${keyIdeaFor(step, steps)}</p>
            </div>
          </div>
        </div>
        <div class="guide__nav">
          <button class="btn btn-ghost btn-sm" id="back" ${state.step === 0 ? "disabled" : ""}>← ${t("lesson.prev")}</button>
          <button class="btn btn-pop btn-sm" id="next"><span>${nextLabel}</span> →</button>
        </div>
        <div class="guide__hint">
          <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor"
               stroke-width="1.6" aria-hidden="true">
            <rect x="1.5" y="4" width="13" height="8.5" rx="2"/>
            <path d="M4 6.5h.01M6.5 6.5h.01M9 6.5h.01M4 9.5h8" stroke-linecap="round"/>
          </svg>
          <span><kbd>←</kbd> <kbd>→</kbd> ${t("lesson.step").toLowerCase()} · <kbd>R</kbd> ${t("lesson.replay").toLowerCase()} · <kbd>Space</kbd> ${t("lesson.pause").toLowerCase()}</span>
        </div>`;

      const back = document.getElementById("back");
      const nextBtn = document.getElementById("next");
      if (back) {
        back.onclick = () => {
          if (state.step > 0) {
            state.step -= 1;
            paintStep();
          }
        };
      }
      if (nextBtn) {
        nextBtn.onclick = () => {
          if (state.step < steps.length - 1) {
            state.step += 1;
            paintStep();
          } else {
            markDone(course.id, lesson.slug, true);
            paintStep();
            if (next) navigate(lessonHref(course, next.slug));
            else navigate(courseHref(course));
          }
        };
      }
    }

    /* Timeline state */
    const stepsEl = timeline?.querySelectorAll(".timeline__steps li");
    if (stepsEl) {
      stepsEl.forEach((li, i) => {
        li.classList.toggle("is-current", i === state.step);
        li.classList.toggle("is-done", i < state.step);
      });
    }
    const fill = document.getElementById("tl-fill");
    if (fill) {
      fill.style.width = steps.length > 1 ? `${(state.step / (steps.length - 1)) * 100}%` : "0%";
    }
    const count = document.getElementById("tl-count");
    if (count) {
      count.textContent = t("lesson.step", { i: state.step + 1, n: steps.length });
    }

    /* Goals state */
    const goalItems = goals?.querySelectorAll("li");
    if (goalItems) {
      goalItems.forEach((li, i) => {
        const hit = state.step >= i;
        li.classList.toggle("is-hit", hit);
        li.querySelector(".check")?.classList.toggle("is-on", hit);
      });
    }
  }

  paintStep();

  /* Timeline click */
  timeline?.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-step]");
    if (!btn) return;
    state.step = Number(btn.dataset.step);
    paintStep();
  });

  /* Replay + pause */
  const replayBtn = document.getElementById("replay");
  if (replayBtn) {
    replayBtn.onclick = () => {
      const step = steps[state.step];
      if (!step || !stage) return;
      stage.classList.add("swapping");
      window.setTimeout(() => {
        stage.innerHTML = renderScene(step.scene, state.lang);
        stage.classList.remove("swapping");
      }, 120);
    };
  }

  const pauseBtn = document.getElementById("pause");
  if (pauseBtn) {
    pauseBtn.onclick = () => {
      state.paused = !state.paused;
      pauseBtn.classList.toggle("is-off", state.paused);
      document.body.classList.toggle("is-paused", state.paused);
    };
  }

  /* Progress footer — a small strip under the timeline */
  const foot = document.getElementById("lesson-progress-foot");
  if (foot) {
    foot.innerHTML = `
      <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
      <span class="progress-text">${idx + 1} / ${lessons.length}</span>
      <span class="done-badge ${completed ? "" : "hidden"}">✓ ${t("lesson.done")}</span>`;
  }
}

/** One-line takeaway shown in the KEY IDEA callout. */
function keyIdeaFor(step, steps) {
  if (step.note) return step.note;
  if (step.formula) {
    return isBangla()
      ? `মূল সম্পর্ক: ${step.formula}`
      : `The relationship that matters: ${step.formula}`;
  }
  const first = steps[0]?.body || "";
  const trimmed = first.length > 130 ? `${first.slice(0, 127)}…` : first;
  return trimmed;
}

/** Bangla names for the HUD metric chips. */
const METRIC_LABELS_BN = {
  MIN: "মিনিট",
  STEPS: "ধাপ",
  SERVERS: "সার্ভার",
  "SINGLE POINT OF FAILURE": "একক ব্যর্থতার বিন্দু",
  SHARDS: "শার্ড",
  "CROSS-SHARD QUERY": "ক্রস-শার্ড কোয়েরি",
  "YOU KEEP": "যা থাকবে",
  THROUGHPUT: "থ্রুপুট",
  UPSIDE: "উপসাইড",
  NODES: "নোড",
  "KEYS TO CHECK": "যেসব কী দেখবেন",
  "SECRET SIZE": "সিক্রেটের আকার",
  VOLTS: "ভোল্ট",
  CURRENT: "কারেন্ট",
  SUPPLY: "সাপ্লাই",
  "RCD TRIP": "আরসিডি ট্রিপ",
};

/** Bangla names for the metric chip values that are words, not numbers. */
const METRIC_VALUES_BN = {
  none: "নেই",
  slower: "ধীর",
  "2 of 3": "৩ এর ২ টি",
  "1 server": "১ সার্ভার",
  "1 machine": "১ মেশিন",
};

/** Metric chips shown above the diagram. */
function lessonMetrics(course, lesson, steps) {
  const minutes = estimateMinutes(steps);
  const bn = isBangla();
  const out = [
    { label: "MIN", value: String(minutes), level: "none" },
    { label: "STEPS", value: String(steps.length), level: "none" },
  ];

  if (course.id === "system-design") {
    if (lesson.slug === "load-balancing" || lesson.slug === "autoscaling") {
      out.push({ label: "SERVERS", value: "3", level: "good" });
      out.push({ label: "SINGLE POINT OF FAILURE", value: "none", level: "good" });
    } else if (lesson.slug === "sharding" || lesson.slug === "partitioning") {
      out.push({ label: "SHARDS", value: "3", level: "none" });
      out.push({ label: "CROSS-SHARD QUERY", value: "slower", level: "warn" });
    } else if (lesson.slug === "cap") {
      out.push({ label: "YOU KEEP", value: "2 of 3", level: "warn" });
    } else if (lesson.slug === "one-server" || lesson.slug === "vertical-scale") {
      out.push({ label: "THROUGHPUT", value: "1 server", level: "warn" });
      out.push({ label: "UPSIDE", value: "1 machine", level: "bad" });
    } else {
      out.push({ label: "NODES", value: String(Math.min(9, steps.length)), level: "none" });
    }
  } else if (course.id === "well-kept-secrets") {
    out.push({ label: "KEYS TO CHECK", value: "26", level: "warn" });
    out.push({ label: "SECRET SIZE", value: "128-bit", level: "good" });
  } else if (course.id === "electronics-101") {
    out.push({ label: "VOLTS", value: "9 V", level: "none" });
    out.push({ label: "CURRENT", value: "30 mA", level: "good" });
  } else {
    out.push({ label: "SUPPLY", value: "230 V", level: "none" });
    out.push({ label: "RCD TRIP", value: "30 mA", level: "good" });
  }

  return out.slice(0, 4).map((m) => ({
    ...m,
    label: bn ? METRIC_LABELS_BN[m.label] || m.label : m.label,
    value: bn ? METRIC_VALUES_BN[m.value] || m.value : m.value,
  }));
}

/** Legend rows for the diagram. */
const SCENE_LEGENDS = {
  default: `<span><i></i>request</span><span><i class="is-green"></i>response</span>`,
  "single-server": `<span><i></i>request</span><span><i class="is-green"></i>response</span>`,
  "load-balancing": `<span><i></i>request</span><span><i class="is-green"></i>healthy</span><span><i class="is-dash"></i>failed</span>`,
  "cache-layers": `<span><i></i>request</span><span><i class="is-green"></i>hit</span><span><i class="is-rust"></i>miss</span>`,
  "cache-stampede": `<span><i class="is-rust"></i>cache down</span><span><i></i>straight to the database</span>`,
  sharding: `<span><i></i>key → shard</span><span><i class="is-green"></i>hash match</span>`,
  consistency: `<span><i class="is-green"></i>in sync</span><span><i class="is-rust"></i>lagging</span>`,
  partition: `<span><i class="is-dash"></i>network partition</span>`,
  "consensus-leader": `<span><i class="is-green"></i>leader → followers</span><span><i></i>majority commit</span>`,
  caesar: `<span><i></i>plain</span><span><i class="is-green"></i>cipher</span>`,
  frequency: `<span><i></i>letter frequency</span>`,
  "tls-handshake": `<span><i></i>handshake</span><span><i class="is-green"></i>encrypted</span>`,
  blockchain: `<span><i></i>previous hash</span><span><i class="is-green"></i>proof of work</span>`,
  quantum: `<span><i class="is-green"></i>still safe</span><span><i class="is-rust"></i>broken</span>`,
  "ohms-law": `<span><i class="is-green"></i>current flow</span>`,
  resistor: `<span><i></i>current path</span>`,
  capacitor: `<span><i class="is-green"></i>charging</span>`,
  "logic-gates": `<span><i class="is-green"></i>output</span>`,
  transistor: `<span><i class="is-green"></i>controlled current</span>`,
  "wiring-lamp": `<span><i class="is-green"></i>live</span><span><i></i>neutral</span>`,
  rcd: `<span><i class="is-green"></i>balanced</span><span><i class="is-rust"></i>imbalance</span>`,
  "consumer-unit": `<span><i class="is-green"></i>live</span><span><i></i>neutral</span>`,
  "two-way": `<span><i class="is-green"></i>live</span><span><i></i>strap</span>`,
};

/** Bangla names for the diagram legend rows. */
const LEGEND_LABELS_BN = {
  request: "অনুরোধ",
  response: "সাড়া",
  healthy: "সঠিক",
  failed: "ব্যর্থ",
  hit: "পাওয়া গেছে",
  miss: "পাওয়া যায়নি",
  "cache down": "ক্যাশ বন্ধ",
  "straight to the database": "সরাসরি ডেটাবেসে",
  "key → shard": "কী → শার্ড",
  "hash match": "হ্যাশ মিল",
  "in sync": "সিঙ্ক আছে",
  lagging: "পিছিয়ে",
  "network partition": "নেটওয়ার্ক বিভাজন",
  "leader → followers": "লিডার → ফলোয়ার",
  "majority commit": "সংখ্যাগরিষ্ঠ কমিট",
  plain: "সাধারণ",
  cipher: "এনক্রিপ্টেড",
  "letter frequency": "অক্ষরের প্রত্যয়",
  handshake: "হ্যান্ডশেক",
  encrypted: "এনক্রিপ্টেড",
  "previous hash": "আগের হ্যাশ",
  "proof of work": "প্রুফ অব ওয়ার্ক",
  "still safe": "এখনো নিরাপদ",
  broken: "ভাঙা",
  "current flow": "বিদ্যুৎ প্রবাহ",
  "current path": "বিদ্যুৎের পথ",
  charging: "চার্জ হচ্ছে",
  output: "আউটপুট",
  "controlled current": "নিয়ন্ত্রিত বিদ্যুৎ",
  live: "লাইভ",
  neutral: "নিউট্রাল",
  balanced: "সুষম",
  imbalance: "অসম",
  strap: "স্ট্র্যাপ",
};

/** Swap the English legend words for their Bangla names. */
function translateLegend(html) {
  let out = html;
  for (const [en, bn] of Object.entries(LEGEND_LABELS_BN)) {
    out = out.split(`>${en}<`).join(`>${bn}<`);
  }
  return out;
}

/* ==========================================================================
   Search overlay
   ========================================================================== */

let searchSelection = 0;
let searchResults = [];

function openSearch() {
  const overlay = document.getElementById("search-overlay");
  if (!overlay) return;
  overlay.hidden = false;
  const input = document.getElementById("search-input");
  if (input) {
    input.value = "";
    window.setTimeout(() => input.focus(), 30);
  }
  renderSearchResults("");
}

function closeSearch() {
  const overlay = document.getElementById("search-overlay");
  if (overlay) overlay.hidden = true;
}

function renderSearchResults(query) {
  const list = document.getElementById("search-results");
  const empty = document.getElementById("search-empty");
  if (!list) return;

  const q = query.trim().toLowerCase();
  const entries = [];

  for (const course of COURSES) {
    for (const chapter of course.chapters) {
      for (const lesson of chapter.lessons) {
        const title = lessonTitle(lesson, course.id);
        // Search the English names as well, so a learner can find a lesson by
        // its original name even while reading the Bangla interface.
        const haystack =
          (`${title} ${lesson.title} ${chapterTitle(chapter)} ${chapter.title} ` +
            `${courseTitle(course)} ${course.title}`).toLowerCase();
        if (!q || haystack.includes(q)) {
          entries.push({
            kind: "lesson",
            title,
            meta: `${courseTitle(course)} · ${chapterTitle(chapter)}`,
            href: lessonHref(course, lesson.slug),
          });
        }
      }
    }
  }

  // Concepts: chapter and course names
  if (q) {
    for (const course of COURSES) {
      const names = `${courseTitle(course)} ${course.title} ${courseTagline(course)} ${course.tagline}`;
      if (names.toLowerCase().includes(q)) {
        entries.unshift({
          kind: "concept",
          title: courseTitle(course),
          meta: courseTagline(course),
          href: courseHref(course),
        });
      }
    }
  }

  searchResults = entries.slice(0, 40);
  searchSelection = 0;

  if (!searchResults.length) {
    list.innerHTML = "";
    if (empty) empty.hidden = false;
    return;
  }
  if (empty) empty.hidden = true;

  list.innerHTML = searchResults
    .map(
      (r, i) => `
    <li><a class="sx__item ${i === 0 ? "is-sel" : ""}" data-href="${r.href}" data-idx="${i}">
      <span class="sx__icon ${r.kind === "lesson" ? "sx__icon--lesson" : ""}">${
        r.kind === "lesson" ? "▸" : "◆"
      }</span>
      <span class="sx__text">
        <span class="sx__title">${r.title}</span>
        <span class="sx__meta">${r.meta}</span>
      </span>
      <span class="sx__kind">${r.kind}</span>
    </a></li>`,
    )
    .join("");

  list.querySelectorAll(".sx__item").forEach((item) => {
    item.onclick = () => {
      navigate(item.dataset.href);
      closeSearch();
    };
  });
}

function moveSearchSelection(delta) {
  if (!searchResults.length) return;
  searchSelection = (searchSelection + delta + searchResults.length) % searchResults.length;
  const items = document.querySelectorAll(".sx__item");
  items.forEach((item, i) => item.classList.toggle("is-sel", i === searchSelection));
  const active = items[searchSelection];
  if (active) active.scrollIntoView({ block: "nearest" });
}

/* ==========================================================================
   Chat
   ========================================================================== */

function renderChatHeader() {
  const title = document.getElementById("chat-title");
  if (title) title.textContent = state.t("chat.title");
  const sub = document.getElementById("chat-sub");
  if (sub) sub.textContent = state.t("chat.sub");
  const input = document.getElementById("chat-input-field");
  if (input) input.placeholder = state.t("chat.placeholder");
  const fab = document.getElementById("chat-fab-label");
  if (fab) fab.textContent = state.t("chat.open");
}

function openChat(focus = false) {
  const panel = document.getElementById("chat-panel");
  const fab = document.getElementById("chat-fab");
  if (!panel) return;
  panel.hidden = false;
  fab?.setAttribute("hidden", "");
  ensureGreeting();
  if (focus) {
    window.setTimeout(() => document.getElementById("chat-input-field")?.focus(), 60);
  }
}

function closeChat() {
  const panel = document.getElementById("chat-panel");
  const fab = document.getElementById("chat-fab");
  if (!panel) return;
  panel.hidden = true;
  fab?.removeAttribute("hidden");
}

function ensureGreeting() {
  const log = document.getElementById("chat-log");
  if (!log || log.dataset.greeted) return;
  log.dataset.greeted = "1";
  appendMessage("bot", state.t("chat.greeting"));
  renderSuggestions();
}

function renderSuggestions() {
  const wrap = document.getElementById("chat-suggest");
  if (!wrap) return;
  wrap.innerHTML = suggestions(state.lang)
    .map((s) => `<button class="suggest">${s}</button>`)
    .join("");
  wrap.querySelectorAll(".suggest").forEach((btn) => {
    btn.onclick = () => sendMessage(btn.textContent);
  });
}

function appendMessage(who, text) {
  const log = document.getElementById("chat-log");
  if (!log) return;
  const div = document.createElement("div");
  div.className = `msg ${who}`;
  // Supports **bold** and /route links
  div.innerHTML = escapeHTML(text)
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(
      /(\/lesson\/[\w-]+\/[\w-]+|\/course\/[\w-]+)/g,
      '<a href="#$1">$1</a>',
    );
  log.appendChild(div);
  log.scrollTop = log.scrollHeight;
  return div;
}

function escapeHTML(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function sendMessage(text) {
  const value = String(text || "").trim();
  if (!value) return;

  appendMessage("user", value);

  const log = document.getElementById("chat-log");
  const typing = document.createElement("div");
  typing.className = "msg bot";
  typing.innerHTML = '<span class="typing"><i></i><i></i><i></i></span>';
  log?.appendChild(typing);
  log?.scrollTo({ top: log.scrollHeight, block: "end" });

  window.setTimeout(() => {
    typing.remove();
    const reply = answer(value, state.lang);
    appendMessage("bot", reply.text);
    renderSuggestions();
  }, 380);
}

/* ==========================================================================
   Event wiring
   ========================================================================== */

function wireEvents() {
  // Language menu
  const langBtn = document.getElementById("lang-btn");
  const langPop = document.getElementById("lang-pop");
  langBtn?.addEventListener("click", (e) => {
    e.stopPropagation();
    const open = langPop?.hasAttribute("hidden");
    toggleMenus(open ? "lang" : null);
  });
  langPop?.addEventListener("click", (e) => {
    const item = e.target.closest("[data-lang]");
    if (!item) return;
    applyLang(item.dataset.lang);
    toggleMenus(null);
  });

  // About-me popover (sidebar foot)
  const aboutBtn = document.getElementById("about-btn");
  const aboutPop = document.getElementById("about-pop");
  aboutBtn?.addEventListener("click", (e) => {
    e.stopPropagation();
    if (!aboutPop) return;
    const opening = aboutPop.hidden;
    aboutPop.hidden = !opening;
    aboutBtn.setAttribute("aria-expanded", String(opening));
  });
  aboutPop?.addEventListener("click", (e) => e.stopPropagation());

  // Theme toggle
  const themeBtn = document.getElementById("theme-btn");
  themeBtn?.addEventListener("click", () => {
    applyTheme(state.theme === "dark" ? "light" : "dark");
  });

  // Close menus on outside click
  document.addEventListener("click", () => {
    toggleMenus(null);
    closeAbout();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      toggleMenus(null);
      closeAbout();
      closeChat();
      closeSearch();
      document.documentElement.classList.remove("is-drawer");
    }
  });

  // Search
  const searchBtn = document.getElementById("search-btn");
  searchBtn?.addEventListener("click", () => openSearch());
  document.getElementById("search-backdrop")?.addEventListener("click", () => closeSearch());
  document.getElementById("search-clear")?.addEventListener("click", () => {
    const input = document.getElementById("search-input");
    if (input) {
      input.value = "";
      input.focus();
    }
    renderSearchResults("");
  });
  document.getElementById("search-input")?.addEventListener("input", (e) => {
    renderSearchResults(e.target.value);
  });

  // Top-nav tabs. Practice/Blueprints/Cheatsheets belong to System Design:
  // from another course's page they show a coming-soon toast instead.
  document.getElementById("top-nav")?.addEventListener("click", (e) => {
    const btn = e.target.closest(".nav__item");
    if (!btn) return;
    const section = btn.dataset.nav;
    if (SECTIONS.has(section)) {
      const courseId = state.route.params?.courseId;
      if (courseId && courseId !== "system-design") {
        showComingSoon(section);
        return;
      }
    }
    if (section === "learn") navigate("#/");
    else if (section) navigate(`#/${section}`);
  });

  // Sidebar: expand a chapter
  document.getElementById("course-nav")?.addEventListener("click", (e) => {
    const head = e.target.closest(".mod__head");
    if (!head) return;
    const id = head.dataset.mod;
    if (state.openMods.has(id)) state.openMods.delete(id);
    else state.openMods.add(id);
    const section = head.closest(".mod");
    if (section) {
      const open = section.classList.toggle("is-open");
      head.setAttribute("aria-expanded", String(open));
    }
  });

  // Sidebar: progress panel expansion
  document.getElementById("progress-panel")?.addEventListener("click", (e) => {
    const head = e.target.closest(".progress__head");
    if (!head) return;
    const panel = head.closest(".progress");
    if (panel) {
      const open = panel.classList.toggle("is-open");
      head.setAttribute("aria-expanded", String(open));
    }
  });

  // Drawer
  document.getElementById("drawer-close")?.addEventListener("click", () => {
    document.documentElement.classList.remove("is-drawer");
  });
  document.getElementById("drawer-backdrop")?.addEventListener("click", () => {
    document.documentElement.classList.remove("is-drawer");
  });

  // Chat
  document.getElementById("chat-fab")?.addEventListener("click", () => openChat(true));
  document.getElementById("chat-close")?.addEventListener("click", closeChat);

  const chatForm = document.getElementById("chat-form");
  chatForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const field = document.getElementById("chat-input-field");
    const value = field?.value || "";
    if (field) field.value = "";
    sendMessage(value);
  });

  // Landing pickers + course buttons (delegated)
  document.addEventListener("click", (e) => {
    const pick = e.target.closest(".pick");
    if (pick) {
      const topic = pick.dataset.topic;
      const course = COURSES.find((c) => c.topics.includes(topic));
      if (course) {
        const lessons = lessonsOf(course.id);
        const nextUnread =
          lessons.find((l) => !isDone(course.id, l.slug)) || lessons[0];
        navigate(lessonHref(course, nextUnread.slug));
      }
      return;
    }

    const courseBtn = e.target.closest("[data-course]");
    if (courseBtn) {
      navigate(courseHref(courseBtn.dataset.course));
      return;
    }

    const ctaPrimary = e.target.closest("#cta-primary");
    if (ctaPrimary) {
      document.getElementById("picker")?.scrollIntoView({ behavior: "smooth" });
      return;
    }

    const ctaSecondary = e.target.closest("#cta-secondary");
    if (ctaSecondary) {
      document.getElementById("courses")?.scrollIntoView({ behavior: "smooth" });
    }
  });

  // Keyboard: arrows move between steps, R replays, Space pauses
  document.addEventListener("keydown", (e) => {
    const tag = document.activeElement?.tagName;
    const typing = tag === "INPUT" || tag === "TEXTAREA";

    // Ctrl/Cmd+K opens search from anywhere
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      openSearch();
      return;
    }

    // Search overlay navigation — handled before the typing guard because the
    // input is focused the whole time the overlay is open.
    const overlay = document.getElementById("search-overlay");
    if (overlay && !overlay.hidden) {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        moveSearchSelection(1);
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        moveSearchSelection(-1);
      } else if (e.key === "Enter") {
        e.preventDefault();
        const target = searchResults[searchSelection];
        if (target) {
          navigate(target.href);
          closeSearch();
        }
      }
      return;
    }

    if (typing) return;

    // Escape exits the stage fullscreen (lesson shell or practice stage)
    if (e.key === "Escape" && document.querySelector(".stage.is-full")) {
      document.querySelector(".stage.is-full #expand")?.click();
      return;
    }

    if (state.route.name !== "lesson") return;

    if (e.key === "ArrowRight") {
      document.getElementById("next")?.click();
    } else if (e.key === "ArrowLeft") {
      document.getElementById("back")?.click();
    } else if (e.key.toLowerCase() === "r") {
      document.getElementById("replay")?.click();
    } else if (e.key === "0") {
      document.getElementById("fit")?.click();
    } else if (e.code === "Space") {
      e.preventDefault();
      document.getElementById("pause")?.click();
    }
  });

  // Hash routing
  window.addEventListener("hashchange", handleRoute);
}

function toggleMenus(which) {
  const langPop = document.getElementById("lang-pop");
  const langBtn = document.getElementById("lang-btn");
  if (which === "lang") {
    langPop?.removeAttribute("hidden");
    langBtn?.setAttribute("aria-expanded", "true");
  } else {
    langPop?.setAttribute("hidden", "");
    langBtn?.setAttribute("aria-expanded", "false");
  }
}

/* ==========================================================================
   Boot
   ========================================================================== */

function boot() {
  initTheme();
  wireEvents();

  // Keep the layout tier (and therefore the System Design sheet variants)
  // in sync with the viewport, exactly like the reference app.
  const FRAME = { w: 1672, h: 920 };
  let layoutRaf = 0;
  const syncLayout = () => {
    layoutRaf = 0;
    const w = window.innerWidth;
    const h = window.innerHeight;
    const tier =
      w >= 1200 && h >= 560 ? "desktop" : w >= 960 && h >= 600 ? "tablet" : "stack";
    document.documentElement.setAttribute("data-layout", tier);

    // Desktop renders a fixed 1672x920 frame and scales it, so the lesson
    // sheet keeps the reference proportions at every window size.
    const win = document.querySelector(".window");
    if (win) {
      if (tier === "desktop") {
        const zoom = Math.min(1, w / FRAME.w, h / FRAME.h);
        win.style.zoom = String(zoom);
        win.style.width = `${w / zoom}px`;
        win.style.height = `${h / zoom}px`;
      } else {
        win.style.zoom = "";
        win.style.width = "";
        win.style.height = "";
      }
    }

    if (state.route.name === "lesson" && state.route.params.courseId === "system-design") {
      refitStage();
    }
  };
  syncLayout();
  window.addEventListener("resize", () => {
    if (!layoutRaf) layoutRaf = requestAnimationFrame(syncLayout);
  });

  const lang = detect();
  state.lang = lang;
  state.t = makeT(lang);
  document.documentElement.setAttribute("lang", lang);
  document.documentElement.setAttribute("dir", isRTL(lang) ? "rtl" : "ltr");

  const m = meta(lang);
  for (const btn of document.querySelectorAll(".lang-label")) {
    btn.textContent = m.code.toUpperCase();
  }
  const drawer = document.getElementById("lang-btn-2");
  if (drawer) {
    const code = drawer.querySelector(".lang__code");
    if (code) code.textContent = m.native;
  }

  handleRoute();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", boot);
} else {
  boot();
}
