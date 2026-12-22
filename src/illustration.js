// ---------------------------------------------------------------------------
// The illustration: sky, airport scenery, runway and the plane of the tab
// ---------------------------------------------------------------------------

// Every animation of the illustration lasts a divisor of 8 s: the plane's 8 s cycle, so a recording of 8 s loops.
// The scenery is drawn in a 230 × 80 box (x 200 to 430) whose bottom edge stands on the runway strip.
export const PLANE = `
  <g class="gear">
    <path d="M-2.5,-3 L-2.5,-1.2 M14,-3 L14,-1.2" stroke="#59626c" stroke-width=".8"/>
    <circle cx="-2.5" cy="-1" r="1" fill="#2c3238"/><circle cx="14" cy="-1" r=".9" fill="#2c3238"/>
  </g>
  <path d="M-19.5,-6.6 L-24.5,-5.6 L-23.5,-4.9 L-16,-5.4 Z" fill="#cfd7e0"/>
  <path d="M-14,-9 L-19.8,-17.5 L-16.3,-17.5 L-9,-9 Z" fill="#ff7a1a"/>
  <path d="M-20,-6.2 C-20,-8.2 -18,-9.1 -14,-9.1 L12,-9.1 C17,-9.1 21,-7.6 22.2,-5.6 C22.7,-4.4 21.2,-3 18,-3 L-15.5,-3 C-18.4,-3 -20,-4.2 -20,-6.2 Z" fill="#ffffff" stroke="#c4ced8" stroke-width=".4"/>
  <path d="M-18.6,-5.7 L19.8,-5.7 L21.4,-4.7 L-18.4,-4.7 Z" fill="#2f80ed"/>
  <path d="M15.6,-8.2 L18.6,-7.8 L20,-6.7 L16,-6.7 Z" fill="#1d3557"/>
  <g fill="#1d3557">${Array.from({ length: 11 }, (_, i) => `<rect x="${(-12 + i * 2.5).toFixed(1)}" y="-8" width="1.2" height="1.2" rx=".3"/>`).join("")}</g>
  <path d="M-3,-4.4 L5,-4.4 L-6.5,.2 L-9.5,.2 Z" fill="#8d99a6"/>
  <rect x="-1.5" y="-3.4" width="7" height="2.8" rx="1.4" fill="#6c7884"/>
  <ellipse cx="5.4" cy="-2" rx=".7" ry="1.3" fill="#38424d"/>`;

// The sun or the moon, and a cloud: flat, without ids, so that two cards on a page never share one.
const skyCloud = (x, y, s, night, grey = false) =>
  `<g transform="translate(${x} ${y}) scale(${s})"><g fill="${grey ? (night ? "#46566d" : "#8b9aab") : night ? "#53678a" : "#fff"}"><circle cx="-17" cy="0" r="7.5"/><circle cx="-8" cy="-7" r="9.5"/><circle cx="5" cy="-10" r="12"/><circle cx="17" cy="-3" r="9"/><circle cx="25" cy="2" r="5.6"/><rect x="-25" y="-2" width="56" height="9.6" rx="4.8"/></g>` +
  `<path d="M-22 5q3 2.6 6 2.6h42q3 0 4.4 -2.8M-7 3a7 7 0 0 1 9 -5M9 4a8 8 0 0 1 9 -6" fill="none" stroke="${grey ? (night ? "#2c394e" : "#66778b") : night ? "#33456a" : "#b7cfe6"}" stroke-width="1.5" stroke-linecap="round" opacity=".8"/></g>`;
// The sun or the moon at (x, y).
const skyOrb = (x, y, night) =>
  night
    ? `<circle cx="${x}" cy="${y}" r="13" fill="#dfe8ff" opacity=".16"/><circle cx="${x}" cy="${y}" r="6" fill="#f1ecd2"/><circle cx="${x - 2}" cy="${y - 1.5}" r="1.4" fill="#d6cfae"/><circle cx="${x + 2}" cy="${y + 1.6}" r="1.7" fill="#d6cfae"/>`
    : `<circle cx="${x}" cy="${y}" r="14" fill="#ffd257" opacity=".28"/><circle cx="${x}" cy="${y}" r="7.5" fill="#ffb91f"/><circle cx="${x - 2}" cy="${y - 2}" r="3.4" fill="#ffd96a" opacity=".8"/>`;

