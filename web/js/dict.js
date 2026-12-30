/* ==========================================================================
   Словари Справочника (1.7): «Русский словарь» и «Англо-русский словарь» — книга со страницами.
   Данные — data/dict-ru.js, data/dict-en.js (создаёт tools/make_dict.py из Викисловаря), грузятся при первом открытии.
   Статья: [слово, ударение (ru) | транскрипция (en), [[часть речи, ["помета|значение", …], пример?], …]]
   Страница книги имеет постоянный размер (SP.DICT_PAGE) и только масштабируется под окно, поэтому номера
   страниц не зависят от размера окна. Вкладки Справочника: id "dict-ru", "dict-en" (js/reference.js).
   ========================================================================== */
"use strict";

SP.DICTS = {
  ru: {
    id: "ru", tab: "Русский словарь", title: "Русский словарь", kind: "Толковый словарь: значения слов русского языка",
    file: "data/dict-ru.js", color: "#e03131", say: "ru-RU", alpha: "АБВГДЕЖЗИЙКЛМНОПРСТУФХЦЧШЩЫЭЮЯ",
    modes: [["word", "Слово", "Впиши слово, например: радуга"], ["page", "Номер страницы", "Впиши номер страницы: от 1 до {n}"]],
  },
  en: {
    id: "en", tab: "Англо-русский словарь", title: "Англо-русский словарь", kind: "Перевод английских слов на русский язык",
    file: "data/dict-en.js", color: "#1c7ed6", say: "en-GB", alpha: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
    modes: [["word", "Английское слово", "Впиши английское слово, например: rainbow"], ["ru", "Русское слово", "Впиши русское слово — найдём перевод, например: радуга"],
      ["page", "Номер страницы", "Впиши номер страницы: от 1 до {n}"]],
  },
};
/** Какой словарь открывает кнопка в уроках предмета */
SP.DICT_SUBJECTS = { russian: "ru", russian14: "ru", english: "en", english14: "en", uni78: "ru", uni80: "en" };
/** Размер страницы книги в «бумажных» пикселях (вся книга потом масштабируется под окно) */
SP.DICT_PAGE = { w: 440, h: 580 };
SP.DICT_LINE = 19;   // высота строки статьи, px (css/dict.css: .dc-pc { line-height: 19px })

