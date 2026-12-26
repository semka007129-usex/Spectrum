/* ==========================================================================
   Виджеты: физика, химия, биология, география, информатика
   ========================================================================== */
"use strict";

/** Солнечная система: планеты вращаются, видны траектории. Клик — пауза. */
SP.W.orbit = function (o) {
  const box = SP.wbox(o.title || "Солнечная система · клик — пауза");
  const [cv, c] = SP.canvas(760, 440);
  const P = [
    ["Меркурий", 46, 2.6, "#b0a99f", 0.24], ["Венера", 66, 4, "#e9c46a", 0.62], ["Земля", 90, 4.4, "#4c8fd5", 1], ["Марс", 114, 3.4, "#e76f51", 1.88],
    ["Юпитер", 152, 9, "#d4a373", 11.86], ["Сатурн", 186, 7.6, "#e9d8a6", 29.4], ["Уран", 212, 5.6, "#8ecae6", 84], ["Нептун", 234, 5.4, "#4361ee", 165],
  ];
  const stars = Array.from({ length: 90 }, () => [Math.random() * 760, Math.random() * 440, Math.random() * 1.3]);
  const trail = P.map(() => []);
  let showNames = true;
  const info = el("div", { class: "winfo", html: "Чем дальше планета от Солнца, тем длиннее её путь и медленнее движение. Земля делает один оборот за <b>1 год</b>." });
  SP.loop(box, (t) => {
    c.fillStyle = "#11131c"; c.fillRect(0, 0, c.W, c.H);
    for (const [x, y, r] of stars) { c.fillStyle = "rgba(255,255,255,.55)"; c.fillRect(x, y, r, r); }
    const cx = c.W / 2, cy = c.H / 2, k = 0.82;
    P.forEach(([n, r, s, col, per], i) => {
      c.strokeStyle = "rgba(255,255,255,.12)"; c.lineWidth = 1; c.beginPath(); c.ellipse(cx, cy, r * 1.45, r * k, 0, 0, 7); c.stroke();
      const a = t * 1.2 / Math.sqrt(per) + i * 1.7;
      const x = cx + r * 1.45 * Math.cos(a), y = cy + r * k * Math.sin(a);
      const tr = trail[i]; tr.push([x, y]); if (tr.length > 46) tr.shift();
      for (let j = 1; j < tr.length; j++) { c.strokeStyle = col; c.globalAlpha = j / tr.length * 0.7; c.lineWidth = 2; c.beginPath(); c.moveTo(tr[j - 1][0], tr[j - 1][1]); c.lineTo(tr[j][0], tr[j][1]); c.stroke(); }
      c.globalAlpha = 1;
      c.fillStyle = col; c.beginPath(); c.arc(x, y, s, 0, 7); c.fill();
      if (n === "Сатурн") { c.strokeStyle = "#e9d8a6"; c.lineWidth = 1.5; c.beginPath(); c.ellipse(x, y, s * 2, s * 0.6, -0.4, 0, 7); c.stroke(); }
      if (showNames) { c.fillStyle = "rgba(255,255,255,.8)"; c.font = "600 11px Manrope"; c.fillText(n, x + s + 4, y - s); }
    });
    const g = c.createRadialGradient(cx, cy, 2, cx, cy, 30);
    g.addColorStop(0, "#fff7d6"); g.addColorStop(0.4, "#ffd166"); g.addColorStop(1, "rgba(255,170,0,0)");
    c.fillStyle = g; c.beginPath(); c.arc(cx, cy, 30, 0, 7); c.fill();
  }, { clickPause: true });
  box.append(cv, info, el("div", { class: "wctrl" }, el("button", { class: "wbtn on", text: "Названия", onclick: e => { showNames = !showNames; e.target.classList.toggle("on"); } })));
  cv.style.borderRadius = "12px";
  return box;
};

/** Атом (модель Бора): электроны на оболочках. o: {elements:["H","He","Li","C","O","Na"]} */
SP.ELEM = { H: [1, "Водород", 1], He: [2, "Гелий", 4], Li: [3, "Литий", 7], Be: [4, "Бериллий", 9], B: [5, "Бор", 11], C: [6, "Углерод", 12], N: [7, "Азот", 14], O: [8, "Кислород", 16], F: [9, "Фтор", 19], Ne: [10, "Неон", 20], Na: [11, "Натрий", 23], Mg: [12, "Магний", 24], Al: [13, "Алюминий", 27], Si: [14, "Кремний", 28], P: [15, "Фосфор", 31], S: [16, "Сера", 32], Cl: [17, "Хлор", 35.5], Ar: [18, "Аргон", 40], K: [19, "Калий", 39], Ca: [20, "Кальций", 40] };
SP.W.atom = function (o) {
  const box = SP.wbox(o.title || "Строение атома · клик — пауза");
  const [cv, c] = SP.canvas(640, 340);
  const list = o.elements || ["H", "He", "Li", "C", "N", "O", "Na", "Cl"];
  let cur = list[0];
  const info = el("div", { class: "winfo" });
  const shells = z => { const r = []; const cap = [2, 8, 8, 2]; let left = z; for (const k of cap) { if (left <= 0) break; r.push(Math.min(k, left)); left -= k; } return r; };
  const upd = () => {
    const [z, n, m] = SP.ELEM[cur];
    const sh = shells(z).join(", ");
    const neutrons = Math.round(m) - z;
    const en = SP.i18n.language === "en";
    const ending = en ? (z === 1 ? "" : "s") : (z === 1 ? "" : z < 5 ? "а" : "ов");
    const proton = en ? "proton" : "протон", electron = en ? "electron" : "электрон";
    const atomicNumber = en ? "atomic number" : "порядковый номер";
    const details = en ? `neutrons ≈ ${neutrons}. Electrons per shell: ${sh}.` :
      `нейтронов ≈ ${neutrons}. Электроны по слоям: ${sh}.`;
    info.replaceChildren(
      el("b", { text: `${SP.i18n.translate(n)} (${cur})` }), ` · ${atomicNumber} ${z} → `,
      el("span", { class: "c-red", text: `${z} ${proton}${ending} (+)` }), ", ",
      el("span", { class: "c-blue", text: `${z} ${electron}${ending} (−)` }), `, ${details}`);
  };
  SP.loop(box, (t) => {
    const [z, , m] = SP.ELEM[cur];
    const sh = shells(z);
    const cx = 200, cy = 170;
    c.clearRect(0, 0, c.W, c.H);
    // ядро
    const nuc = z + Math.round(m) - z;
    const np = Math.min(nuc, 40);
    for (let i = 0; i < np; i++) { const a = i * 2.4, rr = 3.2 * Math.sqrt(i); c.fillStyle = i % 2 ? "#e03131" : "#adb5bd"; c.beginPath(); c.arc(cx + rr * Math.cos(a), cy + rr * Math.sin(a), 5, 0, 7); c.fill(); c.strokeStyle = "rgba(0,0,0,.2)"; c.stroke(); }
    sh.forEach((ne, si) => {
      const R = 46 + si * 36;
      c.strokeStyle = "#d6d1c4"; c.lineWidth = 1.5; c.beginPath(); c.arc(cx, cy, R, 0, 7); c.stroke();
      for (let e = 0; e < ne; e++) {
        const a = t * (1.4 - si * 0.3) + e / ne * 2 * Math.PI;
        c.fillStyle = "#1c7ed6"; c.beginPath(); c.arc(cx + R * Math.cos(a), cy + R * Math.sin(a), 6, 0, 7); c.fill();
        c.fillStyle = "#fff"; c.font = "800 9px Manrope"; c.textAlign = "center"; c.fillText("−", cx + R * Math.cos(a), cy + R * Math.sin(a) + 3);
      }
    });
    c.textAlign = "left";
    c.fillStyle = "#1e2230"; c.font = "800 64px Lora"; c.fillText(cur, 420, 150);
    c.font = "700 18px Manrope"; c.fillText(SP.ELEM[cur][1], 420, 185);
    c.fillStyle = "#9a9586"; c.font = "14px Manrope"; c.fillText("Z = " + z + " · Ar ≈ " + m, 420, 210);
    c.fillStyle = "#e03131"; c.fillText("● протоны", 420, 250); c.fillStyle = "#868e96"; c.fillText("● нейтроны", 420, 272); c.fillStyle = "#1c7ed6"; c.fillText("● электроны", 420, 294);
  }, { clickPause: true });
  const btns = el("div", { class: "wctrl" }, list.map(k => el("button", { class: "wbtn" + (k === cur ? " on" : ""), text: k, onclick: e => { cur = k; $$(".wbtn", btns).forEach(b => b.classList.remove("on")); e.target.classList.add("on"); upd(); } })));
  box.append(cv, info, btns);
  upd();
  return box;
};

