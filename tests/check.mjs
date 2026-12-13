/* Node test harness — exercises the pure logic modules. Run: node tests/check.mjs */

import fs from "node:fs";
import vm from "node:vm";
import { COURSES, LESSON_INDEX, lessonsOf, getCourse, getLesson, TOTAL_LESSONS } from "../src/courses.js";
import { getLessonContent, BESPOKE_COUNT } from "../src/lessons.js";
import { renderScene, SCENE_IDS } from "../src/scenes.js";
import { normalize, isRTL, LANGS } from "../src/i18n.js";
import { answer, suggestions } from "../src/chat.js";

let pass = 0;
let fail = 0;
const failures = [];

function check(name, cond, detail = "") {
  if (cond) {
    pass += 1;
  } else {
    fail += 1;
    failures.push(`${name}${detail ? ` — ${detail}` : ""}`);
  }
}

/* ---------------------------------------------------------------- courses */
check("2 courses registered", COURSES.length === 2, `got ${COURSES.length}`);

let slugs = new Set();
let dupes = [];
for (const c of COURSES) {
  for (const ch of c.chapters) {
    for (const l of ch.lessons) {
      const key = `${c.id}/${l.slug}`;
      if (slugs.has(key)) dupes.push(key);
      slugs.add(key);
    }
  }
}
check("no duplicate lesson routes", dupes.length === 0, dupes.join(", "));

check("every course has chapters", COURSES.every((c) => c.chapters.length > 0));
check("every course has a description", COURSES.every((c) => (c.description || "").length > 40));
check("every course has an accent", COURSES.every((c) => ["green", "violet", "orange", "mint"].includes(c.accent)));
check("every course has a topic", COURSES.every((c) => c.topics?.length > 0));
check("lesson count matches index", TOTAL_LESSONS === LESSON_INDEX.size, `${TOTAL_LESSONS} vs ${LESSON_INDEX.size}`);

const sdLessons = lessonsOf("system-design").length;
const wksLessons = lessonsOf("well-kept-secrets").length;
check("system-design has 40 lessons", sdLessons === 40, `got ${sdLessons}`);
check("well-kept-secrets has 80 lessons", wksLessons === 80, `got ${wksLessons}`);
check("total lessons = 120", TOTAL_LESSONS === 120, `got ${TOTAL_LESSONS}`);

/* ---------------------------------------------------------------- lessons */
let emptySteps = [];
let emptyBodies = [];
for (const key of LESSON_INDEX.keys()) {
  const [courseId, slug] = key.split("/");
  const content = getLessonContent(courseId, slug);
  if (!content || !Array.isArray(content.steps) || content.steps.length === 0) {
    emptySteps.push(key);
    continue;
  }
  content.steps.forEach((s, i) => {
    if (!s.title || !s.body) emptyBodies.push(`${key}#${i}`);
    if (s.scene && !SCENE_IDS.includes(s.scene)) emptyBodies.push(`${key}#${i} bad scene:${s.scene}`);
  });
}
check("every lesson has steps", emptySteps.length === 0, emptySteps.slice(0, 5).join(", "));
check("every step has title+body+valid scene", emptyBodies.length === 0, emptyBodies.slice(0, 5).join(", "));
check("bespoke content exists", BESPOKE_COUNT >= 15, `got ${BESPOKE_COUNT}`);

/* ---------------------------------------------------------------- scenes */
let badScenes = [];
for (const id of SCENE_IDS) {
  const svg = renderScene(id);
  if (!svg.includes("<svg") || !svg.includes("</svg>")) badScenes.push(id);
  if (svg.includes("undefined") || svg.includes("NaN")) badScenes.push(`${id}(undef)`);
}
check("all scenes render valid svg", badScenes.length === 0, badScenes.join(", "));
check("scene count >= 20", SCENE_IDS.length >= 20, `got ${SCENE_IDS.length}`);

