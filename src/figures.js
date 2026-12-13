/* ==========================================================================
   Figure primitives — the illustration language
   --------------------------------------------------------------------------
   Every figure in the app is drawn with these helpers, so the whole course
   set shares one look:

     · soft gradient fills, never flat colour
     · a thin dark outline (1.3px) around every shape, so a shape reads as
       drawn rather than filled
     · a soft, blurred contact shadow instead of a hard ellipse
     · captions in white pills with a hard offset shadow and a small icon

   The palette names map onto the accent gradients declared in `defs()`.
   ========================================================================== */

const NS = "http://www.w3.org/2000/svg";

/** The outline colour every shape is drawn with. */
const EDGE = "#211e1b";

/** The shadow colour under a shape. */
const SHADOW = "#6b5236";

/* ------------------------------------------------------------------
   Gradients
   ------------------------------------------------------------------ */

/**
 * The accent gradients.
 *
 * Each colour gets a light `top` (the upward face) and a deeper `side`
 * (the vertical faces), so an isometric shape reads as a lit solid rather
 * than a flat patch of colour.
 */
export const GRADIENTS = {
  orange: ["#fee6cc", "#fcd4ad", "#f9c697", "#f3b47f"],
  green: ["#e2f2d7", "#d1e9c2", "#c3e1b2", "#b3d79f"],
  blue: ["#dfebf9", "#cde0f5", "#bcd3ef", "#a9c5e8"],
  yellow: ["#fff3d6", "#fee7b8", "#fcdb9c", "#f6cd82"],
  purple: ["#f2eaf9", "#e6dbf4", "#d9cbef", "#cbbae6"],
  red: ["#fde6e2", "#fbd6d0", "#f7c4bc", "#f0ada4"],
  grey: ["#eeebe5", "#e3dfd7", "#cfc7b9", "#b8afa0"],
};

/** The `<defs>` block every figure needs: gradients, blur, arrowhead. */
export function figureDefs() {
  const grads = Object.entries(GRADIENTS)
    .map(
      ([name, [t0, t1, s0, s1]]) => `
    <linearGradient id="g-${name}-top" x1="0" y1="0" x2="0.35" y2="1">
      <stop offset="0" stop-color="${t0}"></stop>
      <stop offset="1" stop-color="${t1}"></stop>
    </linearGradient>
    <linearGradient id="g-${name}-side" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${s0}"></stop>
      <stop offset="1" stop-color="${s1}"></stop>
    </linearGradient>`,
    )
    .join("");

  return `
  <defs class="defs-theme">
    ${grads}
    <filter id="blur-md" x="-60%" y="-60%" width="220%" height="220%">
      <feGaussianBlur stdDeviation="7"></feGaussianBlur>
    </filter>
    <filter id="blur-sm" x="-60%" y="-60%" width="220%" height="220%">
      <feGaussianBlur stdDeviation="3.2"></feGaussianBlur>
    </filter>
    <marker id="arrow" viewBox="0 0 10 10" refX="9" refY="5"
            markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="${EDGE}"></path>
    </marker>
    <marker id="arrow-green" viewBox="0 0 10 10" refX="9" refY="5"
            markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#3fa456"></path>
    </marker>
    <marker id="arrow-red" viewBox="0 0 10 10" refX="9" refY="5"
            markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#c0392b"></path>
    </marker>
  </defs>`;
}

/* ------------------------------------------------------------------
   The floor
   ------------------------------------------------------------------ */

/**
 * The ground plane.
 *
 * A faint grid drawn in isometric spacing gives the scene depth without
 * competing with the shapes standing on it.
 */
export function floor(w = 900, h = 560, color = "var(--line)") {
  const step = 46;
  let lines = "";
  for (let x = -120; x <= w + 120; x += step) {
    lines += `<path d="M ${x} ${-60} L ${x + h * 0.62} ${h - 60}"></path>`;
  }
  for (let y = -60; y <= h; y += step) {
    lines += `<path d="M ${-140} ${y} L ${w} ${y + h * 0.62}"></path>`;
  }
  return `<g class="stage-grid" stroke="${color}" stroke-width="0.7" opacity="0.5" fill="none">${lines}</g>`;
}

