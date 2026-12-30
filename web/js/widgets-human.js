/* ==========================================================================
   Виджеты: русский язык, литература, английский, искусство, музыка,
   обществознание, история
   ========================================================================== */
"use strict";

/** Lesson audio comes with the course. Other entries use the device's speech engine. */
(() => {
  let active;
  const tag = value => String(value).replace(/_/g, "-").toLowerCase();
  const unavailable = () => SP.toast(SP.i18n.language === "en"
    ? "Speech is unavailable. Check the installed voices."
    : "Озвучка недоступна. Проверьте установленные голоса.");

  SP.stopSpeech = function () {
    const old = active;
    active = null;
    if (old) {
      SP.audio.foreground(old, false);
      if (old.player) {
        old.player.onplaying = old.player.onended = old.player.onerror = null;
        old.player.pause();
        old.player.removeAttribute("src");
        old.player.load();
      }
    }
    window.speechSynthesis?.cancel();
  };

  function recording(id) {
    const player = new Audio("media/english/" + id + ".mp3");
    const u = active = {
      player,
      setSpeed(n) { player.playbackRate = n; },
      onend() {},
      onerror() {
        SP.toast(SP.i18n.language === "en"
          ? "Unable to play this recording."
          : "Не удалось воспроизвести запись.");
      }
    };
    function finish(failed) {
      if (active !== u) return;
      active = null;
      SP.audio.foreground(u, false);
      player.onplaying = player.onended = player.onerror = null;
      if (failed) u.onerror({ error: "audio-unavailable" });
      else u.onend();
    }
    player.onplaying = () => { if (active === u) SP.audio.foreground(u, true); };
    player.onended = () => finish(false);
    player.onerror = () => finish(true);
    player.play().catch(() => finish(true));
    return u;
  }

  SP.say = function (text, lang = "en-US", rate = 0.85, voiceIndex = 0, context = "") {
    SP.stopSpeech();
    const wanted = tag(lang);
    const english = wanted.split("-")[0] === "en";
    const clip = english && SP.englishClips?.get(text);
    // Keep 'Lead' (the element) separate from the verb. Lesson recordings
    // are keyed by exact text, so a revised sentence never plays stale audio.
    if (clip && (clip[0] === "c") === (context === "element")) return recording(clip);
    if (!window.speechSynthesis || !window.SpeechSynthesisUtterance) { unavailable(); return; }
    const voices = speechSynthesis.getVoices();
    const same = voices.filter(v => tag(v.lang).split("-")[0] === wanted.split("-")[0]);
    if (voices.length && !same.length) {
      SP.toast(english
        ? (SP.i18n.language === "en" ? "Install an English voice on your device to hear this entry." : "Чтобы услышать это слово, установите английский голос на устройстве.")
        : (SP.i18n.language === "en" ? "Install a Russian voice on your device to hear this entry." : "Чтобы услышать это слово, установите русский голос на устройстве."));
      return;
    }
    const initialism = english && /^(?:IT|PE|AI|UK|USA|US)$/.test(text);
    const u = active = new SpeechSynthesisUtterance(initialism ? text.split("").join(" ") : text);
    const local = same.filter(v => v.localService);
    const available = local.length ? local : same;
    const first = available.find(v => tag(v.lang) === wanted) || available[0];
    const v = voiceIndex && available.length > 1
      ? [first, ...available.filter(v => v !== first)][voiceIndex % available.length] : first;
    u.lang = v ? v.lang.replace(/_/g, "-") : lang;
    u.rate = rate;
    if (v) u.voice = v;
    u.onstart = () => { if (active === u) SP.audio.foreground(u, true); };
    const release = () => {
      SP.audio.foreground(u, false);
      if (active === u) active = null;
    };
    u.onend = release;
    u.onerror = ev => {
      if (active === u && ev.error !== "interrupted" && ev.error !== "canceled") unavailable();
      release();
    };
    speechSynthesis.speak(u);
    return u;
  };
})();

