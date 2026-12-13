/* Well-Kept Secrets — Bangla step text, chapters 3 (Public Keys) and
   4 (HTTPS & the Web). Same shape as bn-steps.js; merged in view.js. */
export const WKS_STEPS_BN_34 = {
  "key-exchange": {
    goals: [
      "একটা key পাঠানো কেন কাজ করে না",
      "রং মেশানোর ধারণা",
      "আসল সংখ্যা দিয়ে exchange",
      "মাঝখানে Mallory কেন signature চায়",
      "Forward secrecy: প্রতিবার নতুন key",
    ],
    steps: [
      {
        short: "অপরিচিত",
        title: "দুটো অপরিচিত, একটা শ্রোতা",
        body: [
          "Alice Bob-এর website-এর সঙ্গে ব্যক্তিগতভাবে কথা বলতে চায়। তারা আগে কখনো মেলেনি, আর তারা যা পাঠায় সবই খোলা internet পেরোয়, যেখানে Eve প্রতিটা কথা শোনে।",
          "আগের module-এর AES যাদের রক্ষা করত, কিন্তু শুধু একবার তারা একটা key ভাগ করলে। প্রতিটা message শোনা হলেও দুটো অপরিচিত কীভাবে একটা secret-এ একমত হবে?",
        ],
      },
      {
        short: "Key পাঠানো?",
        title: "Key পাঠানো মানেই তাকে দিয়ে দেওয়া",
        body: [
          "Alice একটা key বানিয়ে পাঠিয়ে দিতে পারে। কিন্তু Eve পথে সেটা copy করে, আর তারপর থেকে সে সবকিছু পড়তে পারে।",
          "সরকার আর bank একবার এটা সমাধান করত courier দিয়ে যারা lock করা briefcase-এ key বহন করত। Embassies-এর জন্য সেটা কাজ করে। এক মিনিট আগেই খুঁজে পাওয়া website-এ যাওয়া কোটি কোটি মানুষের জন্য সেটা কাজ করে না।",
        ],
        changes: ["~ Alice key-টাই পাঠিয়ে দেয়"],
      },
      {
        short: "রং",
        title: "রং মেশানো",
        body: [
          "রং দিয়ে trick-টা এখানে। সবাই একটা public রঙে একমত হয়: হলুদ। Alice গোপনে লাল বেছে নেয়, Bob গোপনে নীল। প্রতিটা তাদের secret হলুদের সঙ্গে মেশায় আর মিশ্রণটা পাঠিয়ে দেয়।",
          "Eve দেখে হলুদ, কমলা আর সবুজ যেতে। রং মেশানো সহজ, কিন্তু সেটা আলাদা করা কার্যত অসম্ভব, তাই সে লাল বা নীল টেনে বের করতে পারে না।",
        ],
        changes: ["+ একটা public রং আর দুটো secret রং"],
      },
      {
        short: "একই বাদামি",
        title: "দুটোই একই বাদামি পায়",
        body: [
          "Alice তার secret লাল যোগ করে Bob-এর সবুজে। Bob তার secret নীল যোগ করে Alice-এর কমলায়। দুটো পাত্রেই এখন হলুদ + লাল + নীল, তাই দুটোই একই বাদামি।",
          "বাদামিটা কখনো wire পেরোয়নি। Eve-এর কাছে হলুদ আর দুটো মিশ্রণ আছে, কিন্তু secret রং ছাড়া সে বাদামিটা বানাতে পারে না।",
        ],
      },
      {
        short: "সংখ্যা",
        title: "একই trick সংখ্যা দিয়ে",
        body: [
          "Computer রং নয়, সংখ্যা মেশায়। Public রং হয়ে ওঠে দুটো public সংখ্যা: একটা prime <b>p = 23</b> আর একটা base <b>g = 5</b>। Alice একটা secret <b>a = 4</b> বেছে নেয়, Bob একটা secret <b>b = 3</b>।",
          "মেশানো মানে “g-কে তোমার secret-এর ঘাতে তোলো, তারপর p দিয়ে ভাগের পর ভাগশেষ রাখো”। Alice পাঠায় 5⁴ mod 23 = <b>4</b>, আর Bob পাঠায় 5³ mod 23 = <b>10</b>। Eve দেখে 23, 5, 4 আর 10।",
        ],
        changes: ["~ রং হয়ে গেল সংখ্যা"],
      },
      {
        short: "একই secret",
        title: "দুটোই 18 পায়",
        body: [
          "এখন প্রতিটা পক্ষ আবার তাদের secret মেশায়। Alice Bob-এর 10 নেয় আর হিসাব করে 10⁴ mod 23 = 18। Bob Alice-এর 4 নেয় আর হিসাব করে 4³ mod 23 = 18।",
          "দুটোতেই 18 আছে কারণ দুটোই 5-কে 4 × 3 ঘাতে তুলেছে। 18 কখনো wire পেরোয়নি, আর সেটাই AES-এর key হয়ে ওঠে।",
        ],
      },
      {
        short: "Eve আটকে",
        title: "Eve কেন আটকে যায়",
        body: [
          "18 পেতে Eve-এর একটা secret দরকার: 5-এর কোন ঘাতে 4 হয়? p = 23 দিয়ে সে শুধু চেষ্টা করে: 5, 2, 10, 4, তাই a = 4। চার চেষ্টায় হলো।",
          "আসল exchange গুলো 2048 bit-এর p ব্যবহার করে, বা পরের lesson-এর curve গুলো। তখন চেষ্টা করার মতো ঘাত থাকে মহাবিশ্বের atom-এর চেয়েও বেশি। এটাই <i>The Math the World Bets On</i> থেকে <b>discrete logarithm</b>, আর সাধারণ computer-এ দ্রুত সমাধানের কোনো উপায় কেউ জানে না।",
        ],
      },
      {
        short: "Mallory",
        title: "মাঝখানে Mallory",
        body: [
          "Eve শুধু শোনে। Mallory মাঝখানে বসে উত্তর দেয়। সে Alice-এর সঙ্গে একটা exchange চালায়, Bob সেজে, আর Bob-এর সঙ্গে আরেকটা, Alice সেজে।",
          "এখন Alice Mallory-র সঙ্গে একটা key ভাগ করে, আর Bob-ও তাই। Mallory প্রতিটা message decrypt করে, পড়ে বা বদলায়, আর অন্য পক্ষের জন্য আবার encrypt করে। কেউ টের পায় না, কারণ exchange-এর কিছুই প্রমাণ করে না অন্য প্রান্তে কে আছে।",
        ],
        changes: ["~ Mallory দুই পক্ষেরই উত্তর দেয়"],
      },
      {
        short: "Sign করো",
        title: "Exchange-টা sign করো",
        body: [
          "Fix হলো প্রমাণ করা প্রতিটা অর্ধেক কে পাঠিয়েছে। Bob-এর website তার সংখ্যাটা একটা দীর্ঘমেয়াদি private key দিয়ে sign করে, আর Alice তার certificate থেকে মেলে এমন public key দিয়ে signature যাচাই করে।",
          "Mallory সংখ্যাটা বদলাতে পারে, কিন্তু Bob সেজে sign করতে পারে না, তাই Alice বদলটা বাতিল করে। এটাই ঠিক যা একটা TLS handshake করে। Signature আর certificate এই module-এর শেষ lesson আর পরের module-এ।",
        ],
        changes: ["+ Bob তার অর্ধেক sign করে"],
      },
      {
        short: "নতুন key",
        title: "প্রতিবার নতুন key",
        body: [
          "আরেকটা অভ্যাস গুরুত্বপূর্ণ। প্রতিটা connection-এর জন্য একদম নতুন secret বেছে নিন আর শেষ হলে মুছে ফেলুন। একে বলে <b>forward secrecy</b>।",
          "ধরুন Eve বছরের পর বছর সব record করে আর পরে website-এর দীর্ঘমেয়াদি key চুরি করে। নতুন secret দিয়ে, সেই key শুধু কখনো sign করেছে; কোনো কিছু decrypt করেনি। পুরনো recording গুলো lock-ই থাকে। TLS 1.3 (2018) এটা প্রতিটা full handshake-এ তৈরি করে।",
        ],
        changes: ["+ প্রতিটা connection-এ নতুন a আর b"],
      },
      {
        short: "দুর্বল সংখ্যা",
        title: "ছোট আর ভাগ করা সংখ্যা (2015)",
        body: [
          "Math শুধু ততটাই শক্তিশালী, যতটা সংখ্যাগুলো। 1990-এর দশকে, US export নিয়ম বাইরে বেচা software-কে 512-bit সংখ্যায় সীমাবদ্ধ করে, আর 2015 সালে অনেক server এখনো সেগুলো মেনে নিত। <b>Logjam</b> গবেষকরা দেখান মাঝখানে থাকা attacker একটা connection-কে সেই দুর্বল আকারে ঠেলে নামাতে পারে।",
          "আরও খারাপ, বেশির ভাগ server একই কয়েকটা prime ব্যবহার করত। একটা 512-bit prime-এর জন্য প্রায় এক সপ্তাহ প্রস্তুতির পর, সেটা ব্যবহার করা প্রতিটা connection প্রায় এক মিনিটে পড়ে যেত। Fix গুলো: কোনো দুর্বল আকার নয়, অন্তত 2048 bit, আর TLS 1.3-এ, শুধু ভালোভাবে পড়াশোনা করা group-এর একটা ছোট তালিকা।",
        ],
        changes: ["~ একটা 512-bit prime"],
      },
      {
        short: "ইতিহাস",
        title: "কে প্রথম খুঁজে পেল",
        body: [
          "Whitfield Diffie আর Martin Hellman 1976 সালে ধারণাটা প্রকাশ করেন, Ralph Merkle-এর puzzle নিয়ে কাজের উপর ভিত্তি করে। এটা ছিল খোলাখুলিভাবে key-তে একমত হওয়ার প্রথম public উপায়, আর এটা শুরু করে modern public-key cryptography।",
          "Britain-এর GCHQ-তে James Ellis, Clifford Cocks আর Malcolm Williamson কয়েক বছর আগেই গোপনে একই ধারণা খুঁজে পেয়েছিলেন। GCHQ এটা প্রকাশ করে December 1997-এ।",
        ],
      },
      {
        short: "Recap",
        title: "Recap",
        body: [
          "Diffie–Hellman দুটো অপরিচিতকে খোলাখুলিভাবে একটা secret-এ একমত হতে দেয়: প্রতিটা একটা private সংখ্যা একটা public সংখ্যায় মেশায়, তারা বদলাবদলি করে, আর দুটোই একই secret-এ পৌঁছায় যা কখনো wire পেরোয়নি। একা এটা বলতে পারে না অন্য প্রান্তে কে আছে, তাই আসল protocol এটা sign করে, আর প্রতিবার নতুন secret forward secrecy দেয়।",
          "Scorecard: brute force আর AI কোথাও পৌঁছায় না, কিন্তু Shor's algorithm চালানো একটা quantum computer discrete log সরাসরি সমাধান করে। তাই এই exchange-টাই প্রথম বদলানো হচ্ছে, যেমন module 12 দেখায়।",
        ],
      },
    ],
  },
  "rsa": {
    goals: [
      "খোলা padlock-এর ধারণা",
      "দুটো prime থেকে RSA key বানানো",
      "আসল সংখ্যা দিয়ে encrypt আর decrypt",
      "Textbook RSA কেন ফাঁস করে, আর padding",
      "Hybrid encryption: RSA একটা AES key বহন করে",
    ],
    steps: [
      {
        short: "Padlock",
        title: "সবার জন্য খোলা padlock",
        body: [
          "Diffie–Hellman দুই পক্ষকে একসঙ্গে online থাকতে চায়। RSA অন্যভাবে কাজ করে। Bob যে কেউ চাইলে খোলা padlock দেয় আর একমাত্র key-টা রেখে দেয়। যে কেউ একটা বাক্সে padlock আটকে দিতে পারে, কিন্তু শুধু Bob-ই খুলতে পারে।",
          "Ron Rivest, Adi Shamir আর Leonard Adleman এটা 1977 সালে প্রকাশ করেন। Clifford Cocks 1973 সালে GCHQ-তে গোপনে একই ধারণা খুঁজে পেয়েছিলেন।",
        ],
      },
      {
        short: "দুটো prime",
        title: "দুটো prime দিয়ে শুরু",
        body: [
          "Bob-এর padlock একটা সংখ্যা। সে দুটো prime বেছে গোপন রাখে: <b>p = 61</b> আর <b>q = 53</b>। তাদের গুণফল, <b>n = 3233</b>, সবার দেখার জন্য padlock-এ যায়।",
          "61-কে 53 দিয়ে গুণ করতে মুহূর্ত লাগে। 3233 থেকে ফিরে 61 আর 53-এ যাওয়া হলো <b>factoring</b>, আর যথেষ্ট বড় সংখ্যার জন্য যুক্তিসংগত সময়ে তা কীভাবে করা যায় কেউ জানে না।",
        ],
        changes: ["+ দুটো secret prime"],
      },
      {
        short: "φ(n)",
        title: "একটা গোপন গণনা: 3120",
        body: [
          "Prime গুলো থেকে Bob আরেকটা সংখ্যা বের করে: <b>(61 − 1) × (53 − 1) = 3120</b>। Mathematician-রা একে φ(n) বলে, আর এটা সেই cycle-এর আকার যেখানে ঘাতগুলো বারবার আসে যখন আপনি mod 3233 কাজ করেন।",
          "61 আর 53 জানা যে কেউ এক সেকেন্ডে 3120 হিসাব করতে পারে। যার কাছে শুধু 3233 আছে সে পারে না, factor করা ছাড়া। সেই ফাঁকটাই পুরো lock।",
        ],
      },
      {
        short: "Public key",
        title: "Public key: (3233, 17)",
        body: [
          "Bob একটা ছোট সংখ্যা বেছে নেয় যার সঙ্গে 3120-এর কোনো common factor নেই। <b>e = 17</b> কাজ করে। তার public key হলো জোড়া <b>(3233, 17)</b>: সেটাই খোলা padlock যা সে দিয়ে দেয়।",
          "Eve যত খুশি সেটা copy করতে পারে। একটা padlock শুধু জিনিস বন্ধ করে।",
        ],
        changes: ["+ public key"],
      },
      {
        short: "Private key",
        title: "Private key: 2753",
        body: [
          "এখন Bob সেই সংখ্যাটা খুঁজে বের করে যা 17-কে উল্টে দেয়। সে <b>d</b> চায় যেখানে 17 × d, 3120-এর একটা গুণিতকের চেয়ে এক বেশি। সেটা দেয় <b>d = 2753</b>, কারণ 17 × 2753 = 46,801 = 15 × 3120 + 1।",
          "d খুঁজতে 3120 লাগে, আর 3120-তে prime গুলো লাগে। Bob কাউকে বলে না: 2753 তার private key।",
        ],
        changes: ["+ private key"],
      },
      {
        short: "Encrypt",
        title: "Alice অক্ষর A lock করে",
        body: [
          "Alice অক্ষর A পাঠাতে চায়, যা computer <b>65</b> হিসেবে জমা রাখে। সে public 17-এর ঘাতে তোলে আর mod 3233-এর ভাগশেষ রাখে: 65¹⁷ mod 3233 = <b>2790</b>।",
          "সে 2790 পাঠায়। Eve সেটা দেখে, আর তার কাছেও public key আছে, কিন্তু d ছাড়া 17-এর ঘাত পেছনে চালানো যায় না।",
        ],
        changes: ["~ Alice padlock বন্ধ করে"],
      },
      {
        short: "Decrypt",
        title: "Bob 2753 দিয়ে খোলে",
        body: [
          "Bob 2790-কে তার private 2753-এর ঘাতে তোলে, mod 3233, আর ফিরে পায় <b>65</b>: অক্ষর A।",
          "এটা কাজ করে কারণ 17 × 2753, 3120-এর একটা গুণিতকের চেয়ে এক বেশি, আর mod 3233-এর ঘাত 3120-এর cycle-এ বারবার আসে। 17-এর ঘাতে আর তারপর 2753-এর ঘাতে তোলা ঠিক যেখানে শুরু হয়েছিল সেখানে ফিরে আসে।",
        ],
      },
      {
        short: "কেন টিকে",
        title: "কেন টিকে: factoring",
        body: [
          "Eve-এর কাছে n = 3233 আর e = 17 আছে। d খুঁজতে তার 3120 লাগবে, আর তার জন্য prime গুলো লাগবে। 3233 সহজ: একটা computer মুহূর্তে 61 × 53 খুঁজে পায়।",
          "একটা আসল RSA-2048 key-তে <b>617 digit</b>-এর একটা n আছে। সেরা জানা পদ্ধতিতে অস্তিত্বে থাকা computing-এর চেয়ে অনেক বেশি লাগবে। কীভাবে factoring দ্রুততর হলো, আর সেটা key size-এ কোথায় নিয়ে যায়, সেটা পরের lesson।",
        ],
      },
      {
        short: "ফাঁস",
        title: "Textbook RSA ফাঁস করে",
        body: [
          "ঠিক উপরের মতো করা হলে, RSA deterministic: একই message সবসময় একই সংখ্যা দেয়। ধরুন Eve জানে Alice “yes” বা “no” উত্তর দেবে। সে Bob-এর public key দিয়ে নিজে দুটোই encrypt করে তুলনা করে।",
          "আমাদের এক অক্ষর দিয়ে সেটা আরও সহজ। Eve হিসাব করে 65¹⁷ mod 3233, পায় 2790, আর জানে Alice A পাঠিয়েছে। কিছুই factor করা হয়নি; public key-টাই কাজটা করে দিল।",
        ],
        changes: ["~ Eve তার guess গুলো encrypt করে"],
      },
      {
        short: "Padding",
        title: "Padding: প্রথমে randomness ঢোকে",
        body: [
          "আসল RSA কখনো খালি message encrypt করে না। প্রথমে সেটাকে সতর্ক pattern-এ নতুন random byte দিয়ে মুড়ে দেয়, একটা scheme যাকে বলে <b>OAEP</b>। একই message এখন প্রতিবার আলাদা ciphertext দেয়, তাই Eve-এর guess কখনো মেলে না।",
          "ব্যাপক ব্যবহৃত পুরনো padding scheme-এর নিজের ফাঁদ ছিল: যে server গুলোর error message প্রকাশ করত padding বৈধ কি না। Daniel Bleichenbacher 1998 সালে দেখান সেই উত্তরগুলো attacker-কে ধাপে ধাপে decrypt করতে দেয়।",
        ],
        callout: "2017 সালে ROBOT গবেষণায় দেখা যায় Bleichenbacher-এর 1998 সালের attack সবচেয়ে বেশি ভিজিট করা 100টা website-এর 27টার অংশে এখনো কাজ করছিল, Facebook আর PayPal সহ, যতক্ষণ না সেগুলো patch করা হয়।",
        changes: ["+ random padding"],
      },
      {
        short: "Hybrid",
        title: "RSA key বহন করে, AES data বহন করে",
        body: [
          "RSA ধীর আর শুধু n-এর চেয়ে ছোট একটা সংখ্যা lock করতে পারে, RSA-2048-এর জন্য প্রায় 256 byte। তাই কেউ এটা দিয়ে film encrypt করে না। Alice একটা random AES key বানায়, <i>সেটা</i> Bob-এর padlock দিয়ে lock করে, আর একবার পাঠায়।",
          "এর পর সবকিছু AES দিয়ে encrypt হয়, যা প্রতি সেকেন্ডে gigabyte সামলায়। এই জোড়াকে বলে <b>hybrid encryption</b>, আর encryption-এর জন্য RSA ব্যবহার করা প্রায় প্রতিটা system এভাবেই কাজ করে।",
        ],
        changes: ["+ padlock-এর ভেতরে একটা AES key"],
      },
      {
        short: "কোথায়",
        title: "RSA এখনো কোথায় থাকে",
        body: [
          "RSA web-এর বেশির ভাগ certificate sign করে, দুনিয়ার অনেক software update আর অনেক bank card-এর chip-এ আছে, আর পুরনো VPN আর email encryption-এ এখনো চলে। TLS 1.3 key বহন করতে এটা ব্যবহার বন্ধ করে বদলে Diffie–Hellman ব্যবহার করে, forward secrecy-এর জন্য।",
          "এর ব্যর্থতাগুলো বেশির ভাগ math-এ নয়, key কীভাবে বানানো হয়েছিল তাতে। 2017 সালে Infineon-এর security chip-এর key generator-এর একটা ত্রুটি তাদের RSA key গুলোকে factor করা যায় এমন করে দেয়, আর Estonia প্রায় 760,000 national ID card-এর certificate স্থগিত করে।",
        ],
      },
      {
        short: "Recap",
        title: "Recap",
        body: [
          "RSA দুটো secret prime-কে একটা public padlock (n, e) আর একটা private key d-তে পরিণত করে। যে কেউ padlock দিয়ে lock করতে পারে; সেটা উল্টাতে d লাগবে, আর d খুঁজতে n factor করা লাগবে। আসল RSA random padding যোগ করে আর data-এর বদলে একটা AES key বহন করে।",
          "Scorecard: 617 digit factor করা brute force আর AI-এর নাগালের বাইরে, আর ব্যর্থতাগুলো এসেছে padding আর খারাপ key generator থেকে। Shor's algorithm চালানো একটা বড় quantum computer n সরাসরি factor করে, তাই RSA বদলির তালিকায় আছে।",
        ],
      },
    ],
  },
  "factoring": {
    goals: [
      "গুণ করা কেন সহজ আর উল্টানো কেন নয়",
      "Trial division আর Fermat-এর square",
      "Sieve কীভাবে factoring দ্রুততর করেছে",
      "Public record, RSA-129 থেকে RSA-250",
      "Key size-এর জন্য এর মানে কী, আর quantum ব্যতিক্রম",
    ],
    steps: [
      {
        short: "একমুখী",
        title: "গুণ করা সহজ, উল্টানো নয়",
        body: [
          "RSA-এর lock একটা সংখ্যা, n, দুটো secret prime গুণ করে বানানো। শত শত digit লম্বা সংখ্যার জন্যও গুণ করা দ্রুত: একটা computer চোখের পলকে করে দেয়।",
          "পেছনে যাওয়া, n থেকে তার দুটো prime-এ, একে বলে <b>factoring</b>। এটা একটা খোঁজ, আর পুরো RSA key size-এর ইতিহাস হলো সেই খোঁজ কত দ্রুততর হয়েছে তার গল্প।",
        ],
      },
      {
        short: "Trial division",
        title: "প্রতিটা prime চেষ্টা করো",
        body: [
          "স্পষ্ট পদ্ধতি হলো 2, 3, 5, 7, এভাবে ভাগ করা। আপনাকে শুধু square root পর্যন্ত যেতে হবে: √3233 প্রায় 57। 3233-এর জন্য 16তম prime, 53, এটাকে ভাগ করে, আর হয়েও গেল।",
          "617 digit-এর n-এর জন্য square root-এ প্রায় 309 digit থাকে, আর তার নিচে দেখা যাওয়া মহাবিশ্বের atom-এর চেয়ে বেশি prime আছে, শত শত order magnitude বেশি। Trial division আশাহীন।",
        ],
      },
      {
        short: "Square",
        title: "চতুর ধারণা: দুটো square",
        body: [
          "Fermat 1600-এর দশকে একটা shortcut লক্ষ্য করেন। n দুটো square-এর বিয়োগফল হলে, n = x² − y², তবে তা ভাগ হয়ে (x − y)(x + y) হয়ে যায়।",
          "√3233-এর ঠিক উপরে শুরু করুন: 57² = 3249, আর 3249 − 3233 = 16, যা 4²। তাই 3233 = (57 − 4) × (57 + 4) = 53 × 61, প্রথম চেষ্টাতেই পাওয়া গেল। বড় সংখ্যা এত সহজে square দেয় না প্রায়ই, কিন্তু square খোঁজার ধারণাটাই প্রতিটা modern পদ্ধতির বীজ।",
        ],
      },
      {
        short: "Sieve",
        title: "Sieve: টুকরো থেকে square বানাও",
        body: [
          "Modern পদ্ধতিগুলো ভাগ্যের অপেক্ষা করে না। তারা হাজার বা লক্ষ ছোট সম্পর্ক জড়ো করে, সংখ্যা যা শুধু ছোট prime-এ ভাঙে, আর তারপর সেগুলো মিলিয়ে দেয় যাতে প্রতিটা prime জোড় সংখ্যাবার আসে। ফলাফল হলো Fermat-এর মতো একজোড়া square।",
          "সেই সম্পর্কগুলো খোঁজাই ধীর অংশ, আর তা অনেক computer-এ ভাগ হয়ে যায়। <b>Quadratic sieve</b> (Carl Pomerance, 1981) প্রথম এটা করে; 1990-এর দশকের <b>number field sieve</b> বড় সংখ্যার জন্য দ্রুততর করে আর এখনো সেরা জানা পদ্ধতি।",
        ],
        changes: ["+ অনেক computer একটা sieve-কে খাওয়ায়"],
      },
      {
        short: "1977",
        title: "1977: একটা magazine-এ challenge",
        body: [
          "August 1977-এ <i>Scientific American</i>-এ Martin Gardner-এর column RSA পরিচয় দেয় একটা challenge দিয়ে: 129-digit সংখ্যা দিয়ে lock করা একটা message, এখন যাকে বলে RSA-129, আর যে পড়বে তার জন্য $100।",
          "Gardner Rivest-এর অনুমান উদ্ধৃত করেন যে সেদিনের পদ্ধতিতে 125-digit সংখ্যা factor করতে প্রায় 40 quadrillion বছর লাগবে। সেই অনুমান দ্রুততর পদ্ধতি আর বেশি computer-এর কাছে টিকেনি।",
        ],
      },
      {
        short: "1994",
        title: "1994: 600 স্বেচ্ছাসেবক message পড়ে",
        body: [
          "April 1994-এ Derek Atkins, Michael Graff, Arjen Lenstra আর Paul Leyland উত্তর ঘোষণা করেন। প্রায় 600 স্বেচ্ছাসেবক আট মাস ধরে internet-এর উপর প্রায় 1,600 computer-এ quadratic sieve চালিয়েছিলেন।",
          "Message-টা পড়া হয়: “THE MAGIC WORDS ARE SQUEAMISH OSSIFRAGE”। 17 বছর লাগল, 40 quadrillion নয়।",
        ],
        changes: ["+ 600 স্বেচ্ছাসেবক"],
      },
      {
        short: "1999",
        title: "1999: 512 bit পড়ে",
        body: [
          "August 1999-এ একটা team number field sieve ব্যবহার করে RSA-155 factor করে, একটা 155-digit সংখ্যা। সেটা 512 bit, সেই key size যার উপর প্রাথমিক web অনেকটা নির্ভর করত।",
          "তারপর থেকে, একটা 512-bit RSA key একটা দৃঢ়প্রতিজ্ঞ group-এর কাছে ভাঙা যায় বলে জানা হলো। Software সেগুলো মেনে নেওয়া বন্ধ করতে আরও বছর লাগে, যেমন পরের ধাপগুলো দেখায়।",
        ],
      },
      {
        short: "2009",
        title: "2009: 768 bit",
        body: [
          "December 2009-এ একটা আন্তর্জাতিক team RSA-768 factor করে, একটা 232-digit সংখ্যা। Team-টা বলেছিল মূল ধাপটা একটা 2.2 GHz processor core-এ প্রায় 1,500 বছর নিত, আর পুরো কাজে প্রায় 2,000 বছর।",
          "অনেক শত machine-এ ছড়িয়ে দিয়ে, শুরু থেকে শেষ পর্যন্ত প্রায় আড়াই বছর লাগে।",
        ],
      },
      {
        short: "2020",
        title: "2020: বর্তমান record",
        body: [
          "December 2019-এ একটা team প্রায় 1,000 core-year-এ RSA-240 factor করে। February 2020-এ একই group RSA-250 factor করে, একটা 250-digit, 829-bit সংখ্যা, প্রায় 2,700 core-year-এ।",
          "সেটাই এখনো public record। আকারে প্রতিটা ধাপ আগেরটার চেয়ে অনেক বেশি খরচ করেছে, আর একটা 2048-bit সংখ্যা RSA-250-এর দ্বিগুণের বেশি লম্বা।",
        ],
      },
      {
        short: "খুব ছোট",
        title: "খুব ছোট রেখে দেওয়া key (2015)",
        body: [
          "1990-এর দশকে, US export নিয়ম বাইরে বেচা software-কে 512-bit RSA key-তে সীমাবদ্ধ করে। 2015 সালে FREAK গবেষকরা খুঁজে পান অনেক server এখনো এই “export” key গুলো মেনে নিচ্ছিল, আর মাঝখানে থাকা attacker একটা connection-কে সেগুলোতে ঠেলে নামাতে পারত।",
          "ততদিনে 512 bit factor করা সস্তা হয়ে গিয়েছিল। একটা 2015 সালের গবেষণা দেখায় ভাড়া করা cloud computer-এ চার ঘণ্টার নিচে, প্রায় $75 খরচে এটা করা যায়।",
        ],
        callout: "দুর্বল বিকল্পটা বছর ধরে অব্যবহৃত বসে ছিল, তাই কেউ ভাবেনি এটা গুরুত্বপূর্ণ। যে attacker জোর করে সেটা আনতে পারে, সে এটাকে গুরুত্বপূর্ণ করে তোলে।",
        changes: ["~ একটা 512-bit key, এখনো গৃহীত"],
      },
      {
        short: "Key size",
        title: "Key size-এর জন্য যার মানে",
        body: [
          "Public record 26 বছরে প্রায় 120 digit বেড়েছে। 617 digit-এর RSA-2048 trend-এর অনেক বাইরে, তাই NIST 2048 bit-কে সর্বনিম্ন আর 3072 bit-কে 128-bit AES key-এর সমকক্ষ মনে করে।",
          "বৃদ্ধি ধীর আর public, তাই key size তার আগেই থাকতে পারে। সাধারণ computer-ই RSA-কে হুমকি দেয় না।",
        ],
      },
      {
        short: "Quantum",
        title: "ব্যতিক্রম: একটা quantum computer",
        body: [
          "1994 সালে Peter Shor একটা quantum algorithm খুঁজে পান যা n-এর আকারের সঙ্গে শুধু মৃদুভাবে বৃদ্ধি পাওয়া ধাপে factor করে। যথেষ্ট বড় একটা quantum computer-এ, RSA-2048 আর খোঁজই থাকে না।",
          "এমন কোনো machine এখনো নেই। May 2025-এ Google-এর Craig Gidney অনুমান করেন এক million-এর কম noisy qubit-ওয়ালা একটা এক সপ্তাহের নিচে RSA-2048 factor করতে পারবে, তার 2019 সালের অনুমানের প্রায় 20 million qubit থেকে নেমে। Module 12 কভার করে এটা কীভাবে কাজ করে আর কত কাছে আছে।",
        ],
        changes: ["+ একটা quantum computer"],
      },
      {
        short: "Recap",
        title: "Recap",
        body: [
          "Factoring একটা খোঁজ, আর ভালো পদ্ধতি (Fermat-এর square, quadratic sieve, number field sieve) প্লাস বেশি computer Public record-গুলোকে 1994-এর 129 digit থেকে 2020-এর 250 digit-এ ঠেলেছে। RSA-2048-এর 617 digit নাগালের অনেক বাইরে রয়ে গেছে।",
          "Scorecard: সাধারণ computer আর AI 2048-bit key-কে হুমকি দেয় না, আর আসল ব্যর্থতা ছিল খুব ছোট রেখে দেওয়া key। ভবিষ্যতের quantum computer-এ Shor's algorithm-ই এগুলো ভাঙার একমাত্র জানা উপায়।",
        ],
      },
    ],
  },
  "elliptic-curves": {
    goals: [
      "Curve-এ point যোগ করা",
      "একটা সংখ্যা গুণ একটা point হিসাব করা কেন সহজ আর উল্টানো কেন কঠিন",
      "Curve-এ Diffie–Hellman: X25519",
      "Curve key কেন অনেক ছোট",
      "Backdoor করা constant, আর quantum সতর্কতা",
    ],
    steps: [
      {
        short: "ভারী key",
        title: "RSA key ক্রমেই ভারী হচ্ছে",
        body: [
          "Factoring ক্রমে একটু দ্রুততর হচ্ছে, তাই RSA key ক্রমে বড় হচ্ছে। একটা 2048-bit key আজ সর্বনিম্ন, 3072 bit AES-128-এর সমকক্ষ, আর আকার সেখান থেকে খাড়াভাবে ওপরে ওঠে।",
          "বড় key মানে ধীর handshake, wire-এ বেশি data আর ফোন ও ছোট chip-এর জন্য বেশি কাজ। Elliptic curve দশ ভাগের এক ভাগ আকারের key দিয়ে একই রক্ষা দেয়।",
        ],
      },
      {
        short: "একটা curve",
        title: "একটা curve: y² = x³ + 7",
        body: [
          "একটা elliptic curve হলো সেই point গুলোর সেট যারা <b>y² = x³ + 7</b> সমীকরণে মিলে যায়। এটা Bitcoin-এর curve। সাধারণ সংখ্যার উপর আঁকলে এটা একটা মসৃণ রেখা, উপরে নিচে symmetric কারণ y আর −y একই y² দেয়।",
          "Neal Koblitz আর Victor Miller প্রতিটা 1985 সালে এরকম curve cryptography-র জন্য ব্যবহারের প্রস্তাব দেন। (এগুলোর ellipse-এর সঙ্গে কোনো সম্পর্ক নেই; নামটা পুরনো math থেকে।)",
        ],
      },
      {
        short: "যোগ",
        title: "দুটো point যোগ করা",
        body: [
          "Curve-এর point গুলো “যোগ” করা যায়। P আর Q-এর মধ্য দিয়ে একটা সরল রেখা টানুন। এটা সবসময় curve-কে ঠিক আরেকটা point-এ ছেদ করে। সেই point-টাকে অক্ষের অন্য পাশে উল্টে দিন, আর পেয়ে গেলেন <b>P + Q</b>।",
          "এটা যোগের একটা অদ্ভুত ধরন, কিন্তু সাধারণ নিয়ম মানে: ক্রম গুরুত্বপূর্ণ নয়, আর ধাপে ধাপে যোগ করা সব একসঙ্গে যোগ করারই একই উত্তর দেয়।",
        ],
      },
      {
        short: "গুণ",
        title: "একটা সংখ্যা গুণ একটা point",
        body: [
          "P-কে নিজের সঙ্গে যোগ করা P বিন্দুতে tangent লাইন ব্যবহার করে: তাতে পাওয়া যায় <b>2P</b>। আবার P যোগ করলে 3P, এভাবে চলতে থাকে। একটা secret সংখ্যা k গুণ P হলো P-কে নিজের সঙ্গে k বার যোগ করা।",
          "এক ধাপ করে করা k-এর 2²⁵⁶-এর কাছাকাছি মানের জন্য কখনো শেষ হবে না। কিন্তু doubling একটা shortcut: 2P, 4P, 8P, 16P… প্রায় 256টা doubling প্লাস কিছু যোগে যেকোনো k-তে পৌঁছায়। তাই এগিয়ে যাওয়া দ্রুত।",
        ],
      },
      {
        short: "কঠিন দিক",
        title: "কঠিন দিক",
        body: [
          "এখানেই lock। সবাই শুরুর point P জানে। Alice-এর public key হলো k·P। P আর k·P থেকে k খোঁজা হলো <b>elliptic-curve discrete logarithm</b>, আর ভালো curve-এ সেরা জানা পদ্ধতিতে সম্ভাব্য k-এর সংখ্যার প্রায় বর্গমূল লাগে: একটা 256-bit curve-এর জন্য, প্রায় 2¹²⁸ ধাপ, AES-128 brute-force করার মতোই অনেক।",
          "Factoring-এ number field sieve আছে, একটা shortcut যা RSA key গুলোকে বিশাল হতে বাধ্য করে। Curve-এর জন্য সেরকম কিছু জানা নেই। সেটাই পুরো কারণ curve key এত ছোট হতে পারে।",
        ],
      },
      {
        short: "ঘড়িতে",
        title: "ঘড়ির উপর curve",
        body: [
          "আসল cryptography মসৃণ curve ব্যবহার করে না। এটা একটা prime দিয়ে mod গোনে, Diffie–Hellman-এর ঘড়ির হিসাবের মতো। mod 17 দিয়ে, y² = x³ + 7 হয়ে ওঠে 17টা dot-এর বিক্ষিপ্ততা, আর একটা “লাইন” কিনারা দিয়ে ঘুরে যায়।",
          "একই নিয়ম এখনো কাজ করে: P = (1, 5) doubling হয়ে 2P = (2, 10) হয়। Bitcoin-এর curve প্রায় 2²⁵⁶ আকারের একটা prime ব্যবহার করে, তাই প্রায় 2²⁵⁶ dot আছে, আর k·P তাদের চারপাশে কোনো দৃশ্যমান pattern ছাড়াই লাফিয়ে বেড়ায়।",
        ],
      },
      {
        short: "ECDH",
        title: "Curve-এ Diffie–Hellman",
        body: [
          "Diffie–Hellman-এর সংখ্যাগুলো point দিয়ে বদলান। Alice পাঠায় a·P, Bob পাঠায় b·P। Alice Bob-এর point-কে a দিয়ে গুণ করে, Bob Alice-এর point-কে b দিয়ে গুণ করে, আর দুটোই একই point পায়, ab·P।",
          "সবচেয়ে জনপ্রিয় সংস্করণ হলো <b>X25519</b>, 2016 সালে standard করা: প্রতিটা public key মাত্র 32 byte। বেশির ভাগ HTTPS connection, Signal message আর SSH login এটা দিয়ে শুরু হয়।",
        ],
        changes: ["~ সংখ্যা হয়ে গেল point"],
      },
      {
        short: "ছোট",
        title: "একই শক্তি, আকারের ভগ্নাংশ",
        body: [
          "NIST-এর নির্দেশনা শক্তি অনুযায়ী key size মেলায়। একটা 256-bit curve ভাঙা প্রায় 3072-bit RSA-এর মতোই কঠিন, আর দুটোই AES-128-এর সমকক্ষ। AES-256 স্তরের জন্য, curve-এ প্রায় 512 bit লাগে আর RSA-তে প্রায় 15,360।",
          "ছোট key মানে দ্রুত handshake, কম data আর কম battery, তাই ফোন, smart card আর Bitcoin সবই curve ব্যবহার করে।",
        ],
      },
      {
        short: "কোথায়",
        title: "Curve কোথায় থাকে",
        body: [
          "Curve এখন প্রায় সব জায়গায় default। TLS handshake X25519 বা NIST curve P-256 ব্যবহার করে। Bitcoin আর Ethereum y² = x³ + 7 curve-এ প্রতিটা transaction sign করে। Passkey প্রায় সবই P-256-এ signature সমর্থন করে, আর Signal Curve25519 ব্যবহার করে।",
          "Bitcoin একই curve-এ দ্বিতীয় একটা signature scheme যোগ করে, Schnorr signature, November 2021-এ Taproot upgrade দিয়ে।",
        ],
      },
      {
        short: "Backdoor",
        title: "ব্যাখ্যা করা যায় না এমন constant",
        body: [
          "Curve standard গুলো নির্দিষ্ট শুরুর point আর constant নিয়ে আসে। 2006 সালে NIST একটা random number generator, <b>Dual_EC_DRBG</b>, standard করে, দুটো curve point-এর উপর তৈরি যেগুলো ব্যাখ্যা ছাড়া বেছে নেওয়া। গবেষকরা শীঘ্রই দেখান যিনি সেগুলো বেছেছিলেন তার কাছে একটা secret থাকতে পারে যা এর output অনুমান করে।",
          "September 2013-এ Snowden documents নিয়ে রিপোর্টিং একটা NSA backdoor-এর দিকে ইঙ্গিত করে, আর সেই December-এ Reuters জানায় RSA Security-কে এটাকে default করতে $10 million দেওয়া হয়েছিল। NIST April 2014-এ এটা প্রত্যাহার করে। December 2015-এ Juniper তার firewall software-এ অননুমোদিত code খুঁজে পায়, আর গবেষকরা দেখান সেটা একটা নতুন constant বদলে দিয়েছিল।",
        ],
        callout: "শিক্ষা: এমন curve ব্যবহার করুন যার প্রতিটা সংখ্যার পেছনে যেকোনো মানুষ যাচাই করতে পারে এমন কারণ আছে। Curve25519 সেভাবেই design করা হয়েছিল।",
        changes: ["~ ব্যাখ্যাহীন constant"],
      },
      {
        short: "Quantum",
        title: "Quantum curve-ও ভাঙে",
        body: [
          "Shor's algorithm elliptic-curve discrete log সমাধান করে factoring-এর মতোই। ছোট key এমনকি curve গুলোকে সহজ লক্ষ্য করে: একটা 2017 সালের অনুমানে একটা 256-bit curve-এর জন্য প্রায় 2,330টা error-corrected qubit লাগত, RSA-2048-এর প্রায় 4,100-এর বিপরীতে, আর পরের অনুমান আরও নেমেছে।",
          "তাই curve গুলো RSA-এর সঙ্গে বদলানো হচ্ছে। NIST-এর timeline 2030-এর পর দুটোই deprecate করে আর 2035-এর পর নিষিদ্ধ করে, module 12-এর post-quantum scheme গুলোর পক্ষে।",
        ],
      },
      {
        short: "Recap",
        title: "Recap",
        body: [
          "একটা elliptic curve-এ, একটা secret সংখ্যা গুণ একটা public point হিসাব করা দ্রুত, আর যতদূর কেউ জানে, প্রায়-সম্পূর্ণ খোঁজ ছাড়া ফেরানো অবাস্তব। এটাকে shortcut করার কোনো sieve না থাকায়, 256-bit curve key 3072-bit RSA-এর সমকক্ষ, তাই X25519, P-256 আর Bitcoin-এর curve প্রায় সবকিছু চালায়।",
          "Scorecard: math computer আর AI-এর বিরুদ্ধে টিকে থাকে, অথচ খারাপ constant আর আবার ব্যবহৃত সংখ্যা আসল ভাঙন ঘটিয়েছে। Shor's algorithm curve-ও ভাঙে, RSA-এর চেয়ে কম qubit দিয়ে।",
        ],
      },
    ],
  },
  "signatures": {
    goals: [
      "আসল সংখ্যা দিয়ে sign আর verify",
      "একটা বদলানো byte কেন ব্যর্থ হয়",
      "Signature কী বলতে পারে না: কার key এটা",
      "চুরি হওয়া key, আর vault-এ key রাখা",
      "Signature কেন দ্বিতীয়ে post-quantum-এ যায়",
    ],
    steps: [
      {
        short: "একটা update",
        title: "Bob একটা update পাঠায়",
        body: [
          "Bob software লেখে। যখন সে একটা update পাঠায়, সেটা download mirror দিয়ে লক্ষ লক্ষ computer-এ পৌঁছায় যেগুলো সে চালায় না, আর প্রতিটা computer machine-এর পুরো নিয়ন্ত্রণ নিয়ে সেটা install করে।",
          "Install করার আগে Alice-এর computer-কে দুটো জিনিস জানতে হয়: Bob কি আসলেই এটা বানিয়েছে, আর এটা ঠিক সেটাই কি যা সে বানিয়েছে?",
        ],
      },
      {
        short: "ভুয়া mirror",
        title: "একটা ভুয়া mirror",
        body: [
          "Mallory-ও একটা mirror চালায়, বা আসল একটায় ঢুকে পড়ে। সে ভেতরে malware সহ update-এর নিজের সংস্করণ পরিবেশন করে, আর Alice-এর computer পার্থক্য বলতে পারে না।",
          "Download-এর পাশে প্রকাশিত একটা hash সাহায্য করে না, কারণ Mallory সেটাও বদলাতে পারে। 2016 সালে Linux Mint-এর সঙ্গে এটাই ঘটেছিল, যেমন hashing lesson দেখিয়েছে। Alice-এর এমন কিছু লাগবে যা শুধু Bob-ই বানাতে পারে।",
        ],
        changes: ["~ Mallory download পরিবেশন করছে"],
      },
      {
        short: "Sign",
        title: "Sign: hash, তারপর private key",
        body: [
          "Bob update-টা sign করে। সে এটা hash করে, তারপর hash-টাকে তার <b>private</b> key-এর মধ্য দিয়ে চালায়: RSA lesson-এর খেলনা RSA key দিয়ে, 123-এর একটা hash হয়ে ওঠে 123²⁷⁵³ mod 3233 = <b>2746</b>। সেই সংখ্যাটাই signature, আর সেটা file-এর সঙ্গে যায়।",
          "শুধু private key 2753-এর ধারকই সেটা তৈরি করতে পারে। আসল signature RSA-2048 বা একটা curve ব্যবহার করে, আর 123-এর বদলে পুরো SHA-256 hash।",
        ],
        changes: ["+ file-এর সঙ্গে একটা signature"],
      },
      {
        short: "Verify",
        title: "Public key দিয়ে verify",
        body: [
          "Alice-এর computer-এর কাছে ইতিমধ্যে Bob-এর public key আছে, (3233, 17)। এটা দিয়ে signature উল্টায়: 2746¹⁷ mod 3233 = 123। তারপর যে file পেয়েছে সেটা hash করে আর 123-ও পায়।",
          "দুটো মিলে যায়, তাই এই file ঠিক সেটাই যা Bob-এর private key-এর ধারক sign করেছে। Public key আছে এমন যে কেউ এই যাচাই চালাতে পারে; কারো shared secret দরকার নেই।",
        ],
        changes: ["+ Alice-এর computer-এ Bob-এর public key"],
      },
      {
        short: "এক byte",
        title: "একটা বদলানো byte ব্যর্থ হয়",
        body: [
          "এখন Mallory তার malware যোগ করে। তার file অন্য কিছুতে hash হয়, ধরুন 124। Bob-এর signature এখনো 123-এ খোলে, তাই যাচাই ব্যর্থ হয় আর Alice-এর computer install করতে অস্বীকার করে।",
          "এটা পাশ করতে, Mallory-এর এমন একটা signature লাগবে যা 124-এ খোলে। সেই সংখ্যাটা 3101, কিন্তু হিসাব করতে private key 2753 লাগবে, যা তার কাছে নেই।",
        ],
        changes: ["~ Mallory file বদলায়"],
      },
      {
        short: "কার key?",
        title: "Mallory নিজের key দিয়ে sign করে",
        body: [
          "তাই Mallory নিজের key pair বানায়, তার malware sign করে আর তার public key সঙ্গে পাঠায়। Signature একদম বৈধ। এটা শুধু প্রমাণ করে file-টা Mallory-র key থেকে এসেছে।",
          "একটা signature শুধু উত্তর দেয় “কোন key এটা sign করেছে?”। Alice-কে এখনো জানতে হয় কোন key-টা আসলেই Bob-এর। সেটাই certificate করে, পরের module-এর শুরুতে।",
        ],
        changes: ["+ Mallory-র নিজের key pair"],
      },
      {
        short: "Seal-এর বিপরীতে",
        title: "Signature বনাম shared-key seal",
        body: [
          "Tamper-seals lesson-এর একটা MAC-ও বদল ধরে ফেলে, কিন্তু দুই পক্ষই একই key ধরে রেখেছে, তাই tag-টা দুজনের যেকোনো একজন বানাতে পারত। এটা অন্য কাউকে প্রমাণ করতে পারে না কে message লিখেছে।",
          "একটা signature পারে। শুধু একটা key sign করতে পারে আর যে কেউ যাচাই করতে পারে, তাই একটা signature তৃতীয় পক্ষকে বোঝায়, বছরের পর বছর পরেও। তাই software, contract, certificate আর Bitcoin payment signature ব্যবহার করে।",
        ],
      },
      {
        short: "চুরি হওয়া key",
        title: "চুরি হওয়া signing key",
        body: [
          "একটা signature শুধু ততটাই নিরাপদ, যতটা private key। Stuxnet, 2010 সালে পাওয়া malware যেটা Iran-এর uranium centrifuge নষ্ট করে দিয়েছিল, দুটো hardware কোম্পানি Realtek আর JMicron থেকে চুরি করা private key দিয়ে sign করা driver install করে। Windows সেগুলো বিশ্বাস করেছিল।",
          "Verisign July 2010-এ সেই certificate গুলো বাতিল করে, কিন্তু ততদিনে malware এক বছর ধরে ছড়িয়ে পড়ছিল।",
        ],
        callout: "2023 সালে China-ভিত্তিক একটা group 2016 সালের চুরি করা একটা Microsoft signing key ব্যবহার করে login জাল করে 22টা সংস্থা আর 500-এর বেশি মানুষের email পড়ে, US government official-দের সহ। একটা US review board একে নিরাপত্তা ব্যর্থতার ধারাবাহিকতা বলে।",
        changes: ["~ private key চুরি হয়েছে"],
      },
      {
        short: "Vault",
        title: "Vault-এ key, আর সেগুলো ফিরিয়ে নেওয়ার উপায়",
        body: [
          "গুরুতর signing key এখন <b>hardware security module</b>-এ থাকে: tamper-resistant বাক্স যা চাইলে sign করে কিন্তু key কখনো বের হতে দেয় না। June 2023 থেকে প্রতিটা publicly trusted code-signing certificate-কে তার key এমন hardware-এ রাখতে হয়।",
          "যখন একটা key ফাঁস হয়, <b>revocation</b> computer গুলোকে সেটা বিশ্বাস করা বন্ধ করতে বলে, আর <b>timestamp</b> প্রমাণ করে একটা file leak-এর আগে sign করা হয়েছিল, তাই পুরনো, সৎ software কাজ করতে থাকে।",
        ],
        changes: ["~ key vault-এ সরে গেছে"],
      },
      {
        short: "সব জায়গায়",
        title: "Signature-এর সঙ্গে আপনার দেখা কোথায়",
        body: [
          "প্রতিটা app store install আর operating system update একটা signature-এর বিরুদ্ধে যাচাই করা হয়। প্রতিটা HTTPS site একটা signed certificate দিয়ে নিজেকে প্রমাণ করে, আর প্রতিটা Bitcoin payment একটা signature।",
          "একটা passport-এর chip ইস্যুকারী দেশের sign করা data বহন করে, তাই একটা border gate বলতে পারে তা বদলানো হয়নি। Email system বাইরে যাওয়া mail sign করে যাতে receiver বলতে পারে কোন domain পাঠিয়েছে।",
        ],
      },
      {
        short: "Recap",
        title: "Recap",
        body: [
          "একটা signature হলো private key-এর মধ্য দিয়ে চালানো একটা hash। Public key আছে এমন যে কেউ সেটা যাচাই করতে পারে, আর একটা বদলানো byte এটাকে ব্যর্থ করে। এটা প্রমাণ করে কোন key sign করেছে, কার key তা নয়, আর এটা শুধু ততটাই নিরাপদ যতটা সেই key।",
          "Scorecard: একটা quantum computer নতুন signature জাল করতে পারবে, কিন্তু শুধু একবার তা থাকলে; ইতিমধ্যে যাচাই করা গুলো পেছনে গিয়ে ভাঙতে পারে না। তাই signature key exchange-এর পরে post-quantum scheme যেমন ML-DSA (2024)-এ যায়, firmware আর passport-এর মতো দীর্ঘস্থায়ী root ছাড়া, যেগুলো প্রথমে যেতে হবে।",
        ],
      },
    ],
  },
};