/* ---------------------------------------------------------------- i18n */
const normCases = [
  ["bn", "bn"], ["BN", "bn"], ["bn-IN", "bn"], ["bn-BD", "bn"],
  ["en-GB", "en"], ["xx", null], ["", null], [null, null],
  ["ar", null], ["es", null], ["zh-CN", null], ["fr-CA", null],
];
for (const [input, expected] of normCases) {
  check(`normalize(${input}) = ${expected}`, normalize(input) === expected, `got ${normalize(input)}`);
}
check("ar is no longer offered", isRTL("ar") === false);
check("removed languages are not offered", LANGS.length === 2 && LANGS.every((l) => l.code === "en" || l.code === "bn"));
check("bn is not RTL", isRTL("bn") === false);
check("en is not RTL", isRTL("en") === false);

/* ---------------------------------------------------------------- chat */
const chatCases = [
  ["Where should I start?", /Start with/i],
  ["explain load balancing", /load balancing|load balancer/i],
  ["what is a capacitor", /capacitor/i],
  ["how does an RCD work", /RCD/i],
  ["what is the CAP theorem", /CAP|consistency/i],
  ["how does https work", /TLS|handshake|encrypt/i],
  ["tell me about bitcoin", /blockchain|hash/i],
  ["quantum computers", /Shor|quantum/i],
  ["voltage current resistance", /Ohm|V = I/i],
  ["logic gates", /AND|NAND/i],
  ["distribution board", /consumer unit|breaker/i],
  ["two way switch", /two-way|strap/i],
  ["transistor", /base|collector|gain/i],
  ["odmoss law", /Ohm|V = I/i],
  ["capacitor", /capacitor/i],
];
for (const [q, re] of chatCases) {
  const a = answer(q, "en");
  check(`chat: "${q}"`, re.test(a.text), a.text.slice(0, 90));
}

const bnAnswers = answer("লোড ব্যালান্সিং ব্যাখ্যা করো", "bn");
check("chat answers in Bangla", /[ঀ-৿]/.test(bnAnswers.text), bnAnswers.text.slice(0, 80));
const bnCap = answer("ক্যাপাসিটর কী?", "bn");
check("chat: Bangla capacitor", /[ঀ-৿]/.test(bnCap.text), bnCap.text.slice(0, 80));
const bnStart = answer("আমি কোথা থেকে শুরু করব?", "bn");
check("chat: Bangla start", /[ঀ-৿]/.test(bnStart.text), bnStart.text.slice(0, 80));

