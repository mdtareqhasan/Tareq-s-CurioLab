/* ==========================================================================
   Practice, Blueprints and Cheatsheets — the three reference hubs
   --------------------------------------------------------------------------
   Content is reproduced from the reference course "Designed to Scale" by
   Dilum Sanjaya. Each card links to the lesson here that teaches the idea,
   since this build ships the hubs without the exercise/blueprint/cheatsheet
   detail views.
   ========================================================================== */

import { icon } from "./meta.js";
import { HUB_BN } from "./hub-bn.js";
import { courseRouteSegment } from "../courses.js";

const esc = (s) =>
  String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

const arrow = () => icon("arrowRight", { size: 15, stroke: 2.2 });

const lessonHref = (slug) => `#/lesson/${courseRouteSegment("system-design")}/${slug}`;

/* ------------------------------------------------------------------ */
/* Practice                                                            */
/* ------------------------------------------------------------------ */

/** The four exercise groups, exactly as the reference lays them out. */
export const PRACTICE_SECTIONS = [
  {
    id: "incident",
    tone: "red",
    icon: "siren",
    title: "Fix the incident",
    note: "Something is on fire. Pick a fix and watch what it does to the system.",
  },
  {
    id: "spot",
    tone: "amber",
    icon: "target",
    title: "Spot the weak point",
    note: "The diagram is the question: click the part that gives way.",
  },
  {
    id: "drill",
    tone: "blue",
    icon: "sigma",
    title: "Do the math",
    note: "Quick sums and estimates, with new numbers every round.",
  },
  {
    id: "quiz",
    tone: "green",
    icon: "listChecks",
    title: "Quick check",
    note: "A few questions on one module, with the reason behind each answer.",
  },
];