/* ------------------------------------------------------------------
   Contact shadow
   ------------------------------------------------------------------ */

/** A soft, blurred contact shadow under a shape. */
export function contactShadow(cx, cy, rx, ry = rx * 0.5) {
  return `<ellipse class="shadow" cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}"
    rx="${rx.toFixed(1)}" ry="${ry.toFixed(1)}"
    fill="${SHADOW}" opacity="0.24" filter="url(#blur-md)"></ellipse>`;
}

/* ------------------------------------------------------------------
   Isometric shapes
   ------------------------------------------------------------------ */

/**
 * The isometric projection.
 *
 * A plan point (px, py) maps to screen (px − py, (px + py) · 0.5 · 0.62).
 * The result is the classic 2:1-ish isometric look.
 */
export const K = 0.5;
export const K_Y = 0.62;

/** Project a plan point into screen space. */
export function iso(x, y, px, py, pz = 0) {
  return [x + (px - py) * K, y + (px + py) * K * K_Y - pz];
}

/**
 * An isometric box with gradient faces and a drawn outline.
 *
 * The box occupies `w` × `h` in plan, is extruded `d` tall, and stands on
 * the ground at (x, y).
 */
export function isoBox(x, y, w, h, d, opts = {}) {
  const {
    tone = "grey",
    top = true,
    outline = true,
    shadow = true,
    lift = 0,
  } = opts;

  const P = (px, py, pz = 0) => iso(x, y, px, py, pz);

  const cBack = P(0, 0);
  const cRight = P(w, 0);
  const cFront = P(w, h);
  const cLeft = P(0, h);

  const tBack = [cBack[0], cBack[1] - d];
  const tRight = [cRight[0], cRight[1] - d];
  const tFront = [cFront[0], cFront[1] - d];
  const tLeft = [cLeft[0], cLeft[1] - d];

  const cx = (cBack[0] + cFront[0]) / 2;
  const cy = y + (w + h) * K * K_Y * 0.5 + 2;

  const pt = (p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`;

  const shadowEl = shadow ? contactShadow(cx, cy, (w + h) * K * 0.5 + 3) : "";
  const stroke = outline
    ? ` stroke="${EDGE}" stroke-width="1.3" stroke-linejoin="round"`
    : "";

  return `
  <g class="ent" transform="translate(0 ${-lift})">
    ${shadowEl}
    <path d="M ${pt(tLeft)} L ${pt(tFront)} L ${pt(cFront)} L ${pt(cLeft)} Z"
          fill="url(#g-${tone}-side)"${stroke}></path>
    <path d="M ${pt(tFront)} L ${pt(tRight)} L ${pt(cRight)} L ${pt(cFront)} Z"
          fill="url(#g-${tone}-side)"${stroke}></path>
    ${
      top
        ? `<path d="M ${pt(tBack)} L ${pt(tRight)} L ${pt(tFront)} L ${pt(tLeft)} Z"
          fill="url(#g-${tone}-top)"${stroke}></path>`
        : ""
    }
  </g>`;
}

/**
 * A standing cylinder — a database drum, a tower, a silo.
 */
export function isoDrum(x, y, r, h, opts = {}) {
  const { tone = "grey", outline = true, shadow = true, rings = 2 } = opts;

  const ry = r * 0.34;
  const cy = y - h;

  const body =
    `M ${(x - r).toFixed(1)} ${cy.toFixed(1)} L ${(x - r).toFixed(1)} ${y.toFixed(1)} ` +
    `A ${r} ${ry} 0 0 0 ${(x + r).toFixed(1)} ${y.toFixed(1)} ` +
    `L ${(x + r).toFixed(1)} ${cy.toFixed(1)} Z`;

  const top =
    `M ${(x - r).toFixed(1)} ${cy.toFixed(1)} ` +
    `A ${r} ${ry} 0 0 1 ${(x + r).toFixed(1)} ${cy.toFixed(1)} ` +
    `A ${r} ${ry} 0 0 1 ${(x - r).toFixed(1)} ${cy.toFixed(1)} Z`;

  const stroke = outline ? ` stroke="${EDGE}" stroke-width="1.3"` : "";

  let ringEls = "";
  for (let i = 1; i <= rings; i += 1) {
    const ry2 = cy + (h / (rings + 1)) * 1.6;
    ringEls += `<path d="M ${(x - r).toFixed(1)} ${ry2.toFixed(1)} ` +
      `A ${r} ${ry} 0 0 0 ${(x + r).toFixed(1)} ${ry2.toFixed(1)}"
      fill="none" stroke="${EDGE}" stroke-width="0.9" opacity="0.5"></path>`;
  }

  const shadowEl = shadow ? contactShadow(x, y + 2, r * 1.05, ry * 1.05) : "";

  return `
  <g class="ent">
    ${shadowEl}
    <path d="${body}" fill="url(#g-${tone}-side)"${stroke}></path>
    ${ringEls}
    <path d="${top}" fill="url(#g-${tone}-top)"${stroke}></path>
  </g>`;
}

