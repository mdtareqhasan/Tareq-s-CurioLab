/* Well-Kept Secrets — Bangla step text, chapters 5 (Wi-Fi & the Café)
   and 6 (Logins & Identity). Same shape as bn-steps.js; merged in bn-all.js. */
export const WKS_STEPS_BN_56 = {
  "how-wifi-works": {
    goals: [
      "Wi-Fi কেন ঘরের বাইরের মানুষের কাছেও পৌঁছায়",
      "Beacon, আর একটা ফোন কীভাবে যোগ দেয়",
      "একটা open network কী ফাঁস করে",
      "Wi-Fi দিয়ে ফোন কীভাবে track করা হতো",
      "Random address আর encrypted open network",
    ],
    steps: [
      {
        short: "Radio",
        title: "Wi-Fi হলো radio",
        body: [
          "Alice-এর ফোন আর café-র router radio দিয়ে কথা বলে। Signal-টা সব দিকে ছড়িয়ে যায়, জানালা দিয়ে বাইরে রাস্তায়, আর café-র দরজায় থামে না।",
          "সেই বৃত্তের ভেতরে যে কেউ প্রতিটা frame তুলতে পারে। শোনা কিছু ফেরত পাঠায় না, তাই কেউ বলতে পারে না আপনি সেখানে আছেন।",
        ],
      },
      {
        short: "Beacon",
        title: "Router নিজেকে ঘোষণা করে",
        body: [
          "Default হিসেবে প্রতি সেকেন্ডে প্রায় দশবার, router একটা <b>beacon</b> broadcast করে: network-এর নাম, সেটা কী সমর্থন করে, আর password লাগবে কি না — এমন একটা ছোট frame।",
          "Alice-এর ফোন কাছাকাছি network-এর তালিকা বানায় এই beacon গুলো থেকে। Range-এর মধ্যে প্রতিটা ফোনও সেগুলো শোনে।",
        ],
        changes: ["+ router থেকে beacon"],
      },
      {
        short: "যোগ দেওয়া",
        title: "যোগ দেওয়া",
        body: [
          "Alice “Café Wi-Fi” tapped করে। তার ফোন আর router কয়েকটা ছোট frame বদলাবদলি করে: ফোন জিজ্ঞেস করে, router উত্তর দেয়, ফোন যোগ দিতে চায় আর router হ্যাঁ বলে।",
          "একটা open network-এ এটুকুই। কোনো password নেই আর কোনো key নেই, তাই এরপর প্রতিটা frame ঠিক যেমন পাঠানো হয়েছিল তেমনই বাতাস পেরোয়।",
        ],
        changes: ["+ Alice যোগ দেয়"],
      },
      {
        short: "খোলা বাতাস",
        title: "Eve-কে যোগ দিতে হবে না",
        body: [
          "Eve বাইরের একটা bench-এ laptop নিয়ে বসে আছে। সে কখনো network-এ যোগ দেয় না; তার Wi-Fi card শুধু channel শোনে আর প্রতিটা frame-এর copy রাখে।",
          "একটা open network থেকে সে পায় Alice-এর ফোন কোন site গুলোর সঙ্গে কথা বলছে, আর HTTPS নয় এমন যেকোনো কিছুর পুরো content: আগের module-এর সমস্যা, এখন বাতাসে।",
        ],
        changes: ["+ Eve বাইরে, range-এর মধ্যে"],
      },
      {
        short: "Street View",
        title: "যে গাড়িগুলো শুনত",
        body: [
          "2007 থেকে 2010 পর্যন্ত Google-এর Street View গাড়িগুলো, ছবি তুলতে প্রতিটা রাস্তা চালিয়ে গিয়ে, তারা পাশ দিয়ে যাওয়া open Wi-Fi network গুলো থেকেও data record করে, email আর password-এর টুকরো সহ।",
          "Google May 2010-এ প্রকাশ করে আর 2013 সালে 38টা US state-এর সঙ্গে $7 million-এ নিষ্পত্তি করে। গাড়িগুলো কিছুই ভেঙে ঢোকেনি। Open network পাশ দিয়ে যাওয়া যে কারো কাছে broadcast করে।",
        ],
        changes: ["+ antenna-ওয়ালা একটা গাড়ি"],
      },
      {
        short: "Probe",
        title: "আপনার ফোন আগে চেঁচায়",
        body: [
          "ফোন শুধু beacon-এর অপেক্ষা করে না। পরিচিত network দ্রুত খুঁজতে তারা <b>probe request</b> পাঠায়, আর বছরের পর বছর অনেকগুলো তাদের সংরক্ষিত প্রতিটা network-এর নাম বলত: “Home-Smith?”, “Hotel Lisboa?”, “Office-5G?”।",
          "শুনছে এমন যে কেউ একটা মানুষের জায়গার তালিকা পড়তে পারত, আর public map-এ network-এর নামের সঙ্গে মেলাতে পারত।",
        ],
        changes: ["+ Alice-এর ফোন সংরক্ষিত নাম ডাকে"],
      },
      {
        short: "Device ID",
        title: "একটা সংখ্যা যা আপনাকে অনুসরণ করে",
        body: [
          "প্রতিটা Wi-Fi chip-এর আরও একটা hardware address আছে, একটা <b>MAC address</b>: একটা 48-bit সংখ্যা যা ফোন কিছুতে যোগ দিক বা না দিক, প্রতিটা frame-এ খোলাখুলিভাবে পাঠানো হয়।",
          "এটা ফোনের সারাজীবনের জন্য স্থির ছিল, number plate-এর মতো। একই সংখ্যা দুবার দেখেছে এমন যেকোনো receiver জানত একই ফোন পাশ দিয়ে গেছে।",
        ],
        changes: ["~ ফোনের ID কখনো বদলায় না"],
      },
      {
        short: "Ad bin",
        title: "ফোন গোনা bin গুলো",
        body: [
          "2013 সালে Renew নামের একটা কোম্পানি City of London-এ recycling bin-এ advertising screen বসায়। কিছুতে sensor লাগানো ছিল যা পাশ দিয়ে যাওয়া ফোনের Wi-Fi address log করত, যাতে কোম্পানি একই মানুষ ফিরে আসছে চিনতে পারে।",
          "August 2013-এ press এটা রিপোর্ট করলে, City of London কোম্পানিকে থামতে বলে। কেউ কিছুতে যোগ দেয়নি: তাদের ফোন শুধু নিজেদের ঘোষণা করছিল।",
        ],
        changes: ["+ একটা bin-এ sensor"],
      },
      {
        short: "Random ID",
        title: "সংখ্যা বদলানো ফোন",
        body: [
          "ফোন এখন তাদের address নিজে বানায়। তারা অল্পস্থায়ী random address দিয়ে scan করে, আর Android 10 (2019) আর iOS 14 (2020) যে প্রতিটা network-এ যোগ দেয় তার জন্য আলাদা random address ব্যবহার করে, তাই café আর bin আলাদা সংখ্যা দেখে।",
          "তারা সংরক্ষিত নাম ডাকাও বন্ধ করে বদলে “কে আছে?” জিজ্ঞেস করে। গবেষকরা দেখিয়েছেন frame গুলোর অন্য বিবরণ এখনো কিছু ফোনকে আলাদা করতে পারে, কিন্তু tracking অনেক কঠিন হয়ে গেছে।",
        ],
        changes: ["~ প্রতি network-এ একটা random address", "~ probe-এ কোনো সংরক্ষিত নাম নেই"],
      },
      {
        short: "Enhanced Open",
        title: "একটা open network seal করা",
        body: [
          "Open network এখন encrypt-ও করতে পারে। <b>Wi-Fi Enhanced Open</b> (2018) প্রতিটা ফোন যোগ দেওয়ার সময় একটা key exchange চালায়, তাই কোনো password ছাড়াই প্রতিটা মানুষের নিজের key হয়। Bench-এ থাকা Eve শুধু sealed frame শোনে।",
          "এটা প্রমাণ করতে পারে না router সত্যিই café-র, কারণ যাচাই করার মতো কোনো secret নেই। সেই ফাঁকই café attacker lesson-এর শুরু। HTTPS যেকোনোভাবেই content seal করে।",
        ],
        changes: ["~ প্রতিটা ফোনের নিজের key পায়"],
      },
      {
        short: "Recap",
        title: "Recap",
        body: [
          "Wi-Fi হলো radio, তাই range-এর মধ্যে সবাই যোগ না দিয়েই প্রতিটা frame শোনে। Open network তাদের traffic দিয়ে দিত, আর ফোন তাদের সংরক্ষিত নাম আর সারাজীবনের একটা ID দিয়ে দিত। Random address, শান্ত probe, Enhanced Open আর HTTPS তার বেশির ভাগ বন্ধ করে।",
          "Scorecard: এখানে brute force বা quantum computer-এর attack করার মতো অল্পই আছে। যা বেঁকায় তা হলো পরিচিত নামের যেকোনো network-এ যোগ দেওয়া মানুষ, আর radio frame-এর বিবরণ যা এখনো একটা ফোন চিনতে পারে।",
        ],
      },
    ],
  },
  "wep": {
    goals: [
      "WEP কীভাবে একটা frame encrypt করে",
      "24-bit IV এত তাড়াতাড়ি কেন পুনরাবৃত্ত হয়",
      "Checksum কেন seal নয়",
      "Key নিজে কীভাবে ফাঁস হয়ে গেল",
      "WPA আর WPA2 কী বদলেছে",
    ],
    steps: [
      {
        short: "প্রথম lock",
        title: "প্রথম Wi-Fi lock",
        body: [
          "একটা দোকানের card terminal Wi-Fi-এর উপর দিয়ে back office-এ payment পাঠায়। 1997 সালে প্রথম Wi-Fi standard-এর সঙ্গে একটা lock এসেছিল যাকে বলে <b>WEP</b>, “Wired Equivalent Privacy”: একটা ভাগ করা key, প্রতিটা device-এ লেখা, প্রতিটা frame encrypt করা।",
          "নামটা একটা cable-এর মতো ভালো privacy-র প্রতিশ্রুতি দিত। চার বছরের মধ্যে স্পষ্ট হয়ে গেল WEP অনেক কম দেয়।",
        ],
      },
      {
        short: "Keystream",
        title: "Key byte-এর একটা stream",
        body: [
          "WEP <b>RC4</b> ব্যবহার করে, একটা stream cipher। RC4 key-টাকে random-দেখানো byte-এর লম্বা ধারায়, <b>keystream</b>-এ পরিণত করে, আর প্রতিটা frame bit ধরে ধরে তার সঙ্গে XOR করা হয়।",
          "একই keystream দিয়ে আবার XOR করলে আসলটা ফিরে আসে। সেটা তখনই নিরাপদ থাকে যদি কোনো keystream কখনো দুবার ব্যবহার না হয়, যেমন one-time pad দেখিয়েছে।",
        ],
        changes: ["+ RC4 keystream"],
      },
      {
        short: "IV",
        title: "Keystream বদলানোর একটা সংখ্যা",
        body: [
          "Key একাই RC4-কে খাওয়ালে প্রতিটা frame একই keystream ব্যবহার করত। তাই WEP key-এর সামনে একটা 24-bit <b>initialisation vector</b> (IV) বসায়, প্রতিটা frame-এর জন্য আলাদা একটা, আর receiver keystream পুনর্গঠন করতে পারে বলে IV-টা খোলাখুলিভাবে পাঠায়।",
          "IV বদলালে keystream বদলায়। প্রশ্ন হলো কতগুলো আলাদা IV আছে।",
        ],
        changes: ["+ প্রতিটা frame-এ একটা 24-bit IV"],
      },
      {
        short: "পুনরাবৃত্তি",
        title: "IV শেষ হয়ে যায়",
        body: [
          "24 bit 16,777,216টা IV দেয়। সেটা অনেক মনে হলেও, hashing lesson-এর birthday effect অনুযায়ী মাত্র প্রায় 4,800 frame-এর পর দুটো frame একটা IV ভাগ করার 50% সম্ভাবনা থাকে, ব্যস্ত network-এ কয়েক সেকেন্ড।",
          "একই IV-ওয়ালা দুটো frame একই keystream ব্যবহার করেছে। দুটো ciphertext XOR করলে keystream বাতিল হয়ে যায়, পড়ে থাকে দুটো plaintext একসঙ্গে XOR করা, যা frame-এর জানা অংশগুলো দ্রুত খুলে ফেলে।",
        ],
        changes: ["+ Eve frame জড়ো করছে"],
      },
      {
        short: "ভুয়া seal",
        title: "একটা checksum seal নয়",
        body: [
          "বদলানো frame ধরতে WEP একটা <b>CRC-32</b> যোগ করে, radio noise ধরতে তৈরি একটা checksum, তারপর frame-এর সঙ্গে সেটা encrypt করে। একটা CRC-র কোনো key নেই, আর সেটা কীভাবে বদলায় তা পূর্বানুমেয়: frame-এ কিছু bit উল্টালে CRC-র ঠিক কোন bit গুলো উল্টায় তা হিসাব করে বের করা যায়।",
          "XOR encryption bit উল্টানো সরাসরি পাস করায় বলে, Mallory একটা encrypted frame-এ bit উল্টে তার encrypted CRC ঠিক করে দিতে পারে, key না জেনেই। Tamper seals lesson-এর কথা: একটা seal-এর key লাগবে।",
        ],
        changes: ["~ Mallory উড়ন্ত frame বদলায়"],
      },
      {
        short: "Key ফাঁস",
        title: "Key নিজেই ফাঁস হয়ে যায়",
        body: [
          "August 2001-এ Scott Fluhrer, Itsik Mantin আর Adi Shamir আরও খারাপ কিছু দেখান। WEP সবাই দেখে এমন IV-কে ঠিক key-এর সামনে বসায় বলে, কিছু IV RC4-এর প্রথম output byte গুলোকে key-র একক byte-এর উপর নির্ভরশীল করে তোলে।",
          "সেই frame গুলোর প্রতিটা একটা ছোট ইঙ্গিত দেয়। যথেষ্ট ইঙ্গিত জড়ো করুন আর ভাগ করা key byte ধরে ধরে পড়ে যায়। কয়েক সপ্তাহের মধ্যে এটা করার free tool এসে যায়।",
        ],
        changes: ["~ key সম্পর্কে ইঙ্গিত জমে ওঠে"],
      },
      {
        short: "এক মিনিটে",
        title: "প্রায় এক মিনিটে",
        body: [
          "2007 সালে Erik Tews, Ralf-Philipp Weinmann আর Andrei Pyshkin attack-টা পরিশোধিত করেন: প্রায় 40,000 frame একটা 104-bit WEP key পুনরুদ্ধারের 50% সম্ভাবনা দেয়।",
          "WEP-এর replay করা frame-এর বিরুদ্ধেও কোনো রক্ষা ছিল না, তাই attacker একটা ধরা request আবার পাঠাতে পারে আর network উত্তর দিতে থাকে, চাহিদা অনুযায়ী frame তৈরি করে। পুরো key পুনরুদ্ধারে প্রায় এক মিনিট লাগে।",
        ],
        changes: ["~ একটা replay করা request চাহিদা অনুযায়ী frame বানায়"],
      },
      {
        short: "TJX",
        title: "TJX, 2005",
        body: [
          "July 2005-এ attacker-রা একটা দোকানের WEP-রক্ষিত Wi-Fi দিয়ে ঢুকে পড়ে; Wall Street Journal জানায় সেটা ছিল Minnesota-র St Paul-এর কাছের একটা Marshalls। দোকান থেকে তারা তার parent কোম্পানি TJX-এর কেন্দ্রীয় system-এ পৌঁছায়।",
          "TJX 2007 সালে breach প্রকাশ করলে, প্রায় 18 মাসে চুরি হওয়া 45.7 million card number গোনে। হোতা, Albert Gonzalez, March 2010-এ 20 বছরের কারাদণ্ড পায়।",
        ],
        changes: ["~ car park থেকে head office"],
      },
      {
        short: "WPA, WPA2",
        title: "বদলি গুলো",
        body: [
          "<b>WPA</b> (2003) ছিল পুরনো WEP hardware-এ চলা একটা অস্থায়ী সমাধান: প্রতিটা frame-এর জন্য নতুন key, replay বাতিল করা একটা counter, আর CRC-র বদলে আসল keyed check।",
          "<b>WPA2</b> (2004) RC4-কে AES দিয়ে বদলায় proper authenticated mode-এ, block modes lesson-এর AEAD ধারণা। 2006 সাল থেকে প্রতিটা নতুন Wi-Fi certified device-কে এটা সমর্থন করতে হতো। WEP অবসরে যায়।",
        ],
        changes: ["~ WEP বদলে WPA2"],
      },
      {
        short: "শিক্ষা",
        title: "প্রতিটা ভুল, ইতিমধ্যে এই course-এ",
        body: [
          "WEP-এর একটা ভালো cipher আর একটা check ছিল, তবু ব্যর্থ হলো, সেগুলো কীভাবে একসঙ্গে বসানো হয়েছিল তার কারণে। অনন্য থাকার জন্য খুব ছোট একটা nonce। Seal হিসেবে ব্যবহৃত একটা checksum। Key ফাঁস করে এমন জায়গায় রাখা একটা public মান। Replay-এর বিরুদ্ধে কোনো defense নেই। সবার ভাগ করা একটা key।",
          "প্রতিটাই secret codes module-এর একেকটা শিক্ষা। Cryptography জোড়াজোড়ার জায়গায় math-এর চেয়ে অনেক বেশি ভাঙে।",
        ],
      },
      {
        short: "Recap",
        title: "Recap",
        body: [
          "WEP frame গুলোকে 24-bit IV দিয়ে বেছে নেওয়া একটা RC4 keystream দিয়ে XOR করে। IV গুলো সেকেন্ডের মধ্যে পুনরাবৃত্ত হয়, CRC যে কাউকে frame বদলাতে দেয়, আর কিছু IV key ফাঁস করে যতক্ষণ না প্রায় এক মিনিটে তা পুনরুদ্ধার করা যায়। TJX একটা দোকানের WEP network দিয়ে 45.7 million card number হারায়।",
          "Scorecard: quantum computer বা ভাগ্যবান guess লাগার অনেক আগেই এটা প্রতিটা technical লাইনে ভাঙে, আর প্রতিটা till-এ লেখা একটা key এটাকে আরও বেঁকায়। WPA2 আর AES এটাকে বদলেছে; কোনো device এখনো WEP অফার করলে, সেটা কোনো রক্ষা অফার করে না।",
        ],
      },
    ],
  },
  "wpa2": {
    goals: [
      "Password কীভাবে master key হয়ে ওঠে",
      "চারটা message, আর প্রতিটা কী প্রমাণ করে",
      "Password বাতাস কেন পেরোয় না",
      "Recording দিয়ে Eve এখনো কী করতে পারে",
      "KRACK, আর WPA3 কী বদলায়",
    ],
    steps: [
      {
        short: "একটা password",
        title: "বাড়ির জন্য একটা password",
        body: [
          "Alice-এর home network <b>WPA2-Personal</b> ব্যবহার করে: একটা password, প্রতিটা device-এ লেখা, আর router-এ জমা রাখা।",
          "প্রতিবার তার ফোন connect হলে, ফোন আর router-এর সেই session-এর জন্য নতুন key লাগবে। তাদের বাতাসের উপর দিয়ে, বাইরে Eve শুনতে শুনতে, কখনো password না পাঠিয়েই সেগুলোতে একমত হতে হবে।",
        ],
      },
      {
        short: "Master key",
        title: "Password-কে master key-তে টেনে তোলা",
        body: [
          "প্রথমে, দুই পক্ষই password-কে একটা 256-bit <b>master key</b>-এ পরিণত করে। তারা এটাকে PBKDF2-এর মধ্য দিয়ে চালায়: HMAC-SHA1-এর 4,096 round, network-এর নাম salt হিসেবে মেশানো।",
          "Round গুলো প্রতিটা password guess-কে 4,096 গুণ বেশি কাজ করে তোলে। Salt-এর মানে একটা network নামের জন্য হিসাব করা guess-এর table অন্য নামের বিরুদ্ধে অকেজো।",
        ],
        changes: ["+ প্রতিটা পক্ষে একটা master key"],
      },
      {
        short: "Message 1",
        title: "Message 1: router-এর random সংখ্যা",
        body: [
          "Router <b>4-way handshake</b> শুরু করে একটা নতুন random সংখ্যা, ANonce পাঠিয়ে।",
          "এটা গোপন নয়। এর কাজ এই session-এর key গুলোকে একই password দিয়েও অন্য প্রতিটা session-এর থেকে আলাদা করা।",
        ],
        changes: ["+ ANonce"],
      },
      {
        short: "Message 2",
        title: "Message 2: ফোনের সংখ্যা আর একটা seal",
        body: [
          "ফোন নিজের random সংখ্যা, SNonce বেছে নেয়। এখন এটা session key হিসাব করতে পারে: master key-র সঙ্গে দুটো random সংখ্যা আর দুই device-এর address মেশানো।",
          "এটা SNonce পাঠায় message-এর উপর একটা <b>seal</b> (একটা MIC) সহ, সেই session key-এর অংশ দিয়ে তৈরি। ভুল password-ওয়ালা ফোন এমন seal বানাত যা মিলত না।",
        ],
        changes: ["+ SNonce", "+ session key"],
      },
      {
        short: "Message 3",
        title: "Message 3: router যাচাই করে, উত্তর দেয়",
        body: [
          "Router একই উপকরণ থেকে একই session key হিসাব করে আর ফোনের seal যাচাই করে। মিললে, ফোন password জানে।",
          "এটা <b>group key</b> দিয়ে উত্তর দেয়, প্রতিটা device-এ broadcast-এর জন্য ব্যবহৃত, session key-এর নিচে encrypt করা, প্লাস নিজের seal, যা ফোনকে দেখায় router-ও password জানে।",
        ],
        changes: ["+ group key, sealed"],
      },
      {
        short: "Message 4",
        title: "Message 4: key install",
        body: [
          "ফোন একটা শেষ sealed message দিয়ে নিশ্চিত করে, আর দুই পক্ষই key গুলো install করে। এখন থেকে প্রতিটা frame AES দিয়ে encrypt আর sealed হয়, আর প্রতিটায় একটা counter থাকে, তাই একটা replay করা frame বাতিল হয়।",
          "পরের বার ফোন connect হলে, নতুন random সংখ্যা নতুন session key দেয়।",
        ],
        changes: ["+ প্রতিটা frame-এ AES"],
      },
      {
        short: "কখনো বাতাসে নয়",
        title: "Password কখনো বাতাস পেরোয়নি",
        body: [
          "Eve চারটা message-ই record করেছে: দুটো random সংখ্যা, একটা group key যা সে খুলতে পারে না, আর তিনটা seal। Password, master key আর session key কখনো ভ্রমণ করেনি।",
          "এটা secret codes module-এর tamper-seal ধারণা প্রমাণ হিসেবে ব্যবহৃত: একটা বৈধ seal বানানো দেখায় আপনি key ধরে রেখেছেন, key না দেখিয়েই।",
        ],
      },
      {
        short: "Eve পরীক্ষা করতে পারে",
        title: "Recording এখনো যা অনুমোদন করে",
        body: [
          "কিন্তু Eve-এর কাছে এখন একটা guess <b>যাচাই</b> করার মতো সবকিছু আছে: একটা password guess করুন, টেনে তুলুন, দুটো random সংখ্যা আর address মেশান, seal হিসাব করে তুলনা করুন। একটা মিল মানে guess-টা ঠিক ছিল। সে এটা বাড়িতে, তার hardware যত দ্রুত পারে তত দ্রুত করতে পারে, আর router কখনো জানে না।",
          "আর যে ইতিমধ্যে password জানে, একজন guest বা café গ্রাহক, সে record করা handshake থেকে অন্য মানুষের session key হিসাব করতে পারে। WPA2-Personal-এর কোনো forward secrecy নেই।",
        ],
        changes: ["~ Eve offline guess করে"],
      },
      {
        short: "KRACK",
        title: "KRACK, 2017",
        body: [
          "October 2017-এ Mathy Vanhoef দেখান handshake-কে তার নিজের বিরুদ্ধে ঘোরানো যায়। মাঝখানে থাকা attacker message 3 replay করে; ফোন একই key আবার install করে আর তার frame counter শূন্যে reset করে।",
          "Counter আবার শুরু মানে nonce আবার ব্যবহার, তাই একই keystream পুনরাবৃত্ত হয়, আর frame গুলো decrypt বা replay করা যায়। কিছু Linux আর Android সংস্করণ এমনকি পুরো শূন্যের একটা key install করেছিল। কয়েক সপ্তাহের মধ্যে vendor-রা patch পাঠায়।",
        ],
        changes: ["~ Mallory message 3 replay করে"],
      },
      {
        short: "WPA3",
        title: "WPA3: একটা handshake যা offline পরীক্ষা করা যায় না",
        body: [
          "<b>WPA3-Personal</b> (2018) handshake-এর শুরু বদলায় <b>SAE</b> দিয়ে, একটা password-authenticated key exchange। দুই পক্ষই একটা Diffie–Hellman-ধরনের exchange দিয়ে প্রমাণ করে তারা password জানে যা Eve-কে যাচাই করার মতো কিছুই দেয় না।",
          "এখন প্রতিটা guess-এর সঙ্গে router-এর লাইভ চেষ্টা লাগবে, আর প্রতিটা session key-এর forward secrecy আছে, তাই পরে password জানলেও পুরনো recording খোলে না। নতুন 6 GHz Wi-Fi WPA3 চায়।",
        ],
        changes: ["~ SAE password handshake বদলায়"],
      },
      {
        short: "Recap",
        title: "Recap",
        body: [
          "WPA2-Personal password-কে master key-তে টেনে তোলে, দুটো random সংখ্যা বদলাবদলি করে, আর seal দিয়ে প্রমাণ করে দুই পক্ষই একমত; password কখনো বাতাস পেরোয় না। কিন্তু একটা record করা handshake যে কাউকে offline guess পরীক্ষা করতে দেয়, আর password আছে এমন যে কেউ অন্য মানুষের session খুলতে পারে।",
          "Scorecard: AES encryption টিকে থাকে, এমনকি quantum computer-এর বিরুদ্ধেও। দুর্বল password offline guessing-এ বেঁকে যায়, KRACK দেখায় implementation bug এটাকে বেঁকায়, আর সবার জন্য একটা ভাগ করা password একটা মানুষের সমস্যা। WPA3 প্রথম আর শেষটা ঠিক করে।",
        ],
      },
    ],
  },
  "wifi-cracking": {
    goals: [
      "Eve-কে কী record করতে হবে, আর কোথা থেকে",
      "Offline guessing-এর কেন কোনো গতি সীমা নেই",
      "প্রতিটা ধরনের password কতদিন টিকে",
      "WPS PIN shortcut",
      "লম্বা passphrase আর WPA3",
    ],
    steps: [
      {
        short: "Capture",
        title: "Eve একটা handshake record করে",
        body: [
          "Eve Alice-এর বাড়ির বাইরে গাড়ি থামিয়ে শোনে। যখনই কোনো device network-এ যোগ দেয়, 4-way handshake পাশ দিয়ে যায়, আর শেষ lesson দেখিয়েছে একটা recording-ই password guess পরীক্ষা করতে যথেষ্ট।",
          "তাকে অপেক্ষা করতে হবে না। WPA2 device-কে disconnect বলা management frame গুলো রক্ষা করেনি, তাই একটা forged frame Alice-এর ফোনকে নামিয়ে আবার যোগ দিতে বাধ্য করে, handshake পুনরাবৃত্ত করে।",
        ],
      },
      {
        short: "PMKID",
        title: "Handshake-ও না",
        body: [
          "August 2018-এ Jens Steube, যিনি password-cracking tool hashcat চালান, একটা shortcut খুঁজে পান। কিছু router, সাধারণত access point গুলোর মধ্যে roaming-এর জন্য তৈরি, তাদের একদম প্রথম message-এ একটা <b>PMKID</b> বসায়: master key আর দুই device-এর address থেকে হিসাব করা একটা ছোট seal।",
          "Guess পরীক্ষা করতেও সেটাই যথেষ্ট। Eve-কে শুধু router-কে একটা handshake শুরু করতে বলতে হয়। কোনো ফোন নেই, অপেক্ষা নেই, কোনো forged frame নেই।",
        ],
        changes: ["~ router-এর প্রথম message-ই যথেষ্ট"],
      },
      {
        short: "Offline",
        title: "বাড়িতে guess করা, কোনো সীমা ছাড়া",
        body: [
          "Eve recording-টা বাড়িতে নিয়ে যায় একটা gaming graphics card-এ, একটা RTX 4090। প্রতিটা guess-এর দাম 4,096 round HMAC-SHA1, শেষ lesson-এর টেনে তোলা, কিন্তু একটা GPU হাজার হাজার একসঙ্গে চালায়: প্রতি সেকেন্ডে প্রায় 2.5 million guess।",
          "তার guess করা কেউ দেখে না। তিনবার ভুল চেষ্টার পর কোনো lockout নেই আর Alice-এর router-এ কোনো log নেই। একমাত্র সীমা হলো কতগুলো guess চেষ্টা করার আছে।",
        ],
        changes: ["+ Eve-এর GPU"],
      },
      {
        short: "হিসাব",
        title: "প্রতিটা password কতদিন টিকে",
        body: [
          "সম্ভাব্য password-এর সংখ্যাকে প্রতি সেকেন্ডে 2.5 million দিয়ে ভাগ করুন। প্রতিটা 8-digit সংখ্যা: 40 সেকেন্ড। 8টা ছোট হরফের প্রতিটা password: 26⁸ ≈ 209 billion, প্রায় এক দিন।",
          "দশটা random ছোট হরফ: একটা card-এ প্রায় দুই বছর, বা শতটায় এক সপ্তাহ। দৈর্ঘ্য কাজকে গুণ করে; কয়েকটা বাড়তি অক্ষর কোনো symbol নিয়মের চেয়ে বেশি গুরুত্বপূর্ণ।",
        ],
      },
      {
        short: "রাস্তার survey",
        title: "network-এর একটা রাস্তা",
        body: [
          "2021 সালে security কোম্পানি CyberArk-এর একজন গবেষক, Ido Hoorvitch, তার শহরের রাস্তা হেঁটে প্রায় $50-এর equipment দিয়ে 5,000 network থেকে PMKID সংগ্রহ করেন। ডেস্কে ফিরে তিনি সেগুলোর প্রায় 70% crack করেন।",
          "প্রায় 2,200 ছিল সরলভাবে স্থানীয় mobile phone number, 05-এর পর 8টা digit: 100 million বিকল্প, Eve-এর GPU-তে প্রতিটা 40 সেকেন্ড। ফাঁস হওয়া password-এর একটা তালিকা আরও প্রায় 1,300 crack করে।",
        ],
        changes: ["+ প্রতিবেশীদের network"],
      },
      {
        short: "মানুষের guess",
        title: "মানুষের মতো guess করা",
        body: [
          "Eve password গুলো বর্ণমালা ক্রমে চেষ্টা করে না। সে পুরনো breach থেকে কোটি কোটি আসল password দিয়ে শুরু করে, তারপর মানুষ মানে এমন নিয়ম লাগায়: প্রথম অক্ষর capital করা, একটা সাল যোগ করা, a-কে @ দিয়ে বদলানো।",
          "গবেষকরা ফাঁস হওয়া password-এর উপর neural network-ও train করেছেন মানুষ-দেখানো guess তৈরি করতে, যেমন 2017 সালে PassGAN। এর নিজের লেখকরা খুঁজে পান এটা hashcat-এর নিয়মের মতোই ভালো, ভালো নয়: দুটোই একই অভ্যাস শেখে, আর কেউ বেছে নেয়নি এমন একটা password-এর বিরুদ্ধে কোনোটাই সাহায্য করে না।",
        ],
        changes: ["+ ফাঁস হওয়া তালিকা আর নিয়ম"],
      },
      {
        short: "WPS PIN",
        title: "যে PIN password এড়িয়ে গেল",
        body: [
          "অনেক router <b>WPS</b>-ও অফার করত, sticker-এ ছাপা একটা 8-digit PIN দিয়ে যোগ দেওয়া। December 2011-এ Stefan Viehböck এর ত্রুটি দেখান: শেষ digit একটা checksum, আর router দ্বিতীয় অর্ধেক যাচাই করার আগে PIN-এর প্রথম অর্ধেক নিশ্চিত করে।",
          "তাই attacker-এর első অর্ধেকের জন্য সর্বোচ্চ 10,000 চেষ্টা আর দ্বিতীয়টার জন্য 1,000 লাগে: মোট 11,000, অনলাইনে ঘণ্টায় করা। PIN network-এর আসল password খুলে দেয়, সেটা যত লম্বাই হোক।",
        ],
        changes: ["~ WPS PIN, অর্ধেকে অর্ধেকে যাচাই"],
      },
      {
        short: "লম্বা phrase",
        title: "WPA2-তে ঠিক করো: দৈর্ঘ্য আর randomness",
        body: [
          "WPA2-তে defense হলো এমন একটা password যা কোনো তালিকায় নেই আর যার সম্ভাবনা অনেক বেশি। 7,776-এর একটা তালিকা থেকে random বেছে নেওয়া চারটা শব্দ দেয় 7,776⁴ ≈ 3.7 quadrillion; প্রতি সেকেন্ডে 2.5 million হারে একটা GPU-তে সেটা প্রায় 46 বছর। পাঁচটা শব্দ: লক্ষ লক্ষ বছর।",
          "আর WPS বন্ধ করুন। একটা 8-digit PIN একই দরজা খুলে দিলে একটা লম্বা password বৃথা।",
        ],
        changes: ["~ পাঁচ শব্দের random passphrase", "~ WPS বন্ধ"],
      },
      {
        short: "WPA3",
        title: "সঠিকভাবে ঠিক করো: WPA3",
        body: [
          "WPA3-এর SAE handshake একটা recording-কে পরীক্ষা করার কিছুই দেয় না, তাই প্রতিটা guess-এর সঙ্গে router-এর লাইভ বিনিময় লাগবে, যা বারবার ব্যর্থতা ধীর করে দিতে পারে। Eve-এর GPU-র কাজ করার কিছুই থাকে না।",
          "WPA3 protected management frame-ও বাধ্যতামূলক করে, তাই একটা forged “disconnect” আর Alice-কে network থেকে নামিয়ে দেয় না।",
        ],
        changes: ["~ SAE: guess শুধু online", "~ protected management frame"],
      },
      {
        short: "Dragonblood",
        title: "WPA3-এর প্রাথমিক bug",
        body: [
          "April 2019-এ Mathy Vanhoef আর Eyal Ronen <b>Dragonblood</b> প্রকাশ করেন: প্রাথমিক WPA3 code timing আর memory-access pattern ফাঁস করত যা password-এর ইঙ্গিত দিত, আর WPA2 আর WPA3 পাশাপাশি চালানো network গুলো attacker-কে একটা ফোন WPA2-তে ঠেলে নামাতে দিত।",
          "Standard আর software আপডেট করা হয়। KRACK থেকে শিক্ষা আবার: design ঠিক হতে পারে আর প্রথম implementation গুলো তবু ফাঁস করে।",
        ],
        changes: ["~ transition mode downgrade অনুমোদন করে"],
      },
      {
        short: "Recap",
        title: "Recap",
        body: [
          "একটা record করা WPA2 handshake, বা একটা PMKID, Eve-কে বাড়িতে কোনো সীমা ছাড়া guess করতে দেয়, প্রতি সেকেন্ডে লক্ষ লক্ষ guess-এ। ছোট আর মানুষের password সেকেন্ড থেকে দিনে পড়ে যায়, আর WPS PIN password পুরোপুরি এড়িয়ে যায়। WPA2-তে লম্বা random passphrase আর WPS বন্ধ টিকে থাকে; WPA3 offline guessing পুরোপুরি থামায়।",
          "Scorecard: brute force আর মানুষের অভ্যাস ছোট WPA2 password ভাঙে, AI-আকৃতির guessing মানুষের গুলোকে বেঁকায়, PIN আর Dragonblood-এর মতো bug এটাকে বেঁকায়, আর একটা quantum computer এমন কিছুই যোগ করে না যা একটা GPU ইতিমধ্যে করে না।",
        ],
      },
    ],
  },
  "cafe-mitm": {
    goals: [
      "ভাগ করা password কেন আপনাকে অন্য গ্রাহকদের থেকে রক্ষা করে না",
      "Mallory কীভাবে মাঝখানে ঢুকে পড়ে",
      "Evil twin আর ভুয়া login page",
      "HTTPS এখনো কী রক্ষা করে, আর কী পারে না",
      "দৈনন্দিন fix গুলো",
    ],
    steps: [
      {
        short: "Café",
        title: "একই café, একই network",
        body: [
          "Alice till-এর পাশের board থেকে Wi-Fi password পড়ে যোগ দেয়। টেবিল 4-এ Mallory সহ সবাই-ই দেয়।",
          "শেষ lesson গুলোতে attacker বাইরে ছিল, ঢোকার চেষ্টা করছিল। এখন সে ইতিমধ্যে network-এ আছে, কয়েক মিটার দূরে বসে।",
        ],
      },
      {
        short: "ভাগ করা password",
        title: "Board-এর password",
        body: [
          "WPA2 প্রতিটা ফোনকে নিজের session key দেয়, কিন্তু সেই key তৈরি হয় ভাগ করা master key প্লাস handshake খোলাখুলিভাবে পাঠানো সংখ্যা থেকে। Password জানে আর Alice-এর যোগ দেওয়া record করেছে এমন যে কেউ তার key বের করে ফেলতে পারে।",
          "তাই board-এর password রাস্তাকে বাইরে রাখে, গ্রাহকদের নয়। WPA3-এর handshake এটা ঠিক করে: password জানলে আর অন্য কারো key প্রকাশ পায় না।",
        ],
        changes: ["~ Mallory-ও password জানে"],
      },
      {
        short: "ARP",
        title: "Router কে?",
        body: [
          "Network-এর ভেতরে, Alice-এর ফোন internet-এর জন্য তৈরি সবকিছু router-এর কাছে পাঠায়। সেটা খুঁজতে, ফোন ঘরকে জিজ্ঞেস করে: “192.168.1.1 কার কাছে আছে?” আর যেই উত্তর আসে সেটাই নেয়।",
          "এটাই <b>ARP</b>, 1982 সালে RFC 826 হিসেবে লেখা এমন network-এর জন্য যেখানে প্রতিটা machine-কে বিশ্বাস করা হতো। যেকোনো device উত্তর দিতে পারে, আর উত্তরটা সত্যি কি না কিছুই যাচাই করে না।",
        ],
        changes: ["+ “192.168.1.1 কার কাছে আছে?”"],
      },
      {
        short: "ARP spoofing",
        title: "Mallory router-এর হয়ে উত্তর দেয়",
        body: [
          "Mallory-র laptop Alice-এর ফোনকে বারবার একই উত্তর পাঠায়: “192.168.1.1 আমিই”। এখন Alice যা পাঠায় সব প্রথমে Mallory-র কাছে যায়।",
          "Mallory সেটা আসল router-এর কাছে এগিয়ে দেয় যাতে কিছুই ভাঙা মনে না হয়। Alice কোনো বদল দেখে না, আর Mallory end-to-end sealed নয় এমন যেকোনো কিছু পড়তে আর বদলাতে পারে।",
        ],
        changes: ["~ Alice-এর traffic এখন Mallory-র মধ্য দিয়ে যায়"],
      },
      {
        short: "Evil twin",
        title: "দ্বিতীয় Café Wi-Fi",
        body: [
          "Mallory trick গুলো এড়িয়ে নিজের access point আনতে পারে। তার laptop একই নামের একটা network ঘোষণা করে, Café Wi-Fi, আর সে কাছাকাছি বসে আছে বলে তার signal জোরে।",
          "ফোন network গুলোকে নাম ধরে মনে রাখে। আগে একটা open Café Wi-Fi-তে যোগ দিয়েছে এমন একটা ফোন সেই নামের যেকোনো open network-এ যোগ দেবে, আর একই নামের দুটো open network-কে আলাদা করা যায় না।",
        ],
        changes: ["+ Mallory-র access point, একই নাম"],
      },
      {
        short: "ভুয়া login",
        title: "Login page-টা তারই",
        body: [
          "আসল café network গুলো প্রায়ই online হতে দেওয়ার আগে একটা login page দেখায়। Mallory-রটাও তেমনি: “চালিয়ে যেতে তোমার email বা social media account দিয়ে sign in করো”।",
          "Alice যা লেখে সব Mallory-র কাছে যায়। সে অন্য কোথাও একই password ব্যবহার করলে, Mallory-র কাছে এখন সেটাও আছে।",
        ],
        changes: ["+ Mallory-র login page"],
      },
      {
        short: "বিমানবন্দর",
        title: "বিমানবন্দরে free Wi-Fi",
        body: [
          "2024 সালে পুলিশ একজন মানুষকে তিনটা বিমানবন্দরে আর domestic flight গুলোতে ভুয়া free Wi-Fi network চালানোর অভিযোগ আনে। একটা airline তার একটা plane-এ পাওয়া একটা সন্দেহজনক network রিপোর্ট করেছিল।",
          "Network গুলো email বা social media বিবরণ চাওয়া একটা login page দেখাত। সে দোষ স্বীকার করে, আর November 2025-এ 7 বছর 4 মাস কারাদণ্ড পায়।",
        ],
        changes: [],
      },
      {
        short: "The Hague",
        title: "The Hague-এর বাইরে একটা ভাড়া গাড়ি",
        body: [
          "April 2018-এ Dutch সামরিক গোয়েন্দা Russia-র GRU-এর চারজন অফিসারকে The Hague-এ Organisation for the Prohibition of Chemical Weapons-এর পাশে পার্ক করা একটা hire car-এ থামায়। পেছনে ছিল Wi-Fi equipment, তার antenna একটা jacket-এর নিচে লুকানো আর ভবনের দিকে তাক করা।",
          "তারা বাইরে থেকে OPCW-এর Wi-Fi-তে ঢোকার চেষ্টা করছিল, আর একই দিনে Russia-তে ফিরে পাঠানো হয়। Dutch সরকার 4 October 2018-এ এটা public করে।",
        ],
        changes: ["+ car park-এ একটা গাড়ি"],
      },
      {
        short: "HTTPS",
        title: "HTTPS এখনো যা রক্ষা করে",
        body: [
          "Café-তে ফিরে, Alice-এর banking app আর browser HTTPS ব্যবহার করে, আর bank HSTS ব্যবহার করে। Mallory মাঝখানে আছে, কিন্তু সবকিছু তার কাছে ইতিমধ্যে bank-এর জন্য sealed হয়ে পৌঁছায়।",
          "সে দেখতে পারে Alice কোন site গুলো ভিজিট করে আর কত পাঠায়, কিন্তু কী পাঠায় তা নয়। সে একটা ভুয়া certificate অফার করলে, browser bank-এর বদলে পুরো-page সতর্কতা দেখায়।",
        ],
        changes: ["~ প্রতিটা connection bank-এর জন্য sealed"],
      },
      {
        short: "যেখানে সে জেতে",
        title: "HTTPS যা ঠিক করতে পারে না",
        body: [
          "Mallory তবু জেতে যখন Alice একটা সতর্কতা পেরিয়ে click করে, যখন একটা app certificate ঠিকভাবে যাচাই করে না, যখন একটা দেখতে-একই site-এর নিজের বৈধ certificate থাকে, বা যখন Alice Mallory-র লেখা page-এ লেখে।",
          "November 2014-এ Kaspersky <b>DarkHotel</b> বর্ণনা করে: বিলাসবহুল hotel Wi-Fi-তে, বেছে নেওয়া guest যারা login করত তাদের পরিচিত software-এর update install করতে বলা হতো। Update গুলো ছিল malware।",
        ],
        changes: ["+ একটা ভুয়া update prompt"],
      },
      {
        short: "Fix",
        title: "Fix: network-টা ভাগ করো না",
        body: [
          "সবচেয়ে সহজ fix হলো ভাগ করা network থেকে দূরে থাকা: ফোনের mobile data ব্যবহার করুন, বা এমন একটা VPN যা সবকিছু Alice বিশ্বাস করা একটা server পর্যন্ত seal করে। ফোনকে নিজে থেকে open network-এ যোগ দিতে বারণ করে দিন, আর একটা twin ধরার কিছুই পাবে না।",
          "একটা password manager শুধু আসল site-এই password পূরণ করে, তাই একটা ভুয়া login page কিছুই পায় না। Café গুলোও সাহায্য করতে পারে: WPA3 গ্রাহকদের একে অপরের key বের করা থামায়, আর client isolation তাদের device গুলো একে অপরের সঙ্গে কথা বলা থামায়।",
        ],
        changes: ["~ café Wi-Fi-এর বদলে mobile data", "~ open network-এ auto-join নয়"],
      },
      {
        short: "Recap",
        title: "Recap",
        body: [
          "একটা ভাগ করা network-এ attacker কয়েক মিটার দূরে বসে থাকে। একটা ভাগ করা WPA2 password তাকে অন্য গ্রাহকদের traffic পড়তে দেয়, ARP তাকে router-এর হয়ে উত্তর দিতে দেয়, আর ভুয়া login page-সহ একটা evil twin তাকে কোনো trick ছাড়াই মাঝখানে বসিয়ে দেয়। HTTPS এখনো গুরুত্বপূর্ণ জিনিস seal করে; সেটা থামাতে পারে না একজন ভুল page-এ লেখা মানুষকে।",
          "Scorecard: brute force আর quantum computer কোনো ভূমিকা রাখে না, certificate যাচাই এড়িয়ে যাওয়া app এটাকে বেঁকায়, আর সতর্কতা পেরিয়ে click করা আর ভুয়া page-এ লেখা মানুষ এটাকে ভাঙে।",
        ],
      },
    ],
  },
  "password-storage": {
    goals: [
      "Site গুলোর কেন আপনার password রাখা উচিত নয়",
      "Salt কী করে, আর কী করে না",
      "Password hash কেন ধীর হওয়া উচিত",
      "আপনার পক্ষে এখনো যা গুরুত্বপূর্ণ",
    ],
    steps: [
      {
        short: "Login",
        title: "Site কী রাখে?",
        body: [
          "Alice একটা দোকানে password tulip-river-42 দিয়ে signup করে। পরের সপ্তাহে সে আবার লেখে, আর site-কে ঠিক করতে হয় সেটা মিলছে কি না।",
          "তাই site একটা password table-এ কিছু রাখে। সেটা যা রাখে তা ঠিক করে সেই দিন কী ঘটবে যেদিন সেই table চুরি হবে, আর বড় table চুরি হয়ই।",
        ],
      },
      {
        short: "Plain text",
        title: "Password-টাই রাখা",
        body: [
          "সবচেয়ে সহজ table প্রতিটা password যেমন লেখা তেমন জমা রাখে। December 2009-এ একজন attacker একটা SQL injection bug ব্যবহার করে RockYou-এর table copy করে, social media app-এর এক নির্মাতা: 32 million password, সব plain text-এ।",
          "Crack করার কিছুই দরকার হয়নি। তালিকাটা তারপর থেকে প্রায় প্রতিটা password guesser-এর শুরু হয়ে ওঠে, আর তার সবচেয়ে সাধারণ entry, 123456, প্রায় 290,000 মানুষ ব্যবহার করত।",
        ],
        changes: ["+ Mallory, table-এর একটা copy হাতে"],
      },
      {
        short: "Hash করো",
        title: "Password-এর বদলে একটা fingerprint রাখো",
        body: [
          "Module 02-এর hash স্পষ্ট সমস্যাটা ঠিক করে। Site password-এর hash জমা রাখে, আর login-এ Alice যা লেখে তা hash করে দুটো fingerprint তুলনা করে।",
          "একটা hash পেছনে চালানো যায় না, তাই একটা চুরি হওয়া table password নয়, fingerprint দেখায়। কিন্তু যে কেউ একটা guess hash করে দেখতে পারে সেটা মিলছে কি না।",
        ],
        changes: ["~ table-এ hash আছে"],
      },
      {
        short: "Lookup table",
        title: "প্রতিটা guess একবার hash করো, চিরদিন ব্যবহার করো",
        body: [
          "একই password সবসময় একই hash দেয়। তাই একজন attacker লক্ষ লক্ষ সাধারণ password একবার hash করে, ফলাফল রেখে দেয়, আর প্রতিটা চুরি হওয়া hash মুহূর্তে lookup করতে পারে। 123456-ওয়ালা প্রতিটা ব্যবহারকারীর table-এ একই লাইন আছে।",
          "June 2012-এ 6.5 million LinkedIn password hash online পোস্ট হয়: SHA-1, কিছু যোগ না করে। বেশির ভাগ কয়েক দিনের মধ্যে crack হয়। 2016-এ একই breach-এর বাকি অংশ ভেসে ওঠে: প্রায় 117 million।",
        ],
        changes: ["~ একটা lookup একটা password-এর প্রতিটা copy crack করে"],
      },
      {
        short: "Salt",
        title: "একটা salt যোগ করো",
        body: [
          "একটা <b>salt</b> হলো প্রতিটা ব্যবহারকারীর জন্য বানানো একটা random মান, তাদের hash-এর পাশে জমা রাখা। Site salt প্লাস password hash করে, তাই Alice আর Bob আলাদা hash পায় এমনকি দুজনে 123456 বেছে নিলেও।",
          "16টা random byte-এ 2¹²⁸ সম্ভাব্য salt থাকে, তাই আগে বানানো কোনো table মিলতে পারে না। একটা salt যা করে না তা হলো একজনের password guess করা ধীর করে দেওয়া।",
        ],
        changes: ["~ প্রতিটা ব্যবহারকারীর জন্য একটা random salt"],
      },
      {
        short: "GPU",
        title: "Hash দ্রুত হওয়ার জন্য তৈরি",
        body: [
          "SHA-256 file দ্রুত fingerprint করার জন্য design করা হয়েছিল, আর একটা gaming graphics card হাজার হাজার copy একসঙ্গে চালায়: একটা RTX 4090-এ প্রতি সেকেন্ডে প্রায় 22 billion guess।",
          "8টা ছোট হরফের প্রতিটা password হলো 26⁸ ≈ 209 billion guess: salt-যুক্ত প্রতিটা hash-এর জন্য দশ সেকেন্ডের নিচে। একটা salt Mallory-কে প্রতিটা ব্যবহারকারী আলাদা guess করতে বাধ্য করে, কিন্তু প্রতিটাই তার কাজ প্রায় কমায় না।",
        ],
        changes: ["+ Mallory-র GPU"],
      },
      {
        short: "Adobe",
        title: "Encrypt মানেই hash নয়",
        body: [
          "October 2013-এ Adobe প্রায় 153 million record হারায়। Adobe নিশ্চিত করে password গুলো hash নয়, 3DES দিয়ে encrypted ছিল; গবেষকরা দেখান সেটা একটা single key দিয়ে ECB mode ব্যবহার করত, তাই একই password সবসময় একই ciphertext দিত।",
          "পাশে বসে ছিল ব্যবহারকারীদের password hint plain text-এ। একটা ciphertext-এর প্রতিটা hint জড়ো করুন (“1 থেকে 6”, “সংখ্যা”, “সচরাচরটা”) আর crossword-এর মতো password নিজে সমাধান হয়ে যায়।",
        ],
        changes: ["~ encryption, কোনো salt নেই, hint খোলাখুলিভাবে"],
      },
      {
        short: "Slow hash",
        title: "প্রতিটা guess ব্যয়বহুল করো",
        body: [
          "একটা password hash-এর ইচ্ছে করে ধীর হওয়া উচিত। <b>bcrypt</b> (1999) একটা নির্দিষ্ট সংখ্যাবার ইচ্ছে করে ব্যয়বহুল setup চালায়; তার cost factor-এর প্রতিটা ধাপ কাজ দ্বিগুণ করে।",
          "10 cost-এ একই GPU-র প্রতি সেকেন্ডে মাত্র প্রায় 5,700 guess সামলানো উচিত 22 billion-এর বদলে। Alice login-এ একবার সেকেন্ডের ভগ্নাংশ অপেক্ষা করে; Mallory প্রতিটা guess-এর জন্য ততক্ষণ অপেক্ষা করে।",
        ],
        changes: ["~ bcrypt, cost 10"],
      },
      {
        short: "Argon2",
        title: "প্রতিটা guess-কে memory দরকার করো",
        body: [
          "একটা GPU-র হাজার হাজার core আছে কিন্তু প্রতিটার জন্য অল্প memory। <b>Argon2</b>, যা 2015 সালে Password Hashing Competition জিতেছিল, প্রতিটা guess-কে একটা memory block ভরে আবার পড়তে বাধ্য করে, একটা সাধারণ setting-এ 19 MiB।",
          "পাশাপাশি হাজার হাজার guess-এর জন্য দশক gigabyte লাগবে, তাই GPU-র সুবিধা বেশির ভাগই অদৃশ্য হয়ে যায়। Argon2id আজ সাধারণ প্রথম পছন্দ, bcrypt এখনো গ্রহণযোগ্য।",
        ],
        changes: ["~ Argon2id: প্রতি guess-এ 19 MiB"],
      },
      {
        short: "মানুষ",
        title: "Slow 123456 বাঁচায় না",
        body: [
          "Mallory কখনো aaaaaaaa-তে শুরু করে না। সে প্রথমে ফাঁস হওয়া তালিকা চেষ্টা করে, জনপ্রিয়তার ক্রমে, তারপর একই শব্দ সাধারণ বদল সহ। bcrypt-এর বিরুদ্ধেও সে প্রতি ব্যবহারকারীর জন্য প্রতি সেকেন্ডে কয়েক হাজার চেষ্টা পায়।",
          "123456 বা Summer2026!-এর জন্য সেটাই যথেষ্ট। একটা slow hash ভালো password রক্ষা করে; ইতিমধ্যে প্রতিটা তালিকায় আছে এমন গুলোকে বাঁচাতে পারে না। আর অন্য একটা site-এ ব্যবহৃত password শুধু ততটাই নিরাপদ, যতটা সেই site-এর table।",
        ],
        changes: [],
      },
      {
        short: "Breach যাচাই",
        title: "ইতিমধ্যে ফাঁস হওয়া password প্রত্যাখ্যান করো",
        body: [
          "ভালো site এখন নতুন password গুলোকে ইতিমধ্যে ফাঁস হওয়া কোটিতে যাচাই করে। Have I Been Pwned-এর service দিয়ে site শুধু password-এর SHA-1 hash-এর প্রথম 5টা অক্ষর পাঠায় আর মেলে এমন তালিকা নিজে যাচাই করে, তাই password কখনো বেরোয় না।",
          "US government system-এর NIST নিয়ম (2025) এখন একই বলে: breach তালিকার বিরুদ্ধে যাচাই করুন, একা ব্যবহৃত password-এর জন্য অন্তত 15টা অক্ষর চান, আর symbol বা নিয়মিত বদল বাধ্য করা বন্ধ করুন, যা মানুষকে পূর্বানুমেয় pattern-এ ঠেলে দেয়।",
        ],
        changes: ["~ signup-এ ফাঁস হওয়া password প্রত্যাখ্যান"],
      },
      {
        short: "Recap",
        title: "Recap",
        body: [
          "একটা site-এর salt-যুক্ত, ইচ্ছে করে ধীর hash জমা রাখা উচিত: কখনো password নয়, কখনো উল্টানো যায় এমন কিছু নয়। Salt lookup table থামায়, bcrypt আর Argon2 প্রতি সেকেন্ডে কোটি guess-কে হাজারে পরিণত করে, আর breach যাচাই প্রতিটা guesser প্রথমে চেষ্টা করা password গুলো table-এর বাইরে রাখে।",
          "Scorecard: দ্রুত hash brute force-এ ভাঙে অথচ ধীর গুলো টিকে থাকে, অসতর্ক জমা এটাকে বেঁকায়, ফাঁসের উপর train করা guesser এটাকে বেঁকায়, আর 123456 বেছে নেওয়া বা একটা password আবার ব্যবহার করা মানুষ এটাকে ভাঙে।",
        ],
      },
    ],
  },
  "sessions-cookies": {
    goals: [
      "Session cookie কী, আর কেন চুরি করা মূল্যবান",
      "Cookie ফাঁসের তিন উপায়, আর দুটো থামানো flag",
      "অন্য একটা site কীভাবে Alice-এর cookie না দেখেই ব্যবহার করতে পারে",
      "Signed token, আর একটা device-এর সঙ্গে বাঁধা cookie",
    ],
    steps: [
      {
        short: "মনে রাখা",
        title: "Bank Alice-কে মনে রাখে",
        body: [
          "Web ভুলে যায়: প্রতিটা request নিজে থেকে আসে। তাই Alice login করার পর, bank তার browser-কে একটা <b>session ID</b> দেয়, একটা লম্বা random সংখ্যা, একটা <b>cookie</b>-তে জমা রাখা।",
          "তার browser প্রতিটা request-এর সঙ্গে cookie ফেরত পাঠায়, আর bank সেটা lookup করে: এটাই Alice। সপ্তাহের পর সপ্তাহ তাকে আবার password লিখতে হয় না।",
        ],
      },
      {
        short: "Cookie-টাই Alice",
        title: "যার হাতে এটা, সেই Alice",
        body: [
          "Bank কখনো জিজ্ঞেস করে না একটা cookie কীভাবে এল। যে কেউ 7f3a9c… পাঠায় সেই Alice, কোনো password ছাড়া আর কোনো second factor ছাড়া, যতক্ষণ session টিকে থাকে।",
          "সেটা cookie-কে Mallory-র কাছে password-এর চেয়ে বেশি মূল্যবান করে: এটা দরজার প্রতিটা যাচাই এড়িয়ে যায়। বাকি lesson হলো এটা ফাঁসের উপায়গুলো, আর fix গুলো।",
        ],
        changes: ["+ Mallory, cookie-এর একটা copy হাতে"],
      },
      {
        short: "Guess",
        title: "Guess করার জন্য অনেক বেশি",
        body: [
          "Session ID গুনে গুনে বাড়লে, Mallory login করে 1003 পেয়ে 1002 আর 1004 চেষ্টা করতে পারত। তাই সেগুলো random: 128 bit দেয় 2¹²⁸ ≈ 3.4 × 10³⁸ সম্ভাবনা।",
          "মহাবিশ্বের বয়স ধরে প্রতি সেকেন্ডে এক billion guess তাদের প্রায় 10²⁶ কভার করে। ID guess করা যায় না, তাই Mallory-কে আসল একটা নিতে হবে।",
        ],
        changes: ["~ 128টা random bit"],
      },
      {
        short: "Secure",
        title: "শুধু HTTPS-এর উপর",
        body: [
          "Module 04 দেখিয়েছে Firesheep 2010 সালে café Wi-Fi থেকে cookie copy করেছিল, কারণ site গুলো সেগুলো plain HTTP-এর উপর পাঠাত। একটা unencrypted request-ই cookie দিয়ে দেওয়ার জন্য যথেষ্ট।",
          "<b>Secure</b> flag browser-কে বলে এই cookie শুধু HTTPS-এর উপর পাঠাতে। HSTS সহ, এটা চড়ার মতো কোনো plain request-ই নেই।",
        ],
        changes: ["~ Secure: শুধু HTTPS"],
      },
      {
        short: "HttpOnly",
        title: "Script-এর নাগালের বাইরে",
        body: [
          "Mallory bank-এর page-এর ভেতরে তার নিজের script চালাতে পারলে (cross-site scripting, পরের module-এ), সেই script page-এর cookie গুলো পড়ে তার কাছে পাঠিয়ে দিতে পারে।",
          "<b>HttpOnly</b> flag cookie-টা page-এর script থেকে লুকায়। Browser এখনো bank-এ সেটা পাঠায়, কিন্তু কোনো script সেটা পড়তে পারে না।",
        ],
        changes: ["~ HttpOnly: কোনো script পড়তে পারে না"],
      },
      {
        short: "Malware",
        title: "Computer থেকে copy করা",
        body: [
          "Mallory-র program Alice-এর computer-এ চললে কোনো flag সাহায্য করে না। “Infostealer” malware browser-এর file থেকে সরাসরি cookie copy করে বাড়িতে পাঠিয়ে দেয়।",
          "March 2023-এ Linus Tech Tips-এর YouTube channel গুলো এভাবে দখল হয়: একজন employee sponsorship offer মনে হওয়া কিছু খোলে, আর চুরি হওয়া session cookie password আর two-factor দুটোই এড়িয়ে যায়।",
        ],
        changes: ["+ Alice-এর computer-এ malware"],
      },
      {
        short: "Fixation",
        title: "Mallory-র বেছে নেওয়া একটা session",
        body: [
          "Mallory পেছন থেকেও কাজ করতে পারে। সে bank থেকে একটা session ID নেয়, তারপর Alice-কে এমন একটা link পাঠায় যা তার browser-কে সেটা ব্যবহার করতে বাধ্য করে। Alice login করে, আর bank একই ID রেখে দিলে, Mallory এখন Alice-এর account-এও আছে।",
          "Fix একটা নিয়ম: কেউ login করলে, পুরনো ID ফেলে নতুন একটা দিন।",
        ],
        changes: ["~ প্রতিটা login-এ নতুন session ID"],
      },
      {
        short: "CSRF",
        title: "Alice-এর cookie-র উপর চড়ে",
        body: [
          "Mallory-কে copy লাগবেই এমন নয়। Alice Mallory-র বিড়াল নিয়ে page ভিজিট করে, যা নীরবে তার browser-কে bank-এ “transfer £500 to Mallory” পাঠাতে বাধ্য করে। Browser Alice-এর cookie যোগ করে, যেমন bank-এর প্রতিটা request-এ করে।",
          "এটাই <b>cross-site request forgery</b>। 2008 সালে Princeton-এর William Zeller আর Edward Felten এটা ING Direct-এ দেখান, যেখানে একটা forged request একজন গ্রাহকের account থেকে টাকা সরিয়ে নিতে পারত।",
        ],
        changes: ["+ Mallory-র web page"],
      },
      {
        short: "SameSite",
        title: "অন্য site-এর request-এর জন্য নয়",
        body: [
          "<b>SameSite</b> flag browser-কে বলে অন্য site শুরু করা request-এ cookie যোগ না করতে, Alice সাধারণ link অনুসরণ করলে ছাড়া। Chrome 2020 সালে Lax setting default করে।",
          "Bank দ্বিতীয় যাচাই যোগ করে: প্রতিটা আসল form-এ একটা random token থাকে যা Mallory-র page পড়তে পারে না, তাই তার forged form সেটা ছাড়াই আসে আর বাতিল হয়।",
        ],
        changes: ["~ SameSite=Lax", "~ প্রতিটা form-এ একটা token"],
      },
      {
        short: "Token",
        title: "Lookup-এর বদলে signed token",
        body: [
          "কিছু site lookup table বাদ দেয়: bank একটা ছোট বিবৃতি sign করে (“এটাই Alice, 18:00 পর্যন্ত”) আর browser সেটা বহন করে, প্রায়ই একটা JSON Web Token হিসেবে। Bank-এর যেকোনো server signature যাচাই করতে পারে।",
          "খারাপ দিক: একটা signed token মেয়াদ শেষের আগে বাতিল করা যায় না, তাই সেটা অল্প সময়ের হতে হয়। আর 2015 সালে কয়েকটা জনপ্রিয় library “alg: none” চিহ্নিত, unsigned token-ও বৈধ হিসেবে মেনে নেয়।",
        ],
        changes: ["~ একটা signed token, 15 মিনিট"],
      },
      {
        short: "Device-bound",
        title: "যে cookie ভ্রমণ করবে না",
        body: [
          "বাকি fix গুলো একটা copy-র মূল্য সীমিত করে: ছোট session, আর বড় কিছু, যেমন নতুন payee, করার আগে আবার জিজ্ঞাসা করা।",
          "Google-এর <b>Device Bound Session Credentials</b>, 2024 সালে ঘোষিত আর 2026 সালে Chrome for Windows-এ চালু, আরও এগিয়ে যায়: browser প্রমাণ করে computer-এর security chip-এ একটা key ধরে রেখেছে, তাই অন্য machine-এ copy করা একটা cookie মিনিটের মধ্যে কাজ করা বন্ধ করে দেয়।",
        ],
        changes: ["~ session chip-এর একটা key-এর সঙ্গে বাঁধা"],
      },
      {
        short: "Recap",
        title: "Recap",
        body: [
          "একটা session cookie Alice login-এর পর তার হয়ে দাঁড়ায়, তাই password-এর বদলে সেটাই attack হয়। Random 128-bit ID guess করা যায় না, Secure আর HttpOnly এটাকে wire থেকে আর script থেকে দূরে রাখে, login-এ নতুন ID fixation থামায়, SameSite আর form token forgery থামায়, আর device binding copy গুলোকে অমূল্য করে দেয়।",
          "Scorecard: brute force আর quantum computer কোথাও পৌঁছায় না, অনুপস্থিত flag আর অসতর্ক token এটাকে বেঁকায়, আর Alice নিজে চালানো malware এটাকে সবচেয়ে বেশি বেঁকায়।",
        ],
      },
    ],
  },
  "phishing-2fa": {
    goals: [
      "Text message কেন সবচেয়ে দুর্বল second factor",
      "একটা ভুয়া page কীভাবে real time-এ code হারায়",
      "Security key কেন phish করা যায় না",
      "প্রতিটা factor-এর পাশ কাটানোর উপায়: help desk",
    ],
    steps: [
      {
        short: "দুটো factor",
        title: "Password যথেষ্ট নয়",
        body: [
          "Password breach থেকে ফাঁস হয়, guess করা হয়, আর ভুল page-এ লেখা হয়। তাই bank দ্বিতীয় একটা জিনিস চায়: Alice-এর <b>আছে</b> এমন কিছু, সাধারণত তার ফোন, তার <b>জানা</b> কিছুর উপরে।",
          "তাহলে একা চুরি হওয়া password Mallory-কে কোথাও পৌঁছাতে দেবে না। এই lesson হলো প্রতিটা ধরনের second factor সেই প্রতিশ্রুতি কতটা রাখে।",
        ],
      },
      {
        short: "SMS code",
        title: "Text message-এ একটা code",
        body: [
          "সবচেয়ে সহজ second factor: password-এর পর, bank Alice-কে লিখতে একটা 6-digit code text করে। একটা guess-এর সম্ভাবনা 1,000,000-এ 1, আর bank কয়েক চেষ্টাই অনুমোদন দেয়।",
          "Alice-এর password হাতে Mallory-র এখন Alice-এর ফোনও লাগবে, বা অন্তত তার ফোন নম্বর। সেটাই দুর্বল জায়গা প্রমাণিত হয়।",
        ],
        changes: ["+ text message-এ একটা code"],
      },
      {
        short: "SIM swap",
        title: "ফোন নম্বর নিয়ে নেওয়া",
        body: [
          "একটা ফোন নম্বর ফোনের নয়, mobile carrier-এর। Mallory carrier-কে ডাকে, Alice সেজে, আর নতুন SIM card-এ তার নম্বর চায়। এখন Alice-এর text গুলো, code সহ, Mallory-র ফোনে আসে।",
          "30 August 2019-এ attacker-রা Twitter-এর নিজের chief executive, Jack Dorsey-এর Twitter account-এর সঙ্গে যুক্ত ফোন নম্বর hijack করে, আর Twitter-এর tweet-by-text feature ব্যবহার করে সেখান থেকে আপত্তিকর tweet পোস্ট করে।",
        ],
        changes: ["~ Alice-এর নম্বর, Mallory-র SIM-এ"],
      },
      {
        short: "Authenticator",
        title: "ফোনে বানানো code",
        body: [
          "একটা <b>authenticator app</b>-এর কোনো ফোন network লাগে না। Alice যখন সেটা সেট আপ করে, bank আর app একবার একটা secret ভাগ করে, QR code দিয়ে। এরপর, দুটোই secret আর ঘড়ি থেকে code হিসাব করে।",
          "প্রতি 30 সেকেন্ডে: code = HMAC(secret, বর্তমান 30-সেকেন্ড গণনা), সাধারণত 6 digit। Alice-এর নম্বর সরালে Mallory কিছুই পায় না, কারণ code কখনো text দিয়ে যায় না।",
        ],
        changes: ["~ text-এর বদলে একটা authenticator app"],
      },
      {
        short: "Real-time",
        title: "সবকিছু এগিয়ে দেওয়া একটা ভুয়া page",
        body: [
          "Mallory Alice-কে bank-login.example-এ একটা link text করে, bank-এর page-এর একটা copy, নিজের padlock সহ। Alice তার password আর code লেখে; Mallory-র server সেগুলো সেকেন্ডের মধ্যে আসল bank-এ লিখে দেয়, code মেয়াদ শেষের আগে, আর session cookie রেখে দেয়।",
          "August 2022-এ এটা Twilio আর অনেক অন্য কোম্পানির employee-কে ধরে: Group-IB গুনে দেখে একই campaign-এ 130-এর বেশি সংস্থা আক্রান্ত।",
        ],
        changes: ["+ Mallory-র ভুয়া login page"],
      },
      {
        short: "Push",
        title: "ফোনে অনুমোদন করো",
        body: [
          "Code লেখা একটা ঝামেলা, তাই অনেক service বদলে একটা <b>push prompt</b> পাঠায়: bank-এর app পপ আপ করে “Sign in? Approve or Deny”, আর একটা tap login শেষ করে।",
          "Alice-এর জন্য দ্রুততর। এর মানেও হলো সিদ্ধান্তটা যেই prompt-ই আসুক তার উপর একটা single tap, যিনিই ঘটিয়েছেন না কেন।",
        ],
        changes: ["~ code-এর বদলে একটা push prompt"],
      },
      {
        short: "Push fatigue",
        title: "হ্যাঁ না বলা পর্যন্ত জিজ্ঞেস করো",
        body: [
          "Password দিয়ে, Mallory prompt-এর পর prompt ঘটাতে পারে, গভীর রাতে। September 2022-এ একজন attacker Uber-এর একজন contractor-এর সঙ্গে এটা করে, আর attacker-এর নিজের ভাষ্যে, WhatsApp-এ Uber IT সেজে message করে বলে prompt গুলো থামবে একটা মানলেই।",
          "Contractor শেষমেশ Approve tap করে, আর attacker Uber-এর system-এর ভেতরে ছিল। Uber বলেছিল তারা বিশ্বাস করে attacker Lapsus$ group-এর সঙ্গে যুক্ত।",
        ],
        changes: ["+ prompt-এর পর prompt"],
      },
      {
        short: "Number matching",
        title: "Screen-এর সংখ্যাটা লেখো",
        body: [
          "Number matching অন্ধ অনুমোদন থামায়: login screen দুটো digit দেখায়, আর ফোন Alice-কে সেগুলো লিখতে বলে। যে prompt সে শুরু করেনি তার সামনে কোনো সংখ্যা নেই। Microsoft May 2023-এ তার Authenticator app-এ এটা বাধ্যতামূলক করে।",
          "সবকিছু লাইভ relay করা ভুয়া page এটা থামায় না: Mallory শুধু Alice-কে সংখ্যাটা দেখায়।",
        ],
        changes: ["~ number matching"],
      },
      {
        short: "Security key",
        title: "একটা key যা address যাচাই করে",
        body: [
          "একটা <b>security key</b> Alice-কে copy করার মতো কিছু দেখায় না। Browser তাকে বলে কোন site জিজ্ঞেস করছে, আর key সেই address-এর সঙ্গে একটা নতুন challenge sign করে, ঠিক ওই site-এর জন্য বানানো একটা key pair ব্যবহার করে।",
          "Mallory-র page-এ address হলো bank-login.example। Key-এর ওই site-এর জন্য কিছুই নেই, আর relay করা signature-ও ভুল address-এর নাম বলে, তাই আসল bank সেটা বাতিল করে।",
        ],
        changes: ["~ একটা security key, site-এর address-এর সঙ্গে বাঁধা"],
      },
      {
        short: "Cloudflare",
        title: "একই attack, একই সপ্তাহ",
        body: [
          "Twilio-কে আঘাত করা campaign Cloudflare-কেও লক্ষ্য করে। তিনজন Cloudflare employee ভুয়া page-এ তাদের password লিখেছিলেন, কিন্তু কোম্পানি security key ব্যবহার করত, আর attacker আর এগোতে পারেনি।",
          "Google একই খুঁজে পেয়েছিল: early 2017 থেকে তার 85,000-এর বেশি employee-এর জন্য security key চাওয়ার পর, তাদের work account দখলের কোনো রিপোর্ট পাওয়া যায়নি।",
        ],
        changes: [],
      },
      {
        short: "Help desk",
        title: "প্রতিটা factor-এর পাশ কাটানোর উপায়",
        body: [
          "প্রতিটা factor-এর একটা reset আছে: মানুষ ফোন আর key হারায়, আর কাউকে তাদের আবার ঢুকতে দিতে হয়। September 2023-এ attacker-রা বলেছিল তারা LinkedIn-এ একজন MGM Resorts employee-কে খুঁজে পেয়ে, তারা সেজে MGM-এর IT help desk-এ ডেকে, কথা বলে account-এ ঢুকে গেছে।",
          "Hotel system গুলো কোম্পানি জুড়ে নেমে যায়, আর MGM US regulator-দের বলে এটি তাদের quarterly earnings-এ প্রায় $100 million আঘাত আশা করছে। Recovery-তে login-এর মতোই শক্তিশালী যাচাই লাগবে।",
        ],
        changes: ["+ help desk-এ একটা call"],
      },
      {
        short: "Ranking",
        title: "সব second factor সমান নয়",
        body: [
          "যেকোনো second factor কোনোটার চেয়ে ভালো: এটা চুরি হওয়া password-এর attack গুলো থামায় যা অনেক দূর সবচেয়ে সাধারণ। কিন্তু শুধু site-এর address যাচাই করা factor গুলোই real-time ভুয়া page থামায়।",
          "Text message SIM swap-এও ব্যর্থ হয়, code আর push prompt relay-এ ব্যর্থ হয়, আর প্রতিটাই শুধু ততটাই শক্তিশালী, যতটা তার reset প্রক্রিয়া।",
        ],
        changes: [],
      },
      {
        short: "Recap",
        title: "Recap",
        body: [
          "একটা second factor চুরি হওয়া password-কে dead end-এ পরিণত করে, কিন্তু SIM swap দিয়ে text ঘুরিয়ে দেওয়া যায়, ভুয়া page দিয়ে code আর prompt real time-এ relay করা যায়, আর ক্লান্তি থেকে push prompt অনুমোদন করা যায়। Security key আর passkey site-এর address যাচাই করে, তাই একটা ভুয়া page কিছুই পায় না, আর help desk হয়ে ওঠে লক্ষ্য।",
          "Scorecard: brute force, quantum computer, bug আর AI এটাকে প্রায় ছোঁয় না; ভুয়া page-এ code লেখা, prompt অনুমোদন করা, আর ফোনে account reset করা মানুষ এটাকে ভাঙে।",
        ],
      },
    ],
  },
  "passkeys": {
    goals: [
      "Passkey কী, আর site কী রাখে",
      "চুরি হওয়া database আর ভুয়া page দুটোই কেন কিছু পায় না",
      "Synced passkey আর অন্য device-এ sign in",
      "দুর্বল জায়গা কোথায় সরে গেল",
    ],
    steps: [
      {
        short: "ভাগ করা secret",
        title: "Password হলো ভাগ করা secret",
        body: [
          "একটা password, আর একটা code-ও, এমন একটা secret যা দুই পক্ষই জানে। Bank এমন কিছু জমা রাখে যা সেটা যাচাই করতে পারে, আর Alice যেই page চায় তাতে সেটা লেখে।",
          "তাই সেটা bank-এর পক্ষ থেকে ফাঁস হতে পারে, যেমন RockYou আর LinkedIn দেখিয়েছে, বা Mallory-র page-এ লেখা হতে পারে, যেমন শেষ lesson দেখিয়েছে। একটা <b>passkey</b> ভাগ করা secret পুরোপুরি সরিয়ে দেয়।",
        ],
      },
      {
        short: "Key pair",
        title: "একটা site-এর জন্য একটা key pair",
        body: [
          "Alice যখন একটা passkey তৈরি করে, তার ফোন bank.example-এর জন্য ঠিক নতুন একটা key pair বানায়, module 03-এর signature গুলো। Bank শুধু public key পায়।",
          "Private key ফোনের security chip-এই থাকে আর কখনো বেরোয় না। অন্য site আলাদা একটা pair পায়, তাই কোথাও কিছু আবার ব্যবহার হয় না।",
        ],
        changes: ["+ bank.example-এর জন্য একটা key pair"],
      },
      {
        short: "Sign in",
        title: "একটা নতুন challenge sign করো",
        body: [
          "Login করতে bank একটা random challenge পাঠায়। ফোন Alice-এর fingerprint চায়, তারপর challenge-টা যে page জিজ্ঞেস করেছিল তার address, bank.example-এর সঙ্গে sign করে।",
          "Bank জমা রাখা public key দিয়ে signature যাচাই করে। প্রতিবার নতুন challenge মানে পুরনো signature অমূল্য।",
        ],
        changes: ["~ challenge, fingerprint, signature"],
      },
      {
        short: "চুরির কিছু নেই",
        title: "একটা চুরি হওয়া database অকেজো",
        body: [
          "ধরুন Mallory bank-এর পুরো login table copy করে নিল। তাতে public key আছে: সেগুলো signature যাচাই করতে পারে, বানাতে নয়। Crack করার কিছু নেই আর অন্য site-এ চেষ্টা করার কিছু নেই।",
          "এই module-এর প্রথম lesson-এর সঙ্গে তুলনা করুন, যেখানে একটা চুরি হওয়া table ছিল সবকিছুর শুরু।",
        ],
        changes: ["+ Mallory, table-এর একটা copy হাতে"],
      },
      {
        short: "Phish করার কিছু নেই",
        title: "একটা ভুয়া page কিছুই পায় না",
        body: [
          "Alice bank-login.example-এ একটা link অনুসরণ করে। তার ফোনের ওই address-এর জন্য কোনো passkey নেই, তাই কিছুই অফার করে না। ভুল করে লেখার মতো কোনো password নেই।",
          "Mallory bank-এর challenge relay করলেও, browser যা sign হয় তাতে page-এর আসল address বসায়, তাই bank সেটা বাতিল করে। যাচাইটা Alice-এর চোখ দিয়ে নয়, software দিয়ে করা হয়।",
        ],
        changes: ["+ Mallory-র ভুয়া page"],
      },
      {
        short: "Fingerprint",
        title: "Fingerprint ফোনেই থাকে",
        body: [
          "Fingerprint বা face scan কখনো bank-এ যায় না। এটা শুধু ফোনের ভেতরের private key খোলে, যেভাবে একটা PIN খুলত।",
          "তাই Alice-এর ফোন হাতে চোরের এখনো তার আঙুল, মুখ বা PIN লাগবে, আর bank এমন biometric কিছুই ধরে রাখে না যা ফাঁস হতে পারে।",
        ],
        changes: [],
      },
      {
        short: "আসা",
        title: "Standard থেকে দৈনন্দিনে",
        body: [
          "Passkey তৈরি security key-এর পেছনের FIDO আর WebAuthn standard-এর উপর। 5 May 2022-এ Apple, Google আর Microsoft এগুলো সমর্থন করতে প্রতিশ্রুতিবদ্ধ হয়; Apple September-এ iOS 16-এ এগুলো পাঠায়, আর Google May 2023 থেকে Google account-এর জন্য অফার করে।",
          "May 2024 নাগাদ Google বলেছিল 400 million-এর বেশি Google account এগুলো ব্যবহার করেছে, আর October 2026-এ FIDO Alliance অনুমান করে পৃথিবী জুড়ে 7 billion passkey ব্যবহারে আছে।",
        ],
        changes: [],
      },
      {
        short: "Synced",
        title: "Synced, বা একটা device-এ রাখা",
        body: [
          "বেশির ভাগ passkey Apple বা Google-এর password manager দিয়ে sync হয়, end to end encrypt করা, তাই নতুন ফোনে সব থাকে। ফোন হারানো মানে আর account হারানো নয়।",
          "মূল্য: যেই account এগুলো sync করে তা হয়ে ওঠে সবকিছুর key, তাই Alice-এর সবচেয়ে শক্তিশালী রক্ষা সেটার দরকার। Security key-এর passkey কখনো তা ছেড়ে যায় না, কিন্তু তখন তার একটা বাড়তি key লাগবে।",
        ],
        changes: ["~ Alice-এর অন্য device গুলোতে synced"],
      },
      {
        short: "অন্য device",
        title: "অন্য কারো computer-এ sign in",
        body: [
          "কোনো passkey নেই এমন একটা library computer-এ, login page একটা QR code দেখায়। Alice তার ফোন দিয়ে সেটা scan করে, যা ওই computer-এর হয়ে sign in করে।",
          "তা করার আগে, ফোন Bluetooth দিয়ে যাচাই করে computer ভৌতভাবে কাছাকাছি আছে। পৃথিবীর অন্য পাশের একটা ভুয়া page একটা QR code দেখাতে পারে, কিন্তু কয়েক মিটারের মধ্যে থাকতে পারে না।",
        ],
        changes: ["~ একটা QR code আর একটা Bluetooth যাচাই"],
      },
      {
        short: "Recovery",
        title: "দুর্বল জায়গা recovery-তে সরে যায়",
        body: [
          "Alice প্রতিটা device হারালে, অন্য কোনো উপায়ে তাকে আবার ঢুকতে হবে: email link, text code, support-এ call। সেগুলোই পুরনো দুর্বল জায়গা, আর attacker সরাসরি সেগুলোর কাছে যায়, যেমন MGM help desk call দেখিয়েছে।",
          "একটা passkey শুধু ততটাই শক্তিশালী, যতটা ফিরে আসার উপায়। দুটো device, বা একটা বাড়তি security key, মানে তার ওই পথটা কদাচিৎ লাগবে।",
        ],
        changes: ["+ “আমি আমার ফোন হারিয়েছি”"],
      },
      {
        short: "Recap",
        title: "Recap",
        body: [
          "একটা passkey হলো একটা site-এর জন্য বানানো একটা key pair। Site শুধু public key রাখে, আর ফোন page-এর আসল address-এর সঙ্গে একটা নতুন challenge sign করে, fingerprint দিয়ে খোলা হয় যা কখনো তা ছেড়ে যায় না। একটা চুরি হওয়া database আর একটা ভুয়া page দুটোই কিছু পায় না; recovery হলো যেখানে attacker এরপর যায়।",
          "Scorecard: brute force আর bug কোথাও পৌঁছায় না, একটা বড় quantum computer আজকের signature ভাঙবে তাই algorithm গুলো বদলাতে হবে, আর account recovery এটাকে বেঁকায়।",
        ],
      },
    ],
  },
  "oauth": {
    goals: [
      "App গুলো আপনার password চাওয়া কেন বন্ধ করল",
      "Redirect, code আর token",
      "ঢিলে redirect কীভাবে code ফাঁস করে, আর PKCE কীভাবে থামায়",
      "Consent screen একটা phishing page হিসেবে",
    ],
    steps: [
      {
        short: "পুরনো উপায়",
        title: "App-কে আপনার password দেবেন?",
        body: [
          "Alice চায় একটা photo printing app তার Google account থেকে ছবি আনুক। প্রাথমিক app গুলো সরলভাবে account password চাইত আর তার হয়ে login করত।",
          "তারপর app তার mail পড়তে পারত, তার password বদলাতে পারত আর চিরদিন করতে থাকতে পারত। সেটা কাটার একমাত্র উপায় ছিল password বদলানো, যা অন্য প্রতিটা app-ও কেটে দিত।",
        ],
      },
      {
        short: "Google-কে জিজ্ঞেস করো",
        title: "Google-কে Alice-কে জিজ্ঞেস করতে দাও",
        body: [
          "<b>OAuth 2.0</b>, 2012 সালে প্রকাশিত, এটা উল্টে দেয়। App Alice-কে Google-এ পাঠায়, যেখানে সে ইতিমধ্যে login আছে, আর Google তাকে জিজ্ঞেস করে: “Photo printer তোমার ছবি দেখতে চায়। অনুমতি দেবে?”",
          "সে অনুমতি দিলে, Google app-কে এমন একটা <b>token</b> দেয় যা ওই একটা জিনিস করতে পারে। তার password app-এর কাছাকাছি কখনো যায় না।",
        ],
        changes: ["~ Google জিজ্ঞেস করে; app পায় সীমিত token"],
      },
      {
        short: "Code",
        title: "Browser-এ একটা code, এর পেছনে একটা token",
        body: [
          "Google Alice-এর browser-কে এমন একটা address-এ ফেরত পাঠায় যা app আগে নিবন্ধন করেছিল, মিনিটে মেয়াদ শেষ হয়ে যাওয়া একটা একবারের <b>code</b> নিয়ে।",
          "App code-টা, প্লাস তার নিজের secret, Google-এর সঙ্গে সরাসরি connection-over বদলে token নেয়। Token নিজে কখনো Alice-এর browser পেরোয় না।",
        ],
        changes: ["+ একবারের code"],
      },
      {
        short: "Scope",
        title: "শুধু যা অনুমোদিত হয়েছিল",
        body: [
          "Token তার <b>scope</b> গুলো বহন করে: ছবি পড়া, mail নয়, setting বদলানো নয়। Google তাদের বাইরে কিছু অস্বীকার করে, আর token এক ঘণ্টা বা এমন সময়ে মেয়াদ শেষ হয়।",
          "Alice যেকোনো সময় তার Google account setting থেকে একটা app বাতিল করতে পারে, তার password না বদলে বা অন্য কোনো app না ছুঁয়েই।",
        ],
        changes: ["~ scope: ছবি, শুধু পড়া"],
      },
      {
        short: "Redirect",
        title: "ভুল address-এ পাঠানো code",
        body: [
          "সবকিছু নির্ভর করে Google code-টা app-এর আসল address-এই পাঠায় কি না তার উপর। সেটা শুধু address সঠিক site দিয়ে শুরু হয় কি না যাচাই করলে, Mallory এমন sign-in link বানাতে পারে যা code-টাকে তার নিয়ন্ত্রণের একটা page-এ বাউন্স করে।",
          "বড় site-এর সঙ্গে এটা ঘটেছে। February 2014-এ Egor Homakov দেখান GitHub-এর যাচাই return address-এ “/../” যোগ করে ঠকানো যায়; দ্বিতীয় একটা bug-এর সঙ্গে শিকল করে, সেটা তাকে sign-in code চুরি করে private code-এ পৌঁছাতে দেয়। GitHub এটা ঠিক করে আর তাকে $4,000 দেয়।",
        ],
        changes: ["~ return address-এ ঢিলে যাচাই"],
      },
      {
        short: "PKCE",
        title: "শুধু আসল app জানে এমন একটা secret",
        body: [
          "<b>PKCE</b> (2015) একটা চুরি হওয়া code-কে অকেজো করে দেয়। প্রতিটা sign-in-এর জন্য app একটা random secret বানায়, শুরুতে শুধু তার SHA-256 hash পাঠায়, আর code-টাকে token-এ বদলাতে নিজের ওই secret-ই দেখাতে হয়।",
          "Mallory-র কাছে code আছে কিন্তু secret নেই, আর hash পেছনে চালানো যায় না। Phone app আর web page, যারা একটা স্থির secret লুকিয়ে রাখতে পারে না, এর উপর নির্ভর করে।",
        ],
        changes: ["~ PKCE: প্রতি sign-in-এ নতুন secret"],
      },
      {
        short: "ঠিক মিল",
        title: "ঠিক এই address",
        body: [
          "Fix-এর অন্য অর্ধেক হলো কড়াকড়ি: return address-কে নিবন্ধিতটার সঙ্গে অক্ষর ধরে ধরে মিলতে হবে, কোনো wildcard ছাড়া আর কোনো “starts with” ছাড়া।",
          "OAuth-এর বর্তমান best-practice নিয়ম, January 2025-এ প্রকাশিত, দুটোই চায়: exact matching আর PKCE।",
        ],
        changes: ["~ return address-এ exact match"],
      },
      {
        short: "Log in with",
        title: "Alice কে: OpenID Connect",
        body: [
          "OAuth access দেয়; ব্যবহারকারী কে তা বলে না। “Log in with Google” <b>OpenID Connect</b> (2014) ব্যবহার করে, যা একটা <b>ID token</b> যোগ করে: Google দিয়ে sign করা একটা বিবৃতি যা বলে কে sign in করেছে, কোন app-এর জন্য, আর কতক্ষণ পর্যন্ত।",
          "App-কে তিনটাই যাচাই করতে হবে: Google-এর signature, token-টা অন্য app-এর বদলে এই app-এর জন্য তৈরি কি না, আর সেটা মেয়াদ শেষ হয়নি কি না।",
        ],
        changes: ["+ একটা ID token"],
      },
      {
        short: "Consent phishing",
        title: "ভুয়া app-এর জন্য আসল consent screen",
        body: [
          "3 May 2017-এ email গুলো মানুষকে একটা ভাগ করা “Google Docs” file খুলতে আমন্ত্রণ জানায়। Link-টা Google-এর আসল consent screen-এ নিয়ে যায়, এমন একটা app-এর জন্য যা কেউ সরলভাবে Google Docs নাম দিয়েছিল, তাদের email পড়তে আর পাঠাতে চেয়ে।",
          "যারা অনুমতি দিয়েছিল তারা একই আমন্ত্রণ তাদের সব contact-কে email করে। Google প্রায় এক ঘণ্টার মধ্যে এটা থামায় আর বলে Gmail ব্যবহারকারীদের 0.1%-এর কম প্রভাবিত, প্রায় এক million account পর্যন্ত।",
        ],
        changes: ["~ app-টা Mallory-র, নাম দেওয়া “Google Docs”"],
      },
      {
        short: "চুরি হওয়া token",
        title: "Token-ও password-ই",
        body: [
          "একটা token password আর second factor এড়িয়ে যায়, তাই একটা app-এর জমা রাখা token নিজেই একটা লক্ষ্য। August 2025-এ attacker-রা Drift chat tool-এর token গুলো নিয়ে যায়, যা Salesloft-এর মালিকানাধীন, তার গ্রাহকদের Salesforce account-এর জন্য ধরে রেখেছিল।",
          "8 থেকে 18 August পর্যন্ত তারা সেগুলো ব্যবহার করে গ্রাহকদের Salesforce system থেকে data copy করে, কোনো login ছাড়াই। Google-এর threat intelligence team বলেছিল 700-এর বেশি সংস্থা সম্ভাব্যভাবে প্রভাবিত।",
        ],
        changes: ["+ Mallory, চুরি হওয়া token হাতে"],
      },
      {
        short: "Fix",
        title: "Screen পড়ো, তালিকা ছাঁটাই করো",
        body: [
          "Alice-এর জন্য: consent screen কী চায় পড়ুন (একটা photo app-এর email পাঠানোর কোনো কারণ নেই) আর তার account setting থেকে আর ব্যবহার করেন না এমন app সরান। কোম্পানির জন্য: শুধু অনুমোদিত app অনুমোদন করুন।",
          "App বানানো মানুষদের জন্য: PKCE, exact return address, অল্প সময়ের token, আর password-এর মতো যত্নে রক্ষা করা জমা token।",
        ],
        changes: ["~ কম app, সরু scope"],
      },
      {
        short: "Recap",
        title: "Recap",
        body: [
          "OAuth একটা app-কে তার password ছাড়াই Alice-এর account-এর একটা অংশে ঢুকতে দেয়: Google তাকে জিজ্ঞেস করে, app-এর ঠিক address-এ একটা একবারের code ফেরত পাঠায়, আর app PKCE দিয়ে সেটা একটা সীমিত token-এ বদলায়। OpenID Connect একটা signed ID token যোগ করে যা বলে সে কে। Attacker ঢিলে redirect, জমা রাখা token, আর ভুয়া app-এর consent screen-এর দিকে যায়।",
          "Scorecard: brute force কোথাও পৌঁছায় না, একটা বড় quantum computer আসার আগে signed token গুলোকে নতুন algorithm লাগবে, redirect bug এটাকে বেঁকায়, আর ভুয়া app অনুমোদন করা মানুষ এটাকে ভাঙে।",
        ],
      },
    ],
  },
};
