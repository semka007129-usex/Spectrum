/* ==========================================================================
   Урок: построитель блоков, общие визуальные блоки, окно «Материал».
   Блоки создаются в файлах data/*.js функциями-помощниками: H, P, L, NOTE,
   Q, T, ROW, W, IMG, SVG, STEPS, CARDS, TREE (см. UPDATE_GUIDE.md).
   ========================================================================== */
"use strict";

SP.drawingSteps = function(svg, {ru,en,seconds}){
  const english=SP.courseText.english, labels=english?en:ru;
  const panel=el("div",{class:"wctrl drawing-steps",role:"group",translate:"no",
      "aria-label":english?"Drawing stages":"Этапы рисования"});
  function select(index){
    svg.pauseAnimations();
    svg.setCurrentTime(index ? seconds[index-1] : 0);
    if(!index)svg.unpauseAnimations();
    buttons.forEach((b,j)=>b.setAttribute("aria-pressed",String(index===j)));
  }
  const buttons=[english?"Play":"Показать всё", ...labels].map((s,i)=>el("button",{
    type:"button",class:"wbtn","aria-pressed":String(i===0),text:s,onclick:()=>select(i)
  }));
  panel.append(...buttons);
  if(matchMedia("(prefers-reduced-motion: reduce)").matches) select(seconds.length);
  return panel;
};

/* ---------- Помощники для файлов контента ---------- */
const H = (text) => ({ b: "h", text });
const H3 = (text) => ({ b: "h3", text });
const P = (text) => ({ b: "p", text });
const L = (items, ordered) => ({ b: "list", items, ordered });
const NOTE = (text, title, kind) => ({ b: "note", text, title, kind });
const Q = (text, author) => ({ b: "quote", text, author });
const T = (head, rows) => ({ b: "table", head, rows });
const ROW = (left, right, cls) => ({ b: "row", left: [].concat(left), right: [].concat(right), cls });
const W = (name, o) => ({ b: "w", name, o: o || {} });
const IMG = (src, cap, credit) => ({ b: "img", src, cap, credit });
const SVG = (svg, cap, o) => ({ b: "svg", svg, cap, o: o || {} });
const STEPS = (items, title) => W("steps", { items, title });
const CARDS = (cards, title) => W("cards", { cards, title });
const TREE = (root, title) => W("tree", { root, title });
/** Вкладки «читать подробнее»: TABS([["Заголовок", [блоки…]], …], "заголовок") */
const TABS = (tabs, title) => ({ b: "tabs", tabs, title });
/** Раскрывающийся блок: MORE("Подробнее о…", [блоки…]) */
const MORE = (title, blocks) => ({ b: "more", title, blocks: [].concat(blocks) });
/** Картинки-кнопки: PICS([["img/…", "Название", "описание", "источник"], …], "заголовок") — клик открывает окно */
const PICS = (items, title) => W("pics", { items, title });
/** Карта: MAP({region, title, areas, points, arrows, stages}) — см. widgets-map.js */
const MAP = (o) => W("map", o);

SP.W = {}; // реестр виджетов: SP.W.имя = (opts) => HTMLElement
const lessonTableCell = (head, index, value) =>
  index===0 && /^(?:Код Python|Python code)$/.test(head?.[0])
    ? '<span class="mono" style="white-space:pre" translate="no">'+value.replace(/&/g,"&amp;").replace(/</g,"&lt;")+'</span>' :
  SP.md(/^(Ед\.|Единица(?: измерения)?|Единицы(?: измерения)?)$/.test(head?.[index] || "") && typeof value === "string"
    ? SP.measurements.unit(value) : value);

const lessonTableHead = b => b.head.map((h,i) => {
  const size=b.headSpans?.[i]??1;
  if (!size) return null;
  return el("th", size>1 ? { html:SP.md(h), colspan:size, scope:"colgroup", style:{textAlign:"center"} } : { html:SP.md(h) });
});

