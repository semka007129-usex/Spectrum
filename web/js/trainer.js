/* ==========================================================================
   Тренажёр: 5 новых заданий по пройденным темам предмета.
   Задания не берутся из уроков — они каждый раз собираются заново:
   * числовые генераторы (SP.gen) подставляют случайные числа и сами считают ответ;
   * «материальные» генераторы строят новые вопросы из карточек, таблиц, сравнений,
     шагов, лент времени и словаря пройденных уроков (другие сочетания и формулировки).
   Тема считается пройденной, если ученик открывал урок (есть запись в прогрессе).
   ========================================================================== */
"use strict";

SP.GEN = {};
/** Числовой генератор: SP.gen("physics", ["motion", "pr-kinematics"], () => ({ type: "input", q, answer })) */
SP.gen = function (sid, at, make) { (SP.GEN[sid] = SP.GEN[sid] || []).push({ at: [].concat(at), make }); };

// Keep a mixed bank indexed by the lesson that actually teaches each item.
// Registering one generator against the entire bank would unlock every item
// as soon as the learner opened the first of those lessons.
SP.genTopics = function (sid, topics, make) {
  const groups = new Map();
  topics.forEach((id, i) => {
    if (!groups.has(id)) groups.set(id, []);
    groups.get(id).push(i);
  });
  for (const [id, indices] of groups) SP.gen(sid, id, () => make(pick(indices)));
};

const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const pick = a => a[Math.floor(Math.random() * a.length)];
/** Число для ответа: до 2 знаков после запятой, десятичная запятая */
const fmt = x => { const r = Math.round(x * 100) / 100; return String(r).replace(".", ","); };
const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a || 1; };
const frac = (p, q) => { if (q < 0) { p = -p; q = -q; } const g = gcd(p, q); p /= g; q /= g; return q === 1 ? String(p) : p + "/" + q; };
// The same randomly generated values populate both languages without changing the answer.
const generatedPrompt = template => (parts, ...values) => ({
  q: parts.reduce((text, part, index) => text + String(values[index - 1]) + part),
  qEn: () => template.replace(/\{(\d+)\}/g, (_, index) => {
    const value = String(values[index]);
    return /^-?\d+,\d+$/.test(value) ? value.replace(",", ".") : SP.courseText.statement(value);
  }),
});
const generatedListPrompt = (english, russian, value, keepOriginal = false) => ({
  q: russian.replace("{w}", () => value),
  qEn: () => english.replace("{w}", () => keepOriginal
    ? `<span translate="no">${String(value).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")}</span>`
    : SP.courseText.statement(String(value))),
});
const questionFields = q => typeof q === "string" ? { q } : q;
const num = (q, ans, extra) => Object.assign({ type: "input", ...questionFields(q), answer: [...new Set([].concat(ans).map(String))] }, extra || {});
/** Вопрос с вариантами: правильный + неверные, перемешаны */
const choice = (q, right, wrong) => {
  const opts = shuffle([String(right), ...[...new Set(wrong.map(String))].filter(w => w !== String(right)).slice(0, 3)]);
  return { type: "single", ...questionFields(q), options: opts.map(String), answer: opts.indexOf(String(right)) };
};
const near = (x, k) => [x + k, x - k, x * 2, x + 2 * k].filter(v => v !== x && v > 0);

