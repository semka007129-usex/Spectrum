/* Higher education. Independent keys and ordering: never run the school
   grade sorter, school exam generators or automatic transfers on these lessons. */
"use strict";
SP.higher = (() => {
  const tr = (ru, en) => SP.courseText.english ? en : ru;
  const lines = raw => raw.trim().split(/\r?\n/).map(line => line.trim()).filter(Boolean);
  const fields = row => row.split("|").map(s => s.trim());
  const faculties = [
    ["Математика", "Mathematics", "#5355cc", 12],
    ["Физика и естественные науки", "Physics and natural sciences", "#087e96", 27],
    ["Информационные технологии", "Information technology", "#345ac9", 41],
    ["Инженерные дисциплины", "Engineering", "#bc570d", 54],
    ["Экономика и управление", "Economics and management", "#208258", 66],
    ["Гуманитарные дисциплины", "Humanities", "#9d4375", 80],
    ["Юриспруденция", "Law", "#8a5923", 89],
    ["Медицинские дисциплины", "Medicine", "#bd3453", 100],
  ].map(([ru, en, color, end]) => ({
    get title() { return tr(ru, en); }, color, end, entries: []
  }));
  const entries = new Map(), initial = new Map(), modules = new Map(), exercises = new Map(), intro = new Map();
  let cases = {}, readings = {};
  function addDepth(rows, references) { cases = rows; readings = references; }
  // The original files supply 30 immutable topic IDs and six review IDs.
  // A subject's study order and length are independent of this storage format.
  const baseCount = 30, reviewCount = 6;
  function catalog(raw) {
    for (const row of lines(raw)) {
      const [id, icon, ru, en] = fields(row);
      const n = Number(id);
      const faculty = n > 100 ? faculties[n === 103 ? 2 : 1] : faculties.find(f => n <= f.end);
      const entry = { n, id: "uni" + id, icon: SP.ICONS["uni"+id] ? "uni"+id : icon, faculty,
        count: baseCount+1, get title() { return tr(ru, en); } };
      entries.set(entry.id, entry);
      faculty.entries.push(entry);
    }
  }
  // Compact lists belong to the initial catalogue so a progress bar can be
  // drawn before the lesson files have been loaded. Unchanged sections keep
  // the order defined in curriculum.js. Topic 31 opens every subject.
  function route(n, ...path) {
    const entry = entries.get("uni"+n);
    if (!entry || entry.path || path.length!==reviewCount) throw Error("Invalid study path "+n);
    entry.path = path.map(item => Array.isArray(item) ? item : [item]);
    entry.count = Math.max(baseCount+1,...entry.path.flatMap(([,list])=>list||[]));
  }
  const totalLessons = () => [...entries.values()].reduce((sum,entry)=>sum+entry.count,0);
  const lessonCount = n => n.toLocaleString(SP.i18n.locale) + tr(
    " " + plural(n,"урок","урока","уроков"), " lessons");
  function summary(subject) {
    const entry = entries.get(subject.id);
    return lessonCount(entry.count) + " · " + reviewCount + tr(" контрольных"," review tests");
  }
  const additional = new Map();
  // Leading zeroes in fixed-width binary words carry information. A
  // decimal answer box accepts numerically equivalent shorter spellings.
  const isDecimal = value => /^[−-]?(?:0|[1-9]\d*)(?:[.,]\d+)?$/.test(value);
  function primers(raw) {
    const rows = lines(raw);
    for (let i=0; i<rows.length; i+=3) {
      const [key,mode,truth] = fields(rows[i]);
      const [ru,en] = rows.slice(i+1,i+3).map(fields);
      if (additional.has(key) || !/^[01]$/.test(truth) || !en || ru.length!==en.length ||
          ru.length<16 || !ru.every(Boolean) || !en.every(Boolean))
        throw Error("Invalid foundation lesson "+key);
      additional.set(key,{ru,en,truth:truth==="1",mode});
    }
  }
  function primer(n,ref,lang,indexOnly) {
    const key = n+"."+ref, item = additional.get(key);
    if (!item) throw Error("Missing foundation lesson "+key);
    const [title,term,opening,idea,text,example,question,correct,other,statement,prompt,right,wrong,reason] = item[lang];
    if (indexOnly) return {ref,title,term};
    const numeric=[item.ru,item.en].every(row=>row.slice(11,13).every(isDecimal));
    return {ref,title,term,opening,idea,def:idea,example,question,options:[correct,other],judgement:[statement,item.truth],
      parallelExample:item[lang==="ru"?"en":"ru"][5],depth:{text,prompt,right,wrong,reason,numeric}};
  }
  function arrange(entry, original, lang, indexOnly) {
    const all = new Map(original.flatMap(s=>s.topics.map(t=>[t.ref,t])));
    for (let ref=baseCount+1; ref<=entry.count; ref++) all.set(ref,primer(entry.n,ref,lang,indexOnly));
    const path = entry.path || original.map(s=>[s.ref]);
    const ordered = path.map(([ref,ids,ru,en],index)=>{
      const source = original.find(s=>s.ref===ref);
      const topics = ids ? ids.map(i=>all.get(i)) : source.topics.slice();
      if (index===0) topics.unshift(all.get(31));
      const title = ru ? tr(ru,en) : source.title;
      return {title,ref,topics};
    });
    const refs = ordered.flatMap(s=>s.topics.map(t=>t?.ref));
    if (new Set(ordered.map(s=>s.ref)).size!==reviewCount || refs.length!==entry.count ||
        new Set(refs).size!==entry.count || refs.includes(undefined))
      throw Error("Invalid lesson order "+entry.n);
    return ordered;
  }
  // Keep the text compact on startup. Build blocks, activities and tasks on demand.
  function add(first, raw) {
    const rows = lines(raw);
    for (let i = 0; i < rows.length; i += 8) initial.set(first + i / 8, rows.slice(i, i + 8));
  }
  function extend(n, raw) { modules.set(n, raw); }
  function exercise(n, raw) {
    if (exercises.has(n)) throw Error("Duplicate exercise bank "+n);
    exercises.set(n, raw);
  }
  function introQuiz(raw) {
    for (const row of lines(raw)) {
      const [key, correct, ru, en] = fields(row);
      if (intro.has(key) || !ru || !en || !/^[01]$/.test(correct)) throw Error("Invalid judgement "+key);
      intro.set(key, { correct: correct==="1", ru, en });
    }
  }
  function keys(entry) {
    const {count} = entry;
    if (!entry.keys) entry.keys = Array.from({ length: count + reviewCount }, (_, i) =>
      entry.id + "." + (i < count ? i + 1 : "r" + (i - count + 1)));
    return entry.keys;
  }
  function progress(list = entries.values()) {
    let done = 0, fail = 0, total = 0;
    for (const entry of list) {
      for (const key of keys(entry)) {
        const status = SP.store.status(key);
        if (status === "done") done++;
        if (status === "fail") fail++;
        total++;
      }
    }
    return { done, fail, total };
  }
  function read(entry, indexOnly = false) {
    const lang = SP.i18n.language;
    if (indexOnly && entry.index?.lang === lang) return entry.index.sections;
    if (entry.parsed?.lang === lang) return entry.parsed.sections;
    const sections = [{ title: tr("Первые шаги", "Foundations"), topics: [] }];
    const en = lang === "en";
    initial.get(entry.n).forEach((row, i) => {
      if (i % 2 !== Number(en)) return;
      const [title, idea, example, note, term, def, question, ...options] = fields(row);
      if (indexOnly) { sections[0].topics.push({ title, term }); return; }
      const parallelExample=fields(initial.get(entry.n)[i+(en?-1:1)])[2];
      sections[0].topics.push({ title, idea, example, parallelExample, note, term, def, question, options });
    });
    for (const line of lines(modules.get(entry.n))) {
      if (line.startsWith("#")) {
        sections.push({ title: tr(...fields(line.slice(1))), topics: [] });
      } else {
        const row=fields(line), [title, idea, example] = row.slice(en ? 3 : 0);
        sections[sections.length - 1].topics.push(indexOnly ? {title, term:title} : { title, term: title, idea, def: idea, example, parallelExample:row[en?2:5] });
      }
    }
    // Keep progress, links, media and questions bound to an immutable topic id.
    // The displayed sequence can change without moving any of those references.
    // Searching the catalogue should never build full sets of exercises.
    const count = baseCount;
    const bank = !indexOnly && exercises.has(entry.n) ? lines(exercises.get(entry.n)) : [];
    const order = SP.higher.order?.[entry.n];
    if ((!indexOnly && bank.length!==count-4) || (order && (order.length!==count || new Set(order).size!==count ||
      order.some(id=>!Number.isInteger(id)||id<1||id>count)))) throw Error("Invalid curriculum "+entry.n);
    let ref = 0;
    for (const [i, section] of sections.entries()) {
      section.ref = i+1;
      for (const t of section.topics) {
        t.ref = ++ref;
        if (indexOnly) continue;
        const row = cases[entry.n+"."+ref];
        if (row) {
          const parts=row.split("|"), [text,prompt,right,wrong,reason] = parts.slice(en?5:0);
          const numeric=[2,3,7,8].every(i=>isDecimal(parts[i]));
          t.depth = {text,prompt,right,wrong,reason,numeric};
        }
        if (ref<=4) {
          const item = intro.get(entry.n+"."+ref);
          if (!item) throw Error("Missing judgement "+entry.n+"."+ref);
          t.judgement=[item[lang],item.correct];
        } else {
          const row = fields(bank[ref-5]);
          if (row.length!==9 || !row.every(Boolean) || !/^[01]$/.test(row[6])) throw Error("Invalid exercise "+entry.n+"."+ref);
          const [q,right,wrong] = row.slice(en?3:0);
          t.question=q;
          t.options=[right,wrong];
          t.judgement=[row[en?8:7],row[6]==="1"];
        }
      }
      if (order) section.topics.sort((a,b)=>order.indexOf(a.ref)-order.indexOf(b.ref));
    }
    if (order) sections.sort((a,b)=>order.indexOf(a.topics[0].ref)-order.indexOf(b.topics[0].ref));
    const ordered = arrange(entry,sections,lang,indexOnly);
    if (indexOnly) entry.index = { lang, sections:ordered };
    else { entry.parsed = { lang, sections:ordered }; entry.index = null; }
    return ordered;
  }
  function subject(id) {
    const entry = entries.get(id);
    const s = { id, n: entry.n, title: entry.title, count: entry.count, higher: true, color: entry.faculty.color, icon: entry.icon,
      group: entry.faculty.title, lessons: [], sources: SP.higher.sources(entry.n) };
    for (const [ru, en, url] of readings[entry.n] || []) {
      if (!s.sources.some(item => item[1] === url)) s.sources.push([tr(ru,en),url]);
    }
    const sections = [];
    let num = 0;
    const ordered = read(entry);
    ordered.forEach(({ title, topics, ref }, moduleIndex) => {
      const section = { title, lessons: [] };
      sections.push(section);
      function addLesson(idx) {
        const control = idx === topics.length;
        const key = id + "." + (control ? "r" + ref : topics[idx].ref);
        if (!control) num++;
        let blocks, tasks;
        const lesson = {
          id: key.split(".")[1], key, num, subject: s, control, section: title, moduleIndex,
          title: control ? tr("Контрольная работа", "Review test") : topics[idx].title,
          terms: topics.map(t => [t.term, t.def]),
          get blocks() { return blocks || (blocks = SP.higher.blocks(this, topics, idx)); },
          get tasks() { return tasks || (tasks = SP.higher.tasks(this, topics, idx)); }
        };
        section.lessons.push(lesson);
        s.lessons.push(lesson);
      }
      topics.forEach((_, j) => addLesson(j));
      addLesson(topics.length);
    });
    s.parts = [{ sections }];
    return s;
  }
  function lesson(key) { return subject(key.split(".")[0]).lessons.find(l => l.key === key); }
  // Keep the 103 headings and progress keys available at startup. The lesson
  // files themselves are independent classic scripts, including under file://.
  // A retry only loads the missing file, never registers an activity twice.
  let loading, ready = false;
  const loaded = new Set();
  function load() {
    if (ready) return Promise.resolve();
    if (loading) return loading;
    const scripts = document.querySelector("#higher-content").content.querySelectorAll("script[src]");
    const paths = Array.from(scripts, s => s.getAttribute("src")).filter(p => !loaded.has(p));
    loading = Promise.all(paths.map(src => new Promise(resolve => {
      const script = document.createElement("script");
      script.async = false;
      script.onload = () => { loaded.add(src); resolve(true); };
      script.onerror = () => { script.remove(); resolve(false); };
      script.src = src;
      document.head.append(script);
    }))).then(results => {
      loading = null;
      ready = results.every(Boolean);
      if (!ready) throw Error("Higher education data files are unavailable");
    });
    return loading;
  }
  function waitForPage(cur, view) {
    if (ready) return false;
    const p = cur.params || {};
    if (cur.page !== "higher" && !(cur.page === "progress" && p.higher) &&
      ![p.id, p.key, p.from, p.subject].some(k => /^uni\d+(?:\.|$)/.test(k))) return false;
    const text = el("p", {role:"status", text:tr("Открываем уроки…", "Opening lessons…")});
    const node = el("div", {class:"page"}, SP.topbar(tr("Высший курс", "Higher education")),
      el("div", {class:"wrap"}, el("div", {class:"page-head"}, text)));
    view.append(node);
    load().then(() => {
      if (node.isConnected && SP.app.current() === cur) SP.app.render();
    }, () => {
      if (!node.isConnected) return;
      text.replaceChildren(tr("Не удалось открыть файлы курса. ", "Course files could not be opened. "),
        el("button", {class:"btn small", text:tr("Повторить", "Try again"), onclick:()=>SP.app.render()}));
    });
    return true;
  }
  return { tr, entries, faculties, baseCount, reviewCount, route, primers, additional, summary,
    get totalLessons() { return totalLessons(); }, lessonCount, catalog, add, addDepth, extend, exercise, introQuiz, subject, lesson, progress, read,
    load, waitForPage,
    get workshops() { return [this.scienceWorkshop, this.techWorkshop, this.societyWorkshop, this.caseWorkshop]; }
  };
})();