SP.renderBlock = function (b) {
  switch (b.b) {
    case "reviewCase": {
      const box = el("div", { class: "case-brief", translate:"no" });
      SP.discovery.addNotes(box, SP.lessonIndex[b.key]);
      return box;
    }
    case "reading": return el("p", { class: "reveal u-reading", translate:"no", text:b.text });
    case "h": return el("h2", { class: "reveal", html: SP.md(b.text) });
    case "h3": return el("h3", { class: "reveal", html: SP.md(b.text) });
    case "p": return el("p", { class: "reveal", html: SP.md(b.text) });
    case "list": return el(b.ordered ? "ol" : "ul", { class: "list reveal" }, b.items.map(i => el("li", { html: SP.md(i) })));
    case "note": return el("div", { class: "note reveal " + (b.kind || "") },
      el("span", { class: "nt", text: b.title || ({ fact: "Интересно", warn: "Внимание", ok: "Совет" }[b.kind] || "Запомни") }),
      el("div", b.native ? { translate:"no", text:b.text } : { html: SP.md(b.text) }));
    case "quote": return el("div", { class: "quote reveal", html: SP.md(b.text) }, b.author ? el("cite", { text: "— " + SP.i18n.translate(b.author) }) : null);
    case "table": return el("div", { class: "table-wrap reveal" }, el("table", { class: "t" },
      b.head ? el("thead", null, el("tr", null, lessonTableHead(b))) : null,
      el("tbody", null, b.rows.map(r => el("tr", null, r.map((c, i) => el("td", { html: lessonTableCell(b.head, i, c) })))))));
    case "row": return el("div", { class: "row " + (b.cls || "") },
      el("div", null, b.left.map(SP.renderBlock)), el("div", null, b.right.map(SP.renderBlock)));
    case "img": {
      const alt=stripHtml(SP.md(b.cap || ""));
      return el("div", { class: "figure block reveal" }, el("img", { src: b.src, alt, loading: "lazy",
        role:"button", tabindex:0, "aria-label": (SP.courseText.english ? "Enlarge image" : "Увеличить изображение") + (alt?" · "+alt:""),
        onkeydown:e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault(); if(!e.repeat)e.currentTarget.click();}} }),
        SP.mediaCaption(b.src, b.cap, b.credit));
    }
    case "tabs": {
      const box = el("div", { class: "widget rtabs block reveal" });
      if (b.title) box.append(el("div", { class: "wt", text: b.title }));
      const strip = el("div", { class: "rtab-strip" }), pane = el("div", { class: "rtab-pane" });
      const cache = [];
      const show = i => {
        $$(".rtab", strip).forEach((x, j) => {
          x.classList.toggle("active", i === j);
          x.setAttribute("aria-pressed", String(i === j));
        });
        pane.innerHTML = "";
        if (!cache[i]) {
          cache[i] = el("div", null, b.tabs[i][1].map(SP.renderBlock));
          if(b.reviewKeys?.[i])cache[i].dataset.reviewLesson=b.reviewKeys[i];
          if (SP.gloss) SP.gloss.link(cache[i]);
        }
        pane.append(cache[i]);
        $$(".reveal, .ul, .hl, .mw", cache[i]).forEach(n => n.classList.add("on"));
        requestAnimationFrame(() => SP.fit(cache[i]));
      };
      b.tabs.forEach(([t], i) => strip.append(el("button", { class: "rtab", html: SP.md(t), onclick: () => show(i) })));
      box.append(strip, pane);
      show(0);
      return box;
    }
    case "more": {
      let body = null;
      const box = el("div", { class: "more block reveal" });
      const head = el("button", { class: "more-head", "aria-expanded":"false", onclick: () => {
        if (!body) { body = el("div", { class: "more-body" }, b.blocks.map(SP.renderBlock)); if (SP.gloss) SP.gloss.link(body); box.append(body); $$(".reveal, .ul, .hl, .mw", body).forEach(n => n.classList.add("on")); }
        head.setAttribute("aria-expanded", String(box.classList.toggle("open")));
        if (box.classList.contains("open")) requestAnimationFrame(() => SP.fit(body));
      } }, el("span", { class: "more-ic", text: "+" }), el("span", { class: "more-t", html: SP.md(b.title) }), el("span", { class: "more-r", text: "читать подробнее" }));
      if(b.choices) head.querySelector(".more-t").append(SP.higher.alternatives(b.choices));
      box.append(head);
      return box;
    }
    case "svg": {
      const f = el("div", { class: "figure block reveal" + (b.o.card === false ? "" : " widget") });
      if (b.o.title) f.append(el("div", { class: "wt", text: b.o.title }));
      f.append(el("div", { class: "svgbox", html: b.svg }));
      if(b.o.stages)f.append(SP.drawingSteps(f.querySelector(".svgbox svg"),b.o.stages));
      if(b.o.branch)f.append(SP.branchControls(f.querySelector(".svgbox svg")));
      if (b.cap) f.append(el("div", { class: "cap", html: SP.md(b.cap) }));
      return f;
    }
    case "w": {
      const fn = SP.W[b.name];
      if (!fn) return el("div", { class: "note warn", text: "Виджет «" + b.name + "» не найден" });
      let node;
      try { node = fn(b.o); } catch (e) { console.error(e); node = el("div", { class: "note warn", text: "Ошибка виджета " + b.name + ": " + e.message }); }
      node.classList.add("block", "reveal");
      return node;
    }
  }
  return el("div", { text: "?" });
};

/** Каркас виджета с заголовком */
SP.wbox = function (title, ...kids) {
  return el("div", { class: "widget" }, title ? el("div", { class: "wt", text: title }) : null, ...kids);
};
SP.slider = function (label, min, max, step, value, onInput, fmt) {
  const val = el("span", { class: "val" });
  const inp = el("input", { type: "range", min, max, step, value });
  const upd = () => { val.textContent = fmt ? fmt(+inp.value) : inp.value; onInput(+inp.value); };
  inp.addEventListener("input", upd);
  const lab = el("label", null, label, inp, val);
  lab.set = v => { inp.value = v; upd(); };
  setTimeout(upd);
  return lab;
};

/* ==========================================================================
   Общие блоки-виджеты: шаги, карточки, дерево, «печатающиеся» формулы
   ========================================================================== */

/** Шаги процесса: появляются по очереди со стрелками. items: ["текст", ...] или [["заголовок","текст"], ...] */
SP.W.steps = function (o) {
  const box = SP.wbox(o.title || null);
  const list = el("div", { class: "steps" + (o.vertical ? " vertical" : "") });
  o.items.forEach((it, i) => {
    const [t, d] = Array.isArray(it) ? it : [null, it];
    if (i) list.append(el("div", { class: "step-arrow", style: { transitionDelay: (i * 0.35 - 0.15) + "s" }, text: o.vertical ? "↓" : "→" }));
    list.append(el("div", { class: "step", style: { transitionDelay: i * 0.35 + "s" } },
      el("div", { class: "sn", text: o.icons ? o.icons[i] : i + 1 }),
      t ? el("div", { class: "st", html: SP.md(t) }) : null,
      el("div", { class: "sd", html: SP.md(d) })));
  });
  box.append(list);
  return box;
};