/* ---------------------- Материал урока → задания ---------------------- */
const lessonPlain = s => stripHtml(SP.md(String(s == null ? "" : s), false)).replace(/\s+/g, " ").trim();
const okLen = (s, n) => s && s.length >= 1 && s.length <= (n || 70);
/** «В кавычках» — если в тексте уже есть кавычки («Хаврошечка» (русская)), вторые не ставим */
const qq = s => /[«»]/.test(s) ? s : "«" + s + "»";
SP.qq = qq;
SP.enQuote = value => {
  const s = String(value);
  return /^“[^“”]+”$/.test(s) ? s : "“" + s.replace(/“/g, "‘").replace(/”/g, "’") + "”";
};
SP.trainerMaterial = function (l) {
  if (l._mat) return l._mat;
  const m = { pairs: [], sets: [], tables: [], compares: [], steps: [], events: [], words: [] };
  if (l.school250) return m;  // Curated SP.gen exercises keep both languages.
  // Removing emphasis or a subscript may lose the key used by the English
  // lesson. Keep the original fragment and localise only when it is displayed.
  const source = new Map(), translated = new Map();
  const plain = value => {
    const text=lessonPlain(value);
    if (text) source.set(text,String(value));
    return text;
  };
  m.label = text => {
    if (!SP.courseText.english || !text || !source.has(text)) return text;
    if (!translated.has(text)) {
      const node=el("span",{html:SP.md(source.get(text))});
      SP.i18n.render(node);
      const label=node.textContent.replace(/\s+/g," ").trim();
      translated.set(text,label||text);
    }
    return translated.get(text);
  };
  const walk = bs => { for (const b of bs || []) {
    if (!b) continue;
    if (b.b === "row") { walk(b.left); walk(b.right); }
    if (b.b === "tabs") for (const [, x] of b.tabs) walk(x);
    if (b.b === "more") walk(b.blocks);
    if (b.b === "table" && b.head && b.rows && b.rows.length >= 3) m.tables.push({ head: b.head.map(plain), rows: b.rows.map(r => r.map(plain)) });
    if (b.b !== "w" || !b.o) continue;
    const o = b.o;
    if (b.name === "cards" && o.cards) m.sets.push(o.cards.map(([a,d]) => [plain(a), plain(d)]));
    if (b.name === "compare" && o.a && o.b) m.compares.push({ a: plain(o.a.t), b: plain(o.b.t), ia: o.a.items.map(plain), ib: o.b.items.map(plain) });
    if (b.name === "steps" && !l.unorderedSteps && o.items && o.items.length >= 3 && o.items.length <= 7) m.steps.push({ title: plain(o.title || ""), items: o.items.map(x => plain([].concat(x)[0])) });
    if (b.name === "timeline" && o.events) m.events.push(...o.events.map(e => [parseInt(String(e[0]).replace(/\D.*$/, "")), plain(e[1]), String(e[0])]).filter(e => e[0] > 0 && !/до н/.test(e[2])));
    // Audio cards also teach the Russian names of chemical symbols. Only
    // English vocabulary belongs in a "translate into English" exercise.
    if (b.name === "speak" && o.words && /^(english|english14)$/.test(l.subject?.id || (l.keyAs || l.key || "").split(".")[0])) {
      m.words.push(...o.words.filter(w => w[2]).map(w => [w[0], plain(w[2])]));
    }
  } };
  walk(l.blocks);
  if (l.terms?.length) m.sets.push(l.terms.map(([a,d]) => [plain(a), plain(d)]));
  m.pairs = m.sets.flat();
  return (l._mat = m);
};

/** Cards and tables have a local meaning. Do not mix rows from different blocks
 * or invent a false statement by pairing a term with a random definition. */
