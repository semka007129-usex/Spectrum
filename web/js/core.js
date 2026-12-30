/* ==========================================================================
   Spectrum — ядро: утилиты, хранилище прогресса, связь с окном, роутер.
   ========================================================================== */
"use strict";

window.SP = window.SP || {};
SP.version = "2.5.0";
// Если браузер не сообщает характеристики устройства, сохраняем обычное качество.
SP.lowPower = navigator.hardwareConcurrency <= 2 || navigator.deviceMemory <= 2;
document.documentElement.classList.toggle("low-power", SP.lowPower);

// Дополнительные форматы есть только в переносном архиве. Ссылки на источники
// и титры всегда ищутся по исходному пути, меняется только адрес проигрывателя.
SP.mediaPath = (() => {
  if (!document.documentElement.hasAttribute("data-media-fallback")) return src => src;
  const audio = document.createElement("audio"), video = document.createElement("video");
  const ogg = audio.canPlayType('audio/ogg; codecs="vorbis"') && audio.canPlayType('audio/ogg; codecs="opus"');
  const mp3 = !ogg && audio.canPlayType("audio/mpeg");
  // Некоторые движки заявляют WebM, но не декодируют его звуковую дорожку.
  const mp4 = (!ogg || !video.canPlayType('video/webm; codecs="vp9, opus"')) && video.canPlayType("video/mp4");
  return src => {
    if (mp3 && /\.og[ga]$/.test(src)) return src.replace(/^media\//, "media/compat/").replace(/\.og[ga]$/, ".mp3");
    if (mp4 && /\.webm$/.test(src)) return src.replace(/^media\//, "media/compat/").replace(/\.webm$/, ".mp4");
    return src;
  };
})();

/* ---------- DOM-утилиты ---------- */
// node.append(a, cond ? b : null) в браузере печатает слово «null» — пустые элементы пропускаем везде
for (const P of [Element.prototype, DocumentFragment.prototype]) for (const m of ["append", "prepend"]) {
  const orig = P[m];
  P[m] = function (...kids) { return orig.apply(this, kids.filter(k => k != null && k !== false)); };
}
function el(tag, attrs, ...kids) {
  const e = document.createElement(tag);
  if (attrs) for (const k in attrs) {
    const v = attrs[k];
    if (v == null || v === false) continue;
    if (k === "class") e.className = v;
    else if (k === "html") e.innerHTML = v;
    else if (k === "text") e.textContent = v;
    else if (k === "style" && typeof v === "object") {
      // CSS custom properties such as --w and --events have no IDL setters.
      for (const [name, value] of Object.entries(v)) {
        if (name.startsWith("--")) e.style.setProperty(name, value);
        else e.style[name] = value;
      }
    }
    else if (k.startsWith("on")) e.addEventListener(k.slice(2).toLowerCase(), v);
    else e.setAttribute(k, v === true ? "" : v);
  }
  for (const c of kids.flat(Infinity)) {
    if (c == null || c === false) continue;
    e.append(c instanceof Node ? c : document.createTextNode(String(c)));
  }
  return e;
}
function svgEl(tag, attrs) {
  const e = document.createElementNS("http://www.w3.org/2000/svg", tag);
  if (attrs) for (const k in attrs) e.setAttribute(k, attrs[k]);
  return e;
}
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; }
/** Перемешать, но не оставлять исходный порядок (если элементов > 1). */
function shuffleNot(a) { if (a.length < 2) return a.slice(); let s; let n = 0; do { s = shuffle(a); n++; } while (n < 20 && s.every((x, i) => x === a[i])); return s; }
/** Нормализация ответа: регистр, ё→е, пробелы, запятая→точка в числах. */
function norm(s) {
  return String(s).toLowerCase().replace(/ё/g, "е").replace(/[−–]/g, "-").replace(/́/g, "").replace(/\s+/g, " ").replace(/(\d),(\d)/g, "$1.$2").replace(/[«»"".!?]+$/g, "").trim();
}
// Case is part of an allele symbol. This is only for comparing task material,
// not for matching free-form text entered by a learner.
SP.materialKey = function (value) {
  const text = String(value).trim();
  if (!/[AaBb]/.test(text)) return norm(text);
  if (/^[AaBb]$/.test(text)) return text;
  return norm(text.replace(/(?<![A-Za-z])(?:[Aa]{2}(?:[Bb]{2})?|[Bb]{2}|[AaBb](?=\s+из\s+|[»”"]))/g,
    (symbol, at) => /[A-Za-z]/.test(text[at + symbol.length] || "")
      ? symbol : symbol.replace(/[AB]/g, letter => "~" + letter)));
};
function plural(n, one, few, many) { const a = Math.abs(n) % 100, b = a % 10; if (a > 10 && a < 20) return many; if (b > 1 && b < 5) return few; if (b === 1) return one; return many; }
function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
function stripHtml(s) { const d = document.createElement("div"); d.innerHTML = s; return d.textContent; }

/* ---------- Связь с окном программы (C# WebView2) ---------- */
SP.host = {
  ok: !!(window.chrome && window.chrome.webview),
  fullscreen: false,
  send(msg) { if (this.ok) window.chrome.webview.postMessage(msg); },
  async toggleFullscreen() {
    if (this.ok) return this.send({ type: "toggleFullscreen" });
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await document.documentElement.requestFullscreen();
    } catch {
      SP.toast(SP.i18n.language === "en" ? "Use the browser’s fullscreen menu." : "Включите полный экран через меню браузера.");
    }
  },
  exitFullscreen() { if (this.ok) this.send({ type: "exitFullscreen" }); else if (document.fullscreenElement) this.toggleFullscreen(); },
  open(url) { if (this.ok) this.send({ type: "open", url }); else window.open(url, "_blank", "noopener,noreferrer"); },
};
if (SP.host.ok) window.chrome.webview.addEventListener("message", e => {
  if (e.data && e.data.type === "fullscreen") { SP.host.fullscreen = e.data.value; if (SP.inno && SP.inno.relayout) SP.inno.relayout(); }
});
else document.addEventListener("fullscreenchange", () => {
  SP.host.fullscreen = !!document.fullscreenElement;
  SP.inno?.relayout();
});

/* ---------- Хранилище прогресса ---------- */
SP.store = {
  KEY: "spectrum.save.v1",
  data: null,
  load() {
    let d = window.__SPECTRUM_SAVE || null;
    if (!d) try { d = JSON.parse(localStorage.getItem(this.KEY)); } catch (e) { d = null; }
    const record = value => value && typeof value === "object" && !Array.isArray(value) ? value : {};
    this.data = Object.assign({ v: 1 }, record(d));
    for (const key of ["user", "lessons", "settings", "games"]) this.data[key] = record(this.data[key]);
    const u = this.data.user;
    if (typeof u.name !== "string") u.name = "";
    u.tours = record(u.tours);
    u.celebrated = record(u.celebrated);
  },
  save() {
    try { localStorage.setItem(this.KEY, JSON.stringify(this.data)); }
    catch {
      if (!SP.host.ok && !this.warned) {
        this.warned = true;
        SP.toast(SP.i18n.language === "en" ? "Cannot save progress. Allow site data in this browser." :
          "Не удалось сохранить прогресс. Разрешите браузеру хранить данные сайта.");
      }
    }
    SP.host.send({ type: "save", data: this.data });
  },
  get(id) { return this.data.lessons[id] || null; },
  set(id, rec) { this.data.lessons[id] = Object.assign({}, this.data.lessons[id], rec); this.save(); },
  reset(id) { delete this.data.lessons[id]; this.save(); },
  status(id) { const r = this.get(id); return r ? r.status || "" : ""; },
};

/* ---------- Каталог контента ---------- */
SP.subjects = [];      // все предметы в порядке регистрации
SP.KEEP_ORDER = new Set(["history", "art:История искусства", "literature:Читаем по классам: школьная программа"]);
/** [предмет, урок, перед каким уроком поставить] — когда тема опирается на другую из того же раздела */
SP.SORT_SECTIONS = new Set(["biology", "math511"]);
SP.ORDER_FIX = [["physics", "electrostatics", "electricity"], ["math14", "column-md", "order"]];
SP.subjectMap = {};
SP.lessonIndex = {};   // ключ урока → урок (ключ сохраняется при переносе между предметами)
/** Регистрация предмета из файла data/<id>.js (окончательная сборка — SP.finalize в main.js) */
SP.subject = function (def) {
  const meta = (SP.CATALOG || []).find(c => c.id === def.id);
  if (meta) for (const k in meta) if (def[k] == null) def[k] = meta[k];
  def.parts = def.parts || [{ title: null, sections: def.sections }];
  SP.subjects.push(def);
  SP.subjectMap[def.id] = def;
};
/** Дополнить предмет уроками из другого файла: SP.extend("history", { sections:[…] } | { part:"Алгебра", sections:[…] } | { into:"Название раздела", lessons:[…], at?:индекс }) */
SP.extendQueue = [];
SP.extend = function (id, ext) { SP.extendQueue.push([id, ext]); };
/** Дополнить существующий урок: SP.patch("history", "ussr30", l => { l.blocks.splice(1, 0, MAP({...})); }) */
SP.patchQueue = [];
SP.patch = function (sid, lid, fn) { SP.patchQueue.push([sid, lid, fn]); };
/** Сборка: дополнения, контрольные уроки разделов, раздел «Практика», нумерация и ключи */
SP.finalize = function () {
  for (const [id, ext] of SP.extendQueue) {
    const s = SP.subjectMap[id];
    if (!s) { console.warn("SP.extend: нет предмета", id); continue; }
    const part = ext.part ? s.parts.find(p => p.title === ext.part) : s.parts[0];
    if (ext.into) {
      const sec = s.parts.flatMap(p => p.sections).find(x => x.title === ext.into);
      if (!sec) { console.warn("SP.extend: нет раздела", ext.into); continue; }
      if (ext.at != null) sec.lessons.splice(ext.at, 0, ...ext.lessons); else sec.lessons.push(...ext.lessons);
    }
    if (ext.sections) {
      if (ext.at != null) part.sections.splice(ext.at, 0, ...ext.sections); else part.sections.push(...ext.sections);
    }
  }
  // перенос уроков между предметами: в разделе пишется { ref: "russian.sounds" } — урок забирается из исходного предмета
  // и сохраняет свой прежний ключ (прогресс ученика не теряется)
  const taken = new Set();
  for (const def of SP.subjects) for (const part of def.parts) for (const sec of part.sections) {
    sec.lessons = sec.lessons.map(x => {
      if (!x || !x.ref) return x;
      const [sid, lid] = x.ref.split(".");
      const src = SP.subjectMap[sid];
      const l = src && src.parts.flatMap(p => p.sections).flatMap(z => z.lessons).find(z => z && z.id === lid);
      if (!l) { console.warn("ref: нет урока", x.ref); return null; }
      if (sid !== def.id) l.keyAs = l.keyAs || x.ref;
      l.__home = sec; taken.add(l);
      return Object.assign(l, x.override || {});
    }).filter(Boolean);
  }
  if (taken.size) for (const def of SP.subjects) for (const part of def.parts) {
    for (const sec of part.sections) sec.lessons = sec.lessons.filter((l, i, a) => !taken.has(l) || (l.__home === sec && a.indexOf(l) === i));
    part.sections = part.sections.filter(sec => sec.lessons.length);
  }
  // Сохраняем приоритет перенесённых уроков и первого совпадения, как при поиске через find.
  const moved = new Map(), original = new Map();
  for (const def of SP.subjects) for (const part of def.parts) for (const sec of part.sections) {
    for (const l of sec.lessons) {
      const index = l.keyAs ? moved : original, key = l.keyAs || def.id + "." + l.id;
      if (!index.has(key)) index.set(key, l);
    }
  }
  for (const [sid, lid, fn] of SP.patchQueue) {
    const key = sid + "." + lid;
    const l = moved.get(key) || original.get(key);
    if (!l) { console.warn("SP.patch: нет урока", sid, lid); continue; }
    try { fn(l); } catch (e) { console.error("SP.patch", sid, lid, e); }
  }
  // класс урока не выходит за рамки курса: в курсе 5–11 нет уроков «1–6», в курсе 1–4 — «3–7»
  for (const def of SP.subjects) {
    const [gmin, gmax] = (String(def.grades || "").match(/\d+/g) || []).map(Number);
    if (!gmin) continue;
    for (const part of def.parts) for (const sec of part.sections) for (const l of sec.lessons) {
      const g = (String(l.grade || "").match(/\d+/g) || []).map(Number);
      if (!g.length) continue;
      let lo = Math.max(gmin, Math.min(...g)), hi = Math.min(gmax || 99, Math.max(...g));
      if (lo > hi) { if (Math.max(...g) < gmin) hi = lo; else lo = hi; }
      if (l.grade0 == null) l.grade0 = l.grade;   // исходный класс из файла урока — для проверки «урок не из своего курса»
      l.grade = lo === hi ? String(lo) : lo + "–" + hi;
    }
  }
  // логический порядок: внутри раздела уроки идут от младших классов к старшим (вводный урок — первым);
  // хронологические разделы (история, история искусства) не трогаем; точечные перестановки — SP.ORDER_FIX
  const isIntro = l => /^intro/.test(l.id) ? 1 : 0;
  const minG = l => { const m = String(l.grade || "").match(/\d+/g); return m ? Math.min(...m.map(Number)) : 0; };
  for (const def of SP.subjects) {
    if (SP.KEEP_ORDER.has(def.id)) continue;
    for (const part of def.parts) for (const sec of part.sections) {
      if (sec.practice || SP.KEEP_ORDER.has(def.id + ":" + sec.title)) continue;
      sec.lessons = sec.lessons.map((l, i) => [l, i]).sort((x, y) => (isIntro(y[0]) - isIntro(x[0])) || (isIntro(x[0]) ? 0 : minG(x[0]) - minG(y[0])) || x[1] - y[1]).map(x => x[0]);
    }
    // разделы части — тоже от младших классов к старшим (только в SP.SORT_SECTIONS); практикумы остаются в конце
    if (SP.SORT_SECTIONS.has(def.id)) for (const part of def.parts) {
      const secG = sec => Math.min(...sec.lessons.filter(l => !isIntro(l)).map(minG).concat(99));
      const main = part.sections.filter(x => !/^Практикум/.test(x.title)), tail = part.sections.filter(x => /^Практикум/.test(x.title));
      part.sections = [...main.map((x, i) => [x, i]).sort((x, y) => (i0(x) - i0(y)) || (secG(x[0]) - secG(y[0])) || x[1] - y[1]).map(x => x[0]), ...tail];
      function i0(x) { return x[1] === 0 ? -1 : 0; }   // первый раздел (с вводным уроком) остаётся первым
    }
  }
  for (const [sid, lid, before] of SP.ORDER_FIX) {
    const sec = (SP.subjectMap[sid] || { parts: [] }).parts.flatMap(p => p.sections).find(x => x.lessons.some(l => l.id === lid) && x.lessons.some(l => l.id === before));
    if (!sec) continue;
    const l = sec.lessons.find(z => z.id === lid);
    sec.lessons.splice(sec.lessons.indexOf(l), 1);
    sec.lessons.splice(sec.lessons.findIndex(z => z.id === before), 0, l);
  }
  // 1.5 · каждый урок — ровно в одном классе: диапазон из файла урока («1–4», «5–11») превращается в один класс внутри него
  // (исходный диапазон остаётся в l.gradeSpan). Порядок уроков не меняется, внутри раздела класс не убывает, а уроки
  // с широким диапазоном распределяются так, чтобы у каждого класса курса были свои темы (≈ поровну, если есть выбор).
  for (const def of SP.subjects) {
    const [gmin, gmax] = SP.gradeRange(def.grades);
    if (!gmin) continue;
    const secs = def.parts.flatMap(p => p.sections);
    const reg = l => !l.control && !l.practice && !l.exam && l.grade;
    const all = secs.flatMap(sec => sec.lessons.filter(reg));
    if (!all.length) continue;
    const target = Math.ceil(all.length / (gmax - gmin + 1)), count = {};
    for (const l of all) { l.gradeSpan = l.grade; const [a, b] = SP.gradeRange(l.grade); if (a === b) count[a] = (count[a] || 0) + 1; }
    for (const sec of secs) {
      const ls = sec.lessons.filter(reg);
      const capAfter = [];
      let nextFixed = 99;
      for (let i = ls.length - 1; i >= 0; i--) {
        capAfter[i] = nextFixed;
        const [a, b] = SP.gradeRange(ls[i].grade);
        if (a === b) nextFixed = Math.min(nextFixed, a);
      }
      let prev = 0;
      ls.forEach((l, i) => {
        let [a, b] = SP.gradeRange(l.grade);
        if (a !== b) {
          const lo = Math.min(Math.max(a, prev), b), hi = Math.max(lo, Math.min(b, capAfter[i]));
          let g = null;
          for (let x = lo; x <= hi; x++) if ((count[x] || 0) < target) { g = x; break; }
          if (g == null) { g = lo; for (let x = lo; x <= hi; x++) if ((count[x] || 0) < (count[g] || 0)) g = x; }
          count[g] = (count[g] || 0) + 1; l.grade = String(g); a = g;
        }
        prev = Math.max(prev, a);
      });
    }
    // класс остался без уроков, а урок с подходящим диапазоном есть — переносим его (порядок в разделе не нарушается)
    for (let g = gmax; g >= gmin; g--) {
      if (count[g]) continue;
      let best = null;
      for (const sec of secs) {
        const ls = sec.lessons.filter(reg);
        ls.forEach((l, i) => {
          const [a, b] = SP.gradeRange(l.gradeSpan), c = +l.grade;
          if (a > g || b < g || c === g || (count[c] || 0) < 2) return;
          if ((i && +ls[i - 1].grade > g) || (i < ls.length - 1 && +ls[i + 1].grade < g)) return;
          const score = count[c] * 10 - Math.abs(c - g);
          if (!best || score > best.score) best = { l, c, score };
        });
      }
      if (best) { count[best.c]--; count[g] = 1; best.l.grade = String(g); }
    }
  }
  for (const def of SP.subjects) {
    SP.sequence.arrange(def);
    for (const part of def.parts) for (const sec of part.sections) {
      const ls = sec.lessons.filter(l => !l.control);
      if (!sec.noControl && ls.length >= 2 && SP.makeControl) sec.lessons.push(SP.makeControl(def, sec, ls));
    }
    if (SP.makePractice) {
      const prac = SP.makePractice(def);
      if (prac) { if (def.parts.length > 1) def.parts.push({ title: "Практика", sections: [prac] }); else def.parts[0].sections.push(prac); }
    }
    let n = 0;
    def.lessons = [];
    for (const part of def.parts) for (const sec of part.sections) for (const l of sec.lessons) {
      if (!l.control && !l.exam && !l.practice) n++;
      l.num = n; l.section = sec.title; l.part = part.title;
      l.key = l.keyAs || def.id + "." + l.id;
      SP.lessonIndex[l.key] = l;
      l.subject = def;
      def.lessons.push(l);
    }
  }
};
/** Диапазон классов: «5–7» → [5, 7], «9 класс» → [9, 9], пусто → [0, 0] */
SP.gradeRange = function (g) { const m = (String(g || "").match(/\d+/g) || []).map(Number); return m.length ? [Math.min(...m), Math.max(...m)] : [0, 0]; };
SP.subjectProgress = function (s) {
  let done = 0, fail = 0;
  for (const l of s.lessons) { const st = SP.store.status(l.key); if (st === "done") done++; else if (st === "fail") fail++; }
  return { done, fail, total: s.lessons.length };
};

/* ---------- Инлайн-разметка текста уроков ----------
   {u1:слово} подлежащее, {u2:..} сказуемое, {dash:..} дополнение, {wave:..} определение,
   {dd:..} обстоятельство / деепричастный оборот, {r:о} буква-орфограмма (красная черта),
   {hl:..} маркер, {term:слово|подсказка}, {red:..}/{blue:..}/{green:..}/{acc:..} цвет,
   {m:при+pre|гор+root|од+suf|ок+end} — разбор слова по составу (pre, root, suf, end, post, zero),
   {math:..} формула курсивом, {code:..} моноширинный, **жирный**
*/
SP.md = function (s, localize = true) {
  if (s == null) return "";
  s = String(s);
  let keepExample = false;
  if (localize && SP.i18n.language === "en") {
    const reviewed = SP.i18n.courseEntry(s.trim());
    const translated = reviewed ?? SP.i18n.translate(s);
    keepExample = reviewed !== undefined && /[А-Яа-яЁё]/.test(translated);
    // Emphasis can move in English; links, formulas, and instructional markup must stay intact.
    const markup = text => (text.match(/<\/?[A-Za-z][\w:-]*(?=[\s\/>])[^>]*>|\{(?:math|code|fr|m|r|u1|u2|dash|dd|wave):[^{}]*\}|\{\w+:|[{}|]/g) || []).join("\n");
    if (reviewed !== undefined || markup(s) === markup(translated)) {
      // A single ** between operands is Python exponentiation, not broken bold text.
      const power = /(?:^|[\w)\]])\s*\*\*\s+[\w(—-]/.test(s);
      s = power || (translated.match(/\*\*/g)?.length || 0) % 2 === 0 ? translated : translated.replace(/\*\*/g, "");
    }
  }
  s = s.replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
  let prev;
  do {
    prev = s;
    s = s.replace(/\{(\w+):([^{}|]*?)(?:\|([^{}]*?))?\}/g, (m, k, a, b) => {
      switch (k) {
        case "u1": case "u2": case "dash": case "dd": case "wave": return `<span class="ul ul-${k}">${a}</span>`;
        case "r": return `<span class="ul ul-r">${a}</span>`;
        case "hl": return `<span class="hl">${a}</span>`;
        case "term": return `<span class="term" data-tip="${(b || "").replace(/"/g, "&quot;")}">${a}</span>`;
        case "red": return `<span class="c-red">${a}</span>`;
        case "blue": return `<span class="c-blue">${a}</span>`;
        case "green": return `<span class="c-green">${a}</span>`;
        case "acc": return `<span class="c-acc">${a}</span>`;
        case "math": return `<span class="math">${localize ? (SP.measurements?.numberUnits(a) ?? a) : a}</span>`;
        case "code": return `<span class="mono">${a.replace(/\//g, "&#47;")}</span>`; // Сохраняем обычный / при копировании и не форматируем код как дробь.
        case "m": return SP.morph(a + (b ? "|" + b : ""));
        case "fr": { const [n, d] = a.split("/"); return SP.frac(n, d); }
        default: return m;
      }
    });
  } while (s !== prev);
  // The DOM observer would otherwise translate each underlined letter or
  // emphasised Russian word as a separate phrase after Markdown expansion.
  if (keepExample) return `<span translate="no">${s}</span>`;
  return SP.fracMode ? SP.fracify(s) : s;
};

/* ---------- Дроби «столбиком» (числитель над чертой, знаменатель под ней) ----------
   {fr:3/8} — всегда; в математике (SP.fracMode, ставится в SP.app.render) ещё и автоматически:
   3/8, ½, ³⁄₈ → дробь с горизонтальной чертой. Скрытый «/» внутри сохраняет запись при копировании. */
SP.frac = (n, d) => `<span class="frac"><span class="fn">${n}</span><span class="fs">/</span><span class="fd">${d}</span></span>`;
SP.VULGAR = { "½": "1/2", "⅓": "1/3", "⅔": "2/3", "¼": "1/4", "¾": "3/4", "⅕": "1/5", "⅖": "2/5", "⅗": "3/5", "⅘": "4/5", "⅙": "1/6", "⅚": "5/6", "⅐": "1/7", "⅛": "1/8", "⅜": "3/8", "⅝": "5/8", "⅞": "7/8", "⅑": "1/9", "⅒": "1/10" };
SP.fracify = function (html) {
  const SUP = "⁰¹²³⁴⁵⁶⁷⁸⁹", SUB = "₀₁₂₃₄₅₆₇₈₉";
  const conv = t => t
    .replace(/([⁰¹²³⁴⁵⁶⁷⁸⁹]+)⁄([₀₁₂₃₄₅₆₇₈₉]+)/g, (m, n, d) => SP.frac([...n].map(c => SUP.indexOf(c)).join(""), [...d].map(c => SUB.indexOf(c)).join("")))
    .replace(/[½⅓⅔¼¾⅕⅖⅗⅘⅙⅚⅐⅛⅜⅝⅞⅑⅒]/g, c => { const [n, d] = SP.VULGAR[c].split("/"); return SP.frac(n, d); })
    // 3/8, 36 / 9; не трогаем адреса, единицы (км/ч), десятичные числа и цепочки «8 / 12 / 6»
    .replace(/(?<![\w\/.,:\-]|\/\s*)(\d{1,4})\s?\/\s?(\d{1,4})(?![\w\/]|[.,]\d|\s*\/)/g, (m, n, d) => SP.frac(n, d));
  // меняем только текст, не трогая теги и их атрибуты
  return html.replace(/(<[^>]*>)|([^<]+)/g, (m, tag, text) => tag || conv(text));
};
SP.FRAC_RE = /\d\s?\/\s?\d|[½⅓⅔¼¾⅕⅖⅗⅘⅙⅚⅐⅛⅜⅝⅞⅑⅒]|[⁰¹²³⁴⁵⁶⁷⁸⁹]⁄/;
/** Дроби в уже готовой странице: подписи виджетов, подсказки и т.п., которые выводятся без SP.md */
SP.fracDom = function (root) {
  const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), list = [];
  for (let n; (n = w.nextNode());)
    if (SP.FRAC_RE.test(n.nodeValue) && !n.parentElement.closest(".frac, svg, .mono, input, textarea, script, style, .nofrac")) list.push(n);
  for (const n of list) {
    const safe = n.nodeValue.replace(/&/g, "&amp;").replace(/</g, "&lt;");
    const html = SP.fracify(safe);
    if (html === safe) continue;
    const t = document.createElement("template");
    t.innerHTML = html;
    n.replaceWith(t.content);
  }
};
/** «под+pre|окон+root|ник+suf|+end» → слово с морфемными значками */
SP.morph = function (spec, base) {
  const parts = spec.split("|").map(p => { const i = p.lastIndexOf("+"); return [p.slice(0, i), p.slice(i + 1)]; });
  return `<span class="mw">` + parts.map(([t, k]) => {
    if (k === "end" && !t) return `<span class="mm end zero">&nbsp;</span>`;
    return `<span class="mm ${k}">${t}</span>`;
  }).join("") + `</span>`;
};

/* ---------- Появление при прокрутке ---------- */
SP.observer = new IntersectionObserver(entries => {
  for (const en of entries) if (en.isIntersecting) { en.target.classList.add("on"); SP.observer.unobserve(en.target); }
}, { threshold: 0.18 });
SP.reveal = function (root) { $$(".reveal, .ul, .hl, .mw", root).forEach(n => SP.observer.observe(n)); };

/** Запуск/остановка анимаций виджетов только когда они видны (экономия ресурсов) */
SP.visible = new IntersectionObserver(entries => {
  for (const en of entries) { const w = en.target.__vis; if (w) w(en.isIntersecting); }
}, { threshold: 0.05 });
SP.onVisible = function (node, fn) { node.__vis = fn; node.dataset.loop = ""; SP.visible.observe(node); };

/* ---------- Цикл анимации с паузой ---------- */
SP.loop = function (node, step, opts = {}) {
  let raf = 0, last = 0, t = 0, visible = false, paused = false;
  const tick = now => {
    if (paused || !visible || !node.isConnected) { raf = 0; return; }
    // Урезаем только число перерисовок. Время в симуляциях идёт по тем же часам.
    if (SP.lowPower && now - last < 1000 / 30 - 1) { raf = requestAnimationFrame(tick); return; }
    const dt = Math.min(0.05, (now - last) / 1000 || 0); last = now;
    t += dt; step(t, dt);
    // A finite animation can pause itself while drawing its last frame.
    raf = visible && !paused && node.isConnected ? requestAnimationFrame(tick) : 0;
  };
  const upd = () => {
    const run = visible && !paused && document.body.contains(node);
    if (run && !raf) { last = performance.now(); raf = requestAnimationFrame(tick); }
    if (!run && raf) { cancelAnimationFrame(raf); raf = 0; }
  };
  SP.onVisible(node, v => { visible = v; upd(); });
  const ctl = {
    get paused() { return paused; },
    pause(p = !paused) { paused = p; upd(); node.classList.toggle("paused", paused); return paused; },
    redraw() { step(t, 0); },
  };
  if (opts.clickPause) {
    node.classList.add("player");
    node.append(el("div", { class: "pstate", text: "ПАУЗА" }));
    node.addEventListener("click", e => { if (e.target.closest("button,input,label,.wctrl")) return; ctl.pause(); });
  }
  step(0, 0);
  return ctl;
};

/* ---------- Canvas с поддержкой высокой плотности пикселей ---------- */
SP.canvas = function (w, h) {
  const c = el("canvas");
  const dpr = Math.min(SP.lowPower ? 1.5 : Infinity, Math.max(1, window.devicePixelRatio || 1));
  c.width = w * dpr; c.height = h * dpr;
  c.style.aspectRatio = w + " / " + h;
  const ctx = c.getContext("2d");
  ctx.scale(dpr, dpr);
  ctx.W = w; ctx.H = h;
  for (const method of ["fillText", "strokeText", "measureText"]) {
    const draw = ctx[method];
    ctx[method] = function (text, ...params) {
      const label = typeof text === "string" ? (SP.i18n?.translate(text) ?? text) : text;
      return draw.call(this, label, ...params);
    };
  }
  return [c, ctx];
};

/* ---------- Подгонка текста: длинные слова не должны вылезать за рамки ---------- */
SP.FIT_SEL = ".tl-y, .tl-t, .hl-l, .ff, .fb, .tn, .dchip, .mitem, .ly span, .step, .tl-t, .opt, .bin .bt, .lesson-btn .t, .subject-btn .name, .contact b, .pic-btn .pt, .gl-item b, .hs-pt, .cmp-t, .pyr-l, .ex-cell";
SP.fit = function (root) {
  // широкие схемы-деревья уменьшаются целиком, чтобы влезать в рамку (без обрезки слева)
  for (const t of $$(".tree", root || document)) {
    const ul = t.firstElementChild; if (!ul || !t.clientWidth) continue;
    ul.style.zoom = "";
    const need = ul.scrollWidth, have = t.clientWidth - 16;
    if (need > have) ul.style.zoom = Math.max(0.78, have / need);
  }
  // Измеряем все подписи до изменения шрифта, чтобы не пересчитывать макет после каждой.
  let labels = $$(SP.FIT_SEL, root || document);
  for (const n of labels) {
    if (n.style.fontSize && n.__fit) n.style.fontSize = "";
    if (n.classList.contains("fit-break")) n.classList.remove("fit-break");
  }
  for (let k = 0; k <= 7 && labels.length; k++) {
    labels = labels.filter(n => {
      if (!n.clientWidth) return false;
      const par = n.parentElement;
      return n.scrollWidth > n.clientWidth + 1 || (par?.clientWidth && n.offsetWidth > par.clientWidth + 1);
    });
    if (k === 0) for (const n of labels) n.__fit = parseFloat(getComputedStyle(n).fontSize);
    for (const n of labels) {
      if (k === 7) n.classList.add("fit-break");
      else n.style.fontSize = n.__fit * .92 ** (k + 1) + "px";
    }
  }
};
let fitTimer = 0;
window.addEventListener("resize", () => { clearTimeout(fitTimer); fitTimer = setTimeout(() => SP.fit(), 200); });

/* ---------- Модальные окна, тосты, лайтбокс ---------- */
SP.modal = function (title, body, opts = {}) {
  const close = () => { bg.remove(); document.removeEventListener("keydown", onKey, true); opts.onClose && opts.onClose(); };
  const onKey = e => {
    if (e.key !== "Escape" || $(".lightbox") || $$(".modal-bg").at(-1) !== bg) return;
    e.stopPropagation();
    close();
  };
  const bg = el("div", { class: "modal-bg", onmousedown: e => { if (e.target === bg && !opts.locked) close(); } },
    el("div", { class: "modal", style: opts.width ? { width: `min(${opts.width}px, 100%)` } : null },
      el("div", { class: "modal-head" }, opts.icon || null, el("h3", { text: title }),
        opts.locked ? null : el("button", { class: "x", title: "Закрыть", onclick: close, html: "✕" })),
      el("div", { class: "modal-body" }, body)));
  if (!opts.locked) document.addEventListener("keydown", onKey, true);
  document.body.append(bg);
  requestAnimationFrame(() => SP.fit(bg));
  return close;
};
SP.toast = function (text) {
  let t = $(".toast");
  if (!t) { t = el("div", { class: "toast" }); document.body.append(t); }
  t.textContent = text; t.classList.add("show");
  clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove("show"), 2200);
};
SP.lightbox = function (src, cap) {
  const origin=document.activeElement;
  const close=()=>{
    lb.remove();
    if(origin?.isConnected) origin.focus({preventScroll:true});
  };
  const lb = el("div", { class: "lightbox", role:"dialog", "aria-modal":"true",
    "aria-label":cap || (SP.courseText.english ? "Image" : "Изображение"), tabindex:"-1", onclick:close,
    onkeydown:e=>{
      if(e.key==="Tab") e.preventDefault();
      if(e.key==="Escape"||e.key==="Enter"||e.key===" ") {
        e.preventDefault(); e.stopPropagation(); close();
      }
    }}, el("img", { src, alt:cap||"" }), cap ? el("div", { class: "cap", text: cap }) : null);
  document.body.append(lb);
  lb.focus({preventScroll:true});
};

/* ---------- Остановка звуков при уходе со страницы ---------- */
SP.leaveFns = [];
/** Зарегистрировать функцию, которая выполнится при переходе на другую страницу (остановить звук и т.п.) */
SP.onLeave = fn => SP.leaveFns.push(fn);
SP.stopAllSounds = function () {
  for (const fn of SP.leaveFns.splice(0)) { try { fn(); } catch (e) { } }
  SP.audio?.leave();
  if (SP.lessonAudio) { try { SP.lessonAudio.pause(); } catch (e) { } SP.lessonAudio = null; }
  $$("audio, video").forEach(m => { try { m.pause(); } catch (e) { } });
  SP.stopSpeech?.();
};

/* ---------- Роутер страниц ---------- */
SP.pages = {};
SP.FRAC_PAGES = [];
SP.app = {
  stack: [],
  go(page, params = {}, replace = false) {
    if (replace) this.stack.pop();
    this.stack.push({ page, params });
    this.render();
  },
  back() { if (this.stack.length > 1) { this.stack.pop(); this.render(); } },
  /** Вернуться к ближайшей странице данного типа в истории */
  backTo(page) {
    while (this.stack.length > 1 && this.stack[this.stack.length - 1].page !== page) this.stack.pop();
    this.render();
  },
  current() { return this.stack[this.stack.length - 1]; },
  render() {
    const view = $("#view");
    const cur = this.current();
    SP.stopAllSounds();
    if (this.cleanup) { try { this.cleanup(); } catch (e) { } this.cleanup = null; }
    // Drop retained off-screen observers before replacing a long lesson.
    for (const n of view.querySelectorAll(".reveal, .ul, .hl, .mw")) SP.observer.unobserve(n);
    for (const n of view.querySelectorAll("[data-loop]")) SP.visible.unobserve(n);
    view.style.scrollBehavior = "auto";
    view.innerHTML = "";
    view.scrollTop = 0;
    // в уроках математики дроби пишем с горизонтальной чертой (SP.fracify)
    const key = cur.params && (cur.params.key || cur.params.id || cur.params.subject) || "";
    SP.fracMode = /^math(14|511)\b/.test(key) || SP.FRAC_PAGES.includes(cur.page);
    if (SP.higher?.waitForPage(cur, view)) return;
    const node = SP.pages[cur.page](cur.params);
    view.append(node);
    if (SP.fracMode) SP.fracDom(node);
    SP.i18n.render(node);
    SP.reveal(node);
    requestAnimationFrame(() => {
      if (!node.isConnected) return;
      view.style.scrollBehavior = "";
      SP.fit(node);
      if (document.fonts?.status === "loading") document.fonts.ready.then(() => { if (node.isConnected) SP.fit(node); });
    });
    if (SP.inno) SP.inno.page(cur.page, cur.params);
  },
};

/** Верхняя панель с кнопкой «Назад» */
SP.topbar = function (crumbs, onBack, right) {
  const bar = el("div", { class: "topbar" },
    el("button", { class: "back-btn", onclick: onBack || (() => SP.app.back()), title: "Назад (Esc)" }, SP.icon("back"), "Назад"),
    el("div", { class: "crumbs", html: crumbs || "" }),
    el("div", { class: "spacer" }),
    right || null,
    el("div", { class: "read-progress" }));
  const view = $("#view");
  const onScroll = () => {
    bar.classList.toggle("scrolled", view.scrollTop > 4);
    const max = view.scrollHeight - view.clientHeight;
    bar.lastChild.style.width = (max > 0 ? view.scrollTop / max * 100 : 0) + "%";
  };
  view.addEventListener("scroll", onScroll, { passive: true });
  const prevCleanup = SP.app.cleanup;
  SP.app.cleanup = () => { view.removeEventListener("scroll", onScroll); prevCleanup && prevCleanup(); };
  return bar;
};

/* ---------- Клавиши ---------- */
const MODAL_SELECTOR = ".modal-bg, dialog[open]";
document.addEventListener("keydown", e => {
  if (e.key === "F11") { e.preventDefault(); SP.host.toggleFullscreen(); return; }
  if (e.key === "Escape") {
    if (SP.inno?.busy) return;
    if (SP.inno?.bubble) { SP.inno.closeBubble(); return; }
    const ae = document.activeElement;
    if (ae && /INPUT|TEXTAREA/.test(ae.tagName)) { ae.blur(); return; }
    if ($(".lightbox")) { $(".lightbox").remove(); return; }
    if ($(MODAL_SELECTOR)) return;
    if (SP.app.stack.length > 1) { SP.app.back(); return; }
    if (SP.host.fullscreen) SP.host.exitFullscreen();
  }
  if (e.ctrlKey && (e.key === "r" || e.key === "p" || e.key === "f")) e.preventDefault();
});
// Боковая кнопка мыши «назад»
window.addEventListener("mouseup", e => { if (e.button === 3) { e.preventDefault(); if (!$(MODAL_SELECTOR) && !SP.inno?.busy) SP.app.back(); } });
// Изображения в уроке открываются крупно
document.addEventListener("click", e => {
  const img = e.target.closest(".figure img");
  if (img) SP.lightbox(img.src, img.alt);
  const a = e.target.closest("a[href]");
  if (a && /^(https?:|mailto:|tg:)/.test(a.getAttribute("href"))) { e.preventDefault(); SP.host.open(a.href); }
});
