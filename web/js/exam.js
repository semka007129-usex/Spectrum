/* ==========================================================================
   ОГЭ / ЕГЭ: тренировочные варианты в формате ФИПИ.
   Вариант описывается в data/exams/<предмет>.js:
   SP.exam({
     subject: "math511", id: "oge", kind: "ОГЭ" | "ЕГЭ", title, time: минуты,
     intro: "инструкция", parts: [{ title, from, to, note }],
     scale: { grades: [[минБалл, отметка], …] } | { test: [[первичный, тестовый], …], min: порог },
     tasks: [
       { n, q, a: "ответ" | ["вариант", …], check?: "exact"|"set"|"num"|"seq", pts?: 1, partial?: "seq"|"set",
         ctx?: "текст/таблица перед заданием", svg?, img? },
       { n, q, full: true, pts: 3, solution: "образец ответа", criteria: [[балл, "критерий"], …] },  // развёрнутый ответ
     ]
   })
   Краткий ответ проверяется автоматически, развёрнутый — самопроверкой по критериям.
   ========================================================================== */
"use strict";

SP.examCheck = function (t, given, key = SP.app.current()?.params?.key) {
  const max = t.pts || 1;
  const clean = s => norm(t.check === "set" || t.check === "seq" || t.partial === "seq" ? String(s).replace(/[,;]/g, "") : s)
    .replace(/[\s;,]+/g, t.check === "words" ? " " : "").replace(/\.$/, "");
  const g = clean(given ?? "");
  if (!g) return { state: "skip", pts: 0, max };
  const answers = [].concat(t.a);
  if (SP.courseText.english) answers.push(...(window.SPECTRUM_EXAM_ANSWERS[key]?.[t.n] || []));
  let ok = false, near = false;
  for (const a0 of answers) {
    const a = clean(a0);
    if (t.check === "set") {
      const A = [...a].sort().join(""), G = [...g].sort().join("");
      if (A === G) ok = true;
      else if (t.partial === "set" && /^\d+$/.test(g) && new Set(g).size === g.length) {
        const sa = new Set(a), sg = new Set(g);
        const miss = [...sa].filter(c => !sg.has(c)).length, extra = [...sg].filter(c => !sa.has(c)).length;
        if (miss + extra <= 1) near = true;
      }
    } else if (t.partial === "seq") {
      if (a === g) ok = true;
      else if (/^\d+$/.test(g) && a.length === g.length && [...a].filter((c, i) => c !== g[i]).length === 1) near = true;
    } else if (t.check === "num" || (!t.check && /^-?\d+(\.\d+)?$/.test(a))) {
      if (a === g || (/^[+-]?(?:\d+(\.\d+)?|\.\d+)$/.test(g) && Number.isFinite(+g) && +a === +g)) ok = true;
    } else {
      if (a === g) ok = true;
    }
  }
  if (ok) return { state: "ok", pts: max, max };
  if (near && max > 1) return { state: "part", pts: max - 1, max };
  return { state: "bad", pts: 0, max };
};

SP.examTitle = function (lesson) {
  const { exam, subject } = lesson;
  if (!SP.courseText.english) return exam.title;
  const name = SP.i18n.translate(subject.title);
  const kind = SP.courseText.exam(exam.kind);
  if (exam.kind === "ВПР") return `${name} · Grade ${lesson.grade} VPR practice test`;
  const level = /\(базовый уровень\)/.test(exam.title) ? ", basic level" :
    /\(профильный уровень\)/.test(exam.title) ? ", advanced level" :
    /\(сокращённый вариант\)/.test(exam.title) ? ", shortened version" : "";
  const variant = /вариант\s+(\d+)$/i.exec(exam.title)?.[1];
  return `${name} · ${kind}${level}${variant ? " · Practice paper " + variant : ""}`;
};

