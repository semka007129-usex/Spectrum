/* ==========================================================================
   Словарь терминов и сокращения.
   * Общий словарь: SP.glossary("subjectId" | "*", [["Термин", "объяснение", "основа?"], …]) — в data/glossary.js.
     Термин находится в тексте урока автоматически (по основе слова), подчёркивается пунктиром
     и попадает в кнопку «СЛОВАРЬ» урока. Основа по умолчанию — термин без 1–2 последних букв.
   * Термины урока: поле урока terms: [["Термин", "объяснение"], …] и разметка {term:слово|подсказка}.
   * Сокращения: SP.ABBR (data/glossary.js) — страница «Сокращения» в главном меню.
   ========================================================================== */
"use strict";

SP.GLOSS = [];
SP.glossary = function (subj, list) {
  for (const [t, d, stem] of list) {
    let st = stem;
    if (!st) {
      const low = t.toLowerCase().replace(/ё/g, "е");
      const words = low.split(" ");
      const last = words.pop();
      const cut = last.length >= 7 ? 2 : last.length >= 5 ? 1 : 0;
      st = [...words, last.slice(0, last.length - cut)].join(" ");
    }
    else st = st.replace(/\\b(?=\||\)|$)/g, "(?![а-яёa-z])").replace(/\\b/g, "");
    SP.GLOSS.push({ t, d, subj: subj === "*" ? null : [].concat(subj), re: new RegExp("(^|[^а-яёa-z])(" + st.replace(/ /g, "\\s+") + ")", "i") });
  }
};

/** Весь текст урока (для поиска терминов) */
SP.lessonText = function (l) {
  if (l._text != null) return l._text;
  const out = [];
  const walk = bs => { for (const b of bs || []) {
    if (!b) continue;
    if (b.text) out.push(b.text);
    if (b.items && b.b === "list") out.push(b.items.join(" "));
    if (b.rows) out.push(b.rows.flat().join(" "));
    if (b.b === "row") { walk(b.left); walk(b.right); }
    if (b.b === "tabs") for (const [t, x] of b.tabs) walk(x);
    if (b.b === "more") walk(b.blocks);
    if (b.b === "w" && b.o) out.push(JSON.stringify(b.o).replace(/"[a-z]+":/g, " "));
  } };
  out.push(l.title, l.lead || "");
  walk(l.blocks);
  return (l._text = SP.md(out.join(" \n "), false).replace(/<[^>]*>/g, " ").replace(/&[a-z]+;/g, " ").toLowerCase().replace(/ё/g, "е"));
};