// Controls also occur in lazily built tabs and expandable blocks.
function enableLessonControl(control) {
  control.setAttribute("role","button");
  control.tabIndex=0;
  control.addEventListener("keydown",ev=>{
    if (ev.target===control && (ev.key===" " || ev.key==="Enter")) {
      ev.preventDefault();
      if (!ev.repeat) control.click();
    }
  });
}

/** Карточки-перевёртыши: [["лицо", "оборот"], ...] */
SP.W.cards = function (o) {
  const box = SP.wbox(o.title || "Нажми на карточку, чтобы перевернуть");
  const grid = el("div", { class: "flip-grid" });
  for (const [a, b] of o.cards) {
    const c = el("div", { class: "flip", "aria-pressed":"false", onclick: () =>
      c.setAttribute("aria-pressed", String(c.classList.toggle("flipped"))) },
      el("div", { class: "flip-in" }, el("div", { class: "ff" }, el("div", { html: SP.md(a) })), el("div", { class: "fb" }, el("div", { html: SP.md(b) }))));
    enableLessonControl(c);
    grid.append(c);
  }
  box.append(grid);
  return box;
};

/** Дерево-схема: {t:"корень", c:[{t:"ветвь", c:[...]}, ...]} */
SP.W.tree = function (o) {
  const node = n => el("li", null, el("span", { class: "tn", html: SP.md(n.t) }), n.c && n.c.length ? el("ul", null, n.c.map(node)) : null);
  return SP.wbox(o.title || null, el("div", { class: "tree" }, el("ul", null, node(o.root))));
};

/** «Видео»: формулы и строки пишутся сами; клик — пауза. lines: ["...", ...] */
SP.W.type = function (o) {
  if (o.source) return SP.sourceSteps(o);
  const box = SP.wbox(o.title || "Анимация · клик — пауза");
  const out = el("div", { class: "typer" + (o.big ? " big" : "") });
  const bar = el("div", { class: "typer-bar" }, el("i"));
  box.append(out, bar);
  // Translate a complete line only once. A partial Russian example can be a
  // different dictionary entry and must stay intact as the letters appear.
  const lines = o.lines.map(line => SP.i18n.translate(line));
  out.setAttribute("translate", "no");
  const total = lines.reduce((s, l) => s + l.length + 14, 0);
  const speed = o.speed || 22; // символов в секунду
  let rendered = -1;
  const ctl = SP.loop(box, (t) => {
    const pos = Math.floor(t * speed) % (total + speed * 3);
    if (pos === rendered) return;
    rendered = pos;
    let left = pos, html = "";
    for (const ln of lines) {
      if (left <= 0) break;
      const n = Math.min(ln.length, left);
      const shown = ln.slice(0, n);
      html += `<div class="tl${n < ln.length ? " cur" : ""}">${SP.md(shown, false).replace(/\{[^}]*$/, "")}</div>`;
      left -= ln.length + 14;
    }
    out.innerHTML = html;
    bar.firstChild.style.width = Math.min(100, pos / total * 100) + "%";
  }, { clickPause: true });
  return box;
};

// Code is literal text. Keep indentation intact and make it possible to
// inspect the complete program without waiting for a typing animation.
SP.sourceSteps = function (o) {
  const en=SP.courseText.english;
  const lines=o.lines.map(line=>line.match(/^ */)[0]+SP.i18n.translate(line.trim()).trim());
  const box=SP.wbox(o.title ? SP.i18n.translate(o.title) : (en?"Program":"Программа"));
  box.setAttribute("translate","no");
  const out=el("pre",{class:"source-lines",style:{font:"15px/1.6 Consolas, monospace",whiteSpace:"pre-wrap",overflowWrap:"anywhere",textAlign:"left",margin:"14px 0",userSelect:"text"}});
  const nodes=lines.map((s,i)=>el("span",{text:s+(i+1<lines.length?"\n":""),style:{borderRadius:"3px"}}));
  out.append(...nodes);
  const info=el("div",{class:"winfo",role:"status"});
  let index=-1;
  function show(i) {
    if(index>=0) nodes[index].style.background="";
    index=i;
    if(i>=0) nodes[i].style.background="color-mix(in srgb,var(--accent) 17%,transparent)";
    info.textContent=i<0?(en?"Read the full listing or highlight a line. The controls follow the text, without running it.":"Изучи весь код или выдели нужную строку. Кнопки перемещают подсветку по тексту без выполнения кода."):
      (en?"Line ":"Строка ")+(i+1)+(en?" of ":" из ")+lines.length+". "+lines[i].trim();
    prev.disabled=i<=0;
    next.disabled=i===lines.length-1;
    all.disabled=i<0;
  }
  const btn=(text,action)=>el("button",{class:"wbtn",type:"button",text,onclick:action});
  const prev=btn(en?"← Previous":"← Назад",()=>show(index-1));
  const next=btn(en?"Next line →":"Дальше →",()=>show(index+1));
  const all=btn(en?"Clear highlight":"Снять выделение",()=>show(-1));
  box.append(out,el("div",{class:"wctrl"},prev,next,all),info);
  show(-1);
  return box;
};