SP.examGrade = function (ex, score, max) {
  const sc = ex.scale || {};
  const en = SP.courseText.english;
  if (sc.grades) {
    let g = 2; for (const [from, mark] of sc.grades) if (score >= from) g = mark;
    return { text: (en ? "Grade: " : "Отметка: ") + g, big: String(g), good: g === 5,
      note: en ? "Grades follow the recommended FIPI scale and are approximate." : "Перевод в отметку — по рекомендованной шкале ФИПИ (примерно)." };
  }
  if (sc.test) {
    const pts = sc.test;
    let test = 0;
    for (let i = 0; i < pts.length; i++) {
      const [p, v] = pts[i];
      if (score >= p) { const nx = pts[i + 1]; test = nx ? v + (nx[1] - v) * (score - p) / (nx[0] - p) : v; }
    }
    test = Math.round(Math.min(100, test));
    const threshold = en ? (test >= sc.min ? " · Passing threshold met" : ` · Below the passing threshold (${sc.min})`) :
      (test >= sc.min ? " · порог пройден" : ` · ниже порога (${sc.min})`);
    return { text: (en ? `Scaled score: approximately ${test}` : `≈ ${test} тестовых баллов`) + (sc.min ? threshold : ""),
      big: String(test), good: test >= 80, note: en ? "Scaled scores are approximate. Rosobrnadzor publishes the official scale annually." :
        "Перевод первичных баллов в тестовые примерный: точная шкала публикуется Рособрнадзором каждый год." };
  }
  const pct = Math.round(score / max * 100);
  return { text: pct + "%", big: pct + "%", good: pct >= 85, note: "" };
};

const fmtTime = s => { s = Math.max(0, Math.round(s)); const h = s / 3600 | 0, m = (s % 3600) / 60 | 0, c = s % 60; return (h ? h + ":" : "") + String(m).padStart(2, "0") + ":" + String(c).padStart(2, "0"); };

// Reviewed translations may cover an entire exam text or individual lines in a worked solution.
const examMarkdown = text => {
  if (!SP.courseText.english || !text) return SP.md(text);
  const reviewed = window.SPECTRUM_EXAMS_EN;
  const render = line => Object.hasOwn(reviewed, line)
    ? `<span translate="no">${SP.md(reviewed[line], false)}</span>` : SP.md(line);
  if (Object.hasOwn(reviewed, text)) return render(text);
  const lines = text.split("\n");
  return lines.some(line => Object.hasOwn(reviewed, line)) ? lines.map(render).join("\n") : SP.md(text);
};

