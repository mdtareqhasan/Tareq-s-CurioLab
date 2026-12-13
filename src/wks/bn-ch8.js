/* Well-Kept Secrets — Bangla step text, chapter 8 (Money). */
export const WKS_STEPS_BN_8 = {
  "card-payment": {
    goals: [
      "Card payment-এ চারটা পক্ষ কারা",
      "Till-এ দুই সেকেন্ডে কী ঘটে",
      "টাকা পরে কেন নড়ে, আর কে কাট নেয়",
      "কিছু ভুল হলে কী ঘটে",
    ],
    steps: [
      {
        short: "দুই সেকেন্ড",
        title: "£4.20-এর একটা coffee",
        body: [
          "Alice একটা coffee কিনে card দিয়ে payment করে। সে café-র terminal-এ card ঢোকায়, তার PIN লেখে, আর প্রায় দুই সেকেন্ড পরে screen বলে Approved।",
          "সেই দুই সেকেন্ডে একটা প্রশ্ন চারটা সংস্থা ঘুরে উত্তর নিয়ে ফিরে এসেছে। তবু কোনো টাকা নড়েনি। এই lesson দুটো যাত্রাই অনুসরণ করে: দ্রুত প্রশ্নটা, আর তার পেছনের ধীর টাকাটা।",
        ],
      },
      {
        short: "চার পক্ষ",
        title: "চার পক্ষ",
        body: [
          "Alice-এর bank তাকে card দিয়েছে, তাই তাকে বলে <b>issuer</b>: এটা তার account ধরে রাখে আর হ্যাঁ বা না ঠিক করে। Café-রও একটা bank আছে, <b>acquirer</b>, যা café-কে card নিতে sign আপ করিয়েছিল আর terminal সরবরাহ করেছিল।",
          "তাদের মাঝে বসে একটা <b>card network</b> যেমন Visa বা Mastercard। এটা প্রতিটা acquirer-কে প্রতিটা issuer-এর সঙ্গে যুক্ত করে, তাই Leeds-এর একটা café Lisbon-এর একটা bank থেকে card নিতে পারে। Bank গুলো একে অপরের সঙ্গে deal করে না; প্রতিটা network-এর সঙ্গে একটা করে।",
        ],
      },
      {
        short: "সংখ্যা",
        title: "Card number কী বলে",
        body: [
          "একটা card number-এর প্রথম digit গুলো issuer-কে চেনে, তাই network জানে প্রশ্নটা কোথায় পাঠাতে হবে। শুরুতে 4 Alice-এর card-কে Visa হিসেবে চিহ্নিত করে, আর প্রথম আটটা digit একসঙ্গে তার bank-এর নাম একসঙ্গে দেয়।",
          "শেষ digit একটা <b>check digit</b>, বাকি সবার থেকে হিসাব করা। ছোট সংখ্যা 1234 নিন: ডান দিক থেকে প্রতিটা দ্বিতীয় digit দ্বিগুণ করে 1, 4, 3, 8 পান, যা যোগ হয়ে 16 হয়, তাই check digit 4 যাতে 20-এ পৌঁছায়। যেকোনো একটা digit ভুল লিখলে মোট আর 0-এ শেষ হয় না।",
          "এটা লেখার ভুল ধরে, fraud নয়। যে কেউ একটা check digit হিসাব করতে পারে, তাই একটা বানানো সংখ্যা এটা পাশ করতে পারে।",
        ],
      },
      {
        short: "Authorisation",
        title: "প্রশ্নটা ঘুরে বেড়ায়",
        body: [
          "Terminal একটা <b>authorisation request</b> পাঠায়: card number, পরিমাণ, আর এই payment-এর জন্য chip হিসাব করা একটা একবারের code। Café-র bank সেটা network-এর কাছে পাঠায়, যা প্রথম digit গুলো পড়ে Alice-এর bank-এ এগিয়ে দেয়।",
          "Alice-এর bank যাচাই করে code-টা তার আসল card থেকে এসেছে কি না, তার account £4.20 কভার করতে পারে কি না, আর payment সম্পর্কে কিছু অদ্ভুত দেখায় কি না। তারপর এটা একটা approval code দিয়ে হ্যাঁ বলে, যা পথ ফিরিয়ে terminal-এ আসে।",
          "Alice-এর bank এখন তার balance-এর £4.20-এর উপর একটা <b>hold</b> বসায়। টাকাটা আলাদা রাখা হয়েছে, কিন্তু এখনো তার bank-এই আছে।",
        ],
        changes: ["+ request আর উত্তর"],
      },
      {
        short: "Scale",
        title: "প্রতি সেকেন্ডে হাজার",
        body: [
          "পৃথিবীর প্রতিটা card payment এই loop বানায়। Visa বলে তার network পৃথিবী জুড়ে প্রতি সেকেন্ডে 83,000 transaction message প্রসেস করে।",
          "তাই উত্তরের দ্রুত আর automatic হতে হয়। ব্যস্ত lunch-এ, Alice-এর bank-এ কোনো মানুষ তার coffee দেখে না। Software ঠিক করে, terminal receipt ছাপতে যত সময় নেয় তার ভগ্নাংশে।",
        ],
      },
      {
        short: "Settlement",
        title: "টাকাটা পরে নড়ে",
        body: [
          "দিনের শেষে café-র terminal তার অনুমোদিত payment গুলোর পুরো batch পাঠায়। এটাই <b>clearing</b>: network হিসাব করে প্রতিটা issuer প্রতিটা acquirer-কে কী দেনা, হাজার হাজার payment যোগ করে প্রতি bank-এর জন্য একটা করে সংখ্যায়।",
          "তারপর আসে <b>settlement</b>। Alice-এর bank payment করে, network টাকাটা café-র bank-এর কাছে পাস করে, আর café-র bank café-কে payment করে, সাধারণত coffee পান করার এক বা দুই দিন পর।",
        ],
        changes: ["~ প্রশ্নের বদলে টাকা, উল্টো পথে বইছে"],
      },
      {
        short: "Fee",
        title: "কে কাট নেয়",
        body: [
          "Café পুরো £4.20 পায় না। Alice-এর bank একটা <b>interchange fee</b> রাখে, যা UK-এর ভেতরে, বা EU-এর ভেতরে payment-এর জন্য, debit payment-এর 0.2% আর credit payment-এর 0.3%-এ সীমাবদ্ধ: এই coffee-তে 0.84p। Network আর café-র bank-ও fee নেয়।",
          "সেই fee গুলোর কিছু এই module-এর যাচাই গুলোর জন্য payment করে: chip গুলো, fraud system গুলো আর চুরি হওয়া card-এর পেছনে ছুটে যাওয়া মানুষগুলো।",
        ],
      },
      {
        short: "Chargeback",
        title: "একটা payment ফিরিয়ে নেওয়া",
        body: [
          "এক সপ্তাহ পর Alice কখনো না ভিজিট করা একটা দোকানে £86 দেখে। তার card বিবরণ চুরি হয়েছিল। সে তার bank-কে বলে, যা তাকে refund করে আর network দিয়ে একটা <b>chargeback</b> পাঠায়: টাকা দোকানের bank থেকে টেনে নেওয়া হয়, যা দোকান থেকে তা দাবি করতে পারে।",
          "Network-এর নিয়ম ঠিক করে কে লোকসান বহন করবে, আর তারা শক্তিশালী যাচাই ব্যবহার করা পক্ষের পক্ষে থাকে। যাচাই এড়িয়ে যাওয়া একটা দোকান সাধারণত payment করে। এভাবেই system সবাইকে chip, PIN আর এই module-এর পরে online যাচাইয়ের দিকে ঠেলে দেয়।",
        ],
        changes: ["~ টাকা উল্টো পথে ফিরছে"],
      },
      {
        short: "June 2018",
        title: "যখন network হোঁচট খেল",
        body: [
          "1 June 2018-এ দুপুর 2:35 থেকে, Europe জুড়ে Visa card payment দশ ঘণ্টার বেশি ব্যর্থ হয়। Visa Europe-এর মূল data centre-এর একটা switch-এর বিরল, আংশিক ব্যর্থতা backup switch-কে দায়িত্ব নিতে বাধা দেয়। চেষ্টা করা 51.2 million payment-এর মধ্যে 5.2 million ব্যর্থ হয়; UK-তে, 27.6 million-এর মধ্যে 2.4 million।",
          "কেউ কিছু attack করেনি। একটা ত্রুটিপূর্ণ hardware টুকরো লক্ষ লক্ষ মানুষকে shopping আর petrol-এর জন্য payment করা থামিয়ে দেয়, কারণ পুরো loop কয়েকটা network-এর মধ্য দিয়ে চলে।",
        ],
      },
      {
        short: "Fraud score",
        title: "Milliseconds-এ একটা score",
        body: [
          "“কিছু অদ্ভুত দেখায় না” যাচাইটা একটা <b>fraud score</b>। Software প্রতিটা payment-কে Alice-এর অভ্যাস আর লক্ষ লক্ষ card জুড়ে দেখা pattern-এর সঙ্গে তুলনা করে: তার শহরে একটা coffee কম score করে; বিদেশে ভোর 3টায় কেনা দশটা gift card বেশি score করে আর বাতিল হয় বা প্রশ্ন করা হয়।",
          "Machine learning বছরের পর বছর এটা করে আসছে। Visa বলে তার technology, AI সহ, শুধু তার 2023 আর্থিক বছরে $40 billion fraud ব্লক করতে সাহায্য করেছে। Criminal-রা পাল্টা খাপ খায়, তাই score গুলো ক্রমাগত আবার train করা হয়।",
        ],
      },
      {
        short: "Recap",
        title: "Recap",
        body: [
          "একটা card payment দুটো যাত্রা। প্রায় দুই সেকেন্ডে একটা authorisation request terminal থেকে café-র bank, card network আর Alice-এর bank-এ যায়, যা chip-এর code, তার balance আর একটা fraud score যাচাই করে হ্যাঁ বলে। এক বা দুই দিন পর, clearing আর settlement টাকাটা নড়ায়, fee বাদ দিয়ে কম। Payment তার না হলে chargeback তা ফিরিয়ে আনে।",
          "Scorecard: chip-এর secret key guess করা অনেক লম্বা। Chip গুলো RSA certificate-ও বহন করে, যা একটা বড় quantum computer জাল করতে পারবে, তাই ওই অংশ বদলাতে হবে। একটা hardware ত্রুটি 2018 সালে লক্ষ লক্ষ payment থামিয়েছিল। Scammer এখনো মানুষকে কথা বলে payment করাতে পারে, আর AI এখন bank-এর পক্ষে fraud score করে অপরাধীদের পক্ষেও সাহায্য করে।",
        ],
      },
    ],
  },
  "stripe-to-chip": {
    goals: [
      "Magnetic stripe copy করা কেন সহজ",
      "একটা chip কীভাবে প্রমাণ করে এটা আসল card",
      "Fraud এরপর কোথায় গেল",
      "Chip-এ গবেষকরা যে ফাঁক খুঁজে পেয়েছেন",
    ],
    steps: [
      {
        short: "Stripe",
        title: "একটা stripe প্রতিবার একই কথা বলে",
        body: [
          "একটা card-এর পেছনের কালো stripe হলো magnetic tape-এর একটা ফালি, পুরনো cassette-এর মতো। এতে card number, মেয়াদের তারিখ আর একটা ছোট check code থাকে, card বানানোর সময় একবার লেখা।",
          "প্রতিটা swipe ঠিক একই byte পড়ে। Terminal সেগুলো Alice-এর bank-এ পাঠায়, bank সঠিক সংখ্যা আর code দেখে, আর হ্যাঁ বলে।",
        ],
      },
      {
        short: "Skimmer",
        title: "একটা copy card-এর মতোই ভালো",
        body: [
          "একটা <b>skimmer</b> হলো আসল slot-এর উপর লাগানো একটা ভুয়া card slot। Alice-এর card ভেতরে যাওয়ার পথে এর মধ্য দিয়ে যায়, আর এটা stripe record করে। একটা ছোট্ট camera বা একটা ভুয়া keypad তার PIN ধরে ফেলে।",
          "Mallory record করা data একটা ফাঁকা card-এ লেখে। Stripe কখনো বদলায় না বলে, copy-টা নিখুঁত: bank-এর কাছে, Mallory-র card আর Alice-এর card একই card।",
        ],
        changes: ["+ slot-এর উপর একটা skimmer", "+ Mallory, একটা copy হাতে"],
      },
      {
        short: "Target, 2013",
        title: "Till গুলো নিজেই skimming",
        body: [
          "একটা দোকানের network-এ ঢুকে পড়া criminal-দের skimmer লাগে না। Late 2013-এ attacker-রা US-এ Target-এর checkout till গুলোতে malware বসায়। এটা till গুলোর memory থেকে card data পড়ত এগিয়ে পাঠানোর ঠিক আগের মুহূর্তে, একটা <b>RAM scraper</b>। 27 November থেকে 15 December-এর মধ্যে প্রায় 40 million card নেওয়া হয়।",
          "2014 সালে Home Depot একই উপায়ে প্রায় 56 million card হারায়। প্রতিটা copy কাজ করেছিল, কারণ একটা stripe এমন কিছু বহন করে না যা বদলায়।",
        ],
      },
      {
        short: "Chip",
        title: "একটা secret-ওয়ালা computer",
        body: [
          "একটা card-এর সোনালি square-টা একটা ক্ষুদ্র computer। Alice-এর bank card বানানোর সময়, এর ভেতরে একটা <b>secret key</b> বসিয়ে দেয় যা শুধু chip আর bank জানে।",
          "Chip এমনভাবে তৈরি যে key পড়ে বের করা যায় না: এমন কোনো command নেই যা এটা ফেরত দেয়, আর hardware খোলা প্রতিরোধ করে। Chip শুধু কখনো key ব্যবহার করে জিনিস হিসাব করে, এটাই পুরো design-এর ধারণা।",
        ],
        changes: ["~ Alice-এর card: chip পক্ষ"],
      },
      {
        short: "একবারের code",
        title: "প্রতিটা payment-এর জন্য নতুন code",
        body: [
          "Alice যখন payment করে, terminal chip-কে একটা random সংখ্যা পাঠায় যা সে এইমাত্র বেছে নিয়েছে, যাকে বলে <b>unpredictable number</b>। Chip পরিমাণ, তারিখ, ওই সংখ্যা আর তার নিজের payment counter secret key-এর সঙ্গে মেশায়, আর একটা ছোট code তৈরি করে, <b>cryptogram</b>।",
          "Alice-এর bank, যা key জানে, একই যোগ করে। Code গুলো মিললে, payment-টা আসল chip থেকে এসেছে, এই পরিমাণের জন্য, আজ।",
        ],
        changes: ["+ প্রতিটা payment-এর সঙ্গে একটা cryptogram"],
      },
      {
        short: "Copy ব্যর্থ",
        title: "Copy কেন অকেজো",
        body: [
          "ধরুন Mallory Alice-এর chip যা পাঠিয়েছিল সব record করে। পরের বার একটা terminal আলাদা random সংখ্যা বেছে নেবে আর counter এগিয়ে গেছে, তাই গতকালের code আজকের payment-এর জন্য ভুল। Key ছাড়া, Mallory নতুন একটা বানাতে পারে না।",
          "একটা chip card-এর data copy করা Mallory-কে শুধু সংখ্যা আর মেয়াদের তারিখ দেয়, আর একটা chip transaction-এর তার চেয়ে বেশি লাগে।",
        ],
      },
      {
        short: "Fraud সরে",
        title: "Fraud online-এ সরে যায়",
        body: [
          "UK 14 February 2006-এ chip আর PIN-কে norm করে। 2008 সালে £169.8 million-এর শীর্ষ থেকে নকল card-এর লোকসান 2025 সালে £4.7 million-এ নামে।",
          "Criminal-রা সরে যায় যেখানে কোনো chip চাওয়া হয় না: online দোকান, যেখানে একটা card শুধু একটা form-এ লেখা সংখ্যা। UK <b>card-not-present</b> fraud 2025 সালে £423.5 million-এ পৌঁছায়, সবচেয়ে বড় ধরনের card fraud। Paying Online কভার করে সেখানে দোকান আর bank কীভাবে পাল্টা লড়ে।",
        ],
      },
      {
        short: "Pre-play",
        title: "যখন random সংখ্যাটা নয়",
        body: [
          "Design নির্ভর করে terminal-এর সংখ্যাটা unpredictable হওয়ার উপর। 2012 সালে Cambridge-এর গবেষকরা এমন ATM আর terminal খুঁজে পান যাদের “unpredictable” সংখ্যা মোটেও তেমন ছিল না: কিছু সরলভাবে গুনে উঠত।",
          "একটা card-এ কয়েক মুহূর্তের access দিয়ে, একটা crook chip-কে ওই machine পরে বেছে নেবে এমন সংখ্যাগুলোর code চাইতে পারত, আর সঠিক ক্রমে সেগুলো ফিরিয়ে চালাতে পারে। তারা একে <b>pre-play attack</b> বলে। Fix হলো আসল random number generator-ওয়ালা একটা terminal।",
        ],
        changes: [], 
      },
      {
        short: "PIN bypass",
        title: "প্রতিটা পক্ষকে আলাদা গল্প বলা",
        body: [
          "2010 সালে একই Cambridge group দেখায় একটা চুরি হওয়া card তার PIN ছাড়া ব্যবহৃত হচ্ছে। Card আর terminal-এর মাঝে একটা ছোট device PIN যাচাইয়ের নিজে উত্তর দেয়: এটা terminal-কে বলে “PIN correct” আর card-কে কখনো জিজ্ঞেস করে না।",
          "Chip বিশ্বাস করে payment একটা signature ব্যবহার করেছে, terminal বিশ্বাস করে PIN ঠিক ছিল, আর receipt বলে PIN যাচাই করা হয়েছিল। Fix হলো bank chip-এর নিজের রিপোর্ট যাচাই করুক কীভাবে payment যাচাই হয়েছিল, যা cryptogram-এর ভেতরে ভ্রমণ করে।",
        ],
      },
      {
        short: "বাস্তবে",
        title: "আঠা দিয়ে লাগানো দ্বিতীয় chip",
        body: [
          "France-এর criminal-রা ঠিক এটাই করে। তারা চুরি করা গুলো থেকে প্রায় 40টা জাল card বানায়, প্রতিটায় প্রথমটার নিচে লুকানো দ্বিতীয় একটা chip যা যেকোনো PIN-এ “PIN correct” উত্তর দেয়। প্রথম গ্রেপ্তার হওয়ার পর May 2011-এ bank গুলো fraud লক্ষ্য করে; আরও অনুসরণ করে।",
          "Card গুলো প্রায় 7,000 payment-এ ব্যবহৃত হয়, মূল্য just under €600,000। Forensic expert-রা পরে সেগুলো X-ray করে কীভাবে কাজ করে প্রকাশ করেন, ততদিনে bank গুলো ধরে ফেলার যাচাই যোগ করেছে।",
        ],
      },
      {
        short: "Stripe রয়ে যায়",
        title: "যে stripe যায় না",
        body: [
          "একটা chip card-এর এখনো stripe থাকে, তাই শুধু stripe-নেওয়া জায়গায় কাজ করে। আর chip “ব্যর্থ” হলে, অনেক terminal swipe-এ ফিরে যায়। প্রতিটা fallback একটা copy করা stripe-এর জন্য একটা দরজা, তাই skimmer গুলো যেখানে stripe গৃহীত হতো সেখানে কাজ করতে থাকে।",
          "Stripe শেষমেশ যাচ্ছে। Mastercard Europe-এ 2024 থেকে নতুন card-এ stripe চাওয়া বন্ধ করে, 2029 থেকে নতুন striped card না দেওয়ার পরিকল্পনা করে, আর 2033 নাগাদ কোনোটাই বাকি না রাখতে।",
        ],
      },
      {
        short: "Recap",
        title: "Recap",
        body: [
          "একটা magnetic stripe প্রতিবার একই data পাঠায়, তাই skimmer আর RAM scraper লক্ষ লক্ষে card copy করতে পারত, যেমন 2013 সালে Target-এ। একটা chip এমন একটা key রাখে যা সে কখনো প্রকাশ করে না আর পরিমাণ, একটা counter আর terminal-এর random সংখ্যার উপর একবারের cryptogram দিয়ে প্রতিটা payment sign করে, তাই একটা copy ব্যর্থ হয়। Fraud online-এ সরে গেছে, যেখানে কোনো chip চাওয়া হয় না।",
          "Scorecard: chip-এর key guess করা অনেক লম্বা, যদিও তার RSA certificate গুলো quantum computer-এর বিরুদ্ধে বদলাতে হবে। পূর্বানুমেয় terminal সংখ্যা আর PIN bypass আসল bug ছিল। লুকানো camera এখনো PIN ধরে ফেলে, আর AI সম্পর্কে কিছুই key-এর shortcut দেয় না।",
        ],
      },
    ],
  },
  "contactless": {
    goals: [
      "Tap কেন ঢোকানোর মতোই নিরাপদ, আর কোথায় নয়",
      "একটা relay attack কীভাবে কয়েক centimetre টেনে তোলে",
      "একটা phone wallet আপনার card number-এর বদলে কী পাঠায়",
    ],
    steps: [
      {
        short: "একটা tap",
        title: "Radio দিয়ে payment",
        body: [
          "Alice café-র terminal-এ তার card tap করে। Terminal 13.56 MHz-এ একটা দুর্বল radio field দেয়, যে frequency-কে বলে <b>NFC</b>, যা শুধু কয়েক centimetre পৌঁছায়।",
          "Card-এর কোনো battery নেই। Field নিজেই কাছাকাছি থাকলেই যতক্ষণ থাকে তার chip-কে শক্তি দেয়, আর metal contact-এর বদলে দুটো radio দিয়ে কথা বলে।",
        ],
      },
      {
        short: "একই chip",
        title: "একই একবারের code",
        body: [
          "একটা tap slot-এ card ঢোকানোর একই protocol চালায়। Terminal তার random সংখ্যা পাঠায়, chip সেটা পরিমাণ, তার counter আর তার secret key-এর সঙ্গে মেশায়, আর bank ফলাফলের code যাচাই করে।",
          "তাই tapping chip-এর শক্তি উত্তরাধিকার পায়: একটা tap record করা Mallory-কে এমন একটা code দেয় যা পরের payment-এর জন্য অকেজো, ঠিক From Stripe to Chip-এর মতোই।",
        ],
      },
      {
        short: "PIN নেই",
        title: "PIN নেই, একটা সীমা পর্যন্ত",
        body: [
          "একটা tap queue চলমান রাখতে PIN এড়িয়ে যায়। UK-তে সীমা 15 October 2021-এ £45 থেকে £100-এ ওঠে। March 2026 থেকে regulator শক্তিশালী fraud যাচাইওয়ালা bank গুলোকে নিজেদের সীমা ঠিক করতে দেয়, যদিও বেশির ভাগ £100-ই রেখেছে। এক ধারাবাহিক tap-এর পর card তবু তার PIN চায়: পুরনো নিয়ম ছিল সারিতে পাঁচটা tap বা মোট £300।",
          "সীমাটা একটা ইচ্ছাকৃত লেনদেন: অনেক গতির জন্য একটু ঝুঁকি, bank কার্ডধারক ঘটায়নি এমন fraud refund করে।",
        ],
      },
      {
        short: "হারানো card",
        title: "যার হাতে এটা, সে tap করতে পারে",
        body: [
          "Alice তার card ফেলে দিলে, যে তুলে নেয় সে তার PIN না জেনেই ছোট পরিমাণের জন্য tap করতে পারে, যতক্ষণ না card PIN-এ জোর দেয় বা Alice এটা রিপোর্ট করে।",
          "তাই banking app গুলো সেকেন্ডে একটা card freeze করতে দেয়, আর তাই এক ধারাবাহিক tap-এর পর একটা card তার PIN চায়। কোনোটাই প্রথম কয়েকটা payment থামায় না; দুটোই শততমটা থামায়।",
        ],
        changes: ["~ অন্য কারো হাতে card"],
      },
      {
        short: "Relay",
        title: "কয়েক centimetre টেনে তোলা",
        body: [
          "Mallory chip copy করতে পারে না, কিন্তু ধার নিতে পারে। সে ব্যস্ত ট্রেনে Alice-এর পাশে দাঁড়িয়ে তার bag-এর কাছাকাছি একটা reader নিয়ে। একজন accomplice রাস্তার নিচে একটা দোকানের terminal-এ একটা ফোন ধরে রেখেছে, আর দুটো device তাদের মধ্যে প্রতিটা radio message internet-এর উপর এগিয়ে দেয়।",
          "Terminal ভাবে card তার সামনে আছে। Card ভাবে এটা একটা terminal-এর সঙ্গে কথা বলছে। এটা accomplice-এর payment-এর জন্য একটা আসল একবারের code হিসাব করে, আর bank সেটা অনুমোদন করে। এটাই একটা <b>relay attack</b>।",
        ],
        changes: ["+ Alice-এর পাশে Mallory", "+ অন্য দোকানে relay phone"],
      },
      {
        short: "2007-এ দেখানো",
        title: "একটা পুরনো ধারণা",
        body: [
          "Relay নতুন নয়। 2007 সালে Cambridge-এর Saar Drimer আর Steven Murdoch একটা chip-and-PIN payment relay করেন: এক জায়গায় একটা card অন্য কোথাও একটা terminal-এ payment করে, cardধারক কিছুই জানতে পারেন নাই।",
          "একটা secret copy করা কঠিন, কিন্তু একটা কথোপকথন তার designer-রা আশা করেছিলেন তার চেয়ে বেশি দূরে বহন করা সহজ। “কথা বলার মতো কাছাকাছি”কে কাছাকাছি থাকার প্রমাণ হিসেবে বিশ্বাস করা যেকোনো protocol-এর একই সমস্যা আছে।",
        ],
      },
      {
        short: "সময় ধরা",
        title: "উত্তরের সময় ধরা",
        body: [
          "Radio এক nanosecond-এ প্রায় 30 centimetre যায়। কয়েক centimetre দূরের একটা card একটা দ্রুত challenge-এর প্রায় সঙ্গে সঙ্গে উত্তর দেয়; challenge-টা শহর পেরিয়ে ফেরত এগিয়ে দেওয়া terminal মাপতে পারে এমন দেরি যোগ করে।",
          "তাই নতুন protocol গুলো একটা challenge আর উত্তর-এর সময় ধরে, একটা technique যাকে বলে <b>distance bounding</b>। উত্তর খুব ধীর হলে, terminal card-কে খুব দূরে মনে করে অস্বীকার করে।",
        ],
        changes: ["~ terminal card-এর উত্তরের সময় ধরে"],
      },
      {
        short: "Express Transit",
        title: "একটা lock করা ফোন, £1,000",
        body: [
          "Phone wallet-এর একটা <b>Express Transit</b> mode আছে, তাই ফোন না খুলেই আপনি ticket barrier পেরোতে পারেন। 2021 সালে Birmingham আর Surrey বিশ্ববিদ্যালয়ের গবেষকরা দেখান, Apple Pay-এ একটা Visa card নিয়ে, একটা relay barrier সেজে তারপর একটা lock করা iPhone দিয়ে দোকানে payment করাতে পারে।",
          "তারা নিজেদের lock করা ফোন থেকে demonstration-এ £1,000 নেন। যেকোনো relay-এর মতোই ফোনটাকে attacker-এর reader-এর কাছাকাছি হতে হয়েছিল। Mastercard card আর Samsung Pay একই trick-এ পড়েনি; Apple Pay-এ Visa নিয়ে, barrier-এর shortcut দোকানের জন্য একটা ফাঁক খুলেছিল।",
        ],
      },
      {
        short: "Token",
        title: "একটা ফোন আপনার card number পাঠায় না",
        body: [
          "Alice যখন তার card একটা phone wallet-এ যোগ করে, তার bank আর card network একটা <b>token</b> জারি করে: ওই ফোনেই শুধু তার card-এর হয়ে দাঁড়ানো একটা আলাদা 16-digit সংখ্যা। Apple সেটা আলাদা একটা chip, Secure Element-এ রাখে; আসল card number ফোনে মোটেও জমা থাকে না।",
          "Terminal আর দোকান শুধু token দেখে। দোকান hack হলে, চুরি হওয়া token অন্য কোনো ফোনে বা কোনো online checkout-এ কাজ করে না। Network Alice-এর bank-এর পথে token-টাকে আসল সংখ্যায় ফেরত বদলায়।",
        ],
        changes: ["~ Alice তার ফোন দিয়ে payment করে"],
      },
      {
        short: "মুখ বা আঙুল",
        title: "ফোন যাচাই করে আপনি কে",
        body: [
          "Phone wallet payment করার আগে, এটা Alice-এর মুখ, fingerprint বা passcode চায়। ওই যাচাইটা ফোনে ঘটে, আর ফোন terminal-কে বলে তা করা হয়েছিল।",
          "ফোন Alice-কে যাচাই করেছে বলে, UK-তে phone payment £100 card সীমায় ধরা হয় না। Alice-এর lock করা ফোন তুলে নেওয়া চোর এটা tap করতে পারে না যেভাবে তার হারানো card tap করতে পারত।",
        ],
      },
      {
        short: "কত fraud",
        title: "ছোট, আর নজরে",
        body: [
          "Contactless fraud আছে কিন্তু contactless খরচের একটা ছোট টুকরো: 2025-এর প্রথম অর্ধেকে UK Finance এটাকে প্রতি £100-এ 1.2p-তে রাখে। বেশির ভাগ আসে হারানো আর চুরি হওয়া card থেকে যা block হওয়ার আগে ছোট পরিমাণে ব্যবহৃত হয়।",
          "Relay attack আসল কিন্তু অস্বস্তিকর: চোরকে accomplice till-এ থাকার একই মুহূর্তে card-এর কয়েক centimetre-এর মধ্যে থাকতে হয়। রক্ষা গুলো জমে ওঠে: একবারের code, সীমা, এক ধারাবাহিকতার পর PIN যাচাই, token আর ফোনের নিজের lock।",
        ],
      },
      {
        short: "Recap",
        title: "Recap",
        body: [
          "Tapping কয়েক centimetre জুড়ে একটা radio field-এর উপর chip-এর একবারের code চালায়, আর সীমা পর্যন্ত (£100 UK-তে) PIN এড়িয়ে যায়। Relay সেই centimetre গুলো যেকোনো জায়গায় টেনে তুলতে পারে, যেমন 2007 সালে দেখানো হয়েছে আর 2021 সালে একটা lock করা iPhone-এর বিরুদ্ধে Express Transit mode-এ; উত্তরের সময় ধরা fix। Phone wallet card number-এর বদলে একটা token পাঠায় আর প্রথমে মালিকের মুখ বা fingerprint যাচাই করে।",
          "Scorecard: key আর token guess করা যায় না, যদিও chip-এর RSA certificate গুলো quantum computer-এর বিরুদ্ধে বদলাতে হবে। Express Transit ফাঁকটা একটা আসল design bug ছিল। একটা পাওয়া card এখনো PIN যাচাই পর্যন্ত tap করে, আর AI key-এর কোনো shortcut দেয় না।",
        ],
      },
    ],
  },
  "online-payments": {
    goals: [
      "Online card কেন জানার মতো শুধু তিনটে জিনিস",
      "দোকানগুলো কীভাবে card number তাদের server থেকে দূরে রাখে",
      "Page-এর একটা script কীভাবে এখনো সেগুলো চুরি করতে পারে",
      "Bank কীভাবে যাচাই করে এটা সত্যিই আপনি",
    ],
    steps: [
      {
        short: "Card উপস্থিত নয়",
        title: "জানার মতো তিনটে জিনিস",
        body: [
          "Alice online-এ £60-এর একটা jacket কেনেন। কথা বলার মতো কোনো chip নেই আর কোনো PIN pad নেই, তাই দোকান card-এ ছাপা তিনটে জিনিস চায়: সংখ্যা, মেয়াদের তারিখ আর পেছনের তিন-digit <b>security code</b>।",
          "এ ধরনের payment-কে বলে <b>card not present</b>। ওই তিনটে জিনিস জানে এমন যে কেউ payment করার চেষ্টা করতে পারে, তাই এখন বেশির ভাগ card fraud এখানেই ঘটে।",
        ],
      },
      {
        short: "জমা রাখা card",
        title: "Card-এ ভরা একটা database",
        body: [
          "একটা দোকান বানানোর সরল উপায় হলো card বিবরণ দোকানের নিজের server-এ পাঠানো, যা সেগুলো এগিয়ে দেয় আর গ্রাহকরা পরের বার দ্রুত payment করতে পারে বলে একটা copy রাখে।",
          "তাহলে দোকানের প্রতিটা breach-ই তার রাখা প্রতিটা card-এর breach। Card industry-র security standard, <b>PCI DSS</b>, payment অনুমোদিত হওয়ার পর security code রাখা মোটেও নিষেধ করে, আর card number জমা রাখে এমন যে কারো উপর কঠোর নিয়ম বসায়।",
        ],
      },
      {
        short: "Hosted field",
        title: "Card-টা দোকান থেকে দূরে রাখো",
        body: [
          "আজ বেশির ভাগ দোকান card ছোঁয়ই না। সংখ্যা, মেয়াদ আর code-এর বাক্স গুলো <b>payment provider</b> পরিবেশন করে আর দোকানের page-এ নামিয়ে দেয়, তাই Alice যা লেখে তা সরাসরি provider-এর কাছে যায়।",
          "Provider Alice-এর bank দিয়ে card যাচাই করে আর দোকানকে একটা <b>token</b> হাতে দেয় যা card-এর হয়ে দাঁড়ায়। দোকান দিয়ে Alice-কে আবার charge করতে পারে, কিন্তু দোকানের database চুরি করা চোর এমন token পায় যা শুধু ওই দোকানের account থেকে কাজ করে।",
        ],
        changes: ["~ card সরাসরি payment provider-এর কাছে যায়"],
      },
      {
        short: "Skimming script",
        title: "Page-টা নিজেই পড়া",
        body: [
          "বাক্স গুলো provider-এর, কিন্তু চারপাশের page দোকানের, আর সেগুলো load করা script গুলোও: analytics, chat widget, advert। Mallory ওই script গুলোর একটা বদলালে, Alice লেখার সময় তা payment form পড়ে Mallory-র server-এ একটা copy পাঠাতে পারে।",
          "এটাই <b>web skimming</b>, ভুয়া card slot-এর online সংস্করণ। Payment provider-এ কোনো ঢুকে পড়া লাগে না, আর payment তবু পেরোয়, তাই কেউ টের পায় না। British Airways 2018 সালে এভাবে card বিবরণ হারায়, যেমন Cross-Site Scripting দেখিয়েছে।",
        ],
        changes: ["+ Mallory, page-এ বদলানো একটা script হাতে"],
      },
      {
        short: "Ticketmaster",
        title: "Ticketmaster, 2018",
        body: [
          "Ticketmaster UK তার payment page-গুলোতে অন্য একটা কোম্পানির chatbot বসায়। 2018 সালে attacker-রা chatbot-এর script বদলায়, আর এটা ticket কেনা মানুষদের card বিবরণ পড়ে।",
          "Europe জুড়ে 9.4 million পর্যন্ত গ্রাহক প্রভাবিত হতে পারে, তাদের 1.5 million UK-তে। UK regulator খুঁজে পায় Barclays গ্রাহকদের 60,000 card fraud-এ ব্যবহৃত হয়েছিল, আর November 2020-এ গ্রাহকদের data নিরাপদ রাখতে ব্যর্থতার জন্য Ticketmaster-কে £1.25 million জরিমানা করে।",
        ],
      },
      {
        short: "Page lock করা",
        title: "শুধু প্রত্যাশিত script গুলো",
        body: [
          "একটা payment page browser-কে বলতে পারে কোন site থেকে script load করতে পারে আর কোথায় data পাঠাতে পারে, একটা <b>Content Security Policy</b> দিয়ে। এটা প্রতিটা script-কে একটা fingerprint, একটা hash-এ pin-ও করতে পারে, যাতে browser এমনকি একটা অক্ষর বদলানো copy-ও অস্বীকার করে। সেটাই <b>Subresource Integrity</b>।",
          "31 March 2025 থেকে card industry-র standard, PCI DSS, বেশির ভাগ দোকানকে একটা payment page-এর প্রতিটা script-এর তালিকা রাখতে, প্রতিটা অনুমোদন করতে, আর বদলের জন্য page দেখতে বাধ্য করেছে।",
        ],
        changes: ["+ browser প্রতিটা script-এর fingerprint যাচাই করে"],
      },
      {
        short: "Guessing",
        title: "এক field করে guess করা",
        body: [
          "মেয়াদ বা code ছাড়া একটা card number হাতে একজন crook guess করতে পারে। একটা card কয়েক বছর টিকে, তাই প্রায় 60টা সম্ভাব্য মেয়াদের তারিখ আর 1,000টা code আছে: 60,000 জোড়া। একটা দোকান এত ব্যর্থতা block করে দেবে।",
          "2016 সালে Newcastle University-র গবেষকরা খুঁজে পান দোকান গুলো আলাদা field যাচাই করে, তাই একটা bot কিছু site-এ মেয়াদ আর অন্যগুলোতে code guess করতে পারে: প্রায় 60 + 1,000 চেষ্টা, অনেক দোকানে ছড়িয়ে যাতে কেউ বেশি দেখে না। 30টা site-এ একটা bot নিয়ে, এটা সেকেন্ডে পুরো বিবরণ খুঁজে পায়। Visa-র network টের পায়নি; Mastercard-এর 10 চেষ্টার মধ্যে এটা থামায়।",
        ],
        changes: ["+ Mallory-র bot, guess করছে"],
      },
      {
        short: "Tesco Bank",
        title: "Tesco Bank, November 2016",
        body: [
          "5 November 2016, Saturday, ভোর 2টে থেকে, attacker-রা কখনো দেখেনি এমন Tesco Bank debit card দিয়ে হাজার হাজার payment করে। তারা সম্ভবত একটা algorithm দিয়ে card number তৈরি করেছিল: bank এমন সংখ্যা দিয়ে card জারি করেছিল যেগুলো ক্রমে, তাই একটা আসল সংখ্যা পরেরটার দিকে ইঙ্গিত করে।",
          "অনেক payment পুরনো, stripe-ধরনের contactless mode ব্যবহার করে যা Tesco Bank তার card গুলোকে সমর্থন করতে কখনো চায়নি। 48 ঘণ্টায় attacker-রা 8,261টা account থেকে £2.26 million নেয়। Bank গ্রাহকদের refund করে, আর regulator 2018 সালে £16.4 million জরিমানা করে।",
        ],
      },
      {
        short: "3-D Secure",
        title: "Bank-কে যাচাই করতে বলা",
        body: [
          "<b>3-D Secure</b> Alice-এর bank-কে আবার loop-এ বসায়। অনুমোদনের আগে, bank Alice-কে তার banking app-এ payment নিশ্চিত করতে বলতে পারে, তার fingerprint বা মুখ দিয়ে। তার card বিবরণ হাতে চোরের কাছে তার ফোন নেই।",
          "2016 সালে প্রকাশিত সংস্করণ 2, দোকানকে bank-এ অনেক বেশি বিবরণ পাঠাতে দেয়, যেমন device আর delivery address; Visa বলে প্রায় দশ গুণ বেশি। লক্ষ্য হলো বেশির ভাগ কম-ঝুঁকির payment প্রশ্ন ছাড়া পেরোবে, আর শুধু অদ্ভুত গুলো চ্যালেঞ্জ হবে।",
        ],
        changes: ["+ Alice-এর banking app"],
      },
      {
        short: "তিনের দুটো",
        title: "Strong customer authentication",
        body: [
          "European নিয়ম এখন বেশির ভাগ online card payment-এর জন্য <b>strong customer authentication</b> চায়: তিনটের দুটো জিনিস, তুমি জানো এমন কিছু (একটা PIN বা password), তোমার আছে এমন কিছু (তোমার ফোন) আর তুমি এমন কিছু (একটা fingerprint)।",
          "সেগুলো 14 September 2019 থেকে প্রযোজ্য হয়, Europe-এ online card কেনাকাটাকে 2020-এর শেষ পর্যন্ত আর UK-তে 14 March 2022 পর্যন্ত সময় দেওয়া হয়। €30 পর্যন্ত ছোট payment এটা এড়াতে পারে, bank অনুযায়ী সারিতে পাঁচটা বা মোট €100 পর্যন্ত।",
        ],
      },
      {
        short: "কে payment করে",
        title: "ঘর্ষণ, আর fraud-এর খরচ কে দেয়",
        body: [
          "প্রতিটা বাড়তি প্রশ্ন checkout-এ কিছু গ্রাহক হারায়, তাই দোকান ঘর্ষণ পছন্দ করে না। নিয়মগুলো এটা টাকা দিয়ে ভারসাম্য করে: একটা payment bank দিয়ে ঠিকভাবে যাচাই করা হলে, bank সাধারণত যেকোনো fraud বহন করে; কোনো দোকান যাচাই এড়িয়ে গেলে, সাধারণত দোকানই করে।",
          "Criminal-রা এখন card-এর বদলে মানুষকে লক্ষ্য করে, “bank-এর fraud team” সেজে Alice-কে ফোন করে আর তার app-এ একটা payment অনুমোদন করতে বলে। App এখন বলে সে কী অনুমোদন করছে আর কতের জন্য, তাই সেটা পড়ুন।",
        ],
      },
      {
        short: "Recap",
        title: "Recap",
        body: [
          "Online-এ, একটা card হলো জানার মতো তিনটে জিনিস। সেগুলো জমা রাখা দোকান ভেঙে পড়েছিল, তাই hosted field card সরাসরি payment provider-এর কাছে পাঠায় আর দোকানকে একটা token দেয়। Skimming script তবু page পড়ে, যেমন 2018 সালে Ticketmaster-এ, তাই payment page এখন তাদের script pin করে আর দেখে। Tesco Bank-এর 2016-এর মতো guessing attack network-গুলো pattern লক্ষ্য করে থামায়, আর 3-D Secure bank-কে তার app-এ buyer যাচাই করতে দেয়।",
          "Scorecard: মেয়াদ আর code এক field করে guess করা brute force-কে বেঁকায়। Record করা checkout গুলো ভবিষ্যতের quantum computer দিয়ে decrypt করা যেতে পারত। একটা বদলানো script প্রতিটা card পড়ে। Scammer মানুষকে অনুমোদন করতে ঠকায়, আর AI bot গুলো আর সেগুলো থামানো risk score — দুটোকেই সাহায্য করে।",
        ],
      },
    ],
  },
  "bank-heists": {
    goals: [
      "Bank গুলো কীভাবে একে অপরের মধ্যে টাকা নাড়ায়",
      "Bank-এর ভেতরের attacker কীভাবে টাকা বাইরে নেয়",
      "€13 million চুরি সময়ে কী ধরেছে",
      "Bank গুলো পরে কী বদলেছে",
    ],
    steps: [
      {
        short: "Message দিয়ে টাকা",
        title: "Bank গুলো message দিয়ে টাকা নাড়ায়",
        body: [
          "Bank গুলো খুব কমই cash নাড়ায়। London-এ Alice-এর bank যখন America-র একটা কোম্পানিকে $1 million payment করে, এটা New York-এর একটা bank-এ একটা instruction পাঠায় যেখানে এটা dollar রাখে। Instruction-টা <b>SWIFT</b> পেরিয়ে যায়, যে network 200-এর বেশি দেশ আর অঞ্চলে 11,500-এর বেশি bank আর অন্য প্রতিষ্ঠান একে অপরকে payment message পাঠাতে ব্যবহার করে: 2025 সালে প্রতিদিন প্রায় 60 million।",
          "SWIFT message বহন করে, টাকা নয়। New York bank instruction পড়ে, যাচাই করে এটা Alice-এর bank-এর নিজের SWIFT connection থেকে এসেছে, ওই account থেকে $1 million নিয়ে payment করে। একটা confirmation London-এ ফিরে আসে।",
        ],
      },
      {
        short: "ভেতরে",
        title: "সঠিক computer থেকে একটা message",
        body: [
          "New York bank একটা instruction বিশ্বাস করে কারণ এটা Alice-এর bank-এর নিজের connection দিয়ে আসে, বৈধ credential সহ। London-এ keyboard-এর সামনে কে বসে আছে সেটা দেখতে পারে না।",
          "তাই একজন attacker-কে SWIFT, বা কোনো encryption ভাঙতে হবে না। তাদের একটা bank-এর network-এর ভেতরে ঢুকতে হবে, payment পাঠানো computer গুলোতে পৌঁছাতে হবে, আর staff-এর মতো সেগুলো ব্যবহার করতে হবে।",
        ],
        changes: ["+ Mallory, bank-এর বাইরে"],
      },
      {
        short: "একটা email",
        title: "একজন employee-কে একটা email",
        body: [
          "Late 2013 থেকে একটা gang ঠিক এটাই 40-এর বেশি দেশে 100-এর বেশি bank আর অন্য আর্থিক কোম্পানির সঙ্গে করে। এটা <b>Carbanak</b> নামে পরিচিত হয়, তার malware-এর নামে। ঢোকার পথ ছিল booby-trapped attachment সহ bank staff-কে একটা email: এক click একটা computer-এ malware বসায়।",
          "সেখান থেকে gang network দিয়ে টাকা সামলানো machine গুলোতে সরে যায়, আর প্রায়ই দুই থেকে চার মাস দেখে। Kaspersky February 2015-এ এটা প্রকাশ করলে, খুঁজে পায় gang bank-এর রুটিন শিখতে staff screen record করেছিল, যাতে তাদের নিজের কাজ স্বাভাবিক দেখায়।",
        ],
        changes: ["+ Mallory bank-এর ভেতরে"],
      },
      {
        short: "বাইরে যাওয়ার তিন উপায়",
        title: "Timer-এ cash machine",
        body: [
          "তারপর gang তিন উপায়ে টাকা নেয়। এটা cash machine গুলোকে একটা ঠিক সময়ে payout করতে বলে, gang member machine-এর পাশে অপেক্ষা করে সংগ্রহ করে। এটা নিজের account গুলোতে transfer পাঠায়। আর এটা balance বাড়িয়ে দেয় যাতে <b>money mule</b> গুলো বাড়তিটা নিতে পারে: ধরুন একটা account-এ $1,000 আছে; সেটা $10,000-এ সেট করুন, $9,000 নিন, আর গ্রাহক এখনো $1,000 দেখে, তাই কেউ অভিযোগ করে না।",
          "Kaspersky haul-কে প্রতি raid-এ $10 million পর্যন্ত রাখে। 2018 নাগাদ Europol পুরোটা মিলিয়ে €1 billion-এর বেশি গোনে।",
        ],
        changes: ["+ cash machine আর একটা money mule"],
      },
      {
        short: "গ্রেপ্তার",
        title: "Spain-এ ধরা",
        body: [
          "26 March 2018-এ Europol ঘোষণা করে gang-এর নেতা Spain-এর Alicante-এ গ্রেপ্তার হয়েছে, Spanish National Police-এর সঙ্গে Europol, FBI আর আরও কয়েকটা দেশের পুলিশের তদন্তের পর।",
          "চার বছরের বেশি লাগে। একটা gang একটা laptop থেকে 40টা দেশের bank লুট করতে পারে, কিন্তু গ্রেপ্তারে প্রতিটা দেশের পুলিশের জানা ভাগ করা লাগে। Bank তার অপেক্ষা করতে পারে না: defense-কে bank-এর ভেতরে থাকতে হবে।",
        ],
      },
      {
        short: "Valletta",
        title: "বুধবারে €13 million",
        body: [
          "13 February 2019-এ Malta-র <b>Bank of Valletta</b>-এর staff এগারোটা আন্তর্জাতিক payment খুঁজে পায় যা bank-এর কেউই করেনি, মোট মূল্য প্রায় €13 million। সেগুলো UK, US, Czech Republic আর অন্যত্র bank গুলোর দিকে যাচ্ছিল।",
          "Bank-এর network-এর ভেতরে থাকা attacker-রা সেগুলো bank-এর নিজের system থেকে পাঠিয়েছিল, যেভাবে আসল payment বাইরে যায়। গ্রহণকারী bank গুলোর কাছে সেগুলো অন্য যেকোনো payment-এর মতো দেখায়।",
        ],
        changes: ["~ একটা আসল bank: Bank of Valletta"],
      },
      {
        short: "সব বন্ধ করো",
        body: [
          "Staff একই দিনে payment গুলো লক্ষ্য করে, bank-এর record-এর সঙ্গে আসলে যা পাঠানো হয়েছিল তার routine যাচাই চলাকালীন। তারপর bank একটা কঠোর কাজ করে: সবকিছু বন্ধ করে দেয়, branch, cash machine, online banking আর email, যাতে attacker আর পাঠাতে না পারে। বেশির ভাগ service পরের দিন ফিরে আসে।",
          "Malta-র prime minister parliament-কে বলেন payment গুলো খুঁজে বের করা হয়েছে আর উল্টানো হচ্ছে। May নাগাদ bank বলেছিল তারা যথেষ্ট অংশ পুনরুদ্ধার করেছে; তার chairman এটাকে প্রায় €10 million-এ রাখেন। গতিটাই কথা: একটা account-এ এখনো বসে থাকা টাকা ফেরত পাঠানো যায়; cash হিসেবে নেওয়া টাকা যায় না।",
        ],
        changes: ["~ সবকিছু বন্ধ"],
      },
      {
        short: "RBS WorldPay",
        title: "12 ঘণ্টায় $9 million",
        body: [
          "November 2008-এ attacker-রা <b>RBS WorldPay</b>-এর ভেতরে ঢুকে পড়ে, Royal Bank of Scotland-এর Atlanta-ভিত্তিক card-processing arm। তারা তার payroll card গুলোকে রক্ষা করা encryption ভেঙে ফেলে, কিছু নিয়োগকর্তা যার উপর বেতন দেয় সেই debit card গুলো, আর card গুলোর cash limit বাড়িয়ে দেয়।",
          "8 November-এ 44টা copy করা card নিয়ে casher-রা cash machine-এ যায়। 12 ঘণ্টার কম সময়ে তারা অন্তত 280টা শহরে 2,100-এর বেশি machine থেকে $9 million-এর বেশি নেয়। সেটা প্রতি machine-এ প্রায় $4,300, আর প্রতি মিনিটে প্রায় তিনটা machine।",
        ],
        changes: ["~ একটা card processor আর তার cash machine"],
      },
      {
        short: "Log",
        title: "Record যা তারা মুছতে পারে না",
        body: [
          "Prosecutor-রা বলেছিলেন attacker-রা network-এর ভেতর থেকে live withdrawal দেখছিল, তারপর তারা যা করেছে তা লুকাতে data মুছতে চেষ্টা করে।",
          "Defender-রা তার জন্য পরিকল্পনা করে। প্রতিটা system তার record-এর একটা copy, ঘটার সঙ্গে সঙ্গে, নিজস্ব login-সহ আলাদা একটা log store-এ পাঠায়, যেখানে entry যোগ করা যায় কিন্তু বদলানো যায় না। একজন attacker আসলটা মুছে ফেলতে পারে; copy ইতিমধ্যে বেরিয়ে গেছে, তাই trail বেঁচে থাকে।",
        ],
        changes: ["~ PC এখন প্রতিটা record-এর copy রাখে"],
      },
      {
        short: "SWIFT নিয়ম",
        title: "প্রতিটা SWIFT ব্যবহারকারীর জন্য নিয়ম",
        body: [
          "SWIFT একটা bank-এর network ঠিক করতে পারে না, তাই এটা সবার জন্য নিয়ম ঠিক করে। এর <b>Customer Security Programme</b>, bank গুলোর SWIFT computer দিয়ে চুরির ধারাবাহিকতার পর 2016 সালে চালু, বাধ্যতামূলক নিয়ন্ত্রণ তালিকাভুক্ত করে: SWIFT computer গুলো তাদের নিজস্ব দেওয়ালঘেরা zone-এ রাখুন, multi-factor login ব্যবহার করুন, শক্তিশালী account সীমিত করুন, সবকিছু log করুন, আর অস্বাভাবিক কিছুর জন্য payment যাচাই করুন।",
          "প্রতিটা SWIFT ব্যবহারকারীকে প্রতি বছর নিশ্চিত করতে হয় যে এটা পূরণ করে, আর 2021 সাল থেকে স্বাধীনভাবে তা যাচাই করিয়ে নিতে হয়। অস্বাভাবিক পরিমাণ, নতুন গ্রহীতা আর অদ্ভুত সময়ে পাঠানো message গুলো মানুষের জন্য ধরে রাখা হয়।",
        ],
        changes: ["~ SWIFT computer গুলো bank-এর বাকি অংশ থেকে দেওয়ালঘেরা"],
      },
      {
        short: "PIN",
        title: "যে PIN কেউ পড়তে পারে না",
        body: [
          "Cash machine PIN ভালোভাবে রক্ষা করে। Keypad লেখার মুহূর্তেই সেটা encrypt করে, একটা ঘাঁটানো block-এ, আর সেটা tamper-resistant hardware-এর ভেতরে যাচাই করা হয়, bank-এর <b>hardware security module</b> (HSM), বা card-এর নিজের chip। নিয়ম বলে plain PIN-কে কখনো এমন hardware-এর বাইরে দেখা যাওয়া উচিত নয়।",
          "তাই attacker-রা এটা পাশ কাটায়। RBS WorldPay-এ তারা machine-এ PIN guess করেনি: processor-এর ভেতর থেকে তারা তার card data-র চারপাশের encryption ভেঙে, casher-দের তাদের PIN সহ card number হাতে দেয়, আর limit বাড়িয়ে দেয়। একটা শক্তিশালী vault কোনো সাহায্য করে না যদি কেউ বদলাতে পারে এটা কার জন্য খোলে।",
        ],
      },
      {
        short: "Recap",
        title: "Recap",
        body: [
          "Bank গুলো SWIFT message দিয়ে টাকা নাড়ায়, আর একটা bank-এর নিজের computer থেকে আসা message বিশ্বাস করা হয়। Carbanak staff email দিয়ে 100-এর বেশি bank-এ ঢুকে €1 billion-এর বেশি নেয়, আংশিক timer-এ payout করা cash machine দিয়ে। Bank of Valletta একই দিনে €13 million ভুয়া payment লক্ষ্য করে সবকিছু বন্ধ করে দেয়। RBS WorldPay 12 ঘণ্টার কম সময়ে 2,100টা cash machine-এ $9 million-এর বেশি হারায়। Fix গুলো: নাগালের বাইরে copy করা record, SWIFT-এর বার্ষিক নিয়ম, আর প্রতিটা অস্বাভাবিক payment-এ যাচাই।",
          "Scorecard: কোনো guessing লাগেনি, কারণ attacker-রা আসল login ব্যবহার করেছিল; SWIFT-এর signature গুলোকে একটা quantum computer-এর বিরুদ্ধে বদলাতে হবে। Booby-trapped attachment গুলো staff computer-এ malware বসায়, আর একজন মানুষের এক click-ই ছিল ঢোকার পথ। অস্বাভাবিক জিনিস মানুষের জন্য flag করা automated payment যাচাই, defender-দের পক্ষে আছে।",
        ],
      },
    ],
  },
};
