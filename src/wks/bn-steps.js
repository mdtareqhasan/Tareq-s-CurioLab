/* Well-Kept Secrets — Bangla step text (lesson guide), chapter by chapter.
   Scene labels/diagram text stay English (like the SD Bangla lessons);
   the explanation is natural Bangla with cryptography terms in English.
   Missing lessons fall back to English in src/wks/view.js. */
export const WKS_STEPS_BN = {
  "what-runs-on-crypto": {
    goals: [
      "একটা শহরে সবকিছুই কথা বলে",
      "প্রতিটা connection-এ একটা lock",
      "Lock-এর নিচে চারটা ভিত্তি (stone)",
      "একটা stone ভাঙলে কী ভাঙবে",
      "Stone যেভাবে ভাঙে, তিন উপায়ে",
    ],
    steps: [
      {
        short: "সকাল",
        title: "এক সকাল",
        body: [
          "Alice তার ফোন তুলে bank balance দেখে। Request-টা তার ফোন থেকে cell tower হয়ে, mobile carrier পেরিয়ে, internet পেরিয়ে তার bank-এ পৌঁছায়। উত্তর একই পথে ফিরে আসে।",
          "এক সেকেন্ডেরও কম সময় লাগে, আর সে কিছুই টের পায় না।",
        ],
      },
      {
        short: "সবাই কথা বলে",
        title: "সবকিছুই কথা বলে",
        body: [
          "Alice একা নয়। একটা card terminal payment অনুমোদন করতে bank-কে জিজ্ঞেস করে। একটা power plant grid-এর control room থেকে নির্দেশ নেয়। একটা Bitcoin miner বাকি network-এর সঙ্গে block আর payment বদলাবদলি করে। Tower তার ঘড়ি মেলায় GPS দিয়ে।",
          "একটা আধুনিক শহর হলো যন্ত্রের একটা জাল — সারাদিন একে অপরকে message পাঠায়, বেশির ভাগই shared network দিয়ে, যেখানে যে কেউ থাকতে পারে।",
        ],
        changes: ["+ card terminal", "+ power plant", "+ Bitcoin miner", "+ GPS satellite"],
      },
      {
        short: "শুনছে কেউ",
        title: "কেউ শুনছে",
        body: [
          "Carrier-এর মধ্য দিয়ে যা যায়, Eve তার নীরব copy রেখেছে। সে হতে পারে কোনো কৌতূহলী employee, চুরি করা password হাতে কোনো criminal, বা কোনো government agency। সে কিছুই বদলায় না, তাই কেউ টের পায় না।",
          "Lock ছাড়া প্রতিটা message একটা খোলা চিঠি। Eve Alice-এর balance, payment গুলো, grid-এর নির্দেশ আর ঘড়ি — সব পড়ে ফেলতে পারে।",
        ],
        callout: "এটা কাল্পনিক নয়। November 2024-এ FBI আর CISA জানিয়েছিল, China-র সঙ্গে যুক্ত hacker-রা কয়েকটা US telecom কোম্পানিতে ঢুকে গ্রাহকদের call record চুরি করেছে, আর অল্প কিছু মানুষের private যোগাযোগ পর্যন্ত পৌঁছেছে।",
        changes: ["+ Eve, carrier-এ copy করছে"],
      },
      {
        short: "Lock",
        title: "প্রতিটা connection-এ lock",
        body: [
          "তাই প্রতিটা connection encrypt করা হয়। Tower-এর সঙ্গে ফোনের radio link mobile network encrypt করে। ফোন আর bank কথা বলে <b>HTTPS</b> দিয়ে, যা পুরো পথে message-টা seal করে দেয় — মাঝখান দিয়ে যা-ই যাক। Card-এর chip প্রমাণ করে card-টা আসল। Bitcoin payment sign করা হয়।",
          "Eve তার copy গুলো তবু পায়। কিন্তু সেগুলো এখন sealed envelope: এলোমেলো দেখানো byte।",
        ],
        callout: "Chrome-এ, Windows-এ 95% আর Android-এ 99% page HTTPS-এ load হয় (Google, late 2026)। তবু সব link lock করা নয়: power grid আর factory-র অনেক পুরনো control protocol-এ নিরাপত্তা প্রায় নেই বললেই চলে, আর সাধারণ মানুষের GPS signal-এ কোনো signature নেই (Europe-এর Galileo July 2025 থেকে তার open signal sign করতে শুরু করেছে)।",
        changes: ["+ পাঁচটা connection-এ lock", "~ Eve দেখে noise"],
      },
      {
        short: "ভিত্তি",
        title: "Lock-এর নিচে তাকান",
        body: [
          "প্রতিটা lock তৈরি কয়েকটা math-এর টুকরো দিয়ে। পৃথিবীর প্রায় সব lock একই চারটে ব্যবহার করে, যেন একটা শহর চারটা ভিত্তি পাথরের (foundation stone) উপর দাঁড়িয়ে:",
          "<ul><li><b>AES</b> data-কে ঘেঁটে দেয় (scramble)।</li><li><b>SHA-256</b> তার fingerprint নেয়, যাতে কোনো বদল ধরা পড়ে।</li><li><b>RSA</b> আর <b>elliptic curve</b> অপরিচিতদের key-তে একমত হতে আর জিনিস sign করতে দেয়।</li></ul>",
        ],
        changes: ["+ চারটা foundation stone"],
      },
      {
        short: "দুই রকম",
        title: "দুই রকম stone",
        body: [
          "Alice-এর ফোন তার bank server-এর সঙ্গে আগে কখনো দেখা করেনি। <b>Public-key</b> stone — RSA আর elliptic curve — এই দুই অপরিচিতকে খোলাখুলিভাবে যাচাই করতে দেয় কার সঙ্গে কথা হচ্ছে, আর একটা নতুন secret key-তে একমত হতে দেয়।",
          "তারপর থেকে <b>symmetric</b> stone — AES আর SHA-256 — সবকিছু বহন করে: দ্রুত, আর সেই একটা shared key দিয়ে।",
        ],
        changes: ["~ আগে key, তারপর sealed message"],
      },
      {
        short: "ভাঙন",
        title: "দুটো stone ভাঙুন",
        body: [
          "ধরুন RSA আর elliptic curve ভেঙে গেল। একসঙ্গে ব্যর্থ হবে সেগুলোর উপর দাঁড়ানো প্রতিটা lock: bank-এর HTTPS, card আসল হওয়ার প্রমাণ, Bitcoin signature, software update-এর signature, grid-এর control link। Eve আবার সব পড়তে পারবে, আর Mallory যা sign করা আছে তা জাল করতে পারবে।",
          "ফোনের radio link টিকে থাকে: সেটা SIM card-এ তৈরি secret key ব্যবহার করে, carrier-এর সঙ্গে share করা — তার নিচে কোনো public-key stone নেই।",
        ],
        callout: "লক্ষ লক্ষ lock-এর নিচে চারটা stone মানে একটা ভাঙনই একই মুহূর্তে সবার সমস্যা।",
        changes: ["~ RSA আর curve ভেঙে গেছে", "~ চারটা lock ভেঙে গেছে"],
      },
      {
        short: "তিন উপায়",
        title: "Stone ভাঙার তিন উপায়",
        body: [
          "<b>বেশি computing।</b> সম্ভাব্য প্রতিটা key দ্রুত চেষ্টা করা। Stone গুলো এমনভাবে মাপা যাতে এটা ব্যর্থ হয়: পৃথিবীর প্রতিটা computer মিলেও key-র সংখ্যা অনেক বড়।",
          "<b>Shortcut।</b> নতুন math, বা নতুন ধরনের computer, কঠিন problem-কে সহজ করে দেয়। <b>পাশ কাটানো।</b> কেউ stone-কে ছোঁয়ই না: code-এর bug lock-কে এড়িয়ে যায়, বা Mallory সরাসরি Alice-কে তার password জিজ্ঞেস করে।",
        ],
        callout: "বেশির ভাগ আসল ঢুকে পড়া তৃতীয় ধরনের। Math-টাই সাধারণত সবচেয়ে দুর্বল অংশ নয়।",
        changes: ["~ stone গুলো আবার আস্ত", "+ Mallory, lock পাশ কাটাচ্ছে"],
      },
      {
        short: "Headline",
        title: "দুটো headline",
        body: [
          "<b>AI</b> বেশির ভাগই পাশ কাটায়: defender আর attacker — দুজনেরই কাজে লাগে code-এ bug খুঁজতে আর বিশ্বাসযোগ্য ভুয়া message লিখতে। Stone-এর মধ্য দিয়ে কোনো shortcut সে পায়নি।",
          "<b>Quantum computer</b> দুটো stone-এর মধ্য দিয়ে shortcut। যথেষ্ট বড় একটা হলে RSA আর elliptic curve ভেঙে যাবে। সেটা এখনো নেই, আর দুনিয়া ইতিমধ্যে ওই দুটো stone বদলাচ্ছে। বাকি course দুটো নিয়েই।",
        ],
        changes: ["+ Bot (AI)", "+ একটা quantum computer"],
      },
      {
        short: "Recap",
        title: "Scorecard-এর সঙ্গে পরিচয়",
        body: [
          "প্রতিটা lesson শেষ হয় এই card দিয়ে: আপনি যা শিখলেন, তা পাঁচটা হুমকির সামনে কীভাবে দাঁড়ায়। <b>Brute force</b> হলো বেশি computing। <b>Quantum</b> হলো নতুন machine। <b>Bug</b> হলো code-এর ভুল। <b>মানুষ</b>-কে ঠকানো যায়। <b>AI</b> উপরের সবকিছুকে দ্রুত করে দেয়।",
          "আজকের চারটা stone-এর জন্য: brute force ব্যর্থ হয়, একটা বড় quantum computer দুটো ভাঙবে, আর bug, মানুষ আর AI lock-এর মধ্য দিয়ে না গিয়ে পাশ কাটায়।",
        ],
      },
    ],
  },
  "who-is-on-the-wire": {
    goals: [
      "একটা message যেসব হাত পেরিয়ে যায়",
      "Eve, যে শোনে",
      "Mallory, যে বদলায়, জাল করে আর আটকায়",
      "Internet কেন lock ছাড়া শুরু হয়েছিল",
      "Wire নয়, message-টাই lock করা",
    ],
    steps: [
      {
        short: "একটা message",
        title: "একটা message",
        body: [
          "Alice একটা café-তে, café-র Wi-Fi-তে আছে। সে তার bank-এর কাছে balance জিজ্ঞেস করে, আর এক মুহূর্ত পরে উত্তর তার screen-এ।",
          "মনে হয় ফোন থেকে bank পর্যন্ত একটা private line। কিন্তু তা নয়।",
        ],
      },
      {
        short: "একটা wire নয়",
        title: "কখনোই একটা wire নয়",
        body: [
          "Message-টা Alice-এর ফোন থেকে café-র Wi-Fi router-এ যায়, café-র internet provider (ISP)-এর কাছে যায়, একটা <b>internet exchange</b>-এ যায় যেখানে network গুলো একে অপরের হাতে traffic তুলে দেয়, তারপর bank-এর provider-এর কাছে, আর শেষে bank-এর কাছে।",
          "এর প্রতিটাই এমন একটা machine, যা চালায় এমন মানুষ যাদের সঙ্গে Alice-এর কখনো দেখা হবে না। পৃথিবী জুড়ে আরও অনেক hop থাকতে পারে।",
        ],
        changes: ["+ মাঝখানে চারটা network"],
      },
      {
        short: "প্রতিটা hop",
        title: "প্রতিটা hop এটা পড়তে পারে",
        body: [
          "একটা message এগিয়ে দিতে প্রতিটা machine-কে দেখতে হয় সেটা কোথায় যাচ্ছে। Message-টা নিজে একটা খোলা চিঠি হলে, বাকিটাও প্রতিটা machine পড়তে পারে: balance, password, payment।",
          "সাধারণত কেউ তাকায় না। কিন্তু তাকানো আটকায় কিছুই নেই, আর এই machine গুলোর যেকোনো একটাই hack হয়ে যেতে পারে।",
        ],
        callout: "একটা message ততটাই private, যতটা তার পথের সবচেয়ে কম বিশ্বাসযোগ্য machine। আর Alice পথটা বেছে নিতে পারে না।",
      },
      {
        short: "Eve",
        title: "Eve-এর সঙ্গে পরিচয়",
        body: [
          "Eve পাশের টেবিলে বসে, একই Wi-Fi-তে, headphone পরে। Radio range-এর মধ্যে সব জায়গায় যায়, তাই সে কিছুই না ছুঁয়েই বাতাসের প্রতিটা message record করতে পারে।",
          "তার copy-র বাক্স ভরে ওঠে। Alice কিছুই টের পায় না, কারণ তার message গুলো সম্পর্কে কিছুই বদলায়নি।",
        ],
        changes: ["+ Eve, Wi-Fi copy করছে"],
      },
      {
        short: "Mallory",
        title: "Mallory-এর সঙ্গে পরিচয়",
        body: [
          "Mallory শুধু শোনে না। সে Alice-এর ফোনকে ঠকিয়ে সবকিছু প্রথমে তার মধ্য দিয়ে পাঠায়, তারপর এগিয়ে দেয় — যাতে connection-টা কাজ করতেই থাকে।",
          "এখন সে যা যায় তা আবার লিখতে পারে। Alice পাঠায় “Pay Bob $10”। Bank পায় “Pay Mallory $1,000”।",
        ],
        changes: ["+ Mallory মাঝখানে", "~ route তার মধ্য দিয়ে বেঁকে যায়"],
      },
      {
        short: "ভান করা",
        title: "…যে ভানও করতে পারে",
        body: [
          "Mallory-কে message এগিয়ে দিতেই হবে এমন নয়। সে নিজেই উত্তর দিতে পারে, হুবহু bank-এর মতো দেখানো একটা page দিয়ে: “Please log in again।”",
          "অন্য প্রান্তে কোন bank আছে তার প্রমাণ যদি কিছু না দেয়, Alice তার password লিখে দেয় Mallory-এর ভুয়া জায়গায়।",
        ],
        changes: ["+ Mallory-র চালানো ভুয়া bank"],
      },
      {
        short: "আটকানো",
        title: "…বা শুধু আটকে দেওয়া",
        body: [
          "বা Mallory সবকিছু ফেলে দিতে পারে। Message গুলো Alice থেকে বেরিয়ে আর কখনো পৌঁছায় না, আর এই café থেকে bank অসম্ভব হয়ে যায়।",
          "তাই মাঝখানের মানুষ তিনটে জিনিস করতে পারে: পড়া, বদলানো (বা জাল করা), আর আটকানো।",
        ],
        changes: ["~ Mallory প্রতিটা message ফেলে দেয়"],
      },
      {
        short: "বিশ্বাসে গড়া",
        title: "বিশ্বাসের উপর গড়া",
        body: [
          "কেন এমন? 1969 সালে <b>ARPANET</b> — যে network থেকে internet গজিয়েছে — চারটা site-কে যুক্ত করেছিল: UCLA, Stanford Research Institute, UC Santa Barbara আর University of Utah। এর ব্যবহারকারীরা ছিলেন গবেষক, যারা একে অপরকে চিনতেন আর বিশ্বাস করতেন।",
          "তাই সেটা খোলা চিঠি বহন করত, কোনো lock ছাড়া আর কে কী পাঠিয়েছে তার প্রমাণ ছাড়া। Lock গুলো যোগ হয়েছে পরে, দশক খানেক পর, অথচ নিচের network-টা এখনো বিশ্বাসের উপর ভর করে message পাঠায়।",
        ],
        changes: ["− Mallory"],
      },
      {
        short: "Lock করো",
        title: "Wire নয়, message-টাই lock করো",
        body: [
          "পথের প্রতিটা network-কে বিশ্বাসযোগ্য করা যায় না। তাই Alice-এর ফোন আর bank নিজেরাই message-টা seal করে দেয়, end to end, <b>HTTPS</b> দিয়ে: পথের সবাই তবু সেটা বহন করে, কিন্তু দেখে শুধু noise।",
          "Mallory একটা sealed message বদলালে seal ভেঙে যায় আর bank সেটা ফেলে দেয়। একটা ভুয়া bank প্রমাণ করতে পারে না যে সেটাই bank। Mallory তবু যা করতে পারে তা হলো আটকানো।",
        ],
        callout: "দুটো অপরিচিত মানুষ কীভাবে কখনো না মিলেও একটা message seal করতে পারে — সেটাই পরের দুটো module-এর গল্প।",
        changes: ["+ Alice থেকে bank পর্যন্ত একটা seal", "~ প্রতিটা hop noise দেখে"],
      },
      {
        short: "Recap",
        title: "Recap",
        body: [
          "একটা message অনেক হাত পেরিয়ে যায়। <b>Eve</b> পড়ে, <b>Mallory</b> বদলায়, জাল করে বা আটকায়, আর Alice পথ বেছে নিতে পারে না। তাই message-টা end to end seal করা হয়, আর পথটাকে বিশ্বাস করার দরকার নেই।",
          "Scorecard: একটা seal brute force-এর বিরুদ্ধে টিকে থাকে। একটা ভবিষ্যতের quantum computer আজ record করা message খুলে ফেলতে পারবে, যদি না seal-টা post-quantum হয়। Bug, আর সতর্কবার্তা উপেক্ষা করতে ঠকানো মানুষ, এখনো পাশ কাটিয়ে যায়।",
        ],
      },
    ],
  },
  "security-goals": {
    goals: [
      "Secrecy: অন্য কেউ এটা পড়তে পারবে না",
      "Integrity: কেউ গোপনে এটা বদলাতে পারবে না",
      "Authenticity: অন্য প্রান্তে কে আছে আপনি জানেন",
      "Freshness: পুরনো message আবার চালানো যাবে না",
      "Availability: এটা পৌঁছাবেই",
    ],
    steps: [
      {
        short: "একটা payment",
        title: "একটা payment",
        body: [
          "Alice তার bank-কে বলে: “Pay Bob $10”। Message-টা এমন একটা network পেরোয় যা সে নিয়ন্ত্রণ করে না।",
          "“Secure” শুনতে একটা জিনিস মনে হলেও, আসলে পাঁচটা। প্রতিটা হলো এই payment ভুল যেতে পারে এমন একেকটা উপায়, আর প্রতিটার fix আলাদা। আমরা একে একে নেব।",
        ],
      },
      {
        short: "Secrecy",
        title: "1. Secrecy: Eve এটা পড়ে",
        body: [
          "Message-টা যাওয়ার সময় Eve copy করে। সে জানতে পারে Alice কাকে payment করে, কত, আর কখন। মাস জুড়ে জমে তা হয়ে ওঠে তার বেতন, তার doctor আর তার অভ্যাস।",
          "প্রথম goal হলো <b>confidentiality</b>: শুধু Alice আর তার bank message-টা পড়তে পারবে।",
        ],
      },
      {
        short: "Encrypt",
        title: "Fix: এটা encrypt করো",
        body: [
          "<b>Encryption</b> message-টাকে এমন key দিয়ে ঘেঁটে দেয় (scramble) যা শুধু Alice আর bank-এর আছে। Eve তার copy তবু পায়, কিন্তু সেটা noise।",
          "একটা goal পূরণ। এখানেই থেমে যেতে ইচ্ছে করে, আর অনেক system আগে থামতও।",
        ],
        changes: ["~ payment-টা sealed"],
      },
      {
        short: "Integrity",
        title: "2. Integrity: Mallory এটা বদলায়",
        body: [
          "Mallory sealed message পড়তে পারে না, কিন্তু বদলাতে তবু পারে। অনেক cipher-এ ঘাঁটানো (scrambled) message-এর একটা bit উল্টালে ভেতরের message-এর একই bit উল্টে যায়। Amount কোথায় বসে আছে জানলে, একটা উল্টানো bit $10-এর “1”-কে “9” করে দিতে পারে।",
          "Bank “Pay Bob $90” unscramble করে, আর বলার উপায় নেই। দ্বিতীয় goal হলো <b>integrity</b>: কোনো বদল টের পাওয়া যাবে।",
        ],
        callout: "Encryption একটা message লুকায়। একা একাই, সেটা কাউকে বদলানো থেকে থামায় না।",
        changes: ["+ Mallory line-এ"],
      },
      {
        short: "Seal",
        title: "Fix: একটা tamper seal",
        body: [
          "Alice একটা <b>seal</b> যোগ করে: পুরো message আর secret key থেকে হিসাব করা একটা ছোট code। একটা bit বদলালেই code আর মেলে না, আর key ছাড়া Mallory নতুন একটা বানাতে পারে না।",
          "Bank প্রথমে seal যাচাই করে আর যেটা fail করে তা ফেলে দেয়। Modern encryption দুটো কাজই একসঙ্গে করে।",
        ],
        changes: ["+ প্রতিটা message-এ একটা seal", "~ বদলানো message ফেলে দেওয়া হয়"],
      },
      {
        short: "কে?",
        title: "3. Authenticity: অন্য প্রান্তে কে?",
        body: [
          "একটা seal কাজ করে যদি Alice আর bank একটা key share করে। কিন্তু Alice-এর ফোন এই bank server-এর সঙ্গে আগে কখনো মেলেনি। যখন সে key চায়, Mallory আগে উত্তর দেয়: “আমিই bank, এইটা ব্যবহার করো।”",
          "এখন Alice সবকিছু নিখুঁতভাবে encrypt ও seal করে — Mallory-র কাছে। তৃতীয় goal হলো <b>authenticity</b>: কে একটা message পাঠিয়েছে, বা কার সঙ্গে আপনি কথা বলছেন, তার প্রমাণ।",
        ],
        changes: ["+ Mallory bank সেজে বসেছে"],
      },
      {
        short: "প্রমাণ",
        title: "Fix: বিশ্বাসযোগ্য কারো sign করা প্রমাণ",
        body: [
          "আসল bank একটা <b>certificate</b> দেখায়: তার key, সঙ্গে এমন এক authority-র signature যা Alice-এর ফোন ইতিমধ্যে বিশ্বাস করে। Mallory সেই signature জাল করতে পারে না, তাই কিছু পাঠানোর আগেই তার key বাতিল হয়ে যায়।",
          "Signature প্রমাণ করে কে কিছু লিখেছে, যে কাউকে, কোনো secret share না করেই। সেগুলো দাঁড়িয়ে আছে প্রথম lesson-এর public-key stone গুলোর উপর।",
        ],
        changes: ["+ bank-এর certificate", "~ Mallory-র key বাতিল"],
      },
      {
        short: "Replay",
        title: "4. Freshness: একই message, আবার",
        body: [
          "Mallory payment-টা পড়তে, বদলাতে বা জাল করতে পারে না। তাই সে সেটা record করে, আর bank-কে হুবহু copy পাঠায়। প্রতিটাই আসল: Alice-এর কথা, Alice-এর seal। “Pay Bob $10”, পঞ্চাশ বার।",
          "চতুর্থ goal হলো <b>freshness</b>: একটা পুরনো message আবার চালানো যাবে না।",
        ],
        callout: "Car remote এটা আগেই শিখেছে। প্রতিবার একই code পাঠানো remote একবার record করে চিরদিন replay করা যায়, তাই remote প্রতিটা press-এ বদলানো code-এ গেল। 2015 সালে Samy Kamkar RollJam দেখিয়েছিল — একটা press আটকে (jam করে) তার ব্যবহার না হওয়া code রেখে পরে replay করে দেওয়া device।",
        changes: ["~ Mallory record করা payment replay করে"],
      },
      {
        short: "নম্বর দাও",
        title: "Fix: প্রতিটা message-এ নম্বর দাও",
        body: [
          "Alice প্রতিটা message-এ নম্বর দেয়, বা একবারই ব্যবহৃত হয় এমন একটা মান যোগ করে, আর সেটা seal-এর নিচে বসে যাতে Mallory বদলাতে না পারে। Bank শেষ নম্বরটা মনে রাখে যেটা সে দেখেছিল।",
          "Payment #41 এলো: গৃহীত। Payment #41 আবার এলো: ফেলে দেওয়া হলো।",
        ],
        changes: ["+ seal-এর নিচে একটা নম্বর", "~ copy গুলো ফেলে দেওয়া হয়"],
      },
      {
        short: "বন্যা",
        title: "5. Availability: কিছুই পৌঁছায় না",
        body: [
          "প্রতিটা message এখন গোপন, sealed, signed আর numbered, তবু bank-এ পৌঁছাতে পারছে না। হাজার হাজার hack করা device তাকে junk দিয়ে ভাসিয়ে দিচ্ছে, আর আসল payment ভিড়ে অপেক্ষা করছে।",
          "পঞ্চম goal হলো <b>availability</b>: দরকারের সময় service-টা কাজ করে।",
        ],
        callout: "21 October 2016-এ Mirai botnet-এর বন্যা — hack করা camera আর home router দিয়ে তৈরি — Dyn-কে নামিয়ে দিয়েছিল, যে কোম্পানিটা browser-কে বলে website গুলো কোথায় আছে। Twitter, Reddit আর Spotify US জুড়ে ঘণ্টার পর ঘণ্টা কঠিনভাবে পৌঁছানো যাচ্ছিল।",
        changes: ["− Mallory", "+ hack করা camera bank-কে ভাসিয়ে দিচ্ছে"],
      },
      {
        short: "চালু থাকো",
        title: "Fix: বাড়তি ধারণক্ষমতা আর filter",
        body: [
          "এটার জন্য কোনো চতুর math নেই। Bank বসে আছে বন্যা শোষণ করার জন্য তৈরি network-এর পেছনে: পৃথিবী জুড়ে ছড়ানো অনেক বাড়তি ধারণক্ষমতা, আর junk এসে পৌঁছানোর আগেই ফেলে দেওয়া filter।",
          "Alice-এর payment পৌঁছে যায়। পাঁচটা goal-ই পূরণ।",
        ],
        callout: "Cryptography প্রথম চারটা goal ঢাকে। Availability বেশির ভাগটাই engineering: বাড়তি ধারণক্ষমতা, filtering আর একাধিক route।",
        changes: ["+ bank-এর সামনে একটা flood shield"],
      },
      {
        short: "Recap",
        title: "Recap: পাঁচটা goal",
        body: [
          "<ul><li><b>Secrecy</b>: এটা encrypt করো।</li><li><b>Integrity</b>: key দিয়ে seal করো।</li><li><b>Authenticity</b>: বিশ্বাসযোগ্য কারো signature।</li><li><b>Freshness</b>: একবার ব্যবহৃত নম্বর।</li><li><b>Availability</b>: ধারণক্ষমতা আর filter।</li></ul>",
          "একটা lesson যখন বলে কিছু “ভেঙে” গেল, জিজ্ঞেস করুন এই পাঁচটার কোনটা ভাঙল। একটা quantum computer প্রথমে sender-এর প্রমাণ ভাঙবে। একটা বন্যা শুধু availability ভাঙে।",
        ],
      },
    ],
  },
  "hard-problems": {
    goals: [
      "একদিকে সহজ, উল্টোদিকে আশাহীন",
      "Factoring, আর size কেন জরুরি",
      "Discrete log, hash আর brute force",
      "এগুলো bet কেন, প্রমাণ নয় কেন",
      "Quantum computer কী বদলায়",
    ],
    steps: [
      {
        short: "একমুখী",
        title: "একমুখী রাস্তা",
        body: [
          "দুটো রং মেশাতে এক সেকেন্ড লাগে। মিশ্রণ থেকে আসল দুটো রং আবার বের করে আনা আশাহীন। Cryptography এমন problem-এর উপর তৈরি: <b>করা সহজ, ফেরানো কার্যত অসম্ভব</b>।",
          "Secret machine-এর মতো নয়, এই problem গুলো প্রকাশিত। Eve সহ সবাই ঠিক জানে lock কীভাবে কাজ করে। শুধু key-টাই গোপন।",
        ],
        callout: "এই নিয়মটা পুরনো: Auguste Kerckhoffs 1883 সালে লিখেছিলেন, শত্রু key ছাড়া বাকি সব জানলেও একটা cipher নিরাপদ থাকতে হবে।",
      },
      {
        short: "গুণ",
        title: "গুণ করা সহজ",
        body: [
          "দুটো prime number নিন (যে সংখ্যা শুধু 1 আর নিজে দিয়ে ভাগ যায়): 61 আর 53। এদের গুণ করা স্কুলের পাটিগণিত: <b>61 × 53 = 3233</b>।",
          "একটা computer শত শত digit-বিশিষ্ট দুটো prime-ও এক সেকেন্ডের ক্ষুদ্র ভগ্নাংশে গুণ করে দেয়।",
        ],
      },
      {
        short: "ফেরা",
        title: "পিছিয়ে যাওয়া কঠিন",
        body: [
          "এখন উল্টোদিকে যান: 3233 হলো দুটো prime-এর গুণফল। কোন দুটো? কোনো সূত্র নেই। Eve পালা করে প্রতিটা prime দিয়ে ভাগ করে দেখে: 2, 3, 5, 7, 11…",
          "তার চেষ্টা করা 16তম prime, 53, কাজ করে: 3233 = 53 × 61। এটা দ্রুত ছিল, কারণ 3233 খুবই ছোট। এই problem-কে বলে <b>factoring</b>, আর RSA এর উপর দাঁড়িয়ে।",
        ],
      },
      {
        short: "বড় করো",
        title: "বড় করে তোলো",
        body: [
          "প্রতিটা বাড়তি digit খোঁজটাকে অনেক লম্বা করে দেয়, আর জানা সবচেয়ে বুদ্ধিমান পদ্ধতিগুলো শুধু সেই বৃদ্ধিকে ধীর করে। 100 digit-এর একটা সংখ্যা প্রথম factor করা হয়েছিল 1991 সালে। 250 digit-এর একটা নিল 2020 সালে প্রায় 2,700 বছর computer time।",
          "আজকের RSA key 617 digit লম্বা। সেরা জানা পদ্ধতি আর পৃথিবীর সব computer দিয়ে, একটাকে factor করতে মহাবিশ্ব যতদিন আছে তার চেয়ে অনেক বেশি সময় লাগবে।",
        ],
        callout: "প্রতিটা bar হলো কাজের log: একটা bar দ্বিগুণ লম্বা মানে কাজ দ্বিগুণের চেয়ে অনেক বেশি।",
      },
      {
        short: "দ্বিতীয় bet",
        title: "Bet দুই: discrete log",
        body: [
          "23 ঘণ্টার একটা ঘড়ি কল্পনা করুন। 1 থেকে শুরু করে বারবার 5 দিয়ে গুণ করুন, ঘড়ির চারপাশে ঘুরে যাচ্ছেন তো যাচ্ছেন: 5, 2, 10, 4, 20, 8… এগিয়ে যাওয়া সহজ। কিন্তু 19-এ পৌঁছালে, কত ধাপ লেগেছিল?",
          "এখানেও কোনো shortcut জানা নেই: আপনি গুনে যান, আর সেটা 15তম ধাপ। শত শত digit লম্বা ঘড়ি দিয়ে, গোনা কখনো শেষ হয় না। এটাই <b>discrete logarithm</b>, Diffie–Hellman আর elliptic curve-এর নিচে।",
        ],
      },
      {
        short: "তৃতীয় bet",
        title: "Bet তিন: fingerprint",
        body: [
          "SHA-256-এর মতো একটা <b>hash function</b> যেকোনো data-কে নির্দিষ্ট আকারের fingerprint-এ পরিণত করে। একই input সবসময় একই fingerprint দেয়, আর একটা অক্ষর বদলালে সম্পূর্ণ আলাদা একটা দেয়।",
          "Fingerprint থেকে data-তে ফিরে যাওয়া আশাহীন, আর একই fingerprint-ওয়ালা দুটো input খোঁজাও তেমনি। Password, software download আর Bitcoin — সবই এর উপর ভর করে।",
        ],
      },
      {
        short: "চতুর্থ bet",
        title: "Bet চার: শুধু brute force",
        body: [
          "<b>AES</b>, যে cipher প্রায় সব data ঘেঁটে দেয়, কোনো পরিপাটি math problem-এর উপর তৈরি নয়। এটা তৈরি এমনভাবে যাতে ভেতরে ঢোকার একমাত্র উপায় key গুলো একটার পর একটা চেষ্টা করা।",
          "এর key 128 বা 256 bit। 128 bit-ও দেয় 2¹²⁸ key: প্রায় 340 trillion trillion trillion। সব চেষ্টা করা চিরদিনের প্রতিটা computer-এরও নাগালের বাইরে।",
        ],
      },
      {
        short: "প্রমাণ হয়নি",
        title: "এগুলো কঠিন কেউ প্রমাণ করেনি",
        body: [
          "অস্বস্তিকর অংশটা এখানে। Factoring, discrete log বা AES দ্রুত ভাঙা যায় না — কেউ <b>প্রমাণ</b> করেনি। এটা math-এ একটা খোলা প্রশ্ন।",
          "এগুলো bet, সমর্থন পেয়েছে দশক ধরে যখন পৃথিবীর সেরা mathematician-রা, fame আর পুরস্কারের টাকা সামনে রেখে, চেষ্টা করে ব্যর্থ হয়েছেন। তাই “নতুন algorithm” নিয়ে headline গুরুত্বপূর্ণ।",
        ],
        callout: "Security প্রমাণের উপর নয়, প্রমাণ-সাক্ষ্যের উপর দাঁড়ায়: একটা problem যতদিন public attack-এ টিকে থাকে, তত বেশি বিশ্বাস পায়।",
      },
      {
        short: "ব্যর্থ bet",
        title: "Bet আগে ভেঙেছে",
        body: [
          "1978 সালে <b>knapsack problem</b>-এর উপর তৈরি একটা cipher বাকিগুলোর মতোই কঠিন দেখাচ্ছিল। 1982 সালে Adi Shamir একটা shortcut খুঁজে পান, আর মৌলিক সংস্করণটা পড়ে যায়।",
          "এটা এখনো ঘটে। 2022 সালে, নতুন post-quantum standard-এর দুটো candidate সাধারণ computer-এর কাছে পড়ে গেল: <b>SIKE</b> একটা computer core-এ প্রায় এক ঘণ্টায় (পরিশোধিত attack-এ দশ মিনিট), আর <b>Rainbow</b> laptop-এ একটা সপ্তাহান্তে। দুটোই বছরের পর বছর expert review টিকেছিল।",
        ],
        callout: "এজন্যই নতুন standard কেউ ভরসা করার অনেক আগে বছরের পর বছর public attack-এর মধ্য দিয়ে যায়, আর এ ধরনের ভাঙনকে প্রক্রিয়াটা কাজ করারই প্রমাণ গোনা হয়।",
        changes: ["+ ব্যর্থ হওয়া তিনটে bet"],
      },
      {
        short: "Quantum",
        title: "Quantum দুটো bet বদলে দেয়",
        body: [
          "একটা বড় quantum computer <b>Shor's algorithm</b> চালাতে পারবে, যা factoring আর discrete log দ্রুত সমাধান করে। সেটা RSA আর elliptic curve ভাঙে, আর সেগুলোর উপর দাঁড়ানো সবকিছু।",
          "Hash আর AES-এর জন্য, সেরা quantum পদ্ধতি (<b>Grover's</b>) কার্যকরভাবে key-র দৈর্ঘ্য মোটামুটি অর্ধেক করে দেয়, তাই 256-bit key নিরাপদ থাকে। যথেষ্ট বড় কোনো machine এখনো নেই; course গভীরভাবে এতে ফিরে আসবে।",
        ],
        changes: ["+ একটা quantum computer", "~ RSA আর curve ভেঙে গেছে"],
      },
      {
        short: "Recap",
        title: "Recap",
        body: [
          "Security চারটা public bet-এর উপর দাঁড়ায়: <b>factoring</b> (RSA), <b>discrete log</b> (Diffie–Hellman, elliptic curve), <b>hash</b> আর <b>শুধু brute force</b> (AES)। প্রতিটা একদিকে সহজ, উল্টোদিকে আশাহীন — যতদূর কেউ জানে।",
          "আজকের size-এ brute force এগুলো ছুঁতে পারে না, AI ভেতরে ঢোকার কোনো উপায় পায়নি, আর মানুষ ও bug math-এর মধ্য দিয়ে না গিয়ে পাশ কাটায়। একটা নতুন shortcut সবসময়ই সম্ভব, আর একটা বড় quantum computer চারটার দুটোর জন্য জানা একটা।",
        ],
      },
    ],
  },
};