// These widgets display Russian examples alongside interface text. A fragment,
// e.g. «На» or «и», must never be translated independently by the DOM observer.
SP.russianBox = (() => {
  const titles = {
    "Однородные подлежащие и сказуемые": "Compound subjects and predicates",
    "Сравни: одна основа и две": "Compare a single clause with two clauses",
    "Деепричастие подчёркивается как обстоятельство (пунктир с точкой)": "Underline the adverbial participle with a dash-dot line",
    "Определённо-личное предложение. Форма «люблю» указывает на говорящего.": "In this definite-personal sentence, «люблю» identifies the speaker.",
    "Обособленное определение после слова": "A modifier set off by commas after the noun",
    "Две основы — две части": "Two subject–predicate pairs form two clauses",
    "Один оборот перед существительным и после него": "The same participial phrase before and after the noun",
    "Оборот в начале предложения обозначает добавочное действие": "The opening phrase expresses an additional action",
    "Сравни звуки": "Compare the sounds",
    "Слоги и ударение": "Syllables and stress",
    "Ударные слоги · прочитай в ритме": "Stressed syllables · Read in rhythm",
    "Ритм стихотворения · А. С. Пушкин, «Зимнее утро»": "Poetic rhythm · Alexander Pushkin, “Winter Morning”",
    "Ритм стихотворения · А. С. Пушкин, «Зимний вечер»": "Poetic rhythm · Alexander Pushkin, “Winter Evening”",
    "Перенос слов с удвоенными согласными": "Line breaks in words with double consonants",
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
  "Вчера в лесу мы нашли спелые ягоды.": "Yesterday we found ripe berries in the forest.",
  "Люблю грозу в начале мая.": "I love a thunderstorm in early May.",
  "Ночь, тёплая и тихая, опустилась на город.": "Night, warm and quiet, fell over the city.",
  "Солнце село, и небо потемнело.": "The sun set and the sky grew dark.",
  "Мальчик, бегущий по дорожке, упал.": "The boy, who was running along the path, fell.",
  "Бегущий по дорожке мальчик упал.": "The boy running along the path fell.",
  "Закончив уроки, мы пошли домой.": "After finishing our homework, we went home.",
  "Утром мы заметили рыжую белку в лесу.": "In the morning, we spotted a red squirrel in the forest.",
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
        const marks = word.match(/[.,!?;:]+$/)?.[0] || "";
        const sp = el("span", { class: "ul ul-" + role, text: word.slice(0, word.length - marks.length) });
        const group = el("span", { style: { display: "inline-grid", maxWidth: "100%", justifyItems: "center", verticalAlign: "top" } },
          el("span", null, sp, marks), label);
        line.append(group);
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

/** В звуковой схеме одна буква может соответствовать двум отдельным звукам.
 * Формат разметки: буква:звуки:тип. Тип n означает отсутствие своего звука. */
SP.W.sounds = function(o) {
  const en=SP.courseText.english;
  const box=SP.russianBox(o,"Буквы и звуки · выбери слово","Letters and sounds · Choose a word");
  const stage=el("div"),info=el("div",{class:"winfo",role:"status"});
  const types=en?{v:"vowel",s:"soft consonant",h:"hard consonant",n:"silent letter"}:
    {v:"гласный",s:"мягкий согласный",h:"твёрдый согласный",n:"буква без звука"};
  const stress={"яма":0,"юла":2,"щука":1};
  const words=o.words.map(src=>{
    const [word,line]=src.split("=");
    const letters=line.split(",").map((part,i)=>{
      const [letter,raw,kind]=part.split(":");
      const units=raw.replaceAll("'","’").match(/[а-яё]’?/gi)||[];
      const phones=units.map(sound=>{
        const type=sound==="й’"?"s":kind;
        const text=stress[word]===i&&type==="v"?sound+"́":sound;
        return {text,type};
      });
      return {letter,phones};
    });
    return {word,letters};
  });
  const show=i=>{
    const {word,letters}=words[i],row=el("div",{class:"phon"});
    const all=letters.flatMap(t=>t.phones);
    for(const [j,{letter,phones}] of letters.entries()){
      const cell=el("div",{class:"ph",style:{width:(phones.length>1?108:54)+"px"}},el("div",{class:"lt",text:letter}));
      const items=phones.length?phones:[{text:"",type:"n"}];
      const bands=el("div",{style:{display:"flex",gap:"3px"}});
      for(const {text,type} of items){
        const label=text?"["+text+"]":"—";
        bands.append(el("div",{style:{flex:"1"},title:types[type],"aria-label":label+" · "+types[type]},
          el("div",{class:"sd",text:label}),el("div",{class:"bx "+type})));
      }
      cell.append(bands);row.append(cell);
      setTimeout(()=>cell.classList.add("on"),60+j*130);
    }
    stage.replaceChildren(row);
    const transcription="["+all.map(t=>t.text).join("")+"]";
    info.replaceChildren(el("b",{text:word}),en?
      " · "+SP.courseText.count(letters.length,"letter")+", "+SP.courseText.count(all.length,"sound")+" · "+transcription:
      " · букв — "+letters.length+", звуков — "+all.length+" · "+transcription);
    for(const {letter,phones} of letters){
      if(phones.length===1)continue;
      const tip=phones.length===2?(en?" represents two sounds here.":" здесь обозначает два звука."):
        (en?" has no separate sound here.":" здесь не обозначает отдельного звука.");
      info.append(el("div",{text:letter.toUpperCase()+tip}));
    }
    Array.from(btns.children).forEach((btn,j)=>{
      btn.classList.toggle("on",i===j);btn.setAttribute("aria-pressed",i===j);
    });
  };
  const btns=el("div",{class:"wctrl"},words.map(({word},i)=>el("button",{class:"wbtn",text:word,onclick:()=>show(i)})));
  const legend=el("div",{class:"whint center"});
  for(const [k,c] of Object.entries({v:"#e03131",h:"#1c7ed6",s:"#2f9e44",n:"#666"}))
    legend.append(el("span",{style:{color:c},text:k==="n"?" ⬚ ":" ■ "}),types[k]+" ");
  box.append(btns,stage,info,legend,el("div",{class:"whint center",text:en?
    "Simplified school transcription. The mark ’ shows softness. Each coloured block is one sound.":
    "Это упрощённая школьная запись звуков. Штрих ’ обозначает мягкость. Один цветной прямоугольник — один звук."}));
  show(0);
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
  if (o.title && /^(?:ямб|хорей) /.test(o.name)) {
    const label = o.name.startsWith("ямб")
      ? "Iamb (∪ —) · Strong positions on even-numbered syllables"
      : "Trochee (— ∪) · Strong positions on odd-numbered syllables";
    box.append(el("div", { class: "whint", text: en ? label : o.name }));
  }
  const area=el("div",{class:"meter",style:{paddingTop:"15px"}});
  const all=[],lines=[];
  for(const line of o.lines){
    const row=el("div"),marks=[];
    line.split(" ").forEach((word,wi)=>{
      if(wi)row.append(" ");
      const group=el("span",{style:{whiteSpace:"nowrap"}});
      for(const token of word.split("-")){
        const value=token.replace("*","");
        if(!/[аеёиоуыэюя]/i.test(value)){group.append(value);continue;}
        const strong=token.startsWith("*"),sign=strong?"—":"∪";
        const sp=el("span",{class:"syl"+(strong?" st":""),"data-m":sign,text:value});
        all.push(sp);marks.push(sign);group.append(sp);
      }
      row.append(group);
    });
    const output=el("div",{class:"stress-row",style:{letterSpacing:".12em",lineHeight:"1.3",fontSize:"17px",minHeight:"1.3em",color:"var(--accent)",fontWeight:"bold"}});
    area.append(el("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",gap:"4px 16px",flexWrap:"wrap",padding:"14px 10px 6px",borderBottom:"1px solid var(--paper-2)"}},row,output));
    lines.push({marks,output});
  }
  let timers=[];
  const cancel=()=>{timers.forEach(clearTimeout);timers=[];};
  const run=()=>{
    cancel();
    all.forEach(s=>s.classList.remove("lit"));
    lines.forEach(t=>t.output.textContent="");
    const step=matchMedia("(prefers-reduced-motion: reduce)").matches?0:160;
    all.forEach((s,i)=>timers.push(setTimeout(()=>s.classList.add("lit"),step*(i+1))));
    let n=0;
    for(const {output,marks} of lines){
      n+=marks.length;
      timers.push(setTimeout(()=>output.textContent=marks.join(" "),step*(n+1)));
    }
  };
  SP.onVisible(box, v => { if (v && !box._done) { box._done = true; run(); } });
  SP.onLeave(cancel);
  box.append(area,el("div",{class:"wctrl"},el("button",{class:"wbtn",text:en?"↺ Replay":"↺ Ещё раз",onclick:run})),
    el("div",{class:"whint",text:en?"— stressed syllable, ∪ unstressed syllable":"— ударный слог, ∪ безударный"}));
  return box;
};

/** Слова с озвучкой: o: {words:[["apple","[ˈæpl]","яблоко"], ...], lang:"en-US"} */
SP.W.speak = function (o) {
  const en = SP.courseText.english;
  const box = SP.wbox(o.title || (en ? "Select a word to listen" : "Нажми на слово, чтобы послушать"));
  const grid = el("div", { class: "words" });
  const lang = o.lang || "en-GB";
  const meanings = [];
  o.words.forEach(([w, tr, ru]) => {
    const rus = lang.startsWith("ru");
    const spoken = rus && o.stress ? w.toLowerCase() : w === "Z" && tr === "[zed]" ? "zed" : w;
    const note = rus && en && ru ? SP.i18n.translate(ru) : ru;
    const hint = note ? el("span", { lang: rus && en ? "en" : "ru",
      title: rus ? (en ? "Pronunciation note" : "Подсказка по произношению") : (en ? "Russian meaning" : "Значение по-русски"),
      translate: "no" }, tr ? " · " : null, el("span", { text: note })) : null;
    if (hint && lang.startsWith("en") && /[А-Яа-яЁё]/.test(ru)) meanings.push(hint);
    grid.append(el("button", { class: "word", type: "button", onclick: () => SP.say(spoken, lang) },
      el("span", { class: "sp", "aria-hidden": "true" }, SP.icon("sound")),
      el("span", null, el("b", { text: w, lang, translate: "no" }),
        el("small", null, tr ? el("span", { text: tr, translate: "no" }) : null, hint))));
  });
  box.append(grid);
  if (meanings.length) {
    const toggle = el("button", { type: "button", class: "wbtn", translate: "no" });
    function show(visible) {
      toggle.setAttribute("aria-expanded", String(visible));
      toggle.textContent = en ? (visible ? "Hide Russian meanings" : "Show Russian meanings")
        : (visible ? "Скрыть перевод" : "Показать перевод");
      meanings.forEach(item => { item.hidden = !visible; });
    }
    toggle.onclick = () => show(meanings[0].hidden);
    show(!en);
    box.append(el("div", { class: "wctrl" }, toggle));
  }
  return box;
};

// Written and spoken forms used by the English counting and clock exercises.
(() => {
  const small = "zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen".split(" ");
  const tens = ["", "", "twenty", "thirty", "forty", "fifty", "sixty", "seventy", "eighty", "ninety"];
  const special = {1:"first", 2:"second", 3:"third", 5:"fifth", 8:"eighth", 9:"ninth", 12:"twelfth"};
  function word(n, ordinal = false) {
    if (n === 100) return ordinal ? "one hundredth" : "one hundred";
    if (n < 20) return ordinal ? special[n] || small[n] + "th" : small[n];
    const ten = tens[Math.floor(n/10)];
    if (n % 10) return ten + "-" + word(n % 10, ordinal);
    return ordinal ? ten.slice(0, -1) + "ieth" : ten;
  }
  function suffix(n) {
    return n >= 11 && n <= 13 ? "th" : (["th", "st", "nd", "rd"][n % 10] || "th");
  }
  SP.englishTimeOfDay = m => {
    if (m === 0) return "midnight";
    if (m === 720) return "noon";
    const mm = m % 60, h = word((Math.floor(m / 60) + (mm > 30 ? 1 : 0)) % 12 || 12);
    if (!mm) return h + " o’clock";
    const d = Math.min(mm, 60 - mm);
    const minutes = d === 30 ? "half" : d === 15 ? "a quarter"
      : word(d) + (d % 5 === 0 ? "" : d === 1 ? " minute" : " minutes");
    return minutes + (mm > 30 ? " to " : " past ") + h;
  };
  SP.W.englishNumber = () => {
    const en = SP.courseText.english;
    const box = SP.wbox(en ? "Count and put in order · 1–100" : "Счёт и порядок · от 1 до 100");
    box.setAttribute("translate", "no");
    const out = el("div", { class:"en-count", role:"status" });
    const row = (label, cls) => {
      const num = el("b"), text = el("span", {lang:"en-GB"});
      const btn = el("button", {type:"button",class:"en-word "+cls, onclick:()=>SP.say(text.textContent,"en-GB")},
        el("span",{class:"en-label",text:label}), num, text, SP.icon("sound"));
      out.append(btn);
      return (number, name) => {
        btn.hidden = !name;
        num.textContent = number;
        text.textContent = name;
      };
    };
    const number = row(en?"How many?":"Сколько?", "en-cardinal");
    const ordinal = row(en?"Which position?":"Который по счёту?", "en-ordinal");
    const date = row(en?"Date in May":"Дата в мае", "en-date");
    function show(n){
      number(n, word(n));
      ordinal(n+suffix(n), word(n,true));
      date(n<=31 ? n+" May" : "", n<=31 ? "the "+word(n,true)+" of May" : "");
    }
    const slider = SP.slider(en?"Number":"Число",1,100,1,21,show);
    const jumps = el("div", {class:"wctrl"});
    [5,8,9,12,20,21,31,40,100].forEach(n => jumps.append(el("button",{
      class:"wbtn", type:"button", text:String(n), onclick:()=>slider.set(n)
    })));
    box.append(el("p",{text: en ? "Choose a number and read both forms. Select a line to hear it. For 1 to 31, try saying a date too."
      : "Выбери число и прочитай обе формы. Нажми на строку, чтобы послушать. Для чисел до 31 включительно попробуй ещё назвать дату."}),
      out, el("div", {class:"wctrl"}, slider), jumps);
    show(21);
    return box;
  };
})();

/** Пианино с нотным станом. */
SP.W.piano = function (o) {
  const en = SP.courseText.english, letters = "CDEFGABC", keymap = "ASDFGHJK";
  const box = SP.wbox(o.title || (en ? "Play a note · use the keys A S D F G H J K" : "Сыграй ноту · попробуй клавиши A S D F G H J K"));
  const names = en ? ["Do", "Re", "Mi", "Fa", "Sol", "La", "Si", "Do"] : ["до", "ре", "ми", "фа", "соль", "ля", "си", "до"];
  const steps = [0, 2, 4, 5, 7, 9, 11, 12], voices = new Set(), whites = [];
  let ac = null, melodyTimers = [];
  const staff = el("div", { class: "staff", translate: "no", "aria-hidden": "true" });
  const result = el("div", { class: "whint", translate: "no", role: "status" });
  const drawStaff = (i, sharp, label) => {
    let s = '<svg viewBox="0 0 640 130" fill="#1e2230">';
    for (let k = 0; k < 5; k++) {
      const y = 92 - 14 * k;
      s += '<path d="M20 ' + y + 'H620" stroke="#1e2230" stroke-width="1.3"/>';
    }
    // The clef winds around the G line (second from the bottom).
    s += '<path fill="none" stroke="#1e2230" stroke-width="3" d="M50 86 C33 78 46 58 61 66 C81 78 59 105 40 90 C8 64 79 46 50 12 Q38 22 46 47 L59 106 Q60 120 47 116 Q41 114 43 108"/><path d="M50 12 Q72 35 41 59 Q21 77 44 92 Q14 80 38 55 Q63 31 50 12 M44 81 Q41 68 55 68 Q71 68 65 85 Q76 69 60 64 Q43 59 42 76Z"/><circle cx="45" cy="108" r="4.3"/>';
    if (i != null) {
      const y = 106 - 7 * i, down = i >= 6, x = down ? 311 : 329;
      if (i === 0) s += '<path d="M303 106H337" stroke="#1e2230" stroke-width="1.6"/>';
      if (sharp) s += '<path stroke="#4c5fd5" stroke-width="1.6" d="M286 ' + (y - 12) + 'v27 M293 ' + (y - 15) + 'v27"/><path stroke="#4c5fd5" stroke-width="4" d="M282 ' + (y - 2) + 'l15 -5 M282 ' + (y + 7) + 'l15 -5"/>';
      s += '<ellipse cx="320" cy="' + y + '" rx="10" ry="7" fill="#4c5fd5" transform="rotate(-20 320 ' + y + ')"/><path d="M' + x + ' ' + (y + (down ? 2 : -2)) + 'v' + (down ? 45 : -45) + '" stroke="#4c5fd5" stroke-width="2"/>';
    }
    staff.innerHTML = s + '</svg>';
    result.textContent = label || (en ? "Treble clef · find middle C (C4)" : "Скрипичный ключ · найди до первой октавы (C4)");
  };
  const play = (f, key) => {
    if (!box.isConnected) return;
    ac = ac || new AudioContext();
    if (ac.state === "suspended") ac.resume();
    const t = ac.currentTime, osc = ac.createOscillator(), g = ac.createGain(), osc2 = ac.createOscillator(), g2 = ac.createGain();
    osc.type = "triangle"; osc.frequency.value = f; osc2.type = "sine"; osc2.frequency.value = f * 2;
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.25, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + 1.3);
    g2.gain.setValueAtTime(0.05, t); g2.gain.exponentialRampToValueAtTime(0.0001, t + 0.8);
    osc.connect(g).connect(ac.destination); osc2.connect(g2).connect(ac.destination); osc.start(t); osc2.start(t); osc.stop(t + 1.4); osc2.stop(t + 1);
    voices.add(osc); SP.audio.foreground(osc, true);
    osc.onended = () => { if (voices.delete(osc)) SP.audio.foreground(osc, false); };
    key.classList.add("on"); clearTimeout(key._up);
    key._up = setTimeout(() => key.classList.remove("on"), 220);
  };
  const piano = el("div", { class: "piano", translate: "no" });
  const add = (i, sharp) => {
    const f = 440 * 2 ** ((steps[i] + Number(sharp) - 9) / 12);
    const note = letters[i] + (sharp ? "♯" : "") + (i === 7 ? "5" : "4");
    const label = names[i] + (sharp ? (en ? " sharp" : "-диез") : "") + " · " + note + " · " +
      f.toFixed(2).replace(".", en ? "." : ",") + (en ? " Hz" : " Гц");
    const key = el("button", { type: "button", class: "pk" + (sharp ? " black" : ""), title: label, "aria-label": label });
    const strike = () => { play(f, key); drawStaff(i, sharp, label); };
    key.onpointerdown = e => { if (e.button === 0) strike(); };
    key.onclick = e => { if (e.detail === 0) strike(); };
    if (sharp) key.style.left = "calc(" + (i + 1) * 12.5 + "% - 3.5%)";
    else { key.append(el("span", { text: names[i] }), el("small", { text: note })); whites.push(strike); }
    piano.append(key);
  };
  for (let i = 0; i < steps.length; i++) {
    add(i, false);
    if (steps[i + 1] - steps[i] === 2) add(i, true);
  }
  const onKey = e => {
    if (!box.isConnected || !box.getClientRects().length || e.ctrlKey || e.metaKey || e.altKey || e.repeat ||
        document.querySelector(".modal-bg") || document.activeElement.matches("input,textarea,[contenteditable]")) return;
    const i = keymap.indexOf((e.code.startsWith("Key") ? e.code.slice(3) : e.key).toUpperCase());
    if (i >= 0) whites[i]();
  };
  document.addEventListener("keydown", onKey);
  SP.onLeave(() => {
    document.removeEventListener("keydown", onKey);
    melodyTimers.forEach(clearTimeout);
    for (const key of piano.children) clearTimeout(key._up);
    for (const voice of voices) SP.audio.foreground(voice, false);
    voices.clear();
    ac?.close();
  });
  drawStaff(null);
  box.append(staff, result, piano);
  if (o.melody) {
    box.append(el("div", { class: "wctrl" }, el("button", { class: "wbtn", text: "▶ " + (o.melodyName || (en ? "Melody" : "Мелодия")), onclick: () => {
      melodyTimers.forEach(clearTimeout);
      melodyTimers = o.melody.map((n, j) => setTimeout(() => {
        if (box.isConnected && whites[n]) whites[n]();
      }, j * 380));
    } })));
  }
  return box;
};

