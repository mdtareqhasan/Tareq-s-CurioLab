/* Natural Bangla copy for the Practice, Blueprints and Cheatsheets hubs. */

export const HUB_BN = {
  practice: {
    crumb: "অনুশীলন",
    title: "শেখা ধারণাগুলো কাজে লাগান",
    sub: "Lesson-এ শেখা ধারণাগুলো নিয়ে ছোট ছোট exercise করুন। প্রতিটি exercise কয়েক মিনিটের; আপনার result এই browser-এ save থাকবে।",
    done: "সম্পন্ন",
    solved: "সমাধান করা হয়েছে",
    sections: {
      incident: { title: "সমস্যা ঠিক করুন", note: "System-এ সমস্যা হয়েছে—একটি fix বেছে নিন এবং দেখুন তার প্রভাব কী হয়।" },
      spot: { title: "দুর্বল জায়গা খুঁজুন", note: "Diagram-টিই প্রশ্ন: কোন অংশটি আগে failure করবে, সেটি চিহ্নিত করুন।" },
      drill: { title: "হিসাব করুন", note: "প্রতিটি round-এ নতুন number দিয়ে দ্রুত estimate করুন।" },
      quiz: { title: "দ্রুত যাচাই", note: "একটি module নিয়ে কয়েকটি প্রশ্নের উত্তর দিন এবং প্রতিটির কারণ বুঝুন।" },
    },
    cards: {
      "db-melting": ["Database অতিরিক্ত চাপ নিচ্ছে", "Product page ধীরে খুলছে এবং database-এর load 92%। প্রথমে কোন solution নেবেন?"],
      "retry-storm": ["Retry storm শুরু হয়েছে", "Payments service এক মিনিট slow ছিল। এক ঘণ্টা পরও system স্বাভাবিক হয়নি—কেন, আর কীভাবে থামাবেন?"],
      "replica-lag": ["“Save করেছি, তবু হারিয়ে গেছে”", "User name বদলে reload করলে পুরোনো name দেখা যাচ্ছে। System down নয়—কী পরিবর্তন করবেন?"],
      "hot-shard": ["একটি shard অতিরিক্ত চাপ নিচ্ছে", "চারটি shard-এ user সমান, কিন্তু একটি shard-এর load 98%। শুধু পঞ্চম shard যোগ করলে সমস্যাটি কেন মিটবে না?"],
      "poison-message": ["যে job worker-দের crash করাচ্ছে", "Worker crash করে restart হচ্ছে, আবার crash করছে এবং backlog বাড়ছে। শুধু restart করলে কাজ হচ্ছে না কেন?"],
      "half-trip": ["Flight আছে, hotel আছে—গাড়ি নেই", "তিনটি service ও তিনটি database-এর booking মাঝপথে থেমে গেছে। অসম্পূর্ণ booking কীভাবে সামলাবেন?"],
      "invoice-1043": ["Invoice 1043 নিরাপদ তো?", "Customer address bar-এ একটি number বদলে অন্য company-র invoice দেখতে পাচ্ছে। কোথায় authorization ভুল?"],
      "bad-deploy": ["লুকানো bug-সহ release", "v42 সব test pass করেছে, কিন্তু real traffic-এ crash করবে। Safe deployment strategy বেছে নিন।"],
      spof: ["Single point of failure খুঁজুন", "আজ রাতে একটি machine fail করবে। কোন failure পুরো site বন্ধ করে দিতে পারে?"],
      bottleneck: ["একটি অংশ upgrade করার সুযোগ", "Latency সাত গুণ বেড়েছে, আর system-এর একটিমাত্র অংশ দ্বিগুণ করতে পারবেন। কোনটি বেছে নেবেন?"],
      "pinned-state": ["কী autoscaling আটকে দিচ্ছে?", "চাহিদা অনুযায়ী server বাড়াতে-কমাতে চান। System-এর কোন দুইটি বিষয় তা বাধা দিচ্ছে?"],
      napkin: ["Napkin math: পাঁচটি estimate", "Request per second, server, storage, bandwidth এবং memory—প্রতিটি round-এ নতুন number দিয়ে হিসাব করুন।"],
      "latency-math": ["Latency math: পাঁচটি হিসাব", "In-flight request, headroom, tail latency, cache hit rate এবং speed of light—দ্রুত হিসাব করুন।"],
      nines: ["Nines এবং downtime", "99.9% availability কত downtime allow করে, service chain-এর cost কত, এবং error budget কত দ্রুত শেষ হয়?"],
      "check-foundations": ["দ্রুত যাচাই: Foundations", "সময় কোথায় যাচ্ছে, load বাড়লে latency কীভাবে বদলায় এবং basic estimate—এই বিষয়গুলো যাচাই করুন।"],
      "check-scaling": ["দ্রুত যাচাই: Scaling", "Scale out, load balancer, stateless server, cache এবং CDN নিয়ে আপনার ধারণা যাচাই করুন।"],
      "check-data": ["দ্রুত যাচাই: Data & Storage", "কোন database বেছে নেবেন, index কীভাবে কাজ করে এবং একই seat দুইজনকে না দেওয়ার উপায়—এসব যাচাই করুন।"],
      "check-communication": ["দ্রুত যাচাই: Communication", "API, queue, event এবং screen-এ update পৌঁছানোর পদ্ধতি নিয়ে প্রশ্নের উত্তর দিন।"],
      "check-reliability": ["দ্রুত যাচাই: Reliability", "Availability, rate limit, retry এবং failure খুঁজে বের করার পদ্ধতি যাচাই করুন।"],
      "check-architecture": ["দ্রুত যাচাই: Architecture", "Service boundary, discovery, saga এবং event processing নিয়ে আপনার বোঝাপড়া পরীক্ষা করুন।"],
      "check-security": ["দ্রুত যাচাই: Security", "Password, permission, key এবং secret নিরাপদ রাখার ধারণাগুলো যাচাই করুন।"],
      "check-shipping": ["দ্রুত যাচাই: Shipping", "কোন test দরকার এবং কীভাবে এমন deployment করবেন যাতে প্রয়োজনে rollback করা যায়?"],
      "check-design": ["দ্রুত যাচাই: পুরো system", "System design-এর method এবং তিনটি complete design নিয়ে আপনার বোঝাপড়া পরীক্ষা করুন।"],
    },
  },
  blueprints: {
    crumb: "System-এর নকশা",
    title: "যে কোনো scale-এর পুরো system",
    sub: "Common product-এর reference architecture দেখুন—প্রথম 100 user থেকে 10 million user পর্যন্ত। Slider সরিয়ে দেখুন কোন stage-এ কী যোগ করবেন, কেন করবেন এবং কোনটি পরে করা যায়।",
    cards: {
      saas: ["একটি SaaS web app", "যে product-এ team প্রতিদিন কাজ করে: account, project, dashboard ও file। একটি ছোট server থেকে customer অনুযায়ী ভাগ করা database পর্যন্ত।"],
      shop: ["একটি online shop", "Catalog, cart এবং এমন checkout যা একই last item কখনো দুইবার sell করবে না—প্রথম sale day থেকে বড় scale পর্যন্ত।"],
      marketplace: ["একটি marketplace", "মানুষ item list করে, অন্যরা খুঁজে কিনে, আর platform commission নেয়। Search, trust এবং অপরিচিত মানুষের মধ্যে payment flow সামলান।"],
      mobile: ["একটি mobile app backend", "Slow network-এ থাকা phone-এর জন্য API: media, push notification এবং এমন পুরোনো app version যা সহজে চলে যায় না।"],
      media: ["একটি media-sharing app", "মানুষ video upload করে, অন্যরা দেখে। Request কম হলেও byte অনেক বেশি—তাই storage ও bandwidth দ্রুত বড় হয়।"],
      realtime: ["একটি real-time app", "Chat, presence এবং live update। শুধু request-এর উত্তর দেওয়া নয়; সবার connection open রাখা এবং কে কোথায় connected তা জানা।"],
    },
  },
  cheatsheets: {
    crumb: "সংক্ষিপ্ত নোট",
    title: "এক পাতায় পুরো course",
    sub: "প্রতিটি module-এর idea, trade-off এবং দরকারি number এক জায়গায় দেখুন—জানা বিষয় মনে করিয়ে নিতে দ্রুত reference হিসেবে ব্যবহার করুন। প্রতিটি card সেই lesson-এ নিয়ে যাবে যেখানে বিষয়টি diagram-এ দেখানো হয়েছে।",
    byModule: "Module অনুযায়ী",
    across: "পুরো course জুড়ে",
    module: "Module",
    lessons: "টি lesson",
    cards: {
      foundations: ["ভিত্তি", "একটি request-এ সময় কোথায় যায়, percentile কী এবং দ্রুত estimate কীভাবে করবেন।"],
      scaling: ["Scaling", "Scale up বা out, load balancer, stateless server, cache এবং CDN।"],
      data: ["Data & Storage", "Database বাছাই, index, replication, sharding এবং consistency।"],
      communication: ["Communication", "API, queue, event এবং real-time connection।"],
      reliability: ["Reliability", "Redundancy, rate limit, timeout, retry এবং system-এ কী হচ্ছে তা বোঝা।"],
      architecture: ["Architecture", "Service boundary, discovery, saga, batch এবং stream।"],
      security: ["Security", "আপনি কে, কী করতে পারবেন এবং secret কীভাবে গোপন থাকবে।"],
      shipping: ["Shipping", "দরকারি test এবং কম ঝুঁকিতে deployment করার পদ্ধতি।"],
      design: ["পুরো system", "HLD, LLD এবং তিনটি complete design: URL shortener, feed ও chat app।"],
      numbers: ["জরুরি numberগুলো", "Latency, size, power of two এবং availability nines।"],
      pick: ["কোনটি বেছে নেবেন?", "SQL না NoSQL, queue না Pub/Sub, push না pull—সিদ্ধান্ত নেওয়ার প্রশ্নগুলো।"],
      failures: ["Failure mode", "Cache stampede থেকে split brain পর্যন্ত common symptom, cause এবং fix।"],
      interview: ["Design interview", "Design interview-এর ধাপ এবং প্রতিটি ধাপে কত সময় দেবেন।"],
    },
  },
};

export const LEVELS_BN = { Beginner: "শুরুর স্তর", Intermediate: "মাঝারি স্তর", Advanced: "উন্নত স্তর" };

export function practiceCardBn(id) {
  return HUB_BN.practice.cards[id];
}