SP.trainerFromLesson = function (l) {
  const m = SP.trainerMaterial(l), material = [];
  // Discard ambiguous rows on BOTH sides before selecting a random subset.
  const uniq = ps => {
    const keys = ps.map(p => p.map(SP.materialKey));
    const unique = (key, i) => key && keys.filter(p => p[i] === key).length === 1;
    return ps.filter((p, i) => unique(keys[i][0], 0) && unique(keys[i][1], 1));
  };
  for (const [index,list] of m.sets.entries()) {
    const begin=material.length;
    const pairs = uniq(list).filter(([a,d]) => okLen(a,40) && okLen(d,95) && a !== d);
    if (pairs.length >= 3) material.push(() => ({
      type: "match", q: "Собери пары по карточкам урока.",
      qEn: () => "Match the entries as shown on the lesson cards.", pairs: shuffle(pairs).slice(0, R(3, 4))
    }));
    if (pairs.length >= 2) material.push(() => {
      const [a,d] = pick(pairs);
      return choice({
        q: `Найди вторую часть карточки ${qq(a)}.`,
        qEn: () => `Complete the lesson card for ${SP.enQuote(m.label(a))}.`
      }, d, shuffle(pairs.map(p => p[1]).filter(x => x !== d)));
    });
    if (pairs.length >= 3) material.push(() => {
      const [a,d] = pick(pairs);
      return choice({
        q: `Найди первую часть карточки по подсказке ${qq(d)}.`,
        qEn: () => `Which card goes with the clue ${SP.enQuote(m.label(d))}?`
      }, a, shuffle(pairs.map(p => p[0]).filter(x => x !== a)));
    });
    for (const f of material.slice(begin)) f.family="cards"+index;
  }
  for (const [index,tb] of m.tables.entries()) {
    if (l.sampleTable) continue;
    const begin=material.length;
    for (let j = 1; j < tb.head.length; j++) {
      const pairs = uniq(tb.rows.map(r => [r[0] || "", r[j] || ""]))
        .filter(([a,d]) => okLen(a,45) && okLen(d,60) && a !== d);
      if (pairs.length < 3) continue;
      material.push(() => ({
        type: "match", q: `Соотнеси по таблице урока: ${qq(tb.head[0] || "строка")} → ${qq(tb.head[j] || "значение")}.`,
        qEn: () => `Match the columns of the lesson table. ${m.label(tb.head[0] || "Row")} → ${m.label(tb.head[j] || "Value")}.`,
        pairs: shuffle(pairs).slice(0, R(3, 4))
      }));
    }
    for (const f of material.slice(begin)) f.family="table"+index;
  }
  for (const c of m.compares) {
    const distinct = (list, other) => [...new Set(list)].filter(x => okLen(x, 55) && !other.some(y => SP.materialKey(x) === SP.materialKey(y)));
    const ia = distinct(c.ia, c.ib), ib = distinct(c.ib, c.ia);
    if (ia.length >= 2 && ib.length >= 2 && okLen(c.a, 40) && okLen(c.b, 40) && c.a !== c.b) material.push(() => ({
      type: "sort", q: `Распредели по образцу из урока. ${qq(c.a)} или ${qq(c.b)}?`,
      qEn: () => "Sort the examples into the two groups used in the lesson.", groups: [c.a, c.b],
      items: shuffle([...shuffle(ia).slice(0, 3).map(x => [x, 0]), ...shuffle(ib).slice(0, 3).map(x => [x, 1])]),
    }));
  }
  for (const s of m.steps) if (s.items.every(x => okLen(x, 50)) && new Set(s.items).size === s.items.length && !s.items.every(x => /^\d+$/.test(x)))
    material.push(() => ({ type: "order",
      q: "Восстанови последовательность из урока" + (s.title ? ` по схеме ${qq(s.title)}` : "") + ".",
      qEn: () => "Recreate the sequence shown in the lesson" + (s.title ? ` under ${SP.enQuote(m.label(s.title))}` : "") + ".",
      items: s.items }));
  const ev = m.events.filter(e => okLen(e[1], 60) && /^\d{3,4}(?:\s*г\.?)?$/.test(e[2].trim()));
  if (ev.length >= 4) material.push(() => {
    const seen = new Set();
    const es = shuffle(ev).filter(e => !seen.has(e[0]) && seen.add(e[0])).slice(0, 4).sort((a, b) => a[0] - b[0]);
    if (es.length < 4) return null;
    return { type: "order", q: "Расставь подписи с ленты времени урока от ранней даты к поздней.",
      qEn: () => "Order the captions from the lesson timeline from earliest to latest.", items: es.map(e => e[1]) };
  });
  if (ev.length >= 3) material.push(() => {
    const e = pick(ev);
    return choice({ q: `Какой год указан на ленте времени урока у подписи ${qq(e[1])}?`,
      qEn: () => `Which year is labelled ${SP.enQuote(m.label(e[1]))} on the lesson timeline?` }, e[2], shuffle(ev.map(x => x[2])));
  });
  // Preserve Russian for actual translation exercises. Other questions use
  // the English wording of their source card, table, comparison or timeline.
  const out = material.map(f => Object.assign(() => {
    const t=f();
    if (!t) return null;
    if (t.qEn) t.qEn.review=true;
    t.reviewLabels=values => {
      const labels=values.map(m.label);
      return new Set(labels).size===new Set(values).size ? labels : values;
    };
    return t;
  }, {family:f.family}));
  const vocab = uniq(m.words);
  if (vocab.length >= 4) {
    out.push(() => ({ type: "match", q: "Соотнеси слово и перевод.", reviewLabels:vs=>vs, pairs: shuffle(vocab).slice(0, 4) }));
    out.push(() => {
      const [word, meaning] = pick(vocab);
      return choice(generatedListPrompt('Choose the English equivalent of “{w}” from the lesson.', 'Найди в списке английский перевод из урока для «{w}».', meaning, true),
        word, shuffle(vocab.map(v => v[0]).filter(x => x !== word)));
    });
  }
  return out;
};

// Only a moved lesson may draw on its previous subject. For example, both
// PE courses have a lesson called s25-relay, with different content.
SP.generatorsFor = function (s, lessons) {
  const sources = new Map([[s.id, new Set(lessons.map(l => l.id))]]);
  for (const l of lessons) if (l.keyAs) {
    const [old, id] = l.keyAs.split(".");
    if (!sources.has(old)) sources.set(old, new Set());
    sources.get(old).add(id);
  }
  return Array.from(sources).flatMap(([sid, ids]) =>
    (SP.GEN[sid] || []).filter(g => g.at.some(id => ids.has(id))));
};

