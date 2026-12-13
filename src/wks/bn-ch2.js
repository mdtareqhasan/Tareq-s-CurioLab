/* Well-Kept Secrets — Bangla step text, chapter 2 (Secret Codes).
   Same shape as bn-steps.js (chapter 1); merged in src/wks/view.js. */
export const WKS_STEPS_BN_2 = {
  "caesar-to-enigma": {
    goals: [
      "Shift cipher, আর কেন 25টা key কিছুই না",
      "Letter count কীভাবে বিশাল key space ভেঙেছে",
      "One-time pad: পারফেক্ট, যদি একবার ব্যবহার হয়",
      "Enigma কীভাবে কাজ করত, আর কীভাবে পড়ল",
      "প্রতিটা ভাঙন যে শিক্ষা দেয়",
    ],
    steps: [
      {
        short: "শত্রুর হাত",
        title: "শত্রুর হাত দিয়ে একটা message",
        body: [
          "Alice একটা camp চালায়, Bob আরেকটা। তার নির্দেশগুলো একজন courier নিয়ে যায়, Eve-এর নিয়ন্ত্রণে থাকা জমির উপর দিয়ে।",
          "Eve courier-কে থামাতে পারে, চিঠিটা copy করে তাকে ছেড়ে দিতে পারে। Alice বা Bob কেউই কখনো জানবে না। একমাত্র defense হলো চিঠিটাকে Bob ছাড়া সবার কাছে পড়া অযোগ্য করে দেওয়া।",
        ],
      },
      {
        short: "Shift",
        title: "প্রতিটা অক্ষর shift করো",
        body: [
          "Roman ইতিহাসবিদ Suetonius লিখেছিলেন Julius Caesar প্রতিটা অক্ষরকে তিন ধাপ এগিয়ে থাকা অক্ষর দিয়ে বদলাতেন: A হয়ে যেত D, B হয়ে যেত E, এভাবে শেষে গিয়ে ঘুরে আবার শুরু।",
          "Bob তিন ধাপ পিছিয়ে shift করে ফেরায়। Eve, যে trick-টা জানে না, সে দেখে আবোলতাবোল।",
        ],
        changes: ["~ প্রতিটা অক্ষর তিন ধাপ নড়ে"],
      },
      {
        short: "25টা key",
        title: "মাত্র 25টা key",
        body: [
          "Shift-টাই <b>key</b>, আর কাজের key মাত্র 25টা। Eve-এর trick জানার দরকার নেই: সে প্রতিটা shift চেষ্টা করে, আর একটা পড়া যাবে শব্দের মতো করে।",
          "Pencil দিয়ে সেটা করতে মিনিট লাগে। যে cipher-এর সব key চেষ্টা করা যায়, সেটা কোনো cipher-ই নয়।",
        ],
        callout: "প্রতিটা key চেষ্টা করাকে বলে <b>brute force</b>। পরের lesson এটা নিয়ে — কীভাবে সেটাকে আশাহীন করা যায়।",
      },
      {
        short: "এলোমেলো",
        title: "পুরো alphabet এলোমেলো করো",
        body: [
          "Shift করার বদলে, Alice আর Bob 26টা অক্ষরের যেকোনো ক্রমে একমত হয়: A হয়তো Q হয়ে যেত, B হয়তো X হয়ে যেত। এটাই একটা <b>substitution cipher</b>।",
          "এখন key হলো পুরো এলোমেলো alphabet, আর তাদের সংখ্যা 26 × 25 × 24 × … × 1: প্রায় 4 × 10²⁶। কেউই কখনো হাতে সব চেষ্টা করতে পারবে না।",
        ],
        changes: ["~ key হলো পুরো একটা alphabet"],
      },
      {
        short: "অক্ষরের গণনা",
        title: "অক্ষরের আছে fingerprint",
        body: [
          "9ম শতাব্দীতে আরব পণ্ডিত <b>al-Kindi</b> key গুলো এড়ানোর একটা উপায় বর্ণনা করেছিলেন। যেকোনো ভাষায় কিছু অক্ষর বাকিগুলোর চেয়ে অনেক বেশি সাধারণ: English-এ E প্রায় আটটা অক্ষরে একটা, তারপর T, তারপর A।",
          "একটা substitution cipher অক্ষর বদলায় কিন্তু গণনা ধরে রাখে। Eve ciphertext-টা গোনে, সবচেয়ে সাধারণ চিহ্নগুলোকে E, T আর A-এর সঙ্গে মেলায়, আর crossword-এর মতো বাকিগুলো পূরণ করে।",
        ],
        callout: "বিশাল সংখ্যার key সাহায্য করেনি। Cipher তার output-এ একটা <b>pattern</b> রেখে গিয়েছিল, আর pattern-টাই তাকে ফাঁস করে দিল। এই lesson-এর প্রতিটা ভাঙনই এর একেকটা সংস্করণ।",
      },
      {
        short: "Keyword",
        title: "প্রতিটা অক্ষরে shift বদলাও",
        body: [
          "1553 সালে Giovan Battista Bellaso একটা fix প্রকাশ করেন, পরে যার কৃতিত্ব দেওয়া হয় Blaise de Vigenère-কে। একটা keyword প্রতিটা অক্ষরের জন্য আলাদা shift ঠিক করে: LEMON দিয়ে, প্রথম অক্ষর shift হয় L দিয়ে, দ্বিতীয় E দিয়ে, এভাবে বারবার ঘুরে।",
          "এখন ATTACK-এর দুটো A আলাদা অক্ষর হয়ে বের হয়, আর অক্ষরের গণনা সমতল হয়ে যায়। তিন শতাব্দী ধরে এর ডাকনাম ছিল: ভেদ করা যায় না এমন cipher।",
        ],
        changes: ["~ একটা keyword অক্ষর ধরে ধরে shift ঠিক করে"],
      },
      {
        short: "পুনরাবৃত্তি",
        title: "Keyword-টা বারবার আসে",
        body: [
          "এর দুর্বলতা হলো পুনরাবৃত্তি। কোনো সাধারণ শব্দ যখন keyword-এর একই অংশের সঙ্গে দুবার মেলে, একই cipher অক্ষর দুবার আসে, আর তাদের মধ্যেকার ফাঁক keyword-এর দৈর্ঘ্যের একটা গুণিতক হয়।",
          "Friedrich Kasiski 1863 সালে পদ্ধতিটা প্রকাশ করেন (Charles Babbage আগেই খুঁজে পেয়ে চুপ ছিলেন)। Eve একবার keyword-এর পাঁচটা অক্ষর জানলে, message-টা শুধু পাঁচটা Caesar cipher, আর প্রতিটাই অক্ষরের গণনায় পড়ে যায়।",
        ],
      },
      {
        short: "One-time pad",
        title: "Message-এর সমান লম্বা key",
        body: [
          "Key-টাকে message-এর সমান লম্বা করুন, সত্যিই random, আর কখনো আবার ব্যবহার করবেন না। এটাই <b>one-time pad</b>। Gilbert Vernam 1919 সালে এর একটা machine patent করেন, আর Joseph Mauborgne-কে সাধারণত key সত্যিই random হতে হবে বলে জোর দেওয়ার কৃতিত্ব দেওয়া হয়। 1949 সালে Claude Shannon প্রমাণ করেন Eve-এর যত computing-ই থাকুক, এটা ভাঙা যায় না।",
          "কারণটা সহজ: ঠিক pad দিয়ে, একই ciphertext ওই দৈর্ঘ্যের যেকোনো message হিসেবে পড়া যায়। Eve-এর পক্ষে বলার উপায় নেই কোনটা আসল।",
        ],
        callout: "<b>একবার</b> — এটাই পুরো কথা। 1942 সালে একটা Soviet কারখানা হাজার হাজার pad page দুবার ছাপে, আর 1943 সাল থেকে US-এর Venona project সেই পুনরাবৃত্তি ব্যবহার করে বছরের পর বছর message পড়ে।",
        changes: ["~ একটা random key, message-এর সমান লম্বা, একবার ব্যবহার"],
      },
      {
        short: "Enigma",
        title: "Enigma: প্রতিটা অক্ষর বদলে দেওয়া machine",
        body: [
          "একটা সেনাবাহিনীতে প্রতিটা message-এর সমান লম্বা pad পৌঁছে দেওয়া কঠিন। 1930-এর দশকে Germany বদলে <b>Enigma</b> ব্যবহার করে: একটা key চাপুন আর একটা lamp cipher অক্ষর জ্বালায়। ভেতরের rotor গুলো প্রতিটা key press-এর সঙ্গে ধাপে ধাপে এগোয়, তাই প্রতিটা অক্ষর আলাদা উপায়ে এলোমেলো হয়।",
          "পাঁচটা থেকে তিনটা rotor বেছে নেওয়া, তাদের শুরুর অবস্থান আর দশটা plugboard cable মিলিয়ে প্রায় 1.6 × 10²⁰ setting হলো, প্রতিদিন বদলানো।",
        ],
        changes: ["+ Alice-এর ডেস্কে Enigma"],
      },
      {
        short: "ভাঙন",
        title: "Pattern আর মানুষ দিয়ে ভাঙন",
        body: [
          "December 1932-এ Polish mathematician <b>Marian Rejewski</b> math দিয়ে Enigma-এর wiring বের করে ফেলেন, আর July 1939-এ Poland তার কাজ Britain আর France-এর সঙ্গে ভাগ করে নেয়। Bletchley Park-এ Alan Turing <b>bombe</b> বানান, একটা machine যা setting গুলো দিয়ে দৌড়ে যেত।",
          "তারা কখনো সব 10²⁰ চেষ্টা করেনি। Enigma কখনো একটা অক্ষরকে নিজের মধ্যেই পরিণত করত না, আর operator-রা আবহাওয়ার রিপোর্টের মতো পূর্বানুমেয় শব্দ পাঠাত। প্রতিটা অনুমান করা শব্দ বেশির ভাগ setting বাদ দিত, আর bombe বাকিগুলো পরীক্ষা করত।",
        ],
        changes: ["+ bombe"],
      },
      {
        short: "শিক্ষা",
        title: "সব ভাঙনের মিল কোথায়",
        body: [
          "Caesar পড়ল brute force-এ। Substitution আর keyword পড়ল output-এর pattern-এ। Pad গুলো পড়ল যখন key আবার ব্যবহার হলো, আর Enigma pattern আর অভ্যাস — দুটোতেই। এগুলোর কোনোটারই শত্রুর design চুরি করার দরকার হয়নি: তারা ধরে নিয়েছিল design জানা আছে, যেমন Auguste Kerckhoffs 1883 সালে পরামর্শ দিয়েছিলেন।",
          "Modern cipher তৈরি এমনভাবে যাতে তাদের output-এ <b>কোনো pattern-ই না থাকে</b>, আর বাকি একমাত্র attack হলো key চেষ্টা করা। পরের lesson দেখায় key কত বড় হতে হবে।",
        ],
        callout: "পরবর্তী: <b>Keys &amp; Brute Force</b> — 56 ঘণ্টায় পড়ে যাওয়া 56-bit key থেকে কোনোদিনই পড়বে না এমন একটায়।",
      },
      {
        short: "Recap",
        title: "Recap",
        body: [
          "একটা cipher যে-ই সেটা বহন করুক, তার কাছ থেকে message লুকায়। দুই হাজার বছরে প্রতিটা নতুন cipher-এর আগেরটার চেয়ে বেশি key ছিল, আর প্রতিটাই ভেঙেছে যা ফাঁস হয়ে বেরিয়েছে তা দিয়ে: অক্ষরের গণনা, পুনরাবৃত্তি, আবার ব্যবহৃত pad, পূর্বানুমেয় মানুষ।",
          "Computer-এর আগের cipher গুলোর scorecard: প্রায় সবই এগুলো ভাঙে। ব্যতিক্রম হলো one-time pad, ঠিক একবার ব্যবহার করলে, যা আজও পারফেক্ট আর আজও অবাস্তব।",
        ],
      },
    ],
  },
  "keys-brute-force": {
    goals: [
      "শুধু key-টাই কেন গোপন",
      "প্রতিটা bit কীভাবে কাজ দ্বিগুণ করে",
      "DES কীভাবে উদ্দেশ্য-বানানো machine-এ পড়ল",
      "2¹²⁸ আসলে কত বড়",
      "AI আর quantum কী বদলায়, আর কী বদলায় না",
    ],
    steps: [
      {
        short: "Lock করা বাক্স",
        title: "শত্রুর হাতে একটা lock করা বাক্স",
        body: [
          "Eve Alice-এর একটা encrypt করা file copy করেছে। এটা একটা lock করা বাক্স যা সে বছরের পর বছর রেখে দিতে পারে, আর কেউ টেরও পাবে না সে এর সঙ্গে কী করছে।",
          "Alice-এর হাতে এখনো key আছে। এই lesson-এর সবকিছু একটা প্রশ্ন নিয়ে: Eve-এর সেটা খুঁজতে কত সময় লাগবে?",
        ],
      },
      {
        short: "শুধু key",
        title: "শুধু key-টাই গোপন",
        body: [
          "যেসব cipher দুনিয়াকে রক্ষা করে, সেগুলো public। DES আর AES কীভাবে কাজ করে কেউ পড়তে পারে, আর গবেষকরা ক্যারিয়ার কাটান সেগুলো attack করতে। এটা ইচ্ছে করেই: Kerckhoffs-এর 1883 সালের নিয়ম বলে, শত্রু key ছাড়া সব জানলেও একটা system নিরাপদ থাকতে হবে।",
          "তাই key-টাই পুরো defense। Cipher কোনো pattern না রাখলে, Eve-এর হাতে একটা চালই থাকে: key চেষ্টা করতে করতে যতক্ষণ না একটা বাক্স খোলে।",
        ],
        callout: "প্রতিটা key চেষ্টা করাকে বলে <b>brute force</b>। শেষ পর্যন্ত এটা সবসময় কাজ করে। একমাত্র প্রশ্ন হলো শেষটা কতদূর।",
      },
      {
        short: "দ্বিগুণ",
        title: "প্রতিটা bit কাজ দ্বিগুণ করে",
        body: [
          "তিন digit-এর একটা bike lock-এর 1,000 combination, আর ধৈর্যশীল চোর সব চেষ্টা করে। একটা key হলো bit-এ লেখা একটা সংখ্যা, আর প্রতিটা বাড়তি bit key-র সংখ্যা দ্বিগুণ করে।",
          "16 bit-এ 65,536 key। 32 bit-এ, প্রায় 4.3 billion। যোগ করা প্রতিটা bit Eve-এর কাজ দ্বিগুণ করে, অথচ Alice-এর কাজ প্রায় বদলায় না।",
        ],
      },
      {
        short: "DES",
        title: "DES (1977): 56 bit",
        body: [
          "1977 সালে US <b>DES</b>-কে তার standard cipher করে। এর key-তে ছিল 56 bit: 72,057,594,037,927,936 সম্ভাব্য key, প্রায় 72 quadrillion।",
          "তখনও Whitfield Diffie আর Martin Hellman সতর্ক করেছিলেন প্রায় $20 million খরচের একটা বিশেষ machine এক দিনে সব খুঁজে ফেলতে পারে। Computer দ্রুততর আর সস্তা হতে থাকল। Key 56 bit-ই রয়ে গেল।",
        ],
        changes: ["~ বাক্সটা DES দিয়ে lock করা"],
      },
      {
        short: "Deep Crack",
        title: "Deep Crack (1998)",
        body: [
          "1998 সালে Electronic Frontier Foundation <b>Deep Crack</b> বানায়, custom chip-এর একটা machine যা DES key চেষ্টা ছাড়া কিছুই করত না, $250,000-এর নিচে। এটা প্রতি সেকেন্ডে 88 billion-এর বেশি key চেষ্টা করে, আর July-এ 56 ঘণ্টায় একটা DES key খুঁজে পায়।",
          "এর চতুর হওয়ার দরকার হয়নি। এটা key চেষ্টা করেছে, দ্রুত, যতক্ষণ না একটা কাজ করে।",
        ],
        callout: "January 1999-এ, Deep Crack আর হাজার হাজার স্বেচ্ছাসেবকের computer 22 ঘণ্টা 15 মিনিটে একটা DES key খুঁজে পায়। DES শীঘ্রই অবসরে যায়।",
        changes: ["~ Eve-এর computer Deep Crack হয়ে যায়", "~ বাক্স খুলে যায়"],
      },
      {
        short: "AES",
        title: "AES (2001): 128 bit",
        body: [
          "2001 সালে, একটা public প্রতিযোগিতার পর, US <b>AES</b> গ্রহণ করে, design করেছিলেন দুজন Belgian cryptographer। এর সবচেয়ে ছোট key-তে 128 bit আছে।",
          "সেটা DES-এর চেয়ে 72 bit বেশি। প্রতিটা কাজ দ্বিগুণ করে, তাই key আছে 2⁷² গুণ বেশি: মোট প্রায় 3.4 × 10³⁸।",
        ],
        changes: ["~ বাক্সটা AES দিয়ে lock করা"],
      },
      {
        short: "কত বড়?",
        title: "2¹²⁸ কত বড়?",
        body: [
          "কল্পনা করুন এক billion computer, প্রতিটা প্রতি সেকেন্ডে এক billion key চেষ্টা করছে। সেটা প্রতি সেকেন্ডে 10¹⁸ চেষ্টা, Deep Crack-এর চেয়ে লক্ষ গুণ দ্রুত।",
          "তবু প্রতিটা AES-128 key চেষ্টা করতে প্রায় 10 trillion বছর লাগবে, যা মহাবিশ্বের বয়সের প্রায় 780 গুণ। গড়ে Eve key-টা পায় মাঝামাঝি সময়ে: প্রায় 390 মহাবিশ্ব-জীবন।",
        ],
      },
      {
        short: "সব জায়গায়",
        title: "AES সব জায়গায়",
        body: [
          "দ্রুত আর টিকে থাকায়, AES এখন দুনিয়ার বেশির ভাগ data lock করে: Wi-Fi, ফোন আর laptop-এর storage, আর একটা HTTPS connection তৈরি হয়ে গেলে তার bulk অংশ।",
          "শেষ পনেরো বছরে তৈরি বেশির ভাগ processor-এ AES chip-এই তৈরি, তাই ব্যবহার করতে প্রায় কিছুই খরচ হয় না।",
        ],
      },
      {
        short: "AI?",
        title: "AI কি দ্রুত guess করতে পারে?",
        body: [
          "AI pattern খুঁজতে খুবই ভালো। কিন্তু ভালো ciphertext-এ খোঁজার মতো কোনো pattern নেই: প্রতিটা key সমান সম্ভাব্য, তাই চতুর guess অন্ধ guess-এর চেয়ে ভালো নয়।",
          "Key চেষ্টা করা একটা AI শুধু আরেকটা computer যা key চেষ্টা করছে। Attacker-দের AI যেখানে সাহায্য করে তা cipher-এর চারপাশে: bug খোঁজা, key চুরি করা, আর মানুষের password guess করা। সেগুলো course-এ পরে আসবে।",
        ],
        changes: ["+ Bot"],
      },
      {
        short: "Quantum?",
        title: "Quantum computer পারে?",
        body: [
          "<b>Grover's algorithm</b> চালানো একটা quantum computer সাধারণ ধাপের সংখ্যার প্রায় বর্গমূল সংখ্যক ধাপে key খুঁজতে পারবে: AES-128-এর জন্য কাগজে প্রায় 2⁶⁴।",
          "সেই ধাপগুলো ধীর আর একটার পর একটা চলতে হবে, তাই 2⁶⁴-ও একটা বিশাল কাজ, আর NIST এখনো AES-128-কে quantum attack-এর বিরুদ্ধে নিরাপদ মনে করে। বাড়তি margin-এর জন্য, অনেক system AES-256 ব্যবহার করে, যা Grover-এর জন্যও 2¹²⁸ ধাপ রেখে যায়।",
        ],
        callout: "Quantum computer symmetric cipher-এর চেয়ে public-key lock-কে অনেক বেশি হুমকি দেয়। সেই গল্প module 12 আর 13-এ।",
        changes: ["+ একটা quantum computer"],
      },
      {
        short: "Recap",
        title: "Recap",
        body: [
          "Cipher কোনো pattern না রাখলে, একমাত্র attack হলো key চেষ্টা করা, আর প্রতিটা bit কাজ দ্বিগুণ করে। 56 bit $250,000-এর machine-এ 1998 সালে পড়ে গেল। 128 bit আছে এমন প্রতিটা computer-এর নাগালের বাইরে।",
          "Scorecard: brute force আর AI 128-bit key ছুঁতে পারে না, আর একটা quantum computer কাগজে শুধু bit অর্ধেক করে (বাড়তি margin-এর জন্য AES-256)। আসল attack key-টা পাশ কাটায়: সেটা চুরি করে, বা যে password থেকে এসেছে তা guess করে।",
        ],
      },
    ],
  },
  "block-modes": {
    goals: [
      "Cipher-এর কেন mode দরকার",
      "ECB কীভাবে pattern ফাঁস করে",
      "Chaining আর counting কীভাবে সেগুলো লুকায়",
      "একটা number কেন কখনো আবার ব্যবহার করা উচিত নয়",
      "Encryption-এর সঙ্গে কেন seal-ও দরকার (AEAD)",
    ],
    steps: [
      {
        short: "একটা ছবি",
        title: "Encrypt করার একটা ছবি",
        body: [
          "Computer-এর কাছে একটা ছবি শুধু byte। এখানকার প্রতিটা tile রঙের কয়েকটা byte-এর প্রতিনিধিত্ব করে।",
          "AES ঠিক <b>16 byte একবারে</b> encrypt করে, একটা block। এর বেশি কিছু কাটতে হয় block-এ, আর সেগুলো সামলানোর নিয়মটাকে বলে <b>mode</b>। Mode-টা cipher-এর মতোই গুরুত্বপূর্ণ প্রমাণিত হয়।",
        ],
      },
      {
        short: "ECB",
        title: "একবারে এক block",
        body: [
          "স্পষ্ট নিয়ম: প্রতিটা block আলাদা আলাদা encrypt করো, একই key দিয়ে। ওই mode-কে বলে <b>ECB</b>, electronic codebook-এর জন্য, কারণ এটা কাজ করে একটা দৈত্যাকার code book-এর মতো যেখানে সম্ভাব্য প্রতিটা block-এর একটা করে entry আছে।",
          "প্রতিটা block এলোমেলো রঙ হয়ে বের হয়। প্রতিটা, একা একাই, পড়া যায় না।",
        ],
        changes: ["+ encrypt করা ছবি"],
      },
      {
        short: "একই ভিতর, একই বাইর",
        title: "একই block ভিতরে, একই block বাইরে",
        body: [
          "এখন পিছিয়ে যান। plain আকাশের প্রতিটা block একই scrambled block-এ পরিণত হয়। তেমনি black-এর প্রতিটা block, আর white-এর প্রতিটা block। রং গুলো ভুল, কিন্তু <b>আকৃতিটা বেঁচে থাকে</b>।",
          "Eve key ছাড়াই বাইরের রেখা (outline) জেনে যায়। এটা সেই একই flaw যা substitution cipher ভেঙেছিল: যা বের হয় তা ভেতরে যা গেল তার pattern ধরে রাখে।",
        ],
        callout: "ECB mode-এ encrypt করা একটা penguin-এর ছবি cryptographer-দের মধ্যে বিখ্যাত, ECB কখনো ব্যবহার করা উচিত নয় কেন তার সবচেয়ে পরিষ্কার উদাহরণ হিসেবে।",
      },
      {
        short: "আসল ফাঁস",
        title: "এটা আসল secret-ও ফাঁস করে",
        body: [
          "2013 সালে Adobe গ্রাহকদের password-এর একটা database হারায়। সেগুলো hash করা ছিল না, encrypt করা ছিল ECB mode-এ একটা block cipher দিয়ে, তাই একই password সবসময় একই ciphertext দিত।",
          "কারো key দরকার হয়নি। হাজার হাজার account সবচেয়ে সাধারণ ciphertext গুলো ভাগ করত, আর পাশে plain text-এ জমা password hint গুলো উত্তর ফাঁস করে দিত।",
        ],
        callout: "2020 সালে Citizen Lab-এর গবেষকরা খুঁজে পান Zoom meeting-এর audio আর video AES দিয়ে ECB mode-এ encrypt করছিল। কয়েক সপ্তাহের মধ্যে Zoom AES-GCM-এ সরে যাওয়ার ঘোষণা দেয়, যে mode-এর সঙ্গে নিচে পরিচয় হবে।",
      },
      {
        short: "সরা block",
        title: "Mallory block নাড়াতে পারে",
        body: [
          "প্রতিটা block আলাদা দাঁড়িয়ে থাকায়, Mallory পুরো block কেটে message গুলোর মধ্যে চিটিয়ে দিতে পারে, সেগুলো না পড়েই।",
          "ধরুন একটা payment দুটো block, কে আর কত। Mallory আজকের “কে”-টা রেখে গত সপ্তাহের বড় payment থেকে “কত”-র block চিটিয়ে দেয়। দুটোই নিখুঁতভাবে decrypt হয়, আর bank কিছুই ভুল দেখে না।",
        ],
        changes: ["+ Mallory"],
      },
      {
        short: "CBC",
        title: "Block গুলো শিকল করো (CBC)",
        body: [
          "Fix হলো প্রতিটা block-কে আগেরটার উপর নির্ভরশীল করা। <b>CBC</b> (cipher block chaining)-এ, AES-এ যাওয়ার আগে প্রতিটা block আগের encrypted block-এর সঙ্গে মেশানো হয়। প্রথম block মেশানো হয় একটা নতুন random মান, IV-এর সঙ্গে।",
          "এখন দুটো একই block আলাদা হয়ে বের হয়, আর একই ছবি দুবার পাঠালে প্রতিবার আলাদা দেখায়। Penguin চলে গেছে।",
        ],
        changes: ["~ ECB → CBC", "− Mallory"],
      },
      {
        short: "CTR",
        title: "বা গুনো (CTR)",
        body: [
          "আরেক উপায়: ছবিটাকে AES-এর মধ্য দিয়ে মোটেও পাঠাবেন না। বদলে একটা <b>counter</b> encrypt করুন (একবার ব্যবহৃত সংখ্যা, তারপর 1, 2, 3…) এলোমেলো দেখানো byte-এর একটা stream বানাতে, আর সেই stream ছবিতে মেশান।",
          "এটাই <b>CTR</b> (counter) mode। Block গুলো একে অপরের জন্য অপেক্ষা করে না, তাই দ্রুত। এটা AES দিয়ে বানানো one-time pad-এর মতো কাজ করে।",
        ],
        changes: ["~ CBC → CTR"],
      },
      {
        short: "আবার সংখ্যা",
        title: "সংখ্যাটা কখনো আবার ব্যবহার করো না",
        body: [
          "One-time pad-এর মতোই, CTR-এর একটা নিয়ম: একই key দিয়ে একই সংখ্যা দুবার ব্যবহার করো না। দুটো ছবি একটা সংখ্যা ভাগ করলে, তারা একটা keystream ভাগ করে।",
          "দুটো ciphertext একসঙ্গে মেশালে keystream বাতিল হয়ে যায়। যা পড়ে থাকে তা হলো দুটো ছবি একসঙ্গে মেশানো, আর দুটো আকৃতিই দেখা যায়। 2017 সালে Wi-Fi-র উপর KRACK attack কাজ করেছিল device গুলোকে এই সংখ্যাগুলো আবার ব্যবহার করতে ঠকিয়ে।",
        ],
        changes: ["~ দ্বিতীয় ছবি, একই সংখ্যা"],
      },
      {
        short: "Seal নেই",
        title: "Encrypt মানেই sealed নয়",
        body: [
          "সঠিকভাবে ব্যবহার করলেও, CBC আর CTR শুধু লুকায়। তারা বদল লক্ষ্য করে না। CTR-এ, ciphertext-এর একটা bit উল্টালে message-এর ঠিক একই bit উল্টে যায়।",
          "Mallory message-টা জানে না। কিন্তু amount কোথায় বসে আছে অনুমান করতে পারলে, সে একটা bit উল্টিয়ে “$10”-কে “$90” করে দিতে পারে, আর সেটা কোনো অভিযোগ ছাড়াই decrypt হয়।",
        ],
        changes: ["+ Mallory একটা bit উল্টায়"],
      },
      {
        short: "AEAD",
        title: "একসঙ্গে lock আর seal (AEAD)",
        body: [
          "Modern mode দুটো কাজই একসঙ্গে করে। <b>AES-GCM</b> আর <b>ChaCha20-Poly1305</b> CTR-এর মতো encrypt করে আর key আর প্রতিটা byte থেকে হিসাব করা একটা ছোট tag-ও যোগ করে। একটা bit বদলালেই tag আর মেলে না, তাই message ফেলে দেওয়া হয়।",
          "একে বলে <b>authenticated encryption</b> (AEAD)। 2018 সাল থেকে, TLS 1.3 — HTTPS-এর যে সংস্করণ এখন বেশির ভাগ connection ব্যবহার করে — আর কিছুই অনুমোদন করে না।",
        ],
        callout: "এমন একটা seal কীভাবে কাজ করে, আর seal কীভাবে ভুল গেছে — সেটাই <b>Tamper Seals</b> lesson।",
        changes: ["~ CTR → GCM: encryption প্লাস একটা tag"],
      },
      {
        short: "Recap",
        title: "Recap",
        body: [
          "একটা cipher block নিয়ে কাজ করে, আর mode ঠিক করে block গুলো কীভাবে যুক্ত হবে। ECB ছবিটা ধরে রাখে আর block নাড়াতে দেয়। CBC আর CTR সেটা লুকায়, যতক্ষণ একটা সংখ্যা কখনো আবার ব্যবহার না হয়। AEAD mode সেটা লুকায় আর seal করে।",
          "Scorecard: ভালো mode-এ AES brute force আর AI-এর বিরুদ্ধে টিকে থাকে। আসল ব্যর্থতাগুলো bug: ভুল mode, বা দুবার ব্যবহৃত সংখ্যা।",
        ],
      },
    ],
  },
  "hashing": {
    goals: [
      "Hash কী: নির্দিষ্ট আকারের fingerprint",
      "Avalanche আর একমুখী",
      "Download যাচাই করা, আর তার দুর্বল জায়গা",
      "Collision: MD5 আর SHA-1 কেন পড়ল",
      "Hash কোথায় দুনিয়াকে ধরে রেখেছে",
    ],
    steps: [
      {
        short: "Fingerprint",
        title: "Data-র জন্য একটা fingerprint",
        body: [
          "একটা <b>hash function</b> যেকোনো input নেয়, একটা শব্দ বা পুরো একটা film, আর একটা ছোট, নির্দিষ্ট আকারের ফলাফল তৈরি করে যাকে বলে <b>hash</b> বা <b>digest</b>। SHA-256 সবসময় 256 bit দেয়, 64টা hexadecimal digit হিসেবে লেখা।",
          "একই input সবসময় একই hash দেয়। কোনো key নেই: যে কেউ এটা হিসাব করতে পারে, আর যে কেউ যাচাই করতে পারে।",
        ],
      },
      {
        short: "Avalanche",
        title: "একটা অক্ষর বদলাও, সবকিছু বদলাও",
        body: [
          "“hello”-র শেষ অক্ষর “hellp”-এ বদলালে hash সম্পূর্ণ আলাদা হয়ে যায়। একটু আলাদা নয়: 256 bit-এর প্রায় অর্ধেক উল্টে যায়, আর দুটোর মধ্যে কোনো দৃশ্যমান যোগসূত্র নেই।",
          "এটাই <b>avalanche effect</b>। মানে কাছাকাছি input গুলো একে অপরের কোনো ইঙ্গিত দেয় না, তাই কাজ করার মতো কোনো pattern নেই।",
        ],
        changes: ["~ একটা অক্ষর বদলেছে"],
      },
      {
        short: "একমুখী",
        title: "ফেরার পথ নেই",
        body: [
          "শুধু একটা hash দেওয়া হলে, input-এ ফিরে যাওয়ার কোনো উপায় নেই। Function তথ্য ফেলে দেয় আর বাকিটা ঘেঁটে দেয়, তাই একমাত্র পথ হলো input guess করে প্রতিটা hash করা।",
          "লম্বা বা random input-এর জন্য, সেটা আশাহীন। ছোট, মানুষ-বেছে-নেওয়া একটার জন্য, যেমন একটা password, guess কাজ করতে পারে। তাই password-এর বিশেষ যত্ন দরকার, module 06-এ।",
        ],
      },
      {
        short: "Download",
        title: "Download যাচাই করা",
        body: [
          "Software প্রায়ই একটা <b>mirror</b> থেকে download হয়, অন্য কারো চালানো একটা copy। Project তার নিজের site-এ file-এর hash প্রকাশ করে। Download করার পর, Alice তার copy hash করে তুলনা করে।",
          "Mallory mirror-এ file বদলে দিলে, এমনকি এক byte-ও, hash মিলবে না, আর Alice জানে এটা চালাবেন না।",
        ],
        changes: ["+ একটা mirror আর project-এর site", "+ Mallory file বদলায়"],
      },
      {
        short: "কোথা থেকে?",
        title: "Hash কোথা থেকে এল তার উপরই নির্ভরশীল",
        body: [
          "Mallory project-এর site-এ hash-ও বদলাতে পারলে, যাচাই পাশ করে যায়: একটা খারাপ file, মিলে যাওয়া খারাপ hash সহ।",
          "February 2016-এ Linux Mint-এর সঙ্গে এটাই ঘটেছিল। Attacker তার website-এ ঢুকে পড়ে, download link গুলো backdoor-সহ একটা সংস্করণের দিকে ঘুরিয়ে দেয়, আর প্রকাশিত checksum গুলোও বদলে দেয়। মানুষ টের পায় কারণ অন্য জায়গায় checksum-এর copy মিলছিল না।",
        ],
        callout: "Fix হলো hash-টা এমন key দিয়ে sign করা যা শুধু project-এর আছে। সেটাই একটা <b>digital signature</b>, module 03-এ।",
        changes: ["~ site-টাও hack হয়েছে"],
      },
      {
        short: "কবুতরের খোপ",
        title: "Collision থাকতেই হবে",
        body: [
          "সম্ভাব্য input অসীম কিন্তু সম্ভাব্য hash মাত্র 2²⁵⁶, তাই কিছু আলাদা input-কে একই hash ভাগ করতেই হবে। একই hash-ওয়ালা দুটো input হলো একটা <b>collision</b>।",
          "সেগুলো আছেই, কিন্তু একটা খুঁজে পাওয়া আরেক কথা। Birthday effect-এর কারণে (23 জনের একটা ঘরে দুজনের সম্ভবত জন্মদিন মেলে) একটা খোঁজে 2²⁵⁶-এর প্রায় বর্গমূল সংখ্যক চেষ্টা লাগে: 2¹²⁸। সেটা নাগালের বাইরে।",
        ],
        changes: ["− download", "+ দুটো input"],
      },
      {
        short: "MD5",
        title: "MD5 পড়ে (2004)",
        body: [
          "পুরনো hash গুলো ছোট ছিল আর ত্রুটি ছিল। <b>MD5</b> 128 bit দেয়। August 2004-এ Xiaoyun Wang আর তার সহকর্মীরা দেখান কীভাবে দ্রুত MD5 collision বানানো যায়, আর পরের কাজ attacker-দের দুটো file-এরই বেশির ভাগ বেছে নিতে দেয়।",
          "2012 সালে <b>Flame</b> spy malware একটা MD5 collision ব্যবহার করে একটা Microsoft code-signing certificate জাল করে, যাতে Windows এটাকে আসল Microsoft software মনে করে।",
        ],
        changes: ["~ SHA-256 → MD5"],
      },
      {
        short: "SHA-1",
        title: "SHA-1 পড়ে (2017)",
        body: [
          "<b>SHA-1</b> 160 bit দেয় আর প্রায় সর্বত্র MD5-এর বদলে এসেছিল। February 2017-এ Google আর CWI Amsterdam <b>SHAttered</b> প্রকাশ করে: একই SHA-1 hash-ওয়ালা দুটো আলাদা PDF file।",
          "এতে প্রায় 9 quintillion SHA-1 হিসাব লাগে (2⁶³), মোটামুটি 6,500 বছর processor time প্লাস 110 বছর graphics-chip time। ব্যয়বহুল, কিন্তু একটা বড় কোম্পানি বা সরকারের নাগালের মধ্যে।",
        ],
        changes: ["~ MD5 → SHA-1"],
      },
      {
        short: "SHA-256",
        title: "আজকের SHA-256",
        body: [
          "<b>SHA-256</b> 256 bit দেয়, আর কেউ কোনো collision খুঁজে পায়নি। সেরা জানা উপায় এখনো প্রায় 2¹²⁸ চেষ্টা, 128-bit key-র একই দেয়াল।",
          "সম্পূর্ণ আলাদা design-এর backup হিসেবে, NIST 2015 সালে <b>SHA-3</b>-ও standard করেছে। SHA-256 কখনো দুর্বল হলে, বদলি তৈরি আছে।",
        ],
        changes: ["~ SHA-1 → SHA-256"],
      },
      {
        short: "সব জায়গায়",
        title: "Hash কোথায় দুনিয়াকে ধরে রেখেছে",
        body: [
          "Hash সব জায়গায়, বেশির ভাগই অদৃশ্য। Git প্রতিটা commit-কে একটা hash দিয়ে নাম দেয়। ভালোভাবে চালানো website password ধীর, salt-যুক্ত hash হিসেবে জমা রাখে। একটা digital signature file-এর hash sign করে, file-টাকে নিজে নয়।",
          "আর প্রতিটা Bitcoin block-এ আগের block-এর hash থাকে, তাই একটা পুরনো block বদলালে তার পরের প্রতিটা hash বদলে যেত। সেই শিকলটাই module 09-এর বিষয়।",
        ],
      },
      {
        short: "Recap",
        title: "Recap",
        body: [
          "একটা hash হলো নির্দিষ্ট আকারের fingerprint: যেকোনো বদল এটাকে সম্পূর্ণ বদলে দেয়, আর এটাকে পেছনে চালানো যায় না। এটা বদলানো file ধরে ফেলে, যতক্ষণ fingerprint-টা এমন কোথাও থেকে আসে যেখানে Mallory পৌঁছাতে পারে না। MD5 আর SHA-1 collision-এ পড়েছে; SHA-256 টিকে আছে।",
          "Scorecard: SHA-256 brute force, AI আর quantum computer-এর বিরুদ্ধে টিকে থাকে, যেগুলো শুধু খোঁজটাকে modestভাবে দ্রুত করে। এটাকে বেঁকায় পুরনো hash ব্যবহারে রেখে দেওয়া, আর ভুল জায়গা থেকে নেওয়া fingerprint।",
        ],
      },
    ],
  },
  "tamper-seals": {
    goals: [
      "Plain hash কেন seal নয়",
      "MAC আর HMAC",
      "Seal কীভাবে ফাঁস হয়: timing আর replay",
      "Seal করার ক্রম কেন জরুরি (AEAD)",
      "Shared-key seal কী প্রমাণ করতে পারে না",
    ],
    steps: [
      {
        short: "Sealed নয়",
        title: "Encrypt মানেই sealed নয়",
        body: [
          "Alice তার bank-কে একটা encrypt করা payment পাঠায়। মাঝখানে থাকা Mallory সেটা পড়তে পারে না। কিন্তু শেষ lesson যেমন দেখিয়েছে, সে তবু তাতে bit উল্টাতে পারে, আর counter mode-এ একটা উল্টানো bit ঠিক সেখানে গিয়ে পড়ে যেখানে সে লক্ষ্য করে।",
          "Bank “PAY BOB $90” decrypt করে, আর বদলানো হয়েছিল বলার কোনো উপায় নেই। একটা message লুকানো আর বদল থেকে রক্ষা করা — দুটো আলাদা কাজ।",
        ],
      },
      {
        short: "Hash?",
        title: "Hash একা seal করে না",
        body: [
          "Idea: Alice তার message-এর SHA-256 hash যোগ করে দেয়, আর bank সেটা যাচাই করে। Message-এর যেকোনো বদল তার hash বদলে দেয়।",
          "কিন্তু যে কেউ SHA-256 হিসাব করতে পারে, Mallory সহ। সে message বদলায়, তার জন্য নতুন hash হিসাব করে, আর সেটা যোগ করে দেয়। Bank-এর যাচাই পাশ করে যায়।",
        ],
        changes: ["+ একটা যোগ করা hash"],
      },
      {
        short: "MAC",
        title: "একটা secret মেশাও: একটা MAC",
        body: [
          "Fix হলো একটা secret। Alice আর bank একটা key ভাগ করে, আর tag হিসাব করা হয় key আর message দুটো একসঙ্গে নিয়ে। এটাই একটা <b>message authentication code</b>, বা MAC।",
          "Mallory message বদলাতে তবু পারে, কিন্তু key ছাড়া সে এমন tag বানাতে পারে না যা মিলবে। Bank tag আবার হিসাব করে, দেখে মিলছে না, আর message ফেলে দেয়।",
        ],
        changes: ["+ Alice আর bank-এর ভাগ করা একটা key", "~ tag-এর জন্য key লাগবে"],
      },
      {
        short: "একটা ছিদ্র",
        title: "স্পষ্ট MAC-এর একটা ছিদ্র আছে",
        body: [
          "সবচেয়ে সহজ MAC হলো key আর message একসঙ্গে hash করা। MD5, SHA-1 বা SHA-256 দিয়ে সেটা একটা ভুল। এই hash গুলো একটা message chunk ধরে ধরে পড়ে আর chunk থেকে chunk-এ একটা চলমান state বহন করে, আর চূড়ান্ত hash <i>সেই</i> state-ই।",
          "তাই Mallory সেখান থেকে তুলতে পারে যেখানে hash শেষ হয়েছিল: শেষে আরও লেখা যোগ করে hash করতে থাকলে, key না জেনেই লম্বা message-এর জন্য একটা বৈধ tag পেয়ে যায়। 2009 সালে Thai Duong আর Juliano Rizzo দেখান Flickr-এর API signature এভাবে জাল করা যায়।",
        ],
        changes: ["~ tag = hash(key + message)"],
      },
      {
        short: "HMAC",
        title: "HMAC: দুবার hash",
        body: [
          "<b>HMAC</b>, 1996 সালে প্রকাশিত, দুবার hash করে: একবার key আর message দিয়ে, তারপর আবার key আর সেই ফলাফল দিয়ে। ভেতরের hash-এর শেষ state বাইরেরটার ভেতরে পুঁতে দেওয়া থাকে, তাই Mallory-র এগিয়ে যাওয়ার কিছুই থাকে না।",
          "HMAC সব জায়গায়: TLS-এ, website গুলো হাতে দেওয়া signed link আর token-এ, আর app গুলো তাদের server-এ পাঠানো request-এ।",
        ],
        changes: ["~ tag = HMAC(key, message)"],
      },
      {
        short: "Timing",
        title: "Seal যাচাই করা ফাঁস করতে পারে",
        body: [
          "একটা অসতর্ক যাচাই tag-টা এক byte করে তুলনা করে আর প্রথম ভুল byte-এ থেমে যায়। প্রথম byte থেকেই ভুল একটা tag, কিছুটা ঠিক থাকা একটার চেয়ে একটু দ্রুত বাতিল হয়।",
          "Guess পাঠিয়ে আর উত্তর-এর সময় মেপে, Mallory ঠিক tag-টা এক byte করে খুঁজে ফেলতে পারে: 2¹²⁸-এর বদলে কয়েক হাজার চেষ্টা। Fix বিরক্তিকর আর জরুরি: সবসময় প্রতিটা byte তুলনা করো, যাতে সময় কখনো উত্তরের উপর নির্ভর না করে।",
        ],
      },
      {
        short: "Replay",
        title: "সংখ্যাটাও seal করো",
        body: [
          "একটা sealed “PAY BOB $10” Mallory দ্বিতীয়বার পাঠালে এখনো নিখুঁতভাবে sealed থাকে, আর দশমবারেও। একটা MAC প্রমাণ করে message বদলানো হয়নি, নতুন যে সেটা নয়।",
          "তাই একটা counter seal-এর ভেতরে যায়: message 41, তারপর 42। Bank শেষ নম্বরটা মনে রাখে, আর পুরনো বা পুনরাবৃত্ত যেকোনো কিছু ফেলে দেওয়া হয়।",
        ],
        changes: ["+ seal-এর নিচে একটা counter"],
      },
      {
        short: "ভুল ক্রম",
        title: "ভুল ক্রমে seal করা",
        body: [
          "TLS-এর পুরনো সংস্করণ আগে message seal করত তারপর message আর seal একসঙ্গে encrypt করত। তাই receiver-কে seal যাচাই করার আগেই decrypt করতে হতো, আর decrypt ব্যর্থ হওয়ার উপায়টা (একটা error, বা সামান্য ধীর উত্তর) message সম্পর্কে ইঙ্গিত ফাঁস করে দিত।",
          "Attacker-রা সেই ইঙ্গিতকে login cookie-এর মতো secret পড়ার উপায়ে পরিণত করে: 2013-এ Lucky Thirteen, আর 2014-এ POODLE, যা SSL 3.0-কে শেষ করে দেয়।",
        ],
        changes: ["~ আগে seal, তারপর encrypt"],
      },
      {
        short: "AEAD",
        title: "একসঙ্গে encrypt আর seal (AEAD)",
        body: [
          "Modern design দুটো কাজ একটায় করে: <b>authenticated encryption</b> (AEAD), যেমন AES-GCM আর ChaCha20-Poly1305। Seal ciphertext-টাকে ঢেকে রাখে, তাই receiver প্রথমে সেটা যাচাই করে আর এক byte-ও decrypt না করে বদলানো message ফেলে দেয়।",
          "TLS 1.3 আর কিছুই অনুমোদন করে না। ক্রম ঠিক রাখা আর প্রতিটা programmer-কে মনে রাখতে হয় না।",
        ],
        changes: ["~ একসঙ্গে encrypt আর seal"],
      },
      {
        short: "কে?",
        title: "একটা seal key প্রমাণ করে, মানুষ নয়",
        body: [
          "Alice আর bank একই key ধরে রেখেছে। তাই একটা বৈধ tag প্রমাণ করে message-টা এসেছে <i>key-ওয়ালা কারো কাছ থেকে</i>, যেটা bank নিজেও হতে পারে।",
          "দুজনের মধ্যে সেটাই যথেষ্ট। কিন্তু Alice পরে একটা payment অস্বীকার করলে, bank কোনো judge-এর কাছে প্রমাণ করতে পারে না যে সে পাঠিয়েছে। শুধু একজন মানুষই বানাতে পারত তার প্রমাণের জন্য এমন key লাগবে যা শুধু তারই আছে: একটা digital signature।",
        ],
        callout: "Signature, আর যে key ভাগ করতে হয় না, সেগুলো module 03, <b>Public Keys</b>-এ।",
      },
      {
        short: "Recap",
        title: "Recap",
        body: [
          "Encryption লুকায়; একটা seal বদল লক্ষ্য করে। একটা plain hash seal নয় কারণ যে কেউ একটা বানাতে পারে। একটা MAC ভাগ করা key মেশায়, HMAC সেটা নিরাপদে করে, একটা counter replay থামায়, আর AEAD ঠিক ক্রমে একসঙ্গে encrypt আর seal করে।",
          "Scorecard: AEAD brute force, quantum computer আর AI-এর বিরুদ্ধে টিকে থাকে। এটাকে বেঁকায় code: সময় ফাঁস করে দেওয়া তুলনা, আর ভুল ক্রমে লাগানো seal।",
        ],
      },
    ],
  },
  "randomness": {
    goals: [
      "প্রতিটা key কেন শুধু তার randomness-এর মতোই ভালো",
      "Seed, আর guess করা যায় এমন seed কীভাবে ব্যর্থ হয়",
      "Debian, PS3 আর ভাগ করা prime",
      "আসল randomness কোথা থেকে আসে",
      "কম ভাগ্যের উপর নির্ভর করা design",
    ],
    steps: [
      {
        short: "Coin flip",
        title: "প্রতিটা key শুরু হয় random bit দিয়ে",
        body: [
          "একটা 128-bit key হওয়া উচিত 128টা নির্ভুল coin flip। তাহলে Eve-এর সামনে থাকে সব 2¹²⁸ সম্ভাবনা, যেমন brute-force lesson দেখিয়েছে।",
          "কিন্তু সেই গণনা ধরে নেয় প্রতিটা flip নির্ভুল ছিল। Coin গুলো পক্ষপাতী হলে, বা Eve অনুমান করতে পারলে সেগুলো কীভাবে ছোঁড়া হয়েছিল, আসল key-র সংখ্যা ভেঙে পড়ে — key যত লম্বাই দেখাক।",
        ],
      },
      {
        short: "Seed",
        title: "Computer coin flip করতে পারে না",
        body: [
          "একটা computer ঠিক সেটাই করে যা তাকে বলা হয়, তাই সে নিজে থেকে chance তৈরি করতে পারে না। বদলে একটা <b>pseudo-random generator</b> একটা ছোট শুরুর মান, <b>seed</b> নেয়, আর সেটাকে টেনে random-দেখানো bit-এর অন্তহীন stream-এ পরিণত করে।",
          "Stream-টা random দেখায়, কিন্তু একই seed সবসময় একই stream দেয়। তাই key শুধু ততটাই অপ্রত্যাশিত, যতটা seed।",
        ],
      },
      {
        short: "Netscape",
        title: "Seed হিসেবে ঘড়ি (1995)",
        body: [
          "Netscape-এর browser দিনের সময় আর দুটো process number থেকে তৈরি seed দিয়ে তার নিরাপদ connection-এর key বানাত। সেগুলোর সবই guess করা যায়, বা অনেকটা সংকুচিত করা যায়।",
          "1995 সালে Berkeley-র দুজন ছাত্র, Ian Goldberg আর David Wagner, দেখান একই machine-এ প্রায় 25 সেকেন্ডে, আর network-এর অন্য জায়গা থেকে মিনিটের মধ্যে key খুঁজে পাওয়া যায়।",
        ],
        changes: ["~ seed হলো ঘড়ি"],
      },
      {
        short: "Debian",
        title: "একটা লাইন বেশি (2006–2008)",
        body: [
          "2006 সালে একজন Debian developer একটা code-পরীক্ষা tool-এর সতর্কতা বন্ধ করতে OpenSSL থেকে দুটো লাইন সরিয়ে দেন। একটা ছিল সেই লাইন যা generator-এ randomness মেশাত। বাকি একমাত্র randomness রইল process number: সর্বোচ্চ 32,767 মান।",
          "প্রায় দুই বছর ধরে, Debian আর Ubuntu machine সেই ক্ষুদ্র pool থেকে SSH আর SSL key বানাত। May 2008-এ তা প্রকাশ্যে এলে, attacker শুধু প্রতিটা সম্ভাব্য key তালিকাভুক্ত করে ফেলতে পারত, আর পৃথিবীর প্রতিটা ক্ষতিগ্রস্ত key বদলাতে হয়েছিল।",
        ],
        changes: ["~ শুধু process number-টা বাকি"],
      },
      {
        short: "PS3",
        title: "একই random সংখ্যা দুবার (2010)",
        body: [
          "কিছু signature scheme, যেমন ECDSA, প্রতিটা single signature-এর জন্য একটা নতুন secret random সংখ্যা চায়। Sony PlayStation 3-এর software ECDSA দিয়ে sign করে, আর প্রতিবার একই সংখ্যা ব্যবহার করে।",
          "December 2010-এ fail0verflow নামের একটা group দেখায় দুটো signature যারা সেই সংখ্যা ভাগ করে, তারা দুটো অজানা-সহ দুটো equation দেয়। সমাধান করুন, আর বেরিয়ে আসে Sony-র private signing key।",
        ],
        callout: "August 2013-এ Android-এর random number generator-এর একটা ত্রুটি কিছু Bitcoin wallet app-কে এই সংখ্যাগুলো বারবার ব্যবহার করতে বাধ্য করে। চোর public blockchain-এ পুনরাবৃত্তি দেখে coin গুলো নিয়ে যায়।",
        changes: ["~ একটা সংখ্যা, প্রতিটা signature-এ ব্যবহৃত"],
      },
      {
        short: "ভাগ করা prime",
        title: "খুব তাড়াতাড়ি বানানো key (2012)",
        body: [
          "Router আর অন্য ছোট device প্রায়ই প্রথম চালু হওয়ার সময়েই তাদের RSA key বানায়, কোনো randomness জড়ো করার আগেই। অনেকের key এমনভাবে শেষ হয় যে তাদের দুটো secret prime-এর একটা অন্য device-এর সঙ্গে ভাগ হয়ে যায়।",
          "একটা ভাগ করা factor খোঁজা Euclid-এর 2,300 বছরের পুরনো পদ্ধতি দিয়ে সহজ, এমনকি factoring আশাহীন হলেও। 2012 সালে গবেষকরা এভাবে internet scan করে তাদের পাওয়া HTTPS server গুলোর 0.5%-এর private key হিসাব করে ফেলেন।",
        ],
      },
      {
        short: "আসল noise",
        title: "আসল randomness কোথা থেকে আসে",
        body: [
          "আসল randomness আসে ভৌত জগৎ থেকে: key press-এর ঠিক সময়, network packet আর disk activity, আর modern processor-এ তৈরি noise circuit। Operating system এগুলো সব একটা pool-এ মেশায় আর সেখান থেকে seed দেয়।",
          "তাই programmer-দের নিয়ম ছোট: operating system-এর কাছে random সংখ্যা চান (Linux-এ <code>getrandom</code> call, 2014 সালে যোগ করা), আর key-এর জন্য কখনো ঘড়ি বা ভাষার দৈনন্দিন random function ব্যবহার করবেন না।",
        ],
        callout: "Cloudflare আরেকটা উৎস যোগ করে: তার San Francisco office-এর lava lamp-এর একটা দেয়াল, camera দিয়ে film করা। অপ্রত্যাশিত blob গুলো তার randomness-এ মেশানো হয়।",
        changes: ["~ operating system-এর pool"],
      },
      {
        short: "কম ভাগ্য",
        title: "কম ভাগ্যের উপর নির্ভর করা design",
        body: [
          "PS3-র পর, signature scheme সেই প্রতি-signature সংখ্যার জন্য ভাগ্যের উপর বিশ্বাস করা বন্ধ করে দেয়। 2013 সাল থেকে একটা standard পদ্ধতি সেটা private key আর message থেকে বের করে আনে, আর Ed25519-এর মতো নতুন scheme design দিয়েই এটা করে। একটা দুর্বল generator আর এভাবে key ফাঁস করতে পারে না।",
          "Encryption mode একই দিকে গেল: যেখানে একটা mode-এর একবার ব্যবহৃত সংখ্যা লাগে, একটা random টানার চেয়ে একটা সরল counter প্রায়ই নিরাপদ।",
        ],
      },
      {
        short: "AI?",
        title: "AI কি এটা অনুমান করতে পারে?",
        body: [
          "কোনো জানা পরীক্ষা ভালো generator-এর output-কে আসল chance থেকে আলাদা করতে পারে না। এতে কোনো pattern নেই, তাই AI-এর — বা অন্য কিছুর — শেখার কিছুই নেই।",
          "দুর্বল generator-এর বিরুদ্ধে, AI ছাড়া বা সহ, যেকোনো বিশ্লেষণ জেতে। এই lesson-এর সব ব্যর্থতা পেয়েছে যত্নশীল মানুষ, চতুর pattern-দেখা দিয়ে নয়।",
        ],
      },
      {
        short: "Recap",
        title: "Recap",
        body: [
          "একটা key শুধু ততটাই শক্তিশালী, যতটা randomness থেকে এসেছে। Guess করা যায় এমন seed Netscape ভেঙেছে, মুছে ফেলা একটা লাইন Debian ভেঙেছে, বারবার ব্যবহৃত সংখ্যা Sony-র key ফাঁস করেছে, আর খুব তাড়াতাড়ি বানানো key তাদের prime ভাগ করেছে।",
          "Scorecard: আসল randomness brute force, quantum computer আর AI-এর বিরুদ্ধে টিকে থাকে। Bug এটাকে পুরোপুরি ভাঙে, আর একটা লাইনই তা করতে পারে। Defense হলো operating system-এর generator ব্যবহার করা আর কম ভাগ্য দরকার এমন design।",
        ],
      },
    ],
  },
};
