/* ==========================================================================
   i18n — language registry, negotiation, and translation lookup
   ==========================================================================
   Resolution order (matching the source courses' behaviour):
     1. ?lang= query parameter
     2. Saved preference in localStorage
     3. navigator.languages / navigator.language
     4. English fallback
   ========================================================================== */

export const STORAGE_KEY = "dtl:lang";

/** Language registry. `native` is shown in the picker, `en` is the label. */
export const LANGS = [
  { code: "en", native: "English", en: "English", rtl: false },
  { code: "bn", native: "বাংলা", en: "Bangla", rtl: false },
];

const BY_CODE = new Map(LANGS.map((l) => [l.code, l]));

/** Legacy/region browser codes mapped onto registry codes. */
const ALIASES = {
  "bn-bd": "bn",
  "bn-in": "bn",
};

/** Normalise a raw language tag to a registry code, or null if unsupported. */
export function normalize(raw) {
  if (!raw) return null;
  const tag = String(raw).trim().toLowerCase().replace(/_/g, "-");
  if (!tag) return null;

  if (BY_CODE.has(tag)) return tag;

  if (ALIASES[tag]) return ALIASES[tag];

  // Try progressively shorter subtag chains: bn-bd -> bn
  const parts = tag.split("-");
  for (let i = parts.length - 1; i > 0; i -= 1) {
    const sub = parts.slice(0, i).join("-");
    if (BY_CODE.has(sub)) return sub;
    if (ALIASES[sub]) return ALIASES[sub];
  }

  // Base language only
  const base = parts[0];
  if (BY_CODE.has(base)) return base;

  return null;
}

/** Detect the user's preferred language, honouring the documented order. */
export function detect() {
  // 1. Explicit query parameter wins
  try {
    const param = new URLSearchParams(window.location.search).get("lang");
    const fromParam = normalize(param);
    if (fromParam) return fromParam;
  } catch {
    /* search params unavailable — fall through */
  }

  // 2. Saved preference
  try {
    const saved = normalize(window.localStorage.getItem(STORAGE_KEY));
    if (saved) return saved;
  } catch {
    /* storage blocked — fall through */
  }

  // 3. Browser preferences
  const candidates = [];
  if (Array.isArray(navigator.languages)) candidates.push(...navigator.languages);
  if (navigator.language) candidates.push(navigator.language);

  for (const raw of candidates) {
    const hit = normalize(raw);
    if (hit) return hit;
  }

  // 4. Fallback
  return "en";
}

/** Read the saved preference (may be null). */
export function saved() {
  try {
    return normalize(window.localStorage.getItem(STORAGE_KEY));
  } catch {
    return null;
  }
}

/** Persist a preference. */
export function save(code) {
  try {
    window.localStorage.setItem(STORAGE_KEY, code);
  } catch {
    /* storage blocked — preference is still applied for this session */
  }
}

/** Is the given code right-to-left? */
export function isRTL(code) {
  return Boolean(BY_CODE.get(code)?.rtl);
}

/** The registry entry for a code. */
export function meta(code) {
  return BY_CODE.get(code) || BY_CODE.get("en");
}

/**
 * Translator bound to one language, with English as the fallback for any
 * missing key so a partially-translated language never renders blanks.
 */
export function makeT(code) {
  const dict = dictionaries[code] || {};
  const en = dictionaries.en;

  return function t(key, vars) {
    let str = dict[key];
    if (str === undefined) str = en[key];
    if (str === undefined) return key;
    if (vars) {
      str = str.replace(/\{(\w+)\}/g, (m, name) =>
        vars[name] === undefined ? m : String(vars[name]),
      );
    }
    return str;
  };
}

/* ==========================================================================
   Translation dictionaries
   ==========================================================================
   `en` is the complete set. Other languages carry the keys they support;
   anything missing falls back to English.
   ========================================================================== */