/** 23 exercises: id, group, copy, lesson to open, and its meta line. */
export const PRACTICE = [
  {
    id: "db-melting",
    section: "incident",
    title: "The database is melting",
    blurb:
      "Product pages take half a second and the database is at 92%. What do you reach for?",
    meta: "Caching · Beginner · 3 min",
    lesson: "caching",
  },
  {
    id: "retry-storm",
    section: "incident",
    title: "The retry storm",
    blurb:
      "Payments had one slow minute. An hour later it still can’t get up. Why, and what stops it?",
    meta: "Timeouts & Retries · Intermediate · 3 min",
    lesson: "timeouts-retries",
  },
  {
    id: "replica-lag",
    section: "incident",
    title: "“I saved it, and it’s gone”",
    blurb:
      "People change their name, reload, and see the old one. Nothing is down. What do you change?",
    meta: "Replication · Intermediate · 3 min",
    lesson: "replication",
  },
  {
    id: "hot-shard",
    section: "incident",
    title: "One shard is melting",
    blurb:
      "Four shards with the same number of users, and one of them is at 98%. A fifth shard won’t save it.",
    meta: "Sharding · Intermediate · 3 min",
    lesson: "sharding",
  },
  {
    id: "poison-message",
    section: "incident",
    title: "The job that kills its workers",
    blurb:
      "Workers crash, restart and crash again while the backlog climbs. Restarting them doesn’t help.",
    meta: "Message Queues · Intermediate · 3 min",
    lesson: "queues",
  },
  {
    id: "half-trip",
    section: "incident",
    title: "A flight, a hotel and no car",
    blurb:
      "Three services, three databases, and a booking that stops two thirds of the way through.",
    meta: "Sagas & Distributed Tx · Intermediate · 3 min",
    lesson: "sagas",
  },
  {
    id: "invoice-1043",
    section: "incident",
    title: "Invoice 1043",
    blurb:
      "A customer changes one number in the address bar and reads another company’s invoice.",
    meta: "Authorization · Beginner · 3 min",
    lesson: "authorization",
  },
  {
    id: "bad-deploy",
    section: "incident",
    title: "A release with a hidden bug",
    blurb:
      "v42 passed every test, and it will crash on real traffic. You choose how it goes out.",
    meta: "CI/CD & Deployments · Intermediate · 3 min",
    lesson: "cicd",
  },
  {
    id: "spof",
    section: "spot",
    title: "Find the single points of failure",
    blurb:
      "Tonight one machine in this system will fail. Which failures take the whole site down?",
    meta: "Redundancy & Failover · Beginner · 2 min",
    lesson: "redundancy",
  },
  {
    id: "bottleneck",
    section: "spot",
    title: "One upgrade to spend",
    blurb:
      "Latency is up sevenfold and you can double one part of the system. Which one?",
    meta: "Latency & Throughput · Beginner · 2 min",
    lesson: "latency-throughput",
  },
  {
    id: "pinned-state",
    section: "spot",
    title: "What stops this from autoscaling?",
    blurb:
      "You want servers to come and go with demand. Two things in this system won’t let them.",
    meta: "Stateless Services · Beginner · 2 min",
    lesson: "stateless",
  },
  {
    id: "napkin",
    section: "drill",
    title: "Napkin math: five estimates",
    blurb:
      "Requests per second, servers, storage, bandwidth and memory. New numbers every round.",
    meta: "Napkin Math · Beginner · 4 min",
    lesson: "napkin-math",
  },
  {
    id: "latency-math",
    section: "drill",
    title: "Latency math: five sums",
    blurb:
      "Requests in flight, headroom, tails, cache hit rates and the speed of light.",
    meta: "Latency & Throughput · Intermediate · 4 min",
    lesson: "latency-throughput",
  },
  {
    id: "nines",
    section: "drill",
    title: "Nines and downtime",
    blurb:
      "What 99.9% allows, what a chain costs, what a spare buys, and how fast a budget burns.",
    meta: "Redundancy & Failover · Intermediate · 4 min",
    lesson: "redundancy",
  },
  {
    id: "check-foundations",
    section: "quiz",
    title: "Quick check: Foundations",
    blurb:
      "Six questions on where the time goes, latency under load, and estimating.",
    meta: "Foundations · Beginner · 3 min",
    lesson: "request-lifecycle",
  },
  {
    id: "check-scaling",
    section: "quiz",
    title: "Quick check: Scaling",
    blurb:
      "Six questions on scaling out, load balancers, stateless servers, caches and CDNs.",
    meta: "Scaling · Beginner · 3 min",
    lesson: "load-balancing",
  },
  {
    id: "check-data",
    section: "quiz",
    title: "Quick check: Data & Storage",
    blurb:
      "Twelve questions, from picking a database to two buyers and one seat.",
    meta: "Data & Storage · Intermediate · 6 min",
    lesson: "sql-nosql",
  },
  {
    id: "check-communication",
    section: "quiz",
    title: "Quick check: Communication",
    blurb: "Ten questions on APIs, queues, events and getting news to a screen.",
    meta: "Communication · Intermediate · 5 min",
    lesson: "apis",
  },
  {
    id: "check-reliability",
    section: "quiz",
    title: "Quick check: Reliability",
    blurb: "Ten questions on nines, limits, retries and finding out what broke.",
    meta: "Reliability · Intermediate · 5 min",
    lesson: "timeouts-retries",
  },
  {
    id: "check-architecture",
    section: "quiz",
    title: "Quick check: Architecture",
    blurb:
      "Ten questions on service boundaries, discovery, sagas and crunching events.",
    meta: "Architecture · Intermediate · 5 min",
    lesson: "microservices",
  },
  {
    id: "check-security",
    section: "quiz",
    title: "Quick check: Security",
    blurb: "Ten questions on passwords, permissions, keys and secrets.",
    meta: "Security · Intermediate · 5 min",
    lesson: "authentication",
  },
  {
    id: "check-shipping",
    section: "quiz",
    title: "Quick check: Shipping",
    blurb: "Nine questions on tests worth having and deploys you can take back.",
    meta: "Shipping · Intermediate · 4 min",
    lesson: "testing",
  },
  {
    id: "check-design",
    section: "quiz",
    title: "Quick check: Whole Systems",
    blurb: "Ten questions on the method, and on the three designs it produced.",
    meta: "Whole Systems · Advanced · 5 min",
    lesson: "design-url-shortener",
  },
];

