/* ==========================================================================
   Chatbot — a local, offline guide
   ==========================================================================
   No network calls. The bot answers from a hand-written knowledge base
   plus the live course registry, so it always knows the real lesson list.
   Matches on keywords, synonyms and transliterations, in the active
   language.
   ========================================================================== */

import { COURSES, LESSON_INDEX, getCourse, courseRouteSegment } from "./courses.js";
import { getContent, COURSES_BN, CHAPTERS_BN, LESSONS_BN, lessonTitleBn } from "./content.js";
import { lessons as SD_LESSONS } from "./sd/engine.js";
import { lessons as WKS_LESSONS } from "./wks/engine.js";
import { WKS_LESSONS_BN, WKS_LESSON_SUMMARIES_BN } from "./wks/bn-course.js";
import { WKS_STEPS_BN_ALL as WKS_STEPS_BN } from "./wks/bn-all.js";
import { SD_BN } from "./sd/bn.js";
import { EASY_BN_SUMMARIES } from "./sd/easy-bn.js";

/* ==========================================================================
   Knowledge base
   ========================================================================== */

const KB = [
  {
    id: "start",
    topics: ["start", "begin", "where", "first", "intro", "new", "startkaro", "shuru", "shurur", "suru", "kothay", "kotha"],
    match: ["start", "begin", "where to start", "first lesson", "introduction", "new to", "shuru", "surū", "kothay", "কোথা থেকে শুরু", "শুরু করব", "কীভাবে শুরু", "কোথায় থেকে শুরু"],
    en: "Start with **System Design → How a Request Travels**. It gives you the vocabulary everything else in the course builds on — and it is only about ten minutes. Open it here: /lesson/System%20Design/request-lifecycle\n\nCurious how the web stays secret instead? **Well-Kept Secrets → What Runs on Cryptography** is the same kind of gentle on-ramp: /lesson/Cryptography%20%26%20Digital%20Security/what-runs-on-crypto\n\nIf electronics is more your thing, **Electronics 101 → Open and closed circuits** is the gentlest start of all.",
    bn: "**সিস্টেম ডিজাইন → একটি Request কীভাবে যায়** দিয়ে শুরু করুন। এটি বাকি সব কোর্সের মূল শব্দগুলো দেয়, আর পড়তে মাত্র দশ মিনিট লাগে। খুলুন এখানে: /lesson/System%20Design/request-lifecycle\n\nবরং জানতে চান ওয়েব কীভাবে গোপন থাকে? **Well-Kept Secrets → Cryptography কোথায় ব্যবহার হয়** দিয়ে শুরু করুন: /lesson/Cryptography%20%26%20Digital%20Security/what-runs-on-crypto\n\nইলেকট্রনিক্স পছন্দ হলে **ইলেকট্রনিক্স ১০১ → ওপেন অ্যান্ড ক্লোজড সার্কিট** সবচেয়ে সহজ শুরু।",
  },
  {
    id: "load-balancing",
    link: "/lesson/System%20Design/load-balancing",
    topics: ["load balancing", "loadbalancer", "load balancer", "lb"],
    match: ["load balanc", "loadbalanc", "load balancer", "how does a load balancer work", "traffic distribution"],
    en: "**Load balancing** puts a single address in front of many servers and hands each request to one of them.\n\nIt buys you two things: more total throughput, and no single point of failure — if a server dies, health checks pull it out of rotation without anyone noticing.\n\nThe catch is that servers behind it do not share data. Once you need that, you reach for caching and sharding.",
    bn: "**লোড ব্যালান্সিং** অনেক সার্ভারের সামনে একটি ঠিকানা রাখে এবং প্রতিটি রিকোয়েস্ট তাদের একটিকে দিয়ে দেয়।\n\nএতে দুটো জিনিস পাওয়া যায়: বেশি সামর্থ্য, আর একক কোনো সার্ভার পুরো সিস্টেম বন্ধ করতে পারে না — কোনো সার্ভার নষ্ট হলে হেলথ চেক সরিয়ে দেয়, কেউ টেরও পায় না।\n\nএর পরিমিতি: সামনের সার্ভারগুলো ডেটা শেয়ার করে না। সেই প্রয়োজন হলে ক্যাশিং আর শার্ডিং-এ যেতে হয়।",
  },
  {
    id: "cache",
    link: "/lesson/System%20Design/caching",
    topics: ["cache", "caching", "redis", "ttl"],
    match: ["cache", "caching", "redis", "ttl", "time to live"],
    en: "**Caching** means answering a repeated question from memory instead of recomputing it.\n\nThe flow is simple: check the cache first, and only hit the database on a miss — then store the result with a time to live. The TTL is your trade-off between speed and freshness.\n\nThe classic failure is the **cache stampede**: if the cache dies, every request falls through to the database at once and takes it down with them.",
    bn: "**ক্যাশিং** মানে একই প্রশ্নের উত্তর প্রতিবার নতুন করে না গণনা করে মনে থেকে দেওয়া।\n\nপ্রক্রিয়াটা সহজ: আগে ক্যাশ দেখুন, মিস হলে তখন ডেটাবেসে যান, তারপর ফলাফল একটা সময়সীমা দিয়ে সংরক্ষণ করুন। সেই সময়সীমাই গতি আর তাজাত্বের মধ্যে ভারসাম্য।\n\nবিখ্যাত ব্যর্থতা হলো **ক্যাশ স্ট্যাম্পিড** — ক্যাশ নষ্ট হলে একসাথে সব রিকোয়েস্ট ডেটাবেসে পড়ে পড়ে সেটাকেই ফেলে দেয়।",
  },
  {
    id: "sharding",
    link: "/lesson/System%20Design/sharding",
    topics: ["sharding", "shard", "partitioning"],
    match: ["shard", "sharding", "partition", "split data across", "scale out"],
    en: "**Sharding** splits your data across many machines so no single one holds everything.\n\nA hash function maps each record's key to a shard, and the mapping stays stable — the same key always lands in the same place. Reads and writes then spread across all shards in parallel.\n\nIt is an expensive promise: queries spanning shards get slower, and rebalancing as data grows is genuinely hard. Shard early or think carefully.",
    bn: "**শার্ডিং** ডেটা অনেক মেশিনে ভাগ করে, যাতে কোনো একটিতেই সব ডেটা না থাকে।\n\nএকটি হ্যাশ ফাংশন প্রতিটি রেকর্ডের কী দেখে শার্ড বেছে নেয়, আর এই ম্যাপিং স্থিতিশীল থাকে — একই কী সবসময় একই জায়গায় যায়।\n\nএটি ব্যয়বহুল প্রতিশ্রুতি: একাধিক শার্ডে ছড়ানো প্রশ্ন ধীর হয়, আর ডেটা বাড়ার সাথে রিব্যালান্সিং কঠিন। তাই আগে ভেবে নিন।",
  },
  {
    id: "cap",
    link: "/lesson/System%20Design/cap",
    topics: ["cap theorem", "cap", "consistency", "availability", "partition"],
    match: ["cap theorem", "cap", "consistency", "availability", "partition tolerance", "eventual consistency"],
    en: "**CAP** says that across a network that can partition, you get to keep two of three guarantees: Consistency, Availability, Partition tolerance.\n\nYou cannot avoid partitions in a distributed system — cables fail, switches reboot — so the real choice is **consistency or availability**.\n\nConsistency means every read sees the latest write, but some requests have to wait or fail. Availability means every request gets answered, but nodes can disagree for a while. Which one matters depends entirely on what you are building.",
    bn: "**CAP** থিওরি বলছে, এমন নেটওয়ার্কে যেখানে বিভাজন ঘটতে পারে, তিনটি নিশ্চয়তার দুটো পেতে হবে: কনসিস্টেন্সি, অ্যাভেইল্যাবিলিটি আর পার্টিশন টলারেন্স।\n\nবিতরণ ব্যবস্থায় পার্টিশন এড়ানো যায় না — ক্যাবল ছিঁড়ে যায়, সুইচ রিস্টার্ট হয় — তাই আসল পছন্দ **কনসিস্টেন্সি না অ্যাভেইল্যাবিলিটি**।\n\nকনসিস্টেন্সি মানে প্রতিটি রিড সর্বশেষ রাইট দেখায়, কিন্তু কিছু রিকোয়েস্ট অপেক্ষা বা ব্যর্থ হয়। অ্যাভেইল্যাবিলিটি মানে প্রতিটি রিকোয়েস্টের উত্তর আসে, কিন্তু নোডগুলো কিছুক্ষণ দ্বিমত করতে পারে। কোনটা জরুরি, তা নির্ভর করে তোমার তৈরি জিনিসের ওপর।",
  },
  {
    id: "raft",
    link: "/lesson/System%20Design/consensus",
    topics: ["raft", "consensus", "leader election", "leader"],
    match: ["raft", "consensus", "leader election", "paxos", "leader", "majority"],
    en: "**Raft** gets a group of machines to agree on one order of events without a central boss.\n\nIt elects a single **leader**. All writes go through the leader, so there is only ever one order. The leader sends each entry to the followers, and once a **majority** acknowledges it, the entry is committed.\n\nIf the leader dies, followers time out and start a new election. Requiring a majority is what makes this safe: two majorities must overlap, so two leaders can never commit conflicting entries.",
    bn: "**রাফট** কোনো কেন্দ্রীয় নেতা ছাড়াই অনেক মেশিনকে একটি নির্দিষ্ট ক্রমে সম্মত করায়।\n\nএটি একজন **লিডার** বেছে নেয়। সব রাইট লিডারের মধ্য দিয়ে যায়, তাই ক্রম কেবল একটাই থাকে। লিডার প্রতিটি এন্ট্রি ফলোয়ারদের পাঠায়, আর **সংখ্যাগরিষ্ঠ** স্বীকৃতি পেলেই সেটি কমিট হয়।\n\nলিডার মারা গেলে ফলোয়াররা টাইমআউট হয়ে নতুন নির্বাচন শুরু করে। সংখ্যাগরিষ্ঠের শর্তটাই নিরাপত্তা দেয়: দুটো সংখ্যাগরিষ্ঠের অবশ্যই ওভারল্যাপ করবে, তাই দুজন লিডার কখনো পরস্পরবিরোধী এন্ট্রি কমিট করতে পারবে না।",
  },
  {
    id: "capacitor",
    topics: ["capacitor", "cap"],
    match: ["capacitor", "cap ", "how do capacitors work", "capacitance", "charge storage"],
    en: "A **capacitor** stores charge on two plates with an insulator between them. Think of it as a water tank for charge.\n\nConnect a battery and charge flows in until the plate is full. The rate depends on capacitance and the resistance in the path.\n\nRemove the battery and the stored charge keeps flowing through whatever load is attached — that is how a timing circuit works, and how a smoothing capacitor keeps a supply steady.",
    bn: "**ক্যাপাসিটর** দুটি প্লেটের মাঝে ইনসুলেটর রেখে চার্জ সংরক্ষণ করে। চার্জের জন্য এটি একটি পানির ট্যাংকের মতো।\n\nব্যাটারি লাগালে চার্জ ঢুকতে থাকে যতক্ষণ না প্লেট ভর্তি হয়। হার নির্ভর করে ক্যাপাসিট্যান্স আর সার্কিটের প্রতিরোধের ওপর।\n\nব্যাটারি খুলে দিলে সঞ্চিত চার্জ যে লোডের মধ্য দিয়ে যেতে থাকে — এভাবেই টাইমিং সার্কিট কাজ করে, আর স্মুদিং ক্যাপাসিটর সাপ্লাই স্থিতিশীল রাখে।",
  },
  {
    id: "ohms-law",
    topics: ["ohm", "ohms law", "resistor", "voltage", "current"],
    match: [
      "ohm",
      "ohms law",
      "ohm's law",
      "ohms law formula",
      "v = i",
      "resistor",
      "voltage current",
      "how does a resistor work",
      "resistance",
      "what is ohm",
    ],
    en: "**Ohm's law** is the relationship that ties voltage, current and resistance together:\n\n**V = I × R**\n\nVoltage is the push, current is the flow, resistance is the opposition. Change any one and the others move to match.\n\nA worked example: a 9V battery across 300Ω gives 30mA. Swap the 300Ω for 100Ω and the current triples to 90mA while the voltage stays at 9V.",
    bn: "**ওমের সূত্র** ভোল্টেজ, কারেন্ট আর প্রতিরোধকে একসাথে বাঁধে:\n\n**V = I × R**\n\nভোল্টেজ হলো চাপ, কারেন্ট হলো প্রবাহ, প্রতিরোধ হলো বাধা। একটি বদলালে বাকিগুলো মানাতেই হয়।\n\nউদাহরণ: 300Ω-এর মধ্য দিয়ে 9V ব্যাটারি দিলে 30mA পাবেন। 300Ω বদলে 100Ω করলে কারেন্ট তিনগুণ হয়ে 90mA হয়, আর ভোল্টেজ 9V-ই থাকে।",
  },
  {
    id: "logic-gates",
    topics: ["logic gate", "gate", "nand", "and gate", "or gate", "not gate", "boolean"],
    match: ["logic gate", "nand", "and gate", "or gate", "not gate", "boolean", "flip flop", "digital logic"],
    en: "**Logic gates** are how you build computation out of switches:\n\n- **AND** — 1 only when every input is 1\n- **OR** — 1 when at least one input is 1\n- **NOT** — the opposite of the input\n- **NAND** — AND with an inverted output\n\n**NAND alone can build every other gate**, which is why real chips are mostly made of it. Fewer gate types means cheaper fabrication.",
    bn: "**লজিক গেট** দিয়ে সুইচ থেকে হিসাব তৈরি করা হয়:\n\n- **AND** — সব ইনপুট 1 হলেই 1\n- **OR** — অন্তত একটি ইনপুট 1 হলেই 1\n- **NOT** — ইনপুটের উল্টো\n- **NAND** — AND-এর আউটপুট উল্টো করা\n\n**শুধু NAND দিয়েই বাকি সব গেট বানানো যায়**, তাই আসল চিপগুলো বেশিরভাগই এটা দিয়ে তৈরি। কম ধরনের গেট মানে সস্তা উৎপাদন।",
  },
  {
    id: "transistor",
    topics: ["transistor", "bjt", "npn", "pnp", "amplifier", "gain"],
    match: ["transistor", "npn", "pnp", "bjt", "current gain", "amplifier", "how does a transistor"],
    en: "A **transistor** is a valve: a small current on the base controls a much larger current between collector and emitter.\n\nTwo ways to use it:\n\n- **As a switch** — drive the base fully on and it is a closed wire; fully off and it is an open one. This is how digital logic is built.\n- **As an amplifier** — sit in the middle of the operating range and a small wobble in becomes a big wobble out. The gain is **Ic = β × Ib**.",
    bn: "**ট্রানজিস্টর** আসলে একটি ভালভ: বেসে ছোট কারেন্ট দিলে কলেক্টর-ইমিটারের মধ্যে অনেক বড় কারেন্ট চলে।\n\nদুইভাবে ব্যবহার করা হয়:\n\n- **সুইচ হিসেবে** — বেস পুরোপুরি চালু করলে তা বন্ধ তার; বন্ধ করলে খোলা তার। ডিজিটাল লজিক এভাবেই বানানো হয়।\n- **অ্যাম্প্লিফায়ার হিসেবে** — মাঝামাঝি অবস্থানে থাকলে ছোট ওঠানামা বড় হয়ে আসে। গেইন হলো **Ic = β × Ib**।",
  },
  {
    id: "rcd",
    topics: ["rcd", "residual", "rcbo", "earth leakage", "protection"],
    match: ["rcd", "residual current", "rcbo", "earth leakage", "shock protection", "trip device"],
    en: "The **RCD** is the device that protects people rather than wiring.\n\nIt passes live and neutral through a transformer and measures both. Normally the same current goes out on live and back on neutral, so the two cancel. If some current leaks to earth — through you, or through damaged insulation — the difference appears, and above roughly **30mA** the device trips in milliseconds.\n\nYou get a short shock instead of a fatal one. It is the single most important device in a consumer unit.",
    bn: "**আরসিডি** সেই ডিভাইস যা তারের বদলে মানুষকে রক্ষা করে।\n\nএটি লাইভ ও নিউট্রাল দুটোই একটি ট্রান্সফরমারের ভেতর দিয়ে পাঠিয়ে দুটোই মাপে। স্বাভাবিকভাবে লাইভে যাওয়া আর নিউট্রালে ফেরত আসা কারেন্ট সমান, তাই দুটো বাতিল হয়ে যায়। কোনো কারেন্ট যদি আর্থে চলে যায় — আপনার ভেতর দিয়ে বা নিরোধ ধাক্কা খেয়ে — পার্থক্য ধরা পড়ে, আর প্রায় **30mA** ছাড়ালে মিলিসেকেন্ডেই ট্রিপ হয়।\n\nফলে প্রাণঘাতী নয়, সামান্য শক্ত। কনজিউমার ইউনিটের সবচেয়ে গুরুত্বপূর্ণ ডিভাইস এটি।",
  },
  {
    id: "board",
    topics: ["consumer unit", "distribution board", "fuse", "mcb", "breaker"],
    match: ["consumer unit", "distribution board", "fuse", "mcb", "circuit breaker", "breaker", "consumer unit layout"],
    en: "The **consumer unit** (distribution board) is where power arrives and splits up.\n\nIts parts, in order: the **meter** measures your usage; the **main switch** cuts the whole house; an **RCD** covers a group of circuits as the master safety net; then each circuit has its own **MCB** protecting its cable from overload and short circuit.\n\nWhen a trip happens, the RCD is protecting you; an MCB is protecting the wiring. That distinction tells you whether you have a fault or a problem appliance.",
    bn: "**কনজিউমার ইউনিট** (ডিস্ট্রিবিউশন বোর্ড) সেখানেই পাওয়ার এসে ভাগ হয়ে যায়।\n\nঅংশগুলো এই ক্রমে: **মিটার** আপনার ব্যবহার মাপে; **মেইন সুইচ** পুরো বাড়ি বন্ধ করে; একটি **আরসিডি** কয়েকটি সার্কিটের ওপর থেকে সবচেয়ে বড় নিরাপত্তা জাল হিসেবে কাজ করে; তারপর প্রতিটি সার্কিটের নিজস্ব **এমসিবি** তার ক্যাবেলকে ওভারলোড ও শর্ট সার্কিট থেকে রক্ষা করে।\n\nট্রিপ হলে আরসিডি আপনাকে রক্ষা করছে; এমসিবি তারের। এই পার্থক্যই বলে দেয় ফল্ট সমস্যা, নাকি অ্যাপ্লায়েন্সের সমস্যা।",
  },
  {
    id: "two-way",
    topics: ["two way", "two-way", "staircase", "hallway switch"],
    match: ["two way", "two-way", "staircase", "staircase switch", "hallway", "switch from both ends", "three way"],
    en: "A **two-way switch** setup controls one lamp from two places — the classic landing-and-stairs arrangement.\n\nEach switch has two terminals. One wire joins a terminal on each switch: the **strap**. The live feeds the first switch, and the lamp sits between the remaining two terminals.\n\nBecause of the strap, changing *either* switch changes whether the circuit is complete — so either one controls the lamp.",
    bn: "**টু-ওয়ে সুইচ** ব্যবস্থায় একটি বাতি দুই জায়গা থেকে নিয়ন্ত্রণ করা যায় — এটিই সিঁড়ির ওপর-নিচের খুব পরিচিত সাজসজ।\n\nপ্রতিটি সুইচে দুটি টার্মিনাল আছে। একটি তার দুটো সুইচের একটি করে টার্মিনাল জোড়া লাগায়: এটাই **স্ট্র্যাপ**। লাইভ প্রথম সুইচে যায়, আর বাতি থাকে বাকি দুটি টার্মিনালের মাঝে।\n\nস্ট্র্যাপের কারণে যেকোনো একটি সুইচ বদলালেই সার্কিট সম্পূর্ণ হওয়ার অবস্থা বদলায় — তাই যেকোনো একটিই বাতি নিয়ন্ত্রণ করে।",
  },
  {
    id: "https",
    link: "/lesson/Cryptography%20%26%20Digital%20Security/tls-handshake",
    topics: ["https", "tls", "ssl", "certificate", "encryption"],
    match: ["https", "tls", "ssl", "certificate", "handshake", "encrypt", "encryption", "how https works"],
    en: "**HTTPS** is TLS running on top of HTTP. The handshake goes like this:\n\n1. Your browser sends the encryption methods it supports.\n2. The server replies with its **certificate**, proving its identity, and its choice of method.\n3. Both run a **key exchange** (Diffie–Hellman) so both end up with the same shared secret — which never crossed the network.\n4. Everything from there on is encrypted.\n\nThe certificate is the part people forget: without it you could be talking to an impostor with perfect encryption.",
    bn: "**HTTPS** মানে HTTP-এর ওপরে TLS চালানো। হ্যান্ডশেক এভাবে চলে:\n\n১. ব্রাউজার তার সমর্থিত এনক্রিপশন পদ্ধতি পাঠায়।\n২. সার্ভার তার **সার্টিফিকেট** দিয়ে পরিচয় প্রমাণ করে এবং পদ্ধতি জানায়।\n৩. দুই পক্ষ **কী এক্সচেঞ্জ** (ডিফি-হেলম্যান) চালায়, ফলে দুজনের একই শেয়ার্ড সিক্রেট হয় — যা নেটওয়ার্ক দিয়ে কখনো যায়নি।\n৪. এরপর সবকিছু এনক্রিপ্টেড।\n\nসার্টিফিকেটের কথা মানুষ প্রায়ই ভুলে যায়: এটি ছাড়া আপনি নিখুঁত এনক্রিপশনসহ একজন ছদ্মবেশীর সাথেও কথা বলছেন হতে পারেন।",
  },
  {
    id: "bitcoin",
    link: "/lesson/Cryptography%20%26%20Digital%20Security/blockchain",
    topics: ["bitcoin", "blockchain", "mining", "proof of work", "hash"],
    match: ["bitcoin", "blockchain", "mining", "proof of work", "how does bitcoin", "crypto", "block"],
    en: "**Bitcoin** replaces a trusted middleman with a chain of hashes and a race to check work.\n\nTransactions go into a candidate block, which gets hashed. To add that block, a miner must find a hash below a target — everyone races, first one there writes the block. Each block includes the hash of the one before it, so changing any old transaction breaks every link after it.\n\nThe rule is simple: follow the longest chain of valid proofs of work. Everyone arrives at the same answer without ever talking to each other.",
    bn: "**বিটকয়েন** বিশ্বস্ত মধ্যস্থতার বদলে হ্যাশের শৃঙ্খল ও কাজ যাচাইয়ের প্রতিযোগিতা বসায়।\n\nট্রানজাকশন ব্লকে ঢোকে, ব্লকের হ্যাশ তোলা হয়। ব্লকটি যোগ করতে মাইনারকে টার্গেটের নিচে একটি হ্যাশ খুঁজতে হয় — সবাই দৌড়ায়, যে আগে পায় সে ব্লকটি লেখে। প্রতিটি ব্লকে আগের ব্লকের হ্যাস থাকে, তাই পুরোনো লেনদেন বদলালে এরপরের প্রতিটি সংযোগ ভেঙে যায়।\n\nনিয়মটাই সহজ: বৈধ প্রুফ অব ওয়ার্কের দীর্ঘতম শৃঙ্খল অনুসরণ করো। সবাই একই উত্তরে পৌঁছায়, একে অন্যের সাথে কথা না বলেই।",
  },
  {
    id: "quantum",
    link: "/lesson/Cryptography%20%26%20Digital%20Security/qubits",
    topics: ["quantum", "post-quantum", "shor", "grover"],
    match: ["quantum", "post-quantum", "post quantum", "shor", "grover", "quantum computer", "quantum threat"],
    en: "Quantum computers break the maths most encryption leans on — but not all of it, and not yet.\n\n**Shor's algorithm** factors large numbers in polynomial time, which breaks RSA and elliptic-curve schemes outright. But symmetric encryption like AES-256 survives: Grover's attack needs brute force to double, which is entirely practical with a longer key.\n\nThe real urgency is **harvest now, decrypt later** — data captured today could be decrypted in future. That is why post-quantum algorithms are being deployed now rather than later.",
    bn: "কোয়ান্টাম কম্পিউটার আজকের বেশিরভাগ এনক্রিপশনের ভিত্তির গণিত ভেঙে দিতে পারে — তবে সব নয়, এখনো নয়।\n\n**শোরের অ্যালগরিদম** বড় সংখ্যা বিশ্লেষণ বহুগুণ সময়ে করে ফেলে, ফলে RSA আর এলিপটিক কার্ভ স্কিম ভেঙে যায়। কিন্তু AES-256-এর মতো সিমেট্রিক এনক্রিপশন টিকে থাকে: গ্রোভারের আক্রমণে ব্রুট ফোর্সের সময় দ্বিগুণ হতে হয়, যা লম্বা কীতে সম্পূর্ণই করা সম্ভব।\n\nআসল জরুরি বিষয় হলো **এখন কাটা, পরে ডিক্রিপ্ট** — আজ সংগৃহীত ডেটা ভবিষ্যতে ডিক্রিপ্ট হতে পারে। তাই পোস্ট-কোয়ান্টাম অ্যালগরিদম এখনই নিয়োগ করা হচ্ছে, পরে নয়।",
  },
  {
    id: "ciphers",
    link: "/lesson/Cryptography%20%26%20Digital%20Security/caesar-to-enigma",
    topics: ["cipher", "encryption history", "caesar", "enigma", "cryptography"],
    match: ["cipher", "caesar", "enigma", "cryptography", "history of encryption", "code", "secret code", "ancient cipher"],
    en: "The history of secret codes is a history of better and better ideas:\n\n- **Caesar's cipher** — shift every letter. Only 26 keys, so brute force wins.\n- **Frequency analysis** — the flaw in every simple substitution. E is the most common letter in English, whatever the alphabet.\n- **The one-time pad** — unbreakable, but the key must be as long as the message and used exactly once.\n- **Enigma** — machines so complex that brute force was impossible; broken by analysis of human operators' habits.\n\nThe through-line: security comes from the number of possibilities, not from keeping the method secret.",
    bn: "গোপন কোডের ইতিহাস হলো ধারাবাহিকভাবে ভালো ভালো ধারণার ইতিহাস:\n\n- **সিজারের সাইফার** — প্রতিটি অক্ষর সরানো। মাত্র ২৬টি কী, তাই ব্রুট ফোর্সে পরাজয়।\n- **ফ্রিকোয়েন্সি অ্যানালাইসিস** — সরল সাবস্টিটিউশনের দুর্বলতা। ইংরেজিতে সবচেয়ে সাধারণ অক্ষর E, অ্যালফাবেট যাই হোক।\n- **ওয়ান-টাইম প্যাড** — ভাঙা অসম্ভব, তবে কী বার্তার সমান দীর্ঘ হতে হবে এবং ঠিক একবার ব্যবহার করতে হবে।\n- **এনিগমা** — এত জটিল যন্ত্র যে ব্রুট ফোর্স অসম্ভব ছিল; ভাঙা হয়েছিল অপারেটরদের অভ্যাস বিশ্লেষণ করে।\n\nমূল সূত্র: নিরাপত্তা আসে সম্ভাবনার সংখ্যা থেকে, পদ্ধতি গোপন রেখে নয়।",
  },
  {
    id: "electricity",
    topics: ["electricity", "basic electricity", "current", "ac", "dc"],
    match: ["electricity", "basic electricity", "ac and dc", "alternating current", "direct current", "battery"],
    en: "**Electricity** comes down to three things:\n\n- **Voltage** — the push, measured in volts\n- **Current** — the flow, measured in amps\n- **Resistance** — the opposition, measured in ohms\n\nAnd one law connecting them: **V = I × R**.\n\nIn your home, the supply is **AC** (alternating current) at 230V in most countries, because it transforms cleanly for long distances. A battery gives you **DC** (direct current), which is what electronics actually prefer.",
    bn: "**বিদ্যুৎ** মূলত তিনটি জিনিসে সারসংক্ষেপ:\n\n- **ভোল্টেজ** — চাপ, ভোল্টে মাপা\n- **কারেন্ট** — প্রবাহ, অ্যাম্পিয়ারে মাপা\n- **প্রতিরোধ** — বাধা, ওহমে মাপা\n\nআর একটি সূত্র: **V = I × R**।\n\nবাড়িতে সাপ্লাই **AC** (অল্টারনেটিং কারেন্ট), বেশিরভাগ দেশে 230V — কারণ দূরপাল্লায় পাঠাতে সহজে ট্রান্সফর্ম করা যায়। ব্যাটারি দেয় **DC** (ডাইরেক্ট কারেন্ট), ইলেকট্রনিক্স আসলে এটাই পছন্দ করে।",
  },
  {
    id: "led",
    topics: ["led", "diode", "zener", "rectifier"],
    match: ["led", "diode", "zener", "rectifier", "led polarity", "led burn", "colour"],
    en: "An **LED** is a diode that emits light — and a diode only lets current flow one way. Get the polarity wrong and it will not light; push too much current through it and it burns out.\n\nEach colour has a forward voltage: red about 1.8V, yellow and green about 2.1V, blue and white about 3.3V. That is why a single red LED on a 5V supply needs a resistor — the rest of the voltage has to go somewhere.\n\n**Zener diodes** are used the other way round: they are designed to break down at a set voltage, which makes them useful for voltage regulation.",
    bn: "**LED** হলো এমন ডায়োড যা আলো নিঃসরণ করে — আর ডায়োড কারেন্ট একদিকেই যেতে দেয়। পোলারিটি ভুল হলে জ্বলবে না; বেশি কারেন্ট গেলে পুড়ে যাবে।\n\nপ্রতিটি রঙের ফরওয়ার্ড ভোল্টেজ আলাদা: লাল প্রায় 1.8V, হলুদ-সবুজ প্রায় 2.1V, নীল-সাদা প্রায় 3.3V। এ কারণেই 5V সাপ্লাইতে একটি লাল LED-এর সাথে রেজিস্টর লাগে — বাকি ভোল্টেজ কোথাও যেতে হয়।\n\n**জেনার ডায়োড** উল্টো কাজ করে: নির্দিষ্ট ভোল্টেজে ভেঙে পড়ে, তাই ভোল্টেজ নিয়ন্ত্রণে কাজে লাগে।",
  },
  {
    id: "rsa",
    link: "/lesson/Cryptography%20%26%20Digital%20Security/rsa",
    topics: ["rsa", "factoring", "public key encryption"],
    match: ["rsa", "factoring", "public key", "padlock"],
    en: "**RSA** is a padlock anyone can close and only one person can open.\n\nPick two large primes, multiply them, and publish the product. Multiplying is instant; factoring that huge product back into the two primes is hopeless — so anyone can lock a message with the public number, but only the owner of the two primes can unlock it with the private key.\n\nThat one trick lets strangers agree on secrets and sign things — the foundation of HTTPS certificates and Bitcoin signatures. A large quantum computer running Shor's algorithm would break it, which is why the world is migrating to post-quantum replacements.",
    bn: "**RSA** হলো এমন একটা padlock যা যে কেউ বন্ধ করতে পারে, কিন্তু খুলতে পারে শুধু একজন মানুষ।\n\nদুটো বড় prime বেছে গুণ করুন, আর গুণফলটা প্রকাশ করে দিন। গুণ করা মুহূর্তের ব্যাপার; কিন্তু সেই বিরাট গুণফলকে আবার দুটো prime-এ ভাঙা প্রায় অসম্ভব — তাই যে কেউ public number দিয়ে একটা message lock করতে পারে, কিন্তু দুটো prime-এর মালিকই শুধু private key দিয়ে খুলতে পারে।\n\nএই একটা trick-ই অপরিচিতদের secret-এ একমত হতে আর জিনিস sign করতে দেয় — HTTPS certificate আর Bitcoin signature-এর ভিত্তি। Shor's algorithm চালানো একটা বড় quantum computer এটা ভেঙে ফেলবে, তাই দুনিয়া post-quantum বদলির দিকে যাচ্ছে।",
  },
  {
    id: "hashing",
    link: "/lesson/Cryptography%20%26%20Digital%20Security/hashing",
    topics: ["hashing", "hash function", "hash", "fingerprint", "md5", "sha-256", "sha256"],
    match: ["hashing", "hash function", "hash", "fingerprint", "sha-256", "md5"],
    en: "A **hash function** turns any data into a short, fixed-size fingerprint.\n\nThe same input always gives the same fingerprint, and changing even one letter gives a completely different one. Going backwards — from fingerprint to data — is hopeless, and so is finding two different inputs with the same fingerprint.\n\nThat makes hashes perfect for checking downloads haven't been tampered with, storing passwords safely (with salt and a slow hash), and chaining Bitcoin blocks together. MD5 and SHA-1 once looked just as strong — until people forged collisions for both.",
    bn: "একটা **hash function** যেকোনো data-কে ছোট, নির্দিষ্ট আকারের fingerprint-এ পরিণত করে।\n\nএকই input সবসময় একই fingerprint দেয়, আর একটা অক্ষর বদলালেই সম্পূর্ণ আলাদা একটা দেয়। পেছনে যাওয়া — fingerprint থেকে data — আশাহীন, আর একই fingerprint-ওয়ালা দুটো আলাদা input খোঁজাও তেমনি।\n\nতাই download বদলানো হয়নি কি না যাচাই করতে, password নিরাপদে রাখতে (salt আর slow hash দিয়ে), আর Bitcoin block গুলো শিকলে বাঁধতে hash একদম পারফেক্ট। MD5 আর SHA-1 একসময় সমানই শক্ত মনে হতো — যতক্ষণ না মানুষ দুটোরই collision জাল করে ফেলল।",
  },
  {
    id: "dns",
    link: "/lesson/Cryptography%20%26%20Digital%20Security/dns",
    topics: ["dns", "domain name", "phone book"],
    match: ["dns", "domain name", "phone book"],
    en: "**DNS** is the internet's phone book: it turns names like `bank.example` into the IP addresses computers actually use.\n\nYour browser asks a resolver, which answers from its cache or asks further up the chain. The catch: classic DNS answers are unsigned — anyone who can answer first, or poison a cache, can send you to a fake bank.\n\nHTTPS certificates limit the damage, and DNS-over-HTTPS plus signed answers (DNSSEC) are closing the gap. The whole story is in the DNS lesson.",
    bn: "**DNS** হলো internet-এর phone book: এটা `bank.example`-এর মতো নামকে আসল IP address-এ পরিণত করে, যা computer ব্যবহার করে।\n\nআপনার browser একটা resolver-কে জিজ্ঞেস করে, সে cache থেকে উত্তর দেয় বা শিকলের আরও উপরে জিজ্ঞেস করে। সমস্যা: classic DNS answer-এ কোনো signature থাকে না — যে আগে উত্তর দিতে পারে, বা cache-এ বিষ ঢোকাতে পারে, সে আপনাকে ভুয়া bank-এ পাঠিয়ে দিতে পারে।\n\nHTTPS certificate ক্ষতি সীমিত করে, আর DNS-over-HTTPS প্লাস signed answer (DNSSEC) সেই ফাঁক বন্ধ করছে। পুরো গল্পটা DNS lesson-এ আছে।",
  },
  {
    id: "wifi-security",
    link: "/lesson/Cryptography%20%26%20Digital%20Security/wpa2",
    topics: ["wifi", "wi-fi", "wpa2", "wpa3", "wireless", "wep"],
    match: ["wifi", "wi-fi", "wireless", "wpa2", "wpa3", "wep"],
    en: "Wi-Fi is radio anyone nearby can hear, so the lock has to come from cryptography, not from keeping people away.\n\n**WEP**, the first Wi-Fi lock, was broken by design and falls in about a minute. **WPA2** derives fresh keys from your password with a four-way handshake — the password itself never crosses the air — but a weak password can still be guessed offline from a captured handshake. **WPA3** fixes that with a handshake that resists offline guessing.\n\nStart with how Wi-Fi works, then WPA2, then cracking: /lesson/Cryptography%20%26%20Digital%20Security/how-wifi-works",
    bn: "Wi-Fi হলো এমন radio যা কাছাকাছি যে কেউ শুনতে পারে, তাই lock-টা আসতে হয় cryptography থেকে, মানুষ দূরে রাখা থেকে নয়।\n\n**WEP**, প্রথম Wi-Fi lock, design থেকেই ভাঙা ছিল আর এক মিনিটের মতো সময়ে পড়ে যায়। **WPA2** আপনার password থেকে four-way handshake দিয়ে নতুন key বানায় — password নিজে কখনো বাতাসে যায় না — কিন্তু দুর্বল password ধরা পড়া handshake থেকে offline guess করা যায়। **WPA3** offline guessing প্রতিরোধ করে এমন handshake দিয়ে সেটা ঠিক করে।\n\nশুরু করুন Wi-Fi কীভাবে কাজ করে, তারপর WPA2, তারপর cracking: /lesson/Cryptography%20%26%20Digital%20Security/how-wifi-works",
  },
  {
    id: "passwords",
    link: "/lesson/Cryptography%20%26%20Digital%20Security/password-storage",
    topics: ["password storage", "passwords", "password hashing", "argon2", "bcrypt", "salt"],
    match: ["password storage", "store passwords", "password hashing", "argon2", "bcrypt", "salt", "passwords stored"],
    en: "A site should never store your actual password — if its database leaks, a plaintext password hands attackers the keys to everywhere you reuse it.\n\nInstead it stores a **salted, slow hash** (Argon2, bcrypt or scrypt): a fingerprint that is deliberately expensive to compute. Each login adds a fresh random salt, so two identical passwords look completely different, and rainbow tables are useless.\n\nAttackers who steal the hashes then have to guess password by password — and the slow hash turns that into years of work. Reuse still hurts, which is why passkeys exist.",
    bn: "একটা site-এর কখনো আপনার আসল password জমা রাখা উচিত নয় — তার database ফাঁস হলে, plaintext password attacker-দের হাতে তুলে দেয় আপনি যেখানে যেখানে সেটা আবার ব্যবহার করেছেন, সব জায়গার key।\n\nবরং সেটা জমা রাখে **salt-সহ slow hash** (Argon2, bcrypt বা scrypt): এমন একটা fingerprint যা ইচ্ছে করে দামি করে হিসাব করা হয়। প্রতিটা login-এ নতুন random salt যোগ হয়, তাই দুটো একই password সম্পূর্ণ আলাদা দেখায়, আর rainbow table অকেজো।\n\nHash চুরি করতে পারা attacker-দের তখন password ধরে ধরে guess করতে হয় — আর slow hash সেটাকে বছরের কাজে পরিণত করে। Reuse এখনো ক্ষতি করে, তাই passkey এসেছে।",
  },
  {
    id: "sql-injection",
    link: "/lesson/Cryptography%20%26%20Digital%20Security/sql-injection",
    topics: ["sql injection", "sqli", "injection"],
    match: ["sql injection", "sqli"],
    en: "**SQL injection** happens when what you type into a form becomes part of the database command itself.\n\nIf a site builds its query by gluing your input straight into the SQL string, an attacker can type `' OR '1'='1` as their username and log in without a password — or dump the whole users table.\n\nThe fix is **parameterized queries**: the code and your data travel separately, so the database can never mistake your words for instructions. The lesson shows the attack working, then the fix.",
    bn: "**SQL injection** ঘটে যখন আপনি form-এ যা লেখেন তা database command-এরই অংশ হয়ে যায়।\n\nকোনো site যদি আপনার input সরাসরি SQL string-এ জুড়ে query বানায়, attacker তার username হিসেবে `' OR '1'='1` লিখে password ছাড়াই login করতে পারে — বা পুরো users table ফেলে দিতে পারে।\n\nFix হলো **parameterized query**: code আর আপনার data আলাদা আলাদা যায়, তাই database কখনো আপনার কথাকে instruction ভেবে ভুল করতে পারে না। Lesson-এ attack-টা কাজ করতে দেখানো হয়েছে, তারপর fix।",
  },
  {
    id: "course-list",
    topics: ["courses", "what courses", "list"],
    match: ["what courses", "list courses", "which courses", "available courses", "show me courses"],
    en: "There are four courses here:\n\n- **System Design** — how big systems stay up, from load balancing to consensus\n- **Well-Kept Secrets** — ciphers, HTTPS, Bitcoin, AI and quantum, and what breaks them\n- **Electronics 101** — components, circuits and the maths behind them\n- **How It's Wired** — household wiring, the distribution board, motors and solar\n\nTell me which one interests you and I will point you at the right first lesson.",
    bn: "এখানে চারটি কোর্স আছে:\n\n- **সিস্টেম ডিজাইন** — লোড ব্যালান্সিং থেকে কনসেনসাস পর্যন্ত, বড় সিস্টেম টিকে থাকে কীভাবে\n- **ওয়েল-কেপ্ট সিক্রেটস** — সাইফার, HTTPS, বিটকয়েন, AI ও কোয়ান্টাম, এবং কী কী ভেঙে পড়ে\n- **ইলেকট্রনিক্স ১০১** — কম্পোনেন্ট, সার্কিট ও পেছনের গণিত\n- **হাউ-ইটস ওয়ায়ার্ড** — বাড়ির ওয়্যারিং, ডিস্ট্রিবিউশন বোর্ড, মোটর ও সোলার\n\nকোনটি আপনার ভালো লাগছে বলুন, আমি প্রথম লেসনটি দেখিয়ে দেব।",
  },
  {
    id: "help",
    topics: ["help", "what can you do", "commands"],
    match: ["what can you do", "help me", "how do you work", "what are you", "commands", "options"],
    en: "I know every lesson in all four courses. Try asking me:\n\n- **\"Where should I start?\"** — a recommended starting point\n- **\"Explain load balancing\"** — or any other topic\n- **\"What is a capacitor?\"** — an electronics question\n- **\"How does an RCD work?\"** — a wiring question\n\nI also know the full lesson list, so ask for one and I will link straight to it.",
    bn: "চারটি কোর্সের প্রতিটি লেসন আমি জানি। চেষ্টা করুন:\n\n- **\"আমি কোথা থেকে শুরু করব?\"** — প্রস্তাবিত শুরুর বিন্দু\n- **\"লোড ব্যালান্সিং ব্যাখ্যা করো\"** — বা অন্য যেকোনো বিষয়\n- **\"ক্যাপাসিটর কী?\"** — ইলেকট্রনিক্সের প্রশ্ন\n- **\"আরসিডি কীভাবে কাজ করে?\"** — ওয়্যারিংয়ের প্রশ্ন\n\nসম্পূর্ণ লেসন তালিকাও আমি জানি, তাই যেটা চান বলুন — সরাসরি লিঙ্ক দিয়ে দেব।",
  },
];

