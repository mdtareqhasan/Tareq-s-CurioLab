/* Well-Kept Secrets — Bangla step text, chapters 9 (Cryptocurrency)
   and 10 (Critical Infrastructure). Merged in bn-all.js. */
export const WKS_STEPS_BN_910 = {
  "double-spend": {
    goals: [
      "Bank-এর ledger আমাদের জন্য কী করে",
      "একটা digital coin কেন দুবার খরচ করা যায়",
      "Computer দিয়ে vote কেন কাজ করে না",
      "Bitcoin কীভাবে vote করে",
    ],
    steps: [
      {
        short: "একটা ledger",
        title: "ব্যাংক ledger রাখে",
        body: [
          "Alice-এর bank-এ £50 আছে আর সে Bob-কে £20 payment করে। কোনো note নড়ে না। Bank তার ledger-এ Alice-এর লাইন থেকে 20 সরিয়ে Bob-এর লাইনে 20 যোগ করে। আজ বেশির ভাগ টাকাই শুধু তাই: একটা bank-এর ledger-এ সারি।",
          "এটা কাজ করে কারণ bank লিখে রাখার আগে প্রতিটা payment যাচাই করে। Alice £70 payment করতে পারে না যা তার নেই, আর একই £20 দুবার খরচ করতে পারে না।",
        ],
      },
      {
        short: "বিশ্বাস",
        title: "Bank-কে সবকিছুতে বিশ্বাস করা হয়",
        body: [
          "Ledger শুধু ততটাই ভালো, যতটা bank। এটা একটা account freeze করতে পারে, একটা payment অস্বীকার করতে পারে, fee নিতে পারে, offline যেতে পারে, বা ব্যর্থ হতে পারে।",
          "9 March 2023-এ California-র Silicon Valley Bank-এর গ্রাহকরা এক দিনে প্রায় $42 billion তুলতে চায়। পরের দিন California-র banking regulator এটা বন্ধ করে দেয়। তার depositors শেষমেশ টাকা পায়, কিন্তু শুধু কারণ US সরকার এগিয়ে আসে। একটা ledger মানে সবকিছু ভুল যাওয়ার একটা জায়গা।",
        ],
      },
      {
        short: "Coin file",
        title: "টাকা হিসেবে একটা signed file",
        body: [
          "টাকা কি একটা file হতে পারে? Issuer একটা coin sign করে, banknote-এর মতো, আর আপনি তা সরাসরি হাতে দেন। একটা signature (module 03) প্রমাণ করে coin-টা আসল: issuer-এর private key ছাড়া কেউ একটা জাল করতে পারে না।",
          "1990 সালে cryptographer David Chaum Amsterdam-এ DigiCash প্রতিষ্ঠা করেন, ঠিক এটাই করতে। এর signed coin জাল করা যেত না।",
        ],
        changes: ["− bank", "+ Alice-এর coin, একটা signed file"],
      },
      {
        short: "Copy, paste",
        title: "Copy-paste টাকা",
        body: [
          "একটা file copy করা যায়। Alice coin #1 Bob-কে পাঠায়, তারপর একই file Carol-কে পাঠায়। দুজনেই signature যাচাই করে, আর দুটো signature-ই আসল। সে একটা coin দিয়ে দুবার payment করেছে।",
          "এটাই <b>double spend</b>, digital money-র কেন্দ্রীয় সমস্যা। Forgery সমাধান হয়েছে; copying হয়নি। DigiCash-এর উত্তর ছিল একটা bank যা খরচ হওয়া coin-এর তালিকা রাখত, যা বিশ্বাসযোগ্য মধ্যস্থতাকারীকে ফিরিয়ে আনে। এটা 1998 সালে bankruptcy-র জন্য আবেদন করে।",
        ],
        changes: ["+ Carol"],
      },
      {
        short: "সবাই",
        title: "সবাই ledger রাখে",
        body: [
          "Bitcoin-এর ধারণা হলো ledger রাখা কিন্তু bank বাদ দেওয়া। হাজার হাজার computer, যাদের বলে <b>node</b>, প্রতিটা পুরো একটা copy ধরে রাখে, আর যে কেউ একটা চালাতে পারে। প্রতিটা payment তাদের সবাইকে পাঠানো হয়।",
          "প্রতিটা node তার নিজের copy-র বিরুদ্ধে প্রতিটা payment যাচাই করে। একবার coin #1-কে Bob-এর কাছে যেতে দেখলে, এটা একই coin-এর পরের যেকোনো payment অস্বীকার করে। কোনো একটা node দায়িত্বে নেই।",
        ],
        changes: ["− coin file", "+ চারটা node, প্রতিটার ledger-এর একটা copy"],
      },
      {
        short: "কার ক্রম?",
        title: "কার ক্রম জেতে?",
        body: [
          "Internet-এ দেরি থাকে। Alice একই মুহূর্তে coin #1 Bob আর Carol-কে পাঠায়। Bob-এর কাছাকাছি node গুলো Bob-এর payment আগে শোনে; Carol-এর কাছাকাছি গুলো Carol-এরটা আগে শোনে।",
          "প্রতিটা node যেটা দ্বিতীয় শুনেছে তা অস্বীকার করে। এখন অর্ধেক copy বলে Bob coin-এর মালিক আর অর্ধেক বলে Carol-এর, আর কোনটা আগে এসেছে ঠিক করার মতো কোনো bank নেই।",
        ],
      },
      {
        short: "Vote?",
        title: "Computer দিয়ে vote?",
        body: [
          "Node গুলো কি vote করতে পারে, majority ক্রম ঠিক করে? একটা node শুধু একটা program, তাই Mallory server ভাড়া করে এক million চালু করে। 10,000 সৎ node-এর বিরুদ্ধে তার কাছে 99% vote আছে, আর ledger যা সে চায় তাই বলে।",
          "Vote জিততে অনেক identity জাল করাকে বলে <b>Sybil attack</b>, Microsoft Research-এর John Douceur-এর 2002 সালের একটা paper-এর নামে। Computer গোনে এমন যেকোনো system এভাবে কেনা যায়।",
        ],
        changes: ["+ Mallory আর তার ভুয়া node গুলো"],
      },
      {
        short: "কাজ",
        title: "কাজ দিয়ে vote",
        body: [
          "Bitcoin computer গোনার বদলে কাজ গোনে। Ledger-এর পরের page যোগ করতে, একটা computer-কে এমন একটা puzzle সমাধান করতে হয় যাতে অনেক electricity লাগে সমাধানে আর যাচাইয়ে এক মুহূর্ত। প্রতিটা node সবচেয়ে বেশি কাজের পেছনে থাকা ইতিহাস অনুসরণ করে।",
          "Mallory-র million ভুয়া node এখন কিছুই গোনে না: তাদের একটার চেয়ে বেশি electricity নেই। ক্রম আবার লিখতে তাকে বাকি সবাই মিলে যা করে তার চেয়ে বেশি কাজ করতে হবে, যার আসল টাকা লাগে। পরের lesson puzzle-টা দেখায়।",
        ],
        changes: ["− ভুয়া node গুলো", "+ কাজ করছে একটা miner"],
      },
      {
        short: "Satoshi",
        title: "Satoshi Nakamoto, 2008",
        body: [
          "31 October 2008-এ, banking crisis-এর কয়েক সপ্তাহ পর, Satoshi Nakamoto নামে ডাকা কেউ একটা নয়-পৃষ্ঠার paper একটা cryptography mailing list-এ পাঠান: “Bitcoin: A Peer-to-Peer Electronic Cash System”।",
          "Ledger-এর প্রথম block, <b>genesis block</b>, 3 January 2009-এ তৈরি হয়। এর ভেতরে লুকানো আছে ওই দিনের Times of London-এর একটা headline: “Chancellor on brink of second bailout for banks”। Satoshi কে তা অজানা রয়ে গেছে।",
        ],
        changes: ["+ genesis block"],
      },
      {
        short: "Recap",
        title: "Recap",
        body: [
          "একটা bank ledger রাখে আর সবকিছুতে বিশ্বাস করা হয়। একটা signed coin file জাল করা যায় না কিন্তু copy করা যায়, তাই একই coin দুবার খরচ করা যায়। Bitcoin প্রতিটা node-কে ledger-এর একটা copy দেয়, আর কার ক্রম জেতে তা ঠিক করে computer না গুনে কাজ গুনে, তাই এক million node জাল করা কিছুই লাভ করে না।",
          "Scorecard: একটা coin-এর signature guess করে জাল করা আশাহীন, যদিও একটা বড় quantum computer সেটা জাল করতে পারবে (module 12)। প্রতিটা node code-এ একই নিয়ম চালায়, তাই একটা bug সব জায়গায় গুরুত্বপূর্ণ। কোনো bank ছাড়া, ভুল মানুষকে payment ফিরিয়ে ডাকা যায় না। কোনো AI shortcut কাজের মধ্য দিয়ে যায় না।",
        ],
      },
    ],
  },
  "blockchain": {
    goals: [
      "একটা পুরনো block সম্পাদনা কেন শিকল ভাঙে",
      "Miner-রা আসলে কী করছে",
      "ইতিহাস আবার লিখতে কেন দুনিয়ার অর্ধেক mining লাগে",
      "মানুষ কেন ছয়টা confirmation অপেক্ষা করে",
    ],
    steps: [
      {
        short: "একটা page",
        title: "Ledger-এর একটা page",
        body: [
          "Bitcoin-এর ledger <b>block</b> নামের page গুলোতে লেখা হয়, প্রায় প্রতি 10 মিনিটে একটা। প্রতিটা block-এ এক ঝাঁক payment আর একটা ছোট header থাকে।",
          "Header শুধু 80 byte: আগের block-এর fingerprint (hash), এই block-এর সব payment ঢেকে রাখা একটা fingerprint, সময়, একটা difficulty target, আর <b>nonce</b> নামের একটা counter। Block-এর নিজের fingerprint হলো ওই header-এর SHA-256 hash, দুবার নেওয়া (module 02)।",
        ],
      },
      {
        short: "একটা শিকল",
        title: "Fingerprint-এর একটা শিকল",
        body: [
          "প্রতিটা header-এ আগের block-এর hash থাকায়, block গুলো একটা শিকল গঠন করে, প্রতিটা তার parent-এর দিকে নির্দেশ করে, January 2009-এর genesis block পর্যন্ত সব পথে।",
          "একটা hash-এর input-এর এক bit বদলালেই পুরোপুরি বদলে যায়। তাই প্রতিটা block-এর hash নির্ভর করে তার নিজের payment গুলোর উপর আর, তার parent-এর hash দিয়ে, তার আগের প্রতিটা block-এর উপর।",
        ],
      },
      {
        short: "সম্পাদনা",
        title: "একটা পুরনো payment সম্পাদনা করো",
        body: [
          "Mallory block 2-এ একটা payment বদলায় যাতে একটা coin তার কাছে যায়। Block 2-এর hash সম্পূর্ণ বদলে যায়।",
          "এখন block 3 এমন একটা hash ধরে আছে যা তার parent-এর সঙ্গে আর মেলে না, আর এরপরের প্রতিটা যোগসূত্রও ভেঙে গেছে। কয়েকটা hash আবার হিসাব করেই প্রতিটা node মুহূর্তে দেখতে পায়।",
        ],
        changes: ["+ Mallory"],
      },
      {
        short: "Merkle tree",
        title: "হাজার payment, একটা hash",
        body: [
          "একটা block-এ হাজার হাজার payment থাকে কিন্তু তার header-এ একটা 32-byte hash-এর জায়গা আছে। তাই payment গুলো জোড়ায় জোড়ায় hash করা হয়, জোড়াগুলো আবার hash করা হয়, এভাবে যতক্ষণ না একটা hash পড়ে থাকে: <b>Merkle root</b>।",
          "চারটা payment A, B, C, D নিয়ে: A-এর সঙ্গে B hash করুন, C-এর সঙ্গে D hash করুন, তারপর ওই দুটো hash করুন। যেকোনো payment বদলালে root বদলায়। আর 4,096-এর একটা block-এ একটা payment আছে প্রমাণ করতে মাত্র 12টা hash লাগে, কারণ 2¹² = 4,096।",
        ],
        changes: ["~ block গুলো মেরামত"],
      },
      {
        short: "Mining",
        title: "Mining: nonce guess করা",
        body: [
          "Block 5 যোগ করতে, তার header-এর hash অবশ্যই একটা target সংখ্যার নিচে হতে হবে, যার মানে কার্যকরভাবে এটা যথেষ্ট শূন্য দিয়ে শুরু হতে হবে। কোন nonce এমন একটা hash দেয় কেউ হিসাব করে বের করতে পারে না। একমাত্র উপায় চেষ্টা করা: nonce সেট করুন, hash করুন, যাচাই করুন, এক যোগ করুন, আবার।",
          "ধরুন hash-কে 4টা hexadecimal শূন্য দিয়ে শুরু হতে হবে। প্রতিটা hex digit-এর 16টা মান আছে, তাই প্রতিটা চেষ্টার সম্ভাবনা 16⁴ = 65,536-এ 1। একটা <b>miner</b> হলো একটা machine যা এসব চেষ্টা ছাড়া আর কিছুই করে না, খুব দ্রুত।",
        ],
        changes: ["+ একটা miner", "+ block 5, এখনো পাওয়া যায়নি"],
      },
      {
        short: "যাচাই সহজ",
        title: "খুঁজতে কঠিন, যাচাইয়ে সহজ",
        body: [
          "Nonce খুঁজতে দশ হাজার চেষ্টা লাগল; যাচাই করতে একটা hash লাগে। যেকোনো node এক microsecond-এ নিশ্চিত করতে পারে block-টা বানাতে অনেক কাজ লেগেছে, miner-কে বিশ্বাস না করেই।",
          "সেটাই কাজকে গোনাযোগ্য করে, আর তাই vote হিসেবে ব্যবহারযোগ্য। Block খুঁজে পাওয়া miner-কে নতুন bitcoin দিয়ে টাকা দেওয়া হয়: April 2024 থেকে প্রতি block-এ 3.125, প্লাস payment গুলোর fee। পুরস্কার প্রতি 210,000 block-এ অর্ধেক হয়, তাই মোট 21 million-এর একটু কমে থামে।",
        ],
      },
      {
        short: "Difficulty",
        title: "দশ মিনিট, যাই ঘটুক",
        body: [
          "বেশি miner মানে দ্রুত block, তাই প্রতি 2,016 block, প্রায় দুই সপ্তাহ, প্রতিটা node ওই block গুলো আসলে কত সময় নিল তা থেকে target আবার হিসাব করে। খুব দ্রুত হলে, target কঠিনতর হয়; খুব ধীর হলে, সহজতর।",
          "Late 2026-এ পুরো network প্রতি সেকেন্ডে প্রায় 10²¹ hash বানায়, একটা zettahash। 600 সেকেন্ড গুণ করুন, একটা block-এ প্রায় 6 × 10²³ চেষ্টা লাগে, তাই hash-কে 4 নয়, প্রায় 19টা hexadecimal শূন্য দিয়ে শুরু হতে হবে।",
        ],
      },
      {
        short: "ভারী শিকল",
        title: "সবচেয়ে ভারী শিকল জেতে",
        body: [
          "মাঝে মাঝে দুজন miner একে অপরের কয়েক সেকেন্ডের মধ্যে একটা block খুঁজে পায়, আর এক মুহূর্তের জন্য সর্বশেষ page-এর দুটো সংস্করণ থাকে। Node গুলো দুটোই রাখে আর যেটা প্রথম শুনেছে তার উপর গড়ে।",
          "এক পক্ষ পরের block পেলেই, প্রতিটা node সেটাতে সরে যায়: নিয়ম হলো সবচেয়ে বেশি মোট কাজের পেছনে থাকা শিকল অনুসরণ করা। হারা block ফেলে দেওয়া হয় আর তার payment গুলো আবার অন্তর্ভুক্ত হওয়ার queue-তে ফিরে যায়।",
        ],
      },
      {
        short: "51%",
        title: "ইতিহাস আবার লেখা",
        body: [
          "Block 2-এ তার সম্পাদনা টিকিয়ে রাখতে, Mallory-কে block 2, 3, 4 আর 5-এর কাজ আবার করতে হবে, তারপর সৎ miner-দের ছাড়িয়ে যেতে হবে, যারা প্রতি 10 মিনিটে একটা করে block যোগ করতে থাকে।",
          "সব mining power-এর অর্ধেকের কম থাকলে সে প্রতি ঘণ্টায় আরও পিছিয়ে পড়ে। অর্ধেকের বেশি থাকলে, একটা <b>51% attack</b>, সে শেষমেশ তাদের ছাড়িয়ে যাবে আর সাম্প্রতিক payment গুলো আবার লিখতে পারবে। Bitcoin-এ তার মানে বাকি দুনিয়া মিলিয়ে যত mining machine কেনা আর চালানো।",
        ],
        changes: ["+ Mallory-র miner"],
      },
      {
        short: "Confirmation",
        title: "ছয়টা block অপেক্ষা করো",
        body: [
          "তাই bitcoin গ্রহণকারী মানুষ অপেক্ষা করে। একটা payment-এর উপরে যোগ করা প্রতিটা block একটা <b>confirmation</b>, আর প্রতিটা সেটা আবার লেখা কঠিনতর করে।",
          "Satoshi-র paper সম্ভাবনা হিসাব করেছিল। Mining power-এর 10% থাকা একজন attacker 5টা block পিছিয়ে থাকলে প্রায় 0.09% সম্ভাবনায় ধরে ফেলে; 6টা block-এ, প্রায় 0.02%। ছয়টা confirmation, প্রায় এক ঘণ্টা, বড় payment-এর সাধারণ নিয়ম হয়ে ওঠে।",
        ],
        changes: ["− Mallory"],
      },
      {
        short: "খরচ",
        title: "বিদ্যুৎ বিল",
        body: [
          "নিরাপত্তাই খরচ। প্রতিটা vote বিদ্যুতে টাকা দেওয়া হয় বলে, Bitcoin mining তার অনেক ব্যবহার করে। University of Cambridge mid-2024-এ বছরে প্রায় 138 terawatt-hour অনুমান করে, পৃথিবীতে ব্যবহৃত সব বিদ্যুতের প্রায় অর্ধ শতাংশ।",
          "সেটাই লেনদেন। Proof of work ইতিহাস লেখা ব্যয়বহুল করে ইতিহাস আবার লেখা ব্যয়বহুল করে। Ethereum-এর মতো অন্য system গুলো, 2022 সাল থেকে, বদলে deposit হিসেবে আটকে রাখা টাকা দিয়ে vote করে, যা অনেক কম শক্তি ব্যবহার করে কিন্তু নিজের ঝুঁকি আনে।",
        ],
      },
      {
        short: "Recap",
        title: "Recap",
        body: [
          "প্রতিটা block-এ আগের block-এর hash থাকে, তাই একটা পুরনো payment সম্পাদনা করলে এরপরের প্রতিটা যোগসূত্র ভেঙে যায়। একটা Merkle tree হাজার হাজার payment-কে একটা hash-এ ভাঁজ করে। Mining হলো একটা nonce guess করা যতক্ষণ না block-এর hash যথেষ্ট ছোট হয়: খুঁজতে কঠিন, যাচাইয়ে একটা hash। Difficulty block গুলোকে প্রায় 10 মিনিট ব্যবধানে রাখে, node গুলো সবচেয়ে বেশি কাজের শিকল অনুসরণ করে, আর ইতিহাস আবার লেখা মানে সবাইকে ছাড়িয়ে কাজ করা, তাই মানুষ ছয়টা confirmation অপেক্ষা করে।",
          "Scorecard: mining design অনুযায়ী brute force, আর একটা quantum computer প্রায় সাহায্যই করে না, কারণ Grover-এর খোঁজ কাজকে শুধু বর্গমূল করে আর target সরলভাবে সরে যায়। নিয়মে একটা bug শিকল ভাগ করতে পারে, আর mining power-এর বেশির ভাগ নিয়ন্ত্রণ করে মুষ্টিমেয় mining pool। SHA-256-এ AI শেখার মতো কোনো pattern নেই।",
        ],
      },
    ],
  },
};
