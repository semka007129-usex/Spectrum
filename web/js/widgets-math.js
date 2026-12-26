/* ==========================================================================
   Виджеты: математика (1–11 класс)
   ========================================================================== */
"use strict";

const INK = "#1e2230", ACC = "#4c5fd5", RED = "#e03131", OK = "#2f9e44", MUT = "#9a9586", GRID = "#ece8de";

/** Квадрат/прямоугольник: рисуется сам, считается периметр и площадь.
 *  o: {a:4, b?:3, mode:'perimeter'|'area'|'root'} */
SP.W.square = function (o) {
  const rect = o.b != null;
  const box = SP.wbox(o.title || (o.mode === "area" ? "Площадь · клик — пауза" : o.mode === "root" ? "Сторона квадрата по площади · клик — пауза" : "Периметр · клик — пауза"));
  const [cv, c] = SP.canvas(640, 330);
  box.append(cv);
  let A = o.a || 4, B = rect ? o.b : A;
  const mode = o.mode || "perimeter";
  const ctl = SP.loop(box, (t) => {
    const cell = Math.min(36, 250 / Math.max(A, B));
    const w = A * cell, h = B * cell, x0 = 70, y0 = 30 + (260 - h) / 2;
    const T1 = 4 * 0.7, T2 = mode === "perimeter" ? 0 : A * B * 0.08;
    const cyc = T1 + T2 + 2.5;
    const tt = t % cyc;
    c.clearRect(0, 0, c.W, c.H);
    // сетка
    c.strokeStyle = GRID; c.lineWidth = 1;
    for (let i = 0; i <= A; i++) { c.beginPath(); c.moveTo(x0 + i * cell, y0); c.lineTo(x0 + i * cell, y0 + h); c.stroke(); }
    for (let j = 0; j <= B; j++) { c.beginPath(); c.moveTo(x0, y0 + j * cell); c.lineTo(x0 + w, y0 + j * cell); c.stroke(); }
    // заливка клеток
    if (mode !== "perimeter") {
      const n = clamp(Math.floor((tt - T1) / 0.08), 0, A * B);
      for (let k = 0; k < n; k++) {
        const i = k % A, j = Math.floor(k / A);
        c.fillStyle = "rgba(76,95,213,.18)"; c.fillRect(x0 + i * cell + 2, y0 + j * cell + 2, cell - 4, cell - 4);
        if (cell > 22) { c.fillStyle = ACC; c.font = "600 11px Manrope"; c.textAlign = "center"; c.fillText(k + 1, x0 + i * cell + cell / 2, y0 + j * cell + cell / 2 + 4); }
      }
    }
    // стороны
    const sides = [[x0, y0, x0 + w, y0, A], [x0 + w, y0, x0 + w, y0 + h, B], [x0 + w, y0 + h, x0, y0 + h, A], [x0, y0 + h, x0, y0, B]];
    c.lineCap = "round"; c.lineWidth = 4;
    let shown = [];
    sides.forEach((s, i) => {
      const p = clamp((tt - i * 0.7) / 0.7, 0, 1);
      if (p <= 0) return;
      shown.push(s[4]);
      c.strokeStyle = [RED, ACC, OK, "#f08c00"][i];
      c.beginPath(); c.moveTo(s[0], s[1]); c.lineTo(s[0] + (s[2] - s[0]) * p, s[1] + (s[3] - s[1]) * p); c.stroke();
      if (p === 1) {
        c.fillStyle = c.strokeStyle; c.font = "700 16px Manrope"; c.textAlign = "center";
        const mx = (s[0] + s[2]) / 2, my = (s[1] + s[3]) / 2;
        const solved = mode !== "root" || tt >= T1 + T2;
        c.fillText((solved ? s[4] : "?") + " см", mx + (i === 1 ? 30 : i === 3 ? -28 : 0), my + (i === 0 ? -10 : i === 2 ? 22 : 5));
      }
    });
    // текст справа
    const tx = Math.max(x0 + w + 70, 360);
    c.textAlign = "left"; c.fillStyle = INK;
    c.font = "italic 700 22px Lora";
    if (mode === "perimeter") {
      c.fillText("P = " + shown.join(" + ") + (shown.length === 4 ? " = " + (2 * (A + B)) + " см" : ""), tx, 110);
      c.font = "15px Manrope"; c.fillStyle = MUT;
      c.fillText("Периметр — сумма длин всех сторон", tx, 145);
      if (shown.length === 4) { c.fillStyle = ACC; c.font = "italic 700 20px Lora"; c.fillText(rect ? "P = 2 · (a + b)" : "P = 4 · a", tx, 190); }
    } else {
      const n = clamp(Math.floor((tt - T1) / 0.08), 0, A * B);
      if (mode === "root") {
        c.fillText("S = " + (A * B) + " см²", tx, 100);
        c.font = "15px Manrope"; c.fillStyle = MUT; c.fillText("Какой длины сторона?", tx, 132);
        if (n === A * B) { c.fillStyle = ACC; c.font = "italic 700 24px Lora"; c.fillText("a = √" + (A * B) + " = " + A + " см", tx, 180); c.font = "15px Manrope"; c.fillStyle = MUT; c.fillText("потому что " + A + " · " + A + " = " + A * A, tx, 210); }
      } else {
        c.fillText("Клеток: " + n, tx, 100);
        c.font = "15px Manrope"; c.fillStyle = MUT; c.fillText("каждая клетка — 1 см²", tx, 132);
        if (n === A * B) { c.fillStyle = ACC; c.font = "italic 700 22px Lora"; c.fillText("S = " + A + " · " + B + " = " + A * B + " см²", tx, 180); }
      }
    }
  }, { clickPause: true });
  const ctrls = el("div", { class: "wctrl" },
    SP.slider(rect ? "a =" : "Сторона a =", 1, 8, 1, A, v => { A = v; if (!rect) B = v; ctl.redraw(); }),
    rect ? SP.slider("b =", 1, 7, 1, B, v => { B = v; ctl.redraw(); }) : null);
  box.append(ctrls);
  return box;
};

/** Перетаскивание чисел в пример: неверно — красный и фишки отлетают назад.
 *  o: {puzzles:[{expr:"_ + _ = 10", chips:[3,7,5,2]}, ...]} (_ — ячейка) */
SP.W.dragmath = function (o) {
  const box = SP.wbox(o.title || "Собери верный пример — перетащи числа");
  let idx = 0;
  const stage = el("div");
  const info = el("div", { class: "winfo center" });
  box.append(stage, info);
  const evalSide = s => { s = s.replace(/×|·/g, "*").replace(/:|÷/g, "/").replace(/−/g, "-"); if (!/^[\d+\-*/(). ]+$/.test(s)) return NaN; try { return Function("return (" + s + ")")(); } catch (e) { return NaN; } };
  const test = expr => {
    const m = expr.match(/^(.*?)(=|>|<)(.*)$/); if (!m) return false;
    const a = evalSide(m[1]), b = evalSide(m[3]);
    if (!Number.isFinite(a) || !Number.isFinite(b)) return false;
    return m[2] === "=" ? Math.abs(a - b) < 1e-9 : m[2] === ">" ? a > b : a < b;
  };
  const show = () => {
    const pz = o.puzzles[idx];
    stage.innerHTML = "";
    info.innerHTML = `Пример ${idx + 1} из ${o.puzzles.length}. Перетащи числа в пустые ячейки.`;
    const row = el("div", { class: "dm-row" });
    const gaps = [];
    pz.expr.split(/(_)/).forEach(p => { if (p === "_") { const g = el("span", { class: "gap" }); gaps.push(g); row.append(g); } else if (p) row.append(el("span", { text: p })); });
    const bank = el("div", { class: "chips bank dm-bank" });
    const chips = pz.chips.map(v => el("div", { class: "dchip", text: v }));
    bank.append(...chips);
    stage.append(row, bank);
    const checkAll = () => {
      if (gaps.some(g => !g.querySelector(".dchip"))) { row.classList.remove("wrong"); return; }
      let s = ""; let gi = 0;
      pz.expr.split(/(_)/).forEach(p => { s += p === "_" ? gaps[gi++].querySelector(".dchip").textContent : p; });
      if (test(s)) {
        row.classList.add("solved"); gaps.forEach(g => g.classList.add("goodgap"));
        info.innerHTML = "<b style='color:var(--ok)'>Верно! 🎉</b> ";
        if (idx < o.puzzles.length - 1) info.append(el("button", { class: "wbtn", text: "Следующий пример →", onclick: () => { idx++; show(); } }));
        else info.append(el("button", { class: "wbtn", text: "Сначала ↺", onclick: () => { idx = 0; show(); } }));
      } else {
        row.classList.add("wrong"); gaps.forEach(g => g.classList.add("badgap"));
        info.innerHTML = "<b style='color:var(--bad)'>Неверно — попробуй другие числа.</b>";
        setTimeout(() => { gaps.forEach(g => { g.classList.remove("badgap", "filled"); const ch = g.querySelector(".dchip"); if (ch) bank.append(ch); }); row.classList.remove("wrong"); }, 900);
      }
    };
    chips.forEach(ch => SP.dnd(ch, {
      scope: stage,
      targets: ".dm-row .gap, .dm-bank",
      onDrop: tg => {
        if (row.matches(".solved,.wrong")) return;
        if (!tg || tg.classList.contains("bank")) bank.append(ch);
        else { const old = tg.querySelector(".dchip"); if (old) bank.append(old); tg.append(ch); }
        gaps.forEach(g => g.classList.toggle("filled", !!g.querySelector(".dchip")));
        checkAll();
      },
      onClick: () => {
        if (row.matches(".solved,.wrong")) return;
        if (ch.parentElement !== bank) bank.append(ch); else { const g = gaps.find(g => !g.querySelector(".dchip")); if (g) g.append(ch); }
        gaps.forEach(g => g.classList.toggle("filled", !!g.querySelector(".dchip")));
        checkAll();
      },
    }));
  };
  show();
  return box;
};