/**
 * A flat panel standing on the ground — a screen, a sign, a card.
 */
export function isoPanel(x, y, w, h, opts = {}) {
  const { tone = "blue", screen = null, outline = true, shadow = true, tilt = 0 } = opts;

  const stroke = outline ? ` stroke="${EDGE}" stroke-width="1.3" stroke-linejoin="round"` : "";
  const shadowEl = shadow ? contactShadow(x + w / 2, y + 2, w * 0.5, w * 0.18) : "";

  const screenEl = screen
    ? `<rect x="${(x + 6).toFixed(1)}" y="${(y - h + 8).toFixed(1)}"
        width="${(w - 12).toFixed(1)}" height="${(h - 18).toFixed(1)}" rx="4"
        fill="${screen}" stroke="${EDGE}" stroke-width="1"></rect>`
    : "";

  return `
  <g class="ent" transform="rotate(${tilt} ${x + w / 2} ${y})">
    ${shadowEl}
    <rect x="${x.toFixed(1)}" y="${(y - h).toFixed(1)}" width="${w.toFixed(1)}"
          height="${h.toFixed(1)}" rx="6" fill="url(#g-${tone}-top)"${stroke}></rect>
    ${screenEl}
  </g>`;
}

/* ------------------------------------------------------------------
   A person
   ------------------------------------------------------------------ */

/**
 * A small figure of a person, seen from a low three-quarter angle.
 *
 * Drawn from parts rather than as one blob, so the outline reads properly
 * at any size.
 */