/* ==========================================================================
   Matching
   ========================================================================== */

/** Normalise text for matching: lowercase, strip punctuation, collapse spaces. */
function norm(s) {
  return String(s || "")
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s]+/gu, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * Bangla and Hindi use loanwords written in Latin script, so we keep a
 * transliteration-friendly normaliser that also strips vowel signs.
 */
function normLoose(s) {
  return norm(s)
    .replace(/[ঀ-৿]/g, (c) => {
      // Map a few Bangla consonants to a Latin hint for matching
      const map = {
        "ক": "k", "খ": "kh", "গ": "g", "ঘ": "gh", "ঙ": "ng",
        "চ": "c", "ছ": "ch", "জ": "j", "ঝ": "jh", "ঞ": "ny",
        "ট": "t", "ঠ": "th", "ড": "d", "ঢ": "dh", "ণ": "n",
        "ত": "t", "থ": "th", "দ": "d", "ধ": "dh", "ন": "n",
        "প": "p", "ফ": "f", "ব": "b", "ভ": "bh", "ম": "m",
        "য": "j", "র": "r", "ল": "l", "শ": "sh", "ষ": "sh",
        "স": "s", "হ": "h",
      };
      return map[c] ? ` ${map[c]} ` : " ";
    })
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * Damerau-Levenshtein distance — like Levenshtein, but a transposition of
 * two adjacent characters counts as a single edit. Real typos are usually
 * transpositions ("recieve" for "receive"), so this matches far better
 * than plain Levenshtein.
 *
 * Bounded comparison so short strings do not match everything.
 */
function editDistance(a, b, max = 2) {
  if (a === b) return 0;
  if (Math.abs(a.length - b.length) > max) return max + 1;

  const rows = a.length + 1;
  const cols = b.length + 1;
  const d = Array.from({ length: rows }, () => new Array(cols).fill(0));

  for (let i = 0; i < rows; i += 1) d[i][0] = i;
  for (let j = 0; j < cols; j += 1) d[0][j] = j;

  for (let i = 1; i < rows; i += 1) {
    let rowMin = d[i][0];
    for (let j = 1; j < cols; j += 1) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      let best = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + cost);

      // Transposition: "ab" typed as "ba"
      if (
        i > 1 &&
        j > 1 &&
        a[i - 1] === b[j - 2] &&
        a[i - 2] === b[j - 1]
      ) {
        best = Math.min(best, d[i - 2][j - 2] + 1);
      }

      d[i][j] = best;
      if (best < rowMin) rowMin = best;
    }
    if (rowMin > max) return max + 1;
  }

  return d[a.length][b.length];
}