/** Смешивание красок и цветовой круг. */
SP.W.palette = function (o) {
  const en = SP.courseText.english;
  const box = SP.wbox(o.title ? SP.i18n.translate(o.title) : en ? "Mix two paints" : "Смешай две краски");
  box.setAttribute("translate","no");
  // Illustrative swatches for the traditional red, yellow and blue palette.
  // Actual pigment mixtures vary, so these are examples, not RGB averages.
  const paints = [
    ["Красная","Red","#df3132"], ["Жёлтая","Yellow","#ffdb37"], ["Синяя","Blue","#255acb"],
    ["Белая","White","#ffffff"], ["Чёрная","Black","#1c1b21"]
  ];
  const mixtures = {
    "01":["оранжевый","orange","#f88022"], "02":["фиолетовый","violet","#853fb7"],
    "03":["розовый","pink","#f397a4"], "04":["бордовый","burgundy","#832532"],
    "12":["зелёный","green","#3e9a47"], "13":["светло-жёлтый","pale yellow","#fff2a2"],
    "14":["оливковый","olive","#858137"], "23":["голубой","light blue","#8dbef2"],
    "24":["тёмно-синий","dark blue","#142e68"], "34":["серый","grey","#8a8a8a"]
  };
  const names = paints.map(p => p[en ? 1 : 0]);
  const res = el("div", { class:"mix-res", "aria-hidden":"true" });
  const info = el("div", { class:"bigtext", role:"status" });
  let sel = [];
  const buttons = paints.map((p,i) => el("button", {
    type:"button", class:"sw", title:names[i], "aria-label":names[i], style:{background:p[2]},
    onclick:()=>{
      if (sel.includes(i)) sel=sel.filter(n=>n!==i);
      else sel=sel.concat(i).slice(-2);
      update();
    }
  }));
  function update() {
    buttons.forEach((b,i)=>{
      b.classList.toggle("sel",sel.includes(i));
      b.setAttribute("aria-pressed",String(sel.includes(i)));
    });
    const result = sel.length===2 ? mixtures[sel.slice().sort().join("")] : null;
    res.style.background = result ? result[2] : sel.length ? paints[sel[0]][2] : "transparent";
    info.textContent = result ? names[sel[0]]+" + "+names[sel[1]]+" → "+result[en ? 1 : 0]
      : sel.length ? names[sel[0]]+" + ?" : (en ? "Choose two paints" : "Выбери две краски");
  }
  update();
  box.append(el("div",{class:"swatches"},buttons),res,info,el("div",{class:"whint center",text: en
    ? "Try two colours, then replace one of them. These are sample mixtures. Real results depend on the pigments and how much of each paint you use."
    : "Выбери две краски, затем замени одну из них. Здесь показаны примеры смесей. Точный оттенок зависит от пигментов и количества каждой краски."}));
  return box;
};