export function isoPerson(x, y, opts = {}) {
  const { scale = 1, shirt = "#2A9D8F", shirtDark = "#1D7468", skin = "#F1C6A0" } = opts;

  return `
  <g class="ent ent--figure">
    ${contactShadow(x, y + 1, 17, 8)}
    <g transform="translate(${x} ${y - 2}) scale(${scale})">
      <path d="M-15,0 V4 A15,7.5 0 0 0 15,4 V0" fill="${shirtDark}" stroke="${EDGE}" stroke-width="1.3"></path>
      <ellipse cx="0" cy="0" rx="15" ry="7.5" fill="${shirt}" stroke="${EDGE}" stroke-width="1.3"></ellipse>
      <ellipse cx="0" cy="-.6" rx="10.5" ry="5" fill="#FFFFFF" opacity=".22"></ellipse>
      <g transform="translate(0 -1)">
        <ellipse cx="8.2" cy="-42" rx="3.6" ry="7" transform="rotate(-18 8.2 -42)"
                 fill="#5B3A29" stroke="${EDGE}" stroke-width="1.2"></ellipse>
        <rect x="-7" y="-15" width="5.6" height="14" rx="2.4" fill="#3D3935" stroke="${EDGE}" stroke-width="1.2"></rect>
        <rect x="1.4" y="-15" width="5.6" height="14" rx="2.4" fill="#3D3935" stroke="${EDGE}" stroke-width="1.2"></rect>
        <path d="M-9.5,-32 Q-13.5,-25 -11.5,-17" fill="none" stroke="${EDGE}" stroke-width="6.6" stroke-linecap="round"></path>
        <path d="M-9.5,-32 Q-13.5,-25 -11.5,-17" fill="none" stroke="${shirt}" stroke-width="4.2" stroke-linecap="round"></path>
        <path d="M-10,-13 L-11,-30 Q-11,-36 -5,-36.5 L5,-36.5 Q11,-36 11,-30 L10,-13 Q0,-11 -10,-13 Z"
              fill="${shirt}" stroke="${EDGE}" stroke-width="1.4" stroke-linejoin="round"></path>
        <path d="M4,-12 Q8,-12.4 10,-13 L11,-30 Q11,-36 5,-36.5 L4,-36.5 Z" fill="${shirtDark}" opacity=".55"></path>
        <path d="M9.5,-32 Q13.5,-25 11.5,-17" fill="none" stroke="${EDGE}" stroke-width="6.6" stroke-linecap="round"></path>
        <path d="M9.5,-32 Q13.5,-25 11.5,-17" fill="none" stroke="${shirt}" stroke-width="4.2" stroke-linecap="round"></path>
        <circle cx="-11.5" cy="-17" r="2.5" fill="${skin}" stroke="${EDGE}" stroke-width="1"></circle>
        <circle cx="11.5" cy="-17" r="2.5" fill="${skin}" stroke="${EDGE}" stroke-width="1"></circle>
        <circle cx="0" cy="-44" r="8.6" fill="${skin}" stroke="${EDGE}" stroke-width="1.3"></circle>
        <circle cx="-3" cy="-43.4" r="1" fill="#2B2620"></circle>
        <circle cx="3" cy="-43.4" r="1" fill="#2B2620"></circle>
        <path d="M-8.8,-45 A8.8,8.8 0 0 1 8.8,-45 Q3,-50.5 -8.8,-45 Z"
              fill="#5B3A29" stroke="${EDGE}" stroke-width="1.2" stroke-linejoin="round"></path>
      </g>
    </g>
  </g>`;
}

/* ------------------------------------------------------------------
   Links and packets
   ------------------------------------------------------------------ */

/**
 * A link between two points.
 *
 * `variant` picks the line style: solid, dashed, off, beat or cut.
 */
export function link(d, opts = {}) {
  const { variant = "", marker = true, opacity = 1 } = opts;
  const cls = ["link", variant ? `link--${variant}` : ""].filter(Boolean).join(" ");
  return `<path class="${cls}" d="${d}"${marker ? ' marker-end="url(#arrow)"' : ""}
    style="opacity:${opacity}"></path>`;
}

/**
 * A packet travelling along a link.
 *
 * The dot is placed entirely by `offset-path`, so its own geometry never
 * enlarges the scene's bounding box. Browsers without `offset-path`
 * support hide the dot via a `@supports` rule in diagram.css.
 */
export function packet(path, opts = {}) {
  const { delay = 0, variant = "req", label = "" } = opts;
  const r = variant === "msg" || variant === "write" ? 5 : 4.5;
  return `<circle class="pkt pkt--${variant} flow-dot" r="${r}" fill="#f3b47f"
    stroke="${EDGE}" stroke-width="1.5"
    style="offset-path:path('${path}');offset-distance:0%;animation-delay:-${delay}s"></circle>${
      label ? `<title>${label}</title>` : ""
    }`;
}

/**
 * A letter-shaped packet — used where the thing on the wire is a message
 * rather than a bit.
 */
export function letterPacket(path, opts = {}) {
  const { delay = 0, scale = 1.3 } = opts;
  return `<g class="pkt pkt--letter flow-dot"
    style="offset-path:path('${path}');offset-distance:0%;animation-delay:-${delay}s">
    <g class="pkt__art" transform="scale(${scale})">
      <path d="M-7.5,-5.5 L0,-11 L7.5,-5.5 Z" fill="#EFE3CC" stroke="#2B2620" stroke-width="1.1" stroke-linejoin="round"></path>
      <rect x="-5.4" y="-9.6" width="10.8" height="9" rx=".8" fill="#FFFFFF" stroke="#2B2620" stroke-width="1"></rect>
      <path d="M-3.6,-7.4 H3.6 M-3.6,-5.3 H3.6 M-3.6,-3.2 H1.8" stroke="#7A7268" stroke-width="1"></path>
      <path d="M-7.5,-5.5 V5.5 H7.5 V-5.5 L0,0.6 Z" fill="#FFF8EC" stroke="#2B2620" stroke-width="1.3" stroke-linejoin="round"></path>
    </g>
  </g>`;
}