/** Сравнение двух понятий в две колонки: {a:{t,items}, b:{t,items}} */
SP.W.compare = function (o) {
  const col = (c, cls) => el("div", { class: "cmp-col " + cls }, el("div", { class: "cmp-t", html: SP.md(c.t) }), el("ul", null, c.items.map(i => el("li", { html: SP.md(i) }))));
  return SP.wbox(o.title || null, el("div", { class: "cmp" }, col(o.a, "a"), el("div", { class: "cmp-vs", text: SP.courseText.english && o.vs === "и" ? "and" : o.vs || "VS" }), col(o.b, "b")));
};

/** Анимированная столбчатая диаграмма: bars: [["подпись", число], ...] */
SP.W.bars = function (o) {
  const max = Math.max(...o.bars.map(b => b[1]));
  const box = SP.wbox(o.title || null);
  const list = el("div", { class: "hbars" });
  const en = SP.courseText.english;
  const labels = { "млн км²":"million km²", "млн":"million", "тыс.":"thousand", "ккал":"kcal", "книг":"books", "× Земли":"× Earth", "× диаметр Земли":"× Earth’s diameter" };
  const unit = o.unit && (en && Object.hasOwn(labels, o.unit) ? labels[o.unit] : SP.measurements.unit(o.unit));
  const formatted = v => {
    let n = o.fmt ? String(o.fmt(v)) : v.toLocaleString(SP.i18n.locale);
    // Legacy charts fix the precision in a callback. Keep those digits, localise only the decimal point.
    if (o.fmt && /^\d+[.,]\d+$/.test(n) && Number(n.replace(",", ".")) === v)
      n = n.replace(/[.,]/, en ? "." : ",");
    return n + (unit ? " " + unit : "");
  };
  o.bars.forEach(([lab, v, col], i) => list.append(el("div", { class: "hbar" },
    el("div", { class: "hl-l", html: SP.md(lab) }),
    el("div", { class: "hl-track" }, el("div", { class: "hl-fill", style: { "--w": (v / max * 100) + "%", background: col || SP.PALETTE[i % SP.PALETTE.length], transitionDelay: i * 0.12 + "s" } })),
    el("div", { class: "hl-v", translate:"no", text: formatted(v) }))));
  box.append(list);
  // A true linear scale can make the smallest bars narrower than a pixel.
  // Allow comparison within a smaller range while keeping the same units.
  const sorted = [...new Set(o.bars.map(b=>b[1]))].sort((a,b)=>a-b);
  if (sorted.length > 2 && sorted[0] > 0 && max > 100 * sorted[0]) {
    const limit = el("select", { class:"hb-limit" });
    limit.append(el("option", { value:max, text:en ? "All values" : "Все значения" }));
    for (const n of sorted.slice(1,-1).reverse()) {
      limit.append(el("option", { value:n, text:(en ? "Up to " : "До ") + formatted(n) }));
    }
    const status = el("span", {role:"status"});
    const update = () => {
      const upper = Number(limit.value);
      let shown = 0;
      o.bars.forEach(([,v],i) => {
        const row = list.children[i], visible = v <= upper;
        row.style.display = visible ? "" : "none";
        if (visible) shown++;
        row.querySelector(".hl-fill").style.setProperty("--w", (Math.min(v,upper) / upper * 100) + "%");
      });
      status.textContent = (en ? "Showing " : "Показано ") + shown + (en ? " of " : " из ") + o.bars.length;
    };
    limit.addEventListener("change", update);
    box.append(el("div",{class:"wctrl", translate:"no"},
      el("label",null,en ? "Compare values" : "Сравнить значения",limit), status));
    update();
  }
  if (o.note) box.append(el("div", { class: "whint", html: SP.md(o.note) }));
  return box;
};
SP.PALETTE = ["#4c5fd5", "#f08c00", "#2f9e44", "#e03131", "#7048e8", "#1098ad", "#d6336c", "#5c940d", "#e8590c", "#1c7ed6"];

/** Лента времени: events: [["год", "заголовок", "описание"], ...] */
SP.bindThumbnail = (image, title) => {
  if (!image) return;
  const caption = stripHtml(SP.md(title));
  image.alt = caption;
  image.tabIndex = 0;
  image.setAttribute("role", "button");
  image.setAttribute("aria-label", (SP.courseText.english ? "Enlarge image · " : "Увеличить изображение · ") + caption);
  image.onclick = () => SP.lightbox(image.getAttribute("src"), caption);
  image.onkeydown = e => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      if (!e.repeat) image.click();
    }
  };
};
SP.W.timeline = function (o) {
  const box = SP.wbox(o.title || "Лента времени · нажми на событие");
  const info = el("div", { class: "winfo", role: "status", html: "Выбери событие на ленте." });
  const line = el("div", { class: "tline", style: { "--events": o.events.length } });
  o.events.forEach((ev, i) => {
    const d = el("button", { class: "tl-ev", style: { transitionDelay: i * 0.1 + "s" }, onclick: () => {
      $$(".tl-ev", line).forEach(x => x.classList.remove("active")); d.classList.add("active");
      info.innerHTML = (ev[3] ? `<img class="tl-img" src="${ev[3]}" alt="" style="object-position:${SP.focus(ev[3])}">` : "") + `<b>${SP.md(String(ev[0]))} — ${SP.md(ev[1])}</b><br>${SP.md(ev[2] || "")}`;
      SP.bindThumbnail(info.querySelector(".tl-img"), ev[1]);
    } }, el("span", { class: "tl-y", html: SP.md(String(ev[0])) }), el("span", { class: "tl-dot" }), el("span", { class: "tl-t", html: SP.md(ev[1]) }));
    d.setAttribute("aria-pressed", "false");
    d.addEventListener("click", () => {
      for (const button of line.children) button.setAttribute("aria-pressed", String(button === d));
      const wrap = line.parentNode;
      if (wrap && wrap.scrollWidth > wrap.clientWidth) {
        const left = d.getBoundingClientRect().left - wrap.getBoundingClientRect().left;
        if (left < 0 || left + d.offsetWidth > wrap.clientWidth) wrap.scrollLeft += left + (d.offsetWidth - wrap.clientWidth) / 2;
      }
    });
    d.addEventListener("keydown", e => {
      const next = { ArrowRight:i+1, ArrowLeft:i-1, Home:0, End:line.children.length-1 }[e.key];
      if (!Number.isInteger(next)) return;
      e.preventDefault();
      const item = line.children[next];
      if (item) { item.focus({ preventScroll:true }); item.click(); }
    });
    line.append(d);
  });
  box.append(el("div", { class: "tline-wrap" }, line), info);
  return box;
};