/**
 * Score a knowledge entry against the user's question.
 * Returns 0 when the entry does not apply.
 */
const STOPWORDS = new Set([
  "what", "is", "the", "a", "an", "how", "does", "do", "did", "can", "could", "tell", "me",
  "about", "explain", "please", "of", "to", "in", "on", "for", "and", "or", "it", "its", "this",
  "that", "with", "from", "are", "was", "were", "be", "been", "i", "you", "we", "they", "he",
  "she", "by", "at", "as", "ki", "kivabe", "kibhabe", "kemon", "keno", "kothay", "kotha", "ke",
  "kar", "ami", "amar", "eta", "ota", "hoye", "hobe", "kore", "korbo", "shuru", "theke", "diye",
  "ekta", "ekti", "কী", "কীভাবে", "কিভাবে", "কেন", "কোথায়", "কোথা", "থেকে", "করে", "করব",
  "হয়", "হবে", "এটা", "ওটা", "একটা", "আমার", "আমি", "তুমি", "বলুন", "বলো",
]);

function tokensOf(text) {
  return norm(text).split(" ").filter(Boolean);
}

function sigTokens(text) {
  return tokensOf(text).filter((w) => !STOPWORDS.has(w) && (w.length > 2 || (w.length >= 2 && /[a-z0-9]/.test(w))));
}

