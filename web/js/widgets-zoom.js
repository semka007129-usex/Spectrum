/* ==========================================================================
   1.5 · «От малого к большому» (04.11.2026): лестница масштаба.
   W("zoom", { title, steps: [["Название", "размер", метры, "рассказ", "img/photo/….jpg" | "svg:имя"], …] })
   Ступени — от самой маленькой к самой большой; листаются кнопками «Меньше / Крупнее»,
   нажатием на ступень или на точку шкалы. Картинка «приближается» с анимацией.
   Рисунки — свои SVG (SP.ZOOM_ART), фото — img/photo (авторство — js/credits.js).
   ========================================================================== */
"use strict";
(function () {
const A = SP.ZOOM_ART = {};
const T = (x, y, s, c) => `<text x="${x}" y="${y}" text-anchor="middle" class="zm-lb${c ? " " + c : ""}">${s}</text>`;
/** Шарик-частица с бликом и подписью внутри */
const ball = (x, y, r, fill, label) => (x = +x, y = +y, `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="rgba(0,0,0,.28)" stroke-width="1.5"/>` +
  `<circle cx="${(x - r * 0.35).toFixed(1)}" cy="${(y - r * 0.38).toFixed(1)}" r="${(r * 0.3).toFixed(1)}" fill="#fff" opacity=".4"/>` +
  (label ? `<text x="${x}" y="${(y + r * 0.34).toFixed(1)}" text-anchor="middle" class="zm-in" style="font-size:${Math.max(9, Math.round(r * 0.9))}px">${label}</text>` : ""));
const RED = "#ff6b6b", GREY = "#adb5bd", BLUE = "#339af0";

/* ---------- Физика: частицы → кристалл ---------- */
A.quarks = () => `<svg viewBox="0 0 320 220">
  <g class="zm-jit">${ball(62, 92, 27, "#f76707", "u")}</g>
  <g class="zm-jit d2">${ball(146, 92, 27, "#37b24d", "d")}</g>
  <g class="zm-jit d3">${ball(250, 92, 13, BLUE, "e⁻")}</g>
  ${T(62, 146, "кварк u")}${T(146, 146, "кварк d")}${T(250, 146, "электрон")}
  ${T(160, 196, "размер не удаётся измерить — «точки»", "zm-note")}
</svg>`;
const nucleon = (x, y, plus) => {
  const q = plus ? ["u", "u", "d"] : ["u", "d", "d"];
  const pts = [[x, y - 26], [x - 24, y + 16], [x + 24, y + 16]];
  return `<circle cx="${x}" cy="${y}" r="60" fill="${plus ? "#ffe3e3" : "#f1f3f5"}" stroke="${plus ? "#e03131" : "#868e96"}" stroke-width="3"/>` +
    `<path class="zm-glue" d="M${pts[0]}L${pts[1]}L${pts[2]}Z" fill="none" stroke="#fab005" stroke-width="3" stroke-dasharray="5 5"/>` +
    pts.map(([a, b], i) => `<g class="zm-jit d${i + 1}">${ball(a, b, 13, q[i] === "u" ? "#f76707" : "#37b24d", q[i])}</g>`).join("") +
    T(x, y + 84, plus ? "протон p⁺ (заряд +1)" : "нейтрон n⁰ (заряд 0)");
};
A.nucleons = () => `<svg viewBox="0 0 320 220">${nucleon(82, 100, true)}${nucleon(238, 100, false)}</svg>`;
/** Ядро из z протонов и n нейтронов — плотная «ягода» */
const nucleus = (cx, cy, z, n, r) => {
  const N = z + n, out = [];
  for (let i = N - 1; i >= 0; i--) {
    const rr = r * 0.86 * Math.sqrt(i + 0.5), a = i * 2.39996;
    const isP = (i * 7) % N < z;
    out.push(ball((cx + rr * Math.cos(a)).toFixed(1), (cy + rr * Math.sin(a)).toFixed(1), r, isP ? RED : GREY, r >= 9 ? (isP ? "+" : "") : ""));
  }
  return out.join("");
};
A.nucleus = () => `<svg viewBox="0 0 320 220">
  <g class="zm-pulse">${nucleus(120, 100, 11, 12, 12)}</g>
  ${ball(232, 70, 9, RED, "")}${`<text x="248" y="75" class="zm-lb" text-anchor="start">протон</text>`}
  ${ball(232, 100, 9, GREY, "")}${`<text x="248" y="105" class="zm-lb" text-anchor="start">нейтрон</text>`}
  ${T(160, 196, "ядро атома натрия: 11 протонов + 12 нейтронов")}
</svg>`;
/** Атом: ядро и электроны на оболочках (shells — сколько электронов на каждой) */
const atom = (cx, cy, shells, z, n) => {
  let s = nucleus(cx, cy, z, n, 4.2);
  shells.forEach((ne, k) => {
    const R = 34 + k * 29;
    s += `<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="#c9c4b5" stroke-width="1.5" stroke-dasharray="${k ? "" : "4 4"}"/>`;
    s += `<g><animateTransform attributeName="transform" type="rotate" from="${k % 2 ? 360 : 0} ${cx} ${cy}" to="${k % 2 ? 0 : 360} ${cx} ${cy}" dur="${5 + k * 2.5}s" repeatCount="indefinite"/>` +
      Array.from({ length: ne }, (_, e) => { const a = e / ne * 2 * Math.PI + k; return ball((cx + R * Math.cos(a)).toFixed(1), (cy + R * Math.sin(a)).toFixed(1), 6.5, BLUE, ""); }).join("") + "</g>";
  });
  return s;
};
A.atomNa = () => `<svg viewBox="0 0 320 220">
  ${atom(104, 106, [2, 8, 1], 11, 12)}
  <text x="258" y="70" class="zm-big" text-anchor="middle">Na</text>
  ${T(258, 96, "атом натрия")}${T(258, 116, "11 электронов:", "zm-note")}${T(258, 134, "2 + 8 + 1", "zm-note")}
  ${T(160, 214, "ядро нарисовано в тысячи раз крупнее", "zm-note")}
</svg>`;
A.lattice = () => {
  const o = [70, 178], dx = [52, 0], dz = [26, -20], dy = [0, -52];
  const P = (i, j, k) => [o[0] + i * dx[0] + j * dz[0], o[1] + j * dz[1] + k * dy[1]];
  let lines = "", balls = [];
  for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) for (let k = 0; k < 3; k++) {
    const [x, y] = P(i, j, k);
    for (const [a, b, c] of [[1, 0, 0], [0, 1, 0], [0, 0, 1]]) if (i + a < 3 && j + b < 3 && k + c < 3) { const [x2, y2] = P(i + a, j + b, k + c); lines += `<line x1="${x}" y1="${y}" x2="${x2}" y2="${y2}"/>`; }
    balls.push([j, k, i, x, y, (i + j + k) % 2 === 0]);
  }
  balls.sort((p, q) => q[0] - p[0] || p[1] - q[1] || p[2] - q[2]);
  return `<svg viewBox="0 0 320 220"><g class="zm-pulse"><g stroke="#bdb7a6" stroke-width="2">${lines}</g>${balls.map(([, , , x, y, cl]) => cl ? ball(x, y, 15, "#69db7c", "") : ball(x, y, 9, "#9775fa", "")).join("")}</g>
  ${ball(270, 60, 9, "#9775fa", "")}<text x="284" y="65" class="zm-lb" text-anchor="start">Na⁺</text>
  ${ball(270, 92, 13, "#69db7c", "")}<text x="288" y="97" class="zm-lb" text-anchor="start">Cl⁻</text>
  ${T(160, 214, "ионы чередуются, как клетки шахматной доски", "zm-note")}</svg>`;
};

/* ---------- Химия: атомы → клетка ---------- */
A.atoms = () => `<svg viewBox="0 0 320 220">
  <g class="zm-jit">${ball(40, 96, 17, "#f8f9fa", "<tspan fill='#495057'>H</tspan>")}</g>
  <g class="zm-jit d2">${ball(108, 96, 29, "#343a40", "C")}</g>
  <g class="zm-jit d3">${ball(186, 96, 27, "#4c6ef5", "N")}</g>
  <g class="zm-jit">${ball(266, 96, 26, "#f03e3e", "O")}</g>
  ${T(40, 152, "водород")}${T(108, 152, "углерод")}${T(186, 152, "азот")}${T(266, 152, "кислород")}
  ${T(160, 198, "из таких «кирпичиков» построено всё живое", "zm-note")}
</svg>`;
A.glucose = () => {
  const cx = 150, cy = 92, R = 46, ring = [];
  for (let i = 0; i < 6; i++) { const a = -Math.PI / 2 + Math.PI / 6 + i * Math.PI / 3; ring.push([cx + R * Math.cos(a), cy + R * Math.sin(a)]); }
  const bond = (a, b) => `<line x1="${a[0].toFixed(1)}" y1="${a[1].toFixed(1)}" x2="${b[0].toFixed(1)}" y2="${b[1].toFixed(1)}"/>`;
  let bonds = "", atoms = "";
  ring.forEach((p, i) => { bonds += bond(p, ring[(i + 1) % 6]); });
  // наружу от атомов кольца: группы OH (у 4 атомов углерода) и CH2OH (у одного)
  ring.forEach((p, i) => {
    if (i === 0) return; // кислород кольца
    const v = [p[0] - cx, p[1] - cy], L = Math.hypot(...v), u = [v[0] / L, v[1] / L];
    const o = [p[0] + u[0] * 36, p[1] + u[1] * 36];
    bonds += bond(p, o);
    const oxy = i === 5 ? [o[0] - 34, o[1] + 4] : o;
    if (i === 5) {
      bonds += bond(o, oxy);
      atoms += ball(o[0].toFixed(1), o[1].toFixed(1), 11, "#343a40", "C");
    }
    const h = i === 5 ? [oxy[0] - 21, oxy[1] + 6] : [oxy[0] + u[0] * 22, oxy[1] + u[1] * 22];
    bonds += bond(oxy, h);
    atoms += ball(oxy[0].toFixed(1), oxy[1].toFixed(1), 10, "#f03e3e", "O") + ball(h[0].toFixed(1), h[1].toFixed(1), 6.5, "#f8f9fa", "");
  });
  ring.forEach((p, i) => { atoms += ball(p[0].toFixed(1), p[1].toFixed(1), 13, i === 0 ? "#f03e3e" : "#343a40", i === 0 ? "O" : "C"); });
  return `<svg viewBox="0 0 320 220"><g class="zm-pulse"><g stroke="#868e96" stroke-width="4">${bonds}</g>${atoms}</g>
    ${T(160, 214, "глюкоза C₆H₁₂O₆ — 24 атома (не все H показаны)", "zm-note")}</svg>`;
};
A.membrane = () => {
  let s = "";
  for (let x = 14; x <= 306; x += 16) {
    if (x > 132 && x < 190) continue; // место для белка-канала
    s += `<path d="M${x - 3} 72 q-3 14 0 28 M${x + 3} 72 q3 14 0 28" stroke="#e8590c" stroke-width="2" fill="none"/><circle cx="${x}" cy="64" r="8" fill="#ffa94d" stroke="#e8590c" stroke-width="1.5"/>`;
    s += `<path d="M${x - 3} 148 q-3 -14 0 -28 M${x + 3} 148 q3 -14 0 -28" stroke="#e8590c" stroke-width="2" fill="none"/><circle cx="${x}" cy="156" r="8" fill="#ffa94d" stroke="#e8590c" stroke-width="1.5"/>`;
  }
  return `<svg viewBox="0 0 320 220">
    <rect x="0" y="0" width="320" height="52" fill="#e7f5ff"/><rect x="0" y="168" width="320" height="52" fill="#fff4e6"/>
    ${s}
    <rect x="140" y="50" width="16" height="120" rx="8" fill="#74c0fc" stroke="#1c7ed6" stroke-width="2"/><rect x="166" y="50" width="16" height="120" rx="8" fill="#74c0fc" stroke="#1c7ed6" stroke-width="2"/>
    <circle cx="161" cy="20" r="6" fill="#37b24d"><animate attributeName="cy" values="16;16;200;200" keyTimes="0;.2;.8;1" dur="3.5s" repeatCount="indefinite"/></circle>
    ${T(58, 32, "снаружи клетки", "zm-note")}${T(58, 196, "внутри клетки", "zm-note")}
    <text x="196" y="32" class="zm-lb" text-anchor="start">белок-канал</text>
    <text x="314" y="200" class="zm-lb" text-anchor="end">двойной слой липидов</text>
  </svg>`;
};

/* ---------- Биология: молекула → организм ---------- */
A.dna = () => {
  const per = 120, amp = 44, cy = 98;
  const strand = sgn => { let d = ""; for (let x = -per; x <= 320 + per; x += 4) d += (d ? "L" : "M") + x + " " + (cy + sgn * amp * Math.sin(2 * Math.PI * x / per)).toFixed(1); return d; };
  const cols = [["#ff922b", "#4dabf7"], ["#51cf66", "#f06595"]];
  let rungs = "";
  for (let x = -per + 7; x <= 320 + per; x += 15) {
    const y1 = cy + amp * Math.sin(2 * Math.PI * x / per), y2 = cy - amp * Math.sin(2 * Math.PI * x / per), m = (y1 + y2) / 2, c = cols[Math.round(x / 15) % 2 ? 0 : 1];
    rungs += `<line x1="${x}" y1="${y1.toFixed(1)}" x2="${x}" y2="${m.toFixed(1)}" stroke="${c[0]}"/><line x1="${x}" y1="${m.toFixed(1)}" x2="${x}" y2="${y2.toFixed(1)}" stroke="${c[1]}"/>`;
  }
  return `<svg viewBox="0 0 320 220"><defs><clipPath id="zmDnaClip"><rect x="0" y="0" width="320" height="170"/></clipPath></defs>
    <g clip-path="url(#zmDnaClip)"><g><animateTransform attributeName="transform" type="translate" from="0 0" to="${-per} 0" dur="5s" repeatCount="indefinite"/>
      <g stroke-width="5" stroke-linecap="round">${rungs}</g>
      <path d="${strand(1)}" fill="none" stroke="#5f3dc4" stroke-width="6"/><path d="${strand(-1)}" fill="none" stroke="#1971c2" stroke-width="6"/>
    </g></g>
    ${T(160, 192, "двойная спираль ДНК: пары А–Т и Г–Ц")}</svg>`;
};
A.mito = () => {
  const cx = 160, cy = 100, rx = 116, ry = 48;
  let cr = "";
  for (let x = 72, k = 0; x <= 248; x += 29, k++) {
    const t = Math.sqrt(Math.max(0, 1 - ((x - cx) / rx) ** 2)) * ry, top = k % 2 === 0;
    const y0 = top ? cy - t + 2 : cy + t - 2, len = t * 1.25 * (top ? 1 : -1);
    cr += `<path d="M${x} ${y0.toFixed(1)} v${len.toFixed(1)}" stroke="#f03e3e" stroke-width="11" stroke-linecap="round"/><path d="M${x} ${y0.toFixed(1)} v${(len * 0.92).toFixed(1)}" stroke="#ffc9c9" stroke-width="4" stroke-linecap="round"/>`;
  }
  return `<svg viewBox="0 0 320 220"><g class="zm-pulse">
    <ellipse cx="${cx}" cy="${cy}" rx="134" ry="64" fill="#ffc9c9" stroke="#e03131" stroke-width="4"/>
    <ellipse cx="${cx}" cy="${cy}" rx="${rx + 4}" ry="${ry + 4}" fill="#fff0f0" stroke="#f03e3e" stroke-width="3"/>
    ${cr}
    ${[[96, 112], [205, 86], [150, 120], [236, 112]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3" fill="#862e9c"/>`).join("")}</g>
    ${T(160, 196, "митохондрия — «электростанция» клетки")}</svg>`;
};
A.cell = () => `<svg viewBox="0 0 320 228"><g class="zm-pulse">
  <ellipse cx="160" cy="100" rx="146" ry="84" fill="#fff4e6" stroke="#f08c00" stroke-width="4"/>
  <path d="M196 54 q16 -10 32 0 t32 0 M196 68 q16 -10 32 0 t32 0 M202 82 q16 -10 32 0 t26 0" fill="none" stroke="#1098ad" stroke-width="3.5" stroke-linecap="round"/>
  <g transform="translate(232,130)"><path d="M-24 -8 q24 -10 48 0 M-20 0 q20 -8 40 0 M-16 8 q16 -7 32 0" fill="none" stroke="#d6336c" stroke-width="4" stroke-linecap="round"/></g>
  <circle cx="126" cy="98" r="38" fill="#e5dbff" stroke="#7048e8" stroke-width="3"/><circle cx="134" cy="92" r="11" fill="#9775fa"/>
  ${[[64, 70, 20], [80, 140, -25], [186, 150, 10], [262, 92, 70]].map(([x, y, r]) => `<g transform="translate(${x},${y}) rotate(${r})"><ellipse rx="17" ry="8" fill="#ffc9c9" stroke="#e03131" stroke-width="1.5"/><path d="M-11 0 q2.5 -5 5 0 t5 0 t5 0 t5 0" fill="none" stroke="#e03131" stroke-width="1"/></g>`).join("")}
  ${Array.from({ length: 16 }, (_, i) => `<circle cx="${70 + (i * 53) % 200}" cy="${42 + (i * 37) % 120}" r="2.5" fill="#495057"/>`).join("")}</g>
  ${T(160, 204, "клетка: ядро, митохондрии,")}${T(160, 220, "мембрана и цитоплазма")}</svg>`;
A.heart = () => `<svg viewBox="0 0 320 220">
  <path d="M120 98 L117 18" stroke="#364fc7" stroke-width="17" stroke-linecap="round"/>
  <g class="zm-beat">
    <path d="M160 64 C 214 58, 250 92, 242 136 C 234 176, 190 202, 146 212 C 122 196, 86 166, 82 128 C 77 92, 108 66, 160 64 Z" fill="#e03131" stroke="#a51111" stroke-width="3"/>
    <path d="M172 72 C 158 112, 166 156, 150 206" fill="none" stroke="#ffd8a8" stroke-width="3.5" stroke-linecap="round" opacity=".9"/>
    <path d="M210 86 C 200 126, 186 166, 166 204" fill="none" stroke="#ffd8a8" stroke-width="2.5" stroke-linecap="round" opacity=".8"/>
    <ellipse cx="122" cy="118" rx="20" ry="34" fill="#fff" opacity=".13" transform="rotate(20 122 118)"/>
  </g>
  <path d="M164 76 C 158 44, 132 38, 106 36" stroke="#4263eb" stroke-width="18" fill="none" stroke-linecap="round"/>
  <path d="M182 78 C 180 32, 202 14, 226 22 C 246 30, 250 52, 244 76" stroke="#c92a2a" stroke-width="20" fill="none" stroke-linecap="round"/>
  <path d="M196 22 L194 4 M212 18 L214 2 M228 24 L236 8" stroke="#c92a2a" stroke-width="7" stroke-linecap="round"/>
  <text x="290" y="34" class="zm-lb" text-anchor="end">аорта</text>
  <text x="40" y="30" class="zm-lb" text-anchor="start">вена</text>