/** Слои (Земли, атмосферы, общества…): layers: [["название", "описание", "#цвет"], ...] сверху вниз */
/** Цвет текста на цветной плашке (1.5): тёмный на светлом фоне, белый на тёмном — что контрастнее (по яркости WCAG) */
SP.inkFor = function (color) {
  const m = String(color || "").trim().match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i);
  if (!m) return "#fff";
  const h = m[1].length === 3 ? m[1].replace(/./g, "$&$&") : m[1];
  const lin = v => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); };
  const L = 0.2126 * lin(parseInt(h.slice(0, 2), 16)) + 0.7152 * lin(parseInt(h.slice(2, 4), 16)) + 0.0722 * lin(parseInt(h.slice(4, 6), 16));
  return L > 0.21 ? "#1e2230" : "#fff";
};

SP.W.layers = function (o) {
  const en = SP.courseText.english;
  const box = SP.wbox(o.title || (en ? "Select a layer" : "Выбери слой"));
  const info = el("div", { class: "winfo", "aria-live":"polite", html: en ? "Select a layer to learn about it." : "Наведи курсор или нажми на слой." });
  const wrap = el("div", { class: "layers" + (o.round ? " round" : "") });
  const n = o.layers.length;
  if (o.layers.some(x => x[3] || x[4])) info.innerHTML = en ? "Hover over a layer for a summary. <b>Select it</b> to see the details." : "Наведи курсор на слой — краткое описание. <b>Нажми</b> — откроется подробный рассказ.";
  o.layers.forEach(([t, d, c, img, more], i) => {
    const show = () => { info.innerHTML = `<b>${SP.md(t)}</b> — ${SP.md(d)}` + (img || more ? ' <span class="c-acc">· ' + (en ? 'select for details' : 'нажми, чтобы открыть') + '</span>' : ""); $$(".ly", wrap).forEach(x => x.classList.remove("active")); ly.classList.add("active"); };
    const open = () => { show(); if (img || more) SP.detail(t, d, img, more); };
    const ink = SP.inkFor(c), tone = { background: c, color: ink, textShadow: ink === "#fff" ? "0 1px 2px rgba(0, 0, 0, .45)" : "none" };
    const ly = el("div", { class: "ly" + (img || more ? " has-more" : ""), style: o.round ? Object.assign({ width: (100 - i * (80 / n)) + "%" }, tone) : tone, onmouseenter: show, onclick: open }, el("span", { html: SP.md(t) }));
    enableLessonControl(ly);
    ly.onfocus = show;
    wrap.append(ly);
  });
  box.append(wrap, info);
  return box;
};

/** Интерактивная картинка с подписями-точками: svg + points: [[x%, y%, "название", "описание"], ...] */
SP.W.hotspots = function (o) {
  const box = SP.wbox(o.title || "Нажми на точку");
  const stage = el("div", { class: "hs-stage", html: o.svg });
  const info = el("div", { class: "winfo", html: o.hint || "Нажимай на пульсирующие точки." });
  o.points.forEach(([x, y, t, d, img, more], i) => {
    const p = el("button", { class: "hs-pt", style: { left: x + "%", top: y + "%" }, text: i + 1, onclick: () => {
      $$(".hs-pt", stage).forEach(q => q.classList.remove("active")); p.classList.add("active");
      info.innerHTML = `<b>${SP.md(t)}</b> — ${SP.md(d)}`;
      if (img || more) SP.detail(t, d, img, more);
    } });
    stage.append(p);
  });
  box.append(stage, info);
  return box;
};