function tokenHit(qTokens, kw) {
  if (qTokens.has(kw)) return true;
  if (kw.length < 4) return false;
  for (const qt of qTokens) {
    if (qt.length >= 4 && (qt.startsWith(kw) || kw.startsWith(qt))) return true;
  }
  return false;
}

function phraseIn(phrase, paddedQ) {
  const p = norm(phrase);
  return p && paddedQ.includes(" " + p + " ");
}

function scoreEntry(entry, q, qTokens) {
  const paddedQ = " " + q + " ";
  let best = 0;

  for (const phrase of [...entry.topics, ...entry.match]) {
    if (phraseIn(phrase, paddedQ)) best = Math.max(best, 100 + norm(phrase).length);
  }
  if (best >= 100) return best;

  const kws = new Set();
  for (const phrase of [...entry.topics, ...entry.match]) {
    for (const w of sigTokens(phrase)) kws.add(w);
  }
  const hits = [...kws].filter((kw) => tokenHit(qTokens, kw));
  if (hits.length >= 2) best = Math.max(best, 60 + hits.length * 5);
  else if (hits.length === 1) {
    const kw = hits[0];
    if (kw.length >= 6) best = Math.max(best, 56);
    else if (kw.length >= 4) best = Math.max(best, 50);
  }

  // Typo tolerance, only as a supporting signal on top of a real token hit
  // (never enough on its own): "odmoss law" hits "law" exactly and "odmoss"
  // is a mangled "ohms". The tolerance scales with word length and the
  // first letter must match, which keeps gibberish ("asdfqwerzxcv") out.
  const typoHit = (exclude) => {
    for (const kw of kws) {
      if (kw.length < 4 || exclude.has(kw)) continue;
      for (const qt of qTokens) {
        if (qt.length < 4 || qt[0] !== kw[0] || qt === kw) continue;
        const tol = Math.max(1, Math.ceil(Math.max(qt.length, kw.length) / 2));
        if (editDistance(qt, kw, tol) <= tol) return true;
      }
    }
    return false;
  };
  if (best === 0 && hits.length === 1 && typoHit(new Set(hits))) {
    best = Math.max(best, 56);
  } else if (best === 0 && typoHit(new Set())) {
    best = Math.max(best, 42);
  }
  return best;
}