const fallback = answer("asdfqwerzxcv", "en");
check("chat: unknown falls back", /don't have that/i.test(fallback.text));
check("chat: suggestions non-empty", suggestions("en").length === 4);
check("chat: bn suggestions non-empty", suggestions("bn").length === 4);
check("chat: suggestion text is Bangla", /[ঀ-৿]/.test(suggestions("bn")[0]));

/* ---------------------------------------------------------------- routing */
check("getCourse by id", getCourse("system-design")?.id === "system-design");
check("getCourse by slug", getCourse("well-kept-secrets")?.id === "well-kept-secrets");
check("getCourse unknown returns null", getCourse("nope") === null);
check("getLesson resolves", getLesson("system-design", "load-balancing")?.title === "Load Balancing");
check("getLesson unknown returns null", getLesson("system-design", "nope") === null);

/* ---------------------------------------------------------------- bangla content */
/* Every hand-written English lesson must have a Bangla counterpart with the
   same number of steps, and every generated lesson must resolve to Bangla
   content rather than falling through to the English original. */
import { LESSONS } from "../src/lessons.js";
import { LESSON_CONTENT_BN, LESSONS_BN, CHAPTERS_BN, COURSES_BN, lessonTitleBn } from "../src/content-bn.js";
import { getContent } from "../src/content.js";

const bnProblems = [];
for (const [key, en] of Object.entries(LESSONS)) {
  const bn = LESSON_CONTENT_BN[key];
  if (!bn) {
    bnProblems.push(`missing translation for ${key}`);
    continue;
  }
  if (!bn.intro) bnProblems.push(`${key} has no intro`);
  if ((en.steps || []).length !== (bn.steps || []).length) {
    bnProblems.push(
      `${key} step count en=${(en.steps || []).length} bn=${(bn.steps || []).length}`,
    );
    continue;
  }
  for (let i = 0; i < en.steps.length; i += 1) {
    const s = bn.steps[i];
    if (!s.title || !s.body) bnProblems.push(`${key}[${i}] is incomplete`);
  }
}
check("every bespoke lesson has a bangla translation", bnProblems.length === 0, bnProblems.join("; "));

/* Every lesson in the index must have a Bangla title, and every chapter and
   course must be translated as well. */
const bnTitleProblems = [];
for (const [key, meta] of LESSON_INDEX) {
  if (!LESSONS_BN[meta.slug]) bnTitleProblems.push(key);
}
check("every lesson has a bangla title", bnTitleProblems.length === 0, bnTitleProblems.slice(0, 5).join(", "));

/* A slug used by two courses needs its own wording for each — the shared map
   is keyed by slug alone, so the course-scoped map has to carry the rest. */
const sharedSlugs = new Map();
const sharedProblems = [];
for (const course of COURSES) {
  for (const chapter of course.chapters) {
    for (const lesson of chapter.lessons) {
      const seen = sharedSlugs.get(lesson.slug);
      if (seen && seen !== course.id) {
        const a = lessonTitleBn(seen, lesson.slug);
        const b = lessonTitleBn(course.id, lesson.slug);
        if (!a || !b || a === b) {
          sharedProblems.push(`${lesson.slug}: ${a} vs ${b}`);
        }
      }
      sharedSlugs.set(lesson.slug, course.id);
    }
  }
}
check(
  "shared slugs get distinct bangla titles",
  sharedProblems.length === 0,
  sharedProblems.join(", "),
);

const bnChapterProblems = [];
for (const course of COURSES) {
  for (const chapter of course.chapters) {
    if (!CHAPTERS_BN[chapter.id]) bnChapterProblems.push(chapter.id);
  }
}
check("every chapter has a bangla title", bnChapterProblems.length === 0, bnChapterProblems.join(", "));

const bnCourseProblems = COURSES.filter((c) => !COURSES_BN[c.id]?.title).map((c) => c.id);
check("every course has a bangla title", bnCourseProblems.length === 0, bnCourseProblems.join(", "));

/* A generated lesson must produce Bangla body text, not the English original. */
const generated = getContent("system-design", "sql-nosql", "bn");
check("generated lesson resolves in bangla", !!generated);
check(
  "generated lesson body is bangla",
  /[ঀ-৿]/.test(generated?.intro || "") &&
    (generated?.steps || []).every((s) => /[ঀ-৿]/.test(s.title + s.body)),
  (generated?.intro || "").slice(0, 50),
);

/* English must be untouched by the translation layer. */
const english = getContent("system-design", "load-balancing", "en");
check("english lesson still resolves", !!english);
check(
  "english lesson body is not bangla",
  !/[ঀ-৿]/.test(english?.intro || "") &&
    (english?.steps || []).every((s) => !/[ঀ-৿]/.test(s.title + s.body)),
  (english?.intro || "").slice(0, 50),
);

/* An unknown language falls back to English rather than to blank content. */
const unknownLang = getContent("system-design", "load-balancing", "zz");
check("unknown language falls back to english", unknownLang === english);

/* ---------------------------------------------------------------- module parse */
/* Every source file must parse as a real ES module. Node's default script
   parser is more lenient than the browser's module parser, so a plain
   `node --check` can pass on code the browser will reject. */
for (const file of fs.readdirSync(new URL("../src", import.meta.url))) {
  if (!file.endsWith(".js")) continue;
  const code = fs.readFileSync(new URL(`../src/${file}`, import.meta.url), "utf8");
  let err = null;
  try {
    new vm.SourceTextModule(code, { identifier: file });
  } catch (e) {
    err = e;
  }
  check(`${file} parses as an ES module`, !err, err ? err.message : "");
}

/* ---------------------------------------------------------------- report */
console.log(`\n${pass} passed, ${fail} failed\n`);
if (failures.length) {
  console.log("Failures:");
  for (const f of failures) console.log(`  ✗ ${f}`);
  process.exit(1);
}
console.log("All checks passed.");