// Keep metadata out of the Markdown processor. Long credits (e.g. all the
// co-authors of an imaging study) must be available in full in both locales.
SP.mediaCaption = function (src, caption, override) {
  const c = SP.CREDITS?.[src];
  if (!caption && !override && !c) return null;
  const box = el("div", { class: "cap", html: SP.md(caption || "") });
  if (override || !c?.page) {
    const text = override || SP.credit(src);
    if (text) box.append(el("span", { class: "credit", text }));
    return box;
  }
  const en = SP.i18n.language === "en";
  const link = (href, text) => /^https?:\/\//i.test(href || "")
    ? el("a", { href, text, rel: "noopener noreferrer", target: "_blank" }) : text;
  const lic = c.license || "";
  const cc = /^CC (BY(?:-SA)?) (\d\.\d)(?: ([a-z]{2,3}))?$/i.exec(lic);
  const ccUrl = cc && "https://creativecommons.org/licenses/" + cc[1].toLowerCase() + "/" + cc[2] + "/" +
    (cc[3] ? cc[3].toLowerCase() + "/" : "");
  const license = /^public domain|^pd/i.test(lic) ? (en ? "Public domain" : "Общественное достояние") : lic;
  const who = c.attribution || (en && c.authorEn) || c.author || "";
  const line = el("div", { class: "credit media-source", translate: "no" },
    who ? [link(c.authorUrl, who), " · "] : null,
    link(c.licenseUrl || ccUrl || (lic === "CC0" && "https://creativecommons.org/publicdomain/zero/1.0/"), license),
    " · ", link(c.page, c.source || "Wikimedia Commons"),
    c.original ? null : src.endsWith(".webm") ? (en ? " · Excerpt · WebM" : " · Фрагмент · WebM") :
      src.endsWith(".jpg") ? (en ? " · JPEG adaptation" : " · Версия в JPEG") :
      c.converted || (/^media\/audio\//.test(src) && SP.mediaPath(src) !== src) ? (en ? " · MP3 conversion" : " · Версия в MP3") : null);
  box.append(who.length > 100 ? el("details", { class: "media-source" },
    el("summary", { text: en ? "Credits and licence" : "Авторы и лицензия" }), line) : line);
  return box;
};

/** Подпись об авторстве картинки из Wikimedia Commons (js/credits.js) */
SP.credit = function (src) {
  const c = window.SP && SP.CREDITS && SP.CREDITS[src];
  if (!c) return "";
  const english = SP.i18n.language === "en";
  const lic = /public domain|^pd/i.test(c.license) ? (english ? "Public domain" : "общественное достояние") : c.license;
  let a = ((english && c.authorEn) || c.author || "").replace(/[{}|*]/g, "").replace(/\s+/g, " ").trim();
  if (/unknown|anonymous|неизвест/i.test(a)) a = "";
  const half = a.length / 2; if (a.length > 6 && a.slice(0, half) === a.slice(half)) a = a.slice(0, half);
  if (a.length > 60) a = a.slice(0, 57) + "…";
  return (a ? (english ? "Creator: " : "Автор: ") + a + " · " : "") + lic + " · Wikimedia Commons";
};

/** Окно с подробностями: заголовок, картинка, текст (строка с абзацами через пустую строку или блоки) */
SP.detail = function (title, lead, img, more) {
  const body = el("div", { class: "detail" });
  if (img) {
    const [src, attribution, source] = [].concat(img);
    const credit = attribution || SP.credit(src);
    const caption = !attribution && !source && SP.CREDITS?.[src]?.page
      ? SP.mediaCaption(src)
      : credit && el("div", { class:"cap" }, source
        ? el("a", { class: "credit", href: source, text: credit })
        : el("span", { class: "credit", html: SP.md(credit) }));
    body.append(el("div", { class: "figure" }, el("img", { src, alt: stripHtml(SP.md(title)) }), caption));
  }
  if (lead) body.append(el("p", { class: "detail-lead", html: SP.md(lead) }));
  if (more) {
    if (typeof more === "string") more.split(/\n\n+/).forEach(p => body.append(el("p", { html: SP.md(p) })));
    else body.append(...[].concat(more).map(SP.renderBlock));
  }
  $$(".reveal, .ul, .hl, .mw", body).forEach(n => n.classList.add("on"));
  if (SP.gloss) SP.gloss.link(body);
  SP.modal(stripHtml(SP.md(title)), body, { width: 760 });
};

/** Картинки-кнопки с подробным описанием: items: [["img/…", "Название", "описание", "источник"], …] */
/* Кадрирование превью (1.5): квадратики картинок, галерея и лента времени обрезают фото (object-fit: cover).
   По умолчанию видна верхняя часть (лица на портретах) — `object-position: 50% 20%` в CSS; для картинок, где главное
   в другом месте, — своя точка в SP.FOCUS (x% y%: 0% — верх/лево, 100% — низ/право). Нажатие открывает картинку целиком. */
SP.FOCUS = {
  "img/photo/kizhi.jpg": "50% 62%", "img/photo/motherland.jpg": "8% 0%",
  "img/photo/pagodatoji.jpg":"50% 55%",
  "img/photo/siberiadrill.jpg": "50% 42%", "img/photo/baikalrail.jpg": "50% 70%",
  "img/photo/columbus.jpg": "50% 0%", "img/photo/shostakovich.jpg": "50% 0%", "img/photo/r_yeltsin.jpg": "50% 65%",
  "img/photo/crossing_moscow.jpg": "50% 60%", "img/photo/ambulance.jpg": "50% 50%",
  "img/photo/balalaika.jpg": "50% 85%", "img/photo/traffic_light.jpg": "50% 75%", "img/photo/gutenberg.jpg": "50% 75%",
  "img/photo/lab_glassware.jpg": "50% 65%", "img/photo/paper_china.jpg": "50% 60%", "img/photo/fire_arrow.jpg": "50% 50%",
};
SP.focus = src => SP.FOCUS[src] || "50% 20%";

SP.W.pics = function (o) {
  const box = SP.wbox(o.title || "Нажми на картинку, чтобы узнать больше");
  // одна картинка (портрет, памятник) — карточкой «фото + начало рассказа», а не одиноким квадратиком (1.5)
  const one = o.items.length === 1;
  const lead = d => { const x = stripHtml(SP.md(String(d || "").split(/\n\n+/)[0])); return x.length > 220 ? x.slice(0, 210).replace(/\s+\S*$/, "") + "…" : x; };
  box.append(el("div", { class: "pics" + (o.big ? " big" : "") + (one ? " one" : "") }, o.items.map(([src, t, d, credit]) => el("button", { class: "pic-btn", onclick: () => SP.detail(t, null, [src, credit], d) },
    el("div", { class: "pi" }, el("img", { src, alt: stripHtml(SP.md(t)), loading: "lazy", style: { objectPosition: SP.focus(src) } })),
    el("div", { class: "pt" }, el("span", { html: SP.md(t) }), one && d && typeof d === "string" ? el("span", { class: "pd", text: lead(d) }) : null, one ? el("span", { class: "pm c-acc", text: "Нажми — подробнее" }) : null)))));
  return box;
};

/* ==========================================================================
   Страница урока
   ========================================================================== */
SP.findLesson = key => key.startsWith("uni") ? SP.higher.lesson(key) : SP.lessonIndex[key];

SP.pages.lesson = function (params) {
  const l = SP.findLesson(params.key);
  const course = SP.courseText;
  const s = l.subject;
  if (s.higher) {
    const subjectPage = SP.app.stack.slice().reverse().find(x => x.page === "subject" && x.params.id === s.id);
    if (subjectPage) subjectPage.params.focus = l.section;
    if (SP.store.data.user.lastHigher !== l.key) {
      SP.store.data.user.lastHigher = l.key;
      if (SP.store.get(l.key)) SP.store.save();
    }
  }
  if (!SP.store.get(l.key)) SP.store.set(l.key, { visited: true });
  SP._curLesson = l; l._linked = new Set();
  const body = el("div", { class: s.higher ? "lesson u-lesson" : "lesson" },
    el("div", { class: "lesson-head" },
      el("div", { class: "kicker", style: { color: s.color }, text: course.kicker(l) }),
      el("h1", { text: course.title(l) }),
      s.higher ? null : SP.discovery.welcome(l),
      s.higher ? null : SP.discovery.intro(l),
      l.lead ? el("p", { class: "lead", translate:l.leadEn ? "no" : undefined, html: SP.md(course.lead(l),!l.leadEn) }) : null),
    SP.sequence.review(l),
    l.blocks.map(SP.renderBlock),
    SP.discovery.reflect(l),
    el("div", { class: "finish-zone reveal" },
      el("p", { text: s.higher && course.english ? `Ready? There are ${l.tasks.length} exercises.` : `Дочитал до конца? Впереди ${l.tasks.length} ${plural(l.tasks.length, "задание", "задания", "заданий")}.` }),
      el("button", { class: "btn primary big", onclick: () => SP.app.go("tasks", { key: l.key }) }, "ЗАВЕРШИТЬ УРОК")));
  if (SP.gloss) SP.gloss.link(body, l);
  const terms = SP.gloss ? SP.gloss.display(l) : [];
  // 1.7: в уроках русского и английского — быстрый переход в словарь Справочника (оттуда — «Вернуться к уроку»)
  const dict = SP.DICTS && SP.DICTS[SP.DICT_SUBJECTS[s.id]];
  const tools = el("div", { class: "lesson-tools" },
      dict ? el("button", { class: "btn small dict-btn", title: "Открыть «" + dict.title + "» (Справочник)", onclick: () => SP.app.go("ref", { tab: "dict-" + dict.id, from: l.key }) },
        el("span", { class: "ico-d", style: { background: dict.color }, text: dict.id === "ru" ? "Аа" : "En" }), dict.title.toUpperCase()) : null,
      el("button", { class: "btn small", onclick: () => SP.material(l) }, SP.icon("doc"), "МАТЕРИАЛ"),
      terms.length ? el("button", { class: "btn small", title: "Словарь терминов урока", onclick: () => SP.gloss.modal(l) }, SP.icon("book"), "СЛОВАРЬ", el("span", { class: "cnt", text: terms.length })) : null);
  return el("div", { class: s.higher ? "page u-reader" : "page" },
    SP.topbar(course.crumbs([s.title, l.section], course.title(l))), body, tools);
};

/** Окно «Материал»: конспект урока + источники */
SP.material = function (l) {
  const body = el("div");
  const plain = text => stripHtml(SP.md(text));
  body.append(el("h4", { text: "Конспект урока" }));
  const walk = blocks => {
    for (const b of blocks) {
      if (b.b === "h" || b.b === "h3") body.append(el("p", null, el("b", { html: SP.md(b.text) })));
      else if (b.b === "p") body.append(el("p", { text: stripHtml(SP.md(b.text)) }));
      else if (b.b === "reading") body.append(el("p", { translate:"no", text:b.text }));
      else if (b.name === "uPrelude") body.append(el("p", { translate:"no", text:b.o.text }));
      else if (b.b === "reviewCase") SP.discovery.addNotes(body, SP.lessonIndex[b.key]);
      else if (b.name === "uInvestigation") {
        const d=b.o.t.depth;
        body.append(el("p", {translate:"no"}, el("b",{text:d.prompt})), el("p",{translate:"no",text:d.right+" · "+d.reason}));
      }
      else if (b.name === "uBoard") {
        const sample=b.o.calculate(b.o.initial);
        body.append(el("p", {translate:"no"}, el("b",{text:sample.heading})),
          el("ol",null,sample.steps.map(step=>el("li",{translate:"no",text:step}))));
      }
      else if (b.b === "note") body.append(el("p", b.native ? {translate:"no"} : null, el("b", { text: plain(b.title || "Запомни") + ": " }), b.native ? b.text : plain(b.text)));
      else if (b.name === "solve") body.append(el("p",null,el("b",{text:plain(b.o.q)})),
        el("ol",null,SP.solutionSteps(b.o.steps).map(([h,t])=>el("li",{text:plain(h)+" — "+plain(t)}))));
      else if (b.name === "uStudio") body.append(el("p",{translate:"no"},el("b",{text:b.o.chart?.label||b.o.heading})),
        el(["timeline","path"].includes(b.o.mode)?"ol":"ul",null,b.o.rows.map(([a,v])=>
          el("li",{translate:"no"},el("b",{text:a})," — ",v))));
      else if (b.name === "uAtlas") body.append(el("p",null,el("b",{text:SP.higher.tr(...b.o.name)})),
        el("ul",null,b.o.layers.map(([ru,en,d,e])=>el("li",{translate:"no",text:SP.higher.tr(ru,en)+" — "+SP.higher.tr(d,e)}))));
      else if (l.subject.higher && b.name === "compare") {
        for (const c of [b.o.a,b.o.b]) body.append(el("p",null,el("b",{text:plain(c.t)})),
          el("ul",null,c.items.map(t=>el("li",{text:plain(t)}))));
      }
      else if (l.subject.higher && b.name === "layers") body.append(el("ul",null,
        b.o.layers.map(([name,d])=>el("li",{text:plain(name)+" — "+plain(d)}))));
      else if (b.b === "list") body.append(el("ul", null, b.items.map(i => el("li", { text: stripHtml(SP.md(i)) }))));
      else if (b.b === "quote") body.append(el("p", { text: "«" + plain(b.text) + "»" + (b.author ? " — " + plain(b.author) : "") }));
      else if (b.b === "table") body.append(el("div", { class: "table-wrap" }, el("table", { class: "t" },
        b.head ? el("tr", null, lessonTableHead(b)) : null, b.rows.map(r => el("tr", null, r.map((c, i) => el("td", { html: lessonTableCell(b.head, i, c) })))))));
      else if (b.b === "row") { walk(b.left); walk(b.right); }
      else if (b.b === "tabs") for (const [t, bl] of b.tabs) { body.append(el("p", null, el("b", { html: SP.md(t) }))); walk(bl); }
      else if (b.b === "more") { body.append(el("p", null, el("b", { html: SP.md(b.title) }))); walk(b.blocks); }
      else if (b.b === "w" && b.name === "pics") body.append(el("ul", null, b.o.items.map(i => el("li", { text: plain(i[1]) + (i[2] ? " — " + plain(i[2]) : "") }))));
      else if (b.b === "w" && b.name === "timeline") body.append(el("ul", null, b.o.events.map(e => el("li", { text: plain(e[0]) + " — " + plain(e[1]) + (e[2] ? ". " + plain(e[2]) : "") }))));
      else if (b.b === "w" && b.name === "steps") body.append(el("ol", null, b.o.items.map(i => el("li", { text: Array.isArray(i) ? i.map(plain).join(" — ") : plain(i) }))));
      else if (b.b === "w" && b.name === "cards") body.append(el("ul", null, b.o.cards.map(c => el("li", { text: plain(c[0]) + " — " + plain(c[1]) }))));
    }
  };
  if (!l.subject.higher) SP.discovery.addNotes(body, l);
  walk(l.blocks);
  if (l.subject.higher) {
    body.append(el("h4", { text: SP.higher.tr("Термины модуля", "Module glossary") }),
      el("ul", null, l.terms.map(([term, meaning]) => el("li", { translate: "no" }, el("b", { text: term }), " — ", meaning))));
  }
  // The text here has passed through SP.md. Flattening it removed the example
  // spans, so protect the spelling and grammar examples from a second pass.
  if (SP.courseText.english && l.key.startsWith("russian")) {
    for (const item of body.querySelectorAll("p, li")) item.setAttribute("translate", "no");
  }
  body.append(el("h4", { text: "Источники" }));
  const srcs = [...(l.sources || []), ...(l.subject.sources || [])];
  if (!l.subject.higher && !l.school250) {
    // A review can span both school levels. A trainer has no single grade.
    const [lo, hi] = SP.gradeRange(l.grade || l.subject.grades);
    const id = l.subject.id, upper = id + "_s";
    for (const key of [upper, id]) {
      const url = SP.programmes[key], grades = SP.programmeGrades[key];
      if (!url || !grades) continue;
      const [first, last] = SP.gradeRange(grades);
      const related = hi < first || lo > last;
      // Outside the published range, label the nearest programme as related
      // reading. Never attribute a preparatory topic to a different grade.
      if (related && (key === upper || (lo >= 10 && SP.programmes[upper]))) continue;
      const label = SP.courseText.english ?
        (related ? "Related federal curriculum for " : "Federal curriculum for ") + SP.courseText.grade(grades) + " (in Russian)" :
        (related ? "Смежная федеральная программа для " : "Федеральная рабочая программа для ") + grades + (first === last ? " класса" : " классов");
      srcs.unshift([label, url]);
    }
  }
  for (const src of srcs) {
    const [t, u] = Array.isArray(src) ? src : [src, null];
    body.append(el("div", { class: "src" }, el("span", { text: "•" }), el("div", null, el("div", { text: t }), u ? el("a", { href: u, text: u }) : null)));
  }
  SP.modal((SP.courseText.english ? "Lesson material: " : "Материал урока: ") + SP.courseText.title(l), body, { width: 860, icon: SP.subjectIcon(l.subject.icon, l.subject.color, "ico-s") });
};
