/* ==========================================================================
   Well-Kept Secrets course
   --------------------------------------------------------------------------
   Built from the reference course registry (src/wks/engine.js `course`)
   so the 14 chapters, 80 lesson slugs and titles are exactly the
   reference site's — not an invented subset.
   ========================================================================== */

import { course as CHAPTERS } from "./engine.js";

export const WKS_DESCRIPTION =
  "The machinery that protects secrets — and the ways it fails. Ancient ciphers through to HTTPS, Bitcoin, the power grid, AI and quantum computing, each with its own way of breaking.";

/** The Well-Kept Secrets course in the shape the rest of the site expects. */
export const WKS_COURSE = {
  id: "well-kept-secrets",
  slug: "well-kept-secrets",
  title: "Cryptography & Digital Security",
  tagline: "Why things stay secret",
  topics: ["security"],
  level: "beginner",
  accent: "violet",
  art: "lock",
  description: WKS_DESCRIPTION,
  chapters: CHAPTERS.map((ch) => ({
    id: ch.id,
    title: ch.title,
    num: ch.num,
    color: ch.color,
    summary: ch.summary,
    lessons: ch.lessons.map((l) => ({ slug: l.id, title: l.title })),
  })),
};