</svg>`;

const zoomLabels = {
  "кварк u": "up quark",
  "кварк d": "down quark",
  "электрон": "electron",
  "размер не удаётся измерить — «точки»": "No internal structure has been resolved",
  "протон p⁺ (заряд +1)": "proton p⁺ (+1e)",
  "нейтрон n⁰ (заряд 0)": "neutron n⁰ (0)",
  "протон": "proton",
  "нейтрон": "neutron",
  "ядро атома натрия: 11 протонов + 12 нейтронов": "Sodium-23 · 11 protons + 12 neutrons",
  "атом натрия": "sodium atom",
  "11 электронов:": "11 electrons",
  "ядро нарисовано в тысячи раз крупнее": "Nucleus greatly enlarged for clarity",
  "ионы чередуются, как клетки шахматной доски": "Positive and negative ions alternate",
  "водород": "hydrogen",
  "углерод": "carbon",
  "азот": "nitrogen",
  "кислород": "oxygen",
  "из таких «кирпичиков» построено всё живое": "Living things contain these elements",
  "глюкоза C₆H₁₂O₆ — 24 атома (не все H показаны)": "Glucose C₆H₁₂O₆ · 24 atoms (some H omitted)",
  "снаружи клетки": "outside the cell",
  "внутри клетки": "inside the cell",
  "белок-канал": "channel protein",
  "двойной слой липидов": "lipid bilayer",
  "двойная спираль ДНК: пары А–Т и Г–Ц": "DNA double helix · A–T and G–C pairs",
  "митохондрия — «электростанция» клетки": "Mitochondrion · produces ATP",
  "клетка: ядро, митохондрии,": "Cell · nucleus, mitochondria,",
  "мембрана и цитоплазма": "membrane and cytoplasm",
  "аорта": "aorta",
  "вена": "vein"
};
const ratioText = r => r.toLocaleString(SP.i18n.locale, { maximumSignificantDigits: 3 });

SP.W.zoom = function (o) {
  const en = SP.courseText.english;
  const word = s => en ? SP.i18n.translate(s) : s;
  const S = o.steps.map(([t, size, m, d, pic]) => ({ t:word(t), size:word(size), m, d:word(d), pic }));
  const box = SP.wbox(o.title ? word(o.title) : (en ? "Explore the size scale" : "От малого к большому · листай ступени"));
  box.setAttribute("translate","no");
  const lo = Math.log10(S[0].m), hi = Math.log10(S[S.length - 1].m);
  const pos = m => hi > lo ? (Math.log10(m) - lo) / (hi - lo) * 100 : 50;
  let cur = -1;
  const chips = S.map((s, k) => el("button", { class: "zm-chip", onclick: () => go(k) }, el("b", { text: k + 1 }), el("span", { html: SP.md(s.t) })));
  const stage = el("div", { class: "zm-stage" });
  const text = el("div", { class: "zm-text", "aria-live":"polite", "aria-atomic":"true" });
  const mark = el("span", { class: "zm-mark" });
  const ruler = el("div", { class: "zm-ruler", title: en ? "Logarithmic scale. Equal intervals represent equal size ratios." : "Логарифмическая шкала. Равные отрезки соответствуют одинаковому отношению размеров." },
    S.map((s, k) => el("i", { style: { left: pos(s.m) + "%" }, title: stripHtml(SP.md(s.t)) + " — " + stripHtml(SP.md(s.size)), onclick: () => go(k) })), mark);
  const prev = el("button", { class: "wbtn", text: en ? "◀ Previous" : "◀ Назад", onclick: () => go(cur - 1) });
  const next = el("button", { class: "wbtn on", text: en ? "Next ▶" : "Далее ▶", onclick: () => go(cur + 1) });
  const go = k => {
    if (k < 0 || k >= S.length || k === cur) return;
    const up = k > cur; cur = k;
    const s = S[k], ps = S[k - 1];
    chips.forEach((c, j) => { c.setAttribute("aria-pressed", String(j === k)); c.classList.toggle("on", j === k); c.classList.toggle("past", j < k); });
    let fig;
    if (s.pic.startsWith("svg:")) {
      fig = el("div", { class: "zm-art", html: A[s.pic.slice(4)]() });
      if(en) for(const node of fig.querySelectorAll("text")) {
        const label = zoomLabels[node.textContent];
        if(label) node.textContent = label;
      }
    }
    else {
      const cap = stripHtml(SP.md(s.t)), credit = SP.credit(s.pic);
      fig = el("div", { class: "zm-photo" }, el("img", { src: s.pic, alt: cap, role:"button", tabindex:0, "aria-label":(en?"Enlarge image · ":"Увеличить изображение · ")+cap,
        onkeydown:e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();e.currentTarget.click();}}, onclick: () => SP.lightbox(s.pic, cap) }), credit ? el("div", { class: "zm-credit", text: credit }) : null);
    }
    fig.classList.add(up ? "zm-from-small" : "zm-from-big");
    stage.replaceChildren(fig);
    const r = ps ? s.m / ps.m : 0;
    const step = en ? `Step ${k + 1} of ${S.length}` : `Ступень ${k + 1} из ${S.length}`;
    const compare = en ? "Size ratio to the previous step" : "К предыдущему размеру";
    text.innerHTML = `<div class="zm-step">${step}</div><h4>${SP.md(s.t)}</h4><div class="zm-size">${SP.md(s.size)}</div><p>${SP.md(s.d)}</p>` +
      (r >= 1.05 && ps.pic !== "svg:quarks" ? `<div class="zm-x">${compare} ≈ ${ratioText(r)} ∶ 1</div>` : "");
    prev.disabled = k === 0; next.disabled = k === S.length - 1;
    mark.style.left = pos(s.m) + "%";
    if (SP.gloss) SP.gloss.link(text);
  };
  box.append(el("div", { class: "zm-strip" }, chips), el("div", { class: "zm-body" }, stage, text),
    ruler, el("div", { class: "zm-ruler-l" }, el("span", { text: stripHtml(SP.md(S[0].size)).replace(/\s*\(.*$/, "") }), el("span", { text: en ? "Size scale" : "Шкала размеров" }), el("span", { text: stripHtml(SP.md(S[S.length - 1].size)).replace(/\s*\(.*$/, "") })),
    el("div", { class: "wctrl" }, prev, next));
  go(0);
  return box;
};
})();