/** Термины урока: свои + {term:…} + найденные в общем словаре */
// A familiar word can refer to a different concept on a given page.
// Keep its spelling, definition and matching stem together in both languages.
const localMeanings = new Map();
const meaningLabels = new Map();
SP.lessonMeaning = (keys, title, stem, definition, enTitle, enDefinition) => {
  const re = new RegExp("(^|[^а-яёa-z])(" + stem + ")", "i");
  for (const key of keys.split(" ")) {
    if (!localMeanings.has(key)) localMeanings.set(key,new Map());
    localMeanings.get(key).set(title,{re,definition});
  }
  meaningLabels.set(definition,enTitle);
  window.SPECTRUM_EN[definition] = enDefinition;
};
const termLabels = new Map(Object.entries({
  "Гидросфера": "Hydrosphere", "Предложение": "Supply", "Основание": "Base", "Определение": "Attribute",
  "Дополнение": "Object", "Высота": "Altitude", "Вид": "Species",
  "Корень": "Word root", "Масштаб": "Map scale", "Исполнитель": "Executor",
  "Проводник": "Conductor", "График": "Graph", "Ядро": "Nucleus",
  "Мануфактура": "Manufactory", "Коллегия": "Collegium", "Ассигнации": "Assignation rubles",
  "Лад": "Mode", "Белки": "Proteins", "Сила": "Force", "Экономика": "Economy and economics"
}));
SP.gloss = {
  label(t, d) {
    if (SP.i18n.language === "en" && meaningLabels.has(d)) return meaningLabels.get(d);
    if (SP.i18n.language === "en" && termLabels.has(t) && SP.GLOSS.some(g => g.t === t && g.d === d))
      return termLabels.get(t);
    return SP.i18n.translate(t);
  },
  forLesson(l) {
    if (l.subject?.higher) return l.terms;
    // The new lessons supply the context-specific meaning in both languages.
    // Keep the same definition in tooltips, the lesson glossary and reviews.
    const term = l.school250 && SP.lessonTerms?.get(l.key);
    if (term) return [SP.i18n.language === "en" ? term.slice(2) : term.slice(0, 2)];
    if (l._terms && l._termsLang === SP.i18n.language) return l._terms;
    l._termsLang = SP.i18n.language;
    const map = new Map();
    const add = (t, d) => { const k = t.toLowerCase(); if (!map.has(k) && d) map.set(k, [t, d]); };
    for (const [t, d] of l.terms || []) add(t, d);
    // A review can span several sections, or a subset of a grade. Its
    // vocabulary should come from the actual source lessons on its tabs.
    if ((l.control || l.practice) && l.reviewIds?.length) {
      const topics = new Set(l.reviewIds);
      for (const topic of l.subject.lessons) {
        if (topic.control || topic.practice || topic.exam || topic.trainer || !topics.has(topic.id)) continue;
        for (const [t,d] of SP.gloss.display(topic)) add(t,d);
      }
      return (l._terms = [...map.values()].sort((a,b) => a[0].localeCompare(b[0], SP.i18n.locale)));
    }
    const raw = JSON.stringify(l.blocks);
    for (const m of raw.matchAll(/\{term:([^{}|]+)\|([^{}]+)\}/g)) add(m[1], m[2]);
    const txt = SP.lessonText(l);
    const sid = l.subject && (l.subject.glossAs || l.subject.id);
    const excluded = SP.excludedTerms?.get(l.key);
    const local = localMeanings.get(l.key);
    if (local) for (const [name,meaning] of local) add(name,meaning.definition);
    for (const g of SP.GLOSS) {
      if (g.subj && !g.subj.includes(sid)) continue;
      if (excluded?.has(g.t) || local?.has(g.t)) continue;
      if ((g.t === "Группа" || g.t === "Период") && sid !== "chemistry") continue;
      if (g.t === "Цикл" && sid !== "informatics") continue;
      // These biology terms have common homonyms in other school subjects.
      if ((g.t === "Вид" || g.t === "Клетка") && sid !== "biology") continue;
      if (g.t === "Ядро" && sid === "pe") continue;
      if (sid === "chemistry" && (g.t === "Ядро" || g.t === "Символ")) continue;
      if (g.re.test(txt)) add(g.t, g.d);
    }
    return (l._terms = [...map.values()].sort((a, b) => a[0].localeCompare(b[0], "ru")));
  },
  /** Подчеркнуть первое упоминание терминов из словаря в тексте (абзацы, списки, плашки) */
  link(root, l) {
    l = l || SP._curLesson;
    if (!l) return;
    if (root === undefined) return;
    const key = root.dataset?.reviewLesson;
    const topic = key && SP.lessonIndex[key];
    if (topic) l = topic;
    else SP._curLesson = l;
    if (SP.formulas) SP.formulas.enhance(root, l);
    if (l.control || l.practice || l.trainer) return;
    const linked = topic ? new Set() : (l._linked ||= new Set());
    const terms = SP.gloss.forLesson(l).filter(([t]) => !linked.has(t));
    if (!terms.length) return;
    const glo = terms.map(([t, d]) => {
      const label = SP.gloss.label(t, d);
      const english = !l.subject?.higher && SP.courseText.english && /[a-z]{3}/i.test(label) && !/[а-яё]/i.test(label);
      if (l.school250 || english) {
        const word = (english ? label : t).toLowerCase().replace(/ё/g, "е").replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
        const plural = english && /[a-z]$/i.test(word) && !/[sxz]$/i.test(word) ? "s?" : "";
        return { t, d, re: new RegExp("(^|[^а-яёa-z0-9])(" + word + plural + ")(?![а-яёa-z0-9-])", "i") };
      }
      const g = localMeanings.get(l.key)?.get(t) || SP.GLOSS.find(x => x.t === t && x.d === d);
      // скобки и другие спецсимволы в названии термина экранируются (1.5: «Ар (сотка)»)
      return { t, d, re: g ? g.re : new RegExp("(^|[^а-яёa-z])(" + t.toLowerCase().slice(0, Math.max(3, t.length - 2)).replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + ")", "i") };
    });
    const nodes = $$("p, li, .note > div, .more-body p", root).filter(n => !n.closest(".widget:not(.rtabs), .term, .gterm, .flip, h1, h2, h3, .kicker, .lead"));
    for (const n of nodes) {
      const walker = document.createTreeWalker(n, NodeFilter.SHOW_TEXT);
      const texts = []; while (walker.nextNode()) texts.push(walker.currentNode);
      for (const tn of texts) {
        if (tn.parentElement.closest(".term, .gterm, a, .mw, .math")) continue;
        let node = tn;
        while (node) {
          const txt = node.nodeValue.replace(/ё/g, "е").replace(/Ё/g, "Е");
          let best = null;
          for (const g of glo) {
            if (linked.has(g.t)) continue;
            const m = g.re.exec(txt);
            if (!m) continue;
            const start = m.index + m[1].length;
            if (!best || start < best.s || (start === best.s && m[2].length > best.len)) best = { g, s: start, len: m[2].length };
          }
          if (!best) break;
          let end = best.s + best.len;
          while (end < txt.length && /[а-яёa-z-]/i.test(txt[end])) end++;
          const mid = node.splitText(best.s);
          const rest = mid.splitText(end - best.s);
          mid.replaceWith(el("span", { class: "gterm", role:"button", tabindex:0, "data-t": best.g.t, "data-gloss-key": l.key,
            onkeydown:e=>{ if(e.key===" " || e.key==="Enter"){ e.preventDefault(); if(!e.repeat)e.currentTarget.click(); } } }, mid.nodeValue));
          linked.add(best.g.t);
          node = rest;
        }
      }
    }
  },
  display(l) {
    const regular=this.forLesson(l);
    if (regular.length || l.subject?.higher) return regular;
    const byKey=SP.lessonTerms?.get(l.key);
    if (byKey) return [SP.i18n.language==="en" ? byKey.slice(2) : byKey.slice(0,2)];
    if (!(l.trainer || l.practice || l.control)) return regular;
    const lessons=l.subject.lessons.filter(x=>!x.control && !x.trainer && !x.practice && !x.exam);
    const grade=lessons.filter(x=>l.grade && x.grade===l.grade);
    const collect=xs=>[...new Map(xs.flatMap(x=>this.display(x)))];
    const items=collect(grade);
    return items.length ? items : collect(lessons);
  },
  modal(l, focus) {
    const terms = SP.gloss.display(l).map(([t, d]) => [SP.gloss.label(t, d), d, t])
      .sort((a, b) => a[0].localeCompare(b[0], SP.i18n.locale));
    const q = el("input", { class: "gl-search", placeholder: "Поиск по словарю…", spellcheck: "false" });
    const list = el("div", { class: "gl-list" });
    const draw = () => {
      list.innerHTML = "";
      for (const [t, d, original] of SP.searchSort(q.value, terms))
        list.append(el("div", { class: "gl-item" + (focus === original ? " focus" : "") }, el("b", { text: t }), el("span", { html: SP.md(d) })));
      if (!list.children.length) list.append(el("p", { class: "whint", text: SP.i18n.translate("Ничего не найдено.") }));
    };
    q.oninput = draw;
    draw();
    const title = SP.courseText.english ? "Glossary · " + SP.courseText.title(l) : "Словарь урока · " + l.title;
    const hint = SP.courseText.english ? "Look up key terms from this lesson. Select a word with a dotted underline in the text to see its meaning."
      : "Важные слова из урока. Нажми на слово с пунктирным подчёркиванием в тексте, чтобы узнать его значение.";
    SP.modal(title, el("div", null, el("p", { class: "whint", text: hint }), q, list), { width: 760, icon: SP.subjectIcon("book", l.subject.color, "ico-s") });
    setTimeout(() => { const f = $(".gl-item.focus"); if (f) f.scrollIntoView({ block: "center" }); }, 60);
  },
};

