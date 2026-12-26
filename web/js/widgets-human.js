/* ==========================================================================
   Виджеты: русский язык, литература, английский, искусство, музыка,
   обществознание, история
   ========================================================================== */
"use strict";

/** Озвучка через синтезатор речи Windows. */
SP.say = function (text, lang = "en-US", rate = 0.85) {
  if (!window.speechSynthesis) { SP.toast("Озвучка недоступна на этом компьютере"); return; }
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = lang; u.rate = rate;
  const v = speechSynthesis.getVoices().find(v => v.lang.replace("_", "-").startsWith(lang.slice(0, 2)));
  if (v) u.voice = v;
  u.onstart = () => SP.audio.foreground(u, true);
  u.onend = u.onerror = () => SP.audio.foreground(u, false);
  speechSynthesis.speak(u);
};

// These widgets display Russian examples alongside interface text. A fragment,
// e.g. «На» or «и», must never be translated independently by the DOM observer.
SP.russianBox = (() => {
  const titles = {
    "Однородные подлежащие и сказуемые": "Compound subjects and predicates",
    "Сравни: одна основа и две": "Compare a single clause with two clauses",
    "Деепричастие подчёркивается как обстоятельство (пунктир с точкой)": "Underline the adverbial participle with a dash-dot line",
    "Определённо-личное: подлежащего нет, но понятно — «я»": "The verb tells us the omitted subject is “I”",
    "Обособленное определение после слова": "A modifier set off by commas after the noun",
    "Две основы — две части": "Two subject–predicate pairs form two clauses",
    "Причастный оборот после определяемого слова выделяется запятыми": "Use commas when a participial phrase follows the noun it modifies",
    "Деепричастный оборот всегда выделяется запятыми": "Setting off an adverbial participle phrase with a comma",
    "Сравни звуки": "Compare the sounds",
    "Слоги и ударение": "Syllables and stress",
    "Ударные слоги · послушай ритм": "Stressed syllables · Follow the rhythm",
    "Ритм стихотворения · А. С. Пушкин, «Зимнее утро»": "Poetic rhythm · Alexander Pushkin, “Winter Morning”",
    "Ритм стихотворения · А. С. Пушкин, «Зимний вечер»": "Poetic rhythm · Alexander Pushkin, “Winter Evening”",
    "При переносе удвоенные согласные разделяются": "Split double consonants at a line break",
    "Прилагательное склоняется вместе с существительным": "Adjectives agree with their nouns in case",
    "Полные прилагательные склоняются": "Full-form adjectives change with case",
    "Как склоняются числительные": "How numerals change with case",
  };
  return (o, ru, en) => {
    const title = SP.courseText.english ? (o.title ? titles[o.title] || SP.i18n.translate(o.title) : en) : o.title || ru;
    const box = SP.wbox(title);
    box.setAttribute("translate", "no");
    return box;
  };
})();

const syntaxTranslations = {
  "На лугу растут ромашки, колокольчики и васильки.": "Daisies, bellflowers and cornflowers grow in the meadow.",
  "Дети бегали, прыгали и смеялись.": "The children ran, jumped and laughed.",
  "Солнце выглянуло из-за туч.": "The sun came out from behind the clouds.",
  "Солнце выглянуло, и птицы запели.": "The sun came out and the birds began to sing.",
  "Мальчик, улыбаясь, читал книгу.": "The boy smiled as he read a book.",
  "Ветер, подув, сорвал листья.": "A gust of wind blew the leaves off.",
  "Маленький котёнок весело играет с клубком.": "The little kitten is happily playing with a ball of yarn.",
  "Вчера в лесу мы нашли белые грибы.": "Yesterday we found porcini mushrooms in the forest.",
  "Люблю грозу в начале мая.": "I love a thunderstorm in early May.",
  "Ночь, тёплая и тихая, опустилась на город.": "Night, warm and quiet, fell over the city.",
  "Солнце село, и небо потемнело.": "The sun set and the sky grew dark.",
  "Мальчик, бегущий по дорожке, упал.": "The boy, who was running along the path, fell.",
  "Бегущий по дорожке мальчик упал.": "The boy running along the path fell.",
  "Закончив уроки, мы пошли гулять.": "After finishing our homework, we went for a walk.",
  "Ранним утром мы пошли в лес": "Early in the morning, we went into the forest.",
};