/* ------------------------------------------------------------------
   Captions
   ------------------------------------------------------------------ */

/**
 * A pill caption.
 *
 * A white rounded rectangle with a hard offset shadow behind it, an
 * optional icon on the left, and the label text.
 *
 * `anchor` places the pill relative to the point given: `middle` centres it
 * on the point, `start` puts its left edge there, `end` its right edge.
 */
export function pill(x, y, text, opts = {}) {
  const { icon = "", tone = "#fbf6ef", anchor = "middle" } = opts;

  const fs = 10.5;
  const padL = icon ? 22 : 10;
  const padR = 12;
  const w = Math.max(text.length * fs * 0.62 + padL + padR, 44);
  const h = 21;
  const x0 = anchor === "middle" ? x - w / 2 : anchor === "end" ? x - w : x;

  const iconEl = icon
    ? `<g transform="translate(${x0 + 9} ${y - 6}) scale(0.5)" fill="none" stroke="${EDGE}"
        stroke-width="4.4" stroke-linecap="round" stroke-linejoin="round">${icon}</g>`
    : "";

  const textX = icon ? x0 + 9 + 11 + (w - padL - padR - 11) / 2 : x0 + w / 2;

  return `
  <g class="pill">
    <rect x="${x0.toFixed(1)}" y="${(y + 2).toFixed(1)}" width="${w.toFixed(1)}"
          height="${h}" rx="${h / 2}" fill="#1c1a17"></rect>
    <rect x="${x0.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}"
          height="${h}" rx="${h / 2}" fill="${tone}" stroke="${EDGE}" stroke-width="1.3"></rect>
    ${iconEl}
    <text x="${textX.toFixed(1)}" y="${(y + h / 2 + 3.6).toFixed(1)}" text-anchor="middle"
          font-size="${fs}" font-weight="700" fill="${EDGE}">${text}</text>
  </g>`;
}

/**
 * A caption placed under a shape.
 *
 * Shapes are drawn in isometric space, so the caption goes below the shape's
 * lowest visible corner — that keeps the text clear of the top face.
 */
export function caption(x, y, text, opts = {}) {
  const { offset = 18, ...rest } = opts;
  return pill(x, y + offset, text, rest);
}

/** A small badge that sits on a link. */
export function linkBadge(x, y, text, opts = {}) {
  const { tone = "#fbf6ef" } = opts;
  const w = Math.max(text.length * 6.2 + 14, 30);
  const h = 16;
  return `
  <g class="link-badge">
    <rect x="${(x - w / 2).toFixed(1)}" y="${(y - h / 2 + 2).toFixed(1)}" width="${w.toFixed(1)}"
          height="${h}" rx="8" fill="#1c1a17"></rect>
    <rect x="${(x - w / 2).toFixed(1)}" y="${(y - h / 2).toFixed(1)}" width="${w.toFixed(1)}"
          height="${h}" rx="8" fill="${tone}" stroke="${EDGE}" stroke-width="1.1"></rect>
    <text x="${x.toFixed(1)}" y="${(y + 3.6).toFixed(1)}" text-anchor="middle"
          font-size="9.5" font-weight="700" fill="${EDGE}">${text}</text>
  </g>`;
}

/* ------------------------------------------------------------------
   Small props
   ------------------------------------------------------------------ */

/** A blinking status light. */
export function led(x, y, opts = {}) {
  const { tone = "#3fa456", r = 3.2, delay = 0 } = opts;
  return `<circle class="led" cx="${x}" cy="${y}" r="${r}" fill="${tone}"
    stroke="${EDGE}" stroke-width="1"
    style="animation-delay:-${delay}s"></circle>`;
}