/* --------------------------- Сборка тренажёра --------------------------- */
SP.trainer = {
  lessons(s) {
    const ls = s.lessons || s.parts.flatMap(p => p.sections).flatMap(sec => sec.lessons);
    return ls.filter(l => !l.control && !l.practice && !l.exam);
  },
  passed(s) {
    const ls = this.lessons(s);
    const seen = ls.filter(l => SP.store.get(l.key || l.keyAs || s.id + "." + l.id));
    if (seen.length) return seen;
    const path = SP.sequence.path(s.lessons ? s : { lessons:ls });
    return path.filter(l => !l.control && !l.practice && !l.exam).slice(0, 4);
  },
  build(s) {
    const use = this.passed(s);
    const ids = new Set(use.map(l => l.id));
    const numeric = SP.generatorsFor(s, use);
    const byLesson = use.map(l => [l, [...SP.trainerFromLesson(l), ...(l.reviewVariants || [])]]).filter(([, f]) => f.length);
    const tasks = [];
    const sig = new Set();
    const add = (t, topic) => {
      if (!t || !SP.T[t.type]) return false;
      const k = SP.taskSig(t);
      if (sig.has(k)) return false;
      sig.add(k); t.topic = topic; tasks.push(t); return true;
    };
    const nNum = numeric.length ? Math.min(numeric.length >= 3 ? 3 : 2, 5) : 0;
    let tries = 0;
    for (const g of shuffle(numeric)) { if (tasks.length >= nNum || tries++ > 30) break; try { add(g.make(), this.topic(s, g.at, ids)); } catch (e) { console.warn("trainer", e); } }
    tries = 0;
    while (tasks.length < 5 && tries++ < 60) {
      if (byLesson.length && (tries % 3 || !numeric.length)) {
        const [l, fs] = byLesson[(tries + tasks.length) % byLesson.length];
        try { add(pick(fs)(), l.title); } catch (e) { console.warn("trainer", l.key, e); }
      } else if (numeric.length) {
        const g = pick(numeric);
        try { add(g.make(), this.topic(s, g.at, ids)); } catch (e) { console.warn("trainer", e); }
      }
    }
    // У отдельных тем нет числового генератора, карточек и таблиц.
    // Меняем форму упражнений или добавляем повторение из тех же уроков.
    // Незнакомый раздел не включается в тренировку ради пятого вопроса.
    if (tasks.length < 5) {
      for (const t of SP.freshTasks(s, use, 8)) {
        add(t, t.topic);
        if (tasks.length === 5) break;
      }
    }
    if (tasks.length < 5) {
      for (const [l, t] of shuffle(use.flatMap(l => (l.tasks || []).map(t => [l, t])))) {
        // A copy must retain live bilingual getters and leave lesson tasks untouched.
        add(Object.defineProperties({}, Object.getOwnPropertyDescriptors(t)), l.title);
        if (tasks.length === 5) break;
      }
    }
    return shuffle(tasks);
  },
  topic(s, at, ids) {
    const l = this.lessons(s).find(x => at.includes(x.id) && ids.has(x.id));   // при сборке s.lessons ещё нет
    return l ? l.title : s.title;
  },
};

/** Урок-тренажёр в разделе «Практика» */
SP.makeTrainer = function (s) {
  const all = SP.trainer.lessons(s);
  if (all.length < 3) return null;
  const l = {
    id: "trainer", practice: true, trainer: true,
    title: "Тренажёр: 5 новых заданий",
    grade: "",
    lead: "Тренируйся на знакомых темах. Если ты ещё не открывал уроки, начнём с первых тем курса.",
    leadEn: "Practise topics you have opened. If you have not opened any lessons yet, start with the first topics in the course.",
    blocks: [],
    tasks: [],
  };
  l.blocks = [
    { b:"note", native:true, get title() { return SP.courseText.english ? "How it works" : "Как это работает"; },
      get text() { return SP.courseText.english
        ? "Each session has five exercises. Questions, combinations and numbers can change. Select “Finish lesson” to begin. Answer all five correctly to complete the session."
        : "В каждой тренировке пять заданий. Вопросы, сочетания и числа могут меняться. Чтобы начать, нажми «Завершить урок». Для зачёта реши все пять заданий верно."; } },
    W("trainerinfo", { sid: s.id }),
  ];
  try { l.tasks = SP.trainer.build(s); } catch (e) { console.warn("trainer", e); }
  return l;
};

SP.W.trainerinfo = function (o) {
  const s = SP.subjectMap[o.sid];
  const ls = SP.trainer.lessons(s), use = SP.trainer.passed(s);
  const real = ls.filter(l => SP.store.get(l.key)).length;
  const en = SP.courseText.english;
  const box = SP.wbox(en ? "Topics in this session" : "Темы тренировки");
  box.append(el("p", { class: "whint", text: SP.courseText.english
    ? "If there are too few new questions, the trainer includes review exercises from the same topics."
    : "Если новых вопросов не хватит, тренажёр добавит задания на повторение из тех же тем." }));
  box.append(el("p", { class:"whint", text:en
    ? real ? `Topics opened · ${real} of ${ls.length}. Open more lessons for a wider range of exercises.` : "For now, the exercises cover the first topics in the course."
    : real ? `Открыто тем — ${real} из ${ls.length}. Чем больше уроков ты откроешь, тем разнообразнее будут задания.` : "Пока ты не открыл этот предмет, задания будут по первым темам курса." }),
    el("div", { class: "trn-topics" }, use.map(l => el("span", { class:"trn-chip", translate:"no", text:SP.courseText.title(l) }))));
  return box;
};
