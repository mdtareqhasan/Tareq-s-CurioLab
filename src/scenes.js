/* ==========================================================================
   Scene renderer — the animated SVG diagrams
   ==========================================================================
   Every scene is a function returning an SVG string.

   The figures are shaded isometric illustrations rather than flat boxes:
     • blocks    — a three-face prism (top / left / right) with a contact shadow
     • cylinders — a database drum with a gradient sheen on the body
     • devices   — a slab with a lit screen, for terminals and appliances
     • people    — small figures for shoppers, staff and operators
     • links     — routed wires with travelling pulse dots
   All colours come from CSS custom properties so the artwork follows the
   active theme. The scene fits inside a 0 0 640 300 viewBox.
   ========================================================================== */

const NS = "http://www.w3.org/2000/svg";

/* ==========================================================================
   Scene label translations

   Most labels are technical words that read the same in Bangla (Server,
   Cache, Router, RCD, Live, Neutral), so they are left alone. These are the
   ones that are genuinely English phrases and would read oddly to a Bangla
   learner, so they are swapped at render time.
   ========================================================================== */

const SCENE_LABELS_BN = {
  /* --- section headings --- */
  "The problem": "সমস্যা",
  "what it looks like": "যেভাবে দেখা যায়",
  "The mechanism": "কৌশল",
  "how it is solved": "কীভাবে সমাধান হয়",
  "The limit": "সীমা",
  /* --- sentences and phrases --- */
  "one machine": "একটি মেশিন",
  "at capacity": "সীমায় পৌঁছে গেছে",
  "in memory": "মেমরিতে",
  "down": "বন্ধ",
  "cache down": "ক্যাশ বন্ধ",
  "longest valid chain = the truth": "দীর্ঘতম বৈধ শৃঙ্খলই সত্য",
  "Base in": "বেস ইন",
  "trips at 30 mA": "৩০ mA-তে ট্রিপ করে",
  "connects the two": "দুটোকে যুক্ত করে",
  "clients": "ক্লায়েন্টরা",
  "healthy": "সঠিক",
  "accepts writes": "লেখা গ্রহণ করে",
  "network partition": "নেটওয়ার্ক বিভাজন",
  "majority (2 of 3) → commit": "সংখ্যাগরিষ্ঠ (৩ এর ২) → কমিট",
  "key → hash": "কী → হ্যাশ",
  "every request hits the database": "প্রতিটি অনুরোধ ডেটাবেসেই যায়",
  "in sync": "সিঙ্ক আছে",
  "lagging": "পিছিয়ে আছে",
  "still safe": "এখনো নিরাপদ",
  "broken": "ভাঙা",
  "too much power → it gets hot": "বেশি বিদ্যুৎ → গরম হয়ে যায়",
  "small current in, big current out": "ছোট বিদ্যুৎ ঢোকে, বড় বিদ্যুৎ বেরোয়",
  "brown · black · red → 1 kΩ": "বাদামি · কালো · লাল → ১ kΩ",
  "imbalance &gt; 30 mA → trip": "অসমতা &gt; ৩০ mA → ট্রিপ",
  "I live = I neutral → no trip": "I লাইভ = I নিউট্রাল → ট্রিপ নয়",
  "the commonest letter in the ciphertext gives the shift away": "সাইফারটেক্সটে সবচেয়ে বেশি যাওয়া অক্ষরই শিফটটি প্রকাশ করে",
  "letter frequency in English": "ইংরেজি অক্ষরের প্রত্যয়",
  "Cipher (shift +3)": "সিফার (শিফট +৩)",
  "Plain": "সাধারণ",
  "26 keys — brute force is trivial": "২৬টি কী — ব্রুট ফোর্স সহজ",
  "3 · key exchange": "৩ · কী আদান-প্রদান",
  "4 · encrypted": "৪ · এনক্রিপ্টেড",
  "1 · hello": "১ · হ্যালো",
  "2 · cert": "২ · সার্ট",
  "hash(key)": "হ্যাশ(কী)",
  "hash 412": "হ্যাশ 412",
  "hash 2301": "হ্যাশ 2301",
  /* --- block captions --- */
  "hash 41f0": "হ্যাশ 41f0",
  "Client": "ক্লায়েন্ট",
  "Server": "সার্ভার",
  "Servers": "সার্ভার",
  "Database": "ডেটাবেস",
  "Network": "নেটওয়ার্ক",
  "App logic": "অ্যাপ লজিক",
  "Render": "রেন্ডার",
  "Load balancer": "লোড ব্যালান্সার",
  "Server A": "সার্ভার A",
  "Server B": "সার্ভার B",
  "Server C": "সার্ভার C",
  "Cache": "ক্যাশ",
  "Response": "সাড়া",
  "Router": "রাউটার",
  "Shard A": "শার্ড A",
  "Shard B": "শার্ড B",
  "Shard C": "শার্ড C",
  "Node A": "নোড A",
  "Node B": "নোড B",
  "Node C": "নোড C",
  "Leader": "লিডার",
  "Follower 1": "অনুসরণকারী ১",
  "Follower 2": "অনুসরণকারী ২",
  "Follower 3": "অনুসরণকারী ৩",
  "Browser": "ব্রাউজার",
  "Certificate": "সার্টিফিকেট",
  "Shared key": "শেয়ার্ড কী",
  "Shared key ": "শেয়ার্ড কী ",
  "Block 1": "ব্লক ১",
  "Block 2": "ব্লক ২",
  "Block 3": "ব্লক ৩",
  "Battery": "ব্যাটারি",
  "Resistor": "রেজিস্টর",
  "Wire": "তার",
  "Meter": "মিটার",
  "Collector": "কলেক্টর",
  "Emitter": "ইমিটার",
  "Consumer unit": "কনজিউমার ইউনিট",
  "Switch": "সুইচ",
  "Lamp": "বাতি",
  "Neutral bar": "নিউট্রাল বার",
  "Load": "লোড",
  "RCD": "আরসিডি",
  "Supply": "সাপ্লাই",
  "Main switch": "মেইন সুইচ",
  "Lights": "লাইট",
  "Sockets": "সকেট",
  "Cooker": "কুকার",
  /* --- algorithm / crypto labels --- */
  "Shower": "শাওয়ার",
  "Live": "লাইভ",
  "Switch A": "সুইচ A",
  /* --- wiring / electrical --- */
  "Switch B": "সুইচ B",
  "Strap": "স্ট্র্যাপ",
  "Secrets": "সিক্রেট",
  "Circuits": "সার্কিট",
  "Wiring": "ওয়্যারিং",
  "RSA / elliptic-curve": "RSA / এলিপটিক বক্ররেখা",
  /* --- arrows and misc --- */
  "AES-256 (symmetric)": "AES-256 (সিমেট্রিক)",
  "Post-quantum KEMs": "পোস্ট-কোয়ান্টাম KEM",
  "LIVE": "লাইভ",
  "NEUTRAL": "নিউট্রাল",
  "live": "লাইভ",
  "neutral": "নিউট্রাল",
  "HIT": "হিট",
  "MISS": "মিস",
  "request": "অনুরোধ",
  "query": "কোয়েরি",
};

/**
 * Swap English label text for its Bangla equivalent.
 *
 * Labels are emitted as their own text nodes, but some of them are prefixed
 * with a glyph (`▣  Server A`), so the plain `>label<` form does not match
 * those. Both shapes are handled here.
 */
function translateSceneLabels(markup) {
  let out = markup;
  for (const [en, bn] of Object.entries(SCENE_LABELS_BN)) {
    out = out.split(`>${en}<`).join(`>${bn}<`);
    // Glyph-prefixed form: the label is the tail of the text node.
    out = out.replace(
      new RegExp(`(>)([^<>]*\\s{2})${escapeRe(en)}(<)`, "g"),
      (_m, open, prefix, close) => `${open}${prefix}${bn}${close}`,
    );
  }
  return out;
}