/** Клетка: животная или растительная, органоиды живые; клик по органоиду — описание. */
SP.W.cell = function (o) {
  const plant = o.type === "plant";
  const box = SP.wbox(o.title || (plant ? "Растительная клетка · нажимай на части" : "Животная клетка · нажимай на части"));
  const info = el("div", { class: "winfo", html: "Нажми на любую часть клетки." });
  const D = {
    membrane: ["Клеточная мембрана", "тонкая оболочка: пропускает внутрь нужные вещества и выпускает ненужные."],
    wall: ["Клеточная стенка", "прочный каркас из целлюлозы — есть только у растений, грибов и бактерий."],
    cyto: ["Цитоплазма", "полужидкое содержимое клетки, в котором плавают органоиды и идут реакции."],
    nucleus: ["Ядро", "«командный центр»: хранит ДНК — инструкцию, как строить и как работать клетке."],
    nucleolus: ["Ядрышко", "внутри ядра: здесь собираются рибосомы."],
    mito: ["Митохондрия", "«электростанция» клетки: расщепляет глюкозу и запасает энергию (АТФ)."],
    ribo: ["Рибосомы", "крошечные «фабрики», которые собирают белки."],
    er: ["Эндоплазматическая сеть", "система каналов: транспорт веществ и синтез белков и жиров."],
    golgi: ["Аппарат Гольджи", "«почта» клетки: упаковывает и рассылает вещества."],
    vac: ["Вакуоль", "пузырь с клеточным соком; у растений огромная и держит форму клетки."],
    chloro: ["Хлоропласт", "зелёный органоид растений: здесь идёт фотосинтез — из света, воды и CO₂ получается сахар."],
    lyso: ["Лизосома", "«пищеварительный пузырёк»: расщепляет отработанные части и пищу."],
  };
  const svg = plant ? `
  <svg class="fig" viewBox="0 0 640 360">
    <rect data-k="wall" x="40" y="20" width="560" height="320" rx="30" fill="#d3f9d8" stroke="#2b8a3e" stroke-width="10"/>
    <rect data-k="membrane" x="54" y="34" width="532" height="292" rx="22" fill="#f4fce3" stroke="#69db7c" stroke-width="3"/>
    <rect data-k="vac" x="250" y="80" width="250" height="190" rx="70" fill="#d0ebff" stroke="#74c0fc" stroke-width="3"><animate attributeName="rx" values="70;80;70" dur="5s" repeatCount="indefinite"/></rect>
    <g data-k="nucleus"><circle cx="150" cy="120" r="48" fill="#e5dbff" stroke="#7048e8" stroke-width="3"/><circle data-k="nucleolus" cx="160" cy="112" r="14" fill="#9775fa"/></g>
    ${[[110, 250, 0], [200, 290, 30], [540, 120, -20], [540, 270, 15], [300, 300, 0]].map(([x, y, r], i) => `<g data-k="chloro" transform="translate(${x},${y}) rotate(${r})"><ellipse rx="30" ry="15" fill="#51cf66" stroke="#2b8a3e" stroke-width="2"/><path d="M-18 -4h36M-18 4h36" stroke="#2b8a3e" stroke-width="2"/><animateTransform attributeName="transform" type="translate" additive="sum" values="0 0;4 -3;0 0" dur="${3 + i}s" repeatCount="indefinite"/></g>`).join("")}
    <g data-k="mito" transform="translate(110,190)"><ellipse rx="26" ry="12" fill="#ffc9c9" stroke="#e03131" stroke-width="2"/><path d="M-18 0 q4 -8 8 0 t8 0 t8 0 t8 0" fill="none" stroke="#e03131" stroke-width="1.5"/><animateTransform attributeName="transform" type="rotate" additive="sum" values="0;8;0" dur="4s" repeatCount="indefinite"/></g>
    ${Array.from({ length: 14 }, (_, i) => `<circle data-k="ribo" cx="${80 + (i * 37) % 160}" cy="${60 + (i * 53) % 260}" r="3.5" fill="#495057"/>`).join("")}
  </svg>` : `
  <svg class="fig" viewBox="0 0 640 360">
    <ellipse data-k="membrane" cx="320" cy="180" rx="290" ry="160" fill="#fff4e6" stroke="#f08c00" stroke-width="5"><animate attributeName="ry" values="160;154;160" dur="4s" repeatCount="indefinite"/></ellipse>
    <ellipse data-k="cyto" cx="320" cy="180" rx="270" ry="140" fill="#fff9f0" stroke="none"/>
    <g data-k="er"><path d="M360 110 q30 -20 60 0 t60 0 M360 135 q30 -20 60 0 t60 0 M370 160 q30 -20 60 0 t50 0" fill="none" stroke="#1098ad" stroke-width="5" stroke-linecap="round"/></g>
    <g data-k="golgi" transform="translate(440,240)"><path d="M-40 -14 q40 -16 80 0 M-34 0 q34 -14 68 0 M-28 14 q28 -12 56 0" fill="none" stroke="#d6336c" stroke-width="6" stroke-linecap="round"/><circle cx="52" cy="-10" r="5" fill="#d6336c"><animate attributeName="cx" values="52;80;52" dur="3s" repeatCount="indefinite"/></circle></g>
    <g data-k="nucleus"><circle cx="270" cy="170" r="62" fill="#e5dbff" stroke="#7048e8" stroke-width="3"/><circle data-k="nucleolus" cx="282" cy="160" r="18" fill="#9775fa"/><path d="M230 170 q10 -12 20 0 t20 0 M245 195 q10 -12 20 0 t20 0" fill="none" stroke="#7048e8" stroke-width="1.5"/></g>
    ${[[130, 120, 20], [160, 260, -30], [520, 180, 80], [360, 280, 10]].map(([x, y, r], i) => `<g data-k="mito" transform="translate(${x},${y}) rotate(${r})"><ellipse rx="34" ry="15" fill="#ffc9c9" stroke="#e03131" stroke-width="2"/><path d="M-24 0 q4 -9 8 0 t8 0 t8 0 t8 0 t8 0 t8 0" fill="none" stroke="#e03131" stroke-width="1.5"/><animateTransform attributeName="transform" type="translate" additive="sum" values="0 0;6 4;0 0" dur="${3.5 + i}s" repeatCount="indefinite"/></g>`).join("")}
    ${[[210, 290], [470, 110], [110, 190]].map(([x, y], i) => `<circle data-k="lyso" cx="${x}" cy="${y}" r="13" fill="#ffe066" stroke="#f08c00" stroke-width="2"><animate attributeName="r" values="13;15;13" dur="${2 + i}s" repeatCount="indefinite"/></circle>`).join("")}
    <circle data-k="vac" cx="190" cy="80" r="16" fill="#d0ebff" stroke="#74c0fc" stroke-width="2"/>
    ${Array.from({ length: 22 }, (_, i) => `<circle data-k="ribo" cx="${110 + (i * 61) % 420}" cy="${70 + (i * 47) % 220}" r="3.5" fill="#495057"/>`).join("")}
  </svg>`;
  const stage = el("div", { html: svg, style: { cursor: "pointer" } });
  stage.addEventListener("click", e => {
    const g = e.target.closest("[data-k]"); if (!g) return;
    const k = e.target.dataset.k || g.dataset.k;
    const [n, d] = D[k];
    info.innerHTML = `<b>${n}</b> — ${d}`;
    $$("[data-k]", stage).forEach(x => x.style.filter = ""); g.style.filter = "drop-shadow(0 0 6px rgba(76,95,213,.9))";
  });
  box.append(stage, info);
  return box;
};

/** ДНК: вращающаяся двойная спираль. */
SP.W.dna = function (o) {
  const box = SP.wbox(o.title || "Двойная спираль ДНК · клик — пауза");
  const [cv, c] = SP.canvas(640, 260);
  const pairs = ["A-T", "G-C", "T-A", "C-G"]; const col = { A: "#e03131", T: "#f08c00", G: "#2f9e44", C: "#1c7ed6" };
  SP.loop(box, (t) => {
    c.clearRect(0, 0, c.W, c.H);
    const N = 26;
    for (let i = 0; i < N; i++) {
      const x = 30 + i * 22.5, a = t * 1.5 + i * 0.5, y1 = 130 + 80 * Math.sin(a), y2 = 130 - 80 * Math.sin(a), z = Math.cos(a);
      const [b1, b2] = pairs[i % 4].split("-");
      const ym = (y1 + y2) / 2;
      c.lineWidth = 5; c.strokeStyle = col[b1]; c.beginPath(); c.moveTo(x, y1); c.lineTo(x, ym); c.stroke();
      c.strokeStyle = col[b2]; c.beginPath(); c.moveTo(x, ym); c.lineTo(x, y2); c.stroke();
      c.fillStyle = z > 0 ? "#495057" : "#adb5bd"; c.beginPath(); c.arc(x, y1, 6, 0, 7); c.fill();
      c.fillStyle = z > 0 ? "#adb5bd" : "#495057"; c.beginPath(); c.arc(x, y2, 6, 0, 7); c.fill();
    }
    c.font = "700 13px Manrope";
    [["A — аденин", "#e03131"], ["T — тимин", "#f08c00"], ["G — гуанин", "#2f9e44"], ["C — цитозин", "#1c7ed6"]].forEach(([s, cc], i) => { c.fillStyle = cc; c.fillText(s, 30 + i * 150, 252); });
  }, { clickPause: true });
  box.append(cv, el("div", { class: "whint", text: "Азотистые основания всегда стоят парами: A — T и G — C (принцип комплементарности)." }));
  return box;
};

/** Фотосинтез: свет + вода + CO₂ → глюкоза + кислород. */
SP.W.photosynthesis = function (o) {
  const box = SP.wbox(o.title || "Фотосинтез · клик — пауза");
  const stage = el("div", { html: `
  <svg class="fig" viewBox="0 0 640 300">
    <circle cx="70" cy="60" r="34" fill="#ffd43b"><animate attributeName="r" values="34;38;34" dur="3s" repeatCount="indefinite"/></circle>
    ${[0, 1, 2, 3, 4].map(i => `<line x1="110" y1="${60 + i * 12}" x2="250" y2="${110 + i * 14}" stroke="#fab005" stroke-width="3" class="flowline"/>`).join("")}
    <path d="M250 150 C300 60 460 60 520 150 C460 240 300 240 250 150 Z" fill="#69db7c" stroke="#2b8a3e" stroke-width="3"/>
    <path d="M250 150 H520 M320 150 l30 -35 M380 150 l30 -35 M320 150 l30 35 M380 150 l30 35" stroke="#2b8a3e" stroke-width="2" fill="none"/>
    <path d="M385 300 V200" stroke="#2b8a3e" stroke-width="6"/>
    ${[0, 1, 2].map(i => `<text x="0" y="0" font-family="Manrope" font-weight="800" font-size="16" fill="#495057"><animateMotion dur="3s" begin="-${i}s" repeatCount="indefinite" path="M140 250 L280 170"/>CO₂</text>`).join("")}
    ${[0, 1, 2].map(i => `<text x="0" y="0" font-family="Manrope" font-weight="800" font-size="16" fill="#1c7ed6"><animateMotion dur="3s" begin="-${i}s" repeatCount="indefinite" path="M430 294 L430 190"/>H₂O</text>`).join("")}
    ${[0, 1, 2].map(i => `<text x="0" y="0" font-family="Manrope" font-weight="800" font-size="16" fill="#e03131"><animateMotion dur="3s" begin="-${i}s" repeatCount="indefinite" path="M480 120 L610 40"/>O₂</text>`).join("")}
    ${[0, 1].map(i => `<text x="0" y="0" font-family="Manrope" font-weight="800" font-size="14" fill="#f08c00"><animateMotion dur="4s" begin="-${i * 2}s" repeatCount="indefinite" path="M374 170 L374 285"/>${SP.courseText.english ? "sugar" : "сахар"}</text>`).join("")}
    <text x="40" y="290" font-family="Manrope" font-size="13" fill="#868e96">углекислый газ из воздуха</text>
    <text x="490" y="200" font-family="Manrope" font-size="13" fill="#868e96">кислород — в воздух</text>
  </svg>` });
  const ctl = { p: false };
  stage.addEventListener("click", () => { ctl.p = !ctl.p; const s = stage.querySelector("svg"); ctl.p ? s.pauseAnimations() : s.unpauseAnimations(); stage.classList.toggle("anim-paused", ctl.p); });
  box.append(stage, el("div", { class: "bigtext", style: { fontSize: "20px" }, html: "6CO₂ + 6H₂O <span style='color:#fab005'>—свет→</span> C₆H₁₂O₆ + 6O₂" }));
  return box;
};