/** Галерея картин: o: {items:[["img/art/x.jpg","Название","Автор, год"], ...]} */
SP.W.gallery = function (o) {
  const box = SP.wbox(o.title || (SP.courseText.english ? "Gallery · select an image to enlarge it" : "Галерея · нажми, чтобы увеличить"));
  const complete=o.items.length===1||o.items.some(([src])=>src.startsWith("img/art/"))||o.fullImages;
  box.append(el("div", { class: "gallery"+(complete?" gallery-complete":"")+(o.guides?" gallery-study":"") }, o.items.map(([src, n, a],i) => {
    // Read each translated field separately. Their concatenation has no catalogue entry.
    const name=el("b",{text:n}), byline=el("span",{text:a});
    const open=()=>SP.lightbox(src, [name.textContent,byline.textContent].filter(Boolean).join(" — "));
    const figure=el("figure", {
      role:"button", tabindex:"0", onclick:open,
      onkeydown:e=>{if(e.key==="Enter" || e.key===" "){ e.preventDefault(); open(); }}
    }, el("img", { src, alt:n, loading:"lazy", style:{ objectPosition:SP.focus(src) } }),
       el("figcaption", null, name, byline));
    const guide=o.guides?.[i];
    if(!guide)return figure;
    const en=SP.courseText.english;
    const [width,height,x,y,ends,ruSummary,enSummary]=guide;
    const image=figure.querySelector('img');
    const ink=ends.map(([a,b])=>"M"+a+" "+b+"L"+x+" "+y).join("");
    const lines=el("div",{class:"art-guides",hidden:true,"aria-hidden":"true",
      html:'<svg viewBox="0 0 '+width+' '+height+'" fill="none" focusable="false">'+
        '<path d="'+ink+'" stroke="#2b2640" stroke-width="5" opacity=".8"/>'+
        '<path d="'+ink+'" stroke="#ffec93" stroke-width="3" stroke-dasharray="11 4"/>'+
        '<circle cx="'+x+'" cy="'+y+'" r="7" stroke="#fff" stroke-width="2.5" fill="#c4374f"/></svg>'});
    const frame=el("div",{class:"art-frame"});
    image.replaceWith(frame);
    frame.append(image,lines);
    const note=el("div",{role:"status",class:"whint"});
    const btn=el("button",{type:"button",class:"wbtn","aria-pressed":"false",
      text:en?"Show perspective guides":"Показать линии перспективы",onclick:()=>{
        const on=lines.hidden;
        lines.hidden=!on;
        btn.setAttribute("aria-pressed",String(on));
        btn.textContent=on?(en?"Hide guides":"Скрыть линии"):(en?"Show perspective guides":"Показать линии перспективы");
        note.textContent=on?(en?enSummary:ruSummary):"";
      }});
    return el("div",{class:"art-study"},figure,btn,note);
  })));
  const credits=o.items.map(([src],i)=>{
    if(!SP.CREDITS?.[src]?.page)return null;
    const caption=SP.mediaCaption(src);
    caption.prepend(el("b",{text:(SP.courseText.english?"Image ":"Изображение ")+(i+1)}));
    return caption;
  }).filter(Boolean);
  if(credits.length)box.append(el("details",{class:"gallery-sources"},
    el("summary",{text:SP.courseText.english?"Image credits and licences":"Авторы изображений и лицензии"}),...credits));
  return box;
};