/* ---------- Страница экзамена ---------- */
SP.pages.exam = function (params) {
  const l = SP.findLesson(params.key);
  const ex = l.exam, s = l.subject;
  const title = SP.examTitle(l);
  const en = SP.courseText.english;
  if (!SP.store.get(l.key)) SP.store.set(l.key, { visited: true });
  const maxPts = ex.tasks.reduce((a, t) => a + (t.pts || 1), 0);
  const inputs = {};
  const timer = el("div", { class: "ex-timer", title: "Время экзамена" }, SP.icon("clock") || "", el("span", { text: fmtTime(ex.time * 60) }));
  const start = Date.now();
  const tick = setInterval(() => {
    if (!document.body.contains(timer)) { clearInterval(tick); return; }
    const left = ex.time * 60 - (Date.now() - start) / 1000;
    timer.lastChild.textContent = left > 0 ? fmtTime(left) : "время вышло";
    timer.classList.toggle("late", left < 600);
  }, 1000);

  const list = el("div", { class: "ex-list" });
  const shown = new Set();
  for (const part of ex.parts || [{ from: 1, to: 1e9 }]) {
    if (part.title) list.append(el("div", { class: "ex-part" }, el("h2", { text: part.title }), part.note ? el("p", { html: examMarkdown(part.note) }) : null));
    for (const t of ex.tasks.filter(t => t.n >= part.from && t.n <= part.to)) {
      if (t.ctx && !shown.has(t.ctx)) { shown.add(t.ctx); list.append(el("div", { class: "ex-ctx", html: examMarkdown(t.ctx).replace(/\n/g, "<br>") })); }
      const card = el("div", { class: "ex-task" + (t.full ? " full" : "") });
      let field;
      if (t.full) {
        field = el("textarea", { class: "ex-area", rows: t.rows || 6, placeholder: "Запиши развёрнутый ответ (решение). После завершения ты сравнишь его с образцом и критериями.", spellcheck: "false" });
      } else {
        field = el("input", { class: "ex-inp", spellcheck: "false", autocomplete: "off", maxlength: 128, placeholder: "" });
        field.addEventListener("keydown", e => { if (e.key === "Enter") { const all = $$(".ex-inp", list); const i = all.indexOf(field); if (all[i + 1]) all[i + 1].focus(); } });
      }
      inputs[t.n] = field;
      card.append(
        el("div", { class: "ex-num", text: t.n }),
        el("div", { class: "ex-body" },
          el("div", { class: "ex-q", html: examMarkdown(t.q).replace(/\n/g, "<br>") }),
          t.svg ? el("div", { class: "task-fig", html: t.svg }) : null,
          t.img ? el("div", { class: "figure" }, el("img", { src: t.img, alt: "" })) : null,
          t.say ? el("button", { class: "btn small ghost", onclick: () => SP.say(t.say, t.lang || "en-GB") }, SP.icon("sound"), "Прослушать запись") : null,
          el("div", { class: "ex-ans" }, el("span", { class: "ex-al", text: t.full ? "Развёрнутый ответ:" : "Ответ:" }), field),
          el("div", { class: "ex-pts", text: (t.pts || 1) + " " + plural(t.pts || 1, "балл", "балла", "баллов") })));
      list.append(card);
    }
  }

  const finish = () => {
    const short = ex.tasks.filter(t => !t.full), full = ex.tasks.filter(t => t.full);
    const res = {};
    for (const t of short) res[t.n] = Object.assign({ given: inputs[t.n].value }, SP.examCheck(t, inputs[t.n].value, l.key));
    const empty = short.filter(t => res[t.n].state === "skip").length;
    const go = () => {
      clearInterval(tick);
      if (full.length) SP.app.go("examCheck", { key: l.key, res, texts: Object.fromEntries(full.map(t => [t.n, inputs[t.n].value])), spent: (Date.now() - start) / 1000 }, true);
      else SP.examResult(l, res, (Date.now() - start) / 1000);
    };
    if (empty) {
      const close = SP.modal("Не все ответы записаны", el("div", null,
        el("p", { text: en ? `You left ${SP.courseText.count(empty, "short-answer question")} blank. Blank answers earn zero points.` :
          `Без ответа ${empty} ${plural(empty, "задание", "задания", "заданий")} с кратким ответом. На экзамене пустой ответ — 0 баллов.` }),
        el("div", { style: { display: "flex", gap: "10px", justifyContent: "flex-end", marginTop: "16px" } },
          el("button", { class: "btn small ghost", text: "Вернуться", onclick: () => close() }),
          el("button", { class: "btn small primary", text: "Завершить экзамен", onclick: () => { close(); go(); } }))), { width: 520 });
    } else go();
  };

  return el("div", { class: "page" },
    SP.topbar(SP.courseText.crumbs([s.title, "Практика"], title), null, timer),
    el("div", { class: "exam" },
      el("div", { class: "ex-head" },
        el("div", { class: "ex-badge " + (ex.kind === "ОГЭ" ? "oge" : "ege"), text: SP.courseText.exam(ex.kind) }),
        el("div", null,
          el("div", { class: "kicker", style: { color: s.color }, text: "Тренировочный вариант · формат ФИПИ" }),
          el("h1", { text: title }),
          el("div", { class: "ex-meta" },
            el("span", { text: ex.tasks.length + " " + plural(ex.tasks.length, "задание", "задания", "заданий") }),
            el("span", { text: SP.courseText.english ? `Time limit: ${ex.time} min` : ("время: " + Math.floor(ex.time / 60) + " ч " + (ex.time % 60 ? ex.time % 60 + " мин" : "")) }),
            el("span", { text: en ? `Maximum: ${SP.courseText.count(maxPts, "raw point")}` :
              "максимум " + maxPts + " " + plural(maxPts, "первичный балл", "первичных балла", "первичных баллов") })))),
      el("div", { class: "card ex-intro" }, el("h2", { text: "Инструкция по выполнению работы" }),
        el("div", { html: examMarkdown(ex.intro || "").split(/\n\n+/).map(p => "<p>" + p + "</p>").join("") }),
        el("p", { class: "whint", html: en ?
          "Enter short answers <b>without spaces, separators, or units</b>, as on Answer Sheet 1. Use a decimal comma for decimal numbers. Write extended responses in the answer fields. After you finish, you can score them using the FIPI criteria." :
          "Ответы с кратким ответом записывай <b>без пробелов, запятых и единиц измерения</b>, как в бланке ответов № 1 (десятичная дробь — через запятую). Задания с развёрнутым ответом пиши в поле ответа — после завершения ты проверишь их сам(а) по критериям ФИПИ." })),
      list,
      el("div", { class: "tasks-foot" }, el("button", { class: "btn primary big", onclick: finish }, "ЗАВЕРШИТЬ ЭКЗАМЕН"))));
};