/**
 * Paint the Practice hub.
 * @param {HTMLElement} el   the `.pg` element
 * @param {(lesson: string) => boolean} isLessonDone
 */
export function renderPracticeHub(el, isLessonDone = () => false, bangla = false) {
  const done = new Set(PRACTICE.filter((p) => isLessonDone(p.lesson)).map((p) => p.id));

  const card = (p) => {
    const bn = HUB_BN.practice.cards[p.id];
    const title = bangla && bn ? bn[0] : p.title;
    const blurb = bangla && bn ? bn[1] : p.blurb;
    return `
    <a class="card pr-card" href="${lessonHref(p.lesson)}">
      <div class="pr-card__title">${esc(title)}</div>
      <div class="pr-card__blurb">${esc(blurb)}</div>
      <div class="pr-card__foot">
        <span class="pr-card__meta">${esc(p.meta)}</span>
        ${done.has(p.id) ? `<span class="pr-card__status is-done">${icon("check", { size: 11, stroke: 3 })}${bangla ? "সমাধান করা হয়েছে" : "Solved"}</span>` : ""}
        ${arrow()}
      </div>
    </a>`;
  };

  el.innerHTML = `
    <header class="pg__head">
      <div>
        <div class="pg__crumb">${bangla ? HUB_BN.practice.crumb : "Practice"}</div>
        <h1 class="pg__title">${bangla ? HUB_BN.practice.title : "Put it to work"}</h1>
        <p class="pg__sub">${bangla ? HUB_BN.practice.sub : "Short exercises on what the lessons taught: a few minutes each, on the same diagrams. Your results are kept in this browser."}</p>
      </div>
      <div class="pg__tags">
        <span class="tag tag--mint">${icon("check", { size: 12, stroke: 2.6 })}${done.size} / ${PRACTICE.length} ${bangla ? HUB_BN.practice.done : "done"}</span>
      </div>
    </header>
    ${PRACTICE_SECTIONS.map((sec) => {
      const items = PRACTICE.filter((p) => p.section === sec.id);
      return `
      <section class="pg-sec">
        <header class="pg-sec__head">
          <span class="tile tile--${sec.tone}">${icon(sec.icon, { size: 15, stroke: 2 })}</span>
          <h2 class="pg-sec__title">${bangla ? HUB_BN.practice.sections[sec.id].title : sec.title}</h2>
          <span class="pg-sec__note">${bangla ? HUB_BN.practice.sections[sec.id].note : sec.note}</span>
        </header>
        <div class="pr-grid">${items.map(card).join("")}</div>
      </section>`;
    }).join("")}`;
}

/* ------------------------------------------------------------------ */
/* Blueprints                                                          */
/* ------------------------------------------------------------------ */

export const BLUEPRINTS = [
  {
    id: "saas",
    icon: "window",
    tone: "blue",
    title: "A SaaS web app",
    blurb:
      "A product teams work in all day: accounts, projects, dashboards, files. From one small server to a database split by customer.",
    meta: "100 to 10M users · 6 stages",
    lesson: "microservices",
  },
  {
    id: "shop",
    icon: "cart",
    tone: "orange",
    title: "An online shop",
    blurb:
      "A catalog, a cart and a checkout that must never sell the last item twice, through its first sale day and beyond.",
    meta: "10 to 1M orders a day · 6 stages",
    lesson: "transactions",
  },
  {
    id: "marketplace",
    icon: "users",
    tone: "green",
    title: "A marketplace",
    blurb:
      "People list things, other people find and buy them, and you take a cut. Search, trust and money moving between strangers.",
    meta: "100 to 10M listings · 6 stages",
    lesson: "design-news-feed",
  },
  {
    id: "mobile",
    icon: "smartphone",
    tone: "violet",
    title: "A mobile app backend",
    blurb:
      "An API for phones on slow networks: media, push notifications, and old versions of your app that never go away.",
    meta: "1K to 100M users · 6 stages",
    lesson: "apis",
  },
  {
    id: "media",
    icon: "video",
    tone: "amber",
    title: "A media-sharing app",
    blurb:
      "People upload videos, other people watch them. Few requests, enormous bytes: storage and bandwidth outgrow everything else.",
    meta: "100 to 10M uploads a day · 6 stages",
    lesson: "files",
  },
  {
    id: "realtime",
    icon: "message",
    tone: "sand",
    title: "A real-time app",
    blurb:
      "Chat, presence and live updates. The work is not answering requests. It is holding a connection open to everyone, and knowing who is on which.",
    meta: "100 to 10M people online · 6 stages",
    lesson: "realtime",
  },
];