/** Числовой луч со «скачками»: a + b. o: {a:3, b:4, min:0, max:15, op:'+'|'-'} */
SP.W.numline = function (o) {
  const box = SP.wbox(o.title || "Числовой луч");
  const min = o.min ?? 0, max = o.max ?? 15;
  let a = o.a ?? 3, b = o.b ?? 4, op = o.op || "+";
  const svgBox = el("div");
  const info = el("div", { class: "bigtext" });
  const draw = () => {
    const W = 640, X = v => 30 + (v - min) / (max - min) * (W - 60);
    const res = op === "+" ? a + b : a - b;
    let s = `<svg class="fig" viewBox="0 0 ${W} 150"><line x1="20" y1="110" x2="${W - 10}" y2="110" stroke="${INK}" stroke-width="2"/><path d="M${W - 18} 104 L${W - 8} 110 L${W - 18} 116" fill="none" stroke="${INK}" stroke-width="2"/>`;
    for (let v = min; v <= max; v++) s += `<line x1="${X(v)}" y1="104" x2="${X(v)}" y2="116" stroke="${INK}" stroke-width="1.5"/><text x="${X(v)}" y="136" text-anchor="middle" font-size="14" font-family="Manrope" fill="${v === a ? ACC : v === res ? OK : INK}" font-weight="${v === a || v === res ? 800 : 500}">${v}</text>`;
    const dir = op === "+" ? 1 : -1;
    for (let k = 0; k < b; k++) {
      const x1 = X(a + dir * k), x2 = X(a + dir * (k + 1)), mx = (x1 + x2) / 2;
      s += `<path d="M${x1} 106 Q${mx} 50 ${x2} 106" fill="none" stroke="${op === "+" ? OK : RED}" stroke-width="2.5" stroke-dasharray="200" stroke-dashoffset="200"><animate attributeName="stroke-dashoffset" from="200" to="0" dur=".35s" begin="${k * 0.35}s" fill="freeze"/></path>`;
      s += `<text x="${mx}" y="64" text-anchor="middle" font-size="12" font-weight="800" fill="${op === "+" ? OK : RED}" opacity="0">${op}1<animate attributeName="opacity" from="0" to="1" dur=".2s" begin="${k * 0.35 + 0.2}s" fill="freeze"/></text>`;
    }
    s += `<circle cx="${X(a)}" cy="110" r="7" fill="${ACC}"/><circle cx="${X(res)}" cy="110" r="7" fill="${OK}" opacity="0"><animate attributeName="opacity" to="1" dur=".3s" begin="${b * 0.35}s" fill="freeze"/></circle></svg>`;
    svgBox.innerHTML = s;
    info.textContent = `${a} ${op === "+" ? "+" : "−"} ${b} = ${res}`;
  };
  const steps = SP.slider("Шагов", 0, 9, 1, b, v => { b = v; draw(); });
  const updateRange = () => {
    const limit = Math.min(9, op === "+" ? max - a : a - min);
    steps.querySelector("input").max = limit;
    steps.set(Math.min(limit, b));
  };
  const ctrls = el("div", { class: "wctrl" },
    SP.slider("Начало", min, max, 1, a, v => { a = v; updateRange(); }),
    steps,
    el("button", { class: "wbtn", text: "+ / −", onclick: () => { op = op === "+" ? "-" : "+"; updateRange(); } }));
  box.append(svgBox, info, ctrls);
  updateRange();
  return box;
};

/** Дроби: круг-пицца и полоска. o: {n:3, d:8} */
SP.W.fraction = function (o) {
  const box = SP.wbox(o.title || "Дробь — часть целого");
  let n = o.n ?? 3, d = o.d ?? 8;
  const view = el("div");
  const draw = () => {
    n = Math.min(n, d);
    let s = `<svg class="fig" viewBox="0 0 640 230">`;
    const cx = 120, cy = 115, r = 95;
    for (let i = 0; i < d; i++) {
      const a1 = -Math.PI / 2 + i / d * 2 * Math.PI, a2 = a1 + 2 * Math.PI / d;
      const p = d === 1 ? `<circle cx="${cx}" cy="${cy}" r="${r}"` : `<path d="M${cx} ${cy} L${cx + r * Math.cos(a1)} ${cy + r * Math.sin(a1)} A${r} ${r} 0 0 1 ${cx + r * Math.cos(a2)} ${cy + r * Math.sin(a2)} Z"`;
      s += `${p} fill="${i < n ? "#ffa94d" : "#fff"}" stroke="${INK}" stroke-width="2"/>`;
    }
    const bx = 270, bw = 340;
    for (let i = 0; i < d; i++) s += `<rect x="${bx + i * bw / d}" y="40" width="${bw / d}" height="46" fill="${i < n ? ACC : "#fff"}" fill-opacity="${i < n ? .8 : 1}" stroke="${INK}" stroke-width="2"/>`;
    s += `<text x="${bx}" y="140" font-family="Lora" font-style="italic" font-weight="700" font-size="40" fill="${INK}">${n}</text><line x1="${bx - 4}" y1="152" x2="${bx + 50}" y2="152" stroke="${INK}" stroke-width="3"/><text x="${bx}" y="192" font-family="Lora" font-style="italic" font-weight="700" font-size="40" fill="${INK}">${d}</text>`;
    s += `<text x="${bx + 80}" y="140" font-family="Manrope" font-size="15" fill="${MUT}">числитель — сколько частей взяли</text><text x="${bx + 80}" y="190" font-family="Manrope" font-size="15" fill="${MUT}">знаменатель — на сколько частей делим</text>`;
    s += `<text x="${bx + 80}" y="222" font-family="Manrope" font-size="15" font-weight="700" fill="${ACC}">≈ ${(n / d).toLocaleString(SP.i18n.locale, { maximumFractionDigits: 3 })} · ${Math.round(n / d * 100)}%</text></svg>`;
    view.innerHTML = s;
  };
  const numerator = SP.slider("Взяли частей", 0, d, 1, n, v => { n = v; draw(); });
  box.append(view, el("div", { class: "wctrl" }, numerator,
    SP.slider("Всего частей", 1, 12, 1, d, v => {
      d = v; numerator.querySelector("input").max = d; numerator.set(Math.min(n, d));
    })));
  draw();
  return box;
};

/** График функции с ползунками параметров.
 *  o: {fn:"k*x+b", params:{k:[-5,5,0.5,1], b:[-5,5,1,0]}, label:"y = kx + b", range:10} */