/** Find the best matching knowledge entry, or null. */
function matchKB(question) {
  const q = norm(question);
  if (!q) return null;
  const qTokens = new Set(tokensOf(q));
  let best = null;
  let bestScore = 0;
  for (const entry of KB) {
    const sc = scoreEntry(entry, q, qTokens);
    if (sc > bestScore) {
      bestScore = sc;
      best = entry;
    }
  }
  return bestScore >= 50 ? { entry: best, score: bestScore } : null;
}

/**
 * Look for a lesson whose title matches the question.
 * Returns the lesson record or null.
 */
/* Direct term -> lesson aliases (checked before everything else). */
const LESSON_ALIASES = [
  ["rsa", "well-kept-secrets", "rsa"],
  ["tls handshake", "well-kept-secrets", "tls-handshake"],
  ["tls", "well-kept-secrets", "tls-handshake"],
  ["ssl stripping", "well-kept-secrets", "ssl-stripping"],
  ["dns", "well-kept-secrets", "dns"],
  ["domain name", "well-kept-secrets", "dns"],
  ["hashing", "well-kept-secrets", "hashing"],
  ["hash function", "well-kept-secrets", "hashing"],
  ["quantum computer", "well-kept-secrets", "qubits"],
  ["qubit", "well-kept-secrets", "qubits"],
  ["shor", "well-kept-secrets", "shor"],
  ["grover", "well-kept-secrets", "grover"],
  ["wi fi encryption", "well-kept-secrets", "wpa2"],
  ["wifi encryption", "well-kept-secrets", "wpa2"],
  ["wpa3", "well-kept-secrets", "wifi-cracking"],
  ["wpa2", "well-kept-secrets", "wpa2"],
  ["how does wifi work", "well-kept-secrets", "how-wifi-works"],
  ["how wi fi works", "well-kept-secrets", "how-wifi-works"],
  ["wifi", "well-kept-secrets", "how-wifi-works"],
  ["wi fi", "well-kept-secrets", "how-wifi-works"],
  ["password storage", "well-kept-secrets", "password-storage"],
  ["store passwords", "well-kept-secrets", "password-storage"],
  ["passkey", "well-kept-secrets", "passkeys"],
  ["oauth", "well-kept-secrets", "oauth"],
  ["google login", "well-kept-secrets", "oauth"],
  ["sql injection", "well-kept-secrets", "sql-injection"],
  ["xss", "well-kept-secrets", "xss"],
  ["cross site scripting", "well-kept-secrets", "xss"],
  ["stuxnet", "well-kept-secrets", "stuxnet"],
  ["ransomware", "well-kept-secrets", "ransomware"],
  ["power grid", "well-kept-secrets", "power-grid"],
  ["deepfake", "well-kept-secrets", "deepfakes"],
  ["prompt injection", "well-kept-secrets", "prompt-injection"],
  ["seed phrase", "well-kept-secrets", "bitcoin-keys"],
  ["bitcoin wallet", "well-kept-secrets", "bitcoin-keys"],
  ["wallet", "well-kept-secrets", "bitcoin-keys"],
  ["proof of work", "well-kept-secrets", "blockchain"],
  ["blockchain", "well-kept-secrets", "blockchain"],
  ["double spend", "well-kept-secrets", "double-spend"],
  ["elliptic curve", "well-kept-secrets", "elliptic-curves"],
  ["signatures", "well-kept-secrets", "signatures"],
  ["certificate", "well-kept-secrets", "certificates"],
  ["load balancer", "system-design", "load-balancing"],
  ["load balancing", "system-design", "load-balancing"],
  ["caching", "system-design", "caching"],
  ["cache", "system-design", "caching"],
  ["sharding", "system-design", "sharding"],
  ["consensus", "system-design", "consensus"],
  ["raft", "system-design", "consensus"],
];