/* Chapter 4 — HTTPS & the Web */
export const WKS_STEPS_BN_4 = {
  "http-in-the-clear": {
    goals: [
      "Plain HTTP request wire-এ কেমন দেখায়",
      "চুরি করা cookie কেন password-এর মতোই ভালো",
      "মাঝখানের network কীভাবে page বদলেছে",
      "HTTPS কী লুকায়, আর কী এখনো দেখায়",
      "Free certificate কীভাবে HTTPS-কে default করল",
    ],
    steps: [
      {
        short: "Sign in",
        title: "Alice একটা দোকানে sign in করে",
        body: [
          "Alice একটা café-তে আছে। সে একটা দোকানের website খুলে sign in করে। তার browser আর দোকান <b>HTTP</b>-এ কথা বলে, web-এর ভাষা: browser একটা page চায়, server তা ফিরিয়ে পাঠায়।",
          "তাদের মাঝে বসে café-র Wi-Fi, Alice-এর internet provider আর আরও কয়েকটা network। এই দোকান plain <code>http://</code> ব্যবহার করে, তাই কিছুই sealed নয়।",
        ],
      },
      {
        short: "Plain text",
        title: "আসলে যা যায়",
        body: [
          "Alice যখন “Sign in” চাপে, তার browser কয়েক লাইন লেখা পাঠায়, আর তার password তাদের একটা, ঠিক যেমন সে লিখেছিল।",
          "পথের প্রতিটা network সেই লাইনগুলো সামলায়। একই café Wi-Fi-তে থাকা Eve-এর শুধু একটা free packet-capture program দরকার সেগুলো copy করতে।",
        ],
        changes: ["+ Eve café Wi-Fi-তে"],
      },
      {
        short: "Cookie",
        title: "Cookie-টাই account-এর key",
        body: [
          "Alice sign in করার পর, দোকান তার browser-কে একটা <b>session cookie</b> দেয়, একটা লম্বা random সংখ্যা। Browser এরপর প্রতিটা request-এর সঙ্গে সেটা পাঠায়, যাতে দোকান জানে এখনো Alice-ই আছে।",
          "HTTP-এর উপর cookie-টাও খোলাখুলিভাবে যায়। যে কেউ সেটা copy করে নিজের browser থেকে পাঠালে Alice হিসেবে sign in হয়ে যায়। তাদের কখনো তার password লাগে না।",
        ],
        changes: ["+ প্রতিটা request-এ একটা session cookie"],
      },
      {
        short: "Firesheep",
        title: "Firesheep: অন্য কেউ হওয়ার এক click",
        body: [
          "October 2010-এ একজন গবেষক <b>Firesheep</b> প্রকাশ করেন, Firefox-এর একটা free add-on। একটা খোলা Wi-Fi network-এ এটা Facebook আর Twitter-এর মতো site-এর cookie শুনত, যাকে পেত তার নাম আর ছবি দেখাত, আর double-click দিয়ে তাদের হয়ে sign in করতে দিত।",
          "Attack-টা পুরনো। Firesheep সেটাকে এত সহজ করে দেখায় যে বড় site গুলো তাদের পুরো service HTTPS-এ নিয়ে যায়। Gmail ইতিমধ্যে সেই January-তে default হিসেবে HTTPS-এ বদলে গিয়েছিল; Twitter অনুসরণ করে February 2012-এ, আর Facebook তার বদল শেষ করে July 2013-এ।",
        ],
        changes: ["~ attack এক click হয়ে যায়"],
      },
      {
        short: "Page বদলানো",
        title: "Network আপনি যা পান তা বদলাতে পারে",
        body: [
          "পড়া এর অর্ধেক। পথের যেকোনো network request আর page গুলোও বদলাতে পারে, কারণ কোনো কিছু তাদের যাচাই করে না।",
          "2014 সালে গবেষকরা খুঁজে পান US mobile carrier Verizon তার গ্রাহকদের HTTP request-এ একটা লুকানো tracking সংখ্যা যোগ করছিল, একটা “supercookie” যা তারা ভিজিট করা প্রতিটা site পড়তে পারত আর ব্যবহারকারীরা মুছতে পারত না। US regulator, FCC, অনুমতি ছাড়া এটা করার জন্য March 2016-এ $1.35 million জরিমানা করে।",
        ],
        changes: ["~ ISP traffic সম্পাদনা করে"],
      },
      {
        short: "Great Cannon",
        title: "The Great Cannon",
        body: [
          "March 2015-এ China-র বাইরের অনেক website plain HTTP-এর উপর Chinese search engine Baidu থেকে একটা analytics script load করত। সেই request গুলোর ছোট একটা অংশের জন্য, প্রায় 1.75%, China-তে ঢোকার পথের equipment আলাদা একটা script ফিরিয়ে পাঠায়।",
          "বদলানো script প্রতিটা visitor-এর browser-কে বারবার দুটো GitHub page load করতে বাধ্য করে: GreatFire.org চালানো project গুলো, একটা group যা মানুষকে Chinese censorship এড়াতে সাহায্য করে। সাধারণ visitor-দের browser হয়ে ওঠে বন্যা। Citizen Lab-এর গবেষকরা April 2015-এ এই tool-এর নাম দেয় <b>Great Cannon</b>।",
        ],
        callout: "একটা plain HTTP script যে page তা load করে তার পুরো ক্ষমতা নিয়ে চলে। Wire-এ যে সেটা বদলাতে পারে, সে আপনার browser-কে করতে পারে যা ওই page করতে পারত।",
        changes: ["~ পথে একটা script বদলানো হয়েছে"],
      },
      {
        short: "HTTPS",
        title: "HTTPS: একই request, sealed",
        body: [
          "<b>HTTPS</b> হলো <b>TLS</b>-এর ভেতরে পাঠানো HTTP। কোনো page নড়ার আগে, browser site-এর certificate যাচাই করে আর তার সঙ্গে একটা নতুন key-তে একমত হয়, আগের module-এর ধারণাগুলো। তারপর প্রতিটা request আর reply Alice-এর browser থেকে দোকান পর্যন্ত encrypt আর tamper-sealed হয়।",
          "Café, ISP আর মাঝখানের প্রতিটা network এখন sealed byte বহন করে। Eve আবোলতাবোল copy করে, আর যেকোনো বদল seal ব্যর্থ করে দেয়।",
        ],
        changes: ["~ http:// হয়ে যায় https://"],
      },
      {
        short: "তবু দেখায়",
        title: "HTTPS তবু যা দেখায়",
        body: [
          "HTTPS page, form field আর cookie লুকায়। সেটা লুকায় না যে Alice দোকানের সঙ্গে কথা বলছে: পথের network গুলো server-এর address আর, সাধারণত, তার নাম দেখে, প্লাস কত data নড়ে আর কখন।",
          "সেটাও অনেক কিছু বলতে পারে। একটা clinic-এর website-এ ভিজিট sealed, কিন্তু ভিজিটের ঘটনাটা নয়। Encrypted DNS আর নতুন TLS feature এটাকে চিপে আনে, যেমন পরের lesson গুলো দেখায়।",
        ],
      },
      {
        short: "Free cert",
        title: "Free certificate",
        body: [
          "বছর ধরে bank আর checkout page-এর বাইরে HTTPS বিরল ছিল। Certificate-এর দাম পড়ত আর হাতে renew করতে হতো।",
          "December 2015-এ <b>Let’s Encrypt</b>, একটা অলাভজনক certificate authority, free certificate দিয়ে সবার জন্য খুলে যায় যা software নিজে চেয়ে ও renew করে। Hosting কোম্পানিগুলো তাদের গ্রাহকদের জন্য এটা চালু করে দেয়। আজ এটা 700 million-এর বেশি website কভার করে, আর Chrome load করা page গুলোর 88% থেকে 99% HTTPS-এর উপর আসে, system অনুযায়ী।",
        ],
        changes: ["+ free, automatic certificate"],
      },
      {
        short: "Not secure",
        title: "Plain HTTP সতর্কতা পায়",
        body: [
          "বেশির ভাগ site-এ HTTPS হয়ে যাওয়ায়, browser default উল্টে দেয়। July 2018-এ Chrome 68 থেকে, প্রতিটা plain HTTP page address bar-এ <b>Not secure</b> হিসেবে চিহ্নিত হয়, আর অন্য browser-রাও একই করে।",
          "Browser-রা HTTPS page-এ plain HTTP script-ও আটকায়, আর অনেক নতুন feature শুধু HTTPS-এ কাজ করে। একটা unencrypted page এখন ব্যতিক্রম যা flag পায়।",
        ],
        changes: ["+ প্রতিটা HTTP page-এ “Not secure”"],
      },
      {
        short: "Recap",
        title: "Recap",
        body: [
          "Plain HTTP password, cookie আর page যেমন লেখা তেমন পাঠায়, তাই পথের যে কেউ সেগুলো পড়তে পারে, আপনার হয়ে sign in করতে পারে, বা আপনি যা পান তা বদলাতে পারে। HTTPS আপনার browser আর site-এর মধ্যে সবকিছু seal করে, আর free certificate এটাকে স্বাভাবিক করেছে।",
          "Scorecard: sealing নিজে টিকে থাকে। আজ record করা traffic ভবিষ্যতের quantum computer-এ বেঁকে যায়, TLS library-র bug secret ফাঁস করেছে, আর একটা padlock site সৎ কি না কিছুই বলে না। পরের lesson গুলো প্রতিটা দেখে।",
        ],
      },
    ],
  },
  "certificates": {
    goals: [
      "একটা public key-এর সঙ্গে কেন নাম লাগানো লাগে",
      "একটা certificate কী বলে, আর কে sign করে",
      "আপনার browser-এর root থেকে একটা site পর্যন্ত শিকল",
      "DigiNotar, আর ভুয়া certificate কীভাবে ধরা পড়ে",
      "Padlock কী প্রমাণ করে, আর কী করে না",
    ],
    steps: [
      {
        short: "একটা key",
        title: "Bank তার public key পাঠায়",
        body: [
          "Alice তার bank-এর website খোলে। একটা key-তে একমত হয়ে connection seal করতে, তার browser-এর bank-এর public key লাগবে, তাই bank সেটা পাঠায়।",
          "একটা public key শুধু একটা লম্বা সংখ্যা। তার মধ্যে কিছুই বলে না “bank.example”। শেষ lesson ঠিক এই প্রশ্নে শেষ হয়েছিল: কোন key-টা আসলেই bank-এর?",
        ],
      },
      {
        short: "Mallory-র key",
        title: "Mallory বদলে তার key পাঠায়",
        body: [
          "Mallory café-র Wi-Fi চালায়, বা একই নামের একটা hotspot। Bank-এর key যখন পাশ দিয়ে যায়, সে সেটা বদলে নিজেরটা বসিয়ে দেয়।",
          "Alice-এর browser সবকিছু Mallory-র key-তে seal করে। Mallory সেটা খোলে, পড়ে, আর আসল bank-এর কাছে আবার seal করে। দুই পক্ষই কাজ করা একটা connection দেখে আর কেউ টের পায় না। এটাই একটা <b>man-in-the-middle</b> attack।",
        ],
        changes: ["~ Mallory key বদলায়"],
      },
      {
        short: "Certificate",
        title: "একটা certificate: একটা নাম, একটা key, একটা signature",
        body: [
          "তাই bank একটা <b>certificate</b> পাঠায়: একটা ছোট file যা বলে “bank.example-এর public key এই সংখ্যাটা, এই তারিখ পর্যন্ত বৈধ”, একটা <b>certificate authority</b> (CA) দিয়ে sign করা।",
          "Alice-এর browser-এর কাছে ইতিমধ্যে CA-এর public key আছে, তাই signatures lesson-এর মতো করে signature যাচাই করতে পারে। Mallory key বদলালে signature ব্যর্থ হয়। bank.example-এর জন্য নিজের certificate বানাতে তার CA-এর private key লাগবে।",
        ],
        changes: ["+ একটা certificate authority", "+ bank-এর certificate"],
      },
      {
        short: "প্রমাণ",
        title: "CA কীভাবে নাম যাচাই করে",
        body: [
          "Sign করার আগে, CA-কে নিশ্চিত হতে হয় bank, bank.example নিয়ন্ত্রণ করে। এটা একটা random token পাঠায় আর চায় সেটা এমন জায়গায় আসুক যা শুধু site-এর মালিক বদলাতে পারে: website-এর একটা file, বা domain-এর DNS-এ একটা record।",
          "2019 সাল থেকে এর একটা standard আছে, <b>ACME</b> (RFC 8555)। Web server-এর software নিজে চায়, প্রমাণ করে আর renew করে, এভাবেই Let’s Encrypt কোনো মানুষ ছাড়া free certificate দেয়।",
        ],
        changes: ["+ sign করার আগে একটা domain যাচাই"],
      },
      {
        short: "শিকল",
        title: "Root, intermediate আর শিকল",
        body: [
          "আপনার browser বা operating system একটা <b>root store</b> নিয়ে আসে: website-এর জন্য বিশ্বাস করা প্রায় 100টা root certificate, audit পাশ করা CA গুলো থেকে। Root private key vault-এ offline থাকে আর শুধু <b>intermediate</b> certificate sign করতে ব্যবহৃত হয়।",
          "Intermediate গুলো site-এর certificate sign করে। Alice-এর browser শিকল অনুসরণ করে: bank.example intermediate দিয়ে sign করা, যা এমন একটা root দিয়ে sign করা যাকে সে ইতিমধ্যে বিশ্বাস করে।",
        ],
        changes: ["+ তিনটা signature-এর একটা শিকল"],
      },
      {
        short: "যেকোনো CA",
        title: "যেকোনো CA যেকোনো নাম sign করতে পারে",
        body: [
          "এখানেই দুর্বল জায়গা। একটা browser তার store-এর প্রতিটা root-কে সমানভাবে বিশ্বাস করে, আর তাদের যেকোনো একটা যেকোনো নামের জন্য certificate sign করতে পারে। Alice-এর bank একটা CA ব্যবহার করতে পারে, কিন্তু অন্য একটা বিশ্বাসযোগ্য CA থেকে bank.example-এর একটা certificate সমানভাবেই পাশ করে।",
          "তাই পুরো system শুধু ততটাই শক্তিশালী, যতটা প্রায় 100টার মধ্যে সবচেয়ে দুর্বল CA। Mallory-কে bank-এর CA হারাতে হবে না, শুধু তাদের একটাকে ঠকাতে বা ভাঙতে হবে।",
        ],
        changes: ["~ দ্বিতীয়, দুর্বল একটা CA"],
      },
      {
        short: "DigiNotar",
        title: "DigiNotar, 2011",
        body: [
          "2011 সালের গ্রীষ্মে একজন attacker DigiNotar-এ ঢুকে পড়ে, একটা Dutch certificate authority, আর তার system দিয়ে শত শত ভুয়া certificate sign করায়। একটা, 10 July-তে বানানো, ছিল প্রতিটা Google address-এর জন্য।",
          "এটা Gmail আর প্রায় 300,000 internet address-এর মাঝে বসে মানুষের mail পড়তে ব্যবহৃত হয়, প্রায় সব Iran-এ। Chrome late August-এ এটা ধরে ফেলে: এর ভেতরে Google-এর আসল key তৈরি ছিল আর ভুয়াটা প্রত্যাখ্যান করে, আর একজন ব্যবহারকারী সতর্কতাটা online পোস্ট করে।",
        ],
        changes: ["~ একটা CA hack হয়েছে"],
      },
      {
        short: "অবিশ্বাস",
        title: "Public-এ ধরা: distrust আর transparency",
        body: [
          "Browser কয়েক দিনের মধ্যে DigiNotar-এর root সরাতে শুরু করে, আর কোম্পানিটা September 2011-এ দেউলিয়া হয়ে যায়। Browser নির্মাতারা এখন বিচারকের মতো কাজ করে: নিয়ম ভাঙা একটা CA বাদ পড়ে, যেমন Symantec, একসময় সবচেয়ে বড়দের মধ্যে ছিল, 2018 সালের মধ্যে।",
          "আজ প্রতিটা certificate-কে browser মেনে নেওয়ার আগেই public, append-only <b>Certificate Transparency</b> log-এ লিখতে হয়। যে কেউ সেগুলো দেখতে পারে, তাই bank ঘণ্টার মধ্যে জেনে যায় যদি তার নামের জন্য এমন certificate আসে যা সে কখনো চায়নি।",
        ],
        changes: ["+ public Certificate Transparency log", "~ DigiNotar সরানো হয়েছে"],
      },
      {
        short: "Padlock",
        title: "Padlock কী প্রমাণ করে",
        body: [
          "Padlock একটা জিনিসই প্রমাণ করে: browser ঠিক সেই নামটা নিয়ন্ত্রণ করা যেই হোক তার কাছে sealed। তারা কে বা তারা সৎ কি না কিছুই বলে না।",
          "Mallory bank-verify.example নিবন্ধন করে এক মিনিটে তার জন্য একটা free certificate পেতে পারে। 2021 সালের মধ্যে Anti-Phishing Working Group খুঁজে পায় phishing site-এর 82% HTTPS ব্যবহার করত, তাই “padlock খোঁজো” আর কাজের পরামর্শ নয়। বদলে নামটা যাচাই করুন, বা password manager বা passkey-কে তা করতে দিন।",
        ],
        changes: ["~ Mallory নিজের নাম পায়"],
      },
      {
        short: "ছোট আয়ু",
        title: "ছোট আয়ু",
        body: [
          "একটা certificate বাতিল করা খারাপভাবে কাজ করে: browser প্রায়ই সময়ে revocation list যাচাই করতে পারে না। শুধু মেয়াদ শেষ হয়ে যাওয়া একটা certificate এমন যাচাই যা সবসময় কাজ করে।",
          "তাই 2025 সালে CA আর browser সর্বোচ্চ আয়ু কমাতে ভোট দেয়: March 2026 থেকে 200 দিন, March 2027 থেকে 100 দিন, আর March 2029 থেকে 47 দিন। একটা চুরি হওয়া বা ভুল certificate তাড়াতাড়ি মরে যায়, আর এখন কেউ হাতে renew করতে পারে না, তাই সবাই automate করে।",
        ],
        changes: ["~ আয়ু কমে 47 দিনে"],
      },
      {
        short: "Recap",
        title: "Recap",
        body: [
          "একটা certificate একটা CA-এর signature-এর নিচে একটা নামকে একটা public key-এর সঙ্গে বাঁধে, আর browser তার সঙ্গে আসা একটা root পর্যন্ত শিকল যাচাই করে। যেকোনো বিশ্বাসযোগ্য CA যেকোনো নাম sign করতে পারে, তাই hack হওয়া বা অসতর্ক CA সরানো হয়, প্রতিটা certificate public-এ log হয়, আর আয়ু ক্রমে কমতে থাকে।",
          "Scorecard: একটা quantum computer যা একটা CA-এর signature জাল করতে পারে, যেকোনো site-এর certificate বানাতে পারবে, তাই CA key গুলোকে post-quantum signature-এ যেতে হবে। দেখতে-একই-রকম নাম এখনো মানুষকে ঠকায়, কারণ padlock নামটা প্রমাণ করে, সততাটা নয়।",
        ],
      },
    ],
  },
  "tls-handshake": {
    goals: [
      "দুটো hello আর তাদের key share",
      "ServerHello-এর পর সবকিছু কেন sealed",
      "Server কীভাবে প্রমাণ করে তার কাছে key আছে",
      "মাঝখানে Mallory কেন ব্যর্থ হয়",
      "Forward secrecy, আর post-quantum key share",
    ],
    steps: [
      {
        short: "খোলা",
        title: "Alice https://bank.example খোলে",
        body: [
          "Alice bank-এর address লেখে। Page-এর এক byte-ও নড়ার আগে, তার browser আর bank একটা <b>handshake</b> চালায়: তারা নতুন key-তে একমত হয়, আর bank প্রমাণ করে সেটাই bank।",
          "এটা <b>TLS 1.3</b>, August 2018-এ প্রকাশিত। এটা আগের lesson গুলোর key exchange, certificate আর signature, একসঙ্গে বসানো।",
        ],
      },
      {
        short: "ClientHello",
        title: "ClientHello, একটা key share সহ",
        body: [
          "Browser-এর প্রথম message তার সমর্থিত cipher গুলো, একটা নতুন random সংখ্যা আর site-এর নাম তালিকাভুক্ত করে। এটা একটা <b>key share</b>-ও বহন করে: X25519 curve-এ একটা Diffie–Hellman exchange-এর browser-এর অর্ধেক।",
          "Key share সরাসরি পাঠিয়ে দেওয়া একটা bet যে server X25519 মেনে নেবে। প্রায় সবসময়ই নেয়, আর সেই bet-টাই পুরো একটা round trip বাঁচায়।",
        ],
        changes: ["+ browser-এর key share"],
      },
      {
        short: "ServerHello",
        title: "ServerHello: দুই পক্ষই এখন একটা secret ভাগ করে",
        body: [
          "Bank একটা cipher বেছে নেয়, ধরুন AES-128-GCM, আর নিজের key share দিয়ে উত্তর দেয়। প্রতিটা পক্ষ অন্যের share-এর সঙ্গে নিজের secret মেশায় আর একই সংখ্যা পায়, যেমন key exchange lesson-এ।",
          "Eve দুটো share যেতে দেখেছে কিন্তু সেই সংখ্যাটা হিসাব করতে পারে না। সেখান থেকে, দুই পক্ষ বাকি handshake-এর key বের করে আনে।",
        ],
        changes: ["+ bank-এর key share"],
      },
      {
        short: "Sealed",
        title: "এখান থেকে sealed",
        body: [
          "ServerHello-এর পর সবকিছু encrypt করা হয়, bank-এর certificate সহ। TLS 1.2-এ certificate খোলাখুলিভাবে network পেরোত, তাই যে কেউ দেখছিল ঠিক জানত আপনি কোন site-এর সঙ্গে কথা বলছেন।",
          "Bank-এর প্রথম sealed message, EncryptedExtensions, তার বাকি setting বহন করে। Eve দুটো hello দেখে তারপর sealed byte। Site-এর নাম এখনো ClientHello-তে আসে; একটা নতুন extension, Encrypted Client Hello, দুই পক্ষ সমর্থন করলে সেটাও seal করে।",
        ],
      },
      {
        short: "Certificate",
        title: "Certificate",
        body: [
          "এরপর bank তার certificate chain পাঠায়, sealed। Browser certificates lesson-এর মতো করে সেটা যাচাই করে: নামটা bank.example, তারিখগুলো বৈধ, আর signature গুলো এমন একটা root পর্যন্ত নিয়ে যায় যাকে সে বিশ্বাস করে।",
          "কিন্তু একটা certificate public। যে কেউ bank-এর certificate download করে একটা copy পাঠাতে পারে। একা একা এটা অন্য প্রান্তে কে আছে কিছুই প্রমাণ করে না।",
        ],
        changes: ["+ certificate chain"],
      },
      {
        short: "Verify",
        title: "CertificateVerify: সবকিছুর উপর একটা signature",
        body: [
          "তাই bank এ পর্যন্ত প্রতিটা handshake message-এর hash তার certificate-এর সঙ্গে মেলে এমন private key দিয়ে sign করে। Browser certificate-এর ভেতরের public key দিয়ে সেটা যাচাই করে।",
          "সেই একটা signature দুটো জিনিস প্রমাণ করে: bank-এর কাছে private key আছে, তাই এটা copy নয়; আর bank একই hello গুলো দেখেছে, তাই পথে কেউ key share বদলায়নি।",
        ],
        changes: ["+ transcript-এর উপর একটা signature"],
      },
      {
        short: "Finished",
        title: "Finished",
        body: [
          "তারপর প্রতিটা পক্ষ <b>Finished</b> পাঠায়: পুরো কথোপকথনের উপর একটা tamper-seal, ভাগ করা secret থেকে বের করা key দিয়ে তৈরি।",
          "কোনো message বদলানো, ফেলে দেওয়া বা পুনর্বিন্যাস করা হলে, দুই পক্ষ আলাদা seal হিসাব করে আর connection থেমে যায়। শুধু shared secret জানা কেউই মেলে এমন একটা বানাতে পারত।",
        ],
        changes: ["+ দুই পক্ষ থেকে Finished"],
      },
      {
        short: "এক trip",
        title: "এক round trip-এর পর data",
        body: [
          "Browser তার নিজের Finished পাঠায় আর, একই flight-এ, page-এর জন্য প্রথম request পাঠায়। একবার যাওয়া আর আসাই key-তে একমত হতে আর bank যাচাই করতে যথেষ্ট ছিল।",
          "TLS 1.2-তে কোনো data-র আগে দুটো round trip লাগত। এক round trip-এ 150 ms লাগলে, সেটা প্রতিটা নতুন connection-এ 150 ms বাঁচায়।",
        ],
        changes: ["+ প্রথম request"],
      },
      {
        short: "Mallory",
        title: "মাঝখানে Mallory",
        body: [
          "Mallory café Wi-Fi চালায়। সে bank-এর key share বদলে নিজেরটা বসিয়ে দেয়, যাতে Alice-এর browser তার সঙ্গে একটা secret-এ একমত হয়। সে bank-এর certificate-ও এগিয়ে দেয়।",
          "তারপর সে আটকে যায়। CertificateVerify-তে bank-এর private key দিয়ে sign করতে হবে, এমন একটা transcript-এর উপর যেখানে এখন তার key share আছে। সে সেটা বানাতে পারে না, তাই যাচাই ব্যর্থ হয় আর browser site-এর বদলে পুরো-page সতর্কতা দেখায়।",
        ],
        changes: ["~ Mallory key share বদলায়"],
      },
      {
        short: "Forward secrecy",
        title: "Forward secrecy",
        body: [
          "Key share গুলো প্রতিটা connection-এর জন্য নতুন বানানো হয় আর পরে ফেলে দেওয়া হয়। Bank-এর দীর্ঘমেয়াদি private key শুধু sign করে; কোনো কিছু encrypt করে না।",
          "তাই চোর পরের বছর সেই private key চুরি করলেও, Eve আজ record করা traffic sealed-ই থাকে। পুরনো TLS প্রায়ই <b>RSA key exchange</b> ব্যবহার করত: browser bank-এর RSA key-তে secret encrypt করত, তাই একটা চুরি হওয়া key প্রতিটা recording খুলে দিত। TLS 1.3 সেটা সরিয়ে দেয়।",
        ],
        changes: ["~ প্রতিটা connection-এর পর key ফেলে দেওয়া"],
      },
      {
        short: "সরানো",
        title: "TLS 1.3 যা ছুঁড়ে ফেলেছে",
        body: [
          "TLS 1.3 ভাঙা প্রতিটা বিকল্প মুছে দেয়: RSA key exchange, RC4 cipher (2015-এ TLS থেকে নিষিদ্ধ), পুরনো CBC-mode cipher যেগুলো POODLE-এর মতো padding attack-এ পড়েছে 2014-এ, আর compression, যা CRIME attack দিয়ে 2012-এ secret ফাঁস করত।",
          "কম বিকল্প মানে দুর্বল একটাতে কথা বলিয়ে নেওয়ার কম উপায়। Code-এর bug আরেক ব্যাপার।",
        ],
        callout: "Heartbleed, April 2014-এ প্রকাশিত, OpenSSL-এ একটা অনুপস্থিত length যাচাই ছিল। একটা single request server-এর memory-র 64 KB পর্যন্ত পড়তে পারত, যেখানে password, cookie বা private key থাকতে পারে। Netcraft গুনে দেখে বিশ্বাসযোগ্য certificate-সহ প্রায় 17.5% HTTPS site এর জন্য খোলা ছিল। Protocol ঠিক ছিল; code ছিল না।",
      },
      {
        short: "Quantum",
        title: "Quantum দুর্বল জায়গা",
        body: [
          "X25519 একটা বড় quantum computer-এ পড়ে যায়। Eve আজ handshake record করে একটা থাকলে সেগুলো decrypt করতে পারে, তাই key share-কে প্রথমে বদলাতে হয়েছিল।",
          "Browser এখন একটা <b>hybrid</b> key share পাঠায়, X25519MLKEM768: X25519 আর post-quantum ML-KEM যা NIST 2024 সালে standard করেছে, এমনভাবে মেশানো যাতে attacker-কে দুটোই ভাঙতে হয়। Firefox আর Chrome late 2024-এ default হিসেবে এটা চালু করে, আর September 2026 নাগাদ Cloudflare তার network-এ browser traffic-এর প্রায় 70% এভাবে সুরক্ষিত দেখে। Certificate signature এখনো সরে যায়নি; একটা জাল করতে connection-এর মুহূর্তে quantum computer লাগবে, তাই সেগুলো অনুসরণ করতে পারবে।",
        ],
        changes: ["~ একটা hybrid post-quantum key share"],
      },
      {
        short: "Recap",
        title: "Recap",
        body: [
          "দুটো hello key share বহন করে; এরপর সবকিছু sealed; certificate বলে কে, CertificateVerify প্রমাণ করে, আর Finished প্রমাণ করে কিছু বদলানো হয়নি। এক round trip-এর পর data চলে, আর নতুন key forward secrecy দেয়।",
          "Scorecard: TLS 1.3 ভাঙা বিকল্পগুলো সরিয়েছে, আর hybrid key share আজকের recording গুলোকে ভবিষ্যতের quantum computer থেকে রক্ষা করে। Signature গুলোকে এখনো সরতে হবে, TLS code-এর bug এখনো আসে, আর একটা সতর্কতা পেরিয়ে click করা মানুষ সব undo করে দেয়।",
        ],
      },
    ],
  },
  "dns": {
    goals: [
      "একটা নাম কীভাবে address হয়ে ওঠে",
      "ভুয়া উত্তর কীভাবে resolver-এ ঢোকে",
      "খারাপ উত্তর থেকেও HTTPS কেন আপনাকে রক্ষা করে",
      "DNSSEC উত্তর sign করে; encrypted DNS সেগুলো লুকায়",
      "Resolver আর DNS account-এর উপর attack",
    ],
    steps: [
      {
        short: "নাম",
        title: "নাম থেকে সংখ্যা",
        body: [
          "Computer গুলো সংখ্যা দিয়ে একে অপরকে খুঁজে পায়। Alice লেখে bank.example, কিন্তু connect করতে তার browser-এর 203.0.113.7-এর মতো একটা address লাগবে।",
          "<b>Domain Name System</b>, DNS, 1983 সাল থেকে নামকে address-এ পরিণত করেছে। Alice-এর browser একটা <b>resolver</b>-কে জিজ্ঞেস করে, সাধারণত তার internet provider বা যে network-এ সে আছে তা চালায়, আর resolver উত্তর খুঁজে বের করে।",
        ],
      },
      {
        short: "Lookup",
        title: "Lookup",
        body: [
          "Resolver সবচেয়ে উপরে শুরু করে। একটা <b>root</b> server বলে .example-এর server গুলো কোথায় আছে। সেগুলো বলে bank.example-এর নিজের name server কোথায় আছে। সেটাই উত্তর দেয়: 203.0.113.7।",
          "Resolver তারপর উত্তরটা যতক্ষণ অনুমোদিত ততক্ষণের জন্য <b>cache</b> করে, ধরুন এক ঘণ্টা, আর সেই সময়ে যে জিজ্ঞেস করে তাকে দেয়। বেশির ভাগ lookup resolver-এর বাইরে কখনো যায় না।",
        ],
        changes: ["+ root, .example আর bank-এর name server"],
      },
      {
        short: "খোলাখুলি",
        title: "Unsealed আর unsigned",
        body: [
          "Classic DNS প্রতিটা প্রশ্ন আর উত্তর একটা করে unencrypted packet হিসেবে পাঠায়। পথের যে কেউ Alice যে প্রতিটা নাম lookup করে তা দেখে, এমনকি site গুলো নিজেরা HTTPS ব্যবহার করলেও।",
          "কিছুই sign-ও নয়। Resolver তার প্রশ্নের সঙ্গে মেলে এমন প্রথম উত্তরই মেনে নেয়, যিনিই পাঠান না কেন।",
        ],
        changes: ["~ খোলাখুলিভাবে প্রতিটা প্রশ্ন"],
      },
      {
        short: "Spoofing",
        title: "আসল উত্তরের সঙ্গে race",
        body: [
          "“মেলে” মানে কী? প্রতিটা প্রশ্নে একটা 16-bit ID থাকে, তাই 65,536টা সম্ভাব্য মান আছে। Mallory প্রশ্নটা দেখতে পারে না, কিন্তু আসলটা পৌঁছানোর আগে সে ভুয়া উত্তর দিয়ে resolver ভাসিয়ে দিতে পারে, প্রতিটা আলাদা ID দিয়ে।",
          "100টা ভুয়া দিয়ে তার প্রতিটা race-এ প্রায় 655-এ 1 সম্ভাবনা থাকে। একটা লাগলে, resolver cache করে “bank.example Mallory-র server-এ আছে” আর যে জিজ্ঞেস করে তাকে দেয়। এটাই <b>cache poisoning</b>।",
        ],
        changes: ["+ Mallory ভুয়া উত্তর পাঠায়"],
      },
      {
        short: "Kaminsky",
        title: "Kaminsky-র attack, 2008",
        body: [
          "2008 সাল পর্যন্ত একটা cached উত্তর নামটাকে রক্ষা করত: Mallory একটা race পেত, তারপর এক ঘণ্টা অপেক্ষা করতে হতো। Dan Kaminsky একটা পথ খুঁজে পান। এমন নাম জিজ্ঞেস করুন যেগুলো নেই, 1.bank.example, 2.bank.example, এভাবে: প্রতিটা একটা নতুন race। ভুয়া উত্তরে একটা বাড়তি লাইন ঢুকিয়ে দিন: “bank.example-এর name server Mallory-র address-এ”। একবার জিতুন আর পুরো domain তার।",
          "Vendor-রা একসঙ্গে patch করে 8 July 2008-এ। Resolver গুলো এখন প্রতিটা প্রশ্নের জন্য একটা random port-ও বেছে নেয়, তাই একটা ভুয়াকে 65,536-এর বদলে প্রায় 65,536 × 60,000 ≈ 4 billion combination guess করতে হয়। সেটা attack-টাকে অসম্ভবের বদলে অনেক কঠিন করে তোলে; উত্তর sign করা, দুই ধাপ পরে, আসল fix।",
        ],
        changes: ["~ অন্তহীন race", "+ random port"],
      },
      {
        short: "HTTPS সাহায্য করে",
        title: "HTTPS এখনো Alice-কে রক্ষা করে",
        body: [
          "ধরুন poisoned উত্তর Alice-এর browser-কে Mallory-র server-এ পাঠায়। Browser bank.example-এর জন্য একটা certificate চায়, আর Mallory এমন একটা তৈরি করতে পারে না যাতে কোনো CA sign করবে। Alice ভুয়া bank-এর বদলে একটা পুরো-page সতর্কতা দেখে।",
          "তাই HTTPS একটা খারাপ DNS উত্তরকে চুরির বদলে একটা error-এ পরিণত করে। একটা plain HTTP site-এর এমন কোনো যাচাই নেই, আর সতর্কতা পেরিয়ে click করা মানুষ সেটা ফেলে দেয়।",
        ],
        callout: "April 2018-এ attacker-রা প্রায় দুই ঘণ্টার জন্য Amazon-এর DNS service-এর internet route hijack করে MyEtherWallet site-এর lookup-এর জবাব নিজের server দিয়ে দেয়। Browser certificate সতর্কতা দেখায়; যে মানুষ click পেরিয়ে গেল তারা প্রায় $150,000 cryptocurrency হারায়।",
        changes: ["~ Alice Mallory-র কাছে পাঠানো হয়েছে"],
      },
      {
        short: "DNSSEC",
        title: "DNSSEC: signed উত্তর",
        body: [
          "<b>DNSSEC</b> signature যোগ করে। প্রতিটা zone তার নিজের record sign করে, আর উপরের zone তার key-এর জন্য সাক্ষ্য দেয়: .example-এর জন্য root, bank.example-এর জন্য .example। Root-এর key 15 July 2010-এ live হয়, আর resolver গুলো সেটা নিয়ে আসে।",
          "একটা validating resolver শিকল যাচাই করে আর Mallory-র উত্তর ফেলে দেয়, কারণ সে সেটা sign করতে পারে না। DNSSEC প্রমাণ করে একটা উত্তর আসল কিন্তু সেটা লুকায় না, আর অনেক domain এখনো sign করে না।",
        ],
        changes: ["+ root থেকে নিচ পর্যন্ত signature"],
      },
      {
        short: "Encrypted DNS",
        title: "Encrypted DNS",
        body: [
          "<b>DNS over TLS</b> (2016) আর <b>DNS over HTTPS</b> (2018) Alice আর তার resolver-এর মধ্যে প্রশ্ন আর উত্তর seal করে, যাতে café আর তার provider তার lookup গুলো পড়তে বা বদলাতে না পারে। Firefox February 2020-এ US ব্যবহারকারীদের জন্য DNS over HTTPS default হিসেবে চালু করে।",
          "Resolver এখনো প্রতিটা নাম দেখে। DNS encrypt করা বিশ্বাস সরায় না; এটা Alice-কে বেছে নিতে দেয় কাকে বিশ্বাস করবে।",
        ],
        changes: ["~ lookup গুলো resolver পর্যন্ত sealed"],
      },
      {
        short: "DNSChanger",
        title: "যখন resolver-ই attacker",
        body: [
          "পথ seal করা সাহায্য করে না যদি Mallory resolver বেছে নেয়। 2007 সাল থেকে <b>DNSChanger</b> malware নীরবে প্রায় 4 million computer-এর DNS setting বদলে দেয় 100-এর বেশি দেশে, তাদের criminal-দের চালানো resolver-এর দিকে ঘুরিয়ে দেয়, যারা অন্য মানুষের ad নিজেদের ad দিয়ে বদলে প্রায় $14 million বানায়।",
          "FBI November 2011-এ Operation Ghost Click-এ এটা নামিয়ে দেয়। সংক্রমিত computer গুলো সেই resolver ছাড়া কিছুই খুঁজে পেত না, তাই মানুষের machine ঠিক করতে সাহায্য করার সময় July 2012 পর্যন্ত পরিষ্কার বদলি resolver চলেছিল।",
        ],
        changes: ["~ Mallory resolver চালায়"],
      },
      {
        short: "DNS account",
        title: "Domain-এর key চুরি করা",
        body: [
          "অন্য পথ হলো সেই account যেখানে একটা domain-এর record পরিচালিত হয়। January 2019-এ US cyber agency CISA federal agency গুলোর জন্য একটা জরুরি নির্দেশ জারি করে ধারাবাহিক ঘটনার পর যেখানে attacker চুরি করা login ব্যবহার করে DNS record বদলায়, email আর web traffic তাদের নিজের server দিয়ে পাঠিয়ে দেয়।",
          "Record হাতে থাকলে, attacker সেই নামগুলোর জন্য বৈধ certificate-ও পেতে পারে, কারণ CA গুলো DNS দিয়ে নামের নিয়ন্ত্রণ যাচাই করে। নির্দেশ: DNS account-এ multi-factor sign-in চালু করুন, password বদলান, record audit করুন, আর Certificate Transparency log দেখুন।",
        ],
        changes: ["~ bank-এর DNS account দখল করা হয়েছে"],
      },
      {
        short: "Recap",
        title: "Recap",
        body: [
          "DNS resolver দিয়ে, যা root থেকে নিচে হেঁটে যায় আর যা শেখে cache করে, নামকে address-এ পরিণত করে। Plain DNS পড়া যায় আর unsigned, তাই ভুয়া উত্তর cache-এ race করে ঢোকানো যায়। Random ID আর port সেটা কঠিন করে, DNSSEC উত্তর sign করে, encrypted DNS সেগুলো লুকায়, আর HTTPS বেশির ভাগ খারাপ উত্তর এমনিতেই ধরে ফেলে।",
          "Scorecard: cryptography টিকে থাকে, আর DNSSEC-এর signature গুলোকে post-quantum-এ যেতে হবে। সবচেয়ে দুর্বল জায়গা মানুষ: একটা DNS account-এ চুরি হওয়া login প্রতিটা signature-কে হারায়।",
        ],
      },
    ],
  },
  "ssl-stripping": {
    goals: [
      "প্রথম request কেন plain HTTP হতো",
      "Stripping কীভাবে Alice-কে HTTP-তে রাখে",
      "মানুষ কেন টের পায় না",
      "HSTS, আর প্রথম-ভিজিটের ফাঁক",
      "Preload list আর HTTPS-first browser",
    ],
    steps: [
      {
        short: "bank.example",
        title: "Alice bank.example লেখে",
        body: [
          "Alice লেখে bank.example, সামনে https:// ছাড়া। বছর ধরে browser তখন প্রথমে plain <code>http://</code> চেষ্টা করত, কারণ সেটাই ছিল পুরনো default।",
          "Bank সেই plain request-এর উত্তর দেয় একটা <b>redirect</b> দিয়ে: “বরং https://bank.example-এ যাও”। Browser সেটা অনুসরণ করে, আর সেখান থেকে সবকিছু sealed।",
        ],
      },
      {
        short: "ফাঁক",
        title: "Redirect-টা খোলাখুলিভাবে যায়",
        body: [
          "প্রথম request আর redirect দুটোই plain HTTP। সেগুলো encrypt-ও নয় আর sealed-ও নয়, তাই সেগুলো শুধু ততটাই বিশ্বাসযোগ্য, যতটা তাদের বহন করা network।",
          "সেই মুহূর্তে café Wi-Fi যিনি নিয়ন্ত্রণ করেন তিনি bank-এর বদলে সেই প্রথম request-এর উত্তর দিতে পারেন।",
        ],
        changes: ["~ প্রথম বিনিময় অরক্ষিত"],
      },
      {
        short: "Stripping",
        title: "Mallory S সরিয়ে দেয়",
        body: [
          "Mallory Wi-Fi চালায়। সে redirect-টা নিজের জন্য রেখে bank-এর সঙ্গে একটা proper HTTPS connection খোলে। তারপর সে bank-এর page গুলো plain HTTP-এর উপর Alice-কে দেয়, প্রতিটা https:// link http://-এ আবার লিখে।",
          "Alice আসল bank page দেখে, আসল content সহ, padlock ছাড়া। সে sign in করে, আর তার password Mallory-র কাছে খোলাখুলিভাবে যায়।",
        ],
        changes: ["+ Mallory মাঝখানে"],
      },
      {
        short: "sslstrip",
        title: "sslstrip, 2009",
        body: [
          "গবেষক Moxie Marlinspike February 2009-এ Black Hat DC conference-এ <b>sslstrip</b> নামের একটা tool প্রকাশ করেন। এটা কোনো cryptography-ই ভাঙেনি। এটা শুধু নিশ্চিত করে Alice-এর সঙ্গে encrypted connection কখনো শুরুই না হোক।",
          "Bank একটা স্বাভাবিক HTTPS visitor দেখেছিল। Alice একটা স্বাভাবিক bank page দেখেছিল। একমাত্র সূত্র ছিল address bar থেকে কিছু অনুপস্থিত।",
        ],
        callout: "শক্তিশালী encryption যা আপনি কখনো ব্যবহারই করতে পান না, কিছুই রক্ষা করে না। অনেক attack নিরাপত্তা চালু হওয়ার আগের মুহূর্তটাকে লক্ষ্য করে।",
      },
      {
        short: "অনুপস্থিতি",
        title: "মানুষ অনুপস্থিত জিনিস টের পায় না",
        body: [
          "Warning কাজ করে যখন কিছু আসে: একটা লাল page, একটা error, একটা pop-up। একটা stripped page তার কোনোটাই দেখায় না, শুধু একটা অনুপস্থিত padlock বা একটা ছোট ধূসর “Not secure”।",
          "2007 সালে Harvard আর MIT-এর একটা গবেষণায়, 67 জন bank গ্রাহক online banking-এ sign in করে যখন গবেষকরা নীরবে HTTPS চিহ্ন গুলো সরিয়ে দিয়েছিলেন। তাদের কেউই তার password আটকে রাখেনি। তাই fix-কে Alice-এর হাত থেকে বেরিয়ে browser-এ যেতে হয়েছিল।",
        ],
      },
      {
        short: "HSTS",
        title: "HSTS: site বলে “HTTPS only”",
        body: [
          "Alice-এর browser যখন HTTPS-এর উপর bank-এ পৌঁছায়, bank একটা header যোগ করে: <code>Strict-Transport-Security: max-age=31536000</code>। সেটাই <b>HSTS</b>, November 2012-এ standard করা।",
          "পরের এক বছর (31,536,000 সেকেন্ড) browser নিজেই যেকোনো http://bank.example-কে এক byte পাঠানোর আগেই https://-এ পরিণত করে, আর site-এ একটা certificate error পেরিয়ে Alice-কে click করতে দেয় না। Mallory-র কাছে strip করার মতো plain কিছুই বাকি থাকে না।",
        ],
        changes: ["+ একটা HSTS header"],
      },
      {
        short: "প্রথম ভিজিট",
        title: "প্রথম ভিজিট",
        body: [
          "HSTS-এর একটা ফাঁক আছে। Browser সেটা site থেকে শেখে, তাই সেটা সবচেয়ে প্রথম ভিজিট, একটা নতুন ফোন, একটা মুছে ফেলা browser, বা বছর শেষ হওয়ার পরের একটা ভিজিট রক্ষা করতে পারে না।",
          "Mallory সেই প্রথম plain request-এর জন্য network-এ থাকলে, সে সেটা strip করে, আর HSTS header কখনো পৌঁছায় না।",
        ],
        changes: ["~ একদম নতুন browser"],
      },
      {
        short: "Preload",
        title: "Preload list",
        body: [
          "তাই একটা site browser-এ তৈরি হয়ে যেতে চাইতে পারে। Chrome 2010 সাল থেকে একটা <b>HSTS preload list</b> পাঠায়, আর Firefox, Safari আর Edge তার উপর ভিত্তি করে list ব্যবহার করে। একটা preloaded site প্রথম ভিজিট থেকেই HTTPS-only।",
          "Google আরও এগিয়ে যায় তার চালানো পুরো top-level domain দিয়ে। প্রতিটা .app site (May 2018 থেকে খোলা) আর .dev site (February 2019 থেকে) কেউ ভিজিট করার আগেই HTTPS-only।",
        ],
        changes: ["+ browser-এ preload list"],
      },
      {
        short: "HTTPS first",
        title: "Browser আগে HTTPS চেষ্টা করে",
        body: [
          "List-এ প্রতিটা site ধরা যায় না, তাই browser default বদলায়। Firefox November 2020-এ একটা HTTPS-Only mode যোগ করে। October 2026-এ Chrome সবার জন্য “Always Use Secure Connections” চালু করে: এটা প্রথমে HTTPS চেষ্টা করে আর plain HTTP-এর উপর একটা public site load করার আগে সতর্ক করে।",
          "Site গুলো DNS-এ একটা HTTPS record-ও (2023) প্রকাশ করতে পারে যা browser-কে connect করার আগেই HTTPS ব্যবহার করতে বলে। Plain http:// এখন ব্যতিক্রম যা সম্পর্কে browser থেমে জিজ্ঞেস করে।",
        ],
        changes: ["~ default হিসেবে HTTPS first"],
      },
      {
        short: "Recap",
        title: "Recap",
        body: [
          "SSL stripping HTTPS ভাঙে না; plain প্রথম request আর যে padlock কেউ মিস করে না ব্যবহার করে HTTPS শুরুই হতে আটকায়। HSTS browser-কে HTTPS ব্যবহার করতে মনে রাখতে শেখায়, preload list প্রথম ভিজিট কভার করে, আর HTTPS-first browser বাকি সবার জন্য ফাঁক বন্ধ করে।",
          "Scorecard: sealing শুরু হলেই টিকে থাকে। List-এর বাইরে রেখে যাওয়া site আর “Not secure” label পেরিয়ে হাত নাড়া মানুষ এখনো এটাকে বেঁকায়, আর record করা traffic-এর এখনো handshake lesson-এর post-quantum key share লাগবে।",
        ],
      },
    ],
  },
};