/** Круговорот воды. */
SP.W.watercycle = function (o) {
  const box = SP.wbox(o.title || "Круговорот воды в природе · клик — пауза");
  const stage = el("div", { html: `
  <svg class="fig" viewBox="0 0 640 320">
    <rect width="640" height="320" fill="#e7f5ff" rx="10"/>
    <circle cx="560" cy="60" r="32" fill="#ffd43b"/>
    <path d="M0 230 L120 120 L200 190 L260 140 L340 230 Z" fill="#adb5bd"/><path d="M110 130 l10 -10 l12 12 l-8 4z" fill="#fff"/>
    <path d="M0 230 H340 L360 250 H640 V320 H0 Z" fill="#8ce99a"/>
    <path d="M340 250 Q480 240 640 250 V320 H340 Z" fill="#4dabf7"/>
    <path d="M200 230 q30 20 60 10 t80 10" fill="none" stroke="#4dabf7" stroke-width="5"/>
    <g><ellipse cx="200" cy="70" rx="60" ry="24" fill="#fff"/><ellipse cx="240" cy="60" rx="40" ry="22" fill="#fff"/><ellipse cx="170" cy="60" rx="30" ry="18" fill="#fff"/>
      <animateTransform attributeName="transform" type="translate" values="0 0;20 0;0 0" dur="8s" repeatCount="indefinite"/></g>
    ${Array.from({ length: 8 }, (_, i) => `<line x1="${160 + i * 12}" y1="95" x2="${156 + i * 12}" y2="107" stroke="#1c7ed6" stroke-width="2.5" stroke-linecap="round"><animateTransform attributeName="transform" type="translate" values="0 0;0 110" dur="1.2s" begin="${i * 0.15}s" repeatCount="indefinite"/><animate attributeName="opacity" values="1;1;0" dur="1.2s" begin="${i * 0.15}s" repeatCount="indefinite"/></line>`).join("")}
    ${Array.from({ length: 6 }, (_, i) => `<path d="M${420 + i * 30} 245 q-6 -10 0 -20 q6 -10 0 -20" fill="none" stroke="#74c0fc" stroke-width="2.5"><animateTransform attributeName="transform" type="translate" values="0 0;0 -120" dur="3s" begin="${i * 0.5}s" repeatCount="indefinite"/><animate attributeName="opacity" values="0;1;0" dur="3s" begin="${i * 0.5}s" repeatCount="indefinite"/></path>`).join("")}
    <path d="M470 110 Q360 40 270 60" fill="none" stroke="#495057" stroke-width="2" stroke-dasharray="6 6" marker-end="url(#ar)"/>
    <defs><marker id="ar" markerWidth="10" markerHeight="10" refX="6" refY="3" orient="auto"><path d="M0 0 L6 3 L0 6" fill="none" stroke="#495057" stroke-width="1.5"/></marker></defs>
    <text x="450" y="160" font-family="Manrope" font-weight="800" font-size="14" fill="#1c7ed6">1. Испарение</text>
    <text x="300" y="30" font-family="Manrope" font-weight="800" font-size="14" fill="#495057">2. Конденсация (облака)</text>
    <text x="40" y="160" font-family="Manrope" font-weight="800" font-size="14" fill="#1c7ed6" transform="translate(40,0)">3. Осадки</text>
    <text x="180" y="280" font-family="Manrope" font-weight="800" font-size="14" fill="#2b8a3e">4. Сток в реки и моря</text>
  </svg>` });
  stage.addEventListener("click", () => { const s = stage.querySelector("svg"); s.animationsPaused() ? s.unpauseAnimations() : s.pauseAnimations(); });
  box.append(stage);
  return box;
};

/** Электрическая цепь: закон Ома. */
SP.W.circuit = function (o) {
  const box = SP.wbox(o.title || "Электрическая цепь · закон Ома");
  const [cv, c] = SP.canvas(640, 280);
  let U = 6, R = 3, on = true;
  const info = el("div", { class: "bigtext" });
  const upd = () => { info.innerHTML = on ? `I = U / R = ${U} В / ${R} Ом = <span style="color:var(--accent)">${(U / R).toFixed(2)} А</span>` : "Цепь разомкнута — тока нет"; };
  let ph = 0;
  SP.loop(box, (t, dt) => {
    const I = on ? U / R : 0;
    ph += dt * I * 25;
    c.clearRect(0, 0, c.W, c.H);
    const path = [[100, 60], [540, 60], [540, 220], [100, 220]];
    c.strokeStyle = "#1e2230"; c.lineWidth = 4; c.beginPath(); c.moveTo(100, 60); path.forEach(p => c.lineTo(p[0], p[1])); c.closePath(); c.stroke();
    // электроны
    const L = 2 * (440 + 160);
    if (on) for (let d = ph % 30; d < L; d += 30) {
      let x, y, s = d;
      if (s < 440) { x = 540 - s; y = 60; } else if ((s -= 440) < 160) { x = 100; y = 60 + s; } else if ((s -= 160) < 440) { x = 100 + s; y = 220; } else { s -= 440; x = 540; y = 220 - s; }
      c.fillStyle = "#1c7ed6"; c.beginPath(); c.arc(x, y, 4, 0, 7); c.fill();
    }
    // батарея
    c.fillStyle = "#faf8f3"; c.fillRect(85, 110, 30, 60);
    c.strokeStyle = "#1e2230"; c.lineWidth = 4; c.beginPath(); c.moveTo(80, 128); c.lineTo(120, 128); c.stroke(); c.lineWidth = 8; c.beginPath(); c.moveTo(90, 150); c.lineTo(110, 150); c.stroke();
    c.fillStyle = "#1e2230"; c.font = "700 14px Manrope"; c.fillText(U + " В", 30, 145);
    // резистор
    c.fillStyle = "#fff"; c.fillRect(270, 205, 100, 30); c.strokeStyle = "#1e2230"; c.lineWidth = 3; c.strokeRect(270, 205, 100, 30);
    c.fillStyle = "#1e2230"; c.fillText(R + " Ом", 300, 260);
    // лампа
    const br = clamp(I / 4, 0, 1);
    const g = c.createRadialGradient(320, 60, 2, 320, 60, 70);
    g.addColorStop(0, `rgba(255,212,59,${br})`); g.addColorStop(1, "rgba(255,212,59,0)");
    c.fillStyle = g; c.beginPath(); c.arc(320, 60, 70, 0, 7); c.fill();
    c.fillStyle = br > 0.05 ? `rgb(255,${200 + br * 30},${60 + br * 40})` : "#fff"; c.strokeStyle = "#1e2230"; c.lineWidth = 3; c.beginPath(); c.arc(320, 60, 22, 0, 7); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(305, 45); c.lineTo(335, 75); c.moveTo(335, 45); c.lineTo(305, 75); c.stroke();
    // ключ
    c.fillStyle = "#faf8f3"; c.fillRect(440, 50, 50, 20);
    c.strokeStyle = on ? "#2f9e44" : "#e03131"; c.lineWidth = 4; c.beginPath(); c.moveTo(440, 60); c.lineTo(490, on ? 60 : 30); c.stroke();
    c.fillStyle = "#1e2230"; c.beginPath(); c.arc(440, 60, 4, 0, 7); c.arc(490, 60, 4, 0, 7); c.fill();
    c.font = "13px Manrope"; c.fillStyle = "#9a9586"; c.fillText("ключ", 450, 92); c.fillText("лампа", 300, 105); c.fillText(SP.i18n.language === "en" ? "battery" : "источник тока", 20, 190);
  });
  box.append(cv, info, el("div", { class: "wctrl" },
    SP.slider("Напряжение U", 0, 12, 1, U, v => { U = v; upd(); }, v => v + " В"),
    SP.slider("Сопротивление R", 1, 10, 1, R, v => { R = v; upd(); }, v => v + " Ом"),
    el("button", { class: "wbtn on", text: SP.i18n.language === "en" ? "Switch" : "Ключ", onclick: e => { on = !on; e.target.classList.toggle("on", on); upd(); } })));
  upd();
  return box;
};

/** Равномерное движение: машинка и график s(t). */
SP.W.motion = function (o) {
  const box = SP.wbox(o.title || "Движение: s = v · t · клик — пауза");
  const [cv, c] = SP.canvas(640, 300);
  let v = 20;
  const info = el("div", { class: "bigtext" });
  SP.loop(box, (t) => {
    const T = t % 8, s = v * T;
    c.clearRect(0, 0, c.W, c.H);
    c.strokeStyle = "#ced4da"; c.lineWidth = 2; c.beginPath(); c.moveTo(20, 80); c.lineTo(620, 80); c.stroke();
    for (let i = 0; i <= 12; i++) { c.fillStyle = "#9a9586"; c.font = "11px Manrope"; c.fillText(i * 20 + " м", 20 + i * 48, 100); }
    const x = 20 + s * 2.4;
    if (x < 640) { c.font = "34px serif"; c.save(); c.translate(x + 30, 72); c.scale(-1, 1); c.fillText("🚗", 0, 0); c.restore(); }
    // график
    const gx = 60, gy = 280, gw = 540, gh = 150;
    c.strokeStyle = "#1e2230"; c.lineWidth = 1.5; c.beginPath(); c.moveTo(gx, gy - gh - 10); c.lineTo(gx, gy); c.lineTo(gx + gw, gy); c.stroke();
    c.fillStyle = "#1e2230"; c.font = "700 12px Manrope"; c.fillText("s, м", gx - 40, gy - gh); c.fillText("t, с", gx + gw - 20, gy + 16);
    c.strokeStyle = "#4c5fd5"; c.lineWidth = 3; c.beginPath(); c.moveTo(gx, gy);
    for (let k = 0; k <= T; k += 0.05) c.lineTo(gx + k / 8 * gw, gy - Math.min(v * k, 240) / 240 * gh);
    c.stroke();
    info.innerHTML = `t = ${T.toFixed(1)} с &nbsp;·&nbsp; s = ${v} · ${T.toFixed(1)} = ${s.toFixed(0)} м`;
  }, { clickPause: true });
  box.append(cv, info, el("div", { class: "wctrl" }, SP.slider("Скорость v", 5, 30, 5, v, x => { v = x; }, x => x + " м/с")));
  return box;
};

/** Звуковая волна: частота и громкость, можно послушать. */
SP.W.wave = function (o) {
  const box = SP.wbox(o.title || "Звук — это волна");
  const [cv, c] = SP.canvas(640, 220);
  let f = 2, A = 60, ctx = null, osc = null, gain = null;
  SP.loop(box, (t) => {
    c.clearRect(0, 0, c.W, c.H);
    c.strokeStyle = "#ece8de"; c.beginPath(); c.moveTo(0, 110); c.lineTo(640, 110); c.stroke();
    c.strokeStyle = "#4c5fd5"; c.lineWidth = 3; c.beginPath();
    for (let x = 0; x <= 640; x++) { const y = 110 - A * Math.sin(x / 640 * f * 2 * Math.PI * 2 - t * 5); x ? c.lineTo(x, y) : c.moveTo(x, y); }
    c.stroke();
    c.fillStyle = "#9a9586"; c.font = "12px Manrope"; c.fillText("амплитуда → громкость, частота → высота звука", 10, 210);
  });
  const play = e => {
    if (osc) { osc.stop(); osc = null; e.target.textContent = "▶ Послушать"; return; }
    ctx = ctx || new AudioContext();
    osc = ctx.createOscillator(); gain = ctx.createGain();
    osc.frequency.value = 110 * f; gain.gain.value = A / 400;
    osc.connect(gain).connect(ctx.destination);
    const tone = osc;
    SP.audio.foreground(tone, true);
    tone.onended = () => SP.audio.foreground(tone, false);
    osc.start();
    e.target.textContent = "■ Стоп";
  };
  SP.onLeave(() => { if (osc) { osc.stop(); osc = null; } ctx?.close(); });
  box.append(cv, el("div", { class: "wctrl" },
    SP.slider("Частота", 1, 8, 1, f, v => { f = v; if (osc) osc.frequency.value = 110 * f; }, v => 110 * v + " Гц"),
    SP.slider("Амплитуда", 10, 90, 10, A, v => { A = v; if (gain) gain.gain.value = A / 400; }),
    el("button", { class: "wbtn", text: "▶ Послушать", onclick: play })));
  return box;
};