// Return to the same group and search after leaving a subject.
SP.pages.higher = function (params = {}) {
  const { tr, entries, faculties, summary, progress, read } = SP.higher;
  const title = tr("Высший курс", "Higher education");
  const totals = progress();
  const normalize = SP.courseQuery;
  function tile(item, sub, p, open, summary) {
    return el("button", { class: "subject-btn u-tile", onclick: open },
      SP.subjectIcon(item.icon, item.color),
      el("div", null, el("div", { class: "name", text: item.title }),
        el("div", { class: "meta", text: sub + (p.done ? " · ✓ " + p.done + "/" + p.total : "") }),
        summary ? el("div", { class: "u-preview", text: summary }) : null),
      el("div", { class: "bar", style: { width: p.done / p.total * 100 + "%" } }));
  }
  const { tools, results } = SP.courseSearch(params, (grid, q) => {
    for (const f of faculties) {
      let header = false;
      for (const entry of f.entries) {
        const hit = q && !normalize(entry.title).includes(q) && !normalize(entry.faculty.title).includes(q);
        const section = hit && read(entry, true).find(sec => normalize(sec.title).includes(q) ||
          sec.topics.some(t => normalize(t.title + " " + t.term).includes(q)));
        if (hit && !section) continue;
        if (!header) {
          grid.append(el("div", { class: "grade-label", text: f.title }));
          header = true;
        }
        const topic = section && section.topics.find(t => normalize(t.title + " " + t.term).includes(q));
        grid.append(tile({ title: entry.title, icon: entry.icon, color: entry.faculty.color },
          summary(entry), progress([entry]),
          () => {
            params.scroll = $("#view").scrollTop;
            const topicKey = topic && entry.id + "." + topic.ref;
            SP.app.go("subject", { id: entry.id, focus: section?.title, topicKey });
          },
          topic ? topic.title : section?.title));
      }
    }
  });
  const last = SP.store.data.user.lastHigher;
  const recent = typeof last === "string" && entries.get(last.split(".")[0]);
  const resume = recent && SP.higher.lesson(last);
  return el("div", { class: "page u-page" },
    SP.topbar(SP.courseText.crumbs([], title)),
    el("div", { class: "wrap u-wrap", translate: "no" },
      el("div", { class: "page-head" }, el("h1", { text: title }),
        el("p", { text: tr("Выбери предмет", "Choose a subject") +
          " · " + SP.higher.lessonCount(SP.higher.totalLessons) +
          (totals.done ? tr(" · Зачтено с контрольными: ", " · Passed including tests: ") + totals.done + "/" + totals.total : "") })),
      tools,
      resume && el("button", { class: "u-resume", onclick: () => {
        SP.app.stack.push({ page: "subject", params: { id: recent.id, focus: resume.section } });
        SP.app.go("lesson", { key: last });
      } }, SP.icon("replay"), tr("Последний урок", "Last lesson") + " · " + recent.title + " › " + (resume.control ? resume.section : resume.title)),
      results), SP.courseGuide("higher"));
};

