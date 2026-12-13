/* Well-Kept Secrets — Bangla step text, chapter 9 (Cryptocurrency), part 2. */
export const WKS_STEPS_BN_9B = {
  "bitcoin-keys": {
    goals: [
      "একটা key কীভাবে address হয়ে ওঠে",
      "Seed phrase কী",
      "মানুষ কীভাবে তাদের coin হারায়",
      "একটা hardware wallet কী রক্ষা করে",
    ],
    steps: [
      {
        short: "কোনো account নেই",
        title: "কোনো account নেই, শুধু key",
        body: [
          "একটা bank আপনার নাম জানে আর আপনার password reset করতে পারে। Bitcoin-এ মোটেও কোনো account নেই। Ledger শুধু রেকর্ড করে, প্রতিটা coin-এর জন্য, কোন key সেটা খরচ করতে অনুমোদিত।",
          "তাই bitcoin-এর মালিকানা মানে একটা <b>private key</b> ধরে রাখা। যার কাছে এটা আছে সে coin গুলো খরচ করতে পারে, আর হারিয়ে গেলে কেউ payment উল্টাতে বা key ফেরত দিতে পারে না।",
        ],
      },
      {
        short: "Private key",
        title: "একটা private key একটা random সংখ্যা",
        body: [
          "একটা private key হলো 1 থেকে প্রায় 1.16 × 10⁷⁷ পর্যন্ত random বেছে নেওয়া একটা সংখ্যা, একটা range প্রায় 2²⁵⁶-এর মতো বড়। 256টা coin toss ভাবুন heads আর tails হিসেবে লেখা।",
          "অন্য কারো guess করা আশাহীন। Curve-এর উপর সেরা জানা attack-এও প্রায় 2¹²⁸ ধাপ লাগে, AES key দিয়ে যে দেয়ালের সঙ্গে আপনার দেখা হয়েছিল (module 02) একই। বিপদ কখনো সংখ্যার আকারে নয়; এটা কীভাবে বেছে নেওয়া হয়েছিল আর কোথায় রাখা হয়েছে তাতে।",
        ],
      },
      {
        short: "Public key",
        title: "Public key: শুধু একমুখী",
        body: [
          "Bitcoin elliptic curve secp256k1 ব্যবহার করে (module 03)। Curve-এর স্থির শুরুর point-কে private key দিয়ে গুণ করলে আরেকটা point পাওয়া যায়: <b>public key</b>।",
          "এগিয়ে যেতে সেকেন্ডের ভগ্নাংশ লাগে। পেছনে যেতে, public key থেকে private key-তে, elliptic-curve discrete log problem, যা এই আকারের সংখ্যার জন্য কোনো সাধারণ computer সমাধান করতে পারে না।",
        ],
        changes: ["+ Alice-এর public key"],
      },
      {
        short: "Address",
        title: "Address: key-র একটা hash",
        body: [
          "সাধারণ ধরনের address হলো public key-র একটা hash: SHA-256, তারপর RIPEMD-160, যা 20 byte দেয়, bc1q…7k2-এর মতো একটা ছোট string হিসেবে লেখা। Alice যারা তাকে payment করতে চায় তাদের এটাই দেয়।",
          "একটা hash উল্টানো যায় না, তাই Alice খরচ না করা পর্যন্ত, দুনিয়া শুধু hash দেখে আর তার public key লুকানো থাকে। November 2021 থেকে ব্যবহৃত নতুন Taproot address গুলো public key-র একটা রূপ নিজের address-এই বসায়।",
        ],
        changes: ["~ coin গুলো এখন Alice-এর address-এ"],
      },
      {
        short: "খরচ",
        title: "খরচ মানে sign করা",
        body: [
          "খরচ করতে, Alice একটা transaction লেখে (“Bob-এর address-এ 0.5 BTC payment করো”) আর সেটা তার private key দিয়ে sign করে। সে সেটা, তার public key সহ, network-এ পাঠায়।",
          "প্রতিটা node দুটো জিনিস যাচাই করে: public key-টা coin-গুলো ধরে রাখা address-এ hash হয় কি না, আর signature-টা ওই key-এর জন্য বৈধ কি না। Alice কে তা কারো জানার দরকার নেই। এখন থেকে তার public key public।",
        ],
      },
      {
        short: "Seed phrase",
        title: "বারোটা শব্দ",
        body: [
          "একটা wallet প্রতিটা payment পাওয়ার জন্য নতুন key ব্যবহার করে, তাই এতে অনেক থাকে। প্রতিটাকে backup করার বদলে, এটা সেগুলো সব একটা secret থেকে বের করে আনে, 12 বা 24 শব্দের একটা <b>seed phrase</b> হিসেবে লেখা (BIP-39 নামের একটা standard)।",
          "শব্দগুলো 2,048-এর একটা তালিকা থেকে আসে। তাদের বারোটা 128টা random bit প্লাস একটা 4-bit checksum বহন করে, কারণ 2,048 = 2¹¹ আর 12 × 11 = 132। কাগজে লিখুন, আর ওই শব্দগুলো যেকোনো wallet-এ প্রতিটা key ফিরিয়ে আনে।",
        ],
        changes: ["+ Alice-এর seed phrase"],
      },
      {
        short: "হারানো",
        title: "শব্দ হারালে, coin হারাবে",
        body: [
          "কোনো bank ছাড়া, একটা হারানো key হারানো টাকা। 2024 সালে বিশ্লেষক Chainalysis গুনে প্রায় 1.8 million bitcoin যা 2014 সাল থেকে নড়েনি। কিছু হয়তো শুধু জমা রাখা, কিন্তু কোনগুলো কেউ বলতে পারে না, আর হারানো গুলো কখনো ফিরে আসে না।",
          "August 2013-এ Wales-এর একজন মানুষ একটা পুরনো hard drive ফেলে দেয় যা সে বলে 8,000 bitcoin-এর key ধরে রেখেছিল। এটা council landfill-এ যায়। January 2025-এ High Court তা খনন করার তার দাবি খারিজ করে, আর March-এ Court of Appeal শুনতে অস্বীকার করে।",
        ],
      },
      {
        short: "খারাপ random",
        title: "যে random সংখ্যা random ছিল না",
        body: [
          "প্রতিটা signature key-এর পাশাপাশি একটা নতুন secret random সংখ্যা ব্যবহার করে। একইটা দুবার ব্যবহার করলে আর যে দুটো signature দেখে সে স্কুলের algebra দিয়ে private key বের করে ফেলতে পারে।",
          "August 2013-এ Android-এর random number generator-এর একটা ত্রুটি ঠিক এটাই করে। Android ফোনের Bitcoin wallet app গুলো secret সংখ্যা পুনরাবৃত্ত করা signature বানায়, আর চোর key গুলো বের করে ফেলে। একটা 2014 সালের গবেষণায় দেখা যায় একজন চোর এটা পুনরাবৃত্ত করা wallet গুলো থেকে 59-এর বেশি bitcoin নিয়েছে।",
        ],
        changes: ["+ Mallory"],
      },
      {
        short: "চুরি হওয়া শব্দ",
        title: "“আপনার 24টা শব্দ নিশ্চিত করুন”",
        body: [
          "Key-তে পৌঁছাতে পারে না এমন চোর শব্দগুলোর পেছনে যায়। 2020 সালে wallet নির্মাতা Ledger hack হয়, আর সেই December-এ প্রায় 272,000 গ্রাহকের নাম, বাড়ির ঠিকানা আর ফোন নম্বর online পোস্ট হয়। গ্রাহকরা তখন email, চিঠি, এমনকি ডাকঘরে বদলানো device পায়, সবাই তাদের 24টা শব্দ চাইতে।",
          "অন্য malware clipboard দেখে। Alice যখন তার wallet-এ paste করতে Bob-এর address copy করে, এটা নীরবে Mallory-রটা বদলে দেয়। Payment বৈধ আর Alice দিয়ে sign করা; শুধু ভুল জায়গায় যায়।",
        ],
      },
      {
        short: "Hardware wallet",
        title: "যে key কখনো বেরোয় না",
        body: [
          "একটা <b>hardware wallet</b> হলো একটা ছোট device যা private key তার ভেতরে বানায় আর রাখে। Computer payment তৈরি করে, কিন্তু শুধু device sign করতে পারে, আর key কখনো বের হয় না, তাই computer-এর malware এটা copy করতে পারে না।",
          "এর নিজের screen আসল পরিমাণ আর address দেখায়, আর Alice device-এর একটা button দিয়ে অনুমোদন করে। Clipboard malware address বদলালে, screen Bob-এর নয়, Mallory-র দেখায়। Computer নয়, screen পড়ুন।",
        ],
        changes: ["~ key একটা hardware wallet-এ সরে গেছে"],
      },
      {
        short: "Recap",
        title: "Recap",
        body: [
          "Bitcoin-এ কোনো account নেই, শুধু key আছে। একটা private key একটা random 256-bit সংখ্যা; public key হলো সেই সংখ্যা গুণ একটা curve point; একটা address হলো public key-র একটা hash, যা খরচ না করা পর্যন্ত লুকানো থাকে। বারোটা শব্দ প্রতিটা key পুনরুৎপাদন করে। মানুষ শব্দ হারিয়ে, খারাপ random সংখ্যা দিয়ে, ভুয়া form-এ শব্দ লিখে, আর address বদলানো malware দিয়ে coin হারায়। একটা hardware wallet key রাখে আর আপনি যা sign করছেন তা দেখায়।",
          "Scorecard: কেউ একটা 256-bit key guess করবে না, কিন্তু Shor's algorithm চালানো একটা বড় quantum computer একটা public key থেকে একটা private key বের করতে পারবে, তাই যাদের public key ইতিমধ্যে record-এ আছে এমন coin ফাঁস (module 12)। Random number generator-এর bug key ফাঁস করেছে, মানুষই coin হারানোর প্রধান উপায়, আর AI ভুয়া চিঠি আর email আরও বিশ্বাসযোগ্য করে।",
        ],
      },
    ],
  },
  "bitcoin-transaction": {
    goals: [
      "একটা wallet কেন balance নয়, coin ধরে রাখে",
      "Fee কোথা থেকে আসে",
      "একটা payment block-এ যাওয়ার আগে কী ঘটে",
      "Unconfirmed কেন চূড়ান্ত নয়",
    ],
    steps: [
      {
        short: "কোনো balance নেই",
        title: "Balance নয়, coin",
        body: [
          "Alice-এর wallet বলে তার 0.8 BTC আছে। Ledger-এ এমন কোনো সংখ্যা নেই। এতে তার address গুলোতে দুটো আলাদা <b>unspent output</b> আছে, একটা 0.3 BTC আর একটা 0.5, প্রতিটা তার আগের payment থেকে পড়ে থাকা।",
          "এগুলোকে purse-এ দুটো banknote ভাবুন। Wallet তার জন্য সেগুলো যোগ করে, কিন্তু প্রতিটা পুরো হিসেবে খরচ হয়।",
        ],
      },
      {
        short: "Input",
        title: "পুরো output খরচ করো",
        body: [
          "Alice Bob-কে 0.6 BTC payment করতে চায়। কোনো note-ই তা কভার করে না, তাই তার transaction দুটোকেই <b>input</b> হিসেবে ব্যবহার করে: 0.3 + 0.5 = 0.8 BTC।",
          "প্রতিটা input আগের একটা output-এর দিকে ইঙ্গিত করে আর সেটার মালিক key থেকে একটা signature বহন করে (আগের lesson)। একবার খরচ হলে, একটা output চিরতরে চলে যায়; কিছুই এটা আবার খরচ করতে পারে না।",
        ],
        changes: ["+ Alice-এর transaction"],
      },
      {
        short: "Change",
        title: "Output আর change",
        body: [
          "Transaction নতুন output তৈরি করে: Bob-এর address-এ 0.6 BTC, আর বাকিটা Alice-এর নিজের নতুন address-এ ফিরে, যাকে বলে <b>change</b>, ঠিক যেমন একটা দোকান note থেকে আপনাকে coin ফেরত দেয়।",
          "Bob-এর এখন 0.6-এর একটা unspent output আছে যা সে পরে খরচ করতে পারে, আর Alice-এর নতুন একটা আছে 0.19998-এর। তার দুটো পুরনো চলে গেছে।",
        ],
        changes: ["+ Bob-এর output আর Alice-এর change"],
      },
      {
        short: "Fee",
        title: "Fee হলো যা পড়ে থাকে",
        body: [
          "কোনো fee বাক্স নেই। Fee সরলভাবে input বিয়োগ output: 0.8 − 0.6 − 0.19998 = 0.00002 BTC। Bitcoin <b>satoshi</b>-তে গোনে, প্রতি bitcoin-এ 100 million, তাই সেটা 2,000 satoshi।",
          "যিনি transaction অন্তর্ভুক্ত block mine করেন তিনি এটা সংগ্রহ করেন, নতুন coin-এর উপরে। Change output যোগ করতে ভুলে গেলে পুরো পার্থক্যটাই fee হয়ে যায়।",
        ],
      },
      {
        short: "Fee rate",
        title: "জায়গার জন্য payment",
        body: [
          "Block-এর সীমিত জায়গা আছে, <b>virtual byte</b> (vB)-এ মাপা। Alice-এর transaction, দুটো input আর দুটো output নিয়ে, প্রায় 200 vB নেয়, তাই এটা প্রতি vB-তে 2,000 ÷ 200 = 10 satoshi payment করে।",
          "Miner-রা পাঠানো পরিমাণের পরোয়া করে না, শুধু প্রতি byte-এর fee-র। একই জায়গা নেওয়া 100 BTC-এর একটা payment আর 0.001 BTC-এর একটা একই শর্তে প্রতিযোগিতা করে।",
        ],
      },
      {
        short: "Script",
        title: "প্রতিটা output একটা ক্ষুদ্র program",
        body: [
          "প্রতিটা output একটা ছোট <b>script</b> বহন করে যা বলে এটা খরচ করতে কী লাগবে। Bob-এরটা কার্যত বলে: এমন একটা public key দেখাও যার hash এই address, আর ওই key থেকে একটা বৈধ signature।",
          "Bob যখন এটা খরচ করে, প্রতিটা node তার key আর signature দিয়ে script চালায়। এটা “true”-এ শেষ হলে, input বৈধ। Script গুলো দুই-তিন signature-ও চাইতে পারে, বা একটা time lock-ও।",
        ],
      },
      {
        short: "Mempool",
        title: "অপেক্ষার ঘর",
        body: [
          "Alice-এর wallet signed transaction কয়েকটা node-এ পাঠায়, আর তারা এগিয়ে দেয় যতক্ষণ না পুরো network-এ তা থাকে। প্রতিটা node unconfirmed transaction গুলো <b>mempool</b> নামের একটা অপেক্ষার ঘরে রাখে।",
          "একটা miner তার পরের block mempool থেকে ভরে, সবচেয়ে বেশি fee rate আগে, যতক্ষণ না block পূর্ণ হয়। তারপর একটা নতুন block, প্রায় 10 মিনিট পরে, পরের batch নেয়।",
        ],
        changes: ["+ mempool, একজন miner আর পরের block"],
      },
      {
        short: "আটকে",
        title: "Queue-এ আটকে",
        body: [
          "অনেক মানুষ একসাথে payment করলে, mempool ভরে যায়, আর fee rate ওপরে ওঠে। অন্যরা প্রতি vB-তে 50 satoshi দিলে, Alice-এর 10 ঘণ্টা বা দিন অপেক্ষা করতে পারে।",
          "Fee উল্টো পথেও ভুল যায়। 10 September 2023-এ payments firm Paxos 19.82 BTC fee সহ একটা ছোট payment পাঠায়, প্রায় $520,000। এটা নেওয়া mining pool, F2Pool, পাঁচ দিন পরে তা ফেরত দেয়।",
        ],
      },
      {
        short: "Replace",
        title: "বেশি fee দিয়ে বদলাও",
        body: [
          "Alice একটা আটকে থাকা payment ঠিক করতে পারে একই input গুলো বেশি fee দিয়ে খরচ করা নতুন একটা সংস্করণ পাঠিয়ে, ধরুন 60 sat/vB। Node গুলো পুরনোটা তাদের mempool থেকে নতুনটার জন্য বদলায়। এটাই <b>replace-by-fee</b>।",
          "এটা opt-in নিয়ম হিসেবে শুরু হয় (BIP 125, 2015)। Bitcoin Core October 2024-এ এটাকে default করে, আর April 2025 থেকে এটা বন্ধ করা যায় না। শুধু একটা সংস্করণই কখনো mine হতে পারে, কারণ তারা একই coin খরচ করে।",
        ],
      },
      {
        short: "চূড়ান্ত নয়",
        title: "Zero confirmation চূড়ান্ত নয়",
        body: [
          "একই trick Bob-এর বিরুদ্ধেও কাজ করে। Payment একটা block-এ না যাওয়া পর্যন্ত, Alice একই input গুলো নিজের কাছে ফিরিয়ে খরচ করা একটা replacement পাঠাতে পারত, বেশি fee সহ, আর miner-রা বরং সেটাই নিত।",
          "তাই zero confirmation-ওয়ালা একটা payment একটা প্রতিশ্রুতি, টাকা নয়। একটা coffee-র জন্য ঝুঁকি মূল্যবান হতে পারে; একটা গাড়ির জন্য, Bob-এর কয়েকটা confirmation অপেক্ষা করা উচিত।",
        ],
      },
      {
        short: "Recap",
        title: "Recap",
        body: [
          "Bitcoin কোনো balance রাখে না, শুধু unspent output রাখে। একটা transaction পুরো output গুলো input হিসেবে খরচ করে আর নতুন তৈরি করে, সাধারণত একটা payee-কে আর একটা change হিসেবে ফেরত; fee হলো যা পড়ে থাকে, প্রতি virtual byte-এ দাম ধরা। প্রতিটা output একটা script বহন করে যা বলে কীভাবে সেটা খরচ করা যায়। Transaction গুলো mempool-এ অপেক্ষা করে যতক্ষণ না একজন miner সেগুলো অন্তর্ভুক্ত করে, ততক্ষণ বেশি fee দিয়ে বদলানো যায়, আর তাই zero confirmation-এ চূড়ান্ত নয়।",
          "Scorecard: signature আর hash guess করার বিরুদ্ধে টিকে থাকে, কিন্তু খরচ করা public key প্রকাশ করে, যা ভবিষ্যতের quantum computer ব্যবহার করতে পারবে। Script কীভাবে যাচাই করা হয় তাতে একটা bug কাউকে তার নয় এমন coin খরচ করতে দিতে পারে। আর মানুষ চূড়ান্ত ভুল করে: একটা ভুল address বা অনুপস্থিত change output উল্টানো যায় না।",
        ],
      },
    ],
  },
  "smart-contracts": {
    goals: [
      "পেছনে ডাকা কীভাবে একটা contract খালি করে",
      "Deploy করা একটা contract ঠিক করা কেন কঠিন",
      "Flash loan আর price feed কীভাবে অপব্যবহার হয়",
      "Bridge কেন বিশাল লক্ষ্য",
      "Code-এর চারপাশের defense গুলো",
    ],
    steps: [
      {
        short: "Contract",
        title: "টাকা ধরে রাখা code",
        body: [
          "Bitcoin-এর script শুধু বলতে পারে কে একটা coin খরচ করতে পারে। Ethereum, 30 July 2015-এ চালু, যে কাউকে তার ledger-এ পুরো একটা program বসাতে দেয়, যাকে বলে <b>smart contract</b>। প্রতিটা node এটা চালায়, আর এটা ether, Ethereum-এর coin, ধরে রাখতে পারে আর নিজের নিয়মে তা দিতে পারে।",
          "দোকানদার ছাড়া একটা vending machine ভাবুন: একটা coin ঢোকান, আর code ঠিক করে কী বেরোবে। কেউ এটা থামাতে পারে না, আর default হিসেবে সেখানে থাকলে কেউ তার code বদলাতে পারে না।",
        ],
      },
      {
        short: "The DAO",
        title: "Code দিয়ে চালানো একটা fund",
        body: [
          "2016 সালে <b>The DAO</b> নামের একটা contract কোনো manager ছাড়া একটা investment fund হতে বের হয়। বিনিয়োগকারীরা project-এ vote করত, আর যে কেউ যখন খুশি তার ভাগ ফিরিয়ে নিতে পারত।",
          "30 April থেকে 28 May 2016-এর মধ্যে এটা প্রায় 12 million ether নেয়, তখন মূল্য প্রায় $150 million। সবকিছু রক্ষা করত শুধু contract-এর code।",
        ],
      },
      {
        short: "পেছনে call",
        title: "আগে payment, পরে লিখে রাখা",
        body: [
          "ছেড়ে যেতে, একজন বিনিয়োগকারী contract-এর withdraw function ডাকে। এটা balance যাচাই করে, ether পাঠায়, আর শুধু তখনই balance শূন্যে সেট করে। কিন্তু অন্য একটা contract-এ ether পাঠানো ওই contract-এর code চালায়।",
          "Mallory-র 100-এর একটা fund-এ 1 ETH আছে। তার contract তার 1 ETH চায়, আর payment পৌঁছালে, তার code আবার জিজ্ঞেস করে প্রথম call শেষ হওয়ার আগেই। Balance এখনো 1 বলে, তাই আবার payment করে। দশটা round trip-এ 10 ETH। এটাই <b>re-entrancy</b>।",
        ],
        changes: ["+ Mallory আর তার contract"],
      },
      {
        short: "খালি",
        title: "17 June 2016",
        body: [
          "17 June 2016-এ কেউ The DAO-এর split function-এ এই ত্রুটিটা ব্যবহার করে, যেটা বিনিয়োগকারীরা ছেড়ে যেতে ব্যবহার করত। প্রায় 3.6 million ether, fund-এর এক তৃতীয়াংশ আর তখন মূল্য $50 million-এর বেশি, fund-এর এমন একটা copy-তে সরে যায় যা সে নিয়ন্ত্রণ করত।",
          "Fund-এর নিজের নিয়ম তখন ওই ether-কে copy-তে 27 দিন ধরে রাখে। Code ঠিক সেটাই করেছিল যা বলেছিল; শুধু লেখকরা যা বোঝাতে চেয়েছিলেন তা বলেনি।",
        ],
      },
      {
        short: "Fix",
        title: "লিখে রাখো, তারপর payment করো",
        body: [
          "Fix হলো সরানো একটা লাইন। Balance যাচাই করুন, শূন্যে সেট করুন, আর শুধু তখনই ether পাঠান। এখন Mallory-র code পেছনে ডাকলে, balance ইতিমধ্যে 0 বলে আর contract আর কিছু payment করে না।",
          "Developer-রা এই ক্রমকে বলে <b>checks, effects, interactions</b>। অনেক contract এমন একটা lock-ও যোগ করে যা একটা call চলাকালীন যেকোনো নতুন call অস্বীকার করে।",
        ],
      },
      {
        short: "Hard fork",
        title: "নিয়ম বদলে উল্টে দাও",
        body: [
          "The DAO-এর code patch করা যায়নি, তাই Ethereum নিজেকে বদলায়। 20 July 2016-এ, block 1,920,000-এ, upgraded node গুলো The DAO আর তার copy গুলো থেকে প্রায় 12 million ether সরিয়ে একটা recovery contract-এ নেয়, যেখানে বিনিয়োগকারীরা তাদের ether ফিরিয়ে নিতে পারে।",
          "সবাই একমত হয়নি ledger আবার লেখা উচিত। যারা অস্বীকার করেছিল তারা পুরনো নিয়ম চালাতে থাকে, আর ওই chain এখনো <b>Ethereum Classic</b> হিসেবে আছে। চুরি উল্টে দেওয়া network-কে দুটোতে ভাগ করে দেয়।",
        ],
        changes: ["− Mallory", "+ ভাগের পর দুটো chain"],
      },
      {
        short: "Flash loan",
        title: "একটা transaction-এর জন্য লক্ষ টাকা ধার",
        body: [
          "একটা Ethereum transaction সব বা কিছুই নয়: কোনো ধাপ ব্যর্থ হলে, প্রতিটা ধাপ উল্টে যায়। একটা <b>flash loan</b> সেটা ব্যবহার করে। একটা lending contract কোনো deposit ছাড়া যেকোনো পরিমাণ হাতে দেয়, একটা শর্তে: একই transaction শেষের আগে সেটা ফিরে আসে, প্লাস একটা ছোট fee। না আসলে, loan কখনো ঘটেইনি।",
          "তাই যে কেউ নিজের নেই এমন $10 million একটা transaction-এর দৈর্ঘ্যের জন্য command করতে পারে। সৎ trader-দের জন্য হ্যান্ডি, আর এর মানে একজন attacker-কে দুর্বল একটা contract-এ জোর খাটাতে আর ধনী হতে হবে না।",
        ],
        changes: ["+ Mallory-র contract", "+ একজন flash lender"],
      },
      {
        short: "Euler",
        title: "একটা function ভুলে যাওয়া যাচাই",
        body: [
          "13 March 2023-এ lending app Euler Finance প্রায় $197 million হারায়। Euler-এ টাকা নাড়ানোর প্রতিটা উপায় পরে যাচাই করত প্রতিটা loan এখনো তার deposit দিয়ে কভার আছে কি না, একটা ছাড়া: একটা নতুন function যা borrower-কে তাদের deposit-এর অংশ app-কে দান করতে দেয়।",
          "Flash-loan করা লক্ষ লক্ষ টাকা দিয়ে, attacker একটা বড় loan তৈরি করে, এত deposit দিয়ে দেয় যে সেটা খারাপভাবে under-covered হয়ে যায়, তারপর দ্বিতীয় একটা account থেকে নিয়মের দেওয়া discount-এ ওই খারাপ loan দখল করে। Early April নাগাদ attacker পুনরুদ্ধার করা যায় এমন সব funds ফিরিয়ে দেয়।",
        ],
      },
      {
        short: "দাম",
        title: "কার দাম?",
        body: [
          "একটা lending contract-কে জানতে হয় deposit গুলোর মূল্য কত, তাই এটা কোথাও থেকে একটা দাম পড়ে, যাকে বলে <b>oracle</b>। ওই দাম একটা ছোট market থেকে এলে, তা নাড়ানো যায়। ধরুন অল্প-লেনদেন token-এর $5 million কিনলে তার দাম দ্বিগুণ হয়ে যায়: প্রতিটা ধারক এখন দ্বিগুণ ধনী দেখায়, আর দ্বিগুণ ধার করতে পারে।",
          "October 2022-এ একজন trader Mango Markets-এর সঙ্গে এটা করে, তার নিজের token-এর দাম ঠেলে তুলে তার বিরুদ্ধে প্রায় $110 million ধার করে। New York-এর একটা jury April 2024-এ তাকে দোষী করে, কিন্তু May 2025-এ judge রায় গুলো উল্টে দেয়: কেসটা ভুল court-এ ছিল, আর প্রমাণ দেখায়নি সে কাউকে মিথ্যা বলেছে।",
        ],
        changes: ["− flash lender", "+ একটা price feed"],
      },
      {
        short: "Bridge",
        title: "শূন্য থেকে mint করা bridge",
        body: [
          "Blockchain গুলো একে অপরকে দেখতে পারে না, তাই একটা <b>bridge</b> সেগুলোকে যুক্ত করে। Solana-তে ether নাড়াতে, আপনি এটাকে Ethereum-এ bridge-এ lock করেন, আর bridge-এর guardian-রা sign করলে, এটা Solana-তে একই পরিমাণ wrapped ether mint করে। Lock করা সবকিছু একটা contract-এ বসে: একটা দৈত্যাকার লক্ষ্য।",
          "2 February 2022-এ Wormhole bridge 120,000 wrapped ether mint করে, $320 million-এর বেশি, পেছনে কিছুই lock না রেখে। এর Solana code আরেকটা account-কে জিজ্ঞেস করেছিল guardian-দের signature যাচাই করা হয়েছিল কি না, কিন্তু কখনো নিশ্চিত করেনি ওই account আসল system-এর। Attacker ভুয়া একটা পাস করে দেয় যা হ্যাঁ বলে। Trading firm Jump, যা Wormhole-কে সমর্থন করত, অনুপস্থিত ether ফিরিয়ে দেয়।",
        ],
        changes: ["− price feed", "+ bridge আর তার lock করা ether"],
      },
      {
        short: "Defence",
        title: "ধরে নাও একটা bug আছে",
        body: [
          "Deploy করা code ঠিক করা কঠিন বলে, defense গুলো এর আগে আর চারপাশে যায়। <b>Audit</b> আর formal যাচাই launch-এর আগে bug খোঁজে। <b>Limit</b> এক দিনে কত বের হতে পারে সীমিত করে, আর <b>time lock</b> বড় বদলগুলো অপেক্ষা করায়, ধরুন 48 ঘণ্টা, যাতে মানুষ তা আসতে দেখতে পারে।",
          "ছোট সংখ্যা দেখায় কেন। $10 million daily limit-সহ $320 million ধরে রাখা একটা bridge Wormhole-এর মতো একটা bug-এ সর্বোচ্চ $10 million হারায় কেউ pause না চাপা পর্যন্ত। খরচ হলো বিশ্বাস: যে pause switch ধরে রাখে সে একটা নতুন মধ্যস্থতাকারী, আর তার key গুলো হয়ে ওঠে পরের লক্ষ্য।",
        ],
        changes: ["− Mallory"],
      },
      {
        short: "Recap",
        title: "Recap",
        body: [
          "একটা smart contract হলো এমন code যা টাকা ধরে রাখে, প্রতিটা node-এ চলে আর সহজে বদলানো যায় না। The DAO তার বই আপডেটের আগে payment করে re-entrancy-তে তার ether-এর এক তৃতীয়াংশ হারায়, আর Ethereum তা উল্টাতে দুটোতে ভাগ হয়ে যায়। Flash loan যে কাউকে একটা transaction-এর জন্য লক্ষ টাকা ধার করতে দেয়, তাই একটা অনুপস্থিত যাচাই (Euler) বা একটা পাতলা দাম (Mango) যথেষ্ট। Bridge সবকিছু এক জায়গায় জড়ো করে, আর একটা যাচাই না করা account Wormhole-এর $320 million খরচ করে।",
          "Scorecard: cryptography guessing-এর বিরুদ্ধে টিকে থাকে, আর quantum computer Bitcoin-এর মতোই এর signature গুলোকে হুমকি দেয়। Bug-ই এটাকে ভাঙে, কারণ code-টাই vault। মানুষ admin আর pause key দিয়ে এটাকে বেঁকায়, আর AI দুই দিকে কাটে: এটা auditor আর attacker — দুজনকেই দ্রুত code পড়তে সাহায্য করে।",
        ],
      },
    ],
  },
  "breaking-bitcoin": {
    goals: [
      "একটা bug কীভাবে 184 billion bitcoin বানিয়েছিল",
      "Majority attack কী পারে আর কী পারে না",
      "একটা single node কীভাবে কেটে ফেলা যায়",
      "কে নিয়ম ঠিক করে",
      "Quantum computer কোথায় খাপ খায়",
    ],
    steps: [
      {
        short: "তিন স্তর",
        title: "Math, code আর মানুষ",
        body: [
          "Bitcoin তিনটা স্তরের উপর দাঁড়িয়ে। Math, hash আর signature, কখনো ভাঙা হয়নি। Code, প্রতিটা node নিয়ম যাচাই করতে চালানো program-টা, মানুষ লেখে। আর মানুষ, যারা node চালায়, mine করে আর বদলে একমত হয়, নিয়ম কী হবে ঠিক করে।",
          "শেষ দুটোর প্রতিটাই অন্তত একবার পিছলে গেছে। এই lesson সেই সময় গুলোর মধ্য দিয়ে যায়, আর প্রতিবার chain কীভাবে বেঁচে গেল।",
        ],
      },
      {
        short: "184 billion",
        title: "যে block 184 billion bitcoin বানাল",
        body: [
          "15 August 2010-এ block 74,638-এ এমন একটা transaction ছিল যার দুটো output-এ প্রতিটায় প্রায় 92 billion bitcoin, মোট 184,467,440,737 ছিল। মাত্র প্রায় 3.7 million অস্তিত্বে ছিল।",
          "Node গুলো যাচাই করত একটা transaction-এর output গুলো তার input-এর চেয়ে বেশি যোগ হয় কি না। কিন্তু মোটটা code ব্যবহৃত সংখ্যা ধরনের জন্য খুব বড় ছিল, তাই এটা একটা ক্ষুদ্র মানে ঘুরে গেল, যেন একটা তিন-digit counter যেখানে 600 + 600 পড়ে 200। যাচাই পাশ করে। এটাই একটা <b>integer overflow</b>।",
        ],
      },
      {
        short: "ঠিক করা",
        title: "পরের সকালের মধ্যে ঠিক",
        body: [
          "ঘণ্টার মধ্যে একজন developer অদ্ভুত block-টা লক্ষ্য করেন। তার ছয় ঘণ্টারও কম পরে, Satoshi সংস্করণ 0.3.10 প্রকাশ করেন, যা এত বড় যেকোনো output বাতিল করে। Upgrade করা node গুলো block 74,638 আর তার উপর গড়া সবকিছু অস্বীকার করে, আর miner-রা block 74,637 থেকে আবার শুরু করে।",
          "পরের সকাল নাগাদ নতুন branch লম্বা ছিল, block 74,691-এ, আর প্রতিটা node সেটাতে সরে যায়। 184 billion coin ইতিহাস থেকে অদৃশ্য হয়ে যায়। Code ঠিক হয়েছিল, কিন্তু দ্রুত কাজ করা মানুষগুলোই chain বাঁচায়।",
        ],
        changes: ["+ block 74,637 থেকে নতুন branch"],
      },
      {
        short: "2018 bug",
        title: "একবারে দুবার খরচ করো",
        body: [
          "September 2018-এ কেউ Bitcoin Core-এ একটা bug রিপোর্ট করে, এখন CVE-2018-17144। একই output দুবার খরচ করা একটা transaction, নিজের ভেতরেই, সংস্করণ 0.14 থেকে 0.16.2 ক্র্যাশ করে। আরও খারাপ, 0.15 থেকে 0.16.2-এ একজন miner এমন transaction মেনে নিতে পারত, শূন্য থেকে bitcoin তৈরি করে।",
          "সংস্করণ 0.16.3 18 September-এ আসে। বিজ্ঞপ্তি প্রথমে শুধু crash বর্ণনা করে; coin তৈরি করার অংশ প্রকাশিত হয় 20 September-এ, তাই node গুলো attacker-রা কীভাবে তা জানার আগে upgrade করার সময় পায়।",
        ],
        changes: ["− বাড়তি branch"],
      },
      {
        short: "2013 split",
        title: "একটা upgrade যা chain ভাগ করে",
        body: [
          "11 March 2013-এ নতুন সংস্করণ 0.8 চালানো একজন miner একটা বড় block বানায়। পুরনো সংস্করণের অনেক node সেটা বাতিল করে, কারো জানা ছিল না এমন একটা database সীমার কারণে। Network কয়েক ঘণ্টা নিজেদের নিয়ম অনুসরণ করে দুটো chain-এ ভাগ হয়ে যায়।",
          "Developer-রা সবচেয়ে বড় mining pool গুলোকে 0.7-এ ফিরে যেতে বলেছিলেন, যাতে পুরনো নিয়ম জেতে, আর 0.8 branch পরিত্যক্ত হয়। গোলমালে কেউ একই 211.9 BTC, প্রায় $10,000, দুটো chain-এই খরচ করে। Fix math দিয়ে নয়, একটা online chat room-এ ঠিক করা হয়।",
        ],
        changes: ["+ দুটো branch: v0.8 আর v0.7"],
      },
      {
        short: "51%",
        title: "ছোট chain-এ majority attack",
        body: [
          "ইতিহাস আবার লিখতে বাকি সবার চেয়ে বেশি mining power লাগে। Bitcoin-এ সেটা বিশাল, কিন্তু ছোট coin গুলো একই ধরনের mining ব্যবহার করে, আর power ঘণ্টা ধরে ভাড়া করা যায়। Mallory একটা coin payment করে, ওই payment ছাড়া গোপনে লম্বা একটা branch mine করে, তারপর প্রকাশ করে।",
          "January 2019-এ exchange Coinbase Ethereum Classic-এর সাম্প্রতিক block গুলোর 15টা rewrite খুঁজে পায়, 12টা double spend সহ, মূল্য প্রায় $1.1 million। Attacker-রা এভাবে May 2018-এ Bitcoin Gold দিয়ে অন্তত $18 million নেয়, আর Ethereum Classic 2020 সালে আরও তিনবার আক্রান্ত হয়।",
        ],
        changes: ["+ ভাড়া করা mining power নিয়ে Mallory"],
      },
      {
        short: "সীমা",
        title: "Majority যা করতে পারে না",
        body: [
          "অর্ধেকের বেশি power নিয়েও, Mallory শুধু বেছে নিতে পারে কোন বৈধ transaction গুলো যাবে, আর কোন ক্রমে। সে তার নিজের সাম্প্রতিক payment উল্টাতে পারে আর অন্যের গুলো বাদ দিতে পারে। সে তার নয় এমন coin sign করতে পারে না, বা নিয়ম অনুমোদন করে তার চেয়ে বেশি নিজেকে payment করতে পারে না, কারণ প্রতিটা node প্রতিটা block যাচাই করে।",
          "আর Bitcoin-এ, প্রতি সেকেন্ডে প্রায় 10²¹ hash-এ, আজকের miner-রা মিলিয়েও তার চেয়ে বেশি machine লাগবে। তাই বড় payment ছয়টা block অপেক্ষা করে, আর ছোট chain গুলোই যেখানে এই attack ঘটে।",
        ],
        changes: ["− গোপন branch"],
      },
      {
        short: "Eclipse",
        title: "একটা node ঘিরে ফেলো",
        body: [
          "আপনার node নতুন block সম্পর্কে মুষ্টিমেয় অন্য node, তার peer গুলো থেকে শেখে। 2015 সালে গবেষকরা USENIX Security-তে দেখান যথেষ্ট internet address থাকা একজন attacker একটা node-এর প্রতিটা connection ভরে ফেলতে পারে। তখন ওই node একটা <b>eclipse</b>-এ থাকে: এটা শুধু Mallory যা দেখায় তাই দেখে।",
          "সে এটাকে নিজের একটা branch খাওয়াতে পারে, তাই একটা দোকানের node এমন confirmation গোনে যা অন্য কেউ দেখে না, বা একজন miner-এর কাজ দুনিয়া উপেক্ষা করা একটা chain-এ নষ্ট করে। তার দুনিয়ার অর্ধেক power লাগে না, শুধু একটা node ঘিরে ফেলা লাগে।",
        ],
        changes: ["+ আপনার node-এর চারপাশে Mallory-র peer"],
      },
      {
        short: "Defence",
        title: "ঘিরে ফেলা কঠিনতর",
        body: [
          "গবেষকরা প্রথমে Bitcoin-এর developer-দের বলেন, আর 2015 সালে সংস্করণ 0.10.1 তাদের fix গুলো নেয়: একটা node অনেক network জুড়ে ছড়ানো address-এর বড় table রাখে আর random-এ peer বেছে নেয়, তাই কয়েকটা network থেকে address শুধু কয়েকটা slot ভরতে পারে।",
          "পরের সংস্করণ আরও যোগ করে। একটা node 8টা স্বাভাবিক outgoing connection রাখে প্লাস 2টো যা শুধু block পাস করে আর চেনা কঠিনতর, বিশ্বাস করার আগে নতুন address পরীক্ষা করে, আর restart-এর পর ইতিমধ্যে জানা peer-এর সঙ্গে আবার connect হয়। এটাকে eclipse করতে, Mallory-কে এখন ওই slot গুলোর প্রতিটা একসঙ্গে জিততে হবে।",
        ],
        changes: ["− Mallory-র peer"],
      },
      {
        short: "নিয়ম",
        title: "কে নিয়ম ঠিক করে?",
        body: [
          "কেউ দায়িত্বে নেই, তাই নিয়ম বদলাতে প্রায় সবাইকে নতুন code চালাতে হয়। 2015 থেকে 2017 পর্যন্ত Bitcoin-এর ব্যবহারকারীরা লড়াই করে যে block গুলো বড় করা হবে কি না, যাতে বেশি payment মাপে, বা ছোট রাখা হবে, যাতে যে কেউ একটা node চালাতে পারে।",
          "কোনো পক্ষই অন্যকে বাধ্য করতে পারেনি। 1 August 2017-এ যারা বড় block চেয়েছিল তারা 8 MB block নিয়ে <b>Bitcoin Cash</b> হিসেবে আলাদা হয়ে যায়, আর 24 August-এ Bitcoin নিজে আলাদা একটা upgrade, SegWit, চালু করে। মানুষ দ্বিমত হলে, chain দুটো coin-এ ভাগ হয়ে যায়।",
        ],
        changes: ["+ একটা branch: Bitcoin Cash"],
      },
      {
        short: "Quantum",
        title: "Quantum প্রশ্ন",
        body: [
          "যথেষ্ট বড় একটা quantum computer <b>Shor's algorithm</b> চালিয়ে তার public key থেকে একটা private key বের করতে পারবে। যেসব coin-এর public key ইতিমধ্যে দৃশ্যমান, সবচেয়ে পুরনো ধরনের output-এ বা আগে খরচ করেছে এমন একটা address-এ, প্রথমে যিনি একটা বানাবেন তার কাছে তা খোলা থাকবে।",
          "Deloitte অনুমান করেছিল 4 million-এর বেশি bitcoin, প্রায় এক চতুর্থাংশ, এমন address-এ বসে; Chaincode Labs-এর 2025 সালের একটা গবেষণা এটাকে 4 থেকে 10 million-এ রাখে। এমন কোনো machine এখনো নেই। Fix হলো coin গুলো নতুন ধরনের signature-এ সরানো, যার জন্য যেকোনো নিয়ম বদলের মতোই একই ব্যাপক সম্মতি লাগবে (module 12)।",
        ],
        changes: ["− Bitcoin Cash branch"],
      },
      {
        short: "Recap",
        title: "Recap",
        body: [
          "Bitcoin-এর math টিকে গেছে, আর এর দুর্বল জায়গা গুলো code আর মানুষে ছিল। 2010 সালের একটা overflow 184 billion coin mint করে আর পরের সকালের মধ্যে উল্টে দেওয়া হয়; 2018 সালের একটা bug coin তৈরি করতে পারত আর নীরবে ঠিক করা হয়; 2013 সালের একটা upgrade chain ভাগ করে যতক্ষণ না miner-রা ফিরে যায়। Majority attack ছোট chain গুলোতে আঘাত করে, eclipse attack একটা single node ঘিরে ফেলে, আর নিয়ম বদলে প্রায় সবার মতামত লাগে, বা chain ভাগ হয়ে যায়।",
          "Scorecard: brute force আর AI hashing-এর মধ্যে কোনো shortcut খুঁজে পায় না। Quantum computer এটাকে বেঁকায়, কারণ লক্ষ লক্ষ coin দৃশ্যমান public key-এর পেছনে বসে। Bug এটাকে বেঁকায়, আর মানুষও তাই, কারণ এখন পর্যন্ত দুটোকেই সময়ে ধরা আর ঠিক করা হয়েছে।",
        ],
      },
    ],
  },
  "crypto-heists": {
    goals: [
      "Exchange গুলো কেন বেশির ভাগ coin offline রাখে",
      "Multisig কীভাবে সাহায্য করে, আর কখন করে না",
      "Bybit-এর signer-দের কীভাবে ঠকানো হয়েছিল",
      "আপনি যা sign করছেন তা যাচাই কেন করবেন",
    ],
    steps: [
      {
        short: "Key গুলো",
        title: "Math নয়, key চুরি করো",
        body: [
          "কেউ Bitcoin বা Ethereum-এর পেছনের cryptography ভাঙেনি। বড় চুরি গুলো সবই তা পাশ কাটিয়েছে: তারা key গুলো নিয়েছে, বা যারা সেগুলো ধরে রেখেছে তাদের sign করতে ঠকিয়েছে।",
          "Exchange আর bridge হাজার হাজার গ্রাহকের জন্য key ধরে রাখে, তাই টাকাটা সেখানে। Chainalysis গুনে 2024 সালে crypto চুরিতে $2.2 billion চুরি হয়, আর early December পর্যন্ত 2025 সালে $3.4 billion-এর বেশি।",
        ],
      },
      {
        short: "Mt. Gox",
        title: "Mt. Gox: ধীর ফাঁস",
        body: [
          "Mt. Gox একসময় দুনিয়ার সবচেয়ে বড় bitcoin exchange ছিল। 7 February 2014-এ এটা সব withdrawal থামিয়ে দেয়, আর 28 February-এ bankruptcy protection-এর জন্য আবেদন করে, বলে তার গ্রাহকদের প্রায় 750,000 bitcoin আর নিজের 100,000 চলে গেছে। পরে এটা একটা পুরনো wallet-এ 200,000 খুঁজে পায়।",
          "2023 সালে US prosecutor-রা দুজন মানুষকে Mt. Gox-এর wallet গুলো ধরে রাখা server-এ ঢুকে 2011 থেকে 2014-এর মধ্যে প্রায় 647,000 bitcoin নেওয়ার অভিযোগ আনে। কেউ থামানোর আগে প্রায় তিন বছর ধরে coin গুলো বেরিয়ে গেছে।",
        ],
        changes: ["+ Mallory"],
      },
      {
        short: "Hot আর cold",
        title: "বেশির ভাগ offline রাখো",
        body: [
          "Exchange গুলো এখন তাদের coin ভাগ করে। একটা <b>hot wallet</b>, যার key একটা online server-এ বসে, দিনের withdrawal-এর জন্য যথেষ্ট ধরে রাখে। বাকিটা <b>cold storage</b>-এ, যার key এমন device-এ থাকে যা কখনো internet ছোঁয় না আর ব্যবহারে কয়েকজন মানুষ লাগে।",
          "ছোট সংখ্যা কথাটা দেখায়। 100,000 BTC ধরে রাখা একটা exchange যা 2% hot রাখে, একটা hack হওয়া server-এ সর্বোচ্চ 2,000 BTC হারাতে পারে। আর প্রতিদিন chain-এর coin গুলো গ্রাহকদের পাওয়ার সঙ্গে মিলছে কি না যাচাই করলে, একটা ধীর ফাঁস এক দিনের মধ্যে ধরা পড়ে।",
        ],
        changes: ["− Mallory"],
      },
      {
        short: "Bitfinex",
        title: "চুরি হওয়া coin পায়ের ছাপ রাখে",
        body: [
          "2 August 2016-এ একজন hacker exchange Bitfinex থেকে 119,754 bitcoin নেয়। প্রতিটা bitcoin payment public, তাই তদন্তকারীরা coin গুলো wallet-এর পর wallet দিয়ে ভাগ হয়ে নড়ার সঙ্গে সঙ্গে অনুসরণ করতে পারে।",
          "February 2022-এ US agent-রা Manhattan-এ একটা বিবাহিত দম্পতিকে গ্রেপ্তার করে আর ওই bitcoin গুলোর 94,000-এর বেশি বাজেয়াপ্ত করে, মূল্য $3.6 billion-এর বেশি, Justice Department-এর ইতিমধ্যে সবচেয়ে বড় আর্থিক বাজেয়াপ্তি। স্বামী hack চালানোর কথা স্বীকার করে আর November 2024-এ পাঁচ বছরের সাজা পায়।",
        ],
        changes: ["+ Mallory"],
      },
      {
        short: "Multisig",
        title: "তিনের দুটো",
        body: [
          "Cold wallet গুলো সাধারণত একটা নয়, কয়েকটা signature চায়। একটা <b>2-of-3 multisig</b> wallet-এ, তিনজন মানুষ প্রতিটা একটা key ধরে রাখে, আর coin নড়ার আগে যেকোনো দুজনকে sign করতে হয়।",
          "তাই Mallory-র একটা নয়, দুটো key লাগবে। একটা চুরি করলে, coin নড়ে না; একটা key হারালে, অন্য দুটো এখনো sign করতে পারে। আসল প্রশ্ন হলো ওই key গুলো কতটা স্বাধীন।",
        ],
        changes: ["− Mallory", "+ signer-দের device"],
      },
      {
        short: "Ronin",
        title: "নয়-এর পাঁচ, চার এক জায়গায়",
        body: [
          "Ronin bridge, Axie Infinity খেলার জন্য Sky Mavis কোম্পানি দ্বারা তৈরি, একটা withdrawal অনুমোদন করতে তার 9টা validator key-এর 5টা লাগত। কিন্তু 9টার মধ্যে 4টা ছিল Sky Mavis-এরই নিজের, আর December 2021-এ পঞ্চম একটা validator Sky Mavis-কে তার হয়ে sign করতে দিয়েছিল। ওই অনুমতি কখনো ফিরিয়ে নেওয়া হয়নি।",
          "March 2022-এ attacker-রা Sky Mavis-এ ঢুকে পড়ে, US Treasury-এর বিবরণ অনুযায়ী একটা ভুয়া job offer দিয়ে: একজন engineer-কে পাঠানো malware-সহ একটা PDF। পাঁচটা key নিয়ে তারা 173,600 ETH আর 25.5 million USDC তোলে, প্রায় $600 million, আর ছয় দিন কেউ টের পায়নি। FBI উত্তর কোরিয়ার Lazarus Group-এর নাম দেয়।",
        ],
        changes: ["~ signer-রা Ronin-এর validator হয়ে যায়"],
      },
      {
        short: "ছড়িয়ে দাও",
        title: "যে key একসঙ্গে পড়তে পারে না",
        body: [
          "একটা threshold শুধু সাহায্য করে যদি key গুলো একবারে নেওয়া না যায়। সেগুলো আলাদা সংস্থাকে দিন, আলাদা ধরনের device-এ, আলাদা জায়গায়, যাতে কোনো একটা ঢুকে পড়া তাদের যথেষ্ট পরিমাণে পৌঁছাতে না পারে।",
          "লাগবে না এমন মুহূর্তেই access ফিরিয়ে নিন, আর wallet দেখুন। একটা ঠিক আকারের বেশি যেকোনো withdrawal-এ alert Ronin-এর গুলো ঘটার সঙ্গে সঙ্গে flag করত, ছয় দিন পরে নয়।",
        ],
        changes: ["~ validator-রা signer-এ ফিরে"],
      },
      {
        short: "Bybit",
        title: "Bybit: screen মিথ্যা বলেছিল",
        body: [
          "21 February 2025-এ exchange Bybit তার cold wallet থেকে ether সরায়, একটা multisig যার signer-রা Safe{Wallet} website দিয়ে transaction অনুমোদন করত, যেমন অনেকবার আগে করেছিল। Screen দেখায় Bybit-এর hot wallet-এ একটা রুটিন transfer।",
          "কিন্তু attacker-রা একজন Safe{Wallet} developer-এর computer-এ ঢুকে পড়েছিল আর website বদলে দিয়েছিল। Signer-রা আসলে যা অনুমোদন করেছিল তা wallet-এর নিয়ন্ত্রণ attacker-দের code-এর হাতে তুলে দেয়, যা এটা খালি করে: প্রায় 401,000 ETH, মোটামুটি $1.5 billion, তখনকার রেকর্ডে সবচেয়ে বড় crypto চুরি। FBI এটাকে উত্তর কোরিয়ার বলে দাবি করে।",
        ],
        changes: ["+ signing website-এ Mallory-র বদল"],
      },
      {
        short: "একটা screen",
        title: "তিনজন signer, একটা screen",
        body: [
          "Multisig signer যোগ করে, কিন্তু প্রতিটা Bybit signer একই website দেখত। তাদের hardware wallet raw transaction দেখাত, hex-এর একটা string যা তারা পড়তে পারত না, তাই তারা website যা বর্ণনা করেছিল তাতে sign করে। Security গবেষকরা একে <b>blind signing</b> বলে।",
          "ছোট সংখ্যা সমস্যাটা পরিষ্কার করে: একই screen-এর উপর নির্ভরশীল তিনটা signature তিনটে যাচাই নয়, একটা। Mallory-র তিনটা key লাগেনি; একটা website লাগত।",
        ],
      },
      {
        short: "Verify",
        title: "আপনি যা sign করছেন যাচাই করুন",
        body: [
          "Fix হলো transaction-টা এমন কোথাও যাচাই করা যেখানে attacker নিয়ন্ত্রণ করে না। <b>Clear signing</b> দিয়ে, hardware wallet transaction decode করে আর নিজের screen-এ সত্যিই কী করে তা দেখায়। প্রতিটা signer sign করার আগে দ্বিতীয়, স্বাধীন একটা tool দিয়েও সেটা যাচাই করতে পারে।",
          "Wallet গুলো নিয়মও যোগ করতে পারে: যেকোনো transaction অস্বীকার করুন যা wallet-এর নিজের code বদলায়, আর বড় নড়াচড়া এক দিন অপেক্ষা করান। এখন Mallory-কে একটা website নয়, তিনটা আলাদা screen ঠকাতে হবে।",
        ],
      },
      {
        short: "ঢোকার পথ",
        title: "একজন মানুষ, একটা file",
        body: [
          "FBI Ronin আর Bybit — দুটোকেই উত্তর কোরিয়ার hacker-দের দায়ী করে, আর Chainalysis উত্তর কোরিয়ার 2025 সালের নেওয়াকে $2.02 billion বা বেশি-তে রাখে। US সতর্কতা একই ঢোকার পথ বর্ণনা করে: সঠিক access-ওয়ালা একজন employee-কে লক্ষ্য করে ভুয়া job offer আর বন্ধুসুলভ message, যতক্ষণ না সে একটা file খোলে।",
          "তাই defense গুলো code-এর মতোই মানুষ আর প্রক্রিয়া নিয়ে: access-ওয়ালা কম মানুষ, এই পদ্ধতির বিরুদ্ধে training, আর কোনো একটা machine বা website নেই যা টাকা নাড়াতে পারে।",
        ],
        changes: ["~ device স্বাভাবিক অবস্থায় ফেরত"],
      },
      {
        short: "Recap",
        title: "Recap",
        body: [
          "সবচেয়ে বড় crypto চুরি গুলো math পাশ কাটিয়েছে। Mt. Gox বছরের পর বছর একটা hack হওয়া server থেকে coin ফাঁস করেছে; Bitfinex-এর coin public ledger জুড়ে অনুসরণ করে বাজেয়াপ্ত করা হয়; Ronin-এর 5-of-9 key বেশির ভাগ একটা কোম্পানির কাছে বসে ছিল; Bybit-এর signer-রা বদলানো website যা দেখিয়েছিল তাতে অনুমোদন করে। বেশির ভাগ coin offline রাখুন, প্রতিদিন balance যাচাই করুন, key গুলো একসঙ্গে পড়তে পারে না এমন মানুষের মধ্যে ছড়িয়ে দিন, আর attacker পৌঁছাতে পারে না এমন screen-এ আপনি যা sign করছেন তা যাচাই করুন।",
          "Scorecard: brute force টিকে থাকে, আর কারো quantum computer লাগেনি। Bug এটাকে বেঁকায়, একটা hack হওয়া server থেকে বদলানো website পর্যন্ত। মানুষ প্রতিবার এটাকে ভাঙে, আর AI ভুয়া recruiter আর message আরও বিশ্বাসযোগ্য করে আরও বেঁকায়।",
        ],
      },
    ],
  },
};