/** Агрегатные состояния: частицы при разной температуре. */
SP.W.states = function (o) {
  const box = SP.wbox(o.title || "Агрегатные состояния вещества");
  const [cv, c] = SP.canvas(640, 260);
  let T = 10;
  const N = 48;
  const ps = Array.from({ length: N }, (_, i) => ({ hx: 230 + (i % 8) * 24, hy: 120 + Math.floor(i / 8) * 22, x: 0, y: 0, vx: Math.random() - 0.5, vy: Math.random() - 0.5 }));
  ps.forEach(p => { p.x = p.hx; p.y = p.hy; });
  const info = el("div", { class: "winfo" });
  const st = () => T < 0 ? "Твёрдое (лёд)" : T < 100 ? "Жидкое (вода)" : "Газообразное (пар)";
  SP.loop(box, (t, dt) => {
    c.clearRect(0, 0, c.W, c.H);
    c.strokeStyle = "#1e2230"; c.lineWidth = 3; c.strokeRect(20, 10, 600, 240);
    const state = T < 0 ? 0 : T < 100 ? 1 : 2;
    for (const p of ps) {
      if (state === 0) { const j = 1 + (T + 40) / 20; p.x += (p.hx - p.x) * 0.2 + (Math.random() - 0.5) * j; p.y += (p.hy - p.y) * 0.2 + (Math.random() - 0.5) * j; }
      else {
        const sp = state === 1 ? 60 + T : 250 + T;
        p.x += p.vx * sp * dt; p.y += p.vy * sp * dt;
        if (state === 1) p.vy += 2 * dt;
        const top = state === 1 ? 110 : 20;
        if (p.x < 30 || p.x > 610) p.vx *= -1; if (p.y < top || p.y > 240) p.vy *= -1;
        p.x = clamp(p.x, 30, 610); p.y = clamp(p.y, top, 240);
        p.vx += (Math.random() - 0.5) * 0.1; p.vy += (Math.random() - 0.5) * 0.1;
        const m = Math.hypot(p.vx, p.vy) || 1; p.vx /= m; p.vy /= m;
      }
      c.fillStyle = state === 0 ? "#74c0fc" : state === 1 ? "#4c5fd5" : "#adb5bd";
      c.beginPath(); c.arc(p.x, p.y, 8, 0, 7); c.fill();
    }
    info.innerHTML = `<b>${st()}</b> — ${state === 0 ? "частицы стоят на местах и только колеблются: форма и объём сохраняются." : state === 1 ? "частицы перемещаются, но держатся близко: объём сохраняется, форма — нет (принимает форму сосуда)." : "частицы летают свободно и далеко друг от друга: занимают весь доступный объём."}`;
  });
  box.append(cv, info, el("div", { class: "wctrl" }, SP.slider("Температура", -40, 160, 5, T, v => { T = v; }, v => v + " °C")));
  return box;
};

/** Маятник. */
SP.W.pendulum = function (o) {
  const box = SP.wbox(o.title || "Маятник · клик — пауза");
  const [cv, c] = SP.canvas(640, 280);
  let Lm = 1;
  const info = el("div", { class: "bigtext" });
  const upd = () => { info.innerHTML = `T = 2π√(l/g) ≈ ${(2 * Math.PI * Math.sqrt(Lm / 9.8)).toFixed(2)} с при l = ${Lm} м`; };
  SP.loop(box, (t) => {
    const T = 2 * Math.PI * Math.sqrt(Lm / 9.8);
    const a = 0.5 * Math.cos(2 * Math.PI * t / T);
    const len = 80 + Lm * 70, ox = 320, oy = 20;
    const x = ox + len * Math.sin(a), y = oy + len * Math.cos(a);
    c.clearRect(0, 0, c.W, c.H);
    c.fillStyle = "#1e2230"; c.fillRect(250, 10, 140, 8);
    c.setLineDash([4, 6]); c.strokeStyle = "#ced4da"; c.beginPath(); c.moveTo(ox, oy); c.lineTo(ox, oy + len + 20); c.stroke(); c.setLineDash([]);
    c.strokeStyle = "#1e2230"; c.lineWidth = 2; c.beginPath(); c.moveTo(ox, oy); c.lineTo(x, y); c.stroke();
    c.fillStyle = "#e03131"; c.beginPath(); c.arc(x, y, 16, 0, 7); c.fill();
  }, { clickPause: true });
  box.append(cv, info, el("div", { class: "wctrl" }, SP.slider("Длина нити", 0.25, 2.5, 0.25, Lm, v => { Lm = v; upd(); }, v => v + " м")));
  upd();
  return box;
};

/** Призма: белый свет раскладывается в спектр. */
SP.W.prism = function (o) {
  const box = SP.wbox(o.title || "Дисперсия света");
  const cols = ["#e03131", "#f76707", "#fcc419", "#40c057", "#22b8cf", "#1c7ed6", "#7048e8"];
  const en = SP.i18n.language === "en";
  const names = en ? ["red", "orange", "yellow", "green", "light blue", "blue", "violet"]
    : ["красный", "оранжевый", "жёлтый", "зелёный", "голубой", "синий", "фиолетовый"];
  box.append(el("div", { html: `<svg class="fig" viewBox="0 0 640 260"><rect width="640" height="260" rx="10" fill="#15171f"/>
    <line x1="0" y1="140" x2="250" y2="130" stroke="#fff" stroke-width="5" class="flowline"/>
    <polygon points="300,40 220,210 380,210" fill="rgba(255,255,255,.15)" stroke="#dee2e6" stroke-width="2"/>
    ${cols.map((c, i) => `<line x1="320" y1="140" x2="630" y2="${70 + i * 22}" stroke="${c}" stroke-width="6" stroke-dasharray="320" stroke-dashoffset="320"><animate attributeName="stroke-dashoffset" to="0" dur="1.2s" begin="${0.2 + i * 0.08}s" fill="freeze"/></line><text x="520" y="${66 + i * 22}" fill="${c}" font-size="12" font-family="Manrope" font-weight="700">${names[i]}</text>`).join("")}
  </svg>` }), el("div", { class: "whint", html: en ? "The rainbow runs from red to violet." : "«<b>К</b>аждый <b>О</b>хотник <b>Ж</b>елает <b>З</b>нать, <b>Г</b>де <b>С</b>идит <b>Ф</b>азан» — порядок цветов радуги." }));
  return box;
};

/** Рычаг: правило моментов. */
SP.W.lever = function (o) {
  const box = SP.wbox(o.title || "Рычаг: F₁·l₁ = F₂·l₂");
  let m1 = 2, l1 = 3, m2 = 3, l2 = 2;
  const view = el("div"), info = el("div", { class: "bigtext" });
  const draw = () => {
    const M = m1 * l1 - m2 * l2, ang = clamp(-M * 2.5, -14, 14);
    const s = 40;
    let svg = `<svg class="fig" viewBox="0 0 640 240"><path d="M320 200 L295 235 H345 Z" fill="#1e2230"/><g transform="rotate(${ang} 320 196)" style="transition:transform .4s"><rect x="80" y="190" width="480" height="10" rx="4" fill="#f08c00" stroke="#1e2230" stroke-width="1.5"/>`;
    for (let i = -6; i <= 6; i++) svg += `<line x1="${320 + i * s}" y1="190" x2="${320 + i * s}" y2="200" stroke="#1e2230"/>`;
    svg += `<rect x="${320 - l1 * s - 18}" y="${190 - m1 * 14}" width="36" height="${m1 * 14}" fill="#e03131" rx="4" stroke="#1e2230"/><text x="${320 - l1 * s}" y="${182 - m1 * 14}" text-anchor="middle" font-family="Manrope" font-weight="800">${m1} кг</text>`;
    svg += `<rect x="${320 + l2 * s - 18}" y="${190 - m2 * 14}" width="36" height="${m2 * 14}" fill="#4c5fd5" rx="4" stroke="#1e2230"/><text x="${320 + l2 * s}" y="${182 - m2 * 14}" text-anchor="middle" font-family="Manrope" font-weight="800">${m2} кг</text></g></svg>`;
    view.innerHTML = svg;
    info.innerHTML = `${m1}·${l1} = ${m1 * l1} &nbsp; ${M === 0 ? "=" : M > 0 ? ">" : "<"} &nbsp; ${m2}·${l2} = ${m2 * l2} ${M === 0 ? "<span style='color:var(--ok)'>— равновесие!</span>" : ""}`;
  };
  box.append(view, info, el("div", { class: "wctrl" },
    SP.slider("Груз 1", 1, 6, 1, m1, v => { m1 = v; draw(); }), SP.slider("Плечо 1", 1, 6, 1, l1, v => { l1 = v; draw(); }),
    SP.slider("Груз 2", 1, 6, 1, m2, v => { m2 = v; draw(); }), SP.slider("Плечо 2", 1, 6, 1, l2, v => { l2 = v; draw(); })));
  draw();
  return box;
};

/** Уравнивание химической реакции: подбор коэффициентов.
 *  o: {left:["H2","O2"], right:["H2O"], answer:[2,1,2]} */
SP.parseFormula = function (f) {
  const res = {};
  const add = (el, n) => res[el] = (res[el] || 0) + n;
  const re = /\(([^)]+)\)(\d*)|([A-Z][a-z]?)(\d*)/g; let m;
  while ((m = re.exec(f))) {
    if (m[1]) { const inner = SP.parseFormula(m[1]); const k = +(m[2] || 1); for (const e in inner) add(e, inner[e] * k); }
    else add(m[3], +(m[4] || 1));
  }
  return res;
};
SP.sub = f => f.replace(/(\d+)/g, d => [...d].map(x => "₀₁₂₃₄₅₆₇₈₉"[x]).join(""));
SP.W.reaction = function (o) {
  const box = SP.wbox(o.title || "Уравняй реакцию: подбери коэффициенты");
  const all = [...o.left, ...o.right];
  const k = all.map(() => 1);
  const eq = el("div", { class: "bigtext", style: { display: "flex", gap: "8px", justifyContent: "center", alignItems: "center", flexWrap: "wrap" } });
  const table = el("div", { class: "winfo" });
  const draw = () => {
    eq.innerHTML = "";
    all.forEach((f, i) => {
      if (i === o.left.length) eq.append(el("span", { text: "→" })); else if (i) eq.append(el("span", { text: "+" }));
      eq.append(el("span", { style: { display: "inline-flex", alignItems: "center", gap: "4px" } },
        el("button", { class: "wbtn", text: "−", onclick: () => { k[i] = Math.max(1, k[i] - 1); draw(); } }),
        el("span", { style: { color: "var(--accent)" }, text: k[i] > 1 ? k[i] : "" }), el("span", { text: SP.sub(f) }),
        el("button", { class: "wbtn", text: "+", onclick: () => { k[i] = Math.min(9, k[i] + 1); draw(); } })));
    });
    const cnt = side => { const r = {}; side.forEach(([f, kk]) => { const p = SP.parseFormula(f); for (const e in p) r[e] = (r[e] || 0) + p[e] * kk; }); return r; };
    const L = cnt(o.left.map((f, i) => [f, k[i]])), R = cnt(o.right.map((f, i) => [f, k[o.left.length + i]]));
    const els = [...new Set([...Object.keys(L), ...Object.keys(R)])];
    const ok = els.every(e => L[e] === R[e]);
    const en = SP.courseText.english;
    table.innerHTML = els.map(e => `<b>${e}</b>: ${en ? "left" : "слева"} ${L[e] || 0}, ${en ? "right" : "справа"} ${R[e] || 0} ${L[e] === R[e] ? "✓" : "✗"}`).join(" &nbsp;·&nbsp; ") + (ok ? en ? "<br><b style='color:var(--ok)'>Balanced! Each element has the same number of atoms on both sides.</b>" : "<br><b style='color:var(--ok)'>Уравнено! Атомов каждого элемента слева и справа поровну.</b>" : "");
  };
  box.append(eq, table, el("div", { class: "whint", text: "Атомы не исчезают и не появляются — их число слева и справа должно совпасть (закон сохранения массы)." }));
  draw();
  return box;
};

