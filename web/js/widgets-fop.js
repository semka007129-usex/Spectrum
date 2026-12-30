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
      const row = el("div", { class: "syl-row" }, syl.map((s, i) => el("span", { class: "syl-chip" + (i === st ? " st" : ""), text: i===st?s.replace(/[аеёиоуыэюя]/i,v=>v+"́"):s })));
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
    "Девяносто: в именительном и винительном падежах -о, в остальных -а": "Девяносто takes -а in all cases except the nominative and accusative",
  };
  SP.W.cases = function (o) {
    const en = SP.courseText.english;
    const box = SP.russianBox(o, "Падежи · выбери слово, нажми на строку", "Cases · Choose a word, then select a row");
    const table = el("div", { class: "cs-tab" }), info = el("div", { class: "winfo" });
    const parse = s => { const p = s.split("|"), stem = p[0]; return { note: p[7] || "", forms: p.slice(1, 7).map(e => e.endsWith("+") ? [stem + e.slice(0, -1), ""] : [stem, e]) }; };
    const words = o.words.map(parse);
    // Keep the head noun in view. For these inanimate examples the masculine
    // and neuter accusative match the nominative.
    const contexts = {
      новый: ["какой? какого? какому? какой? каким? о_каком?", "дом дома дому дом домом доме"],
      новая: ["какая? какой? какой? какую? какой? о_какой?", "книга книги книге книгу книгой книге"],
      новое: ["какое? какого? какому? какое? каким? о_каком?", "окно окна окну окно окном окне"],
    };
    contexts.синий = contexts.большой = contexts.новый;
    const counts = ["сколько? скольких? скольким? сколько? сколькими? о_скольких?", "книг книг книгам книг книгами книгах"];
    for (const word of ["пять", "сорок", "девяносто"]) contexts[word] = counts;
    info.setAttribute("aria-live", "polite");
    const show = w => {
      table.replaceChildren();
      const context = contexts[w.forms[0].join("")];
      const rows = CASES.map(([name, q, help], i) => {
        const n = en ? caseNames[i] : name;
        const form = w.forms[i].join(""), ending = w.forms[i][1];
        const noun = context ? " " + context[1].split(" ")[i] : "";
        if (context) q = context[0].split(" ")[i].replace("_", " ");
        if (i === 2) help = "рад";
        if (i === 5 && /^[аоуиэ]/i.test(form)) help = "думаю об";
        const r = el("button", { type: "button", class: "cs-row", "aria-pressed": "false", onclick: () => {
          $$(".cs-row", table).forEach(x => {
            x.classList.toggle("sel", x === r);
            x.setAttribute("aria-pressed", String(x === r));
          });
          const suffix = ending ? "-" + ending : en ? "zero" : "нулевое";
          info.innerHTML = en
            ? `<b>${n} case</b> · <b>${q}</b> · <span lang="ru">${help} <b>${form}</b>${noun}</span> · Ending of ${form} <b>${suffix}</b>`
            : `<b>${n} падеж</b> · <b>${q}</b> · ${help} <b>${form}</b>${noun} · Окончание в слове «${form}» <b>${suffix}</b>`;
        } }, el("span", { class: "cs-n" }, el("b", { text: n }), el("small", { lang: "ru", text: q })),
          el("span", { class: "cs-h", lang: "ru", text: help }),
          el("span", { class: "cs-example", lang: "ru" }, endBox(...w.forms[i]), noun));
        table.append(r); return r;
      });
      stagger(rows, 100);
      info.innerHTML = en
        ? (w.note ? `<b>${caseNotes[w.note] || SP.i18n.translate(w.note)}.</b> ` : "") +
          "The box marks the ending. An empty box means a zero ending. Select a row to see an example."
        : (w.note ? `<b>${w.note}.</b> ` : "") + "В рамке выделено окончание. Пустая рамка показывает нулевое окончание. Выбери строку и прочитай пример.";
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
      const tips = {
        играть: ["Сравни **игра́ешь** и **игра́ют**. Личные окончания безударные. Инфинитив **игра́ть** подсказывает I спряжение.",
          "Compare **игра́ешь** and **игра́ют**. The personal endings are unstressed. The infinitive **игра́ть** points to the first conjugation."],
        говорить: ["В формах **говори́шь** и **говоря́т** личные окончания ударные. По ним узнаём II спряжение. Проверять по инфинитиву здесь не нужно.",
          "The stressed endings in **говори́шь** and **говоря́т** show that this verb belongs to the second conjugation. There is no need to check the infinitive."],
        смотреть: ["**Смотре́ть** — исключение. Хотя инфинитив оканчивается на **-еть**, пишем **смо́тришь**, **смо́трят**. Это II спряжение.",
          "**Смотре́ть** is an exception. Its infinitive ends in **-еть**, yet **смо́тришь** and **смо́трят** show the second conjugation."],
        клеить: ["**Кле́ить** оканчивается на **-ить**. Личные окончания безударные. Это II спряжение. Пишем **кле́ишь**, **кле́ят**.",
          "The personal endings are unstressed. The infinitive **кле́ить** ends in **-ить**. Use the second conjugation, **кле́ишь** and **кле́ят**."],
        сеять: ["У глагола **се́ять** безударные личные окончания. Инфинитив на **-ять** подсказывает I спряжение. Пишем **се́ешь**, **се́ют**.",
          "The personal endings of **се́ять** are unstressed. The infinitive in **-ять** points to the first conjugation, **се́ешь** and **се́ют**."],
        колоть: ["**Коло́ть** — глагол I спряжения. В форме **колю́** ударение падает на окончание. Для проверки других форм обратись к инфинитиву на **-оть**. Пишем **ко́лешь**, **ко́лют**.",
          "**Коло́ть** belongs to the first conjugation. The ending is stressed in **колю́**. For the other forms, check the infinitive in **-оть**. Write **ко́лешь** and **ко́лют**."],
      };
      const tip = tips[v.stem + v.inf]?.[en ? 1 : 0];
      info.innerHTML = SP.md(tip || (en ? SP.i18n.translate(v.note) : v.note), false);
    };
    box.append(btnRow(verbs.map(v => v.stem + v.inf), i => show(verbs[i])), stage, info);
    onFirstShow(box, () => show(verbs[0]));
    return box;
  };

  /* ---------- Угол и транспортир: {value: 45} ---------- */
  SP.W.angle = function (o) {
    const box = SP.wbox(o.title || (SP.courseText.english ? "Angle · drag the red point or move the slider" : "Угол · потяни красную точку или двигай ползунок"));
    let a = o.value != null ? o.value : 45;
    const W0 = 440, H0 = 240, cx = 220, cy = 214, R = 160;
    const holder = el("div", { class: "ang-svg",translate:"no" }), info = el("div", { class: "winfo",translate:"no",role:"status" });
    const kind = a => SP.courseText.english
      ? a === 0 ? ["zero angle", MUT, "the two rays coincide"]
        : a < 90 ? ["acute angle", OK, "greater than 0° and less than 90°"]
        : a === 90 ? ["right angle", ACC, "exactly 90°, like the corner of a page"]
        : a < 180 ? ["obtuse angle", "#f08c00", "greater than 90° and less than 180°"]
        : ["straight angle", RED, "the rays point in opposite directions along a straight line"]
      : a === 0 ? ["нулевой угол", MUT, "лучи совпадают"] : a < 90 ? ["острый угол", OK, "больше 0° и меньше 90°"] : a === 90 ? ["прямой угол", ACC, "ровно 90° — как уголок тетради"]
      : a < 180 ? ["тупой угол", "#f08c00", "больше 90° и меньше 180°"] : ["развёрнутый угол", RED, "лучи направлены в противоположные стороны по одной прямой"];
    const P = (d, r) => { const t = d * Math.PI / 180; return [cx + r * Math.cos(t), cy - r * Math.sin(t)]; };
    const draw = () => {
      const [name, col, d] = kind(a), [x, y] = P(a, R), [lx, ly] = P(a / 2, 90);
      let s = `<svg class="fig" viewBox="0 0 ${W0} ${H0}"><path d="M${cx - R - 14} ${cy} A${R + 14} ${R + 14} 0 0 1 ${cx + R + 14} ${cy} Z" fill="#f3f0e8" stroke="#e4e0d6"/>`;
      for (let g = 0; g <= 180; g += 10) { const [x1, y1] = P(g, R + 14), [x2, y2] = P(g, g % 30 ? R + 6 : R); s += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${MUT}"/>`; if (g % 30 === 0) { const [tx, ty] = P(g, R + 31); s += `<text x="${tx}" y="${ty + 4}" font-size="11" text-anchor="middle" fill="${MUT}">${g}</text>`; } }
      if (a === 90) s += `<path d="M${cx + 26} ${cy} V${cy - 26} H${cx}" fill="none" stroke="${col}" stroke-width="3"/>`;
      else if (a > 0) { const [ax, ay] = P(a, 44); s += `<path d="M${cx} ${cy} L${cx + 44} ${cy} A44 44 0 0 0 ${ax} ${ay} Z" fill="${col}" fill-opacity=".18" stroke="${col}" stroke-width="2.5"/>`; }
      s += `<line x1="${cx}" y1="${cy}" x2="${cx + R + 10}" y2="${cy}" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>`;
      s += `<line x1="${cx}" y1="${cy}" x2="${x}" y2="${y}" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>`;
      s += `<circle cx="${cx}" cy="${cy}" r="5" fill="${INK}"/><circle cx="${x}" cy="${y}" r="10" fill="${RED}" stroke="#fff" stroke-width="3" style="cursor:grab"/>`;
      if (a > 22) s += `<text x="${lx}" y="${ly + 5}" font-size="17" font-weight="800" text-anchor="middle" fill="${col}">${a}°</text>`;
      holder.innerHTML = s + `</svg>`;
      info.innerHTML = `<b style="color:${col}">${a}° — ${name}</b>: ${d}.`;
    };
    const sl = SP.slider(SP.courseText.english?"Degrees":"Градусы", 0, 180, 1, a, v => { a = v; draw(); }, v => v + "°");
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
  // Monthly air temperature normals, 1991–2020. JMA ClimatView stations
  // 27612, 37171, 24959, 24688 and 31960, in that order. Values in °C.
  SP.W.climateStations = function () {
    const stations = [
      ["Москва, ВДНХ","Moscow, VDNKh",[-6.2,-5.9,-0.7,6.9,13.6,17.3,19.7,17.6,11.9,5.8,-0.5,-4.4]],
      ["Сочи, Адлер","Sochi, Adler",[5.9,6.3,8.7,12.2,16.8,21.2,23.8,24.4,20.6,16.1,10.9,7.5]],
      ["Якутск","Yakutsk",[-36.8,-32.9,-19.2,-3.8,8,17.1,19.8,15.6,6.4,-6.9,-25.9,-36.9]],
      ["Оймякон","Oymyakon",[-45.6,-42.2,-30.4,-12.6,3.6,12.7,15.3,10.9,2.5,-13.6,-34.4,-45]],
      ["Владивосток","Vladivostok",[-11.9,-8.1,-1.5,5.3,10,13.8,18.1,20,16.3,9.3,-0.7,-9.2]]
    ];
    const en=SP.courseText.english;
    const loc=(ru,eng)=>en?eng:ru;
    const months=loc("Январь Февраль Март Апрель Май Июнь Июль Август Сентябрь Октябрь Ноябрь Декабрь",
      "January February March April May June July August September October November December").split(" ");
    const fmt=v=>Math.abs(v).toLocaleString(SP.i18n.locale,{minimumFractionDigits:1,maximumFractionDigits:1});
    const temp=v=>(v>0?"+":v<0?"−":"")+fmt(v)+" °C";
    const box=SP.wbox(loc("Средние температуры по месяцам · 1991–2020","Monthly mean temperatures · 1991–2020"));
    box.setAttribute("translate","no");
    const graph=el("div",{class:"station-graph"});
    const report=el("div",{class:"winfo","aria-live":"polite","aria-atomic":"true"});
    const month=el("input",{type:"range",min:1,max:12,value:1,step:1});
    const selected=el("b");
    let place=0;
    const buttons=btnRow(stations.map(s=>s[+en]),i=>{place=i;draw();});
    const X=i=>104+43*i, Y=t=>109-3*t;
    const draw=()=>{
      const i=+month.value-1, row=stations[place], t=row[2], v=t[i], city=row[+en];
      const min=Math.min(...t),max=Math.max(...t);
      const colour=v<0?"#1668ab":"#b4422f";
      const label=city+" · "+months[i]+" · "+temp(v);
      Array.from(buttons.children).forEach((b,j)=>b.setAttribute("aria-pressed",j===place));
      selected.textContent=months[i];
      month.setAttribute("aria-valuetext",months[i]);
      const dots=t.map((value,j)=>X(j)+","+Y(value)).join(" ");
      let lines="";
      for(let deg=-50;deg<=30;deg+=10) {
        const y=Y(deg);
        lines+='<path d="M47 '+y+'H601" stroke="'+(deg===0?"#5f7386":"#d2dee6")+'" stroke-width="'+(deg===0?1.6:1)+'"/>'+
          '<text x="77" y="'+(y+5)+'" text-anchor="end" fill="#435364" font-size="13" stroke="#f8fbff" stroke-width="4" paint-order="stroke">'+(deg<0?"−"+(-deg):deg>0?"+"+deg:0)+'</text>';
      }
      graph.innerHTML='<svg class="fig" viewBox="0 0 612 293" role="img" aria-label="'+label+'">'+
        '<rect width="612" height="293" rx="14" fill="#f8fbff"/>'+
        '<rect x="'+(X(i)-18)+'" y="7" width="36" height="280" rx="8" fill="#dfebfa"/>'+lines+
        '<rect x="18" y="10" width="20" height="258" rx="10" fill="white" stroke="#526778" stroke-width="2"/>'+
        '<rect class="station-level" x="22" y="'+Y(v)+'" width="12" height="'+(272-Y(v))+'" rx="2" fill="'+colour+'"/>'+
        '<circle cx="28" cy="271" r="13" fill="'+colour+'" stroke="#526778" stroke-width="2"/>'+
        '<text x="63" y="283" fill="#30465b" font-size="14">°C</text>'+
        '<polyline points="'+dots+'" fill="none" stroke="#236a93" stroke-width="3.5" stroke-linejoin="round"/>'+
        t.map((value,j)=>'<circle class="station-dot" cx="'+X(j)+'" cy="'+Y(value)+'" r="'+(i===j?7:4.5)+'" stroke="white" stroke-width="1.8" fill="'+(i===j?colour:"#236a93")+'"/>'+
          '<text x="'+X(j)+'" y="281" font-size="14" text-anchor="middle" fill="#243f58" font-weight="'+(i===j?800:500)+'">'+(j+1)+'</text>'+
          '<rect data-month="'+(j+1)+'" x="'+(X(j)-21.5)+'" y="0" width="43" height="293" fill="transparent" style="cursor:pointer"/>').join("")+'</svg>';
      report.replaceChildren(el("b",{text:label}),el("div",{text:
        loc("Холоднее всего","Coldest")+" · "+months[t.indexOf(min)]+" ("+temp(min)+"). "+
        loc("Теплее всего","Warmest")+" · "+months[t.indexOf(max)]+" ("+temp(max)+"). "+
        loc("Годовая амплитуда","Annual range")+" · "+fmt(max-min)+" °C."}));
    };
    graph.addEventListener("click",e=>{
      const n=e.target.getAttribute("data-month");
      if (n) {month.value=n;draw();}
    });
    month.addEventListener("input",draw);
    const caption=loc("Месяц","Month");
    month.setAttribute("aria-label",caption);
    box.append(buttons,graph,el("div",{class:"wctrl"},el("label",null,caption,month,selected)),report,
      el("div",{class:"whint",text:loc(
        "Выбери станцию и месяц. Сравни январь и июль, а затем найди самый тёплый месяц. Источник данных — ClimatView Японского метеорологического агентства.",
        "Choose a station and a month. Compare January with July, then find the warmest month. Data from ClimatView, Japan Meteorological Agency.")}));
    draw();
    return box;
  };

  SP.W.thermo = function (o) {
    const min = o.min != null ? o.min : -40, max = o.max != null ? o.max : 50;
    let t = o.value != null ? o.value : 20;
    const box = SP.wbox(o.title || "Термометр · двигай ползунок");
    const fig = el("div", { class: "th-fig" }), val = el("div", { class: "th-val" }), info = el("div", { class: "winfo" });
    const Y = v => 250 - (v - min) / (max - min) * 220;
    const step = max - min > 60 ? 10 : 5;
    const word = n => { n = Math.abs(n); return n + " " + plural(n, "градус", "градуса", "градусов"); };
    const describe = t => SP.courseText.english
      ? t < 0 ? "below zero on the Celsius scale" : t > 0 ? "above zero on the Celsius scale" : "the usual freezing point of pure water"
      : t < 0 ? "ниже нуля по шкале Цельсия" : t > 0 ? "выше нуля по шкале Цельсия" : "температура замерзания чистой воды в обычных условиях";
    const draw = () => {
      const c = t < 0 ? "#1c7ed6" : RED;
      let s = `<svg class="fig" viewBox="0 0 ${SP.courseText.english ? 350 : 332} 290"><rect x="30" y="22" width="24" height="240" rx="12" fill="#fff" stroke="${INK}" stroke-width="2"/>`;
      const minor = step / 5;
      for (let v = Math.ceil(min / minor) * minor; v <= max; v += minor) {
        if (v % step !== 0) s += `<line x1="54" y1="${Y(v)}" x2="59" y2="${Y(v)}" stroke="${MUT}" stroke-width="1"/>`;
      }
      for (let v = Math.ceil(min / step) * step; v <= max; v += step) s += `<line x1="54" y1="${Y(v)}" x2="${v === 0 ? 72 : 64}" y2="${Y(v)}" stroke="${v === 0 ? INK : MUT}" stroke-width="${v === 0 ? 2 : 1}"/><text x="${v === 0 ? 76 : 68}" y="${Y(v) + 4}" font-size="12" fill="${v === 0 ? INK : MUT}" font-weight="${v === 0 ? 800 : 400}">${v > 0 ? "+" + v : v < 0 ? "−" + -v : 0}</text>`;
      for (const [v, n] of o.marks || []) if (v >= min && v <= max) s += `<line x1="98" y1="${Y(v)}" x2="112" y2="${Y(v)}" stroke="${ACC}" stroke-width="2"/><text x="116" y="${Y(v) + 4}" font-size="11.5" fill="${ACC}">${n}</text>`;
      s += `<rect x="36" y="${Y(t)}" width="12" height="${262 - Y(t)}" rx="1" fill="${c}" style="transition:all .2s"/><circle cx="42" cy="266" r="18" fill="${c}" stroke="${INK}" stroke-width="2"/></svg>`;
      fig.innerHTML = s;
      val.textContent = (t > 0 ? "+" + t : t < 0 ? "−" + -t : "0") + " °C"; val.style.color = c;
      info.innerHTML = SP.i18n.language === "en"
        ? `<b>${val.textContent}</b> — ${describe(t)}.`
        : `<b>${t > 0 ? "Плюс " + word(t) + " (" + word(t) + " тепла)" : t < 0 ? "Минус " + word(t) + " (" + word(t) + " мороза)" : "Ноль градусов"}</b> — ${describe(t)}.`;
    };
    box.append(el("div", { class: "th-wrap" }, fig, val), el("div", { class: "wctrl" }, SP.slider("Температура", min, max, 1, t, v => { t = v; draw(); }, v => (v > 0 ? "+" : v < 0 ? "−" : "") + Math.abs(v) + " °C")), info);
    draw();
    return box;
  };

  /* ---------- Римские цифры: {n: 24} ---------- */
  const ROM = [[1000, "M"], [900, "CM"], [500, "D"], [400, "CD"], [100, "C"], [90, "XC"], [50, "L"], [40, "XL"], [10, "X"], [9, "IX"], [5, "V"], [4, "IV"], [1, "I"]];
  SP.toRoman = n => { let s = ""; for (const [v, r] of ROM) while (n >= v) { s += r; n -= v; } return s; };
  SP.W.roman = function(o) {
    const en=SP.courseText.english;
    const box=SP.wbox(o.title||(en?"Roman numerals · enter a number from 1 to 3,999":"Римские цифры · введи число от 1 до 3999"));
    box.setAttribute("translate","no");
    const symbols=el("div",{class:"rm-syms"},ROM.filter(([,sym])=>sym.length===1).reverse().map(([n,sym])=>
      el("span",null,el("b",{text:sym}),el("small",{text:n}))));
    const big=el("div",{class:"rm-big"}),parts=el("div",{class:"rm-parts"}),info=el("div",{class:"winfo",role:"status"});
    const inp=el("input",{type:"number",min:1,max:3999,step:1,value:o.n??24,class:"rm-inp","aria-label":en?"Number":"Число"});
    const set=n=>{inp.value=n;draw();};
    const less=el("button",{class:"wbtn",text:"−1",onclick:()=>set(inp.valueAsNumber-1)});
    const more=el("button",{class:"wbtn",text:"+1",onclick:()=>set(inp.valueAsNumber+1)});
    function draw(){
      const n=inp.valueAsNumber;
      const valid=Number.isInteger(n)&&n>=1&&n<=3999;
      inp.setAttribute("aria-invalid",String(!valid));
      less.disabled=!valid||n===1;
      more.disabled=!valid||n===3999;
      parts.replaceChildren();
      if(!valid){
        big.textContent="—";
        info.textContent=en?"Enter a whole number from 1 to 3,999.":"Введи целое число от 1 до 3999.";
        return;
      }
      big.textContent=SP.toRoman(n);
      const ds=[1000,100,10,1].map(p=>Math.floor(n/p)%10*p).filter(Boolean);
      for(const d of ds)parts.append(el("span",null,el("b",{text:SP.toRoman(d)}),el("small",{text:d})));
      const lines=[...big.textContent.matchAll(/IV|IX|XL|XC|CD|CM/g)].map(([pair])=>{
        const values=[...pair].map(letter=>ROM.find(([,sym])=>sym===letter)[0]);
        return pair+" = "+values[1]+" − "+values[0]+" = "+(values[1]-values[0]);
      });
      const lead=lines.length?lines.join(". ")+".":big.textContent.length===1?
        (en?"This number needs just one symbol.":"Для этого числа нужен один знак."):en?"Here the symbols are in descending order or repeated. Add their values.":
        "Здесь знаки идут от большего к меньшему или повторяются. Сложи их значения.";
      info.innerHTML="<b>"+n+"</b>"+(ds.length>1?" = "+ds.join(" + "):"")+" → <b>"+big.textContent+"</b>. "+lead+
        (en?" The six subtraction pairs are IV, IX, XL, XC, CD and CM.":" Вычитание используют в шести парах — IV, IX, XL, XC, CD и CM.");
    }
    inp.oninput=draw;
    box.append(symbols,el("div",{class:"wctrl"},el("span",{class:"wlab",text:en?"Number":"Число"}),inp,less,more,
      el("button",{class:"wbtn",text:en?"Random":"Случайное",onclick:()=>set(1+Math.floor(Math.random()*3999))}),
      el("button",{class:"wbtn",text:en?"This year":"Этот год",onclick:()=>set(new Date().getFullYear())})),big,parts,info);
    draw();
    return box;
  };

  /* ---------- Чётные и нечётные: {n: 7, item: "🧦"} ---------- */
  SP.W.pairs = function (o) {
    let n = o.n ?? 7;
    const box = SP.wbox(o.title || (SP.courseText.english ? "Even or odd · make pairs" : "Чётное или нечётное · разложи по парам"));
    const stage = el("div", { class: "pr-stage" }), info = el("div", { class: "winfo", role:"status", translate:"no" });
    const draw = () => {
      stage.innerHTML = "";
      for (let i = 0; i < n; i += 2) stage.append(el("span", { class: "pr-pair" + (i + 1 < n ? "" : " odd") }, el("i", { text: o.item || "🧦" }), i + 1 < n ? el("i", { text: o.item || "🧦" }) : null));
      const k = Math.floor(n / 2);
      info.innerHTML = SP.courseText.english
        ? `<b>${n}</b> = ${k} ${k === 1 ? "pair" : "pairs"}` + (n % 2 ? ` and one left over → <b style="color:${RED}">odd</b>.` : ` with none left over → <b style="color:${OK}">even</b>.`) + " Even numbers end in 0, 2, 4, 6 or 8."
        : `<b>${n}</b> = ${k} ${plural(k, "пара", "пары", "пар")}` + (n % 2 ? ` и ещё 1 без пары → число <b style="color:${RED}">нечётное</b>.` : ` без остатка → число <b style="color:${OK}">чётное</b>.`) + " Чётные числа оканчиваются на 0, 2, 4, 6, 8.";
    };
    box.append(stage, el("div", { class: "wctrl" }, SP.slider(SP.courseText.english ? "Number of objects" : "Сколько предметов", 0, 20, 1, n, v => { n = v; draw(); })), info);
    draw();
    return box;
  };

  /* ---------- Цепь питания: {items:[["🌿","Трава","растение-производитель…"], …], note} ---------- */
  SP.W.chain = function (o) {
    const box = SP.wbox(o.title || (SP.courseText.english ? "Food chain · Select a link" : "Цепь питания · выбери звено"));
    const row = el("div", { class: "ch-row" }), info = el("div", { class: "winfo", html: SP.md(o.note || (SP.courseText.english ? "Each arrow points from food to the organism that uses it. **Matter and energy** pass along the chain. Decomposers can break down remains from any link." : "Стрелка идёт от пищи к тому, кто ею питается. Так передаются **вещества и энергия**. Разрушители могут разлагать остатки любого звена.")) });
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
    const en=SP.courseText.english;
    const title=mode==="4"?(en?"A pattern with two lines of symmetry":"Узор с двумя осями симметрии"):
      (en?"Line of symmetry · draw on one side":"Ось симметрии · рисуй по одну сторону");
    const box=SP.wbox(o.title ? SP.i18n.translate(o.title) : title);
    const colors=en?["Red","Orange","Yellow","Green","Blue","Purple","Black","Blank"]:
      ["Красный","Оранжевый","Жёлтый","Зелёный","Синий","Фиолетовый","Чёрный","Пусто"];
    box.setAttribute("translate","no");
    const lab=(i,col)=> (en?"Row ":"Строка ")+(Math.floor(i/N)+1)+(en?", column ":", столбец ")+(i%N+1)+
      ", "+colors[col?COLORS.indexOf(col):7];
    let color = COLORS[0], down = false;
    const cells = [];
    const grid = el("div", { class: "mr-grid" + (mode === "4" ? " m4" : ""), style: { gridTemplateColumns: `repeat(${N}, 1fr)` } });
    for (let i = 0; i < N * N; i++) { const c = el("span", { "data-i": i,role:"button",tabindex:i?-1:0,"aria-label":lab(i,"") }); cells.push(c); grid.append(c); }
    const set = (r, c, col) => { const i=r*N+c,cc=cells[i];cc.style.background=col||"";cc.setAttribute("aria-label",lab(i,col)); };
    const paint = (i, col) => {
      const r = Math.floor(i / N), c = i % N;
      const pts = [[r, c], [r, N - 1 - c]];
      if (mode === "4") pts.push([N - 1 - r, c], [N - 1 - r, N - 1 - c]);
      pts.forEach(([y, x]) => set(y, x, col));
    };
    grid.addEventListener("keydown",e=>{
      const i=+e.target.dataset.i, r=Math.floor(i/N),c=i%N;
      if(e.key===" "||e.key==="Enter"||e.key==="Delete"){
        e.preventDefault();paint(i,e.key==="Delete"?"":color);return;
      }
      const j={ArrowUp:r?i-N:i,ArrowDown:r<N-1?i+N:i,ArrowLeft:c?i-1:i,ArrowRight:c<N-1?i+1:i}[e.key];
      if(j!==undefined){
        e.preventDefault();cells[i].tabIndex=-1;cells[j].tabIndex=0;
        cells[j].focus({preventScroll:true});
      }
    });
    grid.addEventListener("pointerdown", e => { const t = e.target.closest("[data-i]"); if (!t) return; down = true; if(t.hasPointerCapture?.(e.pointerId))t.releasePointerCapture(e.pointerId); paint(+t.dataset.i, color); e.preventDefault(); });
    grid.addEventListener("pointerover", e => { const t = e.target.closest("[data-i]"); if (down && t) paint(+t.dataset.i, color); });
    const up = () => { down = false; };
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up);
    SP.onLeave(() => {
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", up);
    });
    const clear = () => cells.forEach((c,i) => { c.style.background = "";c.setAttribute("aria-label",lab(i,"")); });
    const sample = () => {
      clear();
      const map = { a: COLORS[0], b: COLORS[2], c: COLORS[4], d: COLORS[3], k: COLORS[6] };
      SAMPLE[mode === "4" ? 4 : "v"].forEach((line, r) => [...line].forEach((ch, c) => { if (map[ch]&&r<N&&c<N) paint(r * N + c, map[ch]); }));
    };
    const sw = el("div", { class: "mr-pal" }, COLORS.map((col, i) => el("button", { class: "mr-sw" + (i ? "" : " on"), style: { background: col }, title:colors[i],"aria-label":colors[i], onclick: e => { color = col; $$(".mr-sw", sw).forEach(b => b.classList.toggle("on", b === e.currentTarget)); } })),
      el("button", { class: "mr-sw er", title:en?"Eraser":"Ластик","aria-label":en?"Eraser":"Ластик", text: "⌫", onclick: e => { color = ""; $$(".mr-sw", sw).forEach(b => b.classList.toggle("on", b === e.currentTarget)); } }));
    box.append(el("div", { class: "mr-wrap" }, grid), el("div", { class: "wctrl" }, sw, el("button", { class: "wbtn", text: en?"Example":"Пример", onclick: sample }), el("button", { class: "wbtn", text: en?"Clear":"Очистить", onclick: clear })),
      el("div",{class:"whint",text:(mode==="4"?
        (en?"Each cell is reflected across both blue lines.":"Каждая клетка отражается относительно двух синих линий."):
        (en?"A matching cell appears across the blue line at the same distance.":"Парная клетка появляется на таком же расстоянии по другую сторону синей линии."))+
        (en?" Use the arrow keys to move, Space to colour and Delete to erase.":" Стрелки перемещают курсор, пробел закрашивает, Delete стирает.")}));
    onFirstShow(box, sample);
    return box;
  };

  /* ---------- Метроном: темп и громкость {bpm: 90} ---------- */
  SP.W.metronome = function (o) {
    const en = SP.courseText.english;
    const dyn = [
      ["pp", "пианиссимо — очень тихо", "pianissimo — very soft", 0.045],
      ["p", "пиано — тихо", "piano — soft", 0.095],
      ["mf", "меццо-форте — умеренно громко", "mezzo forte — moderately loud", 0.18],
      ["f", "форте — громко", "forte — loud", 0.31],
      ["ff", "фортиссимо — очень громко", "fortissimo — very loud", 0.5]
    ];
    const box = SP.wbox(o.title || (en ? "Metronome · tempo and dynamics" : "Метроном · темп и динамика"));
    let bpm = o.bpm || 90, vol = dyn[2][3], beats = o.beats || 4, beat = 0, on = false, ac = null, timer = 0, next = 0;
    const dots = el("div", { class: "mt-dots", "aria-hidden": "true" });
    const name = el("div", { class: "mt-name" }), level = el("div", { class: "whint", role: "status" });
    const click = strong => {
      ac = ac || new AudioContext();
      if (ac.state === "suspended") ac.resume();
      const t = ac.currentTime, osc = ac.createOscillator(), g = ac.createGain();
      osc.type = "triangle"; osc.frequency.value = strong ? 1320 : 880;
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.004); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.09);
      osc.connect(g).connect(ac.destination); osc.start(t); osc.stop(t + 0.1);
    };
    const btn = el("button", { class: "wbtn", "aria-pressed": "false", text: en ? "▶ Start" : "▶ Включить" });
    const stop = () => {
      SP.audio.foreground(box, false); on = false; clearTimeout(timer);
      btn.textContent = en ? "▶ Start" : "▶ Включить"; btn.setAttribute("aria-pressed", "false");
      for (const d of dots.children) d.classList.remove("on");
    };
    const tick = () => {
      if (!on) return;
      if (!box.isConnected || !box.getClientRects().length) return stop();
      const k = beat++ % beats;
      Array.from(dots.children).forEach((d, i) => d.classList.toggle("on", i === k));
      click(k === 0);
      next += 60000 / bpm;
      const now = performance.now();
      if (next <= now) next = now + 60000 / bpm;
      timer = setTimeout(tick, next - now);
    };
    btn.onclick = () => {
      if (on) return stop();
      on = true; SP.audio.foreground(box, true); beat = 0;
      btn.textContent = en ? "■ Stop" : "■ Стоп"; btn.setAttribute("aria-pressed", "true");
      next = performance.now(); tick();
    };
    SP.onLeave(() => { stop(); ac?.close(); });
    const options = (label, labels, index, select) => {
      const row = btnRow(labels, i => { mark(i); select(i, true); }, index);
      const mark = active => Array.from(row.querySelectorAll("button")).forEach((b, i) => b.setAttribute("aria-pressed", String(i === active)));
      mark(index); select(index, false);
      row.setAttribute("role", "group"); row.setAttribute("aria-label", label);
      row.prepend(el("span", { text: label }));
      return row;
    };
    const count = options(en ? "Beats per bar" : "Долей в такте", ["2", "3", "4"], beats - 2, i => {
      beats = i + 2; beat = 0;
      dots.replaceChildren(...Array.from({ length: beats }, () => el("i")));
    });
    const dynamics = options(en ? "Dynamics" : "Динамика", dyn.map(d => d[0]), 2, (i, preview) => {
      vol = dyn[i][3]; level.textContent = dyn[i][en ? 2 : 1];
      if (!on && preview) click(true);
    });
    const slider = SP.slider(en ? "Tempo" : "Темп", 40, 208, 1, bpm, v => {
      bpm = v;
      const ms = Math.round(60000 / bpm);
      name.textContent = en ? bpm + " beats per minute · " + ms + " ms per beat" : bpm + " уд/мин · " + ms + " мс на долю";
    });
    const controls = el("div", { translate: "no" },
      el("div", { class: "mt-stage" }, dots, name),
      el("div", { class: "wctrl" }, btn, slider), count, dynamics, level,
      el("div", { class: "whint", text: en ? "The first click of each bar is higher. Count along and try changing the number of beats."
        : "Первый щелчок каждого такта выше остальных. Считай в такт и меняй число долей." }));
    if (o.presets) {
      const row = el("div", { class:"wctrl" }, el("span", { text:en ? "Sample tempos" : "Примеры темпов" }));
      for (const [label, value] of [["Largo",52],["Adagio",68],["Andante",84],["Moderato",112],["Allegro",132],["Presto",184]]) {
        row.append(el("button",{ class:"wbtn", text:label + " · " + value, onclick:()=>slider.set(value) }));
      }
      controls.append(row, el("div",{ class:"whint", text:en ?
        "These speeds are examples. A tempo word does not specify a single metronome setting." :
        "Здесь показаны примеры. Одному итальянскому слову могут соответствовать разные показания метронома." }));
    }
    slider.set(bpm);
    box.append(controls);
    return box;
  };

  /* Упрощённая звонница. В язычном звоне колокол закреплён, движется его язык. */
  const BELLS = [
    ["Большой", "Large", 98, 72], ["Средний 1", "Medium 1", 147, 58],
    ["Средний 2", "Medium 2", 220, 46], ["Малый 1", "Small 1", 330, 36], ["Малый 2", "Small 2", 440, 28]
  ];
  const RINGS = [
    ["Благовест", "мерные удары в один большой колокол — созывают к службе", [0, 2.2, 4.4, 6.6].map(t => [0, t])],
    ["Перебор", "по одному удару в каждый колокол от малого к большому, затем во все сразу", [4, 3, 2, 1, 0].map((b, k) => [b, k * 0.9]).concat([0, 1, 2, 3, 4].map(b => [b, 5]))],
    ["Перезвон", "в этом примере по три удара от большого колокола к малому", [0, 1, 2, 3, 4].flatMap(b => [0, 1, 2].map(k => [b, b * 1.5 + k * 0.42]))],
    ["Трезвон", "три серии праздничного звона с перерывами, в каждой участвуют все колокола", [0, 3.4, 6.8].flatMap(s => [[0, s], [0, s + 1.4], [1, s + 0.7], [1, s + 2.1], ...[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(k => [3 + (k % 2), s + k * 0.26]), ...[0, 1, 2, 3].map(k => [2, s + 0.35 + k * 0.6])])],
  ];
  const RINGS_EN = [
    ["Blagovest", "steady strokes on one large bell call people to worship"],
    ["Perebor", "one stroke on each bell from smallest to largest, then all together"],
    ["Perezvon", "three strokes on each bell from largest to smallest in this example"],
    ["Trezvon", "three rounds of festive ringing with pauses, using all the bells in each round"]
  ];
  SP.W.bells = function (o) {
    const en = SP.courseText.english, names = en ? RINGS_EN : RINGS;
    const box = SP.wbox(o.title || (en ? "Bell ringing · try a bell" : "Колокольные звоны · попробуй ударить в колокол"));
    box.setAttribute("translate","no");
    const help = en ? "Play one bell or choose a ringing pattern." : "Нажми на колокол или выбери вид звона.";
    const info = el("div", { class:"winfo", text:help, role:"status" });
    let ac = null, timers = [], playing = false;
    const sounding = new Map(), lights = new Map();
    const endStrike = out => {
      const current = sounding.get(out);
      if (!current) return;
      clearTimeout(current.timer);
      for (const osc of current.oscillators) osc.stop();
      out.disconnect();
      SP.audio.foreground(out, false);
      sounding.delete(out);
      if (!sounding.size && !playing) mark(-1);
    };
    const ring = i => {
      ac = ac || new AudioContext();
      if (ac.state === "suspended") ac.resume();
      const f = BELLS[i][2], t = ac.currentTime, dur = 1.6 + (4 - i) * 0.7;
      const out = ac.createGain(), oscillators = [];
      out.gain.value = 0.043;
      out.connect(ac.destination);
      SP.audio.foreground(out, true);
      sounding.set(out, { timer:setTimeout(() => endStrike(out), dur*1000), oscillators });
      // колокольный тембр: «гул» на октаву ниже, основной тон, малая терция, квинта, октава и негармоничные обертоны
      [[0.5, 0.5], [1, 1], [1.19, 0.6], [1.5, 0.45], [2, 0.7], [2.52, 0.3], [3, 0.2]].forEach(([r, a]) => {
        const osc = ac.createOscillator(), g = ac.createGain();
        osc.type = "sine"; osc.frequency.value = f * r;
        g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(a, t + 0.008); g.gain.exponentialRampToValueAtTime(0.0001, t + (r > 1.6 ? dur / 2 : dur));
        osc.connect(g).connect(out); oscillators.push(osc); osc.start(t); osc.stop(t + dur);
      });
      const b = bells[i];
      clearTimeout(lights.get(b));
      b.classList.remove("swing");
      void b.offsetWidth;
      b.classList.add("swing");
      lights.set(b,setTimeout(() => { b.classList.remove("swing"); lights.delete(b); },300));
    };
    const mark = k => Array.from(options.children).forEach((btn, j) => {
      btn.classList.toggle("on", j === k);
      btn.setAttribute("aria-pressed", String(j === k));
    });
    const stop = () => {
      playing = false;
      timers.forEach(clearTimeout);
      timers = [];
      for (const out of sounding.keys()) endStrike(out);
      for (const [bell, timer] of lights) { clearTimeout(timer); bell.classList.remove("swing"); }
      lights.clear();
      mark(-1);
    };
    SP.onLeave(() => { stop(); ac?.close(); });
    const bells = BELLS.map(([ru,eng,,size],i) => {
      const label = en ? eng : ru;
      const group = i === 0 ? (en ? "large call bell" : "благовестник") :
        i < 3 ? (en ? "medium supporting bell" : "подзвонный колокол") :
        (en ? "small treble bell" : "зазвонный колокол");
      return el("button", {
        class:"bl-bell", title:group, "aria-label":label+" · "+group,
        onclick:() => {
          if (playing) stop();
          info.textContent = label+" · "+group;
          ring(i);
        },
        html:`<svg viewBox="0 0 60 66" width="${size}" height="${Math.round(size * 1.1)}" aria-hidden="true">
          <path d="M30 4 C18 4 14 14 14 26 C14 40 10 48 4 54 H56 C50 48 46 40 46 26 C46 14 42 4 30 4 Z" fill="#c79a3a" stroke="#8a6a1f" stroke-width="2"/>
          <path d="M8 49 H52 M14 28 H46" stroke="#f3d996" stroke-width="2"/>
          <g class="bl-clapper"><path d="M30 54V60" stroke="#714b0e" stroke-width="3"/><circle cx="30" cy="60" r="4.8" fill="#8a601c"/></g></svg><small>${label}</small>`
      });
    });
    const play = k => {
      stop();
      playing = true;
      mark(k);
      info.replaceChildren(el("b",{text:names[k][0]}), " — "+names[k][1]+".");
      const seq = RINGS[k][2];
      seq.forEach(([i, s]) => timers.push(setTimeout(() => {
        if (box.isConnected) ring(i); else stop();
      },s*1000)));
      timers.push(setTimeout(() => { playing = false; if (!sounding.size) mark(-1); }, Math.max(...seq.map(x=>x[1]))*1000+20));
    };
    const options = btnRow(names.map(r => r[0]), play, -1);
    options.style.marginTop = "0";
    mark(-1);
    const halt = el("button", { class:"wbtn", text:en ? "■ Stop" : "■ Стоп", onclick:() => { stop(); info.textContent = help; } });
    box.append(el("div",{class:"whint",text:en ?
      "This model uses synthesised sounds. Watch the clapper move while the bell stays still." :
      "В модели звук синтезируется. Следи за языком колокола. Сам колокол остаётся неподвижным."}),
      el("div", { class:"bl-row" }, bells), el("div", { class:"wctrl" },options,halt), info);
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
    const en=SP.courseText.english;
    const box=SP.wbox(o.title || (en?"Calendar · choose a month and a day":"Календарь · листай месяцы и выбирай дни"));
    box.setAttribute("translate","no");
    const now=new Date();
    const day=86400000;
    let y=now.getFullYear(),m=now.getMonth(),mode=0,pickA=null;
    // Use whole UTC days for the arithmetic, including dates on a clock change.
    const today=Date.UTC(y,m,now.getDate());
    const leap=y=>y%4===0&&(y%100!==0||y%400===0);
    const cap=s=>s[0].toUpperCase()+s.slice(1);
    const months=en?["January","February","March","April","May","June","July","August","September","October","November","December"]:MON;
    const wd=en?["Mon","Tue","Wed","Thu","Fri","Sat","Sun"]:WD;
    const days=en?["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"]:WDF;
    const season=en?["winter","winter","spring","spring","spring","summer","summer","summer","autumn","autumn","autumn","winter"]:SEASON;
    const holidays=en?{
      "1-1":"New Year’s Day","1-7":"Orthodox Christmas","2-23":"Defender of the Fatherland Day","3-8":"International Women’s Day",
      "4-12":"Cosmonautics Day","5-1":"Spring and Labour Day","5-9":"Victory Day","6-1":"International Children’s Day",
      "6-12":"Russia Day","9-1":"Knowledge Day","11-4":"National Unity Day","12-12":"Constitution Day","12-31":"New Year’s Eve"
    }:HOLI;
    const name=d=>holidays[(m+1)+"-"+d]||"";
    const fmt=t=>{
      const dt=new Date(t);
      const mm=dt.getUTCMonth();
      return dt.getUTCDate()+" "+(en?months[mm]:MON_G[mm])+" "+dt.getUTCFullYear()+(en?"":" г.");
    };
    const ndays=n=>n+" "+(en?(n===1?"day":"days"):plural(n,"день","дня","дней"));
    const nweeks=n=>n+" "+(en?(n===1?"week":"weeks"):plural(n,"неделя","недели","недель"));
    const head=el("div",{class:"cal-head"}),grid=el("div",{class:"cal-grid"});
    const note=el("div",{class:"whint",text:en?
      "Red marks Saturdays, Sundays and selected dates in modern Russia. The seasons are for the Northern Hemisphere. This calendar does not track official changes to days off. Today is circled.":
      "Красным выделены субботы, воскресенья и некоторые особые даты современной России. Времена года указаны для Северного полушария. Переносы выходных не учитываются. Сегодняшний день обведён."});
    const hint=en?"Choose any day.":"Выбери любой день.";
    const info=el("div",{class:"winfo",role:"status",text:hint});
    const click=(button,t,i,h)=>{
      const prev=grid.querySelector(".sel");
      if(prev){prev.classList.remove("sel");prev.setAttribute("aria-pressed","false");}
      if(!mode){
        const doy=(t-Date.UTC(y,0,1))/day+1,left=(leap(y)?366:365)-doy;
        const line=en?"Day "+doy+" of the year. Days left after this date: "+left+".":
          "Это "+doy+"-й день года. После этой даты до конца года — "+ndays(left)+".";
        info.innerHTML="<b>"+cap(days[i])+", "+fmt(t)+"</b>"+(h?' — <span class="c-red">'+h+"</span>":"")+
          "<br>"+line+(t===today?(en?" This is today!":" Это сегодня!"):"");
      }else if(pickA===null){
        pickA=t;button.classList.add("sel");button.setAttribute("aria-pressed","true");
        info.innerHTML=(en?"First date":"Первая дата")+" — <b>"+fmt(t)+"</b>. "+
          (en?"Choose another date. You can switch months.":"Выбери вторую дату. Можно сменить месяц.");
      }else{
        const a=Math.min(t,pickA),b=Math.max(t,pickA),n=(b-a)/day;
        const split=n>=7?" ("+nweeks(Math.floor(n/7))+(n%7?(en?" and ":" и ")+ndays(n%7):"")+")":"";
        info.innerHTML=(en?"From ":"От ")+"<b>"+fmt(a)+"</b>"+(en?" to ":" до ")+"<b>"+fmt(b)+"</b> — <b>"+ndays(n)+"</b>"+split+".";
        pickA=null;
      }
    };
    const nav=(dir,label,symbol)=>el("button",{class:"wbtn",title:label,"aria-label":label,text:symbol,
      onclick:()=>{
        m+=dir;
        if(m<0){m=11;y--;}
        if(m>11){m=0;y++;}
        if(pickA===null)info.textContent=mode?rangeHint:hint;
        draw();
      }});
    const prev=nav(-1,en?"Previous month":"Предыдущий месяц","‹"),next=nav(1,en?"Next month":"Следующий месяц","›");
    const title=el("div",{class:"cal-title","aria-live":"polite"});
    head.append(prev,title,next);
    const draw=()=>{
      const count=new Date(Date.UTC(y,m+1,0)).getUTCDate();
      prev.disabled=y===100&&m===0;
      next.disabled=y===9999&&m===11;
      const feb=m!==1?"":leap(y)?(en?" · leap year":" · високосный год"):(en?" · common year":" · невисокосный год");
      title.innerHTML="<b>"+cap(months[m])+" "+y+"</b><small>"+ndays(count)+" · "+season[m]+feb+"</small>";
      grid.replaceChildren();
      wd.forEach((v,i)=>grid.append(el("div",{class:"cal-wd"+(i>4?" we":""),text:v})));
      const start=(new Date(Date.UTC(y,m,1)).getUTCDay()+6)%7;
      for(let i=0;i<start;i++)grid.append(el("div"));
      for(let d=1;d<=count;d++){
        const t=Date.UTC(y,m,d),i=(start+d-1)%7,h=name(d);
        grid.append(el("button",{class:"cal-d"+(i>4?" we":"")+(h?" hol":"")+(t===today?" today":"")+(pickA===t?" sel":""),
          text:d,title:h,"aria-label":[cap(days[i]),fmt(t),h].filter(Boolean).join(", "),"aria-pressed":String(pickA===t),
          onclick:e=>click(e.currentTarget,t,i,h)}));
      }
    };
    const rangeHint=en?"Choose two dates. Count elapsed days, starting at zero on the earlier date.":
      "Выбери две даты. Считаем, сколько суток прошло. На более ранней дате счёт начинается с нуля.";
    const modes=btnRow(en?["Which day is it?","How many days apart?"]:["Какой это день?","Сколько дней между датами?"],i=>{
      mode=i;pickA=null;info.textContent=i?rangeHint:hint;draw();
    });
    draw();
    box.append(head,grid,modes,info,note);
    return box;
  };

  // новые подписи тоже подгоняются по ширине (защита от вылезающего текста)
  SP.FIT_SEL += ", .ch-t, .cs-n b, .syl-opt span, .bl-bell small";
})();