/** A small server rack — a stack of blades in a frame. */
export function serverRack(x, y, opts = {}) {
  const { scale = 1, tone = "grey" } = opts;
  const slots = 5;
  const top = -74;
  const bodyH = 72;
  let blades = "";
  for (let i = 0; i < slots; i += 1) {
    const by = top + 12 + i * 12;
    blades += `<rect x="-13" y="${by}" width="26" height="9" rx="2"
      fill="url(#g-${tone}-side)" stroke="${EDGE}" stroke-width="1"></rect>
      <circle cx="-8" cy="${by + 4.5}" r="1.6" fill="#3fa456"></circle>
      <rect x="-3" y="${by + 3}" width="12" height="3" rx="1" fill="#3D3935"></rect>`;
  }
  return `
  <g class="ent" transform="translate(${x} ${y}) scale(${scale})">
    ${contactShadow(0, 2, 22, 9)}
    <path d="M-19,0 L-19,${top + 6} L-13,${top} L13,${top} L19,${top + 6} L19,0 Z"
          fill="url(#g-${tone}-side)" stroke="${EDGE}" stroke-width="1.3" stroke-linejoin="round"></path>
    ${blades}
    <path d="M-13,${top} L13,${top} L19,${top + 6} L-19,${top + 6} Z"
          fill="url(#g-${tone}-top)" stroke="${EDGE}" stroke-width="1.3" stroke-linejoin="round"></path>
  </g>`;
}

/** A classical building — a bank, a courthouse. */
export function classicalBuilding(x, y, opts = {}) {
  const { scale = 1, tone = "grey", cols = 4 } = opts;
  let columns = "";
  for (let i = 0; i < cols; i += 1) {
    const cx = -24 + i * 16;
    columns += `<rect x="${cx - 3}" y="-34" width="6" height="26" rx="1"
      fill="#FFFFFF" stroke="${EDGE}" stroke-width="1"></rect>`;
  }
  return `
  <g class="ent" transform="translate(${x} ${y}) scale(${scale})">
    ${contactShadow(0, 2, 40, 14)}
    <rect x="-34" y="-10" width="68" height="10" rx="2"
          fill="url(#g-${tone}-side)" stroke="${EDGE}" stroke-width="1.3"></rect>
    ${columns}
    <path d="M-38,-34 L0,-50 L38,-34 Z" fill="url(#g-${tone}-top)"
          stroke="${EDGE}" stroke-width="1.3" stroke-linejoin="round"></path>
    <rect x="-38" y="-38" width="76" height="6" rx="2"
          fill="url(#g-${tone}-top)" stroke="${EDGE}" stroke-width="1.3"></rect>
  </g>`;
}

/** A lattice tower — a cell mast. */
export function cellTower(x, y, opts = {}) {
  const { scale = 1 } = opts;
  let cross = "";
  for (let i = 0; i < 6; i += 1) {
    const t = i * 20;
    cross += `<path d="M${-10 - t * 0.02} ${-14 - t} L${10 + t * 0.02} ${-32 - t}
      M${10 + t * 0.02} ${-14 - t} L${-10 - t * 0.02} ${-32 - t}
      M${-10 - t * 0.02} ${-32 - t} H${10 + t * 0.02}"
      stroke="#7F8B98" stroke-width="1.3"></path>`;
  }
  return `
  <g class="ent" transform="translate(${x} ${y}) scale(${scale})">
    ${contactShadow(0, 2, 24, 10)}
    <path d="M-14,-14 L-8,-118 M14,-14 L8,-118" stroke="${EDGE}" stroke-width="3.4" stroke-linecap="round"></path>
    <path d="M-14,-14 L-8,-118 M14,-14 L8,-118" stroke="#A7B2BE" stroke-width="1.6" stroke-linecap="round"></path>
    ${cross}
    <rect x="-11" y="-124" width="5" height="14" rx="1.5" fill="#E9EEF3" stroke="${EDGE}" stroke-width="1.2"></rect>
    <rect x="6" y="-124" width="5" height="14" rx="1.5" fill="#E9EEF3" stroke="${EDGE}" stroke-width="1.2"></rect>
    <path class="radio-arc" d="M-11,-130 a14,14 0 0 1 22,0" fill="none" stroke="#3fa456" stroke-width="1.8"></path>
  </g>`;
}

export { EDGE, NS };