/** Мини-таблица Менделеева (1–20 + пояснения). */
SP.W.ptable = function (o) {
  const box = SP.wbox(o.title || "Периодическая система (первые 20 элементов) · нажми на элемент");
  const pos = { H: [1, 1], He: [1, 8], Li: [2, 1], Be: [2, 2], B: [2, 3], C: [2, 4], N: [2, 5], O: [2, 6], F: [2, 7], Ne: [2, 8], Na: [3, 1], Mg: [3, 2], Al: [3, 3], Si: [3, 4], P: [3, 5], S: [3, 6], Cl: [3, 7], Ar: [3, 8], K: [4, 1], Ca: [4, 2] };
  const kind = s => ["He", "Ne", "Ar"].includes(s) ? "#e5dbff" : ["Li", "Na", "K", "Be", "Mg", "Ca", "Al"].includes(s) ? "#ffe8cc" : ["B", "Si"].includes(s) ? "#d3f9d8" : "#d0ebff";
  const grid = el("div", { style: { display: "grid", gridTemplateColumns: "repeat(8, 1fr)", gap: "5px" } });
  const en = SP.courseText.english;
  const info = el("div", { class: "winfo", text: en
    ? "Rows are periods and columns are groups. This compact table shows groups 1, 2 and 13–18."
    : "Строки — периоды, столбцы — группы. В этой сокращённой таблице показаны группы 1, 2 и 13–18." });
  for (const group of [1, 2, 13, 14, 15, 16, 17, 18]) grid.append(el("small", { class: "center", text: group }));
  for (let r = 1; r <= 4; r++) for (let g = 1; g <= 8; g++) {
    const s = Object.keys(pos).find(k => pos[k][0] === r && pos[k][1] === g);
    if (!s) { grid.append(el("div")); continue; }
    const [z, n, m] = SP.ELEM[s];
    const name = en ? elementName(SP.PT[z - 1]) : n;
    const group = g > 2 ? g + 10 : g;
    const type = {
      "#e5dbff": en ? "Noble gas" : "Благородный газ",
      "#ffe8cc": en ? "Metal" : "Металл",
      "#d3f9d8": en ? "Metalloid" : "Полуметалл",
      "#d0ebff": en ? "Nonmetal" : "Неметалл"
    }[kind(s)];
    grid.append(el("button", { style: { border: "1.5px solid var(--frame)", borderRadius: "9px", background: kind(s), padding: "6px 2px", cursor: "pointer", textAlign: "center", lineHeight: 1.1 },
      onclick: () => info.innerHTML = en
        ? `<b>${name} (${s})</b> — atomic number ${z}, period ${r}, group ${group}, relative atomic mass ≈ ${m}. ${type}.`
        : `<b>${name} (${s})</b> — № ${z}, период ${r}, группа ${group}, относительная атомная масса ≈ ${m.toLocaleString("ru-RU")}. ${type}.` },
      el("div", { style: { fontSize: "10px", color: "var(--muted)" }, text: z }), el("div", { style: { fontWeight: 800, fontSize: "18px" }, text: s }), el("div", { style: { fontSize: "9.5px" }, text: name })));
  }
  box.append(grid, info, el("div", { class: "whint", html: "<span style='background:#ffe8cc;padding:1px 6px;border-radius:4px'>металлы</span> <span style='background:#d0ebff;padding:1px 6px;border-radius:4px'>неметаллы</span> <span style='background:#d3f9d8;padding:1px 6px;border-radius:4px'>полуметаллы</span> <span style='background:#e5dbff;padding:1px 6px;border-radius:4px'>инертные газы</span>" }));
  return box;
};

/** Шкала pH. */
SP.W.phscale = function (o) {
  const box = SP.wbox(o.title || "Шкала pH · двигай ползунок");
  const items = SP.courseText.english
    ? [[1, "Gastric juice"], [2, "Lemon juice"], [3, "Vinegar"], [5, "Coffee"], [6, "Milk"], [7, "Pure water"], [8, "Seawater"], [9, "Baking soda solution"], [11, "Household ammonia"], [12, "Soapy water"], [13, "Drain cleaner"]]
    : [[1, "Желудочный сок"], [2, "Лимонный сок"], [3, "Уксус"], [5, "Кофе"], [6, "Молоко"], [7, "Чистая вода"], [8, "Морская вода"], [9, "Пищевая сода"], [11, "Раствор аммиака"], [12, "Мыльный раствор"], [13, "Средство для труб"]];
  const scale = el("div", { class: "ph-scale" }, el("div", { class: "ph-mark" }));
  const info = el("div", { class: "winfo" });
  box.append(scale, el("div", { style: { display: "flex", justifyContent: "space-between", fontSize: "12px", fontWeight: 800, marginTop: "4px" } }, Array.from({ length: 15 }, (_, i) => el("span", { text: i }))), info,
    el("div", { class: "wctrl" }, SP.slider("pH", 0, 14, 1, 7, v => {
      scale.firstChild.style.left = v / 14 * 100 + "%";
      const near = items.reduce((a, b) => Math.abs(b[0] - v) < Math.abs(a[0] - v) ? b : a);
      info.innerHTML = SP.courseText.english
        ? `<b>pH ${v}</b> — ${v < 7 ? "acidic" : v === 7 ? "neutral" : "alkaline"}. Example: ${near[1]} (pH ≈ ${near[0]}).`
        : `<b>pH ${v}</b> — ${v < 7 ? "кислая среда" : v === 7 ? "нейтральная среда" : "щелочная среда"}. Пример: ${near[1]} (pH ≈ ${near[0]}).`;
    })));
  return box;
};

/** Сердце и пульсовые зоны. */
SP.W.heart = function (o) {
  const box = SP.wbox(o.title || "Пульс и зоны нагрузки");
  if (o.mode === "cpr") {
    const marker = el("div", { class: "center", style: { fontSize: "64px", color: "var(--bad)" }, text: "●" });
    const label = SP.courseText.english ? "Chest compressions per minute" : "Нажатий на грудную клетку в минуту";
    const setRate = rate => { marker.style.animation = `compression ${60 / rate}s ease-in-out infinite`; };
    box.append(marker, el("div", { class: "wctrl" }, SP.slider(label, 100, 120, 1, 110, setRate)));
    setRate(110);
    return box;
  }
  let age = o.age || 12, bpm = 80;
  const heart = el("div", { class: "center", style: { fontSize: "80px", lineHeight: 1, width: "fit-content", margin: "8px auto" }, text: "❤️" });
  const info = el("div", { class: "winfo" });
  const upd = () => {
    const max = 220 - age;
    heart.style.animation = `beat ${60 / bpm}s ease-in-out infinite`;
    const ratio = Math.round(bpm / max * 100);
    info.innerHTML = SP.courseText.english
      ? `Example calculation: 220 − ${age} = <b>${max}</b> bpm. Selected rate: <b>${bpm}</b> bpm (${ratio}% of the estimate). This adult formula is unreliable for children and should not be used to set their exercise intensity.`
      : `Пример расчёта по формуле для взрослых. 220 − ${age} = <b>${max}</b> уд/мин. Выбранный пульс — <b>${bpm}</b> уд/мин (${ratio} % от расчётного). У детей формула даёт неточные результаты. По ней нельзя подбирать нагрузку ребёнку.`;
  };
  box.append(heart, info, el("div", { class: "wctrl" }, SP.slider("Возраст", 7, 18, 1, age, v => { age = v; upd(); }), SP.slider("Пульс", 50, 210, 5, bpm, v => { bpm = v; upd(); })));
  upd();
  return box;
};

/** Человечек из палочек (1.5): скелет с суставами (плечо, локоть, бедро, колено) — поза задаётся углами,
    ноги всегда стоят на полу (таз сам опускается при приседании), руки «на поясе» считаются обратной кинематикой.
    o: { move: "jack", moves?: ["jack", "run", …] (кнопки), title, fps?: 12 (видна смена кадров), onion?: true (тени прошлых кадров) }
    Движения — SP.FIG_MOVES. Углы конечностей — от вертикали вниз (+ — вправо), наклон корпуса — от вертикали вверх. */
