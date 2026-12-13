/* Well-Kept Secrets — Bangla step text, chapters 13 (Post-Quantum)
   and 14 (Whole Systems). Merged in bn-all.js. */
export const WKS_STEPS_BN_1314 = {
  "lattices": {
    goals: [
      "একটা lattice আর তার সবচেয়ে ছোট vector কী",
      "একটা খারাপ map কীভাবে সবচেয়ে কাছের point লুকায়",
      "Learning with errors: noise-সহ equation",
      "Shor's algorithm এখানে কেন কিছুই খুঁজে পায় না",
    ],
    steps: [
      {
        short: "Shor-এর পর",
        title: "RSA-এর বদলে আসা math",
        body: [
          "Shor's algorithm RSA আর elliptic curve ভাঙে কারণ দুটোই একটা পুনরাবৃত্ত pattern লুকায় যা একটা quantum computer খুঁজে পেতে পারে (module 12)। তাদের বদলি গুলোর এমন math লাগবে যার কোনো pattern নেই।",
          "NIST-এর প্রধান post-quantum standard, key exchange-এর জন্য ML-KEM আর signature-এর জন্য ML-DSA, দুটোই August 2024-এ প্রকাশিত, lattice-এর উপর তৈরি: point-এর নিয়মিত grid। এই lesson দেখায় কেন সেগুলো কঠিন।",
        ],
      },
      {
        short: "দুটো তীর",
        title: "দুটো তীর একটা lattice বানায়",
        body: [
          "দুটো তীর বেছে নিন, b1 = (2, 1) আর b2 = (−1, 2)। তাদের ধরে পুরো ধাপে এগিয়ে বা পিছিয়ে পৌঁছানো যায় এমন প্রতিটা point lattice-এর অন্তর্গত: b1 + b2 = (1, 3), 2·b1 − b2 = (5, 0), এভাবে চলতে থাকে।",
          "ফলাফল হলো point-এর একটা অন্তহীন, নিয়মিত grid, বাগানে গাছের মতো। আসল lattice একইভাবে কাজ করে, শুধু দুটোর চেয়ে অনেক বেশি দিকে।",
        ],
      },
      {
        short: "সবচেয়ে ছোট",
        title: "প্রশ্ন এক: সবচেয়ে ছোট তীর",
        body: [
          "Origin ছাড়া কোন lattice point তার সবচেয়ে কাছে? ওই point-এর তীরটাই সবচেয়ে ছোট vector, আর সেটা খুঁজে পাওয়াই shortest vector problem।",
          "দুই dimension-এ আপনি তা দেখতে পারেন: b1 = (2, 1), দৈর্ঘ্য √5 ≈ 2.24, আর b2 ঠিক ততটাই ছোট। Lagrange আর Gauss 200 বছরেরও বেশি আগে দুই dimension-এ তা খুঁজতে জানতেন, lattice code-এ ব্যবহারের অনেক আগে।",
        ],
      },
      {
        short: "ভালো, খারাপ map",
        title: "একই বাগান, একটা খারাপ map",
        body: [
          "আলাদা তীর একই point বর্ণনা করতে পারে। (3, 4) = 2·b1 + b2 আর (5, 5) = 3·b1 + b2 ঠিক একই grid-এ পৌঁছায়, কারণ নতুন গুলো থেকে পুরনো তীর গুলো আবার তৈরি করা যায়: b1 = (5, 5) − (3, 4)।",
          "প্রায় সমকোণে ছোট তীর গুলো ভালো map। প্রায় একই দিকে নির্দেশ করা লম্বা তীর গুলো খারাপ map: প্রতিটা point এখনো সেখানে আছে, কিন্তু map লুকায় ছোট পথ গুলো কোথায়।",
        ],
      },
      {
        short: "সবচেয়ে কাছে",
        title: "প্রশ্ন দুই: সবচেয়ে কাছের point",
        body: [
          "এখন এমন একটা point নিন যা lattice-এ নেই, লক্ষ্য (1.4, 2.6)। কোন lattice point সবচেয়ে কাছে? সেটাই closest vector problem।",
          "ভালো map দিয়ে এটা সহজ। লক্ষ্যকে লিখুন 1.08·b1 + 0.76·b2 আর দুটো সংখ্যাই 1-এ গোল করুন: উত্তর b1 + b2 = (1, 3), মাত্র 0.57 দূরে। সেটাই সঠিক উত্তর।",
        ],
        changes: ["+ লক্ষ্য (1.4, 2.6)"],
      },
      {
        short: "খারাপ rounding",
        title: "খারাপ map দিয়ে, rounding ব্যর্থ হয়",
        body: [
          "খারাপ map দিয়ে একই trick চেষ্টা করুন। লক্ষ্য হলো 1.2·(3, 4) − 0.44·(5, 5); সেগুলো 1 আর 0-তে গোল করে আপনি (3, 4)-এ গিয়ে পড়েন, 2.13 দূরে। প্রায় চার গুণ বেশি দূরে, আর ভুল।",
          "ভালো map যার কাছে আছে সে সঙ্গে সঙ্গে সবচেয়ে কাছের point খুঁজে পায়। শুধু খারাপ map দেওয়া কাউকে খুঁজতে হয়। Secret থাকলে সহজ, ছাড়া কঠিন: ওই ফাঁকটাই trapdoor যার উপর lattice cryptography তৈরি।",
        ],
        changes: ["~ খারাপ map: rounding (3, 4)-এ গিয়ে পড়ে"],
      },
      {
        short: "Dimension",
        title: "2-D-তে সহজ, শততে আশাহীন",
        body: [
          "দুই dimension-এ আপনি চোখে উত্তর দেখতে পারেন। 1982 সালে Lenstra, Lenstra আর Lovász LLL প্রকাশ করেন, একটা algorithm যা যেকোনো সংখ্যার dimension-এ একটা খারাপ map-কে দ্রুত ভালোতর একটায় পরিণত করে। খারাপ দিক: এটি যে তীর গুলো খুঁজে পায় তা dimension বাড়ার সঙ্গে সঙ্গে অনেক খারাপ হয়ে ওঠে।",
          "কয়েক ডজন dimension সহজ; শত শত নয়। ML-KEM-768 তার secret 768টা সংখ্যায় লুকায়, আর ওই আকারের lattice-এর উপর প্রতিটা জানা attack-এ দুনিয়ার সব computer মিলিয়ে করতে পারবে তার চেয়ে অনেক বেশি কাজ লাগে।",
        ],
        changes: ["~ 2 dimension → 768"],
      },
      {
        short: "Equation",
        title: "একই ধারণা equation হিসেবে",
        body: [
          "Lattice cryptography সাধারণত algebra হিসেবে আসে। এখানে mod 17 ঘড়ির হিসাবে একটা secret জোড়া x আর y নিয়ে দুটো equation: 4x + 7y = 13 আর 2x + 9y = 0।",
          "স্কুলের elimination কয়েক লাইনে সেগুলো সমাধান করে। দ্বিতীয়টা দ্বিগুণ করুন, প্রথমটা বিয়োগ করুন, আর 11y = 4, তাই y = 5; তারপর x = 3। পরিষ্কার equation secret ফাঁস করে দেয়।",
        ],
      },
      {
        short: "Noise যোগ করো",
        title: "Learning with errors: একটু noise যোগ করো",
        body: [
          "এখন প্রতিটা উত্তরকে একটা ছোট random error দিয়ে নাড়া দিন: 13-এর বদলে 14, আর 0 (যা mod 17-এ −1) বদলে 16। Oded Regev এই problem-টা, learning with errors (LWE), 2005 সালে পরিচয় দেন।",
          "একই elimination চালালে বেরিয়ে আসে x = 13, y = 14, secret থেকে কোথাও নয়। Algebra ছোট error গুলো মেশায় যতক্ষণ না তারা উত্তরকে ডুবিয়ে দেয়। দুটো অজানা নিয়ে আপনি এখনো সব 289 জোড়া চেষ্টা করতে পারতেন; ML-KEM-এর secret-এ 768টা সংখ্যা আছে।",
        ],
        changes: ["+ প্রতিটা উত্তরে noise ±1"],
      },
      {
        short: "লুকানো lattice",
        title: "Noisy equation ছদ্মবেশে একটা lattice",
        body: [
          "প্রতিটা সম্ভাব্য secret-এর পরিষ্কার উত্তর গুলো একটা lattice গঠন করে। Noisy উত্তর গুলো তার ঠিক বাইরে একটা point, আর আসল secret ওই লক্ষ্যের সবচেয়ে কাছের lattice point-এ নিয়ে যায়। LWE সমাধান মানে closest vector problem সমাধান।",
          "শত শত secret সংখ্যা নিয়ে, সেটা আগের আশাহীন কেস। Regev আরও প্রমাণ করেন LWE ভাঙা অন্তত নির্দিষ্ট lattice problem গুলো সবচেয়ে খারাপ ক্ষেত্রে সমাধানের মতোই কঠিন, একটা বিরল গ্যারান্টি যা তাকে 2018 সালের Gödel Prize জিতিয়ে দেয়।",
        ],
      },
      {
        short: "কোনো period নেই",
        title: "Shor এখানে কেন কিছুই খুঁজে পায় না",
        body: [
          "Shor's algorithm জেতে একটা লুকানো period খুঁজে, RSA আর elliptic curve-এর পেছনের পুনরাবৃত্ত pattern-টা (module 12)। Lattice problem গুলোর এমন ধরনের pattern আছে মনে হয় না; সবচেয়ে কাছের মিল হলো problem-টার একটা কঠিনতর সংস্করণ যা কেউ দ্রুত সমাধান করতে পারে না, এমনকি quantum computer দিয়েও।",
          "দশক ধরে কোনো quantum algorithm আসল আকারের lattice-এর বিরুদ্ধে সাধারণ computer গুলোর চেয়ে বেশি কিছু করেনি। তাই NIST তাদের প্রথম post-quantum standard গুলোর জন্য বেছে নিয়েছে।",
        ],
        changes: ["~ quantum computer: খোঁজার মতো কোনো period নেই"],
      },
      {
        short: "প্রমাণ হয়নি",
        title: "ভালোভাবে পরীক্ষিত, প্রমাণিত নয়",
        body: [
          "কেউ প্রমাণ করেনি lattice problem গুলো কঠিন, যেমন কেউ factoring কঠিন প্রমাণ করেনি। আস্থা আসে দশক ধরে ব্যর্থ attack থেকে, আর bold দাবি যাচাই করা দরকার: April 2024-এ LWE-এর উপর একটা দাবি করা quantum attack নয় দিন পরে প্রত্যাহার হয়, পর্যালোচকরা একটা bug খুঁজে পাওয়ার পর।",
          "30 November 2026-এ AI কোম্পানি Anthropic ML-KEM-এর মতো structured lattice-এর বিরুদ্ধে ভালোভাবে scale হয় এমন একটা quantum algorithm বর্ণনা করে তাত্ত্বিক paper প্রকাশ করে। স্বাধীন পর্যালোচকরা তার আকারকে “galactic” বলে, যেকোনো সম্ভাব্য machine-এর অনেক বাইরে, আর switch চালিয়ে যেতে, সবচেয়ে শক্তিশালী setting আর hybrid ব্যবহার করে পরামর্শ দেয়।",
        ],
      },
      {
        short: "Recap",
        title: "Recap: lattice",
        body: [
          "একটা lattice হলো কয়েকটা তীরের প্রতিটা পূর্ণ-সংখ্যা মিশ্রণ। তার সবচেয়ে ছোট তীর খোঁজা বা একটা লক্ষ্যের সবচেয়ে কাছের point ভালো map দিয়ে 2-D-তে সহজ আর খারাপ map দিয়ে শত শত dimension-এ আশাহীন।",
          "Learning with errors noisy equation-এ একটা secret লুকায়, যা একই কঠিন problem। Shor's algorithm কাজে লাগানোর মতো কোনো period খুঁজে পায় না, তাই lattice গুলো নতুন standard বহন করে: ভালোভাবে পরীক্ষিত, কখনো প্রমাণিত নয়।",
        ],
      },
    ],
  },
  "ml-kem": {
    goals: [
      "একটা key encapsulation mechanism কী",
      "Mod 17-এ এক bit lock আর unlock করো",
      "Noise কেন গোল হয়ে যায়",
      "আসল ML-KEM কী যোগ করে",
    ],
    steps: [
      {
        short: "Lock box",
        title: "Lock box হিসেবে key exchange",
        body: [
          "Module 03-এ, Diffie–Hellman দুই পক্ষকে একটা secret অর্ধেক মেশাতে আর একই ফলাফলে পৌঁছাতে দেয়। ML-KEM, NIST-এর post-quantum key exchange, বদলে একটা lock box-এর মতো কাজ করে: এটা একটা key encapsulation mechanism, বা KEM।",
          "Alice একটা খোলা padlock প্রকাশ করে, তার public key। Bob একটা বাক্সে একটা random secret রাখে, তার উপর তার padlock আটকে দেয় আর ফেরত পাঠায়। শুধু Alice-এর কাছে এটা খোলার key আছে, আর এখন দুটোই secret ভাগ করে।",
        ],
      },
      {
        short: "Public key",
        title: "Alice-এর public key, mod 17",
        body: [
          "সবকিছু mod 17-এর একক সংখ্যায় সংকুচিত করুন। Alice একটা ছোট secret s = 2 আর একটা ছোট error e = 1 বেছে নেয়। সবাই একই public random সংখ্যা ব্যবহার করে, a = 6।",
          "সে t = a·s + e = 6·2 + 1 = 13 প্রকাশ করে। তার public key হলো জোড়া (6, 13)। সেখান থেকে s ফিরে পাওয়া ঠিক শেষ lesson-এর noisy-equation problem।",
        ],
        changes: ["+ public key (6, 13)"],
      },
      {
        short: "এক bit lock করো",
        title: "Bob এক bit lock করে",
        body: [
          "Bob bit 1 পাঠাতে চায়। সে নিজের ছোট সংখ্যা r = 1, e1 = 1 আর e2 = −1 বেছে নেয়, আর হিসাব করে u = a·r + e1 = 6 + 1 = 7।",
          "তারপর v = t·r + e2 + 9 = 13 − 1 + 9 = 21, যা mod 17-এ 4। 9, যা 17-এর প্রায় অর্ধেক, bit বহন করে: একটা 1 পাঠানো হয় “ঘড়ির অর্ধেক পথে”। Bob (u, v) = (7, 4) পাঠায়।",
        ],
        changes: ["+ ciphertext (7, 4)"],
      },
      {
        short: "Unlock",
        title: "Alice গোল করে খোলে",
        body: [
          "Alice তার secret ব্যবহার করে: v − s·u = 4 − 2·7 = −10, যা mod 17-এ 7।",
          "ঘড়িতে, 7, 0-এর চেয়ে 9-এর (অর্ধেক পথ) কাছে বসে আছে, তাই সে একটা 1 পড়ে। Bob-এর bit পৌঁছে গেছে, আর তার r জানার দরকার হয়নি।",
        ],
        changes: ["~ 7 অর্ধেক পথের কাছে: bit 1"],
      },
      {
        short: "Noise",
        title: "Noise কেন গুরুত্বপূর্ণ নয়",
        body: [
          "বের করে লিখলে বেশির ভাগ পদ বাতিল হয়ে যায়। Alice যা হিসাব করে তা হলো bit-এর 9 প্লাস ছোট error গুলোর একটা অবশিষ্ট, e·r + e2 − s·e1 = 1 − 1 − 2 = −2। তাই সে 9-এর বদলে 7 পেয়েছে।",
          "একটা ছোট অবশিষ্ট শুধু মানটা নাড়া দেয়, আর 0 বা 9-এর কাছেরটাতে গোল করলে তা ফেলে দেওয়া হয়। Bob 0 পাঠালে, Alice 15 পেত, যা −2: 0-এর কাছে, তাই সে 0 পড়ে।",
        ],
      },
      {
        short: "Eve",
        title: "Eve-এর কী লাগবে",
        body: [
          "Eve দেখে a = 6, t = 13, u = 7 আর v = 4। মুখোশ সরাতে তার s লাগবে, আর t = 6s + e একটা noisy equation: learning with errors।",
          "এই খেলনায় সে মুহূর্তে s-এর সব 17টা মান চেষ্টা করতে পারত। আসল ML-KEM-768 768টা সংখ্যার একটা secret লুকায়, আর lattice lesson দেখিয়েছে কোনো জানা পদ্ধতি, সাধারণ বা quantum, তা খুঁড়ে বের করতে পারে না কেন।",
        ],
      },
      {
        short: "আসল আকার",
        title: "এক bit থেকে 256",
        body: [
          "আসল ML-KEM 17-এর বদলে mod q = 3,329 গোনে, আর প্রতিটা সংখ্যা 256টা coefficient-ওয়ালা একটা polynomial হয়ে ওঠে। তাই একটা ciphertext একসঙ্গে 256 bit বহন করে, পুরো একটা 32-byte secret।",
          "ML-KEM-768 এগুলো একটা 3 × 3 grid-এ সাজায়, module learning with errors-এর “module”, যা secret-কে তার 768টা সংখ্যা দেয়। তার ঘড়ির অর্ধেক পথ 1,665।",
        ],
        changes: ["~ mod 17 → mod 3,329"],
      },
      {
        short: "KEM যাচাই",
        title: "এটাকে একটা KEM-এ পরিণত করা",
        body: [
          "Bob কোনো message বেছে নেয় না। সে 32টা random byte ঘোরায়, সেগুলো encrypt করে, আর ভাগ করা key হলো ওই byte আর Alice-এর public key-এর একটা hash, তাই দুই পক্ষই একই 32-byte key নিয়ে শেষ হয়।",
          "Alice যা decrypt করেছে আবার encrypt করে আর প্রাপ্ত ciphertext-এর সঙ্গে মিলছে কি না যাচাই করে। না মিললে, সে নীরবে random-দেখানো একটা key ফেরত দেয়, যাতে একটা বদলানো ciphertext attacker-কে কিছুই শেখায় না। এটাই Fujisaki–Okamoto transform।",
        ],
        changes: ["+ আবার encrypt করে তুলনা করো"],
      },
      {
        short: "আকার",
        title: "দাম byte-এ দেওয়া হয়",
        body: [
          "Alice-এর ML-KEM-768 public key 1,184 byte আর Bob-এর ciphertext 1,088, X25519-এর প্রতিটা 32 byte-এর বিপরীতে। ভাগ করা secret এখনো 32 byte।",
          "পাটিগণিত নিজে দ্রুত, তাই খরচ wire-এ byte হিসেবে দেখা দেয়। TLS lesson দেখায় ওই বাড়তি kilobyte গুলো কিছু পুরনো network equipment-এর সঙ্গে কী করেছিল।",
        ],
      },
      {
        short: "Standard",
        title: "ছয় বছরের public attack",
        body: [
          "ML-KEM শুরু হয়েছিল CRYSTALS-Kyber হিসেবে, NIST 2016 সালে চালু করা খোলা প্রতিযোগিতায় 69টা পুরো entry-র একটা। Cryptographer-রা বছর কাটান সেগুলো attack করতে, আর কিছু পড়ে যায়: 2022 সালে Rainbow একটা laptop-এ একটা সপ্তাহান্তে ভাঙা হয়, আর SIKE একটা single processor core-এ প্রায় এক ঘণ্টায়।",
          "NIST July 2022-এ Kyber বেছে নেয় আর 13 August 2024-এ FIPS 203, ML-KEM হিসেবে প্রকাশ করে। এটা তিনটা আকারে আসে, 512, 768 আর 1024; browser আর OpenSSH ML-KEM-768 ব্যবহার করে।",
        ],
      },
      {
        short: "সতর্কতা",
        title: "বিরল ব্যর্থতা আর ফাঁস করা code",
        body: [
          "খুব বিরলভাবে অবশিষ্ট noise এত বড় হয় যে ভুল পথে গোল হয়ে যায়, আর দুই পক্ষ আলাদা key নিয়ে শেষ হয়। ML-KEM-768-এর সংখ্যা সেটাকে প্রায় 2¹⁶⁵-এ 1 সম্ভাবনা করে, কখনো লক্ষ্য করার জন্য অনেক বিরল।",
          "Code হলো বড় ঝুঁকি। Late 2023-এ গবেষকরা KyberSlash খুঁজে পান: reference code সহ কয়েকটা library secret সংখ্যা এমনভাবে ভাগ করত যার timing বদলাত, তাই অনেক decryption-এর timing মেপে key পুনরুদ্ধার করা যায়। June 2026-এ আরেকটা library পাওয়া যায় re-encryption ধাপে প্রতিটা ciphertext-এর শুধু অংশ যাচাই করতে, যা বানানো ciphertext গুলোকে key পুনর্গঠন করতে দেয়।",
        ],
      },
      {
        short: "Recap",
        title: "Recap: ML-KEM",
        body: [
          "ML-KEM একটা lock box: Alice একটা noisy lattice public key প্রকাশ করে, Bob তাতে একটা random secret lock করে, আর শুধু Alice-এর ছোট secret মুখোশ সরায়। গোল করা অবশিষ্ট noise ফেলে দেয়।",
          "আসল ML-KEM-768 mod 3,329-এ 768টা সংখ্যা আর একটা re-encryption যাচাই দিয়ে এটা করে, প্রতিটা পথে প্রায় এক kilobyte খরচে।",
        ],
      },
    ],
  },
  "pq-tls": {
    goals: [
      "Record করা handshake কেন দুর্বল জায়গা",
      "Hybrid double padlock কীভাবে কাজ করে",
      "বড় hello কী ভেঙেছিল",
      "আপনার নিজের connection কীভাবে যাচাই করবেন",
    ],
    steps: [
      {
        short: "আজ",
        title: "আজকের handshake",
        body: [
          "আপনার browser যখন একটা HTTPS connection খোলে, তার প্রথম message, ClientHello, একটা key share বহন করে: একটা X25519 public key, মাত্র 32 byte (module 04)। Server নিজের share দিয়ে উত্তর দেয়।",
          "দুই পক্ষ share গুলো মিলিয়ে একই secret বানায়, আর সেটাই session key হয়ে ওঠে যা বাকি সবকিছু encrypt করে। Wire-এ থাকা Eve দুটো share-ই দেখে কিন্তু সেগুলো মেলাতে পারে না।",
        ],
      },
      {
        short: "Harvested",
        title: "Shor-এর অপেক্ষায় একটা recording",
        body: [
          "Eve আজ share গুলো মেলাতে পারে না, তাই সে পুরো connection record করে (module 12-এর lesson 8)। দুটো public share-ই তার copy-তে আছে।",
          "যথেষ্ট বড় একটা quantum computer থাকলে, Shor's algorithm যেকোনো public share-কে তার private key-তে ফিরিয়ে আনে, আর সেখান থেকে session key আর কথোপকথনের প্রতিটা byte। Handshake-টাই একটা দুর্বল জায়গা; AES নিজে টিকে থাকে।",
        ],
      },
      {
        short: "ML-KEM",
        title: "ML-KEM handshake-এ খাপ খায়",
        body: [
          "ML-KEM (আগের lesson) একই দুটো message-এ ঢোকে। Browser তার ClientHello-তে একটা ML-KEM-768 public key, 1,184 byte, বসায়।",
          "Server তাতে একটা নতুন secret lock করে আর 1,088-byte ciphertext তার ServerHello-তে ফেরত পাঠায়। Browser সেটা খোলে, আর দুটোতেই থাকে একটা 32-byte secret যা কোনো quantum computer পুনরুদ্ধার করতে জানে না। এখনো এক round trip।",
        ],
        changes: ["+ hello-তে ML-KEM-768"],
      },
      {
        short: "একা নয়",
        title: "ML-KEM একা কেন নয়?",
        body: [
          "Elliptic curve গুলো দশক ধরে attack টিকে গেছে; ML-KEM 2024 সালে standard করা হয়। নতুন scheme মাঝে মাঝে পড়ে যায়: SIKE NIST-এর fourth round-এ পৌঁছায়, তারপর 2022 সালে একটা single processor core-এ প্রায় এক ঘণ্টায় ভাঙা হয়।",
          "X25519-কে ML-KEM দিয়ে বদলানো মানে সবকিছু নতুনের উপর বাজি ধরা, তার math আর তার code-এর উপর। কেউ আজকের নিরাপত্তাকে আগামীকালের জন্য বদলাতে চায়নি।",
        ],
      },
      {
        short: "Hybrid",
        title: "Double padlock",
        body: [
          "তাই browser দুটোই পাঠায়: একটা key share-এ একটা ML-KEM-768 public key আর একটা X25519 share পাশাপাশি। Server একটা ML-KEM ciphertext আর নিজের X25519 share দিয়ে উত্তর দেয়।",
          "দুটো ফলাফলের secret যোগ করা হয় আর TLS-এর key schedule-এ একসঙ্গে খাওয়ানো হয়। Session পড়তে Eve-কে দুটোই ভাঙতে হয়: X25519-এ একটা quantum computer লাগে, ML-KEM-এ একটা নতুন mathematical ভাঙন। যেকোনো একটা একা তাকে কিছুই দেয় না।",
        ],
        changes: ["~ key share: ML-KEM + X25519"],
      },
      {
        short: "নাম",
        title: "নাম, ভেঙে পড়া",
        body: [
          "X25519MLKEM768 তৈরি যেমন পড়ে: X25519, module 03-এর elliptic curve, প্লাস ML-KEM-768, তিনটা আকারের মাঝেরটা, প্রায় AES-192-এর শক্তির লক্ষ্যে।",
          "Handshake-এ এটা শুধু একটা সংখ্যা, 0x11EC, browser যে তালিকা অফার করে তাতে; IETF এটাকে একটা standard, RFC 10024 হিসেবে August 2026-এ প্রকাশ করে। Chrome প্রথমে একটা Kyber-ভিত্তিক draft পাঠায়, আর Google-এর সবচেয়ে প্রথম পরীক্ষা, New Hope নামের একটা algorithm দিয়ে, 2016 সালেই চলে।",
        ],
      },
      {
        short: "বড় hello",
        title: "অনেক বড় একটা hello",
        body: [
          "Key share 32 byte থেকে 1,216-এ বাড়ে, আর server-এর 32 থেকে 1,120-এ। সেটা ClientHello-কে একটা সাধারণ network packet-এর আকার পেরিয়ে ঠেলে দেয়, তাই এখন এটা দুটোতে আসে।",
          "বেশির ভাগ connection-এর জন্য খরচ ছোট, প্রতিটা পথে প্রায় এক kilobyte বেশি। কিন্তু এটা একটা জিনিস বদলে দেয় যা কিছু পুরনো equipment নীরবে ধরে নিয়েছিল: একটা hello সবসময় এক packet-এ খাপ খায়।",
        ],
        changes: ["~ key share: 32 → 1,216 byte"],
      },
      {
        short: "Middlebox",
        title: "পুরনো middlebox আটকে যায়",
        body: [
          "কিছু firewall আর server ClientHello একবার পড়ত আর ধরে নিত তাদের কাছে সবটা আছে। Chrome-এর 2024 সালের rollout কয়েকটা firewall আর proxy product-এ এই পুরনো bug প্রকাশ করে, আর তাদের মধ্য দিয়ে connection গুলো ব্যর্থ হয়, website-এর কোনো দোষ ছাড়াই।",
          "TLS কখনো এক-packet hello-র প্রতিশ্রুতি দেয়নি। Engineer-রা ত্রুটিপূর্ণ product গুলো tldr.fail-এ তালিকাভুক্ত করেন যাতে vendor-রা ঠিক করতে পারে, আর Chrome কোম্পানি গুলোকে hybrid বন্ধ করার একটা অস্থায়ী switch দেয়, তারপর spring 2026-এ সরিয়ে দেয়।",
        ],
        changes: ["! firewall শুধু একটা packet পড়ে"],
      },
      {
        short: "ইতিমধ্যে চালু",
        title: "ইতিমধ্যে default হিসেবে চালু",
        body: [
          "Chrome April 2024-এ hybrid default হিসেবে চালু করে আর November-এ চূড়ান্ত X25519MLKEM768-এ সরে যায়। Firefox আর Apple-এর system অনুসরণ করে, আর server গুলো ব্যবহৃত building block গুলোও: 2025 সালে OpenSSL 3.5 আর Go 1.24, September 2026-এ Java। Windows mid-2026-এ এটা পায়, কিন্তু administrator চালু না করা পর্যন্ত বন্ধ থাকে।",
          "Cloudflare দেখেছিল তার network-এ post-quantum browser traffic 2024-এর শুরুতে 3%-এর নিচে থেকে October 2025 নাগাদ অর্ধেকের বেশি আর September 2026 নাগাদ প্রায় 70%-এ ওঠে।",
        ],
      },
      {
        short: "শেষ হয়নি",
        title: "এখনো শেষ হয়নি",
        body: [
          "Browser গুলো বেশির ভাগ শেষ; website-এর পেছনের server গুলো পিছিয়ে আছে। September 2026 নাগাদ Cloudflare-এর পেছনে origin server গুলোর শুধু প্রায় 12% hybrid বলতে পারত, আর internal system, VPN আর device আরও পিছিয়ে আছে।",
          "কোন server-এ পৌঁছালেন প্রমাণ করা certificate এখনো RSA বা elliptic curve দিয়ে signed। সেটা harvesting থেকে নিরাপদ, কারণ একটা forgery-তে attack-এর মুহূর্তে quantum computer লাগবে, কিন্তু সেটাকেও বদলাতে হবে: পরের lesson।",
        ],
      },
      {
        short: "যাচাই",
        title: "নিজে যাচাই করুন",
        body: [
          "Chrome-এ, Developer Tools খুলুন, Privacy and security panel-এ যান আর connection দেখুন: বেশির ভাগ বড় site-এ এটা X25519MLKEM768-এর নাম বলে। Firefox-এ, Network panel খুলুন, একটা request বেছে নিন আর Security-র নিচে mlkem768x25519 দেখুন।",
          "বা Cloudflare-এর test page, pq.cloudflareresearch.com ভিজিট করুন, যা বলে আপনার connection post-quantum secure কি না।",
        ],
      },
      {
        short: "Recap",
        title: "Recap: post-quantum TLS",
        body: [
          "Record করা HTTPS handshake গুলোই অংশ যা ভবিষ্যতের একটা quantum computer খুলতে পারত। X25519MLKEM768 classic share-এর পাশে একটা ML-KEM key পাঠায়, তাই Eve-কে দুটোই ভাঙতে হয়, আর এই session গুলোর তার archive sealed-ই থাকে।",
          "বড় hello কিছু পুরনো middlebox ভেঙেছিল, যা ঠিক করা হয়। বেশির ভাগ browser traffic এখন সুরক্ষিত; server আর certificate পরের।",
        ],
      },
    ],
  },
  "pq-signatures": {
    goals: [
      "একজন quantum forger কী করতে পারত",
      "তিনটা নতুন signature standard",
      "Handshake কেন ফুলে ওঠে",
      "কোন signing key প্রথমে সরে",
    ],
    steps: [
      {
        short: "Signature",
        title: "Padlock-এর অন্য অর্ধেক",
        body: [
          "Key exchange একটা connection গোপন রাখে; signature প্রমাণ করে অন্য প্রান্তে কে আছে (module 03)। আপনি যখন একটা website ভিজিট করেন, একটা root certificate authority একটা intermediate sign করেছে, intermediate site-এর certificate sign করেছে, আর server handshake sign করে।",
          "এগুলোর প্রায় সবই RSA বা elliptic curve (ECDSA) ব্যবহার করে, যা ছোট আর দ্রুত: একটা ECDSA signature প্রায় 64 byte, আর একটা সাধারণ site-এর পুরো certificate chain প্রায় 3 KB।",
        ],
      },
      {
        short: "Forgery",
        title: "একজন quantum forger কী করতে পারত",
        body: [
          "Shor's algorithm একটা public key-কে তার private key-তে পরিণত করে। কার্যকর quantum computer থাকলে, Mallory যেকোনো website-এর জন্য একটা certificate, বা একটা software update sign করতে পারত যা আপনার computer বিশ্বাস করে install করবে।",
          "Secrecy-এর মতো নয়, harvest করার কিছু নেই: একটা forgery শুধু কাজ করে যতক্ষণ Mallory-র কাছে machine আছে। Signature গুলো key exchange-এর একটু পরে বদলাতে পারে, কিন্তু অনেক পরে নয়।",
        ],
        changes: ["+ Mallory, Q-day-তে"],
      },
      {
        short: "ML-DSA",
        title: "ML-DSA: lattice signature",
        body: [
          "NIST-এর প্রধান বদলি হলো ML-DSA, August 2024-এ FIPS 204 হিসেবে প্রকাশিত আর ML-KEM-এর একই ধরনের lattice math-এর উপর তৈরি (এটা CRYSTALS-Dilithium হিসেবে শুরু হয়েছিল)।",
          "এটা দ্রুত, কিন্তু বড়। সবচেয়ে ছোট সংস্করণ, ML-DSA-44, এর 1,312-byte public key আর 2,420-byte signature আছে, একটা ECDSA signature-এর প্রায় 40 গুণ।",
        ],
        changes: ["~ ECDSA → ML-DSA-44"],
      },
      {
        short: "SLH-DSA",
        title: "SLH-DSA: শুধু hash",
        body: [
          "Lattice কখনো ব্যর্থ হলে, FIPS 205 SLH-DSA অফার করে (আগে SPHINCS+)। এর নিরাপত্তা শুধু hash function-এর উপর দাঁড়িয়ে, cryptography-র সেরা বোঝা tool, যা Grover প্রায় ছোঁয়ই না।",
          "মূল্য হলো আকার আর গতি: একটা ক্ষুদ্র 32-byte public key, কিন্তু ছোট সংস্করণে 7,856 byte আর দ্রুতটায় 17,000-এর বেশি signature, আর signing ধীর। এটা কদাচিৎ sign করা হয় আর বছর যাচাই করা হয় এমন জিনিসের জন্য উপযুক্ত।",
        ],
      },
      {
        short: "FN-DSA, LMS",
        title: "সংকোচিতটা, আর সতর্ক গুলো",
        body: [
          "Falcon, FN-DSA হতে যাওয়া, সবচেয়ে সংকোচিত: 666-byte signature আর 897-byte key। কিন্তু এটা সূক্ষ্ম floating-point math-এর উপর নির্ভর করে যা নিরাপদে implement করা কঠিন; December 2026 নাগাদ তার standard, FIPS 206-এর কোনো draft-ই আসেনি, আর NIST এটাকে সরলীকরণের প্রস্তাব করেছে।",
          "Firmware-এর জন্য, stateful hash signature (LMS আর XMSS, NIST দ্বারা 2020 সালে standard করা) এখনই তৈরি। সেগুলো ছোট আর রক্ষণশীল, একটা কঠোর নিয়ম সহ: প্রতিটা one-time key কখনো দুবার ব্যবহার করা যাবে না, তাই signer-কে যত্নে গুনতে হয়।",
        ],
      },
      {
        short: "Balloon",
        title: "Handshake ফুলে ওঠে",
        body: [
          "প্রথম ভিজিটে ছয়টা signature আর দুটো public key থাকে: chain, handshake, আর public log গুলো থেকে দুটো যা প্রতিটা certificate-এর জন্য সাক্ষ্য দেয়। আজ compressed median chain প্রায় 3.2 KB।",
          "প্রতিটা ML-DSA-44 দিয়ে বদলালে Cloudflare হিসাব করে এতে প্রায় 17 KB যোগ হয়। মোটামুটি 10 KB পেরোলে, server-কে আরও পাঠানোর আগে browser-এর উত্তর অপেক্ষা করতে হয়, পুরো একটা round trip যোগ করে; Cloudflare 60%-এর বেশি slowdown মাপে।",
        ],
        changes: ["~ certificate: ~3 KB → ~20 KB"],
      },
      {
        short: "Merkle cert",
        title: "Certificate আবার ভাবা",
        body: [
          "Signature গুলো ছোট করার বদলে, engineer-রা কতগুলো ভ্রমণ করে তা কাটছেন। Merkle Tree Certificate-এ, একটা certificate authority একবারে পুরো এক ঝাঁক certificate sign করে, একটা hash tree হিসেবে, আর browser আগে থেকে signed tree top গুলো তুলে আনে।",
          "একটা server তখন একটা key, একটা signature আর 1 KB-এর নিচে একটা proof পাঠায়। Chrome আর Cloudflare 2026 সালে কোটিটির connections-এ এটা পরীক্ষা করে, আর Chrome বলেছিল এটা 2027 সালে এই certificate গুলোর জন্য বিশ্বাসযোগ্য authority-দের একটা আলাদা, quantum-resistant তালিকা খুলবে।",
        ],
        changes: ["+ প্রতি batch-এ একটা signature"],
      },
      {
        short: "ঘড়ি",
        title: "Signature কেন অপেক্ষা করতে পারে না",
        body: [
          "Web certificate সর্বোচ্চ প্রায় এক বছর টিকে, তাই browser প্রস্তুত হলে এক গো-তে সেগুলো বদলাতে পারে। কঠিন অংশ অন্যত্র: root certificate, আর software update যাচাই করা key গুলো, দশক বা তার বেশি বিশ্বাস করা হয়।",
          "একটা quantum computer-ওয়ালা forger ঠিক সেগুলোকেই লক্ষ্য করত: একটা পুরনো firmware key দিয়ে sign করা একটা ভুয়া update একসঙ্গে লক্ষ লক্ষ device দখল করতে পারত।",
        ],
      },
      {
        short: "প্রথম সরে",
        title: "দীর্ঘস্থায়ী key প্রথমে সরে",
        body: [
          "কিছু key hardware-এ বেক করা আর দশক বা তার বেশি বিশ্বাস করা হয়: একটা computer তার software load করার আগে যাচাই করা key, 10 বছরের passport-এর পেছনের key গুলো, কখনো বদলানো হয় না এমন factory machine-এর key। NSA চেয়েছিল firmware signing 2025 থেকে quantum-safe algorithm পছন্দ করুক আর 2030 নাগাদ শুধু সেগুলোই ব্যবহার করুক।",
          "UK-এর NCSC দীর্ঘস্থায়ী hardware root of trust সরানোর পরিকল্পনা করে, আর NIST vendor-দের সঙ্গে সঙ্গে শুরু করতে বলে কারণ hardware design আর বানাতে বছর লাগে। আজ RSA-only root দিয়ে বানানো একটা device 2040 সালেও চলতে পারে।",
        ],
      },
      {
        short: "Recap",
        title: "Recap: post-quantum signature",
        body: [
          "একটা quantum computer Mallory-কে certificate আর update জাল করতে দিত, যদিও শুধু যতক্ষণ তার কাছে এটা আছে। ML-DSA, SLH-DSA আর, শীঘ্রই, FN-DSA — RSA আর ECDSA বদলায়, অনেক গুণ আকারে।",
          "Web-এ বদলানোর আগে স্লিমার একটা certificate design লাগবে; firmware আর অন্য দীর্ঘস্থায়ী key গুলোকে প্রথমে সরতে হবে।",
        ],
      },
    ],
  },
  "pq-messaging": {
    goals: [
      "Chat app আর SSH কেন প্রথমে সরতে পারল",
      "Signal কীভাবে নতুন আর চলমান chat রক্ষা করে",
      "OpenSSH-এর default, 2022 থেকে 2025",
      "আর কী পেছনে থেকে গেছে",
    ],
    steps: [
      {
        short: "দুই প্রান্ত",
        title: "দুই প্রান্তের মালিকানা ওয়ালা app",
        body: [
          "Web বদলানো মানে লক্ষ লক্ষ website রাজি করানো। একটা chat app আলাদা: একই কোম্পানি দুই ফোনেই software পাঠায়, তাই একটা update প্রতিটা কথোপকথন কীভাবে encrypt হয় বদলাতে পারে।",
          "Chat গুলো-ও ঠিক Eve যা harvest করতে চায়: private, ব্যক্তিগত, আর দশ বছরেও সংবেদনশীল। তাই messaging প্রথমে সরে।",
        ],
      },
      {
        short: "PQXDH",
        title: "Signal-এর PQXDH, 2023",
        body: [
          "Signal প্রতিটা কথোপকথন শুরু করে elliptic-curve Diffie–Hellman দিয়ে তৈরি একটা key agreement দিয়ে। 19 September 2023-এ এটা PQXDH ঘোষণা করে, যা ওই প্রথম বিনিময়ে একটা Kyber key encapsulation যোগ করে, যে scheme ML-KEM হয়েছে।",
          "নতুন chat-এর key দুটোর উপর নির্ভর করে, তাই কীভাবে শুরু হয়েছিল তার একটা recording শুধু elliptic curve ভেঙে খোলা যায় না।",
        ],
        changes: ["+ প্রথম exchange-এ Kyber"],
      },
      {
        short: "Ratchet ফাঁক",
        title: "Key গুলো বদলাতে থাকে",
        body: [
          "Signal পুরো একটা কথোপকথনের জন্য একটা key রাখে না। এর Double Ratchet উত্তর আসা-যাওয়ার সঙ্গে key গুলোতে একটা নতুন elliptic-curve exchange মেশায়, তাই একটা ফোন থেকে চুরি হওয়া key শীঘ্রই কাজ করা বন্ধ করে দেয়: কথোপকথন সেরে ওঠে।",
          "2023-এর পর ওই নতুন exchange গুলো এখনো শুধু elliptic-curve ছিল। একটা chat-এর শুরু quantum-safe ছিল, কিন্তু সেরে ওঠাটা ছিল না; Signal নিজেই বলেছিল একটা quantum computer-ওয়ালা attacker-এর বিরুদ্ধে আরও upgrade লাগবে।",
        ],
      },
      {
        short: "Triple ratchet",
        title: "একটা post-quantum ratchet, 2025",
        body: [
          "2 October 2025-এ Signal SPQR যোগ করে, Sparse Post-Quantum Ratchet, যা elliptic-curve গুলোর পাশাপাশি key গুলোতে নতুন ML-KEM-768 secret খাওয়ায়। Signal ফলাফলকে বলে Triple Ratchet, আর এটা ব্যবহারকারীদের কোনো কাজ ছাড়াই rollout হয়।",
          "একটা ML-KEM key এক kilobyte-এর বেশি, প্রতিটা ছোট message-এ যোগ করার জন্য খুব বেশি, তাই SPQR প্রতিটাকে কয়েকটা message জুড়ে ছোট টুকরোতে পাঠায়।",
        ],
        changes: ["+ ratchet-এ ML-KEM"],
      },
      {
        short: "iMessage",
        title: "iMessage PQ3, 2024",
        body: [
          "Apple 21 February 2024-এ iMessage-এর জন্য PQ3 ঘোষণা করে আর 5 March-এ iOS 17.4 দিয়ে পাঠায়। এটা একটা কথোপকথন শুরু হলে একটা Kyber key যোগ করে আর প্রায় প্রতি 50টা message-এ, আর অন্তত সপ্তাহে একবার, exchange পুনরাবৃত্ত করে, যাতে quantum attacker-এর বিরুদ্ধেও key গুলো সেরে উঠতে থাকে।",
          "Apple একে “Level 3” নিরাপত্তা বলে, Apple নিজে টানা একটা scale-এ।",
        ],
      },
      {
        short: "এখনো নয়",
        title: "প্রতিটা app এখনো ধরে ওঠেনি",
        body: [
          "December 2026 অনুযায়ী, WhatsApp আর RCS, Google Messages-এর পেছনের system, Electronic Frontier Foundation অনুযায়ী এখনো post-quantum নয়; Meta বলেছে WhatsApp-এর upgrade চলছে।",
          "অন্যত্র settings-এর উপর নির্ভর করে। Zoom May 2024 থেকে post-quantum end-to-end encryption অফার করেছে, কিন্তু শুধু end-to-end encryption চালু করলে, আর Mullvad VPN January 2025-এ desktop-এ এটাকে default করে।",
        ],
      },
      {
        short: "SSH",
        title: "SSH: administrator-এর দরজা",
        body: [
          "SSH হলো যেভাবে administrator-রা server-এ login করে আর remotely command চালায়। একটা record করা SSH session password, database dump আর অন্য machine-এর key ধরে রাখতে পারে।",
          "একটা chat app-এর মতোই, SSH দুই প্রান্তে দ্রুত upgrade করতে পারে এমন মানুষের নিয়ন্ত্রণে: admin-এর laptop আর server। OpenSSH, সবচেয়ে ব্যাপক ব্যবহৃত SSH software, তাড়াতাড়ি সরে।",
        ],
        changes: ["~ chat থেকে SSH-এ"],
      },
      {
        short: "OpenSSH 9.0",
        title: "OpenSSH 9.0: 2022 সালে একটা hybrid",
        body: [
          "OpenSSH 9.0, April 2022-এ প্রকাশিত, একটা hybrid key exchange-কে তার default করে: sntrup761x25519, যা X25519-এর সঙ্গে Streamlined NTRU Prime জোড়া বাঁধে, আরেকটা lattice-ভিত্তিক scheme।",
          "NIST ML-KEM প্রকাশের দুই বছরেরও বেশি আগে সেটা ছিল। OpenSSH developer-রা বিচার করেছিলেন harvesting-এর ঝুঁকি ইতিমধ্যে বদল Justify করে।",
        ],
        changes: ["~ default: sntrup761 + X25519"],
      },
      {
        short: "OpenSSH 10",
        title: "OpenSSH 10: default ML-KEM",
        body: [
          "ML-KEM standard হয়ে গেলে, OpenSSH 9.9 (September 2024) mlkem768x25519 যোগ করে, browser গুলো ব্যবহৃত একই জোড়া। OpenSSH 10.0, April 2025-এ, এটাকে default করে।",
          "দুই পক্ষই তাদের পদ্ধতির তালিকা অফার করে আর তারা ভাগ করে সেরাটা বেছে নেয়, তাই একটা upgraded laptop আর server কেউ setting না বদলিয়েই বদলে যায়।",
        ],
        changes: ["~ default: ML-KEM-768 + X25519"],
      },
      {
        short: "সতর্কতা",
        title: "এখন বলে যখন নিরাপদ নয়",
        body: [
          "OpenSSH 10.1, 6 October 2025-এ প্রকাশিত, “WARNING: connection is not using a post-quantum key exchange algorithm” ছাপে যখন একটা server এর চেয়ে ভালো করতে পারে না, যাতে administrator-রা পুরনো machine লক্ষ্য করে।",
          "যেকোনো connection নিজে যাচাই করতে পারেন: -v দিয়ে ssh চালান আর key exchange-এর নাম দেওয়া লাইনটা দেখুন। mlkem768x25519 বা sntrup761x25519 মানে session quantum-safe।",
        ],
      },
      {
        short: "পেছনে থেকে",
        title: "শুধু সবচেয়ে পুরনো প্রান্তের মতোই নতুন",
        body: [
          "একটা hybrid শুধু তখনই ঘটে যখন দুই প্রান্তই এটা সমর্থন করে। Router, storage box আর industrial device গুলো প্রায়ই বছর পুরনো SSH software চালায় আর কদাচিৎ update হয়; সেগুলোর সঙ্গে connection গুলো নীরবে classic পদ্ধতি ব্যবহার করে।",
          "আর web-এর মতোই, identity প্রমাণ করা key গুলো, SSH host আর user key, প্রায় সবই এখনো classic signature। OpenSSH 10.6 October 2026-এ একটা hybrid post-quantum signature, ML-DSA-44 আর Ed25519 যোগ করে; key গুলো বদলাতে বছর লাগবে।",
        ],
      },
      {
        short: "Recap",
        title: "Recap: post-quantum chat আর SSH",
        body: [
          "দুই প্রান্ত নিয়ন্ত্রণ করা software প্রথমে সরে। Signal 2023 সালে নতুন chat-এ Kyber যোগ করে আর 2025 সালে তার ratchet-এ; iMessage 2024 সালে অনুসরণ করে; OpenSSH 2022 সালে একটা lattice hybrid default করে আর 2025 সালে ML-KEM।",
          "যা বাকি আছে তা হলো লম্বা লেজ: কখনো update না হওয়া পুরনো device, আর কে কে প্রমাণ করা signature key গুলো।",
        ],
      },
    ],
  },
  "pq-migration": {
    goals: [
      "Inventory কেন প্রথমে আসে",
      "Crypto agility মানে কী",
      "Deadline গুলো, দেশ ধরে দেশ",
      "যে device গুলো কখনো update করা যায় না",
    ],
    steps: [
      {
        short: "সর্বত্র",
        title: "RSA সর্বত্র",
        body: [
          "RSA আর elliptic curve website আর cloud service, bank system, payment card, satellite, factory আর power grid রক্ষা করে, সাধারণত software আর chip-এর ভেতরে লুকানো।",
          "প্রতিটাকে খুঁজে বের করে নতুন algorithm-এ বদলাতে হবে একটা quantum computer পুরনো গুলো ভাঙতে পারার আগে। এটা cryptography-তে কখনো চেষ্টা করা সবচেয়ে বড় বদল।",
        ],
      },
      {
        short: "Inventory",
        title: "যা খুঁজে পান না তা বদলাতে পারেন না",
        body: [
          "প্রথম ধাপ হলো একটা inventory: cryptography ব্যবহৃত প্রতিটা জায়গা, কোন algorithm, কোন key, আর কী তার উপর নির্ভর করে। এটা প্রায়ই একটা cryptography bill of materials হিসেবে লেখা হয়, April 2024-এ CycloneDX standard-এ যোগ করা একটা format।",
          "US সরকার তার agency গুলোকে এমন inventory প্রতি বছর জমা দিতে বাধ্য করেছে November 2022-এর একটা memo থেকে, আর একটা June 2026-এর memo একটা কেন্দ্রীয় bill of materials চায়।",
        ],
        changes: ["+ প্রতিটা system scan করো"],
      },
      {
        short: "লুকানো",
        title: "Cryptography লুকায়",
        body: [
          "এটা শোনার চেয়ে কঠিন। Cryptography library-র ভেতরে library, firmware-এ, supplier থেকে কেনা product-এ, আর পুরনো code-এ বসে যা কে লিখেছিল কেউ মনে রাখে না। CISA স্বীকার করে scanning tool গুলো custom software-এ তৈরি algorithm মিস করতে পারে।",
          "October 2026-এ US Government Accountability Office খুঁজে পায় 24টা বড় federal agency-র কোনোটাই প্রস্তুতির সুপারিশ করা অনুশীলন পুরোপুরি অনুসরণ করেনি।",
        ],
      },
      {
        short: "AI scan",
        title: "AI দিয়ে তা খুঁজে বের করা",
        body: [
          "কোটি কোটি লাইন code হাতে পড়া ধীর, তাই কোম্পানি গুলো AI চেষ্টা করছে। September 2026-এ Cloudflare CryptoLabe বর্ণনা করে, একটা internal tool যা AI model ব্যবহার করে তার code কোথায় কোথায় cryptography ব্যবহার করে প্রতিটা জায়গা খুঁজে বের করে আর post-quantum-এ যাওয়ার পথ পরামর্শ দেয়।",
          "এমনকি তার নির্মাতারা বলেছিলেন তারা এখনো নিশ্চিত হতে পারেন না এটা সবকিছু খুঁজে পায়। AI খোঁজ দ্রুত করে; মানুষকে এখনো তালিকা যাচাই করতে হবে আর বদলটা করতে হবে।",
        ],
        changes: ["+ AI code পড়ে"],
      },
      {
        short: "Agility",
        title: "Crypto agility",
        body: [
          "প্রতিটা অতীতের বদল থেকে শিক্ষা, DES থেকে SHA-1 পর্যন্ত, হলো algorithm গুলো ক্ষয়ে যায়। NIST-এর নির্দেশনা crypto agility-কে সংজ্ঞায়িত করে system না থামিয়ে software, hardware আর infrastructure-এ algorithm বদলাতে পারা হিসেবে।",
          "ব্যবহারে তার মানে algorithm-টা একটা setting, code-এ ঝালাই করা কিছু নয়: বদলানোর আগেই পরীক্ষিত একটা configuration বদল, আবার লেখার বদলে। X25519MLKEM768-এর মতো hybrid হলো কাজে agility।",
        ],
      },
      {
        short: "ক্রম",
        title: "কোনটা প্রথমে যায়",
        body: [
          "সবকিছু একসঙ্গে সরতে পারে না, তাই ক্রম হুমকি অনুসরণ করে। Key exchange প্রথমে যায়, কারণ আজ record করা traffic পরে খোলা যেতে পারে। দীর্ঘস্থায়ী signing key অনুসরণ করে, বিশেষ করে hardware-এ তৈরি গুলো।",
          "June 2026-এর US পরিকল্পনা federal system গুলোর ছন্দ ঠিক করে: 2026–27-এ সব খুঁজে বের করুন, 2027–28-এ pilot করুন, 2030 নাগাদ key exchange আর 2031 নাগাদ signature বদলান, আর 2035 নাগাদ শেষ করুন।",
        ],
      },
      {
        short: "Deadline",
        title: "Deadline গুলো ঠিক করা হয়েছে",
        body: [
          "NIST-এর চূড়ান্ত নির্দেশনা, October 2026, 2030-এর পর RSA আর elliptic curve deprecate করে আর 2035-এর পর নিষিদ্ধ করে। NSA 1 January 2027 থেকে সব নতুন national security কেনায় quantum-safe algorithm চায়। UK-এর NCSC 2028 নাগাদ discovery, 2031 নাগাদ priority system, সবকিছু 2035 নাগাদ চায়।",
          "EU চায় প্রতিটা member state 2026-এর শেষ নাগাদ শুরু করুক আর উচ্চ-ঝুঁকির system গুলো 2030 নাগাদ হয়ে যাক; Germany ওই তারিখ গুলো গ্রহণ করেছে, আর November 2026-এ Commission এমন একটা আইন প্রস্তাব করে যা সেগুলোকে বাধ্যতামূলক করতে পারে। Google আর Cloudflare লক্ষ্য করে তাদের নিজেদের 2029 নাগাদ শেষ করবে।",
        ],
      },
      {
        short: "কখনো update হয় না",
        title: "যা কখনো update হয় না",
        body: [
          "সবচেয়ে কঠিন কেস গুলো হলো দশক ধরে অছোঁয়া চলতে তৈরি system: factory controller, grid equipment, অস্বস্তিকর জায়গায় sensor, card আর orbit-এ ইতিমধ্যে থাকা satellite-এর chip। UK-এর NCSC সতর্ক করে যে কিছু industrial device “might not be designed to be replaced” মোটেও।",
          "এগুলোর জন্য কোনো software update নেই। একমাত্র fix হলো পরের প্রজন্মে post-quantum সমর্থন তৈরি করা, পুরনো device গুলোকে নতুন সুরক্ষিত network-এ মোড়ানো, বা সেগুলো বদলে দেওয়া, তাই কাজ বছর আগেই শুরু করতে হয়।",
        ],
      },
      {
        short: "বিল",
        title: "Y2Q: এর খরচ কত হবে",
        body: [
          "July 2024-এ US সরকার অনুমান করে তার নিজের অগ্রাধিকারের বেসামরিক system গুলো সরাতে 2025 থেকে 2035-এর মধ্যে প্রায় $7.1 billion খরচ হবে, একটা মোটামুটি সংখ্যা যা government auditor-রা পরে অবিশ্বস্ত বলে। পুরো অর্থনীতি অনেক বেশি খরচ করবে।",
          "মানুষ একে “Y2Q” বলে, Y2K bug-এর নামে, যার US-এ ঠিক করতে প্রায় $100 billion আর official অনুমান অনুযায়ী বিশ্বব্যাপী মোটামুটি $200 billion খরচ হয়েছিল। পার্থক্য: Y2K-এর একটা তারিখ ছিল যা সবাই আসতে দেখতে পেত। Q-day কখন কেউ জানে না।",
        ],
      },
      {
        short: "December 2026",
        title: "December 2026: ধাক্কা",
        body: [
          "2 December 2026-এ NSA US national security system-এর operator-দের গতি বাড়াতে বলে, AI কোম্পানি গুলো প্রকাশ করা সাম্প্রতিক আবিষ্কার উদ্ধৃত করে, অথচ US agency গুলো জোর দেয় কোনো তাৎক্ষণিক আর ব্যাপক হুমকি নেই।",
          "একই দিনে Amazon, Anthropic, Apple, Cloudflare, Google, Microsoft, OpenAI আর Oracle এক যৌথ বিবৃতিতে পরামর্শটি সমর্থন করে, সবাইকে NIST-এর post-quantum standard গুলোতে “as soon as possible” যেতে আহ্বান জানায়।",
        ],
      },
      {
        short: "Recap",
        title: "Recap: মহা migration",
        body: [
          "RSA আর elliptic curve বদলানো মানে প্রথমে সেগুলো খুঁজে বের করা, inventory দিয়ে যা AI এখন তৈরি করতে সাহায্য করে, তারপর key exchange আর দীর্ঘস্থায়ী key গুলো সবকিছুর আগে সরানো, crypto agility সহ যাতে আবার এত কঠিন হতে না হয়।",
          "Deadline গুলো 2030 আর 2035-এর চারপাশে কেন্দ্রীভূত। সবচেয়ে কঠিন অংশ math নয়, যে device গুলো কেউ update করতে পারে না।",
        ],
      },
    ],
  },
  "e2e-encryption": {
    goals: [
      "End-to-end মানে কী, আর কী নয়",
      "আপনার কাছে কার key আছে কীভাবে জানবেন",
      "একটা চুরি হওয়া key কেন শীঘ্রই কাজ করা থামিয়ে দেয়",
      "আর কী ফাঁস হয়: metadata আর প্রান্ত গুলো",
    ],
    steps: [
      {
        short: "মাঝখানে",
        title: "মাঝখানে একটা server",
        body: [
          "Alice একটা chat app দিয়ে Bob-কে text পাঠায়। Message-টা সরাসরি তার ফোনে যায় না: এটা app-এর server-এ যায়, যা Bob-এর ফোন তুলে না নেওয়া পর্যন্ত ধরে রাখে।",
          "Server-এর link HTTPS দিয়ে encrypted, তাই café Wi-Fi কিছুই দেখে না। কিন্তু HTTPS server-এ শেষ হয়। সেখানে message খোলা হয়, জমা রাখা হয় আর Bob-এর জন্য আবার মোড়ানো হয়, তাই server প্রতিটা শব্দ পড়তে পারে।",
        ],
      },
      {
        short: "কে পড়ে",
        title: "যে server-এ ঢুকবে সে পড়বে",
        body: [
          "যে server message পড়তে পারে তাকে বাধ্য করা যায়: ঢুকে পড়া একজন hacker দিয়ে, তাকানো একজন employee দিয়ে, বা একটা court order দিয়ে। Carrier গুলোর একই সমস্যা আছে। 2024 সালে US official-রা Chinese সরকারের সঙ্গে যুক্ত Salt Typhoon নামের একটা hacking group-কে কয়েকটা telecom network-এর ভেতরে খুঁজে পান, বৈধ wiretap-এর জন্য ব্যবহৃত system গুলো সহ।",
          "ওই December-এ, US security official-রা মানুষকে call আর message-এর জন্য end-to-end encrypted app ব্যবহার করতে পরামর্শ দেয়।",
        ],
        changes: ["+ Eve, server-এর ভেতরে"],
      },
      {
        short: "End to end",
        title: "Key গুলো শুধু ফোনে",
        body: [
          "End-to-end encryption key গুলো প্রান্ত গুলোতে নিয়ে যায়। প্রতিটা ফোন নিজের key pair বানায় আর private অর্ধেক রেখে দেয়। Alice-এর ফোন কিছু বেরোনোর আগেই Bob-এর key-এর জন্য encrypt করে, আর শুধু Bob-এর ফোনই তা খুলতে পারে। Server শুধু sealed envelope গুলো এগিয়ে দেয়।",
          "Bob-এর online থাকারও দরকার নেই। তার ফোন server-এ public “prekey”-এর একটা স্তূপ রেখে দেয়, যাতে Alice যেকোনো সময় একটা কথোপকথন শুরু করতে পারে। April 2016-এ WhatsApp তার সবচেয়ে নতুন app ব্যবহারকারীদের সবার জন্য Signal Protocol দিয়ে এটা চালু করা শেষ করে।",
        ],
        changes: ["+ প্রতিটা ফোনে একটা private key", "~ server শুধু sealed envelope দেখে"],
      },
      {
        short: "কার key?",
        title: "কিন্তু server কার key দিয়েছিল?",
        body: [
          "একটা ফাঁদ আছে। Alice-এর ফোন server থেকে Bob-এর public key পায়। একটা hack হওয়া বা আদেশ পাওয়া server বদলে Mallory-র key দিতে পারত, আর Alice না জেনে Mallory-র জন্য encrypt করে ফেলত।",
          "Mallory তখন প্রতিটা message খুলতে, পড়তে, আর Bob-এর জন্য আবার seal করতে পারত। দুজনেই স্বাভাবিক একটা chat দেখত। এটা café-র man in the middle, এখন server-এর ভেতরে।",
        ],
        changes: ["+ Mallory-র key, Bob-এর বলে দেওয়া"],
      },
      {
        short: "Safety number",
        title: "একটা সংখ্যা তুলনা করো",
        body: [
          "যাচাইটা সরল। Signal দুজনের key-কে একটা <b>safety number</b>-এ পরিণত করে, 60 digit, QR code হিসেবেও দেখানো হয়; WhatsApp একে security code বলে। Alice আর Bob ব্যক্তিগতভাবে বা scan করে সেটা তুলনা করে। মিললে, কেউ key বদলায়নি।",
          "একটা contact-এর key বদলালে, app একটা বিজ্ঞপ্তি দেখায়। সাধারণত এটা শুধু নতুন ফোন, কিন্তু এটাই আবার যাচাই করার মুহূর্ত।",
        ],
        changes: ["+ প্রতিটা ফোনে একটা safety number"],
      },
      {
        short: "Transparency",
        title: "Key-এর একটা public log",
        body: [
          "অল্প মানুষই কখনো সংখ্যা তুলনা করে, তাই app গুলো এটা automatic করছে। Key transparency দিয়ে, server প্রতিটা account-এর public key এমন একটা log-এ প্রকাশ করে যা নীরবে সম্পাদনা করা যায় না, আর app দেওয়া key-টা তার বিরুদ্ধে যাচাই করে।",
          "WhatsApp April 2023-এ তার log ঘোষণা করে, Apple December 2023-এ iMessage-এ Contact Key Verification যোগ করে, আর Signal August 2026-এ automatic যাচাই চালু করে। একটা বদলানো key-কে এখন public-এ আসতে হবে, যেখানে তা লক্ষ্য করা যায়।",
        ],
        changes: ["+ একটা public, append-only key log"],
      },
      {
        short: "Ratchet",
        title: "প্রতিটা message-এর জন্য নতুন key",
        body: [
          "ধরুন Alice-এর ফোন থেকে একটা key তবু চুরি হয়ে যায়। Signal-এর <b>double ratchet</b> ক্ষতি সীমিত করে। প্রতিটা message নিজের key পায়, আগেরটা থেকে একমুখী ধাপে তৈরি, তাই একটা নতুন key থেকে পুরনো key বের করা যায় না: আগের message গুলো sealed-ই থাকে। এটাই forward secrecy।",
          "প্রতিটা উত্তরও একটা নতুন key exchange মেশায়, তাই একটা key copy করা চোর কয়েকটা message পরে আবার lock হয়ে যায়। Chat নিজে সেরে ওঠে।",
        ],
        callout: "2025 সাল থেকে Signal ratchet-এ post-quantum ML-KEM-ও মেশায়, তাই সেরে ওঠাটাও quantum-safe (দেখুন Post-Quantum Chat &amp; SSH)।",
        changes: ["+ প্রতি message-এ একটা key"],
      },
      {
        short: "Group",
        title: "হাজার copy ছাড়া group",
        body: [
          "একটা group-এ, সরল উপায় হলো প্রতিটা সদস্যের জন্য আলাদা আলাদা প্রতিটা message encrypt করা। 1,000 জনের একটা group-এর জন্য, সেটা 999টা copy। App গুলো shortcut ব্যবহার করে, কিন্তু নিরাপদে মানুষ যোগ আর সরানো কঠিন হয়ে ওঠে।",
          "<b>MLS</b>, Messaging Layer Security, July 2023-এ RFC 9420 হিসেবে standard করা, সদস্যদের key গুলো একটা tree-তে সাজায়, তাই 1,000 জনের জন্য একটা বদলের দাম 999-এর বদলে প্রায় 10 ধাপ। Phone industry-র RCS standard March 2025-এ এটা গ্রহণ করে, আর May 2026 থেকে carrier অনুযায়ী এটা অনেক iPhone-to-Android chat রক্ষা করেছে।",
        ],
        changes: ["+ 1,000 জনের একটা group"],
      },
      {
        short: "Metadata",
        title: "Envelope তবু দেখায়",
        body: [
          "End-to-end encryption আপনি যা বলেন তা লুকায়, আপনি কার সঙ্গে কথা বলেন, কখন, কতবার আর কোথা থেকে তা নয়। এটাই <b>metadata</b>, আর এটা অনেক কিছু বলে। “আমরা metadata-র উপর ভিত্তি করে মানুষ মারি,” প্রাক্তন NSA আর CIA প্রধান, Michael Hayden, 2014 সালের একটা বিতর্কে বলেন।",
          "App গুলো এখানে আলাদা। Signal-এর “sealed sender” (2018) তার নিজের server থেকেও কে একটা message পাঠিয়েছে লুকায়, আর data হাতে দিতে আদেশ পেলে, Signal বলেছিল এটা শুধু একটা account কবে তৈরি হয়েছিল আর শেষ কবে connect হয়েছিল তারিখ দিতে পারে।",
        ],
        changes: ["~ server এখনো দেখে কে আর কখন"],
      },
      {
        short: "প্রান্ত",
        title: "প্রান্ত গুলো দুর্বল জায়গা",
        body: [
          "End-to-end যাত্রা রক্ষা করে, ফোন গুলো নয়। একটা ফোনের spyware message গুলো খোলার পর পড়ে। 2020 সালে France আর Netherlands-এর পুলিশ device গুলোতে software বসিয়ে EncroChat-এ ঢুকে পড়ে, encrypted phone-এর একটা network। 2021 সালে FBI প্রকাশ করে এটা ANOM চালাচ্ছিল, criminal-দের কাছে বেচা একটা “encrypted” ফোন, সারা সময়: তাদের 12,000-এর বেশি।",
          "Backup আরেকটা প্রান্ত। নিজের encryption ছাড়া cloud-এ backup করা একটা chat এমন একটা server-এ বসে যা আবার তা পড়তে পারে। Apple February 2025-এ একটা গোপন সরকারি আদেশের পর UK-তে তার end-to-end encrypted iCloud backup তুলে নেয়, আর 2026-এর শেষেও সেখানে অনুপলব্ধ ছিল।",
        ],
        changes: ["+ Bob-এর ফোনে spyware"],
      },
      {
        short: "মানুষ",
        title: "এটা আপনাকে ভুল মানুষকে আমন্ত্রণ করা থেকে থামাতে পারে না",
        body: [
          "March 2025-এ সিনিয়র US official-দের একটা group একটা Signal group-এ সামরিক strike পরিকল্পনা করে। কেউ ভুলে The Atlantic-এর editor-in-chief, Jeffrey Goldberg-কে যোগ করেছিল, আর তিনি পড়ে থাকেন। Encryption নিখুঁতভাবে কাজ করেছিল: এটা প্রতিটা message প্রতিটা সদস্যের কাছে পৌঁছে দেয়, তাকে সহ।",
          "End-to-end encryption গ্যারান্টি দেয় শুধু chat-এর মানুষগুলোই তা পড়তে পারে। ওই মানুষ গুলো বেছে নেওয়া এখনো আপনার উপর।",
        ],
        changes: ["+ অপ্রত্যাশিত একজন সদস্য"],
      },
      {
        short: "Recap",
        title: "Recap: end-to-end encryption",
        body: [
          "শুধু HTTPS দিয়ে server আপনার message পড়তে পারে। End-to-end encryption key গুলো ফোনে রাখে, safety number আর key transparency দেখায় আপনার কাছে কার key আছে, double ratchet চুরি হওয়া একটা key সীমিত করে, আর MLS বড় group গুলোর জন্য একই করে।",
          "এটা metadata লুকায় না, আর একটা hack হওয়া ফোন, পড়া যায় এমন backup বা ভুল সদস্য রক্ষা করতে পারে না। Scorecard: brute force আর quantum টিকে থাকে, bug আর মানুষ বেঁকায়, আর AI math-এ কোনো ভূমিকা রাখে না।",
        ],
      },
    ],
  },
  "vpn-tor": {
    goals: [
      "একটা VPN কী লুকায়, আর কার থেকে",
      "একটা tunnel কেন বিশ্বাস সরায় না, সরিয়ে দেয়",
      "Tor-এর তিন স্তর কীভাবে কাজ করে",
      "Tor ব্যবহারকারীদের কীভাবে এখনো চেনা যায়",
    ],
    steps: [
      {
        short: "কে দেখে",
        title: "আপনি কোথায় যান কে দেখে",
        body: [
          "Alice café Wi-Fi-তে খবর পড়ে। HTTPS যা পড়ে তা seal করে, কিন্তু কোথায় যায় তা নয়: café-র network আর তার internet provider দেখতে পারে কোন site-এ connect করে, কখন, আর কত download করে।",
          "একই Wi-Fi-তে থাকা Eve-ও একই দেখে। Site নিজে Alice-এর internet address দেখে, যা café পর্যন্ত ফিরে যায় আর, court order দিয়ে, তার provider-এর record পর্যন্ত।",
        ],
      },
      {
        short: "Tunnel",
        title: "একটা server পর্যন্ত একটা tunnel",
        body: [
          "একটা <b>VPN</b>, virtual private network, Alice যা পাঠায় সব একটা VPN server পর্যন্ত একটা encrypted tunnel-এ মোড়ায়। Café আর তার provider এখন শুধু দেখে সে VPN-এর সঙ্গে কথা বলছে, sealed data-র একটা স্থির stream।",
          "VPN server এটা খোলে আর এগিয়ে পাঠায়। News site-এর কাছে, ভিজিটটা Alice-এর নয়, VPN-এর address থেকে আসে।",
        ],
        changes: ["+ একটা VPN server", "+ Alice থেকে এতে একটা tunnel"],
      },
      {
        short: "সরানো বিশ্বাস",
        title: "বিশ্বাস সরেছে, অদৃশ্য হয়নি",
        body: [
          "দেখুন এখন সবকিছু কে দেখতে পারে। VPN server Alice যে প্রতিটা site ভিজিট করে, কখন, আর তার আসল address দেখে। তার provider ওই আসনে আগে ছিল; এখন VPN কোম্পানি আছে।",
          "একটা VPN মূল্যবান যখন আপনি যে network-এ আছেন তার চেয়ে VPN-কে বেশি বিশ্বাস করেন: একটা café, একটা hotel, site censor করা একটা দেশ। এটা আপনাকে anonymous করে না। এটা বেছে নেয় আপনি কাকে বিশ্বাস করেন।",
        ],
        callout: "Tunnel বিশ্বাস সরায়; সরায় না। জিজ্ঞেস করুন অন্য প্রান্তে কে আছে, আর তারা কী রাখে।",
      },
      {
        short: "কোনো log নেই?",
        title: "“আমরা কোনো log রাখি না”",
        body: [
          "অনেক VPN কোনো log না রাখার প্রতিশ্রুতি দেয়, আর কিছু প্রতিশ্রুতি court-এ ব্যর্থ হয়েছে। 2011 সালে HideMyAss বলেছিল একটা court order তাকে এমন record হাতে দিতে বাধ্য করেছিল যা LulzSec hacking group-এর একজন সদস্যকে চিনতে সাহায্য করে। 2017 সালের একটা কেসে, PureVPN-এর record একজন cyberstalker-কে চিনতে সাহায্য করে।",
          "কিছু প্রতিশ্রুতি টিকে গেছে। April 2023-এ Swedish পুলিশ একটা search warrant নিয়ে Mullvad-এর office-এ আসে আর কিছুই না নিয়ে চলে যায়, কারণ নেওয়ার মতো কোনো গ্রাহক record ছিল না।",
        ],
        changes: ["+ একটা VPN যা record রেখেছিল"],
      },
      {
        short: "Gateway",
        title: "সামনের দরজা হিসেবে VPN",
        body: [
          "কোম্পানি গুলো VPN উল্টোভাবে ব্যবহার করে: staff office network-এ ভেতরে connect করে। তাতে VPN gateway-ই হয় সামনের দরজা, আর attacker তাতে থকথক করে। Colonial Pipeline 2021 সালে কোনো second factor ছাড়া একটা পুরনো VPN account দিয়ে ভেঙে পড়েছিল।",
          "Gateway software নিজের গুরুতর bug আছে। January 2024-এ US security agency CISA federal agency গুলোকে Ivanti-এর VPN appliance গুলোর সক্রিয়ভাবে ব্যবহৃত ত্রুটিগুলো দিনের মধ্যে সামলাতে নির্দেশ দেয়, আর June 2026-এ সতর্ক করে যে প্রায় 74,000 Fortinet firewall আর VPN gateway-এর login ফাঁস হয়ে গেছে।",
        ],
        changes: ["~ ঢোকার পথ হিসেবে VPN"],
      },
      {
        short: "পাশ কাটিয়ে",
        title: "Tunnel পাশ কাটিয়ে যাওয়া traffic",
        body: [
          "একটা tunnel শুধু সেটাই রক্ষা করে যা তাতে যায়। May 2024-এ গবেষকরা TunnelVision বর্ণনা করেন: একটা শত্রু Wi-Fi network এমন একটা setting পাঠাতে পারে যা laptop-কে VPN পাশ কাটিয়ে, খোলাখুলিভাবে, traffic route করতে বলে, অথচ VPN app এখনো “connected” দেখায়।",
          "এ ধরনের ফাঁসই কারণ VPN app গুলো একটা “kill switch” যোগ করে যা tunnel-এর মধ্য দিয়ে না যাওয়া যেকোনো কিছু আটকায়।",
        ],
        changes: ["~ tunnel পাশ কাটিয়ে route করা কিছু traffic"],
      },
      {
        short: "Tor",
        title: "Tor: বিশ্বাস তিন ভাগে ভাগ করো",
        body: [
          "<b>Tor</b> আলাদা পথ নেয়। সবকিছু জানে এমন একটা server-এর বদলে, এটা traffic তিনটা স্বেচ্ছাসেবী relay দিয়ে পাঠায়: একটা guard, একটা middle আর একটা exit। ধারণাটা, onion routing, 1990-এর দশকে US Naval Research Lab থেকে আসে; Tor নিজে 2002 সালে প্রকাশিত হয়।",
          "Guard Alice-কে জানে কিন্তু site-কে নয়। Exit site-কে জানে কিন্তু Alice-কে নয়। Middle কোনোটাকেই জানে না। কোনো একটা relay-ই তাকে কোথায় যায় তার সঙ্গে যুক্ত করতে পারে না। Late 2026-এ প্রায় 9,500টা relay প্রতিদিন প্রায় 3 million মানুষের traffic বহন করত।",
        ],
        changes: ["+ তিনটা Tor relay"],
      },
      {
        short: "স্তর",
        title: "তিন স্তর, একে একে খোলা",
        body: [
          "Alice-এর Tor app প্রতিটা relay-এর সঙ্গে আলাদা key-তে একমত হয়, তারপর তার message তিনবার মোড়ায়: প্রথমে exit-এর জন্য, তারপর middle-এর, তারপর guard-এর। প্রতিটা relay শুধু নিজের স্তর সরাতে পারে, যা তাকে পরের relay ছাড়া কিছুই বলে না যাকে এটা পাস করবে।",
          "Guard বাইরের স্তর খোলে, middle পরেরটা, আর exit শেষটা, তারপর site-এ request পাঠায়। তাই একে onion routing বলে।",
        ],
        changes: ["~ তিন স্তর ভেতরে, প্রতি relay-এ একটা খোলা"],
      },
      {
        short: "Exit",
        title: "Exit শেষ পা দেখে",
        body: [
          "শেষ স্তর exit-এ খুলে যায়, তাই Alice নিজের encryption ছাড়া যা পাঠায়, exit relay তা পড়তে পারে। 2007 সালে একজন গবেষক কয়েকটা exit relay চালিয়ে embassy email account-এ login সংগ্রহ করেন যা মানুষ unencrypted পাঠিয়েছিল।",
          "2020 সালে ক্ষতিকর exit relay গুলো, এক পর্যায়ে Tor-এর exit capacity-র প্রায় এক চতুর্থাংশ, unencrypted page গুলো আবার লিখে নিজেদের Bitcoin address বদলে দেয়। Fix হলো Tor-এর ভেতরে HTTPS, বা Tor-এর ভেতরে থাকা site onion service হিসেবে।",
        ],
        changes: ["~ একটা ক্ষতিকর exit"],
      },
      {
        short: "Timing",
        title: "দুই প্রান্ত দেখা",
        body: [
          "Tor পথ লুকায়, timing নয়। Guard-এ ঢোকা আর exit থেকে বেরোনো traffic দেখতে পারে এমন কেউ packet আসা-যাওয়ার সময় দিয়ে দুটো মেলাতে পারে। 2014 সালে গবেষকদের চালানো relay গুলো এভাবে traffic tag করে লুকানো site-এর ব্যবহারকারীদের উন্মোচন করে, যতক্ষণ না Tor তা খুঁজে সরিয়ে দেয়; একটা court পরে নিশ্চিত করে এটা অন্তত একজন সন্দেহভাজনের address প্রকাশ করেছিল।",
          "2024 সালে German reporter-রা প্রকাশ করেন পুলিশ 2019 থেকে 2021-এর মধ্যে timing analysis ব্যবহার করে একজন Tor ব্যবহারকারী খুঁজে পেয়েছিল। Tor বলেছিল ব্যবহারকারী একটা পুরনো chat app চালাচ্ছিল, আর নতুন defense ওই attack আটকায়।",
        ],
        changes: ["+ Eve দুই প্রান্তে"],
      },
      {
        short: "ভুল",
        title: "মানুষ এখনো নিজেদের ফাঁস করে দেয়",
        body: [
          "সবচেয়ে পরিচিত Tor গ্রেপ্তার Tor মোটেও ভাঙেনি। Ross Ulbricht একটা onion service হিসেবে Silk Road drug market চালাতেন। তিনি October 2013-এ San Francisco-তে গ্রেপ্তার হন সাধারণ গোয়েন্দা কাজের পর, site-এর প্রচার করা একটা প্রাথমিক post-কে তার ব্যক্তিগত email address-এর সঙ্গে যুক্ত করা সহ।",
          "Tor আর VPN route রক্ষা করে। অন্য প্রান্তে আসল নাম, আবার ব্যবহৃত email বা logged-in account ব্যবহার করা সেগুলোকে উল্টে দেয়।",
        ],
        changes: ["~ আবার ব্যবহৃত একটা email address"],
      },
      {
        short: "Onion site",
        title: "Tor-এর ভেতরে থাকা site",
        body: [
          "একটা <b>onion service</b> exit পুরোপুরি এড়িয়ে যায়: site নিজে Tor-এ যোগ দেয়, আর দুই পক্ষ মাঝখানের একটা relay-তে মেলে। কোনোটাই অন্যটার address জানতে পারে না, আর কিছুই Tor-এর বাইরে ভ্রমণ করে না। Facebook, The New York Times আর BBC সবই onion site চালায় যাতে পাঠকরা সেখানে block থাকলেও তাদের কাছে পৌঁছাতে পারে।",
          "Tor শুধু আংশিক post-quantum: mid-2026 নাগাদ তার প্রায় অর্ধেক relay সেভাবে তাদের মধ্যেকার link রক্ষা করতে পারত, কিন্তু প্রতিটা স্তরের key গুলো এখনো elliptic curve ব্যবহার করে। Mullvad-এর মতো কিছু VPN ইতিমধ্যে তাদের tunnel-এ একটা post-quantum স্তর যোগ করে।",
        ],
        changes: ["+ site Tor-এ যোগ দেয়"],
      },
      {
        short: "Recap",
        title: "Recap: VPN আর Tor",
        body: [
          "একটা VPN যে network-এ আপনি আছেন তার থেকে আপনার traffic লুকায় আর যে site গুলো ভিজিট করেন তাদের থেকে আপনার address, কিন্তু VPN কোম্পানি সব দেখে: বিশ্বাস তাদের কাছে সরে যায়। Tor এটাকে তিনটা relay জুড়ে ভাগ করে, প্রতিটা একটা স্তর খোলে, তাই কোনো relay-ই জানে না কে আর কোথায় দুটোই।",
          "Exit যা sealed নয় তা পড়ে, দুই প্রান্ত দেখা কেউ timing মেলাতে পারে, আর ব্যক্তিগত ভুল দুটোই উল্টে দেয়। Scorecard: brute force টিকে থাকে, quantum আর bug বেঁকায়, মানুষ ভাঙে, AI কোনো ভূমিকা রাখে না।",
        ],
      },
    ],
  },
  "anatomy-of-a-breach": {
    goals: [
      "একটা ছোট login কীভাবে একটা বিশাল breach হয়ে উঠল",
      "Alarm গুলো কেন থামাতে পারেনি",
      "Kill chain: প্রতিটা ধাপ একটা সুযোগ",
      "Zero trust কী বদলায়",
    ],
    steps: [
      {
        short: "Target",
        title: "একটা বড় দোকান, একজন ছোট contractor",
        body: [
          "Target US-এর সবচেয়ে বড় দোকান গুলোর একটা, প্রায় 1,800টা store-এ checkout till সহ। প্রতিটা বড় কোম্পানির মতো এটা শত শত supplier-এর সঙ্গে কাজ করে, আর তাদের অনেকেই bill পাঠাতে আর contract পরিচালনা করতে তার system গুলোতে login করে।",
          "তাদের একজন ছিল Pennsylvania-র একটা ছোট refrigeration আর air-conditioning contractor। Late 2013-এ ওই login-টাই ইতিহাসের সবচেয়ে বড় card চুরির একটার ঢোকার পথ হয়ে ওঠে।",
        ],
      },
      {
        short: "Phishing",
        title: "ধাপ 1: contractor-কে একটা email",
        body: [
          "Attacker-রা খুঁজে পাওয়া সবচেয়ে দুর্বল কড়ি দিয়ে শুরু করে। চুরির অন্তত দুই মাস আগে, malware-বহন করা email contractor-এর staff-এর কাছে পৌঁছায়, আর malware Target-এর supplier system-এর login চুরি করে।",
          "Target-এ কাউকে ঠকানো হয়নি। প্রথম ভুক্তভোগী ছিল একটা ছোট firm যা সম্ভবত নিজেকে মোটেও লক্ষ্য ভাবেনি।",
        ],
        changes: ["+ একটা phishing email", "~ contractor-এর login চুরি"],
      },
      {
        short: "ঢোকার পথ",
        title: "ধাপ 2: supplier দরজা দিয়ে",
        body: [
          "12 November 2013-এ attacker-রা চুরি হওয়া login ব্যবহার করে supplier-দের জন্য একটা system দিয়ে Target-এর network-এ ঢুকে পড়ে, সম্ভবত bill পাঠানোরটা। এটা কাগজপত্রের জন্য ছিল, গুরুত্বপূর্ণ কিছুতে পৌঁছানোর জন্য নয়।",
          "একটা password একাই যথেষ্ট ছিল। Target তার ছোট contractor গুলোর কাছ থেকে কদাচিৎ দ্বিতীয় factor চাইত, তাই কারো ফোন বা key login নিশ্চিত করতে হয়নি।",
        ],
        changes: ["~ supplier portal দিয়ে ভেতরে"],
      },
      {
        short: "পাশে সরা",
        title: "ধাপ 3: একটা সমতল network",
        body: [
          "Portal থেকে attacker-রা গভীরে সরে যায়। Target-এর network যথেষ্ট কড়াভাবে ভাগ করা ছিল না: supplier-দের জন্য একটা system store গুলো চালানো system গুলোতে পৌঁছাতে পারত। Verizon breach-এর পর network পরীক্ষা করলে, এক সপ্তাহে staff password-এর 86% crack করে আর default password এখনো ব্যবহারে খুঁজে পায়।",
          "Security মানুষ একে পাশে সরা বলে। একটা দরজা এমন একটা corridor-এ নিয়ে যায় যা সব জায়গায় নিয়ে যায়।",
        ],
        changes: ["~ portal থেকে core network-এ"],
      },
      {
        short: "Till",
        title: "ধাপ 4: till গুলোতে malware",
        body: [
          "15 November থেকে attacker-রা Target-এর কয়েকটা checkout till-এ malware পরীক্ষা করে, আর 30 November নাগাদ এটা বেশির ভাগ till-এ ছিল। এটা একটা <b>RAM scraper</b>: একটা card swipe হওয়ার ঠিক পরের মুহূর্তে, encrypt আর এগিয়ে পাঠানোর আগে, এটা till-এর memory থেকে card বিবরণ পড়ত।",
          "এটা 27 November, Thanksgiving-এর আগের দিন, card copy করতে শুরু করে। Black Friday, বছরের সবচেয়ে ব্যস্ত কেনাকাটার দিন, দুই দিন পরে ছিল।",
        ],
        changes: ["+ till গুলোতে malware"],
      },
      {
        short: "বাইরে",
        title: "ধাপ 5: ভেতরে জড়ো করো, বাইরে পাঠাও",
        body: [
          "Till গুলো card data সরাসরি internet-এ পাঠাতে পারত না, তাই malware তা Target-এর নিজের network-এর ভেতরের server গুলোতে পাস করে। 2 December থেকে তা সেখান থেকে attacker-দের নিয়ন্ত্রণে থাকা server গুলোতে বাইরে যায়, কাজের সময়ে যাতে মিশে যায়।",
          "27 November থেকে 15 December-এর মধ্যে প্রায় 40 million card number নেওয়া হয়। পরে Target খুঁজে পায় 70 million পর্যন্ত মানুষের নাম, ঠিকানা আর email-ও নেওয়া হয়েছিল।",
        ],
        changes: ["+ বাইরের server গুলো", "~ card জড়ো করে বাইরে পাঠানো"],
      },
      {
        short: "Alarm",
        title: "Alarm গুলো বেজেছিল",
        body: [
          "Target মাস কয়েক আগে একটা ভালো malware-detection system বসিয়েছিল, আর এটা কাজ করেছিল। এটা 30 November আর আবার 2 December-এ alert তোলে, আর তা দেখা team সেগুলো এগিয়ে দেয়। কেউ তাদের উপর কাজ করেনি, আর malware automatic মুছে ফেলার setting বন্ধ ছিল।",
          "একটা US Senate committee পরে Target-এর attack থামানোর সুযোগ গুলো তালিকাভুক্ত করে, alerts তাদের মধ্যে। Detection শুধু সাহায্য করে যদি কেউ কাজ করতে প্রস্তুত থাকে।",
        ],
        changes: ["+ security team-এর screen"],
      },
      {
        short: "পাওয়া গেল",
        title: "একজন বাইরের মানুষ খুঁজে পেল",
        body: [
          "শেষমেশ বাইরের মানুষ লক্ষ্য করে। US Justice Department 12 December Target-কে বলে, আর 18 December 2013-এ সাংবাদিক Brian Krebs breach রিপোর্ট করেন; Target পরের দিন নিশ্চিত করে।",
          "Target-এর IT প্রধান March 2014-এ পদত্যাগ করেন আর তার chief executive May-তে। Target খরচ $292 million-এ রাখে, বা insurance-এর পর $202 million, আর late 2015 নাগাদ তার till গুলো chip card নিত, যা একটা RAM scraper সরলভাবে copy করতে পারে না।",
        ],
        changes: ["~ breach public করা হয়েছে"],
      },
      {
        short: "Kill chain",
        title: "Kill chain",
        body: [
          "Defender-রা এমন attack গুলোকে ধাপের একটা শিকল হিসেবে বর্ণনা করে। Lockheed Martin-এর <b>kill chain</b> (2011)-এ সাতটা আছে: লক্ষ্য গবেষণা করুন, অস্ত্র বানান, পৌঁছে দিন, একটা দুর্বলতা exploit করুন, install করুন, নিয়ন্ত্রণ নিন, আর কাজ করুন।",
          "কথাটা defender-এর জন্য: একজন attacker-কে প্রতিটা ধাপে সফল হতে হয়, আর defender-কে শুধু একটা ভাঙতে হয়। Target-এ, একটা second factor, network গুলোর মধ্যে একটা দেওয়াল, বা কাজ করা একটা alert — প্রতিটাই যথেষ্ট ছিল।",
        ],
        changes: ["+ শিকল, ধাপে ধাপে"],
      },
      {
        short: "Zero trust",
        title: "Zero trust: কোনো ভেতর নেই, কোনো বাইরে নেই",
        body: [
          "Target-এর network ইতিমধ্যে এর ভেতরে থাকা যেকোনো কিছুকে বিশ্বাস করত। <b>Zero trust</b> ওই ধারণা ফেলে দেয়: প্রতিটা request যাচাই করা হয় কে জিজ্ঞেস করছে, কোন device থেকে, আর কীসের জন্য, এটা বাইরে থেকে আসুক বা পাশের ঘর থেকে।",
          "বিশ্লেষক John Kindervag 2010 সালে ধারণাটার নাম দেন। Google 2011 থেকে নিজের সংস্করণ, BeyondCorp, বানায় যাতে staff যেকোনো network থেকে কাজ করতে পারে, আর 2014 সালে বর্ণনা করে। US standards body NIST 2020 সালে এটা লিখে দেয়, আর US federal agency গুলোকে January 2022-এ এটা গ্রহণ করতে বলা হয়।",
        ],
        changes: ["+ প্রতিটা দরজায় একটা যাচাই"],
      },
      {
        short: "2024",
        title: "একই গল্প, 2024",
        body: [
          "2024 সালে attacker-রা cloud data কোম্পানি Snowflake-এর 165 জন পর্যন্ত গ্রাহকের account-এ ঢুকে পড়ে। Snowflake hack করার কোনো দরকার হয়নি: তারা staff computer-এ malware দিয়ে চুরি হওয়া password দিয়ে login করে, কিছু 2020 সালের মতো পুরনো, কোনো second factor ছাড়া account গুলোতে।",
          "AT&T বলেছিল তার প্রায় সব mobile গ্রাহকের, প্রায় 109 million account-এর, call আর text record নেওয়া হয়েছিল। Target-এর এগারো বছর পর প্রথম কড়িটা একই ছিল, আর Verizon-এর 2026 সালের রিপোর্টে 48% breach-এ একজন supplier বা অন্য তৃতীয় পক্ষ জড়িত ছিল।",
        ],
        changes: ["~ একটা cloud data service, 2024"],
      },
      {
        short: "Recap",
        title: "Recap: একটা breach-এর শরীরবিদ্যা",
        body: [
          "Target-এর breach ছিল সাধারণ ধাপের একটা শিকল: একজন contractor-কে একটা phishing email, শুধু-password-ওয়ালা supplier login, ভেতরের দেওয়াল ছাড়া একটা network, till গুলোতে malware, বাইরে পাঠানো data, আর কারো কাজ না করা alert গুলো। যেকোনো একটা কড়ি ভাঙলে এটা থেমে যেত।",
          "Zero trust ভেতরকে বিশ্বাস করার বদলে প্রতিটা request যাচাই করে। Scorecard: brute force আর quantum টিকে থাকে; bug আর মানুষ ভাঙে; AI বেঁকায়, কারণ এটা এখন প্রতিটা ধাপ দ্রুত করে।",
        ],
      },
    ],
  },
  "what-breaks-the-world": {
    goals: [
      "Math কেন খুব কমই ব্যর্থ হয়",
      "Quantum fix কতদূর এগিয়েছে",
      "শহরটা আসলে কোথায় ভাঙে",
      "কী করা হচ্ছে, আর আপনি কী করতে পারেন",
    ],
    steps: [
      {
        short: "শহর",
        title: "শহর, শেষবারের মতো",
        body: [
          "Course এখানে শুরু হয়েছিল। Alice তার bank balance যাচাই করে, একটা terminal একটা card নেয়, একটা power plant নির্দেশ নেয়, একজন miner block বদলাবদলি করে, আর tower তার ঘড়ি মেলায় GPS দিয়ে। প্রতিটা connection-এর একটা lock আছে, আর প্রতিটা lock কয়েকটা math-এর টুকরোর উপর দাঁড়িয়ে।",
          "তারপর থেকে আপনি lock ব্যর্থ হওয়ার প্রতিটা উপায় মিট করেছেন। এখন প্রতিটা হুমকি পুরো শহর জুড়ে আরেকবার ঘুরে আসে, আর একটা map রেকর্ড করে প্রতিটা system-এর কী ঘটে।",
        ],
      },
      {
        short: "Brute force",
        title: "Brute force: কিছুই পড়ে না",
        body: [
          "Eve-এর প্রথম চেষ্টা সবচেয়ে পুরনো: প্রতিটা key guess করা। AES-256-এ 2²⁵⁶টা আছে, 78 digit-ওয়ালা একটা সংখ্যা। এমনকি Grover-এর খোঁজ চালানো একটা quantum computer-কেও প্রায় 2¹²⁸ ধাপের মুখোমুখি হতে হবে, একটার পর একটা, যা কোনো machine শেষ করতে পারবে না।",
          "শহরের প্রতিটা lock টিকে থাকে। Key গুলো এমনভাবে মাপা যাতে তা নিশ্চিত হয়, আর এখন পর্যন্ত ব্যবহৃত standard গুলোর কোনোটাই guess-এ পড়েনি।",
        ],
        changes: ["+ Eve, key guess করছে", "+ map: brute force"],
      },
      {
        short: "Quantum",
        title: "Quantum: একটা deadline",
        body: [
          "একটা বড় quantum computer দ্রুততর guess করবে না। Shor's algorithm RSA আর elliptic curve-এর মধ্য দিয়ে একটা shortcut নেয়, যে math আপনি কার সঙ্গে কথা বলছেন প্রমাণ করে আর key-তে একমত হয়। যে machine লাগবে তার অনুমান প্রায় এক billion qubit (2012) থেকে এক million-এর নিচে (2025) পড়েছে।",
          "আজকের সেরা machine গুলোতে প্রায় 100টা উচ্চ-মানের qubit আছে। 2026 সালের একটা survey-তে, expert-রা দশ বছরের মধ্যে একটা code-ভাঙা machine-এর সম্ভাবনা মোটামুটি 28 থেকে 49%-এ রাখেন। Eve-কে জানতে হবে না: সে এখন sealed traffic record করে, পরে খোলার জন্য।",
        ],
        changes: ["+ quantum computer", "~ Eve তার copy গুলো জমা রাখে"],
      },
      {
        short: "কী সরেছে",
        title: "Quantum: fix কতদূর এগিয়েছে",
        body: [
          "শহরের অনেক অংশ ইতিমধ্যে তার key exchange বদলে ফেলেছে। December 2026 নাগাদ, Cloudflare-এ পৌঁছানো মানুষের web traffic-এর 73% hybrid X25519MLKEM768 ব্যবহার করেছে, Signal আর iMessage post-quantum, আর OpenSSH ML-KEM-কে তার default করে। ওই link গুলো এখন একটা violet lock বহন করে।",
          "Signature, card chip, grid equipment আর Bitcoin এখনো RSA আর curve-এ আছে। সরকার 2030 থেকে 2035 নাগাদ সেগুলো সরাতে চায়। Bitcoin-এ শুধু draft আছে: 3 December 2026-এ তার developer-রা January 2027-এর শেষ নাগাদ পুরো এক সেট proposal-এর প্রতিশ্রুতি দিয়েছেন। সেগুলোই বেঁকে যাওয়া আর ভেঙে যাওয়া cell গুলো।",
        ],
        callout: "Quantum হলো একমাত্র হুমকি যার জানা fix আর একটা মোটামুটি deadline আছে। বাকি কাজ হলো সবকিছু সরানো, যা বছর লাগে।",
        changes: ["+ migrate করা link গুলোতে violet lock", "+ map: quantum"],
      },
      {
        short: "Bug",
        title: "Bug: lock পাশ কাটানো",
        body: [
          "Bug গুলো math ভাঙে না; এড়িয়ে যায়। Heartbleed (2014) server memory থেকে key ফাঁস করে। অগণিত Linux server-এর একটা tool, xz-এ বসানো একটা backdoor, March 2024-এ ধরা পড়েছিল শুধু কারণ একজন engineer login গুলো আধা সেকেন্ড ধীর লক্ষ্য করেছিল।",
          "কারো কারো জন্য কোনো attacker-ই লাগে না। 19 July 2024-এ একটা ত্রুটিপূর্ণ security update 8.5 million Windows machine crash করে। যেকোনো command মেনে চলা grid equipment design অনুযায়ী একটা bug।",
        ],
        changes: ["+ একটা ত্রুটিপূর্ণ update", "+ map: bug"],
      },
      {
        short: "মানুষ",
        title: "মানুষ: ঢোকার সবচেয়ে সহজ উপায়",
        body: [
          "Mallory lock-ও ছোঁয় না। একটা phishing email 2015 সালের Ukrainian grid attack-এ attacker-দের control room দিয়েছিল। 2024 সালে British engineering firm Arup-এর সিনিয়র manager-দের একটা deepfake video call একজন employee-কে প্রায় US$25 million পাঠাতে রাজি করায়।",
          "শহরের প্রতিটা system-এর চারপাশে এমন মানুষ আছে যাদের ঠকানো, চাপ দেওয়া বা ঘুষ দেওয়া যায়, আর যারা দুর্বল password বেছে নেয় আর ভুল request অনুমোদন করে। সেটাই মানুষকে সবচেয়ে বেশি লালওয়ালা column করে।",
        ],
        changes: ["+ Mallory, একটা টোপ হাতে", "+ map: মানুষ"],
      },
      {
        short: "AI",
        title: "AI: দুই পক্ষে",
        body: [
          "AI AES বা RSA-এর মধ্য দিয়ে যাওয়ার উপায় খুঁজে পায়নি: ভালো ciphertext-এ শেখার মতো কোনো pattern নেই। এটা বদলে math-এর চারপাশে কাজ করে, টোপ আর clone করা voice লেখে, আর যে আগে দেখে তার জন্য bug খুঁজে পায়। November 2026-এ Google রিপোর্ট করে attacker-দের AI tool গুলো একটা ত্রুটি খুঁজে পেয়ে, attack লিখে, কোনো মানুষ জড়িত ছাড়া চালু করেছিল।",
          "Defender-রা একই tool ব্যবহার করে প্রথমে ত্রুটি খুঁজে ঠিক করে। December 2026-এ AI কোম্পানি গুলো ব্যবহৃত কিছু encryption সম্পর্কে নতুন তাত্ত্বিক finding রিপোর্ট করে, আর US agency গুলো তাৎক্ষণিক কোনো হুমকি নেই বলে quantum-safe math-এ দ্রুততর সরণের আহ্বান জানায়।",
        ],
        changes: ["+ Bot", "+ map: AI"],
      },
      {
        short: "Single point",
        title: "যে কয়েকটা জিনিসের উপর সব ভর করে",
        body: [
          "কিছু ব্যর্থতায় কোনো attacker লাগে না, শুধু এমন কিছু যার উপর বাকি সব নির্ভর করে। একটা ত্রুটিপূর্ণ update 2024 সালে 8.5 million PC crash করে, আর November 2026-এ মাস-পুরনো একটা bug Microsoft-এর email আর Teams প্রায় এক দিন বিশ্বব্যাপী offline নিয়ে যায়।",
          "GPS পটভূমির radio noise-এর চেয়ে দুর্বল হয়ে মাটিতে পৌঁছায়, তাই একটা jammer tower, plane আর জাহাজ নির্ভর করা সময় আর position নিয়ে যেতে পারে, আর আন্তর্জাতিক data-র 99%-এর বেশি সমুদ্রতলে cable-এ পেরোয়। Fix গুলো বিরক্তিকর আর কাজ করে: staged rollout, backup ঘড়ি আর route, বাড়তি ধারণক্ষমতা।",
        ],
        changes: ["~ GPS jammed", "~ একটা update, সর্বত্র"],
      },
      {
        short: "Map",
        title: "পুরো map",
        body: [
          "পিছিয়ে গিয়ে map পড়ুন। Brute-force column সব সবুজ: math টিকে থাকে। Quantum amber আর লাল শুধু সেখানে যেখানে নতুন math-এ সরণ শেষ হয়নি। লাল বসে আছে bug আর মানুষে, মানুষের তৈরি অংশ গুলোতে।",
          "সেটাই এক ছবিতে পুরো course। Cryptography খুব কমই দুর্বলতম কড়ি; এটা সবচেয়ে শক্তিশালী, আর attacker এটা পাশ কাটিয়ে চলে।",
        ],
        callout: "দুনিয়া ভাঙবে single কোনো নতুন machine বা algorithm নয়। এটা একই পুরনো ভুল, একে অপরের উপর নির্ভরশীল system গুলো জুড়ে পুনরাবৃত্ত।",
      },
      {
        short: "কী করা হচ্ছে",
        title: "কী করা হচ্ছে",
        body: [
          "প্রতিটা column-এ কাজ চলছে। Post-quantum algorithm গুলো standard করা হয়েছে আর rollout হচ্ছে, 2030 থেকে 2035 deadline সহ। Passkey গুলো phish করা যায় এমন password বদলায়। নতুন code এমন language-এ যায় যা পুরো memory bug-এর শ্রেণী বাদ দেয়।",
          "Update গুলো signed হয়, reproducibly তৈরি হয় আর ধাপে rollout হয়। Zero trust একটা চুরি হওয়া login-কে পুরো network খুলতে থামায়। Chat গুলো default end-to-end encrypted হয়।",
        ],
        changes: ["+ fix, column ধরে ধরে"],
      },
      {
        short: "আপনার অংশ",
        title: "আপনি কী করতে পারেন",
        body: [
          "আপনার অংশ ছোট আর লাল column গুলো কভার করে, আর US agency CISA আর UK-এর NCSC এতে একমত। আপনার email দিয়ে শুরু করুন, কারণ এটা আপনার অন্য password গুলো reset করতে পারে: একটা passkey, বা password manager থেকে একটা শক্তিশালী অনন্য password প্লাস two-step verification। তারপর অন্য account গুলোর জন্যও একই করুন, আর device গুলো automatic update হতে দিন।",
          "তাড়াহুড়োর প্রতি সন্দেহজনক হোন: phishing রিপোর্ট করুন, আর ইতিমধ্যে জানা নম্বরে আবার ডাকুন। Backup রাখুন, আর নিশ্চিত হোন lock হয়ে গেলে আপনি আপনার account গুলোতে ফিরে যেতে পারবেন।",
        ],
        changes: ["+ ছয়টা অভ্যাস"],
      },
      {
        short: "Recap",
        title: "Recap: দুনিয়া কী ভাঙবে?",
        body: [
          "Brute force কিছুই ভাঙে না, আর quantum হলো জানা একটা হুমকি যার জানা fix আছে, এখনো rollout হচ্ছে। আজ system গুলো ভাঙে bug, মানুষ আর সবাই নির্ভর করা কয়েকটা জিনিস দিয়ে, AI attack আর defense — দুটোই দ্রুত করে।",
          "দুনিয়ার scorecard: brute force টিকে থাকে; quantum বেঁকে যায় যতক্ষণ না নতুন math-এ সরণ শেষ হয়; bug আর AI বেঁকায়; মানুষ ভাঙে, তাই তাদের রক্ষা করা অভ্যাস গুলো সবচেয়ে গুরুত্বপূর্ণ।",
        ],
      },
    ],
  },
};
