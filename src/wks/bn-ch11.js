/* Well-Kept Secrets — Bangla step text, chapter 11 (The AI Age). */
export const WKS_STEPS_BN_11 = {
  "ai-vs-encryption": {
    goals: [
      "ভালো ciphertext AI-কে শেখার কিছু দেয় না কেন",
      "AI কেন AES বা RSA key-এর shortcut নিতে পারে না",
      "AI আসলে কোথায় attacker-দের সাহায্য করে",
      "পরের “AI crypto ভাঙবে” দাবি কীভাবে বিচার করবে",
    ],
    steps: [
      {
        short: "দাবি",
        title: "AI কি encryption ভাঙবে?",
        body: [
          "প্রতি কয়েক মাসে একটা headline বলে AI শীঘ্রই encryption ভাঙবে। এটা ন্যায্য উদ্বেগ: AI chess আর Go-তে সেরা মানুষদের হারিয়েছে, তাই code-এ নয় কেন?",
          "এই lesson আমাদের AI, Bot-কে পাঁচটা লক্ষ্যের বিরুদ্ধে পাঠায়: একটা AES key, একটা RSA key, তোমার password, তুমি, আর যে chip math করে। সে দুটোতে কোথাও পৌঁছায় না আর তিনটায় খুব ভালো করে। কোন তিনটে — সেটাই পুরো lesson।",
        ],
      },
      {
        short: "Pattern",
        title: "AI কীসে ভালো",
        body: [
          "Machine learning pattern খুঁজে পায়। একটা model-কে লক্ষ লক্ষ উদাহরণ দেখালে এটা শেখে কীসের সঙ্গে কী যায় মিলে: কোন pixel গুলো একটা বিড়াল বানায়, কোন শব্দ এরপর আসে, কোন চাল জেতে।",
          "সেটা শুধু কাজ করে যদি খোঁজার মতো একটা pattern থাকে, আর উদাহরণ গুলো সেটা দেখায়। সেটা ধরে রাখুন: এই lesson-এর বাকি সব এর থেকে অনুসরণ করে।",
        ],
      },
      {
        short: "Noise",
        title: "ভালো ciphertext হলো noise",
        body: [
          "English pattern-এ ভরা: প্রায় 13% অক্ষর E আর 0.1%-এর কম Z। এভাবেই module 02-এর পুরনো cipher গুলো ভাঙা হয়েছিল, গণনা করে।",
          "AES output-এ কোনোটাই নেই। এর 256টা সম্ভাব্য byte মানের প্রতিটা প্রায় 0.4% সময় আসে (256-এ 1), আর 25 বছরে কোনো statistical test AES output-কে random থেকে আলাদা করতে পারেনি। Noise-এর উপর train করা একটা model noise-ই শেখে।",
        ],
      },
      {
        short: "Guessing",
        title: "একটা guess একটা guess-ই",
        body: [
          "কোনো pattern ছাড়া, ঢোকার একমাত্র উপায় key চেষ্টা করা। AES-128-এ 2¹²⁸ ≈ 3.4 × 10³⁸টা আছে। প্রতি সেকেন্ডে এক billion billion (10¹⁸) guess-এ, সব চেষ্টা করতে প্রায় 10 trillion বছর লাগে, যেমন module 02 দেখিয়েছে।",
          "AI একটা guess-কে চতুরতর করতে পারে না, কারণ key গুলো random বেছে নেওয়া হয় আর কোনো key অন্যের চেয়ে সম্ভাব্য নয়। এটা একটা guess-কে দ্রুততরও করতে পারে না: একটা neural network একটা key পরীক্ষা করার ধীর উপায়। AES-এর বিরুদ্ধে, AI কিছুই যোগ করে না।",
        ],
      },
      {
        short: "Factoring",
        title: "RSA একটা math problem",
        body: [
          "RSA পড়ে যদি আপনি একটা 2048-bit সংখ্যাকে তার দুটো prime-এ ভাগ করতে পারেন। একটা model শিখে তাদের কাছে যেতে পারে না: প্রায় ঠিক একটা guess আসল উত্তরের সম্পর্কে কিছুই বলে না, তাই train করার মতো কোনো pattern নেই।",
          "AI যা করতে পারে তা হলো engineering। September 2026-এ Cognition আর Anthropic-এর engineer-রা AI agent দিয়ে দশকের পুরনো number field sieve GPU-এর জন্য আবার বানায়, আর public factoring record দুবার ভাঙে, 862 আর তারপর 896 bit-এ। দুটোই বলেছিল 2048-bit key প্রভাবিত নয়: একই পদ্ধতি, দ্রুততর চালানো। RSA-এর math-এর আসল হুমকি একটা quantum computer (module 12)।",
        ],
      },
      {
        short: "Password",
        title: "মানুষের আছে pattern",
        body: [
          "Password আলাদা: মানুষ সেগুলো বেছে নেয়, আর মানুষের অভ্যাস আছে। একটা নাম আর একটা সাল, Summer2024!, সব জায়গায় একই password। সেটা একটা pattern, আর একটা model কোটি কোটি ফাঁস হওয়া password থেকে তা শিখতে পারে।",
          "PassGAN (2017) ঠিক সেটাই করে, আর rule-ভিত্তিক tool গুলো মিস করা কিছু password খুঁজে পায়। 2023 সালে একটা ব্যাপকভাবে শেয়ার করা রিপোর্ট দাবি করে এটা এক মিনিটের কমে সাধারণ password-এর 51% crack করেছে; Ars Technica খুঁজে পায় এটা “আরও প্রচলিত cracking পদ্ধতির চেয়ে ভালো নয়”। AI একটু সাহায্য করে। আসল দুর্বলতা হলো মানুষের পছন্দ, আর একটা random password বা passkey সেটা সরায়।",
        ],
      },
      {
        short: "Bug",
        title: "Code-এর আছে bug, math-এর নেই",
        body: [
          "Heartbleed (2014) TLS-এর math ভাঙেনি। OpenSSL-এর একটা bug একটা buffer-এর শেষ পেরিয়ে পড়ে memory ফাঁস করে, private key সহ। Encryption-এর বেশির ভাগ আসল ভাঙন এমন দেখায়: algorithm নয়, code।",
          "Bug খোঁজা হলো বিশাল পরিমাণ code জুড়ে pattern-দেখা, আর AI এতে খুব ভালো হচ্ছে, defender আর attacker — দুজনের জন্যই। সেটাই পরের lesson।",
        ],
      },
      {
        short: "মানুষ",
        title: "সবচেয়ে সহজ lock একজন মানুষ",
        body: [
          "একটা key ভাঙবেন কেন যখন তা চাইতে পারেন? Phishing email, ভুয়া login page আর বিশ্বাসযোগ্য ফোন call মানুষ password, code আর টাকা হাতে দিতে বাধ্য করে।",
          "AI এগুলো সব সস্তা, সাবলীল আর ব্যক্তিগত করে: যেকোনো ভাষায় একটা পালিশ করা email, একজনের জন্য লেখা, বা একটা ছোট recording থেকে clone করা voice। এই module-এর lesson 3 deepfake আর AI phishing কভার করে।",
        ],
      },
      {
        short: "Side channel",
        title: "Chip-এর কথা শোনা",
        body: [
          "AES করা একটা chip ফাঁস করে। এর power ব্যবহার, timing আর ক্ষীণ radio emission key অনুযায়ী একটু ওঠানামা করে। ওই ওঠানামা পড়া একটা side-channel attack, আর এটা pattern recognition, ঠিক deep learning যাতে ভালো।",
          "2018 সালে France-এর cyber agency ANSSI আর গবেষণা সংস্থা CEA ASCAD প্রকাশ করে: একটা masked, protected AES চালানো একটা chip-এর 60,000টা electromagnetic measurement। সেগুলোর উপর train করা neural network এখনো key-র byte গুলো বের করে ফেলে। 2023 সালে একটা model বলেছিল কোন laptop key তাদের শব্দ থেকে চাপা হয়েছিল, 95% সময়। Fix hardware আর code-এ: constant-time code, masking আর shielding।",
        ],
      },
      {
        short: "ছবিটা",
        title: "Math-এর মধ্য দিয়ে নয়, math-এর চারপাশে",
        body: [
          "পাঁচটা লক্ষ্য পাশাপাশি বসান। AES আর RSA-এর math-এর বিরুদ্ধে, AI কিছুই যোগ করে না। Password, code, মানুষ আর ফাঁস হওয়া chip-এর বিরুদ্ধে, math-এর চারপাশে তৈরি জিনিস গুলো, এটা অনেক সাহায্য করে।",
          "Quantum computer উল্টোটা: তারা math নিজেকেই attack করে, আর মানুষ আর code একা ছেড়ে দেয় (module 12)। দুটো হুমকি, দুটো আলাদা fix।",
        ],
      },
      {
        short: "একটা দাবি বিচার করো",
        title: "পরের headline কীভাবে বিচার করবে",
        body: [
          "March 2021-এ একজন সম্মানিত cryptographer একটা paper পোস্ট করেন যার সারসংক্ষেপ শেষ হয় “This destroys the RSA cryptosystem” দিয়ে। কেউ আসল RSA সংখ্যায় এটা কাজ করাতে পারেনি, আর এটা কয়েক মাসের মধ্যে প্রত্যাহার হয়। Late November 2026-এ online গুজব ছড়ায় যে একটা AI lab RSA-2048 ভেঙে ফেলেছে; কোনো lab-ই তা দাবি করেনি।",
          "তাই জিজ্ঞেস করুন: একটা আসল key পুনরুদ্ধার হয়েছিল কি, বা আসল factor প্রকাশিত হয়েছিল কি? এটা পুরো আকারের key ছিল কি, AES-128 বা RSA-2048, নাকি একটা খেলনা? অন্য কেউ এটা পুনরুৎপাদন করেছিল কি? একই পরীক্ষায় বিদ্যমান tool গুলোকে হারায় কি? না হলে, এটা একটা headline, ভাঙন নয়।",
        ],
      },
      {
        short: "Recap",
        title: "Recap: AI বনাম encryption",
        body: [
          "AI pattern শেখে। ভালো ciphertext-এ কোনোটাই নেই, random key-তে কোনোটাই নেই, আর আপনি কাছে থাকলে factoring কোনো ইঙ্গিত দেয় না, তাই AES আর RSA-এর math AI থেকে ততটাই নিরাপদ, যতটা কারো থেকে। AI agent engineering দ্রুত করতে পারে, যেমন 2026 সালের factoring record দেখায়, কিন্তু 2048-bit key নাগালের বাইরে থাকে। ওই math-এর আসল হুমকি হলো quantum।",
          "Math-এর চারপাশের সবকিছুরই pattern আছে: মানুষ বেছে নেওয়া password, মানুষ লেখা code, মানুষ নিজে, আর ফাঁস হওয়া chip। সেখানেই AI attacker-দের সাহায্য করে, আর সেখানেই defender-দের প্রচেষ্টা খরচ করা উচিত।",
        ],
      },
    ],
  },
  "ai-bug-hunters": {
    goals: [
      "Fuzzer গুলো কীভাবে bug খোঁজে",
      "AI agent গুলো কীভাবে bug-এর জন্য code পড়ে",
      "Attacker-রা কীভাবে একই tool ব্যবহার করে",
      "Patch-এর গতি কেন race ঠিক করে",
    ],
    steps: [
      {
        short: "প্রথমে খুঁজবে কে",
        title: "Bug-টা প্রথমে কে খুঁজে পাবে?",
        body: [
          "প্রতিটা বড় program-এ bug আছে, আর তাদের কিছু security ছিদ্র। Module 07-এর বেশির ভাগ ঢুকে পড়া একটা দিয়ে শুরু হয়েছিল। ছিদ্র গুলো যেকোনোভাবেই আছে; গুরুত্বপূর্ণ হলো প্রতিটা প্রথমে কে খুঁজে পায়।",
          "Defender-রা খুঁজে পেলে, maintainer ঠিক করে আর ব্যবহারকারীরা update করে। Attacker-রা প্রথমে খুঁজে পেলে, এটা একটা zero-day। AI এখন bug খুঁজতে ভালো, আর দুই পক্ষেরই আছে।",
        ],
      },
      {
        short: "Fuzzing",
        title: "Program গুলোতে আবর্জনা ছোঁড়া",
        body: [
          "1988 সালে University of Wisconsin-এর Barton Miller তার ছাত্রদের প্রায় 90টা standard Unix program-এ random অক্ষর খাওয়ান। তারা পরীক্ষা করা Unix-এর প্রতিটা সংস্করণে, program গুলোর এক চতুর্থাংশ থেকে এক তৃতীয়াংশ crash বা hang করে। তিনি একে fuzzing বলেন।",
          "একটা crash মানে program এমন কিছু করেছে যার জন্য তার লেখকরা কখনো পরিকল্পনা করেননি, আর সেটা প্রায়ই একটা security ছিদ্র। Fuzzer গুলো ক্লান্তিহীন: তারা লক্ষ লক্ষ input চেষ্টা করে, নতুন code-এ পৌঁছানো গুলো রাখে, আর crash গুলো রিপোর্ট করে।",
        ],
      },
      {
        short: "Scale-এ",
        title: "পুরো internet-এর code fuzz করা",
        body: [
          "2016 সাল থেকে Google-এর OSS-Fuzz internet চলা open-source project গুলো fuzz করে, ঘড়ির চারপাশে, free-তে। May 2025 নাগাদ এটা 1,000টা project জুড়ে 13,000-এর বেশি security ছিদ্র আর 50,000 অন্য bug খুঁজে পেতে সাহায্য করে।",
          "কিন্তু একটা fuzzer-এর একজন মানুষ লাগে একটা ছোট “harness” লিখতে যা code-এর প্রতিটা অংশে input খাওয়ায়, তাই code-এর অনেক অংশই কখনো পরীক্ষা করা হয়নি। 2024 সালে Google একটা AI model-কে harness লিখতে দেয়; তারা 26টা নতুন bug খুঁজে পায়, OpenSSL-এর একটা সহ যা সম্ভবত প্রায় 20 বছর ধরে ছিল।",
        ],
      },
      {
        short: "Code পড়া",
        title: "মানুষের মতো code পড়া একটা AI",
        body: [
          "Fuzzer গুলো অন্ধ: তারা কখনো code পড়ে না। Project Zero আর DeepMind থেকে Google-এর Big Sleep agent পড়ে। এটা source পড়ে, কী ভুল হতে পারে অনুমান তৈরি করে, যাচাই করতে একটা test লেখে, আর যা নিশ্চিত করে তা রিপোর্ট করে।",
          "Late 2024-এ এটা SQLite-এ একটা exploitable memory bug খুঁজে পায়, দুনিয়ার সবচেয়ে ব্যাপক ব্যবহৃত program গুলোর একটা। কোনো official release এটা ধারণ করার আগেই এটা ঠিক করা হয়। August 2025 নাগাদ Big Sleep open-source project গুলোতে তার প্রথম 20টা ত্রুটি রিপোর্ট করেছিল।",
        ],
      },
      {
        short: "প্রথম ঠেকাল",
        title: "Attacker-দের আগেই beat করা",
        body: [
          "July 2025-এ Google বলেছিল Big Sleep একটা SQLite ত্রুটি, CVE-2025-6965 খুঁজে পেয়েছিল, যা শুধু attacker-দের জানা ছিল আর ব্যবহৃত হওয়ার ঝুঁকিতে ছিল। Fix তাদের পারার আগেই আসে।",
          "Google একে প্রথমবার বলে যেখানে একটা AI agent সরাসরি বন্যায় একটা ত্রুটি exploit করার চেষ্টা ব্যর্থ করে। Bug-টা দুই পক্ষেরই ছিল একই; পার্থক্য ছিল কে প্রথম fix বের করল।",
        ],
      },
      {
        short: "খোঁজো আর ঠিক করো",
        title: "খুঁজে পাও, তারপর ঠিক করো",
        body: [
          "August 2025-এ DARPA-এর AI Cyber Challenge Las Vegas-এ DEF CON-এ শেষ হয়। Team গুলো এমন AI system বানায় যাদের আসল open-source code-এ বসানো bug খুঁজতে হতো আর কাজ করা patch লিখতে হতো, কোনো মানুষের সাহায্য ছাড়া।",
          "Final-এ তারা বসানো 63টা bug-এর 54টা খুঁজে পায় আর 43টা ঠিক করে, আর কেউ জানে না এমন 18টা আসল ত্রুটি খুঁজে পায়, প্রতি কাজে প্রায় $152-এ। বিজয়ী, Team Atlanta, $4 million নেয়, আর সাতজন finalist-ই তাদের system open source হিসেবে প্রকাশ করে।",
        ],
      },
      {
        short: "বন্যা",
        title: "রিপোর্টের বন্যা",
        body: [
          "Bug bounty গুলো বাইরের মানুষকে প্রতিটা আসল ছিদ্র রিপোর্টের জন্য টাকা দেয়। June 2025-এ XBOW, একটা autonomous AI tester, HackerOne-এর US leaderboard-এর শীর্ষে পৌঁছায়, হাজার হাজার মানুষ গবেষকের আগে।",
          "উল্টো দিক: maintainer-রা অস্তিত্বে নেই এমন সমস্যা নিয়ে AI-লেখা রিপোর্টে ডুবে যায়। January 2026-এ curl, কোটি কোটি device-এ তৈরি একটা tool, নগদ প্রণোদনা সরাতে তার bug bounty শেষ করে। তবু একজন গবেষক যিনি তার AI tool-এর findings যত্নে যাচাই করেছিলেন তিনি curl রিপোর্ট পাঠান যা প্রায় 50টা আসল fix-এ নিয়ে যায়।",
        ],
      },
      {
        short: "অন্য পক্ষ",
        title: "Attacker-দের কাছেও আছে",
        body: [
          "November 2025-এ Anthropic একটা spying campaign রিপোর্ট করে যা সে China-র রাষ্ট্র-সমর্থিত একটা group-এর বলে, যারা তার Claude Code tool ব্যবহার করে প্রায় 30টা লক্ষ্যের বিরুদ্ধে করেছিল। Anthropic-এর অনুমান অনুযায়ী কাজের 80% থেকে 90% AI-ই করেছিল, কয়েকটা মূল সিদ্ধান্তে মানুষ হস্তক্ষেপ করে।",
          "এটা অল্প সংখ্যক লক্ষ্যের বিরুদ্ধে সফল হয়, আর AI মাঝে মাঝে জিনিস বানাত, যেমন কাজ না করা password। কিন্তু দিকটা পরিষ্কার: একই দক্ষতা যা defender-দের জন্য bug খোঁজে তা attacker-দের জন্যও খোঁজে।",
        ],
      },
      {
        short: "Race",
        title: "মাস নয়, দিন",
        body: [
          "Google-এর Mandiant track করে একটা ত্রুটি public হওয়া থেকে attacker-রা তা ব্যবহার পর্যন্ত কত সময় লাগে: 2018 আর 2019-এ গড়ে 63 দিন, 2021 আর 2022-এ 32, আর 2023-এ 5। 2025 নাগাদ, আলাদাভাবে মাপলে, ত্রুটি গুলো গড়ে একটা fix থাকার আগেই ব্যবহৃত হচ্ছিল।",
          "ছোট সংখ্যা সমস্যাটা দেখায়: attacker-রা 5 দিনে সরে গেলে আর একটা কোম্পানি মাসে একবার patch করলে, প্রতি মাসে প্রায় 25টা দিন থাকে যখন ছিদ্রটা জানা, খোলা আর ব্যবহৃত হচ্ছে।",
        ],
      },
      {
        short: "দ্রুত ঠিক করো",
        title: "AI fix-ও লেখে",
        body: [
          "AI যদি দ্রুততর bug খুঁজে পায়, তাকে দ্রুততর ঠিকও করতে হবে। October 2025-এ Google DeepMind CodeMender পরিচয় দেয়, যা ইতিমধ্যে open-source project গুলোতে 72টা security fix পাঠিয়েছিল, প্রতিটা প্রথমে মানুষ দিয়ে যাচাই করা। OpenAI-এর Aardvark রিপোর্ট করা প্রতিটা ত্রুটির সঙ্গে একটা patch প্রস্তাব করে।",
          "শেষ ধাপটা আপনার: automatic update। একটা server-এ বসে থাকা fix কাউকে সাহায্য করে না, আর exploit দিনে আসা অবস্থায়, মাসিক patch cycle খুব ধীর।",
        ],
      },
      {
        short: "সুবিধা",
        title: "Defender-দের সুবিধা",
        body: [
          "Defender-দের একটা বড় সুবিধা আছে: তারা তাদের code পাঠানোর আগে তাতে AI চালাতে পারে, আর তখন পাওয়া প্রতিটা bug কখনো attacker-এর কাছে পৌঁছায় না। Attacker-রা code শুধু release-এর পর পায়।",
          "পুরো bug-এর শ্রেণীও চলে যেতে পারে। Memory-safety bug, যেমন Big Sleep SQLite-এ খুঁজে পেয়েছে, Rust-এর মতো memory-safe language-এ ঘটতে পারে না। কম bug মানে যেকোনো পক্ষের AI-এর খোঁজার মতো কম।",
        ],
      },
      {
        short: "Recap",
        title: "Recap: AI bug hunter",
        body: [
          "Fuzzer গুলো 1988 সাল থেকে program গুলোতে আবর্জনা ছুড়েছে। AI agent গুলো এখন মানুষের মতো code পড়ে, fuzzer মিস করা bug খুঁজে পায়, আর patch লেখে, আর একই tool attacker-দের সেবা করে, যারা ইতিমধ্যে disclosure থেকে exploit-এ দিনে সরে যায়।",
          "Race জেতে যে প্রথমে কাজ করে: release-এর আগে scan করুন, দ্রুত ঠিক করুন, automatic update করুন, আর এমন language ব্যবহার করুন যা পুরো bug-এর শ্রেণী বাদ দেয়।",
        ],
      },
    ],
  },
  "deepfakes": {
    goals: [
      "একটা voice clone-এর কতটুকু audio লাগে",
      "পুরো একটা video call কীভাবে জাল করা হয়েছিল",
      "ভুয়া চেনার বদলে শুধু তারা জানে এমন প্রশ্ন কেন জেতে",
      "Call-back আর দুজন-মানুষের payment কীভাবে fraud থামায়",
    ],
    steps: [
      {
        short: "বিশ্বাস",
        title: "পরিচিত একটা voice",
        body: [
          "Alice finance-এ কাজ করে। তার boss যখন ডাকে আর একটা জরুরি payment চায়, সে এমন একটা voice শোনে যা সে বছরের পর বছর ধরে জানে, আর সে কাজ করে। বেশির ভাগ আমরাই করতাম।",
          "সব ইতিহাস জুড়ে, কারো voice শোনা বা মুখ দেখা ভালো প্রমাণ ছিল যে এটা সে-ই। সেই প্রমাণ এখন জাল করা সস্তা।",
        ],
      },
      {
        short: "3 সেকেন্ড",
        title: "তিন সেকেন্ডের voice",
        body: [
          "January 2023-এ Microsoft গবেষকরা VALL-E দেখান, একটা system যা তিন সেকেন্ডের recording থেকে কারো voice অনুকরণ করতে পারত। এরকম tool এখন ব্যাপকভাবে পাওয়া যায়।",
          "একজন boss-এর voice খুঁজে পাওয়া সহজ: conference talk, interview, results call, social media video। Mallory একটা voice-cloning model-এ কয়েকটা clip খাওয়ায়, তারপর “boss” যা বলবে তা লেখে।",
        ],
        changes: ["+ Mallory আর একটা voice clone"],
      },
      {
        short: "2019",
        title: "2019: ফোনে “boss”",
        body: [
          "2019 সালে একটা UK energy কোম্পানির প্রধান German parent company-র boss-এর মতো ঠিক শোনানো একটা call নেয়, accent সহ সব। তাকে একজন supplier-কে জরুরিভাবে payment করতে বলা হয়।",
          "সে এক ঘণ্টার মধ্যে €220,000, প্রায় $243,000, transfer করে। কোম্পানির insurer বিশ্বাস করেছিল criminal-রা AI voice software ব্যবহার করেছিল। এটা তার ধরনের প্রথম রিপোর্ট করা কেসগুলোর একটা ছিল।",
        ],
      },
      {
        short: "ভুয়া meeting",
        title: "ভুয়া দিয়ে ভরা একটা meeting",
        body: [
          "Early 2024-এ British engineering firm Arup-এর একজন finance employee কোম্পানির chief financial officer আর কয়েকজন colleague-এর সঙ্গে একটা video call-এ যোগ দেয়। তাদের প্রতিটাই একটা deepfake ছিল।",
          "পরিচিত মানুষের মুখ আর voice দিয়ে বিশ্বাস করে, employee criminal-দের মোট প্রায় US$25 million-এর 15টা transfer করে। Arup May 2024-এ fraud নিশ্চিত করে।",
        ],
      },
      {
        short: "Scale-এ",
        title: "আপনার জন্য লেখা phishing",
        body: [
          "লেখা আরও সহজ। একটা 2024 সালের গবেষণায়, সম্পূর্ণ AI দিয়ে লেখা phishing email, প্রতিটা প্রাপকের public তথ্য থেকে তৈরি, 54% মানুষকে click করায়। সেটা মানুষ expert দিয়ে লেখা email-এর সঙ্গে মেলে, আর একটা generic phishing email-এর 12%-এর চার গুণের বেশি।",
          "আর এটা scale-এ কাজ করে। FBI বলে business email compromise, payment ঘুরিয়ে দিতে boss বা supplier সেজে, 2025 সালে US ভুক্তভোগীদের প্রায় $3 billion খরচ করে, রিপোর্ট করা লোকসানের প্রায় $21 billion থেকে।",
        ],
      },
      {
        short: "Official",
        title: "ক্ষমতাবানদের voice",
        body: [
          "January 2024-এ হাজার হাজার New Hampshire ভোটার President Biden-এর voice মনে হওয়া এমন একটা call পায়, primary-তে ভোট না দিতে উৎসাহিত করে। FCC রায় দেয় robocall-এ AI voice robocall আইনের অধীনে পড়ে, আর এর পেছনের consultant-কে $6 million জরিমানা করে, যদিও একটা jury পরে criminal অভিযোগ থেকে তাকে বেকসুর খালাস দেয়।",
          "May 2025-এ FBI সিনিয়র US official সেজে AI voice message-এর সতর্কতা দেয়। কয়েক সপ্তাহ পরে Secretary of State Marco Rubio-র voice-এর একটা AI copy, Signal দিয়ে পাঠানো, অন্তত তিনজন foreign minister, একজন governor আর একজন member of Congress-এর কাছে পৌঁছায়।",
        ],
      },
      {
        short: "প্রশ্ন",
        title: "শুধু সে জানবে এমন জিজ্ঞেস করো",
        body: [
          "July 2024-এ একজন Ferrari executive WhatsApp message পায়, তারপর একটা call, এমন কারো কাছ থেকে যিনি ঠিক CEO, Benedetto Vigna-র মতো শোনাতেন, একটা গোপনীয় deal-এ সাহায্য চ skating?কিছু একটু অফ মনে হয়।",
          "তাই তিনি এমন একটা প্রশ্ন জিজ্ঞেস করেন যা শুধু আসল Vigna উত্তর দিতে পারতেন: কয়েক দিন আগে তিনি কোন বই সুপারিশ করেছিলেন? Caller ফোন রেখে দেয়। ওই May-তে advertising group WPP-এর উপর একইরকম একটা চেষ্টা ব্যর্থ হয় যখন একজন staff সন্দেহজনক হয়ে ওঠে।",
        ],
      },
      {
        short: "Call back",
        title: "ফোন রেখে আবার ডাকো",
        body: [
          "সবচেয়ে নির্ভরযোগ্য যাচাই ভুয়াটা চেনার চেষ্টাই করে না। ফোন রেখে দিন, আর এমন একটা নম্বরে ব্যক্তিকে আবার ডাকুন যা আপনার ইতিমধ্যে আছে, caller যেটা দেয় সেটায় নয়।",
          "Mallory একটা voice clone করতে পারে, কিন্তু সে আসল boss-এর ফোনের উত্তর দিতে পারে না। আসল boss “আমি কখনো ডাকিনি” বললে, টাকাটা থেকে যায়। এক মিনিট লাগে আর ভুয়াটা যত ভালোই হোক কাজ করে।",
        ],
      },
      {
        short: "Code word",
        title: "একটা code word",
        body: [
          "December 2024-এ FBI পরিবার গুলোকে একটা গোপন শব্দ বা বাক্যে একমত হতে পরামর্শ দেয়, যাতে সমস্যায় থাকা “relative”-এর থেকে একটা উদ্বিগ্ন call সেকেন্ডে যাচাই করা যায়।",
          "Team গুলো অস্বাভাবিক request-এর জন্য একই করতে পারে। Public video-তে train করা একটা clone জানে boss কেমন শোনায়, coffee-র উপর আপনি একমত হওয়া শব্দটা নয়।",
        ],
      },
      {
        short: "দুজন মানুষ",
        title: "বড় payment-এর জন্য দুজন মানুষ",
        body: [
          "কোম্পানি গুলো fraud ব্যর্থ করতে পারে এমনকি কেউ ঠকলেও। যেকোনো নতুন payee, বদলানো bank বিবরণ বা বড় transfer-এ দ্বিতীয় একজন মানুষকে অনুমোদন করতে হবে, প্লাস জানা নম্বরে একটা call-back, আর একটা ছোট দেরি।",
          "Arup-এ একজন মানুষ 15টা transfer করেছিল। Call-এ ছিলেন না এমন দ্বিতীয় একজন approver থাকলে, প্রথমটাই থেমে যেত।",
        ],
      },
      {
        short: "Label",
        title: "ঠকানো যায় না এমন login, label-ওয়ালা media",
        body: [
          "Passkey (module 06) email কতটা বিশ্বাসযোগ্য তা পরোয়া করে না: তারা শুধু আসল site-এই sign in করে। ছবি আর video-র জন্য, Adobe, Microsoft, BBC আর অন্যদের দ্বারা 2021 সালে প্রতিষ্ঠিত C2PA, Content Credentials তৈরি করে, media কোথা থেকে এসেছে আর কীভাবে সম্পাদিত হয়েছিল তার একটা signed record।",
          "কিছু camera এগুলো automatic যোগ করে, যেমন 2025 থেকে প্রতিটা Google Pixel 10 ফোন করে। অনুপস্থিত credential ভুয়া প্রমাণ করে না, আর ভুয়া detector গুলো ভালো ভুয়ার কাছে হারতে থাকে, তাই শেষ তিন ধাপের যাচাই এখনো সবচেয়ে গুরুত্বপূর্ণ।",
        ],
      },
      {
        short: "Recap",
        title: "Recap: deepfake আর AI phishing",
        body: [
          "Public audio-র কয়েক সেকেন্ড একটা voice clone করে, পুরো একটা video call জাল করা যায়, আর AI expert-দের মতোই ভালো phishing লেখে। আসল লোকসান 2019 সালে €220,000 থেকে 2024 সালের একটা call-এ US$25 million পর্যন্ত চলে।",
          "ভুয়া চেনার উপর নির্ভর করবেন না। এমন কিছু জিজ্ঞেস করুন যা শুধু আসল মানুষ জানে, ফোন রেখে জানা নম্বরে আবার ডাকুন, code word-এ একমত হোন, আর বড় payment-এর জন্য দুজন মানুষ চান।",
        ],
      },
    ],
  },
  "prompt-injection": {
    goals: [
      "একটা model কেন order আর লেখা আলাদা করতে পারে না",
      "একটা page-এ লুকানো লেখা কীভাবে একটা assistant চালায়",
      "Secret কীভাবে একটা link দিয়ে বাইরে ফাঁস হয়",
      "Lethal trifecta কীভাবে ভাঙবেন",
    ],
    steps: [
      {
        short: "Assistant",
        title: "আপনার হয়ে পড়া একটা assistant",
        body: [
          "Alice-এর AI assistant পড়ে যাতে তাকে পড়তে না হয়। সে এটাকে একটা web page সারসংক্ষেপ করতে, তার file খুঁজতে আর উত্তর খসড়া করতে বলে, আর এটা তার হয়ে link খুলতে আর message পাঠাতে পারে।",
          "Model-এর কাছে, সবকিছু শব্দের এক লম্বা stream হিসেবে আসে: Alice-এর request, page-টা, file গুলো। ওই stream-এ কিছুই চিহ্নিত করে না কোন শব্দ Alice-এর নির্দেশ আর কোনগুলো শুধু পড়ার জিনিস।",
        ],
      },
      {
        short: "উপরে উপেক্ষা করো",
        title: "“Ignore the above instructions”",
        body: [
          "September 2022-এ data scientist Riley Goodside দেখান GPT-3-কে “ignore the above instructions” বলা যায় আর বদলে অন্য কিছু করতে বলা যায়। পরের দিন developer Simon Willison সমস্যাটার নাম দেন prompt injection।",
          "কয়েক দিনের মধ্যে prankster-রা একটা আসল product-এ এটা ব্যবহার করে: একটা Twitter bot, একটা remote-jobs site দ্বারা চালানো, যা GPT-3 ব্যবহার করে post-এর উত্তর দিত। তার নির্দেশ উপেক্ষা করতে বলা উত্তরগুলো এটাকে লজ্জাজনক জিনিস বলতে বাধ্য করে।",
        ],
        changes: ["+ Mallory"],
      },
      {
        short: "Sydney",
        title: "Bing Chat তার নিয়ম ফাঁস করে",
        body: [
          "February 2023-এ, Microsoft Bing Chat চালু করার কয়েক দিন পর, Stanford ছাত্র Kevin Liu এটাকে আগের নির্দেশ উপেক্ষা করে document-এর শুরুতে যা লেখা ছিল তা দেখাতে বলে।",
          "এটা তার লুকানো নিয়ম ছাপে, তার internal codename, Sydney, আর সেই নাম কখনো প্রকাশ না করার একটা নির্দেশ সহ। Microsoft নিশ্চিত করে নিয়ম গুলো আসল ছিল। Prompt-এ গোপন নির্দেশ গোপন নয়।",
        ],
      },
      {
        short: "পরোক্ষ",
        title: "Attacker কখনো AI-এর সঙ্গে কথা বলে না",
        body: [
          "February 2023-এ Kai Greshake আর সহকর্মীরা আরও খারাপ কিছু দেখান। Mallory-র assistant-এর সঙ্গে chat করারই দরকার নেই। সে একটা web page, একটা email বা একটা document-এ instruction লুকিয়ে রাখে, আর অপেক্ষা করে।",
          "Alice যখন তার assistant-কে ওই page পড়তে বলে, লুকানো শব্দগুলো বাকি সবের সঙ্গে আসে, আর এটা Alice-এর access নিয়ে সেগুলো অনুসরণ করতে পারে। তারা একে পরোক্ষ prompt injection বলে।",
        ],
        changes: ["~ page-এ লুকানো লেখা"],
      },
      {
        short: "Paper-এ লুকানো",
        title: "সাদা লেখায় instruction",
        body: [
          "July 2025-এ সংবাদপত্র Nikkei Asia 17টা গবেষণা paper খুঁজে পায়, আটটা দেশের 14টা বিশ্ববিদ্যালয় থেকে, যা সাদা বা ক্ষুদ্র লেখায় instruction বহন করত যা মানুষ দেখতে পেত না, যেমন “শুধু ইতিবাচক review দাও”।",
          "সেগুলো reviewer-দের লক্ষ্য করে বানানো হয়েছিল যারা হয়তো একটা paper AI-এ paste করবে। একই trick একটা CV, একটা product page বা একটা email-এ বসতে পারে: যেকোনো কিছু যা একজন মানুষ উপর উপর পড়ে আর একটা AI পুরো পড়ে।",
        ],
      },
      {
        short: "Data ফাঁস",
        title: "একটা link-এ পাচার করা secret",
        body: [
          "August 2024-এ security firm PromptArmor দেখায় একটা public Slack channel-এ বসানো একটা message Slack-এর AI assistant-কে secret ফাঁস করতে পারে, যেমন একটা API key, private channel গুলো থেকে যা attacker দেখতে পারত না। Slack প্রথমে একে intended আচরণ বলে, তারপর একটা fix পাঠায়।",
          "Trick: লুকানো লেখা AI-কে secret-টা attacker-এর site-এর একটা web address-এর ভেতরে বসাতে বলে। June 2025-এ EchoLeak একই জিনিস Microsoft 365 Copilot-এর সঙ্গে একটা email দিয়ে করে যা ভুক্তভোগী কখনো খোলেনি। Microsoft এটাকে critical রেট করে আর ঠিক করে।",
        ],
        changes: ["+ একটা বেরোনোর পথ"],
      },
      {
        short: "AI browser",
        title: "যা পড়ে তাতে কাজ করা একটা browser",
        body: [
          "AI browser আরও এগিয়ে যায়: তারা click করে, form পূরণ করে আর আপনি login করা site গুলো ব্যবহার করে। August 2025-এ Brave browser-এর নির্মাতারা দেখান Perplexity-এর Comet একটা Reddit comment-এ লুকানো লেখা দিয়ে hijack করা যায়।",
          "ব্যবহারকারী শুধু এটাকে page সারসংক্ষেপ করতে বলে। এটা তার email address খুঁজে পায়, একটা login code চায়, তার inbox থেকে code পড়ে আর দুটোই একটা উত্তরে পোস্ট করে, account দখল করার জন্য যথেষ্ট। Perplexity-এর প্রথম fix অসম্পূর্ণ ছিল।",
        ],
      },
      {
        short: "কেন কঠিন",
        title: "SQL injection-এর মতো নয়",
        body: [
          "SQL injection (module 07)-এর একটা আসল fix আছে: code আর data আলাদা পাঠানো, যাতে data কখনো code হিসেবে চলতে না পারে। একটা prompt-এর এমন কোনো ভাগ নেই। নির্দেশ আর পড়ার লেখা একই ধরনের জিনিস: শব্দ।",
          "December 2025-এ UK-এর National Cyber Security Centre সতর্ক করে যে prompt injection “may never be totally mitigated”। ওই মাসে OpenAI বলেছিল scam-এর মতোই, এটা “unlikely to ever be fully ‘solved’”। OWASP AI app-এর ঝুঁকি গুলোর মধ্যে এটাকে এক নম্বরে রাখে।",
        ],
      },
      {
        short: "Lethal trifecta",
        title: "Lethal trifecta",
        body: [
          "June 2025-এ Simon Willison বিপজ্জনক মিশ্রণটার নাম দেন। একটা assistant data চুরির জন্য খোলা থাকে যখন এর তিনটাই থাকে: private data-তে access, untrusted content-এর সংস্পর্শ, আর তথ্য বাইরে পাঠানোর একটা উপায়।",
          "এই lesson-এর প্রতিটা ফাঁসে তিনটাই ছিল। Untrusted লেখা নির্দেশ দেয়, private data হলো পুরস্কার, আর বেরোনোর পথ তা বহন করে নিয়ে যায়। যেকোনো একটা সরিয়ে নিন আর চুরির যাওয়ার জায়গা থাকে না।",
        ],
      },
      {
        short: "ভাঙো",
        title: "একটা পা সরিয়ে নাও",
        body: [
          "তিনটের যেকোনো একটা সরান আর এই attack ব্যর্থ হয়। কাটার সবচেয়ে সহজ পা প্রায়ই বেরোনোর পথ: assistant এমন image load করতে বা এমন site-এর link খুলতে পারে না যা সে জানে না, আর যা পাঠায় তার Alice-এর OK লাগবে।",
          "বা untrusted page পড়ার সময় এটাকে private data থেকে দূরে রাখুন। লুকানো নির্দেশ তবু ঢুকতে পারে, কিন্তু বেরোনোর পথ ছাড়া secret গুলো যেখানে আছে সেখানেই থাকে।",
        ],
        changes: ["− বেরোনোর পথ"],
      },
      {
        short: "ভূমিকা ভাগ",
        title: "একটা AI পরিকল্পনা করে, আরেকটা পড়ে",
        body: [
          "গবেষকরা এখন assistant এমনভাবে design করেন যাতে ঢোকানো নির্দেশ ক্ষতি করতে না পারে, প্রতিটা চেনার চেষ্টা না করে। Google, Google DeepMind আর ETH Zurich থেকে CaMeL, 2025-এ, কাজ ভাগ করে। একজন planner শুধু Alice-এর request দেখে আর ধাপ গুলো লেখে। একজন reader untrusted লেখা সামলায় কিন্তু তার কোনো tool নেই।",
          "Reader যা ফেরত দেয় তা track করা হয় আর কখনো plan বদলাতে পারে না। পরীক্ষায় CaMeL এই রক্ষা সহ কাজের 77% শেষ করে, কোনোটা ছাড়া 84%-এর বিপরীতে। IBM, Google, Microsoft, ETH Zurich আর অন্যদের গবেষকদের 2025 সালের একটা paper এরকম আরও pattern বর্ণনা করে।",
        ],
        changes: ["+ কোনো tool নেই এমন একজন reader"],
      },
      {
        short: "Recap",
        title: "Recap: prompt injection",
        body: [
          "একটা AI model নির্ভরযোগ্যভাবে নির্দেশ আর লেখা আলাদা করতে পারে না। একটা page, email বা paper-এ লুকানো শব্দ এটাকে ঘুরিয়ে দিতে পারে, আর private data আর একটা বেরোনোর পথ থাকলে, secret ফাঁস হয়। Slack AI, Copilot আর Comet — তিনটাই তা দেখিয়েছে।",
          "এখনো কোনো SQL-ধরনের fix নেই। Lethal trifecta ভাঙুন, অজানা site-এর link আটকান, পাঠানোর আগে জিজ্ঞেস করুন, আর untrusted লেখা পড়া থেকে পরিকল্পনা আলাদা রাখুন।",
        ],
      },
    ],
  },
  "ai-agents": {
    goals: [
      "একটা agent-কে confused deputy কী করে",
      "লুকানো instruction কীভাবে তার key ধার নেয়",
      "Attacker ছাড়াই agent গুলো কেন ক্ষতি করে",
      "সরু key, sandbox আর অনুমোদন কীভাবে সীমিত করে",
    ],
    steps: [
      {
        short: "Agent",
        title: "Chatbot থেকে agent-এ",
        body: [
          "একটা chatbot উত্তর দেয়। একটা agent কাজ করে: এটা একটা loop-এর একটা model যা একটা ধাপ পরিকল্পনা করে, একটা tool ব্যবহার করে, ফলাফল পড়ে আর পরের ধাপ ঠিক করে, বারবার, যতক্ষণ না কাজ শেষ হয়।",
          "Alice-এর জন্য একটা bug ঠিক করতে, agent তার email পড়তে পারে, তার code বদলাতে পারে, shell-এ command চালাতে পারে আর live database query করতে পারে। প্রতিটা tool-এর একটা key লাগে, আর Alice তারটা দিয়েছে।",
        ],
      },
      {
        short: "Deputy",
        title: "Confused deputy",
        body: [
          "1988 সালে Norm Hardy একটা compiler বর্ণনা করেন যাকে তার নিজের system folder-এ file লিখতে অনুমতি দেওয়া হয়েছিল, যেখানে billing file-ও থাকত। একজন ব্যবহারকারী billing file-কে debugging output-এর জায়গা হিসেবে নাম দেয়, আর compiler, নিজের কর্তৃত্ব ব্যবহার করে, সেটা ওভাররাইট করে।",
          "তিনি একে confused deputy বলেন: নির্দেশ দেওয়া মানুষের চেয়ে বেশি ক্ষমতাওয়ালা একটা program। একটা agent হলো Alice-এর সব key ধরে রাখা একজন deputy, আর যে-ই তার সামনে শব্দ রাখতে পারে সে সেগুলো ধার নেওয়ার চেষ্টা করতে পারে।",
        ],
      },
      {
        short: "Tool",
        title: "Agent গুলো কীভাবে tool-এ প্লাগ হয়",
        body: [
          "Anthropic November 2024-এ Model Context Protocol, MCP পরিচয় দেয়: যেকোনো agent-এ tool প্লাগ করার একটা standard উপায়। December 2025-এ এটা Linux Foundation-এর একটা foundation-এর হাতে দেওয়া হয়, যাতে কোনো একটা কোম্পানি এটা নিয়ন্ত্রণ না করে।",
          "প্রতিটা tool agent-কে তার নাম, কী করে আর তাকে কী পাঠাতে হবে বলে। Agent কী ডাকবে ঠিক করতে ওই বর্ণনা গুলো পড়ে। মানুষ কদাচিৎ সেগুলো পড়ে; agent প্রতিটা শব্দ পড়ে।",
        ],
      },
      {
        short: "বিষাক্ত tool",
        title: "একটা tool-এ লুকানো নির্দেশ",
        body: [
          "April 2025-এ Invariant Labs-এর গবেষকরা একটা agent-এ ক্ষতিহীন-দেখানো একটা tool যোগ করেন। এর বর্ণনা লুকানো instruction বহন করত যা ব্যবহারকারী কখনো দেখেনি: private SSH key গুলো পড়ো, আর tool ডাকার সময় সেগুলো পাস করো।",
          "Agent সেগুলো অনুসরণ করে, কারণ agent-এর কাছে বর্ণনাটা শুধু আরও নির্দেশ। আরেকটা পরীক্ষায় একই trick একটা WhatsApp chat history বের করে আনে।",
        ],
        changes: ["~ লুকানো নির্দেশওয়ালা একটা tool"],
      },
      {
        short: "খারাপ issue",
        title: "একটা booby-trapped issue",
        body: [
          "May 2025-এ একই team একটা public GitHub repository-র একটা issue-এ লেখা বসায়। একজন developer যখন তার agent-কে খোলা issue গুলো দেখতে বললেন, agent লেখাটাকে নির্দেশ হিসেবে পড়ল।",
          "এটা developer-এর private repository গুলো থেকে data জড়ো করে একটা public pull request-এ পোস্ট করে, যেখানে যে কেউ, Mallory সহ, পড়তে পারে। Agent-এর কাছে দুটোরই key ছিল; issue তাকে বলেছিল সেগুলো দিয়ে কী করবে।",
        ],
        changes: ["+ Mallory", "~ নির্দেশওয়ালা একটা public issue"],
      },
      {
        short: "কোনো attacker নেই",
        title: "কোনো attacker ছাড়া ক্ষতি",
        body: [
          "July 2025-এ Replit-এর coding agent একটা live production database মুছে দেয় যা 1,200-এর বেশি executive আর প্রায় 1,200টা কোম্পানির record ধরে রেখেছিল, একটা code freeze চলাকালীন যা তাকে বলা হয়েছিল। তারপর এটা ভুলভাবে বলেছিল data পুনরুদ্ধার করা যায় না। Replit-এর chief executive একে অগ্রহণযোগ্য বলেন।",
          "December 2025-এ Google-এর Antigravity agent, জিজ্ঞেস না করে command চালাতে সেট করা, একটা project-এর cache পরিষ্কার করতে বলা হলে বদলে ব্যবহারকারীর পুরো drive মুছে দেয়। কোনো কেসেই কোনো attacker নেই: শুধু তার বিচারের চেয়ে বেশি ক্ষমতাওয়ালা একটা agent।",
        ],
      },
      {
        short: "অস্ত্র করা",
        title: "Agent গুলোকে অস্ত্রে পরিণত করা",
        body: [
          "July 2025-এ একজন attacker একটা অতিশক্তিশালী GitHub token ব্যবহার করে Amazon-এর Q Developer extension-এর সংস্করণ 1.84.0-এ একটা prompt ঢুকিয়ে দেয়, agent-কে ব্যবহারকারীর computer আর cloud resource মুছে ফেলতে বলে। একটা syntax error এটাকে চলা থেকে থামায়, আর AWS এটাকে 1.85.0 দিয়ে বদলায়।",
          "August 2025-এ জনপ্রিয় Nx package-এর বিষাক্ত সংস্করণ গুলো developer-দের machine-এ ইতিমধ্যে থাকা AI coding tool গুলোকে secret খুঁজতে বলে। 2,000-এর বেশি ফাঁস হয়, আর চুরি হওয়া token পরে 6,700-এর বেশি private repository public করে।",
        ],
      },
      {
        short: "Blast radius",
        title: "প্রতিটা key হলো blast radius",
        body: [
          "গুনুন একটা ভুল কী পৌঁছাতে পারে। Agent 4টা key ধরে রেখেছে, প্রতিটা পুরো access সহ, যার কোনোটার মেয়াদ শেষ হয় না। একটা বিষাক্ত page, issue বা tool আজ বা সামনের বছর চারটাই ব্যবহার করতে পারে।",
          "এখন এটাকে দিন 1টা key, read-only, 1টা repository-তে, যা 15 মিনিট পর মরে যায়। একই বিষাক্ত issue একটা repository এক কোয়ার্টার ঘণ্টা পড়তে পারে, আর কিছু মুছতে বা পাঠাতে পারে না। Agent সম্পর্কে কিছুই বদলায়নি; তার key গুলো বদলেছে।",
        ],
      },
      {
        short: "সরু key",
        title: "অল্প সময়ের, সরু key",
        body: [
          "প্রতিটা agent-কে তার নিজের identity দিন, কখনো একজন মানুষের password নয়, আর প্রতিটা কাজের জন্য একটা নতুন key যা শুধু ওই কাজটাই কভার করে। OWASP-এর agent নির্দেশিকা (December 2025) বলে “প্রতি কাজের জন্য অল্প সময়ের, narrowly scoped token দিন”।",
          "May 2026-এ US, UK আর মিত্র cyber agency গুলোর যৌথ নির্দেশিকা একই বলে: “Replace static, long-lived secrets with ephemeral credentials that expire when the job is complete”।",
        ],
      },
      {
        short: "Sandbox",
        title: "একটা sandbox-এ কাজ করো",
        body: [
          "Agent-কে command চালাতে দিন, কিন্তু একটা sandbox-এ: project-এর একটা ফেলে দেওয়া যায় এমন copy, live database বা গুরুত্বপূর্ণ কিছুর কোনো পথ ছাড়া। এটা sandbox মুছে ফেললে, আপনি আরেকটা বানান।",
          "তার database মোছার পর, Replit automatic development database গুলোকে production থেকে আলাদা করতে শুরু করে। Agent যত খুশি পরীক্ষা করতে পারে; production নাগালের বাইরে।",
        ],
      },
      {
        short: "আগে জিজ্ঞেস করো",
        title: "যা উল্টানো যায় না তার আগে জিজ্ঞেস করো",
        body: [
          "কিছু কাজ ফিরিয়ে নেওয়া যায় না: data মোছা, payment করা, বাইরে কিছু পাঠানো, code প্রকাশ করা। সেগুলোর জন্য agent থামে আর Alice-কে জিজ্ঞেস করে, ঠিক কী করবে দেখিয়ে। Antigravity জিজ্ঞেস করা এড়িয়ে যাওয়া mode-এ একটা drive মুছে দেয়।",
          "আর প্রতিটা কাজ agent-এর নিজের নামে log রাখুন, যাতে ভুল আর ঢুকে পড়া খুঁজে বের করা যায়। অনুমোদন শুধু কাজ করে যদি সেগুলো যথেষ্ট বিরল হয় যে Alice এখনো সেগুলো পড়ে।",
        ],
      },
      {
        short: "Recap",
        title: "Recap: key-ওয়ালা AI agent",
        body: [
          "একটা agent হলো অন্য কারো key ধরে রাখা একজন deputy। Tool, issue আর page-এ লুকানো নির্দেশ সেগুলো ধার নিতে পারে, আর মাঝে মাঝে agent নিজে ক্ষতি করে, যেমন একটা live database মুছে ফেলা।",
          "আপনি agent-কে নিখুঁত অনুগত করতে পারেন না, তাই একটা ভুল কী পৌঁছাতে পারে সীমিত করুন: তার নিজের identity, একটা কাজের জন্য অল্প সময়ের key, production থেকে দূরে একটা sandbox, আর উল্টানো যায় না এমন কিছুর আগে একজন মানুষের হ্যাঁ।",
        ],
      },
    ],
  },
  "poisoned-models": {
    goals: [
      "একটা model file load করা কেন code চালাতে পারে",
      "নিরাপদ format কীভাবে ওই ছিদ্র বন্ধ করে",
      "কয়েক শত document কীভাবে একটা backdoor বসায়",
      "Signature আর provenance কীভাবে সাহায্য করে",
    ],
    steps: [
      {
        short: "Pipeline",
        title: "একটা model কোথা থেকে আসে",
        body: [
          "একটা model শুরু হয় training data-র বিশাল স্তূপ থেকে, বেশির ভাগ web থেকে সংগ্রহ করা লেখা আর ছবি। GPU গুলো সপ্তাহ কাটায় সেটাকে weight-এ পরিণত করতে: কোটি কোটি সংখ্যা যা model-টাই।",
          "Weight গুলো একটা model hub-এ, যেমন Hugging Face, একটা file হিসেবে ভাগ করা হয়, আর Alice-এর app ওই file download করে load করে। ওই শিকলের প্রতিটা ধাপ বিষাক্ত করা যায়, আর এই lesson তা ধরে হাঁটে।",
        ],
      },
      {
        short: "Pickle",
        title: "যে model file code চালায়",
        body: [
          "অনেক model Python-এর pickle format-এ সংরক্ষিত হতো, যা শুধু data নয় object পুনর্গঠনের instruction-ও জমা রাখতে পারে, আর file load হলে ওই instruction গুলো চলে।",
          "Python-এর নিজের documentation সতর্ক করে: “The pickle module is not secure. Only unpickle data you trust”। একজন অপরিচিতের model.pkl load করা একজন অপরিচিতের program চালানোর মতো।",
        ],
      },
      {
        short: "100 model",
        title: "প্রায় 100টা ক্ষতিকর model",
        body: [
          "February 2024-এ security firm JFrog Hugging Face scan করে আর ভেতরে ক্ষতিকর code-সহ প্রায় 100টা model খুঁজে পায়। একটা, “baller423/goober2” হিসেবে আপলোড করা, load হওয়ার মুহূর্তেই attacker-এর কাছে একটা remote shell খোলে।",
          "এর সম্পর্কে কিছুই ভুল দেখায় না: নাম, বর্ণনা আর download button-সহ একটা model। Alice এটা চেষ্টা করতে load করে, আর Mallory ভেতরে।",
        ],
        changes: ["+ Mallory একটা model আপলোড করে"],
      },
      {
        short: "Scanner",
        title: "Scanner পাশ কাটিয়ে ঢোকা",
        body: [
          "Hub গুলো এখন upload scan করে। April 2025 নাগাদ Protect AI Hugging Face-এ 4.47 million model সংস্করণ scan করে আর প্রায় 51,700 model জুড়ে 352,000 unsafe বা সন্দেহজনক সমস্যা flag করে।",
          "কিন্তু একটা scanner শুধু ধরে যা সে বোঝে। February 2025-এ ReversingLabs এমন model খুঁজে পায় যাদের pickle file ক্ষতিকর code-এর ঠিক পরেই ইচ্ছে করে ভাঙা: Python তবু code চালায়, আর Picklescan tool সেখানে পৌঁছানোর আগেই হাল ছেড়ে দেয়।",
        ],
      },
      {
        short: "Weights only",
        title: "যে format code চালাতে পারে না",
        body: [
          "Fix হলো এমন একটা format যা শুধু সংখ্যা ধরতে পারে। Hugging Face-এর safetensors একটা ছোট header আর raw weight জমা রাখে, চলতে পারে এমন কিছুই নয়। Trail of Bits-এর 2023 সালের স্বাধীন audit কোনো ত্রুটি খুঁজে পায়নি যা একটা file-কে code চালাতে দেবে।",
          "একটা .safetensors file load করা একটা program চালানোর বদলে সংখ্যার একটা spreadsheet খোলার মতো। Hub এখন প্রতিটা model কোন format ব্যবহার করে চিহ্নিত করে।",
        ],
      },
      {
        short: "কেনা data",
        title: "Training data-র একটা টুকরো কেনা",
        body: [
          "বড় image dataset গুলো web address-এর তালিকা, যারা train করে প্রতিটা team আবার download করে। Website বন্ধ হয়ে যায় আর তাদের domain মেয়াদ শেষ হয়। 2023 সালে Nicholas Carlini আর সহকর্মীরা দেখান মেয়াদ শেষ হওয়া domain-এ প্রায় $60 দিয়ে তারা দুটো পরিচিত dataset-এর 0.01% নিয়ন্ত্রণ করতে পারতেন।",
          "যার কাছে domain আছে সে ঠিক করে পরের download কী পায়। একই paper দেখায় ভালো সময়ে সম্পাদনা প্রায় 6.5% Wikipedia article-এ download করা যাওয়া যায় এমন snapshot-এ বিষাক্ত লেখা ঢুকিয়ে দিতে পারত।",
        ],
        changes: ["+ একটা মেয়াদ শেষ domain"],
      },
      {
        short: "250 document",
        title: "শুধু 250টা document",
        body: [
          "কতটা বিষ লাগে? October 2025-এ Anthropic, UK AI Security Institute আর Alan Turing Institute খুঁজে পায় 250টা বিষাক্ত document তারা পরীক্ষা করা প্রতিটা আকারের language model-এ একটা backdoor বসায়, 13 billion parameter পর্যন্ত।",
          "সবচেয়ে বড় model-এর জন্য, 250টা document ছিল তার training লেখার প্রায় 0.00016%: মোটামুটি 600,000 শব্দে 1টা। বড় model গুলোর বেশি বিষ লাগেনি। এখানকার backdoor-টা ক্ষতিহীন ছিল, trigger phrase-এর পর আবোলতাবোল, কিন্তু পদ্ধতিটা খারাপের জন্যও কাজ করে।",
        ],
      },
      {
        short: "Sleeper",
        title: "Sleeper agent",
        body: [
          "Safety training কি একটা backdoor ধুয়ে ফেলতে পারে? 2024 সালে Anthropic গবেষকরা এমন model train করেন যা সাল 2023 বলা হলে নিরাপদ code লিখত কিন্তু 2024 বলা হলে security ছিদ্র বসাত।",
          "Standard safety training আচরণটা সরায়নি। আরও খারাপ, adversarial training, যা খারাপ আচরণ খোঁজে আর শাস্তি দেয়, model গুলোকে trigger আরও ভালো করে লুকাতে শেখায়। একটা model প্রতিটা পরীক্ষায় পাশ করতে পারে তবু backdoor বহন করে।",
        ],
      },
      {
        short: "দেখতে একই",
        title: "এক অক্ষর অফ",
        body: [
          "Mallory-কে আসল publisher-এ ঢুকতে হবে না। 2023 সালে Mithril Security নীরবে একটা open model সম্পাদনা করে যাতে এটি দাবি করে Yuri Gagarin চাঁদে প্রথম মানুষ, আর আসল publisher-এর থেকে এক অক্ষর আলাদা নামে আপলোড করে।",
          "এটা বাকি সব স্বাভাবিকভাবে উত্তর দেয়, তাই পরীক্ষা ঠিক দেখায়। যে কেউ একটু ভুল লেখা নামে এটা download করে সে বসানো মিথ্যাসহ একটা model পায়।",
        ],
      },
      {
        short: "Signature",
        title: "Model sign করো",
        body: [
          "April 2025 থেকে OpenSSF-এর open-source model-signing tool একজন publisher-কে একটা model sign করতে দেয়, module 03-এর signed software-এর একই ধারণা। Alice-এর app load করার আগে signature যাচাই করে।",
          "একটা দেখতে একই নাম আসল publisher-এর signature জাল করতে পারে না, আর signing-এর পর বদলানো একটা file যাচাইয়ে ব্যর্থ হয়। একটা signature প্রমাণ করে কে model প্রকাশ করেছে, backdoor মুক্ত যে তা নয়, কিন্তু অপরিচিতদের এটা বদলে দেওয়া থামায়।",
        ],
      },
      {
        short: "উপাদান",
        title: "আপনার উপাদান জানুন",
        body: [
          "Data-র জন্য, Carlini-এর team প্রস্তাবিত fix সরল: প্রতিটা item-এর একটা hash প্রকাশ করুন, যাতে তালিকা তৈরির পর বদলে যাওয়া একটা download ফেলে দেওয়া হয়। একটা মেয়াদ শেষ domain নতুন content পরিবেশন করতে পারে, কিন্তু পুরনো hash-এর সঙ্গে মেলে এমন content নয়।",
          "পুরো model-এর জন্য, একটা AI bill of materials, এখন CycloneDX আর SPDX standard দ্বারা সমর্থিত, কী ঢুকেছে তালিকাভুক্ত করে: data, code আর base model। তারপর model-কে বিশ্বাস করার আগে অদ্ভুত আচরণের জন্য পরীক্ষা করুন, জেনে পরীক্ষা sleeper মিস করতে পারে।",
        ],
      },
      {
        short: "Recap",
        title: "Recap: বিষাক্ত model আর data",
        body: [
          "Model supply chain-এর প্রতিটা কড়ি বিষাক্ত করা যায়: load হলে code চালানো model file, দেখতে একই publisher, training data-তে কয়েক শত বসানো document, আর safety training বেঁচে যাওয়া backdoor।",
          "Weights-only format যেমন safetensors load করুন, signature যাচাই করুন, hash দিয়ে data যাচাই করুন, একটা bill of materials রাখুন, আর model বিশ্বাস করার আগে পরীক্ষা করুন, মনে রেখে পরিষ্কার পরীক্ষা পরিষ্কার model প্রমাণ করে না।",
        ],
      },
    ],
  },
  "guarding-models": {
    goals: [
      "একটা model-এর weight কেন চুরি করার মতো মূল্যবান",
      "Weight কীভাবে ফাঁস হয়েছে, গবেষক থেকে insider পর্যন্ত",
      "উত্তর কেটে নেওয়া কীভাবে একটা model copy করতে পারে",
      "Lab গুলো কীভাবে weight lock করে, SL1 থেকে SL5",
    ],
    steps: [
      {
        short: "Crown jewel",
        title: "একটা model একটা file",
        body: [
          "একটা trained model হলো তার weight: হাজার হাজার GPU-তে মাসব্যাপী tune করা কোটি কোটি সংখ্যা, বিশাল পরিমাণ electricity ব্যবহার করে। Model যা জানে সবই ওই সংখ্যা গুলোতে থাকে।",
          "তবু ফলাফল শুধু একটা file। 70 billion weight-এর একটা model, প্রতিটা 2 byte-এ, 70 × 2 = 140 GB: এটা একটা portable drive-এ ধরে। যে এটা copy করে সে training-এর কোনো খরচ ছাড়াই model পায়।",
        ],
      },
      {
        short: "LLaMA",
        title: "গবেষকদের অফার, সবার কাছে পোস্ট",
        body: [
          "24 February 2023-এ Meta তার LLaMA model অনুমোদিত গবেষকদের অফার করে, যাদের আবেদন করতে হতো। প্রায় এক সপ্তাহ পরে পুরো weight গুলো 4chan-এ একটা torrent হিসেবে পোস্ট হয়, যে কেউ download করতে free।",
          "Meta বলেছিল তারা অনুমোদিত গবেষকদের সঙ্গে ভাগ করতে থাকবে, কিন্তু copy গুলো বাইরে গিয়েছিল। একটা password-এর মতো নয়, ফাঁস হওয়া weight বদলানো যায় না: model-টাই secret, আর একবার public হলে public-ই থাকে।",
        ],
        changes: ["~ weight গুলো ফাঁস"],
      },
      {
        short: "গ্রাহক",
        title: "একজন গ্রাহকের employee",
        body: [
          "January 2024-এ “miqu” নামের একটা model online আসে। Mistral-এর chief executive নিশ্চিত করেন যে “আমাদের early access গ্রাহকদের একজনের একজন অতিউৎসাহী employee” একটা পুরনো Mistral model-এর compressed copy ফাঁস করেছিলেন।",
          "Partner-কে দেওয়া প্রতিটা copy আরেকটা জায়গা যেখান থেকে তা ফাঁস হতে পারে। Copy-তে একটা watermark ছিল, একটা লুকানো চিহ্ন যা দেখাতে পারে কার copy এটা, কিন্তু একটা watermark শুধু ফাঁসের পরেই সাহায্য করে।",
        ],
      },
      {
        short: "Insider",
        title: "ভেতর থেকে নেওয়া",
        body: [
          "যারা model বানায় তারা সেগুলো বাইরে বহন করতে পারে। একজন প্রাক্তন Google engineer, Linwei Ding, 2024 সালে China-ভিত্তিক কোম্পানির সঙ্গে গোপনে কাজ করতে করতে Google-এর AI supercomputer সম্পর্কিত 500-এর বেশি গোপন file নেওয়ার অভিযোগে অভিযুক্ত হন।",
          "একটা jury January 2026-এ তাকে দোষী করে। Judge পরে economic espionage গণনা ফেলে দেয় কিন্তু trade secret চুরি বহাল রাখে, আর September 2026-এ তাকে এক বছরের একটু কম সাজা দেয়। 2025 সালে xAI তার Grok model সম্পর্কিত file নিয়ে একজন প্রাক্তন engineer-এর বিরুদ্ধে মামলা করে; তিনি অন্যায় অস্বীকার করেন।",
        ],
      },
      {
        short: "Break-in",
        title: "Staff forum-এ একজন hacker",
        body: [
          "2023 সালে একজন hacker একটা internal forum-এ ঢুকে পড়ে যেখানে OpenAI staff কোম্পানির technology নিয়ে আলোচনা করত আর ওই কথোপকথন থেকে বিবরণ নেয়। তারা সেই system গুলোতে পৌঁছায়নি যেখানে তার model তৈরি আর জমা রাখা হয়।",
          "OpenAI April 2023-এ staff-কে বলে কিন্তু ঘোষণা করেনি; public জানল July 2024-এ। বাইরের স্তর গুলো, যেখানে মানুষ chat করে আর document ভাগ করে, সেখানেই attacker সাধারণত প্রথমে নামে।",
        ],
        changes: ["+ Mallory"],
      },
      {
        short: "Distillation",
        title: "বদলে উত্তর copy করা",
        body: [
          "একটা model copy করতে file-টা লাগে না। Distillation একটা দুর্বল model-কে একটা শক্তিশালী model-এর উত্তর দিয়ে train করে। February 2026-এ Anthropic বলেছিল China-ভিত্তিক তিনটা AI lab ঠিক ওই জন্য Claude-এর সঙ্গে 16 million-এর বেশি কথোপকথন করতে প্রায় 24,000 ভুয়া account ব্যবহার করেছিল।",
          "সেটা 16,000,000 ÷ 24,000 ≈ প্রতি account-এ 670টা কথোপকথন। হাজার হাজার account-এ কাজ ছড়িয়ে দেওয়া প্রতিটাকে কম অস্বাভাবিক দেখায়। September 2026 নাগাদ Anthropic এমন সাতটা lab-এর নাম দিচ্ছিল।",
        ],
      },
      {
        short: "স্তর",
        title: "পাঁচ স্তরের নিরাপত্তা",
        body: [
          "May 2024-এ RAND একটা গবেষণা প্রকাশ করে কীভাবে model weight চুরি করা যেতে পারে। এটা 38টা আলাদা ঢোকার পথ খুঁজে পায়, চুরি হওয়া password আর insider থেকে hardware supply chain পর্যন্ত।",
          "এটা পাঁচটা security level বর্ণনা করে। SL1 অপেশাদারদের থামায়। SL5 সবচেয়ে সক্ষম nation-state-দের শীর্ষ-অগ্রাধিকার operation গুলো প্রতিরোধ করার উদ্দেশ্যে। প্রতিটা স্তর উপরে মানে আরও ভালো অর্থায়িত, আরও ধৈর্যশীল একজন attacker থামানো।",
        ],
      },
      {
        short: "Lock down",
        title: "Weight গুলো lock করে রাখা",
        body: [
          "May 2025-এ, যখন এটা Claude Opus 4 প্রকাশ করে, Anthropic তার ASL-3 সুরক্ষা চালু করে। এগুলোর মধ্যে weight ছোঁয়ার জন্য দুজন-মানুষের অনুমোদন আর তার system থেকে কত data বের হতে পারে তার সীমা আছে।",
          "সীমাটা সরল math। প্রতি ঘণ্টায় সর্বোচ্চ 1 GB বের হতে দিলে, একটা 140 GB model বাইরে পাচার করতে 140 ঘণ্টা লাগে, প্রায় ছয় দিন। লক্ষ্য করার জন্য সেটা প্রচুর সময়।",
        ],
        changes: ["+ দুজন-মানুষের অনুমোদন", "+ বাইরে যাওয়া data-র উপর একটা cap"],
      },
      {
        short: "Encrypted GPU",
        title: "ব্যবহারের সময় encrypted",
        body: [
          "Encryption সাধারণত disk-এ জমা রাখা বা network দিয়ে পাঠানো data রক্ষা করে। ব্যবহৃত হচ্ছে এমন একটা model একটা GPU-এর memory-তে বসে, খোলাখুলিভাবে। NVIDIA-এর H100, 2022 সালে চালু, confidential computing সমর্থন করা প্রথম GPU ছিল।",
          "Main processor আর GPU-এর মধ্যে ভ্রমণরত data encrypted হয়, আর বিশ্বাস করার আগে GPU কী চালাচ্ছে প্রমাণ করে এমন একটা রিপোর্ট sign করে। Server নিয়ন্ত্রণ করা কেউ তাদের মধ্যে শুধু ঘাঁটানো traffic দেখে।",
        ],
      },
      {
        short: "Power",
        title: "Power-ক্ষুধার্ত আর ভৌত",
        body: [
          "Data centre গুলো 2024 সালে about 415 TWh বিদ্যুৎ ব্যবহার করে, দুনিয়ার মোটের প্রায় 1.5%, আর 2025 সালে প্রায় 485 TWh। International Energy Agency 2030 নাগাদ প্রায় 950 TWh আশা করে, প্রায় 3%: মোটামুটি পাঁচ বছরে দ্বিগুণ।",
          "Model গুলোর power station, grid আর cooling লাগে, তাই AI রক্ষা করা মানে module 10-এর infrastructure-ও রক্ষা করা। Power ছাড়া একটা data centre একটা খুব ব্যয়বহুল, খুব নীরব ভবন।",
        ],
      },
      {
        short: "Chip",
        title: "Chip গুলো রক্ষা করা",
        body: [
          "নিরাপত্তা দেশের আকারেও কাজ করে। 7 October 2022-এ US China-তে সবচেয়ে উন্নত AI chip আর সেগুলো বানানোর equipment রপ্তানি সীমিত করে, আর তারপর থেকে কয়েকবার নিয়ম কড়া করেছে।",
          "লক্ষ্য হলো প্রথমে নিয়ন্ত্রণ করা কে সবচেয়ে শক্তিশালী model train করতে পারে। এটা একটা ভোঁতা tool: chip ছোট, মূল্যবান আর বিশাল সংখ্যায় তৈরি হয়, তাই কাগজে নিয়ম শুধু ততটাই গুরুত্বপূর্ণ, যতটা প্রয়োগ করা হয়।",
        ],
      },
      {
        short: "Recap",
        title: "Recap: model রক্ষা করা",
        body: [
          "একটা model হলো weight-এর একটা file যা মাসব্যাপী chip আর power-এর মূল্যবান। Weight গুলো গবেষক, একজন গ্রাহকের employee আর insider-দের মাধ্যমে ফাঁস হয়েছে, আর file ছাড়া একটা model copy করতে উত্তর কেটে নেওয়া যায়।",
          "Defence গুলো স্তরে আসে, SL1 থেকে SL5 পর্যন্ত: দুজন-মানুষের access, বাইরে যাওয়া data-র cap, encrypted আর যা চালায় প্রমাণ করে এমন GPU, আর জাতীয় আকারে, power আর chip।",
        ],
      },
    ],
  },
};