/** Всплывающее объяснение по клику на подчёркнутое слово */
document.addEventListener("click", e => {
  const g = e.target.closest(".gterm, .term");
  $$(".gpop").forEach(p => p.remove());
  if (!g) return;
  let t, d;
  if (g.classList.contains("term")) { t = g.textContent; d = g.dataset.tip; }
  else { t = g.dataset.t; const l = SP.lessonIndex[g.dataset.glossKey] || SP._curLesson; const f = l && SP.gloss.forLesson(l).find(x => x[0] === t); d = f ? f[1] : ""; }
  if (!d) return;
  const r = g.getBoundingClientRect();
  const pop = el("div", { class: "gpop" }, el("b", { text: SP.gloss.label(t, d) }), el("div", { html: SP.md(d) }));
  document.body.append(pop);
  const pw = pop.offsetWidth, ph = pop.offsetHeight;
  pop.style.left = clamp(r.left + r.width / 2 - pw / 2, 10, innerWidth - pw - 10) + "px";
  pop.style.top = (r.top - ph - 10 > 10 ? r.top - ph - 10 : r.bottom + 10) + "px";
});
document.addEventListener("scroll", () => $$(".gpop").forEach(p => p.remove()), true);

/** Поиск в словаре и сокращениях (1.5, исправлено 05.11.2026): ищем ТОЛЬКО по началу самого сокращения
    (любого варианта через «,» или «/», а также всего написания целиком; точки и пробелы не важны) или слов термина.
    По расшифровке/объяснению не ищем — иначе «при» находило «ПО» («программное обеспечение»), «ок.» («приблизительно») и т. п.
    0 — нет совпадения, 2 — совпало начало сокращения/термина */
