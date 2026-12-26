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
const num = (q, ans, extra) => Object.assign({ type: "input", ...questionFields(q), answer: [].concat(ans).map(String) }, extra || {});
/** Вопрос с вариантами: правильный + неверные, перемешаны */
const choice = (q, right, wrong) => {
  const opts = shuffle([String(right), ...[...new Set(wrong.map(String))].filter(w => w !== String(right)).slice(0, 3)]);
  return { type: "single", ...questionFields(q), options: opts.map(String), answer: opts.indexOf(String(right)) };
};
const near = (x, k) => [x + k, x - k, x * 2, x + 2 * k].filter(v => v !== x && v > 0);

/* ---------------------- Материал урока → задания ---------------------- */
const plain = s => stripHtml(SP.md(String(s == null ? "" : s), false)).replace(/\s+/g, " ").trim();
const okLen = (s, n) => s && s.length >= 1 && s.length <= (n || 70);
/** «В кавычках» — если в тексте уже есть кавычки («Хаврошечка» (русская)), вторые не ставим */
const qq = s => /[«»]/.test(s) ? s : "«" + s + "»";
SP.qq = qq;
SP.trainerMaterial = function (l) {
  if (l._mat) return l._mat;
  const m = { pairs: [], tables: [], compares: [], steps: [], events: [], words: [] };
  const walk = bs => { for (const b of bs || []) {
    if (!b) continue;
    if (b.b === "row") { walk(b.left); walk(b.right); }
    if (b.b === "tabs") for (const [, x] of b.tabs) walk(x);
    if (b.b === "more") walk(b.blocks);
    if (b.b === "table" && b.head && b.rows && b.rows.length >= 3) m.tables.push({ head: b.head.map(plain), rows: b.rows.map(r => r.map(plain)) });
    if (b.b !== "w" || !b.o) continue;
    const o = b.o;
    if (b.name === "cards" && o.cards) m.pairs.push(...o.cards.map(([a, d]) => [plain(a), plain(d)]));
    if (b.name === "compare" && o.a && o.b) m.compares.push({ a: plain(o.a.t), b: plain(o.b.t), ia: o.a.items.map(plain), ib: o.b.items.map(plain) });
    if (b.name === "steps" && o.items && o.items.length >= 3 && o.items.length <= 7) m.steps.push({ title: plain(o.title || ""), items: o.items.map(x => plain([].concat(x)[0])) });
    if (b.name === "timeline" && o.events) m.events.push(...o.events.map(e => [parseInt(String(e[0]).replace(/\D.*$/, "")), plain(e[1]), String(e[0])]).filter(e => e[0] > 0 && !/до н/.test(e[2])));
    if (b.name === "speak" && o.words) m.words.push(...o.words.filter(w => w[2]).map(w => [w[0], plain(w[2])]));
  } };
  walk(l.blocks);
  for (const [t, d] of l.terms || []) m.pairs.push([plain(t), plain(d)]);
  return (l._mat = m);
};

