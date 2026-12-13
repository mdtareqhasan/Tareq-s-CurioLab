/* ==========================================================================
   Course registry
   ==========================================================================
   Four courses, each with chapters and lessons. Lesson slugs and titles are
   carried over verbatim from the source courses so no content is lost.
   `topic` keys feed the "what do I want to learn" picker and the chatbot.

   System Design comes from src/sd/course.js: its nine modules and forty
   lessons are the reference course's own registry.
   ========================================================================== */

import { SD_COURSE } from "./sd/course.js";
import { WKS_COURSE } from "./wks/course.js";

export const COURSES = [
  /* ---------------------------------------------------------------- */
  SD_COURSE,

  /* ---------------------------------------------------------------- */
  WKS_COURSE,

];

/** Flat map of every lesson, keyed by `courseId/lessonSlug`. */
export const LESSON_INDEX = (() => {
  const map = new Map();
  for (const course of COURSES) {
    for (const chapter of course.chapters) {
      for (const lesson of chapter.lessons) {
        map.set(`${course.id}/${lesson.slug}`, {
          ...lesson,
          courseId: course.id,
          courseSlug: course.slug,
          courseTitle: course.title,
          chapterId: chapter.id,
          chapterTitle: chapter.title,
        });
      }
    }
  }
  return map;
})();

/** Every lesson in a course, flattened. */
export function lessonsOf(courseId) {
  const course = COURSES.find((c) => c.id === courseId);
  if (!course) return [];
  return course.chapters.flatMap((ch) =>
    ch.lessons.map((l) => ({ ...l, chapterId: ch.id, chapterTitle: ch.title })),
  );
}

/** Total lesson count across all courses. */
export const TOTAL_LESSONS = LESSON_INDEX.size;

/** Find a course by id or slug. */
export function getCourse(idOrSlug) {
  return (
    COURSES.find((c) => c.id === idOrSlug) ||
    COURSES.find((c) => c.slug === idOrSlug) ||
    null
  );
}

/* Routes are named after the course's display title, e.g.
   `#/course/Cryptography%20%26%20Digital%20Security`. The internal
   id/slug stays the storage key; old id-based links still resolve. */
export function courseRouteSegment(courseOrId) {
  const course =
    typeof courseOrId === "string" ? getCourse(courseOrId) : courseOrId;
  return encodeURIComponent(course ? course.title : String(courseOrId));
}

/** Resolve a route segment (display name, encoded or not, or legacy id). */
export function resolveCourseRoute(segment) {
  if (!segment) return null;
  let decoded = segment;
  try {
    decoded = decodeURIComponent(segment);
  } catch {
    /* keep the raw segment */
  }
  return (
    COURSES.find((c) => c.title.toLowerCase() === decoded.toLowerCase()) ||
    getCourse(decoded) ||
    getCourse(segment)
  );
}

/** `#/course/<display name>` href for a course. */
export function courseHref(courseOrId) {
  return `#/course/${courseRouteSegment(courseOrId)}`;
}

/** `#/lesson/<display name>/<slug>` href (optional 1-based step). */
export function lessonHref(courseOrId, slug, step) {
  const base = `#/lesson/${courseRouteSegment(courseOrId)}/${slug}`;
  return step ? `${base}/${step}` : base;
}

/** Find a lesson within a course. */
export function getLesson(courseId, lessonSlug) {
  const found = LESSON_INDEX.get(`${courseId}/${lessonSlug}`);
  return found || null;
}

/** Courses matching a picker topic. */
export function coursesByTopic(topic) {
  return COURSES.filter((c) => c.topics.includes(topic));
}

/** Total chapter count across all courses. */
export const TOTAL_CHAPTERS = COURSES.reduce((n, c) => n + c.chapters.length, 0);