// Stars of the night sky (fixed places, a few of them twinkling).
export const STARS = [[212, 10, 0.6], [224, 28, 0.5], [251, 8, 0.9], [279, 24, 0.6], [305, 7, 0.7], [338, 30, 0.6], [362, 34, 0.5], [386, 8, 0.8], [420, 34, 0.6]];
export const SIGN_COLORS = { ok: "#4ade80", warn: "#ffb020", danger: "#ff5a5f" };

// The scenery: hills, terminal with its status sign, a plane at the gate, luggage cart, control tower, windsock, sun or
// moon, clouds, the plane taking off (departures) or landing (arrivals). `run` changes when the tab changes: a new plane
// element, so its animation starts again. `cls`: the status class of the header's pill (ok, warn, danger, na).
export const sceneSvg = (kind, night, run, cls = "") => {
  const k = (day, dark) => (night ? dark : day);
  const windows = Array.from({ length: 11 }, (_, i) => `<rect x="${(295 + i * 8.7).toFixed(1)}" y="50" width="7.3" height="13" rx=".6" fill="${k("#bfe2f7", i % 5 === 3 ? "#33425a" : "#ffd86b")}"/>`).join("");
  const doors = [298, 317, 336, 355, 374].map((x) => `<rect x="${x}" y="69" width="12" height="11" rx=".8" fill="${k("#b9c8d6", "#2c3850")}"/>`).join("");
  const c = SIGN_COLORS[cls];
  const mark = { ok: "M301 73l1.8 1.9l3.4 -4", warn: "M303.5 70.500v3.200l2.2 1.3", danger: "M301.5 70.700l4 4M305.5 70.700l-4 4" }[cls];
  const sign = c
    ? `<g class="sign"><rect x="296" y="67" width="34" height="11" rx="1.5" fill="#0f1722" stroke="#59636f" stroke-width=".6"/><path d="${mark}" stroke="${c}" stroke-width="1.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M310 71h16M310 74.500h11" stroke="${c}" stroke-width="1.6" stroke-dasharray="1.2 .8"/></g>`
    : "";
  return `<svg class="scene" viewBox="200 0 230 80" preserveAspectRatio="xMaxYMax slice" aria-hidden="true" focusable="false">
    ${night ? `<g class="stars">${STARS.map(([x, y, r], i) => `<circle class="${i % 3 === 0 ? "tw" : ""}" cx="${x}" cy="${y}" r="${r}"/>`).join("")}</g>` : ""}${skyOrb(240, 17, night)}
    <g class="clouds"><g class="cloud c1">${skyCloud(282, 15, 0.7, night)}</g><g class="cloud c2">${skyCloud(366, 16, 0.45, night)}</g></g>
    <path d="M0 74Q70 62 140 68T268 56T372 58T430 52V90H0Z" fill="${k("#b2daa4", "#214250")}"/>
    <path d="M0 82Q110 74 200 76T330 70T430 73V90H0Z" fill="${k("#85c366", "#1e4536")}"/>
    <rect x="292" y="48" width="100" height="32" fill="${k("#e7eef4", "#424f65")}"/>
    <g class="terminal">${windows}<rect x="292" y="65" width="100" height="2" fill="${k("#4f8fd0", "#3a6496")}"/>${doors}
    <path d="M286 50Q340 28 398 46V50Q340 35 286 54Z" fill="${k("#7b8ba0", "#5a6a84")}"/></g>
    <g class="gate"><g transform="translate(262 80) scale(1.15)">${PLANE}</g><path d="M296 62L278 66V73L296 72Z" fill="${k("#c3ced9", "#66758c")}"/>
    <path d="M283 73V80" stroke="${k("#8b98a8", "#aeb8c6")}" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>
    <g class="tower"><path d="M403 80L405.5 34H414.5L417 80Z" fill="${k("#eef2f6", "#59677d")}"/>
    <path d="M396 34L399 20H421L424 34Z" fill="${k("#5a6b80", "#33415a")}"/>
    <rect x="399.5" y="22.5" width="21" height="8" fill="${k("#a6dbf5", "#ffd27a")}" rx="1"/>
    <rect x="397" y="17" width="26" height="4" fill="${k("#7b8ba0", "#4a5870")}" rx="1.5"/>
    <path d="M410 17V9" stroke="${k("#7b8ba0", "#aeb8c6")}" stroke-width="1.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      <circle class="beacon-glow" cx="410" cy="8" r="6" fill="#ff3b30" fill-opacity=".3"/><circle class="beacon" cx="410" cy="8" r="2.3" fill="#ff3b30"/></g>
    <g class="windsock"><path d="M228 80V52" stroke="${k("#8a939c", "#aeb8c6")}" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/><g transform="translate(228 51) scale(1.5)"><g class="sock">
        <path d="M0,0 L4.6,.5 L4.6,4.6 L0,5.4 Z" fill="#ff7a1a"/>
        <path d="M4.6,.5 L9.2,1 L9.2,3.8 L4.6,4.6 Z" fill="#ffffff"/>
        <path d="M9.2,1 L13.6,1.5 L13.6,3.1 L9.2,3.8 Z" fill="#ff7a1a"/>
      </g></g></g>
    ${sign}<g class="cart"><rect x="338" y="71" width="10" height="6" fill="#ffc531" rx="1"/><rect x="340" y="66" width="5" height="5" fill="#ffc531" rx="1"/><rect x="351" y="74" width="9" height="3" fill="#59636f" rx="0.6"/><rect x="351.8" y="69.5" width="3.6" height="4.5" fill="#4f86c6" rx="0.6"/><rect x="355.8" y="68.5" width="3.6" height="5.5" fill="#8f6bd0" rx="0.6"/><rect x="362" y="74" width="9" height="3" fill="#59636f" rx="0.6"/><rect x="362.8" y="69.5" width="3.6" height="4.5" fill="#e2574c" rx="0.6"/><rect x="366.8" y="68.5" width="3.6" height="5.5" fill="#8f6bd0" rx="0.6"/><circle cx="341" cy="78.3" r="1.7" fill="#24303d"/><circle cx="346" cy="78.3" r="1.7" fill="#24303d"/><circle cx="353" cy="78.3" r="1.7" fill="#24303d"/><circle cx="358" cy="78.3" r="1.7" fill="#24303d"/><circle cx="364" cy="78.3" r="1.7" fill="#24303d"/><circle cx="369" cy="78.3" r="1.7" fill="#24303d"/></g>
    <g transform="translate(200 -24) scale(1.3)"><g class="flight" data-key="plane-${kind}-${run}"><g class="plane ${kind}">${PLANE}</g></g></g>
  </svg>`;
};

// The picture fades in right of the header's text, whatever its length and the card's width: --sf0 and --sf1 are where
// the fade starts and ends in the picture. `limit`: the share of the picture the text may cover at most.
export const fitScene = (root, text, limit) => {
  const banner = root?.querySelector?.(".banner");
  const box = banner?.querySelector?.(".scene")?.getBoundingClientRect?.();
  if (!box?.width || !banner.style?.setProperty) return;
  let end = 0;
  for (const n of banner.querySelectorAll(text)) {
    const range = document.createRange();
    range.selectNodeContents(n);
    end = Math.max(end, Math.min(n.getBoundingClientRect().right, range.getBoundingClientRect().right));
  }
  const from = Math.round(Math.min(Math.max(end - box.left - 4, 0), box.width * limit));
  banner.style.setProperty("--sf0", `${from}px`);
  banner.style.setProperty("--sf1", `${from + Math.round(box.width * 0.15)}px`);
};
