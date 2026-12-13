/*
 * Hand-fixed Bengali copy for System Design lessons.
 *
 * `src/sd/bn.js` (SD_BN.lessons / SD_BN.text / SD_BN.ui) is machine-translated
 * and contains many broken sentences and meaningless headings. Lessons and
 * dictionary entries listed here replace the machine output in `view.js`.
 * Style: natural Bengali prose, engineering terms kept in English (matching
 * `easy-bn.js`), scene/diagram labels stay English.
 */
export const SD_BN_FIXED_LESSONS = {
  "request-lifecycle": {
    goals: [
      "DNS কী করে, আর উত্তর কেন cache করা হয়",
      "একটি connection খুলতে কতগুলো round trip লাগে",
      "পুরো পথটা: browser → server → database → ফিরে আসা",
      "page load-এর সময় আসলে কোথায় যায়",
      "দুটো বাস্তব কেস: একটি slow query আর দূরে থাকা একজন user",
    ],
    steps: [
      {
        short: "Enter চাপুন",
        title: "User-রা বলছেন, দোকানটা ধীর লাগছে",
        body: [
          "কোনো কিছু দ্রুত করার আগে জানতে হবে সময় কোথায় যাচ্ছে। তাই একটি page load পুরোটা ধরে ধরে দেখা যাক।",
          "আপনি <code>shop.example</code> টাইপ করে Enter চাপলেন। সেকেন্ডের ছয় ভাগের এক ভাগ সময় পর page-টা হাজির হয়। এর মাঝখানে ঘটে অনেক কিছু।",
        ],
        callout: "প্রতিটি web request আসলে machine-গুলোর মধ্যে একটা কথোপকথন। প্রতিটি ধাপে সময় খরচ হয়, আর সেই খরচগুলো যোগ হয়ে যায়।",
      },
      {
        short: "ঠিকানা খুঁজুন",
        title: "ঠিকানা খুঁজুন (DNS)",
        body: [
          "Network নাম দিয়ে route করে না, সংখ্যার IP address দিয়ে route করে। তাই browser প্রথমে একজন <span class=\"term\">DNS</span> resolver-কে জিজ্ঞেস করে: <em>shop.example কোথায় আছে?</em>",
          "উত্তর — <code>203.0.113.7</code> — প্রায় 20 ms-এ ফিরে আসে।",
        ],
        callout: "উত্তরগুলো time-to-live (TTL) অনুযায়ী cache করা হয়। পরের কয়েক মিনিটে বারবার visit করলে এই ধাপটা পুরোপুরি এড়িয়ে যাওয়া যায়।",
        changes: ["+ DNS resolver", "+ Lookup: 20 ms"],
      },
      {
        short: "Connect করুন",
        title: "একটি connection খুলুন",
        body: [
          "এবার browser <code>203.0.113.7</code>-এর সঙ্গে একটি connection খোলে। একটি TCP handshake কথা বলতে রাজি করে; একটি TLS handshake encryption-এর ব্যবস্থা করে। প্রতিটার জন্যই লাগে একটি <span class=\"term\">round trip</span> — যাওয়া আর ফিরে আসা।",
          "এখানে একটি round trip নেয় 30 ms, তাই page-এর একটা byte-ও চাওয়ার আগেই connect করতে খরচ হয় 60 ms।",
        ],
        callout: "Round-trip time (RTT) নির্ধারণ করে দূরত্ব আর network — server কত দ্রুত, সেটা নয়।",
        changes: ["+ Web server", "~ DNS-এর উত্তর cache করা", "+ Handshake: 2টি round trip = 60 ms"],
      },
      {
        short: "Request পাঠান",
        title: "Request পাঠান",
        body: [
          "খোলা connection-এর ওপর দিয়ে browser <code>GET /products</code> পাঠায়। Server সেটা parse করে, session যাচাই করে আর আপনার code চালায়।",
          "এতে আরও একটি round trip লাগে, প্লাস server-এর কাজে প্রায় 10 ms।",
        ],
        changes: ["+ Request: 1টি round trip + 10 ms server সময়"],
      },
      {
        short: "Data আনুন",
        title: "Server database-কে জিজ্ঞেস করে",
        body: [
          "Product গুলো web server-এ থাকে না — সেগুলো থাকে একটি <span class=\"term\">database</span>-এ। Server একটি query পাঠায় আর row গুলো ফিরে আসা পর্যন্ত অপেক্ষা করে।",
          "দেখুন request কীভাবে ভেতরে ঢুকে যায় আর response কীভাবে পুরো পথ ফিরে আসে।",
        ],
        callout: "Server stateless রাখা আর data database-এ রাখা — এটাই পরে আমাদের অনেকগুলো server চালাতে দেয়। (দেখুন Scaling module.)",
        changes: ["+ Database", "+ Query: 15 ms"],
      },
      {
        short: "Response",
        title: "Response বাড়ি ফিরে আসে",
        body: [
          "Server row গুলোকে HTML-এ বদলে ফেরত পাঠায়; সেটা download হতে আরও 20 ms লাগে। Browser page-টা render করে — Enter চাপার <b>155 ms</b> পর।",
          "তারপর সেটা page-এর ভেতরে image আর stylesheet দেখতে পেয়ে আরও request পাঠায়। খোলা connection আবার ব্যবহার করলে handshake-গুলো বেঁচে যায়।",
        ],
        changes: ["+ Download: 20 ms", "~ Enter চাপার 155 ms পর page তৈরি"],
      },
      {
        short: "আরও file",
        title: "একটি page, আরও চল্লিশটি request",
        body: [
          "HTML শুধু শুরু। সেটা reference করে image, stylesheet, script আর font — প্রায় <b>আরও 40টি file</b> — আর browser সেগুলো সব আনে।",
          "পুরনো HTTP/1.1-এ প্রতিটি connection একসঙ্গে একটি করে request বহন করত, তাই browser প্রায় 6টি connection খুলত আর বাকিগুলোকে সারিতে দাঁড় করিয়ে রাখত। <span class=\"term\">HTTP/2</span> ইতিমধ্যে খোলা একই connection-এ সবগুলো একসঙ্গে পাঠায়।",
        ],
        callout: "কম আর ছোট file এখনো কাজে দেয়: script bundle করুন, text compress করুন (gzip/brotli), আধুনিক image format ব্যবহার করুন, আর fold-এর নিচের জিনিসগুলো lazy-load করুন।",
        changes: ["+ আরও 40টি request: image, CSS, JS, font", "~ সব একটি HTTP/2 connection-এ multiplex করা", "~ পুরোপুরি load শেষ: 275 ms"],
      },
      {
        short: "Slow query",
        title: "কেস: একটি slow query",
        body: [
          "একটি নতুন “তোমার জন্য প্রস্তাবিত” box চালু হয়। এর query প্রতিটি page view-এ প্রতিটি product-কে একটি score দিয়ে sort করে, আর database-এর উত্তর দিতে এখন <b>400 ms</b> লাগে।",
          "Network একই, handshake একই — কিন্তু page 155 ms থেকে অর্ধেক সেকেন্ডের বেশি হয়ে যায়। Request গুলোকে database-এ অপেক্ষা করতে দেখুন।",
        ],
        callout: "Optimize করার আগে মাপুন। এখানে network ঠিক আছে; fix-টা database-এ (দেখুন Indexes lesson)।",
        changes: ["+ প্রতিটি page-এ “Recommended” query", "~ Database সময়: 15 → 400 ms", "~ মোট সময়: 155 → 540 ms"],
      },
      {
        short: "দূরে থাকা user",
        title: "কেস: Sydney-তে একজন user",
        body: [
          "আবার দ্রুত query-টাতে ফিরে আসুন। এবার একই page Sydney থেকে খোলা হয়েছে, অথচ server আছে Virginia-তে: প্রতিটি round trip-এ প্রায় <b>200 ms</b> লাগে, আগের 30 ms-এর বদলে।",
          "দুটো handshake round trip প্লাস request round trip মিলিয়ে page download শুরু হওয়ার আগেই খরচ হয় 600 ms। একই server, একই code — 4 গুণের বেশি ধীর।",
        ],
        callout: "Round trip কমান (TLS 1.3, HTTP/3, connection খোলা রাখুন) আর content user-দের কাছাকাছি নিয়ে যান (CDN, region — Module 02)।",
        changes: ["~ Sydney-তে user · প্রতি round trip-এ 200 ms", "~ Connect: 60 → 400 ms", "~ মোট সময়: 155 → 705 ms"],
      },
      {
        short: "Recap",
        title: "Recap: সময়টা কোথায় গেল",
        body: [
          "155 ms-এর মধ্যে আসলে কাজ করছিল server আর database মাত্র প্রায় 25 ms। বাকি <b>প্রায় 130 ms</b> ছিল message গুলোর network পেরোনো।",
          "<ul class=\"takeaways\"><li><b>DNS</b> নামকে address-এ বদলে দেয়; উত্তর cache করা হয়।</li><li>Connection-এর দাম <b>round trip</b> — সেগুলো আবার ব্যবহার করুন।</li><li>Server-এর code প্রায়ই latency-র সবচেয়ে ছোট অংশ — যদি না একটি <b>slow query</b> ঢুকে পড়ে।</li><li><b>দূরত্ব</b> প্রতিটি round trip-কে গুণ করে বাড়ায়।</li></ul>",
        ],
        callout: "এরপর: <b>Latency ও Throughput</b> — হাজার হাজার user একসঙ্গে এলে ওই 155 ms-এর কী হয়।",
      },
    ],
  },
  "latency-throughput": {
    goals: [
      "Latency আর throughput-এর মধ্যে পার্থক্য করা",
      "Server প্রায় 100% ব্যস্ত হলে latency কেন বিস্ফোরিত হয়",
      "p50 বনাম p99 latency পড়া",
      "দূরত্ব কেন latency-র একটি নিচের সীমা তৈরি করে",
      "Little's Law, fan-out tail আর batching",
    ],
    steps: [
      {
        short: "দুটো সংখ্যা",
        title: "দুটো আলাদা প্রশ্ন",
        body: [
          "<span class=\"term\">Latency</span>: <em>একটি</em> request-এর কতক্ষণ লাগে, user থেকে বেরিয়ে উত্তর ফিরে আসা পর্যন্ত? একটি dot বাইরে যাওয়া আর ফিরে আসা দেখুন।",
          "<span class=\"term\">Throughput</span>: system প্রতি সেকেন্ডে কয়টি request শেষ করে? Dot গুলো গুনুন।",
        ],
        callout: "Highway ভাবুন: latency হলো আপনার যাত্রায় কতক্ষণ লাগল; throughput হলো প্রতি ঘণ্টায় কয়টি গাড়ি পেরিয়ে যায়। বাড়তি lane-এ বেশি গাড়ি যেতে পারে, কিন্তু খালি রাস্তায় সেগুলো আপনাকে তাড়াতাড়ি পৌঁছে দেয় না।",
      },
      {
        short: "আরও ব্যস্ত",
        title: "বেশি user, একই server",
        body: [
          "Traffic 7 গুণ বাড়ে। Throughput-ও তার সঙ্গে বাড়ে — server এখনো তাল মেলাতে পারছে — আর তখন এটি 70% ব্যস্ত: প্রায় 500 req/s সামলাতে পারে, তার 350।",
          "কিন্তু তার সামনের সারিটা দেখুন: request গুলোকে মাঝে মাঝে <b>পালা করে অপেক্ষা</b> করতে হয়। অপেক্ষা করাও latency।",
        ],
        callout: "Utilization = server ব্যস্ত থাকে সময়ের যে ভাগ। 70%-এ, নতুন একটি request প্রায়ই দেখে server ইতিমধ্যে অন্য কিছু নিয়ে ব্যস্ত।",
        changes: ["~ User: 1,000 → 7,000", "~ Throughput: 50 → 350 req/s", "+ একটি ছোট সারি তৈরি হয়"],
      },
      {
        short: "Hockey stick",
        title: "Hockey stick: হঠাৎ লাফ",
        body: [
          "Traffic আরও এক-তৃতীয়াংশ বাড়ে আর server 96% ব্যস্ত হয়ে পড়ে। Throughput বাড়ে শুধু 480 req/s-এ — তার সীমা 500-এর ঠিক নিচে — কিন্তু সারি বিস্ফোরিত হয় আর latency বাড়ে <b>সাত গুণ</b>।",
          "Request গুলো সমান ব্যবধানে আসে না। 30% খালি থাকলে একটি burst দ্রুত শোষিত হয়; 4% খালি থাকলে প্রতিটি burst ইতিমধ্যে অপেক্ষা করা request-এর পেছনে জমে ওঠে, আর সারি পরিষ্কার হতে বহুক্ষণ লাগে।",
        ],
        callout: "Latency ধীরে বাড়ে, তারপর হঠাৎ। শিখরে প্রায় 60–70% ব্যস্ত রাখার পরিকল্পনা করুন আর বাকিটা headroom হিসেবে রাখুন।",
        changes: ["~ User: 7,000 → 9,600", "~ Utilization: 70% → 96%", "~ সারি: 2 → 6টি অপেক্ষা", "~ p99 latency: 600 ms → 4.2 s", "~ Throughput: 350 → 480 req/s"],
      },
      {
        short: "গড় মিথ্যে বলে",
        title: "গড় যন্ত্রণা লুকিয়ে রাখে",
        body: [
          "আবার 70% ব্যস্ততায় ফিরে আসুন। বেশির ভাগ request দ্রুত হয় — কিন্তু কয়েকটি আটকে যায় slow কাজের পেছনে। এখানে <em>গড়</em> প্রায় 180 ms, যা দেখতে সুস্থ লাগে: এটি slow কয়েকটিকে মিলিয়ে দেয়।",
          "তাই আমরা <span class=\"term\">percentile</span> মাপি: <b>p50</b> হলো সেই সময় যা অর্ধেক request ছাড়িয়ে যায়; <b>p99</b> হলো সেই সময় যা প্রতি 100টির মধ্যে মাত্র 1টি ছাড়িয়ে যায়।",
        ],
        callout: "যে page 30টি request করে, সে প্রায় প্রতি 4টি load-এর 1টিতে p99 ঠেকে (1 − 0.99³⁰ ≈ 26%)। Tail latency-ই আসলে user-রা অনুভব করে।",
        changes: ["~ আবার 7,000 user", "+ মাঝে মাঝে slow request (amber)", "~ p99 latency: 4.2 s → 600 ms"],
      },
      {
        short: "ক্ষমতা যোগ করুন",
        title: "ক্ষমতা যোগ করুন, latency ফিরে কিনুন",
        body: [
          "Server-এর core দ্বিগুণ করুন আর একই 350 req/s এখন তার ক্ষমতার মাত্র 35% হয়ে যায়। সারি শুকিয়ে যায় আর p50 আর p99 দুটোতেই পড়ে।",
          "Throughput বদলায়নি — demand-ও বদলায়নি। যা বদলেছে তা হলো burst শোষণ করার <b>headroom কতটা</b> আছে।",
        ],
        callout: "Load-এর অধীনে latency কমাতে utilization কমান: বেশি ক্ষমতা, অথবা প্রতি request-এ কম কাজ।",
        changes: ["~ Server: 4 → 8 core", "~ Utilization: 70% → 35%", "− সারি অদৃশ্য", "~ p99 latency: 600 → 190 ms"],
      },
      {
        short: "দূরত্ব",
        title: "দূরত্বও latency",
        body: [
          "এবার server-কে একটি মহাসাগরের ওপারে নিয়ে যান। তার সম্পর্কে কিছুই ধীর হয়নি, তবু প্রতিটি round trip বেশি সময় নেয় — dot গুলোকে ভ্রমণ করতে দেখুন।",
          "Fiber-এ আলো প্রতি millisecond-এ প্রায় 200 km পেরোয়। New York ↔ London প্রায় 5,600 km: প্রতি round trip-এ অন্তত 56 ms, বাস্তবে 75 ms-এর কাছাকাছি।",
        ],
        callout: "কোনো server upgrade physics-কে হারাতে পারে না। এই latency কমাতে data user-দের কাছাকাছি নিয়ে যান (cache, CDN, region)।",
        changes: ["~ Server সরানো হয়েছে: New York → London", "+ প্রতি round trip-এ প্রায় 75 ms", "~ p50 latency: 120 → 195 ms"],
      },
      {
        short: "চলমান কাজ",
        title: "Little's Law: কতটা চলমান আছে",
        body: [
          "একটি সরল নিয়ম সংখ্যাগুলোকে জোড়ে: <span class=\"term\">চলমান request = throughput × latency</span>। 350 req/s আর প্রতিটিতে 0.12 s হলে, যেকোনো মুহূর্তে প্রায় 42টি request নিয়ে কাজ চলছে।",
          "প্রতিটি চলমান request একটি thread, একটি connection বা খানিকটা memory ধরে রাখে। একই throughput-এ latency 1 s-এ উঠলে, চলমান থাকে 350টি — আর 50-এর জন্য মাপা pool শুকিয়ে যায়।",
        ],
        callout: "এটা ব্যবহার করে thread pool, connection pool আর worker-এর সংখ্যা মাপুন — আর বুঝুন slow dependency সেগুলো কেন শেষ করে দেয়।",
        changes: ["+ চলমান ≈ 42টি request"],
      },
      {
        short: "Fan-out",
        title: "একটি request, অনেক server",
        body: [
          "একটি search page সমান্তরালে <b>100</b>টি index server-কে জিজ্ঞেস করে আর সবচেয়ে ধীরটার জন্য অপেক্ষা করতে হয়। প্রতিটি server 99% সময় দ্রুত হয় — কিন্তু 100টি থাকলে, একটি page সাধারণত অন্তত একটা slow server-কে ঠেকে।",
          "1 − 0.99¹⁰⁰ ≈ <b>63%</b> search কারো না কারো p99-এর জন্য অপেক্ষা করে। একটি server-এর বিরল tail পুরো page-এর জন্য সাধারণ কেস হয়ে ওঠে।",
        ],
        callout: "Hedged request দিয়ে tail ঠিক করুন: কোনো server তার p95 পর্যন্ত উত্তর না দিলে, একই request একটি replica-কে পাঠান আর যেটা আগে উত্তর দেয় সেটা নিন।",
        changes: ["+ 100টি index server (দেখানো হয়েছে 6টি)", "~ Page সবচেয়ে ধীরটার জন্য অপেক্ষা করে", "~ এক server-এর p99 → সাধারণ page-এ"],
      },
      {
        short: "Batching",
        title: "Batching: বেশি throughput, একটু বেশি latency",
        body: [
          "Analytics event এক row করে লিখলে database প্রতি সেকেন্ডে প্রায় 2,000 insert সামলায় — বেশির ভাগ খরচ প্রতি statement-এর overhead।",
          "সেগুলোকে দলবদ্ধ করুন: 50 ms পর্যন্ত event জড়ো করুন আর 100টি row এক statement-এ লিখুন (বড় বর্গগুলো)। Throughput 25 গুণ লাফায়, অথচ প্রতিটি event-কে সর্বোচ্চ 50 ms বেশি অপেক্ষা করতে হয়।",
        ],
        callout: "Batching latency-র বিনিময়ে throughput কেনে। Log, analytics আর bulk import-এর জন্য দারুণ; click-এর জন্য অপেক্ষা করা user-এর জন্য ভুল।",
        changes: ["+ Event batch করা: 100টি row / 50 ms", "~ 2,000 → 50,000 row/s", "~ প্রতিটি event-কে ≤ 50 ms অপেক্ষা"],
      },
      {
        short: "Recap",
        title: "Recap",
        body: [
          "<ul class=\"takeaways\"><li><b>Latency</b> হলো প্রতি request-এর সময়; <b>throughput</b> হলো প্রতি সেকেন্ডে request।</li><li>Utilization 100%-এর কাছে গেলে latency বিস্ফোরিত হয় — <b>headroom</b> রাখুন।</li><li>গড় নয়, <b>p99</b> দেখুন: tail-টাই user-রা অনুভব করে।</li><li><b>দূরত্ব</b> এমন latency যোগ করে যা কোনো server সরাতে পারে না।</li><li><b>চলমান = throughput × latency</b>; fan-out বিরল tail-কে সাধারণ করে তোলে।</li></ul>",
        ],
        callout: "এরপর: <b>Napkin Math</b> — কিছুই বানানোর আগে কতটা ক্ষমতা লাগবে অনুমান করা।",
      },
    ],
  },
  "napkin-math": {
    goals: [
      "দৈনিক user থেকে প্রতি সেকেন্ডে request হিসাব করা",
      "গড়ের জন্য নয়, শিখরের জন্য size করা",
      "Server আর storage অনুমান করা",
      "Bandwidth আর memory-র অনুমান",
      "মনে রাখার মতো কয়েকটা সংখ্যা",
    ],
    steps: [
      {
        short: "প্রশ্নটা",
        title: "একটি server-এই হবে তো?",
        body: [
          "আপনি PhotoShare design করছেন। কোনো technology বাছার আগে scale-এর একটা ধারণা দরকার: এটা একটি server, নাকি একশোটি?",
          "ঠিক সংখ্যা লাগবে না — শুধু সঠিক <b>order of magnitude</b>। Napkin math মিনিটের মধ্যে সেখানে পৌঁছে দেয়।",
        ],
        callout: "Interviewer আর architect দুজনেই এখান থেকে শুরু করেন: প্রথমে মোটামুটি সংখ্যা, তারপর সেই অনুযায়ী design।",
      },
      {
        short: "Request / সেকেন্ড",
        title: "দৈনিক user → প্রতি সেকেন্ডে request",
        body: [
          "যা জানেন সেখান থেকে শুরু করুন: user আর তারা কতবার কাজ করেন। 10M user × 20টি request = দিনে 200M request।",
          "এক দিনে 86,400 সেকেন্ড। এটাকে <b>100,000</b>-এ গোল করুন — napkin math দ্রুত হওয়ার জন্য, নির্ভুল হওয়ার জন্য নয়।",
        ],
        callout: "সহজ shortcut: দিনে 1M request ≈ প্রতি সেকেন্ডে 12টি request।",
        changes: ["+ গড় load ≈ 2,300 req/s"],
      },
      {
        short: "শিখর",
        title: "গড়ের জন্য নয়, শিখরের জন্য পরিকল্পনা",
        body: [
          "Traffic সমতল নয়: মানুষ সন্ধ্যায় আর বড় event-এর চারপাশে browse করেন। সাধারণ শিখর দৈনিক গড়ের 2–3 গুণ।",
          "3 গুণের জন্য size করুন আর একা server-টি স্পষ্টতই অভিভূত হয়ে পড়ে।",
        ],
        callout: "গড় load-এর জন্য মাপা একটি system ঠিক সেই মুহূর্তে down হয়ে যায় যখন সবচেয়ে বেশি মানুষ এটি ব্যবহার করে।",
        changes: ["+ শিখর ≈ 3 × গড় ≈ 7,000 req/s", "~ একটি server: overload"],
      },
      {
        short: "Server",
        title: "কয়টি server?",
        body: [
          "একটি load test দেখায় একটি server প্রায় <b>1,000 req/s</b> সামলায়। শিখর 7,000, তাই আমাদের 7টি লাগবে — প্লাস spike আর একটি server মারা যাওয়ার জন্য headroom।",
          "মোটামুটি <b>10</b> ধরুন। লক্ষ করুন আমরা অনুমান নয়, মাপা সংখ্যা ব্যবহার করেছি।",
        ],
        callout: "এই server গুলোর মধ্যে traffic ছড়িয়ে দেওয়া একটি load balancer-এর কাজ — দেখুন Module 02।",
        changes: ["+ Web tier: 10টি server", "~ প্রতিটি শিখরে প্রায় 70% ব্যস্ত চলে"],
      },
      {
        short: "Storage",
        title: "কতটা storage?",
        body: [
          "Photo-ই বড়টা: 1M upload × 2 MB = <b>দিনে 2 TB</b>। এক বছরে সেটা প্রায় 730 TB।",
          "Data সাধারণত তিনবার জমা রাখা হয় যাতে একটি মরা disk কিছুই হারায় না — তাই প্রথম বছরে প্রায় <b>2 PB</b>-এর পরিকল্পনা করুন। এটা সঙ্গে সঙ্গেই “একটি database server” বাদ দেয়।",
        ],
        callout: "Storage প্রতিদিন বাড়ে আর কখনো reset হয় না। প্রতি সেকেন্ডে request আসে আর যায়; byte থেকে যায়।",
        changes: ["+ Storage tier", "+ 2 TB/দিন → বছরে প্রায় 730 TB", "~ ×3টি copy → প্রায় 2 PB"],
      },
      {
        short: "Bandwidth",
        title: "কতটা network?",
        body: [
          "Upload ছোট অংশ: দিনে 2 TB মানে ভেতরে আসছে প্রায় 20 MB/s। দেখাটাই বড় অংশ: প্রতিটি user দিনে 200 KB thumbnail হিসেবে 100টি photo দেখলে, সেটা বাইরে যাচ্ছে <b>দিনে 200 TB</b>।",
          "200 TB ÷ 100,000 s ≈ 2 GB/s — গড়ে প্রায় 16 Gbit/s, শিখরে আরও বেশি। সেটা দশটি web server-এর কাজ নয়, একটি CDN-এর কাজ।",
        ],
        callout: "Read-heavy media app সাধারণত CPU-র আগে bandwidth দিয়ে সীমাবদ্ধ হয়। শুধু request নয়, বাইরে যাওয়া byte অনুমান করুন।",
        changes: ["+ CDN image পরিবেশন করে", "+ Egress ≈ গড়ে 16 Gbit/s"],
      },
      {
        short: "Cache-এর আকার",
        title: "Memory-তে ধরবে তো?",
        body: [
          "Feed গুলো photo metadata আর user profile ক্রমাগত পড়ে। Cache কি hot অংশটা ধরে রাখতে পারে? Profile: 10M × 2 KB = 20 GB। আজকের নতুন photo: 1M × 1 KB = 1 GB।",
          "মোট প্রায় 21 GB — এটি একটি cache server-এর memory-তে ধরে (redundancy-র জন্য আরেকটি সহ)। কোনো exotic architecture লাগে না।",
        ],
        callout: "Napkin math প্রায়ই বলে “এটা তুমি ভাবছ তার চেয়ে ছোট”। সেটা বড় কিছু খুঁজে পাওয়ার মতোই মূল্যবান।",
        changes: ["+ Cache: প্রায় 21 GB hot data"],
      },
      {
        short: "সংখ্যা",
        title: "মনে রাখার মতো সংখ্যা",
        body: [
          "মুষ্টিমেয় সংখ্যা বেশির ভাগ অনুমান সম্ভব করে। দশমিকগুলো নয়, order of magnitude শিখুন।",
          "<table class=\"compare numbers\"><tbody><tr><td>Memory থেকে পড়া</td><td>100 ns</td></tr><tr><td>SSD থেকে পড়া</td><td>100 µs</td></tr><tr><td>Round trip, একই data center</td><td>0.5 ms</td></tr><tr><td>Round trip, মহাসাগর পেরিয়ে</td><td>75–150 ms</td></tr><tr><td>এক দিনে সেকেন্ড</td><td>~100,000</td></tr></tbody></table>",
        ],
      },
      {
        short: "Recap",
        title: "Recap",
        body: [
          "<ul class=\"takeaways\"><li><b>User × কাজ ÷ 100k s</b> গড়ে প্রতি সেকেন্ডে request দেয়।</li><li>শিখরের জন্য <b>2–3 গুণ</b> করুন আর সেই অনুযায়ী size করুন।</li><li><b>Server</b> = শিখর ÷ প্রতি server-এর ক্ষমতা, প্লাস headroom।</li><li><b>Storage</b> = আইটেম/দিন × আকার × 365 × copy।</li><li><b>বাইরে যাওয়া byte</b> আর <b>memory</b>-ও অনুমান করুন — সেগুলো প্রায়ই design ঠিক করে দেয়।</li></ul>",
        ],
        callout: "Foundations শেষ। এরপর: <b>Vertical বনাম Horizontal Scaling</b> — সংখ্যা যখন বলে একটি machine যথেষ্ট নয়, তখন কী করবেন।",
      },
    ],
  },
  "vertical-horizontal": {
    goals: [
      "একটি server overload হওয়ার লক্ষণ চেনা",
      "Scale up করা — আর তার সীমা জানা",
      "অনেক ছোট server দিয়ে scale out করা",
      "দৈনিক চক্রের সঙ্গে autoscale করা — আর spike-এর আগে প্রস্তুতি",
      "Scale out করতে load balancer কেন লাগে তা দেখা",
    ],
    steps: [
      {
        short: "একটি server",
        title: "শুরু হয় একটি server দিয়ে",
        body: [
          "আপনার app একটি মাত্র machine-এ চলে। প্রতিটি request — page খোলা, photo পাঠানো — একজন user-এর device থেকে ওই server-এ যায় আর ফিরে আসে।",
          "একশো user হলে এটি প্রায় টেরই পায় না: CPU প্রায় <b>1%</b>-এ idle থাকে।",
        ],
        callout: "একটি server-এর CPU, memory, disk আর network-এর একটি নির্দিষ্ট বাজেট থাকে। এর <b>ক্ষমতা</b> হলো প্রতি সেকেন্ডে কয়টি request পরিবেশন করতে পারে তার কোনো একটি শেষ হওয়ার আগে।",
      },
      {
        short: "Viral spike",
        title: "তারপর আপনি viral হয়ে যান",
        body: [
          "একটি post ছড়িয়ে পড়ে আর traffic <b>120 গুণ</b> লাফায়। এই machine প্রতি সেকেন্ডে প্রায় 400টি request পরিবেশন করতে পারে, আর আসছে 480টি। CPU 100%-এ আটকে যায়, request গুলো পালার জন্য সারিতে দাঁড়ায়, latency ফুলে ওঠে, আর কিছু timeout হয়ে হাল ছেড়ে দেয়।",
          "আপনার আরও ক্ষমতা লাগবে। সেটা পাওয়ার মৌলিকভাবে দুটো উপায় আছে।",
        ],
        callout: "Overload দেখতে এমন: CPU 100%-এর কাছে, বেড়ে চলা request-এর সারি, বাড়তে থাকা latency, তারপর timeout।",
        changes: ["~ User: 100 → 12,000", "~ CPU: 1% → 100%", "+ Request গুলো timeout হচ্ছে"],
      },
      {
        short: "Scale up",
        title: "পথ 1 — scale up",
        body: [
          "সবচেয়ে সরল fix: আরও বড় machine-এ যান। বেশি core, বেশি memory, দ্রুত disk।",
          "আপনার design সম্পর্কে কিছুই বদলায় না — code-ও টের পায় না। এটাই <span class=\"term\">vertical scaling</span>, অথবা <em>scaling up</em>।",
        ],
        callout: "Scale up একটি দারুণ প্রথম পদক্ষেপ: শূন্য code বদল আর পরিচালনা করার নতুন কিছুই নয়। machine চার গুণ, দাম মোটামুটি চার গুণ।",
        changes: ["~ Server: 4 vCPU → 16 vCPU", "~ CPU: 100% → 30%", "~ খরচ: $150 → $600 / মাস"],
      },
      {
        short: "সীমা",
        title: "…যতক্ষণ না সীমায় ঠেকছেন",
        body: [
          "বৃদ্ধি চলতে থাকে আর আপনি বারবার upgrade করেন — কিন্তু machine শুধু এত বড়ই হয়। এমনকি সবচেয়ে বড় general-purpose server-ও তাল মেলাতে পারে না, আর software 192টি core-কে 16টি ব্যবহারের মতো ভালোভাবে খুব কমই ব্যবহার করে: lock, memory আর একটি ভাগ করা disk পথে বাধা দেয়।",
          "প্রতিটি upgrade-ও একটি migration: একটি restart, আর সরানোর সময় downtime।",
        ],
        callout: "Vertical scaling-এর একটি কঠিন সীমা আছে। Cloud-এ দাম মোটামুটি আকারের সঙ্গে বাড়ে — range-এর ওপরে গিয়ে, যেখানে exotic machine গুলো premium বহন করে আর দ্বিগুণ core মানে আর দ্বিগুণ throughput নয়।",
        changes: ["~ User: 12,000 → 500,000", "+ সবচেয়ে বড় machine-এ পৌঁছানো হয়েছে", "~ খরচ: $600 → $7,200 / মাস"],
      },
      {
        short: "একটি ব্যর্থতা",
        title: "…আর এটি একটি single point of failure",
        body: [
          "আরও খারাপ, সবকিছু একটি মাত্র machine-এর উপর নির্ভর করে। একটি খারাপ deploy, একটি ভরা disk বা একটি মরা power supply আর পুরো product offline।",
          "যে component-এর ব্যর্থতা পুরো system নামিয়ে দেয় তাকে বলে <span class=\"term\">single point of failure</span> (SPOF)।",
        ],
        callout: "যত বড়ই হোক, একটি box সবসময় একটি পূর্ণ outage থেকে মাত্র একটি ব্যর্থতা দূরে থাকে।",
        changes: ["− App server down", "~ Error: 12% → 100%"],
      },
      {
        short: "Scale out",
        title: "পথ 2 — scale out",
        body: [
          "একটি বিশাল machine-এর বদলে, পাশাপাশি কয়েকটি মাঝারি আকারের machine চালান — এখানে প্রতিটিতে 96 vCPU করে চারটি — সব একই code চালিয়ে।",
          "আরও ক্ষমতা লাগবে? আরেকটি server যোগ করুন। মাঝারি আকারের machine-ই সেরা দাম দেয়, কোনো কঠিন সীমা নেই, আর প্রতিটি পুরোটার একটি ছোট টুকরো। এটাই <span class=\"term\">horizontal scaling</span>, অথবা <em>scaling out</em> — প্রায় প্রতিটি বড় system এভাবেই বাড়ে।",
        ],
        callout: "চারটি 96-vCPU server-এর ক্ষমতা সবচেয়ে বড় single machine-এর দ্বিগুণ — আর যেকোনো একটি মারা যেতে পারে যখন বাকি তিনটি load বহন করে।",
        changes: ["~ 1টি বিশাল server → 4টি মাঝারি server", "~ ক্ষমতা × 2 · খরচ $7,200 → $14,400 / মাস", "~ CPU ≈ প্রতিটিতে 52%", "~ Error: 100% → 0%"],
      },
      {
        short: "রাতের বেলা",
        title: "শিখরের ক্ষমতা, সারা রাত idle",
        body: [
          "Traffic ঘড়ি অনুসরণ করে। রাত 8টায় আপনার চারটি server-ই লাগে; ভোর 4টায় traffic তার দশ ভাগের এক ভাগ, আর সেগুলো 5% CPU-তে বসে থাকে।",
          "আপনি 24 ঘণ্টা শিখরের ক্ষমতার জন্য পয়সা দিচ্ছেন। বেশির ভাগ সময়, বেশির ভাগ ক্ষমতা কিছুই করে না।",
        ],
        callout: "Consumer app গুলো সাধারণত তাদের দৈনিক শিখর আর নিম্নতমের মধ্যে 3–10 গুণ দুল খায়।",
        changes: ["~ ভোর 4টা: user 500,000 → 50,000", "~ CPU ≈ 52% → 5%"],
      },
      {
        short: "Autoscale",
        title: "Autoscaling: demand অনুসরণ করুন",
        body: [
          "যেহেতু server গুলো পরস্পর বদলযোগ্য, একটি <span class=\"term\">autoscaler</span> সেগুলোকে স্বয়ংক্রিয়ভাবে যোগ আর সরাতে পারে — যেমন, গড় CPU প্রায় 50%-এ রাখা।",
          "রাতে এটি <b>in</b> করে দুটি server-এ নামে — এর কম নয়, যাতে একটি এখনো মারা যেতে পারে — আর সন্ধ্যায় আবার <b>out</b> করে বাড়ে। আপনি মোটামুটি যা ব্যবহার করেন তার জন্য দেন।",
        ],
        callout: "Autoscaling শুধু তখনই কাজ করে যখন server গুলো stateless আর load balancer-এর পেছনে বসে — পরের দুটি lesson।",
        changes: ["− রাতারাতি 2টি server সরানো", "~ বাকি দুটিতে CPU: 5% → 10%", "~ গড় খরচ: $14,400 → $10,800 / মাস"],
      },
      {
        short: "Flash sale",
        title: "কেস: flash sale",
        body: [
          "দুপুরে দুটি server স্বাচ্ছন্দ্যে 150,000 user পরিবেশন করছে। তারপর একটি flash sale শুরু হয় আর দুই মিনিটে traffic <b>5 গুণ</b> লাফায়। Autoscaler সাড়া দেয় — কিন্তু একটি নতুন server boot আর warm up হতে প্রায় তিন মিনিট নেয়।",
          "ওই মিনিটগুলোতে চলমান দুটি server traffic-এর মাত্র প্রায় দুই-তৃতীয়াংশ পরিবেশন করতে পারে। Fix হলো spike-এর <b>আগে</b> scale করা: জানা event-এর জন্য scheduled scaling, অজানা গুলোর জন্য বাড়তি headroom।",
        ],
        callout: "Autoscaling সাড়া দেয়; ভবিষ্যতবাণী করতে পারে না। Launch, sale আর বড় broadcast-এর আগে pre-warm করুন।",
        changes: ["~ দুপুরে user × 5", "+ 4টি server boot হচ্ছে (≈ 3 মিনিট)", "− সেগুলো warm হওয়ার সময় error"],
      },
      {
        short: "কে route করবে?",
        title: "কিন্তু user-দের কোথায় কে পাঠায়?",
        body: [
          "এখন প্রতিটি user-এর দল কঠিনভাবে একটি server-এর address-এ বাঁধা। Server B মারা গেলে, আপনার user-দের এক চতুর্থাংশ error পায় — অথচ তিনটি সুস্থ server ঠিক সেখানেই আছে।",
          "Client বলতে পারে না কোন server গুলো জীবিত বা ব্যস্ত। এমন কিছু প্রতিটি request-কে একটি সুস্থ server-এ পাঠাতে সামনে বসতেই হবে।",
        ],
        callout: "সেই কিছু হলো একটি <b>load balancer</b> — পরের lesson-এর বিষয়।",
        changes: ["− Server B down", "~ Error: 0% → 25%"],
      },
      {
        short: "Recap",
        title: "Recap: up বনাম out",
        body: [
          "<table class=\"compare\"><thead><tr><th></th><th>Scale up</th><th>Scale out</th></tr></thead><tbody><tr><td>কীভাবে</td><td>বড় machine</td><td>বেশি machine</td></tr><tr><td>Code বদল</td><td>নেই</td><td>কিছুটা<sup>1</sup></td></tr><tr><td>সীমা</td><td>Hardware-এর সীমা</td><td>বাস্তবে নেই</td></tr><tr><td>ব্যর্থতা</td><td>পূর্ণ outage</td><td>আংশিক<sup>2</sup></td></tr><tr><td>বাড়তে</td><td>Migration + restart</td><td>একটি server যোগ করুন</td></tr><tr><td>খরচ</td><td>ওপরে premium</td><td>সরলরৈখিক</td></tr></tbody></table>",
          "Scale out আপনাকে <b>autoscale</b> করতেও দেয়: সন্ধ্যার শিখরের জন্য server যোগ করুন, রাতে সরিয়ে ফেলুন।",
          "<small><sup>1</sup> Server গুলোকে পরস্পর বদলযোগ্য হতে হবে — দেখুন <em>Stateless Services</em>। <sup>2</sup> শূন্য, একবার load balancer ব্যর্থতা পাশ কাটিয়ে route করলে।</small>",
        ],
        callout: "Rule of thumb: যতক্ষণ সস্তা আর সরল, scale up করুন; তারপর scale out।",
      },
    ],
  },
  "load-balancing": {
    goals: [
      "Server-এর pool-এর একটি front door কেন লাগে",
      "Round robin বনাম least connections",
      "ব্যর্থতা পাশ কাটিয়ে route করা health check",
      "Load balancer-কে নিজেই SPOF থেকে সরানো",
      "Layer-7 routing আর zero-downtime deploy",
    ],
    steps: [
      {
        short: "Hot spot",
        title: "তিনটি server, একটি address",
        body: [
          "আমরা তিনটি server-এ scale out করেছি — কিন্তু user শুধু একটি address জানে, যেটা DNS-এ আছে। প্রতিটি request Server B-তে গিয়ে পড়ে, আর A আর C idle বসে থাকে।",
          "বাড়তি hardware আমাদের কিছুই দেয়নি। এমন একটি front door লাগবে যা সব server-এর মধ্যে request ছড়িয়ে দেয়।",
        ],
        callout: "Server যোগ করা শুধু তখনই সাহায্য করে যখন traffic আসলে সেগুলোতে পৌঁছায়।",
      },
      {
        short: "LB যোগ করুন",
        title: "সামনে একটি load balancer বসান",
        body: [
          "একটি <span class=\"term\">load balancer</span> (LB) service-এর একমাত্র public address হয়ে ওঠে। Client সেটিতে connect করে; এটি প্রতিটি request পেছনের server গুলোর একটিতে পাঠায় আর উত্তর ফিরিয়ে আনে।",
          "এখন server গুলো আসা-যাওয়া করতে পারে, client কখনো টের পায় না।",
        ],
        callout: "Load balancer-এর পেছনের server গুলোকে তার <b>pool</b> (বা target group) বলে।",
        changes: ["+ Load balancer", "~ User-রা এখন server নয়, LB-এর সঙ্গে কথা বলে", "~ CPU: 3 / 100 / 3% → প্রতিটিতে প্রায় 35%"],
      },
      {
        short: "Round robin",
        title: "Round robin: পালা করে নিন",
        body: [
          "LB কীভাবে বাছে? সবচেয়ে সরল নিয়ম <span class=\"term\">round robin</span>: A, তারপর B, তারপর C, আবার A। Request গুলোকে পালা করে বাইরে যেতে দেখুন।",
          "এটি সস্তা আর ন্যায্য — যতক্ষণ server গুলো সমান শক্তিশালী আর প্রতিটি request-এর দাম প্রায় একই।",
        ],
        callout: "<b>Weighted</b> round robin বড় server গুলোকে বড় ভাগ দেয়, যেমন A : B : C = 2 : 1 : 1।",
        changes: ["~ Strategy: round robin", "~ ধীর করা হয়েছে যাতে প্রতিটি request অনুসরণ করতে পারেন"],
      },
      {
        short: "ভারী কাজ",
        title: "Request গুলো সমান না হলে",
        body: [
          "আসল traffic এবড়োখেবড়ো। একটি page load করতে 5 ms লাগে; এক বছরের report export করতে 5 সেকেন্ড। Round robin <em>request</em> গোনে, <em>কাজ</em> নয়।",
          "এখানে প্রতি তৃতীয় request ভারী (বড় বর্গগুলো), আর rotation-এর কাকতালে সেগুলো সব Server B-তেই গিয়ে পড়ে। A আর C হালকা ঘুরলেও B ডুবে যায়।",
        ],
        callout: "Round robin-এর কোনো ধারণাই নেই একটি server আসলে কতটা ব্যস্ত।",
        changes: ["+ ভারী request", "~ Server B-এর CPU: 36% → 97%", "~ p95 latency: 90 ms → 1.2 s"],
      },
      {
        short: "Least connections",
        title: "Least connections",
        body: [
          "<span class=\"term\">Least connections</span>-এ, LB হিসাব রাখে প্রতিটি server কয়টি request নিয়ে ব্যস্ত আর পরের request-টি সবচেয়ে কম ব্যস্তটিতে পাঠায়।",
          "Slow কাজে আটকে থাকা server বেশি খোলা connection ধরে রাখে, তাই এটি স্বয়ংক্রিয়ভাবে কম নতুন কাজ পায়। Load সমান হয়ে যায়।",
        ],
        callout: "অন্য strategy: <b>least response time</b>, <b>IP hash</b> (একই client → একই server) আর <b>power of two choices</b> (random দুটো বেছে নিন, কম ব্যস্তটা ব্যবহার করুন)।",
        changes: ["~ Strategy: least connections", "~ Server B-এর CPU: 97% → 52%", "~ p95 latency: 1.2 s → 140 ms"],
      },
      {
        short: "Health check",
        title: "Health check ব্যর্থতা পাশ কাটিয়ে যায়",
        body: [
          "প্রতি কয়েক সেকেন্ডে LB প্রতিটি server-কে probe করে — ধরুন <code>GET /health</code>। টানা কয়েকটি check miss করলে server pool থেকে বের করে দেওয়া হয়; সেরে উঠলে আবার ফিরিয়ে আনা হয়।",
          "Server C সবে crash করেছে, আর user কিছুই টের পায়নি। আগের lesson-এ, একটি মরা server মানে তাদের এক চতুর্থাংশের জন্য error ছিল।",
        ],
        callout: "Health check প্লাস বাড়তি server মানে আর কোনো single server single point of failure নয়।",
        changes: ["− Server C down", "+ Health check (সবুজ ring)", "~ C pool থেকে বের করা হয়েছে", "~ Error 0%-এই আছে"],
      },
      {
        short: "LB মারা যায়",
        title: "Balancer-কে কে balance করবে?",
        body: [
          "আমরা একটি single point of failure সরিয়ে আরেকটি তৈরি করেছি। এখন প্রতিটি request একটি মাত্র load balancer-এর মধ্য দিয়ে যায় — এটি মারা গেলে, পেছনের সবকিছুও মারা যায়।",
          "Server গুলো পুরোপুরি সুস্থ। কেউ তাদের কাছে পৌঁছাতে পারে না।",
        ],
        callout: "যে জিনিসের উপর প্রতিটি request নির্ভর করে, তাকেই নিজে redundant হতে হবে।",
        changes: ["− Load balancer down", "~ Error: 0% → 100%"],
      },
      {
        short: "Standby",
        title: "একটি standby যোগ করুন",
        body: [
          "দুটো load balancer চালান: একটি <b>active</b> যা traffic পরিবেশন করে আর একটি <b>passive</b> standby। তারা একটি <span class=\"term\">virtual IP</span> (VIP) ভাগ করে — client আসলে যে address ব্যবহার করে — আর প্রতি সেকেন্ডে heartbeat বিনিময় করে।",
        ],
        callout: "Cloud load balancer (AWS ELB, Google Cloud LB…) এটা আপনার জন্য করে দেয়: সেগুলো machine আর zone জুড়ে redundantly চলে।",
        changes: ["+ Standby load balancer", "+ জুটির মধ্যে heartbeat", "~ Active LB VIP-এর মালিক"],
      },
      {
        short: "Failover",
        title: "সেকেন্ডে failover",
        body: [
          "Active LB মারা যায়। Standby হারানো heartbeat গুলো লক্ষ্য করে, virtual IP দাবি করে আর traffic পাঠানো শুরু করে।",
          "Client একই address ব্যবহার করতে থাকে। সবচেয়ে খারাপ ক্ষেত্রে, চলমান কয়েকটি request আবার চেষ্টা করা হয়।",
        ],
        callout: "এই pattern — <b>active–passive failover</b> — database, cache আর queue-কেও রক্ষা করে।",
        changes: ["− Active LB down", "~ Standby active-এ উন্নীত", "~ VIP নতুন active LB-তে সরানো হয়েছে"],
      },
      {
        short: "Path ধরে",
        title: "Request-এর ভেতরের জিনিস ধরে route করুন",
        body: [
          "Load balancer দুই ধরনের হয়। একটি <b>layer 4</b> balancer শুধু IP address আর port দেখে, আর পুরো connection পাঠায়। একটি <b>layer 7</b> balancer HTTP request নিজে পড়ে।",
          "এটি path ধরে route করতে দেয়: <code>/api/*</code> API server গুলোতে, <code>/images/*</code> একটি আলাদা image service-এ — প্রতিটি pool নিজে নিজে scale আর deploy করা যায়।",
        ],
        callout: "L7 balancer host name, header বা cookie ধরেও route করতে পারে, TLS terminate করতে পারে, আর caching বা compression যোগ করতে পারে।",
        changes: ["~ LB URL path ধরে route করে", "~ Server C → image service"],
      },
      {
        short: "Deploy",
        title: "কেস: downtime ছাড়া deploy",
        body: [
          "Version 2 ছাড়ার সময় হয়েছে। একটি <span class=\"term\">rolling deploy</span> একবারে একটি করে server update করে: load balancer প্রথমে সেটিকে <b>drain</b> করে — নতুন request নেই, কিন্তু চলমান গুলো শেষ হয় — তারপর এটি update হয়, health check পাস করে আর আবার যোগ দেয়।",
          "এখানে C ইতিমধ্যে v2-তে, B drain করছে, আর A তার পালার অপেক্ষা করছে। User কখনো error দেখে না।",
        ],
        callout: "Blue-green deploy আরও এগিয়ে যায়: পুরো একটি v2 pool তুলুন, তারপর একবারে load balancer বদলে দিন — আর কিছু ভুল দেখালে আবার ফিরিয়ে দিন।",
        changes: ["~ C v2-তে update হয়েছে", "~ B drain করছে, তারপর update হচ্ছে", "~ A এখনো v1-এ"],
      },
      {
        short: "Recap",
        title: "Recap",
        body: [
          "<ul class=\"takeaways\"><li>Load balancer server-এর pool-কে <b>একটি স্থির address</b> দেয়।</li><li><b>Round robin</b> সরল; <b>least connections</b> অসম কাজে মানিয়ে নেয়।</li><li><b>Health check</b> মরা server গুলোকে স্বয়ংক্রিয়ভাবে pool থেকে বের করে।</li><li>LB-কেও redundant হতে হবে: ভাগ করা VIP সহ <b>active–passive</b>।</li><li><b>L7</b> balancer path ধরে route করে; <b>draining</b> zero-downtime deploy সম্ভব করে।</li></ul>",
        ],
        callout: "এরপর: <b>Stateless Services</b> — একজন user-এর পরের request অন্য server-এ গিয়ে পড়লে কী ভাঙে।",
      },
    ],
  },
  "stateless": {
    goals: [
      "“State” কী, আর এটি কেন user-দের একটি server-এ বাঁধে",
      "Sticky session — আর সেগুলো কীভাবে ভাঙে",
      "ভাগ করা session store কীভাবে server গুলোকে বদলযোগ্য করে",
      "Signed token-এ state বহন করা",
      "File গুলো object storage-এই থাকা উচিত",
    ],
    steps: [
      {
        short: "Login",
        title: "Alice login করে",
        body: [
          "Alice sign in করে আর তার cart-এ দুটো জিনিস যোগ করে। তার request কাকতালে Server A-তে গিয়ে পড়ে, যা তার memory-তে একটি <span class=\"term\">session</span> রাখে: সে কে আর তার cart-এ কী আছে।",
          "তার browser একটি cookie ধরে রাখে যাতে session id থাকে, যাতে পরের request গুলো সেটা আবার খুঁজে পায়।",
        ],
        callout: "<b>State</b> হলো server request-এর মধ্যে যা মনে রাখে: login, cart, অর্ধেক শেষ upload।",
      },
      {
        short: "Logout হয়ে যায়",
        title: "তার পরের request অন্যত্র গিয়ে পড়ে",
        body: [
          "Load balancer তার কাজ করছে — round robin Alice-এর পরের request গুলোকে B-তে আর তারপর C-তে পাঠায়। তাদের কেউ কখনো তার কথা শোনেনি।",
          "Alice-এর কাছে app ভাঙা: একটি page তার cart দেখায়, পরেরটি আবার sign in করতে বলে।",
        ],
        callout: "কোনো server memory-তে state রাখলে, ওই user-এর জন্য অন্য প্রতিটি server অকেজো।",
        changes: ["~ Request 2 আর 3 B আর C-তে যায়", "− “আবার sign in করুন”"],
      },
      {
        short: "Sticky",
        title: "Fix 1: sticky session",
        body: [
          "Load balancer-কে বলুন প্রতিটি user কোথা থেকে শুরু করেছিল মনে রাখতে — সাধারণত একটি cookie দিয়ে — আর তাদের সেখানেই পাঠাতে থাকুন। Alice সবসময় A-তে পৌঁছায়, তাই সে signed-in থাকে।",
          "চালু করা দ্রুত, আর কোনো code বদল লাগে না।",
        ],
        callout: "Sticky user-দের সরানো যায় না। অনেক user একটি server-এ জমলে, সেটি overloaded থাকে যখন অন্যরা idle থাকে।",
        changes: ["~ LB Alice-কে পিন করে → Server A", "~ তার সব request সফল হয়"],
      },
      {
        short: "A মারা যায়",
        title: "…যতক্ষণ না Server A মারা যায়",
        body: [
          "Server A crash করে। Load balancer সঠিক কাজটি করে আর Alice-কে B-তে সরায় — কিন্তু তার session A-এর memory-র সঙ্গে মারা গেছে।",
          "সে signed out হয়ে যায় আর তার cart খালি। A-তে পিন করা প্রতিটি user-এর একই অভিজ্ঞতা হয়।",
        ],
        callout: "Sticky session প্রতিটি server-কে তার user-দের জন্য একটি ছোট single point of failure বানিয়ে দেয়।",
        changes: ["− Server A down", "− Alice-এর session হারানো", "~ Cart: 2টি আইটেম → খালি"],
      },
      {
        short: "ভাগ করা store",
        title: "Fix 2: state সরিয়ে ফেলুন",
        body: [
          "Session গুলো একটি ভাগ করা, দ্রুত <span class=\"term\">session store</span>-এ রাখুন (প্রায়ই Redis)। প্রতিটি server সেখান থেকে Alice-এর session পড়ে, তাই যেকোনো server যেকোনো request সামলাতে পারে।",
          "Server গুলো এখন <span class=\"term\">stateless</span>: request-এর মধ্যে তারা কিছুই মনে রাখে না। Round robin ফিরে আসে, আর সে signed-in থাকে।",
        ],
        callout: "খরচ: প্রতি request-এ প্রায় এক millisecond-এর একটি বাড়তি hop — সস্তা, এমন server-এর জন্য যা আপনি স্বাধীনভাবে যোগ, সরানো বা হারাতে পারেন।",
        changes: ["+ Session store", "~ Server গুলো memory-তে কিছুই রাখে না", "~ আবার round robin"],
      },
      {
        short: "একটি হারানো",
        title: "এখন একটি server হারানো কোনো ঘটনা নয়",
        body: [
          "Server A আবার মারা যায়। Load balancer সেটি পাশ কাটিয়ে যায়, B আর C store থেকে একই session পড়ে, আর Alice টেরই পায় না।",
          "এটাই autoscaling সম্ভব করে: server গুলো যেকোনো মুহূর্তে তৈরি আর ধ্বংস করা যায়।",
        ],
        callout: "Stateless server হলো cattle, pet নয় — যেকোনো একটিকে কেউ টের না পেয়েই বদলানো যায়।",
        changes: ["− Server A down", "~ Alice এখনো signed-in, cart অক্ষত"],
      },
      {
        short: "Token",
        title: "অথবা: request নিজে সেটা বহন করুক",
        body: [
          "আরেকটি বিকল্প হলো state request-এর নিজের ভেতরে রাখা: একটি signed <span class=\"term\">token</span> (যেমন JWT) যা বলে “এটি Alice”। যেকোনো server কিছু না খুঁজেই signature যাচাই করতে পারে।",
          "কোনো store নেই আর কোনো বাড়তি hop নেই — কিন্তু মেয়াদ শেষ হওয়ার আগে token সহজে বাতিল করা যায় না, আর এটি প্রতিটি request-এর সঙ্গে ভ্রমণ করে, তাই এটাকে ছোট রাখুন।",
        ],
        callout: "সাধারণ ভাগ: identity-র জন্য token, বড় বা সঙ্গে সঙ্গে বদলাতে হয় এমন কিছুর জন্য (cart, বাতিল করা login) একটি ভাগ করা store।",
        changes: ["− Session store", "+ প্রতিটি request-এ signed token", "~ বাড়তি hop অদৃশ্য"],
      },
      {
        short: "Upload",
        title: "কেস: local disk-এ file",
        body: [
          "Alice একটি নতুন avatar upload করে। Server A <code>avatar.png</code> নিজের disk-এ save করে আর দেখায় — নিখুঁত।",
          "তার পরের page Server B থেকে load হয়, যার কাছে এমন file নেই: একটি ভাঙা image। File-ও state।",
        ],
        callout: "Server-এর local disk-এ লেখা যেকোনো কিছু — upload, তৈরি করা PDF, temp file — অন্য প্রতিটি server-এর জন্য অদৃশ্য হয়ে যায়, আর server বদলালে চিরতরে।",
        changes: ["+ Server A-এর disk-এ avatar save করা", "− B বা C পরিবেশন করলে ভাঙা image"],
      },
      {
        short: "Object store",
        title: "File গুলো object storage-এ রাখুন",
        body: [
          "File গুলো ভাগ করা <span class=\"term\">object storage</span>-এ রাখুন (Amazon S3, Google Cloud Storage, Azure Blob): কার্যত সীমাহীন, টেকসই, আর প্রতিটি server থেকে পৌঁছানো যায়।",
          "Server A avatar সেখানে লেখে (গাঢ় বর্গ); B আর C একই file পড়ে। আরও ভালো, browser একটি CDN দিয়ে সরাসরি storage থেকে image আনে।",
        ],
        callout: "Rule of thumb: server এমন কিছু রাখবে না যা request-এর চেয়ে বেশি টিকতে হয়। Session → store বা token; file → object storage; data → database।",
        changes: ["+ Object storage", "~ Upload local disk নয়, storage-এ লেখা হয়", "~ প্রতিটি server প্রতিটি file দেখে"],
      },
      {
        short: "Recap",
        title: "Recap",
        body: [
          "<ul class=\"takeaways\"><li>Server-এর memory-তে রাখা state <b>user-দের পিন করে</b> ওই server-এ।</li><li><b>Sticky session</b> সমস্যাটা লুকায় যতক্ষণ না একটি server মারা যায়।</li><li>State একটি <b>ভাগ করা store</b>-তে সরান, অথবা <b>signed token</b>-এ বহন করুন।</li><li>File গুলো <b>object storage</b>-এ যায়, কখনো server-এর local disk-এ নয়।</li><li><b>Stateless</b> server গুলো স্বাধীনভাবে যোগ, সরানো আর হারানো যায়।</li></ul>",
        ],
        callout: "এরপর: <b>Caching</b> — এই stateless server গুলোর পেছনের database-টা শীঘ্রই bottleneck হয়ে উঠবে।",
      },
    ],
  },
  "caching": {
    goals: [
      "একই read গুলো কেন database overload করে",
      "Cache-aside pattern",
      "Hit rate কেন এত গুরুত্বপূর্ণ",
      "Stale data, invalidation আর eviction",
      "Stampede, missing key আর cache layer",
    ],
    steps: [
      {
        short: "Database গলে যায়",
        title: "প্রতিটি page database-এ আঘাত করে",
        body: [
          "আপনার দোকান জনপ্রিয়। প্রতিটি product page একই ধরনের জিনিস — নাম, দাম, photo — database থেকে জিজ্ঞেস করে, আর এটি এখন 92% ব্যস্ত।",
          "Read গুলো সারিতে দাঁড়ায় আর page গুলো p95-এ প্রায় অর্ধেক সেকেন্ড পর্যন্ত ধীর হয়ে যায়।",
        ],
        callout: "Database সাধারণত scale করার সবচেয়ে কঠিন অংশ, কারণ সেগুলো data ধরে রাখে। অপ্রয়োজনীয় কাজ থেকে তাদের রক্ষা করুন।",
      },
      {
        short: "একই read বারবার",
        title: "একই কয়েকটা জিনিস, বারবার",
        body: [
          "আসলে কী পড়া হচ্ছে দেখুন: জনপ্রিয় কয়েকটি product বেশির ভাগ traffic বহন করে। Database একই উত্তর প্রতি মিনিটে হাজারবার আবার হিসাব করে।",
          "যেসব উত্তর প্রায়ই পড়া হয় আর কদাচিৎ বদলায়, সেগুলো কোথাও কাছাকাছি আর দ্রুত রাখার জন্য নিখুঁত।",
        ],
        callout: "বেশির ভাগ আসল workload এমনই বাঁকা — কয়েকটি hot আইটেম আর কদাচিৎ পড়া হয় এমন লম্বা tail।",
      },
      {
        short: "Cache যোগ করুন",
        title: "সামনে একটি cache বসান",
        body: [
          "একটি in-memory <span class=\"term\">cache</span> যোগ করুন (যেমন Redis বা Memcached)। Server প্রথমে সেটা যাচাই করে: একটি <b>hit</b> প্রায় এক millisecond-এ ফিরে আসে।",
          "একটি <b>miss</b>-এ (amber) server database পড়ে, তারপর পরেরবারের জন্য cache-এ একটি copy save করে। এটাই <span class=\"term\">cache-aside</span> pattern।",
        ],
        callout: "Cache lookup হলো memory থেকে একটি key আনা: কোনো query planning নেই, কোনো join নেই, কোনো disk নেই। এটি সাধারণত যে query বদলায় তার চেয়ে 10–100 গুণ দ্রুত উত্তর দেয়।",
        changes: ["+ Cache", "~ প্রায় 80% read memory থেকে পরিবেশিত", "~ Database CPU: 92% → 25%"],
      },
      {
        short: "Hit rate",
        title: "Hit rate-ই সবকিছু",
        body: [
          "Cache দ্বারা উত্তর দেওয়া read-এর ভাগই <span class=\"term\">hit rate</span>। যেহেতু miss অনেক ধীর, hit rate-এর ছোট বদল অনেক গুরুত্বপূর্ণ।",
          "80% থেকে 95% hit-এ গেলে গড় read সময়ের অর্ধেকের বেশি কমে আর database load তিন-চতুর্থাংশ কেটে যায়।",
        ],
        callout: "সঠিক জিনিস cache করে, cache-কে যথেষ্ট memory দিয়ে, আর entry গুলো আবার ব্যবহারের মতো যথেষ্ট লম্বা রেখে hit rate বাড়ান।",
        changes: ["~ Hit rate: 80% → 95%", "~ Database CPU: 25% → 8%"],
      },
      {
        short: "Stale",
        title: "দাম বদলেছে। Cache বদলায়নি।",
        body: [
          "একজন admin দাম $20 থেকে $25-এ বদলান। Database-এ নতুন দাম আছে — কিন্তু cache এখনো পুরনো copy ধরে রেখেছে, আর user সেটাই দেখে।",
          "Cache হলো সত্যের একটি দ্বিতীয় copy। Copy গুলোকে sync-এ রাখাই caching-এর কঠিন অংশ।",
        ],
        callout: "“Computer science-এ শুধু দুটো কঠিন জিনিস আছে: cache invalidation আর নামকরণ।” — Phil Karlton",
        changes: ["~ Database: দাম $20 → $25", "− Cache এখনো $20-ই বলছে"],
      },
      {
        short: "Invalidate করুন",
        title: "Write-এ invalidate করুন, TTL দিয়ে expire করুন",
        body: [
          "Data বদলালে server database লেখে <em>এবং</em> cached copy মুছে ফেলে (লাল ring)। পরের read miss করে আর তাজা মানটি আনে।",
          "নিরাপত্তা জাল হিসেবে, প্রতিটি entry-কেও একটি <span class=\"term\">TTL</span> (time to live) দেওয়া হয়: invalidation miss হলেও, stale data এক মিনিটের মধ্যে অদৃশ্য হয়ে যায়।",
          "Cached copy লিখে দেওয়ার বদলে মোছা কেন? দুটো write পরস্পরের সঙ্গে দৌড়ালে cache-এ <em>পুরনো</em> মানটি থেকে যেতে পারে। মোছা সবসময় নিরাপদ: পরের read সত্যটা আবার load করে।",
        ],
        callout: "TTL বাছুন এই প্রশ্ন করে: কতটা stale গ্রহণযোগ্য? দাম আর stock-এর জন্য সেকেন্ড, product description-এর জন্য ঘণ্টা।",
        changes: ["+ Write গুলো cached copy মোছে", "+ TTL: 60 s", "~ User $25 দেখে"],
      },
      {
        short: "Eviction",
        title: "Memory শেষ হয়ে যায়",
        body: [
          "Cache সবকিছু ধরে রাখতে পারে না — memory দামি। ভরা হলে, জায়গা করতে কিছু একটা বের করে দিতে হয়।",
          "সাধারণ নিয়ম <span class=\"term\">LRU</span>: যে entry <em>সবচেয়ে কম সময় আগে ব্যবহৃত</em> হয়েছিল সেটি বের করে দিন। Hot আইটেম থাকে; লম্বা tail ঘুরতে থাকে।",
          "প্রধান বিকল্প, <span class=\"term\">LFU</span>, বদলে সবচেয়ে <em>কম ঘন ঘন</em> ব্যবহৃত entry বের করে দেয় — ভালো হয় যখন একবারের read-এর burst আসল প্রিয়গুলোকে ঠেলে বের করে দিত।",
        ],
        callout: "Cache-কে শুধু hot set-টাই ধরে রাখতে হবে। Data-র 10% সহজেই 90% read পরিবেশন করতে পারে।",
        changes: ["+ Cache ভরা", "~ সবচেয়ে কম সম্প্রতি ব্যবহৃত entry বের করা হয়েছে", "~ Hit rate: 94% → 92%"],
      },
      {
        short: "Stampede",
        title: "কেস: cache stampede",
        body: [
          "Home page cache-এর সবচেয়ে hot key — প্রতি সেকেন্ডে 2,000টি read। এর TTL শেষ হয়ে যায়। পরের মুহূর্তে, ওই request গুলোর প্রতিটিই miss করে একই উত্তরের জন্য database-এ যায়।",
          "8% load-এ অভ্যস্ত database একই query-র দেয়ালের আঘাতে থমকে যায়। এটাই <span class=\"term\">cache stampede</span> (বা thundering herd)।",
        ],
        callout: "Key যত জনপ্রিয়, তার expiry তত বিপজ্জনক।",
        changes: ["− Hot key “home page” expire হয়েছে", "+ 2,000টি একসঙ্গে miss", "~ Database CPU: 8% → 100%"],
      },
      {
        short: "একটি fetch",
        title: "একটি request-কে আবার ভরতে দিন",
        body: [
          "এটি <span class=\"term\">request coalescing</span> দিয়ে ঠিক করুন: প্রথম miss একটি ছোট lock নেয় আর database থেকে আনে; বাকি সবাই ওই একটি ফলাফলের জন্য কয়েক millisecond অপেক্ষা করে।",
          "আরও দুটো অভ্যাস যোগ করুন: hot key গুলো expire হওয়ার <em>আগে</em> একটু refresh করুন, আর TTL-এ random jitter দিন যাতে অনেক key একই মুহূর্তে expire না হয়।",
        ],
        callout: "Library গুলো একে “single-flight” বলে। CDN edge-এ একই কাজ করে (“request collapsing”)।",
        changes: ["+ প্রতি expire হওয়া key-তে একটি fetch", "+ আগে refresh + TTL jitter", "~ Database CPU: 100% → 9%"],
      },
      {
        short: "Missing key",
        title: "কেস: যা নেই তা জিজ্ঞেস করা",
        body: [
          "একটি crawler — বা একজন attacker — এমন product ID চায় যেগুলো নেই: <code>/product/99900017</code>, <code>…18</code>, <code>…19</code>। প্রতিটিই cache miss করে, database-এ যায়, কিছুই খুঁজে পায় না, আর তাই <b>cache করার কিছুই</b> থাকে না।",
          "প্রতিটি এমন request একটি নিশ্চিত miss, যতবারই পুনরাবৃত্ত হোক না কেন। Cache কোনো রক্ষাই দেয় না, আর database কখনো ছিল না এমন row খুঁজতে ব্যস্ত থাকে। এটাই <span class=\"term\">cache penetration</span>।",
        ],
        callout: "Cache-aside শুধু উত্তর মনে রাখে। “এমন row নেই”ও একটি উত্তর — সেটা জমা রাখতে ভুললে, প্রতিবার তার দাম দিতে হয়।",
        changes: ["+ নেই এমন ID-এর request", "~ এখন সব read-এর অর্ধেক miss করে", "~ Database CPU: 9% → 85%"],
      },
      {
        short: "Bloom filter",
        title: "“না”টাও মনে রাখুন",
        body: [
          "প্রথম fix: <span class=\"term\">negative caching</span>। Cache-এ “পাওয়া যায়নি”ও জমা রাখুন, ছোট TTL দিয়ে, যাতে একই missing ID-র পুনরাবৃত্ত request cache-এই থামে।",
          "কিন্তু crawler কখনো নিজেকে পুনরাবৃত্ত করে না। তার জন্য, server-এর memory-তে প্রতিটি আসল ID-র একটি <span class=\"term\">Bloom filter</span> রাখুন: একটি সংকুচিত bit set যা microseconds-এ “নিশ্চিতভাবে এখানে নেই” বা “সম্ভবত এখানে আছে” উত্তর দেয়। অসম্ভব ID গুলো cache বা database না ছুঁয়েই 404 পায়।",
        ],
        callout: "Bloom filter কখনো থাকা key-কে “না” বলে না; মাঝে মাঝে না-থাকা key-কে “হয়তো” বলে। 1% false-positive rate-এর দাম প্রতি key-তে প্রায় 10 bit।",
        changes: ["+ Cache-এ “পাওয়া যায়নি” · TTL 30 s", "+ Server-এ আসল ID-র Bloom filter", "~ Database CPU: 85% → 9%"],
      },
      {
        short: "Layer",
        title: "সব জায়গায় cache",
        body: [
          "আমরা যে cache বানালাম তা অনেক স্তরের একটি। একটি request-এর উত্তর দিতে পারে <b>browser</b> cache, <b>CDN</b>, server-এর একটি <b>in-process</b> cache, Redis-এর মতো ভাগ করা cache, অথবা database-এর নিজের memory।",
          "User-এর যত কাছে, hit তত দ্রুত আর সস্তা — আর invalidate করা তত কঠিন।",
        ],
        callout: "“দ্রুত করা”-র বেশির ভাগই সিদ্ধান্ত নেওয়া: কী cache করা যায়, কোথায়, আর কতক্ষণ।",
      },
      {
        short: "Recap",
        title: "Recap",
        body: [
          "<ul class=\"takeaways\"><li><b>প্রায়ই পড়া হয় আর কদাচিৎ বদলায়</b> এমন উত্তর cache করুন।</li><li><b>Cache-aside</b>: cache যাচাই করুন, database-এ যান, তারপর cache ভরুন।</li><li><b>Hit rate</b> গতি আর database load দুটোই চালায়।</li><li>Staleness-এর পরিকল্পনা করুন: <b>write-এ invalidate</b>, একটি <b>TTL</b> যোগ করুন, <b>LRU</b> দিয়ে বের করুন।</li><li><b>Stampede</b> থেকে hot key রক্ষা করুন: একটি fetch, আগে refresh, jitter করা TTL।</li><li><b>“পাওয়া যায়নি”</b>-ও cache করুন, আর <b>Bloom filter</b> দিয়ে অসম্ভব key আটকান।</li></ul>",
        ],
        callout: "এরপর: <b>Content Delivery</b> — সারা দুনিয়ায় ছড়ানো server-এ file cache করা, আপনার user-দের কাছাকাছি।",
      },
    ],
  },
  "cdn": {
    goals: [
      "দূরের user-রা কেন ধীর হয়",
      "Edge server কীভাবে static file cache করে",
      "Cold cache আর versioned file name",
      "CDN কীভাবে origin-কে ঢাল দেয়",
      "Private page আর origin shield",
    ],
    steps: [
      {
        short: "দূরে থাকা",
        title: "আপনার user-রা দূরে আছে",
        body: [
          "আপনার server Virginia-তে। London-এর একজন user প্রতি round trip-এ প্রায় 75 ms অপেক্ষা করে; Sydney-তে প্রায় 200 ms। একটি page-এর অনেক round trip লাগে, তাই Sydney এক সেকেন্ডের বেশি অপেক্ষা করে।",
          "এদিকে সারা দুনিয়ার প্রতিটি user-এর প্রতিটি image ওই একটি origin পরিবেশন করে।",
        ],
        callout: "আপনি আলোর গতি বাড়াতে পারেন না। দূরত্বের latency কাটার একমাত্র পথ user-দের কাছাকাছি কোথাও থেকে পরিবেশন করা।",
      },
      {
        short: "একই byte",
        title: "বেশির ভাগ byte সবার জন্য একই",
        body: [
          "একটি page load-এর ভেতরে দেখুন। HTML ব্যক্তিগত, কিন্তু image, script, stylesheet আর video প্রতিটি user-এর জন্য <b>একই</b>।",
          "একই, কদাচিৎ-বদলানো file caching-এর জন্য নিখুঁত — যেকোনো জায়গায়, origin থেকে দূরেও।",
        ],
        callout: "Static asset প্রায়ই একটি page-এর byte-এর 90%+-এর বেশি হয়।",
      },
      {
        short: "Edge",
        title: "Edge-এ copy বসান",
        body: [
          "একটি <span class=\"term\">CDN</span> (content delivery network) শত শত শহরে <span class=\"term\">edge server</span> চালায়। আপনার static file গুলো সেটার দিকে নির্দেশ করুন, আর প্রতিটি user তাদের সবচেয়ে কাছের edge দ্বারা পরিবেশিত হয়।",
          "London এখন প্রায় ~10 ms-এ image পায়। শুধু miss গুলো (amber) পুরো পথ Virginia পর্যন্ত ভ্রমণ করে।",
        ],
        callout: "জনপ্রিয় CDN: Cloudflare, Fastly, Akamai, Amazon CloudFront। আপনি তাদের edge ভাড়া নেন; আপনি সেগুলো চালান না।",
        changes: ["+ London আর Sydney-তে edge server", "~ প্রায় 90% request edge-এই উত্তর পায়", "~ Origin load: 9,000 → 900 req/s"],
      },
      {
        short: "Cold edge",
        title: "প্রথম request গুলো miss",
        body: [
          "Edge গুলো <span class=\"term\">pull-through</span> cache: সেগুলো খালি শুরু হয়। কোনো file-এর প্রথম request miss করে, edge origin থেকে সেটা আনে, একটি copy রাখে, আর তারপর সবাইকে পরিবেশন করে।",
          "London-এর edge warm; Sydney-র সবে শুরু হয়েছে আর এখনো ভরছে — তাই Sydney user-রা খানিকক্ষণ লম্বা ভ্রমণের দাম দেয়।",
        ],
        callout: "এটা আগের lesson-এর একই cache-aside ধারণা, গ্রহ জুড়ে ছড়ানো।",
        changes: ["~ Sydney edge: cold, origin থেকে ভরছে", "~ Sydney latency: 15 → 95 ms (আপাতত)"],
      },
      {
        short: "পুরনো file",
        title: "আপনি নতুন logo ছাড়লেন। কেউ দেখল না।",
        body: [
          "আপনি origin-এ <code>logo.png</code> বদলালেন। কিন্তু edge গুলো এক-দিনের TTL দিয়ে পুরনোটা cache করে রেখেছে, তাই user-রা পুরনো logo-ই দেখতে থাকে — কেউ London-এ, কেউ Sydney-তে, ঘণ্টার পর ঘণ্টা।",
          "আপনি edge গুলো purge করতে পারতেন — আধুনিক CDN সেকেন্ডে সেটা করে — কিন্তু প্রতিবার কাউকে মনে করে দিতে হবে, আর কোনো purge user-দের browser-এ ইতিমধ্যে save হয়ে যাওয়া copy গুলোতে পৌঁছাতে পারে না।",
        ],
        callout: "লম্বা TTL-ই CDN-কে দ্রুত করে — আর update দেখতে ধীর করে।",
        changes: ["~ Origin: নতুন logo.png", "− Edge গুলো এখনো পুরনোটা পরিবেশন করে"],
      },
      {
        short: "Versioning",
        title: "প্রতিটি version-কে নতুন নাম দিন",
        body: [
          "File-এর content-এর একটি fingerprint তার নামে বসান: <code>logo.3f9a.png</code>। নতুন logo নতুন নাম পায়, তাই সেটা কখনো পুরনোটার সঙ্গে গুলিয়ে ফেলা যায় না।",
          "এখন file গুলো <b>এক বছর</b> cache করা যায়। HTML (ছোট TTL, বা cache করা নয়) সরলভাবে সর্বশেষ নাম গুলোর দিকে নির্দেশ করে।",
        ],
        callout: "Vite আর webpack-এর মতো build tool এই content hash গুলো আপনার জন্য যোগ করে।",
        changes: ["~ logo.png → logo.3f9a.png", "~ Cache lifetime: 1 দিন → 1 বছর", "− Stale logo"],
      },
      {
        short: "Spike",
        title: "Spike আপনার কাছে নয়, edge-এ আঘাত করে",
        body: [
          "একটি launch viral হয় আর traffic 20 গুণ লাফায়। প্রায় সবটাই সারা দুনিয়ায় ছড়ানো edge গুলো উত্তর দেয়; origin প্রায় টেরই পায় না।",
          "একই ছড়ানো ক্ষমতা ক্ষতিকর traffic-এর বন্যা (DDoS attack) শোষণেও সাহায্য করে।",
        ],
        callout: "একটি CDN একসঙ্গে একটি cache, একটি বৈশ্বিক network আর আপনার origin-এর একটি ঢাল।",
        changes: ["~ Traffic × 20", "~ Origin load প্রায় ≈ 1,100 req/s-এই থাকে"],
      },
      {
        short: "Private",
        title: "কেস: কারো cart কখনো cache করবেন না",
        body: [
          "একটি config বদল CDN-কে <em>প্রতিটি</em> page 5 মিনিট cache করতে বলে। Bob তার cart খোলে; edge সেটা জমা রাখে। Alice এক সেকেন্ড পরে তার নিজেরটা খোলে — আর edge তাকে <b>Bob-এর cart</b> পরিবেশন করে দেয়।",
          "কে জিজ্ঞেস করছে তার উপর নির্ভর করা page গুলোকে <code>Cache-Control: private</code> (বা <code>no-store</code>) দিয়ে চিহ্নিত করতে হবে যাতে edge সেগুলো সবসময় origin-এর কাছে পাঠিয়ে দেয়।",
        ],
        callout: "ব্যক্তিগত data প্রকাশ্যে cache করা একটি ক্লাসিক, অত্যন্ত প্রকাশ্য ঘটনা। Default হিসেবে private রাখুন; public content ইচ্ছে করে cache করুন।",
        changes: ["+ Cart আর account page: Cache-Control: private", "~ ব্যক্তিগত page সবসময় origin-এ যায়"],
      },
      {
        short: "Shield",
        title: "Origin shield: আরেকটি স্তর",
        body: [
          "আসল CDN-এর শত শত edge থাকে। নতুন একটি file viral হলে, প্রতিটি edge একবার miss করে — একই file-এর শত শত request একই মুহূর্তে আপনার origin-এ আঘাত করে।",
          "একটি <span class=\"term\">origin shield</span> হলো origin-এর সামনে একটি mid-tier cache। Edge গুলো shield-এ miss করে; শুধু shield-ই কখনো origin-কে জিজ্ঞেস করে, তাই প্রতিটি file একবার আনা হয়।",
        ],
        callout: "বেশির ভাগ CDN shielding-কে একটি setting হিসেবে দেয়। আপনার origin-এর কাছাকাছি একটি shield-এর জায়গা বাছুন।",
        changes: ["+ Edge আর origin-এর মধ্যে origin shield", "~ Origin প্রতি file-এ একটি fetch দেখে"],
      },
      {
        short: "Recap",
        title: "Recap",
        body: [
          "<ul class=\"takeaways\"><li>দূরত্ব latency যোগ করে; <b>edge server</b> content-কে user-দের কাছাকাছি নিয়ে যায়।</li><li>CDN হলো <b>pull-through cache</b>: miss গুলো আপনার origin থেকে সেগুলো ভরে।</li><li><b>Versioned file name</b> এক বছর cache করতে দেয় আর তবু সঙ্গে সঙ্গে update করতে দেয়।</li><li>Edge <b>spike</b> শোষণ করে আর origin-কে ঢাল দেয়।</li><li><b>ব্যক্তিগত page</b> কখনো প্রকাশ্যে cache করবেন না; scale-এ একটি <b>origin shield</b> যোগ করুন।</li></ul>",
        ],
        callout: "Scaling শেষ। পরের module: <b>Data ও Storage</b>, SQL বনাম NoSQL দিয়ে শুরু।",
      },
    ],
  },
  "sql-nosql": {
    goals: [
      "Table, join আর transaction",
      "Relational database কোথায় চাপে পড়ে",
      "Document আর key-value store",
      "Data-র ধরন ধরে বেছে নেওয়া",
      "Search engine আর অন্য specialist",
    ],
    steps: [
      {
        short: "Table",
        title: "Table-এ data",
        body: [
          "বেশির ভাগ app একটি <span class=\"term\">relational</span> (SQL) database দিয়ে শুরু হয়, যেমন PostgreSQL বা MySQL। Data নির্দিষ্ট column-এর সেটসহ table-এ থাকে — একটি <span class=\"term\">schema</span>।",
          "Table গুলো key দিয়ে পরস্পরকে নির্দেশ করে, আর একটি <b>join</b> একটি query-তে সেগুলোকে মেলায়: “প্রতিটি order তার customer-এর নামসহ”।",
        ],
        callout: "SQL database-এর পেছনে দশকের tooling আছে। অনিশ্চিত হলে, সেগুলো খুব নিরাপদ একটি default।",
      },
      {
        short: "Transaction",
        title: "সব অথবা কিছুই নয়: transaction",
        body: [
          "Ana থেকে Ben-এ $50 সরানো মানে দুটো update। এদের মাঝে server crash করলে টাকা অদৃশ্য হয়ে যায়।",
          "একটি <span class=\"term\">transaction</span> সেগুলোকে দলবদ্ধ করে: দুটোই হবে, অথবা কোনোটাই নয়। Relational database এই গ্যারান্টি দেয় (<b>ACID</b> property), তাই সেগুলো payment, order আর inventory ধরে রাখে।",
        ],
        callout: "ACID: Atomic (সব অথবা কিছুই নয়), Consistent (নিয়ম মানে), Isolated (অর্ধেক-হয়ে-যাওয়া দৃশ্য নয়), Durable (commit মানে save হয়ে গেছে)।",
        changes: ["+ দুটো write, একটি transaction"],
      },
      {
        short: "বেড়ে ওঠার ব্যথা",
        title: "বেড়ে ওঠার ব্যথা",
        body: [
          "আপনার product catalog একই database-এ নামে। জুতোর size আছে, laptop-এর CPU আছে, বইয়ের author আছে — তাই products table-এ শত শত বেশির ভাগ-খালি column গজিয়ে ওঠে, আর প্রতিটি নতুন product type মানে 400-million-row table-এ আরেকটি migration। সেগুলোর কিছু পুরো table ঘণ্টার পর ঘণ্টা rewrite বা lock করে।",
          "এদিকে সব write এখনো একটি মাত্র database server-এর মধ্য দিয়ে যায়।",
        ],
        callout: "কঠোর schema আর একটি মাত্র write server — scale-এ relational database-এর দুটো ক্লাসিক ব্যথার জায়গা।",
        changes: ["+ SQL database-এ product catalog", "~ Products table: 300টি column, বেশির ভাগ খালি"],
      },
      {
        short: "Document",
        title: "Document: প্রতিটি record নিজের আকারে",
        body: [
          "একটি <span class=\"term\">document store</span> (যেমন MongoDB) প্রতিটি record নিজ-contained document হিসেবে রাখে। জুতো আর laptop-এর পুরোপুরি আলাদা field থাকতে পারে, চলানোর মতো কোনো migration ছাড়া — যদিও আপনার code-কে এখন এটি কখনো লিখেছে এমন প্রতিটি আকার সামলাতে হবে।",
          "একটি product সম্পর্কে সবকিছু একসঙ্গে থাকে, তাই এটি পড়া একটি single fetch, আর document গুলো স্বাভাবিকভাবে অনেক server-এ ছড়ায়।",
        ],
        callout: "Document জ্বলে ওঠে যখন আপনি পুরো object একবারে পড়েন আর লেখেন — catalog, profile, content।",
        changes: ["+ Catalog-এর জন্য document store", "~ SQL database আবার order আর user-এ"],
      },
      {
        short: "Key–value",
        title: "Key–value: শুধু খুঁজে নিন",
        body: [
          "সবচেয়ে সরল store: একটি <span class=\"term\">key–value</span> store (Redis, DynamoDB) একটি key-কে একটি value-র সঙ্গে ম্যাপ করে। কোনো query নেই, কোনো join নেই — key ধরে get আর set, প্রায় এক millisecond-এ।",
          "যেহেতু প্রতিটি key একা দাঁড়ায়, data প্রায় free-তেই অনেক node-এ ভাগ হয়।",
        ],
        callout: "Session, cart, feature flag আর counter-এর জন্য নিখুঁত — আপনি সবসময় একটি id ধরে যা আনেন।",
        changes: ["+ Session-এর জন্য key–value cluster"],
      },
      {
        short: "Trade-off",
        title: "NoSQL কী ছেড়ে দেয়",
        body: [
          "NoSQL store গুলো সহজে scale out করে মূলত <em>কারণ</em> সেগুলো জিনিস ছেড়ে দেয়: record জুড়ে join, multi-record transaction, আর প্রায়ই কঠোর consistency।",
          "<table class=\"compare\"><thead><tr><th></th><th>SQL</th><th>NoSQL</th></tr></thead><tbody><tr><td>Data-র আকার</td><td>নির্দিষ্ট table</td><td>নমনীয়</td></tr><tr><td>Join</td><td>হ্যাঁ</td><td>আপনার code-এ</td></tr><tr><td>Transaction</td><td>Row জুড়ে</td><td>সাধারণত একটি record</td></tr><tr><td>Write scale করা</td><td>কঠিন</td><td>অন্তর্নির্মিত</td></tr></tbody></table>",
          "এগুলো default, আইন নয়, আর সীমানা গুলো ঝাপসা হতে থাকে: PostgreSQL JSON document জমা রাখে, MongoDB আর DynamoDB multi-record transaction দেয়, আর distributed SQL database (Spanner, CockroachDB) join আর transaction রেখেই write scale out করে — latency আর জটিলতায় তার দাম দিয়ে।",
        ],
        callout: "এখনো নেই এমন “scale”-এর জন্য NoSQL বাছা প্রায়ই মানে হাতে করে join আর transaction আবার বানানো।",
      },
      {
        short: "দুটোই ব্যবহার করুন",
        title: "প্রতিটি যেখানে খাপ খায় সেখানে ব্যবহার করুন",
        body: [
          "আসল system মেশায় — <span class=\"term\">polyglot persistence</span>। টাকা আর order transaction-এর জন্য relational থাকে; catalog document-এ থাকে; session key–value store-এ যায়।",
          "একটি database দিয়ে শুরু করুন, আর আরেকটি যোগ করুন শুধু যখন কোনো data-র ধরন স্পষ্টভাবে সেটা চায়।",
        ],
        callout: "প্রশ্নটা “SQL নাকি NoSQL?” নয়, “এই data-র কী লাগবে: relation, নমনীয়তা, নাকি কাঁচা lookup গতি?”",
        changes: ["~ Order ও payment → SQL", "~ Catalog → document", "~ Session → key–value"],
      },
      {
        short: "Search",
        title: "কেস: “লাল দৌড়ের জুতো”",
        body: [
          "ক্রেতারা search box-এ free text টাইপ করেন। SQL-এ সেটা হয়ে ওঠে কোটি row-এর ওপর <code>WHERE name LIKE '%red%'</code> — ধীর, আর এটি ফলাফল rank করতে পারে না, typo সামলাতে পারে না, বা “shoe”-কে “shoes”-এর সঙ্গে মেলাতে পারে না।",
          "একটি <span class=\"term\">search engine</span> (Elasticsearch, OpenSearch) একটি inverted index বানায়: প্রতিটি শব্দের জন্য, সেটি থাকা document-এর তালিকা। এটি বদলের একটি stream দিয়ে মূল database থেকে খাওয়ানো হয়।",
        ],
        callout: "Search index একটি copy, সত্যের উৎস নয় — এটি মূল database থেকে সবসময় আবার বানানো যায়।",
        changes: ["+ Catalog-এর জন্য search engine", "+ Change stream: SQL → search index"],
      },
      {
        short: "Specialist",
        title: "আরও বিশেষায়িত store",
        body: [
          "Search একটি access pattern-এর জন্য তৈরি store-এর একটি উদাহরণ। আরও আছে, প্রতিটি তার কাজে সাধারণ database-এর চেয়ে অনেক ভালো — আর বাকি সবকিছুতে খারাপ।",
          "Default হিসেবে নয়, কোনো workload স্পষ্টভাবে খাপ না খেলে সেগুলোর দিকে যান: প্রতিটি বাড়তি store চালানো, নিরাপদ করা, backup করা আর sync-এ রাখার মতো আরও কিছু।",
        ],
        callout: "বেশির ভাগ system বছরের পর বছর একটি relational database-এই ভালো চলে। Specialist গুলো মাপা প্রয়োজনের জন্য একটা একটা করে যোগ করুন।",
      },
      {
        short: "Recap",
        title: "Recap",
        body: [
          "<ul class=\"takeaways\"><li><b>SQL</b>: table, join আর transaction — একটি নিরাপদ default।</li><li><b>Document</b>: নমনীয়, নিজ-contained record যা scale out করে।</li><li><b>Key–value</b>: দ্রুততম আর সরলতম, শুধু id ধরে lookup।</li><li>Data-র ধরন ধরে বাছুন; অনেক system <b>কয়েকটি</b> ব্যবহার করে।</li><li><b>Search</b>-এর মতো specialist গুলো সত্যের উৎস থেকে খাওয়ানো copy।</li></ul>",
        ],
        callout: "এরপর: <b>Index</b> — একই query 2 সেকেন্ড নেয়, আবার 2 millisecond-এও কেন শেষ হতে পারে।",
      },
    ],
  },
  "indexes": {
    goals: [
      "Full table scan-এর দাম কত",
      "B-tree index কীভাবে একটি row খুঁজে পায়",
      "প্রতিটি write-এ index-এর দাম কত",
      "Composite index আর column-এর ক্রম",
      "Index কখন সাহায্য করতে পারে না — আর কীভাবে যাচাই করবেন",
    ],
    steps: [
      {
        short: "Slow query",
        title: "একজন user খুঁজতে দুই সেকেন্ড",
        body: [
          "Login email ধরে একজন user খোঁজে। 50 million user হলে, সেটা দুই সেকেন্ডের বেশি নেয় — আর প্রতিদিন ধীর হয়।",
          "নির্দেশ দেওয়ার কিছু না থাকায়, database একটি <span class=\"term\">full table scan</span> করে: এটি table-এর প্রতিটি page পড়ে, প্রতিটি row যাচাই করে। Amber request-টাকে ধীরে ধীরে এগোতে দেখুন।",
        ],
        callout: "Scan table-এর সঙ্গে বাড়ে। হাজার row-এ ঠিক আছে; পঞ্চাশ million-এ যন্ত্রণাদায়ক।",
      },
      {
        short: "Phone book",
        title: "Phone book কীভাবে করে",
        body: [
          "কেউ phone book page ধরে ধরে পড়ে না। যেহেতু এটি <b>sorted</b>, আপনি মাঝখানটা খুলে দেখেন আপনার নাম আগে আসে না পরে, আর বইয়ের অর্ধেক ফেলে দেন। আবার করুন।",
          "50 million entry অর্ধেক করতে মাত্র প্রায় 26টি ধাপ লাগে।",
        ],
        callout: "Index হলো একটি column-এর sorted copy, প্রতিটি পুরো row-এর দিকে একটি pointer সহ।",
      },
      {
        short: "Index যোগ করুন",
        title: "একটি index যোগ করুন",
        body: [
          "<code>CREATE INDEX ON users (email)</code> একটি <span class=\"term\">B-tree</span> বানায়: sorted key-র একটি ছোট গাছ। Root বলে কোন branch আপনার email কভার করে, branch বলে কোন page row-টি ধরে রাখে।",
          "পঞ্চাশ million row-এর বদলে তিনটি hop: lookup এখন প্রায় 2 ms নেয়।",
        ],
        callout: "Primary key গুলো স্বয়ংক্রিয়ভাবে index পায়। যে column ধরে আপনি খোঁজেন, join করেন বা sort করেন সেগুলোরও সাধারণত একটি লাগে।",
        changes: ["+ Email-এর ওপর B-tree index", "~ পড়া row: 50,000,000 → 1", "~ p95 latency: 2.3 s → 2 ms"],
      },
      {
        short: "অগভীর কেন",
        title: "B-tree কেন অগভীর থাকে",
        body: [
          "প্রতিটি tree node হলো একটি disk page যাতে শত শত key থাকে, তাই প্রতিটি level পৌঁছনোকে শত দিয়ে গুণ করে।",
          "তিন বা চারটি level কোটি কোটি row কভার করে — আর ওপরের level গুলো এত প্রায়ই ব্যবহৃত হয় যে সেগুলো memory-তেই থাকে।",
        ],
        callout: "এজন্যই একটি indexed lookup-এর দাম এক million row-এ আর এক billion row-এ প্রায় একই।",
      },
      {
        short: "Write দাম দেয়",
        title: "প্রতিটি index write ধীর করে",
        body: [
          "একজন user sign up করলে, row table-এ <em>এবং</em> তার ওপর প্রতিটি index-এ যায়, প্রতিটিকে sorted রেখে। Write গুলো (dark square) দুই জায়গায় গিয়ে পড়তে দেখুন।",
          "Index গুলো disk আর memory-ও নেয়। যা query করেন তা index করুন, সবকিছু নয়।",
        ],
        callout: "6টি index-ওয়ালা table প্রতি insert-এ 7টি write করে। ব্যবহার না হওয়া index খাঁটি খরচ।",
        changes: ["+ Insert গুলো table আর index update করে", "~ প্রতি insert-এ write: 1 → 2"],
      },
      {
        short: "Column-এর ক্রম",
        title: "Composite index: ক্রম গুরুত্বপূর্ণ",
        body: [
          "একটি index কয়েকটি column কভার করতে পারে, যেমন <code>(country, city)</code>। এটি প্রথমে country দিয়ে, তারপর প্রতিটি country-র ভেতরে city দিয়ে sorted — phone book last name দিয়ে, তারপর first name দিয়ে sorted করার মতো।",
          "এটি <code>country</code>-এর ওপর, অথবা <code>country</code> + <code>city</code>-এর ওপর query দ্রুত করে। শুধু <code>city</code>-এর ওপর query এটি ব্যবহার করতে পারে না আর scan-এ ফিরে যায়।",
        ],
        callout: "যে column-এ আপনি সবসময় filter করেন সেটি প্রথমে রাখুন। Index বাঁ দিক থেকে সাহায্য করে।",
        changes: ["~ (country, city)-এর ওপর index", "+ শুধু-city query → full scan"],
      },
      {
        short: "Wildcard",
        title: "কেস: index সাহায্য করতে পারে না এমন query",
        body: [
          "Marketing প্রতিটি Gmail user চায়: <code>WHERE email LIKE '%@gmail.com'</code>। Index প্রতিটি email-এর <em>শুরু</em> দিয়ে sorted, আর এই pattern শুরু সম্পর্কে কিছুই বলে না — তাই আবার full scan।",
          "Function-এর ক্ষেত্রেও একই ঘটে: <code>WHERE LOWER(email) = …</code> <code>email</code>-এর ওপর plain index ব্যবহার করতে পারে না, কারণ index আসল মানগুলোই জমা রাখে।",
        ],
        callout: "Fix: LOWER(email)-এর ওপর expression index, নিজের index-সহ একটি জমা করা domain column, অথবা free-text matching-এর জন্য search engine।",
        changes: ["+ সামনে-wildcard query", "~ Index উপেক্ষা করা হলো → full scan"],
      },
      {
        short: "Selectivity",
        title: "কেস: কেউ ব্যবহার না করা index",
        body: [
          "Support একটি country-র প্রতিটি user চায়: <code>WHERE country = 'US'</code>। আপনি <code>country</code>-এর ওপর একটি index যোগ করেন — আর database সেটি উপেক্ষা করে, কারণ সব row-এর 40% মেলে।",
          "Index অনুসরণ মানে 20 million row-এর প্রতিটির জন্য আলাদা table page-এ লাফানো — সরলভাবে table সামনে থেকে পেছনে পড়ার চেয়ে ধীর। Index তখনই লাভজনক যখন এটি <span class=\"term\">selective</span>: যখন এটি খোঁজকে row গুলোর একটি ছোট ভাগে সংকীর্ণ করে।",
        ],
        callout: "আপনি যদি শুধু একটি ছোট টুকরোই query করেন — <code>WHERE status = 'pending'</code> — তাহলে একটি <b>partial index</b> ব্যবহার করুন যাতে শুধু ওই row গুলোই আছে: ক্ষুদ্র, দ্রুত আর রক্ষণাবেক্ষণে সস্তা।",
        changes: ["+ Country-র ওপর index", "~ 40% row মেলে → তবু full scan", "~ প্রতি insert-এ write: 2 → 3, কোনো লাভ ছাড়া"],
      },
      {
        short: "EXPLAIN",
        title: "Database-কে জিজ্ঞেস করুন: EXPLAIN",
        body: [
          "আপনাকে অনুমান করতে হবে না। একটি query-র আগে <code>EXPLAIN</code> বসান আর database তার পরিকল্পনা দেখায়: কোন index ব্যবহার করবে, আর কয়টি row পড়বে আশা করে।",
          "কয়েকটি row-এর ওপর “Index Scan” ভালো খবর। বড় table-এর ওপর “Seq Scan” লাল পতাকা। <code>EXPLAIN ANALYZE</code> query চালিয়ে আসল সময় রিপোর্ট করে।",
        ],
        callout: "বেশির ভাগ database একটি slow-query log-ও রাখে। সেখান থেকে শুরু করুন: এটি তালিকাভুক্ত করে কোন query গুলো আসলে আপনার সময় খাচ্ছে।",
        changes: ["+ Query পরিকল্পনা দেখানো হয়েছে", "− ব্যবহার না হওয়া country index ফেলে দেওয়া হয়েছে"],
      },
      {
        short: "Covering",
        title: "Covering index: table এড়িয়ে যান",
        body: [
          "Login page-এর শুধু user-এর নাম আর id লাগে। Index যদি ওই column গুলোও জমা রাখে, database শুধু index থেকেই উত্তর দিতে পারে — এটি কখনো table page গুলোতে যায় না।",
          "এটাই একটি <span class=\"term\">covering index</span>। Lookup গুলো table-এ না পৌঁছে branch গুলোতেই থামতে দেখুন।",
        ],
        callout: "PostgreSQL-এ: CREATE INDEX ON users (email) INCLUDE (id, name)। এটি index বড় করে, তাই শুধু hot query কভার করুন।",
        changes: ["~ Index-এ id আর name অন্তর্ভুক্ত", "− এই query-র জন্য table lookup"],
      },
      {
        short: "Recap",
        title: "Recap",
        body: [
          "<ul class=\"takeaways\"><li>Index ছাড়া, একটি lookup <b>প্রতিটি row scan করে</b>।</li><li>একটি <b>B-tree</b> index মুষ্টিমেয় page read-এ যেকোনো row খুঁজে পায়।</li><li>প্রতিটি index <b>প্রতিটি write</b>-এ কাজ যোগ করে — যা query করেন তা index করুন।</li><li>Composite index <b>সবচেয়ে বাঁ column থেকে</b> কাজ করে।</li><li>সামনে wildcard, function আর <b>কম selectivity</b> index-কে হারায় — <b>EXPLAIN</b> দিয়ে যাচাই করুন।</li></ul>",
        ],
        callout: "এরপর: <b>Storage Engine</b> — database আসলে write নিয়ে কী করে, আর কিছু কেন read-এর জন্য আর অন্যরা write-এর জন্য তৈরি।",
      },
    ],
  },
  "storage-engines": {
    goals: [
      "“Saved” কেন write-ahead log লাগে",
      "fsync, group commit আর checkpoint",
      "B-tree engine কীভাবে পড়ে আর লেখে",
      "LSM-tree: memtable, SSTable, Bloom filter, compaction",
      "বাছাই: B-tree নাকি LSM, row নাকি column",
    ],
    steps: [
      {
        short: "দুটো জায়গা",
        title: "Memory আর disk",
        body: [
          "একটি database server-এর data রাখার দুটো জায়গা আছে। <b>Memory</b> দ্রুত — একটি বদল nanosecond নেয় — কিন্তু process থামলে তার ভেতরের সবকিছু অদৃশ্য হয়ে যায়। <b>Disk</b> crash বা power cut টিকে যায়, কিন্তু একটি write-কে সত্যিই device-এ আছে বলে নিশ্চিত করা (<code>fsync</code>) হাজার গুণ ধীর।",
          "একটি <span class=\"term\">storage engine</span> হলো database-এর সেই অংশ যা ঠিক করে কী কোথায় যাবে, আর কখন। প্রতিটি design একটি প্রশ্নের আলাদা উত্তর: একসঙ্গে memory-র গতি আর disk-এর নিরাপত্তা কীভাবে পাবেন?",
        ],
        callout: "Table গুলো নির্দিষ্ট-আকারের <b>page</b> হিসেবে জমা থাকে — সাধারণত 8 বা 16 KB, প্রতিটিতে ডজন ডজন row। Engine সম্প্রতি ব্যবহৃত page গুলো memory-তে রাখে আর বাকিগুলো চাহিদামতো disk থেকে পড়ে।",
      },
      {
        short: "Crash",
        title: "দ্রুত আর ভুল: প্রথমে memory, disk যখন খুশি",
        body: [
          "সবচেয়ে সরল engine: memory-তে page বদলান, “saved” বলে উত্তর দিন, আর প্রতি কয়েক সেকেন্ডে বদলানো page গুলো background-এ disk-এ copy করুন। Write গুলো ঝলকানি-দ্রুত।",
          "তারপর power যায়। শেষ background copy-র পর থেকে বদলানো সবকিছু হারিয়ে যায় — এমনকি customer-দের বলা হয়ে গেছে এমন order-ও। আরও খারাপ, power মরার মুহূর্তে অর্ধেক-লেখা একটি page এখন আবর্জনা: একটি <span class=\"term\">torn page</span>।",
        ],
        callout: "“Saved”-এর মানে হতে হবে “crash টিকে যায়”। এটাই ACID-এর D — <b>durability</b>।",
        changes: ["+ Memory update হলেই “saved” বলে উত্তর", "− Power cut: শেষ কয়েক সেকেন্ডের write হারানো", "− একটি অর্ধেক-লেখা page নষ্ট"],
      },
      {
        short: "আগে লিখে রাখুন",
        title: "আগে লিখে রাখুন: write-ahead log",
        body: [
          "স্পষ্ট fix — উত্তর দেওয়ার আগে প্রতিটি বদলানো page disk-এ ঠেলে দেওয়া — নিরাপদ কিন্তু যন্ত্রণাদায়ক ধীর: একটি 100-byte row save করতে random জায়গায় পুরো 8 KB page আবার লেখা।",
          "তার বদলে, বদলটা কয়েক byte-এ বর্ণনা করে একটি log file-এর শেষে <b>append</b> করুন, উত্তর দেওয়ার আগে সেটা disk-এ জোর করে লিখুন। এটাই <span class=\"term\">write-ahead log</span> (WAL)। একটি file-এর শেষে append করা disk-এর সবচেয়ে দ্রুত কাজ। Page গুলো নিজে memory-তে বদলানো হয় আর অবসরে পরে copy করে বের করা হয়।",
          "<small>দেখানো গতি একটি সাধারণ SSD-র জন্য। আপনারগুলো আলাদা হবে; design গুলোর মধ্যেকার অনুপাত বদলাবে না।</small>",
        ],
        callout: "Crash-এর পর engine log replay করে ঠিক সেই অবস্থা আবার বানায় যা এটি প্রতিশ্রুতি দিয়েছিল — পথে যেকোনো torn page মেরামত করে। Log-ই সত্য; page গুলো তার সুবিধাজনক সারাংশ।",
        changes: ["+ Write-ahead log: append, তারপর fsync", "~ “Saved” শুধু log entry disk-এ গেলেই", "~ Data page গুলো পরে, background-এ copy করে বের করা হয়"],
      },
      {
        short: "কতটা নিশ্চিত?",
        title: "কেস: “saved” কতটা নিশ্চিত?",
        body: [
          "Log disk-এ জোর করে লেখা SSD-তে millisecond-এর ভগ্নাংশ নেয়, আর default হিসেবে এটি প্রতি transaction-এ একবার ঘটে। প্রতি সেকেন্ডে হাজার হাজার commit হলে, ওই একটি ধাপই সীমা হয়ে ওঠে।",
          "<span class=\"term\">Group commit</span> free-তে সাহায্য করে: একই মুহূর্তে আসা transaction গুলো একটি fsync ভাগ করে। এর বাইরে একটি dial আছে। বেশির ভাগ database timer-এ sync করতেও পারে — প্রতি 100 ms, অথবা প্রতি সেকেন্ড — throughput গুণ করে, আর মেনে নেয় যে crash শেষ মুহূর্তের “saved” write গুলো হারাবে।",
        ],
        callout: "আপনার dial কোথায় সেট করা তা জানুন। Append-only mode-এ Redis default হিসেবে প্রতি সেকেন্ডে একবার sync করে; <code>synchronous_commit = off</code> সহ PostgreSQL আর <code>innodb_flush_log_at_trx_commit = 2</code> সহ MySQL দুটোই power cut-এর আগের শেষ মুহূর্ত হারাতে পারে।",
        changes: ["+ Group commit: অনেক transaction, একটি fsync", "~ Write: প্রতি সেকেন্ডে 5,000 → 40,000", "~ ঐচ্ছিক: timer-এ sync — দ্রুত, কিন্তু crash শেষ মুহূর্ত হারায়"],
      },
      {
        short: "Checkpoint",
        title: "Log চিরকাল বাড়তে পারে না",
        body: [
          "একা ছেড়ে দিলে log সীমাহীন বাড়ত, আর crash থেকে সেরে ওঠা মানে দিনের বেলার log replay করা। তাই প্রতি কয়েক মিনিটে engine একটি <span class=\"term\">checkpoint</span> নেয়: এটি সব বদলানো page data file-এ copy করে, নোট করে “এখান পর্যন্ত সবকিছু page গুলোতে নিরাপদে আছে”, আর পুরনো log ফেলে দেয়।",
          "Recovery তারপর শুধু শেষ checkpoint-এর পর লেখা log replay করে — সেকেন্ড থেকে কয়েক মিনিটের কাজ।",
        ],
        callout: "Checkpoint হলো ছড়ানো page write-এর একটি burst। Database সেগুলোকে সময় জুড়ে ছড়িয়ে দেয়; তাল মেলাতে না পারলে, সেটা আপনি পর্যায়ক্রমিক latency spike হিসেবে দেখেন।",
        changes: ["+ Checkpoint: বদলানো page বের করে copy করুন, log ছাঁটুন", "~ Crash recovery শুধু checkpoint-পরবর্তী log replay করে"],
      },
      {
        short: "B-tree",
        title: "ক্লাসিক engine: page আর B-tree, জায়গাতেই update",
        body: [
          "আমরা সবে যে design বানালাম সেটাই PostgreSQL, MySQL (InnoDB), SQL Server আর Oracle-এর ভেতরের design। Data নির্দিষ্ট-আকারের page-এ থাকে, <b>B-tree</b> দিয়ে খুঁজে পাওয়া যায় (দেখুন <em>Indexes</em>) — কিছু engine-এ table নিজেই একটি। একটি row বদলাতে, engine তার page খুঁজে পায় আর ওই page <em>জায়গাতেই</em> বদলায়, নিরাপত্তার জন্য log সহ।",
          "এটি read-এ চমৎকার। যেকোনো row তিন বা চারটি page read দূরে — সাধারণত সরাসরি memory থেকে — আর প্রতিবেশী key গুলো প্রতিবেশী page-এ বসে, তাই range scan সস্তা।",
        ],
        callout: "প্রতিটি row-এর একটি copy, জানা address-এ। এটাই read-কে পূর্বানুমেয় করে — আর কেন প্রতিটি write-কে গিয়ে ওই address খুঁজতে হয়।",
        changes: ["~ Read: 3–4টি page, বেশির ভাগ memory থেকে", "~ Write: page খুঁজুন, জায়গাতেই বদলান"],
      },
      {
        short: "Firehose",
        title: "কেস: write-এর firehose",
        body: [
          "এবার workload বদলায়: sensor reading, chat message, click event — প্রতি সেকেন্ডে 200,000 ছোট write, প্রতিটি আলাদা key-এর জন্য। প্রতিটিই আলাদা page-এ গিয়ে পড়ে। Memory বদলানো page-এ ভরে যায়, আর প্রতিটাকে শেষে disk-এ নিজের জায়গায় ফেরত লিখতে হয়: কয়েক byte বদলের জন্য পুরো একটি page।",
          "Log সহজে তাল মেলায়, কারণ এটি sequential। <b>ছড়ানো page write</b> গুলো মেলায় না। Checkpoint পিছিয়ে পড়ে, আর write throughput সীমাবদ্ধ হয় disk কত দ্রুত random write করতে পারে তাতে।",
        ],
        callout: "এটাই <b>write amplification</b>: 100 byte জমা রাখতে একটি log record প্লাস 8 KB page write খরচ হয়। Write-heavy workload-এ disk শেষে আপনি আসলে জমা রাখেন তার চেয়ে দশ গুণ বেশি byte লিখতে পারে।",
        changes: ["~ Workload: প্রতি সেকেন্ডে 200,000 ছোট write, ছড়ানো key", "− প্রতিটি page dirty · checkpoint পিছিয়ে পড়ে", "~ Throughput প্রতি সেকেন্ডে প্রায় 40,000 write-এ আটকে"],
      },
      {
        short: "LSM-tree",
        title: "কখনো জায়গাতে update নয়: LSM-tree",
        body: [
          "একটি আলাদা design এই ধারণা ফেলে দেয় যে প্রতিটি row-এর একটি বাড়ি আছে। একটি write log-এ আর memory-তে একটি sorted কাঠামোতে যায়, <span class=\"term\">memtable</span>। শুধু এটুকুই — খোঁজার মতো কোনো page নেই।",
          "Memtable ভরে গেলে সেটি একবারে disk-এ একটি অপরিবর্তনীয়, sorted file হিসেবে লেখা হয় — একটি <span class=\"term\">SSTable</span> — আর একটি তাজা memtable শুরু হয়। প্রতিটি disk write sequential। এটাই <span class=\"term\">log-structured merge tree</span> (LSM): Cassandra, HBase, ScyllaDB আর RocksDB-এর পেছনের design, যে engine অনেক অন্য database embed করে।",
        ],
        callout: "Update মানে শুধু একই key-সহ একটি নতুন entry; delete হলো <b>tombstone</b> নামের একটি চিহ্ন। Disk-এ ইতিমধ্যে থাকা কিছুই কখনো বদলানো হয় না।",
        changes: ["~ Memory-তে page → memtable (sorted)", "+ ভরা memtable একটি sorted file হিসেবে flush করা হয়", "~ সব disk write sequential · প্রতি সেকেন্ডে 200,000 write"],
      },
      {
        short: "Key খুঁজুন",
        title: "কেস: আমার key কোথায়?",
        body: [
          "এখন পড়াই কঠিন অংশ। কোনো key-এর সর্বনতুন মান memtable-এ থাকতে পারে, অথবা যেকোনো SSTable-এ। নতুন থেকে পুরনোর ক্রমে সেগুলো যাচাই করুন: অনেক আগের লেখা key — অথবা মোটেও নেই এমন একটি — প্রতিটি file-এ খোঁজের দাম দেয়।",
          "দুটো trick read বাঁচায়। প্রতিটি SSTable একটি <b>Bloom filter</b> বহন করে (দেখুন <em>Caching</em>) যা disk না ছুঁয়েই “নিশ্চিতভাবে এই file-এ নেই” উত্তর দেয়, আর প্রতিটি key range কোথা থেকে শুরু তার একটি ছোট index। একটি সাধারণ lookup তারপর মাত্র একটি file থেকে পড়ে।",
        ],
        callout: "B-tree read সরল রাখতে write সময়ে দাম দেয়। LSM-tree write সরল রাখে আর read সময়ে দাম দেয়। প্রতিটি storage engine ওই লাইনের কোথাও বসে।",
        changes: ["− একটি lookup-কে হয়তো প্রতিটি SSTable যাচাই করতে হয়", "+ প্রতি file-এ একটি Bloom filter আর একটি ছোট index", "~ বেশির ভাগ lookup একটি মাত্র file পড়ে"],
      },
      {
        short: "Compaction",
        title: "Compaction: background-এ গুছিয়ে রাখা",
        body: [
          "File জমে ওঠে, আর পুরনো গুলো এমন মানে ভরা যা এরপর থেকে overwrite বা delete হয়ে গেছে। তাই একটি background process <b>merge</b> করতে থাকে SSTable গুলোকে: কয়েকটি sorted file পড়ুন, একটি নতুন sorted file লিখুন যা প্রতিটি key-এর শুধু সর্বনতুন মান রাখে, input গুলো মুছে ফেলুন।",
          "এটাই <span class=\"term\">compaction</span>। এটি সীমিত করে কয়টি file একটি read-কে বিবেচনা করতে হয়, আর জায়গা ফিরিয়ে দেয়। এটি design-এর দামও: প্রতিটি byte তার জীবনে কয়েকবার আবার লেখা হয়, আর compaction live traffic-এর সঙ্গে disk-এর জন্য প্রতিযোগিতা করে।",
        ],
        callout: "Write যদি compaction-কে ছাড়িয়ে যায়, file জমে ওঠে, read ধীর হয় আর disk ভরে যায়। Compaction backlog দেখা LSM database চালানোর প্রথম নিয়ম।",
        changes: ["+ Compaction তিনটি file merge করে একটিতে", "− Overwrite হওয়া মান আর tombstone ফেলে দেওয়া হয়", "~ প্রতিটি read-এ বিবেচনা করার file কম"],
      },
      {
        short: "বাছাই",
        title: "B-tree নাকি LSM?",
        body: [
          "<table class=\"compare\"><thead><tr><th></th><th>B-tree</th><th>LSM-tree</th></tr></thead><tbody><tr><td>Write</td><td>ছড়ানো page update</td><td>Sequential append</td></tr><tr><td>Read</td><td>কয়েকটি page, পূর্বানুমেয়</td><td>কয়েকটি file; filter সাহায্য করে</td></tr><tr><td>জায়গা</td><td>Page আংশিক খালি থাকে</td><td>সংকুচিত, ভালো compress হয়</td></tr><tr><td>Background</td><td>Checkpoint</td><td>Compaction</td></tr><tr><td>পাওয়া যায়</td><td>PostgreSQL, MySQL</td><td>Cassandra, RocksDB</td></tr></tbody></table>",
          "Read-heavy, range query আর transaction সহ: একটি B-tree। Write-heavy, বিশাল আর বেশির ভাগ append করা: একটি LSM-tree। কয়েকটি নতুন SQL database — CockroachDB, TiDB, MyRocks — LSM engine-এর ওপরে SQL বসায়।",
        ],
        callout: "আপনি কদাচিৎ সরাসরি একটি storage engine বাছেন; আপনি একটি database বাছেন আর তার engine উত্তরাধিকারে পান। নিচে কোনটি আছে জানা load-এর অধীনে এটি কীভাবে আচরণ করে তার বেশির ভাগ ব্যাখ্যা করে।",
      },
      {
        short: "Column",
        title: "কেস: row নাকি column?",
        body: [
          "আরেকটি অক্ষ। এখন পর্যন্ত দুটো engine-ই প্রতিটি <b>row</b> একসঙ্গে রাখে — পুরো record আনা বা বদলালে আদর্শ। কিন্তু একজন analyst দুই billion row জুড়ে <code>SELECT SUM(price) FROM orders</code> চান, আর row store-কে একটি যোগ করতে প্রতিটি row-এর সব 40টি column পড়তে হয়।",
          "একটি <span class=\"term\">column store</span> প্রতিটি column নিজের file-এ রাখে। Query শুধু <code>price</code> পড়ে — data-র চল্লিশ ভাগের এক ভাগ — আর যেহেতু একই ধরনের মান পাশাপাশি বসে, এটি কয়েক গুণ compress হয়। এভাবেই BigQuery, Snowflake, Redshift আর ClickHouse-এর মতো warehouse সেকেন্ডে কোটি কোটি row scan করে।",
        ],
        callout: "Row store app-কে পরিবেশন করে: অনেক ছোট read আর write। Column store analytics-কে পরিবেশন করে: কয়েকটি বিশাল scan। এজন্যই data একটা থেকে আরেকটায় copy করা হয় — দেখুন <em>Batch ও Stream Processing</em>।",
        changes: ["+ Analytics query: 2 billion row-এর ওপর SUM(price)", "− Row store: প্রতিটি row-এর প্রতিটি column পড়া হয়", "+ Column store: 40টির 1টি column"],
      },
      {
        short: "Recap",
        title: "Recap",
        body: [
          "<ul class=\"takeaways\"><li>Memory দ্রুত আর ভুলো; disk টেকসই আর ধীর। Storage engine দুটোকে জোড়ে।</li><li><b>Write-ahead log</b> “saved”-কে সত্যি করে: append, fsync, তারপর উত্তর।</li><li>কতবার <b>fsync</b> করেন তা durability-র একটি dial — আপনারটা কোথায় সেট করা তা জানুন।</li><li><b>B-tree</b> page জায়গাতেই update করে: পূর্বানুমেয় read, ছড়ানো write।</li><li><b>LSM-tree</b> শুধু append করে: দ্রুত write, compaction আর কঠিন read দিয়ে তার দাম।</li><li><b>Column store</b> শুধু query-র লাগা column গুলো পড়ে analytics পরিবেশন করে।</li></ul>",
        ],
        callout: "এরপর: <b>Replication</b> — একটি database server যখন সব read নিতে পারে না, অথবা মারা যেতে পারে তখন কী করবেন।",
      },
    ],
  },
  "replication": {
    goals: [
      "Leader, follower আর replication log",
      "Replica দিয়ে read scale করা",
      "Replication lag আর read-your-writes",
      "Leader মারা গেলে failover",
      "Analytics replica, backup আর replication-এর ধরন",
    ],
    steps: [
      {
        short: "একটি DB",
        title: "একটি database, সবকিছু করছে",
        body: [
          "প্রতিটি read আর প্রতিটি write একটি মাত্র database server-এ যায়। এটি 90% ব্যস্ত — আর তার বেশির ভাগই read: product page, profile, feed।",
          "এটি একটি single point of failure-ও: এটি মারা গেলে, সবকিছু মারা যায়।",
        ],
        callout: "বেশির ভাগ app লেখার চেয়ে অনেক বেশি পড়ে — প্রায়ই প্রতি write-এ 10 বা 100টি read।",
      },
      {
        short: "Copy রাখুন",
        title: "Copy রাখুন: leader আর follower",
        body: [
          "দুটো <span class=\"term\">follower</span> (replica) যোগ করুন। <span class=\"term\">Leader</span> এখনো প্রতিটি write নেয়, আর replication log দিয়ে প্রতিটি বদল follower গুলোতে পাঠায়।",
          "প্রতিটি follower বদল গুলো replay করে আর শেষে একই data পায়।",
        ],
        callout: "Primary/replica বা master/slave-ও বলে। PostgreSQL, MySQL, MongoDB আর বেশির ভাগ অন্য database-এ অন্তর্নির্মিত।",
        changes: ["+ দুটো follower", "+ Leader থেকে replication stream"],
      },
      {
        short: "Read replica",
        title: "Follower গুলোতে read পাঠান",
        body: [
          "এখন app <b>read</b> গুলো follower গুলোতে পাঠায় আর শুধু <b>write</b> গুলো leader-এ। Read ক্ষমতা দ্বিগুণ হয় — দুটো machine এখন শুধু read করে — আর leader 30%-এ ঠান্ডা হয়ে যায়।",
          "আরও read লাগবে? আরেকটি follower যোগ করুন।",
        ],
        callout: "এটি read-heavy app-এর জন্য চমৎকার কাজ করে। এটি write-heavy গুলোকে সাহায্য করে না — প্রতিটি write এখনো একটি মাত্র leader-এর মধ্য দিয়ে যায়।",
        changes: ["~ Read → follower গুলো", "~ Write → শুধু leader", "~ Leader CPU: 90% → 30%"],
      },
      {
        short: "Lag",
        title: "Copy পিছিয়ে থাকে",
        body: [
          "Replication সাধারণত <span class=\"term\">asynchronous</span>: leader একটি write এসে সঙ্গে সঙ্গে নিশ্চিত করে আর মুহূর্ত পরে follower গুলোতে পাঠায়।",
          "Alice নিজের নাম বদলায়, তারপর তার profile reload করে। Read-টি এমন follower-এ গিয়ে পড়ে যা এখনো ধরে ওঠেনি — সে তার <b>পুরনো</b> নাম দেখে আর ভাবে save ব্যর্থ হয়েছে।",
        ],
        callout: "Lag সাধারণত millisecond, কিন্তু load-এর অধীনে সেকেন্ড বা মিনিট পর্যন্ত বাড়তে পারে।",
        changes: ["+ Alice একটি নতুন নাম লেখে", "− Follower এখনো পুরনোটা ধরে রেখেছে"],
      },
      {
        short: "নিজের লেখা পড়ুন",
        title: "নিজের write নিজে পড়ুন",
        body: [
          "একটি সাধারণ fix: কেউ লেখার কয়েক সেকেন্ড পর, <em>তার</em> read গুলো leader-এ পাঠান। বাকি সবাই follower ব্যবহার করতে থাকে।",
          "অন্য বিকল্প <span class=\"term\">synchronous</span> replication: leader “saved” বলার আগে একটি follower-এর নিশ্চিত করার অপেক্ষা করে। কোনো lag নেই — কিন্তু ধীর write, আর ওই follower down থাকলে সেগুলো থেমে যায়।",
        ],
        callout: "হারাতে পারেন না এমন data-র জন্য, একটি সাধারণ সেটআপ হলো একটি synchronous follower (নিরাপত্তার জন্য) আর বাকিগুলো asynchronous (গতির জন্য)। অনেক system পুরোপুরি asynchronous থেকে যায় আর crash-এ শেষ মুহূর্তের write হারানো মেনে নেয়।",
        changes: ["~ Alice-এর read → 5 সেকেন্ড leader-এ", "~ সে তার নতুন নাম দেখে"],
      },
      {
        short: "Leader মারা যায়",
        title: "Leader মারা যায়",
        body: [
          "Leader crash করে। Read গুলো কাজ করতে থাকে — follower গুলোতে এখনো data আছে — কিন্তু প্রতিটি write এখন ব্যর্থ হয়। কেউ sign up, post বা pay করতে পারে না।",
        ],
        callout: "Follower আপনার read রক্ষা করে। Write-এর একটি নতুন leader লাগে।",
        changes: ["− Leader down", "− Write গুলো ব্যর্থ হচ্ছে"],
      },
      {
        short: "Failover",
        title: "Failover: একটি follower-কে উন্নীত করুন",
        body: [
          "<span class=\"term\">Failover</span>: সবচেয়ে হালনাগাদ follower leader-এ উন্নীত হয়, app তার write সেখানে নির্দেশ করে, আর অন্য follower সেখান থেকে replicate করে। বাড়তি জায়গা ফিরিয়ে আনতে একটি তাজা follower যোগ করা হয়।",
          "Write গুলো সেকেন্ড থেকে এক মিনিটের মধ্যে আবার শুরু হয়। পুরনো leader এখনো পাঠায়নি এমন যেকোনো write হারিয়ে যেতে পারে — একটি follower synchronous রাখার আরেকটি কারণ।",
          "কঠিন অংশ নিশ্চিত হওয়া যে leader <em>মরেই</em> গেছে। সেটি শুধু ধীর বা বিচ্ছিন্ন থাকলে, এখন আপনার দুটো leader দুটোই write নিচ্ছে — <span class=\"term\">split brain</span>। এটি নিরাপদে করা majority vote নেয়: দেখুন <em>Consensus ও Leader Election</em>।",
        ],
        callout: "Standby load balancer-এর একই ধারণা: একটি বাড়তি যা দখল নেয়। Managed database এটি স্বয়ংক্রিয় করে।",
        changes: ["− পুরনো leader সরানো হয়েছে", "~ Follower leader-এ উন্নীত", "+ নতুন follower"],
      },
      {
        short: "Report",
        title: "কেস: 20 মিনিটের report",
        body: [
          "Finance team একটি মাসিক report চালায় — বছরের বছরের order scan করা 20 মিনিটের একটি query। তারা সেটি একটি follower-এ নির্দেশ করে, আর ওই follower, যা app-এর read-ও পরিবেশন করে, গিয়ে থামে আর মিনিটের পর মিনিট পিছিয়ে পড়ে।",
          "Fix: একটি নিবেদিত <b>analytics replica</b> যেখান থেকে app কখনো পড়ে না। ভারী query সেখানে যত খুশি ধীর হতে পারে।",
        ],
        callout: "বড় scale-এ, বিশাল scan-এর জন্য তৈরি একটি আলাদা analytics warehouse-এ (BigQuery, Snowflake, Redshift) data copy করুন।",
        changes: ["+ Analytics replica, app-এর read pool-এর বাইরে", "~ Report গুলো আর app-কে ধীর করে না"],
      },
      {
        short: "Backup নয়",
        title: "কেস: WHERE ছাড়া migration",
        body: [
          "একটি deploy একটি migration চালায় যার <code>WHERE</code> নেই: <code>UPDATE users SET email = NULL</code>। Leader মেনে চলে — আর replication এক সেকেন্ডের মধ্যে বিশ্বস্তভাবে ভুলটা প্রতিটি follower-এ copy করে।",
          "Replica আপনাকে একটি <em>machine</em> ব্যর্থ হওয়া থেকে রক্ষা করে, একটি খারাপ write থেকে নয়। তার জন্য <span class=\"term\">backup</span> লাগে: একটি রাতের snapshot প্লাস archive করা write log, যা একসঙ্গে database-কে যেকোনো বেছে নেওয়া মুহূর্তে যেমন ছিল তেমন আবার বানাতে পারে — <span class=\"term\">point-in-time recovery</span>।",
        ],
        callout: "কখনো restore করেননি এমন backup একটি আশা, backup নয়। Restore অনুশীলন করুন, আর জানুন একটিতে কতক্ষণ লাগে।",
        changes: ["− খারাপ migration একটি column খালি করে দেয়", "− প্রতিটি replica ক্ষতিটা copy করে", "+ রাতের snapshot + write-log archive", "~ ভুলের এক মিনিট আগে, 14:02-এ restore করুন"],
      },
      {
        short: "ধরন",
        title: "Replication-এর তিনটি উপায়",
        body: [
          "এখন পর্যন্ত সবকিছু ছিল <b>single-leader</b>: একজন writer, অনেক reader। এটি সরল আর বেশির ভাগ SQL database এটাই করে।",
          "<b>Multi-leader</b> প্রতিটি region-এ একটি leader রাখে যাতে write স্থানীয় থাকে — দুটো region একই row-এ সম্পাদনা করলে conflict-এর দামসহ। <b>Leaderless</b> system (Cassandra, Riak, ScyllaDB — “Dynamo-style” database গুলো) একসঙ্গে কয়েকটি copy-তে লেখে আর কয়েকটি থেকে পড়ে — CAP lesson-এর quorum গুলো।",
        ],
        callout: "Conflict সামলানোর বোঝা নেওয়ার জন্য একটি নির্দিষ্ট কারণ (বৈশ্বিক write, চরম availability) না থাকা পর্যন্ত single-leader পছন্দ করুন।",
      },
      {
        short: "Recap",
        title: "Recap",
        body: [
          "<ul class=\"takeaways\"><li>একটি <b>leader</b> write নেয় আর সেগুলো <b>follower</b> গুলোতে stream করে।</li><li>Follower গুলো <b>read scale করে</b> আর machine হারানো টিকে যায়।</li><li>Async replica <b>পিছিয়ে থাকে</b>: user লেখার ঠিক পরেই তার read leader-এ route করুন।</li><li>Leader মারা গেলে, একটি follower-এ <b>fail over</b> করুন।</li><li>ভারী <b>analytics</b> নিজের replica-তে রাখুন।</li><li>Replica <b>backup নয়</b>: snapshot রাখুন আর সেগুলো restore অনুশীলন করুন।</li></ul>",
        ],
        callout: "এরপর: <b>Sharding</b> — এমনকি leader-ও যখন write-এর সঙ্গে তাল মেলাতে পারে না।",
      },
    ],
  },
  "sharding": {
    goals: [
      "Replica গুলো write-এ কেন সাহায্য করে না",
      "Shard key: range বনাম hash",
      "Hot key: celebrity সমস্যা",
      "Cross-shard query-র দাম",
      "Shard যোগ করা কেন যন্ত্রণাদায়ক",
    ],
    steps: [
      {
        short: "অনেক বড়",
        title: "একটি machine-এর জন্য অনেক বড়",
        body: [
          "Users database-টি 20 TB হয়ে গেছে আর প্রতি সেকেন্ডে 40,000টি write নেয়। Follower গুলো read-এ সাহায্য করত — কিন্তু প্রতিটি <b>write</b>-কে এখনো একটি মাত্র leader-এর মধ্য দিয়ে যেতে হয়, আর সব data-কে তার disk-এ ধরতে হয়।",
          "আপনি ইতিমধ্যে সবচেয়ে বড় machine-এ আছেন, আর প্রতিটি backup, restore বা নতুন replica এখন copy হতে দিনের সেরা ভাগ সময় নেয়।",
        ],
        callout: "Replication সব data সর্বত্র copy করে। Write আর storage scale করতে, data নিজেকেই ভাগ করতে হয়।",
      },
      {
        short: "Range ধরে ভাগ করুন",
        title: "Data ভাগ করুন: sharding",
        body: [
          "<span class=\"term\">Sharding</span> একটি বড় database-কে কয়েকটি ছোটটিতে ভাগ করে — <b>shard</b> — প্রতিটি data-র একটি অংশ ধরে রাখে আর write-এর একটি অংশ নেয়।",
          "একটি <span class=\"term\">shard key</span> ঠিক করে প্রতিটি row কোথায় থাকে। এখানে: user id-এর range ধরে। App (বা একটি router) range খুঁজে প্রতিটি query সঠিক shard-এ পাঠায়।",
        ],
        callout: "প্রতিটি shard সাধারণত replicate-ও করা হয়: shard write scale করে, shard-এর ভেতরের follower গুলো read scale করে আর ব্যর্থতা টিকে যায়।",
        changes: ["+ 4টি shard", "~ Shard key: user_id-এর range", "~ প্রতি shard-এ write: 40,000 → 10,000 / সেকেন্ড"],
      },
      {
        short: "Hot spot",
        title: "Range hot spot তৈরি করে",
        body: [
          "User id সময় ধরে বাড়ে, তাই প্রতিটি নতুন signup শেষ range-এই গিয়ে পড়ে। নতুন user গুলো সবচেয়ে সক্রিয়ও — আর shard D বেশির ভাগ write পায় যখন A প্রায় idle বসে থাকে।",
          "একই ঘটে তারিখ বা বর্ণমালার নাম নিয়ে: ক্রমে আসা data একটি shard-এ জমে ওঠে।",
          "Range-partitioned database (Bigtable, HBase, CockroachDB) ব্যস্ত range-কে স্বয়ংক্রিয়ভাবে দুভাগে ভাগ করে এটি নরম করে — কিন্তু সবসময় “শেষে” গিয়ে পড়া write গুলো সরলভাবে শেষ range-কেই অনুসরণ করে।",
        ],
        callout: "Shard key-কে data আর traffic দুটোই ছড়াতে হবে।",
        changes: ["~ Shard D: write-এর 78%", "~ Shard A: 7%"],
      },
      {
        short: "Hash করুন",
        title: "Key hash করুন",
        body: [
          "Range-এর বদলে, key-কে একটি hash function-এর মধ্য দিয়ে চালান আর ভাগশেষ নিন: <code>shard = hash(user_id) % 4</code>।",
          "পরপর id গুলো অসম্পর্কিত shard-এ ছড়িয়ে যায়, তাই নতুন user-রা — আর তাদের traffic — সমানভাবে ছড়ায়।",
        ],
        callout: "Hashing range query হারায় (“id 1–1000-ওয়ালা সব user” এখন প্রতিটি shard ছোঁয়)। সাধারণত সূক্ষ্ম বিনিময়।",
        changes: ["~ Shard key: hash(user_id) % 4", "~ সবচেয়ে ব্যস্ত shard: 78% → 25%"],
      },
      {
        short: "Celebrity",
        title: "কেস: celebrity",
        body: [
          "Hashing <em>key</em> গুলো সমানভাবে ছড়ায়, traffic নয়। 50 million follower-ওয়ালা একজন pop star shard C-তে থাকে যেকোনো অন্যের মতো — আর তাদের profile-এর প্রতিটি view, তাদের post-এর প্রতিটি like, সেখানেই গিয়ে পড়ে।",
          "A, B আর D ঠিক থাকলেও shard C গলে যাচ্ছে। এটাই একটি <span class=\"term\">hot key</span>, যাকে মাঝে মাঝে celebrity সমস্যা বলা হয়।",
        ],
        callout: "কোনো shard key এমন একটি key ঠিক করতে পারে না যা এক machine সামলাতে পারে তার চেয়ে বেশি জনপ্রিয়।",
        changes: ["+ Shard C-তে একজন অত্যন্ত জনপ্রিয় user", "~ Shard C: traffic-এর 70%"],
      },
      {
        short: "Key ভাগ করুন",
        title: "সেটা cache করুন, অথবা ভাগ করুন",
        body: [
          "যে key <b>read</b>-এ hot, সেটাকে shard-এর সামনে একটি cache-এ (বা অনেক cache replica-তে) রাখুন — বেশির ভাগ profile view কখনো সেখানে পৌঁছায় না।",
          "যে key <b>write</b>-এ hot, যেমন pop star-এর like counter, সেটা ভাগ করুন: random-ভাবে <code>likes:42#0</code> … <code>likes:42#7</code>-এ লিখুন, shard জুড়ে ছড়িয়ে, আর পড়ার সময় যোগ করুন।",
        ],
        callout: "প্রতিদিন এর মুখোমুখি হওয়া system (social network, ticket বিক্রি) তাদের সেরা key গুলোকে বিশেষভাবে দেখে — স্বয়ংক্রিয়ভাবে ধরা পড়ে, ইচ্ছে করে সামলানো হয়।",
        changes: ["+ Hot read cache থেকে পরিবেশিত", "+ likes:42 8টি sub-key-তে ভাগ করা", "~ সবচেয়ে ব্যস্ত shard: 70% → 27%"],
      },
      {
        short: "Cross-shard",
        title: "সব shard জুড়ে থাকা query",
        body: [
          "একজন user খোঁজা দ্রুত: id hash করুন, একটি shard জিজ্ঞেস করুন। কিন্তু “follower দিয়ে সেরা 10 জন user” user ধরে key করা নয় — app-কে <b>প্রতিটি</b> shard জিজ্ঞেস করে উত্তর মেলাতে হয়।",
          "এই <span class=\"term\">scatter–gather</span> query গুলো সবচেয়ে ধীর shard-এর মতো ধীর, আর shard জুড়ে join কঠিন।",
        ],
        callout: "এমন shard key বাছুন যা আপনার সবচেয়ে গুরুত্বপূর্ণ query গুলোর সঙ্গে মেলে — আদর্শভাবে সেগুলো কখনোই একটির বেশি shard ছোঁয় না।",
        changes: ["+ একটি query → সব 4টি shard", "~ উত্তর সবচেয়ে ধীরটার জন্য অপেক্ষা করে"],
      },
      {
        short: "Shard যোগ করুন",
        title: "Shard যোগ করলে প্রায় সবকিছু সরে যায়",
        body: [
          "Shard গুলো ভরে যায়, তাই আপনি পঞ্চমটি যোগ করেন। কিন্তু <code>hash % 4</code> হয়ে যায় <code>hash % 5</code> — আর user-দের প্রায় <b>80%</b>-এর জন্য ভাগশেষ বদলে যায়।",
          "System traffic পরিবেশন করতে থাকলেও টেরাবাইট shard-এর মধ্যে সরতে হয়।",
        ],
        callout: "hash % N হলে, N বদলানো প্রায় প্রতিটি key reshuffle করে। পরের lesson ঠিক এটাই ঠিক করে।",
        changes: ["+ Shard E", "~ hash % 4 → hash % 5", "− প্রায় 80% row সরতে হবে"],
      },
      {
        short: "Recap",
        title: "Recap",
        body: [
          "<ul class=\"takeaways\"><li><b>Sharding</b> data আর write machine জুড়ে ভাগ করে।</li><li><b>Shard key</b> ঠিক করে row কোথায় থাকে — তাকে load সমানভাবে ছড়াতে হবে।</li><li><b>Range</b> hot spot তৈরি করে; <b>hash</b> load ছড়ায় কিন্তু range query ছড়িয়ে দেয়।</li><li>একটি <b>hot key</b>-র caching বা ভাগ করা লাগে।</li><li>Shard key-এর বাইরের query <b>প্রতিটি shard</b>-এ আঘাত করে; % N দিয়ে reshard করলে বেশির ভাগ data সরে।</li></ul>",
        ],
        callout: "এরপর: <b>Consistent Hashing</b> — shard যোগ বা সরান আর key-র শুধু একটি ভাগ সরান।",
      },
    ],
  },
  "consistent-hashing": {
    goals: [
      "hash % N কেন সবকিছু reshuffle করে",
      "Key গুলো ঘড়ির দিকে পরের server-এর অন্তর্গত",
      "Server যোগ বা সরালে একটি arc সরে",
      "Virtual node load সমান করে",
      "Ring-এ replica, আর cache cluster",
    ],
    steps: [
      {
        short: "সমস্যা",
        title: "N বদলালে hash % N ভাঙে",
        body: [
          "আগের lesson খারাপভাবে শেষ হয়েছে: <code>shard = hash(key) % N</code> হলে, 4 থেকে 5টি shard-এ যাওয়া প্রায় 80% key-এর উত্তর বদলে দেয়। প্রায় সব data সরে যায়।",
          "আমরা এমন scheme চাই যেখানে server যোগ করলে শুধু ওই key গুলোই সরে যা ওই server-এর দখল নেওয়া উচিত — মোটামুটি তাদের 1/N।",
        ],
        callout: "Trick হলো placement-কে N-এর সঙ্গে বাঁধাই সম্পূর্ণ বন্ধ করা।",
      },
      {
        short: "Ring",
        title: "Hash space বাঁকিয়ে একটি ring বানান",
        body: [
          "Hash মান 0 থেকে 2³² পর্যন্ত যায়। প্রান্ত দুটো জুড়ে দিন আর আপনি একটি <span class=\"term\">ring</span> পান।",
          "এখন প্রতিটি <b>server</b>-এর নামও hash করুন, আর ওই বিন্দুতে ring-এ বসান। Server গুলো সেখানে গিয়ে বসে যেখানে তাদের hash রাখে — সমান ব্যবধানে নয়, শুধু যেখানে hash গিয়ে পড়ে।",
        ],
        callout: "এখানে কিছুই server কয়টি আছে তার উপর নির্ভর করে না। সেটাই পুরো কথা।",
        changes: ["+ Hash ring", "~ Server গুলো hash(server name)-এ বসানো"],
      },
      {
        short: "Key",
        title: "প্রতিটি key ঘড়ির দিকে যায়",
        body: [
          "প্রতিটি <b>key</b>-ও ring-এ hash করুন। একটি key তার থেকে <b>ঘড়ির দিকে প্রথম server</b>-এর অন্তর্গত। রঙিন arc গুলো দেখায় কোন server কোন বিস্তার দখল করে; প্রতিটি dot একটি key, তার মালিক অনুযায়ী রঙ করা।",
          "একটি lookup-কে একটি key থেকে তার server পর্যন্ত ঘড়ির দিকে ভ্রমণ করতে দেখুন।",
        ],
        callout: "একটি key-এর server খুঁজতে: key hash করুন, ঘড়ির দিকে হাঁটুন, প্রথম server-এ থামুন। Client একটি sorted তালিকা আর binary search দিয়ে এটা করে।",
        changes: ["+ Ring-এ key", "~ প্রতিটি key ঘড়ির দিকে পরের server দ্বারা দখল করা"],
      },
      {
        short: "Server যোগ করুন",
        title: "Server যোগ করলে একটি arc সরে",
        body: [
          "Server E তার hash অবস্থানে যোগ দেয়, C আর B-এর মাঝে। এটি শুধু তার ঠিক counter-clockwise arc-এর key গুলোর দখল নেয় — যেগুলো আগে তাকে পার হয়ে C পর্যন্ত হাঁটত।",
          "বাকি প্রতিটি key ঠিক যেখানে ছিল সেখানেই থাকে। স্পন্দিত key গুলোই একমাত্র সরে।",
        ],
        callout: "পঞ্চম server যোগ করলে প্রায় 1/5 key সরে — সম্ভাব্য সর্বনিম্ন।",
        changes: ["+ Server E", "~ 18টি key-র 3টি সরে (E-তে)", "~ বাকি সবকিছু যেখানে ছিল সেখানেই থাকে"],
      },
      {
        short: "একটি সরান",
        title: "Server সরালেও একটি arc-ই সরে",
        body: [
          "আবার চারটি server-এ — আর এবার C মারা যায়। তার key গুলো সরলভাবে ঘড়ির দিকে পরের server, D-তে চলতে থাকে। অন্য কেউ প্রভাবিত হয় না।",
          "এটাকে <code>% N</code>-এর সঙ্গে তুলনা করুন, যেখানে একটি server হারানো প্রায় সবকিছু reshuffle করত।",
        ],
        callout: "Amazon-এর Dynamo, Cassandra আর অনেক cache আর CDN এভাবে data বসায়। ঘনিষ্ঠ আত্মীয় — rendezvous আর jump hashing — ring ছাড়াই একই ফলাফল পায়।",
        changes: ["− Server C", "~ C-এর 4টি key D-তে সরে"],
      },
      {
        short: "অসম",
        title: "Random অবস্থান, অসম arc",
        body: [
          "Server গুলো সেখানে গিয়ে পড়ে যেখানে তাদের hash রাখে, তাই arc গুলো অসম। C চলে গেলে, D এখন ring-এর একটি বিশাল বিস্তার দখল করে — আর A বা B-এর চেয়ে অনেক বেশি key আর traffic পায়।",
          "মাত্র কয়েকটি server হলে, শুধু কাকতালে একটি আরেকটির দ্বিগুণ কাজ করতে পারে।",
        ],
        callout: "অসম arc মানে অসম load — ঠিক সেই hot spot যা sharding এড়াতে চেয়েছিল।",
        changes: ["~ D key গুলোর 44% দখল করে"],
      },
      {
        short: "Virtual node",
        title: "Virtual node এটা সমান করে",
        body: [
          "প্রতিটি server-কে ring-এ কয়েকটি অবস্থান দিন — <span class=\"term\">virtual node</span> (হীরা গুলো) — <code>A#1</code>, <code>A#2</code>, … hash করে। প্রতিটি server এখন একটি বড় arc-এর বদলে অনেক ছোট ছোট arc দখল করে।",
          "ভাগ গুলো সমান হয়ে যায়, আর কোনো server চলে গেলে, তার key গুলো <em>সব</em> অন্যের মধ্যে ছড়ায় একটি প্রতিবেশীর ওপর ঢেলে দেওয়ার বদলে।",
        ],
        callout: "আসল system প্রতি server-এ 16 থেকে কয়েকশো virtual node ব্যবহার করে। শক্তিশালী server গুলো বেশি পেতে পারে।",
        changes: ["+ প্রতি server-এ 3টি অবস্থান", "~ সবচেয়ে বড় ভাগ: 44% → 33%"],
      },
      {
        short: "Replica",
        title: "ঘড়ির দিকে পরের server গুলোতে copy",
        body: [
          "প্রতি key-তে একটি copy যথেষ্ট নয় — একটি মরা server তার data হারাত। তাই প্রতিটি key ঘড়ির দিকে প্রথম <b>তিনটি</b> আলাদা server-এ জমা রাখা হয়: তার মালিক প্লাস পরের দুটি।",
          "160°-তে key-টি অনুসরণ করুন: copy 1 A-তে, copy 2 B-তে, copy 3 C-তে। A মারা গেলে, B আর C-এর কাছে এখনো সেটা আছে, আর পথের পরের server A-এর ভাগ দখল নেয়।",
        ],
        callout: "Dynamo একে preference list বলে। Virtual node হলে, ইতিমধ্যে বেছে নেওয়া server-এর দখলের অবস্থান এড়িয়ে যান।",
        changes: ["+ প্রতিটি key 3টি server-এ জমা", "~ যেকোনো single ব্যর্থতা টিকে যায়"],
      },
      {
        short: "Cache fleet",
        title: "কেস: cache cluster বাড়ানো",
        body: [
          "এক ঝাঁক Memcached server একটি database-এর সামনে বসে থাকে, আর client <code>hash(key) % N</code> দিয়ে একটি server বাছে। পঞ্চম server যোগ করলে প্রায় 80% key remap হয় — সেগুলো একসঙ্গে miss করে, আর database stampede-এ চ্যাপ্টা হয়ে যায়।",
          "Consistent hashing হলে, পঞ্চম server যোগ করলে শুধু প্রায় 20% key সরে। Cache বেশির ভাগ warm থাকে আর database প্রায় টেরই পায় না।",
        ],
        callout: "Consistent hashing এখান থেকেই শুরু: আসা-যাওয়া করা machine জুড়ে web cache ছড়ানো।",
        changes: ["+ পঞ্চম cache server", "~ বদলের পর cache miss: 80% → 20%"],
      },
      {
        short: "Recap",
        title: "Recap",
        body: [
          "<ul class=\"takeaways\"><li>Server আর key গুলোকে একটি <b>hash ring</b>-এ বসান; একটি key <b>ঘড়ির দিকে পরের server</b>-এর অন্তর্গত।</li><li>Server যোগ বা সরালে শুধু <b>একটি arc</b> সরে — প্রায় 1/N key।</li><li><b>Virtual node</b> ভাগ সমান করে আর server চলে গেলে load ছড়িয়ে দেয়।</li><li>Redundancy-র জন্য প্রতিটি key ঘড়ির দিকে <b>পরের Nটি server</b>-এ জমা রাখুন।</li></ul>",
        ],
        callout: "এরপর: <b>বড় Scale-এ Unique ID</b> — প্রতিটি row-কে একটি নাম দেওয়া যখন আর কোনো একক database-এর গোনা নেই।",
      },
    ],
  },
  "unique-ids": {
    goals: [
      "Database counter গুলো sharding-এর নিচে কেন ভাঙে",
      "Ticket server আর id block",
      "UUID — আর random key index-এ কী করে",
      "Time-ordered id: UUID v7 আর Snowflake",
      "পিছিয়ে যাওয়া ঘড়ি, আর id কী ফাঁস করে",
    ],
    steps: [
      {
        short: "একটি counter",
        title: "প্রতিটি row-এর একটি নাম লাগে",
        body: [
          "Order, user, payment: প্রতিটি row-এর একটি <b>unique</b> identifier লাগে — চিরদিনের জন্য। অন্য table সেটাকে নির্দেশ করে, URL-এ সেটা থাকে, support staff ফোনে সেটা পড়ে শোনায়।",
          "একটি database হলে এটা free। একটি <code>AUTO_INCREMENT</code> (বা <code>SERIAL</code>) column 1001, 1002, 1003… হাতে দেয় আর database গ্যারান্টি দেয় কোনো সংখ্যা দুবার ব্যবহৃত হবে না।",
        ],
        callout: "Counter uniqueness-এর বেশি দেয়: id গুলো ছোট, আর id ধরে sort মানে তৈরি হওয়ার সময় ধরে sort। দেখুন প্রতিটি বিকল্প ওই উপহারগুলোর কোনগুলো রাখে।",
      },
      {
        short: "Shard-রা ধাক্কা খায়",
        title: "দুটো shard, দুটো counter",
        body: [
          "Orders table sharded হয় (দেখুন <em>Sharding</em>)। প্রতিটি shard নিজের database, নিজের counter — আর দুটোই সবে <b>1004</b> হাতে দিয়েছে।",
          "দুটো আলাদা order এখন একটি id ভাগ করে। <code>/orders/1004</code>-এর একটি link, একটি cache entry, একটি refund: প্রতিটির মানে যেকোনো একটি হতে পারে। আর যেদিন আপনি shard গুলো merge বা আবার ভাগ করেন, row গুলো ধাক্কা খায়।",
        ],
        callout: "Uniqueness-কে <em>পুরো system</em> জুড়ে টিকতে হবে, শুধু একটি machine-এর ভেতরে নয়।",
        changes: ["+ Shard B, নিজের counter সহ", "− Order 1004 এখন দুবার আছে"],
      },
      {
        short: "Ticket server",
        title: "পথ 1 — সবার জন্য একটি counter",
        body: [
          "Counter-কে shard গুলো থেকে বের করে একটি ছোট service-এ সরান যার একমাত্র কাজ পরের সংখ্যাটি হাতে দেওয়া: একটি <span class=\"term\">ticket server</span>। প্রতিটি insert-এর আগে, একটি app server সেটা থেকে একটি id চায়।",
          "Uniqueness ফিরে আসে, আর id গুলো এখনো সময় ধরে sort হয়। কিন্তু প্রতিটি insert-এর এখন একটি বাড়তি round trip লাগে — আর ticket server down হলে, কেউ কিছুই তৈরি করতে পারে না।",
        ],
        callout: "Flickr বছরের পর বছর দুটো ticket server চালিয়েছে — একটি জোড় সংখ্যা হাতে দিত, অন্যটি বিজোড় — যাতে যেকোনো একটিও site না থামিয়ে মারা যেতে পারে।",
        changes: ["+ Ticket server", "~ প্রতিটি insert আগে সেটা থেকে একটি id চায়", "− একটি নতুন single point of failure"],
      },
      {
        short: "Block",
        title: "একক সংখ্যা নয়, block হাতে দিন",
        body: [
          "কম জিজ্ঞেস করুন। প্রতিটি app server একটি কল-এ পুরো একটি <b>block</b> সংরক্ষণ করে — ধরুন 1,000টি id — আর memory থেকে সেগুলো হাতে দেয়। মানে প্রতি হাজার insert-এ একটি round trip, আর ticket server down হলেও app কিছুক্ষণ কাজ করতে থাকে।",
          "দাম: server জুড়ে id আর তৈরির সময় অনুসরণ করে না (Server 2-এর 2001 Server 1-এর 1500-এর চেয়ে পুরনো হতে পারে), আর crash করা server তার block-এর বাকিটা সঙ্গে নিয়ে যায়, ফাঁক রেখে।",
        ],
        callout: "ফাঁক নিরীহ। কখনো প্রতিশ্রুতি দেবেন না যে id gap-free বা কঠোরভাবে ক্রমে আছে — আইনগতভাবে gapless হতে হয় এমন invoice number একটি আলাদা, ইচ্ছাকৃত counter।",
        changes: ["~ Server গুলো প্রতি কলে 1,000টি id সংরক্ষণ করে", "~ প্রতি 1,000 insert-এ 1টি round trip", "− Server জুড়ে কঠোর সময় ক্রম"],
      },
      {
        short: "UUID",
        title: "পথ 2 — এমন সংখ্যা বাছুন যা অন্য কেউ বাছবে না",
        body: [
          "অথবা coordination পুরোপুরি ছেড়ে দিন। একটি <span class=\"term\">UUID</span> (version 4) হলো 122টি random bit। যেকোনো server, ফোন বা script একটি বানাতে পারে, জিজ্ঞেস করার কেউ নেই।",
          "দুটো ধাক্কা খেতে পারে? নীতিগতভাবে। বাস্তবে, একটি single repeat-এর 50% সম্ভাবনায় পৌঁছাতে প্রায় 86 বছর প্রতি সেকেন্ডে এক billion তৈরি করতে হবে।",
        ],
        callout: "খরচ আকার: 128 bit, সাধারণ id-এর দ্বিগুণ — আর ওই id প্রতিটি index-এ আর row-টাকে নির্দেশ করা প্রতিটি table-এ copy করা হয়।",
        changes: ["− Ticket server", "+ প্রতিটি server random 128-bit id তৈরি করে", "~ কোনো coordination-ই নেই"],
      },
      {
        short: "Random ক্ষতি করে",
        title: "কেস: random id আর index",
        body: [
          "Primary key একটি B-tree-তে থাকে, id ধরে sorted (দেখুন <em>Indexes</em>)। Counter id সবসময় <b>শেষ</b> page-এ গিয়ে পড়ে, যা memory-তে থাকে। Random id <b>random</b> page-এ গিয়ে পড়ে, প্রতিবার।",
          "Index memory-র চেয়ে বড় হয়ে গেলে, বেশির ভাগ insert-কে আগে disk থেকে একটি ঠান্ডা page আনতে হয়, আর page গুলো গাছ জুড়ে ফাটে। Insert throughput কয়েক গুণ পড়ে যেতে পারে, আর index অর্ধেক-খালি page-এ ফুলে ওঠে।",
        ],
        callout: "এটি সবচেয়ে বেশি কামড়ায় সেখানে যেখানে table নিজে primary-key ক্রমে জমা থাকে — MySQL-এর InnoDB, SQL Server — কিন্তু প্রতিটি B-tree এটি অনুভব করে।",
        changes: ["+ একটি shard-এর ভেতরে: primary-key index", "− Insert গুলো প্রতিটি page-এ ছড়ায়"],
      },
      {
        short: "সময় সামনে রাখুন",
        title: "সময়টা সামনে রাখুন",
        body: [
          "Randomness রাখুন, কিন্তু timestamp দিয়ে নেতৃত্ব দিন। <span class=\"term\">UUID v7</span> — আর তার ভাই ULID — millisecond-এর 48 bit দিয়ে শুরু হয়, তারপর random bit।",
          "নতুন id গুলো সবসময় পুরনোগুলোর চেয়ে বড়, তাই insert index-এর ডান প্রান্তে ফিরে যায়। সেগুলোর এখনো কোনো coordination লাগে না, আর “id ধরে sort” মানে আবার “তৈরির সময় ধরে sort”।",
        ],
        callout: "Primary key হিসেবে UUID চাইলে version 7 ব্যবহার করুন। Version 4 রাখুন এমন token-এর জন্য যা অনুমান করা অসম্ভব হতে হবে।",
        changes: ["~ UUID v4 → UUID v7", "~ Insert গুলো আবার শেষ page-এ append হয়"],
      },
      {
        short: "Snowflake",
        title: "পথ 3 — Snowflake id",
        body: [
          "Twitter-এর এমন id লাগত যা 64 bit-এ ধরে, সময় ধরে sort হয়, আর কোনো কেন্দ্রীয় counter ছাড়া প্রতি সেকেন্ডে দশ হাজার বার করে তৈরি করা যায়। তার উত্তর, <span class=\"term\">Snowflake</span>, একটি সংখ্যায় তিনটি field প্যাক করে।",
          "একটি millisecond <b>timestamp</b>, তৈরি-কর্তার <b>machine id</b>, আর একটি <b>sequence</b> যা millisecond-এর ভেতরে ওপরে গোনে। দুটো machine কখনো ধাক্কা খেতে পারে না, কারণ তাদের machine id আলাদা; একটি machine কখনো পুনরাবৃত্তি করে না, sequence-এর জন্য।",
        ],
        callout: "প্রতিটি machine প্রতি millisecond-এ 4,096টি id তৈরি করতে পারে। Discord, Instagram আর আরও অনেকে সামান্য আলাদা bit ভাগ নিয়ে একই ধারণা ব্যবহার করে।",
        changes: ["~ UUID → 64-bit Snowflake id", "+ প্রতিটি server startup-এ একটি machine id পায়"],
      },
      {
        short: "ঘড়ি",
        title: "কেস: ঘড়ি পিছিয়ে যায়",
        body: [
          "Snowflake id শুধু তখনই unique যখন কোনো machine-এর ঘড়ি কখনো একটি millisecond পুনরাবৃত্তি করে না। কিন্তু ঘড়ি ঠিক করা হয়: time sync লক্ষ্য করে Server 1 দুই সেকেন্ড দ্রুত আছে আর সেটাকে পিছিয়ে দেয়। দুই সেকেন্ড ধরে এটি এমন সময়ে stamp দিত যা ইতিমধ্যে ব্যবহার করেছে — duplicate।",
          "রক্ষা সরল। আপনি শেষ যে timestamp জারি করেছেন তা মনে রাখুন; ঘড়ি এখন আগের পড়লে, সময় ধরে ওঠা পর্যন্ত <b>অপেক্ষা করুন</b> (বা id জারি করতে অস্বীকার করুন)।",
        ],
        callout: "এটা ভাঙার অন্য উপায়: একই machine id-ওয়ালা দুটো machine। একটি জায়গা থেকে সেগুলো বরাদ্দ করুন — একটি config service, অথবা ইতিমধ্যে unique কিছুর bit — কখনো হাতে নয়।",
        changes: ["− Server 1-এর ঘড়ি 2 সেকেন্ড পিছিয়ে দেওয়া হয়েছে", "+ Generator ঘড়ি তার শেষ stamp পেরোনো পর্যন্ত অপেক্ষা করে", "~ কোনো duplicate নেই — ওই server 2 সেকেন্ড insert থামায়"],
      },
      {
        short: "ফাঁস",
        title: "কেস: একটি id কী ফাঁস করে দেয়",
        body: [
          "Id গুলো URL-এ গিয়ে পড়ে, আর মানুষ সেগুলো পড়ে। একজন প্রতিযোগী সোমবার একটি order দেয় (<b>#1004</b>) আর মঙ্গলবার আরেকটি (<b>#1250</b>) — আর এখন সে জানে আপনি দিনে প্রায় 246টি order নেন।",
          "Sequential id হাঁটতেও সহজ: <code>/invoices/1004</code> বদলে <code>/invoices/1005</code> করে দেখুন কী ফিরে আসে। Time-based id ঠিক প্রকাশ করে প্রতিটি জিনিস কখন তৈরি হয়েছিল।",
        ],
        callout: "দুটো রক্ষা, আর দ্বিতীয়টি যেকোনোভাবেই লাগে: একটি আলাদা random public id দেখান, আর <b>প্রতিটি request-এ authorization যাচাই করুন</b> (দেখুন <em>Authorization</em>)। অনুমান করা যায় না এমন id access control নয়।",
        changes: ["+ URL থেকে id পড়া একজন প্রতিযোগী", "~ Public id → random; ভেতরের key ক্রমে থাকে"],
      },
      {
        short: "বাছাই",
        title: "কোন কাজের জন্য কোন id",
        body: [
          "<table class=\"compare\"><thead><tr><th></th><th>আকার</th><th>সময়-ক্রমে</th><th>লাগে</th></tr></thead><tbody><tr><td><b>DB counter</b></td><td>64 bit</td><td>হ্যাঁ</td><td>একটি database</td></tr><tr><td><b>Ticket block</b></td><td>64 bit</td><td>মোটামুটি</td><td>একটি ticket service</td></tr><tr><td><b>UUID v4</b></td><td>128 bit</td><td>না</td><td>কিছুই নয়</td></tr><tr><td><b>UUID v7</b></td><td>128 bit</td><td>হ্যাঁ</td><td>একটি ঘড়ি</td></tr><tr><td><b>Snowflake</b></td><td>64 bit</td><td>হ্যাঁ</td><td>Machine id + ঘড়ি</td></tr></tbody></table>",
          "একটি database? তার counter ব্যবহার করুন। অনেক writer আর ভাগ করা কিছু নেই? UUID v7। খুব বেশি ভলিউমে সংকুচিত সংখ্যা id? Snowflake।",
        ],
        callout: "কোনো সেরা id নেই — শুধু আপনার system-এর লাগা property গুলো: আকার, ক্রম, স্বাধীনতা আর গোপনীয়তা।",
      },
      {
        short: "Recap",
        title: "Recap",
        body: [
          "<ul class=\"takeaways\"><li>প্রতি-database counter আপনি <b>shard</b> করলেই unique থাকা থামিয়ে দেয়।</li><li>একটি <b>ticket server</b> সেটা ফিরিয়ে আনে; <b>block</b> হাতে দিলে প্রতি insert-এ round trip সরে যায়।</li><li><b>UUID v4</b>-এর কাউকে লাগে না, কিন্তু insert গুলো index জুড়ে ছড়ায়; <b>UUID v7</b> তা ঠিক করতে সময় সামনে রাখে।</li><li><b>Snowflake</b>: 64 bit-এ সময় + machine id + sequence — ঘড়ি পিছিয়ে যাওয়া থেকে রক্ষা করুন।</li><li>Id গুলো ভলিউম আর timing <b>ফাঁস করে</b>। সেগুলোকে কখনো access control ভাববেন না।</li></ul>",
        ],
        callout: "এরপর: <b>CAP ও Consistency</b> — তাদের মধ্যের network ভাঙলে আপনার data-র copy গুলোর কী করা উচিত।",
      },
    ],
  },
  "cap": {
    goals: [
      "Network partition কী",
      "Consistency বনাম availability বাছা",
      "Eventual consistency, conflict আর ঘড়ি",
      "Quorum: W + R > N",
      "প্রতি operation-এ বেছে নেওয়া consistency",
    ],
    steps: [
      {
        short: "দুটো region",
        title: "দুটো region-এ copy",
        body: [
          "একটি ticket site তার data-র একটি copy Europe-এ আর একটি US-এ রাখে, যাতে প্রতিটি region-এর user দ্রুত উত্তর পায়। প্রতিটি write অন্য পাশে replicate করা হয়।",
          "একটি concert-এ <b>1টি আসন বাকি</b>, আর দুটো copy-ই একমত।",
        ],
        callout: "Region জুড়ে replicate করা গতি আর বেঁচে থাকা কেনে — আর এই lesson যে প্রশ্নটা নিয়ে, সেটা খোলে।",
      },
      {
        short: "বিভাজন",
        title: "Network বিভক্ত হয়",
        body: [
          "একটি ডুবো তার কাটা পড়ে। দুটো region-ই সুস্থ আর তাদের user-রা এখনো তাদের কাছে পৌঁছাতে পারে — কিন্তু region গুলো <em>পরস্পরের</em> সঙ্গে কথা বলতে পারে না। এটাই একটি <span class=\"term\">network partition</span>।",
          "এখন একজন US user শেষ আসনটি কিনতে চান। US copy Europe-এর সঙ্গে যাচাই করতে পারে না। কী করা উচিত?",
        ],
        callout: "Partition বিরল নয়: তার, router, ভুল configuration আর overloaded link — সবই এগুলোর কারণ।",
        changes: ["− Region গুলোর মধ্যের link down"],
      },
      {
        short: "C বাছুন",
        title: "বিকল্প 1: consistent থাকুন",
        body: [
          "যা নিশ্চিত করা যায় না তা প্রত্যাখ্যান করুন। Europe primary copy ধরে রাখে, তাই এটি পরিবেশন করতে থাকে; US পাশ link ফিরে না আসা পর্যন্ত write প্রত্যাখ্যান করে — আর stale হতে পারে এমন read-ও।",
          "কেউ কখনো ভুল data দেখে না। কিন্তু partition টিকে থাকা পর্যন্ত US user-রা error পায়।",
        ],
        callout: "Consistency বাছুন সেখানে যেখানে ভুল উত্তরে টাকা যায়: payment, bank balance, inventory, ticket বিক্রি।",
        changes: ["~ US পাশ request প্রত্যাখ্যান করে", "− US user-রা error দেখে"],
      },
      {
        short: "A বাছুন",
        title: "বিকল্প 2: available থাকুন",
        body: [
          "যা আছে তা দিয়ে উত্তর দিন। দুটো পাশই write নিতে থাকে। Paris-এর Ana শেষ আসনটি কেনেন। Boston-এর Ben শেষ আসনটি কেনেন।",
          "সবাই উত্তর পায় — আর দুটো copy এখন <b>দ্বিমত</b> পোষণ করে। Link ফিরে এলে, একটি আসনের দুটো বিক্রি আছে।",
        ],
        callout: "Availability বাছুন সেখানে যেখানে সংক্ষিপ্ত দ্বিমত ঠিক আছে: like, view count, shopping cart, social feed।",
        changes: ["~ দুটো পাশই write নেয়", "− একই আসন দুবার বিক্রি"],
      },
      {
        short: "সেরে ওঠা",
        title: "Healing: eventual consistency",
        body: [
          "তার মেরামত করা হয় আর copy গুলো যা মিস করেছে তা বিনিময় করে। একা ছেড়ে দিলে সেগুলো মিলে যাবে — <span class=\"term\">eventual consistency</span> — কিন্তু conflict নিয়ে কী করবে কাউকে সিদ্ধান্ত নিতে হয়।",
          "বিকল্প: <b>last write wins</b> (সরল, নীরবে একটি বিক্রি ফেলে দেয়), অথবা app-কে merge করতে দিন (দুটোই রাখুন, একটি refund করুন, ক্ষমা চান)।",
        ],
        callout: "“Last write wins” অনেক database-এর default। এটি নীরবে data হারায় — নিশ্চিত করুন তা গ্রহণযোগ্য।",
        changes: ["+ Link ফিরে এসেছে", "~ Copy গুলো মিস করা write বিনিময় করে", "~ Conflict মীমাংসা: Ben-কে refund"],
      },
      {
        short: "ঘড়ি",
        title: "কেস: কার ঘড়ি অনুযায়ী “শেষ”?",
        body: [
          "Last write wins-কে জানতে হয় কোন write <em>শেষ</em> ছিল — আর প্রতিটি server নিজের ঘড়ি দিয়ে write-এ stamp দেয়। ঘড়ি সরে যায়। এখানে US server-এর ঘড়ি 3 সেকেন্ড দ্রুত চলে।",
          "একজন customer US copy দিয়ে একটি delivery address save করেন, তারপর দুই সেকেন্ড পরে EU copy দিয়ে সেটা ঠিক করেন। সংশোধনটি নতুন, কিন্তু তার timestamp <b>ছোট</b> — তাই copy গুলো sync হলে, last write wins পুরনো address-টাই রাখে আর fix-টি নীরবে ফেলে দেয়।",
        ],
        callout: "Machine জুড়ে event গুলো কখনো wall-clock সময় ধরে ক্রম করবেন না। সময় পড়ার বদলে event গোনে এমন version number বা <b>logical clock</b> (Lamport timestamp, version vector) ব্যবহার করুন — অথবা দুটো version-ই রেখে app-কে merge করতে দিন।",
        changes: ["+ US ঘড়ি 3 সেকেন্ড দ্রুত চলে", "− নতুন write পুরনো timestamp বহন করে", "− Last write wins ভুল address-টাই রাখে"],
      },
      {
        short: "CAP",
        title: "CAP আসলে কী বলে",
        body: [
          "<span class=\"term\">CAP theorem</span>: যখন একটি network <b>P</b>artition ঘটে, তখন একটি replicated system-কে হয় <b>C</b>onsistency (প্রতিটি read সর্বশেষ write দেখে, যেন শুধু একটি copy আছে) অথবা <b>A</b>vailability (worker server-এ প্রতিটি request উত্তর পায়) ছেড়ে দিতে হয়।",
          "আপনি “তিনটির দুটো বাছুন” করেন না — partition ঘটবেই, তাই আসল পছন্দ হলো সেগুলো ঘটলে কী করবেন।",
          "<small>CAP-এর “consistency” হলো database জগতের ভাষায় <b>linearizability</b>। এটি ACID-এর C নয়, যা আপনার data-র নিয়ম অক্ষত রাখা transaction সম্পর্কে।</small>",
        ],
        callout: "PACELC প্রতিদিনের অর্ধেক যোগ করে: partition ছাড়াও, copy গুলোকে sync-এ রাখতে latency খরচ হয়। Consistency কখনো free নয়।",
      },
      {
        short: "Quorum",
        title: "Quorum: বিনিময় সুর করুন",
        body: [
          "অনেক database আপনাকে প্রতি request-এ বাছতে দেয়। <b>N</b> = 3টি copy হলে, একটি write <b>W</b>টি copy নিশ্চিত করার অপেক্ষা করে আর একটি read <b>R</b>টি copy-কে জিজ্ঞেস করে, সর্বনতুন উত্তর ব্যবহার করে।",
          "<b>W + R > N</b> হলে, প্রতিটি read অন্তত একটি copy-কে ঠেকে যা সর্বশেষ write দেখেছে — এখানে W = 2 আর R = 2, তাই একটি copy stale হলেও read সবসময় একটি <code>v2</code>-তে পৌঁছায়।",
        ],
        callout: "W = 1, R = 1: দ্রুত আর available, সম্ভবত stale। W = 3: প্রতিটি copy-কে উত্তর দিতে হবে — consistent কিন্তু ভঙ্গুর। Cassandra, Riak আর ScyllaDB প্রতি request-এ এই knob গুলো উন্মুক্ত করে; DynamoDB eventual বা strongly consistent read-এর সরলতর পছন্দ দেয়।",
        changes: ["+ 3টি copy (N = 3)", "~ Write 2টির অপেক্ষা করে (W = 2)", "~ Read 2টিকে জিজ্ঞেস করে (R = 2)"],
      },
      {
        short: "প্রতি operation",
        title: "কেস: একটি payment আর একটি like",
        body: [
          "একটি app, দুটো খুব আলাদা write। একটি <b>like</b> একটি copy দিয়ে নিশ্চিত করা যায় আর পরে ছড়ানো যায় (W = 1, R = 1): দ্রুত, সবসময় available, আর count সাময়িক ভুল হলে কেউ মন করে না।",
          "একটি <b>payment</b> রেকর্ড করা (বড় বর্গ) write আর প্রতিটি read দুটোর জন্যই সংখ্যাগরিষ্ঠ ব্যবহার করে (W = 2, R = 2): ধীর, আর দুটো copy-তে পৌঁছানো না গেলে ব্যর্থ হয় — কাউকে stale “unpaid” পড়তে দেওয়ার ঝুঁকির বদলে।",
        ],
        callout: "আপনি পুরো system-এর জন্য একবার consistency বাছেন না। প্রতি operation-এ বাছুন, জিজ্ঞেস করে একটি ভুল উত্তরে কী খরচ হবে।",
        changes: ["+ Like: W = 1, R = 1", "+ Payment: W = 2, R = 2"],
      },
      {
        short: "Model",
        title: "Consistency একটি বর্ণালী",
        body: [
          "“Consistent” হ্যাঁ বা না নয়। সবচেয়ে শক্তিশালী (<span class=\"term\">linearizable</span>: সবাই সর্বশেষ write দেখে) আর eventual-এর মধ্যে কাজে লাগা প্রতিশ্রুতি আছে: <b>read-your-writes</b> (আপনি সবসময় নিজের বদল দেখেন), <b>monotonic read</b> (আপনার জন্য সময় কখনো পেছনে যায় না), আর <b>causal</b> consistency (উত্তর কখনো যে message-এর উত্তর দেয় তার আগে হাজির হয় না)।",
          "দুর্বল প্রতিশ্রুতি সস্তা আর বেশি available। আপনার user টের পাবে না এমন সবচেয়ে দুর্বলটি বাছুন।",
        ],
        callout: "অনেক “eventual” system প্রতি session-এ read-your-writes দেয় — বেশির ভাগ app-এর জন্য যথেষ্ট।",
      },
      {
        short: "Recap",
        title: "Recap",
        body: [
          "<ul class=\"takeaways\"><li>একটি <b>partition</b> copy গুলোকে ভাগ করে যেগুলোর প্রতিটিই এখনো user-দের পরিবেশন করতে পারে।</li><li>এর সময়, <b>consistency</b> (প্রত্যাখ্যান) অথবা <b>availability</b> (উত্তর, হয়তো stale) বাছুন।</li><li>Available system গুলো <b>eventually consistent</b> হয় আর conflict মীমাংসা করতে হয় — wall clock বিশ্বাস না করে।</li><li><b>Quorum</b> (W + R > N) প্রতি request-এ বিনিময় সুর করে।</li><li>প্রতিটি operation সহ্য করতে পারে এমন <b>সবচেয়ে দুর্বল consistency</b> বাছুন।</li></ul>",
        ],
        callout: "এরপর: <b>Consensus ও Leader Election</b> — server-এর একটি দল কীভাবে একটি সত্যে একমত হয়, এমনকি তাদের কয়েকটিতে পৌঁছানো না গেলেও।",
      },
    ],
  },
  "consensus": {
    goals: [
      "সরল failover কেন split brain ঘটায়",
      "Majority quorum — আর সেগুলো কেন overlap করে",
      "Term, vote আর election (Raft)",
      "কখন একটি write committed ধরা হয়",
      "Cluster-এ কয়টি node লাগে",
      "থেমে যাওয়া leader-এর জন্য fencing token",
    ],
    steps: [
      {
        short: "একজন leader",
        title: "একজন leader, দুজন follower",
        body: [
          "<em>Replication</em> থেকে: একজন <span class=\"term\">leader</span> প্রতিটি write নেয় আর সেটা তার follower গুলোতে copy করে। Leader মারা গেলে, একটি follower উন্নীত হয়ে চলতে থাকে।",
          "ওই বাক্য distributed system-এর সবচেয়ে কঠিন প্রশ্নগুলোর একটি লুকায়: leader মরেছে বলে <b>কে সিদ্ধান্ত নেয়</b> — আর তারা ভুল হলে কী ঘটে?",
        ],
        callout: "বাইরে থেকে, crash করা server, ধীর server আর ভাঙা তারের পেছনের server — সব ঠিক একই দেখায়: নীরবতা।",
      },
      {
        short: "Split brain",
        title: "একসঙ্গে দুজন leader",
        body: [
          "একটি network fault A-কে B আর C থেকে বিচ্ছিন্ন করে। A জীবিত আছে আর এখনো App Server 1-কে পরিবেশন করছে — কিন্তু B কিছুই শোনে না, ধরে নেয় leader মরেছে, আর নিজেকে উন্নীত করে।",
          "এখন দুজন leader write নেয়। A দিয়ে, seat 7 Ana-কে বিক্রি হয়; B দিয়ে, একই আসন Ben-কে বিক্রি হয়। দুটো history যা কখনো পরিষ্কারভাবে merge করা যায় না: <span class=\"term\">split brain</span>।",
        ],
        callout: "Timeout বলতে পারে একটি server পৌঁছানো যায় না। এটি কখনো বলতে পারে না server মরেছে।",
        changes: ["− A আর বাকিদের মধ্যের network কাটা হয়েছে", "+ B নিজেকে উন্নীত করে", "− দুজন leader, দুটো আলাদা history"],
      },
      {
        short: "Majority",
        title: "নিয়ম: majority ছাড়া কিছুই গণনা হয় না",
        body: [
          "Fix একটি নিয়ম। একটি leader শুধু নির্বাচিত হয় — আর একটি write শুধু নিশ্চিত হয় — যখন সব node-এর <b>অর্ধেকের বেশি</b> একমত হয়। তিনটি node হলে, সেটা দুটো।",
          "বিচ্ছিন্ন হয়ে, A শুধু নিজের কাছেই পৌঁছাতে পারে: 3-এর 1। এটি কিছুই নিশ্চিত করতে পারে না, তাই App Server 1-এর write অপেক্ষা করে আর timeout হয়। B আর C 3-এর 2: তারা একটি leader নির্বাচন করে চলতে পারে। যেকোনো দুটো majority অন্তত একটি node ভাগ করে, তাই দুজন leader কখনো দুটোই জিততে পারে না।",
        ],
        callout: "এটাই বাস্তবে CAP: সংখ্যালঘু পাশ availability ছেড়ে দেয় যাতে data consistent থাকে।",
        changes: ["+ নিয়ম: প্রতিটি সিদ্ধান্তে 3-এর 2 লাগে", "~ A একা → write নিশ্চিত করতে পারে না", "~ B + C → একটি বৈধ majority"],
      },
      {
        short: "Election",
        title: "Leader কীভাবে নির্বাচিত হয়",
        body: [
          "এটাই <span class=\"term\">Raft</span> algorithm। একজন leader নিয়মিত heartbeat পাঠায়। প্রতিটি follower <em>random</em> দৈর্ঘ্যের একটি timer চালায়; heartbeat ছাড়া সেটা শেষ হলে, ওই follower একজন <b>candidate</b> হয়ে ওঠে।",
          "B-এর timer প্রথমে বাজে। এটি <span class=\"term\">term</span> 2 শুরু করে, নিজেকে vote দেয় আর বাকিদের জিজ্ঞেস করে। একটি node প্রতি term-এ একটি vote দেয়, আর শুধু এমন candidate-কে যার log তার নিজের মতো অন্তত সম্পূর্ণ। C হ্যাঁ বলে — 3-এর 2 — তাই B term 2-এর নেতৃত্ব দেয়।",
        ],
        callout: "Random timer মানে দুটো node কদাচিৎ একসঙ্গে দাঁড়ায়। Vote ভাগ হলে, কেউ জেতে না, timer গুলো আবার শুরু হয়, আর পরের term তা মীমাংসা করে — সাধারণত এক সেকেন্ডের মধ্যে।",
        changes: ["+ B: কোনো heartbeat নেই → term 2-এর candidate", "+ C B-কে vote দেয়", "~ B 3-এর 2 জিতে heartbeat পাঠানো শুরু করে"],
      },
      {
        short: "Commit",
        title: "একটি majority দিয়ে একটি write committed হয়",
        body: [
          "Write গুলো একই নিয়ম অনুসরণ করে। App Server 2 leader-কে <code>seat 7 → Ben</code> পাঠায়। B সেটা তার <span class=\"term\">log</span>-এ append করে আর follower গুলোতে পাঠায়।",
          "একটি majority entry-টি জমা রাখলেই — B আর C — সেটি <b>committed</b> হয়। শুধু তখনই B সেটা apply করে আর “saved” বলে উত্তর দেয়। Committed একটি entry যেকোনো ব্যর্থতা টিকে যায় যা majority দাঁড়িয়ে রাখে।",
        ],
        callout: "প্রতিটি node একই log entry গুলো একই ক্রমে apply করে, তাই প্রতিটি node একই অবস্থায় গিয়ে পৌঁছায়। এটাই একটি <b>replicated state machine</b> — এই সবকিছুর নিচের ধারণা।",
        changes: ["+ B তার log-এ entry 4 append করে", "+ C সেটা জমা রাখে → 3-এর 2", "~ Committed → App Server 2 “saved” শোনে"],
      },
      {
        short: "সেরে ওঠা",
        title: "পুরনো leader সরে দাঁড়ায়",
        body: [
          "Network সেরে ওঠে। A — এখনো term 1-এর নেতৃত্ব দিচ্ছে বলে বিশ্বাস করে — B থেকে <b>term 2</b> stamp-করা একটি heartbeat পায়। বেশি term সবসময় জেতে: A সঙ্গে সঙ্গে follower হয়ে যায়।",
          "A-এর log-এ একটি entry আছে যা কখনো majority-তে পৌঁছায়নি: Ana-র booking, যা App Server 1-কে কখনো সফল হয়েছে বলা হয়নি। A সেটা ফেলে দেয় আর বদলে B-এর log copy করে। তিনটি node আবার একই, আর নিশ্চিত করা কিছুই হারায়নি।",
        ],
        callout: "Term গুলো একটি logical clock। কেউ wall-clock সময় তুলনা করে না — শুধু “কার term number বেশি?”",
        changes: ["+ Network ফিরে এসেছে", "~ A term 2 দেখে → সরে দাঁড়ায়", "− A-এর অসমর্থিত entry ফেলে দেওয়া হয়েছে", "~ A B থেকে log copy করে · app গুলো leader-কে অনুসরণ করে"],
      },
      {
        short: "কয়টি",
        title: "কয়টি node?",
        body: [
          "<b>N</b>টি node-এর একটি cluster-এর ⌊N/2⌋ + 1টি vote লাগে, তাই সেগুলোর ⌊(N − 1)/2⌋টি down হলেও কাজ করতে থাকে। তিনটি node একটি ব্যর্থতা টিকে যায়; পাঁচটি দুটো।",
          "চতুর্থ node একটি ফাঁদ: majority 3 হয়ে যায়, তাই আপনি এখনো শুধু একটি ব্যর্থতা টিকে যান — আর ব্যর্থ হতে পারে এমন একটি বেশি machine সহ। বিজোড় আকার ব্যবহার করুন, আর প্রতিটি node আলাদা zone-এ রাখুন যাতে একটি outage majority সঙ্গে নিয়ে যেতে না পারে।",
        ],
        callout: "তিন বা পাঁচ সাধারণ। Cluster বড় হওয়ার সঙ্গে সঙ্গে প্রতিটি write বেশি acknowledgement-এর অপেক্ষা করে, তাই বড় cluster ধীর হয়, নিরাপদ নয়।",
        changes: ["+ প্রতি availability zone-এ একটি করে node"],
      },
      {
        short: "Zombie",
        title: "কেস: থেমে যাওয়া leader",
        body: [
          "Leader B বিশ সেকেন্ড জমে যায় — একটি লম্বা garbage-collection pause, অথবা তার virtual machine সরানো হচ্ছে। A আর C কোনো heartbeat শোনে না, term 3-এর জন্য C-কে নির্বাচন করে, আর এগিয়ে যায়।",
          "তারপর B জেগে ওঠে। যতদূর সেটা বলতে পারে কোনো সময় পেরোয়নি, আর এটি এখনো leader। পরের message সেটাকে ঠিক করার আগে, এটি যা করছিল তা শেষ করে: ভাগ করা storage-এ একটি file লিখছে — নতুন leader-এর কাজের ঠিক ওপর দিয়ে।",
        ],
        callout: "একটি node জানতে পারে না তাকে থামানো হয়েছিল। “এক মুহূর্ত আগে আমি যাচাই করেছি আমি leader” কখনো প্রমাণ নয় যে আপনি এখনো আছেন।",
        changes: ["− B 20 সেকেন্ড জমে যায়", "+ A আর C C-কে নির্বাচন করে · term 3", "− B জেগে উঠে যেন এখনো নেতৃত্ব দিচ্ছে এমনভাবে লেখে"],
      },
      {
        short: "Fencing",
        title: "Fencing token",
        body: [
          "Fix B-এর কিছু টের পাওয়ার উপর নির্ভর করে না। Leader যে প্রতিটি request পাঠায় তা তার <b>term number</b> একটি <span class=\"term\">fencing token</span> হিসেবে বহন করে, আর storage তার দেখা সর্বোচ্চ token মনে রাখে।",
          "C ইতিমধ্যে token 3 দিয়ে লিখেছে। B-এর write token 2 বহন করে আসলে, storage সেটা প্রত্যাখ্যান করে। Stale leader-কে resource নিজেই আটকে দেয়।",
        ],
        callout: "Distributed lock-এর জন্যও একই: lock service-কে প্রতিটি lock-এর সঙ্গে একটি বাড়তে থাকা সংখ্যা দিতে হবে, আর সুরক্ষিত resource-কে তা যাচাই করতে হবে। শুধু “এটি তোমার” বলে এমন lock নিরাপদ নয়।",
        changes: ["+ প্রতিটি write leader-এর term বহন করে", "+ Storage তার দেখা সবচেয়ে নতুনের চেয়ে পুরনো token প্রত্যাখ্যান করে", "~ B-এর write প্রত্যাখ্যাত: 2 < 3"],
      },
      {
        short: "দাম",
        title: "Consensus-এর দাম কী",
        body: [
          "প্রতিটি write একটি majority-তে round trip-এর অপেক্ষা করে। একটি data center-এর ভেতরে সেটা এক বা দুই millisecond; আলাদা region-এ node হলে <em>প্রতিটি</em> write-এ 50–150 ms।",
          "সব write একটি leader-এর মধ্য দিয়ে যায়, তাই throughput একটি মাত্র machine দিয়ে সীমাবদ্ধ। আর কোনো majority-তে পৌঁছানো না গেলে, cluster ইচ্ছে করে কোনো write-ই নেয় না।",
        ],
        callout: "Consensus latency আর availability দিয়ে সঠিকতা কেনে। এটি ছোট, গুরুত্বপূর্ণ সিদ্ধান্তে খরচ করুন — প্রতিটি like আর page view-এ নয়।",
        changes: ["~ প্রতিটি write: + 1টি majority round trip", "~ একটি election প্রায় এক সেকেন্ড write থামায়"],
      },
      {
        short: "বাস্তবে",
        title: "আপনি এটি লেখার চেয়ে অনেক বেশি ব্যবহার করেন",
        body: [
          "প্রায় কেউ নিজে Raft বা Paxos implement করে না। আপনি একটি ছোট consensus cluster চালান — <b>etcd</b>, <b>ZooKeeper</b> অথবা <b>Consul</b> — আর তাতে শুধু গুরুত্বপূর্ণ তথ্য রাখেন: leader কে, configuration কী বলে, কোন lock কে ধরে রেখেছে।",
          "বাকি সবকিছু তার ওপর নির্ভর করে। Kubernetes তার পুরো cluster state etcd-তে রাখে। Kafka Raft দিয়ে তার controller নির্বাচন করে। CockroachDB, Spanner আর MongoDB-এর মতো database প্রতিটি shard বা replica set-এর ভেতরে consensus চালিয়ে failover ঠিক করে।",
        ],
        callout: "Replication lesson যখন বলেছিল “সবচেয়ে হালনাগাদ follower উন্নীত করুন”, এটাই সেই যন্ত্রপাতি যা সেটাকে নিরাপদ করে।",
        changes: ["+ Cluster-এর ওপর নির্ভরশীল তিনটি system"],
      },
      {
        short: "Recap",
        title: "Recap",
        body: [
          "<ul class=\"takeaways\"><li>Timeout <b>মরা</b> থেকে <b>পৌঁছানো যায় না</b> আলাদা করতে পারে না — সরল failover split brain-এর ঝুঁকি নেয়।</li><li><b>Majority rule</b>: election আর write-এ সব node-এর অর্ধেকের বেশি লাগে, আর দুটো majority সবসময় overlap করে।</li><li><b>Term</b> গুলো leader গুলোকে ক্রম করে: বেশি term জেতে আর stale leader সরে দাঁড়ায়।</li><li>একটি majority log করার পর একটি write <b>committed</b> হয় — তার আগে কখনো নয়।</li><li>Zone জুড়ে <b>3 বা 5</b>টি node চালান, আর log-এর বাইরে যেকোনো কিছুর জন্য <b>fencing token</b> ব্যবহার করুন।</li></ul>",
        ],
        callout: "এরপর: <b>Transaction ও Isolation</b> — অনেক request একসঙ্গে একটি database বদলালে তাকে সঠিক রাখা।",
      },
    ],
  },
  "transactions": {
    goals: [
      "Read-then-write race কীভাবে বেশি বিক্রি করে",
      "Row lock আর atomic update",
      "Optimistic concurrency আর isolation level",
      "Phantom আর write skew",
      "Deadlock আর constraint, নিরাপত্তা জাল হিসেবে",
      "মেয়াদ-শেষ হওয়া hold সহ ছোট transaction",
    ],
    steps: [
      {
        short: "শেষ আসন",
        title: "একটি আসন বাকি",
        body: [
          "Ana আর Ben দুজনেই একটি concert-এর শেষ আসনটি চান। তাদের request আলাদা app server-এ গিয়ে পড়ে, যেগুলো একটি database ভাগ করে।",
          "Booking code যুক্তিসংগত দেখায়: কয়টি আসন বাকি আছে <b>read</b> করুন, আর একটি থাকলে booking <b>write</b> করুন।",
        ],
        callout: "প্রতিটি request একা সঠিক। সমস্যা শুধু তখনই হাজির হয় যখন দুটো একসঙ্গে চলে।",
      },
      {
        short: "Race",
        title: "দুজনেই পেয়ে যায়",
        body: [
          "কেউ লেখার আগেই দুটো server “1টি আসন বাকি” পড়ে। দুটোই সিদ্ধান্ত নেয় আসনটি খালি আছে, দুটোই লেখে, আর দুটোই নিশ্চিতকরণ পাঠায়।",
          "একটি আসন, দুটো ticket। এটাই একটি <span class=\"term\">race condition</span> — এখানে একটি <b>lost update</b>: Ben-এর write নীরবে Ana-র write-এর ওপর লিখে দিল।",
        ],
        callout: "Race পরীক্ষায় বিরল আর production-এ সাধারণ — ঠিক যখন সবচেয়ে ব্যস্ত, যেমন ticket বিক্রি শুরু হওয়ার মুহূর্ত।",
        changes: ["+ দুটোই “1টি বাকি” পড়ে", "+ দুটোই “0টি বাকি” লেখে", "− Seat 7 দুবার বিক্রি"],
      },
      {
        short: "যথেষ্ট নয়",
        title: "শুধু transaction এটা থামায় না",
        body: [
          "এটাকে <code>BEGIN … COMMIT</code>-এ মুড়ুন আর booking সর্ব-অথবা-কিছুই-নয় হয়ে যায় — কিন্তু এটি এখনো দুবার বিক্রি হতে পারে। বেশির ভাগ database-এর default isolation level-এর অধীনে (<b>read committed</b>), প্রতিটি read সরলভাবে সর্বশেষ committed মানটি দেখে: 1।",
          "<span class=\"term\">Isolation</span> হলো transaction-এর সেই অংশ যা বলে সমান্তরাল transaction গুলো পরস্পরের কী দেখতে পারে। Default ইচ্ছে করে দুর্বল, গতির জন্য।",
        ],
        callout: "ACID-এর “I” একটি dial, switch নয়। আপনার database default হিসেবে কোন level ব্যবহার করে তা জানুন (PostgreSQL আর SQL Server: read committed; MySQL: repeatable read)।",
        changes: ["+ Booking-এর চারপাশে BEGIN … COMMIT", "− এখনো দুবার বিক্রি হয়"],
      },
      {
        short: "Lock করুন",
        title: "সিদ্ধান্ত নেওয়ার সময় row lock করুন",
        body: [
          "<code>SELECT … FOR UPDATE</code> দিয়ে পড়ুন। Ana-র transaction row 7 lock করে; Ben-এর সেটা পড়ার চেষ্টা করলে, database তাকে Ana commit না করা পর্যন্ত <b>অপেক্ষা</b> করতে বাধ্য করে (তার request-কে database-এ ধরে থাকতে দেখুন)।",
          "তারপর Ben নতুন মানটি পড়ে — 0 — আর বিনীত “বিক্রি হয়ে গেছে” পায়।",
        ],
        callout: "Lock COMMIT পর্যন্ত ধরে রাখা হয়, তাই এই transaction গুলো ছোট রাখুন: একটি lock ধরে থাকা অবস্থায় কখনো user, payment API বা ধীর কিছুর অপেক্ষা করবেন না।",
        changes: ["~ FOR UPDATE দিয়ে read", "+ Ben Ana-র lock-এর জন্য প্রায় 40 ms অপেক্ষা করে", "~ আসন একবারই বিক্রি হয়"],
      },
      {
        short: "Atomic",
        title: "অথবা একটি statement-এ করুন",
        body: [
          "প্রায়ই প্রথমে পড়ার দরকারই নেই। Database-কে যাচাই আর বদল এক atomic ধাপে করতে দিন:",
          "<code>UPDATE seats SET left = left − 1 WHERE id = 7 AND left > 0</code> — তারপর দেখুন এটি কয়টি row বদলেছে। 1 মানে আপনি আসনটি পেয়েছেন; 0 মানে সেটা চলে গেছে।",
        ],
        callout: "Counter, stock level আর balance সাধারণত একটি শর্তাধীন UPDATE হিসেবে সবচেয়ে নিরাপদ। যাচাই আর বদলের মধ্যে কোনো ফাঁক নেই, round trip জুড়ে কোনো lock ধরে রাখা নেই।",
        changes: ["~ একটি UPDATE-এ যাচাই আর বদল", "~ Ben-এর update 0টি row বদলায় → বিক্রি হয়ে গেছে"],
      },
      {
        short: "Version",
        title: "Optimistic: একটি version number যাচাই করুন",
        body: [
          "Lock <em>pessimistic</em>: সেগুলো conflict ধরে নেয় আর অন্যদের অপেক্ষা করায়। <span class=\"term\">Optimistic concurrency</span> ধরে নেয় conflict বিরল: row-টি তার version সহ পড়ুন, তারপর <code>… WHERE id = 7 AND version = 8</code> লিখুন, সেটাকে 9-এ বাড়িয়ে।",
          "কেউ প্রথমে পৌঁছে গেলে, version আর মেলে না, write 0টি row বদলায়, আর আপনি আবার load করে চেষ্টা করেন। কেউ অপেক্ষা করে না।",
        ],
        callout: "আদর্শ যখন user রা কিছুক্ষণ সম্পাদনা করেন — একটি document, profile, cart। মিনিট ধরে lock ধরে রাখলে সবাই আটকে যেত।",
        changes: ["+ version column", "~ Ben-এর write প্রত্যাখ্যাত (version বদলেছে) → আবার চেষ্টা → বিক্রি হয়ে গেছে"],
      },
      {
        short: "Level",
        title: "Isolation level",
        body: [
          "Database কয়েকটি isolation level দেয়। শক্তিশালী গুলো বেশি anomaly ঠেকায়, কিন্তু transaction গুলোকে বেশি অপেক্ষা করতে বা abort হতে বাধ্য করে।",
          "<table class=\"compare\"><thead><tr><th></th><th>ঠেকায়</th><th>দাম</th></tr></thead><tbody><tr><td><b>Read committed</b></td><td>Dirty read</td><td>সবচেয়ে কম</td></tr><tr><td><b>Snapshot / repeatable read</b></td><td>+ বদলাত read; কিছু database-এ lost update<sup>1</sup></td><td>কিছু abort</td></tr><tr><td><b>Serializable</b></td><td>সবকিছু: যেন একটা একটা করে</td><td>সবচেয়ে বেশি abort — আবার চেষ্টা করুন</td></tr></tbody></table>",
          "<small><sup>1</sup> PostgreSQL দ্বিতীয় writer-কে abort করে; MySQL-এর repeatable read lost update-কে পেরিয়ে যেতে দেয়। একই নাম, আলাদা গ্যারান্টি — আপনার database-এর documentation যাচাই করুন।</small>",
        ],
        callout: "Serializable হলে, database anomaly অনুমোদনের বদলে একটি transaction abort করতে পারে। আপনার code-কে সেটা ধরে আবার চেষ্টা করতে হবে।",
      },
      {
        short: "Phantom",
        title: "কেস: এখনো নেই এমন row lock করা",
        body: [
          "একটি নতুন booking flow আসন counter ফেলে bookings table যাচাই করে: “seat 7-এর জন্য booking আছে কি? না — একটি insert করুন।” দুটো transaction-ই এমনকি <code>FOR UPDATE</code> ব্যবহার করে…",
          "…কিন্তু lock করার মতো এখনো কোনো row নেই। দুটোই কিছু দেখে না, দুটোই insert করে, আর seat 7 দুবার booking হয়। আপনার যাচাই আর write-এর মধ্যে হাজির হওয়া row-কে বলে <span class=\"term\">phantom</span>; যা পড়লেন তার ওপর সিদ্ধান্ত নিয়ে অন্য কিছু লেখাকে বলে <span class=\"term\">write skew</span>।",
        ],
        callout: "Fix: serializable isolation, বিদ্যমান parent row lock করা (আসন নিজে), অথবা একটি unique constraint — দেখুন পরের ধাপ গুলো।",
        changes: ["+ যাচাই-তারপর-insert booking flow", "− FOR UPDATE-এর lock করার row পাওয়া যায় না", "− Seat 7 দুবার booking"],
      },
      {
        short: "Deadlock",
        title: "কেস: deadlock",
        body: [
          "Lock নিজের ফাঁদ আনে। Ana account A থেকে B-তে টাকা পাঠান: তিনি A lock করেন, তারপর B চান। একই মুহূর্তে Ben B থেকে A-তে পাঠান: তিনি B lock করেন, তারপর A চান।",
          "প্রতিটি চিরকাল অন্যের অপেক্ষা করে। Database চক্রটি ধরে — কিছু engine-এ সঙ্গে সঙ্গে, অন্যগুলোতে প্রায় এক সেকেন্ড পর — আর (Ben-এর) একটি transaction abort করে, যাকে আবার চেষ্টা করতে হয়।",
        ],
        callout: "সবসময় একই ক্রমে lock নিয়ে এটি ঠেকান — যেমন, প্রথমে সবচেয়ে কম account id। তাহলে চক্র গঠিত হতে পারে না।",
        changes: ["+ দুটো transfer A আর B-কে বিপরীত ক্রমে lock করে", "− দুটোই পরস্পরের অপেক্ষা করে", "~ Database Ben-এর transaction abort করে"],
      },
      {
        short: "Constraint",
        title: "Constraint: শেষ রক্ষা লাইন",
        body: [
          "Code বদলায়, আর কেউ শেষে এমন booking path লিখবে যে lock ভুলে যায়। তাই database-কেই নিয়ম প্রয়োগ করতে দিন: bookings table-এ <code>(concert, seat)</code>-এর ওপর একটি <span class=\"term\">unique constraint</span>।",
          "এখন seat 7-এর দ্বিতীয় booking application code যা-ই করুক না কেন duplicate-key error দিয়ে প্রত্যাখ্যাত হয়।",
        ],
        callout: "Invariant গুলোকে constraint হিসেবে এনকোড করুন — unique, foreign key, check (balance ≥ 0)। Code-এ bug থাকলেও সেগুলো টিকে থাকে।",
        changes: ["+ Bookings-এ UNIQUE (concert, seat)", "~ একটি duplicate booking প্রত্যাখ্যাত হয়"],
      },
      {
        short: "ধীর lock",
        title: "কেস: payment-এর সময় ধরে রাখা lock",
        body: [
          "নিরাপদ থাকতে, কেউ card payment <em>ভেতরে</em> সরিয়ে আনে booking transaction-এর: seat 7 lock করুন, payment provider-কে ডাকুন, তারপর commit করুন। Provider 3 সেকেন্ড নেয়।",
          "ওই 3 সেকেন্ড seat lock থাকে, আর এর অন্য প্রতিটি ক্রেতা অপেক্ষা করে — প্রতিটি একটি database connection ধরে। Sale-এর দিনে connection pool শুকিয়ে যায় আর পুরো site থমকে যায়।",
        ],
        callout: "কখনো ধীর কিছুর অপেক্ষা করবেন না — user, payment API, email — database lock বা খোলা transaction ধরে থাকা অবস্থায়।",
        changes: ["+ Transaction-এর ভেতরে payment কল", "~ প্রতি চেষ্টায় Seat 7 3 সেকেন্ড lock থাকে", "− Connection pool শেষ"],
      },
      {
        short: "Hold",
        title: "সংরক্ষণ করুন, pay করুন, তারপর নিশ্চিত করুন",
        body: [
          "এটাকে ছোট ধাপে ভাগ করুন। Transaction 1 seat 7-কে <b>Ana-র জন্য 12:10 পর্যন্ত held</b> চিহ্নিত করে আর সঙ্গে সঙ্গে commit করে। তারপর তিনি pay করেন — কোনো transaction-এর বাইরে। Transaction 2 seat-কে <b>sold</b> চিহ্নিত করে।",
          "তিনি কখনো pay না করলে, একটি cleanup job মেয়াদ-শেষ hold গুলো ছেড়ে দেয়। Ben-কে সঙ্গে সঙ্গে বলা হয় আসনটি নেওয়া — কোনো অপেক্ষা নেই, সেকেন্ড ধরে কোনো lock ধরে রাখা নেই।",
        ],
        callout: "এটাই প্রতিটি ticket আর airline site-এর “10 মিনিটের জন্য আসন held” timer। মেয়াদ-সহ reservation লম্বা lock বদলায়।",
        changes: ["~ Transaction 1: seat hold করুন (12:10-এ শেষ)", "~ Transaction-এর বাইরে payment", "~ Transaction 2: নিশ্চিত করুন", "+ মেয়াদ-শেষ hold ছেড়ে দেওয়া হয়েছে"],
      },
      {
        short: "Recap",
        title: "Recap",
        body: [
          "<ul class=\"takeaways\"><li>সমান্তরালে <b>read-then-write</b> race আর lost update ঘটায়।</li><li><b>Row lock</b>, একটি <b>atomic UPDATE</b>, অথবা <b>version check</b> দিয়ে ঠিক করুন।</li><li>Isolation level অপেক্ষা আর <b>retry</b>-এর বিনিময়ে সঠিকতা দেয়।</li><li><b>সামঞ্জস্যপূর্ণ ক্রমে</b> lock নিন; নিয়ম গুলো <b>constraint</b> দিয়ে সমর্থন করুন।</li><li>Transaction <b>ছোট</b> রাখুন: payment-এর অপেক্ষায় lock নয়, reservation ধরে রাখুন।</li></ul>",
        ],
        callout: "এরপর: <b>File ও Media</b> — photo আর video database-এর বদলে কোথায় যায়, আর কীভাবে সেগুলো সেখানে পৌঁছায় আর ফিরে আসে।",
      },
    ],
  },
  "files": {
    goals: [
      "Object storage-এ byte, database-এ metadata",
      "Presigned URL দিয়ে সরাসরি upload; বড় file অংশে",
      "Processing, CDN delivery আর adaptive video",
      "Metadata আর file গুলোকে তালে রাখা",
      "Storage class, lifecycle আর private bucket",
    ],
    steps: [
      {
        short: "BLOB",
        title: "Database-এ photo",
        body: [
          "<em>Napkin Math</em>-এর PhotoShare app সরলভাবে শুরু হয়েছিল: upload করা একটি photo তার caption, owner আর তারিখের ঠিক পাশে একটি <span class=\"term\">BLOB</span> — একটি binary column — হিসেবে save হয়। একটি database, একটি backup, দেখার একটি জায়গা।",
          "প্রথম কয়েক হাজার user-এর জন্য এটি পুরোপুরি ভালো কাজ করে।",
        ],
        callout: "একটি photo কয়েক megabyte; তার সম্পর্কে তথ্য — owner, আকার, caption, কখন — কয়েকশো byte। সেগুলো খুব আলাদা ধরনের data।",
      },
      {
        short: "আটকে যায়",
        title: "দিনে দুই টেরাবাইট",
        body: [
          "এখন দিনে এক million photo আসে, প্রতিটি 2 MB করে: <b>দিনে 2 TB</b>, এক বছরে 730 TB। Database, তার replica আর তার backup সব ওই পরিমাণে বাড়ে। একটি restore দিন নেয়, আর প্রতিটি নতুন replica-কে সবকিছু copy করতে হয়।",
          "প্রতিটি photo view-ও app server আর database-এর মধ্য দিয়ে ভ্রমণ করে। Image গুলো দরকারি row গুলোকে database-এর memory থেকে ঠেলে বের করে দেয়, আর caption আর like-এর query ধীর হয়ে যায়।",
        ],
        callout: "Database ছোট record খোঁজা আর update করার জন্য তৈরি। Megabyte ভেতরে আর বাইরে পাঠানো দামি কাজ যা শুধু পথে বাধা দেয়।",
        changes: ["~ দিনে 1 M upload × 2 MB", "− Database, replica আর backup ফুলে ওঠে", "− Photo view বাকি সবকিছুকে ঠেলে বের করে"],
      },
      {
        short: "Object storage",
        title: "Byte object storage-এ, তথ্য database-এ",
        body: [
          "Byte গুলো <span class=\"term\">object storage</span>-এ সরান — Amazon S3, Google Cloud Storage, Azure Blob Storage। এটি একটি বিশাল key → file store: <code>photos/9f2c.jpg</code>-এর মতো একটি key-এর নিচে একটি file <code>PUT</code> করুন, <code>GET</code> করে ফিরে পান। কোনো query নেই, কোনো join নেই — আর কোনো ব্যবহারিক আকার সীমা নেই।",
          "এটি প্রতিটি object আপনার জন্য কয়েকটি data centre জুড়ে copy করে আর প্রতি terabyte-এ database disk-এর চেয়ে অনেক সস্তা। Database একটি photo-র জন্য একটি ছোট row রাখে: তার key, owner, আকার আর ধরন।",
        ],
        callout: "এই ভাগ — database-এ metadata, object storage-এ byte — এভাবেই প্রায় প্রতিটি product file জমা রাখে, profile picture থেকে multi-gigabyte video পর্যন্ত।",
        changes: ["+ Byte-এর জন্য object storage", "~ Database প্রতি photo-তে প্রায় 1 KB-র একটি row রাখে", "~ Database বৃদ্ধি: দিনে 2 TB → 1 GB"],
      },
      {
        short: "Server দিয়ে",
        title: "কেস: phone connection-এ 2 GB video",
        body: [
          "Upload গুলো এখনো storage-এর পথে app server গুলোর <em>মধ্য দিয়ে</em> প্রবাহিত হয়। একটি phone থেকে 2 GB video মিনিট নেয়, আর পুরো সময় সেটি একটি server connection আর memory খোলা ধরে রাখে — শুধু byte এগিয়ে দেওয়ার জন্য।",
          "App server গুলো শেষে bandwidth-এর জন্য মাপা হয় তারা আসলে যে logic চালায় তার জন্য নয়, আর video upload-এর burst সবার page load ধীর করে।",
        ],
        callout: "আপনার server গুলো যদি শুধু byte relay করে যা সেগুলো দেখে না, সেগুলো দামি মধ্যস্থতাকারী।",
        changes: ["+ Video upload, সর্বোচ্চ 2 GB পর্যন্ত", "− প্রতিটি upload মিনিট ধরে একটি app server ধরে রাখে"],
      },
      {
        short: "Presigned",
        title: "সরাসরি storage-এ upload করুন",
        body: [
          "তার বদলে, app অনুমতি হাতে দিয়ে পথ থেকে সরে যায়। Phone জিজ্ঞেস করে “আমি কি 2 GB video upload করতে পারি?”; app user যাচাই করে, একটি <code>pending</code> row লেখে, আর একটি <span class=\"term\">presigned URL</span> দিয়ে উত্তর দেয়: app-এর key দিয়ে signed একটি link যা পরের 15 মিনিটের জন্য <em>একটি</em> upload-কে, <em>একটি</em> key-তে অনুমতি দেয়।",
          "Phone byte গুলো সরাসরি object storage-এ পাঠায়। Upload শেষ হলে, storage একটি event পাঠায় আর app row-টাকে <code>uploaded</code> চিহ্নিত করে।",
        ],
        callout: "Signature content type আর সর্বোচ্চ আকারও পিন করতে পারে, যাতে URL আবার ব্যবহার করে আপনার bucket-এ অন্য কিছু ঢালা যায় না।",
        changes: ["+ App একটি presigned URL জারি করে", "+ Phone সরাসরি storage-এ upload করে", "+ Storage “upload complete” রিপোর্ট করে"],
      },
      {
        short: "অংশে",
        title: "বড় file: অংশে অংশে upload",
        body: [
          "Phone network-এ একটি 2 GB request কদাচিৎ এক টুকরোতে পৌঁছায়। একটি <span class=\"term\">multipart upload</span> file-কে অংশে ভাগ করে — ধরুন প্রতিটি 10 MB — সমান্তরালে পাঠানো হয়, প্রতিটির নিজের presigned URL সহ।",
          "ব্যর্থ একটি অংশ সরলভাবে আবার পাঠানো হয়; পড়ে যাওয়া connection শেষ যে অংশটি এসেছিল সেখান থেকে আবার শুরু হয়। প্রতিটি অংশ ভেতরে গেলে, একটি চূড়ান্ত কল সেগুলোকে একটি object-এ সেলাই করে।",
        ],
        callout: "সমান্তরাল অংশ গুলো আরও দ্রুতও: কয়েকটি connection একটি link-কে একটার চেয়ে ভালো ভরে। পরিত্যক্ত, অর্ধেক-শেষ upload গুলো স্বয়ংক্রিয়ভাবে সরান, নইলে তাদের অংশ জমা রাখতে পয়সা দিতে হবে।",
        changes: ["~ 2 GB → 10 MB-র 200টি অংশ", "+ ব্যর্থ অংশ গুলো নিজে নিজে আবার চেষ্টা করা হয়", "+ পড়ে যাওয়া connection-এর পর upload আবার শুরু হয়"],
      },
      {
        short: "Processing",
        title: "যে version গুলো মানুষ আসলে download করে বানান",
        body: [
          "আসল (original) কদাচিৎ যা আপনি দেখান। প্রতিটি “upload complete” event একটি queue-তে যায় (দেখুন <em>Message Queues</em>), আর worker গুলো বানায় app-এর যা লাগে: প্রতিটি photo-র thumbnail আর দুই বা তিনটি আকার, malware-এর জন্য scan, আর — কিছু share করার আগে — photo-র metadata-তে লুকানো GPS অবস্থান সরানো।",
          "Video গুলো কয়েকটি resolution-এ transcode করা হয়। কোনো worker শেষ করলে, এটি নতুন file গুলো save করে আর row-টাকে <code>ready</code> চিহ্নিত করে; ততক্ষণ app “processing…” দেখায়।",
        ],
        callout: "কখনো upload বিশ্বাস করবেন না। আসল file type, আকার আর content worker গুলোতে যাচাই করুন, শুধু client যা দাবি করেছে তা নয়।",
        changes: ["+ Upload event → job queue → worker", "+ Thumbnail, আকার, transcode", "+ অবস্থান data সরানো, malware scan"],
      },
      {
        short: "CDN",
        title: "Edge থেকে পরিবেশন করুন",
        body: [
          "Download upload-এর চেয়ে অনেক বেশি, তাই সেগুলোও app-এর মধ্য দিয়ে আসা উচিত নয়। Photo গুলো একটি <b>CDN</b> দ্বারা পরিবেশিত হয় (দেখুন <em>Content Delivery</em>) যার origin হিসেবে object storage: একটি শহরের প্রথম দর্শক সবচেয়ে কাছের edge-এ একটি copy টানে, তার পরের সবাই সেখান থেকে পায়।",
          "প্রতিটি version-কে এমন key দিন যা তার content বদলালে বদলায় — <code>photos/9f2c_w640.webp</code> — আর এটি কখনো stale না হয়েই এক বছর cache করা যায়।",
        ],
        callout: "Private photo-র জন্য, app স্বল্পমেয়াদী signed CDN URL হাতে দেয় — presigned upload-এর একই ধারণা, উল্টো দিকে।",
        changes: ["+ Object storage-এর সামনে CDN", "~ সবচেয়ে কাছের edge থেকে view পরিবেশিত", "~ Photo load: 120 → 35 ms"],
      },
      {
        short: "Video",
        title: "Video: player-কে বাছতে দিন",
        body: [
          "একটি video file খেলার আগেই download করার জন্য অনেক বড়, আর দর্শকদের connection প্রতি সেকেন্ডে বদলায়। তাই প্রতিটি video কয়েক সেকেন্ডের segment-এ কাটা হয়, কয়েকটি quality-তে encode করা হয় — 240p থেকে 1080p পর্যন্ত — সবগুলো তালিকাভুক্ত একটি ছোট playlist file সহ।",
          "Player CDN থেকে segment ধরে ধরে আনে আর পরেরটির quality শেষটি কত দ্রুত এসেছিল তা থেকে বাছে। একটি ট্রেন tunnel-এ ঢোকে: ছবি জমে যাওয়ার বদলে 360p-তে নেমে যায়। এটাই <span class=\"term\">adaptive bitrate streaming</span> (HLS বা DASH)।",
        ],
        callout: "ছোট, আলাদাভাবে cache করা যায় এমন segment গুলোই video-কে CDN-এ এত ভালো কাজ করতে দেয়: প্রতিটি জনপ্রিয় segment প্রতিটি edge-এ গিয়ে পৌঁছায়।",
        changes: ["+ প্রতিটি video: 4-সেকেন্ডের segment × 5টি quality", "+ Player segment ধরে ধরে quality বদলায়"],
      },
      {
        short: "তালে",
        title: "কেস: row ছাড়া file, file ছাড়া row",
        body: [
          "দুটো store-এর মতভেদ হতে পারে। একটি phone তার presigned URL পেয়ে তারপর signal হারায়: row চিরদিন <code>pending</code> বলে। একজন user একটি photo মোছে: row যায়, কিন্তু file গুলো থেকে যায় — এখনো পয়সা খরচ করে, আর link রেখেছে এমন কারো কাছে এখনো পৌঁছানো যায়।",
          "যেকোনো দুই-system update-এর মতো এটি ঠিক করুন (দেখুন <em>Sagas</em>): প্রতিটি row-এর একটি <b>status</b>; storage event সেটাকে এগিয়ে নেয়; delete প্রথমে row সরায় আর file delete গুলো queue করে; আর একটি রাতের <b>cleanup job</b> এক দিনের পুরনো <code>pending</code> row আর কোনো row নির্দেশ করে না এমন file পরিষ্কার করে।",
        ],
        callout: "অনেক জায়গায় user data মোছা আইনি দায়িত্ব। নিশ্চিত করুন মোছা প্রতিটি copy-তে পৌঁছায়: আকার, transcode, backup আর CDN।",
        changes: ["+ প্রতিটি row-এ status: pending → uploaded → ready", "+ Delete: প্রথমে row, তারপর queue করা file delete", "+ রাতে orphan পরিষ্কার"],
      },
      {
        short: "Lifecycle",
        title: "পুরনো file সস্তা কোথাও থাকতে পারে",
        body: [
          "বেশির ভাগ photo তাদের প্রথম কয়েক সপ্তাহে দেখা হয় আর তারপর প্রায় কখনোই না। Object store গুলো <b>storage class</b> বিক্রি করে: hot data-র জন্য standard, কমের জন্য “infrequent access”, আর archive tier যা তার এক ভগ্নাংশ খরচ করে — কিন্তু পড়তে বেশি দাম নেয়, অথবা মিনিট থেকে ঘণ্টা নেয়।",
          "একটি <span class=\"term\">lifecycle rule</span> object গুলোকে স্বয়ংক্রিয়ভাবে সরায়: 90 দিনের পুরনো original গুলো একটি archive tier-এ যায়, অথচ মানুষ এখনো browse করে এমন ছোট আকার hot থাকে।",
        ],
        callout: "দামি read-সহ সস্তা storage আপনি এখনো প্রায়ই পড়েন এমন data-র জন্য ফাঁদ। Archive করার আগে যাচাই করুন আপনার file গুলো আসলে কীভাবে অ্যাক্সেস করা হয়।",
        changes: ["+ Lifecycle: original → 90 দিন পর archive", "~ এক বছর পর storage বিল $16,800 → ≈ $6,300 / মাস"],
      },
      {
        short: "Public bucket",
        title: "কেস: যেকোনো মানুষ তালিকাভুক্ত করতে পারে এমন bucket",
        body: [
          "একজন developer “image দেখাতে” bucket-কে public করে। মাস পরে কেউ আবিষ্কার করে তারা সেটা <b>তালিকাভুক্ত</b> করতে পারে — আর কখনো upload করা প্রতিটি photo download করতে পারে, private গুলো আর তাদের অবস্থান data-সহ original গুলোও। এমন ফাঁস সবচেয়ে সাধারণ cloud breach গুলোর অন্যতম।",
          "Bucket গুলো private রাখুন আর account level-এ public access আটকান। Signed URL সহ CDN দিয়ে পরিবেশন করুন, প্রতিটি service-কে এমন key দিন যা শুধু তার নিজের path ছুঁতে পারে, আর শেষ লাইন হিসেবে অনুমান করা যায় না এমন object নাম ব্যবহার করুন, একমাত্র লাইন হিসেবে নয়।",
        ],
        callout: "Random key access control নয়। Private file পড়তে শুধু একটি URL লাগলে, ওই URL-কে মেয়াদ শেষ হতে হবে।",
        changes: ["− যেকোনো মানুষের তালিকাভুক্ত করা যায় এমন bucket", "+ Public access আটকানো, signed URL সহ CDN", "+ প্রতি service-এ least-privilege key"],
      },
      {
        short: "Recap",
        title: "Recap",
        body: [
          "<ul class=\"takeaways\"><li><b>Byte</b> object storage-এ, <b>metadata</b> database-এ — object-এর key দিয়ে যুক্ত।</li><li>Client presigned URL দিয়ে <b>সরাসরি</b> upload করে; বড় file <b>অংশে</b> যায় যা আবার চেষ্টা আর resume করা যায়।</li><li><b>Worker</b> গুলো thumbnail, আকার আর transcode বানায় — আর যা share করা উচিত নয় সরায়।</li><li><b>CDN</b> দিয়ে versioned key সহ পরিবেশন করুন; video <b>adaptive</b> segment-এ stream করুন।</li><li>Row আর file <b>তালে</b> রাখুন, পুরনো file <b>সস্তা class</b>-এ সরান, আর bucket <b>private</b> রাখুন।</li></ul>",
        ],
        callout: "Data ও Storage শেষ। পরের module: <b>Communication</b> — service গুলো পরস্পরের সঙ্গে কীভাবে কথা বলে।",
      },
    ],
  },
  "apis": {
    goals: [
      "API contract কী",
      "REST: resource আর verb",
      "GraphQL: ঠিক যা লাগে তা চাওয়া",
      "ভেতরের service গুলোর মধ্যে RPC",
      "Pagination আর API versioning",
    ],
    steps: [
      {
        short: "Contract",
        title: "Program-গুলোর একটি contract লাগে",
        body: [
          "আপনার mobile app একটি profile দেখায়: নাম, avatar, শেষ তিনটি post আর একটি follower count। Data আপনার server-এ থাকে, তাই app-কে তা চাইতে হয়।",
          "একটি <span class=\"term\">API</span> হলো সম্মত উপায়ে চাওয়া: কোন address আছে, কী পাঠাবেন, আর কী ফিরে আসে। এখানে এটি HTTPS-এর ওপর JSON।",
        ],
        callout: "একটি API একটি প্রতিশ্রুতি। App গুলো একবার তার ওপর নির্ভর করলে, সেগুলো না ভেঙে তা বদলানো আসল design সমস্যা।",
      },
      {
        short: "REST",
        title: "REST: resource আর verb",
        body: [
          "<span class=\"term\">REST</span> data-কে address-সহ <b>resource</b> হিসেবে দেখে — <code>/users/42</code>, <code>/users/42/posts</code> — আর তাদের ওপর HTTP verb ব্যবহার করে: পড়তে <code>GET</code>, তৈরি করতে <code>POST</code>, update করতে <code>PUT</code>/<code>PATCH</code>, সরাতে <code>DELETE</code>।",
          "এটি সরল, প্রতিটি tool-এর সঙ্গে কাজ করে, আর <code>GET</code> response browser আর CDN দিয়ে cache করা যায়। <code>GET</code>, <code>PUT</code> আর <code>DELETE</code> <span class=\"term\">idempotent</span>-ও — একটি পুনরাবৃত্ত করলে আর কিছু বদলায় না — অথচ <code>POST</code> নয়, যা client আবার চেষ্টা করলেই গুরুত্বপূর্ণ।",
        ],
        callout: "Status code গুলোও অর্থ বহন করে: 200 OK, 201 Created, 404 Not Found, 429 Too Many Requests, 500 server error।",
        changes: ["+ Profile screen-এর জন্য তিনটি endpoint"],
      },
      {
        short: "4G-তে",
        title: "Phone-এ বকবক আর ফোলা",
        body: [
          "Phone-এ, প্রতিটি round trip-এর দাম প্রায় 100 ms। Client তার তিনটি কল একটির পর একটি করে — প্রায়ই তাকে করতেই হয়, কারণ একটি কলের আগের উত্তরের একটি id লাগে — তাই screen টানা তিনটির অপেক্ষা করে।",
          "প্রতিটি endpoint <em>পুরো</em> object-ও ফেরত দেয়: প্রায় 3 KB দেখাতে 48 KB আসে। এটাই <span class=\"term\">over-fetching</span>; একটি screen-এর জন্য কয়েকটি কল লাগাই <span class=\"term\">under-fetching</span>।",
        ],
        callout: "Round trip আর অপব্যয়িত byte সেখানে সবচেয়ে বেশি ক্ষতি করে যেখানে network সবচেয়ে ধীর — ঠিক যেখানে mobile user-রা আছে।",
        changes: ["~ Network: 4G, প্রতি round trip-এ 100 ms", "~ Screen তৈরি: 210 → 420 ms", "− download করা data-র 94% অব্যবহৃত"],
      },
      {
        short: "GraphQL",
        title: "GraphQL: ঠিক যা লাগে তা চাওয়া",
        body: [
          "<span class=\"term\">GraphQL</span> হলে, client ঠিক যে আকার চায় তার বর্ণনাসহ একটি query পাঠায়। GraphQL server প্রতিটি অংশ তার পেছনের service গুলো থেকে আনে আর শুধু ওই field গুলো ফেরত দেয়।",
          "একটি request phone থেকে বেরিয়ে, Users আর Posts service-এ ভাগ হয়ে, একটি response হিসেবে ফিরে আসতে দেখুন।",
        ],
        callout: "দারুণ যখন অনেক আলাদা client (iOS, Android, web, TV) প্রতিটি একই backend থেকে সামান্য আলাদা data লাগে।",
        changes: ["~ REST API → GraphQL endpoint", "+ তার পেছনে Users আর Posts service", "~ 3টি round trip → 1টি", "~ 48 KB → 3 KB"],
      },
      {
        short: "খাঁজ",
        title: "নমনীয় query দামি হতে পারে",
        body: [
          "Client <em>যা কিছু</em> schema অনুমোদন করে চাইতে পারে — follower-এর follower-এর follower সহ, তাদের সব post নিয়ে। একটি নির্দোষ-দেখানো query (বড় বর্গ) Users service গলিয়ে দেয়।",
          "আর যেহেতু query গুলো সাধারণত একটি মাত্র URL-এ <code>POST</code> হিসেবে পাঠানো হয়, সাধারণ HTTP cache আর CDN persisted query-র মতো বাড়তি কাজ ছাড়া সাহায্য করতে পারে না।",
        ],
        callout: "Production GraphQL-এর query depth আর cost limit লাগে, আর প্রায়ই অনুমোদিত (“persisted”) query-র একটি allow-list লাগে।",
        changes: ["+ গভীরভাবে বাসা বাঁধা একটি query", "~ Users service overload"],
      },
      {
        short: "RPC",
        title: "Data center-এর ভেতরে: RPC",
        body: [
          "API-এর পেছনে, service গুলো ক্রমাগত পরস্পরকে ডাকে। এখানে সাধারণ পছন্দ <span class=\"term\">RPC</span> (remote procedure call): অন্য machine-এ একটি function ডাকা যেন সেটি স্থানীয় — আজ সাধারণত <b>gRPC</b>।",
          "Contract হলো একটি typed schema (Protocol Buffers); দুই পাশের code সেটা থেকে তৈরি হয়, আর message গুলো HTTP/2-এর ওপর সংকুচিত binary হিসেবে ভ্রমণ করে।",
        ],
        callout: "gRPC দ্রুত আর কঠোরভাবে typed, আর streaming সমর্থন করে — কিন্তু browser এটা natively বলতে পারে না (তাদের একটি gRPC-Web proxy লাগে), তাই এটি বেশির ভাগ আপনার network-এর ভেতরেই থাকে।",
        changes: ["~ API → service: gRPC + protobuf"],
      },
      {
        short: "Pagination",
        title: "কেস: 2 million আইটেমের একটি তালিকা",
        body: [
          "একজন celebrity-র follower তালিকায় 2 millionটি entry আছে। একটি response-এ ফেরত দেওয়া মানে শত শত megabyte আর খুব লম্বা অপেক্ষা। API তালিকা গুলো <b>page</b>-এ ফেরত দেয়।",
          "<code>?offset=40000&limit=20</code> সরল দেখায়, কিন্তু database এখনো 40,000টি row পেরিয়ে হাঁটে। একটি <span class=\"term\">cursor</span> — “id 9f3c-এর পরের 20টি” — একটি index দিয়ে সরাসরি সেখানে লাফায়, আর নতুন আইটেম এলে কিছু এড়িয়ে যায় না বা পুনরাবৃত্তি করে না।",
        ],
        callout: "প্রতিটি response-এ পরের page-এর cursor ফেরত দিন। Client শুধু সেটা আবার পাঠায়।",
        changes: ["+ Follower গুলো একবারে 20টি করে ফেরত দেওয়া হয়", "~ Cursor-ভিত্তিক paging"],
      },
      {
        short: "Version",
        title: "কেস: field বদলালে পুরনো app ভাঙে",
        body: [
          "একটি গোছগাছ <code>name</code>-কে <code>display_name</code>-এ বদলে দেয়। নতুন app ঠিক আছে — কিন্তু কোটি ফোন এখনো গত বছরের সংস্করণ চালায়, আর তাদের profile screen এখন crash করে।",
          "Mobile app-কে update করতে বাধ্য করা যায় না। তাই API গুলো <b>additive</b> ভাবে বিকশিত হয়: নতুন field যোগ করুন, পুরনোটা রাখুন, আর প্রায় কেউ ডাকে না হলে শুধু সরান। সত্যিকারের ভাঙা বদলের জন্য, একটি নতুন সংস্করণ প্রকাশ করুন (<code>/v2/</code>) আর দুটোই চালান।",
        ],
        callout: "একটি API public হয়ে গেলে, প্রতিটি field একটি প্রতিশ্রুতি। ভাঙার আগে মাপুন কে সেটা ব্যবহার করে।",
        changes: ["− পুরনো app সংস্করণ crash করে", "~ Fix: name রাখুন, display_name যোগ করুন", "+ ভাঙা বদলের জন্য /v2"],
      },
      {
        short: "বাছাই",
        title: "কোনটি, কোথায়?",
        body: [
          "<table class=\"compare\"><thead><tr><th></th><th>সেরা</th><th>সতর্ক থাকুন</th></tr></thead><tbody><tr><td><b>REST</b></td><td>Public API, সরল CRUD, caching</td><td>প্রতি screen-এ অনেক কল</td></tr><tr><td><b>GraphQL</b></td><td>অনেক client, নানা screen</td><td>দামি query, caching</td></tr><tr><td><b>gRPC</b></td><td>Service-to-service</td><td>Browser-এর জন্য নয়</td></tr></tbody></table>",
          "সেগুলো খুশি মনে মেশে: client-দের জন্য edge-এ REST বা GraphQL, ভেতরে service-এর মধ্যে gRPC।",
        ],
        callout: "যে style-ই হোক, আপনার API-এর version দিন আর বিদ্যমান client কখনো ভাঙবেন না — field যোগ করুন, বদলে নাম বদলাবেন না বা সরাবেন না।",
      },
      {
        short: "Recap",
        title: "Recap",
        body: [
          "<ul class=\"takeaways\"><li><b>API</b> হলো program গুলোর মধ্যে একটি contract।</li><li><b>REST</b>: resource + HTTP verb; সরল আর cache করা যায়, কিন্তু সমৃদ্ধ screen-এর জন্য বকবক।</li><li><b>GraphQL</b>: একটি query, ঠিক field; দামি query থেকে রক্ষা করুন।</li><li><b>gRPC</b>: ভেতরের service গুলোর মধ্যে দ্রুত, typed কল।</li><li>লম্বা তালিকা <b>cursor</b> দিয়ে page করুন; API <b>additive</b> ভাবে বিকশিত করুন।</li></ul>",
        ],
        callout: "এরপর: <b>Message Queue</b> — এমন কাজের জন্য যা উত্তরটির অপেক্ষা কাউকে করতে বাধ্য করা উচিত নয়।",
      },
    ],
  },
  "queues": {
    goals: [
      "Slow কাজ request-এর ভেতরে কেন থাকা উচিত নয়",
      "Producer, queue আর consumer",
      "Spike-কে backlog হিসেবে শোষণ করা",
      "Ack, retry আর dead-letter queue",
      "Ordering, partition আর backpressure",
    ],
    steps: [
      {
        short: "Slow upload",
        title: "Request-এর ভেতরে ধীর কাজ",
        body: [
          "Creator-রা video upload করেন, আর প্রতিটাকে কয়েকটি আকারে transcode করতে হয় — প্রায় 30 সেকেন্ডের ভারী কাজ। এখন web server upload request-এর <em>ভেতরে</em> সেটা করে।",
          "তাই creator 30 সেকেন্ড spinner-এর দিকে তাকিয়ে থাকে, অনেক request timeout হয়, আর server গুলো video নিয়ে ঘষতে থাকলে site-এর অন্য প্রতিটি page-ও ধীর হয়ে যায়।",
        ],
        callout: "Request-এর ভেতরে ধীর, ভারী বা অবিশ্বস্ত যেকোনো কিছু — video, email, report, তৃতীয় পক্ষের কল — user-দের তার জন্য অপেক্ষা করতে বাধ্য করে।",
      },
      {
        short: "Queue যোগ করুন",
        title: "মাঝখানে একটি queue বসান",
        body: [
          "Web server এখন শুধু upload জমা রাখে, একটি <span class=\"term\">message queue</span>-এ একটি ছোট <b>job</b> message রাখে, আর সঙ্গে সঙ্গে উত্তর দেয়: “processing — আমরা জানিয়ে দেব”।",
          "আলাদা <span class=\"term\">worker</span> machine গুলো queue থেকে job টানে আর নিজের গতিতে transcode করে। Web server হলো <b>producer</b>; worker গুলো <b>consumer</b>।",
        ],
        callout: "জনপ্রিয় queue: RabbitMQ, Amazon SQS, Google Pub/Sub, আর Kafka (একটি log যা queue হিসেবেও কাজ করে)।",
        changes: ["+ Queue", "+ 2টি worker", "~ Upload response: 30 s → 80 ms"],
      },
      {
        short: "Spike",
        title: "Spike একটি backlog হয়ে ওঠে",
        body: [
          "একজন বড় creator live হয় আর upload দশ গুণ লাফায়। Queue ছাড়া, ওই spike web server গুলোকে চ্যাপ্টা করে দিত।",
          "এখন web tier দ্রুত থাকে — এটি শুধু enqueue করে — আর job গুলো সরলভাবে পালার অপেক্ষা করে। Worker গুলো স্থির গতিতে কাজ করে আর ভিড়ের পর ধরে ওঠে।",
        ],
        callout: "একটি queue “এখনই অনেক বেশি কাজ”-কে বদলে দেয় “পরে একটু বেশি অপেক্ষা”-তে। একে বলে load levelling।",
        changes: ["~ Upload ×10", "+ Backlog তৈরি হয়: 1,200টি job", "~ Upload response প্রায় ~85 ms-এই থাকে"],
      },
      {
        short: "আরও worker",
        title: "সেটা শুকিয়ে ফেলতে worker যোগ করুন",
        body: [
          "দ্রুত ধরে উঠতে হবে? আরও worker শুরু করুন। তারা সব একই queue থেকে টানে, আর প্রতিটি job ঠিক <b>একজনের</b> কাছেই যায় — <span class=\"term\">competing consumers</span> pattern।",
          "Worker গুলো stateless, তাই সেগুলো যোগ করা সহজ, আর অনেক team queue-র দৈর্ঘ্যের ওপর স্বয়ংক্রিয়ভাবে scale করে।",
        ],
        callout: "Producer আর consumer এখন স্বাধীনভাবে scale করে: traffic-এর জন্য web server যোগ করুন, processing-এর জন্য worker।",
        changes: ["+ আরও 3টি worker", "~ Backlog: 1,200 → 300, আর কমছে"],
      },
      {
        short: "Crash",
        title: "একটি worker job-এর মাঝখানে মারা যায়",
        body: [
          "একটি worker transcode-এর মাঝপথে crash করে। Queue যদি প্রতিটি job হাতে দেওয়ার মুহূর্তেই মুছে ফেলত, ওই video সরলভাবে হারিয়ে যেত — creator চিরকাল অপেক্ষা করে।",
          "Machine গুলো সারাক্ষণ crash করে, restart হয় আর বদলানো হয়। Queue-কে সেটা ধরে নিতে হয়।",
        ],
        callout: "একটি job হাতে দেওয়া আর সেটা শেষ করা এক নয়।",
        changes: ["− Worker crash করেছে", "− তার চলমান job গুলো হারানো"],
      },
      {
        short: "Ack",
        title: "শেষ হলে acknowledge করুন",
        body: [
          "Fix: একটি job শুধু <em>লুকানো</em> থাকে যখন কোনো worker-এর কাছে থাকে। Worker শেষ করলে, এটি একটি <span class=\"term\">acknowledgement</span> পাঠায় আর job-টি মোছা হয়। Timeout-এর মধ্যে ack নেই? Job-টি আবার হাজির হয় আর আরেকটি worker সেটা তোলে।",
          "খাঁজ: একটি job এখন <b>দুবার</b> চলতে পারে (ধরুন, একটি worker শেষ করে কিন্তু ack করার আগে মারা যায়)। তাই job গুলোকে <span class=\"term\">idempotent</span> হতে হবে — পুনরাবৃত্ত করলে নিরাপদ।",
        ],
        callout: "এটাই “at-least-once” delivery, queue-র norm। Exactly-once খুব কঠিন; idempotent consumer একই ফলাফল দেয়।",
        changes: ["+ প্রতিটি job-এর পর ack", "+ Ack না হওয়া job 60 সেকেন্ড পর আবার দেওয়া হয়", "~ হারানো job: 12 → 0"],
      },
      {
        short: "Poison",
        title: "Poison message আর dead-letter queue",
        body: [
          "একটি upload একটি নষ্ট file। যে প্রতিটি worker সেটা চেষ্টা করে crash করে বা ব্যর্থ হয়, job-টি আবার দেওয়া হয়, আর আবার ব্যর্থ হয় — চিরকাল, worker অপব্যয় করে আর অন্যদের আটকায়।",
          "তাই queue গুলো চেষ্টা গোনে। ধরুন 3টি ব্যর্থতার পর message-টিকে একজন মানুষ বা script-কে পরীক্ষা করার জন্য একটি <span class=\"term\">dead-letter queue</span> (DLQ)-তে সরানো হয়।",
        ],
        callout: "DLQ-র আকারে alert দিন। বাড়তে থাকা dead-letter queue প্রায়ই bug-এর প্রথম লক্ষণ।",
        changes: ["− Crash করা worker সরানো হয়েছে", "+ Dead-letter queue", "~ ব্যর্থ job গুলো 3টি চেষ্টার পর সরিয়ে রাখা হয়"],
      },
      {
        short: "ক্রম",
        title: "কেস: ক্রমের বাইরে message",
        body: [
          "একটি আলাদা queue account event বহন করে: <code>created</code>, <code>email changed</code>, <code>deleted</code>। সমান্তরালে টানা কয়েকটি worker হলে, একটি ধীর worker “email changed” শেষ করতে পারে <em>পরে</em> অন্য worker ইতিমধ্যে “deleted” process করার পর।",
          "অনেক queue কোনো ordering guarantee-ই দেয় না — আর ক্রমিক গুলোও কয়েকটি consumer সমান্তরালে কাজ করলেই তা হারায়।",
        ],
        callout: "সঠিকতা ক্রমের ওপর নির্ভর করলে, আপনাকে স্পষ্টভাবে তার জন্য design করতে হবে।",
        changes: ["+ Account event: created → changed → deleted", "− process করা হয়েছে created → deleted → changed হিসেবে"],
      },
      {
        short: "Partition",
        title: "Partition দিয়ে প্রতি key-তে ক্রম",
        body: [
          "Kafka-র মতো system একটি topic-কে <span class=\"term\">partition</span>-এ ভাগ করে। একই key-ওয়ালা message (ধরুন, account id) সবসময় একই partition-এ যায়, আর প্রতিটি partition এক worker দিয়ে, ক্রমে পড়া হয়।",
          "তাই একটি account-এর event গুলো ক্রমে থাকে, অথচ আলাদা account গুলো partition জুড়ে সমান্তরালে process হয়।",
        ],
        callout: "ক্রম প্রতি key-তে গ্যারান্টি দেওয়া হয়, বৈশ্বিক নয়। বৈশ্বিক ক্রম মানে একটি consumer — আর কোনো parallelism নেই।",
        changes: ["+ 4টি partition, account id ধরে key করা", "~ প্রতিটি worker একটি partition দখল করে", "~ প্রতি account-এর event ক্রমে থাকে"],
      },
      {
        short: "Backpressure",
        title: "Backlog যখন কখনো শুকায় না",
        body: [
          "Queue spike শোষণ করে — কিন্তু job গুলো যদি worker গুলো শেষ করার চেয়ে <em>ঘণ্টার পর ঘণ্টা</em> দ্রুত আসে, backlog চিরকাল বাড়ে। Job গুলো ক্রমে পুরনো হয়, আর শেষে storage শেষ হয়ে যায়।",
          "শুধু দৈর্ঘ্য নয়, queue-র <b>বয়স</b> দেখুন, আর পেছনে ঠেলুন: worker গুলো autoscale করুন, queue সীমিত করুন, আর producer গুলোকে ধীর হতে বলুন (অথবা স্পষ্ট “try later” দিয়ে নতুন job প্রত্যাখ্যান করুন)।",
        ],
        callout: "একটি queue সময় কেনে, ক্ষমতা নয়। দীর্ঘমেয়াদে, throughput-কে arrival rate-এর সঙ্গে মিলতে হবে।",
        changes: ["+ Alert: সবচেয়ে পুরনো job > 10 মিনিট", "+ Queue সীমিত করা হয়েছে · producer গুলোকে পরে আবার চেষ্টা করতে বলা হয়েছে"],
      },
      {
        short: "Recap",
        title: "Recap",
        body: [
          "<ul class=\"takeaways\"><li>ধীর কাজ request থেকে সরান: একটি job <b>enqueue</b> করুন আর সঙ্গে সঙ্গে উত্তর দিন।</li><li>Queue <b>spike শোষণ করে</b>; backlog শুকিয়ে ফেলতে <b>worker</b> যোগ করুন।</li><li>শেষ করার পর <b>ack</b> করুন; ack না হওয়া job আবার চেষ্টা করা হয় — job গুলো <b>idempotent</b> রাখুন।</li><li>পুনরাবৃত্ত ব্যর্থতা একটি <b>dead-letter queue</b>-এ পার্ক করুন।</li><li>Partition দিয়ে <b>প্রতি key-তে</b> ক্রম রাখুন; <b>queue-র বয়স</b> দেখুন আর পেছনে ঠেলুন।</li></ul>",
        ],
        callout: "এরপর: <b>Pub/Sub ও Event</b> — যখন একটি জিনিস ঘটলে অনেকগুলোকে trigger করা উচিত।",
      },
    ],
  },
  "pubsub": {
    goals: [
      "সরাসরি কল কেন service গুলোকে একসঙ্গে বেঁধে দেয়",
      "Publisher, topic আর subscriber",
      "Queue বনাম topic",
      "Event-driven design-এর দাম",
      "Outbox pattern আর event replay",
    ],
    steps: [
      {
        short: "সবাইকে ডাকুন",
        title: "Checkout সবাইকে ডাকে",
        body: [
          "যখন একটি order দেওয়া হয়, আরও চারটি জিনিস ঘটতে হয়: confirmation email পাঠানো, stock সংরক্ষণ, analytics রেকর্ড, loyalty point যোগ।",
          "Order service পালা করে প্রতিটিকে ডাকে আর প্রতিটি উত্তরের অপেক্ষা করে, তাই ক্রেতা চারটিরই অপেক্ষা করে — প্রায় এক সেকেন্ড।",
        ],
        callout: "Order সম্পর্কে চিন্তা করে এমন প্রতিটি নতুন feature মানে order service বদলানো, পরীক্ষা করা আর আবার deploy করা।",
      },
      {
        short: "Email down",
        title: "Email down, তাই কেউ কিনতে পারে না",
        body: [
          "Email provider-এর outage আছে। Order service-এর সেটাতে কল ব্যর্থ হয় — আর যেহেতু checkout প্রতিটি কলের অপেক্ষা করে, <b>checkout ব্যর্থ হয়</b>।",
          "একটি confirmation email, যা সহজেই দশ মিনিট পরে পাঠানো যেত, সব বিক্রি থামিয়ে দিল।",
        ],
        callout: "সরাসরি কল হলে availability গুণ হয়: প্রতিটিতে 99.9% করে চারটি service checkout-কে প্রায় 99.6% দেয়।",
        changes: ["− Email service down", "− Checkout গুলো ব্যর্থ হচ্ছে"],
      },
      {
        short: "Publish করুন",
        title: "বদলি একটি event publish করুন",
        body: [
          "Order service এখন order save করে আর <span class=\"term\">event bus</span>-এর একটি topic-এ একটি event — <code>OrderPlaced</code> — <b>publish</b> করে, তারপর ক্রেতাকে সঙ্গে সঙ্গে উত্তর দেয়।",
          "Email, inventory, analytics আর loyalty প্রতিটি topic-টিতে <b>subscribe</b> করে, আর প্রতিটি event-এর নিজের copy পায়।",
        ],
        callout: "সাধারণ broker: Kafka, Amazon SNS + SQS, Google Pub/Sub, RabbitMQ (fanout exchange), Redis Streams।",
        changes: ["+ Event bus · topic “orders”", "~ 4টি সরাসরি কল → 1টি published event", "~ Checkout: 920 → 140 ms"],
      },
      {
        short: "Queue বনাম topic",
        title: "Queue নাকি topic?",
        body: [
          "আগের lesson-এ, প্রতিটি job <b>একজন</b> worker-এর কাছেই যেত — একটি queue কাজ ভাগ করে দেয়। একটি topic উল্টোটা করে: প্রতিটি event <b>প্রতিটি</b> subscriber-এর কাছে যায় — এটি খবর ছড়ায়।",
          "আসল system মেশায়: প্রতিটি subscribing service event-এর নিজের queue পায়, ওই service-এর চলমান instance যতগুলোই হোক তাদের মধ্যে ভাগ করা।",
        ],
        callout: "Queue: “কেউ এটা করুন।” Topic: “এটা ঘটেছে।”",
      },
      {
        short: "নতুন subscriber",
        title: "নতুন feature শুধু subscribe করে",
        body: [
          "Risk team প্রতিটি order fraud-এর জন্য যাচাই করতে চায়। তারা <code>OrderPlaced</code>-এ subscribe করা একটি service বানায় — আর এটুকুই।",
          "Order service বদলায়নি, আবার deploy হয়নি, আর fraud checking আছে বলেও জানে না। এটাই <span class=\"term\">loose coupling</span>।",
        ],
        callout: "Publisher-রা তাদের subscriber গুলোকে জানে না। Team গুলো release সমন্বয় না করেই event-এর প্রতিক্রিয়া যোগ করতে পারে।",
        changes: ["+ Fraud check subscribe করে", "~ Order service: কোনো বদল নেই"],
      },
      {
        short: "ধরে ওঠা",
        title: "Subscriber down? সে ধরে ওঠে",
        body: [
          "Email আবার down। এবার checkout টের পায় না: event bus email-এর subscription-এ event গুলোর copy রাখে যতক্ষণ না সেটা ফিরে আসে।",
          "Email সেরে উঠলে, এটি backlog-এর মধ্য দিয়ে কাজ করে আর প্রতিটি confirmation বাইরে যায় — একটু দেরি করে, কিন্তু কোনোটিই হারায় না।",
        ],
        callout: "Event গুলো টেকসই: একটি ধীর বা ভাঙা subscriber শুধু নিজেকেই দেরি করে।",
        changes: ["− Email service down", "+ তার event গুলো তার subscription-এ অপেক্ষা করে", "~ Checkout প্রভাবিত নয়"],
      },
      {
        short: "Trade-off",
        title: "Event-এর দাম কী",
        body: [
          "Event service গুলোকে আলাদা করে, কিন্তু প্রবাহ দেখা কঠিন হয়ে ওঠে: “order দেওয়া হলে কী ঘটে?” এখন পাঁচটি codebase জুড়ে ছড়ানো।",
          "Subscriber গুলো একটু পরে কাজ করে (eventual consistency), event দুবার আসতে পারে বা ক্রমের বাইরে আসতে পারে, আর debugging-এর ভালো tracing লাগে।",
        ],
        callout: "Event গুলোকে অতীত কালে তথ্য হিসেবে নাম দিন (OrderPlaced, PaymentFailed), আর প্রতিটি subscriber-কে idempotent করুন।",
      },
      {
        short: "Outbox",
        title: "কেস: save হয়েছে, কিন্তু কখনো ঘোষণা হয়নি",
        body: [
          "Order service order-টি তার database-এ save করে, তারপর <code>OrderPlaced</code> publish করে। একদিন এটি ওই দুটো ধাপের মাঝে crash করে: order আছে, কিন্তু কোনো event পাঠানো হয়নি। কোনো email নেই, কোনো stock সংরক্ষণ নেই, কোনো loyalty point নেই।",
          "Fix: <span class=\"term\">transactional outbox</span>। Order-এর <em>একই</em> database transaction-এ একটি <code>outbox</code> table-এ event লিখুন; একটি relay তারপর outbox-এর সবকিছু bus-এ publish করে।",
        ],
        callout: "হয় order আর তার event দুটোই save হয়, অথবা কোনোটাই নয়। Bus গ্রহণ না করা পর্যন্ত relay আবার চেষ্টা করে — তাই subscriber গুলোকে duplicate সামলাতে হবে। এটি table poll করতে পারে, অথবা database-এর নিজের log tail করতে পারে (<b>change data capture</b>, যেমন Debezium)।",
        changes: ["+ Orders DB ওপরে outbox table সহ", "+ Relay outbox থেকে publish করে", "~ Crash-এর পর আর হারানো event নেই"],
      },
      {
        short: "Replay",
        title: "কেস: ইতিহাস replay করা",
        body: [
          "Analytics এমন bug খুঁজে পায় যা শেষ 30 দিনের revenue ভুল গোনে। একটি ক্লাসিক queue হলে, consume হওয়ার পর ওই event গুলো চলে যায়।",
          "Kafka-র মতো log-based bus দিন বা সপ্তাহ ধরে event <b>রেখে দেয়</b>। Analytics তার code ঠিক করে, অবস্থান 30 দিন আগে rewind করে, আর প্রতিটি event আবার process করে — অন্য subscriber গুলো প্রভাবিত হয় না।",
        ],
        callout: "রেখে দেওয়া event গুলো একটি একদম নতুন subscriber-কেও খালি থেকে শুরু না করে ইতিহাস থেকে তার data বানাতে দেয়।",
        changes: ["+ Bus 30 দিনের event রেখে দেয়", "~ Analytics rewind করে আবার process করে"],
      },
      {
        short: "Recap",
        title: "Recap",
        body: [
          "<ul class=\"takeaways\"><li>সরাসরি কল caller-কে <b>ধীর</b> আর <b>ভঙ্গুর</b> করে, আর প্রতিটি team-কে তার সঙ্গে বাঁধে।</li><li>একটি event <b>publish</b> করুন; প্রতিটি <b>subscriber</b> নিজের copy পায়।</li><li>নতুন feature <b>শুধু subscribe করে</b>; down subscriber পরে <b>ধরে ওঠে</b>।</li><li>এর দাম দিন eventual consistency, duplicate আর কঠিন tracing দিয়ে।</li><li>Save আর event যাতে কখনো দ্বিমত না করে <b>outbox</b> ব্যবহার করুন; রেখে দেওয়া log <b>replay</b> সম্ভব করে।</li></ul>",
        ],
        callout: "এরপর: <b>Real-time Update</b> — event গুলোকে পুরো পথ একজন user-এর screen পর্যন্ত নিয়ে যাওয়া।",
      },
    ],
  },
  "realtime": {
    goals: [
      "HTTP নিজে কেন push করতে পারে না",
      "Short polling বনাম long polling",
      "Server-Sent Event আর WebSocket",
      "Persistent connection গুলো scale করা",
      "Offline user আর presence",
    ],
    steps: [
      {
        short: "ঢোকার পথ নেই",
        title: "Bob একটি message পাঠাল। Alice জানবে কীভাবে?",
        body: [
          "Bob-এর message chat server-এ পৌঁছায়। Alice-এর phone-এ সেটা সঙ্গে সঙ্গে দেখানো উচিত।",
          "কিন্তু সাধারণ HTTP হলো request → response: শুধু <b>client</b>-ই কথোপকথন শুরু করতে পারে। Server-এর Alice-এর phone-এ ডেকে “তোমার মেইল আছে” বলার কোনো উপায় নেই।",
        ],
        callout: "Phone আর browser বাড়ির router আর mobile network-এর পেছনে বসে থাকে যেগুলো আসা connection আটকায় — client-কেই বাইরে পৌঁছাতে হয়।",
      },
      {
        short: "Polling",
        title: "Polling: বারবার জিজ্ঞেস করতে থাকা",
        body: [
          "সবচেয়ে সরল fix: Alice-এর app প্রতি 2 সেকেন্ডে জিজ্ঞেস করে “নতুন কিছু আছে?” বেশির ভাগ উত্তর খালি (ফ্যাকাশে dot); মাঝে মাঝে একটি message বহন করে (সবুজ)।",
          "সাধারণ request দিয়ে বানানো সহজ — কিন্তু message গুলো সর্বোচ্চ 2 সেকেন্ড দেরি হয়, আর বেশির ভাগ request অপব্যয়িত।",
        ],
        callout: "Polling ধীরে বদলায় এমন জিনিসের জন্য ঠিক আছে — একটি build status, একটি order tracking page — বুদ্ধিমান ব্যবধানে।",
        changes: ["+ Alice প্রতি 2 সেকেন্ডে poll করে"],
      },
      {
        short: "Scale-এ",
        title: "এক million phone-এ polling",
        body: [
          "এবার গুণ করুন। এক million user প্রতিটি প্রতি 2 সেকেন্ডে জিজ্ঞেস করা মানে প্রতি সেকেন্ডে অর্ধেক million request — আর তাদের 95% “নতুন কিছু নেই” উত্তর পায়।",
          "আপনি এমন fleet-এর জন্য পয়সা দিচ্ছেন যার প্রধান কাজ না বলা। Delay কাটতে দ্রুত polling সেটা আরও খারাপ করে।",
        ],
        callout: "Polling freshness-কে load-এর বিনিময়ে দেয়: delay অর্ধেক করুন, request দ্বিগুণ করুন।",
        changes: ["~ User: 1 → 1,000,000", "~ প্রতি সেকেন্ডে 500,000 request, 95% খালি"],
      },
      {
        short: "Long polling",
        title: "Long polling: request খোলা রাখুন",
        body: [
          "সঙ্গে সঙ্গে “কিছু নেই” উত্তর দেওয়ার বদলে, server request-টিকে <b>খোলা ধরে রাখে</b> (request-কে server-এ অপেক্ষা করতে দেখুন) যতক্ষণ না একটি message আসে, অথবা প্রায় 30 সেকেন্ড পেরোয়। তারপর এটি উত্তর দেয়, আর app সঙ্গে সঙ্গে আবার জিজ্ঞেস করে।",
          "Message গুলো এখন প্রায় সঙ্গে সঙ্গে আসে, আর খালি উত্তর বিরল।",
        ],
        callout: "Long polling যেকোনো জায়গায় কাজ করে যেখানে সাধারণ HTTP কাজ করে, তাই ভালো কিছু না থাকলে fallback হিসেবে এটি এখনো ব্যবহৃত হয়।",
        changes: ["~ Server প্রতিটি request ধরে রাখে যতক্ষণ না খবর থাকে", "~ Delay: সর্বোচ্চ 2 s → 100 ms-এর নিচে", "~ খালি response: 95% → 10%"],
      },
      {
        short: "SSE",
        title: "Server-Sent Event: শেষ না হওয়া এক response",
        body: [
          "<span class=\"term\">Server-Sent Event</span> (SSE) হলে, app একটি request করে আর server কখনো response শেষ করে না। তার বদলে, এটি ঘটার সঙ্গে সঙ্গে প্রতিটি নতুন event ওই খোলা stream-এ লিখে দেয়।",
          "এটি একমুখী (server → client), সাধারণ HTTP, আর browser স্বয়ংক্রিয়ভাবে আবার connect করে। Alice এখনো তার নিজের message সাধারণ request দিয়ে পাঠায়।",
        ],
        callout: "Feed, notification, live score আর dashboard-এর জন্য আদর্শ — আর AI response token ধরে ধরে stream করার জন্য।",
        changes: ["+ Alice-এর কাছে একটি লম্বা-জীবন্ত event stream", "~ Delay → 50 ms-এর নিচে"],
      },
      {
        short: "WebSocket",
        title: "WebSocket: দুই দিকে কথা বলুন",
        body: [
          "একটি <span class=\"term\">WebSocket</span> HTTP request হিসেবে শুরু হয়, তারপর একটি স্থায়ী দুইমুখী connection-এ upgrade হয়। যেকোনো পাশ যেকোনো মুহূর্তে message পাঠাতে পারে, প্রতি message-এ ক্ষুদ্র overhead সহ।",
          "Bob আর Alice প্রতিটি একটি socket ধরে রাখে; message গুলো server-এর মধ্য দিয়ে কয়েক millisecond-এ দুই দিকে প্রবাহিত হয়।",
        ],
        callout: "WebSocket ব্যবহার করুন যখন client প্রায়ই উত্তর দেয়: chat, multiplayer game, collaborative editing, trading screen।",
        changes: ["+ স্থায়ী দুইমুখী connection", "~ পাঠাতে আর আলাদা request লাগে না"],
      },
      {
        short: "অনেক server",
        title: "Scaling: Alice কোন server-এ আছে?",
        body: [
          "প্রতিটি খোলা connection memory খরচ করে, তাই এক million user-এর অনেক chat server লাগে। এখন Bob-এর socket server 2-তে, কিন্তু Alice-এরটি server 1-এ — server 2 সরাসরি তাকে দিতে পারে না।",
          "তাই server গুলো <span class=\"term\">pub/sub</span> দিয়ে relay করে: server 2 Alice-এর channel-এ publish করে, আর যে server তার socket ধরে রেখেছে সে subscribe করে আর এগিয়ে দেয়। একটি message-কে লম্বা পথে যেতে দেখুন।",
        ],
        callout: "এটাই আগের lesson আবার — pub/sub হলো যেভাবে real-time system server জুড়ে message ছড়ায়।",
        changes: ["+ Server 2", "+ Server-এর মধ্যে pub/sub", "~ প্রতিটি socket ধরে রাখা server-এ message relay করা হয়"],
      },
      {
        short: "Offline",
        title: "কেস: Alice-এর phone offline",
        body: [
          "Alice subway-তে যায়। তার socket পড়ে যায়, আর Bob-এর message গুলোর কোথাও যাওয়ার নেই।",
          "তাই প্রতিটি message প্রথমে একটি store-এ <b>save</b> করা হয়, তারপর প্রাপক connected থাকলে push করা হয়। Alice আবার connect করলে, তার app বলে “আমি শেষ message 1041 দেখেছি” আর তার পরের সবকিছু আনে। সে offline থাকলে, একটি mobile <b>push notification</b> (APNs, FCM) তার phone জাগায়।",
        ],
        callout: "Real-time delivery একটি optimization। আবার connect হলে আনা জমা message-টাই সত্যের উৎস।",
        changes: ["− Alice offline", "+ Message গুলো প্রথমে জমা রাখা হয়", "+ আবার connect হলে ধরে ওঠা · push notification"],
      },
      {
        short: "Presence",
        title: "Presence: কে online আছে",
        body: [
          "একটি নামের পাশের সবুজ dot-এর <span class=\"term\">presence</span> লাগে: প্রতিটি app প্রতি 30 সেকেন্ডে একটি ছোট heartbeat পাঠায়, আর server “last seen” রেকর্ড করে। এক মিনিট heartbeat নেই মানে offline।",
          "এক million user হলে সেটা প্রতি সেকেন্ডে ~33,000টি heartbeat। Presence-কে মেয়াদ-শেষ হওয়া key সহ দ্রুত store-এ রাখুন, আর শুধু যারা আসলে ওই contact দেখছে তাদের কাছে বদল push করুন।",
        ],
        callout: "Presence design অনুযায়ী আনুমানিক — কয়েক সেকেন্ডের delay ঠিক আছে, আর এটি বিশাল traffic বাঁচায়।",
        changes: ["+ প্রতি 30 সেকেন্ডে heartbeat", "+ মেয়াদ-শেষ হওয়া key সহ presence store"],
      },
      {
        short: "Recap",
        title: "Recap",
        body: [
          "<table class=\"compare\"><thead><tr><th></th><th>Delay</th><th>দিক</th></tr></thead><tbody><tr><td><b>Polling</b></td><td>ব্যবধান পর্যন্ত</td><td>Client জিজ্ঞেস করে</td></tr><tr><td><b>Long polling</b></td><td>কম</td><td>Client জিজ্ঞেস করে, server অপেক্ষা করে</td></tr><tr><td><b>SSE</b></td><td>কম</td><td>Server → client</td></tr><tr><td><b>WebSocket</b></td><td>সবচেয়ে কম</td><td>দুই দিকে</td></tr></tbody></table>",
          "Persistent connection-এর scale-এ অনেক server লাগে, <b>pub/sub</b> দিয়ে যুক্ত। প্রতিটি message প্রথমে <b>জমা রাখুন</b>, যাতে offline user ফিরে এলে ধরে উঠতে পারে।",
        ],
        callout: "Communication শেষ। পরের module: <b>Reliability</b> — redundancy আর failover দিয়ে শুরু।",
      },
    ],
  },
  "redundancy": {
    goals: [
      "“Nine”-এ availability মাপা",
      "Single point of failure খুঁজে সরানো",
      "Failure domain জুড়ে copy ছড়ানো",
      "RTO, RPO আর failover পরীক্ষা",
      "খারাপ deploy, canary আর region",
    ],
    steps: [
      {
        short: "Nine",
        title: "সবকিছুর একটিতে কতটা available?",
        body: [
          "একটি সরল stack: একটি load balancer, একটি app server আর একটি database। প্রতিটি সময়ের 99.9% up থাকে — শুনতে দারুণ লাগে।",
          "কিন্তু একটি request-এর <b>তিনটিই</b> চলা লাগে, তাই তাদের availability গুণ হয়: 0.999 × 0.999 × 0.999 ≈ <b>99.7%</b>। সেটা বছরে প্রায় 26 ঘণ্টা downtime।",
        ],
        callout: "Availability সাধারণত “nine”-এ উদ্ধৃত হয়। প্রতিটি বাড়তি nine অনুমোদিত downtime 10 গুণ কাটে।",
      },
      {
        short: "SPOF",
        title: "প্রতিটি box একটি single point of failure",
        body: [
          "একটি <span class=\"term\">single point of failure</span> (SPOF) হলো এমন কিছু যার একা ব্যর্থতা system নামিয়ে দেয়। এখানে, সেটা প্রতিটি component।",
          "একটি খারাপ disk, একটি kernel panic, একটি ভুল deploy — যেকোনো একটি আর এক million user error page দেখে।",
        ],
        callout: "Hardware ব্যর্থ হয়, software crash করে আর মানুষ ভুল করে। ধরে নিন প্রতিটি ঘটবে — প্রশ্ন হলো তখন কী ভাঙে।",
        changes: ["+ 3টি single point of failure চিহ্নিত"],
      },
      {
        short: "প্রতিটির দুটো",
        title: "Redundancy: সবকিছুর দুটো",
        body: [
          "প্রতিটি অংশের জন্য একটি বাড়তি যোগ করুন: load balancer active–passive জুটি হিসেবে চলে, দুটো app server traffic ভাগ করে, আর database-এর একটি follower দখল নিতে প্রস্তুত থাকে।",
          "এখন outage-এর জন্য <em>দুটো</em> copy-কেই একসঙ্গে মারা যেতে হয় — 0.1% × 0.1% = 0.0001%। যেকোনো একটি machine হারানো কোনো ঘটনা নয়।",
        ],
        callout: "কাগজে, সমান্তরালে থাকা অংশ গুলো তাদের ব্যর্থতার সম্ভাবনা গুণ করে: দুটো 99.9% copy 99.9999% দেয়। আসল জুটি খারাপ করে — failover সময় নেয়, আর দুটো copy এখনো একটি building, একটি network আর আপনার deploy ভাগ করে — তাই আমরা সতর্ক 99.95% গুনি।",
        changes: ["+ Load balancer জুটি", "+ দ্বিতীয় app server", "+ Database follower", "~ Single point of failure: 3 → 0"],
      },
      {
        short: "একটি building",
        title: "একসঙ্গে ব্যর্থ হয় এমন copy",
        body: [
          "ওই সব copy একটি মাত্র data center-এ বসে থাকে। তারপর একটি power outage (অথবা বন্যা, fiber কাটা, cooling ব্যর্থতা) পুরো building নামিয়ে দেয় — আর তার সঙ্গে প্রতিটি “redundant” copy।",
          "একসঙ্গে অনেক component-এ আঘাত করা ব্যর্থতা গুলোকে বলে <span class=\"term\">correlated failure</span>। Redundancy শুধু তখনই সাহায্য করে যখন copy গুলো <em>স্বাধীনভাবে</em> ব্যর্থ হয়।",
        ],
        callout: "ভাগ করা power, network, rack, software সংস্করণ আর এমনকি একই খারাপ config push — সবই একসঙ্গে প্রতিটি copy নামিয়ে দিতে পারে।",
        changes: ["+ সবকিছু একটি data center-এ", "− Data center power outage", "− সব copy একসঙ্গে down"],
      },
      {
        short: "Zone",
        title: "Availability zone জুড়ে ছড়ান",
        body: [
          "Cloud region গুলো <span class=\"term\">availability zone</span>-এ ভাগ করা: আলাদা data center, kilometer থেকে দশক kilometer দূরে, নিজের power আর network সহ, দ্রুত link দিয়ে যুক্ত।",
          "প্রতিটি zone-এ একটি app server আর একটি database copy রাখুন। Zone-ব্যাপী বিপর্যয় এখন শুধু অর্ধেক নামিয়ে দেয়।",
        ],
        callout: "প্রতিটি scale-এ একই ধারণা: rack, zone জুড়ে ছড়ান আর — সবচেয়ে গুরুত্বপূর্ণ system-এর জন্য — পুরো region জুড়ে।",
        changes: ["− একক data center", "+ Zone A আর zone B", "~ প্রতি zone-এ প্রতিটি tier-এর একটি copy"],
      },
      {
        short: "Zone ব্যর্থ হয়",
        title: "Zone A অন্ধকার হয়ে যায় — failover",
        body: [
          "Zone A power হারায়। Health check ব্যর্থ হয়, load balancer সেখানে traffic পাঠানো থামিয়ে দেয়, আর zone B-এর follower leader-এ উন্নীত হয়।",
          "Request-এর মাঝখানে থাকা user error দেখে আবার চেষ্টা করতে পারে; এক মিনিটের মধ্যে সবকিছু zone B থেকে চলে।",
        ],
        callout: "Zone B-এর একা সব traffic বহন করার যথেষ্ট বাড়তি ক্ষমতা থাকতে হবে। যে redundancy চালাতে পারেন না তা redundancy নয়।",
        changes: ["− Zone A offline", "~ Traffic → শুধু zone B", "~ Follower leader-এ উন্নীত"],
      },
      {
        short: "RTO আর RPO",
        title: "কত দ্রুত, আর কতটা হারানো?",
        body: [
          "দুটো সংখ্যা একটি failover বর্ণনা করে। <span class=\"term\">RTO</span> (recovery time objective): service ফিরে আসতে কতক্ষণ। <span class=\"term\">RPO</span> (recovery point objective): সাম্প্রতিক data কতটা হারানো আপনার পক্ষে সম্ভব।",
          "Async replication মানে follower কয়েক সেকেন্ড পিছিয়ে থাকতে পারে — ওই write গুলো হারিয়ে যায়। Synchronous replication RPO শূন্যে নিয়ে যায়, ধীর write-এর দামে।",
        ],
        callout: "প্রথমে business-এর সঙ্গে RTO আর RPO ঠিক করুন; সেগুলো design (আর বিল) নির্ধারণ করে।",
      },
      {
        short: "Chaos",
        title: "পরীক্ষা-না-করা failover কাজ করে না",
        body: [
          "কখনো চলে না এমন failover পথ নীরবে পচে যায়: একটি config সরে যায়, একটি বাড়তি অনেক ছোট হয়ে যায়, একটি script-এ typo থাকে। আপনি আসল outage-এর সময় সেটা জানেন।",
          "তাই team গুলো <em>ইচ্ছে করে</em> জিনিস ভাঙে, production-এ, কর্মঘণ্টায় — <span class=\"term\">chaos engineering</span>। এখানে একটি পরীক্ষা একটি app server মেরে ফেলে আর সবাই system কীভাবে সামলায় দেখে।",
        ],
        callout: "Netflix-এর Chaos Monkey প্রতিদিন random server মেরে ফেলে। ছোট থেকে শুরু করুন: একটি পরিকল্পিত game day, একবারে একটি ব্যর্থতা।",
        changes: ["~ Zone A ফিরে এসেছে", "− ইচ্ছে করে একটি app server মারা হয়েছে", "~ অন্যটিতে traffic চলতে থাকে"],
      },
      {
        short: "খারাপ deploy",
        title: "কেস: একসঙ্গে সর্বত্র থাকা bug",
        body: [
          "Bug-সহ একটি নতুন release একই মুহূর্তে দুটো zone-এর প্রতিটি app server-এ যায়। প্রতিটি copy একই request-এ crash করে — সব copy একই ভাঙা code ভাগ করলে redundancy সাহায্য করে না।",
          "এটাই আসল outage-এর সবচেয়ে সাধারণ কারণ: hardware নয়, <b>বদল</b> — code, config, অথবা infrastructure।",
        ],
        callout: "একই copy গুলো একইভাবে ব্যর্থ হয়। একটি খারাপ বদল হলো আপনার নিজের ওপর চাপানো একটি correlated failure।",
        changes: ["+ সব server-এ একসঙ্গে Release v2.4", "− দুটো app server-ই crash করে"],
      },
      {
        short: "Canary",
        title: "Canary release",
        body: [
          "তার বদলে ধাপে ধাপে rollout করুন। প্রথমে একটি <span class=\"term\">canary</span>: একটি server, অথবা traffic-এর 1%, v2.4 পায়। কিছুক্ষণ বাকিদের বিরুদ্ধে তার error rate আর latency দেখুন।",
          "খারাপ দেখালে, rollback করুন — শুধু 1% user সংক্ষেপে প্রভাবিত হয়েছিল। ভালো দেখালে, 10%, 50%, 100%-এ চলতে থাকুন। অনেক team এক zone একবারেও deploy করে।",
        ],
        callout: "Feature flag এটাকে সম্পূরক করে: বন্ধ করে code ছাড়ুন, তারপর ধীরে ধীরে চালু করুন — আর লাগলে সঙ্গে সঙ্গে বন্ধ করুন।",
        changes: ["~ শুধু একটি server-এ v2.4", "~ traffic-এর 1%", "~ Error হলে স্বয়ংক্রিয় rollback"],
      },
      {
        short: "Region",
        title: "Zone-এর বাইরে: একাধিক region",
        body: [
          "Zone গুলো একটি building ব্যর্থ হওয়া থেকে রক্ষা করে। পুরো একটি <b>region</b> তবু নামতে পারে (একটি আঞ্চলিক network বা cloud control-plane outage), আর সেটা অন্য মহাদেশের user থেকে দূরে।",
          "বৈশ্বিক DNS বা anycast front door সহ দুটো region-এ চললে user গুলো সবচেয়ে কাছের সুস্থ region-এ যেতে পারে। কঠিন অংশ data: মহাসাগর পেরিয়ে copy গুলো ~100 ms lag নিয়ে replicate করে।",
        ],
        callout: "Multi-region দামি আর জটিল। বেশির ভাগ system একটি region-এ একাধিক zone প্লাস ভালো backup দিয়ে যথেষ্ট ভালোভাবে পরিবেশিত হয়।",
        changes: ["+ দ্বিতীয় region", "+ বৈশ্বিক front door সবচেয়ে কাছের সুস্থ region-এ route করে", "~ Cross-region replication ≈ 100 ms lag"],
      },
      {
        short: "Recap",
        title: "Recap",
        body: [
          "<ul class=\"takeaways\"><li>একটি শিকলে component গুলো তাদের availability <b>গুণ করে</b>।</li><li>Redundant copy দিয়ে <b>single point of failure</b> সরান।</li><li>Copy গুলোকে <b>স্বাধীনভাবে</b> ব্যর্থ হতে হবে: zone জুড়ে ছড়ান।</li><li><b>RTO/RPO</b> সেট করুন, আর দরকারের সময় কাজ করে এমনভাবে failover অনুশীলন করুন।</li><li>বেশির ভাগ outage <b>বদল</b>: <b>canary</b> দিয়ে rollout করুন।</li></ul>",
        ],
        callout: "এরপর: <b>Rate Limiting</b> — ভুল traffic-এর অতিরিক্ত থেকে system রক্ষা করা।",
      },
    ],
  },
  "rate-limiting": {
    goals: [
      "একজন client কেন সবাইকে না খাইয়ে রাখতে পারে",
      "Token bucket আর limiting algorithm",
      "অনেক gateway জুড়ে limit",
      "429, back-off আর per-tenant quota",
      "বৈশ্বিক overload-এর অধীনে load shedding",
    ],
    steps: [
      {
        short: "পালিয়ে যাওয়া",
        title: "একটি script, সবাই ভোগে",
        body: [
          "একজন customer-এর script-এ bug আছে: এটি tight loop-এ আপনার API ডাকে — প্রতি সেকেন্ডে 5,000টি request। API server গুলো প্রায় সব সময় তার ওপর খরচ করে।",
          "আসল user-দের request বন্যার পেছনে সারিতে দাঁড়ায় আর timeout হয়। কেউ আপনাকে attack করেনি; একজন client সরলভাবে তার ভাগের বেশি নিল।",
        ],
        callout: "ভাগ করা ক্ষমতার একটি fairness নিয়ম লাগে। ছাড়া, সবচেয়ে কোলাহলকারী client জেতে।",
      },
      {
        short: "সীমিত করুন",
        title: "Front door-এ একটি rate limiter",
        body: [
          "API-এর সামনের gateway-এ একটি <span class=\"term\">rate limiter</span> বসান। প্রতিটি client — API key, user id বা IP address ধরে চেনা — একটি budget পায়, ধরুন প্রতি সেকেন্ডে 10টি request।",
          "Budget-এর ভেতরের request গুলো পেরিয়ে যায়। বাকিগুলো API-কে কিছুই খরচ করার আগেই সঙ্গে সঙ্গে <code>429 Too Many Requests</code> দিয়ে প্রত্যাখ্যান করা হয়।",
        ],
        callout: "আগে প্রত্যাখ্যান করা সস্তা: gateway microseconds-এ উত্তর দেয়, আর API কখনো বাড়তিটা দেখে না।",
        changes: ["+ Rate limiter সহ gateway", "~ Script প্রতি সেকেন্ডে 10টি request-এ সীমিত", "~ API CPU: 99% → 45%"],
      },
      {
        short: "Token bucket",
        title: "এটি কীভাবে গোনে: token bucket",
        body: [
          "সবচেয়ে সাধারণ algorithm হলো <span class=\"term\">token bucket</span>। প্রতিটি client-এর সর্বোচ্চ 10টি token ধরে রাখা একটি bucket থাকে, প্রতি সেকেন্ডে 10 করে ভরে। প্রতিটি request একটি token নেয়; খালি bucket মানে 429।",
          "আসল একজন user-এর bucket বেশির ভাগ ভরা থাকে (সবুজ dot গুলো)। Script সঙ্গে সঙ্গে তার bucket খালি করে দেয় আর খালিই থাকে।",
        ],
        callout: "Bucket-এর আকার ছোট burst অনুমোদন করে; refill rate লম্বা মেয়াদের গড় সীমিত করে। দুটো সংখ্যা, ব্যাখ্যা করা সহজ।",
        changes: ["+ প্রতি client-এর একটি bucket"],
      },
      {
        short: "Algorithm",
        title: "Window বনাম bucket",
        body: [
          "একটি সরলতর <b>fixed window</b> ক্যালেন্ডার মিনিটে request গোনে আর :00-এ reset হয়। সহজ — কিন্তু একজন client 12:00:59-এ পুরো এক মিনিটের budget পাঠাতে পারে, আবার 12:01:00-এ: দুই সেকেন্ডে limit-এর দ্বিগুণ।",
          "একটি <b>sliding window</b> ওই কিনারা মসৃণ করে; একটি <b>token bucket</b> নিয়ন্ত্রিত burst অনুমোদন করে। বেশির ভাগ API gateway পরের দুটোর একটা ব্যবহার করে।",
        ],
        callout: "তার বদলে স্থির প্রবাহ লাগবে (যেমন, একটি ভঙ্গুর partner API-তে)? একটি leaky bucket request গুলোকে সারিতে রাখে আর নির্দিষ্ট গতিতে ছাড়ে।",
      },
      {
        short: "অনেক gateway",
        title: "অনেক gateway, একটি budget",
        body: [
          "একটি gateway যথেষ্ট নয়, তাই আপনি load balancer-এর পেছনে কয়েকটি চালান। প্রতিটি যদি নিজে নিজে গোনে, 10টি gateway-তে ছড়ানো একজন client তার limit-এর 10 গুণ পায়।",
          "তাই gateway গুলো counter গুলো একটি ভাগ করা, দ্রুত store-এ রাখে (প্রায়ই Redis): প্রতিটি request একটি atomic increment করে আর মোট যাচাই করে।",
        ],
        callout: "ভাগ করা store প্রতি request-এ প্রায় 1 ms যোগ করে। কিছু system প্রতি সেকেন্ডে স্থানীয় counter sync করে গতি আর নির্ভুলতার মধ্যে একটু বিনিময় করে।",
        changes: ["+ দ্বিতীয় gateway", "+ ভাগ করা counter store", "− প্রতি-client bucket গুলো এখন store-এ থাকে"],
      },
      {
        short: "পিছিয়ে যাওয়া",
        title: "Client-দের কীভাবে আচরণ করতে হয় বলুন",
        body: [
          "একটি ভালো 429 বলে কখন ফিরে আসতে হবে: একটি <code>Retry-After: 30</code> header, প্লাস limit আর বাকি আছে কত দেখানো header। ভালো আচরণের client ধীর হয় আর পরে আবার চেষ্টা করে।",
          "Script-এর মালিক তাদের loop ঠিক করেন। এখন এটি তার ন্যায্য ভাগ ব্যবহার করে, আর বেশি কিছু নয়।",
        ],
        callout: "আপনার limit গুলো API docs-এ প্রকাশ করুন, আর সত্যিই বেশি লাগে এমন customer-কে উঁচু tier দিন।",
        changes: ["+ Retry-After আর RateLimit header", "~ Script প্রতি সেকেন্ডে 10টি request-এ পিছিয়ে যায়"],
      },
      {
        short: "Tenant",
        title: "কেস: একজন customer-এর 10,000 user",
        body: [
          "আপনি কোম্পানি গুলোর কাছে আপনার API বেচেন। একজন customer 10,000 জন ভালো আচরণের user নিয়ে রাতের import চালায় — প্রতিটি তাদের ব্যক্তিগত limit-এর নিচে, কিন্তু একসঙ্গে আপনার ক্ষমতার 70% ব্যবহার করে। অন্য customer গুলো প্রতি রাতে ধীর হয়ে যায়।",
          "Per-user limit এটা দেখতে পারে না। Per-user limit-এর ওপরে <b>tenant</b> (customer account) ধরে তাদের plan অনুযায়ী মাপা limit যোগ করুন।",
        ],
        callout: "Limit স্তর করুন: প্রতি user, প্রতি tenant, প্রতি endpoint (দামি endpoint কম limit পায়), আর একটি বৈশ্বিক সীমা।",
        changes: ["+ Per-tenant quota (plan ধরে)", "~ বড় import তার plan-এর ভাগে সীমিত"],
      },
      {
        short: "Shedding",
        title: "সবাই একসঙ্গে বাড়লে: load ছেড়ে দিন",
        body: [
          "Rate limit একজন client-কে ক্ষমতা দখল করা থেকে থামায়। কিন্তু launch-এর দিনে <em>সবাই</em> একসঙ্গে আসে আর মোট তবু আপনার পরিবেশন করার চেয়ে বেশি হয়।",
          "তখন <span class=\"term\">load shedding</span> ঠিক করে কী ছাড়বেন: prefetching, recommendation আর analytics-এর মতো background কাজ (amber) প্রথমে প্রত্যাখ্যান করা হয়, যাতে login আর checkout কাজ করতে থাকে।",
        ],
        callout: "ইচ্ছে করে কিছু request ব্যর্থ করা, দুর্ঘটনায় সবগুলো ব্যর্থ করার চেয়ে ভালো।",
        changes: ["~ আসল user ×5", "+ কম-অগ্রাধিকারের request gateway-এ ছেড়ে দেওয়া হয়েছে", "~ Checkout এখনো 100%"],
      },
      {
        short: "Recap",
        title: "Recap",
        body: [
          "<ul class=\"takeaways\"><li>প্রতিটি client-কে একটি <b>budget</b> দিন; বাড়তি আগে <b>429</b> দিয়ে প্রত্যাখ্যান করুন।</li><li><b>Token bucket</b> ছোট burst অনুমোদন করে আর গড় হার সীমিত করে।</li><li>অনেক gateway জুড়ে, counter গুলো একটি <b>ভাগ করা store</b>-এ রাখুন।</li><li>Limit স্তর করুন: প্রতি <b>user</b>, প্রতি <b>tenant</b>, প্রতি endpoint।</li><li>বৈশ্বিক overload-এর অধীনে, প্রথমে কম-অগ্রাধিকারের কাজ <b>ছেড়ে দিন</b>।</li></ul>",
        ],
        callout: "এরপর: <b>Timeout ও Retry</b> — আপনি যাকে ডাকছেন সেই service-ই সমস্যায় থাকলে কী করবেন।",
      },
    ],
  },
  "timeouts-retries": {
    goals: [
      "একটি slow service কীভাবে ব্যর্থতা ছড়ায়",
      "Timeout আর fallback",
      "Retry, retry storm আর jitter-সহ backoff",
      "Circuit breaker আর idempotency key",
      "Deadline আর bulkhead",
    ],
    steps: [
      {
        short: "Slow কল",
        title: "একটি ধীর service আরেকটিকে নামিয়ে দেয়",
        body: [
          "Payment service 50 ms-এর বদলে 30 সেকেন্ডে উত্তর দিতে শুরু করে। Order service সেটাকে ডাকে আর সরলভাবে <b>অপেক্ষা করে</b> — কোনো সীমা ছাড়া।",
          "প্রতিটি অপেক্ষমান কল একটি thread ধরে রাখে। এক মিনিটের মধ্যে 200টির সব আটকে যায়, আর order service payment লাগে না এমন page-ও পরিবেশন করতে পারে না। একটি slow dependency পূর্ণ outage হয়ে উঠল।",
        ],
        callout: "এটাই একটি cascading failure: সীমা ছাড়া অপেক্ষা করে এমন যেকোনো কিছুর মধ্য দিয়ে সমস্যা upstream ছড়ায়।",
      },
      {
        short: "Timeout",
        title: "একটি timeout সেট করুন, একটি fallback রাখুন",
        body: [
          "প্রতিটি বাইরের কলে একটি <span class=\"term\">timeout</span> দিন: payment 800 ms-এ উত্তর না দিলে, হাল ছেড়ে দিন আর thread ছেড়ে দিন।",
          "তারপর সুন্দরভাবে degrade করুন: order-টিকে “payment pending” হিসেবে নিন আর অল্প পরে charge করুন। Order service বাকি সবকিছুর জন্য চালু থাকে।",
        ],
        callout: "আসল latency থেকে timeout সেট করুন: dependency-র p99-এর একটু ওপরে, আর সবসময় আপনার নিজের caller-এর timeout-এর চেয়ে ছোট।",
        changes: ["+ Payment কলগুলোতে 800 ms timeout", "+ Fallback: “payment pending”", "~ ব্যস্ত thread: 200 → 35"],
      },
      {
        short: "Retry",
        title: "ঝলক গুলো আবার চেষ্টা করুন",
        body: [
          "অনেক ব্যর্থতা ক্ষণস্থায়ী: পড়ে যাওয়া packet, আবার শুরু হওয়া server, সংক্ষিপ্ত hiccup। মুহূর্ত পরে আবার চেষ্টা সাধারণত কাজ করে।",
          "একটি retry (amber) ওই ব্যর্থতা গুলোর বেশির ভাগকে success-এ বদলে দেয়।",
        ],
        callout: "শুধু এমন error আবার চেষ্টা করুন যা পরের বার সফল হতে পারে — timeout, 503। 400 Bad Request আবার চেষ্টা করলে শুধু আবার ব্যর্থ হয়।",
        changes: ["+ Timeout আর 503-এ একটি retry", "~ Checkout ঠিক: 72% → 97%"],
      },
      {
        short: "Retry storm",
        title: "Retry গুলো storm হয়ে ওঠে",
        body: [
          "তারপর payment সত্যিই overload হয়ে যায়। প্রতিটি caller আবার চেষ্টা করে — তিনবার, সঙ্গে সঙ্গে। প্রতিটি ব্যর্থ request চারটি হয়ে ওঠে, তাই সংগ্রামরত service এখন তার স্বাভাবিক load-এর <b>4 গুণ</b> পায়।",
          "এটি কখনো সেরে উঠতে পারে না: retry গুলো নিজেই সেটাকে নামিয়ে রাখে। আপনার client গুলো denial-of-service attack-এ বদলে গেছে।",
        ],
        callout: "Retry স্তর জুড়েও গুণ হয়: 3টি স্তরের প্রতিটিতে 3টি retry মানে একটি click-এর জন্য সর্বোচ্চ 64টি কল।",
        changes: ["~ Payment overload", "~ প্রতি ব্যর্থতায় 3টি তাৎক্ষণিক retry", "~ Payment-এ load: 1× → 4×"],
      },
      {
        short: "Backoff",
        title: "Jitter সহ পিছিয়ে যান",
        body: [
          "আবার চেষ্টার আগে অপেক্ষা করুন, আর প্রতিবার আরও বেশি অপেক্ষা করুন: 100 ms, তারপর 200, তারপর 400 — <span class=\"term\">exponential backoff</span>। Randomness যোগ করুন (<span class=\"term\">jitter</span>) যাতে হাজার হাজার client একই মুহূর্তে আবার চেষ্টা না করে।",
          "চেষ্টা সীমিত করুন, আর traffic-এর যে ভাগ retry হতে পারে তা সীমিত করুন (প্রায় 10%-এর একটি retry budget)। Payment সেরে ওঠার জায়গা পায়।",
        ],
        callout: "বেশির ভাগ cloud SDK ইতিমধ্যে jitter সহ exponential backoff করে — যাচাই করুন সেটা চালু আছে, আর স্তর গুলো তাদের retry স্তূপ করছে না।",
        changes: ["~ Retry গুলো 100 → 200 → 400 ms অপেক্ষা করে (+ jitter)", "+ Retry budget: 10%", "~ Payment-এ load: 4× → 1.2×"],
      },
      {
        short: "Breaker",
        title: "Circuit breaker: কিছুক্ষণ ডাকা থামান",
        body: [
          "Payment পুরোপুরি down হয়ে যায়। Timeout দিয়েও, প্রতিটি কল সেটা জানতে 800 ms অপব্যয় করে। একটি <span class=\"term\">circuit breaker</span> ব্যর্থতা গুলো দেখে — একটি সীমা পেরোলে সেটি <b>খোলে</b> আর চেষ্টা না করেই কল গুলো সঙ্গে সঙ্গে ব্যর্থ করে দেয়।",
          "প্রতি 30 সেকেন্ডে এটি একটি trial কল যেতে দেয় (<b>half-open</b>, সবুজ ping)। সেটা সফল হলে, এটি আবার বন্ধ হয়।",
        ],
        callout: "আপনার বাড়ির breaker-এর মতো: এটি বাকি system রক্ষা করতে trip করে, আর fault ঠিক হলে আপনি সেটা আবার চালু করেন।",
        changes: ["− Payment down", "+ Circuit breaker: OPEN", "~ ব্যর্থ কল 800 ms নয়, 1 ms নেয়"],
      },
      {
        short: "বন্ধ",
        title: "Half-open, তারপর বন্ধ",
        body: [
          "Payment সেরে ওঠে। পরের trial কল সফল হয়, তাই breaker বন্ধ হয় আর traffic আবার প্রবাহিত হয় — ধীরে ধীরে, যাতে service ফিরে আসার মুহূর্তেই বন্যায় না ভাসে।",
          "এদিকে “payment pending” order গুলো একটি queue থেকে charge করা হয়। কোনো order হারায়নি, আর site-এর বাকি অংশ কখনো নামেনি।",
        ],
        callout: "resilience4j, Polly-এর মতো library আর Envoy/Istio-এর মতো service mesh timeout, retry আর breaker box থেকেই দেয়।",
        changes: ["+ Payment সেরে উঠেছে", "~ Breaker HALF-OPEN → CLOSED", "~ Pending order গুলো charge করা হয়েছে"],
      },
      {
        short: "Idempotency",
        title: "Retry যেন দুবার charge না করে",
        body: [
          "একটি নোংরা কেস: payment card charge করে, কিন্তু response ফেরার পথে হারিয়ে যায়। Order service timeout করে আবার চেষ্টা করে — আর customer <b>দুবার</b> charge হয়।",
          "Fix: প্রতিটি চেষ্টার সঙ্গে একটি <span class=\"term\">idempotency key</span> পাঠান — প্রতি order-এ একটি unique id। Payment প্রতিটি key-এর জন্য ফলাফল মনে রাখে আর আবার charge করার বদলে duplicate-এর জন্য সেটা আবার ফেরত দেয়।",
        ],
        callout: "যে operation আবার চেষ্টা করা হতে পারে তাকে idempotent হতে হবে: দুবার করা একবার করার মতো একই প্রভাব ফেলে।",
        changes: ["+ Payment কলগুলোতে Idempotency-Key", "~ Duplicate চেষ্টা গুলো জমা ফলাফল ফেরত দেয়"],
      },
      {
        short: "Deadline",
        title: "Deadline-টি এগিয়ে পাঠান",
        body: [
          "ক্রেতার browser 2 সেকেন্ড পর হাল ছেড়ে দেয়। কিন্তু order service ইতিমধ্যে 1.8 s খরচ করে ফেললে, payment-এর জন্য তাজা 800 ms কাজ শুরু করা অর্থহীন — কেউ উত্তর দেখবে না।",
          "তাই প্রতিটি request একটি <span class=\"term\">deadline</span> বহন করে: “12:00:02.000 নাগাদ উত্তর দিন”। প্রতিটি service বাকি সময় যাচাই করে আর বাকি budget এগিয়ে পাঠায়; কিছু বাকি না থাকলে, সেটি সঙ্গে সঙ্গে থামে।",
        ],
        callout: "gRPC স্বয়ংক্রিয়ভাবে deadline প্রচার করে। HTTP-এর ওপর, বাকি সময় একটি header-এ পাঠান।",
        changes: ["+ প্রতিটি request-এর সঙ্গে বহন করা deadline", "~ সময়ে শেষ হতে পারে না এমন কোনো কাজ শুরু করা হয় না"],
      },
      {
        short: "Bulkhead",
        title: "Bulkhead: আলাদা pool",
        body: [
          "ধাপ 1 মনে রাখুন, যখন ধীর payment সব 200টি thread ব্যবহার করে ফেলেছিল? Order service নিজেকে রক্ষাও করতে পারে প্রতিটি dependency-কে তার নিজের pool দিয়ে: ধরুন payment-এর জন্য 40টি thread, inventory-র জন্য 40টি, বাকি সবকিছুর জন্য বাকিগুলো।",
          "এখন payment ধীর হলে, শুধু তার 40টি thread ভরে যায়। Browse করা, search আর cart কাজ করতে থাকে। জাহাজের watertight compartment-এর মতো — <span class=\"term\">bulkhead</span> pattern।",
        ],
        callout: "Timeout সীমিত করে একটি কল কতক্ষণ আপনাকে ক্ষতি করতে পারে; bulkhead সীমিত করে কয়টি কল পারে।",
        changes: ["+ প্রতি dependency-র আলাদা pool", "~ ধীর payment শুধু তার 40টি thread ভরে", "~ site-এর বাকি অংশ প্রভাবিত নয়"],
      },
      {
        short: "Recap",
        title: "Recap",
        body: [
          "<ul class=\"takeaways\"><li>প্রতিটি remote কল-এর একটি <b>timeout</b> আর <b>fallback</b> লাগে।</li><li><b>Transient error</b> আবার চেষ্টা করুন — <b>exponential backoff, jitter</b> আর একটি সীমা সহ।</li><li>একটি <b>circuit breaker</b> down থাকা service-কে বারবার হাতুড়ি মারা থামায়।</li><li>আবার চেষ্টা করা operation গুলো <b>idempotent</b> হতে হবে।</li><li><b>Deadline</b> প্রচার করুন; <b>bulkhead</b> দিয়ে dependency বিচ্ছিন্ন করুন।</li></ul>",
        ],
        callout: "এরপর: <b>Observability</b> — payment প্রথমে ধীর ছিল তা আপনি কীভাবে জানতেন।",
      },
    ],
  },
  "observability": {
    goals: [
      "“এটা ধীর” debug করা কেন কঠিন",
      "Metrics আর dashboard (RED)",
      "CPU নয়, SLO-তে alert করা",
      "Log আর distributed trace",
      "একটি incident সামলানো, আর post-mortem",
    ],
    steps: [
      {
        short: "এটা ধীর",
        title: "“Checkout ধীর।” কোথায়?",
        body: [
          "Support ticket জমে ওঠে: checkout কয়েক সেকেন্ড নেয়। একটি checkout gateway, orders, inventory, payments, একটি database আর একটি তৃতীয় পক্ষের fraud API ছোঁয়।",
          "আপনি এই diagram-এ কোথাও একটি request অপেক্ষা করতে দেখতে পারেন — কিন্তু team পারে না। প্রতিটি server-এর CPU ঠিক দেখায়, আর কেউ জানে না কোথা থেকে শুরু করবে।",
        ],
        callout: "User গুলো আপনার আগে সমস্যা খুঁজে পেলে, আপনি অন্ধকারে উড়ছেন।",
      },
      {
        short: "Metrics",
        title: "Metrics: সময় জুড়ে সংখ্যা",
        body: [
          "প্রতিটি service এটি সামলানো request গুলো সম্পর্কে কয়েকটি সংখ্যা রেকর্ড করে — <span class=\"term\">RED</span> পদ্ধতি: <b>R</b>ate (request/s), <b>E</b>rror (ব্যর্থ ভাগ) আর <b>D</b>uration (latency percentile) — আর dashboard সহ একটি time-series store-এ পাঠায়।",
          "এখন ছবিটি পরিষ্কার: inventory আর database দ্রুত; ধীরতা payments পথে থাকে।",
        ],
        callout: "সাধারণ stack: Prometheus + Grafana, Datadog, CloudWatch। শুধু গড় নয়, p99 মাপুন। RED request বর্ণনা করে; machine-এর জন্য <b>USE</b> দেখুন: utilization, saturation, error।",
        changes: ["+ প্রতিটি service-এ RED metric", "+ Dashboard: প্রতি service-এ p99"],
      },
      {
        short: "Alert",
        title: "User যা অনুভব করে তাতে alert করুন",
        body: [
          "মানুষকে “CPU 80%-এর ওপরে”-এর জন্য page করবেন না — এটি ক্রমাগত জ্বলে ওঠে আর প্রায়ই কিছুই মানে না। User গুলো অনুভব করে এমন <b>লক্ষণে</b> alert করুন।",
          "একটি <span class=\"term\">SLI</span> বাছুন (ধরুন, 1 s-এর চেয়ে দ্রুত checkout-এর ভাগ), একটি <span class=\"term\">SLO</span> লক্ষ্য সেট করুন (99.9%), আর বাকি <span class=\"term\">error budget</span> খুব দ্রুত পুড়িয়ে ফেললে alert করুন।",
        ],
        callout: "একটি error budget reliability-কে ভাগ করা সংখ্যায় বদলে দেয়: যতক্ষণ টিকে, feature ছাড়ুন; শেষ হলে, প্রথমে reliability ঠিক করুন।",
        changes: ["+ SLO: 99.9% checkout 1 s-এর নিচে", "+ Error-budget burn-এ alert"],
      },
      {
        short: "Log",
        title: "Log: লাইন ধরে ধরে গল্প",
        body: [
          "Metrics <em>কোথায়</em> বলে; <span class=\"term\">log</span> গুলো <em>কী ঘটেছে</em> বলে। প্রতিটি service timestamp-করা event লেখে — কিন্তু প্রতি সেকেন্ডে হাজার হাজার request হলে, আলাদা request-এর লাইন গুলো গোলমালে জড়িয়ে যায়।",
          "Trick: gateway-তে প্রতিটি request-কে একটি id দিন, সেটা এগিয়ে পাঠান, আর প্রতিটি log line-এ অন্তর্ভুক্ত করুন। একটি id ধরে filter করুন আর আপনি একটি request-এর গল্প পাবেন।",
        ],
        callout: "Free text নয়, structured JSON log করুন — যাতে আপনি request id, user, service বা status ধরে filter করতে পারেন।",
        changes: ["+ প্রতিটি log line-এ request id"],
      },
      {
        short: "Trace",
        title: "Trace: একটি request-কে সর্বত্র অনুসরণ করুন",
        body: [
          "একটি <span class=\"term\">distributed trace</span> একটি request-এর প্রতিটি hop-কে শুরু সময় আর duration সহ একটি <b>span</b> হিসেবে রেকর্ড করে, সব একই trace id দিয়ে যুক্ত। Waterfall হিসেবে আঁকলে, সেটা ঠিক দেখায় সময় কোথায় যায়।",
          "বেগুনি request-টি অনুসরণ করুন: তার 2.4 সেকেন্ডের 2.1 তৃতীয় পক্ষের fraud API-র অপেক্ষায় খরচ হয়।",
        ],
        callout: "Tool: সংগ্রহে OpenTelemetry, খোঁজার জন্য Jaeger, Tempo, Honeycomb বা Datadog। একবার instrument করুন, সর্বত্র ব্যবহার করুন।",
        changes: ["+ Service জুড়ে প্রচারিত trace id", "~ কারণ পাওয়া গেছে: সময়ের প্রায় 88% fraud API"],
      },
      {
        short: "ঠিক করুন",
        title: "ঠিক করুন, তারপর প্রমাণ করুন",
        body: [
          "কারণ জানা থাকলে, fix দ্রুত: fraud API-কে 300 ms timeout দিয়ে ডাকুন, সাম্প্রতিক score cache করুন, আর বিরল ধীর কেস গুলো পরে পর্যালোচনা করুন।",
          "একই dashboard প্রমাণ করে এটি কাজ করেছে: p99 2.4 s থেকে 310 ms-এ নামে, আর SLO alert পরিষ্কার হয়ে যায়। Page থেকে কারণ পর্যন্ত মোট সময়: ঘণ্টা নয়, মিনিট।",
        ],
        callout: "Metrics বলে কিছু ভুল আছে, trace দেখায় কোথায়, log ব্যাখ্যা করে কেন। তিনটিই লাগে।",
        changes: ["+ Fraud check-এ 300 ms timeout + cache", "~ Checkout p99: 2.4 s → 310 ms"],
      },
      {
        short: "Incident",
        title: "কেস: ভোর 3টা — error spike",
        body: [
          "Pager জ্বলে ওঠে: 03:12-এ checkout error 0.1% থেকে 6%-এ লাফায়। Dashboard-এ inventory দোষী। Deploy log দেখায় 03:10-এ inventory-তে একটি config বদল।",
          "ভালো অভ্যাস হলো <b>প্রথমে mitigate করা</b>: বদলটি rollback করে service ফিরিয়ে আনুন, আর মূল কারণ পরে তদন্ত করুন — উল্টোটা নয়।",
        ],
        callout: "Deploy আর config বদল গুলো আপনার dashboard-এ marker হিসেবে রাখুন। “কী বদলেছে?” প্রায় প্রতিটি incident-এর প্রথম প্রশ্ন।",
        changes: ["+ 03:10-এ inventory-তে config বদল", "− Checkout error: 0.1% → 6%", "~ 03:16-এ rollback করা হয়েছে"],
      },
      {
        short: "Post-mortem",
        title: "তা থেকে শিখুন: post-mortem",
        body: [
          "Incident-এর পর, team একটি <span class=\"term\">post-mortem</span> লেখে: একটি timeline, প্রভাব, মূল কারণ, আর আবার ঘটতে থামায় এমন পদক্ষেপ গুলো।",
          "এটি <b>blameless</b> — প্রশ্ন হলো system কীভাবে একটি ভুল পেরিয়ে যেতে দিল, কে তা করেছে তা নয়। এখানে: config বদল গুলো এখন code-এর একই canary rollout-এর মধ্য দিয়ে যায়।",
        ],
        callout: "প্রতিটি incident দামি training data। ভালো post-mortem লেখা team গুলো একই ভুল অনেক কম করে।",
        changes: ["+ Post-mortem লেখা হয়েছে", "+ পদক্ষেপ: config-এর জন্যও canary rollout"],
      },
      {
        short: "Recap",
        title: "Recap",
        body: [
          "<ul class=\"takeaways\"><li><b>Metrics</b> (rate, error, duration) দেখায় কোথায় যন্ত্রণা।</li><li>কাঁচা CPU নয়, <b>SLO-তে alert</b> করুন — যা user অনুভব করে।</li><li>Request id সহ <b>log</b> একটি request-এর গল্প বলে।</li><li><b>Trace</b> একটি request-কে প্রতিটি service জুড়ে অনুসরণ করে।</li><li>Incident-এ, <b>প্রথমে mitigate করুন</b>; তারপর <b>blameless post-mortem</b> লিখুন।</li></ul>",
          "লাগার আগেই instrument করুন — outage logging যোগ করার ভুল সময়।",
        ],
        callout: "Reliability শেষ। পরের module: <b>Architecture</b> — monolith বনাম microservice দিয়ে শুরু।",
      },
    ],
  },
  "microservices": {
    goals: [
      "Monolith কোনটায় ভালো — আর কোথায় আঘাত করে",
      "Business capability ধরে ভাগ করা",
      "খরচ গুলো: মাঝখানে একটি network",
      "Service জুড়ে query: স্থানীয় read copy",
      "Contract test আর distributed monolith",
      "Strangler fig দিয়ে নিরাপদে migrate করা",
    ],
    steps: [
      {
        short: "Monolith",
        title: "একটি app, একটি deploy",
        body: [
          "আপনার দোকান একটি <span class=\"term\">monolith</span>: একটি codebase-এ প্রতিটি feature — account, catalog, order, payment — একটি load balancer-এর পেছনে কয়েকটি copy হিসেবে, একটি unit হিসেবে deploy করা, সব একটি database ভাগ করে।",
          "ছোট team-এর জন্য এটি দারুণ: feature গুলোর মধ্যে কল সরল function কল, একটি deploy সবকিছু ছাড়ে, আর একটি stack trace পুরো গল্প দেখায়।",
        ],
        callout: "অনেক খুব বড় কোম্পানি বছরের পর বছর monolith-এ চলেছে। এটি পুরোপুরি ভালো architecture — যতক্ষণ না তা নয়।",
      },
      {
        short: "বেড়ে ওঠার ব্যথা",
        title: "পঞ্চাশজন engineer, একটি codebase",
        body: [
          "Team ছয়টি team জুড়ে পঞ্চাশ জনে বাড়ে। প্রতিটি বদল একটি সাপ্তাহিক release-এ যায়, তাই একটি feature-এর bug সবার কাজ দেরি করে।",
          "নতুন reports feature-এর memory leak পুরো process crash করে — checkout সহ। আর search-কে বেশি memory দিতে, আপনাকে সবকিছুর প্রতিটি copy scale করতে হয়।",
        ],
        callout: "Monolith-এর সমস্যা গুলো বেশির ভাগ মানুষ সম্পর্কে: team গুলো পরস্পরের অপেক্ষা করে, আর একটি team-এর bug সবার outage হয়ে ওঠে।",
        changes: ["~ 6টি team একটি release ভাগ করে", "− Reports bug checkout crash করে", "~ একটি feature scale করতে সবকিছু scale করুন"],
      },
      {
        short: "ভাগ করুন",
        title: "Business capability ধরে ভাগ করুন",
        body: [
          "Business লাইন ধরে app-কে <span class=\"term\">microservice</span>-এ ভাগ করুন: Users, Catalog, Orders, Payments। প্রতিটি আলাদা program, একটি team-এর মালিকানায়, নিজের সময়সূচিতে deploy করা।",
          "একটি <b>API gateway</b> client গুলোকে একটি front door দেয় আর প্রতিটি request সঠিক service-এ route করে।",
        ],
        callout: "Technical স্তর নয়, business capability ধরে ভাগ করুন। একটি “database service” বা “UI service” শুধু coupling-কে ঘুরিয়ে দেয়।",
        changes: ["− Monolith", "+ 4টি service, প্রতি team-এ একটি করে", "+ API gateway"],
      },
      {
        short: "নিজের data",
        title: "প্রতিটি service নিজের data দখল করে",
        body: [
          "Service গুলো যদি এখনো একটি database ভাগ করে, সেগুলো এখনো একসঙ্গে বাঁধা: একটি team-এর schema বদল তিনজন অন্যকে ভাঙতে পারে। তাই প্রতিটি service তার <b>নিজের database</b> পায়, আর কেউ অন্য সেটা ছোঁয় না।",
          "Orders-এ payment data লাগবে? Payments-কে তার API দিয়ে জিজ্ঞেস করুন — অথবা তার event গুলো শুনুন।",
        ],
        callout: "প্রতি service-এ database-ই স্বাধীন deploy-কে আসল করে। এর মানে আরও service জুড়ে কোনো join বা transaction নেই — দেখুন Sagas lesson।",
        changes: ["− ভাগ করা database", "+ প্রতি service-এ একটি database", "+ Orders → Payments API দিয়ে"],
      },
      {
        short: "Network",
        title: "Network এখন মাঝখানে আছে",
        body: [
          "একটি order page দেখাতে এখন কয়েকটি কল লাগে: gateway → Orders → Payments, প্লাস Users আর Catalog। প্রতিটি hop latency যোগ করে, আর প্রতিটি নিজে নিজে ধীর হতে পারে বা ব্যর্থ হতে পারে — একটির timeout হতে দেখুন।",
          "Debugging চারটি codebase জুড়ে বিস্তৃত। আগের জায়গায় থাকতে শুধু timeout, retry, tracing আর ভালো dashboard (Reliability module)-ই লাগে।",
        ],
        callout: "একটি function কল কখনো মাঝপথে ব্যর্থ হয় না। একটি network কল পায় — আংশিকভাবে, ধীরে, আর সবচেয়ে খারাপ মুহূর্তে।",
        changes: ["+ প্রতি page-এ 6টি network hop", "− Payments কল timeout হয়", "~ Page ব্যর্থ হয় অথবা degrade হয়"],
      },
      {
        short: "Distributed monolith",
        title: "কেস: distributed monolith",
        body: [
          "একটি কোম্পানি তার monolith-কে বারোটি service-এ ভাগ করে — কিন্তু তারা একে অন্যের table পড়তে থাকে, আর প্রতিটি feature-এর জন্য একসঙ্গে ছাড়া পাঁচটি service-এ বদল লাগত।",
          "তারা microservice-এর network খরচ <em>আর</em> monolith-এর coupling দুটোই পেল। Release গুলো দ্রুত নয়, ধীর হয়ে গেল।",
        ],
        callout: "Service গুলোকে একসঙ্গে deploy করতে হলে, সেগুলো একটি service। প্রথমে সীমানা; ভাগ দ্বিতীয়।",
        changes: ["~ Service গুলো পরস্পরের data পড়ে", "− একসঙ্গে release করতে হয়", "− দুই জগতের সবচেয়ে খারাপ"],
      },
      {
        short: "Join?",
        title: "কেস: order-history page",
        body: [
          "Order-history page প্রতিটি order তার product নাম আর photo সহ দেখায়। Monolith-এ সেটা একটি SQL join ছিল। এখন order গুলো Orders-এ থাকে আর product গুলো Catalog-এ — আর service জুড়ে কোনো join নেই।",
          "তাই Orders প্রতি order-এ Catalog ডাকে একবার করে: 20টি order, 20টি কল (<b>N+1</b> সমস্যা)। Page ধীর, আর Catalog down হলে, order history-ও down।",
        ],
        callout: "অনেক service থেকে data মেলানো screen গুলোই যেখানে microservice সবচেয়ে বেশি আঘাত করে। আগে থেকে তাদের পরিকল্পনা করুন।",
        changes: ["+ Order history-র Catalog data লাগে", "− প্রতি page-এ Catalog-এ 20টি কল"],
      },
      {
        short: "স্থানীয় copy",
        title: "একটি স্থানীয় read copy রাখুন",
        body: [
          "Orders তার প্রদর্শিত কয়েকটি catalog field-এর নিজের copy রাখে — নাম আর photo — আর Catalog যখনই সেগুলো বদলায় একটি <code>ProductUpdated</code> event publish করে। Orders ওই event গুলো থেকে তার copy update করে।",
          "Order history আবার Orders-এর নিজের database-এ একটি query, আর Catalog down হলেও এটি কাজ করতে থাকে। দাম যেকোনোভাবেই কেনার সময়কারটাই থাকে: এটি একটি ঐতিহাসিক তথ্য, জীবন্ত lookup নয়।",
        ],
        callout: "Copy-টি eventually consistent: নাম বদলানো product মুহূর্ত পরে নতুন নাম দেখায়। History page-এর জন্য, তাতে ঠিক আছে।",
        changes: ["+ ProductUpdated event", "+ Orders-এ নাম আর photo-র স্থানীয় copy", "− প্রতি page-এ Catalog-এ কল"],
      },
      {
        short: "Contract",
        title: "কেস: API বদল প্রতিবেশী ভাঙে",
        body: [
          "Payments team <code>amount</code>-কে <code>amount_cents</code>-এ বদলে দেয়। তাদের নিজের পরীক্ষা পাস করে, তারা deploy করে — আর Orders-এর প্রতিটি checkout ব্যর্থ হতে শুরু করে। স্বাধীন deploy শুধু তখনই কাজ করে যখন team গুলো দুর্ঘটনায় পরস্পরকে ভাঙতে পারে না।",
          "<span class=\"term\">Consumer-driven contract test</span> সহ, Orders ঠিক কোন field গুলোর ওপর নির্ভর করে প্রকাশ করে। Payments-এর build প্রতিটি release-এর আগে ওই contract গুলো চালায়, আর এই বদলটি production-এ নয়, CI-তে আটকানো হয়।",
        ],
        callout: "Contract গুলোকে REST lesson-এর API versioning নিয়মের সঙ্গে জুড়ুন: field স্বাধীনভাবে যোগ করুন, কোনো contract না লাগলে শুধু সরান।",
        changes: ["+ Orders Payments-এর API-এর জন্য একটি contract প্রকাশ করে", "~ ভাঙা বদল Payments-এর CI-তে আটকানো হয়"],
      },
      {
        short: "বাছাই",
        title: "আপনি কোনটি বাছবেন?",
        body: [
          "<table class=\"compare\"><thead><tr><th></th><th>Monolith</th><th>Microservice</th></tr></thead><tbody><tr><td>Team-এর আকার</td><td>এক থেকে কয়েকটি team</td><td>অনেক team</td></tr><tr><td>Deploy</td><td>একসঙ্গে</td><td>স্বাধীন</td></tr><tr><td>কল</td><td>ভেতরে, দ্রুত</td><td>Network, ব্যর্থ হতে পারে</td></tr><tr><td>Data</td><td>একটি DB, join, transaction</td><td>প্রতি service-এ DB, saga</td></tr><tr><td>পরিচালনা</td><td>সরল</td><td>ভালো tooling লাগে</td></tr></tbody></table>",
          "একটি সাধারণ পথ: একটি <b>modular monolith</b> দিয়ে শুরু করুন — কঠোর ভেতরের সীমানা সহ একটি deployable — আর একটি module শুধু তখনই বের করে ভাগ করুন যখন কোনো team স্পষ্টভাবে স্বাধীনতা লাগে।",
        ],
        callout: "Microservice একটি সাংগঠনিক scaling সমস্যার সমাধান করে। আপনার যদি এখনো সেই সমস্যা না থাকে, সেগুলো বেশির ভাগ খরচ যোগ করে।",
      },
      {
        short: "Strangler",
        title: "Migrate করা: strangler fig",
        body: [
          "একসঙ্গে সবকিছু আবার লিখবেন না। Monolith-এর সামনে gateway বসান, <b>একটি</b> নতুন service — Payments — বানান, আর শুধু <code>/payments/*</code> সেটাতে route করুন। বাকি সবকিছু এখনো monolith-এ যায়।",
          "Monolith অবসরে যাওয়ার মতো যথেষ্ট ছোট না হওয়া পর্যন্ত একবারে একটি capability সরান। প্রতিটি ধাপ ছাড়া যায় আর ফেরত আনা যায়।",
        ],
        callout: "Strangler fig-এর নামে নামকরণ, যা একটি গাছের চারপাশে বেড়ে ওঠে যতক্ষণ না নিজে দাঁড়াতে পারে।",
        changes: ["+ Monolith-এর সামনে gateway", "+ নিজের DB সহ নতুন Payments service", "~ /payments/* → নতুন service"],
      },
      {
        short: "Recap",
        title: "Recap",
        body: [
          "<ul class=\"takeaways\"><li>একটি <b>monolith</b> সরল আর দ্রুত — যতক্ষণ না অনেক team সেটা ভাগ করে।</li><li><b>Microservice</b> গুলো business capability ধরে ভাগ করে, প্রতিটি তার <b>নিজের data</b> সহ।</li><li>আপনি network কল, আংশিক ব্যর্থতা আর পরিচালনা tooling দিয়ে দাম দেন।</li><li>Join গুলো <b>স্থানীয় read copy</b> দিয়ে বদলান; <b>contract test</b> দিয়ে API রক্ষা করুন।</li><li><b>Distributed monolith</b> এড়িয়ে চলুন; <b>strangler fig</b> দিয়ে ধীরে ধীরে migrate করুন।</li></ul>",
        ],
        callout: "এরপর: <b>Service Discovery</b> — instance গুলো আসা-যাওয়া করলে service গুলো কীভাবে পরস্পরকে খুঁজে পায়।",
      },
    ],
  },
  "service-discovery": {
    goals: [
      "Hard-coded address কেন ভাঙে",
      "Registry, heartbeat আর DNS",
      "Client-side বনাম server-side discovery",
      "Readiness, slow start আর draining",
      "নামতে পারে না এমন একটি registry",
      "Service mesh আর API gateway",
    ],
    steps: [
      {
        short: "Config",
        title: "Orders Payments-কে ডাকে",
        body: [
          "Microservice হলে, Orders-কে Payments ডাকতে হয়। সবচেয়ে সরল উপায়: payment server গুলোর IP address Orders-এর config file-এ রাখা আর তাদের মধ্যে কল ছড়ানো।",
          "এটি কাজ করে — যতক্ষণ ওই দুটো machine কখনো না বদলায়।",
        ],
        callout: "Monolith-এ এই প্রশ্ন নেই: “payments ডাকা” হলো একই process-এ একটি function কল।",
      },
      {
        short: "আসা-যাওয়া",
        title: "Instance গুলো আসে আর যায়",
        body: [
          "Cloud-এ, server গুলো cattle: autoscaler সেগুলোকে যোগ আর সরায়, deploy সেগুলোকে বদলে দেয়, crash করাগুলো বদলে দেওয়া হয়। Instance 10.0.3.7 সবে নতুন 10.0.5.21 দিয়ে বদলানো হয়েছে।",
          "Orders-এর কাছে এখনো পুরনো তালিকা আছে। তার অর্ধেক কল এমন address-এ যায় যেখানে কিছুই উত্তর দেয় না, অথচ নতুন instance idle বসে থাকে।",
        ],
        callout: "Config-এ লেখা যেকোনো address stale হয়ে যায়। Autoscaled system-এ সেটা দিনে অনেকবার ঘটতে পারে।",
        changes: ["− 10.0.3.7 বদলানো হয়েছে", "+ নতুন instance 10.0.5.21 (Orders জানে না)", "− 50% কল ব্যর্থ হয়"],
      },
      {
        short: "Registry",
        title: "একটি service registry",
        body: [
          "প্রতিটি instance শুরু হলে নিজেকে একটি <span class=\"term\">service registry</span>-তে <b>register</b> করে, তারপর heartbeat পাঠাতে থাকে (সবুজ ping গুলো)। Orders registry-কে জিজ্ঞেস করে “payments কোথায়?” আর বর্তমান তালিকাটি পায়।",
          "জনপ্রিয় registry: Consul, etcd, ZooKeeper, Eureka — আর Kubernetes, যা প্রতিটি service-এর জন্য স্বয়ংক্রিয়ভাবে এটা করে।",
        ],
        callout: "Orders প্রতিটি কলের বদলে কয়েক সেকেন্ডের জন্য তালিকাটি cache করে রাখে — registry-কে bottleneck হতে দেওয়া যাবে না।",
        changes: ["+ Service registry", "+ Instance গুলো register করে + heartbeat", "~ Orders payments-এর address গুলো খোঁজে"],
      },
      {
        short: "আবার আসা-যাওয়া",
        title: "Instance গুলো নিজে নিজে যোগ দেয় আর ছাড়ে",
        body: [
          "এখন আসা-যাওয়া নিরীহ। একটি নতুন instance (10.0.6.4) শুরু হয়, register করে, আর সেকেন্ডের মধ্যে traffic পায়। Instance 10.0.5.21 ঝুলে যায়: এটি তিনটি heartbeat miss করে, আর registry সেটা ফেলে দেয়।",
          "কেউ config file সম্পাদনা করেনি।",
        ],
        callout: "Heartbeat “এটি জীবিত?”-কে এমন data-তে বদলে দেয় যার ওপর registry কাজ করতে পারে — load balancer health check-এর একই ধারণা।",
        changes: ["+ 10.0.6.4 register করে", "− 10.0.5.21 3টি heartbeat miss করেছে → সরানো হয়েছে"],
      },
      {
        short: "কে balance করবে",
        title: "Client-side নাকি server-side?",
        body: [
          "<b>Client-side discovery</b>: Orders নিজে তালিকাটি পায় আর একটি instance বাছে (round robin, সবচেয়ে কম load)। কোনো বাড়তি hop নেই, কিন্তু প্রতিটি client-এর ওই logic লাগে।",
          "<b>Server-side discovery</b>: Orders একটি স্থির নাম ডাকে, আর একটি ভেতরের load balancer — অথবা একটি Kubernetes Service — instance গুলো খুঁজে কলটি এগিয়ে দেয়। Client গুলো সরল থাকে।",
        ],
        callout: "Kubernetes প্রতিটি service-কে একটি স্থির নাম আর virtual IP দেয়; বেশির ভাগ team কখনো registry দেখেই না।",
      },
      {
        short: "DNS",
        title: "DNS দিয়ে discovery",
        body: [
          "Registry সাধারণ <span class=\"term\">DNS</span> দিয়েও উত্তর দিতে পারে: <code>payments.internal</code> খুঁজলে সুস্থ instance গুলোর IP ফিরে আসে। প্রতিটি ভাষা আর tool ইতিমধ্যে DNS বলে।",
          "খাঁজ caching: client আর library পুরো TTL (বা তার বেশি) পর্যন্ত একটি উত্তর রেখে দিতে পারে, এখনো এমন instance ডাকে যা চলে গেছে। TTL ছোট রাখুন আর connection error-এ আবার চেষ্টা করুন।",
        ],
        callout: "কিছু runtime default হিসেবে DNS উত্তর চিরকাল cache করে। DNS-ভিত্তিক discovery-র ওপর ভরসা করার আগে আপনারটা যাচাই করুন।",
        changes: ["~ Registry DNS query-র উত্তর দেয়", "~ payments.internal → সুস্থ IP · TTL 10 s"],
      },
      {
        short: "খুব তাড়াতাড়ি",
        title: "কেস: প্রস্তুত হওয়ার আগেই traffic",
        body: [
          "একটি নতুন instance তার process শুরু হওয়ার মুহূর্তেই register করে — database connection না খুলেই, cache warm না করেই। Registry সঙ্গে সঙ্গে তার address হাতে দেয়, এটি পুরো ভাগ traffic পায়, আর 30 সেকেন্ড ধরে এক-তৃতীয়াংশ payment কল timeout হয়।",
          "<em>জীবিত</em> থাকা <em>প্রস্তুত</em> থাকার মতো নয়।",
        ],
        callout: "Cold start deploy আর autoscaling-এর ঠিক পরে সবচেয়ে খারাপ — ঠিক যখন traffic এমনিতেই ঘোরাফেরা করছে।",
        changes: ["+ নতুন instance 10.0.5.21 · এখনো শুরু হচ্ছে", "− সঙ্গে সঙ্গে traffic পায়", "− সেটাতে কল timeout হয়"],
      },
      {
        short: "প্রস্তুত",
        title: "Readiness, slow start আর draining",
        body: [
          "দুটো যাচাই আলাদা করুন: <b>liveness</b> (“process চলছে”) আর <b>readiness</b> (“এটি এখন request পরিবেশন করতে পারে”)। একটি instance শুধু তখনই তালিকাভুক্ত হয় যখন তা তার readiness check পাস করে, আর balancer ধীরে ধীরে তার ভাগ বাড়ায় — <span class=\"term\">slow start</span>।",
          "Shutdown হলো উল্টো ছবি: প্রথমে deregister করুন, চলমান request গুলো শেষ হওয়ার অপেক্ষা করুন (<b>draining</b>), তারপর থামুন।",
        ],
        callout: "Kubernetes-এ এগুলো অন্তর্নির্মিত: readinessProbe, livenessProbe, আর draining-এর জন্য preStop hook প্লাস grace period।",
        changes: ["+ তালিকাভুক্তির আগে readiness check", "+ Slow start: এক মিনিটে 10% → 100%", "+ Deregister, drain, তারপর থামান"],
      },
      {
        short: "Registry down",
        title: "Registry নামলে কী হবে?",
        body: [
          "এখন সবকিছু registry-র ওপর নির্ভর করে, তাই এটি single point of failure হতে পারে না। দুটো জিনিস আপনাকে বাঁচায়। Caller গুলো তাদের শেষ জানা তালিকাটি <b>cache</b> করে, তাই registry পৌঁছানো না গেলেও traffic চলতে থাকে — সেগুলো শুধু কিছুক্ষণ বদল দেখবে না।",
          "আর registry majority vote দিয়ে (Raft বা Paxos) একমত হওয়া 3 বা 5টি node-এর একটি ছোট <b>cluster</b> হিসেবে চলে। একটি node হারানো — এমনকি পাঁচের দুটো — কিছুই বদলায় না।",
        ],
        callout: "etcd, Consul আর ZooKeeper সবই consensus cluster। বিজোড় আকার গুরুত্বপূর্ণ: 3টি node 1টি ব্যর্থতা টিকে যায়, 5টি 2টি।",
        changes: ["+ Registry 3টি node হিসেবে চলে", "− একটি node down", "~ Majority (3-এর 2) উত্তর দিতে থাকে"],
      },
      {
        short: "Plumbing",
        title: "প্রতিটি team একই plumbing আবার বানায়",
        body: [
          "Discovery শুধু শুরু। Service গুলোর মধ্যে প্রতিটি কলেরও timeout, retry, circuit breaker, encryption আর metrics লাগে।",
          "Java, Go, Python আর Node-এ service হলে, প্রতিটি team এসবের নিজের সংস্করণ লেখে — নিজের bug, নিজের default সহ।",
        ],
        callout: "Retry logic-এর পাঁচটি বাস্তবায়ন মানে outage-এর সময় পাঁচটি আলাদা আচরণ।",
        changes: ["+ প্রতিটি service-এ Retry/TLS/metrics code"],
      },
      {
        short: "Mesh",
        title: "একটি service mesh: sidecar করে দেয়",
        body: [
          "একটি <span class=\"term\">service mesh</span> (Istio, Linkerd) প্রতিটি service-এর পাশে একটি ছোট proxy — একটি <b>sidecar</b> — চালায়। প্রতিটি service শুধু তার স্থানীয় sidecar-এর সঙ্গে কথা বলে; sidecar গুলো instance খোঁজে, retry করে, timeout করে, encrypt করে (mTLS) আর metrics রিপোর্ট করে।",
          "একটি <b>control plane</b> বর্তমান instance আর policy গুলো প্রতিটি sidecar-এ ঠেলে দেয়। Plumbing একবার, এক জায়গায় লেখা হয়।",
        ],
        callout: "একটি mesh latency যোগ করে (দুটো বাড়তি স্থানীয় hop) আর আসল পরিচালনা জটিলতা যোগ করে। অনেক service হলে মূল্যবান; মুষ্টিমেয়ের জন্য অতিরিক্ত।",
        changes: ["+ প্রতিটি service-এর পাশে Sidecar proxy", "~ Registry → control plane", "− Service গুলো থেকে plumbing code সরানো হয়েছে"],
      },
      {
        short: "Gateway",
        title: "Edge-এ: একটি API gateway",
        body: [
          "Discovery service গুলোর <em>মধ্যে</em> কল সামলায়। বাইরের client — app আর browser — এর জন্য, একটি <span class=\"term\">API gateway</span> হলো একমাত্র front door: এটি request গুলো authenticate করে, rate limit প্রয়োগ করে, TLS terminate করে আর প্রতিটি path সঠিক service-এ route করে।",
          "Client গুলো কখনো আপনার ভেতরের বিন্যাস জানে না, তাই আপনি স্বাধীনভাবে service গুলো ভাগ, merge বা সরাতে পারেন।",
        ],
        callout: "আলাদা client গুলো প্রায়ই নিজের gateway পায় — একটি backend-for-frontend (BFF) — যা mobile অথবা web-এর জন্য response আকার দেয়।",
        changes: ["+ Service গুলোর সামনে API gateway", "+ Client গুলো শুধু gateway জানে"],
      },
      {
        short: "Recap",
        title: "Recap",
        body: [
          "<ul class=\"takeaways\"><li>Instance গুলো আসা-যাওয়া করলে hard-coded address stale হয়ে যায়।</li><li>Heartbeat সহ একটি <b>registry</b> (অথবা <b>DNS</b>) তালিকাটি হালনাগাদ রাখে।</li><li>Instance গুলো শুধু <b>প্রস্তুত</b> হলেই তালিকাভুক্ত করুন; থামার আগে deregister আর <b>drain</b> করুন।</li><li>Discovery client-এ, proxy-তে, অথবা <b>mesh sidecar</b>-এ থাকতে পারে।</li><li>একটি <b>API gateway</b> হলো বাইরের client-দের জন্য একমাত্র front door।</li></ul>",
        ],
        callout: "এরপর: <b>Saga</b> — একটি কাজ কয়েকটি service জুড়ে বিস্তৃত হলে data consistent রাখা।",
      },
    ],
  },
  "sagas": {
    goals: [
      "একটি transaction কেন service জুড়ে বিস্তৃত হতে পারে না",
      "Two-phase commit আর কেন সেটা আটকায়",
      "Saga আর compensating action",
      "Orchestration বনাম choreography",
      "ব্যর্থ undo আর অজানা ফলাফল",
    ],
    steps: [
      {
        short: "অর্ধেক ভ্রমণ",
        title: "একটি ভ্রমণ, তিনটি database",
        body: [
          "একজন ভ্রমণকারী একটি ভ্রমণ book করেন: একটি flight, একটি hotel আর একটি rental car। প্রতিটি আলাদা service-এ থাকে নিজের database সহ (আগের lesson থেকে প্রতি service-এ database)।",
          "Trip service flight book করে — হয়ে গেছে। Hotel — হয়ে গেছে। Car — <b>কোনো গাড়ি বাকি নেই</b>। এখন ভ্রমণকারীর একটি flight আর একটি hotel আছে যা তিনি ব্যবহার করতে পারেন না, আর দুটোর জন্যই charge করা হয়েছে।",
        ],
        callout: "BEGIN … COMMIT শুধু একটি database-এর ভেতরে কাজ করে। Service জুড়ে, “সবকিছু undo” করার অন্তর্নির্মিত উপায় নেই।",
      },
      {
        short: "2PC",
        title: "Two-phase commit",
        body: [
          "একটি ক্লাসিক fix হলো <span class=\"term\">two-phase commit</span> (2PC)। Phase 1: একজন coordinator প্রতিটি participant-কে <b>prepare</b> করতে বলে — কাজ করুন, row গুলো lock করুন, আর প্রতিশ্রুতি দিন commit করতে পারবেন (ping গুলো)। Phase 2: সবাই হ্যাঁ বললে, এটি সবাইকে <b>commit</b> করতে বলে; কেউ না বললে, সবাই rollback করে।",
          "Car service না বলে vote দেয়, তাই কোথাও কিছুই book হয় না। সব অথবা কিছুই নয়।",
        ],
        callout: "2PC কিছু database-এর ভেতরে আর XA transaction-এর সঙ্গে ব্যবহৃত হয়। এটি লাগে প্রতিটি participant-এর সমর্থন — বেশির ভাগ web API আর অনেক NoSQL store করে না।",
        changes: ["~ Trip service 2PC coordinator হয়ে ওঠে", "+ Prepare → vote → commit অথবা rollback"],
      },
      {
        short: "আটকে যায়",
        title: "Coordinator মারা গেলে",
        body: [
          "দুর্বলতা: prepare করার পর, participant গুলোকে coordinator-এর সিদ্ধান্তের অপেক্ষা করতে হয়। সেটি ঠিক তখনই crash করলে, flight আর hotel “prepared” বসে থাকে, আসন আর ঘরে lock ধরে রেখে, নিজে নিজে commit বা rollback করতে অক্ষম।",
          "ওই আসন আর ঘর book করতে চাওয়া অন্য ভ্রমণকারীরাও অপেক্ষা করে — যতক্ষণ না coordinator সেরে ওঠে। (ভ্রমণ নিজে all-or-nothing থাকে; শুধু শেষ করতে পারে না।)",
        ],
        callout: "2PC একটি blocking protocol: একজন ধীর বা মরা coordinator প্রতিটি participant জমিয়ে দিতে পারে। Service আর internet জুড়ে, সেটা সাধারণত অগ্রহণযোগ্য।",
        changes: ["− Prepare-এর পর coordinator crash করেছে", "− আসন আর ঘর lock থাকে"],
      },
      {
        short: "Saga",
        title: "একটি saga: ধাপে ধাপে commit, ব্যর্থতায় undo",
        body: [
          "একটি <span class=\"term\">saga</span> ভ্রমণকে স্থানীয় transaction গুলোতে ভাগ করে যেগুলোর প্রতিটি সঙ্গে সঙ্গে commit হয়: flight book করুন, তারপর hotel book করুন, তারপর car ভাড়া করুন। কিছুই খোলা ধরে রাখা হয় না।",
          "প্রতিটি ধাপের একটি <b>compensating action</b> থাকে যা অর্থগতভাবে সেটা undo করে। Car ব্যর্থ হলে, saga সেগুলোকে উল্টো ক্রমে চালায়: hotel cancel করুন, তারপর flight cancel করুন (লাল ring গুলো)।",
        ],
        callout: "একটি saga isolation-এর বিনিময়ে availability দেয়: service জুড়ে কোনো lock ধরে রাখা হয় না, কিন্তু system সংক্ষেপে অবস্থার মাঝখানে থাকে।",
        changes: ["~ প্রতিটি ধাপ স্থানীয়ভাবে commit হয়", "+ Compensation: hotel cancel ← flight cancel", "~ Service জুড়ে কোনো lock ধরে রাখা নয়"],
      },
      {
        short: "Orchestration",
        title: "Orchestration: একটি service saga চালায়",
        body: [
          "একটি <b>orchestrated</b> saga-তে, একটি component — orchestrator — একটি ছোট state machine: এটি প্রতিটি service-কে বলে এরপর কী করবে, উত্তরের অপেক্ষা করে, আর চালিয়ে যেতে হবে নাকি compensate করতে হবে সিদ্ধান্ত নেয়।",
          "এটি প্রতিটি state বদল নিজের database-এ save করে, তাই crash করলে এটি ঠিক সেখানে আবার শুরু হয় যেখানে থেমেছিল।",
        ],
        callout: "Temporal, AWS Step Functions আর Camunda-এর মতো workflow engine এটার জন্য তৈরি: টেকসই, আবার শুরু করা যায়, পর্যবেক্ষণযোগ্য saga।",
        changes: ["~ Trip service → saga orchestrator", "+ প্রতিটি ধাপের পর save করা saga state"],
      },
      {
        short: "Choreography",
        title: "Choreography: service গুলো event-এ সাড়া দেয়",
        body: [
          "একটি <b>choreographed</b> saga-তে কোনো conductor নেই। Flights <code>FlightBooked</code> publish করে; Hotels শোনে, একটি ঘর book করে আর <code>HotelBooked</code> publish করে; Cars শোনে আর একটি গাড়ি ভাড়া দেয় — অথবা <code>CarFailed</code> publish করে, যাতে Hotels আর Flights cancel করে সাড়া দেয়।",
          "বানানো বা চালানোর মতো কোনো কেন্দ্রীয় component নেই — কিন্তু প্রবাহটি প্রতিটি service জুড়ে ছড়ানো, আর অনুসরণ আর বদলানো কঠিন।",
        ],
        callout: "Choreography কয়েকটি ধাপের ছোট saga-র জন্য উপযুক্ত। Saga বাড়লে, orchestrator সাধারণত বোঝা সহজ।",
        changes: ["− Orchestrator", "+ Event bus", "~ প্রতিটি service আগের ধাপের event-এ সাড়া দেয়"],
      },
      {
        short: "মাঝখানে",
        title: "খাঁজ: কোনো isolation নেই",
        body: [
          "Saga চলার সময়, অন্য মানুষ তার অর্ধেক-হয়ে-যাওয়া অবস্থা দেখতে পারে: আসন নেওয়া হয়েছে, hotel এখনো book হয়নি। আর কিছু ধাপ আসলে undo করা যায় না — “তোমার flight নিশ্চিত” একটি email ইতিমধ্যে বেরিয়ে গেছে।",
          "এর জন্য design করুন: <b>pending</b> state ব্যবহার করুন (“reserved”, “confirmed” নয়), ব্যর্থ হওয়ার সবচেয়ে সম্ভাব্য ধাপটি <b>প্রথমে</b> রাখুন, আর undo করা সবচেয়ে কঠিনটি — card charge করা, email পাঠানো — <b>শেষে</b>।",
        ],
        callout: "একটি compensation একটি নতুন পদক্ষেপ, rollback নয়। Refund মানে কখনো charge না করা এক নয়।",
        changes: ["~ Booking গুলো “reserved” হিসেবে শুরু হয়", "~ Car-এর প্রাপ্যভাব প্রথমে যাচাই করা হয়", "~ Card শেষে charge করা হয়"],
      },
      {
        short: "আবার শুরু",
        title: "কেস: crash আর আবার শুরু",
        body: [
          "Hotels একটি ঘর book করার ঠিক পরে orchestrator crash করে — কিন্তু সেই তথ্য save করার আগে। Restart-এ এটি দেখে “hotel: pending” আর booking request আবার পাঠায়।",
          "Hotels দ্বিতীয় ঘর book করলে, ভ্রমণকারী দুবার pay করেন। তাই প্রতিটি ধাপ একটি <b>idempotency key</b> বহন করে (saga id + step), আর Hotels আরেকটি তৈরি করার বদলে বিদ্যমান booking-টি ফেরত দেয়।",
        ],
        callout: "Saga প্রকৃতিগতভাবে at-least-once। প্রতিটি ধাপ আর প্রতিটি compensation পুনরাবৃত্তিতে নিরাপদ হতে হবে।",
        changes: ["− Saga-র মাঝখানে orchestrator আবার শুরু হয়েছে", "~ “book hotel” দুবার পাঠানো হয়েছে", "~ একই key → একই booking"],
      },
      {
        short: "Undo ব্যর্থ হয়",
        title: "কেস: undo নিজেই ব্যর্থ হয়",
        body: [
          "Car ভাড়া করা যায় না, তাই saga hotel cancel করে — কিন্তু hotel-এর API down। হাল ছেড়ে দেওয়া বিকল্প নয়: ভ্রমণকারী এমন ঘরের জন্য charge হতেন যা তিনি ব্যবহার করতে পারেন না।",
          "তাই compensation গুলো সফল না হওয়া পর্যন্ত backoff দিয়ে <b>আবার চেষ্টা</b> করা হয়, আর পুনরাবৃত্তিতে নিরাপদ হতে হবে। কয়েক ঘণ্টা পরেও আটকে থাকা compensation একজন মানুষ সমাধানের জন্য একটি queue-তে যাবে।",
        ],
        callout: "একটি compensation-কে শেষে সফল হতে পারতে হবে। বৈধভাবে ব্যর্থ হতে পারে এমন একটি কখনো design করবেন না — আর একটি আটকে গেলে alert দিন।",
        changes: ["− “cancel hotel”-এর সময় Hotel API down", "~ Backoff দিয়ে আবার চেষ্টা করা হচ্ছে", "+ 4 ঘণ্টা পর support-এ পাঠানো হয়েছে"],
      },
      {
        short: "অজানা",
        title: "কেস: timeout মানে “unknown”",
        body: [
          "Car ভাড়া করার কল timeout হয়। Connection পড়ার আগেই car service সেটা book করেছে, নাকি করেনি? Timeout ব্যর্থতা নয় — ফলাফল <b>unknown</b>।",
          "অন্ধভাবে compensate করলে এমন booking cancel হয়ে যেতে পারে যার অস্তিত্বই ছিল না, অথবা ছিল এমন একটি থেকে যেতে পারে। তার বদলে, জিজ্ঞেস করুন: request <code>81-car</code>-এর জন্য car service query করুন, অথবা সরলভাবে একই idempotency key নিয়ে আবার চেষ্টা করে আসল উত্তরটি পান।",
        ],
        callout: "প্রতিটি remote ধাপের তিনটি ফলাফল ভাবুন: succeeded, failed, unknown। শুধু প্রথম দুটো saga-কে এগিয়ে যেতে দেয়।",
        changes: ["− “rent car” timeout হয়েছে", "~ Status unknown → 81-car query করুন", "~ উত্তর: booked → চালিয়ে যান"],
      },
      {
        short: "Recap",
        title: "Recap",
        body: [
          "<ul class=\"takeaways\"><li>একটি database transaction <b>কয়েকটি service</b> জুড়ে বিস্তৃত হতে পারে না।</li><li><b>Two-phase commit</b> all-or-nothing কিন্তু coordinator ব্যর্থ হলে আটকায়।</li><li>একটি <b>saga</b> ধাপে ধাপে commit করে আর ব্যর্থতায় <b>compensation</b> চালায়।</li><li><b>Orchestrate</b> করুন অথবা <b>choreograph</b> করুন; প্রতিটি ধাপ <b>idempotent</b> করুন।</li><li>Compensation গুলোকে <b>শেষে সফল</b> হতে হবে; timeout মানে <b>unknown</b>, ব্যর্থ নয়।</li></ul>",
        ],
        callout: "এরপর: <b>Batch ও Stream Processing</b> — বিশাল ভলিউমের event গুঁড়ো করা, রাতারাতি অথবা ঘটার সঙ্গে সঙ্গে।",
      },
    ],
  },
  "batch-stream": {
    goals: [
      "Analytics production database থেকে দূরে রাখা",
      "Batch processing আর map/reduce",
      "Skewed key: combiner আর salting",
      "Stream processing আর window",
      "দেরিতে আসা event, lag আর partition",
      "আনুমানিক গণনা, আর দুটোই চালানো",
    ],
    steps: [
      {
        short: "Live DB",
        title: "Production database-এ analytics",
        body: [
          "প্রতিটি video-র প্রতিটি view production database-এর একটি row — দিনে প্রায় 2 billion। একটি dashboard প্রতি video-তে view দেখায়, একটি বড় <code>GROUP BY</code> দিয়ে প্রতি মিনিটে আবার হিসাব করা।",
          "প্রতিটি run আজ পর্যন্ত পুরো দিন scan করে — সকালের মাঝামাঝি শত শত million row — আর app পরিবেশন করা database ঘষতে থাকে: এটি গোনার সময় দর্শকরা অপেক্ষা করে।",
        ],
        callout: "Production database গুলো অনেক ছোট, দ্রুত query-র জন্য tune করা। বিশাল scan তাদের memory, CPU আর disk চুরি করে।",
      },
      {
        short: "Batch",
        title: "Batch: এখন জড়ো করুন, পরে হিসাব করুন",
        body: [
          "তার বদলে, app প্রতিটি view সস্তা <b>object storage</b>-এ একটি event হিসাবে append করে — file, database row নয়। প্রতি রাতে একবার একটি <span class=\"term\">batch job</span> পুরো দিনটি পড়ে, worker-এর একটি cluster-এ গণনা হিসাব করে, আর ফলাফল গুলো একটি analytics <b>warehouse</b>-এ লেখে।",
          "Dashboard warehouse পড়ে। Production database শুধু আবার app পরিবেশন করে।",
        ],
        callout: "Batch সরল, সস্তা আর আবার চালানো সহজ: job-এ bug থাকলে, ঠিক করুন আর একই file গুলোর ওপর আবার চালান।",
        changes: ["+ Object storage-এ event log", "+ 4টি worker-এ রাতের batch job", "+ Analytics-এর জন্য warehouse", "~ Production DB load: 95% → 30%"],
      },
      {
        short: "Map/reduce",
        title: "কাজ ভাগ করুন: map, shuffle, reduce",
        body: [
          "2 billion event একটি machine দিয়ে দ্রুত যাবে না, তাই job ভাগ করা হয়। <b>Map</b>: প্রতিটি worker file গুলোর নিজের অংশ পড়ে আর প্রতি video-তে view গোনে। <b>Shuffle</b>: একই video-র গণনা একই worker-এ পাঠানো হয়। <b>Reduce</b>: ওই worker সেগুলো যোগ করে।",
          "আরও worker যোগ করুন আর job আনুপাতিকভাবে দ্রুত শেষ হয়।",
        ],
        callout: "এটাই MapReduce। আজ Spark, BigQuery, Snowflake আর বন্ধুরা SQL interface-এর পেছনে একই কাজ করে।",
        changes: ["~ Worker 1–2: তাদের অংশ map করে", "~ Worker 3–4: প্রতি video-তে reduce করে"],
      },
      {
        short: "Skew",
        title: "কেস: একটি video, একজন ক্লান্ত reducer",
        body: [
          "একটি video viral হয়েছে: গতকাল সব view-এর 40%। Shuffle-এ, তার প্রতিটি view <em>একই</em> reducer-এ যায়। ওই worker 3 ঘণ্টা ঘষে যখন অন্য 99টি 5 মিনিটে শেষ — আর job সবচেয়ে ধীরটার অপেক্ষা করে।",
          "Key ধরে কাজ ভাগ করা শুধু তখনই ভারসাম্য রাখে যখন key গুলো ভারসাম্যে থাকে। আসল data কদাচিৎ থাকে।",
        ],
        callout: "Skew একটি বড় batch job রহস্যজনকভাবে ধীর হওয়ার সবচেয়ে সাধারণ কারণ। একটি task বাকিদের চেয়ে অনেক বেশি সময় নিচ্ছে খুঁজুন।",
        changes: ["+ একটি video = data-র 40%", "− একটি reducer 3 ঘণ্টা চলে", "~ Job 3 ঘণ্টা দেরিতে শেষ হয়"],
      },
      {
        short: "Combine",
        title: "আগে combine করুন, hot key ভাগ করুন",
        body: [
          "দুটো প্রমাণিত fix। একটি <span class=\"term\">combiner</span> প্রতিটি mapper-এ pre-aggregate করে: 800 million “4f2-এর view” row পাঠানোর বদলে, প্রতিটি mapper একটি আংশিক গণনা পাঠায়। এখনো অতিরিক্ত hot key গুলোর জন্য, <span class=\"term\">salting</span> সেগুলোকে ভাগ করে — <code>4f2#0</code> … <code>4f2#9</code> দশটি reducer-এ যায়, আর একটি চূড়ান্ত ধাপ দশটি মোট যোগ করে।",
          "Job 3 ঘণ্টা থেকে আবার প্রায় 20 মিনিটে নেমে আসে।",
        ],
        callout: "Spark আর বেশির ভাগ SQL engine যোগ আর গণনার জন্য স্বয়ংক্রিয়ভাবে combine করে, আর join-এর জন্য skewed key ধরে ভাগ করতে পারে।",
        changes: ["+ প্রতিটি mapper-এ Combiner", "+ Hot key 10টি reducer জুড়ে ভাগ করা", "~ Job: 3 ঘণ্টা → 20 মিনিট"],
      },
      {
        short: "অনেক দেরি",
        title: "এক দিন দেরি মানে অনেক দেরি",
        body: [
          "কিছু প্রশ্ন আজ রাতের অপেক্ষা করতে পারে না। Viral হওয়া একটি video <em>এখনই</em> “Trending”-এ দেখানো উচিত। কোটি কোটি view জাল করা একটি bot farm টাকা উপার্জনের আগেই মিনিটে ধরা উচিত।",
          "Batch job প্রতি ঘণ্টায় চালালে একটু সাহায্য করে, কিন্তু প্রতিটি run এখনো বিশাল data-র স্তূপ আবার পড়ে।",
        ],
        callout: "Batch উত্তর দেয় “কী ঘটেছে?”। কিছু product-এর “কী ঘটছে?” লাগে।",
        changes: ["− Trending তালিকা এক দিনের পুরনো", "− জাল view শুধু আগামীকাল ধরা পড়ে"],
      },
      {
        short: "Stream",
        title: "Stream processing: event আসার সঙ্গে সঙ্গে হিসাব",
        body: [
          "এখন app প্রতিটি view একটি <b>event stream</b>-এ (Kafka) publish করে। একটি <span class=\"term\">stream processor</span> (Flink, Kafka Streams, Spark Streaming) event গুলো আসার সঙ্গে সঙ্গে পড়ে আর চলমান গণনা রাখে, দ্রুত store-এ ফলাফল লিখে।",
          "Dashboard বাস্তবতা থেকে এক দিন নয়, সেকেন্ড পিছিয়ে আছে।",
        ],
        callout: "Processor তার গণনা স্থানীয় state-এ রাখে আর নিয়মিত checkpoint করে, তাই crash শুরু থেকে নয়, শেষ checkpoint থেকে আবার শুরু করে।",
        changes: ["− রাতের batch job", "+ Event stream", "+ Stream processor", "+ Live গণনা store", "~ ফলাফলের বয়স: 24 ঘণ্টা → 5 সেকেন্ড"],
      },
      {
        short: "Window",
        title: "Window ধরে গোনা",
        body: [
          "একটি stream কখনো শেষ হয় না, তাই “view গোনা”-র একটি সময়-কাঠামো লাগে: একটি <span class=\"term\">window</span>। <b>Tumbling</b> window সময়কে নির্দিষ্ট টুকরোতে কাটে (প্রতি মিনিটে view)। <b>Sliding</b> window overlap করে (শেষ 10 মিনিটে view, প্রতি মিনিটে update)।",
          "Window গুলোর মধ্যে হঠাৎ লাফই ঠিক যা “trending” — অথবা fraud — দেখতে এমন।",
        ],
        callout: "Session window গুলো কার্যকলাপের burst ধরে event দলবদ্ধ করে — “মানুষ কতক্ষণ দেখল?”-এর জন্য কাজে লাগে।",
        changes: ["+ প্রতি video-তে 1-মিনিটের tumbling window"],
      },
      {
        short: "দোমড়া event",
        title: "কেস: দেরিতে আসা আর duplicate event",
        body: [
          "একটি phone subway-তে signal ছাড়া video দেখে আর দুই ঘণ্টা পরে তার view upload করে। সেগুলো 12:04-এর জন্য গোনা হবে, যখন ঘটেছে, নাকি এখন, যখন এসেছে? আর একটি অস্থির network কিছু phone-কে একই event দুবার পাঠায়।",
          "Stream processor গুলো <b>event time</b> (যখন ঘটেছে), একটি window publish করার মতো যথেষ্ট সম্পূর্ণ তা ঠিক করতে একটি <span class=\"term\">watermark</span>, পিছিয়ে-থাকাগুলোর জন্য policy, আর duplicate ফেলতে একটি event id ব্যবহার করে।",
        ],
        callout: "Streaming-এ “exactly-once” মানে checkpoint প্লাস idempotent write — দিনে কোটি কোটি event-এ একই queue lesson।",
        changes: ["+ 2 ঘণ্টা দেরিতে event", "+ Duplicate event", "~ Watermark + event id দিয়ে dedupe"],
      },
      {
        short: "Lag",
        title: "কেস: processor পিছিয়ে পড়ে",
        body: [
          "একজন celebrity-র live stream এক ঘণ্টা traffic তিন গুণ করে। Stream processor তাল মেলাতে পারে না, আর অপ্রসেস করা event গুলো stream-এ জমে ওঠে: <span class=\"term\">consumer lag</span> 4 মিনিট আর 18 million event-এ পৌঁছে যায়।",
          "কিছুই হারায় না — stream সবকিছু রাখে — কিন্তু “live” dashboard এখন 4 মিনিট পুরনো, আর fraud check 4 মিনিট দেরিতে চলে।",
        ],
        callout: "Consumer lag যেকোনো streaming system-এর মূল স্বাস্থ্য metric। সেকেন্ডে অথবা event-এ এতে alert করুন।",
        changes: ["~ Traffic × 3", "− Processor 100%-এ", "− Lag: 4 মিনিট · 18M event"],
      },
      {
        short: "Partition",
        title: "Partition জুড়ে scale out করুন",
        body: [
          "Stream-টি <b>partition</b>-এ ভাগ করা (video id ধরে, যাতে প্রতিটি video-র event ক্রমে থাকে)। প্রতিটি processor instance কিছু partition দখল করে, তাই instance যোগ করলে throughput যোগ হয়: দুটো processor, প্রতিটিতে দুটো partition।",
          "Backlog শুকিয়ে যায়, lag আবার সেকেন্ডে নেমে আসে, আর একটি autoscaler lag বাড়লেই processor যোগ করতে পারে।",
        ],
        callout: "Partition-এর সংখ্যা parallelism সীমিত করে। আজকের চেয়ে বেশি partition তৈরি করুন — পরে যোগ করলে key গুলো reshuffle হয়।",
        changes: ["+ দ্বিতীয় processor", "~ 4টি partition 2 + 2 করে ভাগ করা", "~ Lag: 4 মিনিট → 2 সেকেন্ড"],
      },
      {
        short: "Unique",
        title: "কেস: unique দর্শক গোনা",
        body: [
          "View গোনা সহজ। <b>Unique</b> দর্শক নয়: ঠিক গুনতে আপনাকে দেখা প্রতিটি viewer id মনে রাখতে হবে — জনপ্রিয় video-র জন্য 50 million id, প্রায় 800 MB state, প্রতি video, প্রতি window।",
          "একটি <span class=\"term\">HyperLogLog</span> sketch প্রায় 1% error নিয়ে 12 KB-তে আলাদা id-র সংখ্যা অনুমান করে, আর আলাদা machine আর window থেকে sketch গুলো সরলভাবে merge হয়।",
        ],
        callout: "আনুমানিক algorithm গুলো (HyperLogLog, count-min sketch, percentile-এর জন্য t-digest) বিশাল সাশ্রয়ের বিনিময়ে ক্ষুদ্র error দেয়। Dashboard গুলোর কদাচিৎ শেষ 1% লাগে।",
        changes: ["+ প্রতি video-তে unique দর্শক", "~ ঠিক set → HyperLogLog sketch", "~ প্রতি video-তে 800 MB → 12 KB"],
      },
      {
        short: "দুটোই",
        title: "Batch আর stream, একসঙ্গে",
        body: [
          "অনেক system দুটোই চালায়: দ্রুত, আনুমানিক উত্তরের জন্য একটি stream আর পুরো log থেকে ঠিক সংখ্যা আবার হিসাব করা রাতের batch (<b>lambda architecture</b>)।",
          "অন্যরা শুধু stream রাখে আর, bug ঠিক করতে অথবা ফলাফল পুনর্গঠন করতে, processor-এর একটি নতুন সংস্করণের মধ্য দিয়ে রেখে দেওয়া event log <b>replay</b> করে (<b>kappa architecture</b>)।",
          "<table class=\"compare\"><thead><tr><th></th><th>Batch</th><th>Stream</th></tr></thead><tbody><tr><td>তাজাগি</td><td>ঘণ্টা</td><td>সেকেন্ড</td></tr><tr><td>জটিলতা</td><td>কম</td><td>বেশি</td></tr><tr><td>আবার চালানো</td><td>সহজ</td><td>Log replay করুন</td></tr></tbody></table>",
        ],
        callout: "স্পষ্টভাবে সেকেন্ড না লাগলে batch দিয়ে শুরু করুন। যেগুলো লাগে সেগুলোর জন্য streaming যোগ করুন।",
        changes: ["+ Stream-এর পাশে রাতের batch ফিরে এসেছে"],
      },
      {
        short: "Recap",
        title: "Recap",
        body: [
          "<ul class=\"takeaways\"><li>ভারী analytics <b>production database থেকে দূরে</b> রাখুন।</li><li><b>Batch</b>: বড়, শেষ dataset গুলো সস্তায় process করুন — ফলাফল ঘণ্টা পুরনো।</li><li><b>Stream</b>: event আসার সঙ্গে সঙ্গে process করুন — সেকেন্ড পুরনো, বেশি চলমান অংশ।</li><li><b>Skewed key</b> (combine, salt) আর <b>consumer lag</b> (partition আর processor যোগ করুন) দেখে রাখুন।</li><li><b>দেরিতে</b> আসা আর <b>duplicate</b> event সামলান; অনেক system <b>দুটোই</b> চালায়।</li></ul>",
        ],
        callout: "Architecture শেষ। পরের module: <b>Security</b> — authentication দিয়ে শুরু।",
      },
    ],
  },
  "authentication": {
    goals: [
      "Slow, salted hash হিসেবে password জমা রাখা",
      "Session আর নিরাপদ password reset",
      "Credential stuffing আর second factor",
      "Phishing আর passkey",
      "Identity provider আর স্বল্পমেয়াদী token",
    ],
    steps: [
      {
        short: "Plain text",
        title: "Password-এ ভরা একটি table",
        body: [
          "Alice sign up করে আর login service তার password ঠিক যেমন টাইপ করেছে তেমন জমা রাখে। Login একটি সরল তুলনা।",
          "তারপর একটি database backup ফাঁস হয় — একটি ভুল-configured bucket, একটি চুরি হওয়া laptop। প্রতিটি password সঙ্গে সঙ্গে পড়া যায়, আর যেহেতু মানুষ password আবার ব্যবহার করে, attacker এখন সেগুলো email, banking আর সবকিছুতে চেষ্টা করতে পারে।",
        ],
        callout: "ধরে নিন আপনার database কোনো একদিন ফাঁস হবে। প্রশ্ন হলো একজন attacker সেটা দিয়ে কী করতে পারে।",
      },
      {
        short: "Hashing",
        title: "Slow, salted hash হিসেবে জমা রাখুন",
        body: [
          "কখনো password নিজে জমা রাখবেন না। একটি <span class=\"term\">hash</span> জমা রাখুন: একটি একমুখী fingerprint। Login-এ, Alice যা টাইপ করেছে তা hash করুন আর fingerprint মেলান।",
          "Password-এর জন্য তৈরি hash ব্যবহার করুন — <b>argon2id</b>, <b>bcrypt</b> অথবা <b>scrypt</b>: প্রতি user-এ একটি random <b>salt</b> একই password কে আলাদা দেখায়, আর ইচ্ছাকৃত ধীরতা (~100 ms) কোটি কোটি guess কে বছরে বদলে দেয়।",
        ],
        callout: "MD5 বা SHA-256-এর মতো দ্রুত hash ভুল tool: একটি graphics card প্রতি সেকেন্ডে কোটি কোটি চেষ্টা করে।",
        changes: ["~ Password → প্রতি user-এ salted argon2id hash"],
      },
      {
        short: "Session",
        title: "Login-এর পর: একটি session",
        body: [
          "কেউ প্রতি click-এ password টাইপ করতে চায় না। সফল login-এর পর service একটি <b>session</b> তৈরি করে আর browser-কে একটি cookie-তে random session id দেয়; পরের request গুলো cookie দেখায়।",
          "সেটাকে <code>HttpOnly</code> চিহ্নিত করুন (script পড়তে পারে না), <code>Secure</code> (শুধু HTTPS) আর <code>SameSite</code> (অন্য site থেকে পাঠানো হয় না)। অথবা স্বল্পমেয়াদী signed token জারি করুন — দেখুন Stateless Services lesson।",
        ],
        callout: "Session id গুলোকে password-এর মতো দেখুন: লম্বা, random, কখনো URL বা log-এ নয়, আর logout-এ invalid।",
        changes: ["+ Login-এর পর session cookie"],
      },
      {
        short: "Reset",
        title: "কেস: forgotten-password flow",
        body: [
          "Password reset প্রতিটি account-এ ঢোকার দ্বিতীয় পথ — আর প্রায়ই সবচেয়ে দুর্বল। সাধারণ bug: অনুমান করা যায় অথবা কখনো শেষ হয় না এমন reset token, আর এমন একটি form যা বলে “ওই email-এ কোনো account নেই”, attacker গুলোকে ঠিক বলে দেয় কোন email গুলো registered।",
          "একটি নিরাপদ flow: লম্বা random token, single use, 15 মিনিট বৈধ; account থাকুক বা না থাকুক একই উত্তর; আর বদলের পর বিদ্যমান প্রতিটি session signed out।",
        ],
        callout: "যা password বদলাতে পারে — reset, email বদল, support tool — তাকে login-এর নিজের মতোই যত্ন লাগে।",
        changes: ["+ Single-use token সহ reset email", "~ Token 15 মিনিট পর শেষ হয়", "~ অজানা email-এর জন্যও একই উত্তর"],
      },
      {
        short: "Stuffing",
        title: "Credential stuffing",
        body: [
          "একটি bot-এর কাছে <em>অন্য</em> site থেকে ফাঁস হওয়া এক billion email + password জোড়ার তালিকা আছে। এটি সেগুলো সব আপনার login form-এর বিরুদ্ধে চেষ্টা করে, প্রতি সেকেন্ডে হাজার হাজার।",
          "আপনার hashing নিখুঁত — আর তবু প্রায় 0.5% চেষ্টা সফল হয়, কারণ ওই মানুষ গুলো password আবার ব্যবহার করেছিল। সেটা হাজার হাজার account দখল।",
        ],
        callout: "Credential stuffing সবচেয়ে সাধারণ account-takeover attack। এর আপনার code-এ কোনো ত্রুটিই লাগে না।",
        changes: ["+ ফাঁস হওয়া password replay করা একটি bot", "− প্রায় 0.5% চেষ্টা সফল হয়"],
      },
      {
        short: "ধীর করুন",
        title: "অনুমান করা দামি করুন",
        body: [
          "Form নিজে রক্ষা করুন: প্রতি account আর IP address ধরে চেষ্টা গুলো <b>rate-limit</b> করুন, traffic স্বয়ংক্রিয় মনে হলে challenge যোগ করুন, আর signup-এ জানা breach তালিকায় হাজির password প্রত্যাখ্যান করুন।",
          "ঝুঁকিপূর্ণ login চিহ্নিত করুন — নতুন device, নতুন দেশ — আর বাড়তি প্রমাণ চান।",
        ],
        callout: "Have I Been Pwned-এর মতো service গুলো password কখনো না পাঠিয়েই breach-এর বিরুদ্ধে যাচাই করতে দেয়।",
        changes: ["+ প্রতি account আর IP-তে rate limit", "+ Breach হওয়া password প্রত্যাখ্যাত", "~ সফল stuffing: 0.5% → 0.05%"],
      },
      {
        short: "দ্বিতীয় factor",
        title: "একটি দ্বিতীয় factor",
        body: [
          "<span class=\"term\">Multi-factor authentication</span> আপনি <em>জানেন</em> কিছুর পাশাপাশি আপনার <em>আছে</em> এমন কিছু চায়: authenticator app থেকে একটি code, আপনার phone-এ push approval, অথবা একটি hardware key।",
          "একা চুরি হওয়া password আর account খোলে না। <b>Passkey</b> গুলো আরও এগিয়ে যায়: device-এ জমা একটি key pair, চুরি বা phish করার মতো আবার ব্যবহারযোগ্য কিছুই নেই।",
        ],
        callout: "SMS code কিছুই না থাকার চেয়ে ভালো কিন্তু আটকে ফেলা যায় (SIM swap)। App code, push, অথবা passkey পছন্দ করুন।",
        changes: ["+ Alice-এর phone-এ approval", "~ একা চুরি হওয়া password আর কাজ করে না"],
      },
      {
        short: "Phishing",
        title: "কেস: একটি নিখুঁত ভুয়া login page",
        body: [
          "একটি email “অস্বাভাবিক sign-in”-এর সতর্ক করে আর <code>shop-example.co</code>-এর link দেয় — আপনার login page-এর pixel-perfect copy। Alice তার password <em>এবং</em> তার app থেকে one-time code দুটোই টাইপ করে।",
          "ভুয়া site দুটোকেই সেকেন্ডের মধ্যে আসলটাতে relay করে আর তার session নিয়ে হেঁটে যায়। Code আর push approval চুরি হওয়া password থামায়, কিন্তু আসল সময়ে সেগুলো এগিয়ে দেয় এমন phishing site থামায় না।",
        ],
        callout: "মানুষ পড়ে টাইপ করতে পারে এমন কিছুই, একটি ভুয়া page চেয়ে পাশ করে দিতে পারে। প্রশিক্ষণ সাহায্য করে; একা যথেষ্ট নয়।",
        changes: ["+ আসল সময়ে relay করা ভুয়া login page", "− Password আর one-time code দুটোই ধরা পড়েছে"],
      },
      {
        short: "Passkey",
        title: "Passkey: টাইপ করার কিছুই নেই, চুরির কিছুই নেই",
        body: [
          "একটি <span class=\"term\">passkey</span> (WebAuthn) password বদলে Alice-এর phone বা laptop-এ রাখা একটি key pair ব্যবহার করে। Sign in করতে, device site থেকে একটি challenge sign করে — আর signature আসল domain, <code>shop.example</code>-র সঙ্গে বাঁধা।",
          "ভুয়া site-এ তার device সরলভাবে কোনো passkey দেওয়ার নেই। টাইপ করার কিছু নেই, relay করার কিছু নেই, আর server শুধু public key জমা রাখে, যা চোরের কাছে অকেজো।",
        ],
        callout: "Passkey গুলো একজন মানুষের device গুলো জুড়ে sync হয় (Apple, Google, password manager), তাই phone হারানো তাদের lock out করে না।",
        changes: ["~ Password + code → passkey", "− ভুয়া site কোনো কাজে লাগবে এমন কিছু পায় না", "~ Server শুধু public key জমা রাখে"],
      },
      {
        short: "Provider ব্যবহার করুন",
        title: "অথবা identity provider-কে করতে দিন",
        body: [
          "“Sign in with Google” <span class=\"term\">OpenID Connect</span> ব্যবহার করে (OAuth 2.0-র ওপর তৈরি)। আপনার app Alice-কে <b>identity provider</b>-এ পাঠায়; সে সেখানে সে কে প্রমাণ করে, আর provider “এটি Alice” বলে একটি signed <b>ID token</b> ফেরত পাঠায়।",
          "আপনার service signature যাচাই করে আর কখনো password দেখে না, জমা রাখে না বা ফাঁস করে না। কোম্পানি গুলো single sign-on-এর জন্য একই ধারণা ব্যবহার করে (Okta, Entra ID)।",
        ],
        callout: "Authentication সঠিকভাবে করা কঠিন। Specialist-এর হাতে তা দেওয়া প্রায়ই সবচেয়ে নিরাপদ পছন্দ।",
        changes: ["+ Identity provider", "− Password আর জমা রাখা হয় না"],
      },
      {
        short: "Token",
        title: "কেস: চুরি হওয়া token",
        body: [
          "একটি bug request header log করে, আর একজন attacker log-এ Alice-এর token খুঁজে পায়। একটি token যতক্ষণ বৈধ থাকে ততক্ষণ password-এর মতোই ভালো — সেটা কখনো শেষ না হলে, attacker চিরদিন Alice।",
          "তাই স্বল্পমেয়াদী <b>access token</b> (মিনিট) প্লাস যত্নে জমা রাখা আর <b>revoke</b> করা যায় এমন একটি <b>refresh token</b> ব্যবহার করুন। Logout, অথবা “সর্বত্র logout”, সেটা revoke করে।",
        ],
        callout: "স্বল্প মেয়াদ যেকোনো ফাঁসের ক্ষতি সীমিত করে। Revocation আপনাকে সঙ্গে সঙ্গে তা শেষ করতে দেয়।",
        changes: ["+ Access token 15 মিনিট পর শেষ হয়", "+ Revoke করা যায় এমন refresh token", "− চুরি হওয়া token মেয়াদ শেষে প্রত্যাখ্যাত"],
      },
      {
        short: "Recap",
        title: "Recap",
        body: [
          "<ul class=\"takeaways\"><li>Password গুলো <b>slow, salted hash</b> হিসেবে জমা রাখুন (argon2id, bcrypt)।</li><li><b>HttpOnly, Secure</b> cookie-তে session, অথবা স্বল্পমেয়াদী token।</li><li><b>Rate limit</b>, breach check আর <b>second factor</b> দিয়ে stuffing থামান।</li><li><b>Password reset</b>-কে login-এর মতোই শক্ত করুন; <b>passkey</b> phishing হারায়।</li><li>একটি <b>identity provider</b> বিবেচনা করুন; token গুলো <b>স্বল্পমেয়াদী আর revoke করা যায়</b> এমন রাখুন।</li></ul>",
        ],
        callout: "এরপর: <b>Authorization</b> — কেউ কে তা জানলেই সে কী করতে পারবে জানা যায় না।",
      },
    ],
  },
  "authorization": {
    goals: [
      "ভাঙা object-level authorization",
      "Ownership check আর field allow-list",
      "Database-এ row-level security",
      "Role, relationship আর কেন্দ্রীয় policy",
      "Least privilege আর confused deputy",
      "Audit log",
    ],
    steps: [
      {
        short: "URL বদলে দিন",
        title: "Logged-in হওয়া আর অনুমোদিত হওয়া এক নয়",
        body: [
          "Eve, অন্য কোম্পানি থেকে, একজন বৈধ user। তিনি তার invoice খোলেন <code>/invoices/1042</code>-এ, সংখ্যাটি <code>1043</code>-এ বদলে দেন — আর Acme-এর একটি invoice দেখতে পান।",
          "API যাচাই করেছিল তিনি <em>logged in</em> আছেন, কখনো না যে এই invoice-টি <em>তার</em>। এটাই ভাঙা object-level authorization — সবচেয়ে সাধারণ API security ত্রুটি।",
        ],
        callout: "UI-তে একটি button লুকানো authorization নয়। Attacker গুলো সরাসরি আপনার API ডাকে, যেকোনো id দিয়ে যা খুশি।",
      },
      {
        short: "Ownership",
        title: "প্রতিটি request-এ ownership যাচাই করুন",
        body: [
          "প্রতিটি lookup কে জিজ্ঞেস করছে তার সঙ্গে scoped হতে হবে: invoice 1043 আনুন <em>শুধু যদি</em> সেটি caller-এর সংস্থার অন্তর্গত হয়। Eve-এর জন্য কিছুই পাওয়া যায় না, আর তিনি <code>404 Not Found</code> পান।",
          "Default হিসেবে অস্বীকার করুন: যে endpoint যাচাই ভুলে যায় তাকে বন্ধ হয়ে ব্যর্থ হতে দিন, খোলা হয়ে নয়।",
        ],
        callout: "অন্য মানুষের object-এর জন্য 403 নয়, 404 উত্তর দিন — তারা আছে নিশ্চিত করবেন না। Random id (UUID) সাহায্য করে, কিন্তু যাচাইয়ের বদল নয়।",
        changes: ["+ Caller-এর সংস্থায় scoped query গুলো", "~ Eve-এর request → 404"],
      },
      {
        short: "Mass assign",
        title: "কেস: “role”: “admin”",
        body: [
          "Eve তার নিজের profile সম্পাদনা করেন — অনুমোদিত। কিন্তু API JSON body নেয় আর তার প্রতিটি field save করে। তাই তিনি request-এ <code>\"role\": \"admin\"</code> যোগ করে নিজেকে উন্নীত করেন।",
          "এটাই <span class=\"term\">mass assignment</span>। Fix: প্রতিটি endpoint-এর বদলাতে পারে এমন field-এর একটি allow-list থাকে, আর role গুলো শুধু আলাদা admin-only endpoint দিয়ে বদলায়।",
        ],
        callout: "যে framework গুলো request body সরাসরি database model-এর ওপর বাঁধে সেগুলো এটা ভুল করা সহজ করে দেয়। লেখা যায় এমন field সম্পর্কে স্পষ্ট হোন।",
        changes: ["+ Eve একটি বাড়তি “role” field পাঠায়", "− API সেটা save করে · Eve admin", "~ Fix: লেখা যায় এমন field allow-list করুন"],
      },
      {
        short: "Row-level",
        title: "Database-কেও tenant প্রয়োগ করতে দিন",
        body: [
          "Ownership check application code-এ থাকে, তাই একটি query <code>AND org_id = …</code> ভুলে গেলেই ফাঁস ঠিক আবার ফিরে আসে। একটি দ্বিতীয় স্তর যোগ করুন: database-এ <span class=\"term\">row-level security</span>।",
          "App প্রতিটি connection-কে বলে কোন সংস্থাকে পরিবেশন করছে; database তারপর ওই org ধরে প্রতিটি query filter করে। এমনকি <code>SELECT * FROM invoices</code> শুধু caller-এর row গুলোই ফেরত দেয়।",
        ],
        callout: "Defense in depth: ধরে নিন যেকোনো একক যাচাই শেষে ভুলে যাওয়া হবে, আর নিশ্চিত করুন দ্বিতীয়টি আছে।",
        changes: ["+ Invoice-এ Row-level security", "~ App প্রতি connection-এ caller-এর org সেট করে"],
      },
      {
        short: "Role",
        title: "Role: প্রতিটি ধরনের user কী করতে পারে",
        body: [
          "Acme-এর ভেতরে, মানুষের আলাদা ক্ষমতা লাগে: কেউ শুধু invoice দেখে, কেউ সম্পাদনা করে, কয়েকজন বড় গুলো অনুমোদন করে। প্রতি মানুষের জন্য permission তালিকা করার বদলে, সেগুলোকে <span class=\"term\">role</span>-এ দলবদ্ধ করুন আর প্রতিটি মানুষকে একটি role দিন — role-based access control (RBAC)।",
          "Alice একজন accountant: তিনি invoice সম্পাদনা করতে পারেন কিন্তু অনুমোদন করতে পারেন না।",
        ],
        callout: "Role গুলো কম আর অর্থপূর্ণ রাখুন। শত শত special-case role যুক্তি দেওয়া অসম্ভব হয়ে ওঠে।",
        changes: ["+ Role: viewer, accountant, approver, admin"],
      },
      {
        short: "Sharing",
        title: "Relationship: sharing আর team",
        body: [
          "Role গুলো sharing নিয়ে সংগ্রাম করে: “Alice এই folder দেখতে পারে কারণ তা তার team-এর সঙ্গে ভাগ করা হয়েছিল”। <b>Relationship-based</b> access (ReBAC) “invoice 1042 folder Q3-তে আছে”, “Q3 team Finance-এর সঙ্গে ভাগ করা”, “Alice Finance-এ আছে”-র মতো তথ্য জমা রাখে, আর শিকল অনুসরণ করে।",
          "এভাবেই Google Docs-ধাঁচের sharing scale-এ কাজ করে।",
        ],
        callout: "Google-এর Zanzibar paper এই model-কে জনপ্রিয় করে; SpiceDB আর OpenFGA হলো open-source সংস্করণ।",
        changes: ["+ Relationship থেকে অনুমিত permission"],
      },
      {
        short: "Policy",
        title: "এক জায়গায় সিদ্ধান্ত নিন",
        body: [
          "কুড়িটি service জুড়ে if-statement হিসেবে ছড়ানো permission check সরে যায়, আর কেউ উত্তর দিতে পারে না “invoice কে অনুমোদন করতে পারে?”। তার বদলে, প্রতিটি service একটি <span class=\"term\">policy service</span>-কে জিজ্ঞেস করে: “Alice কি invoice 1042 সম্পাদনা করতে পারে?”, আর হ্যাঁ অথবা না প্রয়োগ করে।",
          "নিয়ম গুলো এক জায়গায় থাকে, code-এর মতো পরীক্ষা করা হয়, আর প্রতিটি সিদ্ধান্ত log করা যায়।",
        ],
        callout: "Tool: Open Policy Agent (Rego), AWS Cedar, অথবা SpiceDB-এর মতো একটি permissions service। কল গুলো দ্রুত রাখতে সিদ্ধান্ত সংক্ষেপে cache করুন।",
        changes: ["+ কেন্দ্রীয় policy service", "~ API জিজ্ঞেস করে, তারপর প্রয়োগ করে"],
      },
      {
        short: "Master key",
        title: "কেস: সবকিছুর key-ওয়ালা একটি service",
        body: [
          "Reports service admin account দিয়ে database-এ connect করে — সেটআপে সবচেয়ে দ্রুত ছিল। একদিন একটি report filter-এ SQL-injection bug পাওয়া যায়।",
          "যেহেতু service প্রতিটি table পড়তে পারত, attacker invoice নয়, user, password hash আর payment বিবরণও dump করে।",
        ],
        callout: "একটি component-এর permission তার bug গুলোর blast radius সংজ্ঞায়িত করে।",
        changes: ["+ Admin DB credential সহ Reports service", "− Injection bug প্রতিটি table উন্মুক্ত করে"],
      },
      {
        short: "Least privilege",
        title: "Least privilege",
        body: [
          "প্রতিটি service-কে — আর প্রতিটি মানুষকে — শুধু তার কাজের লাগা access দিন। Reports service একটি <b>read-only</b> account পায় যা শুধু invoices view আর কিছুই দেখতে পারে না; প্রতিটি service-এর নিজের credential আর identity থাকে।",
          "একই injection bug এখন সবচেয়ে খারাপ ক্ষেত্রে, service ইতিমধ্যে পড়তে পারত এমন invoice ফাঁস করে — অন্য কিছু চেষ্টা করলেই alarm ওঠে।",
        ],
        callout: "সর্বত্র প্রয়োগ করুন: database grant, cloud IAM role, API scope, আর staff access (সময়-সীমিত, অনুমোদিত, log করা)।",
        changes: ["~ Reports: read-only, শুধু invoices view", "+ প্রতি service-এ আলাদা credential"],
      },
      {
        short: "Deputy",
        title: "কেস: confused deputy",
        body: [
          "Alice $10,000-এর বেশি invoice-এর একটি report চান। API কাজটি reports service-এর হাতে দেয়, যা <em>নিজের</em> identity দিয়ে query করে — আর এটি প্রতিটি tenant-এর invoice পড়তে পারে। Alice-এর report-এ Globex-এরও আছে।",
          "Reports service-কে অন্য কারো পক্ষে তার কর্তৃত্ব ব্যবহার করতে ঠকানো হয়েছে: একটি <span class=\"term\">confused deputy</span>।",
        ],
        callout: "যখনই কোনো service কোনো user-এর জন্য কাজ করে, জিজ্ঞেস করুন: এখানে কার permission প্রযোজ্য — service-এর নাকি user-এর?",
        changes: ["+ Report reports service হিসেবে চলে", "− Alice অন্য tenant-এর invoice দেখে"],
      },
      {
        short: "পক্ষে",
        title: "নিজের মতো নয়, user হিসেবে কাজ করুন",
        body: [
          "User-এর identity এগিয়ে পাঠান: API Alice-এর token এগিয়ে দেয় (অথবা আরও সংকীর্ণ একটাতে বদলে নেয়), আর reports service query-টি <em>Alice হিসেবে</em> চালায় — তার সংস্থা আর তার permission সহ।",
          "Service-এর নিজের শক্তিশালী credential গুলো শুধু এমন জিনিসে ব্যবহৃত হয় যা কোনো user চাননি, যেমন রাতের maintenance।",
        ],
        callout: "OAuth token exchange আর service mesh প্রতিটি hop জুড়ে স্বয়ংক্রিয়ভাবে শেষ user-এর identity বহন করতে পারে।",
        changes: ["~ Alice-এর token Reports-এ পাঠানো হয়েছে", "~ Alice-এর permission দিয়ে query চলে", "− অন্য tenant-এর data"],
      },
      {
        short: "Audit",
        title: "Audit log: কে কী দেখেছে",
        body: [
          "শেষে, সংবেদনশীল data-তে প্রতিটি access রেকর্ড করুন — কে, কী, কখন, কোথা থেকে — এমন append-only <span class=\"term\">audit log</span>-এ যা অডিট করা মানুষ গুলো সম্পাদনা করতে পারে না।",
          "এটি incident-এর পর উত্তর দেয় “এই customer-এর invoice কে দেখেছে?” আর alert চালায়: support agent দশ মিনিটে 5,000টি invoice খুললে তা page পাওয়ার যোগ্য।",
        ],
        callout: "Audit log বেশির ভাগ compliance standard-এর জন্যও লাগে (SOC 2, HIPAA, GDPR request)।",
        changes: ["+ Append-only audit log", "+ অস্বাভাবিক access-এ alert"],
      },
      {
        short: "Recap",
        title: "Recap",
        body: [
          "<ul class=\"takeaways\"><li>প্রতিটি request-এ যাচাই করুন caller <b>এই object</b>-টিতে অ্যাক্সেস করতে পারে।</li><li>User-দের ধরনের জন্য <b>role</b>, sharing-এর জন্য <b>relationship</b> ব্যবহার করুন।</li><li>একটি <b>কেন্দ্রীয় policy</b>-তে সিদ্ধান্ত নিন; প্রতিটি service-এ প্রয়োগ করুন।</li><li>লেখা যায় এমন field allow-list করুন; দ্বিতীয় স্তর হিসেবে <b>row-level security</b> যোগ করুন।</li><li><b>Least privilege</b> দিন; service হিসেবে নয়, <b>user হিসেবে</b> কাজ করুন; একটি <b>audit log</b> রাখুন।</li></ul>",
        ],
        callout: "এরপর: <b>Encryption ও Secret</b> — wire-এ, disk-এ data রক্ষা, আর key গুলো নিজে।",
      },
    ],
  },
  "encryption": {
    goals: [
      "TLS, certificate আর সেগুলো নবায়ন করা",
      "Data center-এর ভেতরে আর rest-এ encryption",
      "Key ঘোরানো",
      "Code থেকে secret দূরে রাখা",
      "Tokenization আর end-to-end encryption",
    ],
    steps: [
      {
        short: "Café Wi-Fi",
        title: "Café Wi-Fi-তে সাধারণ HTTP",
        body: [
          "Alice café থেকে login করেন। Site সাধারণ <code>http://</code> ব্যবহার করে, তাই তার password আর session cookie Wi-Fi router আর তার বাইরের ডজন network দিয়ে পড়া যায় এমন text হিসেবে ভ্রমণ করে।",
          "একই Wi-Fi-তে থাকা Mallory traffic record করে আর সবকিছু পড়ে — এমনকি ফেরার পথে page গুলো বদলে দিতেও পারত।",
        ],
        callout: "পথের যেকোনো মানুষ — Wi-Fi, ISP, একটি আক্রান্ত router — অপরিবর্তিত traffic পড়তে আর বদলাতে পারে।",
      },
      {
        short: "TLS",
        title: "TLS: wire encrypt করুন",
        body: [
          "HTTPS হলে, <span class=\"term\">TLS</span> Alice-এর browser আর site-এর মধ্যের সবকিছু encrypt করে। Handshake-এর সময় server একটি <b>certificate</b> দেখায়, browser বিশ্বাস করে এমন একটি certificate authority দ্বারা signed, প্রমাণ করে এটি আসলেই <code>shop.example</code>।",
          "Mallory তবু প্রতিটি packet copy করে — কিন্তু শুধু random-দেখানো byte দেখে, আর ধরা না পড়ে সেগুলো বদলাতে পারে না।",
        ],
        callout: "Let’s Encrypt দিয়ে certificate free আর স্বয়ংক্রিয়। HSTS যোগ করুন যাতে browser কখনো http://-এ ফিরে না যায়।",
        changes: ["+ Load balancer-এ TLS certificate", "~ Mallory শুধু ciphertext দেখে"],
      },
      {
        short: "মেয়াদ শেষ",
        title: "কেস: ভোর 3টায় certificate শেষ হয়ে গেছে",
        body: [
          "Certificate গুলোর মেয়াদ শেষের তারিখ থাকে। এটি বছরে একবার হাতে নবায়ন করা হতো — এমন কারো দ্বারা যিনি এরপর থেকে চলে গেছেন। 03:00-এ সেটা শেষ হয়, প্রতিটি browser পূর্ণ-পাতা security সতর্কতা দেখায়, আর বেশির ভাগ user চলে যায়।",
          "একটি তারিখের কারণে outage। Fix: ACME দিয়ে স্বয়ংক্রিয় নবায়ন (Let’s Encrypt, অথবা আপনার cloud-এর certificate manager), আর যেকোনো certificate শেষ হওয়ার 30 দিন আগে একটি alert।",
        ],
        callout: "স্বল্পমেয়াদী certificate (90 দিন বা কম) automation বাধ্য করে — আর private key কখনো ফাঁস হলে ক্ষতি সীমিত করে।",
        changes: ["− Certificate 03:00-এ শেষ হয়ে গেছে", "− Browser গুলো site আটকায়", "~ Fix: স্বয়ংক্রিয় নবায়ন + মেয়াদ alert"],
      },
      {
        short: "ভেতরেও",
        title: "Data center-এর ভেতরেও encrypt করুন",
        body: [
          "Load balancer TLS <b>terminate</b> করে — আর ঐতিহ্যগতভাবে সাধারণ traffic এগিয়ে পাঠাত, ভেতরের network বিশ্বাস করে। কিন্তু ভেতরে আক্রান্ত একটি machine তখন সবকিছু পড়তে পারত।",
          "আধুনিক system কোনো network বিশ্বাস করে না ধরে নেয় (<b>zero trust</b>): service গুলো <span class=\"term\">mutual TLS</span>-এর ওপর কথা বলে, যেখানে দুটো পাশই certificate দেখায়, তাই প্রতিটি hop encrypt করা আর প্রতিটি caller চেনা।",
        ],
        callout: "একটি service mesh সব service-এর মধ্যে স্বয়ংক্রিয়ভাবে mTLS যোগ করতে পারে, স্বল্পমেয়াদী certificate গুলো আপনার জন্য ঘুরিয়ে দিয়ে।",
        changes: ["~ LB → app → DB mutual TLS-এর ওপর", "+ প্রতিটি service-এর নিজের certificate"],
      },
      {
        short: "চুরি হওয়া backup",
        title: "চুরি হওয়া backup",
        body: [
          "Wire-এর প্রতিটি byte এখন নিরাপদ। তারপর একটি database backup এমন storage bucket-এ রাখা হয় যা দুর্ঘটনায় public করা হয়েছিল, আর কেউ সেটা copy করে।",
          "Transit-এ encryption এখানে কিছুই করে না: disk-এর data — প্রতিটি customer-এর নাম, ঠিকানা আর order ইতিহাস — পড়া যায়।",
        ],
        callout: "Disk হারিয়ে যায়, snapshot ভাগ করা হয়, bucket ভুল-configured হয়। Rest-এ data-র নিজের রক্ষা লাগে।",
        changes: ["− Public bucket-এ backup", "− Copy করা হয়েছে আর পড়া যায়"],
      },
      {
        short: "Rest-এ",
        title: "Rest-এ encrypt করুন, key অন্যত্র রাখুন",
        body: [
          "Disk, database file আর backup encrypt করুন। Trick হলো key: সেটা data-এর পাশে বসলে, চোর দুটোকেই নেয়। তাই key গুলো একটি আলাদা <span class=\"term\">key management service</span> (KMS)-এ থাকে, যা কখনো তার master key হাতে দেয় না।",
          "<b>Envelope encryption</b>-এ, data একটি data key দিয়ে encrypt করা হয়, আর data key নিজে KMS দ্বারা encrypt করা হয়। প্রতিটি key ব্যবহার log করা হয়, আর access revoke করা যায়।",
        ],
        callout: "Cloud database আর storage checkbox দিয়ে rest-এ encrypt করে। খুব সংবেদনশীল field-এর জন্য, application-এও encrypt করুন।",
        changes: ["+ Data আর backup encrypt করা (AES-256)", "+ KMS-এ রাখা key গুলো", "~ চুরি হওয়া copy পড়া যায় না"],
      },
      {
        short: "Rotation",
        title: "সবকিছু আবার encrypt না করে key ঘোরানো",
        body: [
          "Key গুলো নিয়মিত বদলানো উচিত — আর একটি ফাঁস হতে পারে বলে মনে হলে সঙ্গে সঙ্গে। টেরাবাইট data আবার encrypt করতে দিন লাগত।",
          "Envelope encryption সেটা সস্তা করে: KMS-এ একটি নতুন master key তৈরি করুন আর প্রতিটি ছোট data key সেটা দিয়ে <b>re-wrap</b> করুন। Data নিজে কখনো ছোঁয়া হয় না, আর নতুন write গুলো সরলভাবে তাজা data key পায়।",
        ],
        callout: "বেশির ভাগ KMS প্রতি বছর স্বয়ংক্রিয়ভাবে master key ঘোরায় আর পুরনো data key গুলো unwrap করতে পুরনো সংস্করণ রাখে।",
        changes: ["+ KMS-এ Master key v2", "~ Data key গুলো re-wrap করা হয়েছে (KB, TB নয়)", "~ Data অছোঁয়া"],
      },
      {
        short: "ফাঁস হওয়া key",
        title: "কেস: code-এ একটি secret",
        body: [
          "একজন developer পরীক্ষার জন্য source-এ payment provider-এর API key hard-code করেন, আর repository public। Bot গুলো ক্রমাগত public repository scan করে: key-টি মিনিটে খুঁজে পাওয়া হয় আর ব্যবহার করা হয়।",
          "লাইন মোছা সাহায্য করে না — সেটা git history-তে চিরদিন আছে। একমাত্র fix হলো key-টি <b>revoke</b> করে একটি নতুন জারি করা।",
        ],
        callout: "Code-এর secret গুলো repo, build, log আর laptop-এ গিয়ে পড়ে। Git ছুঁয়েছে এমন যেকোনো secret-কে আক্রান্ত ভাবুন।",
        changes: ["+ Public repo-তে commit করা API key", "− মিনিটে একটি scanner bot খুঁজে পেয়েছে"],
      },
      {
        short: "Vault",
        title: "একটি secrets manager",
        body: [
          "Secret গুলো পুরোপুরি code থেকে দূরে রাখুন। App startup-এ একটি <span class=\"term\">secrets manager</span> (HashiCorp Vault, AWS Secrets Manager) থেকে সেগুলো আনে, শুধু তার লাগা secret গুলো পেতে নিজের identity প্রমাণ করে।",
          "Secret গুলো নিয়মিত ঘোরানো হয় — অথবা চাহিদামতো স্বল্পমেয়াদী জারি করা হয় — আর CI-তে scanner গুলো key মনে হয় এমন যেকোনো commit আটকায়।",
        ],
        callout: "কখনো secret log করবেন না, আর সেগুলোকে error message আর environment dump থেকে দূরে রাখুন।",
        changes: ["+ Secrets manager", "~ App startup-এ secret আনে", "+ স্বয়ংক্রিয় rotation · CI-তে secret scanning"],
      },
      {
        short: "Tokenize",
        title: "কেস: card number — tokenize করুন",
        body: [
          "Card number সবচেয়ে মূল্যবান data যা আপনি ধরে রাখতে পারেন, আর সেগুলো জমা রাখে বা এমনকি দেখে এমন প্রতিটি system-কে কঠোর নিয়ম মানতে হবে (PCI DSS)। সেগুলো encrypt করলেও আপনি সেগুলো ধরে রাখছেন।",
          "ভালো: সেগুলো ধরবেন না। Checkout card-টি একটি payment provider-কে পাঠায়, যা সেটা জমা রাখে আর <code>tok_4f2c</code>-এর মতো একটি <span class=\"term\">token</span> ফেরত দেয়। আপনার database, log আর analytics শুধু token-ই দেখে — চোরের কাছে অমূল্য।",
        ],
        callout: "সবচেয়ে নিরাপদ সংবেদনশীল data হলো যা আপনি কখনো জমা রাখেন না। রক্ষা কীভাবে করবেন ঠিক করার আগে জিজ্ঞেস করুন আপনার সত্যিই তা লাগে কি না।",
        changes: ["+ Payment provider আসল card number ধরে রাখে", "~ Database শুধু token জমা রাখে", "− আপনার system গুলোতে card number"],
      },
      {
        short: "End-to-end",
        title: "End-to-end: server-ও পড়তে পারে না",
        body: [
          "Private message-এর জন্য আপনি আরও এগিয়ে যেতে পারেন। <span class=\"term\">End-to-end encryption</span> হলে, Alice-এর phone Bob-এর public key দিয়ে প্রতিটি message encrypt করে; শুধু Bob-এর phone-ই তা decrypt করার private key ধরে রাখে।",
          "Chat server ciphertext জমা রাখে আর এগিয়ে দেয়। Server-এ breach — অথবা message হাতে দেওয়ার request — কিছুই পড়া যায় এমন প্রকাশ করে না।",
          "<small>এক লাইনে ধারণাটি। আসল protocol গুলো key pair গুলো ব্যবহার করে প্রতিটি message-এর জন্য একটি তাজা secret key-তে একমত হয়, যাতে পরে চুরি হওয়া key পুরনো কথোপকথন খুলতে না পারে (<b>forward secrecy</b>)।</small>",
        ],
        callout: "বিনিময়: server পড়া যায় এমন message খুঁজতে, filter করতে বা backup করতে পারে না, আর device হারালে ইতিহাস হারাতে পারে। Signal আর WhatsApp Signal protocol ব্যবহার করে।",
        changes: ["+ Device-এ encrypt করা message", "~ Server শুধু ciphertext relay করে"],
      },
      {
        short: "Recap",
        title: "Recap",
        body: [
          "<ul class=\"takeaways\"><li>বাইরে সর্বত্র <b>TLS</b>; ভেতরে service-এর মধ্যে <b>mTLS</b>।</li><li><b>Rest-এ</b> encrypt করুন, KMS-এ আলাদা রাখা key দিয়ে।</li><li><b>Certificate নবায়ন</b> স্বয়ংক্রিয় করুন; <b>re-wrap</b> করে key ঘোরান data key গুলো।</li><li>Secret গুলো একটি <b>secrets manager</b>-এ রাখুন, ঘোরান, ফাঁসের জন্য scan করুন।</li><li>যা মোটেও ধরতে চান না, যেমন card number, <b>tokenize</b> করুন।</li><li>Server-ও data পড়া উচিত না হলে <b>end-to-end</b> encryption।</li></ul>",
        ],
        callout: "Security শেষ। পরের module: <b>Shipping</b> — বদল পরীক্ষা করা আর নিরাপদে production-এ নিয়ে যাওয়া।",
      },
    ],
  },
  "testing": {
    goals: [
      "Unit test আর test double",
      "Integration আর contract test",
      "End-to-end test আর test pyramid",
      "Flaky test, আর load ও failure-র জন্য পরীক্ষা",
    ],
    steps: [
      {
        short: "নিরাপদ তো?",
        title: "এই বদলটি নিরাপদ তো?",
        body: [
          "Checkout service discount code প্রয়োগ করে। এটি orders database পড়ে আর লেখে, বাইরের payment provider দিয়ে card charge করে, আর Inventory team-এর service-কে জিজ্ঞেস করে আইটেম stock-এ আছে কি না।",
          "একজন developer discount কীভাবে round করা হয় তা সবে বদলেছেন। ছাড়ার আগে, team হাতে যাচাই করে: একটি test server-এ কয়েকটি কেনাকাটায় click করে, আর সব ঠিক লাগে।",
        ],
        callout: "প্রতিটি বদল একটি প্রশ্ন বহন করে: এটি আর কী ভাঙল? Test গুলো হলো আপনি কীভাবে দ্রুত, প্রতিবার উত্তর দেন, কেউ কী যাচাই করতে হবে মনে রাখার ওপর নির্ভর না করে।",
      },
      {
        short: "হাতে করে",
        title: "ঘুরে click করা জিনিস মিস করে",
        body: [
          "10% code সহ €9.99-এর তিন আইটেমের একটি basket কেউ চেষ্টা করেনি। নতুন rounding €26.97-এর বদলে €26.98 charge করে — support টের পাওয়ার আগে হাজার হাজার order-এ এক সেন্ট বেশি।",
          "Manual যাচাই ধীর, তাই সেগুলো কদাচিৎ ঘটে, আর সেগুলো শুধু কভার করে যেটা কারো চেষ্টা করার কথা মনে হয়েছিল। Bug-টি user গুলো খুঁজে পেয়েছিল।",
        ],
        callout: "Bug যত পরে পাওয়া যায়, তার দাম তত বেশি: test-এ সেকেন্ড, review-তে ঘণ্টা, production-এ দিন — প্লাস refund আর বিশ্বাস।",
        changes: ["− Rounding bug ছেড়ে দেওয়া হয়েছে", "− Team নয়, customer গুলো খুঁজে পেয়েছে"],
      },
      {
        short: "Unit test",
        title: "Unit test: একটি অংশ, আলাদাভাবে",
        body: [
          "একটি <span class=\"term\">unit test</span> জানা input দিয়ে একটি function ডাকে আর output যাচাই করে — এখানে, দেওয়া basket আর code-এর মোট। এটি millisecond-এ চলে, কোনো database নেই আর কোনো network নেই।",
          "যেহেতু সেগুলো এত সস্তা, আপনি হাজার হাজার লেখেন, আর সেগুলো প্রতিটি বদলে চলে। Rounding কেসটি একটি লাইন হয়ে ওঠে যা কেউ আবার ভাঙলেই ব্যর্থ হয়।",
        ],
        callout: "Bug ঠিক করার আগে তার জন্য test লিখুন: সেটাকে ব্যর্থ হতে দেখুন, code ঠিক করুন, সেটাকে পাস হতে দেখুন। ওই bug কখনো নীরবে ফিরে আসতে পারে না।",
        changes: ["+ Unit test গুলো সরাসরি Checkout ডাকে", "− আসল database, provider আর Inventory"],
      },
      {
        short: "Test double",
        title: "Test double বাকিদের জায়গায় দাঁড়ায়",
        body: [
          "Checkout তার dependency গুলো ছাড়া চলতে পারে না, তাই test গুলো সেগুলোকে <span class=\"term\">test double</span> দিয়ে বদলে দেয়: memory-তে থাকে এমন একটি <b>fake</b> database, সবসময় “approved” উত্তর দেয় এমন একটি <b>stub</b> provider, কার্ড ঠিক একবার charge হয়েছিল কি না রেকর্ড করে এমন একটি <b>mock</b>।",
          "খাঁজ: একটি double শুধু জানে আপনি তাকে যা বলেছেন। আসল provider একটি field বদলে দিলে, প্রতিটি unit test এখনো পাস করে।",
        ],
        callout: "Double গুলো test গুলোকে দ্রুত আর পুনরাবৃত্তিযোগ্য করে, আর সেগুলো নীরবে বাস্তবতা থেকে সরে যেতে পারে। আসল জিনিসের বিরুদ্ধেও কিছুর পরীক্ষা করতে হবে।",
        changes: ["+ Fake database, stub provider, stub Inventory"],
      },
      {
        short: "Integration",
        title: "Integration test: আসল প্রতিবেশী",
        body: [
          "একটি <span class=\"term\">integration test</span> Checkout-কে একটি আসল database-এর বিরুদ্ধে চালায় — test run-এর জন্য একটি container-এ তাজা শুরু করা — আর table গুলোতে আসলে কী গিয়ে পড়ে যাচাই করে। SQL typo, ভাঙা migration আর mismatched type এখানে হাজির হয়, production-এ নয়।",
          "Payment provider stub-ই থাকে (আপনি আসল card charge করতে পারেন না), কিন্তু আপনি আলাদা, ছোট suite-এ তার sandbox ডাকতে পারেন।",
        ],
        callout: "Container গুলো এটা সস্তা করেছে: একটি ফেলে দেওয়া যায় এমন PostgreSQL বা Kafka সেকেন্ডে শুরু হয়, তাই integration test গুলোও প্রতিটি বদলে চলতে পারে।",
        changes: ["~ Fake database → container-এ আসল database", "~ Test গুলো millisecond নয়, সেকেন্ড নেয়"],
      },
      {
        short: "Contract",
        title: "Contract test: team গুলোর মধ্যে",
        body: [
          "Checkout Inventory-র ওপর নির্ভর করে, যা অন্য team দখল করে আর নিজের সময়সূচিতে deploy করে। তারা <code>in_stock</code>-কে <code>available</code>-এ বদলে দিলে, Checkout-এর stub কখনো টের পায় না।",
          "একটি <span class=\"term\">contract test</span> লিখে রাখে Checkout কী আশা করে — এই request, এই field গুলোসহ একটি response — আর Inventory-র নিজের pipeline প্রতিটি বদল তার বিরুদ্ধে যাচাই করে। একটি ভাঙা বদল <em>তাদের</em> build-এ ব্যর্থ হয়, ছাড়ার আগে।",
        ],
        callout: "Pact-এর মতো tool এই consumer প্রত্যাশা গুলো রেকর্ড করে। Contract গুলো service গুলোর মধ্যে লাগা বেশির ভাগ ধীর end-to-end test বদলে দেয়।",
        changes: ["+ Checkout-এর প্রত্যাশা একটি contract হিসেবে রেকর্ড করা হয়েছে", "+ Inventory প্রতিটি বদলে তা যাচাই করে"],
      },
      {
        short: "End-to-end",
        title: "End-to-end test: পুরো যাত্রা",
        body: [
          "একটি <span class=\"term\">end-to-end test</span> আসল system-কে চালায় যেভাবে একজন user চালাবেন: browser-এ দোকান খুলুন, তিনটি আইটেম যোগ করুন, একটি code দিন, sandbox card দিয়ে pay করুন, নিশ্চিতকরণ দেখুন।",
          "এটি একমাত্র test যা প্রমাণ করে সবকিছু একসঙ্গে কাজ করে — আর সবচেয়ে ধীর, সবচেয়ে ভঙ্গুরটি। টাকা বানায় এমন যাত্রা গুলোর জন্য ডজনখানেকই যথেষ্ট।",
        ],
        callout: "একটি end-to-end test বলে কিছু ভাঙেছে, কী তা নয়। যখন একটি ব্যর্থ হয়, তার নিচের সস্তা test গুলো কারণের দিকে নির্দেশ করা উচিত।",
        changes: ["+ একটি browser test পুরো system চালায়", "~ প্রতি run-এ মিনিট"],
      },
      {
        short: "Pyramid",
        title: "Test pyramid",
        body: [
          "একসঙ্গে রাখলে, suite গুলো একটি <span class=\"term\">test pyramid</span> গঠন করে: নিচে হাজার হাজার unit test, মাঝে শত শত integration আর contract test, ওপরে মুষ্টিমেয় end-to-end test।",
          "নিচের স্তরগুলো দ্রুত, নির্ভুল আর প্রতিটি বদলে চালাতে সস্তা; ওপরের গুলো ধীর কিন্তু user যা করে তার কাছাকাছি। প্রতিটি যাচাই যত নিচে যেতে পারে সেখানে ঠেলুন।",
        ],
        callout: "একটি উল্টো pyramid — বেশির ভাগ end-to-end test — একটি সাধারণ ফাঁদ: প্রতি run-এ এক ঘণ্টা, ঘন ঘন random ব্যর্থতা, আর লাল build গুলো বিশ্বাস করা থামিয়ে দেওয়া একটি team।",
      },
      {
        short: "Flaky",
        title: "কেস: flaky test",
        body: [
          "একটি end-to-end test প্রতি কুড়িটি run-এর প্রায় একটিতে ব্যর্থ হয়। এটি নিশ্চিতকরণ email-এর জন্য নির্দিষ্ট দুই সেকেন্ড অপেক্ষা করে, আর মাঝে মাঝে email তিন সেকেন্ড নেয়। মানুষ “re-run” চাপতে শেখে — আর যখন আসল bug ওই test-কে লাল করে, তারা সেটাও আবার চালায়।",
          "একটি <span class=\"term\">flaky test</span> কোনো test না থাকার চেয়ে খারাপ: এটি team-কে ব্যর্থতা উপেক্ষা করতে প্রশিক্ষণ দেয়।",
        ],
        callout: "কারণ ঠিক করুন: নির্দিষ্ট সময়ের বদলে শর্তের অপেক্ষা করুন, ঘড়ি নিয়ন্ত্রণ করুন, প্রতিটি test-কে তার নিজের data দিন, কখনো test ক্রমের ওপর নির্ভর করবেন না। Flaky test গুলো ট্র্যাক করুন আর ঠিক করুন অথবা মুছে ফেলুন — স্বয়ংক্রিয় retry-এর পেছনে লুকাবেন না।",
        changes: ["− কোনো কারণ ছাড়া প্রতি 20টি run-এর 1টিতে ব্যর্থ হয়", "− আসল ব্যর্থতা গুলো আবার চালিয়ে উপেক্ষা করা হয়"],
      },
      {
        short: "Load ও failure",
        title: "Load-এর জন্য আর failure-এর জন্য পরীক্ষা",
        body: [
          "সঠিক যথেষ্ট নয়। একটি <b>load test</b> system-এর একটি copy-তে production-এর মতো traffic পাঠায় আর সেই বিন্দু খুঁজে পায় যেখানে latency ওপরে ঘুরতে শুরু করে (দেখুন <em>Latency ও Throughput</em>) আপনার user দের আগে।",
          "<b>Failure test</b> গুলো ইচ্ছে করে জিনিস ভাঙে — একটি database replica থামান, payment provider ধীর করুন — আর যাচাই করে timeout, retry আর failover design অনুযায়ী আচরণ করে (দেখুন <em>Timeout ও Retry</em>)।",
        ],
        callout: "শেষ স্তরটি production-এই চলে: প্রথমে কয়েকজন user-কে ছাড়ুন আর সংখ্যা গুলো দেখুন। এটাই পরের lesson-এর canary।",
        changes: ["+ Load test: staging-এ স্বাভাবিক traffic-এর 5 গুণ", "+ Failure test: payment provider 5 সেকেন্ডে ধীর করা হয়েছে"],
      },
      {
        short: "Recap",
        title: "Recap",
        body: [
          "<ul class=\"takeaways\"><li><b>Unit test</b> গুলো বাকিদের জন্য double সহ একটি অংশ যাচাই করে — প্রতিটি বদলে হাজার হাজার চালানোর মতো দ্রুত।</li><li><b>Integration test</b> গুলো আসল প্রতিবেশী ব্যবহার করে (container-এ একটি database) যা double পারে না তা ধরতে।</li><li><b>Contract test</b> গুলো provider-এর নিজের build-এ, team গুলোর মধ্যে ভাঙা API বদল ধরে।</li><li>কয়েকটি <b>end-to-end test</b> গুরুত্বপূর্ণ যাত্রা গুলো কভার করে: pyramid-টি ঠিকভাবে সোজা রাখুন।</li><li><b>Flaky</b> test গুলো ঠিক করুন, আর শুধু সঠিকতা নয়, <b>load</b> আর <b>failure</b>-এর জন্যও পরীক্ষা করুন।</li></ul>",
        ],
        callout: "এরপর: <b>CI/CD ও Deployment</b> — প্রতিটি বদলে এসব চালানো, আর নিরাপদে production-এ নিয়ে যাওয়া।",
      },
    ],
  },
  "cicd": {
    goals: [
      "প্রতিটি push-এ continuous integration",
      "একবার বানান, একটি artifact প্রচার করুন",
      "Blue-green আর canary release",
      "পুরনো সংস্করণ ভাঙে না এমন migration",
      "Feature flag আর delivery মাপা",
    ],
    steps: [
      {
        short: "হাতে করে",
        title: "হাতে করে ছাড়া",
        body: [
          "সপ্তাহে একবার, শুক্রবার সন্ধ্যায়, একজন developer তাদের laptop-এ app বানান, SSH দিয়ে production server-এ copy করেন আর আবার শুরু করেন। কিছু ভাঙলে সবাই দেরি করে থাকে।",
          "সবার বদলের এক সপ্তাহ একসঙ্গে বেরিয়ে যায় — তাই কিছু ভাঙলে, কেউ নিশ্চিত নয় কোন বদল সেটা করেছে।",
        ],
        callout: "বড়, বিরল release নিরাপদ মনে হয় আর উল্টোটা: একসঙ্গে যত বেশি বদলায়, পরীক্ষা করা, কারণ খুঁজে পাওয়া আর undo করা তত কঠিন।",
      },
      {
        short: "শুক্রবার",
        title: "“আমার machine-এ কাজ করে”",
        body: [
          "এই শুক্রবার laptop-এ server-এর চেয়ে নতুন library ছিল, আর app শুরু হয় না। Developer ঊনত্রিশটি বদলের কোনটি undo করবেন বের করার সময়, site down থাকে।",
          "আগে ঠিক কী চলছিল তার কোনো রেকর্ড নেই, তাই ফিরে যাওয়াও অনুমান। চার ঘণ্টা পর, সেটা আবার চালু হয়।",
        ],
        callout: "কারো machine-এর ওপর নির্ভরশীল build, আর কেউ ঠিকমতো পুনরাবৃত্তি করতে পারে না এমন deploy, প্রতিটি release-কে পরীক্ষায় বদলে দেয়।",
        changes: ["− নতুন build শুরু হতে ব্যর্থ হয়", "− কেউ অনুমান করার সময় site down"],
      },
      {
        short: "CI",
        title: "Continuous integration",
        body: [
          "এখন ভাগ করা repository-তে প্রতিটি push একটি পরিষ্কার machine-এ একটি <span class=\"term\">pipeline</span> শুরু করে: code বানান, test গুলো চালান (দেখুন <em>Testing</em>)। কিছুই কারো laptop-এর ওপর নির্ভর করে না।",
          "Team দিনে কয়েকবার <code>main</code>-এ ছোট বদল merge করে। লাল pipeline মানে “থামুন আর প্রথমে এটা ঠিক করুন”, তাই <code>main</code> সবসময় বানায় আর পাস করে। ওই অভ্যাসই <span class=\"term\">continuous integration</span>।",
        ],
        callout: "Pipeline দ্রুত রাখুন — এক ঘণ্টা নয়, দশ মিনিট। ধীর pipeline মানুষকে আবার বদল batch করতে বাধ্য করে।",
        changes: ["+ ভাগ করা repository, main-এ ছোট বদল", "+ প্রতিটি push: পরিষ্কার machine-এ build + test"],
      },
      {
        short: "একটি artifact",
        title: "একবার বানান, একই artifact প্রচার করুন",
        body: [
          "শেষ ধাপটি ফলাফলকে একটি <b>immutable artifact</b>-এ প্যাকেজ করে — সাধারণত একটি container image — যে commit থেকে এসেছে তার ট্যাগ সহ, <code>checkout:3f9c2a1</code>, আর একটি registry-তে জমা রাখে।",
          "ঠিক ওই image-টাই পরীক্ষা করা হয়, staging-এ deploy করা হয়, তারপর production-এ। Environment গুলোর মধ্যে শুধু configuration (address, secret) আলাদা হয়। যা পরীক্ষা করেছেন তাই ছাড়েন।",
        ],
        callout: "কখনো production-এর জন্য আবার বানাবেন না: একটি পুনর্নির্মাণ আলাদা dependency টানতে পারে আর আপনি পরীক্ষা করা প্রোগ্রাম থেকে আলাদা প্রোগ্রাম তৈরি করতে পারে।",
        changes: ["+ Package ধাপ: প্রতি commit-এ একটি image", "+ Artifact registry"],
      },
      {
        short: "CD",
        title: "Continuous delivery",
        body: [
          "পাস করা প্রতিটি image স্বয়ংক্রিয়ভাবে <b>staging</b>-এ deploy করা হয় — production-এর একটি ছোট copy — যেখানে smoke test গুলো প্রধান যাত্রা গুলো যাচাই করে। সেখান থেকে যেকোনো সময় production-এ যেতে পারে।",
          "<span class=\"term\">Continuous delivery</span> হলে, production একটি button চাপা দূরে। Continuous <em>deployment</em> হলে, কোনো button নেই: প্রতিটি সবুজ বদল নিজে নিজে বেরিয়ে যায়।",
        ],
        callout: "প্রতিদিন deploy করলে প্রতিটি deploy ছোট হয়: কয়েকটি বদল, পর্যালোচনা সহজ, দোষারোপ সহজ, undo সহজ।",
        changes: ["+ Staging-এ স্বয়ংক্রিয় deploy + smoke test", "+ এক-click (বা স্বয়ংক্রিয়) production deploy"],
      },
      {
        short: "Blue-green",
        title: "Blue-green: বদলান, বদলে ফেলবেন না",
        body: [
          "একটি নতুন সংস্করণ downtime ছাড়া user গুলোর কাছে কীভাবে পৌঁছায়? <span class=\"term\">Blue-green</span> deploy-এ দুটো একই production দল থাকে। Blue v41-এ সবাইকে পরিবেশন করে যখন v42 green-এ শুরু হয় আর warm হয়।",
          "তারপর load balancer একবারে সব traffic green-এ বদলে দেয়। কিছু ভুল দেখালে, blue-তে ফিরে যেতে সেকেন্ড লাগে — সেটা এখনো চলছে, অছোঁয়া।",
        ],
        callout: "দাম একটি release-এর সময় দ্বিগুণ ক্ষমতা। Rolling deploy (দেখুন <em>Load Balancing</em>) সস্তা কিন্তু undo করতে ধীর।",
        changes: ["+ দুটো production দল: blue (v41) আর green (v42)", "~ Load balancer সব traffic green-এ বদলে দেয়"],
      },
      {
        short: "Canary",
        title: "Canary: প্রথমে কয়েকজন user-এ চেষ্টা করুন",
        body: [
          "একটি <span class=\"term\">canary</span> release আসল traffic-এর একটি ছোট টুকরো — এখানে 5% — নতুন সংস্করণে পাঠায়, আর পুরনো সংস্করণের সঙ্গে তার error rate আর latency তুলনা করে (দেখুন <em>Observability</em>)।",
          "v42 খারাপ হলে, pipeline স্বয়ংক্রিয়ভাবে সেটা rollback করে আর শুধু কয়েকজন user কখনো সেটা দেখেছিল। টিকে গেলে, টুকরো বাড়ে: 25%, 50%, সবাই।",
        ],
        callout: "Canary হলো production-এ পরীক্ষা — একমাত্র environment যেখানে আসল user, আসল data আর আসল traffic pattern আছে।",
        changes: ["~ traffic-এর 5% → v42", "+ v41-এর বিরুদ্ধে স্বয়ংক্রিয় তুলনা", "~ 25% → 100%-এ বাড়ান, অথবা rollback করুন"],
      },
      {
        short: "Migration",
        title: "কেস: পুরনো সংস্করণ ভাঙে এমন migration",
        body: [
          "v42 একটি column বদলে দেয়: <code>name</code> হয়ে যায় <code>full_name</code>। Migration চলে, আর v42 খুশি — কিন্তু rollout-এর সময় বেশির ভাগ server এখনো v41-এ, যা <code>name</code> চায় আর error পায়।",
          "এটি <span class=\"term\">expand and contract</span> দিয়ে ঠিক করুন: <code>full_name</code> যোগ করুন আর দুটোই লিখুন; পুরনো row গুলো backfill করুন; read গুলো <code>full_name</code>-এ বদলান; শুধু যখন কোনো চলমান সংস্করণ <code>name</code> ব্যবহার করে না, সেটা ফেলুন। প্রতিটি ধাপ দুটো সংস্করণের সঙ্গেই কাজ করে।",
        ],
        callout: "যেকোনো deploy-এর সময়, পুরনো আর নতুন code একই database-এর বিরুদ্ধে পাশাপাশি চলে। প্রতিটি schema বদলকে দুটোর সঙ্গেই কাজ করতে হবে।",
        changes: ["− একটি ধাপে column বদলে দেওয়া", "− rollout-এর মাঝে v41 server গুলো ব্যর্থ হয়", "+ Expand → migrate → contract, কয়েকটি deploy জুড়ে"],
      },
      {
        short: "Flag",
        title: "Feature flag: deploy আর release আলাদা",
        body: [
          "নতুন checkout page launch-এর সপ্তাহ আগে merge আর deploy করা হয় — বন্ধ করা। একটি <span class=\"term\">feature flag</span> প্রতি request-এ ঠিক করে, কে সেটা দেখবে: প্রথমে team, তারপর user-দের 1%, তারপর সবাই।",
          "সেটা বন্ধ করা একটি setting, deploy নয়, তাই সমস্যা সেকেন্ডে ঠিক হয়। Deploy করা (server গুলোতে code সরানো) আর release করা (user দের দেখানো) আলাদা সিদ্ধান্ত হয়ে ওঠে।",
        ],
        callout: "Flag গুলোও ঋণ: তার feature পুরো বেরিয়ে গেলে প্রতিটি সরান, নইলে code এমন branch-এ ভরে যায় যা মুছতে কেউ সাহস করে না।",
        changes: ["+ Flag service", "~ নতুন checkout: staff + user-দের 1%-এর জন্য চালু"],
      },
      {
        short: "মাপুন",
        title: "Delivery নিজেই মাপুন",
        body: [
          "চারটি সংখ্যা, <span class=\"term\">DORA metric</span> নামে পরিচিত, বর্ণনা করে একটি team কত ভালো ছাড়ে: কতবার deploy করে, commit থেকে production পর্যন্ত একটি বদলের কতক্ষণ লাগে, কয়টি deploy সমস্যা ঘটায়, আর একটি ঘটালে service কত দ্রুত ফিরে আসে।",
          "হাজার হাজার team জুড়ে গবেষণা একই জিনিস খুঁজে পেয়েছে যা এই lesson দেখায়: সবচেয়ে ঘন ঘন ছাড়া team গুলো production সবচেয়ে কমও ভাঙে, কারণ প্রতিটি বদল ছোট আর প্রতিটি undo দ্রুত।",
        ],
        callout: "এখানে গতি আর নিরাপত্তা বিনিময় নয়। ছোট, ঘন ঘন, ফেরত-আনা যায় এমন বদল দুটোই উন্নত করে।",
      },
      {
        short: "Recap",
        title: "Recap",
        body: [
          "<ul class=\"takeaways\"><li><b>CI</b>: ছোট বদল প্রায়ই merge করা হয়; প্রতিটি push পরিষ্কার machine-এ বানানো আর পরীক্ষা করা হয়।</li><li><b>একবার বানান</b>: প্রতি commit-এ একটি immutable artifact, প্রতিটি environment-এ অপরিবর্তিত প্রচার করা হয়।</li><li><b>CD</b>: প্রতিটি সবুজ বদল যেকোনো সময় production-এ পৌঁছাতে পারে — একটি click দিয়ে অথবা স্বয়ংক্রিয়ভাবে।</li><li>সাবধানে ছাড়ুন: দ্রুত ফিরে যেতে <b>blue-green</b>, ক্ষতি সীমিত করতে <b>canary</b>, deploy থেকে release আলাদা করতে <b>flag</b>।</li><li>Schema বদল গুলো একসঙ্গে <b>পুরনো আর নতুন code</b>-এর সঙ্গে কাজ করতে হবে: expand করুন, তারপর contract করুন।</li></ul>",
        ],
        callout: "Shipping শেষ। পরের module: <b>Whole Systems</b> — high-level আর low-level design কীভাবে একসঙ্গে খাপ খায় তা দিয়ে শুরু।",
      },
    ],
  },
  "hld-lld": {
    goals: [
      "High-level design কী ঠিক করে",
      "Low-level design কী ঠিক করে",
      "Contract: দুটো যেখানে মেলে",
      "একটি design session কীভাবে দুটোর মধ্যে ঘোরে",
    ],
    steps: [
      {
        short: "দুটো স্তর",
        title: "একটি system, দুটো zoom level",
        body: [
          "একটি food-delivery app। দূর থেকে সেটা মুষ্টিমেয় service — Orders, Couriers, Payments — প্রতিটি তার নিজের data সহ, একটি API gateway আর event-এর একটি stream দিয়ে কথা বলে।",
          "কাছে গেলে, ওই box গুলোর প্রতিটি নিজের program, class, table আর নিয়ম সহ। System design দুটো দূরত্বেই কাজ করে, আর তাদের নাম আছে: <span class=\"term\">high-level design</span> (HLD) আর <span class=\"term\">low-level design</span> (LLD)।",
        ],
        callout: "কোনোটাই “বেশি আসল” নয়। সেগুলো আলাদা প্রশ্নের উত্তর দেয়, আলাদা পাঠকের জন্য, আর আলাদা গতিতে বদলায়।",
      },
      {
        short: "Map",
        title: "High-level design: map-টি",
        body: [
          "HLD ঠিক করে <b>অংশ গুলো কী আর সেগুলো কীভাবে যুক্ত</b>: কোন service গুলো আছে আর প্রতিটি কী দখল করে, সেগুলো কীভাবে কথা বলে (একটি কল, অথবা একটি event), প্রতিটি ধরনের data কোথায় থাকে, আর traffic বাড়লে অথবা কোনো অংশ ব্যর্থ হলে কী ঘটে।",
          "এটাই এখন পর্যন্ত প্রতিটি lesson-এর স্তর। এর আউটপুট এমন একটি diagram, পাশে যুক্তি লেখা।",
        ],
        callout: "একটি ভালো HLD একটি পাতায় ধরে। কোনো box ব্যাখ্যা করতে একটি অনুচ্ছেদ লাগলে, ওই অনুচ্ছেদটি ওই box-এর LLD-র অন্তর্গত।",
        changes: ["+ পুরো system-ই design-এর একক"],
      },
      {
        short: "Trade-off",
        title: "HLD সিদ্ধান্ত গুলো trade-off",
        body: [
          "একটি order দেওয়া courier খোঁজার অপেক্ষা করা উচিত নয়, তাই Orders একটি event <b>publish করে</b> আর Couriers যখন পারে সেটা তোলে (দেখুন <em>Pub/Sub ও Event</em>)।",
          "Payments-এর transaction লাগে, তাই এটি একটি relational database পায়। Couriers প্রতি কয়েক সেকেন্ডে তাদের অবস্থান পাঠায় — প্রতি সেকেন্ডে দশ হাজার write, প্রতিটি শেষটাকে overwrite করে — তাই ওই store একটি দ্রুত key–value। প্রতিটি পছন্দ সংখ্যা থেকে আর data-র যা লাগে তা থেকে আসে।",
        ],
        callout: "একটি HLD diagram-এর প্রতিটি তীর আর প্রতিটি store একটি বিকল্পসহ একটি সিদ্ধান্ত। আপনি কী ছেড়ে দিলেন বলতে প্রস্তুত থাকুন।",
        changes: ["~ Orders → Couriers: একটি কল নয়, একটি event", "~ Payments: SQL · location: key–value"],
      },
      {
        short: "Zoom in করুন",
        title: "Low-level design: একটি box-এর ভেতরে",
        body: [
          "এবার Orders box-টি খুলুন। LLD ঠিক করে <b>একটি component কীভাবে বানানো হয়</b>: যে module বা class গুলো দিয়ে তৈরি, তাদের মধ্যের interface, তার table আর index, তার algorithm আর error handling।",
          "এখানে একটি controller HTTP request নেয়, একটি order service নিয়ম গুলো ধরে রাখে, একটি repository database-এর সঙ্গে কথা বলে, আর একটি client Payments-এ কল গুলো মোড়ায়।",
        ],
        callout: "Database আর অন্য service গুলোকে ছোট interface-এর পেছনে (হলুদ অংশ গুলো) রাখাই core logic-কে পরীক্ষা করা সহজ করে — দেখুন <em>Testing</em>।",
        changes: ["− system-এর বাকি অংশ", "+ Orders-এর ভেতরে: controller, service, repository, payment client"],
      },
      {
        short: "LLD সিদ্ধান্ত",
        title: "LLD সিদ্ধান্ত: state, schema, edge case",
        body: [
          "একটি order state গুলোর মধ্য দিয়ে চলে, আর LLD পিন করে কোন চলন গুলো অনুমোদিত: এটি <code>placed</code> অথবা <code>paid</code> অবস্থায় cancel করা যায়, কিন্তু kitchen শুরু করার পর নয়।",
          "এটি table-ও ঠিক করে (column, type, “my orders”-এর জন্য <code>(user_id, created_at)</code>-এর ওপর একটি index) আর অস্বস্তিকর কেস গুলো: payment কল timeout হলে কী হবে, অথবা একই order দুবার এলে কী হবে?",
        ],
        callout: "বেশির ভাগ production bug এই স্তরে থাকে: কারো অনুমোদন না করা state বদল, হারিয়ে যাওয়া index, দুবার charge করা retry।",
        changes: ["+ Order state machine", "+ Table আর index design", "+ POST /orders-এ Idempotency key"],
      },
      {
        short: "Contract",
        title: "যেখানে দুটো মেলে: contract",
        body: [
          "দুটো স্তর প্রতিটি box-এর কিনারায় মেলে। HLD ঠিক করে একটি component কী <b>প্রতিশ্রুতি</b> দেয় — তার API আর যে event গুলো publish করে। LLD ঠিক করে <b>কীভাবে</b> তা ওই প্রতিশ্রুতি রাখে।",
          "ওই ভাগই team গুলোকে স্বাধীনভাবে কাজ করতে দেয়: Orders তার box-এর ভেতরে সবকিছু আবার লিখতে পারে, যতক্ষণ না <code>POST /orders</code> আর <code>OrderPlaced</code> একই মানে রাখে।",
        ],
        callout: "Contract বদলানো একটি HLD বদল: অন্য team গুলোকে একমত হতে হবে, আর কিছুক্ষণ পুরনো আর নতুন সংস্করণ পাশাপাশি কাজ করতে হবে (versioning সম্পর্কে দেখুন <em>REST, RPC ও GraphQL</em>)।",
        changes: ["+ Service-এর কিনারায় contract-টি"],
      },
      {
        short: "Top-down",
        title: "কেস: ভুল স্তরে design করা",
        body: [
          "Interview-তে এই app design করতে বললে, একজন প্রার্থী class diagram-এ কুড়ি মিনিট খরচ করেন আর কখনো উল্লেখ করেন না যে courier location প্রতি সেকেন্ডে 40,000 বার আসে। আরেকজন নিখুঁত box আঁকেন, কিন্তু বলতে পারেন না কীভাবে একটি order দুবার charge হওয়া এড়ায়।",
          "<b>Top-down</b> কাজ করুন: requirement, মোটামুটি সংখ্যা, HLD — তারপর কঠিন সমস্যা গুলো যেখানে আছে সেই এক বা দুটো জায়গায় dive করুন, আর <em>সেগুলো</em> LLD স্তরে করুন।",
        ],
        callout: "একটি design session সাধারণত চলে: requirement → অনুমান → API → data model → HLD → deep dive → failure কেস। পরের walkthrough গুলো ঠিক এই ক্রম ব্যবহার করে।",
        changes: ["~ আবার পুরো system-এ", "+ Deep dive: location write, double charge"],
      },
      {
        short: "Recap",
        title: "Recap",
        body: [
          "<table class=\"compare\"><thead><tr><th></th><th>HLD</th><th>LLD</th></tr></thead><tbody><tr><td>Zoom</td><td>পুরো system</td><td>একটি component</td></tr><tr><td>অংশ</td><td>Service, store, queue</td><td>Class, table, state</td></tr><tr><td>ঠিক করে</td><td>কী কার সঙ্গে কথা বলে, data কোথায় থাকে</td><td>প্রতিটি অংশ ভেতরে কীভাবে কাজ করে</td></tr><tr><td>বদলায়</td><td>কদাচিৎ, সম্মতিতে</td><td>প্রায়ই, একটি team-এর ভেতরে</td></tr></tbody></table>",
          "এই course HLD স্তরে কাজ করে আর কোনো সিদ্ধান্ত তার ওপর নির্ভর করলে LLD-তে ডুব দেয়। LLD — object-oriented design, design pattern — নিজের একটি বিষয়।",
        ],
        callout: "এরপর: <b>একটি URL Shortener design করুন</b> — এক লাইনের brief থেকে সমাপ্ত design পর্যন্ত প্রথম পুরো walkthrough।",
      },
    ],
  },
  "design-url-shortener": {
    goals: [
      "একটি brief-কে requirement আর সংখ্যায় বদলানো",
      "কখনো ধাক্কা খায় না এমন ছোট code তৈরি করা",
      "Read পথ design করা: cache আর redirect-এর ধরন",
      "কোটি কোটি key → value row জমা রাখা",
      "Analytics আর abuse-কে critical পথ থেকে দূরে রাখা",
    ],
    steps: [
      {
        short: "Brief",
        title: "Brief: একটি link shortener",
        body: [
          "একসঙ্গে সবকিছু ব্যবহার করার সময়, <em>HLD ও LLD</em>-এর মতো top-down। কাজ: bit.ly-এর মতো একটি service বানান। লম্বা URL বসান, ছোট একটি ফেরত পান — <code>sho.rt/x7Kp2Qa</code> — আর যে কেউ সেটা খুললে আসলটাতে redirect হয়।",
          "Box আঁকার আগে, “কাজ করে” মানে কী পিন করে নিন। <b>অবশ্যই</b>: একটি ছোট link তৈরি করা, আর redirect করা। <b>উচিত</b>: link গুলো expire করা আর click গোনা। আর যে গুণ গুলো গুরুত্বপূর্ণ: redirect দ্রুত হতে হবে আর প্রায় কখনো ব্যর্থ হবে না — একটি মরা shortener কখনো ভাগ করা প্রতিটি link ভাঙে — অথচ একটি link তৈরি করতে এক মুহূর্ত বেশি লাগতে পারে।",
        ],
        callout: "প্রতিটি design একই তিনটি প্রশ্ন দিয়ে শুরু হয়: সেটাকে কী করতে হবে, তার কতটা, আর সবকিছু না পেলে সবচেয়ে গুরুত্বপূর্ণ কী?",
      },
      {
        short: "সংখ্যা",
        title: "এতে সংখ্যা বসান",
        body: [
          "প্রথমে napkin math (Module 01)। ধরুন মাসে নতুন link <b>100 million</b> — প্রতি সেকেন্ডে প্রায় 40টি write। প্রতিটি link প্রায় 100 বার খোলা হয়, তাই redirect গড়ে প্রতি সেকেন্ডে 4,000 আর শিখরে প্রায় <b>12,000</b>-এর কাছে।",
          "পাঁচ বছর রাখলে, সেটা 6 billion link। প্রতিটি প্রায় 500 byte করে: <b>3 TB</b>। দুটো জিনিস লাফিয়ে ওঠে: system <b>read-heavy</b> — প্রতি write-এ একশো read — আর data বড় কিন্তু খুব সরল।",
        ],
        callout: "সংখ্যা গুলো design বাছে। “প্রতি write-এ 100 read” বলে cache। “3 TB key → value row” বলে এটি machine জুড়ে ছড়াতে হবে।",
        changes: ["+ প্রতি সেকেন্ডে 40টি write · 4,000টি redirect · শিখরে 12,000টি", "+ 5 বছরে 6 billion link ≈ 3 TB"],
      },
      {
        short: "প্রথম খসড়া",
        title: "কাজ করে এমন সবচেয়ে সরল জিনিস",
        body: [
          "দুটো endpoint। <code>POST /links</code> একটি URL জমা রাখে আর একটি code ফেরত দেয়; <code>GET /x7Kp2Qa</code> code-টি খুঁজে redirect দিয়ে উত্তর দেয়।",
          "একটি table এটা করে: <code>code</code> (primary key), <code>long_url</code>, <code>created_at</code>, <code>expires_at</code>। Load balancer-এর পেছনে Stateless API server, প্লাস একটি database, পুরোপুরি ভালো সংস্করণ এক বানায়।",
        ],
        callout: "Brief মেটায় এমন সবচেয়ে সরল design দিয়ে শুরু করুন, তারপর জিজ্ঞেস করুন প্রথমে কী ভাঙে। দুটো প্রশ্ন এখনো খোলা: code গুলো কোথা থেকে আসে, আর প্রতি সেকেন্ডে 12,000 read-এ কী ঘটে?",
        changes: ["+ Stateless API server", "+ Code ধরে key করা Links table"],
      },
      {
        short: "Hash করবেন?",
        title: "Code গুলো কোথা থেকে আসে? একটি hash চেষ্টা করুন",
        body: [
          "প্রথম ধারণা: লম্বা URL hash করুন আর প্রথম সাতটি অক্ষর রাখুন। কোনো coordination লাগে না, আর একই URL সবসময় একই code দেয়।",
          "কিন্তু সাতটি অক্ষর পুরো hash ধরতে পারে না, তাই আলাদা URL গুলো মাঝে মাঝে <b>ধাক্কা খাবে</b> — আর কোটি কোটি link নিয়ে, ক্রমাগত। প্রতিটি insert-কে যাচাই করতে হবে “এই code-টি ইতিমধ্যে অন্য URL নিয়েছে কি?” আর tweak নিয়ে আবার চেষ্টা করতে হবে। আরও খারাপ, একই URL ছোট করা দুজন user একই code পায়, তাই কারোই নিজের expiry বা পরিসংখ্যান থাকতে পারে না।",
        ],
        callout: "Truncated hash সহজাত বোধের চেয়ে অনেক তাড়াতাড়ি ধাক্কা খায় — birthday সমস্যা। 3.5 trillion সম্ভাব্য code নিয়ে, মাত্র প্রায় দুই million link-এর পর প্রথম ধাক্কা আশা করুন।",
        changes: ["+ Code = hash(url)-এর প্রথম 7টি অক্ষর", "− ধাক্কা: প্রতিটি insert-এ যাচাই আর আবার চেষ্টা"],
      },
      {
        short: "গুনুন",
        title: "গুনুন, তারপর encode করুন",
        body: [
          "ভালো: প্রতিটি link-কে একটি unique <b>সংখ্যা</b> দিন আর ওই সংখ্যাটি <span class=\"term\">base 62</span>-এ লিখুন — অঙ্ক, ছোট ও বড় অক্ষর। ভেতরে একটি unique সংখ্যা মানে বাইরে একটি unique code, যাচাই করার কিছুই নেই।",
          "সাতটি base-62 অক্ষর 62⁷ ≈ 3.5 trillion link কভার করে, আমাদের লাগার চেয়ে শত গুণ বেশি। সংখ্যা গুলো সরাসরি <em>বড় Scale-এ Unique ID</em> থেকে আসে: প্রতিটি API server একটি ছোট counter service থেকে এক million id-এর একটি block সংরক্ষণ করে, তারপর স্থানীয়ভাবে সেটার মধ্য দিয়ে গোনে।",
        ],
        callout: "Encoding হলো বারবার ভাগ: 125 ÷ 62 = 2 ভাগশেষ 1, তাই 125 হয়ে ওঠে “21”। Decoding সেটা উল্টায় — code-টাই <em>হলো</em> id।",
        changes: ["+ id-এর block হাতে দেয় এমন একটি counter service", "~ Code = base 62-এ লেখা id-টি", "− আর কোনো ধাক্কা যাচাই নয়"],
      },
      {
        short: "অনুমান করা যায়",
        title: "কেস: গোনা যায় এমন code",
        body: [
          "Counter code গুলো ক্রমে বের হয়: <code>tn1e</code>, <code>tn1f</code>, <code>tn1g</code>। যে কেউ পুরো জায়গাটি হেঁটে কখনো তৈরি করা প্রতিটি link সংগ্রহ করতে পারে — “private” document link আর মানুষ ছোট করেছে এমন password-reset URL সহ।",
          "Fix uniqueness রাখে আর ক্রম হারায়। হয় encode করার আগে প্রতিটি id-কে একটি বিপরীতমুখী shuffle (একটি keyed permutation) দিয়ে ঘুরান, অথবা সাতটি random অক্ষর বাছুন আর বিরল duplicate-কে table-এর unique key প্রত্যাখ্যান করতে দিন।",
        ],
        callout: "অনুমান করা যায় না এমন code scraping ধীর করে। সেগুলো নিরাপত্তা নয়: সত্যিকারের private কিছুতে আসল access control লাগে (Module 07)।",
        changes: ["− Sequential code গুলো enumerate করা যায়", "+ Id গুলো encode করার আগে ঘুরানো হয়", "~ Code গুলো random লাগে আর তবু কখনো ধাক্কা খায় না"],
      },
      {
        short: "Cache",
        title: "Read প্রাধান্য করে: সেগুলো cache করুন",
        body: [
          "এখন read পথ। অল্প ভাগ link বেশির ভাগ click পায় — আজকের viral post, গত বছরেরটা নয় — আর একটি link তৈরি হওয়ার পর কখনো বদলায় না। সেটা cache-এর জন্য আদর্শ কেস (দেখুন <em>Caching</em>)।",
          "সামনে একটি in-memory cache বসান, <code>code → long_url</code> ম্যাপ করে। প্রায় 90% redirect এক millisecond-এর মধ্যে সেখানে থামে; database শুধু miss গুলো দেখে। যেহেতু link গুলো অপরিবর্তনীয় প্রায় invalidate করার কিছুই নেই: একটি TTL আর LRU eviction-ই যথেষ্ট।",
        ],
        callout: "Negative caching ভুলবেন না। Bot গুলো সারাদিন random code চায়; “এমন code নেই”-ও cache করুন, নইলে প্রতিটিই database lookup হয়ে ওঠে।",
        changes: ["+ Cache: code → লম্বা URL", "~ প্রায় 90% redirect কখনো database-এ পৌঁছায় না", "~ Redirect: 25 ms → 5 ms"],
      },
      {
        short: "301 নাকি 302",
        title: "কোন redirect: 301 নাকি 302?",
        body: [
          "<code>301 Moved Permanently</code> browser-কে উত্তর মনে রাখতে দেয়, তাই পরের click কখনো আপনার কাছে পৌঁছায় না। এটি সবচেয়ে সস্তা request — আর এর মানে আপনি আর ওই click গোনতে পারেন না, গন্তব্য বদলাতে পারেন না, অথবা ওই user-এর জন্য link expire করতে পারেন না।",
          "<code>302 Found</code> সাময়িক: প্রতিটি click আপনার কাছে ফিরে আসে। বেশি load, কিন্তু আপনি নিয়ন্ত্রণ আর analytics রাখেন। বেশির ভাগ shortener 302 বাছে আর cache-কে খরচ শোষণ করতে দেয়।",
        ],
        callout: "একটি status code-এ লুকানো পুরো একটি design সিদ্ধান্ত: উত্তর কে cache করবে, আর কতক্ষণ?",
        changes: ["~ সিদ্ধান্ত: 302 দিয়ে উত্তর দিন — analytics আর নিয়ন্ত্রণ রাখুন"],
      },
      {
        short: "Storage",
        title: "টেরাবাইট key: ছড়িয়ে দিন",
        body: [
          "ছয় billion row একটি machine-এ আরামে থাকবে না। কিন্তু দেখুন data কীভাবে ব্যবহৃত হয়: প্রতিটি query হলো “এই একটি code আনুন”। কোনো join নেই, কোনো range scan নেই, কোনো multi-row transaction নেই।",
          "ঠিক এটার জন্যই একটি <b>key–value store</b> — DynamoDB, Cassandra (দেখুন <em>SQL বনাম NoSQL</em>)। Load সমানভাবে ছড়াতে code-এর একটি hash ধরে partition করুন (<em>Sharding</em>, <em>Consistent Hashing</em>), আর zone জুড়ে প্রতিটি partition-এর তিনটি copy রাখুন (<em>Replication</em>)।",
        ],
        callout: "যেহেতু code গুলো random দেখায়, সেগুলো hash করা প্রায় নিখুঁতভাবে ভারসাম্য রাখে — কোনো hot partition নেই। তৈরির তারিখ ধরে partition করলে প্রায় সব traffic “আজ”-এ পাঠাত।",
        changes: ["~ একটি database → key–value store (দেখানো হয়েছে 3টি partition)", "+ Zone জুড়ে প্রতিটি partition-এর 3টি replica", "~ প্রতিটি redirect ঠিক একটি partition ছোঁয়"],
      },
      {
        short: "Click",
        title: "Click গুলো ধীর না করে গোনা",
        body: [
          "Product প্রতি link-এ click সংখ্যা চায়। সরল উপায় — প্রতি redirect-এ <code>UPDATE links SET clicks = clicks + 1</code> — প্রতি সেকেন্ডে 4,000টি সস্তা read কে 4,000টি write-এ বদলে দেয়, সব সবচেয়ে hot row গুলোতে গিয়ে পড়ে।",
          "তার বদলে, API server একটি stream-এ একটি ছোট <code>click</code> event ফেলে আর সঙ্গে সঙ্গে redirect-এর উত্তর দেয়। একজন consumer প্রতি কয়েক সেকেন্ডে প্রতি-link গণনায় event গুলো যোগ করে (দেখুন <em>Message Queue</em> আর <em>Batch ও Stream Processing</em>)।",
        ],
        callout: "Redirect-ই product; গণনা হলো by-product। কখনো by-product-কে critical পথে রাখবেন না।",
        changes: ["+ Click event → stream", "+ একটি stream job গণনা গুলো aggregate করে", "~ Redirect পথ অপরিবর্তিত: এখনো প্রায় 5 ms"],
      },
      {
        short: "Abuse",
        title: "কেস: spammer গুলো shortener ভালোবাসে",
        body: [
          "একটি ছোট link কোথায় যায় লুকায় — phishing-এর জন্য আদর্শ। একটি script ভুয়া bank page-এর দিকে নির্দেশ করে প্রতি মিনিটে 5,000টি link তৈরি করতে শুরু করে। শীঘ্রই আপনার পুরো domain blocklist-এ, আর <em>প্রতিটি</em> customer-এর link কাজ করা বন্ধ করে।",
          "স্তরে স্তরে রক্ষা করুন। প্রতি account আর IP ধরে link তৈরি <b>rate-limit</b> করুন (<em>Rate Limiting</em>)। প্রতিটি গন্তব্য phishing আর malware তালিকার বিরুদ্ধে যাচাই করুন, যখন তৈরি হয় আর পরে আবার। আর link গুলো <b>expire</b> হতে দিন, যাতে পরিত্যক্ত গুলো দায় না থাকে।",
        ],
        callout: "পরিচালনা design-এর অংশ। বেশির ভাগ link shortener-এর জন্য প্রথম গুরুতর ঘটনা load নয় — abuse।",
        changes: ["+ POST /links-এ Rate limit", "+ গন্তব্য নিরাপত্তা যাচাই", "+ Link expire হয় (TTL)"],
      },
      {
        short: "Recap",
        title: "সমাপ্ত design",
        body: [
          "<table class=\"compare\"><thead><tr><th>প্রশ্ন</th><th>সিদ্ধান্ত</th><th>কারণ</th></tr></thead><tbody><tr><td>Code</td><td>Scrambled counter, base 62</td><td>কোনো যাচাই ছাড়া unique</td></tr><tr><td>Read পথ</td><td>Cache + 302</td><td>প্রতি write-এ 100 read</td></tr><tr><td>Storage</td><td>Key–value, hash-partitioned</td><td>এক-key lookup, 3 TB</td></tr><tr><td>Click</td><td>Stream-এ event</td><td>Critical পথের বাইরে</td></tr><tr><td>Abuse</td><td>Limit, যাচাই, মেয়াদ</td><td>Domain রক্ষা করুন</td></tr></tbody></table>",
          "উত্তরের চেয়ে পদ্ধতিটি লক্ষ করুন: requirement → সংখ্যা → সবচেয়ে সরল design → bottleneck খুঁজুন → ঠিক করুন → আবার করুন।",
        ],
        callout: "এরপর: <b>একটি News Feed design করুন</b> — যেখানে কঠিন অংশ post জমা রাখা নয়, কাজটি <em>কখন</em> করবেন সিদ্ধান্ত নেওয়া।",
      },
    ],
  },
  "design-news-feed": {
    goals: [
      "একটি feed-এর read ও write load মাপা",
      "Fan-out on read বনাম fan-out on write",
      "Celebrity কেন খাঁটি push ভাঙে — আর hybrid fix",
      "কী জমা রাখবেন, আর কার জন্য",
      "Cursor, আর derived data পুনর্গঠন",
    ],
    steps: [
      {
        short: "Brief",
        title: "Brief: একটি home feed",
        body: [
          "দ্বিতীয় design। একটি social app: মানুষ পরস্পরকে follow করে, আর home screen আপনি যাদের follow করেন তাদের সাম্প্রতিক post দেখায়, নতুন আগে।",
          "যা গুরুত্বপূর্ণ: feed খোলা সঙ্গে সঙ্গে লাগতে হবে — 200 ms-এর নিচে। একটি নতুন post follower দের কাছে কয়েক সেকেন্ডের মধ্যে পৌঁছানো উচিত, কিন্তু সবার জন্য একই মুহূর্তে হওয়া জরুরি নয়। <b>Eventual consistency ঠিক আছে</b>: পাঁচ সেকেন্ড দেরিতে post হাজির হলে কেউ ক্ষতিগ্রস্ত হয় না।",
        ],
        callout: "শেষ requirement-এর স্বাধীনতা লক্ষ করুন। কী <em>না</em> হতে হবে সঙ্গে, বা ঠিক, সিদ্ধান্ত নেওয়াই বড় system সম্ভব করে।",
      },
      {
        short: "সংখ্যা",
        title: "এতে সংখ্যা বসান",
        body: [
          "<b>200 million</b> মানুষ প্রতিদিন ব্যবহার করে আর প্রতিটি প্রায় দশবার feed খোলে: দিনে 2 billion feed load, গড়ে প্রতি সেকেন্ডে 23,000। তারা দিনে 50 million post লেখে — প্রতি সেকেন্ডে প্রায় 600।",
          "তাই feed গুলো post লেখার চেয়ে প্রায় <b>40 গুণ</b> বেশি পড়া হয়। আর একজন সাধারণ user 200টি account follow করেন। ওই সংখ্যাটি মনে রাখুন।",
        ],
        callout: "দুটো সংখ্যা পরের সবকিছু চালাবে: read গুলো write-কে 40 থেকে 1-এ ছাড়িয়ে যায়, আর প্রতিটি feed 200টি উৎস থেকে আঁকে।",
        changes: ["+ প্রতি সেকেন্ডে 23,000টি feed load · 600টি post/s", "+ সাধারণ user 200টি account follow করে"],
      },
      {
        short: "Pull",
        title: "প্রথম খসড়া: চাইলে feed বানান",
        body: [
          "Post গুলো <code>(author_id, created_at)</code> ধরে index করা একটি table-এ জমা রাখুন, author ধরে sharded। Alice-এর feed বানাতে: তার follow করা 200টি account খুঁজুন, প্রতিটির সর্বশেষ post আনুন, সময় ধরে merge করুন, সেরা 20টি ফেরত দিন।",
          "এটাই <span class=\"term\">pull</span> model, অথবা fan-out on read। Post করা যতটা সস্তা হয় তত সস্তা — একটি insert — আর একটি নতুন post সঙ্গে সঙ্গে সবার কাছে দৃশ্যমান।",
        ],
        callout: "কিছুই আগে হিসাব করা হয় না, তাই কিছুই stale হতে পারে না আর কিছুই মেরামত লাগে না। ছোট app-এর জন্য, এটাই সঠিক design।",
        changes: ["+ Post store, author ধরে sharded", "+ Feed = 200টি author query করুন, merge করুন, সেরা 20টি রাখুন"],
      },
      {
        short: "ভুল পাশে",
        title: "কাজ ভুল পাশে গিয়ে পড়ে",
        body: [
          "প্রতিটি feed load অনেক shard জুড়ে ছড়ানো 200টি author-এ fan out করে, আর সবচেয়ে ধীর উত্তরের অপেক্ষা করতে হয় — <em>Latency ও Throughput</em>-এর fan-out tail।",
          "আরও খারাপ মোট: প্রতি সেকেন্ডে 23,000টি feed load × 200টি lookup = প্রতি সেকেন্ডে <b>4.6 million</b> lookup, বেশির ভাগ একই মানুষ এক মিনিট আগে যা দেখেছে তার অপরিবর্তিত ফলাফল আবার হিসাব করে। দামি কাজটি সেই পথে বসে যা 40 গুণ বেশি চলে।",
        ],
        callout: "Read গুলো write-কে অনেক বেশি ছাড়িয়ে গেলে, কাজটি write সময়ে সরিয়ে নিন।",
        changes: ["~ প্রতি সেকেন্ডে 23,000টি feed × 200টি lookup = প্রতি সেকেন্ডে 4.6 M lookup", "− Post shard গুলো overloaded", "~ Feed load: 600 ms → 1.4 s"],
      },
      {
        short: "Push",
        title: "উল্টো করুন: লেখা হলেই post পৌঁছে দিন",
        body: [
          "প্রতিটি user-কে একটি তৈরি feed দিন: একটি cache-এ একটি তালিকা, নতুন আগে। Ana post করলে, একটি <b>fan-out worker</b> তার follower দের খোঁজে আর তাদের প্রতিটির তালিকায় post যোগ করে। এটাই <span class=\"term\">push</span> model, অথবা fan-out on write।",
          "Feed খোলা এখন একটি তালিকার একটি read। Fan-out একটি queue-এর পেছনে চলে (<em>Message Queue</em>), তাই Ana-র post সঙ্গে সঙ্গে ফিরে আসে আর তার follower রা এক বা দুই সেকেন্ড পরে দেখে।",
        ],
        callout: "পাটিগণিত কাজ করে: প্রতি সেকেন্ডে 600টি post × 200 জন follower ≈ প্রতি সেকেন্ডে 120,000টি ছোট cache write — 4.6 million lookup-এর চেয়ে অনেক সস্তা।",
        changes: ["+ Feed cache: প্রতি user-এ একটি তালিকা", "+ Queue আর fan-out worker", "+ Follower lookup", "~ Feed load: 200টি lookup → 1টি"],
      },
      {
        short: "শুধু id",
        title: "Post নয়, id জমা রাখুন",
        body: [
          "প্রতিটি feed তালিকা শুধু <b>post id</b> রাখে — প্রতিটিতে কয়েক byte — আর শুধু সর্বনতুন প্রায় 800টি। যখন একটি feed পড়া হয়, API post store থেকে post গুলো নিজে একটি batch-এ আনে (“hydration”)।",
          "প্রতিটি post-এর একটি copy রাখা মানে সম্পাদনা অথবা মোছা একটি জায়গায় ঘটে। মোছা একটি post hydration-এর সময় সরলভাবে ফেলে দেওয়া হয়; কাউকে কোটি কোটি তালিকার মধ্য দিয়ে তার পেছনে ছুটতে হয় না।",
        ],
        callout: "200 million তালিকা × 800টি id × 8 byte ≈ 1.3 TB memory: একটি বড় cache cluster, কিন্তু সাধারণ একটি। পুরো post জমা রাখতে একশো গুণ বেশি খরচ হতো।",
        changes: ["~ Feed তালিকা শুধু post id রাখে, 800-তে সীমিত", "+ Read সময়ে post গুলো একটি batch-এ আনা হয়", "~ সম্পাদনা আর মোছা একটি জায়গায় ঘটে"],
      },
      {
        short: "Celebrity",
        title: "কেস: পঞ্চাশ million follower",
        body: [
          "<b>50 million</b> follower-ওয়ালা একজন pop star post করেন। ওই একটি post 50 millionটি cache write হয়ে ওঠে। প্রতি সেকেন্ডে 100,000টি write-এও, পৌঁছাতে আট মিনিটের বেশি লাগে — আর queue এত ব্যাকআপ হয়ে যায় যে সবার অন্য post এর পেছনে অপেক্ষা করে।",
          "এটাই <em>Sharding</em>-এর hot-key সমস্যা: অস্বাভাবিকভাবে ভারী একটি key গড়ের জন্য tune করা design অভিভূত করে।",
        ],
        callout: "গড় এটা লুকায়। সাধারণ account-এর 200 জন follower; কয়েক হাজার account-এর কোটি কোটি — আর তারা সবচেয়ে ব্যস্ত মুহূর্তে post করে।",
        changes: ["+ একজন celebrity 50 M follower-এ post করেন", "− একটি post-এর জন্য 50 M feed write", "− Queue backlog সবার দেরি করে"],
      },
      {
        short: "Hybrid",
        title: "Hybrid: বেশির ভাগের জন্য push, বিখ্যাতদের জন্য pull",
        body: [
          "দুটো ধরনের account আলাদাভাবে দেখুন। সাধারণ user fan-out on write রাখে। একটি সীমার ওপরের account — ধরুন 100,000 follower — <b>মোটেও</b> fan out করা হয় না।",
          "Alice যখন তার feed খোলে, API তার তৈরি তালিকাটি পড়ে <em>এবং</em> তিনি follow করা মুষ্টিমেয় celebrity-র সর্বশেষ post গুলো টানে — প্রতিটি একটি single cached timeline — তারপর দুটো merge করে। Read প্রতি কয়েকটি বাড়তি lookup, প্রতি post-এ 50 million write-এর বদলে।",
        ],
        callout: "কোনো খাঁটি strategy আসল data টিকে না। বড় design গুলো সাধারণত hybrid হয়ে শেষ হয়, ঠিক যে মাত্রা বাঁকা সেখানে ভাগ করা।",
        changes: ["~ 100 k follower-এর ওপরের account: কোনো fan-out নয়", "+ তাদের post গুলো read সময়ে merge করা হয়", "~ Post delay আবার ≈ 2 সেকেন্ড"],
      },
      {
        short: "Idle user",
        title: "কেস: কেউ পড়ে না এমন feed",
        body: [
          "Ana-কে follow করে এমন সবার মধ্যে, হয়তো এক-তৃতীয়াংশ এই মাসে app খুলেছে। বাকিদের কাছে fan out করা memory ভরে ফেলে এমন তালিকা দিয়ে যা কেউ কখনো দেখবে না।",
          "তাই সেগুলো এড়িয়ে যান: শুধু শেষ 30 দিনে সক্রিয় follower দের কাছে fan out করুন, আর সব বাকিদের তালিকা expire হতে দিন। মেয়াদ-শেষ user ফিরে এলে, pull model দিয়ে তার feed একবার বানান, cache করুন, আর আবার push শুরু করুন।",
        ],
        callout: "Pull পথ কখনো যায় না। এভাবেই feed তৈরি, মেরামত আর পুনর্গঠন করা হয় — push হলো তার ওপর স্তর করা একটি optimization।",
        changes: ["~ শুধু সম্প্রতি সক্রিয় follower দের কাছে fan out করুন", "~ Idle feed তালিকা expire হয়", "+ ফিরে আসা user: একবার pull দিয়ে পুনর্গঠিত"],
      },
      {
        short: "Scrolling",
        title: "Scrolling: page number নয়, cursor",
        body: [
          "Alice আরও দেখতে নিচে scroll করেন। “Page 2” মানে “20টি এড়িয়ে যান, 20টি নিন” হতো — কিন্তু page 1-এর পর থেকে শীর্ষে তিনটি নতুন post এসেছে, তাই তিনি তিনটি post দুবার দেখতেন।",
          "তার বদলে একটি <span class=\"term\">cursor</span> ব্যবহার করুন (দেখুন <em>REST, RPC ও GraphQL</em>): “post 9017-এর চেয়ে পুরনো 20টি post দিন”। অবস্থানটি একটি সংখ্যার সঙ্গে নয়, একটি post-এর সঙ্গে বাঁধা, তাই নতুন আগত গুলো সেটা সরাতে পারে না।",
        ],
        callout: "Time-ordered id (<em>বড় Scale-এ Unique ID</em>) এটা সহজ করে: “পুরনো” মানে সরলভাবে “id কম”।",
        changes: ["+ GET /feed?before=9017&limit=20"],
      },
      {
        short: "Cache হারানো",
        title: "কেস: feed cache মুছে গেছে",
        body: [
          "একটি খারাপ deploy feed cache flush করে। প্রতিটি feed চলে যায় — আর মূল্যবান কিছুই হারায় না। Post গুলো আর follow graph হলো <b>সত্যের উৎস</b>; feed তালিকা গুলো <b>derived data</b> যা সেগুলো থেকে পুনর্গঠন করা যায়।",
          "বিপদ একটি stampede: কোটি কোটি user একই মুহূর্তে pull দিয়ে পুনর্গঠন করে। তাই অলসভাবে পুনর্গঠন করুন, শুধু যখন কোনো user আসলে app খোলে; একসঙ্গে কয়টি rebuild চলে তা সীমিত করুন; আর cache আবার warm না হওয়া পর্যন্ত পাতলা feed পরিবেশন করুন।",
        ],
        callout: "আপনার কোন data সত্য আর কোনটি সুবিধা তা জানুন। দ্বিতীয়টি সম্পর্কে আপনি শিথিল হতে পারেন শুধু কারণ প্রথমটি সম্পর্কে আপনি কঠোর।",
        changes: ["− Feed cache flush করা হয়েছে", "~ Post + follow থেকে চাহিদামতো feed পুনর্গঠন করা হয়েছে", "~ Post store রক্ষা করতে rebuild গুলো throttled"],
      },
      {
        short: "Recap",
        title: "সমাপ্ত design",
        body: [
          "<table class=\"compare\"><thead><tr><th>প্রশ্ন</th><th>সিদ্ধান্ত</th><th>কারণ</th></tr></thead><tbody><tr><td>Feed বানানো</td><td>Write-এ (push)</td><td>প্রতি post-এ 40 read</td></tr><tr><td>Celebrity</td><td>Pull, read-এ merge</td><td>প্রতি post-এ 50 M write</td></tr><tr><td>Feed entry</td><td>Post id, সীমিত</td><td>প্রতিটি post-এর একটি copy</td></tr><tr><td>Idle user</td><td>কোনো fan-out নয়; rebuild</td><td>না-পড়া feed-এর memory খরচ</td></tr><tr><td>Scrolling</td><td>Cursor</td><td>নতুন post page সরায়</td></tr></tbody></table>",
          "Ranked feed একটি বাড়তি ধাপ যোগ করে — ফেরত দেওয়ার আগে candidate গুলো score করুন — কিন্তু নিচের plumbing একই।",
        ],
        callout: "এরপর: <b>একটি Chat System design করুন</b> — যেখানে প্রতিটি message পৌঁছাতে হবে, ক্রমে, আর ঠিক একবার হাজির হতে হবে।",
      },
    ],
  },
  "design-chat": {
    goals: [
      "Message-এর পাশাপাশি connection মাপা",
      "Stateful gateway গুলোর মধ্যে route করা",
      "প্রথমে store: durability আর ordering",
      "Offline delivery, sync আর duplicate",
      "Group, presence আর একটি gateway ব্যর্থতা",
    ],
    steps: [
      {
        short: "Brief",
        title: "Brief: একটি chat app",
        body: [
          "তৃতীয় design: one-to-one আর ছোট-group chat, WhatsApp বা Messenger-এর মতো। অন্য মানুষ online থাকলে message সঙ্গে সঙ্গে আসে, না থাকলে তার জন্য অপেক্ষা করে, আর তার সব device-এ হাজির হয়।",
          "সবচেয়ে গুরুত্বপূর্ণ বিশ্বাস: <b>কোনো message হারানো যাবে না</b>, message গুলো <b>ক্রমে</b> হাজির হতে হবে, আর প্রতিটি ঠিক একবার। গতি-ও গুরুত্বপূর্ণ — দুজন মানুষ online থাকলে 200 ms-এর নিচে — কিন্তু কখনো ওই তিনটির খরচে নয়।",
        ],
        callout: "শেষ design-এর সঙ্গে তুলনা করুন। Feed দেরি আর আনুমানিক হতে পারত; chat-কে সম্পূর্ণ আর ক্রমিক হতে হবে। একই building block, উল্টো অগ্রাধিকার।",
      },
      {
        short: "সংখ্যা",
        title: "এতে সংখ্যা বসান",
        body: [
          "প্রতিদিন <b>50 million</b> মানুষ ব্যবহার করে আর প্রতিটি 40টি message পাঠায়: দিনে 2 billion message, প্রতি সেকেন্ডে প্রায় 23,000 — শিখরে তার কয়েক গুণ। Message গুলো ছোট (≈ 200 byte), কিন্তু সেটা তবু দিনে 400 GB, বছরে প্রায় 150 TB।",
          "অস্বাভাবিক সংখ্যাটি হলো <b>connection</b>। Chat poll করা হয় না, push করা হয়, তাই প্রতিটি online user একটি connection খোলা ধরে রাখে। শিখরে সেটা তাদের 20 million।",
        ],
        callout: "একটি ভালোভাবে-tuned server কয়েকশো হাজার বেশির ভাগ-idle connection ধরে রাখতে পারে। বিশ million মানে প্রায় একশো server যেগুলো শুধু socket ধরে রাখা ছাড়া কিছুই করে না।",
        changes: ["+ প্রতি সেকেন্ডে 23,000টি message · দিনে 400 GB", "+ শিখরে 20 M connection খোলা"],
      },
      {
        short: "একটি server",
        title: "প্রথম খসড়া: একটি server, দুটো socket",
        body: [
          "<em>Real-time Update</em> থেকে: polling request অপব্যয় করে আর delay যোগ করে, তাই প্রতিটি phone একটি <span class=\"term\">WebSocket</span> খোলে — একটি লম্বা-জীবন্ত connection যা server যেকোনো মুহূর্তে নিচে push করতে পারে।",
          "একটি মাত্র server হলে বাকিটা তুচ্ছ। Alice আর Bob দুজনেই সেটাতে connected; Alice-এর message এলে, server নিজের memory-তে Bob-এর socket খুঁজে পেয়ে সেটাতে লেখে।",
        ],
        callout: "<em>Stateless Service</em>-এর সবকিছুর বিপরীতে, এই server <b>stateful</b>: Bob-এর connection একটি নির্দিষ্ট machine-এ থাকে। ওই একক তথ্যই design-এর বাকিটা আকার দেয়।",
        changes: ["+ Chat server", "+ প্রতি device-এ একটি WebSocket"],
      },
      {
        short: "Bob কোথায়?",
        title: "একশো server: Bob কোথায়?",
        body: [
          "বিশ million socket-এর প্রায় একশো server লাগে। ভূমিকা ভাগ করুন: <b>gateway</b> গুলো শুধু connection ধরে রাখার বেশি কিছুই করে না, আর তাদের পেছনে একটি stateless <b>chat service</b> logic ধরে রাখে।",
          "এখন Alice gateway 1-এ connected আর Bob gateway 2-তে। Alice-এর message chat service-এ পৌঁছায় — যার কোনো ধারণাই নেই একশো gateway-এর কোনটি Bob-এর socket ধরে রেখেছে।",
        ],
        callout: "Gateway গুলোকে নির্বোধ রাখুন। Logic প্রতিদিন বদলায়; সেটা gateway গুলোর পেছনে থাকলে আপনি বিশ million connection না ফেলেই তা deploy করতে পারেন।",
        changes: ["+ শুধু socket ধরে রাখে এমন gateway", "~ Chat logic → একটি stateless service", "− Chat service Bob-কে খুঁজে পায় না"],
      },
      {
        short: "Registry",
        title: "কে কোথায় connected তার একটি registry",
        body: [
          "কোনো device connect করলে, তার gateway একটি দ্রুত in-memory store-এ একটি entry লেখে: <code>bob → gateway 2</code>, heartbeat গুলো refresh রাখে এমন একটি ছোট TTL সহ। Chat service Bob-কে খুঁজে সঠিক gateway-এর হাতে message দেয়, যা তার socket-এ লেখে।",
          "এটা আবার <em>Service Discovery</em>, ব্যক্তিগত user-এর scale-এ: heartbeat দিয়ে সৎ রাখা একটি registry।",
        ],
        callout: "কোনো entry হারিয়ে গেলে অথবা stale হলে, কিছুই ভাঙে না: Bob-কে offline ধরা হয় আর পরেরবার connect করলে message পায়। মানে সেটার কোথাও অপেক্ষা করার জায়গা লাগে…",
        changes: ["+ Session registry: user → gateway", "+ Heartbeat গুলো entry তাজা রাখে", "~ Message গুলো সঠিক gateway-এ route করা হয়"],
      },
      {
        short: "প্রথমে store",
        title: "এগিয়ে দেওয়ার আগে লিখে রাখুন",
        body: [
          "এখন পর্যন্ত একটি message ভ্রমণের সময় শুধু memory-তে থাকে। কোনো server পৌঁছে দেওয়ার মাঝে crash করলে, সেটা হারিয়ে যায়। নিয়ম: <b>প্রথমে store, তারপর deliver</b>। Chat service প্রতিটি message একটি টেকসই store-এ লেখে, আর শুধু তখনই Alice-কে বলে “sent ✓”।",
          "একই ধাপে এটি message-টিকে কথোপকথনের পরের <b>sequence number</b> দিয়ে stamp দেয়। ক্রম একবার, server দিয়ে ঠিক করা হয় — কখনো phone গুলোর ঘড়ি দিয়ে নয়, যেগুলো দ্বিমত পোষণ করে (দেখুন <em>CAP ও Consistency</em>)।",
        ],
        callout: "Store write-heavy আর সবসময় একইভাবে পড়া হয় — “কথোপকথন X-এর সর্বশেষ message গুলো”। Conversation id ধরে partition করুন, sequence ধরে sort করুন: Cassandra বা HBase-এর মতো একটি wide-column store — দুটোই LSM engine, দেখুন <em>Storage Engine</em> — ভালো খাপ খায়।",
        changes: ["+ Message store, conversation ধরে partitioned", "+ প্রতি conversation-এ একটি sequence number", "~ লেখা সফল হলেই শুধু “Sent ✓”"],
      },
      {
        short: "Offline",
        title: "কেস: Bob একটি tunnel-এ",
        body: [
          "Bob-এর phone signal হারায়। তার registry entry শেষ হয়, তাই chat service জানে চেষ্টা না করতে। Message ইতিমধ্যে store-এ নিরাপদে আছে, আর তার phone জাগাতে Apple অথবা Google-এর service দিয়ে একটি <b>push notification</b> বেরিয়ে যায়।",
          "Bob আবার connect করলে, তার app বলে “আমার কাছে কথোপকথন 88 #41 পর্যন্ত আছে”, আর server তার পরের সবকিছু উত্তর দেয়। এই <b>cursor দিয়ে sync</b> হলো পাঁচ সেকেন্ডের ফাঁক, এক সপ্তাহ offline, অথবা একদম নতুন device-এর জন্য একটি প্রক্রিয়া।",
        ],
        callout: "Live delivery একটি optimization। আসল protocol হলো “store, তারপর sync” — খোলা socket শুধু sync-কে তাড়াতাড়ি ঘটায়।",
        changes: ["− Bob offline · registry entry শেষ হয়ে গেছে", "+ APNs / FCM দিয়ে push notification", "+ আবার connect হলে: “#41-এর পরের সবকিছু পাঠান”"],
      },
      {
        short: "Duplicate",
        title: "কেস: দুবার পাঠানো, একবার দেখানো",
        body: [
          "Alice একটি lift-এ send চাপেন। Message server-এ পৌঁছায় আর জমা রাখা হয় — কিন্তু “sent ✓” উত্তরটি হারিয়ে যায়। তার app বলতে পারে না, তাই এটি আবার চেষ্টা করে, আর এখন server একই message দুবার পেয়েছে।",
          "<em>Timeout ও Retry</em> যেভাবে শিখিয়েছে ঠিক করুন: app পাঠানোর <em>আগে</em> প্রতিটি message-কে একটি unique id দেয় আর প্রতিটি retry-তে সেটা আবার ব্যবহার করে। Server ইতিমধ্যে জমা রাখা একটি id চিনে সরলভাবে আবার acknowledge করে। প্রাপক app গুলো একইভাবে duplicate ফেল করে।",
        ],
        callout: "At-least-once delivery প্লাস idempotent receiver মিলে screen-এ “exactly once” হয়। Tick গুলো সরল acknowledgement: ✓ server জমা রাখে, ✓✓ device পায়।",
        changes: ["+ Device-এ তৈরি message id", "~ একটি retry তার id আবার ব্যবহার করে → একবারই জমা হয়", "+ Receipt: ✓ sent · ✓✓ delivered"],
      },
      {
        short: "Group",
        title: "Group chat: একবার store, অনেককে deliver",
        body: [
          "একটি group message <b>একবার</b> জমা রাখা হয়, group-এর কথোপকথনে। তারপর chat service সদস্য দের খোঁজে, প্রতিটির gateway registry-তে খুঁজে পায়, আর online থাকা প্রতিটি device-এ একটি copy deliver করে — fan-out on write, ঠিক news feed-এর মতো।",
          "এটি কয়েকশো সদস্য পর্যন্ত ভালো কাজ করে। 100,000 সদস্যের একটি channel আবার celebrity সমস্যা; সেখানে, channel খুললেই app গুলো নতুন message আনে।",
        ],
        callout: "Offline সদস্য দের বাড়তি কিছু খরচ হয় না: প্রতিটি ফিরে এলে নিজের cursor থেকে sync করে।",
        changes: ["+ Cara কথোপকথনে যোগ দেয়", "~ একটি জমা message → প্রতি online সদস্যে একটি delivery"],
      },
      {
        short: "Presence",
        title: "“Online” আর “typing…” অন্য নিয়মে খেলে",
        body: [
          "Presence সরল লাগে আর আশ্চর্যজনকভাবে দামি: কেউ connect বা disconnect হলেই, তাদের contact দের প্রতিটি screen-এ update লাগতে পারে। বিশ million মানুষ আসা-যাওয়া করলে, সেটা ক্ষুদ্র message-এর storm।",
          "তাই এটাকে <b>ephemeral</b> হিসেবে দেখুন। Registry-র heartbeat থেকে “online” অনুমান করুন; শুধু যারা ঠিক এখন ওই chat অথবা contact তালিকা খুলে রেখেছে তাদের কাছে update পাঠান; “typing…” কখনোই জমা রাখবেন না। কোনো update হারালে, পরের heartbeat সেটা ঠিক করে।",
        ],
        callout: "একটি product, দুটো consistency স্তর: message টেকসই আর ক্রমিক; presence best-effort আর কয়েক সেকেন্ড stale হতে পারে। প্রতি feature-এ বাছাই করা হলো বাস্তবে CAP lesson।",
        changes: ["+ Heartbeat থেকে অনুমিত presence (TTL 30 s)", "~ শুধু যারা দেখছে তাদের কাছে update", "~ “Typing…” কখনো জমা রাখা হয় না"],
      },
      {
        short: "Gateway মারা যায়",
        title: "কেস: একটি gateway মারা যায়",
        body: [
          "Gateway 2 crash করে আর 200,000টি socket একসঙ্গে পড়ে যায়। কোনো message হারায় না — সবকিছু প্রথমে store করা হয়েছিল — কিন্তু 200,000টি app এখন একই সেকেন্ডে আবার connect করতে চায়, আর যেখানেই নামুক সেটা উল্টে দিতে পারে।",
          "App গুলো <b>exponential backoff আর jitter</b> (<em>Timeout ও Retry</em>) নিয়ে আবার connect করে, load balancer সেগুলোকে সুস্থ gateway গুলো জুড়ে ছড়ায়, প্রতিটি তার নতুন অবস্থান register করে, আর প্রতিটি app তার cursor থেকে sync করে।",
        ],
        callout: "Stateful server উচ্চস্বরে ব্যর্থ হয়। Reconnect storm-এর পরিকল্পনা করুন — আর deploy-এর আগে, সবাইকে একসঙ্গে কেটে দেওয়ার বদলে gateway গুলো মৃদুভাবে drain করুন।",
        changes: ["− Gateway 2 down · 200,000টি socket পড়ে গেছে", "~ App গুলো backoff আর jitter নিয়ে আবার connect করে", "~ Bob gateway 1-এ নামে আর #43 থেকে sync করে"],
      },
      {
        short: "Recap",
        title: "সমাপ্ত design",
        body: [
          "<table class=\"compare\"><thead><tr><th>প্রশ্ন</th><th>সিদ্ধান্ত</th><th>কারণ</th></tr></thead><tbody><tr><td>Transport</td><td>নির্বোধ gateway-এ WebSocket</td><td>Server-কে push করতে হবে; 20 M socket</td></tr><tr><td>Routing</td><td>Registry: user → gateway</td><td>Connection গুলো stateful</td></tr><tr><td>Durability</td><td>প্রথমে store, তারপর deliver</td><td>কখনো message হারাবেন না</td></tr><tr><td>ক্রম, duplicate</td><td>Server sequence + device id</td><td>ঘড়ি আর retry মিথ্যে বলে</td></tr><tr><td>Offline</td><td>Push + cursor দিয়ে sync</td><td>প্রতিটি ফাঁকের জন্য একটি পথ</td></tr></tbody></table>",
          "End-to-end encryption (<em>Encryption ও Secret</em>) server কী পড়তে পারে তা বদলায়, এই architecture নয়: এটি ciphertext জমা রাখে আর এগিয়ে দেয়।",
        ],
        callout: "এটাই course। আপনার কাছে building block গুলো আর তিনটি সম্পূর্ণ design আছে — এখন এমন একটি product বাছুন যা আপনি প্রতিদিন ব্যবহার করেন আর আঁকুন কীভাবে আপনি সেটা বানাবেন।",
      },
    ],
  },
};

/* Hand-fixed replacements for SD_BN.text entries (metric labels, legend,
   callout titles, misc UI strings). Keys are the English source strings. */
export const SD_BN_FIXED_TEXT = {
  "DNS lookup": "DNS lookup",
  "Connect": "Connect",
  "Request + server": "Request + server",
  "Download": "Download",
  "p50 latency": "p50 latency",
  "p99 latency": "p99 latency",
  "p95 latency": "p95 latency",
  "Throughput": "throughput",
  "Utilization": "utilization",
  "Daily users": "দৈনিক user",
  "Avg req / s": "গড়ে req/s",
  "Peak req / s": "শিখরে req/s",
  "Servers": "server",
  "Storage / year": "storage / বছর",
  "Storage / month": "storage / মাস",
  "Alice’s requests OK": "আরিফের request ঠিক আছে",
  "Survives losing a server": "একটি server হারালে টিকে যায়",
  "Add servers any time": "যেকোনো সময় server যোগ করুন",
  "Cost per request": "প্রতি request-এ খরচ",
  "Cache hit rate": "cache hit rate",
  "Database CPU": "database CPU",
  "Data shown": "দেখানো data",
  "London latency": "London latency",
  "Sydney latency": "Sydney latency",
  "Origin load": "origin load",
  "Joins": "join",
  "Transactions": "transaction",
  "Schema": "schema",
  "Scale out writes": "write scale out",
  "Rows read": "পড়া row",
  "Writes per insert": "প্রতি insert-এ write",
  "Indexes": "index",
  "Read capacity": "read ক্ষমতা",
  "Replica lag": "replica lag",
  "Writes": "write",
  "Leaders": "leader",
  "Term": "term",
  "Redirect time": "redirect সময়",
  "Store lookups": "store lookup",
  "Short codes": "ছোট code",
  "Links kept": "রাখা link",
  "Feed load time": "feed load সময়",
  "Lookups per feed": "প্রতি feed-এ lookup",
  "Feed writes per post": "প্রতি post-এ feed write",
  "Post reaches followers": "post follower-দের কাছে পৌঁছায়",
  "Delivery time": "delivery সময়",
  "Can lose a message": "একটি message হারাতে পারে",
  "Order guaranteed": "ক্রম গ্যারান্টিযুক্ত",
  "Survives a crash": "crash টিকে যায়",
  "Writes / second": "write / সেকেন্ড",
  "Disk writes": "disk write",
  "Reads per lookup": "প্রতি lookup-এ read",
  "Zoom level": "zoom level",
  "Database grows": "database বাড়ে",
  "Through app servers": "app server দিয়ে",
  "Photo load": "photo load",
  "Feedback in": "feedback",
  "Tests cover": "test coverage",
  "Bugs reaching users": "user-এর কাছে পৌঁছানো bug",
  "Commit → production": "commit → production",
  "Deploys that fail": "ব্যর্থ deploy",
  "Time to restore": "restore করতে সময়",
  "Building blocks": "building block",
  "You produce": "আপনি তৈরি করেন",
  "Duplicate ids": "duplicate id",
  "Id size": "id-র আকার",
  "Sorted by time": "সময় ধরে sorted",
  "Depends on": "যার ওপর নির্ভর",
  "Shards": "shard",
  "Writes per shard": "প্রতি shard-এ write",
  "Busiest shard": "সবচেয়ে ব্যস্ত shard",
  "Data per shard": "প্রতি shard-এ data",
  "Servers on ring": "ring-এ server",
  "Keys moved": "সরানো key",
  "Biggest share": "সবচেয়ে বড় ভাগ",
  "Consistent": "consistent",
  "Available": "available",
  "Conflicts": "conflict",
  "Round trips / screen": "প্রতি screen-এ round trip",
  "Downloaded": "download হয়েছে",
  "Screen ready": "screen তৈরি",
  "Unused data": "অব্যবহৃত data",
  "Upload response": "upload response",
  "Backlog": "backlog",
  "Workers": "worker",
  "Lost jobs": "হারানো job",
  "Checkout time": "checkout সময়",
  "Order service calls": "order service-এর কল",
  "Email outage breaks checkout": "email outage checkout ভাঙে",
  "Subscribers": "subscriber",
  "Message delay": "message delay",
  "Requests / user / min": "প্রতি user-এ request / মিনিট",
  "Empty responses": "খালি response",
  "Open connections": "খোলা connection",
  "Availability": "availability",
  "Downtime / year": "downtime / বছর",
  "Single points of failure": "single point of failure",
  "Survives losing": "হারিয়ে টিকে যায়",
  "Runaway script": "নিয়ন্ত্রণহারা script",
  "Real users served": "পরিবেশিত আসল user",
  "Checkouts OK": "checkout সফল",
  "Load on payments": "payment-এ load",
  "Order threads busy": "ব্যস্ত order thread",
  "Time to notice": "টের পেতে সময়",
  "Time to find cause": "কারণ খুঁজতে সময়",
  "Signals": "signal",
  "Seats left": "বাকি আসন",
  "Tickets sold": "বিক্রি হওয়া ticket",
  "Oversold": "বেশি বিক্রি",
  "Ben waits": "Ben অপেক্ষা করে",
  "Deploys / day": "deploy / দিন",
  "A bug takes down": "একটি bug নামিয়ে দেয়",
  "Network hops / page": "প্রতি page-এ network hop",
  "Ops overhead": "ops overhead",
  "Calls to dead instances": "মরা instance-এ কল",
  "Payments instances": "payment instance",
  "How orders finds payments": "orders কীভাবে payments খুঁজে পায়",
  "Trips all-or-nothing": "ভ্রমণ all-or-nothing",
  "Locks held waiting": "অপেক্ষায় ধরে রাখা lock",
  "Results age": "ফলাফলের বয়স",
  "Production DB load": "production DB load",
  "Events / day": "event / দিন",
  "Counts exact": "ঠিক গণনা",
  "If the user table leaks": "user table ফাঁস হলে",
  "Stolen-password logins": "চুরি হওয়া password দিয়ে login",
  "Second factor": "second factor",
  "Others’ data exposed": "অন্যের data উন্মুক্ত",
  "Permission checks": "permission check",
  "Service access": "service access",
  "Encrypted in transit": "transit-এ encrypted",
  "Encrypted at rest": "rest-এ encrypted",
  "Secrets live in": "secret কোথায় থাকে",
  "Users": "user",
  "Requests / s": "request / সেকেন্ড",
  "Errors": "error",
  "Cost / month": "খরচ / মাস",
  "Healthy servers": "সুস্থ server",
  "request": "request",
  "response": "response",
  "slow request": "slow request",
  "heavy request": "ভারী request",
  "Alice’s request": "আরিফের request",
  "write": "write",
  "invalidate": "invalidate",
  "message": "message",
  "poison message": "poison message",
  "server push": "server push",
  "empty response": "খালি response",
  "retry": "retry",
  "telemetry": "telemetry",
  "attacker": "attacker",
  "health check": "health check",
  "failed request": "ব্যর্থ request",
  "Good to know": "জেনে রাখুন",
  "Coming up": "এরপর",
  "Intermediate": "মধ্যম",
  "Trade-off": "Trade-off",
  "fresh": "fresh",
  "stale": "stale",
  "fixed": "fixed",
  "none": "কোনোটিই নয়",
  "per doc": "প্রতি doc",
  "random · whenever": "random · যখন খুশি",
  "sequential log": "sequential log",
  "log + random pages": "log + random page",
  "3–4 pages": "3–4 page",
  "all sequential": "সব sequential",
  "scan: 1 of 40 columns": "scan: 40টি column-এর 1টি",
  "failing": "ব্যর্থ হচ্ছে",
  "64 bits": "64 bit",
  "128 bits": "128 bit",
  "one database": "একটি database",
  "each shard": "প্রতিটি shard",
  "ticket server · every insert": "ticket server · প্রতিটি insert",
  "ticket server · rarely": "ticket server · কদাচিৎ",
  "nothing": "কিছুই নয়",
  "a clock": "একটি ঘড়ি",
  "machine id + clock": "machine id + ঘড়ি",
  "per op": "প্রতি operation",
  "1 of 3": "3-এর 1",
  "1 + a zombie": "1 + একটি zombie",
  "2 for 1 seat": "1 আসনের জন্য 2",
  "+2 GB / day": "+2 GB/দিন",
  "+2 TB / day": "+2 TB/দিন",
  "+1 GB / day": "+1 GB/দিন",
  "2 TB / day relayed": "দিনে 2 TB relay",
  "25%": "25%",
  "4 services": "4টি service",
  "3 services": "3টি service",
  "1 event bus": "1টি event bus",
  "never": "কখনো নয়",
  "up to 2 s": "সর্বোচ্চ 2 s",
  "< 100 ms": "< 100 ms",
  "< 50 ms": "< 50 ms",
  "< 20 ms": "< 20 ms",
  "1 held / user": "প্রতি user-এ 1টি hold",
  "1 per user": "প্রতি user-এ 1টি",
  "20 M at peak": "শিখরে 20 M",
  "26 h": "26 ঘণ্টা",
  "4 h": "4 ঘণ্টা",
  "2 h": "2 ঘণ্টা",
  "1,200/s": "1,200/s",
  "2,000 shed/s": "2,000 shed/s",
  "resting": "resting",
  "40 / 40 payments · rest free": "40 / 40 payment · বাকি ফাঁকা",
  "payments path": "payment পথ",
  "payments → fraud API?": "payment → fraud API?",
  "metrics": "metrics",
  "one feature": "একটি feature",
  "hard-coded IPs": "hard-coded IP",
  "registry": "registry",
  "DNS": "DNS",
  "mesh sidecars": "mesh sidecar",
  "during commit": "commit চলাকালে",
  "2PC": "2PC",
  "eventually": "শেষে",
  "saga": "saga",
  "orchestrator": "orchestrator",
  "events": "event",
  "live": "live",
  "with care": "সাবধানে",
  "all passwords": "সব password",
  "hashes only": "শুধু hash",
  "phishable": "phish করা যায়",
  "nothing usable": "কাজে লাগবে এমন কিছুই নয়",
  "passkey": "passkey",
  "login only": "শুধু login",
  "every request": "প্রতিটি request",
  "app + database": "app + database",
  "central policy": "কেন্দ্রীয় policy",
  "least privilege": "least privilege",
  "outside only": "শুধু বাইরে",
  "source code": "source code",
  "secrets manager": "secrets manager",
  "end-to-end": "end-to-end",
  "what someone clicks": "কেউ কী click করে",
  "whole system": "পুরো system",
  "one service": "একটি service",
  "services · stores · queues": "service · store · queue",
  "classes · tables · states": "class · table · state",
  "class & schema design": "class ও schema design",
  "APIs · events": "API · event",
  "API contract": "API contract",
  "both, top-down": "দুটোই, top-down",
  "the whole, then the risky parts": "পুরোটা, তারপর ঝুঁকিপূর্ণ অংশ",
  "design with deep dives": "deep dive-সহ design",
  "hash · collides": "hash · ধাক্কা খায়",
  "counter · unique": "counter · unique",
  "scrambled · unique": "scrambled · unique",
  "3 TB · partitioned ×3 copies": "3 TB · partitioned ×3 copy",
  "≈ 2 s": "≈ 2 s",
  "1 list + 1 batch": "1টি তালিকা + 1টি batch",
  "1 list + a few": "1টি তালিকা + কয়েকটি",
  "200 · celebrities 0": "200 · celebrity 0",
  "≈ 70 · active only": "≈ 70 · শুধু সক্রিয়",
  "rebuild: 200": "rebuild: 200",
  "2 · one server": "2 · একটি server",
  "8+ min": "8+ মিনিট",
  "1 week": "1 সপ্তাহ",
  "8%": "8%",
  "1 h": "1 h",
  "0 s": "0 s",
  "2 s": "2 s",
  "5 s": "5 s",
  "30 s": "30 s",
  "handshake": "handshake",
  "waiting in queue": "সারিতে অপেক্ষা",
  "cache miss": "cache miss",
  "cache fill / write": "cache fill / write",
  "edge miss → origin": "edge miss → origin",
  "personal page": "ব্যক্তিগত page",
  "full table scan": "full table scan",
  "read": "read",
  "flush / batch": "flush / batch",
  "page read from disk": "disk থেকে page read",
  "write / replication": "write / replication",
  "report query": "report query",
  "moving data / copies": "data / copy সরানো",
  "insert": "insert",
  "id request": "id request",
  "quorum write": "quorum write",
  "write / log entry": "write / log entry",
  "vote request": "vote request",
  "heartbeat": "heartbeat",
  "stale leader’s write": "stale leader-এর write",
  "Ana’s booking": "Ana-র booking",
  "Ben’s booking": "Ben-এর booking",
  "file bytes": "file byte",
  "event / job": "event / job",
  "metadata write": "metadata write",
  "event": "event",
  "replication": "replication",
  "traced request": "trace করা request",
  "prepare": "prepare",
  "commit / step": "commit / ধাপ",
  "compensation": "compensation",
  "event / result": "event / ফলাফল",
  "big scan": "বড় scan",
  "streamed event": "stream event",
  "Alice’s login": "আরিফের login",
  "Alice": "Alice",
  "Eve (outsider)": "Eve (বহিরাগত)",
  "Eve, own data": "Eve, নিজের data",
  "readable by attacker": "attacker পড়তে পারে",
  "encrypted (unreadable)": "encrypted (পড়া যায় না)",
  "test or request": "test অথবা request",
  "build / artifact": "build / artifact",
  "write / click event": "write / click event",
  "abuse": "abuse",
  "pull query": "pull query",
  "post / feed write": "post / feed write",
  "fan-out job": "fan-out job",
  "store write": "store write",
  "lookup": "lookup",
  "push notification": "push notification",
};

/* Hand-fixed replacements for SD_BN.ui labels. */
export const SD_BN_FIXED_UI = {
  resume: "চালিয়ে যান",
};