SP.FIG_MOVES = {
  jack: "Прыжки «звёздочка»", squat: "Приседания", tilt: "Наклоны в стороны", bend: "Наклоны вперёд-назад",
  march: "Шаг на месте", run: "Бег на месте", jump: "Прыжок вверх", lunge: "Выпады", stretch: "Потягивание",
  armcircle: "Круги руками", clap: "Хлопки в ритм", dance: "Танец", wave: "Привет!",
};
(function () {
  const TOR = 60, NECK = 17, U = 30, F = 28, TH = 34, SH = 34, GROUND = 194;
  const rad = d => d * Math.PI / 180, S = d => Math.sin(rad(d)), C = d => Math.cos(rad(d));
  const wave01 = p => (1 - Math.cos(2 * Math.PI * p)) / 2;          // 0 → 1 → 0 за цикл
  const mix = (a, b, k) => typeof a === "number" ? a + (b - a) * k : Array.isArray(a) ? a.map((x, i) => mix(x, b[i], k)) : a;
  const blend = (A, B, k) => { const o = {}; for (const key in A) o[key] = key in B ? mix(A[key], B[key], k) : A[key]; for (const key in B) if (!(key in o)) o[key] = B[key]; return o; };
  const ease = k => k * k * (3 - 2 * k);
  const frames = (list, p) => {                                       // ключевые позы [[p, поза], …], последняя = первая
    for (let i = 0; i < list.length - 1; i++) if (p >= list[i][0] && p <= list[i + 1][0]) return blend(list[i][1], list[i + 1][1], ease((p - list[i][0]) / (list[i + 1][0] - list[i][0] || 1)));
    return list[0][1];
  };
  const DOWN_S = { aL: [3, 5], aR: [6, 8] };
  // каждое движение: [период в секундах, вид "front" | "side", поза(p)]
  const M = {
    jack: [1.0, "front", p => { const k = wave01(p); return Object.assign(blend({ aL: [-8, -6], aR: [8, 6], lL: [-3, -3], lR: [3, 3] }, { aL: [-160, -172], aR: [160, 172], lL: [-20, -20], lR: [20, 20] }, k), { t: 0, lift: 16 * Math.abs(Math.sin(2 * Math.PI * p)) }); }],
    squat: [2.0, "side", p => blend({ t: 0, ...DOWN_S, lL: [0, 0], lR: [0, 0] }, { t: 28, aL: [84, 88], aR: [88, 92], lL: [80, -28], lR: [80, -28] }, ease(wave01(p)))],
    tilt: [2.6, "front", p => { const q = Math.sin(2 * Math.PI * p), r = Math.max(q, 0), l = Math.max(-q, 0);
      const arm = (down, over, slide) => down.map((d, i) => d + r * (over[i] - d) + l * (slide[i] - d));
      return { t: 24 * q, aL: arm([-8, -6], [-170, -210], [-22, -22]), aR: arm([8, 6], [22, 22], [170, 210]), lL: [-12, -12], lR: [12, 12] }; }],
    bend: [3.0, "side", p => { const q = Math.sin(2 * Math.PI * p); return { t: q > 0 ? 55 * q : 22 * q, dx: -6 * Math.max(q, 0), hands: "hips", lL: [0, 0], lR: [0, 0] }; }],
    march: [1.2, "side", p => { const q = Math.sin(2 * Math.PI * p);
      return { t: 0, anchor: "fixed", lR: [70 * Math.max(q, 0), 0], lL: [70 * Math.max(-q, 0), 0], aR: [-32 * q, -32 * q + 12], aL: [32 * q, 32 * q + 12] }; }],
    run: [0.7, "side", p => { const leg = ph => { const th = 20 + 50 * Math.sin(ph); return [th, th - (45 + 25 * Math.cos(ph))]; };
      const a = 2 * Math.PI * p, arm = ph => { const u = -40 * Math.sin(ph); return [u, u + 85]; };
      return { t: 10, anchor: "fixed", lift: 4 + 4 * Math.sin(4 * Math.PI * p - Math.PI / 2), lR: leg(a), lL: leg(a + Math.PI), aR: arm(a), aL: arm(a + Math.PI) }; }],
    jump: [1.6, "side", p => frames([
      [0, { t: 0, ...DOWN_S, lL: [0, 0], lR: [0, 0], lift: 0 }],
      [0.22, { t: 30, aL: [-45, -30], aR: [-40, -25], lL: [70, -30], lR: [70, -30], lift: 0 }],
      [0.36, { t: -4, aL: [160, 168], aR: [155, 162], lL: [0, 0], lR: [0, 0], lift: 6 }],
      [0.52, { t: 0, aL: [150, 160], aR: [145, 155], lL: [40, -20], lR: [40, -20], lift: 40 }],
      [0.68, { t: 8, aL: [95, 100], aR: [90, 95], lL: [8, -4], lR: [8, -4], lift: 0 }],
      [0.82, { t: 24, aL: [80, 85], aR: [75, 80], lL: [62, -26], lR: [62, -26], lift: 0 }],
      [1, { t: 0, ...DOWN_S, lL: [0, 0], lR: [0, 0], lift: 0 }],
    ], p)],
    lunge: [2.6, "side", p => blend({ t: 0, hands: "hips", lL: [0, 0], lR: [0, 0] }, { t: 0, lR: [80, 0], lL: [-20, -78] }, ease(wave01(p)))],
    stretch: [3.0, "front", p => { const k = ease(wave01(p)); return Object.assign(blend({ aL: [-8, -6], aR: [8, 6] }, { aL: [-172, -178], aR: [172, 178] }, k), { t: 0, lL: [-3, -3], lR: [3, 3], lift: 5 * k }); }],
    armcircle: [1.8, "side", p => { const a = 10 + 360 * p; return { t: 0, aR: [a, a], aL: [a + 180, a + 180], lL: [-6, -6], lR: [6, 6] }; }],
    clap: [0.8, "front", p => { const k = ease(wave01(p)); return Object.assign(blend({ aL: [-60, 240], aR: [60, -240] }, { aL: [-30, 120], aR: [30, -120] }, k), { t: 3 * Math.sin(2 * Math.PI * p), lL: [-6, -6], lR: [6, 6] }); }],
    dance: [1.6, "front", p => { const q = Math.sin(2 * Math.PI * p);
      return { t: 8 * q, dx: 8 * q, aL: [-110 + 45 * q, -150 + 50 * q], aR: [110 + 45 * q, 150 + 50 * q], lL: [-8 - 6 * Math.max(-q, 0), -8 + 14 * Math.max(-q, 0)], lR: [8 + 6 * Math.max(q, 0), 8 - 14 * Math.max(q, 0)] }; }],
    wave: [1.2, "front", p => ({ t: 3 * Math.sin(2 * Math.PI * p), aL: [-8, -6], aR: [135, 160 + 28 * Math.sin(2 * Math.PI * p)], lL: [-4, -4], lR: [4, 4] })],
  };

  // руки на поясе: двухзвенная обратная кинематика (локоть — наружу/назад)
  const ik = (s, w, side) => {
    let dx = w[0] - s[0], dy = w[1] - s[1], d = Math.hypot(dx, dy);
    if (d > U + F - 0.5) { const k = (U + F - 0.5) / d; dx *= k; dy *= k; d = U + F - 0.5; }
    const base = Math.atan2(dy, dx), al = Math.acos(Math.min(1, Math.max(-1, (U * U + d * d - F * F) / (2 * U * d))));
    const e1 = [s[0] + U * Math.cos(base + al), s[1] + U * Math.sin(base + al)], e2 = [s[0] + U * Math.cos(base - al), s[1] + U * Math.sin(base - al)];
    return [(side < 0 ? e1[0] < e2[0] : e1[0] > e2[0]) ? e1 : e2, [s[0] + dx, s[1] + dy]];
  };

  /** Координаты суставов для позы */
  const solve = (pz, view) => {
    const P = Object.assign({ t: 0, aL: [-8, -6], aR: [8, 6], lL: [0, 0], lR: [0, 0], lift: 0, dx: 0, anchor: "mean" }, pz);
    const legOff = l => [TH * S(l[0]) + SH * S(l[1]), TH * C(l[0]) + SH * C(l[1])];
    const hw = view === "front" ? 7 : 0, sw = view === "front" ? 10 : 0;
    const oL = legOff(P.lL), oR = legOff(P.lR);
    const hy = GROUND - P.lift - Math.max(oL[1], oR[1]);
    const hx = 100 + P.dx - (P.anchor === "fixed" ? 0 : (oL[0] + oR[0]) / 2);
    const tx = S(P.t), ty = -C(P.t);                                   // направление корпуса вверх
    const H = [hx, hy], N = [hx + TOR * tx, hy + TOR * ty], head = [N[0] + NECK * tx, N[1] + NECK * ty];
    const px = -ty, py = tx;                                           // перпендикуляр к корпусу (вправо)
    const sh = sgn => [N[0] + sgn * sw * px, N[1] + sgn * sw * py], hp = sgn => [hx + sgn * hw, hy];
    const limb = (o, a, l1, l2) => { const m = [o[0] + l1 * S(a[0]), o[1] + l1 * C(a[0])]; return [o, m, [m[0] + l2 * S(a[1]), m[1] + l2 * C(a[1])]]; };
    let armL, armR;
    if (P.hands === "hips") {
      const waist = sgn => [hx + 9 * tx + sgn * (hw + 6) * px, hy + 9 * ty + sgn * (hw + 6) * py];
      const sL = sh(-1), sR = sh(1);
      armL = [sL, ...ik(sL, view === "side" ? [waist(0)[0] - 2, waist(0)[1]] : waist(-1), -1)];
      armR = [sR, ...ik(sR, view === "side" ? [waist(0)[0] + 2, waist(0)[1]] : waist(1), view === "side" ? -1 : 1)];
    } else { armL = limb(sh(-1), P.aL, U, F); armR = limb(sh(1), P.aR, U, F); }
    return { H, N, head, armL, armR, legL: limb(hp(-1), P.lL, TH, SH), legR: limb(hp(1), P.lR, TH, SH), view, t: P.t };
  };

  const pts = a => a.map(p => p[0].toFixed(1) + "," + p[1].toFixed(1)).join(" ");
  /** SVG-разметка фигуры (вид сбоку — дальние конечности светлее, стопы вперёд) */
  const figSvg = (J, opacity) => {
    const far = J.view === "side" ? "#8d94a6" : "#1e2230", ink = "#1e2230";
    const foot = leg => J.view === "side" ? `<polyline points="${pts([leg[2], [leg[2][0] + 10, leg[2][1]]])}"/>` : "";
    const eyes = J.view === "side" ? `<circle cx="${J.head[0] + 6}" cy="${J.head[1] - 2}" r="2" fill="${ink}" stroke="none"/>`
      : `<circle cx="${J.head[0] - 5}" cy="${J.head[1] - 2}" r="2" fill="${ink}" stroke="none"/><circle cx="${J.head[0] + 5}" cy="${J.head[1] - 2}" r="2" fill="${ink}" stroke="none"/>`;
    return `<g opacity="${opacity}" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="7">
      <g stroke="${far}"><polyline points="${pts(J.armL)}"/><polyline points="${pts(J.legL)}"/>${foot(J.legL)}</g>
      <g stroke="${ink}"><polyline points="${pts([J.H, J.N])}"/>${J.view === "front" ? `<polyline points="${pts([J.legL[0], J.legR[0]])}"/><polyline points="${pts([J.armL[0], J.armR[0]])}"/>` : ""}
      <polyline points="${pts(J.legR)}"/>${foot(J.legR)}<polyline points="${pts(J.armR)}"/></g>
      <circle cx="${J.head[0]}" cy="${J.head[1]}" r="15" fill="#ffd8a8" stroke="${ink}" stroke-width="3"/>${eyes}</g>`;
  };

  SP.W.figure = function (o) {
    const box = SP.wbox(o.title || "Упражнение · клик — пауза");
    const list = (o.moves || [o.move || "jack"]).filter(k => M[k]);
    let cur = M[o.move] ? o.move : list[0];
    const view = el("div", { class: "fig-stage" });
    const svg = el("div", { class: "fig-svg" }), info = o.fps ? el("div", { class: "fig-fps" }) : null;
    view.append(svg); if (info) view.append(info);
    const draw = t => {
      const [per, vw, fn] = M[cur];
      const tq = o.fps ? Math.floor(t * o.fps) / o.fps : t;
      const at = tt => solve(fn(((tt / per) % 1 + 1) % 1), vw);
      const ghosts = o.onion && o.fps ? figSvg(at(tq - 2 / o.fps), 0.13) + figSvg(at(tq - 1 / o.fps), 0.26) : "";
      svg.innerHTML = `<svg class="fig" viewBox="0 0 200 200" style="max-height:260px"><line x1="14" y1="${GROUND + 2}" x2="186" y2="${GROUND + 2}" stroke="#ced4da" stroke-width="3"/>${ghosts}${figSvg(at(tq), 1)}</svg>`;
      if (info) info.textContent = `${o.fps} кадров в секунду · кадр ${Math.floor(t * o.fps) % o.fps + 1}`;
    };
    SP.loop(view, t => draw(t), { clickPause: true });
    draw(0);
    box.append(view);
    if (list.length > 1) {
      const btns = el("div", { class: "wctrl" }, list.map(k => el("button", { class: "wbtn" + (k === cur ? " on" : ""), text: SP.FIG_MOVES[k], onclick: e => { cur = k; $$(".wbtn", btns).forEach(b => b.classList.remove("on")); e.currentTarget.classList.add("on"); } })));
      box.append(btns);
    }
    return box;
  };
  /** Поза движения k в фазе p (0…1) — SVG-фрагмент; для проверки в консоли */
  SP.W.figure.at = (k, p) => figSvg(solve(M[k][2](p), M[k][1]), 1);
})();

/** Светофор для пешеходов и машин. */
SP.W.traffic = function (o) {
  const box = SP.wbox(o.title || "Светофор · клик — пауза");
  const [cv, c] = SP.canvas(640, 260);
  const info = el("div", { class: "winfo" });
  let lastPhase = -1;
  SP.loop(box, (t) => {
    const T = t % 12; const ph = T < 5 ? 0 : T < 6.5 ? 1 : T < 11 ? 2 : 3; // 0 зелёный машинам, 1 жёлтый, 2 красный, 3 красный+жёлтый
    c.clearRect(0, 0, c.W, c.H);
    c.fillStyle = "#343a40"; c.fillRect(60, 20, 80, 220); c.fillRect(95, 240, 10, 20);
    const lamp = (y, col, on) => { c.fillStyle = on ? col : "#495057"; c.beginPath(); c.arc(100, y, 26, 0, 7); c.fill(); if (on) { c.shadowColor = col; c.shadowBlur = 30; c.fill(); c.shadowBlur = 0; } };
    lamp(60, "#ff6b6b", ph >= 2); lamp(130, "#ffd43b", ph === 1 || ph === 3); lamp(200, "#51cf66", ph === 0);
    // пешеходный
    c.fillStyle = "#343a40"; c.fillRect(240, 60, 70, 140);
    const pedGo = ph === 2;
    c.font = "44px serif"; c.textAlign = "center"; c.globalAlpha = pedGo ? 0.25 : 1; c.fillText("🧍", 275, 115); c.globalAlpha = pedGo ? 1 : 0.25; c.fillText("🚶", 275, 182); c.globalAlpha = 1; c.textAlign = "left";
    // зебра
    for (let i = 0; i < 7; i++) { c.fillStyle = "#dee2e6"; c.fillRect(360 + i * 38, 150, 24, 90); }
    if (pedGo) { const x = 360 + ((T - 6.5) / 4.5) * 260; c.font = "40px serif"; c.fillText("🚶", x, 210); }
    else { const x = 640 - ((T % 6) / 6) * 300; c.font = "40px serif"; if (ph === 0) c.fillText("🚗", x, 140); }
    if (ph !== lastPhase) {
      lastPhase = ph;
      info.innerHTML = ["<b style='color:#2f9e44'>Зелёный для машин</b> — пешеходам ждать на тротуаре!", "<b style='color:#f08c00'>Жёлтый</b> — внимание, сигнал сейчас сменится.", "<b style='color:#e03131'>Красный для машин</b> — пешеходы переходят по «зебре», посмотрев налево и направо.", "<b style='color:#e03131'>Красный + жёлтый</b> — скоро зелёный машинам. Не начинай переход!"][ph];
    }
  }, { clickPause: true });
  box.append(cv, info);
  return box;
};