/** Paint the Blueprints hub. */
export function renderBlueprintsHub(el, bangla = false) {
  el.innerHTML = `
    <header class="pg__head">
      <div>
        <div class="pg__crumb">${bangla ? HUB_BN.blueprints.crumb : "Blueprints"}</div>
        <h1 class="pg__title">${bangla ? HUB_BN.blueprints.title : "Whole systems, at every size"}</h1>
        <p class="pg__sub">${bangla ? HUB_BN.blueprints.sub : "Reference architectures for common products, from the first hundred users to ten million. Move the slider and the diagram grows: what to add at each size, why, and what can wait."}</p>
      </div>
    </header>
    <div class="bp-grid">
      ${BLUEPRINTS.map(
        (b) => {
          const bn = HUB_BN.blueprints.cards[b.id];
          return `
      <a class="card bp-tile" href="${lessonHref(b.lesson)}">
        <div class="bp-tile__top">
          <span class="tile tile--${b.tone}">${icon(b.icon, { size: 15, stroke: 2 })}</span>
          <span class="bp-tile__title">${esc(bangla && bn ? bn[0] : b.title)}</span>
        </div>
        <div class="bp-tile__blurb">${esc(bangla && bn ? bn[1] : b.blurb)}</div>
        <div class="bp-tile__foot">
          <span class="bp-tile__range"><i class="is-end"></i><i></i><i></i><i></i><i></i><i class="is-end"></i></span>
          <span class="bp-tile__meta">${esc(b.meta)}</span>
          ${arrow()}
        </div>
      </a>`;
        },
      ).join("")}
    </div>`;
}

/* ------------------------------------------------------------------ */
/* Cheatsheets                                                         */
/* ------------------------------------------------------------------ */

export const CHEAT_MODULES = [
  {
    id: "foundations",
    num: "01",
    tone: "sand",
    title: "Foundations",
    about: "Where the time goes in a request, percentiles, and quick estimates.",
    lessons: 3,
    lesson: "request-lifecycle",
  },
  {
    id: "scaling",
    num: "02",
    tone: "green",
    title: "Scaling",
    about: "Scale up or out, load balancers, stateless servers, caches and CDNs.",
    lessons: 5,
    lesson: "vertical-horizontal",
  },
  {
    id: "data",
    num: "03",
    tone: "violet",
    title: "Data & Storage",
    about: "Picking a database, indexes, replication, sharding, consistency.",
    lessons: 11,
    lesson: "sql-nosql",
  },
  {
    id: "communication",
    num: "04",
    tone: "orange",
    title: "Communication",
    about: "APIs, queues, events and real-time connections.",
    lessons: 4,
    lesson: "apis",
  },
  {
    id: "reliability",
    num: "05",
    tone: "blue",
    title: "Reliability",
    about: "Redundancy, rate limits, timeouts and retries, and seeing what happens.",
    lessons: 4,
    lesson: "redundancy",
  },
  {
    id: "architecture",
    num: "06",
    tone: "teal",
    title: "Architecture",
    about: "Service boundaries, discovery, sagas, batch and stream.",
    lessons: 4,
    lesson: "microservices",
  },
  {
    id: "security",
    num: "07",
    tone: "rose",
    title: "Security",
    about: "Who you are, what you may do, and keeping secrets secret.",
    lessons: 3,
    lesson: "authentication",
  },
  {
    id: "shipping",
    num: "08",
    tone: "olive",
    title: "Shipping",
    about: "Tests worth having and deploys that don’t hurt.",
    lessons: 2,
    lesson: "testing",
  },
  {
    id: "design",
    num: "09",
    tone: "slate",
    title: "Whole Systems",
    about: "HLD and LLD, and three finished designs: a link shortener, a feed, a chat app.",
    lessons: 4,
    lesson: "hld-lld",
  },
];