/* ---------- Самопроверка развёрнутых ответов ---------- */
SP.pages.examCheck = function (params) {
  const l = SP.findLesson(params.key), ex = l.exam;
  const full = ex.tasks.filter(t => t.full);
  const res = Object.assign({}, params.res);
  const list = el("div");
  for (const t of full) {
    const pts = t.pts || 1;
    let sel = null;
    const btns = el("div", { class: "ex-score" }, Array.from({ length: pts + 1 }, (_, v) => {
      const b = el("button", { class: "btn small", text: v + " " + plural(v, "балл", "балла", "баллов"), onclick: () => { sel = v; $$("button", btns).forEach(x => x.classList.remove("primary")); b.classList.add("primary"); card.classList.add("answered"); } });
      return b;
    }));
    const card = el("div", { class: "task" },
      el("div", { class: "task-head" }, el("div", { class: "task-num", text: t.n }), el("div", null, el("div", { class: "task-kind", text: "Задание с развёрнутым ответом" }), el("div", { class: "task-q", html: examMarkdown(t.q).replace(/\n/g, "<br>") }))),
      el("div", { class: "ex-yours" }, el("b", { text: "Твой ответ: " }), params.texts[t.n] ? el("span", { class: "pre", text: params.texts[t.n], translate: "no" }) : el("i", { text: "ответ не записан" })),
      el("div", { class: "ex-sol" }, el("b", { text: "Образец ответа / решения" }), el("div", { html: examMarkdown(t.solution || "").replace(/\n/g, "<br>") })),
      t.criteria ? el("div", { class: "table-wrap" }, el("table", { class: "t" }, el("thead", null, el("tr", null, el("th", { text: "Критерии оценивания" }), el("th", { text: "Баллы" }))),
        el("tbody", null, t.criteria.map(([p, c]) => el("tr", null, el("td", { html: examMarkdown(c) }), el("td", { text: p })))))) : null,
      el("div", { class: "whint", text: "Сравни свой ответ с образцом и честно выбери балл по критериям:" }), btns);
    card._get = () => sel;
    card._t = t;
    list.append(card);
  }
  const done = () => {
    for (const c of list.children) { const t = c._t, v = c._get(); res[t.n] = { state: v == null ? "skip" : v === (t.pts || 1) ? "ok" : v > 0 ? "part" : "bad", pts: v || 0, max: t.pts || 1, given: params.texts[t.n] || "" }; }
    SP.examResult(l, res, params.spent);
  };
  return el("div", { class: "page" },
    SP.topbar(SP.courseText.crumbs([l.subject.title, SP.examTitle(l)], "Проверка")),
    el("div", { class: "tasks" },
      el("div", { class: "lesson-head" }, el("div", { class: "kicker", text: "Часть с развёрнутым ответом" }), el("h1", { text: "Самопроверка по критериям" }),
        el("p", { class: "lead", text: "Краткие ответы уже проверены автоматически. Задания с развёрнутым ответом на экзамене проверяют эксперты — здесь эксперт ты сам(а): сравни решение с образцом и выставь баллы." })),
      list,
      el("div", { class: "tasks-foot" }, el("button", { class: "btn primary big", onclick: done }, "РЕЗУЛЬТАТ"))));
};