/** Компас: стороны горизонта, стрелка вращается. */
SP.W.compass = function (o) {
  const box = SP.wbox(o.title || "Стороны горизонта · нажимай на направления");
  const en = SP.i18n.language === "en";
  const dirs = en
    ? [["N", "North", 0], ["NE", "Northeast", 45], ["E", "East", 90], ["SE", "Southeast", 135], ["S", "South", 180], ["SW", "Southwest", 225], ["W", "West", 270], ["NW", "Northwest", 315]]
    : [["С", "Север", 0], ["СВ", "Северо-восток", 45], ["В", "Восток", 90], ["ЮВ", "Юго-восток", 135], ["Ю", "Юг", 180], ["ЮЗ", "Юго-запад", 225], ["З", "Запад", 270], ["СЗ", "Северо-запад", 315]];
  const svg = svgEl("svg", { class: "fig", viewBox: "0 0 300 300", style: "max-height:320px" });
  let s = `<circle cx="150" cy="150" r="130" fill="#fff" stroke="#1e2230" stroke-width="3"/><circle cx="150" cy="150" r="118" fill="none" stroke="#e4e0d6"/>`;
  for (let i = 0; i < 72; i++) { const a = i * 5 * Math.PI / 180; const r1 = i % 9 === 0 ? 108 : 114; s += `<line x1="${150 + r1 * Math.sin(a)}" y1="${150 - r1 * Math.cos(a)}" x2="${150 + 118 * Math.sin(a)}" y2="${150 - 118 * Math.cos(a)}" stroke="#adb5bd"/>`; }
  dirs.forEach(([k, , a]) => { const r = a % 90 ? 80 : 92; const rad = a * Math.PI / 180; s += `<text data-a="${a}" x="${150 + r * Math.sin(rad)}" y="${150 - r * Math.cos(rad) + 6}" text-anchor="middle" font-family="Manrope" font-weight="800" font-size="${a % 90 ? 13 : 20}" fill="${a === 0 ? "#e03131" : "#1e2230"}" style="cursor:pointer">${k}</text>`; });
  s += `<g id="needle" style="transition:transform 1s cubic-bezier(.3,1.6,.5,1);transform-origin:150px 150px"><path d="M150 60 L162 150 L138 150 Z" fill="#e03131"/><path d="M150 240 L162 150 L138 150 Z" fill="#495057"/><circle cx="150" cy="150" r="8" fill="#fff" stroke="#1e2230" stroke-width="2"/></g>`;
  svg.innerHTML = s;
  const info = el("div", { class: "winfo", html: en
    ? "The red end of the compass needle points <b>north</b>. When you face north, south is behind you, east is on your right, and west is on your left."
    : "Красный конец стрелки компаса всегда указывает на <b>север</b>. Если встать лицом к северу: сзади — юг, справа — восток, слева — запад." });
  const notes = en
    ? { 0: "Polaris indicates north.", 90: "The Sun rises in the east.", 180: "At solar noon in most of the Northern Hemisphere, the Sun is to the south.", 270: "The Sun sets in the west." }
    : { 0: "Полярная звезда указывает на север.", 90: "На востоке восходит Солнце.", 180: "В полдень Солнце на юге (в Северном полушарии).", 270: "На западе Солнце заходит." };
  svg.addEventListener("click", e => {
    const a = e.target.dataset?.a;
    if (a == null) return;
    svg.querySelector("#needle").style.transform = `rotate(${a}deg)`;
    const direction = dirs.find(d => d[2] === Number(a));
    info.innerHTML = `<b>${direction[1]}</b> — ${en ? "bearing" : "азимут"} ${a}°. ${notes[a] || ""}`;
  });
  box.append(svg, info);
  return box;
};

/** Смена времён года: Земля вокруг Солнца с наклоном оси. */
SP.W.seasons = function (o) {
  const box = SP.wbox(o.title || "Почему бывают времена года · клик — пауза");
  const [cv, c] = SP.canvas(640, 320);
  const info = el("div", { class: "winfo" });
  let lastS = "";
  SP.loop(box, (t) => {
    c.clearRect(0, 0, c.W, c.H);
    const cx = 320, cy = 160, rx = 250, ry = 100;
    c.strokeStyle = "#ced4da"; c.setLineDash([5, 6]); c.beginPath(); c.ellipse(cx, cy, rx, ry, 0, 0, 7); c.stroke(); c.setLineDash([]);
    const g = c.createRadialGradient(cx, cy, 4, cx, cy, 40); g.addColorStop(0, "#fff3bf"); g.addColorStop(.5, "#ffd43b"); g.addColorStop(1, "rgba(255,212,59,0)");
    c.fillStyle = g; c.beginPath(); c.arc(cx, cy, 40, 0, 7); c.fill();
    const a = t * 0.5;
    const x = cx + rx * Math.cos(a), y = cy + ry * Math.sin(a);
    // земля: освещённая сторона к солнцу
    const toSun = Math.atan2(cy - y, cx - x);
    c.fillStyle = "#1c3d6e"; c.beginPath(); c.arc(x, y, 22, 0, 7); c.fill();
    c.fillStyle = "#4dabf7"; c.beginPath(); c.arc(x, y, 22, toSun - Math.PI / 2, toSun + Math.PI / 2); c.fill();
    // ось (наклон постоянный — вправо)
    const tilt = 23.5 * Math.PI / 180;
    c.strokeStyle = "#e03131"; c.lineWidth = 2.5; c.beginPath(); c.moveTo(x - 34 * Math.sin(tilt), y + 34 * Math.cos(tilt)); c.lineTo(x + 34 * Math.sin(tilt), y - 34 * Math.cos(tilt)); c.stroke();
    c.fillStyle = "#e03131"; c.font = "700 11px Manrope"; c.fillText("N", x + 36 * Math.sin(tilt), y - 36 * Math.cos(tilt));
    const k = ((a % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI);
    const season = k < Math.PI / 4 || k > 7 * Math.PI / 4 ? "Зима в Северном полушарии" : k < 3 * Math.PI / 4 ? "Весна в Северном полушарии" : k < 5 * Math.PI / 4 ? "Лето в Северном полушарии" : "Осень в Северном полушарии";
    // справа Земля: ось наклонена вправо → северный полюс к солнцу, когда Земля слева (k≈π) — лето
    c.fillStyle = "#1e2230"; c.font = "700 15px Manrope"; c.fillText(season, 16, 26);
    if (season !== lastS) { lastS = season; info.innerHTML = `Ось Земли наклонена на <b>23,5°</b> и всегда смотрит в одну сторону. Поэтому полгода к Солнцу больше повёрнуто Северное полушарие (там лето), полгода — Южное. Сейчас: <b>${season.toLowerCase()}</b>.`; }
  }, { clickPause: true });
  box.append(cv, info);
  return box;
};

/** Вращающийся глобус с сеткой координат и точкой. */
SP.W.globe = function (o) {
  const box = SP.wbox(o.title || "Координаты на глобусе");
  const [cv, c] = SP.canvas(640, 340);
  let lat = 55.75, lon = 37.6, rot = 0;
  const info = el("div", { class: "bigtext" });
  const places = [["Москва", 55.75, 37.6], ["Санкт-Петербург", 59.9, 30.3], ["Владивосток", 43.1, 131.9], ["Экватор, 0°", 0, 20], ["Северный полюс", 90, 0], ["Каир", 30, 31.2], ["Нью-Йорк", 40.7, -74]];
  const proj = (la, lo) => { la *= Math.PI / 180; lo = (lo - rot) * Math.PI / 180; const t = 0.35; let x = Math.cos(la) * Math.sin(lo), y = Math.sin(la), z = Math.cos(la) * Math.cos(lo); const y2 = y * Math.cos(t) - z * Math.sin(t), z2 = y * Math.sin(t) + z * Math.cos(t); return [200 + x * 140, 170 - y2 * 140, z2]; };
  SP.loop(box, (t, dt) => {
    rot += dt * 10;
    c.clearRect(0, 0, c.W, c.H);
    const g = c.createRadialGradient(160, 120, 10, 200, 170, 150); g.addColorStop(0, "#a5d8ff"); g.addColorStop(1, "#1971c2");
    c.fillStyle = g; c.beginPath(); c.arc(200, 170, 140, 0, 7); c.fill();
    const line = (pts, col, w) => { c.strokeStyle = col; c.lineWidth = w; c.beginPath(); let pen = false; for (const p of pts) { if (p[2] < 0) { pen = false; continue; } pen ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]); pen = true; } c.stroke(); };
    for (let la = -60; la <= 60; la += 30) line(Array.from({ length: 73 }, (_, i) => proj(la, i * 5)), la === 0 ? "#ffd43b" : "rgba(255,255,255,.45)", la === 0 ? 2.5 : 1);
    for (let lo = 0; lo < 360; lo += 30) line(Array.from({ length: 37 }, (_, i) => proj(-90 + i * 5, lo)), lo === 0 ? "#ff8787" : "rgba(255,255,255,.45)", lo === 0 ? 2.5 : 1);
    const p = proj(lat, lon);
    if (p[2] > 0) { c.fillStyle = "#e03131"; c.beginPath(); c.arc(p[0], p[1], 7, 0, 7); c.fill(); c.strokeStyle = "#fff"; c.lineWidth = 2; c.stroke(); }
    c.fillStyle = "#1e2230"; c.font = "13px Manrope";
    c.fillStyle = "#f08c00"; c.fillText("— экватор (широта 0°)", 380, 60); c.fillStyle = "#e03131"; c.fillText("— нулевой (Гринвичский) меридиан", 380, 84);
    c.fillStyle = "#868e96"; c.fillText("параллели — линии широты", 380, 108); c.fillText("меридианы — линии долготы", 380, 132);
  });
  const sel = el("div", { class: "wctrl" }, places.map(([n, a, b]) => el("button", { class: "wbtn", text: n, onclick: () => { lat = a; lon = b; rot = b - 10; upd(); } })));
  const upd = () => { info.innerHTML = `${Math.abs(lat).toFixed(1)}° ${lat >= 0 ? "с. ш." : "ю. ш."}, ${Math.abs(lon).toFixed(1)}° ${lon >= 0 ? "в. д." : "з. д."}`; };
  box.append(cv, info, sel);
  upd();
  return box;
};

