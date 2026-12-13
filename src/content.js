/* ==========================================================================
   Content resolution
   --------------------------------------------------------------------------
   The English lesson text lives in src/lessons.js. The Bangla translation
   lives in src/content-bn.js. This module picks the right one for the active
   language and fills in anything the translation does not cover, so a lesson
   never renders a blank and the English original is never lost.
   ========================================================================== */

import { LESSONS, genericLesson } from "./lessons.js";
import { LESSON_INDEX } from "./courses.js";
import {
  LESSON_CONTENT_BN,
  GENERIC_TITLES_BN,
  GENERIC_BODIES_BN,
  GENERIC_STEPS_BN,
  LESSONS_BN,
  lessonTitleBn,
} from "./content-bn.js";

/** Fill `{name}` placeholders in a translated string. */
function fill(str, vars) {
  if (!vars) return str;
  return str.replace(/\{(\w+)\}/g, (m, name) =>
    vars[name] === undefined ? m : String(vars[name]),
  );
}

/**
 * Build the Bangla version of a generated lesson.
 *
 * The generated lessons share five step shapes; only the topic name changes
 * from one lesson to the next, so the whole family translates from a single
 * template set.
 */
function genericLessonBn(courseId, lesson) {
  // The topic name goes into every step, so it has to be the Bangla title.
  const topic = lessonTitleBn(courseId, lesson.slug) || lesson.title;
  const intro = GENERIC_BODIES_BN[courseId] || "ধাপে ধাপে এটি কীভাবে কাজ করে তা দেখা।";
  const vars = { topic };

  return {
    intro,
    steps: GENERIC_STEPS_BN.map((s) => ({
      title: fill(s.title, vars),
      body: fill(s.body, vars),
      scene: courseId === "system-design" ? "single-server" : "concept-map",
    })),
  };
}

/**
 * Get lesson content in the requested language.
 *
 * @param {string} courseId
 * @param {string} lessonSlug
 * @param {string} lang  a language code; anything but "bn" returns English
 */
export function getContent(courseId, lessonSlug, lang = "en") {
  const key = `${courseId}/${lessonSlug}`;
  const meta = LESSON_INDEX.get(key);

  if (lang === "bn") {
    const bn = LESSON_CONTENT_BN[key];
    if (bn) return bn;
    if (meta) return genericLessonBn(courseId, meta);
    // No metadata means there is no such lesson — fall through to English.
  }

  const bespoke = LESSONS[key];
  if (bespoke) return bespoke;
  if (!meta) return null;
  return genericLesson(courseId, meta);
}

/** The Bangla course titles and taglines, when a translation exists. */
export { COURSES_BN, CHAPTERS_BN, GENERIC_TITLES_BN } from "./content-bn.js";
export { LESSONS_BN, lessonTitleBn };