SP.searchRank = function (q, head, desc, abbr) {
  const v = norm(q).replace(/[.\s]+/g, " ").trim();
  if (!v) return 2;
  const flat = x => norm(x).replace(/[.\s]+/g, "");
  if (abbr) { const vv = flat(v); return [flat(head), ...String(head).split(/[,/]/).map(flat)].some(h => h && h.startsWith(vv)) ? 2 : 0; }
  return norm(head).startsWith(v) || norm(head).split(/[\s\-—–«»()]+/).some(h => h && h.startsWith(v)) ? 2 : 0;
};
/** Отфильтровать и упорядочить список [[заголовок, описание], …] по запросу */
SP.searchSort = (q, list, abbr) => list
  .map(x => [x, SP.searchRank(q, x[0], x[1], abbr) || SP.searchRank(q, !abbr && typeof x[2] === "string" ? x[2] : SP.i18n.translate(x[0]), x[1], abbr)])
  .filter(x => x[1]).sort((a, b) => b[1] - a[1]).map(x => x[0]);

/* ---------- Страница «Сокращения» ---------- */
SP.pages.abbr = function ({ embedded = false } = {}) {
  const english = SP.i18n.language === "en";
  const q = el("input", { class: "gl-search", placeholder: english ? "Find an abbreviation: cm, BCE, USSR…" : "Найти сокращение: «см», «н. э.», «СССР»…", spellcheck: "false" });
  const box = el("div", { class: "abbr-groups" });
  const draw = () => {
    box.innerHTML = "";
    for (const [title, items, color] of (english ? SP.ABBR_EN : SP.ABBR)) {
      const rows = SP.searchSort(q.value, items, true);
      if (!rows.length) continue;
      box.append(el("div", { class: "card abbr-card" },
        el("h2", null, el("i", { style: { background: color || "var(--accent)" } }), title, el("span", { class: "n", text: rows.length })),
        el("div", { class: "abbr-list" }, rows.map(([a, d]) => el("div", { class: "abbr-row" }, el("b", { text: a }), el("span", { html: SP.md(d, !english) }))))));
    }
    if (!box.children.length) box.append(el("p", { class: "whint", text: "Ничего не найдено. Попробуй написать по-другому." }));
    SP.fit(box);
  };
  q.oninput = draw;
  draw();
  setTimeout(() => q.focus(), 80);
  return el("div", { class: "page" },
    embedded ? null : SP.topbar("<b>Сокращения</b>"),
    el("div", { class: "wrap abbr-page" },
      el("div", { class: "page-head" }, el("h1", { text: english ? "Abbreviations, units and symbols" : "Сокращения и обозначения" }),
        el("p", { text: english ? "Look up abbreviations, units and symbols used in Spectrum lessons." : "Расшифровка всех сокращений, единиц измерения и обозначений, которые встречаются в уроках Spectrum. Прочитай и запомни — они пригодятся в школе и на экзаменах." })),
      q, box));
};
