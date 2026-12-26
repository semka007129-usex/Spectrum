/* ==========================================================================
   Виджеты версии 1.5 (вся школьная программа 1–11 класса):
   syllables — слоги, ударение, перенос;  cases — склонение по падежам;  conj — спряжение глагола;
   angle — углы и транспортир;  thermo — термометр;  roman — римские цифры;  pairs — чётные и нечётные;
   chain — цепь питания;  mirror — симметрия и орнамент;  metronome — темп и громкость.
   Файл обёрнут в функцию: константы INK, ACC, RED, OK, MUT объявлены в widgets-math.js — здесь их не объявляем.
   ========================================================================== */
"use strict";
(function () {
  /** Ряд кнопок-переключателей (первая выбрана) */
  const btnRow = (items, onPick, first = 0) => {
    const row = el("div", { class: "wctrl" });
    items.forEach((t, i) => row.append(el("button", {
      class: "wbtn" + (i === first ? " on" : ""), text: t,
      onclick: e => { $$(".wbtn", row).forEach(b => b.classList.remove("on")); e.currentTarget.classList.add("on"); onPick(i); },
    })));
    return row;
  };
  /** Показ при первом появлении на экране */
  const onFirstShow = (box, fn) => SP.onVisible(box, v => { if (v && !box._done) { box._done = true; fn(); } });
  /** Слово с окончанием в рамке (пустая рамка — нулевое окончание) */
  const endBox = (stem, end) => el("span", { class: "cs-w" }, stem, el("span", { class: "cs-end" + (end ? "" : " zero"), html: end || "&nbsp;" }));
  /** Появление элементов по очереди */
  const stagger = (nodes, step = 200) => nodes.forEach((n, i) => setTimeout(() => n.classList.add("on"), 100 + i * step));

  /* ---------- Слоги, ударение и перенос: {words:["ма-*ши-на", "*я-ма"]} ---------- */
  SP.W.syllables = function (o) {
    const en = SP.courseText.english;
    const box = SP.russianBox(o, "Слоги, ударение и перенос · выбери слово", "Syllables, stress and hyphenation · Choose a word");
    const stage = el("div", { class: "syl-stage" }), info = el("div", { class: "winfo" });
    const show = w => {
      const raw = (w === "о-*сень" ? "*о-сень" : w).split("-"), syl = raw.map(s => s.replace("*", "")), st = raw.findIndex(s => s.startsWith("*"));
      const row = el("div", { class: "syl-row" }, syl.map((s, i) => el("span", { class: "syl-chip" + (i === st ? " st" : ""), text: s })));
      const opts = [];
      for (let i = 1; i < syl.length; i++) { const a = syl.slice(0, i).join(""), b = syl.slice(i).join(""); if (a.length > 1 && b.length > 1) opts.push([a, b]); }
      const tr = el("div", { class: "syl-tr" }, el("span", { class: "syl-l", text: en ? "Line breaks" : "Перенос:" }),
        opts.length ? opts.map(([a, b]) => el("span", { class: "syl-opt" }, el("span", { text: a + "-" }), el("span", { text: b }))) : el("span", { class: "syl-no", text: en ? "Keep the word on one line" : "переносить нельзя" }));
      stage.innerHTML = ""; stage.append(row, tr);
      stagger($$(".syl-chip", row), 260);
      info.innerHTML = en
        ? `<b>${syl.join("")}</b> · ${SP.courseText.count(syl.length, "syllable")}, one for each vowel. ` +
          (st >= 0 ? `Stress falls on syllable ${st + 1} (<b>${syl[st]}</b>). ` : "") +
          (opts.length ? "" : syl.length === 1 ? "A one-syllable word cannot be split." : "A line break cannot leave a single letter on either line.")
        : `<b>${syl.join("")}</b>: ${syl.length} ${plural(syl.length, "слог", "слога", "слогов")} — столько же, сколько гласных. ` +
        (st >= 0 ? `Ударный слог — <b>${syl[st]}</b> (${st + 1}-й). ` : "") +
        (opts.length ? "" : syl.length === 1 ? "Слово из одного слога не переносится." : "Одну букву нельзя ни оставлять на строке, ни переносить.");
    };
    box.append(btnRow(o.words.map(w => w.replace(/[-*]/g, "")), i => show(o.words[i])), stage, info);
    onFirstShow(box, () => show(o.words[0]));
    return box;
  };

  /* ---------- Падежи: {words:["мам|а|ы|е|у|ой|е|1-е склонение"]} ----------
     основа | шесть окончаний | пояснение?  Окончание «ь+» — буква остаётся в основе, окончание нулевое (ночь) */
  const CASES = [["Именительный", "кто? что?", "есть"], ["Родительный", "кого? чего?", "нет"], ["Дательный", "кому? чему?", "дам"],
    ["Винительный", "кого? что?", "вижу"], ["Творительный", "кем? чем?", "доволен"], ["Предложный", "о ком? о чём?", "думаю о"]];
  const caseNames = ["Nominative", "Genitive", "Dative", "Accusative", "Instrumental", "Prepositional"];
  const caseNotes = {
    "1-е склонение": "First declension",
    "2-е склонение": "Second declension",
    "3-е склонение": "Third declension",
    "Мужской род: новый дом": "Masculine · новый дом (a new house)",
    "Женский род: новая книга": "Feminine · новая книга (a new book)",
    "Средний род: новое окно": "Neuter · новое окно (a new window)",
    "Разносклоняемое: как 3-е склонение, но в творительном — путём": "Mixed declension · путь follows the third declension except in the instrumental (путём)",
    "На -ие: в предложном падеже окончание -и": "Nouns ending in -ие take -и in the prepositional case",
    "Мягкий вариант: синий дом": "Soft stem · синий дом (a blue house)",
    "Окончание под ударением -ой": "Stressed ending -ой",
    "Как существительное 3-го склонения": "Declines like a third-declension noun",
    "Сорок, девяносто, сто — всего две формы": "Сорок, девяносто and сто have only two forms each",
    "Девяносто: в косвенных падежах -а": "Девяносто takes -а in all cases except the nominative and accusative",
  };
  SP.W.cases = function (o) {
    const en = SP.courseText.english;
    const box = SP.russianBox(o, "Падежи · выбери слово, нажми на строку", "Cases · Choose a word, then select a row");
    const table = el("div", { class: "cs-tab" }), info = el("div", { class: "winfo" });
    const parse = s => { const p = s.split("|"), stem = p[0]; return { note: p[7] || "", forms: p.slice(1, 7).map(e => e.endsWith("+") ? [stem + e.slice(0, -1), ""] : [stem, e]) }; };
    const words = o.words.map(parse);
    const show = w => {
      table.innerHTML = "";
      const rows = CASES.map(([name, q, help], i) => {
        const n = en ? caseNames[i] : name;
        const form = w.forms[i].join("");
        if (i === 5 && /^[аоуиэ]/i.test(form)) help = "думаю об";
        const r = el("div", { class: "cs-row", onclick: () => {
          $$(".cs-row", table).forEach(x => x.classList.toggle("sel", x === r));
          info.innerHTML = en
            ? `<b>${n} case</b> · Questions <b>${q}</b> · Example <b>${help} ${form}</b> · Ending <b>${w.forms[i][1] ? "-" + w.forms[i][1] : "zero"}</b>`
            : `<b>${n} падеж</b> — вопросы <b>${q}</b>. Слово-помощник: «${help} ${w.forms[i].join("")}». Окончание: <b>${w.forms[i][1] ? "-" + w.forms[i][1] : "нулевое"}</b>.`;
        } }, el("span", { class: "cs-n" }, el("b", { text: n }), el("small", { text: q })), el("span", { class: "cs-h", text: help }), endBox(...w.forms[i]));
        table.append(r); return r;
      });
      stagger(rows, 170);
      info.innerHTML = en
        ? (w.note ? `<b>${caseNotes[w.note] || SP.i18n.translate(w.note)}.</b> ` : "") +
          "The box marks the ending. Select a row to see how the ending changes with the case."
        : (w.note ? `<b>${w.note}.</b> ` : "") + "Окончание в рамке — именно оно меняется при склонении. Нажми на строку, чтобы узнать подробнее.";
    };
    box.append(btnRow(words.map(w => w.forms[0].join("")), i => show(words[i])), table, info);
    onFirstShow(box, () => show(words[0]));
    return box;
  };

  /* ---------- Спряжение: {verbs:["чита|ть|1|ю|ешь|ет|ем|ете|ют|пояснение?"]} ----------
     основа | суффикс неопределённой формы | спряжение (1/2) | окончания: я, ты, он, мы, вы, они */
  SP.W.conj = function (o) {
    const en = SP.courseText.english;
    const box = SP.russianBox(o, "Спряжение глагола · выбери глагол", "Verb conjugation · Choose a verb");
    const stage = el("div"), info = el("div", { class: "winfo" });
    const verbs = o.verbs.map(s => { const p = s.split("|"); return { stem: p[0], inf: p[1], k: p[2], ends: p.slice(3, 9), note: p[9] || "" }; });
    const PERS = [["1-е", "я", "мы"], ["2-е", "ты", "вы"], ["3-е", "он (она)", "они"]];
    const show = v => {
      const grid = el("div", { class: "cj-grid" }, el("span", { class: "cj-c h" }), el("span", { class: "cj-c h", text: en ? "Singular" : "Единственное число" }), el("span", { class: "cj-c h", text: en ? "Plural" : "Множественное число" }));
      const cells = [];
      PERS.forEach(([p, s1, s2], i) => {
        const a = el("span", { class: "cj-c f" }, el("small", { text: s1 + " " }), endBox(v.stem, v.ends[i])), b = el("span", { class: "cj-c f" }, el("small", { text: s2 + " " }), endBox(v.stem, v.ends[i + 3]));
        grid.append(el("span", { class: "cj-c p", text: en ? ["1st person", "2nd person", "3rd person"][i] : p + " лицо" }), a, b); cells.push(a, b);
      });
      stage.innerHTML = "";
      stage.append(el("div", { class: "cj-head" }, el("span", { class: "cj-inf", text: v.stem + v.inf }), el("span", { class: "cj-k k" + v.k, text: en ? (v.k === "1" ? "First" : "Second") + " conjugation" : (v.k === "1" ? "I" : "II") + " спряжение" })), grid);
      stagger(cells, 140);
      if (en) {
        const note = {
          "смотреть": "**Смотреть** is an exception. It ends in **-еть** and belongs to the **second conjugation**.",
          "колоть": "**Колоть** ends in **-оть** and belongs to the **first conjugation**.",
        }[v.stem + v.inf];
        info.innerHTML = SP.md(note || (v.k === "1"
          ? "**First conjugation** · The endings are **-ешь, -ет, -ем, -ете, -ут (-ют)**. For verbs with unstressed endings, most infinitives ending in a suffix other than **-ить** belong to this group."
          : "**Second conjugation** · The endings are **-ишь, -ит, -им, -ите, -ат (-ят)**. With unstressed endings this includes verbs in **-ить** (except брить and стелить) and eleven exceptions: гнать, держать, дышать, слышать, смотреть, видеть, ненавидеть, обидеть, терпеть, вертеть, зависеть."), false);
        return;
      }
      info.innerHTML = SP.md(v.note || (v.k === "1"
        ? "**I спряжение**: окончания **-ешь, -ет, -ем, -ете, -ут (-ют)**. Сюда относятся все глаголы, кроме глаголов на **-ить** и 11 исключений."
        : "**II спряжение**: окончания **-ишь, -ит, -им, -ите, -ат (-ят)**. Сюда относятся глаголы на **-ить** (кроме брить, стелить) и 11 исключений: гнать, держать, дышать, слышать, смотреть, видеть, ненавидеть, обидеть, терпеть, вертеть, зависеть."));
    };
    box.append(btnRow(verbs.map(v => v.stem + v.inf), i => show(verbs[i])), stage, info);
    onFirstShow(box, () => show(verbs[0]));
    return box;
  };

  /* ---------- Угол и транспортир: {value: 45} ---------- */
  SP.W.angle = function (o) {
    const box = SP.wbox(o.title || "Угол · потяни красную точку или двигай ползунок");
    let a = o.value != null ? o.value : 45;
    const W0 = 440, H0 = 240, cx = 220, cy = 214, R = 160;
    const holder = el("div", { class: "ang-svg" }), info = el("div", { class: "winfo" });
    const kind = a => SP.courseText.english
      ? a === 0 ? ["zero angle", MUT, "the two rays coincide"]
        : a < 90 ? ["acute angle", OK, "greater than 0° and less than 90°"]
        : a === 90 ? ["right angle", ACC, "exactly 90°, like the corner of a page"]
        : a < 180 ? ["obtuse angle", "#f08c00", "greater than 90° and less than 180°"]
        : ["straight angle", RED, "the rays point in opposite directions along a straight line"]
      : a === 0 ? ["нулевой угол", MUT, "лучи совпадают"] : a < 90 ? ["острый угол", OK, "меньше прямого: от 0° до 90°"] : a === 90 ? ["прямой угол", ACC, "ровно 90° — как уголок тетради"]
      : a < 180 ? ["тупой угол", "#f08c00", "больше прямого, но меньше развёрнутого: от 90° до 180°"] : ["развёрнутый угол", RED, "180° — лучи лежат на одной прямой"];
    const P = (d, r) => { const t = d * Math.PI / 180; return [cx + r * Math.cos(t), cy - r * Math.sin(t)]; };
    const draw = () => {
      const [name, col, d] = kind(a), [x, y] = P(a, R), [lx, ly] = P(a / 2, 70);
      let s = `<svg class="fig" viewBox="0 0 ${W0} ${H0}"><path d="M${cx - R - 14} ${cy} A${R + 14} ${R + 14} 0 0 1 ${cx + R + 14} ${cy} Z" fill="#f3f0e8" stroke="#e4e0d6"/>`;
      for (let g = 0; g <= 180; g += 10) { const [x1, y1] = P(g, R + 14), [x2, y2] = P(g, g % 30 ? R + 6 : R); s += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${MUT}"/>`; if (g % 30 === 0) { const [tx, ty] = P(g, R - 12); s += `<text x="${tx}" y="${ty + 4}" font-size="11" text-anchor="middle" fill="${MUT}">${g}</text>`; } }
      if (a === 90) s += `<path d="M${cx + 26} ${cy} V${cy - 26} H${cx}" fill="none" stroke="${col}" stroke-width="3"/>`;
      else if (a > 0) { const [ax, ay] = P(a, 44); s += `<path d="M${cx} ${cy} L${cx + 44} ${cy} A44 44 0 0 0 ${ax} ${ay} Z" fill="${col}" fill-opacity=".18" stroke="${col}" stroke-width="2.5"/>`; }
      s += `<line x1="${cx}" y1="${cy}" x2="${cx + R + 10}" y2="${cy}" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>`;
      s += `<line x1="${cx}" y1="${cy}" x2="${x}" y2="${y}" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>`;
      s += `<circle cx="${cx}" cy="${cy}" r="5" fill="${INK}"/><circle cx="${x}" cy="${y}" r="10" fill="${RED}" stroke="#fff" stroke-width="3" style="cursor:grab"/>`;
      if (a > 12) s += `<text x="${lx}" y="${ly + 5}" font-size="17" font-weight="800" text-anchor="middle" fill="${col}">${a}°</text>`;
      holder.innerHTML = s + `</svg>`;
      info.innerHTML = `<b style="color:${col}">${a}° — ${name}</b>: ${d}.`;
    };
    const sl = SP.slider("Градусы", 0, 180, 1, a, v => { a = v; draw(); }, v => v + "°");
    const setFromPointer = e => {
      const sv = holder.firstChild, r = sv.getBoundingClientRect(), k = W0 / r.width;
      const px = (e.clientX - r.left) * k - cx, py = cy - (e.clientY - r.top) * k;
      let d = Math.round(Math.atan2(py, px) * 180 / Math.PI); if (d < 0) d = px > 0 ? 0 : 180;
      sl.set(clamp(d, 0, 180));
    };
    let drag = false;
    holder.addEventListener("pointerdown", e => { drag = true; holder.setPointerCapture(e.pointerId); setFromPointer(e); });
    holder.addEventListener("pointermove", e => { if (drag) setFromPointer(e); });
    holder.addEventListener("lostpointercapture", () => { drag = false; });
    box.append(holder, el("div", { class: "wctrl" }, sl, ...[30, 45, 90, 120, 180].map(v => el("button", { class: "wbtn", text: v + "°", onclick: () => sl.set(v) }))), info);
    draw();
    return box;
  };

  /* ---------- Термометр: {min:-40, max:50, value:20, marks:[[36.6, "температура тела"]]} ---------- */
  SP.W.thermo = function (o) {
    const min = o.min != null ? o.min : -40, max = o.max != null ? o.max : 50;
    let t = o.value != null ? o.value : 20;
    const box = SP.wbox(o.title || "Термометр · двигай ползунок");
    const fig = el("div", { class: "th-fig" }), val = el("div", { class: "th-val" }), info = el("div", { class: "winfo" });
    const Y = v => 250 - (v - min) / (max - min) * 220;
    const step = max - min > 60 ? 10 : 5;
    const word = n => { n = Math.abs(n); return n + " " + plural(n, "градус", "градуса", "градусов"); };
    const describe = t => t <= -20 ? "сильный мороз" : t < 0 ? "мороз, вода превращается в лёд" : t === 0 ? "вода замерзает и лёд тает" : t <= 10 ? "прохладно" : t <= 20 ? "тепло" : t <= 30 ? "жарко" : t < 100 ? "очень жарко" : "кипит вода";
    const draw = () => {
      const c = t < 0 ? "#1c7ed6" : RED;
      let s = `<svg class="fig" viewBox="0 0 ${SP.courseText.english ? 335 : 260} 290"><rect x="30" y="22" width="24" height="240" rx="12" fill="#fff" stroke="${INK}" stroke-width="2"/>`;
      for (let v = Math.ceil(min / step) * step; v <= max; v += step) s += `<line x1="54" y1="${Y(v)}" x2="${v === 0 ? 72 : 64}" y2="${Y(v)}" stroke="${v === 0 ? INK : MUT}" stroke-width="${v === 0 ? 2 : 1}"/><text x="${v === 0 ? 76 : 68}" y="${Y(v) + 4}" font-size="12" fill="${v === 0 ? INK : MUT}" font-weight="${v === 0 ? 800 : 400}">${v > 0 ? "+" + v : v < 0 ? "−" + -v : 0}</text>`;
      for (const [v, n] of o.marks || []) if (v >= min && v <= max) s += `<line x1="98" y1="${Y(v)}" x2="112" y2="${Y(v)}" stroke="${ACC}" stroke-width="2"/><text x="116" y="${Y(v) + 4}" font-size="11.5" fill="${ACC}">${n}</text>`;
      s += `<rect x="36" y="${Y(t)}" width="12" height="${262 - Y(t)}" rx="6" fill="${c}" style="transition:all .2s"/><circle cx="42" cy="266" r="18" fill="${c}" stroke="${INK}" stroke-width="2"/></svg>`;
      fig.innerHTML = s;
      val.textContent = (t > 0 ? "+" + t : t < 0 ? "−" + -t : "0") + " °C"; val.style.color = c;
      info.innerHTML = SP.i18n.language === "en"
        ? `<b>${val.textContent}</b> — ${SP.i18n.translate(describe(t))}.`
        : `<b>${t > 0 ? "Плюс " + word(t) + " (" + word(t) + " тепла)" : t < 0 ? "Минус " + word(t) + " (" + word(t) + " мороза)" : "Ноль градусов"}</b> — ${describe(t)}.`;
    };
    box.append(el("div", { class: "th-wrap" }, fig, val), el("div", { class: "wctrl" }, SP.slider("Температура", min, max, 1, t, v => { t = v; draw(); }, v => (v > 0 ? "+" : v < 0 ? "−" : "") + Math.abs(v) + " °C")), info);
    draw();
    return box;
  };

  /* ---------- Римские цифры: {n: 24} ---------- */
  const ROM = [[1000, "M"], [900, "CM"], [500, "D"], [400, "CD"], [100, "C"], [90, "XC"], [50, "L"], [40, "XL"], [10, "X"], [9, "IX"], [5, "V"], [4, "IV"], [1, "I"]];
  SP.toRoman = n => { let s = ""; for (const [v, r] of ROM) while (n >= v) { s += r; n -= v; } return s; };
  SP.W.roman = function (o) {
    let n = o.n || 24;
    const box = SP.wbox(o.title || "Римские цифры · введи число от 1 до 3999");
    const syms = el("div", { class: "rm-syms" }, [["I", 1], ["V", 5], ["X", 10], ["L", 50], ["C", 100], ["D", 500], ["M", 1000]].map(([r, v]) => el("span", null, el("b", { text: r }), el("small", { text: v }))));
    const big = el("div", { class: "rm-big" }), parts = el("div", { class: "rm-parts" }), info = el("div", { class: "winfo" });
    const inp = el("input", { type: "number", min: 1, max: 3999, value: n, class: "rm-inp" });
    const draw = () => {
      big.textContent = SP.toRoman(n);
      const ds = []; let p = 1000;
      for (let m = n; p >= 1; p /= 10) { const d = Math.floor(m / p) * p; m -= d; if (d) ds.push(d); }
      parts.innerHTML = ""; parts.append(...ds.map(d => el("span", null, el("b", { text: SP.toRoman(d) }), el("small", { text: d }))));
      info.innerHTML = SP.courseText.english
        ? `<b>${n}</b> = ${ds.join(" + ")} → <b>${SP.toRoman(n)}</b>. Subtract a smaller numeral before a larger one (IV = 5 − 1). Add it after a larger one (VI = 5 + 1). A numeral may occur at most three times in a row.`
        : `<b>${n}</b> = ${ds.join(" + ")} → <b>${SP.toRoman(n)}</b>. Меньшая цифра <b>перед</b> большей вычитается (IV = 5 − 1), <b>после</b> неё — прибавляется (VI = 5 + 1). Одна цифра подряд — не больше трёх раз.`;
    };
    const set = v => { n = clamp(Math.round(+v || 1), 1, 3999); inp.value = n; draw(); };
    inp.addEventListener("input", () => { if (inp.value !== "") { n = clamp(Math.round(+inp.value || 1), 1, 3999); draw(); } });
    inp.addEventListener("change", () => set(inp.value));
    box.append(syms, el("div", { class: "wctrl" }, el("span", { class: "wlab", text: "Число:" }), inp, el("button", { class: "wbtn", text: "−1", onclick: () => set(n - 1) }), el("button", { class: "wbtn", text: "+1", onclick: () => set(n + 1) }),
      el("button", { class: "wbtn", text: "Случайное", onclick: () => set(1 + Math.floor(Math.random() * 2100)) }), el("button", { class: "wbtn", text: "Этот год", onclick: () => set(new Date().getFullYear()) })), big, parts, info);
    draw();
    return box;
  };

  /* ---------- Чётные и нечётные: {n: 7, item: "🧦"} ---------- */
  SP.W.pairs = function (o) {
    let n = o.n || 7;
    const box = SP.wbox(o.title || "Чётное или нечётное · разложи по парам");
    const stage = el("div", { class: "pr-stage" }), info = el("div", { class: "winfo" });
    const draw = () => {
      stage.innerHTML = "";
      for (let i = 0; i < n; i += 2) stage.append(el("span", { class: "pr-pair" + (i + 1 < n ? "" : " odd") }, el("i", { text: o.item || "🧦" }), i + 1 < n ? el("i", { text: o.item || "🧦" }) : null));
      const k = Math.floor(n / 2);
      info.innerHTML = SP.courseText.english
        ? `<b>${n}</b> = ${k} ${k === 1 ? "pair" : "pairs"}` + (n % 2 ? ` and one left over → <b style="color:${RED}">odd</b>.` : ` with none left over → <b style="color:${OK}">even</b>.`) + " Even numbers end in 0, 2, 4, 6 or 8."
        : `<b>${n}</b> = ${k} ${plural(k, "пара", "пары", "пар")}` + (n % 2 ? ` и ещё 1 без пары → число <b style="color:${RED}">нечётное</b>.` : ` без остатка → число <b style="color:${OK}">чётное</b>.`) + " Чётные числа оканчиваются на 0, 2, 4, 6, 8.";
    };
    box.append(stage, el("div", { class: "wctrl" }, SP.slider("Сколько предметов", 1, 20, 1, n, v => { n = v; draw(); })), info);
    draw();
    return box;
  };

  /* ---------- Цепь питания: {items:[["🌿","Трава","растение-производитель…"], …], note} ---------- */
  SP.W.chain = function (o) {
    const box = SP.wbox(o.title || "Цепь питания · нажми на звено");
    const row = el("div", { class: "ch-row" }), info = el("div", { class: "winfo", html: SP.md(o.note || "Стрелка показывает, **кто кого ест**, — по ней переходят вещества и энергия.") });
    const nodes = [];
    o.items.forEach(([em, name, d], i) => {
      if (i) row.append(el("span", { class: "ch-arr" }, el("i")));
      const n = el("button", { class: "ch-node", onclick: () => { nodes.forEach(x => x.classList.toggle("sel", x === n)); info.innerHTML = SP.md(`**${name}** — ${d}`); } }, el("span", { class: "ch-em", text: em }), el("span", { class: "ch-t", text: name }));
      nodes.push(n); row.append(n);
    });
    box.append(row, info);
    onFirstShow(box, () => stagger(nodes, 350));
    return box;
  };

  /* ---------- Симметрия и орнамент: {mode:"v"|"4", size:10} ---------- */
  const COLORS = ["#e03131", "#f08c00", "#fab005", "#2f9e44", "#1c7ed6", "#7048e8", "#1e2230"];
  const SAMPLE = {
    v: [".....", "aa..k", "abaak", "abbak", ".aaak", ".ccak", "cddck", "cdcck", ".cc.k", "....."],
    4: ["....a", "..b.a", ".b.ca", "..ccd", "aaadd"],
  };
  SP.W.mirror = function (o) {
    const mode = String(o.mode || "v"), N = o.size || 10;
    const box = SP.wbox(o.title || (mode === "4" ? "Узор с двумя осями симметрии · рисуй мышкой" : "Ось симметрии · рисуй мышкой по одну сторону"));
    let color = COLORS[0], down = false;
    const cells = [];
    const grid = el("div", { class: "mr-grid" + (mode === "4" ? " m4" : ""), style: { gridTemplateColumns: `repeat(${N}, 1fr)` } });
    for (let i = 0; i < N * N; i++) { const c = el("span", { "data-i": i }); cells.push(c); grid.append(c); }
    const set = (r, c, col) => { const cc = cells[r * N + c]; cc.style.background = col || ""; };
    const paint = (i, col) => {
      const r = Math.floor(i / N), c = i % N;
      const pts = [[r, c], [r, N - 1 - c]];
      if (mode === "4") pts.push([N - 1 - r, c], [N - 1 - r, N - 1 - c]);
      pts.forEach(([y, x]) => set(y, x, col));
    };
    grid.addEventListener("pointerdown", e => { const t = e.target.closest("[data-i]"); if (!t) return; down = true; t.releasePointerCapture?.(e.pointerId); paint(+t.dataset.i, color); e.preventDefault(); });
    grid.addEventListener("pointerover", e => { const t = e.target.closest("[data-i]"); if (down && t) paint(+t.dataset.i, color); });
    const up = () => { down = false; };
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up);
    SP.onLeave(() => {
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", up);
    });
    const clear = () => cells.forEach(c => { c.style.background = ""; });
    const sample = () => {
      clear();
      const map = { a: COLORS[0], b: COLORS[2], c: COLORS[4], d: COLORS[3], k: COLORS[6] };
      SAMPLE[mode === "4" ? 4 : "v"].forEach((line, r) => [...line].forEach((ch, c) => { if (map[ch]) paint(r * N + c, map[ch]); }));
    };
    const sw = el("div", { class: "mr-pal" }, COLORS.map((col, i) => el("button", { class: "mr-sw" + (i ? "" : " on"), style: { background: col }, title: "Цвет", onclick: e => { color = col; $$(".mr-sw", sw).forEach(b => b.classList.toggle("on", b === e.currentTarget)); } })),
      el("button", { class: "mr-sw er", title: "Ластик", text: "⌫", onclick: e => { color = ""; $$(".mr-sw", sw).forEach(b => b.classList.toggle("on", b === e.currentTarget)); } }));
    box.append(el("div", { class: "mr-wrap" }, grid), el("div", { class: "wctrl" }, sw, el("button", { class: "wbtn", text: "Пример", onclick: sample }), el("button", { class: "wbtn", text: "Очистить", onclick: clear })),
      el("div", { class: "whint", text: mode === "4" ? "Каждая клетка отражается сразу в четыре четверти — так получаются снежинки и орнаменты." : "Каждая клетка отражается относительно оси симметрии (синяя линия) — как в зеркале." }));
    onFirstShow(box, sample);
    return box;
  };

  /* ---------- Метроном: темп и громкость {bpm: 90} ---------- */
  const TEMPI = [[60, "Ларго", "очень медленно, широко"], [76, "Адажио", "медленно, спокойно"], [108, "Анданте", "не спеша, «шагом»"], [120, "Модерато", "умеренно"], [168, "Аллегро", "быстро, весело"], [999, "Престо", "очень быстро"]];
  const DYN = [["pp", "пианиссимо — очень тихо", 0.06], ["p", "пиано — тихо", 0.16], ["mf", "меццо-форте — не очень громко", 0.35], ["f", "форте — громко", 0.6], ["ff", "фортиссимо — очень громко", 0.95]];
  SP.W.metronome = function (o) {
    const box = SP.wbox(o.title || "Метроном · темп и громкость");
    let bpm = o.bpm || 90, vol = DYN[2][2], on = false, beat = 0, timer = 0, ac = null;
    const dots = el("div", { class: "mt-dots" }, [0, 1, 2, 3].map(() => el("i")));
    const tname = el("div", { class: "mt-name" }), dname = el("div", { class: "whint", text: "Динамика: " + DYN[2][1] });
    const click = strong => {
      ac = ac || new AudioContext();
      const t = ac.currentTime, osc = ac.createOscillator(), g = ac.createGain();
      osc.type = "triangle"; osc.frequency.value = strong ? 1320 : 880;
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.004); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.09);
      osc.connect(g).connect(ac.destination); osc.start(t); osc.stop(t + 0.1);
    };
    const stop = () => { SP.audio.foreground(box, false); on = false; clearTimeout(timer); btn.textContent = "▶ Включить"; $$("i", dots).forEach(d => d.classList.remove("on")); };
    const tick = () => {
      if (!on) return;
      if (!document.body.contains(box)) return stop();
      const k = beat % 4; $$("i", dots).forEach((d, i) => d.classList.toggle("on", i === k));
      click(k === 0); beat++; timer = setTimeout(tick, 60000 / bpm);
    };
    const btn = el("button", { class: "wbtn", text: "▶ Включить", onclick: () => { if (on) return stop(); on = true; SP.audio.foreground(box, true); beat = 0; btn.textContent = "■ Стоп"; tick(); } });
    SP.onLeave(() => { stop(); ac?.close(); });
    const upd = () => { const [, n, d] = TEMPI.find(x => bpm < x[0]); tname.innerHTML = `<b>${n}</b> — ${d} <small>(${bpm} ударов в минуту)</small>`; };
    box.append(el("div", { class: "mt-stage" }, dots, tname),
      el("div", { class: "wctrl" }, btn, SP.slider("Темп", 40, 208, 1, bpm, v => { bpm = v; upd(); }, v => v)),
      btnRow(DYN.map(d => d[0]), i => { vol = DYN[i][2]; dname.textContent = "Динамика: " + DYN[i][1]; if (!on) click(true); }, 2), dname);
    upd();
    return box;
  };

  /* ---------- Колокольные звоны: колокола звучат (синтез) и раскачиваются {} ---------- */
  const BELLS = [["Большой", 98, 72], ["Средний", 147, 58], ["Подзвонный", 220, 46], ["Зазвонный", 330, 36], ["Малый", 440, 28]];
  const RINGS = [
    ["Благовест", "мерные удары в один большой колокол — созывают к службе", [0, 2.2, 4.4, 6.6].map(t => [0, t])],
    ["Перебор", "по одному удару в каждый колокол от малого к большому, затем во все сразу", [4, 3, 2, 1, 0].map((b, k) => [b, k * 0.9]).concat([0, 1, 2, 3, 4].map(b => [b, 5]))],
    ["Перезвон", "по нескольку ударов в каждый колокол — от большого к малому", [0, 1, 2, 3, 4].flatMap(b => [0, 1, 2].map(k => [b, b * 1.5 + k * 0.42]))],
    ["Трезвон", "праздничный звон во все колокола — три раза с перерывами", [0, 3.4, 6.8].flatMap(s => [[0, s], [0, s + 1.4], [1, s + 0.7], [1, s + 2.1], ...[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(k => [3 + (k % 2), s + k * 0.26]), ...[0, 1, 2, 3].map(k => [2, s + 0.35 + k * 0.6])])],
  ];
  SP.W.bells = function (o) {
    const box = SP.wbox(o.title || "Колокольные звоны · нажми на колокол");
    let ac = null, timers = [];
    const sounding = new Map();
    const ring = i => {
      ac = ac || new AudioContext();
      const f = BELLS[i][1], t = ac.currentTime, dur = 1.6 + (4 - i) * 0.7;
      const out = ac.createGain(); out.gain.value = 0.16; out.connect(ac.destination);
      SP.audio.foreground(out, true);
      sounding.set(out, setTimeout(() => { out.disconnect(); SP.audio.foreground(out, false); sounding.delete(out); }, dur * 1000));
      // колокольный тембр: «гул» на октаву ниже, основной тон, малая терция, квинта, октава и негармоничные обертоны
      [[0.5, 0.5], [1, 1], [1.19, 0.6], [1.5, 0.45], [2, 0.7], [2.52, 0.3], [3, 0.2]].forEach(([r, a]) => {
        const osc = ac.createOscillator(), g = ac.createGain();
        osc.type = "sine"; osc.frequency.value = f * r;
        g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(a, t + 0.008); g.gain.exponentialRampToValueAtTime(0.0001, t + (r > 1.6 ? dur / 2 : dur));
        osc.connect(g).connect(out); osc.start(t); osc.stop(t + dur);
      });
      const b = bells[i]; b.classList.remove("swing"); void b.offsetWidth; b.classList.add("swing");
    };
    const stop = () => {
      timers.forEach(clearTimeout); timers = [];
      for (const [out, timer] of sounding) {
        clearTimeout(timer);
        out.disconnect();
        SP.audio.foreground(out, false);
      }
      sounding.clear();
    };
    SP.onLeave(() => { stop(); ac?.close(); });
    const bells = BELLS.map(([n, , s], i) => el("button", { class: "bl-bell", title: n, onclick: () => ring(i), html: `<svg viewBox="0 0 60 64" width="${s}" height="${Math.round(s * 64 / 60)}"><path d="M30 4 C18 4 14 14 14 26 C14 40 10 48 4 54 H56 C50 48 46 40 46 26 C46 14 42 4 30 4 Z" fill="#c79a3a" stroke="#8a6a1f" stroke-width="2"/><circle cx="30" cy="58" r="5" fill="#8a6a1f"/></svg><small>${n}</small>` }));
    const info = el("div", { class: "winfo", text: "Нажимай на колокола или выбери звон." });
    const play = k => {
      stop();
      const [n, d, seq] = RINGS[k]; info.innerHTML = `<b>${n}</b> — ${d}`;
      seq.forEach(([i, s]) => timers.push(setTimeout(() => { if (document.body.contains(box)) ring(i); }, s * 1000)));
    };
    box.append(el("div", { class: "bl-row" }, bells), btnRow(RINGS.map(r => r[0]), play, -1), info);
    return box;
  };

  /* ---------- Календарь: месяцы, дни недели, праздники, подсчёт дней между датами {} ---------- */
  const MON = ["январь", "февраль", "март", "апрель", "май", "июнь", "июль", "август", "сентябрь", "октябрь", "ноябрь", "декабрь"];
  const MON_G = ["января", "февраля", "марта", "апреля", "мая", "июня", "июля", "августа", "сентября", "октября", "ноября", "декабря"];
  const WD = ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"], WDF = ["понедельник", "вторник", "среда", "четверг", "пятница", "суббота", "воскресенье"];
  const SEASON = ["зима", "зима", "весна", "весна", "весна", "лето", "лето", "лето", "осень", "осень", "осень", "зима"];
  const HOLI = { "1-1": "Новый год", "1-7": "Рождество Христово", "2-23": "День защитника Отечества", "3-8": "Международный женский день",
    "4-12": "День космонавтики", "5-1": "Праздник Весны и Труда", "5-9": "День Победы", "6-1": "День защиты детей", "6-12": "День России",
    "9-1": "День знаний", "11-4": "День народного единства", "12-12": "День Конституции России", "12-31": "Канун Нового года" };
  SP.W.calendar = function (o) {
    const box = SP.wbox(o.title || "Календарь · листай месяцы и нажимай на дни");
    const now = new Date();
    let y = now.getFullYear(), m = now.getMonth(), mode = 0, pickA = null;
    const cap = s => s[0].toUpperCase() + s.slice(1);
    const nDays = (yy, mm) => new Date(yy, mm + 1, 0).getDate();
    const leap = yy => (yy % 4 === 0 && yy % 100 !== 0) || yy % 400 === 0;
    const utc = d => Date.UTC(d.getFullYear(), d.getMonth(), d.getDate());
    const same = (a, b) => utc(a) === utc(b);
    const fmtD = d => `${d.getDate()} ${MON_G[d.getMonth()]} ${d.getFullYear()} г.`;
    const head = el("div", { class: "cal-head" }), grid = el("div", { class: "cal-grid" });
    const info = el("div", { class: "winfo", html: "Нажми на любой день. <span class=\"c-red\">Красным</span> отмечены выходные и праздники, сегодняшний день обведён." });
    const click = dt => {
      const h = HOLI[(dt.getMonth() + 1) + "-" + dt.getDate()];
      if (!mode) {
        const doy = Math.round((utc(dt) - Date.UTC(dt.getFullYear(), 0, 1)) / 864e5) + 1, total = leap(dt.getFullYear()) ? 366 : 365;
        info.innerHTML = `<b>${cap(WDF[(dt.getDay() + 6) % 7])}, ${fmtD(dt)}</b>` + (h ? ` — <span class="c-red">${h}</span>` : "") +
          `<br>Это ${doy}-й день года; до конца года — ${total - doy} ${plural(total - doy, "день", "дня", "дней")}.` + (same(dt, now) ? " Это сегодня!" : "");
      } else if (!pickA) {
        pickA = dt; info.innerHTML = `Первый день: <b>${fmtD(dt)}</b>. Теперь нажми на второй день (можно перелистнуть месяц).`;
      } else {
        const n = Math.round(Math.abs(utc(dt) - utc(pickA)) / 864e5);
        info.innerHTML = `От <b>${fmtD(pickA)}</b> до <b>${fmtD(dt)}</b> — <b>${n} ${plural(n, "день", "дня", "дней")}</b>` + (n >= 7 ? ` (${Math.floor(n / 7)} ${plural(Math.floor(n / 7), "неделя", "недели", "недель")}` + (n % 7 ? ` и ${n % 7} ${plural(n % 7, "день", "дня", "дней")})` : ")") : "") + ".";
        pickA = null;
      }
      draw();
    };
    const draw = () => {
      const nd = nDays(y, m);
      head.innerHTML = "";
      head.append(el("button", { class: "wbtn", text: "‹", title: "Предыдущий месяц", onclick: () => { if (--m < 0) { m = 11; y--; } draw(); } }),
        el("div", { class: "cal-title", html: `<b>${cap(MON[m])} ${y}</b><small>${nd} ${plural(nd, "день", "дня", "дней")} · ${SEASON[m]}${m === 1 ? (leap(y) ? " · високосный год" : " · невисокосный год") : ""}</small>` }),
        el("button", { class: "wbtn", text: "›", title: "Следующий месяц", onclick: () => { if (++m > 11) { m = 0; y++; } draw(); } }));
      grid.innerHTML = "";
      WD.forEach((w, i) => grid.append(el("div", { class: "cal-wd" + (i > 4 ? " we" : ""), text: w })));
      for (let i = 0; i < (new Date(y, m, 1).getDay() + 6) % 7; i++) grid.append(el("div"));
      for (let d = 1; d <= nd; d++) {
        const dt = new Date(y, m, d), wd = (dt.getDay() + 6) % 7, h = HOLI[(m + 1) + "-" + d];
        grid.append(el("button", { class: "cal-d" + (wd > 4 ? " we" : "") + (h ? " hol" : "") + (same(dt, now) ? " today" : "") + (pickA && same(dt, pickA) ? " sel" : ""), text: d, title: h || "", onclick: () => click(dt) }));
      }
    };
    const modes = btnRow(["Какой это день?", "Сколько дней между датами?"], i => { mode = i; pickA = null; info.innerHTML = i ? "Нажми на первый день, затем на второй." : "Нажми на любой день."; draw(); });
    draw();
    box.append(head, grid, modes, info);
    return box;
  };

  // новые подписи тоже подгоняются по ширине (защита от вылезающего текста)
  SP.FIT_SEL += ", .ch-t, .cs-n b, .syl-opt span, .bl-bell small";
})();
