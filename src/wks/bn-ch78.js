/* Well-Kept Secrets — Bangla step text, chapters 7 (Breaking Software)
   and 8 (Money). Same shape as bn-steps.js; merged in bn-all.js. */
export const WKS_STEPS_BN_78 = {
  "sql-injection": {
    goals: [
      "Form-এ লেখা text কীভাবে command হয়ে যেতে পারে",
      "একটা web form দিয়ে শুরু হওয়া দুটো breach",
      "Parameterized query কেন চিরতরে ঠিক করে",
      "এটা এখনো কেন ঘটে",
    ],
    steps: [
      {
        short: "একটা login form",
        title: "Database-এর কাছে একটা প্রশ্ন",
        body: [
          "Alice shop.example-এ তার নাম আর password লেখে। Web app সেগুলোকে তার database-এর কাছে একটা প্রশ্নে পরিণত করে, <b>SQL</b> নামের একটা ভাষায় লেখা: alice নামের ব্যবহারকারী খুঁজুন যার password hash মিলে যায়।",
          "সেই প্রশ্ন বানানোর সবচেয়ে সহজ উপায় হলো Alice যা লিখেছে তা quote চিহ্নের মধ্যে code-এর একটা বাক্যে চিটিয়ে দেওয়া। এটা কাজ করে, আর একটা ফাঁদ লুকায়।",
        ],
      },
      {
        short: "Data হয়ে যায় code",
        title: "একটা quote চিহ্ন data শেষ করে দেয়",
        body: [
          "Quote চিহ্ন database-কে বলে Alice-এর লেখা কোথায় থামে। Mallory যা লেখে তাতে নিজের একটা quote চিহ্ন থাকলে, নামটা তাড়াতাড়ি শেষ হয়ে যায় আর database তার লেখার বাকি অংশ command-এর অংশ হিসেবে পড়ে।",
          "সে সবসময় সত্যি এমন একটা শর্ত যোগ করতে পারে। এখন যাচাইটা প্রতিটা ব্যবহারকারীর সঙ্গে মেলে, আর app তাকে table-এর প্রথমজনের হয়ে login করে, প্রায়ই administrator। এটাই <b>SQL injection</b>।",
        ],
        changes: ["+ Mallory, একই form-এ লিখছে"],
      },
      {
        short: "পুরো table",
        title: "সবকিছু পড়া",
        body: [
          "Login হওয়াটা ছোট পুরস্কার। একই ফাঁক Mallory-কে প্রথমটার সঙ্গে দ্বিতীয় একটা প্রশ্ন যোগ করতে দেয়, অন্য table গুলো চেয়ে, আর app তার page-এ উত্তরগুলো ছাপে যেন সেগুলো search result।",
          "গ্রাহক, password hash, জমা রাখা card number: app-এর database account যা পড়তে পারে, Mallory তা পড়তে পারে, একটা page করে।",
        ],
        changes: ["~ দ্বিতীয় query, যোগ করা হয়েছে"],
      },
      {
        short: "Heartland",
        title: "Heartland, 2008",
        body: [
          "Heartland Payment Systems অনেক US ব্যবসার জন্য card payment প্রসেস করত। Late December 2007-এ attacker-রা একটা web form-এ SQL injection দিয়ে ঢুকে পড়ে, তারপর মাস ধরে payment network-এর ভেতরে কাজ করে, যেখানে তারা পাশ দিয়ে যাওয়া card data copy করা software install করে।",
          "Heartland 20 January 2009-এ breach ঘোষণা করে। সেই August-এ Albert Gonzalez-কে এমন একটা ring-এর জন্য অভিযুক্ত করা হয় যা 130 million-এর বেশি card-এর data চুরি করেছিল, বেশির ভাগ Heartland থেকে।",
        ],
      },
      {
        short: "TalkTalk",
        title: "TalkTalk, 2015",
        body: [
          "October 2015-এ attacker-রা TalkTalk-এর কেনা Tiscali-র UK ব্যবসা থেকে উত্তরাধিকার সূত্রে পাওয়া তিনটা পুরনো web page খুঁজে পায়, এখনো online আর কখনো ঠিক করা হয়নি। সেগুলোতে SQL injection 156,959 জন গ্রাহকের বিবরণ দিয়ে দেয়, 15,656টা bank account number আর sort code সহ।",
          "October 2016-এ UK-এর Information Commissioner TalkTalk-কে £400,000 জরিমানা করে, ততদিনে তার দেওয়া সবচেয়ে বড় জরিমানা। ভুলে যাওয়া page গুলোই পুরো সমস্যা ছিল।",
        ],
      },
      {
        short: "Escaping",
        title: "Input পরিষ্কার করা ভঙ্গুর",
        body: [
          "মানুষ প্রথমে যে fix-টার কাছে যায় তা হলো ব্যবহারকারীরা যা লেখে তা পরিষ্কার করা: quote চিহ্ন সরিয়ে দেওয়া, বা প্রতিটার সামনে একটা backslash বসানো যাতে সেটা text হিসেবে গণ্য হয়। এটা সাহায্য করে, যতক্ষণ একটা field মিস করা হয়।",
          "কিছু মান quote-এ মোটেও থাকে না, যেমন একটা সংখ্যা বা sort order, তাই escape করার মতো কোনো quote নেই। Escaping ছিদ্রটাকে ছোট করে, কিন্তু প্রতিটা query এখনো code আর data একসঙ্গে চিটানো, আর একটা ভুল তা আবার খুলে দেয়।",
        ],
        changes: ["~ quote গুলো escaped, বেশির ভাগ"],
      },
      {
        short: "Parameter",
        title: "Code আর data আলাদা রাখো",
        body: [
          "আসল fix চিটানো বন্ধ করে। App command-টা placeholder সহ পাঠায়, <b>WHERE name = ?</b>, আর যা লেখা হয়েছিল তা আলাদা পাঠায়। এটাই একটা <b>parameterised query</b>।",
          "Database data দেখার আগেই command পড়া শেষ করে ফেলেছে, তাই data যা-ই বলুক, সেটা শুধু তুলনা করার একটা মান হতে পারে। Mallory-র quote চিহ্ন শুধু একটা অদ্ভুত নামের একটা অক্ষর, যা কারো সঙ্গে মেলে না।",
        ],
        changes: ["~ placeholder; data আলাদা পাঠানো"],
      },
      {
        short: "সবচেয়ে কম অধিকার",
        title: "ভুল হলে কম পৌঁছাও",
        body: [
          "দ্বিতীয় defense ধরে নেয় কোথাও একটা query মিস হবে। App-এর database account-এর শুধু ওই app-এর যা লাগবে ততটাই পৌঁছানো উচিত: একটা দোকানের product page-এর staff table লাগে না, আর প্রায় কোনো কিছুরই table মুছে ফেলার দরকার নেই।",
          "এমন একটা account দিয়ে injection এখনো ঘটে, কিন্তু তা অনেক কম পড়ে। Card number আলাদা একটা system-এ রাখা, যাতে web app query-ই করতে পারে না, এটাকে আরও ছোট করে।",
        ],
        changes: ["~ app-এর account: শুধু নিজের table"],
      },
      {
        short: "MOVEit",
        title: "পুরনো, গেছে নয়: MOVEit, 2023",
        body: [
          "May 2023-এ Cl0p gang MOVEit Transfer-এ একটা SQL injection খুঁজে পায়, হাজার হাজার কোম্পানি আর public body ব্যবহৃত একটা file-sharing product, তার নির্মাতা জানার আগেই। তারা 27 May থেকে এটা ব্যবহার করে; নির্মাতা 31 May-তে প্রকাশ করে।",
          "Cl0p patch হওয়ার আগে পৃথিবী জুড়ে server থেকে file copy করে। Emsisoft-এর গণনা অনুযায়ী, প্রায় 2,770টা সংস্থা আর 96 million মানুষের data নেওয়া হয়। এই module-এর পরের একটা lesson দেখে আগে fix করা যায় না এমন bug কীভাবে ব্যবহার হয়।",
        ],
      },
      {
        short: "Safe default",
        title: "নিরাপদ উপায়টাকে সহজ উপায় করো",
        body: [
          "বেশির ভাগ modern framework default হিসেবে placeholder দিয়ে query বানায়, তাই একজন developer-কে text চিটাতে ইচ্ছে করে বাইরে যেতে হয়। Code scanner string থেকে বানানো query flag করে, আর test প্রতিটা field-এ quote চিহ্ন চেষ্টা করতে পারে।",
          "একটা web application firewall ঢোকার পথে স্পষ্ট চেষ্টা আটকাতে পারে, কিন্তু শুধু backstop হিসেবে: এটা অনুমান করে attack কেমন দেখায়, অথচ parameter কারণ সরিয়ে দেয়।",
        ],
        changes: ["~ default হিসেবে placeholder; scanner; backstop হিসেবে firewall"],
      },
      {
        short: "Recap",
        title: "Recap",
        body: [
          "SQL injection ঘটে যখন একটা app মানুষ যা লেখে তা database command-এ চিটায়, তাই একটা quote চিহ্ন data শেষ করে বাকিটাকে code-এ পরিণত করতে পারে। এটা Heartland, TalkTalk আর MOVEit খুলেছে। Parameterised query code আর data আলাদা পাঠিয়ে এটা শেষ করে; least privilege মিস হওয়া একটা query যা পৌঁছাতে পারে তা সীমিত করে।",
          "Scorecard: কোনো guessing, math বা মানুষ ঠকানো লাগে না, তাই brute force, quantum computer আর মানুষের এর সঙ্গে কিছুই নেই। Text চিটিয়ে বানানো একটা query-ই এটাকে ভাঙে।",
        ],
      },
    ],
  },
  "xss": {
    goals: [
      "একটা comment কীভাবে প্রতিটা পাঠকের browser-এ script হয়ে যেতে পারে",
      "পড়া হওয়ার মাধ্যমে ছড়ানো দুটো worm",
      "Escaping: অন্য মানুষের লেখাকে লেখা হিসেবে দেখা",
      "CSP আর Trusted Types, যখন একটা ফাঁক গলে যায়",
    ],
    steps: [
      {
        short: "একটা page",
        title: "অনেক লেখকওয়ালা একটা page",
        body: [
          "social.example Alice-কে এমন একটা page পাঠায় যা তার নিজের code প্লাস অন্য মানুষের লেখা post আর comment দিয়ে তৈরি। তার browser একটা site থেকে একটা page দেখে।",
          "ওই page-এ code যাই হোক তা site-এর পুরো কর্তৃত্ব নিয়ে চলে: এটা page পড়তে পারে, আর Alice হয়ে site-এ কাজ করতে পারে, কারণ browser বলতে পারে না কোন অংশ কে লিখেছে।",
        ],
      },
      {
        short: "লেখা হয়ে যায় script",
        title: "চলতে শুরু করা একটা comment",
        body: [
          "Site প্রতিটা comment ঠিক যেমন লেখা হয়েছিল page-এ চিটালে, একটা script tag-ওয়ালা comment লেখা থাকা বন্ধ করে দেয়। যে প্রতিটা browser এটা দেখায় তা এটা চালায়, যেন site নিজে লিখেছে।",
          "এটাই <b>cross-site scripting</b>, বা XSS: Mallory-র code, Alice-এর page-এ চলছে, Alice বিশ্বাস করা একটা site-এ।",
        ],
        changes: ["+ Mallory, একটা comment পোস্ট করছে"],
      },
      {
        short: "এটা কী করতে পারে",
        title: "Alice সেখানে যা করতে পারে সবকিছু",
        body: [
          "Page-এর একটা script Alice site-এ যা করতে পারে সবই করতে পারে: তার message পড়া, তার হয়ে পোস্ট করা, তার email address বদলানো, বা একটা ভুয়া login box আঁকা। এটা যা খুঁজে পায় তা Mallory-র কাছেও পাঠাতে পারে।",
          "HttpOnly session cookie-কে নাগালের বাইরে রাখে, যেমন শেষ module দেখিয়েছে। Script-এর সেটা লাগে না: এটা ইতিমধ্যে login করা page-এর ভেতরে আছে।",
        ],
        changes: ["~ script পড়ে আর পাঠায়"],
      },
      {
        short: "তিন ধরনের",
        title: "Stored, reflected, page-এর ভেতরে",
        body: [
          "<b>Stored</b> XSS site-এর database-এ বসে থাকে, একটা comment বা profile-এ, আর যে দেখে তার জন্য চলে। <b>Reflected</b> XSS একটা link-এ চড়ে: site address-এর অংশ page-এ copy করে, তাই Mallory যাকে click করতে রাজি করায় তার জন্য চলে।",
          "তৃতীয় একটা ধরন server-কে কখনো ছোঁয় না: page-এর নিজের JavaScript address বা একটা message থেকে লেখা নিয়ে page-এ লিখে দেয়।",
        ],
      },
      {
        short: "Samy",
        title: "Samy worm, 2005",
        body: [
          "4 October 2005-এ Samy Kamkar তার নিজের MySpace profile-এ একটা script বসায়। যে দেখত সে তাকে friend হিসেবে যোগ করত, তার profile-এ “but most of all, samy is my hero” যোগ করত, আর script-টাও সেখানে copy করত।",
          "প্রতিটা সংক্রমিত profile তার visitor-দের সংক্রমিত করে। 20 ঘণ্টার কম সময়ে এক million-এর বেশি ব্যবহারকারী আক্রান্ত হয়। পরে সে দোষ স্বীকার করে আর তিন বছরের probation আর 90 দিন community service পায়।",
        ],
        changes: ["~ script নিজেকে copy করে"],
      },
      {
        short: "TweetDeck",
        title: "TweetDeck, 2014",
        body: [
          "নয় বছর পর আবার ঘটল। 11 June 2014-এ একটা script-ওয়ালা tweet TweetDeck-এর ভেতরে চলল, Twitter পড়ার একটা app, screen-এ আসার সঙ্গে সঙ্গে, আর পাঠকের account থেকে নিজেকে retweet করল।",
          "এটা 80,000-এর বেশি বার retweet হয়, আর TweetDeck ঠিক করতে অল্প সময়ের জন্য offline নেওয়া হয়। আবার, escaping ছাড়া দেখানো একটা field-ই যথেষ্ট ছিল।",
        ],
      },
      {
        short: "Escaping",
        title: "তাদের লেখাকে লেখা হিসেবে দেখো",
        body: [
          "Fix হলো অন্য মানুষের লেখাকে লেখা হিসেবে দেখা। একটা comment page-এ বসানোর আগে, site প্রতিটা &lt;-কে &amp;lt;-এ পরিণত করে, যাতে browser tag শুরু করার বদলে একটা bracket আঁকে। এটাকেই <b>escaping</b> বলে।",
          "সঠিক escaping নির্ভর করে লেখা কোথায় গিয়ে পড়ে তার উপর (tag-এর মধ্যে, attribute-এর ভেতরে, link-এ বা script-এ), তাই প্রতিটা জায়গার জন্য automatically escape করে এমন template system যত্নের চেয়ে বেশি গুরুত্বপূর্ণ।",
        ],
        changes: ["~ page-এ ঢোকার আগে comment গুলো escaped"],
      },
      {
        short: "British Airways",
        title: "সম্পাদিত একটা script: British Airways, 2018",
        body: [
          "2018 সালে attacker-রা অন্য পথে একই জায়গায় পৌঁছায়। British Airways-এর network-এর ভেতরে ইতিমধ্যে থাকা অবস্থায়, তারা BA-এর booking page গুলো load করা JavaScript library-এর নিজের copy সম্পাদনা করে। Site-এর নিজের script-ই attack হলে comment escaping সাহায্য করতে পারে না।",
          "21 August থেকে 5 September 2018 পর্যন্ত বদলানো script payment form-এ লেখা card details BAways.com-এ পাঠায়, একটা দেখতে-একই domain। প্রায় 429,612 গ্রাহক আর staff প্রভাবিত হয়; October 2020-এ ICO BA-কে £20 million জরিমানা করে।",
        ],
        changes: ["~ site-এর নিজের script, সম্পাদিত"],
      },
      {
        short: "CSP",
        title: "অনুমোদিত script-এর একটা তালিকা",
        body: [
          "Escaping bug ঠেকায়; একটা <b>Content Security Policy</b> একটা গলে গেলে ক্ষতি সীমিত করে। Site browser-কে বলে কোন script গুলো চলতে পারে, প্রায়ই প্রতিটা আসল script-কে একটা একবারের random মান, একটা nonce দিয়ে, যা প্রতিটা page load-এ বদলায়।",
          "একটা ঢোকানো script-এর কোনো nonce নেই, তাই browser তা চালাতে অস্বীকার করে। একটা policy page কোথায় data পাঠাতে পারে তাও তালিকাভুক্ত করতে পারে, একটা skimmer-কে তার server থেকে কেটে দেয়। W3C CSP 1.0 November 2012-এ candidate standard হিসেবে প্রকাশ করে।",
        ],
        changes: ["~ CSP: শুধু আজকের nonce-ওয়ালা script"],
      },
      {
        short: "Trusted Types",
        title: "Page-এর ঝুঁকিপূর্ণ দরজা বন্ধ করো",
        body: [
          "অনেক XSS bug page-এর নিজের JavaScript-এ থাকে, যেখানে code একটা string সরাসরি page-এ HTML হিসেবে লিখে দেয়। <b>Trusted Types</b> সেই ঝুঁকিপূর্ণ call গুলোকে plain string প্রত্যাখ্যান করতে আর শুধু site বেছে নেওয়া পরিষ্কারকরণ function-এর মধ্য দিয়ে যাওয়া মান মেনে নিতে বাধ্য করে।",
          "Chrome আর Edge 2020-এ এটা পাঠায়, Safari September 2025-এ আর Firefox February 2026-এ, তাই প্রতিটা বড় browser engine এখন এটা সমর্থন করে।",
        ],
        changes: ["~ Trusted Types: page-এ কোনো raw string নয়"],
      },
      {
        short: "স্তর",
        title: "কয়েকটা স্তর, কারণ একটা গলে যায়",
        body: [
          "কোনো একটা স্তর সবকিছু ধরে না: escaping comment থামায়, সম্পাদিত library নয়; CSP nonce ছাড়া script থামায়, site নিজে load করে এমন script নয়। অন্য server থেকে library load করে এমন page file-এর hash-ও বহন করতে পারে, যাতে browser বদলানো copy অস্বীকার করে (Subresource Integrity)।",
          "HttpOnly cookie-এর সঙ্গে মিলে, প্রতিটা স্তর অন্য গুলোর একটা ফাঁক ঢাকে।",
        ],
        changes: ["~ escaping, CSP, Trusted Types, hash, HttpOnly"],
      },
      {
        short: "Recap",
        title: "Recap",
        body: [
          "XSS ঘটে যখন একটা site অন্য কারো লেখা তার page-এ code হিসেবে বসায়, তাই তার script প্রতিটা পাঠকের browser-এ site-এর কর্তৃত্ব নিয়ে চলে। এটা Samy worm আর TweetDeck retweet ছড়িয়েছে; একটা সম্পাদিত library British Airways-এ একই কাজ করেছে। Default হিসেবে escaping এটা ঠেকায়; কিছু গলে গেলে CSP, Trusted Types আর file hash এটা ধরে রাখে।",
          "Scorecard: কোনো guessing বা math জড়িত নয়, তাই brute force আর quantum computer-এর এর সঙ্গে কিছুই নেই। একটা unescaped field এটাকে ভাঙে, আর reflected XSS-এর জন্য একটা মানুষের click লাগে।",
        ],
      },
    ],
  },
  "memory-bugs": {
    goals: [
      "Buffer overflow কী, আর কীভাবে তা control হয়ে ওঠে",
      "Heartbleed কীভাবে server-এর memory 64 KB করে পড়ত",
      "গুরুতর bug-এর প্রায় 70% কেন memory bug",
      "Memory-safe language কীভাবে কারণ সরায়",
    ],
    steps: [
      {
        short: "এক লম্বা সারি",
        title: "Memory হলো এক লম্বা সারি",
        body: [
          "একটা program তার data memory-তে রাখে: নম্বরযুক্ত byte-এর এক লম্বা সারি। একটা <b>buffer</b> হলো সেই byte গুলোর একটা ধারাবাহিক অংশ যা একটা জিনিসের জন্য আলাদা রাখা, ধরুন নামের জন্য 8 byte।",
          "ঠিক পাশে বসে আছে অন্য কিছু: অন্য ব্যবহারকারীর data, একটা secret key, বা program এরপর কোথায় যাবে তার একটা নোট। Memory নিজে কোনো চিহ্ন দেয় না কোথায় একটা শেষ আর পরেরটা শুরু।",
        ],
      },
      {
        short: "শেষের পরে",
        title: "শেষের পরে লেখা",
        body: [
          "C আর C++-এ, 8-byte buffer-এ 12 byte copy করা অনুমোদিত: programmer যাচাই না লিখলে কেউ দৈর্ঘ্য যাচাই করে না। শেষ 4 byte গিয়ে পড়ে যা এরপর এসেছিল তার উপর, এখানে key-র অর্ধেকের উপর।",
          "এটাই একটা <b>buffer overflow</b>। Program এমন data নিয়ে চলতে থাকে যা সে কখনো লেখেনি, আর যে সেই 12 byte বেছে নিয়েছিল সেই বেছে নিয়েছে এখন সেখানে কী আছে।",
        ],
        changes: ["+ Mallory, লম্বা নাম পাঠাচ্ছে"],
      },
      {
        short: "Morris worm",
        title: "Morris worm, 1988",
        body: [
          "2 November 1988-এ internet জুড়ে ছড়ানো প্রথম program গুলোর একটা ঠিক এটাই ব্যবহার করে। Morris worm fingerd-এ একটা অতিলম্বা request পাঠায়, একটা service যা বলত কে logged in আছে, আর দৈর্ঘ্য যাচাই ছাড়া ভরা একটা buffer overflow করে।",
          "অন্য trick (sendmail-এ রেখে দেওয়া debug mode, বিশ্বস্ত login, guess করা password) সহ এটি তখন online থাকা প্রায় 60,000 computer-এর প্রায় 6,000-এ পৌঁছায়, FBI-এর অনুমান অনুযায়ী। Robert Morris 1986 সালের US computer misuse আইনে দোষী সাব্যস্ত হওয়া প্রথম মানুষ হন: তিন বছরের probation, 400 ঘণ্টা community service আর প্রায় $10,050 জরিমানা।",
        ],
      },
      {
        short: "Control",
        title: "Bug থেকে control-এ",
        body: [
          "একটা key ওভাররাইট করা খারাপ; এরপর কোথায় যেতে হবে তার নোট ওভাররাইট করা আরও খারাপ। একটা function শেষ হলে, program একটা <b>return address</b>-এ লাফ দেয় যা ওই function-এর buffer-এর কাছে memory-তে রাখা থাকে।",
          "এটাকে বদলে ফেলা একটা overflow program-কে পাঠায় যেখানে attacker বেছে নিয়েছিল, প্রায়ই একই request-এ পাঠানো byte গুলোতে। এভাবেই একটা অনুপস্থিত দৈর্ঘ্য যাচাই অন্য কারো code চালানো হয়ে ওঠে।",
        ],
        changes: ["~ return address, বদলে দেওয়া"],
      },
      {
        short: "Heartbeat",
        title: "একটা heartbeat",
        body: [
          "TLS, HTTPS-এর পেছনের encryption-এর একটা <b>heartbeat</b> আছে: এক পক্ষ কয়েক byte পাঠায় আর বলে সেগুলো কত লম্বা, আর অন্যটা একই byte ফেরত পাঠায়, দেখাতে connection এখনো জীবিত।",
          "OpenSSL-এ, বেশির ভাগ HTTPS server ব্যবহৃত code-এ, উত্তর তৈরি হতো request <i>দাবি</i> করত ততগুলো byte copy করে।",
        ],
      },
      {
        short: "Heartbleed",
        title: "শেষের পরে পড়া",
        body: [
          "Mallory BIRD পাঠায় কিন্তু দাবি করে এটা 64 KB লম্বা। OpenSSL দাবির সঙ্গে যা এসেছে তা কখনো তুলনা করেনি, তাই এটা BIRD-এর 4 byte copy করে, তারপর memory-তে এরপর যা এসেছে, 64 KB পর্যন্ত, আর সব ফেরত পাঠায়।",
          "সে আবার আবার জিজ্ঞেস করতে পারে, প্রতিবার আলাদা একটা টুকরো পেয়ে: password, session cookie, আর মাঝে মাঝে server-এর private key। এটা server log-এ কিছুই অস্বাভাবিক রেখে যায়নি। এটাই ছিল <b>Heartbleed</b>।",
        ],
        changes: ["~ 64 KB দাবি করা 4-byte heartbeat"],
      },
      {
        short: "2014",
        title: "Heartbleed, April 2014",
        body: [
          "Heartbleed 7 April 2014-এ public করা হয়, Google-এর Neel Mehta আর security firm Codenomicon স্বাধীনভাবে খুঁজে পায়। এটা OpenSSL 1.0.1 থেকে 1.0.1f-এ ছিল আর 1.0.1g-তে ঠিক করা হয়। Netcraft খুঁজে পায় heartbeat বিশ্বাসযোগ্য HTTPS site গুলোর 17.5%-এ চালু ছিল, প্রায় অর্ধ million: কতগুলো ফাঁস হয়েছিল তার একটা ঊর্ধ্বসীমা।",
          "কয়েক দিনের মধ্যে এটা ব্যবহৃত হয়। একটা জাতীয় কর সংস্থা বলেছিল প্রায় 900 করদাতার ID নম্বর এর মাধ্যমে নেওয়া হয়েছে, আর পুলিশ 15 April 2014-এ একজন 19 বছর বয়সীকে গ্রেপ্তার করে।",
        ],
      },
      {
        short: "Fix",
        title: "একটা যাচাই, আর অনেক পরিষ্কারকরণ",
        body: [
          "Fix ছিল একটা তুলনা: দাবি করা দৈর্ঘ্য যা এসেছে তার চেয়ে লম্বা হলে, request ফেলে দিন। Mallory-র heartbeat এখন কিছুই পায় না, আর একটা সৎ heartbeat এখনো তার 4 byte পায়।",
          "পরিষ্কারকরণ ছিল বড়। ফাঁস হয়েছিল এমন কোনো server-কে ধরে নিতে হয়েছিল তার private key ফাঁস হয়ে থাকতে পারে, তাই অনেকে তাদের certificate বদলায়, আর ব্যবহারকারীদের password বদলাতে বলা হয়।",
        ],
        changes: ["~ দাবি করা দৈর্ঘ্য আসল দৈর্ঘ্যের বিরুদ্ধে যাচাই"],
      },
      {
        short: "70%",
        title: "বেশির ভাগ গুরুতর bug memory bug",
        body: [
          "Heartbleed বিরল ধরনের bug ছিল না। February 2019-এ একজন Microsoft engineer জানান Microsoft প্রতি বছর যে vulnerability গুলো ঠিক করে তার প্রায় 70% memory-safety bug। May 2020-এ Google-এর Chromium team Chrome-এর গুরুতর security bug গুলোর মধ্যে একই অংশ, প্রায় 70%, খুঁজে পায়।",
          "দুটোই বেশির ভাগ C আর C++-এ লেখা, পৃথিবীর সবচেয়ে ভালো অর্থায়িত engineering team গুলোর কিছু দ্বারা। যত্নশীল programmer-রাও যাচাই মিস করে।",
        ],
      },
      {
        short: "Mitigation",
        title: "কঠিনতর, অসম্ভব নয়",
        body: [
          "Operating system গুলো defense যোগ করে যা overflow ব্যবহার করা কঠিন করে: address guess করা যায় না এমন random-এ সাজানো memory, code হিসেবে চলতে অস্বীকার করে এমন data-র memory, আর canary মান যা ব্যবহারের আগে ওভাররাইট করা return address প্রকাশ করে।",
          "প্রতিটা খরচ বাড়ায়, আর attacker একে অপরের পেছনে কয়েকটা bug শিকল করে তা পাশ কাটায়। সেগুলো exploit তৈরি ধীর আর ব্যয়বহুল করে; bug সরায় না।",
        ],
        changes: ["~ random layout, no-run data, canary"],
      },
      {
        short: "Memory-safe",
        title: "প্রতিবার যাচাই করা language",
        body: [
          "Rust, Go, Java, Python আর Swift-এর মতো language প্রতিটা access যাচাই করে: 4-byte buffer-এর 64,000তম byte পড়া একটা error যা থামে, leak নয়। Rust program খুব ধীর না করে এটা করে, তাই operating system আর ফোনেও C বদলাতে পারে।",
          "Android তার পুরনো code আবার লেখেনি; নতুন code memory-safe language-এ লিখেছে। Memory-safety bug 2019 সালে তার vulnerability গুলোর 76% থেকে 2024 সালে 24%-এ, আর 2025 সালে 20%-এর নিচে নেমেছে।",
        ],
        changes: ["~ নতুন code memory-safe language-এ"],
      },
      {
        short: "পরামর্শ",
        title: "সরকারও একই বলে",
        body: [
          "পরামর্শ এখন সরকারি হয়ে গেছে। US National Security Agency November 2022-এ memory-safe language-এর আহ্বান জানায়; CISA আর partner agency গুলো December 2023-এ software নির্মাতাদের কাছে memory-safety roadmap চায়; White House-এর cyber office February 2024-এ একই বলে।",
          "কেউ আশা করে না দুনিয়ার C code অদৃশ্য হয়ে যাবে। লক্ষ্য হলো নতুন code, বিশেষ করে অপরিচিতদের data পড়ে এমন code, এমন জায়গায় লেখা যেখানে একটা অনুপস্থিত যাচাই leak হতে পারে না।",
        ],
      },
      {
        short: "Recap",
        title: "Recap",
        body: [
          "Memory byte-এর একটা সারি, আর C প্রতিটা buffer-এর ভেতরে থাকার জন্য programmer-কে বিশ্বাস করে। শেষের পরে লেখা Morris worm-কে ঢুকতে দিয়েছে আর control হাতে দিতে পারে; শেষের পরে পড়া ছিল Heartbleed, প্রতি request-এ 64 KB পর্যন্ত secret। গুরুতর bug-এর প্রায় 70% এ রকমের। Mitigation খরচ বাড়ায়; memory-safe language নতুন code-এ কারণ সরায়।",
          "Scorecard: কোনো math ভাঙে না আর কাউকে ঠকানো লাগে না। একটা অনুপস্থিত দৈর্ঘ্য যাচাই এটাকে ভাঙে। AI tool গুলো এখন এই ধরনের bug-ও খুঁজতে শুরু করেছে, যা প্রথমে চালায় তাকেই সাহায্য করে।",
        ],
      },
    ],
  },
  "zero-days": {
    goals: [
      "Zero-day কী, আর কেন তা লক্ষ লক্ষে বিক্রি হয়",
      "কোনো tap ছাড়াই একটা ফোন কীভাবে দখল করা যায়",
      "FORCEDENTRY আসল spyware সম্পর্কে কী দেখিয়েছে",
      "সবার জন্য update, অল্প কয়েকজনের জন্য Lockdown Mode",
    ],
    steps: [
      {
        short: "Day zero",
        title: "যে bug কেউ ঠিক করেনি",
        body: [
          "একটা <b>zero-day</b> হলো এমন একটা bug যা software-এর নির্মাতা এখনো জানে না, তাই ঠিক করার জন্য এর zero দিন হয়েছে।",
          "যতক্ষণ এটা গোপন থাকে ততক্ষণ কোনো patch নেই। সেই software চলমান প্রতিটা ফোন ফাঁস, তার মালিক যত যত্নেই up to date রাখুক না কেন।",
        ],
      },
      {
        short: "Report বা রাখা",
        title: "Report করো, বা রেখে দাও",
        body: [
          "কেউ এমন একটা bug খুঁজে পায়: একজন গবেষক, একটা government lab, একটা criminal group। তারা সেটা নির্মাতাকে রিপোর্ট করতে পারে, যিনি ঠিক করেন আর প্রায়ই একটা পুরস্কার দেন, একটা <b>bug bounty</b>।",
          "বা তারা সেটা রেখে দিতে পারে, ব্যবহার করতে পারে, বা বেচে দিতে পারে। গোপন রাখা হলে, একটা bug হয়ে ওঠে code চলমান প্রতিটা device-এর একটা key, যতক্ষণ না নির্মাতা জানতে পারে।",
        ],
        changes: ["+ একজন broker যে bug কেনে আর বেচে"],
      },
      {
        short: "দাম",
        title: "বাড়ির মতো দামে bug",
        body: [
          "Broker-রা যা দেয় তা প্রকাশ করে। September 2019-এ Zerodium কোনো tap ছাড়া একটা Android ফোন দখল করা একটা chain-এর জন্য $2.5 million পর্যন্ত, আর iPhone-এ একইরকমের জন্য $2 million অফার করে।",
          "April 2024-এ Crowdfense এমন একটা iPhone chain-এর জন্য $5 থেকে 7 million অফার করে। Zerodium বলেছিল তার গ্রাহকরা মূলত government agency।",
        ],
        changes: ["+ Mallory, একজন buyer"],
      },
      {
        short: "Chain",
        title: "একটা bug খুব কমই যথেষ্ট",
        body: [
          "ফোন স্তরে স্তরে তৈরি, তাই একটা bug খুব কমই কাজটা করে। একটা পুরো chain হয়তো message পড়ে এমন app-এর ভেতরে code চালাতে একটা bug ব্যবহার করে, ওই app-এর sandbox থেকে বের হতে দ্বিতীয়, আর operating system-এর core দখল করতে তৃতীয়।",
          "প্রতিটা কড়ি তার নিজের একটা zero-day, আর যেকোনো একটা ঠিক করা chain ভেঙে দেয়। তাই একটা কাজ করা chain-এর দাম লক্ষ, আর তাই সেটা যত্নে ব্যবহার হয়।",
        ],
      },
      {
        short: "Zero-click",
        title: "কোনো tap লাগে না",
        body: [
          "সবচেয়ে মূল্যবান chain গুলোর কোনো tap-ই লাগে না। একটা ফোন যা আসে তাতে কিছু কাজ করে: preview দেখাতে একটা নতুন message পড়ে, আর thumbnail দেখাতে একটা লাগানো image decode করে।",
          "সেই code-এর একটা bug শুধু একটা message পাঠিয়েই পৌঁছানো যায়। Alice কিছুই খোলে না, আর কিছু ঘটেছে এমন কোনো চিহ্ন হয়তো কখনো দেখতেও পায় না।",
        ],
        changes: ["~ booby-trapped file-ওয়ালা একটা message"],
      },
      {
        short: "FORCEDENTRY",
        title: "FORCEDENTRY, 2021",
        body: [
          "September 2021-এ গবেষণা group Citizen Lab একজন activist-এর iPhone পরীক্ষা করে একটা zero-click exploit খুঁজে পায়, যা সে NSO Group-এর বলে, Pegasus spyware-এর নির্মাতা। একটা GIF সেজে থাকা file iMessage দিয়ে আসে আর কোনো tap ছাড়াই প্রসেস হয়।",
          "Citizen Lab এটা Apple-কে রিপোর্ট করে, যা iOS 14.8-এ 13 September ঠিক করে, যেদিন রিপোর্ট বের হয়েছিল।",
        ],
      },
      {
        short: "ভেতরে",
        title: "একটা ছবির ভেতরে একটা computer",
        body: [
          "Google-এর Project Zero December 2021-এ exploit-টা ভেঙে পরীক্ষা করে আর একে “আমরা কখনো দেখা সবচেয়ে প্রযুক্তিগতভাবে অত্যাধুনিক exploit গুলোর একটা” বলে।",
          "এটা একটা পুরনো image-compression format, JBIG2-এর code-এ একটা overflow ব্যবহার করে format-এর সরল কাজগুলোকে একটা ছোট computer-এ পরিণত করে শিকল বাঁধে, তারপর সেটা দিয়ে বাকি attack চালায়। সবকিছুই ফোন যা ভাবত একটা ছবির ভেতরে।",
        ],
      },
      {
        short: "কতগুলো",
        title: "ব্যবহারে ধরা পড়া zero-day",
        body: [
          "Google-এর threat intelligence group আসল attack-এ ব্যবহৃত হতে দেখা zero-day গুলো প্রতি বছর গোনে: 2023 সালে প্রায় 100, 2024 সালে 78 আর 2025 সালে 90।",
          "সেগুলো শুধু যেগুলো ধরা পড়েছিল। প্রতিটাই পাওয়া গেছে কারণ কেউ একটা device বা network-এ অস্বাভাবিক কিছু লক্ষ্য করেছিল, যেমন Citizen Lab করেছে।",
        ],
      },
      {
        short: "দ্রুত patch",
        title: "তাড়াতাড়ি update করো",
        body: [
          "নির্মাতা জানলে, race বদলে যায়। একটা patch আসে, attacker পুরনো code-এর সঙ্গে তুলনা করে bug খুঁজে বের করে, আর যেসব ফোন update করেনি সেগুলোর এখন একটা জানা ছিদ্র, একটা <b>n-day</b>।",
          "zero-day-এর চেয়ে জানা bug ব্যবহার করা অনেক সস্তা, তাই প্রায় সবার জন্য সেরা defense সরল: automatic update চালু করুন আর বলা হলে restart করুন।",
        ],
        changes: ["~ patch, install করা"],
      },
      {
        short: "Lockdown",
        title: "Lockdown Mode: কম দরজা",
        body: [
          "Apple July 2022-এ Lockdown Mode ঘোষণা করে আর September-এ iOS 16-এ পাঠায়। এটা অপরিচিতদের জটিল content সামলায় এমন জিনিস বন্ধ করে দেয়: নির্দিষ্ট image, video আর audio ছাড়া বেশির ভাগ message attachment; link preview; কিছু web feature; শেষ 30 দিনে ডাকেননি এমন মানুষের FaceTime call; আর যাদের কখনো আমন্ত্রণ জানাননি এমন মানুষের আমন্ত্রণ।",
          "September 2023-এ Citizen Lab আরেকটা NSO zero-click chain, BLASTPASS খুঁজে পায়। Apple Citizen Lab-কে নিশ্চিত করে যে Lockdown Mode এই attack আটকায়, আর iOS 16.6.1-এ patch করে।",
        ],
        changes: ["~ Lockdown Mode চালু"],
      },
      {
        short: "কার জন্য",
        title: "শক্তিশালী, আর অসুবিধাজনক",
        body: [
          "Lockdown Mode ফোনটাকে কম সুবিধাজনক করে, আর Apple এটাকে তাদের জন্য বর্ণনা করে যারা ব্যক্তিগতভাবে লক্ষ্য হতে পারে তারা কারা বা কী করেন তার কারণে: সাংবাদিক, activist, official।",
          "লক্ষ টাকার একটা chain অল্প লক্ষ্যে খরচ হয়, কারণ প্রতিটা ব্যবহারে ধরা পড়ে ঠিক হওয়ার ঝুঁকি থাকে। বাকি সবার জন্য, automatic update অনেক বেশি করে।",
        ],
      },
      {
        short: "Recap",
        title: "Recap",
        body: [
          "একটা zero-day হলো এমন একটা bug যা নির্মাতা জানে না, তাই কোনো patch নেই। কাজ করা chain গুলো লক্ষে বিক্রি হয়, আর সেরা গুলোর কোনো tap লাগে না, যেমন FORCEDENTRY আর BLASTPASS দেখিয়েছে। একটা bug পাওয়া গেলে আর ঠিক হলে, update করা সেটা বন্ধ করে; Lockdown Mode এমন chain গুলো ব্যবহার করা দরজা বন্ধ করে।",
          "Scorecard: কোনো math ভাঙে না আর, zero-click সহ, কাউকে ঠকানো লাগে না। অজানা bug এটাকে ভাঙে, আর bug-খোঁজা tool, AI সহ, প্রথমে চালায় তাকেই সাহায্য করে।",
        ],
      },
    ],
  },
  "supply-chain": {
    goals: [
      "একটা supplier-কে attack করা কেন তার সব গ্রাহকের কাছে পৌঁছায়",
      "SolarWinds-এ বৈধ signature কেন সাহায্য করেনি",
      "Log4Shell আর xz backdoor: ভাগ করা library-র ঝুঁকি",
      "Reproducible build, provenance আর SBOM",
    ],
    steps: [
      {
        short: "Update-এ বিশ্বাস",
        title: "Software তৈরি হয়েই আসে",
        body: [
          "একটা software কোম্পানি নিজের code লেখে, open-source library টেনে আনে, সবকিছু একটা <b>build server</b>-এ compile করে, আর ফলাফল sign করে। তার গ্রাহকদের computer signature যাচাই করে update automatic install করে।",
          "প্রতিটা ধাপ আগেরটাকে বিশ্বাস করে। গ্রাহকদের সঠিকভাবে বলা হয়, up to date থাকুন।",
        ],
      },
      {
        short: "একটা supplier",
        title: "একবার ঢুকো, সবাইকে পৌঁছাও",
        body: [
          "একটা bank-এ ঢোকা একটা bank-এর জন্য কঠিন কাজ। হাজার হাজার সংস্থা যেখান থেকে update পায় এমন একটা supplier-এ ঢোকা একসঙ্গে সবাইকে পৌঁছায়, বিশ্বাস করা একটা channel দিয়ে।",
          "এটাই একটা <b>supply-chain attack</b>: upstream কিছুতে বিষ মেশাও আর স্বাভাবিক update গুলোকে তা নিচে বহন করতে দাও।",
        ],
        changes: ["+ Mallory, build server-এর ভেতরে"],
      },
      {
        short: "SolarWinds",
        title: "SolarWinds, 2020",
        body: [
          "SolarWinds Orion বানায়, বড় কোম্পানি আর সরকার তাদের network পরিচালনায় ব্যবহৃত software। March থেকে June 2020 পর্যন্ত Orion update গুলো build চলাকালীন যোগ করা একটা backdoor সহ তার build system থেকে বের হয়, তারপর SolarWinds-এর স্বাভাবিক sign করা।",
          "18,000-এর কম গ্রাহক একটা install করে। কেউ টের পায়নি যতক্ষণ না security firm FireEye, নিজের একটা ঢুকে পড়া তদন্ত করে, তা খুঁজে বের করে আর 13 December 2020-এ প্রকাশ করে।",
        ],
      },
      {
        short: "শান্ত, বেছে বেছে",
        title: "নীরব, আর বাছাই করা",
        body: [
          "সেই গ্রাহকদের বেশির ভাগকে আবার ছোঁয়া হয়নি: backdoor অপেক্ষা করেছিল, আর attacker বেছে নিত কাকে ব্যবহার করবে। White House-এর February 2021 অনুযায়ী, প্রায় নয়টা US federal agency আর প্রায় 100টা কোম্পানি compromised হয়।",
          "15 April 2021-এ US সরকার operation-টাকে Russia-র foreign intelligence service, SVR-এর বলে দাবি করে।",
        ],
      },
      {
        short: "Signed ≠ নিরাপদ",
        title: "একটা signature backdoor-এর জন্য সাক্ষ্য দেয়",
        body: [
          "সেই update গুলোর প্রতিটাই সঠিকভাবে signed ছিল, তাই প্রতিটা যাচাই পাশ করে। একটা signature প্রমাণ করে কে একটা file পাঠিয়েছে আর পরে তা বদলানো হয়নি। Sign করার আগে ভেতরে কী গেছে কিছুই বলে না।",
          "Build নিজেই বিষাক্ত হলে, signature বিশ্বস্তভাবে backdoor-এর জন্য সাক্ষ্য দেয়। Build রক্ষা করা, আর তা কী করেছে প্রমাণ করা, আলাদা সমস্যা।",
        ],
      },
      {
        short: "Library",
        title: "একটা app-এর বেশির ভাগ অন্য মানুষের code",
        body: [
          "একটা application-এর বেশির ভাগ লেখে না যে কোম্পানি তা পাঠায়। এটা open-source library টেনে আনে, যেগুলো আরও টেনে আনে, প্রায়ই মুষ্টিমেয় স্বেচ্ছাসেবক দ্বারা পরিচালিত।",
          "সেই ভাগাভাগিই software তৈরি সস্তা করে। এর মানেও হলো একটা ছোট library-তে একটা bug, বা একটা backdoor, তা-ভিত্তিক প্রতিটা product-এ ঢুকে যায়।",
        ],
      },
      {
        short: "Log4Shell",
        title: "Log4Shell, December 2021",
        body: [
          "Log4j হলো log message লেখার একটা Java library, বিশাল সংখ্যক product-এ ব্যবহৃত। 9 December 2021-এ দুনিয়া জানল নির্দিষ্ট এক ধরনের লেখা log করা তা-নাম দেওয়া একটা server থেকে code lookup আর load করে ফেলতে পারে। যে কেউ log-এ শব্দ ঢোকাতে পারে, একটা chat message বা username, সে machine দখল করতে পারে।",
          "এটাকে 10.0 রেট করা হয়, সর্বোচ্চ। CISA-এর প্রধান Jen Easterly একে বলেছিলেন “আমার পুরো ক্যারিয়ারে দেখা সবচেয়ে গুরুতরগুলোর একটা, যদি না সবচেয়ে গুরুতর”। প্রথম fix, 2.15.0, 10 December আসে আর অসম্পূর্ণ ছিল; 2.16.0 আর 2.17.0 এক সপ্তাহের মধ্যে অনুসরণ করে।",
        ],
        changes: ["~ library-তে একটা ছিদ্র"],
      },
      {
        short: "কোথায় আছে?",
        title: "ভেতরে কী আছে জানা",
        body: [
          "Log4Shell-এর সবচেয়ে কঠিন অংশ ছিল সেটা খুঁজে বের করা। Log4j product-এর ভেতরে অন্য library-র ভেতরে বসে ছিল, আর অনেক সংস্থা সরলভাবে জানত না তারা কোথায় এটা চালাচ্ছে।",
          "একটা <b>software bill of materials</b> (SBOM) একটা product-এর প্রতিটা component তালিকাভুক্ত করে, তাই প্রশ্নটা হয়ে ওঠে একটা খোঁজ। একটা 2021 সালের US executive order SBOM গুলোকে government software কেনায় ঠেলে দেয়, যদিও সেগুলো বাধ্যতামূলক করতে থামে।",
        ],
        changes: ["~ প্রতিটা product-এর জন্য একটা SBOM"],
      },
      {
        short: "xz",
        title: "xz backdoor, 2024",
        body: [
          "xz প্রায় প্রতিটা Linux system-এ একটা compression library। Jia Tan নামে নিজেকে পরিচয় দেওয়া কেউ late 2021-এ এতে patch পাঠাতে শুরু করে, maintainer-এর বিশ্বাস অর্জনে দুই বছরের বেশি খরচ করে, আর release প্রকাশের অধিকার পায়।",
          "সংস্করণ 5.6.0 (24 February 2024) আর 5.6.1 (9 March 2024) একটা backdoor বহন করে, test file আর build script-এ লুকানো, SSH service-এর লক্ষ্যে যা administrator-দের remotely login করতে দেয়।",
        ],
        changes: ["~ বিশ্বাসযোগ্য একজন contributor, rogue হয়ে গেছে"],
      },
      {
        short: "আধা সেকেন্ড",
        title: "আধা সেকেন্ডে ধরা",
        body: [
          "Microsoft-এর একজন engineer Andres Freund লক্ষ্য করেন তার test machine-এ SSH login গুলো খুব বেশি CPU ব্যবহার করছিল আর 0.3-এর বদলে প্রায় 0.8 সেকেন্ড নিচ্ছিল, আর একটা memory checker error রিপোর্ট করছিল।",
          "সে খুঁড়ে দেখে, backdoor খুঁজে পায়, আর 29 March 2024-এ তার findings পোস্ট করে, বেশির ভাগ stable Linux release-এ পৌঁছানোর আগেই। একজন কৌতূহলী engineer আর 500 millisecond এটাকে থামায়।",
        ],
        changes: ["~ পাওয়া গেছে আর সরানো হয়েছে"],
      },
      {
        short: "3CX",
        title: "এক supply chain থেকে আরেকটায়",
        body: [
          "March 2023-এ 3CX desktop phone app তার গ্রাহকদের malware পাঠাচ্ছে বলে পাওয়া যায়। Mandiant কীভাবে তা খুঁজে বের করে: একজন 3CX employee একটা trading app, X_TRADER install করেছিলেন, যা নিজে আগের একটা supply-chain attack-এ বিষাক্ত হয়েছিল।",
          "ওই একটা computer থেকে attacker-রা 3CX-এর build environment-এ পৌঁছায়। Mandiant একে এক supply-chain attack থেকে আরেকটায় নিয়ে যাওয়ার প্রথম জানা ঘটনা বলে, আর একে North Korea-যুক্ত একটা group-এর সঙ্গে যুক্ত করে।",
        ],
      },
      {
        short: "প্রমাণ",
        title: "কীভাবে তৈরি হয়েছিল প্রমাণ করো",
        body: [
          "<b>Reproducible build</b> যে কাউকে প্রকাশিত source থেকে আবার তৈরি করে ঠিক একই byte পেতে দেয়, তাই একটা বিষাক্ত build server আলাদা হয়ে ওঠে। March 2021-এ চালু Sigstore, আর npm-এর build provenance (April 2023) কোন source আর কোন build প্রতিটা package তৈরি করেছে তার একটা signed record, public log-এ, প্রকাশ করে।",
          "SBOM বলে ভেতরে কী আছে। এগুলোর কোনোই বিশ্বাসযোগ্য maintainer rogue হয়ে যাওয়া থামায় না; বদলগুলো review করা, আর মূল library গুলো বাঁচিয়ে রাখা স্বেচ্ছাসেবকদের অর্থায়ন, সেখানে defense।",
        ],
        changes: ["~ reproducible build, provenance, SBOM"],
      },
      {
        short: "Recap",
        title: "Recap",
        body: [
          "একটা supply-chain attack upstream কিছুতে বিষ মেশায়, একটা build server, একটা library বা একজন contributor, আর স্বাভাবিক, signed update গুলোকে তা সবাইকে বহন করতে দেয়। SolarWinds একটা build বিষাক্ত করে; Log4Shell ছিল সবাই ব্যবহার করা একটা library-র একটা ছিদ্র; xz ছিল বিশ্বাসযোগ্য একজন contributor-এর একটা backdoor, আধা সেকেন্ডে ধরা; 3CX ছিল একটা supply chain আরেকটাকে খাওয়ানো। Reproducible build, provenance আর SBOM ভেতরে কী গেছে তা যাচাইযোগ্য করে।",
          "Scorecard: কোনো math ভাঙে না। একটা ভাগ করা library-র একটা bug এটাকে ভাঙে, আর ভুল মানুষের উপর বিশ্বাসও তাই।",
        ],
      },
    ],
  },
};
