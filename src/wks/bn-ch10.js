/* Well-Kept Secrets — Bangla step text, chapter 10 (Critical Infrastructure). */
export const WKS_STEPS_BN_10 = {
  "bgp": {
    goals: [
      "Network গুলো কীভাবে internet-এর map ভাগ করে",
      "সবচেয়ে নির্দিষ্ট route কেন জেতে",
      "Hijack আর leak-এর পার্থক্য",
      "RPKI কী যাচাই করে, আর কী করে না",
    ],
    steps: [
      {
        short: "Map",
        title: "YouTube-এর পথ কে জানে?",
        body: [
          "Internet একটা network নয়। এটা প্রায় 80,000 আলাদা network, যাদের বলে <b>autonomous system</b>, ISP, cloud provider, university আর কোম্পানি দ্বারা চালানো। প্রতিটার একটা সংখ্যা আছে: YouTube-এর 36561।",
          "তারা একে অপরকে বলে কোন address গুলোতে তারা পৌঁছাতে পারে <b>Border Gateway Protocol</b>, BGP ব্যবহার করে। কোনো কেন্দ্রীয় map নেই। প্রতিটা router তার প্রতিবেশীরা যা বলে তা থেকে নিজেরটা বানায়, আর Alice-এর request সেই map অনুসরণ করে।",
        ],
      },
      {
        short: "ঘোষণা",
        title: "“এই address গুলো এখানে”",
        body: [
          "YouTube-এর network একটা address block ঘোষণা করে: <b>208.65.152.0/22</b>। /22 মানে প্রথম 22 bit মেলে এমন প্রতিটা address, আর 32 − 22 = 10 bit বাকি থাকে, তাই block-এ 2<sup>10</sup> = 1,024টা address আছে।",
          "Transit network ঘোষণা শোনে, path-এ তার নিজের সংখ্যা যোগ করে, আর এগিয়ে দেয়। Alice-এর ISP এখন জানে: ওই 1,024টা address-এর জন্য, traffic transit network-এ পাঠাও, যা AS 36561 পর্যন্ত নিয়ে যাবে।",
        ],
      },
      {
        short: "বিশ্বাস",
        title: "একটা ঘোষণা দাবি, প্রমাণ নয়",
        body: [
          "BGP design করা হয়েছিল যখন এর network গুলো একে অপরকে চিনত। Default হিসেবে কোনো router যাচাই করে না যে একটা block ঘোষণা করা network আসলেই সেটা ধরে রেখেছে: একটা ঘোষণা বিশ্বাস করা হয় কারণ একটা প্রতিবেশী তা এগিয়ে দিয়েছে।",
          "আর router সবসময় <b>most specific</b> route পছন্দ করে। YouTube /22 (1,024টা address) ঘোষণা করলে আর Mallory তার ভেতরে /24 (2<sup>8</sup> = 256টা address) ঘোষণা করলে, ওই 256-এর traffic Mallory-র কাছে যায়। এই নিয়ম, longest-prefix match, সাধারণত network গুলোকে block গুলো বুদ্ধিমত্তার সঙ্গে ভাগ করতে দেয়।",
        ],
        changes: ["+ Mallory-র network"],
      },
      {
        short: "YouTube, 2008",
        title: "YouTube দুই ঘণ্টা অদৃশ্য",
        body: [
          "24 February 2008-এ একটা telecom কোম্পানি নিজের দেশে YouTube block করতে চেষ্টা করে YouTube-এর address-এর আরও নির্দিষ্ট /24 ঘোষণা করে আর ওই traffic কোথাও না পাঠিয়ে দেয়। Route-টা তার নিজের network-এর ভেতরে থাকার কথা ছিল।",
          "এর upstream provider যাচাই না করেই ঘোষণাটা দুনিয়ায় এগিয়ে দেয়। মিনিটের মধ্যে internet-এর বেশির ভাগ YouTube traffic এমন একটা network-এ যেতে থাকে যা তা ফেলে দেয়। YouTube দুই ঘণ্টার একটু বেশি নাগালের বাইরে ছিল। প্রায় 80 মিনিটে, এটা নিজের আরও নির্দিষ্ট route ঘোষণা করতে শুরু করে, আর provider শেষমেশ খারাপটা সরিয়ে দেয়।",
        ],
        changes: ["~ Mallory-র network হয়ে যায় telecom কোম্পানি"],
      },
      {
        short: "MyEtherWallet",
        title: "Phone book hijack করে, coin চুরি করো",
        body: [
          "24 April 2018-এ attacker-রা Ohio-র একটা internet provider eNet দিয়ে Amazon-এর DNS service, Route 53-এর আরও নির্দিষ্ট টুকরোগুলোর route ঘোষণা করায়। প্রায় দুই ঘণ্টা ধরে, কিছু মানুষ <b>myetherwallet.com</b> কোথায় থাকে জিজ্ঞেস করে Amazon-এর বদলে attacker-দের উত্তর পায়।",
          "উত্তরটা attacker-দের চালানো site-এর একটা copy-র দিকে ইঙ্গিত করে। তার certificate বৈধ ছিল না, তাই browser সতর্ক করে; সতর্কতা পেরিয়ে click করে login করা মানুষ প্রায় $150,000 ether হারায়।",
        ],
        changes: ["~ গন্তব্য হয়ে যায় Amazon-এর DNS"],
      },
      {
        short: "Leak",
        title: "একটা leak: সঠিক route, ভুল জায়গা",
        body: [
          "প্রতিটা খারাপ route মিথ্যা নয়। 24 June 2019-এ Pennsylvania-র একটা ছোট ISP একটা route optimiser ব্যবহার করে আসল route গুলো আরও নির্দিষ্ট টুকরোতে ভাগ করে, শুধু নিজের ব্যবহারের জন্য। তার একজন গ্রাহক সেগুলো Verizon-কে পাস করে, আর Verizon filter ছাড়া সেগুলো দুনিয়াকে পাস করে।",
          "প্রায় দুই ঘণ্টা ধরে, প্রায় 2,400টা network-এর traffic, তাদের মধ্যে Cloudflare আর Amazon, কয়েকটা ছোট কোম্পানির নিজের traffic-এর জন্য তৈরি link দিয়ে চিপে যায়। সবচেয়ে খারাপ মুহূর্তে Cloudflare তার বিশ্বব্যাপী traffic-এর প্রায় 15% হারায়। কেউ address গুলো কার কাছে আছে এ নিয়ে মিথ্যা বলেনি; route গুলো শুধু সেখানে গেছে যেখানে তাদের কখনো যাওয়া উচিত ছিল না।",
        ],
        changes: ["~ Mallory-র network হয়ে যায় একটা ছোট ISP আর তার গ্রাহক"],
      },
      {
        short: "Facebook",
        title: "Map ফাঁকাও হয়ে যেতে পারে",
        body: [
          "4 October 2021-এ routine maintenance চলাকালীন চালানো একটা command Facebook-এর data centre গুলোর মধ্যেকার link কেটে দেয়। তার DNS server গুলো, data centre গুলোতে পৌঁছাতে না পেরে, যা করতে তৈরি ছিল তাই করে — তাদের BGP ঘোষণা তুলে নেয়।",
          "তাদের দিকে কোনো route ছাড়া, Facebook, Instagram আর WhatsApp প্রায় ছয় ঘণ্টা internet থেকে অদৃশ্য হয়ে যায়। Staff সাধারণত ঠিক করতে ব্যবহার করা tool গুলো একই network দিয়ে চলত, তাই engineer গুলোকে ব্যক্তিগতভাবে data centre গুলোতে যেতে হয়।",
        ],
        changes: ["− Mallory-র network", "~ গন্তব্য হয়ে যায় Facebook"],
      },
      {
        short: "RPKI",
        title: "কে কী ঘোষণা করতে পারে sign করো",
        body: [
          "Fix হলো <b>RPKI</b>, Resource Public Key Infrastructure। Address বিতরণ করা registry গুলো সেগুলোর জন্য certificate জারি করে, আর একজন ধারক তারটা ব্যবহার করে একটা ছোট record sign করে যাকে বলে <b>ROA</b>: কোন network একটা block ঘোষণা করতে পারে, আর তার route কতটা নির্দিষ্ট হতে পারে।",
          "YouTube-এরটা বলবে: শুধু AS 36561 208.65.152.0/22 ঘোষণা করতে পারে, আর /22-এর চেয়ে লম্বা কিছু নয়। Mallory তবু /24 ঘোষণা করতে পারে, কিন্তু এখন তা একটা signed record-এর বিপরীতে যায় যা যে কেউ যাচাই করতে পারে।",
        ],
        changes: ["+ YouTube-এর block-এর জন্য একটা signed record"],
      },
      {
        short: "Invalid ফেলো",
        title: "প্রতিটা route যাচাই করো, invalid ফেলে দাও",
        body: [
          "<b>Route origin validation</b> করা router গুলো প্রতিটা ঘোষণা signed record গুলোর সঙ্গে তুলনা করে। একটা route বৈধ হয় যদি একটা record তা অনুমোদন করে, invalid হয় যদি একটা record তার বিপরীতে যায়, আর অজানা হয় যদি কোনো record না থাকে। Invalid route গুলো ফেলে দেওয়া হয়।",
          "Mallory-র /24 দুবার ব্যর্থ হয়: ভুল network, আর /22-এর চেয়ে লম্বা। Transit network এটা ফেলে দেয়, আর Alice-এর traffic YouTube-এর দিকেই চলতে থাকে। Late 2026 নাগাদ routed IPv4 block গুলোর প্রায় 70%-এর একটা signed record ছিল। কিন্তু একটা record শুধু সেখানেই সাহায্য করে যেখানে router তা যাচাই করে, আর অনেক network এখনো করে না।",
        ],
        changes: ["+ Mallory-র network"],
      },
      {
        short: "পথ",
        title: "উৎস যাচাই হয়, পথ নয়",
        body: [
          "RPKI একটা route-এর শেষের network যাচাই করে শুধু, তার পথ নয়। একটা network তবু দাবি করতে পারে AS 36561-এর পাশের বাড়ি, এমন একটা route দিয়ে যা সঠিক সংখ্যায় শেষ হয়; উৎস বৈধ দেখায়, আর তার আগের hop কিছুই যাচাই করে না।",
          "প্রতিটা hop sign করা, যাকে বলে BGPsec, 2017 সালে standard করা হয়েছিল কিন্তু খুব কম ব্যবহার হয়, কারণ একটা path-এর প্রতিটা router-কে অংশ নিতে হয়। একটা হালকা যাচাই, ASPA, এখনো standard হচ্ছে, প্রতিটা network-কে তার আসল provider কারা প্রকাশ করতে দেয়। তা ছড়িয়ে পড়া পর্যন্ত, network গুলো গ্রাহকরা কী ঘোষণা করতে পারে filter করে আর তাদের নিজের address অদ্ভুত জায়গা থেকে আসা দেখে।",
        ],
      },
      {
        short: "HTTPS",
        title: "Traffic নাড়ানো মানেই পড়া নয়",
        body: [
          "একটা hijack packet নাড়ায়, কিন্তু encryption ঠিক করে সেগুলোর মূল্য কত। Mallory-র কাছে YouTube-এর private key নেই, তাই সে তার certificate তৈরি করতে পারে না; Alice-এর browser তার সঙ্গে connect হয়ে page-এর বদলে একটা error দেখায়।",
          "MyEtherWallet-এর লোকসান এসেছিল ওই error পেরিয়ে click করা মানুষদের থেকে। HSTS ব্যবহার করা site গুলো ওই button সরিয়ে দেয়। তাই স্তর গুলো জমে ওঠে: RPKI hijack কঠিনতর করে, আর HTTPS যেগুলো ঘটে সেগুলোকে অনেক কম দরকারি করে দেয়।",
        ],
      },
      {
        short: "Recap",
        title: "Recap",
        body: [
          "প্রায় 80,000টা network একে অপরের ঘোষণা থেকে internet-এর map বানায়, আর সবচেয়ে নির্দিষ্ট route জেতে। Default হিসেবে কেউ যাচাই করে না কে address গুলো ধরে রেখেছে, তাই একটা পালিয়ে যাওয়া /24 2008 সালে YouTube offline নিয়ে যায়, Amazon-এর DNS hijack 2018 সালে ether চুরি করে, আর Verizon দিয়ে একটা leak 2019 সালে traffic হারায়। RPKI ধারকদের তাদের block কে ঘোষণা করতে পারে sign করতে দেয়, আর router invalid route ফেলে দেয়; path নিজে এখনো যাচাই হয় না, আর HTTPS hijack যা পেতে পারে তা সীমিত করে।",
          "Scorecard: brute force টিকে থাকে, কারণ guess করার কিছু নেই, আর quantum এটাকে বেঁকায় কারণ RPKI record গুলো RSA দিয়ে signed। Bug এটাকে বেঁকায়, একটা route optimiser থেকে একটা maintenance command পর্যন্ত। মানুষ এটাকে ভাঙে: একটা ভুল filter মিনিটে বিশ্বব্যাপী ছড়িয়ে পড়ে। AI টিকে থাকে, কারণ routing ভুলের সাহায্য লাগে না।",
        ],
      },
    ],
  },
  "cables-satellites": {
    goals: [
      "কেন cable internet বহন করে, আর কীভাবে ভাঙে",
      "বাড়তি route গুলো সত্যিই আলাদা কেন হতে হবে",
      "একটা VPN কীভাবে হাজার হাজার modem-এ পৌঁছেছিল",
      "GPS কীভাবে jam আর fake করা হয়, আর যাচাই করা হয়",
    ],
    steps: [
      {
        short: "সমুদ্রের নিচে",
        title: "Internet সমুদ্রতল ধরে চলে",
        body: [
          "Europe-এর Alice যখন North America থেকে একটা page load করে, তার data কোনো satellite-এ ওপরে যায় না। এটা সমুদ্রতলে একটা cable-এর glass fibre দিয়ে চলে। ITU, UN-এর telecoms agency, বলে submarine cable গুলো আন্তর্জাতিক data-র 99%-এর বেশি বহন করে।",
          "যারা সেগুলো map করে TeleGeography, 600-এর বেশি cable চালু বা পরিকল্পনায় গোনে। Satellite শুধু একটা ক্ষুদ্র অংশ বহন করে। তাই cable গুলো, তাদের landing station আর সেগুলো মেরামত করা জাহাজ গুলো internet-এর critical infrastructure-এর অংশ।",
        ],
      },
      {
        short: "Anchor",
        title: "Cable প্রতি সপ্তাহে ভাঙে",
        body: [
          "Cable গুলো বছরে প্রায় 200 বার ভাঙে, প্রতি সপ্তাহে প্রায় চারটা। প্রায় দুই তৃতীয়াংশ ত্রুটি দুর্ঘটনা: সমুদ্রতল বরাবর টেনে নেওয়া fishing gear আর জাহাজের anchor।",
          "একটা মেরামত জাহাজকে বাইরে গিয়ে cable টেনে তুলে splice করতে হয়, যা দিন বা সপ্তাহ লাগতে পারে। সাধারণত কেউ টের পায় না, কারণ traffic অন্য cable গুলোতে সরে যায়। ঝামেলা শুরু হয় যখন যথেষ্ট থাকে না।",
        ],
        changes: ["+ তার anchor টেনে নিচ্ছে একটা জাহাজ"],
      },
      {
        short: "Baltic",
        title: "Baltic Sea, 2023 আর 2024",
        body: [
          "8 October 2023-এ Finland আর Estonia-র মধ্যেকার একটা gas pipeline আর telecom cable ক্ষতিগ্রস্ত হয়; Finnish তদন্তকারীরা কারণ খুঁজে পান একটা container ship-এর anchor। 17 আর 18 November 2024-এ আরও দুটো cable এক দিনের মধ্যে কাটা হয়: একটা Lithuania থেকে Sweden, একটা Finland থেকে Germany।",
          "দুটোর উপর দিয়ে গেছে এমন একটা bulk carrier সন্দেহ করা হয়েছিল, কিন্তু Sweden-এর তদন্ত অনির্ণায়কভাবে শেষ হয়। সেটাই কঠিন অংশ: টেনে নেওয়া একটা anchor দুর্ঘটনা ছিল কি না নির্বিশেষে একই দেখায়।",
        ],
        changes: ["~ data centre গুলো: Finland আর Germany"],
      },
      {
        short: "Eagle S",
        title: "একটা anchor, পাঁচটা cable",
        body: [
          "25 December 2024-এ Finland আর Estonia-র মধ্যেকার Estlink 2 power cable আর চারটা telecom cable ক্ষতিগ্রস্ত হয়। পরের দিন Finnish কর্তৃপক্ষ tanker Eagle S-এ ওঠে। Prosecutor-রা পরে তার captain আর দুজন officer-এর বিরুদ্ধে অভিযোগ আনে, বলে এটা প্রায় 90 kilometer তার anchor টেনেছে।",
          "একটা Helsinki court October 2025-এ কেসটা খারিজ করে, বলে Finland-এর jurisdiction নেই; Court of Appeal August 2026-এ তা উল্টে ফেরত পাঠায়। 14 January 2025-এ NATO Baltic Sentry চালু করে, সমুদ্রের উপর জাহাজ, aircraft আর drone নজরে বসায়।",
        ],
        changes: ["~ data centre গুলো: Finland আর Estonia"],
      },
      {
        short: "ছড়িয়ে দাও",
        title: "আলাদা route, সত্যিই আলাদা",
        body: [
          "Defense হলো কোনো একটা cable-এর উপর নির্ভর না করা। ছোট সংখ্যা দেখায় কেন: তিনটা আলাদা route-এর প্রতিটা সময়ের 1% down থাকলে, তিনটাই একসঙ্গে down থাকে শুধু 0.01 × 0.01 × 0.01 = সময়ের এক millionth অংশ।",
          "কিন্তু শুধু যদি সেগুলো সত্যিই আলাদা হয়। পাশাপাশি পাড়া cable গুলো এক টানে যেতে পারে: Eagle S-এর anchor পাঁচটা পেরিয়ে গেছে। তাই operator-রা cable আর landing point গুলো দূরে ছড়িয়ে দেয়, মেরামত জাহাজ প্রস্তুত রাখে, আর cable-এর উপর ধীর হয়ে যাওয়া জাহাজ track করে। আর বেশির ভাগ traffic encrypted বলে, একটা cable tap করা অল্পই দেয়।",
        ],
        changes: ["− জাহাজ"],
      },
      {
        short: "Viasat",
        title: "আকাশে একটা wiper",
        body: [
          "Satellite-এর মাটিতে একটা দুর্বল জায়গা আছে। 24 February 2022, প্রায় 03:02 UTC-এ, Russia Ukraine আক্রমণ করার সকালে, attacker-রা একটা ভুল-সেটআপ করা VPN device দিয়ে Viasat-এর KA-SAT network-এ ঢুকে পড়ে, তারপর তার গ্রাহকদের satellite modem পরিচালনা করা network-এ পৌঁছায়।",
          "সেখান থেকে তারা এমন command পাঠায় যা modem গুলোর flash memory ওভাররাইট করে দেয়। Ukraine আর Europe জুড়ে দশ হাজার modem একসঙ্গে network থেকে পড়ে যায় আর নিজে থেকে কখনো ফিরে আসেনি: Viasat প্রায় 30,000 replacement পাঠায়।",
        ],
        changes: ["~ একটা satellite network cable গুলো বদলায়"],
      },
      {
        short: "Turbine",
        title: "5,800টা turbine, নাগালের বাইরে",
        body: [
          "Modem গুলো শুধু বাড়িতে ছিল না। Wind turbine নির্মাতা Enercon বলেছিল তার প্রায় 5,800টা turbine, Germany আর মধ্য ইউরোপে 11 gigawatt, remote monitoring আর নিয়ন্ত্রণ হারায়। তারা নিজে থেকে উৎপাদন করতে থাকে, কিন্তু কেউ দূর থেকে তাদের দেখতে বা চালাতে পারত না।",
          "10 May 2022-এ EU, UK আর US attack-টাকে Russia-র বলে দাবি করে। শিক্ষা হলো ভাগ করা পথ নিয়ে: একটা management network একসঙ্গে প্রতিটা modem-এ পৌঁছেছিল। Remote access-এ শক্তিশালী login, management-এর জন্য আলাদা network, আর এমনকি devices remotely পুনরুদ্ধারের উপায় — সবই সেটা ছোট করে।",
        ],
      },
      {
        short: "GPS",
        title: "20,200 km থেকে একটা ফিসফিস",
        body: [
          "GPS satellite গুলো প্রায় 20,200 km উপরে ওড়ে, প্রতিটা তার ঠিক সময় আর অবস্থান broadcast করে। একটা receiver অন্তত চারটে থেকে signal-এর সময় মেপে বের করে কোথায় আছে। আলো এক microsecond-এ 300 metre যায়, তাই ক্ষুদ্র timing error বড় position error হয়ে ওঠে।",
          "একটা signal মাটিতে পৌঁছানোর সময়ে এটা প্রায় 1.4 × 10<sup>−16</sup> watt, মোটামুটি এক billionth-এর এক ten-millionth watt, পটভূমির radio noise-এর চেয়ে দুর্বল। আর civilian signal কোনো signature বহন করে না: একটা receiver আসল signal থেকে বিশ্বাসযোগ্য copy বলতে পারে না।",
        ],
        changes: ["~ GPS satellite network বদলায়"],
      },
      {
        short: "Jam বা fake",
        title: "ডুবিয়ে দাও, বা জাল করো",
        body: [
          "<b>Jamming</b> হলো noise: কাছাকাছি একটা transmitter, এমনকি একটা ছোটও, এত দুর্বল একটা signal ডুবিয়ে দিতে পারে, আর receiver কোনো fix পায় না। <b>Spoofing</b> সূক্ষ্মতর: ভুয়া signal, আসলগুলোর চেয়ে একটু শক্তিশালী, যা বিশ্বাসযোগ্য ভুল সময় আর অবস্থান বহন করে।",
          "June 2017-এ US Maritime Administration Black Sea-তে GPS interference-এর সতর্কতা দেয়। Press রিপোর্ট বলে প্রায় 20টা জাহাজ তাদের GPS-কে একটা inland airport-এ রাখছে বলে খুঁজে পায়। লক্ষ্য করা crew radar আর chart দিয়ে চালাতে পারে; লক্ষ্য না করা একটা autopilot চলতে থাকবে।",
        ],
        changes: ["+ তীরে একটা jammer"],
      },
      {
        short: "Baltic আকাশ",
        title: "ফিরে যাওয়া flight",
        body: [
          "2022 সাল থেকে Baltic-এর চারপাশে GPS interference রুটিন হয়ে গেছে। Lithuania-র regulator বলে 2025-এর প্রথম অর্ধেকে তার আকাশপথে প্রতি মাসে 1,000-এর বেশি aircraft প্রভাবিত হয়েছিল।",
          "25 আর 26 April 2024-এ Tartu, Estonia-তে দুটো Finnair flight Helsinki-তে ফিরে যায়: airport-এর approach system-এর GPS লাগত। Finnair 29 April থেকে May-এর শেষ পর্যন্ত সেখানে ওড়া বন্ধ করে, যতক্ষণ না GPS ছাড়া একটা approach জায়গায় পৌঁছায়। 2025 সালে ICAO Assembly, UN-এর aviation body, সিদ্ধান্তে পৌঁছায় Russia Chicago Convention লঙ্ঘন করেছে।",
        ],
        changes: ["~ Tartu airport জাহাজ বদলায়"],
      },
      {
        short: "Cross-check",
        title: "কখনো একটা sensor-কে বিশ্বাস করো না",
        body: [
          "Plane আর জাহাজ শুধু GPS-এর উপর navigation করে না। Inertial sensor, radio beacon আর radar jam হলে কাজ করতে থাকে, আর একটা ভালো receiver হঠাৎ লাফ দেওয়া position বা সন্দেহজনকভাবে শক্তিশালী signal flag করে।",
          "Europe-এর Galileo এখন তার navigation message sign করে: এর <b>OSNMA</b> service, 24 July 2025 থেকে live, একটা receiver-কে data সত্যিই Galileo থেকে এসেছে কি না যাচাই করতে দেয়। এটা jamming থামাতে পারে না, আর পরে আসল signal-এর recording চালানো অন্য যাচাই লাগে, তাই এটা কয়েকটা স্তরের মধ্যে একটা।",
        ],
        changes: ["~ জাহাজ ফিরে আসে", "− মিথ্যা position"],
      },
      {
        short: "Recap",
        title: "Recap",
        body: [
          "আন্তর্জাতিক data-র 99%-এর বেশি বছরে প্রায় 200 বার ভাঙা cable-এ সমুদ্রতল পেরোয়, বেশির ভাগ দুর্ঘটনায়, আর Baltic-এ এক রাতে পাঁচটা গেছে। বাড়তি route শুধু সাহায্য করে যদি একটা anchor সবার কাছে পৌঁছাতে না পারে। Viasat দেখিয়েছে একটা satellite network তার মাটির system দিয়ে পড়ে: একটা ভুল-সেটআপ VPN দশ হাজার wipe হওয়া modem আর নাগালের বাইরে 5,800টা turbine-এ নিয়ে যায়। GPS কোনো signature ছাড়া ফিসফিস হিসেবে আসে, তাই ডুবিয়ে বা জাল করা যায়; cross-check আর Galileo-এর signed message এটাকে কঠিনতর করে।",
          "Scorecard: brute force আর quantum টিকে থাকে, কারণ anchor আর jammer math পুরোপুরি এড়িয়ে যায়। Bug এটাকে বেঁকায়: একটা ভুল-সেটআপ VPN প্রতিটা modem-এ পৌঁছেছিল। মানুষ এটাকে ভাঙে, crew anchor টেনে নিক বা রাষ্ট্র jammer চালাক। AI টিকে থাকে, কারণ এর কিছুই তার লাগে না।",
        ],
      },
    ],
  },
  "telecom": {
    goals: [
      "SS7 কেন যেকোনো network-কে বিশ্বাস করে",
      "ফোন কীভাবে track হয় আর text কীভাবে ঘুরিয়ে দেওয়া হয়",
      "একটা SIM swap কীভাবে একই ফলাফল পায়",
      "SMS code-এর বদলে কী ব্যবহার করবে",
    ],
    steps: [
      {
        short: "Roaming",
        title: "Carrier গুলো একে অপরের সঙ্গে কথা বলে",
        body: [
          "Alice-এর bank তাকে একটা login code text করলে, তা তার carrier-এর কাছে যায়, যা সেটা cell tower-এ পাঠায় যেটা তার ফোন ব্যবহার করছে। সে ভ্রমণ করলে, বিদেশের carrier তার home carrier-কে জিজ্ঞেস করে সে কে আর তার call আর text গুলো কোথায় পাঠাতে হবে।",
          "Carrier গুলো সেই কথোপকথন করে <b>SS7</b>-এর উপর, Signalling System No. 7, 1970-এর দশকের মাঝামাঝি থেকে তৈরি আর 1980 সাল থেকে standard করা। এটা পৃথিবী জুড়ে carrier গুলোকে যুক্ত করে, আর নতুন 4G আর 5G system-এর পাশাপাশি এখনো ব্যবহৃত হয়।",
        ],
      },
      {
        short: "বিশ্বাস",
        title: "যাচাই করা হয় না এমন একটা club",
        body: [
          "SS7 design করা হয়েছিল একে অপরকে জানা জাতীয় ফোন কোম্পানির ছোট, বদ্ধ একটা group-এর জন্য। EU-এর cyber agency ENISA সরলভাবে বলে: network গুলো যুক্ত ছিল “বিশ্বাসের ভিত্তিতে”। একটা request বিশ্বাস করা হয় কারণ এটা network-এর উপর এসেছে।",
          "আজ ওই আসল club-এর চেয়ে অনেক বেশি কোম্পানির access আছে, আর কিছু তা ভাড়া দেয়। তাই “এই ফোন কোথায়?” প্রশ্নের উত্তর দেওয়া হয় যিনি জিজ্ঞেস করেন, যদি তিনি মোটেও network-এ পৌঁছাতে পারেন।",
        ],
        changes: ["+ Mallory, ভাড়া করা access হাতে"],
      },
      {
        short: "Track",
        title: "Alice কোথায়?",
        body: [
          "Mallory Alice-এর carrier-কে একই প্রশ্ন পাঠায় একটা roaming partner পাঠাত: এই subscriber কোথায়? Carrier তার ফোন ব্যবহৃত cell দিয়ে উত্তর দেয়, যা একটা শহরে তাকে একটা পাড়ায় সীমিত করতে পারে।",
          "27 December 2014-এ Hamburg hacker congress-এ গবেষক Tobias Engel এটা কাজ করতে দেখান আর সতর্ক করেন “কোম্পানিগুলো এখন তোমার ফোন নম্বর যেখানেই যাও track করার ক্ষমতা বিক্রি করছে।” প্রতি কয়েক মিনিটে প্রশ্ন পুনরাবৃত্ত করুন আর আপনার কাছে Alice-এর দিনের একটা map থাকবে।",
        ],
      },
      {
        short: "Intercept",
        title: "আপনার text, Mallory-কে দেওয়া",
        body: [
          "একই বিশ্বাস text ঘুরিয়ে দেয়। Mallory Alice-এর carrier-কে বলে Alice সবেমাত্র তার network-এ roaming করেছে। Carrier তার record আপডেট করে, আর Alice-এর আসা text গুলো এখন cell tower-এর বদলে Mallory-র কাছে যায়।",
          "একই congress-এ 2014 সালে, Karsten Nohl-এর team interception-ও দেখায়। ওই মাসে Washington Post-এর headline: “German researchers discover a flaw that could let anyone listen to your cell calls”। Login code-ওয়ালা একটা text-এর জন্য, কয়েক মিনিট ঘুরিয়ে দেওয়াই যথেষ্ট।",
        ],
        changes: ["~ Alice-এর ফোন এমন একটা code-এর অপেক্ষা করছে যা কখনো আসে না"],
      },
      {
        short: "Germany 2017",
        title: "Bank code, ঘুরিয়ে দেওয়া",
        body: [
          "January 2017-এ criminal-রা Germany-তে carrier O2-এর গ্রাহকদের account খালি করে। প্রথমে তারা malware আর phishing দিয়ে online banking login চুরি করে। সেটা যথেষ্ট ছিল না: প্রতিটা transfer-এ bank text দিয়ে পাঠানো একটা একবারের code লাগত।",
          "তাই, বিদেশি carrier দিয়ে SS7 access ব্যবহার করে, তারা ওই text গুলো নিজেদের ফোনে ঘুরিয়ে দেয় আর নিজেরাই transfer অনুমোদন করে। O2 এটা নিশ্চিত করে; কোনো ভুক্তভোগী সংখ্যা বা মোট কখনো প্রকাশিত হয়নি। Password আর code দুটো factor হওয়ার কথা ছিল, কিন্তু দুটোই দূর থেকে নেওয়া যেত।",
        ],
      },
      {
        short: "SIM swap",
        title: "বা শুধু carrier-কে ফোন করো",
        body: [
          "একটা <b>SIM swap</b>-এর মোটেও কোনো SS7 access লাগে না। Mallory Alice-এর carrier-কে ডাকে, হারানো ফোন নিয়ে Alice দাবি করে, আর নতুন SIM card-এ তার নম্বর চায়। Carrier রাজি হলে, প্রতিটা call আর text Mallory-র কাছে যায়।",
          "FBI 2021 সালে 1,611টা SIM-swap অভিযোগ পায়, লোকসান $68 million-এর বেশি, আগের তিন বছরে 320টা অভিযোগ আর প্রায় $12 million-এর বিপরীতে। August 2019-এ Twitter-এর নিজের chief executive, Jack Dorsey-এর account থেকে text message দিয়ে tweet পোস্ট করা হয় Twitter যাকে “mobile provider-এর একটা security oversight” বলে।",
        ],
        changes: ["+ Mallory carrier-কে ডাকে"],
      },
      {
        short: "Salt Typhoon",
        title: "Carrier গুলোর ভেতরে",
        body: [
          "কিছু attacker signalling এড়িয়ে ভেতরে যায়। 13 November 2024-এ FBI আর CISA বলে China-যুক্ত hacker-রা কয়েকটা US telecom-এ ঢুকে পড়েছিল, call record চুরি করে, government আর politics-এ সীমিত সংখ্যক মানুষের যোগাযোগ পড়ে, আর court order-এর অধীনে করা US law-enforcement request-এর data copy করে।",
          "Salt Typhoon নামে পরিচিত campaign অন্তত নয়টা US telecom-এ আঘাত করে। August 2025-এ 13টা দেশের agency পেছনে তিনটা Chinese কোম্পানির নাম দেয়, আর FBI বলেছিল 80টা দেশে 200-এর বেশি US কোম্পানি আর সংস্থা আক্রান্ত হয়েছিল।",
        ],
        changes: ["~ Mallory এখন carrier-এর ভেতরে"],
      },
      {
        short: "Firewall",
        title: "কে জিজ্ঞেস করছে যাচাই করো",
        body: [
          "Carrier গুলো এখন তাদের সীমানায় <b>signalling firewall</b> বসায়, GSM industry body-র নির্দেশনা অনুসরণ করে। তারা এমন request ফেলে দেয় যার আসার কথা নয়: যে subscriber roaming করছে না তার সম্পর্কে location query, বা এমন roaming update যা সত্যি হতে পারে না।",
          "ছোট সংখ্যা অসম্ভব ধরে ফেলে। Alice-এর ফোন দশ মিনিট আগে Paris-এ ছিল; এখন একটা network দাবি করছে সে New York-এ, প্রায় 5,800 km দূরে। সেটা 5,800 ÷ (10 ÷ 60) ≈ 35,000 km/h, তাই update ফেলে দেওয়া হয়। কিন্তু প্রতিটা carrier-এর firewall শুধু তার নিজের গ্রাহকদের রক্ষা করে।",
        ],
        changes: ["~ Mallory আবার বাইরে"],
      },
      {
        short: "SMS থেকে সরে",
        title: "যে code কখনো ফোন network পেরোয় না",
        body: [
          "Alice নিয়ন্ত্রণ করা fix হলো text-এর উপর নির্ভর করা বন্ধ করা। NIST 2017 সাল থেকে SMS code-কে “restricted” হিসাবে তালিকাভুক্ত করেছে আর 2025 সালের সংশোধনেও করেছে। CISA-এর December 2024-এর পরামর্শ লক্ষ্য হওয়ার সম্ভাবনা থাকা মানুষদের: “Do not use SMS as a second factor for authentication”।",
          "একটা authenticator app ফোনেই code বানায়, আর একটা <b>passkey</b> ফোনে login sign করে; কোনোটাই SS7 পেরোয় না, তাই text ঘুরিয়ে দেওয়া বা SIM বদলানো Mallory-কে কিছুই দেয় না।",
        ],
        changes: ["~ bank কোনো text পাঠায় না"],
      },
      {
        short: "Fallback",
        title: "সবচেয়ে দুর্বল ঢোকার পথই জেতে",
        body: [
          "SMS টিকে থাকে কারণ এটা কোনো app ছাড়া প্রতিটা ফোনে কাজ করে। তাই service গুলো হারানো device-এর জন্য এটাকে fallback হিসেবে রাখে, আর fallback-টাই ঠিক যা Mallory লক্ষ্য করে: SMS recovery-ওয়ালা একটা passkey শুধু SMS-এর মতোই শক্তিশালী।",
          "যেখানে পারেন SMS fallback সরান, আর আপনার carrier-এর কাছে port-out PIN বা SIM lock চান, যাতে আপনার নম্বর সরানো একটা বিশ্বাসযোগ্য ফোন কলের চেয়ে বেশি লাগে।",
        ],
      },
      {
        short: "Encrypt",
        title: "Carrier দেখে কোথায়, কী নয়",
        body: [
          "Salt Typhoon দেখিয়েছে carrier নিজে attack-এর ভেতরে থাকতে পারে। Signal, WhatsApp আর iMessage-এর মতো end-to-end encrypted app গুলো content তার নাগালের বাইরে রাখে: carrier শুধু ciphertext বহন করে। CISA-এর পরামর্শ: “Only use end-to-end encrypted communications”।",
          "Encryption যা লুকাতে পারে না তা হলো metadata। Alice-এর ফোনে পৌঁছাতে, carrier-কে জানতে হয় সে কোন cell-এ আছে আর কাকে ডাকে, তাই location আর call record তার ভেতরে থাকা যে কারো কাছে ফাঁস থাকে।",
        ],
        changes: ["~ message গুলো end-to-end encrypted ভ্রমণ করে"],
      },
      {
        short: "Recap",
        title: "Recap",
        body: [
          "SS7 carrier গুলোকে একে অপরকে জিজ্ঞেস করতে দেয় একজন subscriber কোথায় আছে আর তার text গুলো কোথায় পাঠাতে হবে, আর যে জিজ্ঞেস করে তাকে বিশ্বাস করে। এটা গবেষকদের 2014 সালে ফোন track করতে আর text ঘুরিয়ে দিতে দেয়, আর criminal-দের 2017 সালে German bank account খালি করতে দেয়। একটা SIM swap একটা বিশ্বাসযোগ্য call দিয়ে একই ফলাফল পায়, আর Salt Typhoon carrier গুলোর ভেতরেই যায়। Signalling firewall অসম্ভব request গুলো ফেলে দেয়; আপনার জন্য, fix হলো কখনো SMS দিয়ে না যাওয়া code, কোনো SMS fallback নয়, একটা SIM lock, আর end-to-end encrypted app।",
          "Scorecard: brute force আর quantum টিকে থাকে, কারণ কিছুই guess বা decrypt করা হয়নি। Bug এটাকে ভাঙে, কারণ SS7 design অনুযায়ী কিছুই যাচাই করে না। মানুষও এটাকে ভাঙে, carrier-কে একটা বিশ্বাসযোগ্য call দিয়ে, আর AI ওই call-এর জন্য clone করা voice দিয়ে এটাকে আরও বেঁকায়।",
        ],
      },
    ],
  },
  "power-grid": {
    goals: [
      "Grid control কেন যেকোনো command মেনে চলে",
      "2015 সালের attack কীভাবে আলো বন্ধ করে দিল",
      "Manual fallback কেন গুরুত্বপূর্ণ",
      "আলাদা network আর একমুখী link কীভাবে সাহায্য করে",
    ],
    steps: [
      {
        short: "Grid",
        title: "একটা control room, একটা substation, আলো",
        body: [
          "বিদ্যুৎ ব্যবহারের মুহূর্তেই তৈরি করতে হয়, তাই grid operator-রা ক্রমাগত তা দেখে। একটা control room-এ, screen গুলো প্রতিটা substation দেখায়, আর একজন operator তার <b>breaker</b> গুলো খুলতে বা বন্ধ করতে পারে, বড় switch গুলো যা প্রতিটা লাইনে power পাঠায়।",
          "সেই command গুলো একসময় dedicated wire দিয়ে চলত। এখন সেগুলো network দিয়ে ভ্রমণ করে, প্রায়ই এমন যেগুলো কোথাও কোম্পানির office computer আর internet-এর সঙ্গে যুক্ত হয়।",
        ],
      },
      {
        short: "কোনো password নেই",
        title: "যে protocol যে কারো কথা মেনে চলে",
        body: [
          "Substation গুলো যে ভাষায় কথা বলে তা বদ্ধ wire-এর জন্য design করা হয়েছিল, খোলা network-এর জন্য নয়। <b>Modbus</b> 1979 সালের, আর DNP3, মূল design অনুযায়ী, কোনো login-ই নেই: একটা command মেনে চলা হয় কারণ এটা এসেছে।",
          "US standards body NIST বলে এই protocol গুলোর অনেকগুলো “do not typically require any authentication to remotely execute commands on a control device”। তাই একমাত্র রক্ষা হলো অপরিচিতদের network থেকে দূরে রাখা।",
        ],
      },
      {
        short: "Phishing",
        title: "ছয় মাস ভেতরে",
        body: [
          "Ukraine-এ, attacker-রা আঞ্চলিক বিদ্যুৎ কোম্পানির staff-এর কাছে malware BlackEnergy 3 বহন করা phishing email পাঠায়। তারা আঘাত করার ছয় মাসেরও বেশি আগে ঢুকে পড়েছিল, US বিদ্যুৎ খাতের নিজের বিশ্লেষণ অনুযায়ী।",
          "তারা সেই মাসগুলো নীরবে কাটায়: password চুরি করে, network map করে, আর office computer থেকে substation চালানো control system পর্যন্ত পথ খুঁজে বের করে।",
        ],
        changes: ["+ Mallory"],
      },
      {
        short: "আলো বন্ধ",
        title: "23 December 2015",
        body: [
          "23 December 2015-এর বিকেলে, attacker-রা operator-দের computer-এ ইতিমধ্যে থাকা remote-administration tool ব্যবহার করে control screen গুলো দখল করে। সেখান থেকে তারা substation-এর পর substation-এ breaker খুলে দেয়।",
          "তিনটা আঞ্চলিক বিদ্যুৎ কোম্পানির প্রায় 225,000 গ্রাহক শীতকালে কয়েক ঘণ্টা power হারায়। এটাকে ব্যাপকভাবে প্রথম জানা cyberattack হিসেবে বর্ণনা করা হয় যা একটা blackout ঘটায়।",
        ],
      },
      {
        short: "Fix ধীর করো",
        title: "আবার চালু করা কঠিন করো",
        body: [
          "Breaker খোলা ছিল পরিকল্পনার শুধু অর্ধেক। Attacker-রা KillDisk দিয়ে computer মুছে দেয়, আর substation গুলোতে serial-to-Ethernet converter-এর firmware নষ্ট করে, যাতে breaker বন্ধ করার remote command পেরোতে না পারে।",
          "এদিকে একটা ফোন কলের বন্যা কোম্পানিগুলোর call centre আটকে দেয়, তাই গ্রাহকরা outage রিপোর্ট করতে পারে না। প্রতিটা ধাপ একই জিনিসের লক্ষ্য: আলো যত বেশি সময় বন্ধ রাখা।",
        ],
      },
      {
        short: "হাতে",
        title: "Manual fallback",
        body: [
          "কোম্পানিগুলো power ফিরিয়ে আনে <b>manual operation</b>-এ সরে গিয়ে: substation গুলো তাদের বিরুদ্ধে ঘোরানো network ছাড়া চালানো। Ukraine-এর grid-এর এখনো equipment আর তা করার মানুষ ছিল।",
          "এটাই শিক্ষা যা সর্বত্র utility নেয়: network বন্ধ রেখে grid চালানোর একটা উপায় রাখুন, আর অনুশীলন করুন। কোনো manual fallback ছাড়া একটা automated grid অনেক বেশি সময় অন্ধকার থাকত।",
        ],
        changes: ["− Mallory"],
      },
      {
        short: "Industroyer",
        title: "2016: কোনো হাত লাগে না",
        body: [
          "17 December 2016-এ Kyiv-এর এক অংশের power প্রায় 75 মিনিটের জন্য বন্ধ হয়ে যায়, ওই রাতের সময়ে শহরের খরচের প্রায় পঞ্চম ভাগ, grid operator অনুযায়ী। এবার লক্ষ্য ছিল একটা বড় transmission substation।",
          "Malware, পরে নাম দেওয়া <b>Industroyer</b>, grid-এর নিজের protocol গুলো সরাসরি বলত, IEC 60870-5-101 আর 104, IEC 61850 আর OPC DA, আর নিজে open command গুলো পাঠাত। কাউকে screen-এর সামনে বসতে হয়নি: attack automated ছিল, আর পুনরায় ব্যবহারযোগ্য।",
        ],
        changes: ["+ Mallory, grid-এর protocol বলা malware হাতে"],
      },
      {
        short: "Industroyer2",
        title: "2022: সময়ে ধরা",
        body: [
          "April 2022-এ একই group, Sandworm, যাকে US আর UK Russia-র military intelligence-এর সঙ্গে যুক্ত করে, একটা Ukrainian energy company-র high-voltage substation গুলোর বিরুদ্ধে আবার চেষ্টা করে। Outage শুক্রবার 8 April সন্ধ্যার জন্য নির্ধারিত ছিল।",
          "12 April-এ Ukraine-এর CERT-UA আর security firm ESET নতুন malware, Industroyer2 ঘোষণা করে, আর CERT-UA বলেছিল attack ঠেকানো হয়েছে। 2015 আর 2016 পড়াশোনা করা defender-রা জানত কী খুঁজতে হবে।",
        ],
      },
      {
        short: "Volt Typhoon",
        title: "ভেতরে অপেক্ষা",
        body: [
          "প্রতিটা অনুপ্রবেশকারী কিছু বন্ধ করে না। 7 February 2024-এ CISA, NSA আর FBI সতর্ক করে যে China-যুক্ত একটা group, Volt Typhoon, “একাধিক critical infrastructure সংস্থার IT পরিবেশ compromised” করেছিল, মূলত communications, energy, transport আর water-এ।",
          "Agency গুলো বলেছিল group-টা control system গুলোতে সরে গিয়ে ব্যাহত করতে “pre-positioning” করছিল, আর কিছু ভুক্তভোগীর মধ্যে অন্তত পাঁচ বছর foothold রেখেছিল। কিছুই অন্ধকার হয়নি: উদ্বেগ হলো সংকটের জন্য জমা রাখা access।",
        ],
        changes: ["~ Mallory নীরব অনুপ্রবেশকারী হয়ে যায়"],
      },
      {
        short: "আলাদা করো",
        title: "Control গুলো দেওয়ালঘেরা করো",
        body: [
          "প্রধান defense হলো <b>segmentation</b>: control network-কে office network থেকে আলাদা রাখা, যত কম সম্ভব crossing point সহ, প্রতিটা কড়াভাবে দেখা আর multi-factor login লাগা। সবচেয়ে শক্তিশালী হলো একটা <b>data diode</b>, একটা একমুখী link যা reading গুলো office-এ বাইরে যেতে দেয় কিন্তু ভৌতভাবে কিছু ভেতরে বহন করতে পারে না।",
          "ছোট সংখ্যা কেন তা দেখায়। 100 staff-এর মধ্যে 1 জন phishing email click করলে, 1,000 staff-এর একটা utility-র কাছে প্রায় 10টা সংক্রমিত office computer থাকে। একটা diode দিয়ে, ওই 10টার কোনোটাই একটা breaker-এ একটা command-ও পাঠাতে পারে না।",
        ],
        changes: ["~ office connection-এর বদলে একটা একমুখী link"],
      },
      {
        short: "পুরনো kit",
        title: "দশক ধরে টিকে থাকা equipment",
        body: [
          "Grid equipment দশক চলে, তাই 1990-এর দশকে install করা একটা substation এখনো কোনো login ছাড়া একটা protocol বলতে পারে। DNP3 2012 সালে optional authentication পায়, কিন্তু শুধু নতুন device গুলোতে আছে, আর একটা substation-এর kit বদলানো মানে খরচ আর পরিকল্পিত outage।",
          "তাই defender-রা বদলে পুরনো device গুলোকে মোড়ায়: monitoring যা grid-এর স্বাভাবিক traffic শেখে আর অপ্রত্যাশিত “open” command এলে alarm তোলে, এমন machine থেকে যা কখনো একটা পাঠায় না।",
        ],
      },
      {
        short: "Recap",
        title: "Recap",
        body: [
          "Grid control protocol যেকোনো command মেনে চলে যা তাদের কাছে পৌঁছায়, তাই network-টাই একমাত্র lock। Ukraine-এ 2015 সালে attacker-রা ছয় মাস আগে phishing দিয়ে ঢুকে, operator-দের নিজের screen থেকে breaker খুলে 225,000 গ্রাহককে কেটে দেয় যতক্ষণ না staff manual-এ সরে যায়। 2016 সালে Industroyer নিজে protocol গুলো বলেছে; 2022 সালে Industroyer2 সময়ে ধরা পড়ে, আর Volt Typhoon দেখায় অনুপ্রবেশকারীরা বছর ধরে অপেক্ষা করতে পারে। আলাদা network, একমুখী link, traffic monitoring আর অনুশীলন করা manual fallback-ই defense।",
          "Scorecard: brute force আর quantum টিকে থাকে, কারণ ভাঙার মতো কোনো password বা encryption ছিল না। Bug এটাকে ভাঙে: protocol গুলো যে কাউকে মেনে চলে। মানুষও এটাকে ভাঙে, একটা করে phishing email দিয়ে, আর AI সেই email গুলো আরও বিশ্বাসযোগ্য করে আরও বেঁকায়।",
        ],
      },
    ],
  },
  "stuxnet": {
    goals: [
      "Stuxnet কীভাবে air gap পেরোল",
      "কেন এটা শুধু একটা plant-এ attack করল",
      "কীভাবে এটা centrifuge গুলো ক্ষইয়ে দিল",
      "Screen গুলো কেন কিছুই ভুল দেখায়নি",
    ],
    steps: [
      {
        short: "Centrifuge",
        title: "প্রতি সেকেন্ডে 1,064 ঘূর্ণন",
        body: [
          "Uranium enrich করা মানে tall centrifuge গুলোতে uranium gas ঘোরানো, লম্বা শিকলে যুক্ত যাকে বলে cascade। Iran-এর Natanz-এ, IR-1 centrifuge গুলো প্রায় 1,064 Hz-এ চলত: প্রতি সেকেন্ডে 1,064 ঘূর্ণন, বা প্রতি মিনিটে 63,840।",
          "Frequency converter গুলো প্রতিটা centrifuge-এর গতি ঠিক করে। তারা Siemens controller, PLC নামের ছোট industrial computer থেকে নির্দেশ নেয়, যা engineer-রা একটা সাধারণ Windows PC থেকে program করে। Operator-রা screen-এ গতি দেখে।",
        ],
      },
      {
        short: "Air gap",
        title: "Internet-এ নয়",
        body: [
          "Plant-এর control network internet-এর সঙ্গে যুক্ত ছিল না। এই বিচ্ছিন্নতাকে বলে <b>air gap</b>, আর সবচেয়ে গুরুত্বপূর্ণ system গুলোর জন্য এটা একটা সাধারণ defense: ভেতরে যাওয়ার কোনো network পথ নেই মানে কোনো remote attacker নেই।",
          "কিন্তু একটা air gap শুধু network আটকায়। File গুলো তবু এটা পেরোয় যখনই কেউ একটা USB drive, একটা laptop বা একটা software update আনে।",
        ],
        changes: ["+ বাইরের দুনিয়া, air gap পেরিয়ে"],
      },
      {
        short: "USB",
        title: "একটা USB drive-এ বহন হয়ে ঢোকা",
        body: [
          "Stuxnet USB drive গুলোতে ভ্রমণ করে। Windows কীভাবে shortcut icon দেখাত তার একটা ত্রুটির মানে শুধু drive-এর folder খোলাই এটা চালিয়ে দিত, কোনো clicking লাগেনি। ভেতরে ঢুকে, এটা network জুড়ে ছড়ায় আর engineer-রা ভাগ করা Siemens project file গুলোতেও লুকায়।",
          "ওই shortcut ত্রুটিটা Stuxnet-এর <b>চার</b>টা Windows zero-day-এর একটা ছিল: ত্রুটি যেগুলো কেউ রিপোর্ট করেনি, তাই কোনো patch ছিল না। বেশির ভাগ malware কোনোটাই ব্যবহার করে না।",
        ],
      },
      {
        short: "Signed",
        title: "চুরি করা key দিয়ে signed",
        body: [
          "Windows একটা driver install করার আগে সতর্ক করে যা signed নয়। Stuxnet-এর driver গুলো signed ছিল, দুটো আসল hardware নির্মাতা Realtek আর JMicron-এর বৈধ certificate দিয়ে, যাদের private key চুরি হয়েছিল।",
          "তাই Windows কোনো গুঞ্জন ছাড়াই সেগুলো install করে। একটা signature প্রমাণ করে কোন key কিছু sign করেছে, তার মালিক তা করতে চেয়েছিল কি না নয়, তাই signing key রক্ষা করা math-এর মতোই গুরুত্বপূর্ণ।",
        ],
      },
      {
        short: "একটা লক্ষ্য",
        title: "এটা সবাইকে উপেক্ষা করল",
        body: [
          "September 2010 নাগাদ Stuxnet 155-এর বেশি দেশে প্রায় 100,000 computer সংক্রমিত করেছিল, তাদের প্রায় 60% Iran-এ। প্রায় সবগুলোতেই এটা মোটেও কিছু করেনি।",
          "কাজ করার আগে এটা Siemens Step 7 software, S7-315 বা S7-417 controller, আর খুব নির্দিষ্টভাবে তারে বাঁধা frequency converter খুঁজত। শুধু মিলে যাওয়া একটা plant-ই এটাকে জাগাত। এটা একটা লক্ষ্যের জন্য তৈরি একটা অস্ত্র ছিল।",
        ],
        changes: ["− বাইরের দুনিয়া"],
      },
      {
        short: "দেখা",
        title: "প্রথমে, এটা দেখল",
        body: [
          "একটা মিলে যাওয়া plant-এ, Stuxnet controller-এর program বদলায়, কিন্তু প্রথমে শুধু দেখে। প্রায় 13 দিন এটা centrifuge গুলোকে স্বাভাবিকভাবে চলতে দেয়।",
          "দেখতে দেখতে, এটা record করে স্বাভাবিক কেমন দেখায়, operator-দের screen দেখতে অভ্যস্ত গতি গুলো সহ। সেই recording ছিল পরের জন্য।",
        ],
      },
      {
        short: "গতি বাড়াও",
        title: "15 মিনিটের জন্য 1,410 Hz",
        body: [
          "তারপর এটা drive গুলোকে <b>1,410 Hz</b>-এ ঠেলে দেয় প্রায় 15 মিনিটের জন্য। ছোট সংখ্যা দেখায় কেন সেটা আঘাত করে: 1,410 ÷ 1,064 ≈ 1.33, এক তৃতীয়াংশ দ্রুত।",
          "একটা ঘূর্ণায়মান rotor ভেঙে ফেলতে চেষ্টা করা বল গতির square-এর সঙ্গে বাড়ে, তাই 1.33² ≈ 1.76: প্রায় 76% বেশি চাপ। এরপর, এটা প্রায় 27 দিন তাদের আবার স্বাভাবিকভাবে চলতে দেয়।",
        ],
      },
      {
        short: "ধীর করো",
        title: "2 Hz, তারপর আবার ওপরে",
        body: [
          "পরের attack উল্টো দিকে যায়: <b>2 Hz</b>-এ নেমে, প্রায় থেমে, প্রায় 50 মিনিটের জন্য, তারপর আবার 1,064 Hz-এ ওপরে। ওই আকারের একটা rotor ধীর করে আবার ঘোরানোতেও চাপ পড়ে।",
          "দুটো attack তখন পালাক্রমে হয়, মোটামুটি প্রতি 27 দিনে। কিছুই বিস্ফোরিত হয়নি। Centrifuge গুলো শুধু যত হওয়া উচিত তার চেয়ে বেশি ব্যর্থ হয়, একটা ধীর নিষ্কাশন যা plant-এর সমস্যা মনে হয়, শত্রু নয়।",
        ],
      },
      {
        short: "Screen",
        title: "Screen গুলো বলত সব ঠিক আছে",
        body: [
          "Rotor গুলো দৌড়ানোর বা হামাগুড়ি দেওয়ার সময়, Stuxnet monitoring software-এ record করা স্বাভাবিক reading গুলো ফিরিয়ে চালায়। Operator-দের screen পুরো সময় 1,064 Hz দেখায়।",
          "Symantec-এর বিশ্লেষকরা speed attack-এ এই replay খুঁজে পান, আর গবেষক Ralph Langner plant-এর valve গুলোর উপর দ্বিতীয় একটা attack-এ একইভাবে loop করা 21-সেকেন্ডের একটা recording বর্ণনা করেন। দেখছিল মানুষের কিছু থামানোর কোনো কারণ ছিল না।",
        ],
      },
      {
        short: "জানা গেল",
        title: "প্রায় 1,000টা centrifuge",
        body: [
          "UN nuclear agency-র পরিদর্শন data, Institute for Science and International Security দিয়ে বিশ্লেষণ করা, পরামর্শ দেয় Iran late 2009 বা early 2010-এ Natanz-এ প্রায় 1,000টা IR-1 centrifuge সরিয়ে বদলায়।",
          "একটা ছোট antivirus কোম্পানি 17 June 2010-এ worm-টা রিপোর্ট করে, লক্ষ্যের অনেক বাইরে ছড়িয়ে যাওয়ার পর। 1 June 2012-এ New York Times রিপোর্ট করে এটা President Bush-এর অধীনে শুরু হওয়া, code-named Olympic Games, একটা US আর Israeli operation ছিল। কোনো সরকারই এটা স্বীকার করেনি।",
        ],
      },
      {
        short: "Defence",
        title: "Screen নয়, physics-কে বিশ্বাস করো",
        body: [
          "কয়েকটা স্তর প্রতিটাই Stuxnet-এর কাজ কঠিনতর করে দিত: কোন USB drive আর laptop ঢুকতে পারে নিয়ন্ত্রণ করা, engineering PC গুলোতে শুধু অনুমোদিত program চলতে দেওয়া, আর controller গুলো শুধু signed, পর্যালোচনা করা program change মেনে নিতে বাধ্য করা।",
          "আর physics স্বাধীনভাবে যাচাই করুন। Controller-কে পাশ কাটিয়ে তার নিজের display-তে তারে বাঁধা একটা আলাদা speed বা vibration sensor, মূল screen যত বিশ্বাসযোগ্যভাবেই মিথ্যা বলুক 1,410 Hz দেখাত।",
        ],
        changes: ["~ নিজের display-এ একটা স্বাধীন speed sensor"],
      },
      {
        short: "Recap",
        title: "Recap",
        body: [
          "Stuxnet চারটা Windows zero-day আর চুরি হওয়া certificate দিয়ে signed driver ব্যবহার করে USB drive গুলোতে Natanz-এর air gap পেরোয়। এটা প্রায় 100,000 computer সংক্রমিত করে কিন্তু শুধু যে plant-এর জন্য তৈরি হয়েছিল সেখানেই জাগে। সেখানে এটা 13 দিন দেখে, তারপর operator-দের স্বাভাবিক reading ফিরিয়ে চালাতে চালাতে 1,410 Hz আর 2 Hz attack পালাক্রমে করে; প্রায় 1,000টা centrifuge বদলানো হয়। Gap পেরোয় যা নিয়ন্ত্রণ করুন, controller যা চালায় তা sign করুন, আর attacker পৌঁছাতে পারে না এমন sensor দিয়ে physics যাচাই করুন।",
          "Scorecard: brute force আর quantum টিকে থাকে, কারণ কিছুই decrypt করা হয়নি। Bug এটাকে ভাঙে: চারটা zero-day। মানুষ এটাকে বেঁকায়, কারণ কেউ drive-টা বহন করে এনেছিল। AI টিকে থাকে: এতে বছরের expert মানুষের কাজ লেগেছে।",
        ],
      },
    ],
  },
  "ransomware": {
    goals: [
      "Lock হওয়া file কীভাবে আসল জগতের service থামায়",
      "একটা password দুবার কীভাবে যথেষ্ট ছিল",
      "Double extortion কী যোগ করে",
      "Offline backup আর MFA কেন সবচেয়ে গুরুত্বপূর্ণ",
    ],
    steps: [
      {
        short: "Ransomware",
        title: "শক্তিশালী encryption, উল্টো ঘোরানো",
        body: [
          "Ransomware একটা সংস্থার file গুলো encrypt করে আর key ফেরত বেচে। Encryption-টাই একই শক্তিশালী math যা এই course ধরে প্রশংসা করেছে, ঠিক এটাই সমস্যা: key ছাড়া, file গুলো চলে গেছে।",
          "লক্ষ্য data-টা এতটা নয়, যতটা তা অনুমোদন করা কাজ। একটা হাসপাতাল যা রোগীর record খুলতে পারে না, বা একটা pipeline যা জ্বালানির বিল করতে পারে না, দ্রুত payment করতে চাপে থাকে।",
        ],
      },
      {
        short: "WannaCry",
        title: "WannaCry নিজে নিজে ছড়ায়",
        body: [
          "12 May 2017-এ WannaCry নিজে থেকে পৃথিবী জুড়ে ছড়ায়, কোনো clicking লাগেনি। এটা <b>EternalBlue</b> ব্যবহার করে, US National Security Agency থেকে চুরি হওয়া আর 14 April-এ Shadow Brokers নামের একটা group দ্বারা ফাঁস করা একটা Windows ত্রুটির exploit।",
          "Microsoft 14 March-এ patch, MS17-010, প্রকাশ করেছিল: attack-এর 59 দিন আগে। যেসব computer এটা install করেনি সেগুলো খোলা ছিল। Europol অন্তত 150টা দেশে 200,000-এর বেশি ভুক্তভোগী গোনে।",
        ],
        changes: ["+ Mallory", "~ VPN হয়ে যায় unpatched Windows"],
      },
      {
        short: "The NHS",
        title: "বাদ পড়া appointment",
        body: [
          "England-এ, NHS-এর 236টা hospital trust-এর অন্তত 80টা প্রভাবিত হয়: 34টা সংক্রমিত আর device থেকে lock হয়ে, 46টা বিঘ্নিত। তেমনি 603টা GP practice আর অন্য NHS সংস্থা। পাঁচটা emergency department-কে রোগীদের অন্যত্র পাঠাতে হয়।",
          "National Audit Office অনুযায়ী প্রায় 19,000 appointment বাতিল হয়। সরকার পরে খরচ £92 million-এ রাখে: £19 million হারানো output-এ আর £73 million IT খরচে।",
        ],
      },
      {
        short: "Kill switch",
        title: "ভাগ্যক্রমে থামল",
        body: [
          "12 May সন্ধ্যায় একজন security গবেষক লক্ষ্য করেন WannaCry এমন একটা web address যাচাই করে যা কেউ নিবন্ধন করেনি। তিনি সেটা নিবন্ধন করেন, আর তা code-এ তৈরি একটা kill switch ট্রিপ করে: নতুন সংক্রমণ ছড়ানো বন্ধ হয়ে যায়।",
          "17 December 2017-এ UK আর US সরকার WannaCry-কে উত্তর কোরিয়ার বলে দাবি করে। শিক্ষাটা আটকে যায়: fix 59 দিন ধরে ছিল, আর patching নয়, ভাগ্যই outbreak শেষ করে।",
        ],
      },
      {
        short: "Colonial",
        title: "একটা pipeline থামে",
        body: [
          "7 May 2021, ভোর 5টার ঠিক আগে, Colonial Pipeline তার business network-এ ransomware খুঁজে পায়। এর pipeline 5,500 mile চলে আর US East Coast-এ ব্যবহৃত জ্বালানির প্রায় 45% বহন করে। কোম্পানি পুরো pipeline বন্ধ করে দেয়; এটা 12 May সন্ধ্যায় আবার শুরু হয়।",
          "Colonial gang, DarkSide-কে 75 bitcoin, প্রায় $4.4 million, payment করে। 7 June-এ US Justice Department ঘোষণা করে তারা তার মধ্যে 63.7টা, প্রায় $2.3 million, ফিরিয়ে নিয়েছে।",
        ],
        changes: ["~ হাসপাতাল হয়ে যায় Colonial Pipeline"],
      },
      {
        short: "একটা password",
        title: "একটা পুরনো VPN account, কোনো MFA নেই",
        body: [
          "ঢোকার পথ ছিল শুধু password দিয়ে রক্ষিত একটা legacy VPN account, কোনো multi-factor authentication ছাড়া, Colonial-এর chief executive 8 June 2021-এ US Senate-কে বলেন। তদন্তকারীরা পরে ফাঁস হওয়া credential-এর একটা batch-এ password-টা খুঁজে পান, যদিও attacker-রা কীভাবে এটা পেয়েছে জানা নেই।",
          "ছোট সংখ্যা ফাঁকটা দেখায়। এক factor দিয়ে, Mallory-র একটা secret লাগে। MFA দিয়ে তার ওই password আর employee-এর ফোন বা security key লাগবে, যা একটা ফাঁস হওয়া তালিকায় থাকে না।",
        ],
      },
      {
        short: "Change",
        title: "Change Healthcare, 2024",
        body: [
          "12 February 2024-এ criminal-রা চুরি হওয়া credential দিয়ে একটা Change Healthcare remote-access portal-এ login করে। Portal-এ কোনো multi-factor authentication ছিল না, UnitedHealth-এর chief executive Senate-কে বলেন। নয় দিন পরে, 21 February-এ, ALPHV gang তার ransomware ছেড়ে দেয়।",
          "Change US healthcare-এর বিশাল অংশের জন্য insurance claim আর payment সামলায়, তাই pharmacy আর clinic গুলো স্বাভাবিকভাবে claim প্রসেস করতে পারছিল না; 99% pharmacy আবার পারতে 7 March হয়। UnitedHealth $22 million ransom payment করে আর provider-দের $1 billion-এর বেশি অগ্রিম দেয়।",
        ],
        changes: ["~ Colonial হয়ে যায় Change Healthcare"],
      },
      {
        short: "Double",
        title: "আগে চুরি, তারপর encrypt",
        body: [
          "Gang গুলো এখন encrypt করার আগে data বের করে copy করে, তারপর ভুক্তভোগী payment না করলে প্রকাশের হুমকি দেয়। CISA একে <b>double extortion</b> বলে। Backup থেকে ফিরিয়ে আনা কাজ আবার চালায়, কিন্তু criminal-দের কাছ থেকে data ফিরিয়ে আনে না।",
          "Change Healthcare-এর চুরি হওয়া data 192.7 million মানুষকে কভার করে, চূড়ান্ত গণনা যা July 2025-এ US regulator-দের দিয়েছিল: US জনসংখ্যার অর্ধেকের অনেক বেশি।",
        ],
      },
      {
        short: "Backup",
        title: "তারা backup গুলোর জন্যও যায়",
        body: [
          "Attacker-রা জানে backup-ই বেরোনোর পথ, তাই ransomware ছাড়ার আগে সেগুলো খোঁজে। Network পৌঁছাতে পারে এমন একটা backup, একটা server-এ বা plugged-in থাকা একটা drive-এ, বাকি সবকিছুর সঙ্গে encrypt হয়ে যায়।",
          "তারপর ভুক্তভোগীর সবকিছুর দুটো copy থাকে, দুটোই lock। Payment করাই একমাত্র বিকল্প মনে হতে শুরু করে, যেটাই কথা।",
        ],
        changes: ["~ হাসপাতালে ফিরে"],
      },
      {
        short: "Offline",
        title: "যে copy-তে তারা পৌঁছাতে পারে না",
        body: [
          "CISA-এর প্রথম পরামর্শ: “Maintain offline, encrypted backups of critical data”, আর সেগুলো ফিরিয়ে আনা পরীক্ষা করুন। সংযুক্ত নয় এমন একটা copy network-এর কিছু দ্বারা encrypt করা যায় না, Mallory যত গভীরেই ঢুকুক।",
          "ছোট সংখ্যা লেনদেনটা পরিষ্কার করে। গত রাতের offline copy অক্ষত থাকলে, সবচেয়ে খারাপ ক্ষেত্র এক দিনের হারানো কাজ, ransom নয়। সেটা শুধু টিকে থাকে যদি ফিরিয়ে আনা অনুশীলন করা হয়ে থাকে: একটা অপরীক্ষিত backup একটা আশা।",
        ],
        changes: ["+ একটা offline copy, সংযুক্ত নয়"],
      },
      {
        short: "Defence",
        title: "যে দরজা তারা ব্যবহার করেছিল বন্ধ করো",
        body: [
          "প্রতিটা কেসে একটা স্পষ্ট ঢোকার পথ ছিল। CISA-এর নির্দেশিকা প্রতিটার উত্তর দেয়: “Implement phishing-resistant MFA for all services” (Colonial আর Change), “Regularly patch and update software” (WannaCry-এর 59 দিন), আর network segment করুন যাতে একটা ঢুকে পড়া সবকিছুর কাছে পৌঁছাতে না পারে।",
          "VPN-এ MFA দিয়ে, ফাঁস হওয়া password একা কিছুই খোলে না; patch দিয়ে, EternalBlue কোনো ছিদ্র খুঁজে পায় না; segment দিয়ে, business network-এর ransomware pipeline-এর control গুলোতে পৌঁছাতে পারে না।",
        ],
        changes: ["− ransom note"],
      },
      {
        short: "Recap",
        title: "Recap",
        body: [
          "Ransomware শক্তিশালী encryption-কে তার মালিকের বিরুদ্ধে ঘোরায়, আসল কাজ থামানোর লক্ষ্যে। WannaCry patch বেরোনোর 59 দিন পর চুরি হওয়া একটা NSA exploit ব্যবহার করে আর প্রায় 19,000 NHS appointment বাতিল করে। Colonial Pipeline আর Change Healthcare দুটোই এমন একটা account দিয়ে শুরু হয় যার কোনো MFA ছিল না, আর gang গুলো এখন encrypt করার আগে data চুরি করে। Phishing-resistant MFA, দ্রুত patching, segmentation, আর অনুশীলন করা offline backup ফিরিয়ে আনা — এগুলোই defense।",
          "Scorecard: brute force আর quantum টিকে থাকে; encryption-ই কাজ করা অংশ। Bug এটাকে ভাঙে, EternalBlue থেকে ধীর patching পর্যন্ত। মানুষ এটাকে ভাঙে, একটা password আর কোনো MFA ছাড়া, দুবার। AI দ্রুততর phishing আর অনুপ্রবেশ দিয়ে এটাকে আরও বেঁকায়।",
        ],
      },
    ],
  },
  "one-bad-update": {
    goals: [
      "Security software কেন এত গভীরে চলে",
      "20টা মান কীভাবে 8.5 million PC crash করল",
      "প্রতিটা machine-এর কেন হাতে মেরামত লাগল",
      "Staged rollout কীভাবে ক্ষতি সীমিত করে",
    ],
    steps: [
      {
        short: "গভীর আর দ্রুত",
        title: "প্রতিটা computer-এর ভেতরে একজন প্রহরী",
        body: [
          "বড় সংস্থা গুলো প্রতিটা computer-এ <b>EDR</b> নামের security software চালায়, endpoint detection and response। সবকিছু দেখতে, এটা Windows <b>kernel</b>-এর ভেতরে চলে, system-এর core, পুরো access নিয়ে।",
          "আর নতুন attack-এর সঙ্গে তাল মেলাতে, vendor এটাকে দিনে কয়েকবার automatic নতুন detection content পাঠায়। CrowdStrike-এর Falcon sensor সবচেয়ে ব্যাপক ব্যবহৃতগুলোর একটা। গভীর access আর দ্রুত update-ই এটাকে তার কাজে ভালো করে।",
        ],
      },
      {
        short: "04:09 UTC",
        title: "শুক্রবার, 04:09 UTC",
        body: [
          "Friday 19 July 2024, 04:09 UTC-এ, CrowdStrike একটা রুটিন content update, <b>Channel File 291</b>, তার sensor চালানো Windows computer গুলোতে প্রকাশ করে। যেটা load করল প্রতিটা crash করে blue screen-এ, তারপর restart-এর প্রতিবার আবার crash করে।",
          "CrowdStrike 05:27 UTC-এ, 78 মিনিট পরে, file-টা তুলে নেয়। ততদিনে ওই 78 মিনিটে online ছিল এমন প্রতিটা machine, পৃথিবীর যেকোনো জায়গায়, ইতিমধ্যে এটা পেয়ে গেছে।",
        ],
      },
      {
        short: "21 বনাম 20",
        title: "20-এর একটা তালিকার 21তম item",
        body: [
          "CrowdStrike-এর root-cause রিপোর্ট: একটা নতুন ধরনের detection template <b>21</b>টা input field সংজ্ঞায়িত করে, কিন্তু সেটাকে খাওয়ানো code শুধু <b>20</b>টা মান সরবরাহ করে। নতুন file যখন তাকে 21তম যাচাই করতে বলে, sensor data-র শেষ পেরিয়ে পড়ে, একটা <b>out-of-bounds read</b>।",
          "সাধারণ app-এ, সেটা app crash করে। Kernel-এ, এটা পুরো computer crash করে। Release-এর আগে নতুন content পরীক্ষা করা যাচাই গুলো অমিলটা ধরতে পারেনি।",
        ],
      },
      {
        short: "8.5 million",
        title: "1%-এর কম, সবচেয়ে খারাপ জায়গায়",
        body: [
          "Microsoft অনুমান করে 8.5 million Windows device crash করে: “সব Windows machine-এর এক শতাংশের কম”। কিন্তু EDR বড় সংস্থা কেনে, তাই ওই 1% কেন্দ্রীভূত হয়েছিল airline, হাসপাতাল, bank, broadcaster আর emergency service গুলোতে।",
          "ছোট সংখ্যা নাগাল দেখায়: 78 মিনিটে 8.5 million machine মানে প্রতি মিনিটে 100,000-এর বেশি, এই course-এর যেকোনো worm-এর চেয়ে দ্রুত, আর তাদের একটাকেও attack করা হয়নি।",
        ],
      },
      {
        short: "Grounded",
        title: "Flight, হাসপাতাল, 911",
        body: [
          "Airline গুলো যাত্রী check in বা crew schedule করতে পারছিল না। Delta পাঁচ দিনে প্রায় 7,000 flight বাতিল করে আর তার লোকসান “অন্তত $500 million”-এ রাখে। Alaska-তে, 911 আর non-emergency নম্বরগুলো রাজ্য জুড়ে কাজ করা বন্ধ করে।",
          "বীমাকারী Parametrix Fortune 500 কোম্পানির জন্য $5.4 billion লোকসান অনুমান করে, Microsoft বাদে, যার মধ্যে শুধু 10% থেকে 20% বীমাযুক্ত হবে। সেটা একটা model, গণনা নয়, কিন্তু আকার দেয়।",
        ],
      },
      {
        short: "হাতে",
        title: "একবারে একটা machine",
        body: [
          "শুরু হওয়ার সময় crash করা একটা computer একটা fix download করতে পারে না। Microsoft-এর নির্দেশনা: Safe Mode বা recovery screen-এ boot করুন, CrowdStrike driver folder-এ যান, C-00000291 দিয়ে শুরু হওয়া file মুছুন, আর restart করুন।",
          "বেশির ভাগ কোম্পানি laptop BitLocker দিয়ে তাদের disk encrypt করে, তাই প্রতিটা প্রথমে তার নিজের 48-digit recovery key চায়, যা IT-কে lookup করতে হতো। প্রতিটা machine-এ শুধু 15 মিনিট লাগলে, 8.5 million-এর জন্য প্রায় 2 million ঘণ্টা হাতে কাজ লাগত।",
        ],
      },
      {
        short: "কোনো attacker নেই",
        title: "Availability-ও security",
        body: [
          "কেউ কাউকে attack করেনি। কিন্তু একটা হাসপাতালের জন্য, শুরু না হওয়া একটা computer একটা wiper-আঘাত করা computer-এর মতোই অনুপলব্ধ, আর availability হলো security রক্ষা করা তিনটে জিনিসের একটা, secrecy আর integrity-এর পাশাপাশি।",
          "একটা software যত গভীরে আর বিস্তৃত চলে, একটা ভুলের খরচ তত বেশি। একজন vendor-কে kernel access আর automatic update দেওয়া মানে তার detection-এর মতোই তার testing আর release প্রক্রিয়াকে বিশ্বাস করা।",
        ],
      },
      {
        short: "Fastly",
        title: "প্রথমবার নয়",
        body: [
          "একই আকৃতি আগেও ঘটেছিল। 8 June 2021-এ Fastly-র একজন গ্রাহক, বড় site গুলোর জন্য web content পৌঁছে দেওয়া একটা কোম্পানি, একটা বৈধ setting বদল ঠেলে দেয় যা একটা লুকানো bug ঘটায়। মিনিটের মধ্যে “আমাদের network-এর 85%” error ফিরিয়ে দিচ্ছিল, আর অনেক বড় news আর shopping site নেমে যায়।",
          "Fastly setting-টা খুঁজে বন্ধ করে দেয়, আর 49 মিনিটের মধ্যে তার network-এর 95% ফিরিয়ে আনে। দুটো কেসেই শিক্ষা: একসঙ্গে সব জায়গায় ঠেলে দেওয়া যেকোনো কিছু একসঙ্গে সব জায়গায় ভাঙতে পারে।",
        ],
        changes: ["~ vendor হয়ে যায় একটা content network"],
      },
      {
        short: "Canary",
        title: "প্রথমে কয়েকটায় চেষ্টা করো",
        body: [
          "Fix হলো একটা <b>staged rollout</b>। একটা বদল প্রথমে machine-এর একটা ছোট group-এ পাঠান, <b>canary</b> গুলো, সেগুলো দেখুন, আর শুধু তারপর rings-এ প্রশস্ত করুন: হাজার, তারপর লক্ষ।",
          "ছোট সংখ্যা পার্থক্য দেখায়। 1,000 machine-এ পাঠান আর এক ঘণ্টা অপেক্ষা করুন: file খারাপ হলে, 1,000 crash করে, 8.5 million নয়। CrowdStrike এখন canary testing আর তারপর পরপর deployment ring দিয়ে content পাঠায়, আর গ্রাহকদের কোথায় আর কখন পৌঁছাবে বেছে নিতে দেয়।",
        ],
        changes: ["~ CrowdStrike-এ ফিরে, এখন rings-এ"],
      },
      {
        short: "গতি",
        title: "ধীর rollout ফাঁক রাখে",
        body: [
          "Detection content নতুন attack দ্রুত থামাতে থাকে, আর সেটা stage করা পরের ring গুলোর জন্য রক্ষা দেরি করে। একটা নতুন attack ঘণ্টায় ছড়ালে, দিন নেওয়া একটা rollout অপেক্ষার সময় বেশির ভাগ machine ফাঁস রাখে।",
          "তাই উত্তর ধীর নয়; এটা মিনিট থেকে ঘণ্টায় মাপা ছোট ring, একটা canary এখনো সুস্থ আছে কি না automatic যাচাই, একটা বদল সঙ্গে সঙ্গে থামানো আর টেনে নেওয়ার ক্ষমতা, আর code-এর নিজের ভেতরে যাচাই, যেমন 21তম পড়ার আগে সত্যিই 21টা মান আছে যাচাই করা।",
        ],
      },
      {
        short: "আপনার পক্ষ",
        title: "গ্রাহকরা যা করতে পারে",
        body: [
          "সংস্থা গুলো update stage-ও করতে পারে: vendor-এর content প্রথমে test machine আর কম গুরুত্বপূর্ণ computer গুলোতে পৌঁছাতে দিন, আর 911 dispatch screen গুলো শেষে।",
          "আর তারা যেদিন একটা computer শুরু হবে না তার জন্য পরিকল্পনা করতে পারে: BitLocker recovery key গুলো যেখানে staff দ্রুত পৌঁছাতে পারে সেখানে রাখুন, আর হাতে machine পুনরুদ্ধার অনুশীলন করুন, একই উপায়ে যেমন grid lesson-এর operator-রা network ছাড়া চালানো অনুশীলন করেছিলেন।",
        ],
      },
      {
        short: "Recap",
        title: "Recap",
        body: [
          "Security software kernel-এ গভীরে চলে আর দিনে কয়েকবার update হয়, তাই একটা ভুল একসঙ্গে সব জায়গায় যায়। 19 July 2024-এ code যেখানে 21 আশা করেছিল সেখানে 20টা মানওয়ালা একটা CrowdStrike file 78 মিনিটে 8.5 million Windows machine crash করে; Delta প্রায় 7,000 flight বাতিল করে, Alaska 911 হারায়, আর প্রতিটা machine হাতে ঠিক করতে হয়। Canary, ছোট rollout ring, সঙ্গে সঙ্গে rollback, bounds যাচাই আর অনুশীলন করা recovery পরের ভুলটা ছোট রাখে।",
          "Scorecard: brute force আর quantum টিকে থাকে, কারণ কোনো attacker-ই ছিল না। Bug এটাকে ভাঙে: kernel-এ একটা out-of-bounds read। মানুষ এটাকে বেঁকায় একটা release প্রক্রিয়া দিয়ে যা file-টা সবাইকে একসঙ্গে পাঠিয়েছিল। AI টিকে থাকে: একটা plain coding bug-এর কোনোটাই লাগেনি।",
        ],
      },
    ],
  },
};