/** Двоичный код: переключатели битов. */
SP.W.binary = function (o) {
  const box = SP.wbox(o.title || "Двоичное число · нажимай на биты");
  const n = o.bits || 8; const bits = Array(n).fill(0);
  const row = el("div", { class: "bits" }), val = el("div", { class: "bigval" });
  const draw = () => {
    row.innerHTML = "";
    bits.forEach((b, i) => { const w = 2 ** (n - 1 - i); row.append(el("div", { class: "bit" }, el("button", { class: b ? "one" : "", text: b, onclick: () => { bits[i] ^= 1; draw(); } }), el("small", { text: w }))); });
    const d = bits.reduce((s, b, i) => s + b * 2 ** (n - 1 - i), 0);
    const parts = bits.map((b, i) => b ? 2 ** (n - 1 - i) : 0).filter(Boolean);
    val.innerHTML = `${bits.join("")}₂ = ${parts.length ? parts.join(" + ") + " = " : ""}<span style="color:var(--accent)">${d}</span>₁₀ ${n === 8 && d >= 32 && d < 127 ? `<span style="font-size:15px;color:var(--muted)">(в ASCII это символ «${String.fromCharCode(d)}»)</span>` : ""}`;
  };
  box.append(row, val);
  draw();
  return box;
};

/** Исполнитель «Робот»: составь программу из команд. o: {grid:["S..#","..#.","...F"]} */
SP.W.robot = function (o) {
  const box = SP.wbox(o.title || "Исполнитель Робот · составь программу, чтобы дойти до ★");
  const G = o.grid || ["S...#", ".##..", "...#.", "#...F"];
  const H = G.length, Wd = G[0].length;
  let start, fin; G.forEach((r, y) => [...r].forEach((ch, x) => { if (ch === "S") start = [x, y]; if (ch === "F") fin = [x, y]; }));
  const prog = []; let running = false;
  const grid = el("div", { class: "rgrid", style: { gridTemplateColumns: `repeat(${Wd}, 44px)` } });
  const progBox = el("div", { class: "rprog" });
  const info = el("div", { class: "winfo", text: "Нажимай на команды, затем «Запуск»." });
  const cells = [];
  G.forEach((r, y) => [...r].forEach((ch, x) => { const cl = el("div", { class: "rcell" + (ch === "#" ? " wall" : "") , text: ch === "F" ? "★" : "" }); cells.push(cl); grid.append(cl); }));
  const at = (x, y) => cells[y * Wd + x];
  let pos = start.slice();
  const place = () => { cells.forEach(c => { if (c.textContent === "🤖") c.textContent = ""; }); at(...fin).textContent = "★"; at(...pos).textContent = "🤖"; };
  const drawProg = (cur = -1) => { progBox.innerHTML = ""; prog.forEach((p, i) => progBox.append(el("span", { class: i === cur ? "now" : "", text: p }))); if (!prog.length) progBox.append(el("small", { style: { color: "var(--muted)" }, text: "программа пуста" })); };
  const D = { "вверх": [0, -1], "вниз": [0, 1], "влево": [-1, 0], "вправо": [1, 0] };
  const reset = () => { pos = start.slice(); cells.forEach(c => c.classList.remove("path")); cells.forEach((c, i) => { if (c.textContent === "🤖") c.textContent = ""; }); at(fin[0], fin[1]).textContent = "★"; place(); };
  const run = async () => {
    if (running) return; running = true; reset();
    for (let i = 0; i < prog.length; i++) {
      drawProg(i);
      await new Promise(r => setTimeout(r, 420));
      if (!box.isConnected) { running = false; return; }
      const [dx, dy] = D[prog[i]]; const nx = pos[0] + dx, ny = pos[1] + dy;
      if (nx < 0 || ny < 0 || nx >= Wd || ny >= H || G[ny][nx] === "#") { info.innerHTML = `<b style="color:var(--bad)">Отказ! Команда ${i + 1} «${prog[i]}» ведёт в стену.</b>`; running = false; return; }
      at(pos[0], pos[1]).classList.add("path"); at(pos[0], pos[1]).textContent = "";
      pos = [nx, ny]; place();
    }
    drawProg();
    info.innerHTML = pos[0] === fin[0] && pos[1] === fin[1] ? `<b style="color:var(--ok)">Цель достигнута! Программа из ${prog.length} команд.</b>` : "Робот остановился, но не дошёл до ★. Допиши программу.";
    running = false;
  };
  const cmds = el("div", { class: "wctrl" }, Object.keys(D).map(k => el("button", { class: "wbtn", text: { "вверх": "↑ вверх", "вниз": "↓ вниз", "влево": "← влево", "вправо": "→ вправо" }[k], onclick: () => { if (!running) { prog.push(k); drawProg(); } } })),
    el("button", { class: "wbtn", text: "⌫", onclick: () => { if (!running) { prog.pop(); drawProg(); } } }),
    el("button", { class: "wbtn on", text: "▶ Запуск", onclick: run }), el("button", { class: "wbtn", text: "Очистить", onclick: () => { if (!running) { prog.length = 0; drawProg(); reset(); info.textContent = "Нажимай на команды, затем «Запуск»."; } } }));
  box.append(el("div", { class: "robot-wrap" }, grid, el("div", null, el("b", { text: "Программа:" }), progBox, cmds)), info);
  place(); drawProg();
  return box;
};

/** Визуализация сортировки пузырьком. */
SP.W.sortviz = function (o) {
  const box = SP.wbox(o.title || "Сортировка пузырьком · клик — пауза");
  const [cv, c] = SP.canvas(640, 220);
  let arr, steps, k;
  const init = () => {
    arr = shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]); steps = []; const a = arr.slice();
    for (let i = 0; i < a.length; i++) for (let j = 0; j < a.length - 1 - i; j++) { const sw = a[j] > a[j + 1]; if (sw) [a[j], a[j + 1]] = [a[j + 1], a[j]]; steps.push([j, sw, a.slice(), a.length - 1 - i]); }
    k = 0;
  };
  init();
  let acc = 0;
  SP.loop(box, (t, dt) => {
    acc += dt; if (acc > 0.45) { acc = 0; k++; if (k > steps.length + 6) init(); }
    const st = steps[Math.min(k, steps.length - 1)];
    const a = k < steps.length ? st[2] : steps[steps.length - 1][2];
    c.clearRect(0, 0, c.W, c.H);
    a.forEach((v, i) => {
      const x = 40 + i * 58, h = v * 17;
      c.fillStyle = k >= steps.length || i > st[3] ? "#2f9e44" : (i === st[0] || i === st[0] + 1) ? (st[1] ? "#e03131" : "#f08c00") : "#4c5fd5";
      c.fillRect(x, 200 - h, 44, h); c.fillStyle = "#fff"; c.font = "800 14px Manrope"; c.textAlign = "center"; c.fillText(v, x + 22, 194);
    });
    c.textAlign = "left"; c.fillStyle = "#1e2230"; c.font = "13px Manrope";
    c.fillText(k >= steps.length ? "Готово! Массив отсортирован." : `Сравниваем соседей ${st[0] + 1} и ${st[0] + 2}${st[1] ? " → меняем местами" : " → порядок верный"}`, 40, 20);
  }, { clickPause: true });
  box.append(cv);
  return box;
};

/** Логические элементы: И, ИЛИ, НЕ. */
SP.W.logic = function (o) {
  const box = SP.wbox(o.title || "Логические операции · нажимай на входы");
  let A = 1, B = 0;
  const view = el("div");
  const draw = () => {
    const row = (name, sym, val, desc) => `<div style="display:flex;align-items:center;gap:14px;padding:8px 0;border-bottom:1px dashed var(--line)"><b style="width:120px">${name}</b><span class="mono">${sym}</span><span style="flex:1;color:var(--muted);font-size:14px">${desc}</span><span style="width:46px;height:34px;border-radius:9px;display:grid;place-items:center;font-weight:800;color:#fff;background:${val ? "var(--ok)" : "var(--bad)"}">${val}</span></div>`;
    view.innerHTML = row("И (AND)", `${A} ∧ ${B}`, A & B, "истина, только если оба входа истинны") + row("ИЛИ (OR)", `${A} ∨ ${B}`, A | B, "истина, если хотя бы один вход истинен") + row("НЕ (NOT)", `¬${A}`, 1 - A, "меняет значение на противоположное") + row("Исключающее ИЛИ", `${A} ⊕ ${B}`, A ^ B, "истина, если входы разные");
  };
  const ba = el("button", { class: "wbtn", onclick: () => { A ^= 1; ba.textContent = "A = " + A; ba.classList.toggle("on", !!A); draw(); } }, "A = 1");
  const bb = el("button", { class: "wbtn", onclick: () => { B ^= 1; bb.textContent = "B = " + B; bb.classList.toggle("on", !!B); draw(); } }, "B = 0");
  ba.classList.add("on");
  box.append(el("div", { class: "wctrl", style: { marginTop: 0, marginBottom: "8px" } }, ba, bb), view);
  draw();
  return box;
};

/** Пиксельная картинка: рисуй и смотри код. */
SP.W.pixels = function (o) {
  const box = SP.wbox(o.title || "Изображение из пикселей · рисуй мышью");
  const N = 8; const px = Array(N * N).fill(0);
  const smile = [0, 0, 1, 1, 1, 1, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 1, 0, 1, 0, 0, 1, 0, 1, 1, 0, 0, 0, 0, 0, 0, 1, 1, 0, 1, 0, 0, 1, 0, 1, 1, 0, 0, 1, 1, 0, 0, 1, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 1, 1, 1, 1, 0, 0];
  smile.forEach((v, i) => px[i] = v);
  const grid = el("div", { style: { display: "grid", gridTemplateColumns: `repeat(${N}, 32px)`, gap: "2px", touchAction: "none" } });
  const code = el("div", { class: "mono", style: { whiteSpace: "pre", lineHeight: 1.5, fontSize: "14px", padding: "10px", display: "block" } });
  let paint = null;
  const cells = px.map((v, i) => { const d = el("div", { style: { width: "32px", height: "32px", borderRadius: "4px", cursor: "pointer", border: "1px solid var(--line)" } }); d.onpointerdown = e => { if (e.button !== 0 || !e.isPrimary) return; e.preventDefault(); d.releasePointerCapture?.(e.pointerId); paint = px[i] ? 0 : 1; set(i); }; d.onpointerenter = () => { if (paint != null) set(i); }; grid.append(d); return d; });
  const endPaint = () => { paint = null; };
  document.addEventListener("pointerup", endPaint);
  document.addEventListener("pointercancel", endPaint);
  SP.onLeave(() => {
    document.removeEventListener("pointerup", endPaint);
    document.removeEventListener("pointercancel", endPaint);
  });
  const set = i => { px[i] = paint; draw(); };
  const draw = () => { cells.forEach((c, i) => c.style.background = px[i] ? "var(--ink)" : "#fff"); let s = ""; for (let r = 0; r < N; r++) s += px.slice(r * N, r * N + N).join("") + "\n"; code.textContent = s; };
  box.append(el("div", { style: { display: "flex", gap: "24px", flexWrap: "wrap", alignItems: "center" } }, grid, el("div", null, el("b", { text: "Код картинки (1 — чёрный, 0 — белый):" }), code)),
    el("div", { class: "whint", text: `Картинка ${N}×${N} пикселей с 2 цветами занимает ${N * N} бит = ${N * N / 8} байт.` }));
  draw();
  return box;
};