function matchAlias(question) {
  const q = norm(question);
  const paddedQ = " " + q + " ";
  const qTokens = new Set(tokensOf(q));
  for (const [phrase, courseId, slug] of LESSON_ALIASES) {
    if (phraseIn(phrase, paddedQ)) return getCourse(courseId) ? { courseId, slug } : null;
    const pts = sigTokens(phrase);
    if (pts.length && pts.every((t) => tokenHit(qTokens, t))) return { courseId, slug };
  }
  return null;
}

function matchLesson(question) {
  const q = norm(question);
  if (!q) return null;
  const paddedQ = " " + q + " ";
  const qTokens = new Set(tokensOf(q));
  let best = null;
  let bestScore = 0;

  for (const lesson of LESSON_INDEX.values()) {
    const bnTitle = LESSONS_BN[lesson.slug] || "";
    if (phraseIn(lesson.title, paddedQ) || (bnTitle && phraseIn(bnTitle, paddedQ))) {
      const sc = 130;
      if (sc > bestScore) { bestScore = sc; best = lesson; }
      continue;
    }

    const sig = new Set([
      ...sigTokens(lesson.title),
      ...sigTokens(bnTitle),
      ...String(lesson.slug).split("-").filter((w) => !STOPWORDS.has(w)),
    ]);
    if (!sig.size) continue;

    const slugToks = String(lesson.slug).split("-").filter(Boolean);
    const slugHits = slugToks.filter((t) => qTokens.has(t)).length;
    if (slugToks.length && slugHits === slugToks.length) {
      if (120 > bestScore) { bestScore = 120; best = lesson; }
      continue;
    }

    const hits = [...sig].filter((kw) => tokenHit(qTokens, kw)).length;
    if (!hits) continue;
    const ratio = hits / sig.size;
    if (sig.size > 1 && hits < 2 && ratio < 0.6) continue;
    let sc = Math.round(ratio * 100 + hits * 5);
    if (slugToks.length <= 2 && slugHits >= 1) sc = Math.max(sc, 85);
    if (sc > bestScore) { bestScore = sc; best = lesson; }
  }

  return bestScore >= 60 ? best : null;
}

