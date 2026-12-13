/* ==========================================================================
   System Design course
   --------------------------------------------------------------------------
   Built from the reference course registry so the modules, lesson order and
   titles are exactly the same as the original site (9 modules, 40 lessons).
   ========================================================================== */

import { course as MODULES, lessons as LESSONS } from "./engine.js";

export { LESSONS, MODULES };

export const SD_DESCRIPTION =
  "Learn how a service stays fast and available when millions of people use it at once. Trace one request from browser to database and back, then build the ideas that make systems scale: load balancers, caches, shards, queues, replicas and consensus.";

/** The System Design course in the shape the rest of the site expects. */
export const SD_COURSE = {
  id: "system-design",
  slug: "system-design",
  title: "System Design",
  tagline: "How big systems work",
  topics: ["system-design"],
  level: "beginner",
  accent: "green",
  art: "nodes",
  description: SD_DESCRIPTION,
  chapters: MODULES.map((mod) => ({
    id: mod.id,
    title: mod.title,
    num: mod.num,
    color: mod.color,
    lessons: mod.lessons.map((l) => ({ slug: l.id, title: l.title })),
  })),
};

/** True when a course id is the System Design course. */
export function isSdCourse(id) {
  return id === "system-design";
}