export const CHEAT_ACROSS = [
  {
    id: "numbers",
    icon: "sigma",
    title: "Numbers to know",
    about: "Latencies, sizes, powers of two and availability nines.",
    lesson: "napkin-math",
  },
  {
    id: "pick",
    icon: "split",
    title: "Which one do I pick?",
    about: "SQL or NoSQL, queue or pub/sub, push or pull: the deciding questions.",
    lesson: "sql-nosql",
  },
  {
    id: "failures",
    icon: "siren",
    title: "Failure modes",
    about: "Symptom, cause and fix for the classics, from stampedes to split brain.",
    lesson: "redundancy",
  },
  {
    id: "interview",
    icon: "clipboard",
    title: "Design interview",
    about: "The steps of a design interview and how long to spend on each.",
    lesson: "hld-lld",
  },
];

function folder(tone) {
  return `<svg class="folder folder--${tone}" width="20" height="16" viewBox="0 0 20 16" aria-hidden="true">
    <path d="M1.2 3.2A2 2 0 0 1 3.2 1.2h4.1l2 2.2h7.5a2 2 0 0 1 2 2v8.4a2 2 0 0 1-2 2H3.2a2 2 0 0 1-2-2Z"></path>
    <path class="folder__lip" d="M1.2 6.2h17.6"></path>
  </svg>`;
}

/** Paint the Cheatsheets hub. */
export function renderCheatsheetsHub(el, bangla = false) {
  el.innerHTML = `
    <header class="pg__head">
      <div>
        <div class="pg__crumb">${bangla ? HUB_BN.cheatsheets.crumb : "Cheatsheets"}</div>
        <h1 class="pg__title">${bangla ? HUB_BN.cheatsheets.title : "The course on a page"}</h1>
        <p class="pg__sub">${bangla ? HUB_BN.cheatsheets.sub : "The ideas, the trade-offs and the numbers of each module on one page, for when you know it but need it in front of you. Every card links back to the step that shows it in motion."}</p>
      </div>
    </header>
    <div class="eyebrow cs-group">${bangla ? HUB_BN.cheatsheets.byModule : "By module"}</div>
    <div class="cs-grid">
      ${CHEAT_MODULES.map(
        (m) => {
          const bn = HUB_BN.cheatsheets.cards[m.id];
          return `
      <a class="card cs-tile" href="${lessonHref(m.lesson)}">
        <div class="cs-tile__top">${folder(m.tone)}<span>Module ${m.num}</span></div>
        <div class="cs-tile__title">${esc(bangla && bn ? bn[0] : m.title)}</div>
        <div class="cs-tile__about">${esc(bangla && bn ? bn[1] : m.about)}</div>
        <div class="cs-tile__foot"><span>${m.lessons} ${bangla ? HUB_BN.cheatsheets.lessons : "lessons"}</span>${arrow()}</div>
      </a>`;
        },
      ).join("")}
    </div>
    <div class="eyebrow cs-group">${bangla ? HUB_BN.cheatsheets.across : "Across the course"}</div>
    <div class="cs-grid">
      ${CHEAT_ACROSS.map(
        (c) => {
          const bn = HUB_BN.cheatsheets.cards[c.id];
          return `
      <a class="card cs-tile" href="${lessonHref(c.lesson)}">
        <div class="cs-tile__top"><span class="tile">${icon(c.icon, { size: 15, stroke: 2 })}</span><span>${bangla ? HUB_BN.cheatsheets.across : "Across the course"}</span></div>
        <div class="cs-tile__title">${esc(bangla && bn ? bn[0] : c.title)}</div>
        <div class="cs-tile__about">${esc(bangla && bn ? bn[1] : c.about)}</div>
        <div class="cs-tile__foot"><span></span>${arrow()}</div>
      </a>`;
        },
      ).join("")}
    </div>`;
}