/** Синтаксический разбор. Внутри предложения сохраняем русские слова и их порядок. */
SP.W.syntax = function (o) {
  const en = SP.courseText.english;
  const roles = en
    ? { u1: "subject", u2: "predicate", dash: "object", wave: "attribute", dd: "adverbial" }
    : { u1: "подлежащее", u2: "сказуемое", dash: "дополнение", wave: "определение", dd: "обстоятельство" };
  const box = SP.russianBox(o, "Разбор предложения по членам", "Parts of a sentence");
  const area = el("div");
  const legend = el("div", { class: "whint", style: { display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "14px" } },
    Object.entries(roles).map(([role, text]) => el("span", { class: "ul ul-" + role + " on", text })));
  let timers = [];
  const run = () => {
    timers.forEach(clearTimeout); timers = [];
    area.replaceChildren();
    for (const s of [].concat(o.s)) {
      const tokens = s.split("|").map(p => p.split("="));
      const sentence = tokens.map(([word]) => word).join(" ").replace(/ ([.,!?;:])/g, "$1");
      const line = el("div", { lang: "ru", "aria-label": sentence, style: { fontSize: "23px", fontFamily: "var(--serif)", textAlign: "center", lineHeight: 1.3, paddingTop: "8px" } });
      let k = 0;
      tokens.forEach(([word, role], i) => {
        if (i && !/^[.,!?;:]/.test(word)) line.append(" ");
        if (!role) { line.append(word); return; }
        // Reserve space for each caption, including when a short word wraps to the next line.
        const label = el("small", { lang: en ? "en" : "ru", style: { fontFamily: "var(--font)", fontSize: "11px", color: "var(--muted)", margin: "9px 2px 6px", opacity: 0, transition: "opacity .4s" }, text: roles[role] });
        const sp = el("span", { class: "ul ul-" + role, text: word });
        line.append(el("span", { style: { display: "inline-grid", justifyItems: "center", verticalAlign: "top" } }, sp, label));
        const delay = 400 + (role === "u1" ? 0 : role === "u2" ? 1 : 2 + k++) * 900;
        timers.push(setTimeout(() => { sp.classList.add("on"); label.style.opacity = 1; }, delay));
      });
      area.append(line);
      if (en && syntaxTranslations[sentence]) area.append(el("div", {
        lang: "en", class: "syntax-translation", style: { textAlign: "center", color: "var(--muted)", fontSize: "15px", marginBottom: "10px" },
        text: syntaxTranslations[sentence],
      }));
    }
  };
  SP.onVisible(box, v => { if (v && !box._done) { box._done = true; run(); } });
  box.append(area, legend, el("div", { class: "wctrl" }, el("button", { class: "wbtn", text: en ? "↺ Analyze again" : "↺ Разобрать ещё раз", onclick: run })));
  return box;
};

/** Фонетический разбор: буквы → звуки. o: {words:["ёлка=й'о:v,л:h,к:h,а:v", ...]} либо подробный формат
 *  буква:звук:тип через запятую, тип v — гласный, h — тв. согл., s — мягк. согл., n — не обозначает звука */