SP.W.plot = function (o) {
  // o.range: число R (оси от −R до R, масштаб по x и y одинаковый) или отрезок [xmin, xmax] (высота — o.yrange или по самой функции);
  // o.area: [a, b] — закрасить площадь под первым графиком и посчитать интеграл (o.areaSlider — ползунок для b)
  const box = SP.wbox(o.title || "График функции");
  const [cv, c] = SP.canvas(640, 380);
  const vals = {};
  const names = Object.keys(o.params || {});
  names.forEach(k => vals[k] = o.params[k][3]);
  const fns = [].concat(o.fn);
  const fs = fns.map(f => Function(...names, "x", "with(Math){return " + f + "}"));
  const val = (f, x) => { try { return f(...names.map(n => vals[n]), x); } catch (e) { return NaN; } };
  let area = o.area ? o.area.slice() : null;
  const label = el("div", { class: "bigtext" });
  const view = () => {
    if (!Array.isArray(o.range)) { const R = +o.range || 10, hy = R * c.H / c.W; return [-R, R, -hy, hy]; }
    const [x0, x1] = o.range;
    if (o.yrange) return [x0, x1, ...o.yrange];
    let lo = 0, hi = 0;
    for (let i = 0; i <= 120; i++) for (const f of fs) { const y = val(f, x0 + (x1 - x0) * i / 120); if (isFinite(y)) { lo = Math.min(lo, y); hi = Math.max(hi, y); } }
    const pad = (hi - lo) * 0.12 || 1;
    return [x0, x1, lo - pad, hi + pad];
  };
  const integral = (f, a, b) => { const n = 200, h = (b - a) / n; let s = val(f, a) + val(f, b); for (let i = 1; i < n; i++) s += (i % 2 ? 4 : 2) * val(f, a + i * h); return s * h / 3; };
  const draw = () => {
    const W = c.W, Hh = c.H, [x0, x1, y0, y1] = view();
    const X = x => (x - x0) / (x1 - x0) * W, Y = y => Hh - (y - y0) / (y1 - y0) * Hh;
    const xs = x1 - x0, ys = y1 - y0;
    const gx = xs > 30 ? 5 : 1, gy = ys > 30 ? 5 : 1, lx = xs > 20 ? 5 : xs > 8 ? 2 : 1, ly = ys > 20 ? 5 : ys > 8 ? 2 : 1;
    c.clearRect(0, 0, W, Hh);
    c.strokeStyle = GRID; c.lineWidth = 1;
    for (let i = Math.ceil(x0 / gx) * gx; i <= x1; i += gx) { c.beginPath(); c.moveTo(X(i), 0); c.lineTo(X(i), Hh); c.stroke(); }
    for (let i = Math.ceil(y0 / gy) * gy; i <= y1; i += gy) { c.beginPath(); c.moveTo(0, Y(i)); c.lineTo(W, Y(i)); c.stroke(); }
    const ax = Math.min(Math.max(X(0), 0), W), ay = Math.min(Math.max(Y(0), 0), Hh);
    if (area) {
      const [a, b] = area, f = fs[0];
      c.fillStyle = "rgba(76,95,213,.2)"; c.beginPath(); c.moveTo(X(a), Y(0));
      for (let i = 0; i <= 100; i++) { const x = a + (b - a) * i / 100, y = val(f, x); if (isFinite(y)) c.lineTo(X(x), Y(y)); }
      c.lineTo(X(b), Y(0)); c.closePath(); c.fill();
    }
    c.strokeStyle = INK; c.lineWidth = 1.6;
    c.beginPath(); c.moveTo(0, ay); c.lineTo(W, ay); c.moveTo(ax, 0); c.lineTo(ax, Hh); c.stroke();
    c.fillStyle = INK; c.font = "700 13px Manrope"; c.fillText("x", W - 14, ay - 8); c.fillText("y", ax + 8, 14);
    c.font = "11px Manrope"; c.fillStyle = MUT;
    for (let i = Math.ceil(x0 / lx) * lx; i < x1; i += lx) if (i && X(i) > 8) c.fillText(i, X(i) - 4, ay + 14);
    for (let i = Math.ceil(y0 / ly) * ly; i < y1; i += ly) if (i && Y(i) > 10 && Y(i) < Hh - 4) c.fillText(i, ax + 5, Y(i) + 4);
    fs.forEach((f, k) => {
      c.strokeStyle = [ACC, RED, OK, "#f08c00"][k]; c.lineWidth = 3; c.beginPath();
      let pen = false;
      for (let px = 0; px <= W; px += 1) {
        const x = x0 + px / W * xs, y = val(f, x);
        if (!isFinite(y) || y < y0 - ys * 2 || y > y1 + ys * 2) { pen = false; continue; }
        pen ? c.lineTo(px, Y(y)) : c.moveTo(px, Y(y)); pen = true;
      }
      c.stroke();
    });
    let txt = o.label || "";
    names.forEach(n => { txt = txt.replace(new RegExp("\\b" + n + "(?=x|\\b)", "g"), "(" + vals[n] + ")"); });
    if (txt.includes("logₐ")) txt = txt.replace("logₐ x", `log(x)/log(${vals.a})`);
    txt = txt.replace(/\(\+?(-?[\d.]+)\)/g, (m, v) => v.startsWith("-") ? "(" + v + ")" : v).replace(/\+ \(-/g, "− (").replace(/\+ -/g, "− ");
    const en = SP.courseText.english;
    if (en) txt = txt.replaceAll("синий", "blue").replaceAll("красный", "red").replaceAll("зелёный", "green")
      .replace(" и ", " and ").replace("точка", "point").replace("спрос", "demand").replace("предложение", "supply")
      .replace("равновесие в точке", "equilibrium at").replace("симметричны относительно", "reflections across");
    if (vals.a === 1 && fns.includes("log(x)/log(a)")) txt = en
      ? "y = 1. A logarithm with base 1 is undefined."
      : "y = 1. Логарифм по основанию 1 не определён.";
    if (area) {
      const num = n => en ? fmt(n).replace(",", ".") : fmt(n);
      txt += (txt ? " · " : "") + (en ? `area from ${num(area[0])} to ${num(area[1])}` : `площадь от ${num(area[0])} до ${num(area[1])}`) + `: S ≈ ${num(integral(fs[0], ...area))}`;
    }
    label.textContent = txt;
  };
  box.append(cv, label);
  if (names.length) box.append(el("div", { class: "wctrl" }, names.map(n => SP.slider(n + " =", o.params[n][0], o.params[n][1], o.params[n][2], vals[n], v => { vals[n] = v; draw(); }))));
  if (area && o.areaSlider) box.append(el("div", { class: "wctrl" }, SP.slider(SP.courseText.english ? "to b =" : "до b =", area[0] + 0.5, Array.isArray(o.range) ? o.range[1] : +o.range, 0.5, area[1], v => { area[1] = v; draw(); })));
  if (o.note) {
    const note = SP.courseText.english && o.note.startsWith("∫₀ᵇ x² dx")
      ? "∫₀ᵇ x² dx = b³/3. At b = 2 the area is 8/3 ≈ 2.67. At b = 3 it is exactly 9."
      : o.note;
    box.append(el("div", { class: "whint", html: SP.md(note) }));
  }
  draw();
  return box;
};

/** Тригонометрическая окружность: точка бежит по кругу, видны sin и cos. */
SP.W.trig = function (o) {
  const box = SP.wbox(o.title || "Единичная окружность · клик — пауза");
  const [cv, c] = SP.canvas(640, 320);
  box.append(cv);
  let ang = 0;
  const ctl = SP.loop(box, (t, dt) => {
    ang = (ang + dt * 0.6) % (2 * Math.PI);
    const cx = 160, cy = 160, r = 120;
    c.clearRect(0, 0, c.W, c.H);
    c.strokeStyle = GRID; c.lineWidth = 1; c.beginPath(); c.moveTo(20, cy); c.lineTo(300, cy); c.moveTo(cx, 20); c.lineTo(cx, 300); c.stroke();
    c.strokeStyle = INK; c.lineWidth = 2; c.beginPath(); c.arc(cx, cy, r, 0, 2 * Math.PI); c.stroke();
    const px = cx + r * Math.cos(ang), py = cy - r * Math.sin(ang);
    c.fillStyle = "rgba(76,95,213,.12)"; c.beginPath(); c.moveTo(cx, cy); c.arc(cx, cy, 34, 0, -ang, true); c.fill();
    c.strokeStyle = INK; c.lineWidth = 2; c.beginPath(); c.moveTo(cx, cy); c.lineTo(px, py); c.stroke();
    c.strokeStyle = RED; c.lineWidth = 3.5; c.beginPath(); c.moveTo(px, cy); c.lineTo(px, py); c.stroke();
    c.strokeStyle = ACC; c.beginPath(); c.moveTo(cx, cy); c.lineTo(px, cy); c.stroke();
    c.fillStyle = INK; c.beginPath(); c.arc(px, py, 6, 0, 7); c.fill();
    // синусоида справа
    const gx = 330, gw = 290;
    c.strokeStyle = GRID; c.beginPath(); c.moveTo(gx, cy); c.lineTo(gx + gw, cy); c.stroke();
    c.strokeStyle = RED; c.lineWidth = 2.5; c.beginPath();
    for (let i = 0; i <= gw; i++) { const a = i / gw * 2 * Math.PI; const y = cy - r * Math.sin(a); i ? c.lineTo(gx + i, y) : c.moveTo(gx, y); }
    c.stroke();
    const gxp = gx + ang / (2 * Math.PI) * gw;
    c.setLineDash([4, 4]); c.strokeStyle = MUT; c.lineWidth = 1; c.beginPath(); c.moveTo(px, py); c.lineTo(gxp, py); c.stroke(); c.setLineDash([]);
    c.fillStyle = RED; c.beginPath(); c.arc(gxp, py, 5, 0, 7); c.fill();
    const deg = Math.round(ang * 180 / Math.PI);
    c.font = "700 15px Manrope"; c.fillStyle = INK; c.fillText("α = " + deg + "°", 20, 30);
    c.fillStyle = RED; c.fillText("sin α = " + Math.sin(ang).toFixed(2), 20, 300);
    c.fillStyle = ACC; c.fillText("cos α = " + Math.cos(ang).toFixed(2), 170, 300);
    c.fillStyle = MUT; c.font = "13px Manrope"; c.fillText("y = sin x", gx + gw - 60, 30);
  }, { clickPause: true });
  return box;
};

/** Касательная и производная: o: {fn:"x*x/2", d:"x"} */
SP.W.tangent = function (o) {
  const box = SP.wbox(o.title || "Производная — наклон касательной");
  const [cv, c] = SP.canvas(640, 340);
  const f = Function("x", "with(Math){return " + (o.fn || "x*x/4") + "}");
  let x0 = 1;
  const info = el("div", { class: "bigtext" });
  const draw = () => {
    const W = c.W, Hh = c.H, s = 32, X = x => W / 2 + x * s, Y = y => Hh * 0.75 - y * s;
    c.clearRect(0, 0, W, Hh);
    c.strokeStyle = GRID; c.lineWidth = 1;
    for (let i = -10; i <= 10; i++) { c.beginPath(); c.moveTo(X(i), 0); c.lineTo(X(i), Hh); c.stroke(); c.beginPath(); c.moveTo(0, Y(i)); c.lineTo(W, Y(i)); c.stroke(); }
    c.strokeStyle = INK; c.lineWidth = 1.5; c.beginPath(); c.moveTo(0, Y(0)); c.lineTo(W, Y(0)); c.moveTo(X(0), 0); c.lineTo(X(0), Hh); c.stroke();
    c.strokeStyle = ACC; c.lineWidth = 3; c.beginPath();
    for (let px = 0; px <= W; px++) { const x = (px - W / 2) / s; const y = f(x); px ? c.lineTo(px, Y(y)) : c.moveTo(px, Y(y)); }
    c.stroke();
    const h = 1e-4, k = (f(x0 + h) - f(x0 - h)) / (2 * h), y0 = f(x0);
    c.strokeStyle = RED; c.lineWidth = 2.5; c.beginPath(); c.moveTo(X(x0 - 4), Y(y0 - 4 * k)); c.lineTo(X(x0 + 4), Y(y0 + 4 * k)); c.stroke();
    c.fillStyle = RED; c.beginPath(); c.arc(X(x0), Y(y0), 6, 0, 7); c.fill();
    info.innerHTML = `x₀ = ${x0} &nbsp;·&nbsp; f′(x₀) = <span style="color:var(--bad)">${k.toFixed(2)}</span> ${k > 0.01 ? "— функция растёт ↗" : k < -0.01 ? "— функция убывает ↘" : "— вершина (экстремум)"}`;
  };
  box.append(cv, info, el("div", { class: "wctrl" }, SP.slider("x₀ =", -8, 8, 0.5, x0, v => { x0 = v; draw(); })));
  if (o.note) box.append(el("div", { class: "whint", html: SP.md(o.note) }));
  draw();
  return box;
};

/** Треугольник: перетаскиваемые вершины, углы и их сумма; или теорема Пифагора.
 *  o: {mode:'angles'|'pyth'} */
SP.W.triangle = function (o) {
  const mode = o.mode || "angles";
  const box = SP.wbox(o.title || (mode === "pyth" ? "Теорема Пифагора" : "Сумма углов треугольника · тяни вершины"));
  const holder = el("div");
  const info = el("div", { class: "bigtext" });
  box.append(holder, info);
  if (mode === "pyth") {
    let a = 3, b = 4;
    const draw = () => {
      const s = 22, cc = Math.hypot(a, b);
      const ox = 250, oy = 250;
      const A = [ox, oy], B = [ox + a * s, oy], C = [ox, oy - b * s];
      const sq = (p, q, col, lab) => {
        const dx = q[0] - p[0], dy = q[1] - p[1];
        const pts = [p, q, [q[0] + dy, q[1] - dx], [p[0] + dy, p[1] - dx]];
        return `<polygon points="${pts.map(v => v.join(",")).join(" ")}" fill="${col}" fill-opacity=".25" stroke="${col}" stroke-width="2"/><text x="${(pts[0][0] + pts[2][0]) / 2}" y="${(pts[0][1] + pts[2][1]) / 2 + 6}" text-anchor="middle" font-family="Lora" font-style="italic" font-weight="700" font-size="17" fill="${col}">${lab}</text>`;
      };
      // рамка подстраивается под размер квадратов — фигура всегда видна целиком
      const all = [A, B, C, [A[0] + 0, A[1] + a * s], [B[0], B[1] + a * s], [A[0] - b * s, A[1]], [C[0] - b * s, C[1]], [C[0] - (B[1] - C[1]), C[1] - (B[0] - C[0])], [B[0] - (B[1] - C[1]), B[1] - (B[0] - C[0])]];
      const xs = all.map(p => p[0]), ys = all.map(p => p[1]);
      const x0 = Math.min(...xs) - 30, y0 = Math.min(...ys) - 30, w = Math.max(640, Math.max(...xs) - x0 + 30), h = Math.max(360, Math.max(...ys) - y0 + 30);
      holder.innerHTML = `<svg class="fig" viewBox="${x0} ${y0} ${w} ${h}" style="max-height:440px">${sq(B, A, RED, "a² = " + a * a)}${sq(A, C, ACC, "b² = " + b * b)}${sq(C, B, OK, "c² = " + Math.round(cc * cc * 100) / 100)}
        <polygon points="${A} ${B} ${C}" fill="#fff" stroke="${INK}" stroke-width="2.5"/><path d="M${ox + 12} ${oy} V${oy - 12} H${ox}" fill="none" stroke="${INK}"/>
        <text x="${(A[0] + B[0]) / 2}" y="${oy - 8}" text-anchor="middle" font-weight="800" font-family="Manrope" fill="${RED}">a=${a}</text>
        <text x="${ox + 8}" y="${(A[1] + C[1]) / 2}" font-weight="800" font-family="Manrope" fill="${ACC}">b=${b}</text></svg>`;
      info.innerHTML = `a² + b² = c² &nbsp;→&nbsp; ${a * a} + ${b * b} = ${a * a + b * b} &nbsp;→&nbsp; c = √${a * a + b * b} ${Number.isInteger(cc) ? "= " + cc : "≈ " + cc.toFixed(2)}`;
    };
    box.append(el("div", { class: "wctrl" }, SP.slider("a =", 1, 8, 1, a, v => { a = v; draw(); }), SP.slider("b =", 1, 6, 1, b, v => { b = v; draw(); })));
    draw();
    return box;
  }
  const P = [[120, 290], [520, 290], [300, 70]];
  const svg = svgEl("svg", { class: "fig", viewBox: "0 0 640 340" });
  svg.style.touchAction = "none";
  holder.append(svg);
  const ang = (p, q, r) => { const a1 = Math.atan2(q[1] - p[1], q[0] - p[0]), a2 = Math.atan2(r[1] - p[1], r[0] - p[0]); let d = Math.abs(a1 - a2) * 180 / Math.PI; if (d > 180) d = 360 - d; return d; };
  const draw = () => {
    const angs = [ang(P[0], P[1], P[2]), ang(P[1], P[0], P[2]), ang(P[2], P[0], P[1])];
    const cols = [RED, ACC, OK];
    let s = `<polygon points="${P.map(p => p.join(",")).join(" ")}" fill="rgba(76,95,213,.06)" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>`;
    P.forEach((p, i) => {
      const q = P[(i + 1) % 3], r = P[(i + 2) % 3];
      const a1 = Math.atan2(q[1] - p[1], q[0] - p[0]), a2 = Math.atan2(r[1] - p[1], r[0] - p[0]);
      let d = a2 - a1; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI;
      const R = 30, e1 = [p[0] + R * Math.cos(a1), p[1] + R * Math.sin(a1)], e2 = [p[0] + R * Math.cos(a2), p[1] + R * Math.sin(a2)];
      s += `<path d="M${p} L${e1} A${R} ${R} 0 0 ${d > 0 ? 1 : 0} ${e2} Z" fill="${cols[i]}" fill-opacity=".35"/>`;
      const mid = a1 + d / 2;
      s += `<text x="${p[0] + 52 * Math.cos(mid)}" y="${p[1] + 52 * Math.sin(mid) + 5}" text-anchor="middle" font-family="Manrope" font-weight="800" font-size="15" fill="${cols[i]}">${Math.round(angs[i])}°</text>`;
      s += `<circle cx="${p[0]}" cy="${p[1]}" r="10" fill="#fff" stroke="${INK}" stroke-width="2.5" style="cursor:grab" data-i="${i}"/><text x="${p[0]}" y="${p[1] - 16}" text-anchor="middle" font-weight="800" font-family="Manrope" font-size="14">${"ABC"[i]}</text>`;
    });
    svg.innerHTML = s;
    const r = angs.map(Math.round);
    const total = r[0] + r[1] + r[2];
    info.innerHTML = `<span style="color:${RED}">${r[0]}°</span> + <span style="color:${ACC}">${r[1]}°</span> + <span style="color:${OK}">${r[2]}°</span> ${total === 180 ? "=" : "≈"} 180°`;
  };
  svg.addEventListener("pointerdown", e => {
    if (!e.isPrimary || e.button !== 0) return;
    const i = e.target.dataset && e.target.dataset.i; if (i == null) return;
    e.preventDefault();
    const pt = svg.createSVGPoint();
    const move = ev => {
      if (ev.pointerId !== e.pointerId || !svg.isConnected) return;
      pt.x = ev.clientX; pt.y = ev.clientY;
      const p = pt.matrixTransform(svg.getScreenCTM().inverse());
      const x = clamp(Math.round(p.x), 20, 620), y = clamp(Math.round(p.y), 30, 320);
      const [a, b] = P.filter((_, j) => j !== Number(i));
      const twiceArea = Math.abs((x - a[0]) * (b[1] - a[1]) - (y - a[1]) * (b[0] - a[0]));
      if (twiceArea < 15 * Math.hypot(b[1] - a[1], b[0] - a[0])) return;
      P[i] = [x, y]; draw();
    };
    const up = ev => { if (ev.pointerId !== e.pointerId) return; document.removeEventListener("pointermove", move); document.removeEventListener("pointerup", up); document.removeEventListener("pointercancel", up); };
    document.addEventListener("pointermove", move); document.addEventListener("pointerup", up); document.addEventListener("pointercancel", up);
  });
  draw();
  return box;
};

/** Окружность катится и разворачивается: C = 2πr, S = πr² */
SP.W.circle = function (o) {
  const box = SP.wbox(o.title || "Длина окружности · клик — пауза");
  const [cv, c] = SP.canvas(640, 260);
  box.append(cv);
  let r = 1.5;
  const info = el("div", { class: "bigtext" });
  const ctl = SP.loop(box, (t) => {
    const s = 30, R = r * s, base = 220, x0 = 40;
    const C = 2 * Math.PI * R;
    const cyc = 5; const p = clamp((t % cyc) / 3.5, 0, 1);
    c.clearRect(0, 0, c.W, c.H);
    c.strokeStyle = INK; c.lineWidth = 1.5; c.beginPath(); c.moveTo(20, base); c.lineTo(c.W - 10, base); c.stroke();
    for (let i = 0; i * s < c.W - 40; i++) { c.fillStyle = MUT; c.font = "11px Manrope"; c.fillText(i, x0 + i * s - 3, base + 16); c.beginPath(); c.moveTo(x0 + i * s, base - 4); c.lineTo(x0 + i * s, base + 4); c.stroke(); }
    const cx = x0 + C * p, cy = base - R, rot = p * 2 * Math.PI;
    c.strokeStyle = RED; c.lineWidth = 4; c.beginPath(); c.moveTo(x0, base); c.lineTo(cx, base); c.stroke();
    c.strokeStyle = ACC; c.lineWidth = 3; c.beginPath(); c.arc(cx, cy, R, Math.PI / 2 + rot, Math.PI / 2 + 2 * Math.PI); c.stroke();
    c.strokeStyle = RED; c.lineWidth = 4; c.beginPath(); c.arc(cx, cy, R, Math.PI / 2, Math.PI / 2 + rot); c.stroke();
    c.strokeStyle = INK; c.lineWidth = 1.5; c.beginPath(); c.moveTo(cx, cy); c.lineTo(cx + R * Math.cos(-Math.PI / 2 + rot + Math.PI), cy + R * Math.sin(-Math.PI / 2 + rot + Math.PI)); c.stroke();
    c.fillStyle = INK; c.beginPath(); c.arc(cx, cy, 3, 0, 7); c.fill();
    c.font = "italic 700 14px Lora"; c.fillText("r", cx + 4, cy - 6);
    if (p === 1) { c.fillStyle = RED; c.font = "700 15px Manrope"; c.fillText("C ≈ " + (2 * Math.PI * r).toFixed(2), x0 + C / 2 - 30, base - 8 - 2 * R - 10 < 20 ? 30 : base + 36); }
  }, { clickPause: true });
  const upd = () => { info.innerHTML = `r = ${r} &nbsp;→&nbsp; C = 2πr ≈ ${(2 * Math.PI * r).toFixed(2)} &nbsp;·&nbsp; S = πr² ≈ ${(Math.PI * r * r).toFixed(2)}`; };
  box.append(info, el("div", { class: "wctrl" }, SP.slider("Радиус r =", 0.5, 2.5, 0.25, r, v => { r = v; upd(); ctl.redraw(); })));
  upd();
  return box;
};

/** Объёмные фигуры: вращение мышью. o: {shapes:['cube','pyramid',...]} */
SP.W.solid = function (o) {
  const box = SP.wbox(o.title || "Объёмные фигуры · тяни мышью, чтобы вращать");
  const [cv, c] = SP.canvas(640, 340);
  const info = el("div", { class: "winfo" });
  const shapes = {
    cube: { n: "Куб", f: "V = a³ · S = 6a²", v: [[-1, -1, -1], [1, -1, -1], [1, 1, -1], [-1, 1, -1], [-1, -1, 1], [1, -1, 1], [1, 1, 1], [-1, 1, 1]], e: [[0, 1], [1, 2], [2, 3], [3, 0], [4, 5], [5, 6], [6, 7], [7, 4], [0, 4], [1, 5], [2, 6], [3, 7]] },
    box: { n: "Прямоугольный параллелепипед", f: "V = a · b · c", v: [[-1.5, -.8, -1], [1.5, -.8, -1], [1.5, .8, -1], [-1.5, .8, -1], [-1.5, -.8, 1], [1.5, -.8, 1], [1.5, .8, 1], [-1.5, .8, 1]], e: [[0, 1], [1, 2], [2, 3], [3, 0], [4, 5], [5, 6], [6, 7], [7, 4], [0, 4], [1, 5], [2, 6], [3, 7]] },
    pyramid: { n: "Пирамида", f: "V = ⅓ · S осн · h", v: [[-1.2, 1, -1.2], [1.2, 1, -1.2], [1.2, 1, 1.2], [-1.2, 1, 1.2], [0, -1.4, 0]], e: [[0, 1], [1, 2], [2, 3], [3, 0], [0, 4], [1, 4], [2, 4], [3, 4]] },
    prism: { n: "Треугольная призма", f: "V = S осн · h", v: [[-1.2, 1, -1], [1.2, 1, -1], [0, -1, -1], [-1.2, 1, 1], [1.2, 1, 1], [0, -1, 1]], e: [[0, 1], [1, 2], [2, 0], [3, 4], [4, 5], [5, 3], [0, 3], [1, 4], [2, 5]] },
    cylinder: { n: "Цилиндр", f: "V = πr²h · S бок = 2πrh", round: (k) => [Math.cos(k), Math.sin(k)], top: 1, bot: 1 },
    cone: { n: "Конус", f: "V = ⅓πr²h", round: (k) => [Math.cos(k), Math.sin(k)], top: 0, bot: 1 },
    sphere: { n: "Шар", f: "V = ⁴⁄₃πr³ · S = 4πr²", sphere: true },
  };
  // вершины для тел вращения
  for (const k in shapes) {
    const s = shapes[k];
    if (s.round) {
      s.v = []; s.e = []; const N = 32;
      for (let i = 0; i < N; i++) { const [x, z] = s.round(i / N * 2 * Math.PI); s.v.push([x * 1.2, 1.1, z * 1.2]); }
      for (let i = 0; i < N; i++) s.e.push([i, (i + 1) % N]);
      if (s.top) { for (let i = 0; i < N; i++) { const [x, z] = s.round(i / N * 2 * Math.PI); s.v.push([x * 1.2, -1.1, z * 1.2]); } for (let i = 0; i < N; i++) s.e.push([N + i, N + (i + 1) % N]); for (let i = 0; i < N; i += 4) s.e.push([i, N + i]); }
      else { s.v.push([0, -1.5, 0]); for (let i = 0; i < N; i += 4) s.e.push([i, N]); }
    }
    if (s.sphere) {
      s.v = []; s.e = []; const N = 28;
      for (let m = 0; m < 6; m++) { const base = s.v.length; for (let i = 0; i < N; i++) { const a = i / N * 2 * Math.PI, ph = m / 6 * Math.PI; s.v.push([1.4 * Math.cos(a) * Math.cos(ph), 1.4 * Math.sin(a), 1.4 * Math.cos(a) * Math.sin(ph)]); s.e.push([base + i, base + (i + 1) % N]); } }
      for (let p = 1; p < 6; p++) { const base = s.v.length; const y = -1.4 + p * 2.8 / 6, rr = Math.sqrt(1.96 - y * y); for (let i = 0; i < N; i++) { const a = i / N * 2 * Math.PI; s.v.push([rr * Math.cos(a), y, rr * Math.sin(a)]); s.e.push([base + i, base + (i + 1) % N]); } }
    }
  }
  if (SP.courseText.english) {
    shapes.pyramid.f = "V = ⅓ · base area · h";
    shapes.prism.f = "V = base area · h";
    shapes.cylinder.f = "V = πr²h, lateral area = 2πrh";
  }
  const list = o.shapes || Object.keys(shapes);
  let cur = list[0], rx = -0.45, ry = 0.6, drag = false, auto = true, zoom = 95;
  const btns = el("div", { class: "wctrl" }, list.map(k => el("button", { class: "wbtn" + (k === cur ? " on" : ""), text: shapes[k].n, onclick: e => { cur = k; $$(".wbtn", btns).forEach(b => b.classList.remove("on")); e.target.classList.add("on"); info.innerHTML = `<b>${shapes[k].n}</b> &nbsp; ${shapes[k].f}`; } })));
  info.innerHTML = `<b>${shapes[cur].n}</b> &nbsp; ${shapes[cur].f}`;
  SP.loop(box, (t, dt) => {
    if (auto && !drag) ry += dt * 0.5;
    const s = shapes[cur];
    const Q = s.v.map(([x, y, z]) => { let X = x * Math.cos(ry) + z * Math.sin(ry), Z = -x * Math.sin(ry) + z * Math.cos(ry); let Y = y * Math.cos(rx) - Z * Math.sin(rx); Z = y * Math.sin(rx) + Z * Math.cos(rx); const k = 4 / (4 + Z); return [X * k, Y * k, Z]; });
    // фигура всегда целиком в окне: масштаб уменьшается, если вершина подходит к краю (и плавно растёт обратно)
    const ext = Math.max(...Q.map(p => Math.max(Math.abs(p[0]) / (c.W / 2 - 16), Math.abs(p[1]) / (c.H / 2 - 16))));
    const need = Math.min(95, 1 / ext);
    zoom = need < zoom ? need : zoom + (need - zoom) * Math.min(1, dt * 0.8);
    const P = Q.map(([X, Y, Z]) => [c.W / 2 + X * zoom, c.H / 2 + Y * zoom, Z]);
    c.clearRect(0, 0, c.W, c.H);
    c.lineCap = "round";
    for (const [a, b] of s.e) { const back = (P[a][2] + P[b][2]) / 2 > 0.15; c.strokeStyle = back ? "#c9c3b4" : INK; c.lineWidth = back ? 1.5 : 2.6; c.setLineDash(back && !s.sphere ? [5, 5] : []); c.beginPath(); c.moveTo(P[a][0], P[a][1]); c.lineTo(P[b][0], P[b][1]); c.stroke(); }
    c.setLineDash([]);
  });
  cv.style.cursor = "grab"; cv.style.touchAction = "none";
  cv.addEventListener("pointerdown", e => {
    if (!e.isPrimary || e.button !== 0) return;
    drag = true; auto = false; let lx = e.clientX, ly = e.clientY;
    const mv = ev => { if (ev.pointerId !== e.pointerId) return; ry += (ev.clientX - lx) * 0.01; rx += (ev.clientY - ly) * 0.01; lx = ev.clientX; ly = ev.clientY; };
    const up = ev => { if (ev.pointerId !== e.pointerId) return; drag = false; document.removeEventListener("pointermove", mv); document.removeEventListener("pointerup", up); document.removeEventListener("pointercancel", up); };
    document.addEventListener("pointermove", mv); document.addEventListener("pointerup", up); document.addEventListener("pointercancel", up);
  });
  box.append(cv, info, btns);
  return box;
};

/** Весы-уравнение: x + b = c. Убираем одинаковое с обеих сторон. o: {x:4, b:3} */
SP.W.balance = function (o) {
  const box = SP.wbox(o.title || "Уравнение как весы");
  const X = o.x ?? 4; let b = o.b ?? 3; const total = X + b;
  let right = total;
  const view = el("div"), info = el("div", { class: "bigtext" });
  const draw = () => {
    const w = (i, x, y) => `<g transform="translate(${x},${y})"><rect x="-13" y="-26" width="26" height="26" rx="5" fill="#ffa94d" stroke="${INK}" stroke-width="1.5"/><text y="-8" text-anchor="middle" font-weight="800" font-size="12" font-family="Manrope">1</text></g>`;
    let s = `<svg class="fig" viewBox="0 0 640 250"><path d="M320 230 L300 250 H340 Z" fill="${INK}"/><line x1="320" y1="230" x2="320" y2="90" stroke="${INK}" stroke-width="4"/><line x1="90" y1="90" x2="550" y2="90" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>`;
    s += `<line x1="160" y1="90" x2="160" y2="150" stroke="${INK}" stroke-width="1.5"/><line x1="480" y1="90" x2="480" y2="150" stroke="${INK}" stroke-width="1.5"/><path d="M70 150 H250 L235 165 H85 Z" fill="#dee2e6" stroke="${INK}" stroke-width="1.5"/><path d="M390 150 H570 L555 165 H405 Z" fill="#dee2e6" stroke="${INK}" stroke-width="1.5"/>`;
    s += `<g><rect x="80" y="104" width="42" height="46" rx="7" fill="${ACC}" stroke="${INK}" stroke-width="1.5"/><text x="101" y="134" text-anchor="middle" font-family="Lora" font-style="italic" font-weight="700" font-size="22" fill="#fff">x</text></g>`;
    for (let i = 0; i < b; i++) s += w(i, 140 + (i % 4) * 28, 150 - Math.floor(i / 4) * 28);
    for (let i = 0; i < right; i++) s += w(i, 410 + (i % 5) * 28, 150 - Math.floor(i / 5) * 28);
    s += `</svg>`;
    view.innerHTML = s;
    info.innerHTML = b > 0 ? `x + ${b} = ${right}` : `<span style="color:var(--ok)">x = ${right}</span> 🎉`;
  };
  box.append(view, info, el("div", { class: "wctrl", style: { justifyContent: "center" } },
    el("button", { class: "wbtn", text: "Убрать по 1 с обеих сторон", onclick: () => { if (b > 0) { b--; right--; draw(); } } }),
    el("button", { class: "wbtn", text: "Сначала ↺", onclick: () => { b = o.b ?? 3; right = total; draw(); } })),
    el("div", { class: "whint center", text: "Весы остаются в равновесии, если с обеих чаш убрать одинаковый груз." }));
  draw();
  return box;
};

/** Вероятность: бросаем кубик много раз. */
SP.W.dice = function (o) {
  const box = SP.wbox(o.title || "Опыт: бросаем кубик");
  const cnt = [0, 0, 0, 0, 0, 0]; let N = 0, last = 1;
  const view = el("div");
  const draw = () => {
    const faces = ["⚀", "⚁", "⚂", "⚃", "⚄", "⚅"];
    let s = `<svg class="fig" viewBox="0 0 640 240"><text x="70" y="130" font-size="110" text-anchor="middle">${faces[last - 1]}</text>`;
    const mx = Math.max(1, ...cnt);
    cnt.forEach((v, i) => {
      const h = v / mx * 150, x = 170 + i * 75;
      s += `<rect x="${x}" y="${190 - h}" width="50" height="${h}" rx="6" fill="${SP.PALETTE[i]}"/><text x="${x + 25}" y="212" text-anchor="middle" font-family="Manrope" font-weight="800">${i + 1}</text><text x="${x + 25}" y="${185 - h}" text-anchor="middle" font-family="Manrope" font-size="12" fill="${MUT}">${N ? (v / N * 100).toFixed(1) + "%" : ""}</text>`;
    });
    s += `<line x1="160" y1="${190 - 150 * (N ? (N / 6) / mx : 0)}" x2="620" y2="${190 - 150 * (N ? (N / 6) / mx : 0)}" stroke="${RED}" stroke-dasharray="5 5"/><text x="620" y="232" text-anchor="end" font-family="Manrope" font-size="13" fill="${MUT}">Бросков: ${N} · теория: 1/6 ≈ 16,7%</text></svg>`;
    view.innerHTML = s;
  };
  const roll = k => { for (let i = 0; i < k; i++) { last = 1 + (Math.random() * 6 | 0); cnt[last - 1]++; N++; } draw(); };
  box.append(view, el("div", { class: "wctrl" },
    el("button", { class: "wbtn", text: "Бросить 1 раз", onclick: () => roll(1) }), el("button", { class: "wbtn", text: "×10", onclick: () => roll(10) }),
    el("button", { class: "wbtn", text: "×100", onclick: () => roll(100) }), el("button", { class: "wbtn", text: "×1000", onclick: () => roll(1000) }),
    el("button", { class: "wbtn", text: "Сброс", onclick: () => { cnt.fill(0); N = 0; draw(); } })),
    el("div", { class: "whint", text: "Чем больше бросков, тем ближе частоты к теоретической вероятности 1/6 (красная линия)." }));
  draw();
  return box;
};

/** Часы со стрелками. */
SP.W.clock = function (o) {
  const box = SP.wbox(o.title || "Часы · двигай ползунок");
  let m = o.m ?? 9 * 60 + 15;
  const face = el("div"), info = el("div");
  const words = h => ["двенадцать", "час", "два", "три", "четыре", "пять", "шесть", "семь", "восемь", "девять", "десять", "одиннадцать"][h % 12];
  const draw = () => {
    const h = Math.floor(m / 60) % 12, mm = m % 60;
    let s = `<svg class="fig" viewBox="0 0 220 220"><circle cx="110" cy="110" r="100" fill="#fff" stroke="${INK}" stroke-width="4"/>`;
    for (let i = 0; i < 60; i++) { const a = i / 60 * 2 * Math.PI, r1 = i % 5 ? 92 : 84; s += `<line x1="${110 + r1 * Math.sin(a)}" y1="${110 - r1 * Math.cos(a)}" x2="${110 + 97 * Math.sin(a)}" y2="${110 - 97 * Math.cos(a)}" stroke="${INK}" stroke-width="${i % 5 ? 1 : 3}"/>`; }
    for (let i = 1; i <= 12; i++) { const a = i / 12 * 2 * Math.PI; s += `<text x="${110 + 70 * Math.sin(a)}" y="${110 - 70 * Math.cos(a) + 6}" text-anchor="middle" font-family="Manrope" font-weight="800" font-size="17">${i}</text>`; }
    const ah = (h + mm / 60) / 12 * 2 * Math.PI, am = mm / 60 * 2 * Math.PI;
    s += `<line x1="110" y1="110" x2="${110 + 48 * Math.sin(ah)}" y2="${110 - 48 * Math.cos(ah)}" stroke="${RED}" stroke-width="7" stroke-linecap="round"/><line x1="110" y1="110" x2="${110 + 78 * Math.sin(am)}" y2="${110 - 78 * Math.cos(am)}" stroke="${ACC}" stroke-width="4" stroke-linecap="round"/><circle cx="110" cy="110" r="6" fill="${INK}"/></svg>`;
    face.innerHTML = s;
    const H24 = Math.floor(m / 60);
    info.innerHTML = `<div class="bigtext" style="text-align:left">${String(H24).padStart(2, "0")}:${String(mm).padStart(2, "0")}</div>
      <p style="margin:6px 0"><span style="color:var(--bad);font-weight:800">Короткая стрелка</span> показывает часы: ${h || 12}.<br><span style="color:var(--accent);font-weight:800">Длинная стрелка</span> — минуты: ${mm}.</p>
      <p style="margin:0;color:var(--muted)">${mm === 0 ? "Ровно " + words(h) : mm === 30 ? "Половина " + words(h + 1 === 12 ? 12 : h + 1).replace("час", "первого").replace("два", "второго") : mm === 15 ? "Четверть после " + (h || 12) : mm === 45 ? "Без четверти " + ((h + 1) % 12 || 12) : ""}</p>`;
  };
  box.append(el("div", { class: "clock-wrap" }, face, info), el("div", { class: "wctrl" }, SP.slider("Время", 0, 1435, 5, m, v => { m = v; draw(); }, v => "")));
  draw();
  return box;
};

/** Счёт предметами (1–4 класс): o: {a:3, b:2, op:'+'|'-'|'×'|':', item:'🍎'}
 *  «−»: из a убираем b (зачёркнуты); «×»: a предметов повторяем b раз (b групп по a);
 *  «:»: a предметов раздаём поровну в b групп, остаток — отдельно в красной рамке. */
SP.W.apples = function (o) {
  const box = SP.wbox(o.title || "Считаем предметы");
  const op = { "-": "−", "*": "×", "x": "×", "/": ":" }[o.op] || o.op || "+";
  let a = o.a ?? 3, b = o.b ?? 2;
  const it = o.item || "🍎";
  const view = el("div"), info = el("div", { class: "bigtext" });
  const item = (i, extra) => el("span", { text: it, class: extra, style: { animationDelay: i * 0.04 + "s" } });
  const row = n => { const r = el("div", { class: "emoji-row" }); for (let i = 0; i < n; i++) r.append(item(i)); return r; };
  const group = (n, from) => { const g = el("div", { class: "emoji-group" }); for (let i = 0; i < n; i++) g.append(item(from + i)); return g; };
  const draw = () => {
    view.innerHTML = "";
    if (op === "+") {
      const rb = row(b); rb.classList.add("emoji-alt");
      view.append(row(a), el("div", { class: "emoji-sign", text: "+" }), rb);
      info.textContent = `${a} + ${b} = ${a + b}`;
    } else if (op === "−") {
      const r = el("div", { class: "emoji-row" });
      for (let i = 0; i < a; i++) r.append(item(i, i >= a - b ? "gone" : null));
      view.append(r);
      info.textContent = `${a} − ${b} = ${a - b}`;
    } else if (op === "×") {
      const r = el("div", { class: "emoji-row" });
      for (let g = 0; g < b; g++) r.append(group(a, g * a));
      view.append(r);
      info.textContent = b > 1 && b <= 5 ? `${Array(b).fill(a).join(" + ")} = ${a} × ${b} = ${a * b}` : `${a} × ${b} = ${a * b}`;
    } else {
      const q = Math.floor(a / b), rest = a - q * b;
      const r = el("div", { class: "emoji-row" });
      for (let g = 0; g < b; g++) r.append(group(q, g * q));
      if (rest) { const g = group(rest, q * b); g.classList.add("rest"); r.append(g); }
      view.append(r);
      info.textContent = `${a} : ${b} = ${q}` + (rest ? ` (ост. ${rest})` : "");
    }
  };
  const lim = { "+": [[0, 10], [0, 10]], "−": [[1, 12], [0, 12]], "×": [[1, 6], [1, 6]], ":": [[1, 24], [1, 6]] }[op];
  const names = { "+": ["Первое число", "Второе число"], "−": ["Было", "Убираем"], "×": ["В группе", "Сколько раз"], ":": ["Всего", "Сколько групп"] }[op];
  const fix = () => { a = Math.max(lim[0][0], Math.min(lim[0][1], a)); b = Math.max(lim[1][0], Math.min(lim[1][1], b)); if (op === "−" && b > a) b = a; };
  const ctr = (k, i) => el("span", { class: "wlab" }, names[i],
    el("button", { class: "wbtn", text: "−", onclick: () => { k === "a" ? a-- : b--; fix(); draw(); } }),
    el("button", { class: "wbtn", text: "+", onclick: () => { k === "a" ? a++ : b++; fix(); draw(); } }));
  fix();
  box.append(view, info, el("div", { class: "wctrl", style: { justifyContent: "center" } }, ctr("a", 0), ctr("b", 1)));
  draw();
  return box;
};

/** Магазин: выбираем покупки и купюру — считаем стоимость и сдачу.
 *  o: {goods: [["📒", "Тетрадь", 20], …], notes: [50, 100, 200, 500]} */
SP.W.shop = function (o) {
  const box = SP.wbox(o.title || "Магазин · выбирай покупки и купюру");
  const goods = (o.goods || [["📒", "Тетрадь", 20], ["✏️", "Карандаш", 15], ["🍎", "Яблоко", 12], ["🧃", "Сок", 45]]).map(g => ({ e: g[0], t: g[1], p: g[2], n: 0 }));
  goods[0].n = 3;
  const notes = o.notes || [50, 100, 200, 500];
  let paid = 100;
  const list = el("div", { class: "shop-list" }), money = el("div", { class: "shop-notes" }), info = el("div", { class: "shop-info" });
  const draw = () => {
    list.innerHTML = "";
    for (const g of goods) list.append(el("div", { class: "shop-item" + (g.n ? " on" : "") },
      el("span", { class: "shop-e", text: g.e }), el("span", { class: "shop-t" }, el("b", { text: g.t }), el("small", { text: g.p + " р." })),
      el("button", { class: "wbtn", text: "−", onclick: () => { g.n = Math.max(0, g.n - 1); draw(); } }),
      el("b", { class: "shop-n", text: g.n }),
      el("button", { class: "wbtn", text: "+", onclick: () => { g.n = Math.min(9, g.n + 1); draw(); } })));
    money.innerHTML = "";
    for (const v of notes) money.append(el("button", { class: "shop-note" + (v === paid ? " on" : ""), text: v + " р.", onclick: () => { paid = v; draw(); } }));
    const bought = goods.filter(g => g.n), sum = bought.reduce((s, g) => s + g.p * g.n, 0);
    const parts = bought.map(g => g.n > 1 ? `${g.p} × ${g.n}` : String(g.p));
    info.innerHTML = !bought.length ? "<p>Добавь покупки кнопкой «+».</p>"
      : `<p>Стоимость: <b>${parts.join(" + ")} = ${sum} р.</b></p>` + (paid >= sum
        ? `<p>Даём ${paid} р. Сдача: <b class="c-green">${paid} − ${sum} = ${paid - sum} р.</b></p>`
        : `<p>Даём ${paid} р. — <b class="c-red">не хватает ${sum - paid} р.</b> Выбери купюру побольше.</p>`);
  };
  box.append(list, el("div", { class: "shop-pay" }, el("span", { class: "wlab", text: "Платим купюрой:" }), money), info);
  draw();
  return box;
};

/** Таблица умножения: наведи на клетку — увидишь прямоугольник a × b */
SP.W.multtable = function (o) {
  const box = SP.wbox(o.title || "Таблица умножения · наведи на клетку");
  const N = 10;
  const tbl = el("div", { style: { display: "grid", gridTemplateColumns: `repeat(${N + 1}, 1fr)`, gap: "3px", fontWeight: 700, fontSize: "14px", textAlign: "center" } });
  const info = el("div", { class: "bigtext", text: "a × b = ?" });
  const cells = [];
  for (let r = 0; r <= N; r++) for (let c = 0; c <= N; c++) {
    const v = r && c ? r * c : r || c || "×";
    const d = el("div", { text: v, style: { padding: "6px 0", borderRadius: "6px", background: r && c ? "var(--paper)" : "var(--ink)", color: r && c ? "var(--ink)" : "#fff", cursor: "default", transition: ".1s" } });
    if (r && c) d.onmouseenter = () => {
      cells.forEach(([x, rr, cc]) => { if (rr && cc) x.style.background = rr <= r && cc <= c ? (rr === r && cc === c ? "var(--accent)" : "var(--accent-soft)") : "var(--paper)"; if (rr && cc) x.style.color = rr === r && cc === c ? "#fff" : "var(--ink)"; });
      info.innerHTML = `${r} × ${c} = <span style="color:var(--accent)">${r * c}</span> <span style="font-size:15px;color:var(--muted);font-family:var(--font)">(${r} ${plural(r, "ряд", "ряда", "рядов")} по ${c})</span>`;
    };
    cells.push([d, r, c]); tbl.append(d);
  }
  box.append(tbl, info);
  return box;
};

/** Разряды числа: сотни, десятки, единицы. */
SP.W.place = function (o) {
  const box = SP.wbox(o.title || "Разряды числа");
  let n = o.n ?? 247;
  const view = el("div");
  const draw = () => {
    const h = Math.floor(n / 100), t = Math.floor(n / 10) % 10, u = n % 10;
    let s = `<svg class="fig" viewBox="0 0 640 200">`;
    for (let i = 0; i < h; i++) s += `<rect x="${20 + (i % 5) * 34 + Math.floor(i / 5) * 6}" y="${20 + Math.floor(i / 5) * 4}" width="30" height="120" fill="${RED}" fill-opacity=".8" stroke="${INK}" rx="3"/>`;
    for (let i = 0; i < t; i++) s += `<rect x="${250 + i * 18}" y="20" width="14" height="120" fill="${ACC}" fill-opacity=".8" stroke="${INK}" rx="2"/>`;
    for (let i = 0; i < u; i++) s += `<rect x="${450 + (i % 3) * 22}" y="${110 - Math.floor(i / 3) * 22}" width="18" height="18" fill="${OK}" fill-opacity=".85" stroke="${INK}" rx="2"/>`;
    s += `<text x="105" y="180" text-anchor="middle" font-family="Manrope" font-weight="800" fill="${RED}">${h} сот.</text><text x="335" y="180" text-anchor="middle" font-family="Manrope" font-weight="800" fill="${ACC}">${t} дес.</text><text x="490" y="180" text-anchor="middle" font-family="Manrope" font-weight="800" fill="${OK}">${u} ед.</text></svg>`;
    view.innerHTML = s + `<div class="bigtext"><span style="color:${RED}">${h || ""}</span><span style="color:${ACC}">${h || t ? t : ""}</span><span style="color:${OK}">${u}</span> = ${h ? h + "00 + " : ""}${t ? t + "0 + " : ""}${u}</div>`;
  };
  box.append(view, el("div", { class: "wctrl" }, SP.slider("Число", 1, 999, 1, n, v => { n = v; draw(); })));
  draw();
  return box;
};

/** Координатная плоскость: клик ставит точку. */
SP.W.coords = function (o) {
  const box = SP.wbox(o.title || "Координатная плоскость · нажми в любое место");
  const R = 8;
  const svg = svgEl("svg", { class: "fig", viewBox: "0 0 640 400", style: "cursor:crosshair" });
  const info = el("div", { class: "bigtext", text: "A( x ; y )" });
  const s = 22, cx = 320, cy = 200;
  let g = "";
  for (let i = -R * 2; i <= R * 2; i++) { g += `<line x1="${cx + i * s}" y1="0" x2="${cx + i * s}" y2="400" stroke="${GRID}"/>`; }
  for (let i = -R; i <= R; i++) { g += `<line x1="0" y1="${cy + i * s}" x2="640" y2="${cy + i * s}" stroke="${GRID}"/>`; }
  g += `<line x1="0" y1="${cy}" x2="640" y2="${cy}" stroke="${INK}" stroke-width="2"/><line x1="${cx}" y1="0" x2="${cx}" y2="400" stroke="${INK}" stroke-width="2"/><text x="628" y="${cy - 8}" font-family="Manrope" font-weight="800">x</text><text x="${cx + 8}" y="16" font-family="Manrope" font-weight="800">y</text>`;
  for (let i = -6; i <= 6; i += 2) if (i) g += `<text x="${cx + i * s}" y="${cy + 16}" font-size="11" text-anchor="middle" fill="${MUT}">${i}</text><text x="${cx - 12}" y="${cy - i * s + 4}" font-size="11" text-anchor="end" fill="${MUT}">${i}</text>`;
  g += `<text x="${cx + 150}" y="70" font-family="Manrope" font-weight="800" fill="${MUT}" font-size="20">I</text><text x="${cx - 160}" y="70" font-family="Manrope" font-weight="800" fill="${MUT}" font-size="20">II</text><text x="${cx - 160}" y="340" font-family="Manrope" font-weight="800" fill="${MUT}" font-size="20">III</text><text x="${cx + 150}" y="340" font-family="Manrope" font-weight="800" fill="${MUT}" font-size="20">IV</text>`;
  svg.innerHTML = g + `<g id="pt"></g>`;
  svg.addEventListener("click", e => {
    const pt = svg.createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY;
    const p = pt.matrixTransform(svg.getScreenCTM().inverse());
    const x = Math.round((p.x - cx) / s), y = Math.round((cy - p.y) / s);
    svg.querySelector("#pt").innerHTML = `<line x1="${cx + x * s}" y1="${cy}" x2="${cx + x * s}" y2="${cy - y * s}" stroke="${ACC}" stroke-dasharray="4 4"/><line x1="${cx}" y1="${cy - y * s}" x2="${cx + x * s}" y2="${cy - y * s}" stroke="${RED}" stroke-dasharray="4 4"/><circle cx="${cx + x * s}" cy="${cy - y * s}" r="7" fill="${INK}"/><text x="${cx + x * s + 10}" y="${cy - y * s - 10}" font-family="Manrope" font-weight="800">A</text>`;
    info.innerHTML = `A(<span style="color:${ACC}">${x}</span> ; <span style="color:${RED}">${y}</span>) — ${x && y ? (x > 0 ? (y > 0 ? "I" : "IV") : (y > 0 ? "II" : "III")) + " четверть" : "на оси"}`;
  });
  box.append(svg, info);
  return box;
};