const dictionaries = {
  en: {
    "site.tagline": "Interactive courses",
    "site.name": "Tareq's CurioLab",
    "site.blurb":
      "Four complete courses. Animated, step-by-step diagrams. Free, and yours to keep. Learn the way things actually work — one step at a time.",

    "nav.courses": "Courses",
    "nav.topics": "Topics",
    "nav.home": "Home",
    "nav.language": "Language",
    "nav.theme": "Theme",
    "nav.theme.light": "Paper",
    "nav.theme.dark": "Midnight",
    "nav.menu": "Menu",
    "nav.learn": "Learn",
    "nav.practice": "Practice",
    "nav.blueprints": "Blueprints",
    "nav.cheatsheets": "Cheatsheets",

    "search.hint": "Search lessons & concepts…",
    "search.placeholder": "Search lessons & concepts…",
    "search.empty.title": "No matches",
    "search.empty.text": "Try a different word, or ask the assistant.",

    "practice.title": "Check yourself",
    "practice.sub": "Short questions drawn straight from the lessons you have read.",
    "practice.question": "Question {i} / {n}",
    "practice.correct": "correct",
    "practice.right": "Correct",
    "practice.wrong": "Not quite",
    "practice.next": "Next question",
    "practice.restart": "Start over",
    "blueprints.title": "Architecture blueprints",
    "blueprints.sub": "The reference diagrams behind each course, side by side.",
    "cheatsheets.title": "Formulas & cheat sheets",
    "cheatsheets.sub": "Every formula you need, on one page per course.",

    "hero.title": "Learn it the way it actually works",
    "hero.lede":
      "Systems, electronics, wiring and secrets — taught with diagrams you can step through. Pick what interests you and start in seconds.",
    "hero.cta.primary": "Pick a topic",
    "hero.cta.secondary": "Browse all courses",
    "hero.stat.courses": "Courses",
    "hero.stat.lessons": "Lessons",
    "hero.stat.langs": "Languages",
    "hero.stat.free": "Free, forever",
    "hero.stat.done": "Completed",

    "picker.title": "What do you want to learn?",
    "picker.sub": "Choose a subject — we'll point you at the right course.",
    "picker.system": "How big systems work",
    "picker.system.desc":
      "Load balancing, caching, sharding and consensus, from one server to millions of users.",
    "picker.security": "Why things stay secret",
    "picker.security.desc":
      "Ciphers, HTTPS, blockchains, power grids, AI and quantum — and what breaks them.",
    "picker.electronics": "Electronics from scratch",
    "picker.electronics.desc":
      "Resistors, LEDs, capacitors, transistors and logic gates, on a live 3D board.",
    "picker.wiring": "Household wiring",
    "picker.wiring.desc":
      "Circuits, the distribution board, motors, thermostats and solar — in your own home.",
    "picker.pick": "Pick this",
    "picker.start": "Start with this",

    "courses.title": "All courses",
    "courses.sub": "Every course is free, self-paced and works offline once loaded.",
    "courses.lessons": "{n} lessons",
    "courses.start": "Start",
    "courses.continue": "Continue",
    "courses.back": "All courses",

    "course.chapters": "{n} chapters",
    "course.lessons": "{n} lessons",
    "course.level": "Level",
    "course.level.beginner": "Beginner to advanced",
    "course.next": "Next lesson",

    "lesson.step": "Step {i} of {n}",
    "lesson.stepof": "Step {i} / {n}",
    "lesson.prev": "Back",
    "lesson.next": "Next",
    "lesson.done": "Lesson complete",
    "lesson.finish": "Finish",
    "lesson.complete": "Completed",
    "lesson.completed": "completed",
    "lesson.progress": "Course progress",
    "lesson.steps": "Steps",
    "lesson.inthis": "In this lesson",
    "lesson.youlllearn": "You'll learn",
    "lesson.keyidea": "Key idea",
    "lesson.note": "Note",
    "lesson.replay": "Replay",
    "lesson.pause": "Pause",
    "lesson.nextstep": "Next: {title}",
    "lesson.nextlesson": "Next: {title}",

    "chat.title": "Ask anything",
    "chat.sub": "A guide that knows every lesson",
    "chat.placeholder": "Ask about any topic…",
    "chat.send": "Send",
    "chat.open": "Ask",
    "chat.greeting":
      "Hi! I know every lesson across both courses. Ask me to explain a concept, suggest where to start, or point you at a specific lesson.",
    "chat.suggest1": "Where should I start?",
    "chat.suggest2": "Explain load balancing",
    "chat.suggest3": "How does RSA work?",
    "chat.suggest4": "What is quantum computing?",
    "chat.notfound":
      "I don't have that one. Try asking about a topic from one of the two courses, or ask me to explain one of the lessons.",

    "footer.built": "Two courses, one place.",
    "footer.donate": "Everything here is free. No accounts, no tracking.",
  },

  /* ------------------------------------------------------------------ */
  bn: {
    "site.tagline": "ইন্টারঅ্যাকটিভ কোর্স",
    "site.name": "Tareq's CurioLab",
    "site.blurb":
      "চারটি সম্পূর্ণ কোর্স। অ্যানিমেটেড, ধাপে ধাপে ডায়াগ্রাম। সম্পূর্ণ বিনামূল্যে। যেভাবে জিনিস আসলে কাজ করে — এক ধাপে এক ধাপে শিখুন।",

    "nav.courses": "কোর্স",
    "nav.topics": "বিষয়",
    "nav.home": "হোম",
    "nav.language": "ভাষা",
    "nav.theme": "থিম",
    "nav.theme.light": "কাগজ",
    "nav.theme.dark": "মধ্যরাত",
    "nav.menu": "মেনু",
    "nav.learn": "শিখুন",
    "nav.practice": "অনুশীলন",
    "nav.blueprints": "নকশা",
    "nav.cheatsheets": "সংক্ষিপ্ত ছক",

    "search.hint": "লেসন ও ধারণা খুঁজুন…",
    "search.placeholder": "লেসন ও ধারণা খুঁজুন…",
    "search.empty.title": "কিছু মিলল না",
    "search.empty.text": "অন্য শব্দ দিয়ে চেষ্টা করুন, বা assistant-কে জিজ্ঞাসা করুন।",

    "practice.title": "নিজেকে পরীক্ষা করুন",
    "practice.sub": "আপনি যে পাঠগুলো পড়েছেন, সেখান থেকেই ছোট প্রশ্ন।",
    "practice.question": "প্রশ্ন {i} / {n}",
    "practice.correct": "সঠিক",
    "practice.right": "ঠিক আছে",
    "practice.wrong": "ঠিক নয়",
    "practice.next": "পরের প্রশ্ন",
    "practice.restart": "আবার শুরু",
    "blueprints.title": "আর্কিটেকচারের নকশা",
    "blueprints.sub": "প্রতিটি কোর্সের রেফারেন্স ডায়াগ্রাম একসাথে।",
    "cheatsheets.title": "সূত্র ও সংক্ষিপ্ত ছক",
    "cheatsheets.sub": "প্রতিটি কোর্সের সব সূত্র, এক পাতায়।",

    "hero.title": "যেভাবে জিনিস আসলে কাজ করে, সেভাবেই শিখুন",
    "hero.lede":
      "সিস্টেম, ইলেকট্রনিক্স, ওয়্যারিং আর নিরাপত্তা — ধাপে ধাপে এড়ানো ডায়াগ্রাম দিয়ে শেখানো। যা শিখতে চান তা বেছে নিন, কয়েক সেকেন্ডেই শুরু করুন।",
    "hero.cta.primary": "বিষয় বেছে নিন",
    "hero.cta.secondary": "সব কোর্স দেখুন",
    "hero.stat.courses": "কোর্স",
    "hero.stat.lessons": "লেসন",
    "hero.stat.langs": "ভাষা",
    "hero.stat.free": "আজীবন ফ্রি",
    "hero.stat.done": "সম্পন্ন",

    "picker.title": "আপনি কী শিখতে চান?",
    "picker.sub": "একটি বিষয় বেছে নিন — আমরা সঠিক কোর্স দেখিয়ে দেব।",
    "picker.system": "বড় সিস্টেম কীভাবে কাজ করে",
    "picker.system.desc":
      "লোড ব্যালান্সিং, ক্যাশিং, শার্ডিং ও কনসেনসাস — এক সার্ভার থেকে লক্ষ লক্ষ ব্যবহারকারী পর্যন্ত।",
    "picker.security": "তথ্য গোপন থাকে কীভাবে",
    "picker.security.desc":
      "সাইফার, HTTPS, ব্লকচেইন, পাওয়ার গ্রিড, AI ও কোয়ান্টাম — এবং কী কী ভেঙে পড়ে।",
    "picker.electronics": "শূন্য থেকে ইলেকট্রনিক্স",
    "picker.electronics.desc":
      "রেজিস্টর, LED, ক্যাপাসিটর, ট্রানজিস্টর ও লজিক গেট — সজীব 3D বোর্ডে।",
    "picker.wiring": "বাড়ির ওয়্যারিং",
    "picker.wiring.desc":
      "সার্কিট, ডিস্ট্রিবিউশন বোর্ড, মোটর, থার্মোস্ট্যাট ও সোলার — আপনার বাড়িতেই।",
    "picker.pick": "এটি বেছে নিন",
    "picker.start": "এটি দিয়ে শুরু",

    "courses.title": "সব কোর্স",
    "courses.sub": "প্রতিটি কোর্সই ফ্রি, নিজের গতিতে শেখা যায়, এবং একবার লোড হলে অফলাইনেও চলে।",
    "courses.lessons": "{n}টি লেসন",
    "courses.start": "শুরু করুন",
    "courses.continue": "চালিয়ে যান",
    "courses.back": "সব কোর্স",

    "course.chapters": "{n}টি অধ্যায়",
    "course.lessons": "{n}টি লেসন",
    "course.level": "লেভেল",
    "course.level.beginner": "শুরু থেকে উন্নত",
    "course.next": "পরের লেসন",

    "lesson.step": "{n}টির মধ্যে {i} নম্বর ধাপ",
    "lesson.stepof": "ধাপ {i} / {n}",
    "lesson.prev": "পেছনে",
    "lesson.next": "পরে",
    "lesson.done": "লেসন সম্পূর্ণ",
    "lesson.finish": "শেষ করুন",
    "lesson.complete": "সম্পন্ন",
    "lesson.completed": "সম্পন্ন",
    "lesson.progress": "কোর্সের অগ্রগতি",
    "lesson.steps": "ধাপ",
    "lesson.inthis": "এই লেসনে",
    "lesson.youlllearn": "যা শিখবেন",
    "lesson.keyidea": "মূল কথা",
    "lesson.note": "নোট",
    "lesson.replay": "পুনরায় চালান",
    "lesson.pause": "বিরতি",
    "lesson.nextstep": "পরের: {title}",
    "lesson.nextlesson": "পরের লেসন: {title}",

    "chat.title": "যা খুশি জিজ্ঞাসা করুন",
    "chat.sub": "প্রতিটি লেসন জানা একটি গাইড",
    "chat.placeholder": "যেকোনো বিষয়ে জিজ্ঞাসা করুন…",
    "chat.send": "পাঠান",
    "chat.open": "জিজ্ঞাসা",
    "chat.greeting":
      "হ্যালো! দুটো কোর্সের প্রতিটি লেসন আমি জানি। কোনো ধারণা ব্যাখ্যা করতে বলুন, শুরু কোথায় করবেন তা বলতে পারি, কিংবা নির্দিষ্ট লেসনে পাঠিয়ে দিতে পারি।",
    "chat.suggest1": "আমি কোথা থেকে শুরু করব?",
    "chat.suggest2": "লোড ব্যালান্সিং ব্যাখ্যা করো",
    "chat.suggest3": "RSA কীভাবে কাজ করে?",
    "chat.suggest4": "কোয়ান্টাম কম্পিউটিং কী?",
    "chat.notfound":
      "এটি আমার জানা নেই। দুটো কোর্সের কোনো বিষয় নিয়ে জিজ্ঞাসা করুন, অথবা কোনো লেসন ব্যাখ্যা করতে বলুন।",

    "footer.built": "দুটো কোর্স, এক জায়গায়।",
    "footer.donate": "এখানে সবকিছু ফ্রি। কোনো অ্যাকাউন্ট নেই, কোনো ট্র্যাকিং নেই।",
  },
};

export const dictionaries_en = dictionaries.en;
export { dictionaries };