/* ---------- данные ---------- */
SP.dictKey = (id, w) => id === "ru" ? String(w).toLowerCase().replace(/́/g, "").replace(/ё/g, "е").replace(/-/g, "") : String(w).toLowerCase().replace(/['’\-]/g, "");

SP.loadDict = function (id) {
  const d = SP.DICTS[id];
  if (d.words) return Promise.resolve(d);
  if (!d.loading) d.loading = new Promise((ok, fail) => {
    const ready = () => {
      const src = SP.DICT_DATA && SP.DICT_DATA[id];
      if (!src) { d.loading = null; fail(new Error("нет данных словаря")); return; }
      d.words = src.words; d.src = src.src;
      d.keys = d.words.map(e => SP.dictKey(id, e[0]));
      d.exact = new Map();
      d.keys.forEach((k, i) => { if (!d.exact.has(k)) d.exact.set(k, i); });
      ok(d);
    };
    if (SP.DICT_DATA && SP.DICT_DATA[id]) return ready();
    const s = document.createElement("script");
    s.src = d.file;
    s.onload = ready;
    s.onerror = () => { d.loading = null; s.remove(); fail(new Error("не найден файл " + d.file)); };
    document.head.append(s);
  });
  return d.loading;
};

/** Первая буква статьи для алфавита (Ё — вместе с Е) */
SP.dictLetter = (d, i) => { const c = d.words[i][0][0].toUpperCase(); return c === "Ё" ? "Е" : c; };

/** Статья словаря (DOM) */
SP.dictEntry = function (d, i, opts = {}) {
  const [w, x, parts] = d.words[i];
  const e = el("div", { class: "dc-e", "data-i": i });
  const head = el("b", { class: "dc-w" });
  head.textContent = d.id === "ru" ? (x || w) : w;
  e.append(head);
  if (d.id === "en" && x) e.append(el("span", { class: "dc-tr", text: x }));
  if (!opts.measure) e.append(el("button", { class: "dc-say", title: SP.i18n.translate("Послушать"), onclick: ev => { ev.stopPropagation(); SP.say(w, d.say, d.id === "en" ? 0.85 : 0.9); } }, SP.icon("sound")));
  else e.append(el("span", { class: "dc-say" }));
  parts.forEach(([pos, senses, ex], pi) => {
    if (pi) e.append(el("span", { class: "dc-sep", text: "◆" }));
    if (pos) e.append(el("i", { class: "dc-pos", text: pos }));
    senses.forEach((s, si) => {
      const bar = s.indexOf("|");
      const lab = bar > 0 ? s.slice(0, bar) : "", txt = bar > 0 ? s.slice(bar + 1) : s;
      e.append(" ");
      if (senses.length > 1) e.append(el("b", { class: "dc-n", text: si + 1 + "." }), " ");
      if (lab) e.append(el("i", { class: "dc-lab", text: lab }), " ");
      e.append(txt + (si < senses.length - 1 ? ";" : ""));
    });
    if (ex) {
      const t = Array.isArray(ex) ? ex : [ex];
      e.append(" ", el("span", { class: "dc-ex" }, "◇ ", el("i", { text: t[0] }), t[1] ? " — " + t[1] : ""));
    }
  });
  return e;
};

/* ---------- разбивка на страницы: статьи измеряются один раз в «бумажной» колонке постоянной ширины ---------- */
SP.dictPaginate = function (d) {
  if (d.pages) return d.pages;
  const probe = SP.dictPageNode(d, -1, "right");
  const meas = el("div", { class: "dc-measure", translate: "no" }, probe);
  document.body.append(meas);
  const pc = probe.querySelector(".dc-pc");
  const cs = getComputedStyle(pc);
  const H = pc.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom);   // высота для статей на странице
  const col = el("div", { class: "dc-pc", style: { width: pc.clientWidth + "px", height: "auto", flex: "none", paddingTop: "0" } });
  meas.append(col);
  const items = [];
  let prevL = null;
  d.words.forEach((e, i) => {
    const L = SP.dictLetter(d, i);
    if (L !== prevL) { items.push({ letter: L }); prevL = L; }
    items.push({ i });
  });
  // Предварительно измеренные строки позволяют открыть книгу без построения
  // десятков тысяч статей в DOM. Проверяем ширину и переносы на этом экране.
  const LH = SP.DICT_LINE, C = Math.floor(H / LH);
  const measure = entries => {
    col.replaceChildren(...entries.map(it => it.letter
      ? el("div", { class: "dc-letter" }, el("span", { text: it.letter }))
      : SP.dictEntry(d, it.i, { measure: true })));
    return Array.from(col.children, n => Math.max(1, Math.round(n.offsetHeight / LH)));
  };
  const cached = SP.dictMetrics?.[d.id];
  let lines;
  if (cached?.heights.length === items.length && cached.width === pc.clientWidth && cached.step === LH) {
    const indices = Array.from({ length: 64 }, (_, i) => Math.floor(i * (items.length - 1) / 63));
    const sample = measure(indices.map(i => items[i]));
    if (sample.every((v, i) => v === cached.heights[indices[i]])) lines = cached.heights;
  }
  if (!lines) {
    lines = measure(items);
    d.measured = { width: pc.clientWidth, step: LH, heights: lines };
  }
  meas.remove();
  const pages = [{ title: true, items: [] }];
  let cur = null, used = 0;
  const open = () => { cur = { items: [] }; pages.push(cur); used = 0; };
  open();
  items.forEach((it, k) => {
    let n = lines[k];
    if (it.letter) {   // заголовок буквы не остаётся внизу страницы без хотя бы двух строк следующей статьи
      if (used && used + n + Math.min(2, lines[k + 1] || 0) > C) open();
      cur.items.push(it); used += n; return;
    }
    let from = 0;
    while (n - from > C - used) {
      const room = C - used;
      if (room >= 2 && n - from - room >= 1) { cur.items.push({ i: it.i, from, to: from + room, n }); from += room; }
      open();
    }
    cur.items.push(from ? { i: it.i, from, to: n, n } : it);
    used += n - from;
  });
  if (!pages[pages.length - 1].items.length) pages.pop();
  d.pageOf = new Int32Array(d.words.length);
  d.letterPage = {};
  pages.forEach((p, n) => {
    const ws = p.items.filter(it => it.i != null);
    p.first = ws.length ? ws[0].i : 0; p.last = ws.length ? ws[ws.length - 1].i : 0;
    for (const it of ws) if (!it.from) d.pageOf[it.i] = n;   // страница, где статья начинается
    for (const it of p.items) if (it.letter && d.letterPage[it.letter] == null) d.letterPage[it.letter] = n;
  });
  d.pages = pages;
  return pages;
};

/** Страница книги: n — номер (0 — титульная), -1 — пустая */
SP.dictPageNode = function (d, n, side, view) {
  const pg = el("div", { class: "dc-page " + side });
  const p = d.pages && d.pages[n];
  if (n < 0 || !p) { pg.classList.add("blank"); pg.append(el("div", { class: "dc-ph" }), el("div", { class: "dc-pc" }), el("div", { class: "dc-pf" })); return pg; }
  if (p.title) {
    const english = SP.i18n.language === "en";
    const count = (n, labels) => {
      const noun = english ? labels[3] + (n === 1 ? "" : "s") : plural(n, ...labels.slice(0, 3));
      return `<b>${n.toLocaleString(SP.i18n.locale)}</b> ${noun}`;
    };
    pg.classList.add("title");
    const abc = el("div", { class: "dc-t-abc" }, d.alpha.split("").filter(L => d.letterPage[L] != null).map(L =>
      el("button", { text: L, translate: d.id === "ru" ? "no" : "yes", title: english ? "Open letter " + L : "Открыть букву " + L, onclick: ev => { ev.stopPropagation(); view && view.goPage(d.letterPage[L]); } })));
    pg.append(
      el("div", { class: "dc-ph" }),
      el("div", { class: "dc-pc" },
        el("div", { class: "dc-t-top", style: { color: d.color }, text: "SPECTRUM · СПРАВОЧНИК" }),
        el("h2", { class: "dc-t-h", text: d.title }),
        el("div", { class: "dc-t-k", text: d.kind }),
        el("div", { class: "dc-t-line", style: { background: d.color } }),
        el("div", { class: "dc-t-n", html: count(d.words.length, ["слово", "слова", "слов", "word"]) + " · " + count(d.pages.length, ["страница", "страницы", "страниц", "page"]) }),
        el("div", { class: "dc-t-sub", text: "Открой нужную букву:" }), abc,
        el("div", { class: "dc-t-help", html: "Листай клавишами <kbd>←</kbd> <kbd>→</kbd>, кнопками по бокам книги или нажатием на край страницы. Над книгой — поиск слова и номера страницы." }),
        el("div", { class: "dc-t-src", text: d.src || "" })),
      el("div", { class: "dc-pf", text: String(n + 1) }));
    return pg;
  }
  const w = i => d.words[i][0];
  pg.append(
    el("div", { class: "dc-ph", translate: "no" }, el("span", { class: "dc-ph-l", style: { background: d.color }, text: SP.dictLetter(d, p.first) }), el("span", { class: "dc-ph-w", text: w(p.first) + " — " + w(p.last) })),
    el("div", { class: "dc-pc", translate: "no" }, p.items.map(it => {
      if (it.letter) return el("div", { class: "dc-letter", style: { color: d.color } }, el("span", { text: it.letter }));
      const e = SP.dictEntry(d, it.i);
      if (it.to == null) return e;
      // часть статьи: строки from…to (начало — на этой странице, продолжение — на следующей)
      e.style.marginTop = -it.from * SP.DICT_LINE + "px";
      return el("div", { class: "dc-cut" + (it.from ? " dc-cont" : "") + (it.to < it.n ? " dc-more" : ""), style: { height: (it.to - it.from) * SP.DICT_LINE + "px" } }, e);
    })),
    el("div", { class: "dc-pf", text: String(n + 1) }));
  return pg;
};

/* ---------- поиск ---------- */
/** Нижняя граница: первый индекс, ключ которого ≥ q (слова в файле отсортированы по ключу) */
SP.dictLower = function (keys, q) { let a = 0, b = keys.length; while (a < b) { const m = (a + b) >> 1; if (keys[m] < q) a = m + 1; else b = m; } return a; };

SP.dictSuggest = function (d, mode, raw) {
  const q = SP.dictKey(mode === "ru" ? "ru" : d.id, raw.trim());
  if (!q) return [];
  if (mode === "ru") {
    if (!d.rev) {   // обратный указатель: русское слово перевода → статьи
      const m = new Map();
      d.words.forEach((e, i) => e[2].forEach(([, ss], pi) => ss.forEach((s, si) => {
        // ранг: перевод целиком равен слову — лучше; первое значение лучше следующих; затем — частота английского слова
        const t = s.slice(s.indexOf("|") + 1).replace(/\([^)]*\)/g, " ");
        const whole = t.split(/[;,]/).map(x => x.trim().toLowerCase().replace(/ё/g, "е"));
        for (const tok of t.toLowerCase().replace(/ё/g, "е").match(/[а-я]+(?:-[а-я]+)?/g) || []) {
          if (tok.length < 2) continue;
          const k = SP.dictKey("ru", tok);
          const r = (whole.includes(tok) ? 0 : 2) + (pi || si ? 1 : 0);
          if (!m.has(k)) m.set(k, new Map());
          const mm = m.get(k); if (!mm.has(i) || mm.get(i)[0] > r) mm.set(i, [r, pi, si]);
        }
      })));
      d.rev = m; d.revKeys = [...m.keys()].sort();
    }
    const out = [];
    let k = SP.dictLower(d.revKeys, q);
    for (; k < d.revKeys.length && d.revKeys[k].startsWith(q) && out.length < 40; k++) {
      const tok = d.revKeys[k];
      for (const [i, [r, pi, si]] of d.rev.get(tok)) out.push({ i, r: r + (tok === q ? 0 : 10), pi, si });
    }
    // сначала слова, где перевод — ровно искомое слово, среди них — более частые английские слова
    const fr = i => d.words[i][3] == null ? 1e5 : d.words[i][3];
    const key = x => (x.r >> 1) * 1e7 + fr(x.i) * (x.r & 1 ? 1.6 : 1);
    out.sort((a, b) => key(a) - key(b));
    const seen = new Set();
    return out.filter(x => !seen.has(x.i) && seen.add(x.i)).slice(0, 8);
  }
  const res = [];
  let ex = d.exact.get(q);
  if (d.id === "en" && ex != null) {
    // IT and it, May and may share a search key. Prefer the spelling entered.
    for (let i = ex; i < d.keys.length && d.keys[i] === q; i++) {
      if (d.words[i][0] === raw.trim()) { ex = i; break; }
    }
  }
  if (ex != null) res.push({ i: ex });
  for (let k = SP.dictLower(d.keys, q); k < d.keys.length && d.keys[k].startsWith(q) && res.length < 8; k++) if (k !== ex) res.push({ i: k });
  return res;
};