/** Возможные «материальные» задания урока (функции, каждая собирает задание случайно или возвращает null) */
SP.trainerFromLesson = function (l, all) {
  const m = SP.trainerMaterial(l);
  const out = [];
  const pairs = m.pairs.filter(([a, d]) => okLen(a, 40) && okLen(d, 80) && a !== d);
  const uniq = ps => {
    const left = new Set(), right = new Set();
    return ps.filter(([a, d]) => {
      const term = norm(a), value = norm(d);
      if (left.has(term) || right.has(value)) return false;
      left.add(term); right.add(value); return true;
    });
  };
  if (uniq(pairs).length >= 3) out.push(() => {
    const ps = shuffle(uniq(pairs)).slice(0, R(3, 4));
    return { type: "match", q: "Соотнеси понятие и его объяснение.", pairs: ps };
  });
  if (pairs.length >= 2) out.push(() => {
    const [a, d] = pick(pairs);
    const definitions = new Set(pairs.filter(([term]) => norm(term) === norm(a)).map(([,value]) => norm(value)));
    const ok = x => okLen(x, 80) && !definitions.has(norm(x));
    const own = shuffle(pairs.map(p => p[1]).filter(ok));
    const pool = own.length >= 3 ? own : [...own, ...shuffle(all.flatMap(x => SP.trainerMaterial(x).pairs).map(p => p[1]).filter(ok))];
    if (pool.length < 2) return null;
    return choice(`Выбери верное описание: ${qq(a)} — это…`, d, pool);
  });
  if (pairs.length >= 3) out.push(() => {
    const ps = shuffle(uniq(pairs)).slice(0, 3);
    if (ps.length < 3) return null;
    const items = ps.map(([a, d], i) => i === 2 ? [`${a} — ${ps[0][1]}`, false] : [`${a} — ${d}`, true]);
    return { type: "tf", q: "Верно или неверно?", items: shuffle(items) };
  });
  for (const tb of m.tables) {
    const cols = tb.head.length;
    for (let j = 1; j < cols; j++) {
      const rows = tb.rows.filter(r => okLen(r[0], 45) && okLen(r[j], 60));
      const pairs = rows.map(r => [r[0], r[j]]);
      if (uniq(pairs).length < 3) continue;
      out.push(() => {
        const rs = uniq(shuffle(pairs)).slice(0, R(3, 4));
        return rs.length < 3 ? null : { type: "match", q: `Соотнеси по таблице урока: ${qq(tb.head[0] || "понятие")} → ${qq(tb.head[j] || "значение")}.`, pairs: rs };
      });
    }
  }
  for (const c of m.compares) {
    // Shared traits cannot be assigned uniquely to either column.
    const distinct = (list, other) => [...new Set(list)].filter(x => okLen(x, 55) && !other.some(y => norm(x) === norm(y)));
    const ia = distinct(c.ia, c.ib), ib = distinct(c.ib, c.ia);
    if (ia.length >= 2 && ib.length >= 2 && okLen(c.a, 40) && okLen(c.b, 40)) out.push(() => ({
      type: "sort", q: `Распредели: ${qq(c.a)} или ${qq(c.b)}?`, groups: [c.a, c.b],
      items: shuffle([...shuffle(ia).slice(0, 3).map(x => [x, 0]), ...shuffle(ib).slice(0, 3).map(x => [x, 1])]),
    }));
  }
  for (const s of m.steps) if (s.items.every(x => okLen(x, 50)) && new Set(s.items).size === s.items.length && !s.items.every(x => /^\d+$/.test(x)))
    out.push(() => ({ type: "order", q: "Восстанови правильный порядок" + (s.title ? `: ${qq(s.title)}` : "") + ".", items: s.items }));
  const ev = m.events.filter(e => okLen(e[1], 60));
  if (ev.length >= 4) out.push(() => {
    const seen = new Set();
    const es = shuffle(ev).filter(e => !seen.has(e[0]) && seen.add(e[0])).slice(0, 4).sort((a, b) => a[0] - b[0]);
    if (es.length < 4) return null;
    return { type: "order", q: "Расставь события в хронологическом порядке (от раннего к позднему).", items: es.map(e => e[1]) };
  });
  if (ev.length >= 3) out.push(() => {
    const e = pick(ev);
    return choice(`В каком году: ${e[1]}?`, e[2], shuffle(ev.map(x => x[2])));
  });
  if (uniq(m.words).length >= 4) {
    out.push(() => ({ type: "match", q: "Соотнеси слово и перевод.", pairs: shuffle(uniq(m.words)).slice(0, 4) }));
    out.push(() => {
      const [word, meaning] = pick(m.words);
      const accepted = m.words.filter(([, description]) => norm(description) === norm(meaning))
        .flatMap(([term]) => [term, term.replace(/^(a|an|the) /i, "")]);
      return num(generatedListPrompt('Translate “{w}” into English.', 'Переведи на английский: «{w}».', meaning, true),
        [...new Set([word, ...accepted])]);
    });
  }
  return out;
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
    return seen.length ? seen : ls.slice(0, Math.min(4, ls.length));
  },
  build(s) {
    const all = this.lessons(s), use = this.passed(s);
    const ids = new Set(use.map(l => l.id));
    // генераторы своего предмета + того, откуда урок перенесён ({ ref } → l.keyAs «pe.pulse»), чтобы перенос не отключал задачи
    const gsrc = new Set([s.id, ...use.map(l => (l.keyAs || "").split(".")[0]).filter(Boolean)]);
    const numeric = [...gsrc].flatMap(id => SP.GEN[id] || []).filter(g => g.at.some(a => ids.has(a)));
    const byLesson = use.map(l => [l, SP.trainerFromLesson(l, all)]).filter(([, f]) => f.length);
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
    // Сначала меняем форму упражнений этой темы, затем дополняем вводными темами.
    if (tasks.length < 5) {
      for (const pool of [use, all.slice(0, 4), all]) {
        for (const t of SP.freshTasks(s, pool, 8)) {
          add(t, t.topic);
          if (tasks.length === 5) break;
        }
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
    lead: "Каждый раз — новые 5 заданий по темам, которые ты уже открывал. Числа, вопросы и сочетания собираются заново.",
    blocks: [],
    tasks: [],
  };
  l.blocks = [
    NOTE("Тренажёр сам составляет **5 заданий** по пройденным темам предмета: в расчётных задачах подставляет новые числа и сам вычисляет ответ, в остальных — собирает новые вопросы из материала уроков. Нажми «К заданиям» — получишь новый набор. Решил всё верно — урок станет зелёным.", "Как это работает"),
    W("trainerinfo", { sid: s.id }),
  ];
  try { l.tasks = SP.trainer.build(s); } catch (e) { console.warn("trainer", e); }
  return l;
};

SP.W.trainerinfo = function (o) {
  const s = SP.subjectMap[o.sid];
  const ls = SP.trainer.lessons(s), use = SP.trainer.passed(s);
  const real = ls.filter(l => SP.store.get(l.key)).length;
  const box = SP.wbox("Темы, из которых будут задания");
  box.append(el("p", { class: "whint", text: SP.courseText.english
    ? "If these topics cannot supply five exercises, the set also includes other topics from this course."
    : "Если по этим темам не наберётся пяти заданий, тренажёр добавит вопросы из других тем курса." }));
  box.append(el("p", { class: "whint", text: real ? `Пройдено тем: ${real} из ${ls.length}. Чем больше тем ты откроешь, тем разнообразнее задания.` : "Ты ещё не открывал уроки этого предмета — пока задания будут по первым темам курса." }),
    el("div", { class: "trn-topics" }, use.map(l => el("span", { class: "trn-chip", text: l.title }))));
  return box;
};