/** Пирамида уровней (Маслоу, экологическая и т.п.): o: {levels:[["верх","описание","#цвет"], ... низ]} */
SP.W.pyramid = function (o) {
  const box = SP.wbox(o.title || "Пирамида · наведи на уровень");
  const n = o.levels.length;
  const info = el("div", { class: "winfo", html: o.hint || (SP.courseText.english ? "Select a level of the pyramid." : "Выбери уровень пирамиды.") });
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
  stage.querySelectorAll("g[data-i]").forEach((g, i) => {
    const [t, d] = o.levels[i];
    const reveal = () => { info.innerHTML = "<b>" + SP.md(t) + "</b> — " + SP.md(d); };
    g.setAttribute("role", "button");
    g.setAttribute("tabindex", "0");
    g.setAttribute("aria-label", stripHtml(SP.md(t)));
    for (const event of ["mouseenter", "click", "focus"]) g.addEventListener(event, reveal);
    g.addEventListener("keydown", e => {
      if (e.key === " " || e.key === "Enter") { e.preventDefault(); reveal(); }
    });
  });
  info.setAttribute("aria-live", "polite");
  box.append(stage, info);
  return box;
};

/** Спрос и предложение. */
SP.W.market = function (o) {
  const en = SP.courseText.english;
  const box = SP.wbox(o.title || (en ? "Supply and demand" : "Спрос и предложение"));
  const [cv,c] = SP.canvas(640,350);
  cv.setAttribute("role","img");
  const info = el("div", { class:"winfo", role:"status", translate:"no" });
  const guide=el("div",{class:"whint center",translate:"no",text:en?
    "Change one slider at a time. Blue shows demand, red shows supply. Both shifts start at zero.":
    "Передвигай по одному ползунку. Синим показан спрос, красным — предложение. В начале оба сдвига равны нулю."});
  let dS=0,dD=0;
  const draw=()=>{
    const X=q=>53+q*4.05,Y=p=>307-p*2;
    const axis="#263048",blue="#3e52ca",red="#c92933";
    const line=(a,b,x,y,color,width=1)=>{
      c.strokeStyle=color;c.lineWidth=width;c.beginPath();c.moveTo(X(a),Y(b));c.lineTo(X(x),Y(y));c.stroke();
    };
    c.clearRect(0,0,c.W,c.H);
    c.font="600 12px Manrope";c.fillStyle=axis;
    for(let i=0;i<=140;i+=20){
      if(i){
        line(0,i,140,i,"#dfe2e9");line(i,0,i,140,"#dfe2e9");
        c.textAlign="right";c.fillText(String(i),X(0)-7,Y(i)+4);
      }
      c.textAlign="center";c.fillText(String(i),X(i),Y(0)+16);
    }
    line(0,140,0,0,axis,1.5);line(0,0,140,0,axis,1.5);
    c.font="700 13px Manrope";
    c.textAlign="left";c.fillText(en?"Price P":"Цена P",X(0),16);
    c.textAlign="right";c.fillText(en?"Quantity Q":"Количество Q",X(140),343);
    const q=(100+dD-dS)/2,p=q+dS;
    c.setLineDash([4,4]);line(0,p,q,p,axis);line(q,p,q,0,axis);c.setLineDash([]);
    line(0,100+dD,100+dD,0,blue,3);
    line(Math.max(0,-dS),Math.max(0,dS),Math.min(140,140-dS),Math.min(140,140+dS),red,3);
    c.beginPath();c.arc(X(q),Y(p),6,0,Math.PI*2);c.fillStyle="#198052";c.fill();
    c.strokeStyle="white";c.lineWidth=2;c.stroke();
    const num=x=>String(x).replace(".",en?".":",");
    const s=dS?(" "+(dS>0?"+":"−")+" "+Math.abs(dS)):"";
    const demand=(en?"Demand":"Спрос")+"   P = "+(100+dD)+" − Q";
    const supply=(en?"Supply":"Предложение")+"   P = Q"+s;
    c.fillStyle=blue;c.fillText(demand,360,16);
    c.fillStyle=red;c.fillText(supply,620,16);
    const heading=en?"Equilibrium":"Равновесие";
    info.innerHTML="<b>"+heading+" &nbsp; P = "+num(p)+", Q = "+num(q)+"</b>. "+
      (en ? (dD>0?"Demand rose. ":dD<0?"Demand fell. ":"")+
        (dS>0?"Higher costs reduced supply.":dS<0?"Lower costs increased supply.":""):
        (dD>0?"Спрос вырос. ":dD<0?"Спрос снизился. ":"")+
        (dS>0?"Издержки выросли, предложение сократилось.":dS<0?"Издержки снизились, предложение выросло.":""));
    cv.setAttribute("aria-label",demand+". "+supply+". "+info.textContent);
  };
  const signed=v=>v>0?"+"+v:String(v).replace("-","−");
  box.append(guide,cv,info,el("div",{class:"wctrl"},
    SP.slider(en?"Demand shift":"Сдвиг спроса",-30,30,5,0,v=>{dD=v;draw();},signed),
    SP.slider(en?"Change in unit costs":"Изменение издержек на единицу",-30,30,5,0,v=>{dS=v;draw();},signed)));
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