/** Format a lesson answer with its actual content. */
function stripTags(s2) {
  return String(s2 || "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
}

function lessonAnswer(lesson, lang) {
  const bn = lang === "bn";
  const title =
    (bn && (LESSONS_BN[lesson.slug] || lessonTitleBn(lesson.courseId, lesson.slug))) || lesson.title;
  const courseName =
    (bn && COURSES_BN[lesson.courseId]?.title) || lesson.courseTitle;
  const chapterName =
    (bn && CHAPTERS_BN[lesson.chapterId]) || lesson.chapterTitle;

  let summary = "";
  let firstBody = "";
  let secondTitle = "";

  if (lesson.courseId === "well-kept-secrets") {
    const d = WKS_LESSONS[lesson.slug];
    summary = (bn && WKS_LESSON_SUMMARIES_BN[lesson.slug]) || d?.summary || "";
    const bnSteps = bn ? WKS_STEPS_BN[lesson.slug] : null;
    firstBody =
      bnSteps?.steps?.[0]?.body?.join(" ") || stripTags(d?.steps?.[0]?.body?.[0]);
    secondTitle = bnSteps?.steps?.[1]?.title || d?.steps?.[1]?.title || "";
  } else if (lesson.courseId === "system-design") {
    const d = SD_LESSONS[lesson.slug];
    const bnL = SD_BN.lessons?.[lesson.slug];
    summary =
      (bn && (EASY_BN_SUMMARIES[lesson.slug] || bnL?.summary)) || d?.summary || "";
    firstBody =
      (bn && bnL?.steps?.[0]?.body?.join(" ")) || stripTags(d?.steps?.[0]?.body?.[0]);
    secondTitle = (bn && bnL?.steps?.[1]?.title) || d?.steps?.[1]?.title || "";
  } else {
    const content = getContent(lesson.courseId, lesson.slug, lang);
    const steps = content?.steps || [];
    summary = stripTags(steps[0]?.body);
    firstBody = summary;
    secondTitle = steps[1]?.title || "";
  }

  if (bn) {
    return (
      (`**${title}** — ${courseName} থেকে, ${chapterName} অধ্যায়ে।\n\n` +
        (summary ? `${summary}\n\n` : "") +
        (firstBody ? `${firstBody}\n\n` : "") +
        (secondTitle ? `তারপর ধাপে ধাপে: ${secondTitle}।\n\n` : "")) +
      `পুরো লেসনটি দেখুন: /lesson/${courseRouteSegment(lesson.courseId)}/${lesson.slug}`
    );
  }
  return (
    (`**${title}** — from ${courseName}, in the ${chapterName} chapter.\n\n` +
      (summary ? `${summary}\n\n` : "") +
      (firstBody ? `${firstBody}\n\n` : "") +
      (secondTitle ? `Then it builds from there: ${secondTitle}.\n\n` : "")) +
    `Open the full lesson: /lesson/${courseRouteSegment(lesson.courseId)}/${lesson.slug}`
  );
}

/**
 * Produce an answer for a question.
 *
 * Both the knowledge base and the lesson registry are scored. The richer
 * knowledge-base answer wins when it matches at least as strongly, so a
 * question like "explain bitcoin" gets the explanation rather than a bare
 * pointer at the lesson.
 *
 * @param {string} question
 * @param {string} lang  active language code
 * @returns {{text: string, link?: string}}
 */
export function answer(question, lang = "en") {
  const bn = lang === "bn";

  const alias = matchAlias(question);
  if (alias) {
    const lesson = LESSON_INDEX.get(alias.courseId + "/" + alias.slug) || null;
    const found = lesson || { courseId: alias.courseId, slug: alias.slug, title: alias.slug, courseTitle: getCourse(alias.courseId)?.title || "", chapterId: "", chapterTitle: "" };
    return { text: lessonAnswer(found, lang), link: `/lesson/${courseRouteSegment(alias.courseId)}/${alias.slug}` };
  }

  const kb = matchKB(question);
  const lesson = matchLesson(question);

  // 1. Knowledge base — it carries a full explanation
  if (kb && (!lesson || kb.score >= 60)) {
    const entry = kb.entry;
    const body = bn && entry.bn ? entry.bn : entry.en;
    const suffix = entry.link ? `\n\n${bn ? "পুরো লেসনটি দেখুন" : "Open the lesson"}: ${entry.link}` : "";
    return { text: body + suffix, link: entry.link };
  }

  // 2. A specific lesson
  if (lesson) {
    return {
      text: lessonAnswer(lesson, lang),
      link: `/lesson/${courseRouteSegment(lesson.courseId)}/${lesson.slug}`,
    };
  }

  // 3. Knowledge base, weaker match
  if (kb) {
    const entry = kb.entry;
    const body = bn && entry.bn ? entry.bn : entry.en;
    const suffix = entry.link ? `\n\n${bn ? "পুরো লেসনটি দেখুন" : "Open the lesson"}: ${entry.link}` : "";
    return { text: body + suffix, link: entry.link };
  }

  // 4. A course mentioned by name
  const q = norm(question);
  for (const course of COURSES) {
    const title = norm(course.title);
    if (title && q.includes(title)) {
      if (bn) {
        return {
          text: `**${course.title}** — ${course.description}\n\nশুরু করুন: /course/${courseRouteSegment(course)}`,
          link: `/course/${courseRouteSegment(course)}`,
        };
      }
      return {
        text: `**${course.title}** — ${course.description}\n\nStart here: /course/${courseRouteSegment(course)}`,
        link: `/course/${courseRouteSegment(course)}`,
      };
    }
  }

  // 5. Nothing matched
  return {
    text: bn
      ? "এটি আমার জানা নেই। চারটি কোর্সের কোনো বিষয় নিয়ে জিজ্ঞাসা করুন — যেমন \"লোড ব্যালান্সিং\", \"ক্যাপাসিটর\", \"আরসিডি\" — অথবা বলুন \"আমি কোথা থেকে শুরু করব\"।"
      : "I don't have that one yet. Try asking about something from the four courses — \"load balancing\", \"capacitor\", \"RCD\" — or just ask me \"where should I start?\".",
  };
}

/** The four quick-reply suggestions, in the active language. */
export function suggestions(lang = "en") {
  if (lang === "bn") {
    return [
      "আমি কোথা থেকে শুরু করব?",
      "লোড ব্যালান্সিং ব্যাখ্যা করো",
      "ক্যাপাসিটর কী?",
      "আরসিডি কীভাবে কাজ করে?",
    ];
  }
  return [
    "Where should I start?",
    "Explain load balancing",
    "What is a capacitor?",
    "How does an RCD work?",
  ];
}

export { KB };