/** Escape a string for use inside a regular expression. */
function escapeRe(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

/* ==========================================================================
   Shared defs
   ========================================================================== */

function defs() {
  return `
  <defs>
    <marker id="arrow" viewBox="0 0 10 10" refX="9" refY="5"
            markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="var(--stroke)"/>
    </marker>
    <marker id="arrow-on" viewBox="0 0 10 10" refX="9" refY="5"
            markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="var(--green-3)"/>
    </marker>
    <marker id="arrow-rust" viewBox="0 0 10 10" refX="9" refY="5"
            markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="var(--rust)"/>
    </marker>
    <linearGradient id="dbSheen" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#fff" stop-opacity="0"/>
      <stop offset="0.32" stop-color="#fff" stop-opacity="0.42"/>
      <stop offset="0.6" stop-color="#fff" stop-opacity="0.06"/>
      <stop offset="1" stop-color="#000" stop-opacity="0.12"/>
    </linearGradient>
    <linearGradient id="screenGlare" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#fff" stop-opacity="0.45"/>
      <stop offset="0.5" stop-color="#fff" stop-opacity="0.06"/>
      <stop offset="1" stop-color="#fff" stop-opacity="0"/>
    </linearGradient>
  </defs>`;
}

/* ==========================================================================
   Isometric illustration primitives
   ========================================================================== */

/**
 * An isometric block: a rectangular slab drawn as a prism.
 * The block occupies `w` × `h` in plan, is extruded `d` tall, and stands on
 * the ground at (x, y). Three faces are shaded differently so it reads as a
 * solid volume rather than a flat rectangle.
 */
function block(x, y, w, h, d, opts = {}) {
  const {
    label = "",
    sub = "",
    top = "var(--green-2)",
    left = "var(--green-3)",
    right = "var(--tone-green)",
    glyph = "",
    lift = 0,
    shadow = true,
    cls = "",
  } = opts;

  // Isometric projection: plan point (px, py) → screen (px - py, px + py)
  // A taller y-scale keeps the blocks reading as solid boxes rather than
  // flat slabs, which is what makes the figures look "finished".
  const k = 0.5;
  const P = (px, py, pz = 0) => [
    x + (px - py) * k,
    y + (px + py) * k * 0.62 - pz,
  ];

  // Plan corners, in ring order: back → right → front → left.
  const cBack = P(0, 0);
  const cRight = P(w, 0);
  const cFront = P(w, h);
  const cLeft = P(0, h);

  // The same ring lifted by the prism height.
  const tBack = [cBack[0], cBack[1] - d];
  const tRight = [cRight[0], cRight[1] - d];
  const tFront = [cFront[0], cFront[1] - d];
  const tLeft = [cLeft[0], cLeft[1] - d];

  const shadowEl = shadow
    ? `<ellipse cx="${((cBack[0] + cFront[0]) / 2).toFixed(1)}" cy="${(y + (w + h) * k * 0.42 + 4).toFixed(1)}"
         rx="${((w + h) * k * 0.5 + 4).toFixed(1)}" ry="${((w + h) * k * 0.16 + 2).toFixed(1)}"
         class="shadow"/>`
    : "";

  // Label sits below the block so it never spills over the top face.
  const labelX = ((cBack[0] + cRight[0] + cFront[0] + cLeft[0]) / 4).toFixed(1);
  const baseY = Math.max(cFront[1], cRight[1]);

  const pt = (p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`;

  // The caption sits under the shape: the glyph first, then the name.
  const caption = glyph
    ? `<text x="${labelX}" y="${(baseY + 19).toFixed(1)}" class="lbl lbl--on-top"
         text-anchor="middle">${glyph}</text>`
    : "";
  const nameEl = label
    ? `<text x="${labelX}" y="${(baseY + (glyph ? 34 : 19)).toFixed(1)}"
         class="lbl lbl--on-top" text-anchor="middle">${label}</text>`
    : "";
  const subEl = sub
    ? `<text x="${labelX}" y="${(baseY + (glyph ? 48 : 33)).toFixed(1)}"
         class="sub sub--on-top" text-anchor="middle">${sub}</text>`
    : "";

  return `
  <g class="node ${cls}" transform="translate(0 ${-lift})">
    ${shadowEl}

    <!-- left face: front-left edge, seen on the left -->
    <path d="M ${pt(tLeft)} L ${pt(tFront)} L ${pt(cFront)} L ${pt(cLeft)} Z"
          class="face-left" style="--face-left:${left}"/>

    <!-- right face: front-right edge, seen on the right -->
    <path d="M ${pt(tFront)} L ${pt(tRight)} L ${pt(cRight)} L ${pt(cFront)} Z"
          class="face-right" style="--face-right:${right}"/>

    <!-- top face -->
    <path d="M ${pt(tBack)} L ${pt(tRight)} L ${pt(tFront)} L ${pt(tLeft)} Z"
          class="face-top" style="--face-top:${top}"/>

    <!-- outlines -->
    <path d="M ${pt(tBack)} L ${pt(tRight)} L ${pt(tFront)} L ${pt(tLeft)} Z
             M ${pt(tLeft)} L ${pt(cLeft)} L ${pt(cFront)} L ${pt(tFront)}
             M ${pt(tRight)} L ${pt(cRight)} L ${pt(cFront)}"
          class="face-line"/>

    ${caption}${nameEl}${subEl}
  </g>`;
}

/**
 * The label for a block drawn by `block()`.
 *
 * `block()` prints the glyph itself; this prints the name beside it, on the
 * same baseline, so the pair reads as one caption under the shape. Use it when
 * the block's own `label` would collide with a neighbouring shape.
 */
function faceBlock(x, y, w, h, d, opts = {}) {
  const { label = "", sub = "", glyph = "" } = opts;
  const k = 0.5;
  const P = (px, py) => [x + (px - py) * k, y + (px + py) * k * 0.62];

  const cBack = P(0, 0);
  const cRight = P(w, 0);
  const cFront = P(w, h);
  const cLeft = P(0, h);

  const cx = (cBack[0] + cRight[0] + cFront[0] + cLeft[0]) / 4;
  const baseY = Math.max(cFront[1], cRight[1]);

  return `
  <text x="${cx.toFixed(1)}" y="${(baseY + 19).toFixed(1)}" class="lbl lbl--on-top"
        text-anchor="middle">${glyph ? `${glyph}  ` : ""}${label}</text>
  ${sub ? `<text x="${cx.toFixed(1)}" y="${(baseY + 33).toFixed(1)}" class="sub sub--on-top" text-anchor="middle">${sub}</text>` : ""}`;
}

/**
 * A database drum standing on the ground.
 */
function cylinder(x, y, r, h, opts = {}) {
  const {
    label = "",
    sub = "",
    body = "var(--violet)",
    top = "var(--violet-tile)",
    rings = 2,
    glyph = "",
  } = opts;

  const ry = r * 0.34;
  const cy = y - h;
  const bodyPath = `M ${x - r} ${cy}
    L ${x - r} ${y}
    A ${r} ${ry} 0 0 0 ${x + r} ${y}
    L ${x + r} ${cy} Z`;

  let ringEls = "";
  for (let i = 1; i <= rings; i += 1) {
    const ry2 = cy + (h / (rings + 1)) * i;
    ringEls += `<path d="M ${x - r} ${ry2} A ${r} ${ry} 0 0 0 ${x + r} ${ry2}"
      fill="none" stroke="var(--stroke)" stroke-width="1.2" opacity="0.35"/>`;
  }

  return `
  <g class="node">
    <ellipse cx="${x}" cy="${y + 4}" rx="${r + 5}" ry="${ry + 2}" class="shadow"/>
    <path d="${bodyPath}" class="db-body" style="--db-body:${body}"/>
    <path d="${bodyPath}" fill="url(#dbSheen)"/>
    ${ringEls}
    <ellipse cx="${x}" cy="${cy}" rx="${r}" ry="${ry}" class="db-top" style="--db-top:${top}"/>
    <ellipse cx="${x}" cy="${cy}" rx="${r}" ry="${ry}" fill="none"
             stroke="var(--stroke)" stroke-width="1.8"/>
    <path d="M ${x - r + 3} ${cy + 2.5} A ${r - 3} ${ry - 2} 0 0 0 ${x + r - 3} ${cy + 2.5}"
          fill="none" stroke="#fff" stroke-opacity="0.7" stroke-width="1.4"/>
    ${
      glyph
        ? `<text x="${x}" y="${(cy + h / 2 + 5).toFixed(1)}" class="lbl"
             text-anchor="middle" style="font-size:15px">${glyph}</text>`
        : ""
    }
    ${
      label
        ? `<text x="${x + r + 8}" y="${(cy + h * 0.42).toFixed(1)}" class="lbl">${label}</text>`
        : ""
    }
    ${
      sub
        ? `<text x="${x + r + 8}" y="${(cy + h * 0.42 + 15).toFixed(1)}" class="sub">${sub}</text>`
        : ""
    }
  </g>`;
}

/**
 * A terminal / appliance: a slab with a lit screen.
 */
function device(x, y, w, h, opts = {}) {
  const { label = "", sub = "", screen = "var(--green-tile)", glyph = "" } = opts;

  return `
  <g class="node">
    <ellipse cx="${x + w / 2}" cy="${y + 6}" rx="${w * 0.6}" ry="${7}" class="shadow"/>
    <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8"
          fill="var(--card)" stroke="var(--stroke)" stroke-width="1.8"/>
    <rect x="${x + 5}" y="${y + 5}" width="${w - 10}" height="${h - 15}" rx="4"
          class="screen" style="--screen:${screen}"/>
    <rect x="${x + 5}" y="${y + 5}" width="${w - 10}" height="${h - 15}" rx="4"
          fill="url(#screenGlare)"/>
    <rect x="${x + 8}" y="${y + h - 8}" width="${w - 16}" height="3" rx="1.5"
          fill="var(--muted-2)" opacity="0.4"/>
    ${
      glyph
        ? `<text x="${x + w / 2}" y="${y + h / 2 + 2}" class="lbl"
             text-anchor="middle" style="font-size:16px">${glyph}</text>`
        : ""
    }
    ${
      label
        ? `<text x="${x + w / 2}" y="${y + h + 15}" class="lbl" text-anchor="middle">${label}</text>`
        : ""
    }
    ${
      sub
        ? `<text x="${x + w / 2}" y="${y + h + 29}" class="sub" text-anchor="middle">${sub}</text>`
        : ""
    }
  </g>`;
}

/**
 * A small person figure.
 */
function person(x, y, opts = {}) {
  const {
    scale = 1,
    body = "var(--green-2)",
    head = "var(--orange)",
    label = "",
  } = opts;

  const s = scale;
  return `
  <g class="node" transform="translate(${x} ${y}) scale(${s})">
    <ellipse cx="0" cy="2" rx="9" ry="3" class="shadow"/>
    <circle cx="0" cy="-30" r="5.4" class="person-head" style="--person-head:${head}"/>
    <path d="M -6 -24 q 6 -3 12 0 l 1 15 h -14 z" class="person-body"
          style="--person-body:${body}"/>
    <path d="M -4 -9 v 9 M 4 -9 v 9" stroke="var(--stroke)" stroke-width="2.4"
          stroke-linecap="round" fill="none"/>
    ${
      label
        ? `<text x="0" y="-40" class="tag" text-anchor="middle">${label}</text>`
        : ""
    }
  </g>`;
}

/**
 * A flat labelled panel, for text-heavy callouts.
 */
function panel(x, y, w, h, opts = {}) {
  const { fill = "var(--card)", title = "", body = "", tone = "" } = opts;
  return `
  <g class="node">
    <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="${fill}"
          stroke="var(--stroke)" stroke-width="1.8"/>
    ${title ? `<text x="${x + 12}" y="${y + 20}" class="lbl">${title}</text>` : ""}
    ${body ? `<text x="${x + 12}" y="${y + 38}" class="sub">${body}</text>` : ""}
    ${tone ? `<circle cx="${x + w - 14}" cy="${y + 16}" r="5" fill="${tone}"/>` : ""}
  </g>`;
}

/**
 * A simple labelled slab used where a block would be too heavy.
 */
function box(x, y, w, h, label, opts = {}) {
  const { fill = "var(--card)", cls = "", sub = "", glyph = "" } = opts;
  const textY = sub ? y + h / 2 - 2 : y + h / 2 + 5;
  return `
  <g class="node ${cls}">
    <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10"
          fill="${fill}" stroke="var(--stroke)" stroke-width="2"/>
    ${
      glyph
        ? `<text x="${x + w / 2}" y="${textY - 13}" class="lbl" text-anchor="middle"
             style="font-size:15px">${glyph}</text>`
        : ""
    }
    <text x="${x + w / 2}" y="${glyph ? textY + 6 : textY}" class="lbl" text-anchor="middle">${label}</text>
    ${sub ? `<text x="${x + w / 2}" y="${y + h / 2 + 16}" class="sub" text-anchor="middle">${sub}</text>` : ""}
  </g>`;
}

/** A wire/connector path. */
function wire(path, opts = {}) {
  const { cls = "", marker = false, on = false, rust = false } = opts;
  const color = rust ? "var(--rust)" : on ? "var(--green-3)" : "var(--stroke)";
  const markerId = rust ? "arrow-rust" : on ? "arrow-on" : "arrow";
  return `<path d="${path}" class="wire ${cls}" fill="none"
    stroke="${color}" stroke-width="2.2"
    stroke-linecap="round" stroke-linejoin="round"
    ${marker ? `marker-end="url(#${markerId})"` : ""}/>`;
}

/**
 * An animated flow dot travelling along a path.
 *
 * Uses CSS `offset-path` rather than SMIL `animateMotion`: it starts on the
 * first frame (no flash at the origin), and the delay is a negative animation
 * delay so every dot is already part-way along its path when the scene paints.
 */
function flow(path, delay = 0) {
  // The dot is placed entirely by `offset-path`; cx/cy stay at the origin so
  // the element's own geometry never extends the scene's bounding box.
  // Browsers without `offset-path` support hide the dot via a @supports rule
  // in diagram.css rather than parking it in the corner.
  return `<circle cx="0" cy="0" r="4.5" class="flow-dot" fill="var(--green-3)"
      style="offset-path:path('${path}');offset-distance:0%;animation-delay:-${delay}s"/>`;
}

/* ==========================================================================
   Scene registry
   ========================================================================== */

const SCENES = {
  /* ---------------- generic ---------------- */
  "concept-map": () => `
    ${defs()}
    ${block(80, 60, 140, 84, 34, {
      label: "The problem",
      sub: "what it looks like",
      top: "var(--green-2)",
      left: "var(--green-3)",
      right: "var(--tone-green)",
      glyph: "?",
    })}
    ${block(440, 60, 140, 84, 34, {
      label: "The mechanism",
      sub: "how it is solved",
      top: "var(--violet-tile)",
      left: "var(--violet)",
      right: "var(--tone-violet)",
      glyph: "⚙",
    })}
    ${block(250, 190, 140, 68, 30, {
      label: "The limit",
      top: "var(--orange)",
      left: "var(--rust-2)",
      right: "var(--tone-orange)",
      glyph: "⚑",
    })}

    ${wire("M 138 100 H 430", { marker: true })}
    ${wire("M 500 128 V 170 H 320 V 214", { marker: true })}
    ${wire("M 250 238 H 138 V 132", { marker: true })}

    ${flow("M 142 100 H 426")}
  `,

  /* ---------------- system design ---------------- */
  "single-server": () => `
    ${defs()}
    ${device(24, 118, 104, 62, {
      label: "Client",
      screen: "var(--green-tile)",
      glyph: "🖥",
    })}
    ${block(252, 100, 118, 76, 44, {
      label: "Server",
      sub: "one machine",
      top: "var(--green-2)",
      left: "var(--green-3)",
      right: "var(--tone-green)",
      glyph: "▣",
    })}
    ${cylinder(508, 180, 46, 62, {
      label: "Database",
      body: "var(--violet)",
      top: "var(--violet-tile)",
      glyph: "🗄",
    })}

    ${wire("M 130 149 H 244", { marker: true, cls: "req" })}
    ${wire("M 374 149 H 458", { marker: true, cls: "req" })}

    <text x="187" y="138" class="tag" text-anchor="middle">request</text>
    <text x="416" y="138" class="tag" text-anchor="middle">query</text>

    ${flow("M 134 149 H 240")}
    ${flow("M 378 149 H 454", { delay: 0.5 })}

    <g class="sat">
      <rect x="240" y="228" width="146" height="42" rx="9"
            fill="none" stroke="var(--rust)" stroke-width="2" stroke-dasharray="5 4"/>
      <text x="313" y="254" class="lbl warn" text-anchor="middle">at capacity</text>
    </g>
  `,

  "request-path": () => `
    ${defs()}
    ${device(24, 116, 92, 56, { label: "Network", glyph: "🌐" })}
    ${block(166, 108, 108, 74, 36, {
      label: "App logic",
      top: "var(--green-2)",
      left: "var(--green-3)",
      right: "var(--tone-green)",
      glyph: "⚙",
    })}
    ${cylinder(340, 182, 44, 60, {
      label: "Database",
      body: "var(--violet)",
      top: "var(--violet-tile)",
    })}
    ${device(508, 116, 92, 56, { label: "Render", screen: "var(--violet-tile)", glyph: "▤" })}

    ${wire("M 118 144 H 156", { marker: true })}
    ${wire("M 280 144 H 292", { marker: true })}
    ${wire("M 394 144 H 500", { marker: true })}

    <text x="137" y="204" class="tag" text-anchor="middle">~20ms</text>
    <text x="286" y="204" class="tag" text-anchor="middle">~80ms</text>
    <text x="446" y="204" class="tag" text-anchor="middle">~10ms</text>

    ${flow("M 120 144 H 152")}
    ${flow("M 284 144 H 288", { delay: 0.4 })}
    ${flow("M 398 144 H 496", { delay: 0.8 })}
  `,

  "load-balancing": () => `
    ${defs()}
    ${person(52, 208, { label: "" })}
    ${person(80, 212, { body: "var(--mint)", head: "var(--orange)" })}
    ${person(108, 208, { body: "var(--green-2)", head: "var(--violet)" })}
    <text x="80" y="238" class="tag" text-anchor="middle">clients</text>

    ${block(196, 116, 118, 74, 38, {
      label: "Load balancer",
      top: "var(--green-2)",
      left: "var(--green-3)",
      right: "var(--tone-green)",
      glyph: "⇄",
    })}

    ${block(408, 20, 122, 62, 30, {
      top: "var(--mint)",
      left: "var(--green-2)",
      right: "var(--tone-green)",
    })}
    ${faceBlock(408, 20, 122, 62, 30, { label: "Server A", glyph: "▣" })}

    ${block(408, 118, 122, 62, 30, {
      top: "var(--mint)",
      left: "var(--green-2)",
      right: "var(--tone-green)",
    })}
    ${faceBlock(408, 118, 122, 62, 30, { label: "Server B", glyph: "▣" })}

    ${block(408, 216, 122, 62, 30, {
      top: "var(--mint)",
      left: "var(--green-2)",
      right: "var(--tone-green)",
    })}
    ${faceBlock(408, 216, 122, 62, 30, { label: "Server C", glyph: "▣" })}

    ${wire("M 130 176 H 186", { marker: true })}
    ${wire("M 318 140 L 398 62", { marker: true })}
    ${wire("M 318 158 H 398", { marker: true })}
    ${wire("M 318 176 L 398 250", { marker: true })}

    ${flow("M 134 176 H 182")}
    ${flow("M 322 142 L 394 66", { delay: 0.3 })}
    ${flow("M 322 158 H 394", { delay: 0.6 })}
    ${flow("M 322 174 L 394 246", { delay: 0.9 })}

    <g class="health">
      <circle cx="356" cy="96" r="4.5" fill="var(--green-3)"/>
      <text x="368" y="100" class="tag">healthy</text>
    </g>
  `,

  "cache-layers": () => `
    ${defs()}
    ${device(20, 120, 92, 56, { label: "Client", glyph: "🖥" })}
    ${block(168, 112, 110, 72, 36, {
      label: "Cache",
      sub: "in memory",
      top: "var(--green-2)",
      left: "var(--green-3)",
      right: "var(--tone-green)",
      glyph: "⚡",
    })}
    ${cylinder(356, 186, 44, 60, {
      label: "Database",
      body: "var(--violet)",
      top: "var(--violet-tile)",
    })}
    ${device(536, 120, 88, 56, { label: "Response", screen: "var(--violet-tile)", glyph: "↩" })}

    ${wire("M 114 148 H 158", { marker: true })}
    ${wire("M 282 148 H 300", { marker: true })}
    ${wire("M 424 148 H 528", { marker: true })}

    <g>
      <path d="M 372 132 a 6 6 0 0 1 12 0" fill="none" stroke="var(--green-3)" stroke-width="2"/>
      <text x="378" y="116" class="tag hit" text-anchor="middle">HIT</text>
    </g>
    <g>
      <path d="M 396 170 a 6 6 0 0 0 12 0" fill="none" stroke="var(--rust)" stroke-width="2"/>
      <text x="402" y="192" class="tag miss" text-anchor="middle">MISS</text>
    </g>

    ${flow("M 118 148 H 154")}
  `,

  "cache-stampede": () => `
    ${defs()}
    ${person(46, 200, {})}
    ${person(74, 204, { body: "var(--mint)", head: "var(--orange)" })}
    ${person(102, 200, { body: "var(--green-2)", head: "var(--violet)" })}
    ${person(130, 204, { body: "var(--orange)", head: "var(--green-2)" })}
    <text x="88" y="230" class="tag" text-anchor="middle">clients</text>

    ${block(300, 112, 112, 72, 36, {
      label: "Cache",
      sub: "down",
      top: "var(--rust-2)",
      left: "var(--rust)",
      right: "var(--tone-red)",
      glyph: "✕",
    })}
    ${cylinder(508, 186, 44, 60, {
      label: "Database",
      body: "var(--violet)",
      top: "var(--violet-tile)",
    })}

    ${wire("M 152 178 H 290", { marker: true, rust: true })}
    ${wire("M 416 178 H 458", { marker: true, rust: true })}

    <text x="356" y="104" class="lbl warn" text-anchor="middle">cache down</text>

    <path d="M 480 158 q -24 26 -46 6" fill="none" stroke="var(--rust)" stroke-width="2.4"
          marker-end="url(#arrow-rust)"/>
    <path d="M 480 186 q -34 34 -62 8" fill="none" stroke="var(--rust)" stroke-width="2.4"
          marker-end="url(#arrow-rust)"/>
    <path d="M 480 214 q -44 34 -78 10" fill="none" stroke="var(--rust)" stroke-width="2.4"
          marker-end="url(#arrow-rust)"/>

    <text x="360" y="252" class="tag" text-anchor="middle">every request hits the database</text>
  `,

  sharding: () => `
    ${defs()}
    ${block(250, 18, 116, 62, 32, {
      label: "Router",
      sub: "hash(key)",
      top: "var(--green-2)",
      left: "var(--green-3)",
      right: "var(--tone-green)",
      glyph: "#",
    })}
    ${cylinder(88, 216, 40, 56, {
      label: "Shard A",
      body: "var(--violet)",
      top: "var(--violet-tile)",
    })}
    ${cylinder(280, 216, 40, 56, {
      label: "Shard B",
      body: "var(--violet)",
      top: "var(--violet-tile)",
    })}
    ${cylinder(472, 216, 40, 56, {
      label: "Shard C",
      body: "var(--violet)",
      top: "var(--violet-tile)",
    })}

    ${wire("M 296 84 L 140 168", { marker: true })}
    ${wire("M 322 84 H 302 V 168", { marker: true })}
    ${wire("M 348 84 L 512 168", { marker: true })}

    <text x="118" y="252" class="tag" text-anchor="middle">key → hash</text>
    <text x="310" y="252" class="tag" text-anchor="middle">key → hash</text>
    <text x="502" y="252" class="tag" text-anchor="middle">key → hash</text>

    ${flow("M 298 88 L 144 164", { delay: 0 })}
    ${flow("M 324 88 H 304 V 164", { delay: 0.4 })}
    ${flow("M 346 88 L 508 164", { delay: 0.8 })}
  `,

  consistency: () => `
    ${defs()}
    ${block(46, 104, 108, 72, 34, {
      label: "Node A",
      top: "var(--green-2)",
      left: "var(--green-3)",
      right: "var(--tone-green)",
      glyph: "▣",
    })}
    ${block(250, 104, 108, 72, 34, {
      label: "Node B",
      top: "var(--violet)",
      left: "var(--violet-tile)",
      right: "var(--tone-violet)",
      glyph: "▣",
    })}
    ${block(454, 104, 108, 72, 34, {
      label: "Node C",
      top: "var(--orange)",
      left: "var(--rust-2)",
      right: "var(--tone-orange)",
      glyph: "▣",
    })}

    ${wire("M 158 140 H 244", { marker: true, on: true })}
    ${wire("M 362 140 H 448", { marker: true })}

    <text x="192" y="128" class="tag hit" text-anchor="middle">in sync</text>
    <text x="405" y="128" class="tag miss" text-anchor="middle">lagging</text>

    <g class="health">
      <circle cx="192" cy="112" r="4.5" fill="var(--green-3)"/>
      <circle cx="405" cy="112" r="4.5" fill="var(--rust)"/>
    </g>
  `,

  partition: () => `
    ${defs()}
    ${block(46, 104, 108, 72, 34, {
      label: "Node A",
      top: "var(--green-2)",
      left: "var(--green-3)",
      right: "var(--tone-green)",
      glyph: "▣",
    })}
    ${block(454, 104, 108, 72, 34, {
      label: "Node C",
      top: "var(--orange)",
      left: "var(--rust-2)",
      right: "var(--tone-orange)",
      glyph: "▣",
    })}

    <path d="M 226 140 H 300" stroke="var(--rust)" stroke-width="3"
          stroke-dasharray="8 6" fill="none" class="broken"/>
    <path d="M 330 140 H 400" stroke="var(--rust)" stroke-width="3"
          stroke-dasharray="8 6" fill="none" class="broken"/>
    <g class="cross">
      <path d="M 258 128 L 274 152 M 274 128 L 258 152" stroke="var(--rust)"
            stroke-width="3.2" stroke-linecap="round"/>
      <path d="M 352 128 L 368 152 M 368 128 L 352 152" stroke="var(--rust)"
            stroke-width="3.2" stroke-linecap="round"/>
    </g>
    <text x="313" y="118" class="tag miss" text-anchor="middle">network partition</text>
    <text x="82" y="204" class="tag" text-anchor="middle">accepts writes</text>
    <text x="508" y="204" class="tag" text-anchor="middle">accepts writes</text>
  `,

  "consensus-leader": () => `
    ${defs()}
    ${block(248, 22, 116, 66, 34, {
      label: "Leader",
      top: "var(--green-2)",
      left: "var(--green-3)",
      right: "var(--tone-green)",
      glyph: "★",
    })}
    ${block(44, 158, 108, 62, 30, {
      label: "Follower 1",
      top: "var(--mint)",
      left: "var(--green-2)",
      right: "var(--tone-green)",
      glyph: "▣",
    })}
    ${block(240, 158, 108, 62, 30, {
      label: "Follower 2",
      top: "var(--mint)",
      left: "var(--green-2)",
      right: "var(--tone-green)",
      glyph: "▣",
    })}
    ${block(436, 158, 108, 62, 30, {
      label: "Follower 3",
      top: "var(--mint)",
      left: "var(--green-2)",
      right: "var(--tone-green)",
      glyph: "▣",
    })}

    ${wire("M 292 90 L 130 150", { marker: true, on: true })}
    ${wire("M 320 90 V 150", { marker: true, on: true })}
    ${wire("M 348 90 L 512 150", { marker: true, on: true })}

    <text x="300" y="256" class="tag" text-anchor="middle">majority (2 of 3) → commit</text>

    ${flow("M 294 94 L 134 146", { delay: 0 })}
    ${flow("M 322 94 V 146", { delay: 0.4 })}
    ${flow("M 346 94 L 508 146", { delay: 0.8 })}
  `,

  /* ---------------- secrets ---------------- */
  caesar: () => `
    ${defs()}
    <text x="24" y="34" class="mono-lbl">Plain</text>
    <text x="392" y="34" class="mono-lbl">Cipher (shift +3)</text>

    ${[
      ["A", "D"],
      ["B", "E"],
      ["C", "F"],
      ["H", "K"],
      ["E", "H"],
      ["L", "O"],
    ]
      .map(
        ([p, c], i) => `
      <g transform="translate(24 ${74 + i * 30})">
        <rect x="0" y="-14" width="34" height="24" rx="6" fill="var(--card)"
              stroke="var(--line-strong)" stroke-width="1.6"/>
        <text x="17" y="4" class="mono" text-anchor="middle">${p}</text>
        <path d="M 46 0 H 130" stroke="var(--stroke)" stroke-width="1.6"
              marker-end="url(#arrow)" opacity="0.55"/>
        <rect x="150" y="-14" width="34" height="24" rx="6" fill="var(--green-tile)"
              stroke="var(--green-tile-line)" stroke-width="1.6"/>
        <text x="167" y="4" class="mono" text-anchor="middle">${c}</text>
      </g>`,
      )
      .join("")}

    <rect x="230" y="46" width="120" height="188" rx="12" fill="var(--card-2)"
          stroke="var(--line)" stroke-width="1.6"/>
    <text x="290" y="288" class="tag" text-anchor="middle">26 keys — brute force is trivial</text>
  `,

  frequency: () => `
    ${defs()}
    <text x="24" y="34" class="mono-lbl">letter frequency in English</text>
    ${[
      ["E", 100],
      ["T", 76],
      ["A", 66],
      ["O", 64],
      ["I", 58],
      ["N", 58],
      ["S", 51],
      ["H", 48],
      ["R", 48],
      ["D", 34],
      ["L", 34],
      ["Z", 1],
    ]
      .map(([l, v], i) => {
        const h = Math.max(3, (v / 100) * 168);
        return `
      <g transform="translate(${26 + i * 46} 232)">
        <ellipse cx="13" cy="4" rx="15" ry="4" class="shadow"/>
        <rect x="0" y="${-h}" width="26" height="${h}" rx="4"
              fill="var(--green-2)" stroke="var(--stroke)" stroke-width="1.4"/>
        <rect x="0" y="${-h}" width="26" height="${Math.min(8, h)}" rx="4"
              fill="#fff" opacity="0.22"/>
        <text x="13" y="${-h - 7}" class="mono" text-anchor="middle">${l}</text>
        <text x="13" y="17" class="mono tiny" text-anchor="middle">${v}</text>
      </g>`;
      })
      .join("")}
    <text x="24" y="278" class="tag">the commonest letter in the ciphertext gives the shift away</text>
  `,

  "tls-handshake": () => `
    ${defs()}
    ${device(26, 124, 100, 60, { label: "Browser", glyph: "🖥" })}
    ${device(514, 124, 100, 60, { label: "Server", screen: "var(--violet-tile)", glyph: "▣" })}

    ${block(252, 20, 136, 56, 26, {
      label: "Certificate",
      top: "var(--green-2)",
      left: "var(--green-3)",
      right: "var(--tone-green)",
      glyph: "📄",
    })}
    ${block(252, 224, 136, 56, 26, {
      label: "Shared key",
      top: "var(--orange)",
      left: "var(--rust-2)",
      right: "var(--tone-orange)",
      glyph: "🔑",
    })}

    ${wire("M 128 144 H 244", { marker: true })}
    ${wire("M 390 52 H 508", { marker: true })}
    ${wire("M 128 166 H 244", { marker: true })}
    ${wire("M 320 82 V 218", { marker: true, on: true })}

    <text x="186" y="132" class="tag" text-anchor="middle">1 · hello</text>
    <text x="450" y="42" class="tag" text-anchor="middle">2 · cert</text>
    <text x="186" y="154" class="tag" text-anchor="middle">3 · key exchange</text>
    <text x="336" y="156" class="tag hit" text-anchor="middle">4 · encrypted</text>
  `,

  blockchain: () => `
    ${defs()}
    ${[0, 1, 2]
      .map((i) => {
        const x = 62 + i * 190;
        return `
      <g>
        ${block(x, 104, 132, 80, 30, {
          label: `Block ${i + 1}`,
          sub: `hash ${((i * 7919 + 1042) >>> 0).toString(16).slice(0, 6)}`,
          top: "var(--green-2)",
          left: "var(--green-3)",
          right: "var(--tone-green)",
          glyph: "⛓",
        })}
        ${
          i < 2
            ? `<path d="M ${x + 138} 144 H ${x + 180}" stroke="var(--green-3)"
                    stroke-width="2.4" marker-end="url(#arrow-on)"/>`
            : ""
        }
      </g>`;
      })
      .join("")}

    <rect x="62" y="230" width="516" height="46" rx="10" fill="var(--green-tile)"
          stroke="var(--green-tile-line)" stroke-width="1.8"/>
    <text x="320" y="258" class="lbl" text-anchor="middle">longest valid chain = the truth</text>
  `,

  quantum: () => `
    ${defs()}
    <circle cx="146" cy="146" r="62" fill="var(--violet-tile)"
            stroke="var(--violet-tile-line)" stroke-width="2"/>
    <ellipse cx="146" cy="146" rx="62" ry="22" fill="none"
             stroke="var(--stroke)" stroke-width="1.6" opacity="0.6"/>
    <ellipse cx="146" cy="146" rx="22" ry="62" fill="none"
             stroke="var(--stroke)" stroke-width="1.6" opacity="0.6"/>
    <ellipse cx="146" cy="146" rx="44" ry="44" fill="none"
             stroke="var(--stroke)" stroke-width="1.2" opacity="0.3"/>
    <circle cx="146" cy="146" r="8" fill="var(--rust)"/>
    <circle cx="146" cy="146" r="15" fill="var(--rust)" opacity="0.18"/>

    ${block(316, 34, 288, 54, 26, {
      label: "RSA / elliptic-curve",
      top: "var(--rust-2)",
      left: "var(--rust)",
      right: "var(--tone-red)",
    })}
    ${block(316, 116, 288, 54, 26, {
      label: "AES-256 (symmetric)",
      top: "var(--green-2)",
      left: "var(--green-3)",
      right: "var(--tone-green)",
    })}
    ${block(316, 198, 288, 54, 26, {
      label: "Post-quantum KEMs",
      top: "var(--orange)",
      left: "var(--rust-2)",
      right: "var(--tone-orange)",
    })}

    ${wire("M 212 110 L 306 66", { marker: true, rust: true })}
    ${wire("M 212 146 H 306", { marker: true, on: true })}
    <text x="256" y="132" class="tag miss" text-anchor="middle">broken</text>
    <text x="256" y="168" class="tag hit" text-anchor="middle">still safe</text>
  `,

  /* ---------------- electronics ---------------- */
  "ohms-law": () => `
    ${defs()}
    ${device(20, 128, 92, 56, { label: "Battery", screen: "var(--green-tile)", glyph: "🔋" })}
    ${block(160, 120, 96, 62, 30, {
      label: "Resistor",
      top: "var(--orange)",
      left: "var(--rust-2)",
      right: "var(--tone-orange)",
      glyph: "R",
    })}
    ${block(300, 120, 96, 62, 30, {
      label: "Wire",
      top: "var(--rust-2)",
      left: "var(--rust)",
      right: "var(--orange)",
      glyph: "⚡",
    })}
    ${device(520, 128, 92, 56, { label: "Meter", screen: "var(--violet-tile)", glyph: "📟" })}

    ${wire("M 114 156 H 150", { marker: true, on: true })}
    ${wire("M 262 156 H 290", { marker: true, on: true })}
    ${wire("M 402 156 H 510", { marker: true, on: true })}

    <text x="132" y="126" class="tag tag--volt" text-anchor="middle">V</text>
    <text x="208" y="114" class="tag tag--volt" text-anchor="middle">R</text>
    <text x="346" y="114" class="tag tag--volt" text-anchor="middle">I</text>

    <rect x="90" y="252" width="460" height="52" rx="10" fill="var(--card-2)"
          stroke="var(--line)" stroke-width="1.8"/>
    <text x="320" y="285" class="lbl big" text-anchor="middle">V = I × R</text>

    ${flow("M 118 156 H 146")}
    ${flow("M 266 156 H 286", { delay: 0.4 })}
    ${flow("M 406 156 H 506", { delay: 0.8 })}
  `,

  resistor: () => `
    ${defs()}
    ${wire("M 40 140 H 150", { marker: true })}
    <rect x="150" y="112" width="160" height="56" rx="8"
          fill="var(--orange)" stroke="var(--stroke)" stroke-width="2"/>
    <rect x="150" y="112" width="160" height="16" rx="8" fill="#fff" opacity="0.2"/>
    ${wire("M 310 140 H 440", { marker: true })}
    <text x="230" y="147" class="lbl big" text-anchor="middle">R</text>

    <g transform="translate(158 200)">
      ${["#8b5e3c", "#c0392b", "#f0b429", "#d9d0c5"]
        .map(
          (c, i) =>
            `<rect x="${i * 22}" y="0" width="18" height="30" rx="4"
                   fill="${c}" stroke="var(--stroke)" stroke-width="1.4"/>
             <rect x="${i * 22}" y="0" width="18" height="10" rx="4" fill="#fff" opacity="0.22"/>`,
        )
        .join("")}
    </g>
    <text x="158" y="252" class="tag">brown · black · red → 1 kΩ</text>
  `,

  "power-dissipation": () => `
    ${defs()}
    ${wire("M 60 140 H 180", { marker: true, on: true })}
    <rect x="180" y="110" width="180" height="60" rx="8" fill="var(--rust)"
          stroke="var(--stroke)" stroke-width="2"/>
    <rect x="180" y="110" width="180" height="14" rx="8" fill="#fff" opacity="0.16"/>
    ${wire("M 360 140 H 480", { marker: true, on: true })}
    <text x="270" y="147" class="lbl big" text-anchor="middle">R</text>
    ${[0, 1, 2, 3].map(
      (i) => `<path d="M ${230 + i * 22} 96 q 6 -14 12 0 q 6 14 12 0"
              fill="none" stroke="var(--rust)" stroke-width="2" class="steam"/>`,
    ).join("")}
    <text x="270" y="212" class="tag warn" text-anchor="middle">too much power → it gets hot</text>
  `,

  capacitor: () => `
    ${defs()}
    ${wire("M 40 140 H 170", { marker: true })}
    <rect x="170" y="102" width="16" height="76" rx="3" fill="var(--card)"
          stroke="var(--stroke)" stroke-width="2"/>
    <rect x="170" y="102" width="16" height="24" rx="3" fill="#fff" opacity="0.2"/>
    <rect x="204" y="102" width="16" height="76" rx="3" fill="var(--card)"
          stroke="var(--stroke)" stroke-width="2"/>
    <rect x="204" y="102" width="16" height="24" rx="3" fill="#fff" opacity="0.2"/>
    ${wire("M 220 140 H 360", { marker: true })}

    <text x="178" y="90" class="mono tiny" text-anchor="middle">+</text>
    <text x="212" y="90" class="mono tiny" text-anchor="middle">−</text>
    <circle cx="178" cy="140" r="4.5" fill="var(--rust)"/>
    <circle cx="212" cy="140" r="4.5" fill="var(--stroke)"/>

    <rect x="90" y="212" width="460" height="52" rx="10" fill="var(--card-2)"
          stroke="var(--line)" stroke-width="1.8"/>
    <text x="320" y="245" class="lbl big" text-anchor="middle">Q = C × V</text>
  `,

  "logic-gates": () => `
    ${defs()}
    ${[0, 1, 2, 3]
      .map((i) => {
        const y = 30 + i * 62;
        const names = ["AND", "OR", "NOT", "NAND"];
        const shapes = [
          `M 170 ${y + 4} h 40 a 26 26 0 0 1 0 52 h -40 a 26 26 0 0 1 0 -52 z`,
          `M 170 ${y + 4} q 30 26 0 52 h -40 a 26 26 0 0 1 0 -52 z`,
          `M 210 ${y + 4} l -40 26 l 40 26 z`,
          `M 170 ${y + 4} h 40 a 26 26 0 0 1 0 52 h -40 a 26 26 0 0 1 0 -52 z`,
        ];
        const outs = ["A·B", "A+B", "Ā", "(A·B)′"];
        const bubble = i === 3;
        return `
        <g>
          <path d="${shapes[i]}" fill="var(--card)" stroke="var(--stroke)" stroke-width="2"/>
          <path d="${shapes[i]}" fill="#fff" opacity="0.1" transform="translate(0 -2)"/>
          ${bubble ? `<circle cx="216" cy="${y + 30}" r="6" fill="var(--card)" stroke="var(--stroke)" stroke-width="2"/>` : ""}
          <text x="88" y="${y + 26}" class="lbl" text-anchor="middle">${names[i]}</text>
          <text x="88" y="${y + 44}" class="sub" text-anchor="middle">${outs[i]}</text>
          <path d="M 30 ${y + 16} H 168" stroke="var(--stroke)" stroke-width="1.8"/>
          <path d="M 30 ${y + 44} H 168" stroke="var(--stroke)" stroke-width="1.8"/>
          <text x="22" y="${y + 20}" class="mono tiny" text-anchor="end">A</text>
          <text x="22" y="${y + 48}" class="mono tiny" text-anchor="end">B</text>
          <path d="M ${bubble ? 228 : 216} ${y + 30} H 300" stroke="var(--green-3)"
                stroke-width="2.2" marker-end="url(#arrow-on)"/>
        </g>`;
      })
      .join("")}
  `,

  transistor: () => `
    ${defs()}
    ${device(24, 116, 92, 56, { label: "Base in", screen: "var(--green-tile)", glyph: "🎛" })}

    <circle cx="238" cy="146" r="54" fill="var(--card-2)"
            stroke="var(--stroke)" stroke-width="2"/>
    <circle cx="238" cy="146" r="54" fill="#fff" opacity="0.08"/>
    <path d="M 216 112 V 180" stroke="var(--stroke)" stroke-width="4.5" stroke-linecap="round"/>
    <path d="M 216 126 H 292 M 216 166 H 292" stroke="var(--stroke)" stroke-width="4.5" stroke-linecap="round"/>
    <path d="M 216 146 H 182" stroke="var(--stroke)" stroke-width="4.5" stroke-linecap="round"/>
    <text x="180" y="138" class="mono tiny" text-anchor="end">B</text>
    <text x="298" y="122" class="mono tiny">C</text>
    <text x="298" y="172" class="mono tiny">E</text>

    ${wire("M 118 144 H 178", { marker: true, on: true })}
    ${block(392, 76, 132, 54, 26, {
      label: "Collector",
      top: "var(--violet)",
      left: "var(--violet-tile)",
      right: "var(--tone-violet)",
    })}
    ${block(392, 158, 132, 54, 26, {
      label: "Emitter",
      top: "var(--orange)",
      left: "var(--rust-2)",
      right: "var(--tone-orange)",
    })}
    ${wire("M 294 126 H 384", { marker: true })}
    ${wire("M 294 166 H 384", { marker: true })}

    <text x="320" y="234" class="tag" text-anchor="middle">small current in, big current out</text>
  `,

  /* ---------------- wiring ---------------- */
  "wiring-lamp": () => `
    ${defs()}
    ${block(56, 26, 116, 58, 28, {
      label: "Consumer unit",
      top: "var(--green-2)",
      left: "var(--green-3)",
      right: "var(--tone-green)",
      glyph: "▤",
    })}
    ${block(224, 26, 104, 58, 28, {
      label: "Switch",
      top: "var(--card)",
      left: "var(--card-2)",
      right: "var(--line-strong)",
      glyph: "⏻",
    })}
    ${block(452, 118, 112, 62, 28, {
      label: "Lamp",
      top: "var(--orange)",
      left: "var(--rust-2)",
      right: "var(--tone-orange)",
      glyph: "💡",
    })}
    ${block(230, 214, 116, 58, 26, {
      label: "Neutral bar",
      top: "var(--violet)",
      left: "var(--violet-tile)",
      right: "var(--tone-violet)",
      glyph: "▬",
    })}

    ${wire("M 160 58 H 216", { marker: true, on: true })}
    ${wire("M 330 58 H 436 V 112", { marker: true, on: true })}
    ${wire("M 510 186 V 240 H 352", { marker: true, on: true })}
    ${wire("M 226 240 H 176 V 90", { marker: true, on: true })}

    <text x="188" y="46" class="tag" text-anchor="middle">LIVE</text>
    <text x="430" y="206" class="tag" text-anchor="middle">NEUTRAL</text>

    <circle cx="508" cy="152" r="13" fill="var(--green-3)" class="bulb"/>
    <circle cx="508" cy="152" r="20" fill="var(--green-3)" opacity="0.2" class="bulb"/>

    ${flow("M 164 58 H 212")}
    ${flow("M 334 58 H 432 V 106", { delay: 0.4 })}
  `,

  rcd: () => `
    ${defs()}
    ${block(60, 96, 100, 58, 28, {
      label: "Load",
      top: "var(--card)",
      left: "var(--card-2)",
      right: "var(--line-strong)",
      glyph: "🔌",
    })}
    ${block(220, 70, 140, 106, 40, {
      label: "RCD",
      sub: "trips at 30 mA",
      top: "var(--green-2)",
      left: "var(--green-3)",
      right: "var(--tone-green)",
      glyph: "⚡",
    })}
    ${block(430, 96, 100, 58, 28, {
      label: "Supply",
      top: "var(--violet)",
      left: "var(--violet-tile)",
      right: "var(--tone-violet)",
      glyph: "🏭",
    })}

    ${wire("M 162 112 H 210", { marker: true, on: true })}
    ${wire("M 162 140 H 210", { marker: true })}
    ${wire("M 364 112 H 420", { marker: true, on: true })}
    ${wire("M 364 140 H 420", { marker: true })}

    <text x="186" y="100" class="tag tag--volt" text-anchor="middle">live</text>
    <text x="186" y="164" class="tag" text-anchor="middle">neutral</text>
    <text x="392" y="100" class="tag tag--volt" text-anchor="middle">live</text>
    <text x="392" y="164" class="tag" text-anchor="middle">neutral</text>

    <rect x="40" y="212" width="560" height="40" rx="9" fill="var(--card-2)"
          stroke="var(--line)" stroke-width="1.6"/>
    <text x="320" y="237" class="tag hit" text-anchor="middle">I live = I neutral → no trip</text>

    <rect x="40" y="260" width="560" height="40" rx="9" fill="var(--card-2)"
          stroke="var(--line)" stroke-width="1.6"/>
    <text x="320" y="285" class="tag miss" text-anchor="middle">imbalance &gt; 30 mA → trip</text>
  `,

  "consumer-unit": () => `
    ${defs()}
    <rect x="20" y="26" width="600" height="222" rx="14" fill="var(--card)"
          stroke="var(--stroke)" stroke-width="2"/>

    ${block(40, 52, 106, 62, 26, {
      label: "Meter",
      top: "var(--violet)",
      left: "var(--violet-tile)",
      right: "var(--tone-violet)",
      glyph: "◔",
    })}
    ${block(40, 146, 106, 62, 26, {
      label: "Main switch",
      top: "var(--green-2)",
      left: "var(--green-3)",
      right: "var(--tone-green)",
      glyph: "⏻",
    })}
    ${block(190, 98, 100, 76, 32, {
      label: "RCD",
      top: "var(--orange)",
      left: "var(--rust-2)",
      right: "var(--tone-orange)",
      glyph: "⚡",
    })}
    ${block(334, 52, 100, 54, 24, {
      label: "Lights",
      top: "var(--card-2)",
      left: "var(--card)",
      right: "var(--line-strong)",
      glyph: "💡",
    })}
    ${block(334, 132, 100, 54, 24, {
      label: "Sockets",
      top: "var(--card-2)",
      left: "var(--card)",
      right: "var(--line-strong)",
      glyph: "🔌",
    })}
    ${block(470, 52, 100, 54, 24, {
      label: "Cooker",
      top: "var(--card-2)",
      left: "var(--card)",
      right: "var(--line-strong)",
      glyph: "🍳",
    })}
    ${block(470, 132, 100, 54, 24, {
      label: "Shower",
      top: "var(--card-2)",
      left: "var(--card)",
      right: "var(--line-strong)",
      glyph: "🚿",
    })}

    ${wire("M 148 176 H 182", { marker: true, on: true })}
    ${wire("M 292 122 H 326 V 80", { marker: true })}
    ${wire("M 292 150 H 326 V 160", { marker: true })}
    ${wire("M 292 122 H 462 V 80", { marker: true })}
    ${wire("M 292 150 H 462 V 160", { marker: true })}
  `,

  "two-way": () => `
    ${defs()}
    ${block(40, 22, 122, 58, 28, {
      label: "Live",
      top: "var(--green-2)",
      left: "var(--green-3)",
      right: "var(--tone-green)",
      glyph: "⚡",
    })}
    ${block(40, 176, 122, 58, 28, {
      label: "Lamp",
      top: "var(--orange)",
      left: "var(--rust-2)",
      right: "var(--tone-orange)",
      glyph: "💡",
    })}
    ${block(272, 22, 122, 58, 28, {
      label: "Switch A",
      top: "var(--card)",
      left: "var(--card-2)",
      right: "var(--line-strong)",
      glyph: "⏻",
    })}
    ${block(272, 176, 122, 58, 28, {
      label: "Switch B",
      top: "var(--card)",
      left: "var(--card-2)",
      right: "var(--line-strong)",
      glyph: "⏻",
    })}
    ${block(468, 98, 132, 58, 28, {
      label: "Strap",
      sub: "connects the two",
      top: "var(--violet)",
      left: "var(--violet-tile)",
      right: "var(--tone-violet)",
      glyph: "⇄",
    })}

    ${wire("M 164 54 H 264", { marker: true, on: true })}
    ${wire("M 396 54 H 460 V 122", { marker: true, on: true })}
    ${wire("M 600 122 V 208 H 400", { marker: true, on: true })}
    ${wire("M 268 208 H 166", { marker: true, on: true })}
  `,
};

/**
 * The landing hero: one little isometric world that hints at all four courses —
 * a server stack, a sealed lock, a circuit board and a switch — wired together.
 * Drawn in its own tighter 420×300 space rather than the lesson stage size.
 */
const HERO_SCENE = `
  ${defs()}

  <!-- server stack -->
  ${block(40, 44, 104, 58, 26, {
    top: "var(--green-2)",
    left: "var(--green-3)",
    right: "var(--tone-green)",
  })}
  <g stroke="var(--edge)" stroke-width="1.6">
    <rect x="29" y="36" width="46" height="11" rx="2.5" fill="var(--card)"/>
    <rect x="29" y="23" width="46" height="11" rx="2.5" fill="var(--card)"/>
    <rect x="29" y="10" width="46" height="11" rx="2.5" fill="var(--card)"/>
    <circle cx="37" cy="41.5" r="1.8" fill="#58b368" stroke="none"/>
    <circle cx="37" cy="28.5" r="1.8" fill="#f4a259" stroke="none"/>
    <circle cx="37" cy="15.5" r="1.8" fill="#58b368" stroke="none"/>
    <path d="M44 41.5h24M44 28.5h24M44 15.5h24" stroke="var(--muted)" stroke-width="1.4"/>
  </g>
  ${faceBlock(40, 44, 104, 58, 26, { label: "Servers" })}

  <!-- sealed vault -->
  ${block(238, 30, 92, 74, 30, {
    top: "var(--violet-tile)",
    left: "var(--violet)",
    right: "var(--tone-violet)",
  })}
  <g>
    <path d="M231 20 a12 12 0 0 1 24 0" fill="none" stroke="var(--edge)" stroke-width="5"/>
    <rect x="225" y="18" width="36" height="27" rx="6" fill="var(--violet-tile)" stroke="var(--edge)" stroke-width="1.6"/>
    <circle cx="243" cy="29" r="3.4" fill="var(--edge)"/>
    <path d="M243 31v6" stroke="var(--edge)" stroke-width="3" stroke-linecap="round"/>
  </g>
  ${faceBlock(238, 30, 92, 74, 30, { label: "Secrets" })}

  <!-- circuit board -->
  ${block(40, 176, 104, 62, 24, {
    top: "var(--orange)",
    left: "var(--rust-2)",
    right: "var(--tone-orange)",
  })}
  <g>
    <rect x="23" y="150" width="56" height="32" rx="4" fill="var(--green-tile)" stroke="var(--edge)" stroke-width="1.6"/>
    <path d="M32 173h12v-8h10" fill="none" stroke="var(--tone-green)" stroke-width="2"/>
    <path d="M70 159H58v7h9" fill="none" stroke="var(--tone-green)" stroke-width="2"/>
    <circle cx="32" cy="173" r="2.4" fill="var(--card)" stroke="var(--edge)" stroke-width="1.2"/>
    <circle cx="70" cy="159" r="2.4" fill="var(--card)" stroke="var(--edge)" stroke-width="1.2"/>
    <circle cx="67" cy="166" r="2.4" fill="#f4a259" stroke="var(--edge)" stroke-width="1.2"/>
    <rect x="44" y="158" width="15" height="11" rx="1.5" fill="var(--edge)"/>
    <path d="M47 158v-3M52 158v-3M57 158v-3M47 172v3M52 172v3M57 172v3" stroke="var(--edge)" stroke-width="1.3"/>
  </g>
  ${faceBlock(40, 176, 104, 62, 24, { label: "Circuits" })}

  <!-- switch / wiring -->
  ${block(238, 178, 92, 58, 26, {
    top: "var(--mint)",
    left: "var(--green-2)",
    right: "var(--tone-green)",
  })}
  <g>
    <path d="M247 178c0 10-14 8-16 18" fill="none" stroke="var(--edge)" stroke-width="3" stroke-linecap="round"/>
    <rect x="238" y="138" width="4.5" height="15" rx="1" fill="var(--edge)"/>
    <rect x="253" y="138" width="4.5" height="15" rx="1" fill="var(--edge)"/>
    <rect x="231" y="152" width="33" height="24" rx="6" fill="var(--card)" stroke="var(--edge)" stroke-width="1.6"/>
    <path d="M240 166h15" stroke="var(--muted)" stroke-width="2"/>
  </g>
  ${faceBlock(238, 178, 92, 58, 26, { label: "Wiring" })}

  <!-- the links between them -->
  ${wire("M 148 82 H 226", { marker: true, on: true })}
  ${wire("M 148 210 H 226", { marker: true, on: true })}
  ${wire("M 284 118 V 166", { marker: true, on: true })}
  ${wire("M 92 118 V 166", { marker: true, on: true })}

  ${flow("M 152 82 H 222")}
  ${flow("M 152 210 H 222", { delay: 0.5 })}
  ${flow("M 284 122 V 162", { delay: 1 })}
  ${flow("M 92 122 V 162", { delay: 1.5 })}
`;

/** Render the landing hero illustration. */
export function renderHeroScene() {
  return `<svg class="diagram" viewBox="0 0 380 290" xmlns="${NS}"
    preserveAspectRatio="xMidYMid meet" role="img"
    aria-label="Four illustrated topics: servers, secrets, circuits and wiring">${HERO_SCENE}</svg>`;
}

/* ==========================================================================
   Course-card artwork
   ========================================================================== */

/**
 * Accent palettes for the course cards.
 *
 * Order: [backdrop, top face, left face, right face, ink].
 * The backdrop is a pale tile; the three faces are progressively darker so
 * each volume reads as a lit solid rather than a flat shape.
 */
const COURSE_PALETTES = {
  green: [
    "var(--green-tile)", "var(--green-2)", "var(--green-3)", "var(--tone-green)",
    "var(--tone-green)",
  ],
  violet: [
    "var(--violet-tile)", "var(--violet)", "var(--tone-violet)", "var(--tone-violet)",
    "var(--tone-violet)",
  ],
  orange: [
    "var(--orange)", "var(--orange)", "var(--rust-2)", "var(--tone-orange)",
    "var(--tone-orange)",
  ],
  mint: [
    "var(--mint)", "var(--green-2)", "var(--green-3)", "var(--tone-green)",
    "var(--tone-green)",
  ],
};

/**
 * Small isometric scenes for the home-page course cards.
 *
 * Each card gets a little three-dimensional vignette built from the same
 * primitives as the lesson diagrams, so the grid reads as a set of windows
 * onto the courses rather than a row of flat icons.
 *
 * Each palette is [backdrop, top face, left face, right face, ink] so the
 * forms stay properly shaded — a pale backdrop behind saturated volumes.
 */
const COURSE_ART = {
  // A front door spreading traffic out to a row of servers.
  nodes: ([bg, top, left, right, ink]) => `
    ${wire("M 100 72 H 116", { on: true })}
    ${wire("M 142 48 H 172", { on: true })}
    ${wire("M 142 84 H 172", { on: true })}
    ${flow("M 100 72 H 116", 0.2)}
    ${flow("M 142 48 H 172", 0.9)}
    ${flow("M 142 84 H 172", 1.4)}
    ${block(54, 52, 46, 40, 24, { top, left, right })}
    ${block(118, 32, 44, 30, 20, { top, left, right })}
    ${block(118, 68, 44, 30, 20, { top, left, right })}
    ${block(174, 50, 44, 30, 20, { top, left, right })}`,

  // A standing padlock: a heavy body with a shackle arcing over its top face.
  lock: ([bg, top, left, right, ink]) => `
    ${block(112, 58, 72, 46, 24, { top, left, right })}
    <!-- shackle: two legs rise from the top face and join in an arc -->
    <path d="M 116 40 V 30 a 16 16 0 0 1 32 0 v 10" fill="none" stroke="${ink}"
          stroke-width="8" stroke-linecap="round" opacity="0.92"/>
    <path d="M 125 40 V 32 a 7 7 0 0 1 14 0 v 8" fill="none" stroke="${bg}"
          stroke-width="5" stroke-linecap="round"/>
    <!-- keyhole on the left face -->
    <circle cx="106" cy="70" r="6" fill="${ink}" opacity="0.85"/>
    <path d="M 106 75 v 10" stroke="${ink}" stroke-width="5" stroke-linecap="round" opacity="0.85"/>`,

  // A circuit board with components standing on it.
  circuit: ([bg, top, left, right, ink]) => `
    ${wire("M 104 66 H 124", { on: true })}
    ${wire("M 126 52 H 136", { on: true })}
    ${flow("M 104 66 H 124", 0.4)}
    ${flow("M 126 52 H 136", 1.1)}
    ${block(104, 48, 96, 52, 14, { top, left, right })}
    ${block(98, 44, 26, 20, 12, {
      top: "var(--violet)", left: "var(--tone-violet)", right: "var(--tone-violet)",
    })}
    ${block(138, 62, 22, 16, 10, {
      top: "var(--green-3)", left: "var(--tone-green)", right: "var(--tone-green)",
    })}`,

  // A plug with two pins feeding a lamp.
  plug: ([bg, top, left, right, ink]) => `
    ${wire("M 170 68 H 204", { on: true })}
    ${flow("M 170 68 H 204", 0.6)}
    ${block(104, 42, 66, 42, 20, { top, left, right })}
    <!-- the two pins rise straight out of the plug's top face -->
    <path d="M 106 40 V 26 M 122 47 V 33" stroke="${ink}" stroke-width="6"
          stroke-linecap="round" opacity="0.9"/>
    ${block(204, 58, 48, 34, 16, {
      top: "var(--orange)", left: "var(--rust-2)", right: "var(--tone-orange)",
    })}
    <!-- the lamp: a glowing bulb on a short neck -->
    <path d="M 228 44 V 36" stroke="${ink}" stroke-width="6" stroke-linecap="round" opacity="0.9"/>
    <circle cx="228" cy="28" r="11" fill="var(--green-3)" class="bulb"/>
    <circle cx="228" cy="28" r="5" fill="#fff" opacity="0.55"/>`,
};

/**
 * Render the decorative isometric artwork for a course card.
 *
 * The viewBox is wider than the artwork itself so that `slice` never crops a
 * block off the edge on a wide card — the leftover space is just backdrop.
 *
 * @param {string} kind  one of nodes | lock | circuit | plug
 * @param {string} accent one of green | violet | orange | mint
 */
export function renderCourseArt(kind, accent) {
  const pal = COURSE_PALETTES[accent] || COURSE_PALETTES.green;
  const draw = COURSE_ART[kind] || COURSE_ART.nodes;
  return `<svg class="course-art diagram" viewBox="0 0 340 116"
    preserveAspectRatio="xMidYMid slice" xmlns="${NS}" aria-hidden="true">
    <rect width="340" height="116" fill="${pal[0]}"/>${draw(pal)}</svg>`;
}

/**
 * Render a scene by id into SVG markup.
 *
 * The scenes are authored in a 640×300 space. The stage is taller than that,
 * so the drawing is centred inside a 640×380 box — the extra room gives the
 * isometric figures room to breathe instead of hugging the top edge.
 *
 * @param {string} id     a scene id
 * @param {string} lang   active language; "bn" translates the labels
 */
export function renderScene(id, lang = "en") {
  const fn = SCENES[id] || SCENES["concept-map"];
  const pad = 40;
  const body = lang === "bn" ? translateSceneLabels(fn()) : fn();
  return `<svg class="diagram" viewBox="0 0 640 380" xmlns="${NS}"
    preserveAspectRatio="xMidYMid meet" role="img" aria-label="Diagram"><g transform="translate(0 ${pad})">${body}</g></svg>`;
}

/** Ids of every available scene. */
export const SCENE_IDS = Object.keys(SCENES);