SP.examResult = function (l, res, spent) {
  const ex = l.exam;
  const score = Object.values(res).reduce((a, r) => a + r.pts, 0);
  const max = ex.tasks.reduce((a, t) => a + (t.pts || 1), 0);
  const gr = SP.examGrade(ex, score, max);
  SP.store.set(l.key, { visited: true, status: gr.good ? "done" : "fail", score, max, date: Date.now() });
  SP.app.go("examResult", { key: l.key, res, score, max, spent }, true);
};

SP.pages.examResult = function (params) {
  const l = SP.findLesson(params.key), ex = l.exam;
  const { res, score, max } = params;
  const gr = SP.examGrade(ex, score, max);
  const en = SP.courseText.english;
  const time = params.spent ? ` · ${en ? "Time" : "время"}: ${fmtTime(params.spent)}` : "";
  const borderNote = ex.scale?.grades ? "A grade of 5 earns a green border." :
    ex.scale?.test ? "A scaled score of 80 or above earns a green border." : "A score of 85% or above earns a green border.";
  const borderRu = ex.scale?.grades ? "Зелёная рамка ставится за отметку «5»." :
    ex.scale?.test ? "Зелёная рамка ставится за 80 и более тестовых баллов." : "Зелёная рамка ставится за результат от 85 %.";
  const note = [gr.note, en ? borderNote : borderRu].filter(Boolean).join(" ");
  const restart = () => { SP.store.reset(l.key); SP.app.stack = SP.app.stack.filter(x => !/^exam/.test(x.page)); SP.app.go("exam", { key: l.key }); };
  const row = t => {
    const r = res[t.n] || { state: "skip", pts: 0, max: t.pts || 1 };
    return el("tr", { class: "r-" + r.state },
      el("td", { text: t.n }),
      el("td", { text: t.full ? "развёрнутый" : (r.given || "—"), translate: !t.full && r.given ? "no" : "yes" }),
      el("td", { text: t.full ? "по критериям" : { ok: "✓ верно", part: "± частично", bad: "✕ неверно", skip: "— нет ответа" }[r.state] || "" }),   // 1.5: правильный ответ не показываем
      el("td", { text: r.pts + " / " + r.max }));
  };
  return el("div", { class: "page" },
    SP.topbar(SP.courseText.crumbs([l.subject.title, SP.examTitle(l)], "Результат"), () => SP.app.backTo("subject")),
    el("div", { class: "result" },
      el("div", { class: "score-card" },
        el("div", { class: "ex-big " + (gr.good ? "good" : "") }, el("b", { text: gr.big }), el("small", { text: ex.scale && ex.scale.grades ? "отметка" : ex.scale && ex.scale.test ? "тестовый балл" : "" })),
        el("div", null, el("h1", { text: en ? `${score} out of ${SP.courseText.count(max, "raw point")}` : `${score} из ${max} первичных баллов` }), el("p", { text: gr.text + time }),
          el("p", { style: { color: "var(--muted)", fontSize: "14px" }, text: note }))),
      el("div", { class: "table-wrap" }, el("table", { class: "t ex-table" },
        el("thead", null, el("tr", null, ["№", "Твой ответ", "Итог", "Баллы"].map(h => el("th", { text: h })))),
        el("tbody", null, ex.tasks.map(row)))),
      el("div", { class: "res-btns" },
        el("button", { class: "btn big", onclick: () => SP.app.backTo("subject") }, "МЕНЮ УРОКОВ"),
        el("button", { class: "btn primary big", onclick: restart }, "ПРОЙТИ ЗАНОВО"))));
};