/* ---------- книга ---------- */
SP.dictView = function (id, opts = {}) {
  const d = SP.DICTS[id];
  const root = el("div", { class: "dc-root", style: { "--dc": d.color } });
  const loader = el("div", { class: "dc-loading" }, el("div", { class: "dc-spin" }), el("span", { text: "Открываю «" + d.title + "»…" }));
  root.append(loader);
  // вкладку при каждом показе Справочник строит заново, поэтому, если её уже закрыли, книгу не собираем
  SP.loadDict(id).then(() => document.fonts ? document.fonts.ready : null).then(() => { if (root.isConnected) build(); },
    err => { loader.innerHTML = ""; loader.append(el("div", { class: "note warn", text: "Словарь не открылся: " + err.message })); });

  function build() {
    SP.dictPaginate(d);
    loader.remove();
    const N = d.pages.length;
    const english = SP.i18n.language === "en";
    const formatPrompt = text => SP.i18n.translate(text).replace("{n}", N.toLocaleString(SP.i18n.locale));
    const st = SP.store.data.settings;
    let page = Math.min(N - 1, Math.max(0, (st.dictPage || {})[id] || 0));
    let two = true, scale = 1, busy = false, queued = null;
    let mode = (st.dictMode || {})[id] || "word";
    if (!d.modes.some(m => m[0] === mode)) mode = "word";

    /* поиск над книгой */
    const input = el("input", { class: "dc-q", spellcheck: "false", autocomplete: "off" });
    const sugg = el("div", { class: "dc-sugg" });
    const resetQuery = () => {
      input.value = "";
      hits = []; sel = -1;
      sugg.replaceChildren(); sugg.classList.remove("on");
    };
    const clear = el("button", { class: "dc-clear", title: "Очистить", html: "✕", onclick: () => { resetQuery(); input.focus(); } });
    const modeName = el("b");
    const menu = el("div", { class: "dc-menu" });
    const modeBtn = el("button", { class: "dc-mode-btn", title: "Что ищем", onclick: e => { e.stopPropagation(); menu.classList.toggle("on"); } },
      el("span", { class: "dc-mode-l", text: "Искать:" }), modeName, el("span", { class: "dc-chev", text: "▾" }));
    const setMode = (m, focus) => {
      mode = m;
      const def = d.modes.find(x => x[0] === m);
      modeName.textContent = def[1];
      input.placeholder = formatPrompt(def[2]);
      input.inputMode = m === "page" ? "numeric" : "text";
      resetQuery();
      $$(".dc-mi", menu).forEach(b => b.classList.toggle("active", b.dataset.m === m));
      (st.dictMode = st.dictMode || {})[id] = m;
      if (focus) input.focus();
    };
    d.modes.forEach(([m, t, ph]) => menu.append(el("button", { class: "dc-mi", "data-m": m, onclick: e => { e.stopPropagation(); menu.classList.remove("on"); setMode(m, true); } },
      el("b", { text: t }), el("small", { text: formatPrompt(ph) }))));
    let hits = [], sel = -1;
    const drawSugg = () => {
      sugg.innerHTML = "";
      hits.forEach((h, k) => {
        const [w, , parts] = d.words[h.i];
        const pp = parts[h.pi || 0] || parts[0], first = pp[1][h.si || 0] || pp[1][0], gl = first.slice(first.indexOf("|") + 1);   // в поиске по-русски — найденное значение
        sugg.append(el("button", { class: "dc-si" + (k === sel ? " on" : ""), onmousedown: e => { e.preventDefault(); openHit(h); } },
          el("b", { text: w, translate: "no" }), el("span", { text: (pp[0] ? pp[0] + " " : "") + gl, translate: "no" }), el("small", { text: (english ? "p. " : "стр. ") + (d.pageOf[h.i] + 1) })));
      });
      sugg.classList.toggle("on", hits.length > 0 && document.activeElement === input);
    };
    input.oninput = () => {
      if (mode === "page") { input.value = input.value.replace(/\D/g, "").slice(0, 5); hits = []; drawSugg(); return; }
      hits = SP.dictSuggest(d, mode, input.value); sel = hits.length ? 0 : -1; drawSugg();
    };
    input.onfocus = () => { menu.classList.remove("on"); if (hits.length && mode !== "page") sugg.classList.add("on"); };
    input.onblur = () => setTimeout(() => sugg.classList.remove("on"), 120);
    input.onkeydown = e => {
      e.stopPropagation();
      if (e.key === "ArrowDown" && hits.length) { e.preventDefault(); sel = (sel + 1) % hits.length; drawSugg(); }
      else if (e.key === "ArrowUp" && hits.length) { e.preventDefault(); sel = (sel - 1 + hits.length) % hits.length; drawSugg(); }
      else if (e.key === "Enter") { e.preventDefault(); submit(); }
      else if (e.key === "Escape") { e.preventDefault(); if (sugg.classList.contains("on")) sugg.classList.remove("on"); else input.blur(); }
    };
    const go = el("button", { class: "btn small primary dc-go", onclick: () => submit() }, SP.icon("search"), "Найти");
    const submit = () => {
      const v = input.value.trim();
      if (!v) { input.focus(); return; }
      if (mode === "page") {
        const n = parseInt(v, 10);
        if (!(n >= 1 && n <= N)) { SP.toast(english ? `Enter a page number from 1 to ${N.toLocaleString(SP.i18n.locale)}.` : `Такой страницы нет: в словаре ${N.toLocaleString(SP.i18n.locale)} ${plural(N, "страница", "страницы", "страниц")}`); return; }
        input.blur(); goPage(n - 1); return;
      }
      const h = hits[sel] || hits[0];
      if (h) { openHit(h); return; }
      if (mode === "ru") { SP.toast(english ? `No translation found for “${v}”.` : `Перевода слова «${v}» в словаре нет`); return; }
      // слова нет — открываем место, где оно стояло бы по алфавиту
      const k = Math.min(d.words.length - 1, SP.dictLower(d.keys, SP.dictKey(d.id, v)));
      input.blur(); goPage(d.pageOf[k], k, true);
      SP.toast(english ? `“${v}” is missing. Showing the nearest entries alphabetically.` : `Слова «${v}» в словаре нет — открыто место, где оно стояло бы по алфавиту`);
    };
    const openHit = h => { input.blur(); sugg.classList.remove("on"); if (mode !== "ru") input.value = d.words[h.i][0]; goPage(d.pageOf[h.i], h.i); };

    // открыт из урока — слева от поиска кнопка «Вернуться к уроку» (в обычном Справочнике её нет)
    const back = opts.from ? el("button", { class: "btn small dc-back", title: "Вернуться к уроку «" + opts.from.title + "»", onclick: () => SP.app.back() }, SP.icon("back"), "ВЕРНУТЬСЯ К УРОКУ") : null;
    const bar = el("div", { class: "dc-bar" + (back ? " has-back" : "") }, back,
      el("div", { class: "dc-search" }, SP.icon("search", "dc-sic"), input, clear, sugg), go,
      el("div", { class: "dc-mode" }, modeBtn, menu));
    const onDoc = e => { if (!menu.contains(e.target) && !modeBtn.contains(e.target)) menu.classList.remove("on"); };
    document.addEventListener("mousedown", onDoc, true);

    /* книга */
    const book = el("div", { class: "dc-book" });
    const left = el("div", { class: "dc-slot left" }), right = el("div", { class: "dc-slot right" });
    book.append(left, right, el("div", { class: "dc-spine" }));
    const prevB = el("button", { class: "dc-arrow prev", title: "Предыдущая страница (←)", onclick: () => turn(-1) }, SP.icon("back"));
    const nextB = el("button", { class: "dc-arrow next", title: "Следующая страница (→)", onclick: () => turn(1) }, SP.icon("arrow"));
    const holder = el("div", { class: "dc-holder" }, book);
    const stage = el("div", { class: "dc-stage" }, prevB, holder, nextB);

    /* низ: счётчик страниц и алфавит */
    const count = el("div", { class: "dc-count" });
    const abc = el("div", { class: "dc-abc" }, d.alpha.split("").map(L => el("button", { class: "dc-L", text: L, translate: d.id === "ru" ? "no" : "yes", disabled: d.letterPage[L] == null, title: d.letterPage[L] == null ? "" : english ? `Letter ${L} starts on page ${d.letterPage[L] + 1}` : `Буква ${L} — с ${d.letterPage[L] + 1}-й страницы`, onclick: () => goPage(d.letterPage[L]) })));
    const first = el("button", { class: "dc-nb", title: "В начало (Home)", onclick: () => goPage(0), text: "⏮" });
    const last = el("button", { class: "dc-nb", title: "В конец (End)", onclick: () => goPage(N - 1), text: "⏭" });
    const cnt = el("div", { class: "dc-cnt" }, first, count, last);
    const nav = el("div", { class: "dc-nav" }, cnt, abc);
    // в широком окне счётчик и алфавит стоят по бокам книги (книга выше), в узком — под ней
    const sideL = el("div", { class: "dc-side l" }), sideR = el("div", { class: "dc-side r" });
    root.append(bar, stage, nav);

    const spreadOf = n => two ? Math.floor(n / 2) : n;
    const pagesOf = s => two ? [2 * s, 2 * s + 1] : [s];
    const S = () => two ? Math.ceil(N / 2) : N;
    const view = { goPage: n => goPage(n) };
    const pnode = (n, side) => SP.dictPageNode(d, n < N ? n : -1, side, view);
    const draw = () => {
      const s = spreadOf(page), [a, b] = pagesOf(s);
      left.innerHTML = ""; right.innerHTML = "";
      left.append(pnode(a, two ? "left" : "single"));
      if (two) right.append(pnode(b, "right"));
      decorate();
    };
    const decorate = () => {
      const s = spreadOf(page), [a, b] = pagesOf(s);
      const shown = two ? [a, Math.min(b, N - 1)] : [a];
      count.innerHTML = "";
      count.append(two && b < N ? el("span", null, "Страницы ", el("b", { text: a + 1 + "–" + (b + 1) })) : el("span", null, "Страница ", el("b", { text: String(a + 1) })),
        el("span", { class: "dc-of", text: " из " + N.toLocaleString(SP.i18n.locale) }));
      prevB.disabled = s === 0; nextB.disabled = s >= S() - 1;
      first.disabled = s === 0; last.disabled = s >= S() - 1;
      // текущая буква: та, что начинается на открытом развороте (если есть), иначе — буква первой статьи
      const p = d.pages[shown.find(x => d.pages[x] && !d.pages[x].title)];
      const starts = Object.keys(d.letterPage).filter(L => shown.includes(d.letterPage[L]));
      const cur = starts.length ? starts.sort((x, y) => d.letterPage[y] - d.letterPage[x] || d.alpha.indexOf(y) - d.alpha.indexOf(x))[0] : p ? SP.dictLetter(d, p.first) : null;
      $$(".dc-L", abc).forEach(x => x.classList.toggle("active", x.textContent === cur));
      // толщина стопок страниц слева и справа — по тому, сколько уже пролистано
      const k = S() > 1 ? s / (S() - 1) : 0, edge = (n, dir) => Array.from({ length: n }, (x, j) => `${dir * (j + 1)}px ${j + 1}px 0 ${j % 2 ? "#fffdf7" : "#e6dfcf"}`).join(",") || "none";
      book.style.setProperty("--edge-l", edge(Math.round(7 * k), -1));
      book.style.setProperty("--edge-r", edge(Math.round(7 * (1 - k)), 1));
      (st.dictPage = st.dictPage || {})[id] = page;
    };
    // найденная статья подсвечивается маркером; «near» — слова нет, показано место, где оно стояло бы по алфавиту
    const flash = (i, near) => {
      const n = book.querySelector(`.dc-e[data-i="${i}"]`);
      if (!n) return;
      const cls = near ? "dc-near" : "dc-hit";
      n.classList.remove("dc-hit", "dc-near"); void n.offsetWidth; n.classList.add(cls);
    };

    /* перелистывание с анимацией страницы */
    function goPage(n, hit, near) {
      n = clamp(n, 0, N - 1);
      if (busy) { queued = [n, hit, near]; return; }
      const from = spreadOf(page), to = spreadOf(n);
      page = n;
      if (from === to) { decorate(); if (hit != null) flash(hit, near); return; }
      const dir = to > from ? 1 : -1;
      busy = true;
      const [a, b] = pagesOf(to), [oa, ob] = pagesOf(from);
      const leaf = el("div", { class: "dc-leaf " + (dir > 0 ? "fwd" : "bwd") + (two ? "" : " one") });
      const face = (n, side, cls) => { const f = pnode(n, side); f.classList.add(cls); return f; };
      if (two) {
        if (dir > 0) {   // правая страница переворачивается справа налево: на обороте — новая левая
          leaf.append(face(ob, "right", "front"), face(a, "left", "back"));
          right.innerHTML = ""; right.append(pnode(b, "right"));
        } else {         // левая страница переворачивается слева направо: на обороте — новая правая
          leaf.append(face(oa, "left", "front"), face(b, "right", "back"));
          left.innerHTML = ""; left.append(pnode(a, "left"));
        }
      } else {
        if (dir > 0) { leaf.append(face(oa, "single", "front")); left.innerHTML = ""; left.append(pnode(a, "single")); }
        else { leaf.classList.add("in"); leaf.append(face(a, "single", "front")); }
      }
      book.append(leaf);
      decorate();
      requestAnimationFrame(() => requestAnimationFrame(() => leaf.classList.add("go")));
      let done = false;
      const end = () => {
        if (done) return; done = true;
        leaf.remove();
        draw();
        busy = false;
        if (hit != null) flash(hit, near);
        if (queued) { const q = queued; queued = null; goPage(q[0], q[1], q[2]); }
      };
      leaf.addEventListener("transitionend", e => { if (e.target === leaf) end(); });
      setTimeout(end, 900);
    }
    const turn = dir => {
      if (busy) { const base = queued ? queued[0] : page; queued = [clamp(base + dir * (two ? 2 : 1), 0, N - 1)]; return; }
      const s = spreadOf(page) + dir;
      if (s < 0 || s >= S()) return;
      goPage(pagesOf(s)[0]);
    };

    /* размер: книга постоянного «бумажного» размера масштабируется под свободное место; узкое окно — одна страница */
    const SIDE = 150;   // ширина боковой колонки (счётчик слева, алфавит справа)
    const setSide = on => {
      if (on === root.__side) return;
      root.__side = on;
      root.classList.toggle("side", on);
      if (on) { sideL.append(cnt); sideR.append(abc); stage.prepend(sideL); stage.append(sideR); nav.remove(); }
      else { nav.append(cnt, abc); sideL.remove(); sideR.remove(); root.append(nav); }
    };
    // по высоте окна (без шапки Справочника — страницу можно прокрутить) помещаются поиск, книга и счётчик с алфавитом
    const layout = () => {
      if (!root.isConnected) return;
      const tb = root.closest(".page") && root.closest(".page").querySelector(".topbar");
      const top = (tb ? tb.offsetHeight : 0) + bar.offsetHeight + 10 + 12;
      const { w, h } = SP.DICT_PAGE;
      const arrows = prevB.offsetWidth + nextB.offsetWidth + 24;
      const fit = (aw, ah) => { const k2 = Math.min(aw / (2 * w), ah / h), k1 = Math.min(aw / w, ah / h); return k2 >= 0.7 ? [true, k2] : [false, k1]; };
      if (root.__side == null) setSide(false);
      const navH = root.__side ? 0 : nav.offsetHeight + 10;
      const H0 = window.innerHeight - top - 22;
      // вариант «по бокам»: выше на высоту нижней строки, но уже на две колонки
      const sideFit = fit(stage.clientWidth - (root.__side ? sideL.offsetWidth + sideR.offsetWidth : 0) - arrows - (root.__side ? 0 : 2 * SIDE), H0);
      const botFit = fit(stage.clientWidth - (root.__side ? sideL.offsetWidth + sideR.offsetWidth : 0) - arrows, H0 - (root.__side ? 50 : navH));
      const useSide = sideFit[0] && sideFit[1] > botFit[1] + 0.01;
      setSide(useSide);
      const availH = Math.max(260, useSide ? H0 : H0 - nav.offsetHeight - 10);
      const wasTwo = two;
      [two, scale] = useSide ? sideFit : botFit;
      scale = Math.min(scale, 1.45, availH / h);
      book.classList.toggle("two", two);
      book.style.transform = `scale(${scale})`;
      holder.style.width = (two ? 2 * w : w) * scale + "px";
      holder.style.height = h * scale + "px";
      stage.style.height = availH + "px";
      if (wasTwo !== two || !left.firstChild) draw();
    };
    const onResize = () => { if (!root.isConnected) return off(); clearTimeout(root.__rt); root.__rt = setTimeout(layout, 60); };
    window.addEventListener("resize", onResize);

    /* клавиши и колёсико мыши */
    const onKey = e => {
      if (!root.isConnected) return off();
      if ($(".modal-bg") || /INPUT|TEXTAREA/.test((document.activeElement || {}).tagName || "")) return;
      if (e.key === "ArrowRight" || e.key === "PageDown") { e.preventDefault(); turn(1); }
      else if (e.key === "ArrowLeft" || e.key === "PageUp") { e.preventDefault(); turn(-1); }
      else if (e.key === "Home") { e.preventDefault(); goPage(0); }
      else if (e.key === "End") { e.preventDefault(); goPage(N - 1); }
    };
    document.addEventListener("keydown", onKey);
    let wheelT = 0;
    // колёсико прокручивает страницу Справочника; листает книгу только горизонтальная прокрутка (свайп тачпада, наклон колеса)
    stage.addEventListener("wheel", e => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
      e.preventDefault();
      const now = performance.now();
      if (now - wheelT < 380 || Math.abs(e.deltaX) < 4) return;
      wheelT = now;
      turn(e.deltaX > 0 ? 1 : -1);
    }, { passive: false });
    // нажатие на поле страницы (не на кнопку): левая — назад, правая — вперёд
    book.addEventListener("click", e => {
      if (e.target.closest("button")) return;
      const r = book.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width;
      if (two ? (x > 0.5 ? x > 0.82 : x < 0.18) : (x > 0.82 || x < 0.18)) turn(x > 0.5 ? 1 : -1);
    });
    function off() {
      window.removeEventListener("resize", onResize);
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onDoc, true);
      SP.store.save();
    }
    root.__off = off;

    setMode(mode);
    layout();
    if (opts.word) { const h = SP.dictSuggest(d, "word", opts.word)[0]; if (h) goPage(d.pageOf[h.i], h.i); }
  }
  return root;
};