SP.W.sounds = function (o) {
  const en = SP.courseText.english;
  const box = SP.russianBox(o, "Буквы и звуки · выбери слово", "Letters and sounds · Choose a word");
  const stage = el("div"), info = el("div", { class: "winfo" });
  const parse = s => { const [w, rest] = s.split("="); return { w, items: rest.split(",").map(x => x.split(":")) }; };
  const words = o.words.map(parse);
  const show = (wd) => {
    stage.innerHTML = "";
    const row = el("div", { class: "phon" });
    wd.items.forEach(([l, s, k], i) => {
      const ph = el("div", { class: "ph" }, el("div", { class: "lt", text: l }), el("div", { class: "sd", text: k === "n" ? "—" : "[" + s + "]" }), el("div", { class: "bx " + k }));
      row.append(ph); setTimeout(() => ph.classList.add("on"), 150 + i * 280);
    });
    stage.append(row);
    const letters = wd.items.length;
    const sounds = wd.items.reduce((n, [, s, k]) => n + (k === "n" ? 0 : s.replace(/'/g, "").length), 0);
    const transcription = wd.items.filter(x => x[2] !== "n").map(x => x[1]).join("");
    info.innerHTML = en
      ? `<b>${wd.w}</b> · ${SP.courseText.count(letters, "letter")}, ${SP.courseText.count(sounds, "sound")} · Transcription [${transcription}]`
      : `<b>${wd.w}</b>: букв — ${letters}, звуков — ${sounds}. Транскрипция: [${transcription}]`;
  };
  const btns = el("div", { class: "wctrl" }, words.map((wd, i) => el("button", { class: "wbtn" + (i ? "" : " on"), text: wd.w, onclick: e => { $$(".wbtn", btns).forEach(b => b.classList.remove("on")); e.target.classList.add("on"); show(wd); } })));
  box.append(btns, stage, info, el("div", { class: "whint", html: en
    ? "<span style='color:#e03131'>■</span> vowel &nbsp; <span style='color:#1c7ed6'>■</span> hard consonant &nbsp; <span style='color:#2f9e44'>■</span> soft consonant &nbsp; ⬚ silent letter"
    : "<span style='color:#e03131'>■</span> гласный &nbsp; <span style='color:#1c7ed6'>■</span> твёрдый согласный &nbsp; <span style='color:#2f9e44'>■</span> мягкий согласный &nbsp; ⬚ буква без звука" }));
  SP.onVisible(box, v => { if (v && !box._done) { box._done = true; show(words[0]); } });
  return box;
};

/** Разбор слова по составу: o: {words:["под+pre|окон+root|ник+suf|+end", ...]} */
SP.W.morph = function (o) {
  const en = SP.courseText.english;
  const box = SP.russianBox(o, "Состав слова · выбери слово", "Word structure · Choose a word");
  const names = en
    ? { pre: "prefix", root: "root", suf: "suffix", end: "ending", post: "postfix", zero: "zero ending" }
    : { pre: "приставка", root: "корень", suf: "суффикс", end: "окончание", post: "постфикс", zero: "нулевое окончание" };
  const stage = el("div", { style: { fontSize: "40px", textAlign: "center", padding: "20px 0 4px", fontFamily: "var(--serif)" } });
  const parts = el("div", { class: "winfo" });
  const show = spec => {
    stage.innerHTML = SP.morph(spec);
    const mw = stage.firstChild; $$(".mm", mw).forEach((m, i) => setTimeout(() => m.classList.add("on"), 200 + i * 450));
    const ps = spec.split("|").map(p => { const i = p.lastIndexOf("+"); return [p.slice(0, i), p.slice(i + 1)]; });
    // In a reflexive infinitive the ending of the stem follows the infinitive suffix.
    const base = ps.map(([t, k], i) => {
      if (k === "end" || (k === "suf" && t === "ть")) return ps[i + 1]?.[1] === "post" ? "…" : "";
      return t;
    }).join("");
    parts.innerHTML = ps.map(([t, k]) => `<b>${t || "∅"}</b> — ${names[k === "end" && !t ? "zero" : k]}`).join(" · ") + `<br><span style="color:var(--muted)">${en ? "Word stem" : "Основа слова"}: <b>${base}</b></span>`;
  };
  // In дорога the entire sequence дорог- is the root.
  const words = o.words.map(w => w === "до+pre|ро́г+root|а+end" ? "доро́г+root|а+end" : w);
  const btns = el("div", { class: "wctrl" }, words.map((w, i) => el("button", { class: "wbtn" + (i ? "" : " on"), text: w.split("|").map(p => p.slice(0, p.lastIndexOf("+"))).join(""), onclick: e => { $$(".wbtn", btns).forEach(b => b.classList.remove("on")); e.target.classList.add("on"); show(w); } })));
  box.append(btns, stage, parts);
  SP.onVisible(box, v => { if (v && !box._done) { box._done = true; show(words[0]); } });
  return box;
};

/** Размер стиха: o: {lines:["Мой-*дя-дя-*са-мых-*чест-ных-*пра-вил"], name:"ямб"} */
SP.W.meter = function (o) {
  const en = SP.courseText.english;
  const meter = { "ямб (∪ —)": "Iamb (∪ —)", "хорей (— ∪)": "Trochee (— ∪)" };
  const box = SP.russianBox(o, "Стихотворный размер · " + (o.name || ""), "Poetic meter · " + (meter[o.name] || o.name || ""));
  const area = el("div", { class: "meter" });
  const schema = el("div", { class: "bigtext", style: { letterSpacing: ".2em" } });
  const all = [];
  o.lines.forEach(line => {
    const d = el("div");
    line.split(" ").forEach((word, wi) => {
      if (wi) d.append(" ");
      word.split("-").forEach(s => { const st = s.startsWith("*"); const sp = el("span", { class: "syl" + (st ? " st" : ""), "data-m": st ? "—" : "∪", text: s.replace("*", "") }); all.push(sp); d.append(sp); });
    });
    area.append(d);
  });
  const run = () => {
    all.forEach(s => s.classList.remove("lit")); schema.textContent = "";
    all.forEach((s, i) => setTimeout(() => { s.classList.add("lit"); }, 200 + i * 160));
    const first = o.lines[0].split(/[ -]/).map(s => s.startsWith("*") ? "—" : "∪");
    setTimeout(() => schema.textContent = first.join(" "), 200 + all.length * 160);
  };
  SP.onVisible(box, v => { if (v && !box._done) { box._done = true; run(); } });
  box.append(area, schema, el("div", { class: "wctrl" }, el("button", { class: "wbtn", text: en ? "↺ Replay" : "↺ Ещё раз", onclick: run })), el("div", { class: "whint", text: en ? "— stressed syllable, ∪ unstressed syllable" : "— ударный слог, ∪ безударный" }));
  return box;
};

/** Слова с озвучкой: o: {words:[["apple","[ˈæpl]","яблоко"], ...], lang:"en-US"} */
SP.W.speak = function (o) {
  const box = SP.wbox(o.title || "Нажми на слово, чтобы послушать");
  const g = el("div", { class: "words" });
  o.words.forEach(([w, tr, ru]) => g.append(el("div", { class: "word", onclick: () => SP.say(w, o.lang || "en-US") },
    el("div", { class: "sp" }, SP.icon("sound")),
    el("div", null, el("b", { text: w, translate: "no" }),
      el("small", null, tr ? el("span", { text: tr, translate: "no" }) : null,
        tr && ru ? " · " : null,
        ru ? el("span", { lang: "ru", title: "Значение по-русски" },
          el("span", { text: ru, translate: "no" })) : null)))));
  box.append(g);
  return box;
};

/** Пианино с нотным станом. */
SP.W.piano = function (o) {
  const box = SP.wbox(o.title || "Нажимай на клавиши (или клавиши A S D F G H J K на клавиатуре)");
  const notes = [["до", "C", 261.63], ["ре", "D", 293.66], ["ми", "E", 329.63], ["фа", "F", 349.23], ["соль", "G", 392.0], ["ля", "A", 440.0], ["си", "B", 493.88], ["до", "C", 523.25]];
  if (SP.courseText.english) ["Do", "Re", "Mi", "Fa", "Sol", "La", "Ti", "Do"].forEach((name, i) => { notes[i][0] = name; });
  const blacks = [[0, 277.18], [1, 311.13], [3, 369.99], [4, 415.3], [5, 466.16]];
  let ac = null, melodyTimers = [];
  const staff = el("div", { class: "staff" });
  const drawStaff = (i, sharp = false) => {
    const y = 120 - i * 7; // нижняя линия ми = 92
    let s = `<svg viewBox="0 0 640 140">`;
    for (let k = 0; k < 5; k++) s += `<line x1="20" y1="${92 - k * 14}" x2="620" y2="${92 - k * 14}" stroke="#1e2230" stroke-width="1.3"/>`;
    s += `<text x="26" y="98" font-size="74" font-family="serif" fill="#1e2230">𝄞</text>`;
    if (i != null) {
      const note = notes[i][0];
      if (sharp) s += `<text x="284" y="${y - 6}" font-size="26" fill="#4c5fd5">♯</text>`;
      s += `<ellipse cx="320" cy="${y - 14}" rx="10" ry="7.5" fill="#4c5fd5" transform="rotate(-20 320 ${y - 14})"/><line x1="329" y1="${y - 16}" x2="329" y2="${y - 60}" stroke="#4c5fd5" stroke-width="2"/>`;
      if (i === 0) s += `<line x1="304" y1="${y - 14}" x2="336" y2="${y - 14}" stroke="#1e2230" stroke-width="1.3"/>`;
      s += `<text x="360" y="40" font-family="Manrope" font-weight="800" font-size="22" fill="#4c5fd5">${note}${sharp ? "♯" : ""} (${notes[i][1]}${sharp ? "♯" : ""})</text>`;
    }
    staff.innerHTML = s + `</svg>`;
  };
  const play = (f, key) => {
    if (!document.body.contains(box)) return;
    ac = ac || new AudioContext();
    const t = ac.currentTime, osc = ac.createOscillator(), g = ac.createGain(), osc2 = ac.createOscillator(), g2 = ac.createGain();
    osc.type = "triangle"; osc.frequency.value = f; osc2.type = "sine"; osc2.frequency.value = f * 2;
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.35, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + 1.3);
    g2.gain.setValueAtTime(0.06, t); g2.gain.exponentialRampToValueAtTime(0.0001, t + 0.8);
    osc.connect(g).connect(ac.destination); osc2.connect(g2).connect(ac.destination); osc.start(t); osc2.start(t); osc.stop(t + 1.4); osc2.stop(t + 1);
    SP.audio.foreground(osc, true);
    osc.onended = () => SP.audio.foreground(osc, false);
    key.classList.add("on"); setTimeout(() => key.classList.remove("on"), 220);
  };
  const piano = el("div", { class: "piano" });
  const whites = notes.map(([n, l, f], i) => { const k = el("div", { class: "pk", onpointerdown: () => { play(f, k); drawStaff(i); } }, el("span", { text: n }), el("small", { text: l })); piano.append(k); return k; });
  blacks.forEach(([i, f]) => { const k = el("div", { class: "pk black", style: { left: `calc(${(i + 1) * 12.5}% - 3.5%)` }, onpointerdown: () => { play(f, k); drawStaff(i, true); } }); piano.append(k); });
  const keymap = "asdfghjk";
  const onKey = e => {
    if (!box.isConnected || !box.getClientRects().length || e.ctrlKey || e.metaKey || e.altKey || e.repeat ||
        document.querySelector(".modal-bg") || document.activeElement.matches("input,textarea,[contenteditable]")) return;
    const i = keymap.indexOf((e.code.startsWith("Key") ? e.code.slice(3) : e.key).toLowerCase());
    if (i >= 0) { play(notes[i][2], whites[i]); drawStaff(i); }
  };
  document.addEventListener("keydown", onKey);
  SP.onLeave(() => {
    document.removeEventListener("keydown", onKey);
    melodyTimers.forEach(clearTimeout);
    if (ac) ac.close();
  });
  drawStaff(null);
  box.append(staff, piano);
  if (o.melody) {
    const mel = o.melody;
    box.append(el("div", { class: "wctrl" }, el("button", { class: "wbtn", text: "▶ " + (o.melodyName || "Мелодия"), onclick: () => {
      melodyTimers.forEach(clearTimeout);
      melodyTimers = mel.map((n, j) => setTimeout(() => {
        if (notes[n] && box.isConnected) { play(notes[n][2], whites[n]); drawStaff(n); }
      }, j * 380));
    } })));
  }
  return box;
};

/** Смешивание красок и цветовой круг. */
SP.W.palette = function (o) {
  const box = SP.wbox(o.title || "Смешай две краски");
  const paints = [["Красная", [230, 40, 40]], ["Жёлтая", [250, 210, 30]], ["Синяя", [30, 80, 200]], ["Белая", [255, 255, 255]], ["Чёрная", [25, 25, 30]]];
  const names = { "Красная+Жёлтая": "Оранжевый", "Жёлтая+Синяя": "Зелёный", "Красная+Синяя": "Фиолетовый", "Красная+Белая": "Розовый", "Синяя+Белая": "Голубой", "Чёрная+Белая": "Серый", "Красная+Чёрная": "Бордовый", "Жёлтая+Белая": "Светло-жёлтый", "Жёлтая+Чёрная": "Оливковый", "Синяя+Чёрная": "Тёмно-синий" };
  // субтрактивное смешение (приближение)
  const mixRYB = { "Красная+Жёлтая": [245, 130, 30], "Жёлтая+Синяя": [60, 160, 70], "Красная+Синяя": [120, 50, 160] };
  let sel = [];
  const res = el("div", { class: "mix-res" }), info = el("div", { class: "bigtext", text: "Выбери две краски" });
  const sw = el("div", { class: "swatches" }, paints.map(([n, c]) => { const d = el("div", { class: "sw", title: n, style: { background: `rgb(${c})` }, onclick: () => { if (sel.includes(n)) sel = sel.filter(x => x !== n); else { sel.push(n); if (sel.length > 2) sel.shift(); } upd(); } }); d.dataset.n = n; return d; }));
  const upd = () => {
    $$(".sw", sw).forEach(d => d.classList.toggle("sel", sel.includes(d.dataset.n)));
    if (sel.length < 2) { res.style.background = sel.length ? `rgb(${paints.find(p => p[0] === sel[0])[1]})` : "#fff"; info.textContent = sel.length ? sel[0] + " + ?" : "Выбери две краски"; return; }
    const key = paints.map(p => p[0]).filter(n => sel.includes(n)).join("+");
    const c = mixRYB[key] || sel.map(n => paints.find(p => p[0] === n)[1]).reduce((a, b) => a.map((v, i) => (v + b[i]) / 2));
    res.style.background = `rgb(${c.map(Math.round)})`;
    info.textContent = `${sel[0]} + ${sel[1]} = ${names[key] || "Новый оттенок"}`;
  };
  box.append(sw, res, info, el("div", { class: "whint center", text: "Основные цвета художника: красный, жёлтый, синий. Из них смешиваются составные: оранжевый, зелёный, фиолетовый." }));
  return box;
};

/** Галерея картин: o: {items:[["img/art/x.jpg","Название","Автор, год"], ...]} */
SP.W.gallery = function (o) {
  const box = SP.wbox(o.title || "Галерея · нажми, чтобы увеличить");
  box.append(el("div", { class: "gallery" }, o.items.map(([src, n, a]) => el("figure", { onclick: () => SP.lightbox(src, n + " — " + a) },
    el("img", { src, alt: n, loading: "lazy", style: { objectPosition: SP.focus(src) } }), el("figcaption", null, el("b", { text: n }), el("span", { text: a }))))));
  return box;
};

/** Пирамида уровней (Маслоу, экологическая и т.п.): o: {levels:[["верх","описание","#цвет"], ... низ]} */
SP.W.pyramid = function (o) {
  const box = SP.wbox(o.title || "Пирамида · наведи на уровень");
  const n = o.levels.length;
  const info = el("div", { class: "winfo", html: o.hint || "Наведи курсор на уровень пирамиды." });
  // вершина — настоящий треугольник; подпись, которая не помещается в ярус, выносится вправо с линией-указателем
  const CX = 300, WMAX = 560;
  let s = `<svg class="fig" viewBox="0 0 760 ${n * 52 + 12}">`;
  o.levels.forEach(([t, d, col], i) => {
    const y = 6 + i * 52, w1 = i * (WMAX / n), w2 = (i + 1) * (WMAX / n);
    const txt = stripHtml(SP.md(t)), room = (w1 + w2) / 2 - 18, fs = Math.min(14, room / (txt.length * 0.58));
    const pts = i ? `${CX - w1 / 2},${y} ${CX + w1 / 2},${y} ${CX + w2 / 2},${y + 48} ${CX - w2 / 2},${y + 48}` : `${CX},${y} ${CX + w2 / 2},${y + 48} ${CX - w2 / 2},${y + 48}`;
    const label = fs >= 11
      ? `<text x="${CX}" y="${y + 31}" text-anchor="middle" font-family="Manrope" font-weight="800" font-size="${fs.toFixed(1)}" fill="${SP.inkFor(col || SP.PALETTE[i])}">${txt}</text>`
      : `<line x1="${CX + (w1 + w2) / 4}" y1="${y + 30}" x2="${CX + w2 / 2 + 22}" y2="${y + 30}" stroke="${col || SP.PALETTE[i]}" stroke-width="1.5"/><text x="${CX + w2 / 2 + 28}" y="${y + 35}" font-family="Manrope" font-weight="800" font-size="13" fill="var(--ink)">${txt}</text>`;
    s += `<g data-i="${i}" style="cursor:pointer"><polygon points="${pts}" fill="${col || SP.PALETTE[i]}" opacity=".88" stroke="#fff" stroke-width="2"/>${label}</g>`;
  });
  const stage = el("div", { html: s + "</svg>" });
  stage.addEventListener("mouseover", e => { const g = e.target.closest("[data-i]"); if (g) { const [t, d] = o.levels[g.dataset.i]; info.innerHTML = `<b>${t}</b> — ${SP.md(d)}`; } });
  box.append(stage, info);
  return box;
};

/** Спрос и предложение. */
SP.W.market = function (o) {
  const box = SP.wbox(o.title || "Рынок: спрос и предложение");
  const [cv, c] = SP.canvas(640, 320);
  let dS = 0, dD = 0;
  const info = el("div", { class: "winfo" });
  const draw = () => {
    const X = q => 60 + q * 4.2, Y = p => 290 - p * 2;
    c.clearRect(0, 0, c.W, c.H);
    c.strokeStyle = "#1e2230"; c.lineWidth = 1.5; c.beginPath(); c.moveTo(60, 10); c.lineTo(60, 290); c.lineTo(620, 290); c.stroke();
    c.fillStyle = "#1e2230"; c.font = "700 13px Manrope"; c.fillText("Цена", 66, 20); c.fillText("Количество товара", 480, 310);
    // спрос: P = 100 - q + dD ; предложение: P = q + dS
    c.strokeStyle = "#4c5fd5"; c.lineWidth = 3; c.beginPath(); c.moveTo(X(0), Y(100 + dD)); c.lineTo(X(100 + dD), Y(0)); c.stroke();
    c.strokeStyle = "#e03131"; c.beginPath(); c.moveTo(X(Math.max(0, -dS)), Y(Math.max(0, dS))); c.lineTo(X(100), Y(100 + dS)); c.stroke();
    const q = (100 + dD - dS) / 2, p = q + dS;
    c.setLineDash([4, 4]); c.strokeStyle = "#868e96"; c.lineWidth = 1; c.beginPath(); c.moveTo(60, Y(p)); c.lineTo(X(q), Y(p)); c.lineTo(X(q), 290); c.stroke(); c.setLineDash([]);
    c.fillStyle = "#2f9e44"; c.beginPath(); c.arc(X(q), Y(p), 7, 0, 7); c.fill();
    c.fillStyle = "#4c5fd5"; c.fillText("Спрос (D)", X(8), Y(100 + dD - 8) + 4); c.fillStyle = "#e03131"; c.fillText("Предложение (S)", X(78), Y(78 + dS) - 10);
    info.innerHTML = SP.courseText.english
      ? `Equilibrium price = <b>${p}</b>, quantity = <b>${q}</b>. ${dD > 0 ? "Demand increased. " : dD < 0 ? "Demand decreased. " : ""}${dS > 0 ? "Higher production costs reduced supply." : dS < 0 ? "Lower production costs increased supply." : ""}`
      : `Равновесная цена = <b>${p}</b>, количество = <b>${q}</b>. ${dD > 0 ? "Спрос вырос. " : dD < 0 ? "Спрос упал. " : ""}${dS > 0 ? "Издержки выросли, предложение сократилось." : dS < 0 ? "Издержки снизились, предложение выросло." : ""}`;
  };
  box.append(cv, info, el("div", { class: "wctrl" },
    SP.slider("Спрос", -30, 30, 5, 0, v => { dD = v; draw(); }, v => v > 0 ? "+" + v : v),
    SP.slider("Издержки продавцов", -30, 30, 5, 0, v => { dS = v; draw(); }, v => v > 0 ? "+" + v : v)));
  draw();
  return box;
};

/** Буквы алфавита с озвучкой (рус.). */
SP.W.alphabet = function (o) {
  const en = SP.courseText.english;
  const box = SP.russianBox(o, "Алфавит · нажми на букву", "Russian alphabet · Select a letter");
  const A = "АБВГДЕЁЖЗИЙКЛМНОПРСТУФХЦЧШЩЪЫЬЭЮЯ";
  const vow = "АЕЁИОУЫЭЮЯ", none = "ЪЬ";
  const names = { А: "а", Б: "бэ", В: "вэ", Г: "гэ", Д: "дэ", Е: "е", Ё: "ё", Ж: "жэ", З: "зэ", И: "и", Й: "и краткое", К: "ка", Л: "эль", М: "эм", Н: "эн", О: "о", П: "пэ", Р: "эр", С: "эс", Т: "тэ", У: "у", Ф: "эф", Х: "ха", Ц: "цэ", Ч: "чэ", Ш: "ша", Щ: "ща", Ъ: "твёрдый знак", Ы: "ы", Ь: "мягкий знак", Э: "э", Ю: "ю", Я: "я" };
  const info = el("div", { class: "winfo", html: en
    ? "33 letters · <span class='c-red'>10 vowels</span>, <span class='c-blue'>21 consonants</span> and 2 silent signs (ъ, ь)."
    : "33 буквы: <span class='c-red'>10 гласных</span>, <span class='c-blue'>21 согласная</span> и 2 знака без звука (ъ, ь)." });
  box.append(el("div", { style: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(52px, 1fr))", gap: "6px" } }, [...A].map((ch, i) => el("button", {
    style: { height: "56px", borderRadius: "10px", border: "1.5px solid var(--frame)", background: vow.includes(ch) ? "#fff0f0" : none.includes(ch) ? "#f1f3f5" : "#eef5ff", fontSize: "24px", fontWeight: 800, fontFamily: "var(--serif)", cursor: "pointer", color: vow.includes(ch) ? "#e03131" : none.includes(ch) ? "#868e96" : "#1c7ed6" },
    onclick: () => {
      SP.say(names[ch], "ru-RU", 0.8);
      info.innerHTML = en
        ? `<b>${ch}${ch.toLowerCase()}</b> — “${names[ch]}” · Letter ${i + 1} · ${vow.includes(ch) ? "Vowel" : none.includes(ch) ? (ch === "Ъ" ? "Hard sign" : "Soft sign") + " (silent)" : "Consonant"}`
        : `<b>${ch}${ch.toLowerCase()}</b> — «${names[ch]}», ${i + 1}-я буква. ${vow.includes(ch) ? "Гласная." : none.includes(ch) ? "Не обозначает звука." : "Согласная."}`; },
  }, ch))), info);
  return box;
};
