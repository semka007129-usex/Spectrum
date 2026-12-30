/* ==========================================================================
   ОГЭ / ЕГЭ: тренировочные варианты Spectrum и сравнение с форматом ФИПИ.
   Вариант описывается в data/exams/<предмет>.js:
   SP.exam({
     subject: "math511", id: "oge", kind: "ОГЭ" | "ЕГЭ", title, time: минуты,
     intro: "инструкция", parts: [{ title, from, to, note }],
     scale: { grades: [[минБалл, отметка], …] } | { test: [[первичный, тестовый], …], min: порог },
     tasks: [
       { n, q, a: "ответ" | ["вариант", …], check?: "exact"|"set"|"num"|"seq"|"clock"|"url"|"letter"|"joined"|"pair", pts?: 1, partial?: "seq"|"set",
         ctx?: "текст/таблица перед заданием", svg?, img? },
       { n, q, full: true, pts: 3, solution: "образец ответа", criteria: [[балл, "критерий"], …] },  // развёрнутый ответ
     ]
   })
   Краткий ответ проверяется автоматически, развёрнутый — самопроверкой по критериям.
   ========================================================================== */
"use strict";

// Compare decimals as strings so rounding a floating-point number cannot turn a
// longer, incorrect answer into the expected value. Spaces may group thousands.
function examNumber(raw) {
  const s = String(raw).trim().replace(/[−–]/g, "-").replace(",", ".");
  if (!/^[+-]?(?:(?:\d+|\d{1,3}(?:[ \u00a0\u202f]\d{3})+)(?:\.\d+)?|\.\d+)$/.test(s)) return null;
  let [whole, fraction = ""] = s.replace(/^[+-]|[ \u00a0\u202f]/g, "").split(".");
  whole = whole.replace(/^0+/, "") || "0";
  fraction = fraction.replace(/0+$/, "");
  const sign = s.startsWith("-") && (whole !== "0" || fraction) ? "-" : "";
  return sign + whole + (fraction ? "." + fraction : "");
}

SP.examCheck = function (t, given, key = SP.app.current()?.params?.key) {
  const max = t.pts || 1, raw = String(given ?? "").trim();
  if (!raw) return { state: "skip", pts: 0, max };
  // A pair consists of two integer answers, not one unbroken sequence of digits.
  if (t.check === "pair") {
    const cells = raw.split(";").map(x => x.trim());
    if (cells.length !== 2) return { state: "bad", pts: 0, max };
    if (!cells.some(Boolean)) return { state: "skip", pts: 0, max };
    const [a, b] = String(t.a).split(";");
    const [left, right] = cells.map(x => /^\d+$/.test(x) ? x.replace(/^0+(?=\d)/, "") : null);
    if (left === a && right === b) return { state: "ok", pts: max, max };
    const partial = left === a || right === b || (left === b && right === a);
    return { state: partial ? "part" : "bad", pts: partial ? 1 : 0, max };
  }
  const answers = [].concat(t.a);
  if (SP.courseText.english) answers.push(...(window.SPECTRUM_EXAM_ANSWERS[key]?.[t.n] || []));
  const digits = t.check === "set" || t.check === "seq" || t.partial === "seq";
  const clean = value => {
    const s = String(value).trim();
    if (digits) return /^\d(?:(?:\s*[,;])?\s*\d)*$/.test(s) ? s.replace(/\D/g, "") : null;
    if (t.check === "clock" || t.check === "exact") return s;
    if (t.check === "letter") return s.toLowerCase();
    if (t.check === "url") return s.replace(/^(https?:\/\/[^/]+)/i, m => m.toLowerCase());
    const words = s.toLowerCase().replace(/ё/g, "е").replace(/\u0301/g, "")
      .replace(/[’‘]/g, "'").replace(/[‐‑–−]/g, "-").replace(/\s+/g, " ")
      .replace(/^«([^«»]+)»[.]?$/, "$1").replace(/^"([^"]+)"[.]?$/, "$1")
      .replace(/\.$/, "");
    return t.check === "joined" ? words.replace(/[\s;,]+/g, "") : words;
  };
  const g = clean(raw);
  let partial = 0;
  for (const expected of answers) {
    if (!digits && (t.check === "num" || (!t.check && examNumber(expected) !== null))) {
      const n = examNumber(raw);
      if (n !== null && n === examNumber(expected)) return { state: "ok", pts: max, max };
      continue;
    }
    const a = clean(expected);
    if (!a || !g) continue;
    if (a === g) return { state: "ok", pts: max, max };
    if (t.check === "set") {
      if (new Set(g).size !== g.length) continue;
      const sa = new Set(a), sg = new Set(g);
      const miss = [...sa].filter(c => !sg.has(c)).length, extra = [...sg].filter(c => !sa.has(c)).length;
      if (!miss && !extra) return { state: "ok", pts: max, max };
      if (t.partial === "set") {
        const differences = t.policy?.replacement ? Math.max(miss, extra) : miss + extra;
        if (differences === 1) partial = Math.max(partial, max - 1);
      }
    } else if (t.partial === "seq") {
      const wrong = [...a].filter((c,i) => c !== g[i]).length;
      if (t.policy?.positionScores) {
        if (g.length === a.length) partial = Math.max(partial, t.policy.positionScores[wrong] || 0);
      } else if (t.policy?.deductEach) {
        // English matching tasks deduct one point per wrong or missing position.
        if (g.length <= a.length) partial = Math.max(partial, max - wrong);
      } else if (t.policy?.twoPositions && g.length >= a.length) {
        // In the OGE ordering task up to two misplaced digits cost one point.
        // Any additional trailing digits cost a further point.
        const pts = max - (wrong > 2 ? 2 : wrong > 0 ? 1 : 0) - (g.length > a.length ? 1 : 0);
        partial = Math.max(partial, pts);
      } else if (g.length === a.length && (wrong === 1 || t.policy?.perPosition)) {
        partial = Math.max(partial, max - wrong);
      }
    }
  }
  if (partial > 0) return { state: "part", pts: partial, max };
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

// In the Russian OGE, language accuracy is assessed once across both written
// responses. The four literacy scores affect the grade, factual accuracy does not.
function examMaximum(ex) {
  return ex.tasks.reduce((n, t) => n + (t.optional ? 0 : t.pts || 1), ex.policy?.sharedWriting ? 13 : 0);
}

function examWritingMark(cards, en) {
  const title = en ? "Questions 1 and 13 · Language and accuracy" : "Задания 1 и 13 · Грамотность и точность";
  const labels = en
    ? ["Spelling", "Punctuation", "Grammar", "Word usage", "Factual accuracy"]
    : ["Орфография", "Пунктуация", "Грамматика", "Речевые нормы", "Фактическая точность"];
  const max = [3, 3, 3, 3, 1];
  const selectors = labels.map((name, i) => el("select", {
    "aria-label": name, onchange: update,
    style: { font: "inherit", background: "var(--card)", color: "inherit", borderRadius: "6px", padding: "3px 6px" }
  }, el("option", { value: "", text: "—" }), Array.from({length: max[i] + 1}, (_, v) => el("option", {value: v, text: v}))));
  const message = el("p", { class: "whint", "aria-live": "polite" });
  const result = el("b", { "aria-live": "polite" });
  const table = el("div", { class: "table-wrap" }, el("table", { class: "t" },
    el("thead", null, el("tr", null, el("th", { text: en ? "Criterion" : "Критерий" }), el("th", {text: en ? "Points" : "Баллы"}))),
    el("tbody", null, labels.map((name, i) => {
      const code = i === 4 ? (en ? "F1" : "ФК1") : (en ? "L" : "ГК") + (i + 1);
      return el("tr", null, el("td", { text: code + ". " + name }), el("td", null, selectors[i], " / " + max[i]));
    }))));
  const panel = el("div", { class: "task ex-shared", translate: "no" },
    el("h3", { text: title }),
    el("p", {text: en
      ? "Count errors across the eligible responses together. For each of L1–L4 give 3 for no errors, 2 for one or two, 1 for three or four, and 0 for five or more. Give F1 one point only if there are no factual errors."
      : "Подсчитай ошибки в зачтённых работах вместе. По каждому из ГК1–ГК4 поставь 3 за отсутствие ошибок, 2 за одну или две, 1 за три или четыре и 0 за пять и более. По ФК1 поставь 1, только если нет фактических ошибок."}),
    message, table, el("div", { class: "ex-score" }, result));
  function update() {
    const parts = cards.map(c => c._eligibleWords());
    const words = parts.reduce((s,n) => s + n, 0);
    const locked = words < 140;
    const sum = parts.join(" + ") + " = " + words;
    message.textContent = (en ? "Words counted (summary + essay): " : "Зачтено слов (изложение и сочинение) — ") + sum +
      (locked ? (en ? ". Below 140 words, all five criteria score zero." : ". Меньше 140 слов, все пять критериев дают 0.")
        : (en ? ". Only assess the responses counted here." : ". Оцени только те работы, которые вошли в подсчёт."));
    for (const s of selectors) {
      if (locked && !s.disabled) {
        s.dataset.previous = s.value;
        s.disabled = true;
        s.value = "0";
      } else if (!locked && s.disabled) {
        s.disabled = false;
        s.value = s.dataset.previous || "";
        delete s.dataset.previous;
      }
    }
    const marks = selectors.map(s => Number(s.value));
    const literacy = marks.slice(0, 4).reduce((a,b) => a + b, 0);
    const complete = selectors.every(s => s.value !== "");
    const pts = literacy + marks[4];
    result.textContent = (complete ? pts : "—") + " / 13";
    panel.classList.toggle("answered", complete);
    return complete ? {pts, literacy, facts: marks[4], max: 13} : null;
  }
  for (const c of cards) {
    c.addEventListener("input", update);
    c.addEventListener("change", update);
  }
  update();
  return {panel, update};
}

SP.examGrade = function (ex, score, max, responses) {
  const sc = ex.scale || {};
  const en = SP.courseText.english;
  if (sc.grades) {
    let g = 2;
    for (const [from, mark] of sc.grades) if (score >= from) g = mark;
    let note = en ? "This is an estimated grade for this Spectrum paper." : "Это ориентировочная отметка за вариант Spectrum.";
    if (ex.subject === "math511" && ex.kind === "ОГЭ" && responses) {
      // The 2026 recommendations count these eight geometry questions separately.
      const geo = [15,16,17,18,19,23,24,25].reduce((n,i)=>n+(responses[i]?.pts || 0), 0);
      if (geo < 2) g = 2;
      note += en ? " Geometry score " + geo + ". A grade of 3 or higher requires at least 2 geometry points."
        : " Баллы за геометрию — " + geo + ". Для отметки «3» и выше нужно получить за геометрию хотя бы 2 балла.";
    }
    if (ex.policy?.sharedWriting && responses) {
      const language = responses.writing?.literacy || 0;
      if (g === 5 && language < 9) g = 4;
      if (g === 4 && language < 6) g = 3;
      note += en ? " Literacy (L1–L4): " + language + " / 12. Grades 4 and 5 require at least 6 and 9 literacy points respectively."
        : " Грамотность (ГК1–ГК4) — " + language + " из 12. Для четвёрки нужно не менее 6 баллов за грамотность, для пятёрки — не менее 9.";
    }
    return { text: (en ? "Grade: " : "Отметка: ") + g, big: String(g), good: g === 5, note };
  }
  if (sc.test) {
    const pts = sc.test;
    let test = 0;
    for (let i = 0; i < pts.length; i++) {
      const [p, v] = pts[i];
      if (score >= p) { const nx = pts[i + 1]; test = nx ? v + (nx[1] - v) * (score - p) / (nx[0] - p) : v; }
    }
    test = Math.round(Math.min(100, test));
    const threshold = en ? (test >= sc.min ? " · Practice target reached" : ` · Below the practice target (${sc.min})`) :
      (test >= sc.min ? " · цель тренировки достигнута" : ` · ниже цели тренировки (${sc.min})`);
    return { text: (en ? `Scaled score: approximately ${test}` : `≈ ${test} тестовых баллов`) + (sc.min ? threshold : ""),
      big: String(test), good: test >= 80, note: en ? "Spectrum uses its own approximate scale and target. This score cannot predict your official exam result." :
        "У Spectrum своя примерная шкала и цель тренировки. По ним нельзя предсказать официальный результат." };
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

// An essay may have several prompts, but only one response and one mark.
// Store the chosen index with the in-memory attempt. The catalogue stays immutable.
function examPrompts(t, choices, en) {
  const topics = t.policy?.topics;
  if (!topics) return null;
  choices[t.n] = 0;
  const name = "exam-prompt-" + t.n;
  const data = topics.some(topic => topic.table) ? el("div", { class: "ex-topic-data" }) : null;
  const choose = i => {
    choices[t.n] = i;
    if (data) data.replaceChildren(examTable(topics[i], en));
  };
  choose(0);
  return el("fieldset", { class: "ex-prompts", translate: "no" },
    el("legend", { text: en ? "Choose one prompt" : "Выбери одно задание" }),
    topics.map((topic, i) => {
      const radio = el("input", { type: "radio", name, value: i, onchange: () => { if (radio.checked) choose(i); } });
      radio.checked = i === 0;
      return el("label", null, radio, el("strong", { text: t.n + "." + (i + 1) }),
        el("span", { text: topic.q[en ? 1 : 0] }));
    }), data);
}

function examWordCount(text, russian) {
  return russian
    ? text.replace(/(?:[А-ЯЁA-Z]\.\s*){1,2}(?=[А-ЯЁA-Z][а-яёa-z])/gu, "")
        .split(/\s+/).filter(word => /\p{L}/u.test(word)).length
    : SP.englishExam.words(text).length;
}

// Dependencies are evaluated in criterion order. A dash means not assessed yet.
// Retain a previous score privately while a dependent criterion is unavailable.
function examCriterionRules(fields, policy, count, en, excluded) {
  const reasons = new Set();
  const locked = new Set();
  const values = fields.map(s => {
    const v = s.disabled ? s.dataset.previous : s.value;
    return v === "" || v == null ? null : Number(v);
  });
  const lock = i => { locked.add(i); values[i] = 0; };
  if (excluded) {
    values.forEach((v, i) => lock(i));
    reasons.add(en ? "This response is excluded from marking." : "Этот ответ не учитывается при оценке.");
  } else if (policy?.minWords && count < policy.minWords) {
    values.forEach((v, i) => lock(i));
    reasons.add(en ? "Below the word minimum. This response scores zero." : "Объём меньше минимума. За этот ответ ставится 0 баллов.");
  } else {
    for (const rule of policy?.gates || []) {
      const scores = rule.need.map(i => values[i - 1]);
      if (scores.includes(null) || scores.reduce((s, v) => s + v, 0) >= rule.min) continue;
      const targets = rule.for.filter(i => !locked.has(i - 1));
      if (!targets.length) continue;
      targets.forEach(i => lock(i - 1));
      const keys = list => list.map(n => (en ? "C" : "К") + n).join(", ");
      reasons.add(en
        ? keys(targets) + " score zero when the total for " + keys(rule.need) + " is below " + rule.min + "."
        : keys(targets) + " получают 0, если сумма по " + keys(rule.need) + " меньше " + rule.min + ".");
    }
  }
  fields.forEach((field, i) => {
    if (locked.has(i)) {
      if (!field.disabled) field.dataset.previous = field.value;
      field.disabled = true;
      field.value = "0";
    } else if (field.disabled) {
      field.disabled = false;
      field.value = field.dataset.previous || "";
      delete field.dataset.previous;
    }
  });
  return [...reasons].join(" ");
}

// The Russian essay rubric excludes standalone numbers and combines a
// writer's initials with their surname. The final count is a self-check.
function examWordCounter(field, q, en, russianEssay) {
  const limits = /(\d+)(?:[–-](\d+))? (?:слов|words)(?=[\s*.,)]|$)/u.exec(q);
  if (!limits) return null;
  const min = +limits[1], max = limits[2] && +limits[2];
  const count = el("span", { class: "whint ex-words", translate: "no" });
  const update = () => {
    const n = examWordCount(field.value, russianEssay);
    const target = max ? min + "–" + max : (en ? "at least " : "от ") + min;
    count.textContent = (en ? "Approximate word count " : "Примерное число слов ") + n + " · " + target;
    count.style.color = n < min || (max && n > max) ? "var(--muted)" : "var(--ok)";
  };
  field.addEventListener("input", update);
  update();
  return count;
}

// FIPI specifications and FIOCO descriptions for 2026 and 2027.
// [questions to complete, short answers, maximum raw score, minutes].
// A single row means that these figures are the same in both years.
const examFormats = {
  "math14.vpr4": [[11,null,18,45]],
  "okrmir.vpr4": [[10,null,32,45],[10,null,28,45]],
  "russian14.vpr4": [[12,null,24,45],[15,null,38,"2 × 45"]],
  "biology.oge": [[26,21,47,150]],
  "biology.ege": [[28,21,57,235]],
  "chemistry.oge": [[23,19,38,180]],
  "chemistry.ege": [[34,28,56,210]],
  "english.oge": [[38,34,68,"120 + 15"]],
  "english.ege": [[42,36,82,"190 + 17"]],
  "geography.oge": [[30,27,31,150]],
  "geography.ege": [[29,21,38,180]],
  "history.oge": [[24,17,37,180],[23,17,35,180]],
  "history.ege": [[21,12,42,210],[22,12,43,210]],
  "informatics.oge": [[16,12,21,150]],
  "informatics.ege": [[27,27,29,235]],
  "literature.oge": [[5,0,40,235]],
  "literature.ege": [[11,6,48,235]],
  "math511.oge": [[25,19,31,235]],
  "math511.ege-base": [[21,21,21,180]],
  "math511.ege-prof": [[19,12,32,235]],
  "physics.oge": [[22,16,39,180]],
  "physics.ege": [[26,20,45,235]],
  "russian.oge": [[13,11,37,235],[13,11,38,235]],
  "russian.ege": [[27,26,50,210]],
  "social.oge": [[24,16,37,180],[20,12,32,180]],
  "social.ege": [[25,16,58,210]]
};

function examFormatPanel(ex, en) {
  const key = ex.subject + "." + ex.id.replace(/-2$/, "");
  const spec = examFormats[key];
  if (!spec) return null;
  const [first, next = first] = spec;
  const vpr = ex.kind === "ВПР";
  const core = ex.tasks.filter(t => !t.optional);
  const practice = [core.length, core.filter(t => !t.full).length, examMaximum(ex), ex.policy?.minutes?.join(" + ") || ex.time];
  const tr = (ru, english) => en ? english : ru;
  const source = vpr ? tr("ФИОКО","FIOCO") : tr("ФИПИ","FIPI");
  const headings = [tr("Показатель","Measure"), "Spectrum", source+" 2026", source+" 2027"];
  const metrics = [
    [tr("Заданий к выполнению","Questions to complete"), a => a[0]],
    ...(vpr ? [] : [
      [tr("С кратким ответом","Short answers"), a => a[1]],
      [tr("С развёрнутым ответом","Extended responses"), a => a[0]-a[1]]
    ]),
    [tr("Максимум первичных баллов","Maximum raw score"), a => a[2]],
    [tr(vpr ? "Максимальное время, мин" : "Время, мин", vpr ? "Time limit (min)" : "Time (min)"), a => a[3]]
  ];
  const tips = [];
  if (ex.tasks.some(t => t.optional)) tips.push(tr(
    "Здесь показана основная работа. Дополнительные задания можно пропустить, их баллы учитываются отдельно.",
    "This table covers the main paper. Extra questions are optional and are scored separately."));
  if (ex.policy?.minutes) tips.push(tr(
    "Минуты указаны отдельно для письменной и устной частей. Общий таймер показывает их сумму. В устных заданиях можно отдельно отсчитать время на подготовку и ответ.",
    "The times are for writing and speaking respectively. The main clock shows their combined time. Each speaking task also has a practice timer."));
  if (key === "biology.ege") tips.push(tr(
    "Здесь приняты веса заданий 2027 года. За задание 21 можно получить 1 балл, за задание 26 — 4. В 2026 году они давали 2 и 3 балла соответственно.",
    "This practice paper uses the 2027 question weights. Question 21 is worth 1 point and question 26 is worth 4. In 2026 they were worth 2 and 3 points respectively."));
  if (key === "literature.oge") tips.push(tr(
    "Выбери по одному вопросу в заданиях 1, 2 и 3. Задание 4 общее. В задании 5 выбери одну тему из пяти. Вариант можно поменять, текст в поле сохранится до отправки.",
    "Choose one prompt each for questions 1, 2 and 3. Everyone answers question 4. Choose one of five essay topics for question 5. Switching prompts keeps your text until you submit."));
  if (key === "literature.ege") tips.push(tr(
    "Здесь две пары вопросов на выбор и пять тем сочинения. По каждому из заданий 4, 9 и 11 засчитывается один ответ. Перед отправкой проверь отмеченную тему.",
    "There are two pairs of prompts and five essay topics. Write one response each for questions 4, 9 and 11. Check your selected prompts before submitting."));
  if (key === "russian14.vpr4") tips.push(tr(
    "В 2027 году ВПР включает диктант. Две части пишут в разные дни, на каждую отводится до 45 минут.",
    "In 2027 the VPR includes a dictation. The two parts take place on different days, with up to 45 minutes for each."));
  if (key === "russian.oge") tips.push(tr(
    "В 2027 году примеры из текста в сочинении нужно пояснять. Максимум за сочинение увеличен с 7 до 8 баллов.",
    "In 2027 you must explain the examples from the passage in your essay. The essay maximum rises from 7 to 8 points."));
  if (key === "social.oge") tips.push(tr(
    "Здесь сохранена структура ОГЭ 2026 года. В 2027 году в работе 20 заданий. За анализ фотографии дают до 2 баллов. Добавлено задание 17 на анализ социальной информации, к тексту осталось три задания.",
    "This practice paper follows the 2026 OGE structure. The 2027 paper has 20 questions. Photo analysis is worth up to 2 points. The new question 17 asks you to analyse social information. Three questions are based on the passage."));
  if (key === "history.oge") tips.push(tr(
    "Здесь сохранена нумерация 2026 года. В 2027 году убрали задание 21 на объяснение причин и следствий. Задания 22–24 стали заданиями 21–23.",
    "This practice paper uses the 2026 numbering. The 2027 paper drops question 21 on cause and effect and renumbers questions 22–24 as 21–23."));
  if (key === "history.ege") tips.push(tr(
    "Тренировка следует нумерации 2026 года. В 2027 году добавлено задание 15 по источнику из всеобщей истории. В последнем задании 22 нужны два аргумента по истории России, максимум 2 балла. Сочинение доступно для отдельной практики на экране результата.",
    "The practice paper follows the 2026 numbering. The 2027 EGE adds a world history source in question 15. The final question, 22, asks for two arguments about Russian history and is worth 2 points. You can practise essay writing separately on the results page."));
  if (key === "informatics.ege") tips.push(tr(
    "В задании 27 ЕГЭ 2027 года ответ состоит из одной строки с двумя числами. В тренировке следуй инструкции к самой задаче.",
    "In question 27 of the 2027 EGE, enter one line containing two numbers. For this practice paper, follow the instructions in the question."));
  if (key === "chemistry.oge") tips.push(tr(
    "В Spectrum нет лабораторного эксперимента. Практические задания здесь разбирают на бумаге.",
    "Spectrum has no laboratory experiment. Work through the practical questions on paper."));
  return el("details", { class:"ex-format", translate:"no" },
    el("summary", { text:tr("Сравнить тренировку с официальными вариантами","Compare this paper with the official formats") }),
    el("div", { class:"table-wrap" }, el("table", { class:"t" },
      el("thead", null, el("tr", null, headings.map(text => el("th",{scope:"col",text})))),
      el("tbody",null,metrics.map(([label,read]) => el("tr",null,el("th",{scope:"row",text:label}),
        [practice,first,next].map(row=>el("td",{text:read(row)}))))))),
    tips.map(text=>el("p",{text})),
    el("p", { class:"whint", text: tr("Для сравнения использованы " +
      (vpr ? "описания ВПР на сайте ФИОКО." : "спецификации на сайте ФИПИ.") +
      " Состав заданий и правила оценивания в Spectrum могут отличаться. После сигнала таймера можно продолжить работу.",
      "The comparison uses " + (vpr ? "FIOCO’s VPR descriptions." : "FIPI’s exam specifications.") +
      " Tasks and marking in Spectrum may differ. You can continue working after the timer expires.") }));
}

// The construction appears only at self-assessment, after the learner submits a solution.
function examGraph(kind, en) {
  const count = n => (en ? "Intersections · " : "Общих точек · ") + n;
  if (kind === "absolute") return SP.W.plot({
    title: en ? "Move the horizontal line" : "Перемещай горизонтальную прямую",
    fn: ["x*x-4*abs(x)+3","m"], params:{m:[-1.5,5,.25,3]},
    range:[-6,6], yrange:[-2,5.75],
    annotate: ({vals:{m},mark,num}) => {
      const xs = new Set();
      if (m >= -1) {
        const d = Math.sqrt(m+1);
        for (const r of [2-d, 2+d]) if (r >= 0) { xs.add(r); xs.add(-r); }
      }
      for (const x of xs) mark(x,m);
      const eq = "y = x² − 4|x| + 3";
      const caption = eq + (en ? " (blue) · y = " : " (синий) · y = ") + num(m) + (en ? " (red)." : " (красный).");
      return [count(xs.size),caption + " " + (m === 3 ?
        (en ? "One point lies on the y-axis, and the other two form a symmetric pair." :
          "Одна точка лежит на оси y, а две другие симметричны относительно неё.") :
        (en ? "Points off the y-axis come in symmetric pairs." : "Вне оси y точки пересечения возникают симметричными парами."))];
    }
  });
  if (kind === "hole") return SP.W.plot({
    title: en ? "Vary the slope of the red line" : "Меняй наклон красной прямой",
    fn: ["x+2","k*x"], params:{k:[-2,4,.5,2]},
    range:[-6.5,6.5], yrange:[-3.5,7],
    annotate: ({vals:{k},mark,num}) => {
      mark(2,4,"#4c5fd5",true);
      const title = en ? "Blue · y = x + 2, x ≠ 2. Red · y = kx, k = " : "Синий · y = x + 2, x ≠ 2. Красный · y = kx, k = ";
      const legend = title + num(k) + ". ";
      if (k === 1) return [count(0),legend + (en ? "The lines are parallel." : "Прямые параллельны.")];
      if (k === 2) return [count(0),legend + (en ? "The point (2, 4) is excluded from the blue graph." :
        "Точка (2; 4) исключена из синего графика.")];
      const x = 2/(k-1);
      mark(x,x+2);
      return [count(1),legend + (en ? "The solution x = 2/(k − 1) lies in the domain." :
        "Решение x = 2/(k − 1) принадлежит области определения.")];
    }
  });
}

// The same five survey values drive the graphic, labels and accessible table.
// Retain the table alone if a later author supplies a non-percentage series.
function examSurvey(table, rows, en) {
  const values = rows.map(r => Number(r[1]));
  const colours = ["#147a74", "#d48529", "#4778c5", "#b7476b", "#7858a7"];
  if (values.length > colours.length || !values.every(v => v > 0) ||
      values.reduce((x, y) => x + y, 0) !== 100) return table;
  const centre = el("strong");
  const ring = el("div", { class: "ex-ring", "aria-hidden": "true" }, centre);
  const buttons = [];
  function select(index) {
    let edge = 0;
    const stops = values.map((value, i) => {
      const start = edge;
      edge += value;
      const colour = colours[i] + (i === index ? "" : "66");
      buttons[i].setAttribute("aria-pressed", String(i === index));
      return colour + " " + start + "% " + edge + "%";
    });
    ring.style.background = "conic-gradient(" + stops.join(",") + ")";
    centre.textContent = values[index] + "%";
    centre.style.borderColor = colours[index];
  }
  for (const [i, tr] of Array.from(table.tBodies[0].rows).entries()) {
    const button = el("button", { type: "button", class: "ex-share", text: rows[i][0],
      style: { "--slice": colours[i] }, onclick: () => select(i),
      "aria-label": rows[i][0] + " · " + values[i] + "%" });
    buttons.push(button);
    tr.cells[0].replaceChildren(button);
    tr.cells[1].querySelector(".ex-bar").style.background = colours[i];
  }
  select(0);
  return el("div", { class: "ex-survey" }, table,
    el("div", { class: "ex-chart" }, ring, el("small", {
      text: en ? "Select an option in the table to highlight its share." : "Выбери строку таблицы, чтобы выделить её долю."
    })));
}

function examTable(t, en) {
  if (!t.table) return null;
  const [heading, headers, ...rows] = t.table[en ? 1 : 0];
  const body = el("tbody");
  const table = el("table", { class: "t" },
    el("caption", { text: heading }),
    el("thead", null, el("tr", null, headers.map(text => el("th", { scope: "col", text })))),
    body);
  const amount = value => Number(String(value).replace(",", "."));
  const bars = t.bars ? [].concat(t.bars) : [];
  if (bars.length > 1) table.classList.add("ex-compare");
  const max = bars.length && Math.max(...rows.flatMap(row => bars.map(col => amount(row[col]))));
  for (const row of rows) {
    const cells = row.map((text, i) => {
      if (!i) return el("th", { scope: "row", text });
      const td = el("td", { text });
      if (max > 0 && bars.includes(i)) {
        const width = 100 * amount(text) / max + "%";
        td.append(el("span", { class: "ex-bar", "aria-hidden": "true", style: { width } }));
      }
      return td;
    });
    body.append(el("tr", null, cells));
  }
  return el("div", { class: "table-wrap ex-data", translate: "no" }, t.pie && t.bars === 1 ? examSurvey(table, rows, en) : table);
}

// Build the example from the very same rows the learner used.
function examColumns(t, en) {
  const [heading, headers, ...rows] = t.table[en ? 1 : 0];
  const max = Math.max(...rows.map(row => Number(row[1])));
  return el("figure", { class: "ex-columns", translate: "no" },
    el("figcaption", { text: heading }),
    el("div", { class: "ex-columns-body" }, rows.map(([, value, label]) =>
      el("div", { class: "ex-column" },
        el("span", { class: "ex-column-label", text: label }),
        el("b", { text: value }),
        el("div", { "aria-hidden": "true", class: "ex-column-fill", style: { height: (Number(value) / max * 100) + "%" } })
      )
    )),
    el("span", { class: "ex-axis", text: headers[2] })
  );
}

// The sections are straight in this model. Horizontal and vertical scales differ.
function examTerrain(t, en) {
  const sites = t.policy?.profiles;
  if (!sites) return null;
  const tr = (ru, english) => en ? english : ru;
  const unit = tr(" м"," m"), site = tr("Участок ","Site ");
  const lowest = Math.min(...sites.flatMap(p => p.slice(0, 2)));
  const highest = Math.max(...sites.flatMap(p => p.slice(0, 2)));
  const y = h => (118 - 86 * (h - lowest) / (highest - lowest)).toFixed(2);
  const scene = el("div", { class: "ex-cut" });
  const caption = el("div", { class: "ex-readout", "aria-live": "polite", "aria-atomic": "true" });
  const buttons = sites.map((s, i) => el("button", {
    class: "btn small", type: "button", text: site + (i + 1), onclick: () => show(i)
  }));
  function show(n) {
    buttons.forEach((b, i) => {
      b.setAttribute("aria-pressed", String(n === i));
      b.classList.toggle("primary", n === i);
    });
    const [a, b, wooded] = sites[n], ya = y(a), yb = y(b);
    const cover = wooded ? tr("лес", "forest") : tr("луг", "meadow");
    const ink = wooded ? "#215943" : "#597726";
    const fill = wooded ? "#c9e6d0" : "#e0eab9";
    const plants = Array.from({length: 9}, (_, j) => {
      const x = 70 + 45*j, base = y(a+(b-a)*(x-40)/420);
      return '<path transform="translate('+x+' '+base+')" d="' +
        (wooded ? "M0 0v-12 M-7 -5L0 -23 7 -5Z" : "M0 0l-4 -6 M0 0v-8 M0 0l5 -5") +
        '" stroke="'+ink+'" fill="'+(wooded ? ink : "none")+'" stroke-width="1.7"/>';
    }).join("");
    scene.innerHTML = '<svg aria-hidden="true" viewBox="0 0 500 174" font-size="15" font-weight="650" fill="#222b37">' +
      '<path fill="'+fill+'" d="M40 '+ya+' L460 '+yb+' V136 H40 Z"/>' +
      '<path stroke="#819398" fill="none" stroke-dasharray="4 4" d="M40 '+ya+'V146 M460 '+yb+'V146"/>' +
      '<path stroke="#364b53" fill="none" d="M40 143H460 M40 139v8 M460 139v8"/>' +
      '<path fill="none" stroke="'+ink+'" stroke-width="2.5" d="M40 '+ya+'L460 '+yb+'"/>' + plants +
      '<circle cx="40" cy="'+ya+'" r="4"/><circle cx="460" cy="'+yb+'" r="4"/>' +
      '<g text-anchor="middle"><text x="40" y="'+(Number(ya)-12)+'">'+a+unit+'</text>' +
      '<text x="460" y="'+(Number(yb)-12)+'">'+b+unit+'</text><text x="250" y="165">100'+unit+'</text></g></svg>';
    caption.textContent = site + (n + 1) + " · " + cover + " · " + a + unit + " → " + b + unit;
  }
  show(0);
  return el("div", { class: "ex-terrain", translate: "no" },
    el("div", { class: "ex-sites", role: "group", "aria-label": tr("Сравнить участки","Compare sites") }, buttons),
    scene, caption,
    el("small", { text: tr("Высоты над уровнем моря. Вертикальный масштаб увеличен.", "Elevations above sea level. Vertical scale exaggerated.") }));
}

function examLocations(t, en, ex) {
  const ref = t.policy?.mapRef;
  if (ref) {
    // Let students consult a shared map without losing their current answer.
    const original = ex.tasks.find(x => x.n === ref && x.policy?.locations);
    if (!original) return null;
    const panel = el("details", { class: "ex-map-ref", translate: "no" },
      el("summary", { text: en ? "View map from question " + ref : "Карта из задания " + ref }));
    panel.addEventListener("toggle", () => {
      if (panel.open && panel.childElementCount === 1) panel.append(examLocations(original, en, ex));
    });
    return panel;
  }
  const sites = t.policy?.locations;
  if (!sites) return null;
  const atlas = t.policy.atlas;
  const view = atlas?.view || [4, 39, 68, 71], region = "europe";
  const degree = (x, ew) => Math.abs(x).toFixed(1).replace(".", en ? "." : ",") + (en
    ? (ew ? (x < 0 ? "° W" : "° E") : (x < 0 ? "° S" : "° N"))
    : (ew ? (x < 0 ? "° з. д." : "° в. д.") : (x < 0 ? "° ю. ш." : "° с. ш.")));
  const points = sites.map(([lon, lat, ru, english, info, infoEn]) =>
    [lon, lat, en ? english : ru, (en ? infoEn : info) || degree(lat) + ", " + degree(lon, true)]);
  const title = atlas ? atlas.title[en ? 1 : 0] : en ? "Compare the cities’ latitudes" : "Сравните широты городов";
  const hint = atlas ? (en ? "Select a place for a historical clue." : "Выберите место, чтобы прочитать историческую справку.")
    : (en ? "Select a city to see its approximate coordinates." : "Выберите город, чтобы прочитать его примерные координаты.");
  const map = SP.W.map({ region, view, indexed: true, points, title, hint });
  map.classList.add("ex-locations");
  if (atlas) map.append(el("div", { class: "whint", text: en
    ? "Locations are approximate. Water features follow modern outlines. Political borders are omitted."
    : "Положение мест показано приблизительно. Водоёмы даны в современных очертаниях, государственные границы не показаны." }));
  map.setAttribute("translate", "no");
  const layer = map.querySelector(".ov");
  if (layer && atlas) {
    const { P } = SP.mapProj(region, view);
    for (const [i, point] of points.entries()) {
      const [x,y] = P(point[0], point[1]);
      const [dx,dy] = atlas.offsets?.[i] || [0,-33];
      const label = svgEl("text", { x: x + dx, y: y + dy, class: "ex-place", "text-anchor": "middle", "pointer-events": "none" });
      label.textContent = point[2];
      layer.prepend(label);
    }
  } else if (layer) {
    const { P } = SP.mapProj(region, view);
    for (const lat of [45, 50, 55, 60, 65]) {
      const curve = Array.from({ length: 65 }, (_, i) => P(i + 4, lat).map(n => n.toFixed(1)).join(",")).join(" ");
      const [x,y] = P(11, lat);
      const label = svgEl("text", { x, y: y-6, class: "ex-latitude" });
      label.textContent = lat + "°";
      layer.prepend(svgEl("polyline", { points: curve, fill: "none", stroke: "#68808f", "stroke-width": 1.4, "stroke-dasharray": "6 5" }), label);
    }
  }
  return map;
}

// The same market schedule supplies the curves, text alternative and review markers.
function examMarket(t, en, review = false) {
  const change = t.policy?.market;
  if (!change) return null;
  const tr = (ru, eng) => en ? eng : ru;
  const x = q => 45 + 32 * q, y = p => 274 - 21 * p;
  const graph = svgEl("svg", { viewBox: "0 0 450 312", role: "img", fill: "#26384b" });
  const switcher = el("div", { class: "ex-market-views", role: "group", "aria-label": tr("Кривые на графике", "Curves on the graph") });
  const stages = [tr("До изменения", "Before"), tr("После изменения", "After"), tr("Сравнить", "Compare")];
  const buttons = stages.map((label, index) => el("button", {
    type: "button", class: "btn small ghost", text: label, onclick: () => draw(index)
  }));
  switcher.append(...buttons);
  const names = { D: tr("спрос", "demand"), S: tr("предложение", "supply") };
  const schedules = [
    { type: "D", base: 9, sign: -1 }, { type: "S", base: 1, sign: 1 },
    { type: change, base: change === "D" ? 11 : 3, sign: change === "D" ? -1 : 1, shifted: true }
  ];
  function draw(view) {
    buttons.forEach((b, i) => b.setAttribute("aria-pressed", String(i === view)));
    graph.replaceChildren();
    function line(x1, y1, x2, y2, stroke, w = 1, dash = "") {
      graph.append(svgEl("line", { x1, y1, x2, y2, stroke, "stroke-width": w, "stroke-dasharray": dash || "none" }));
    }
    function label(x, y, value, fill = "#26384b", size = 14) {
      const node = svgEl("text", { x, y, fill, "text-anchor": "middle", "font-size": size, "font-weight": 650 });
      node.textContent = value;
      graph.append(node);
    }
    for (let i = 1; i <= 11; i++) {
      line(x(i), y(0), x(i), y(11), "#d8e2eb");
      line(x(0), y(i), x(11), y(i), "#d8e2eb");
      label(x(i), y(0) + 22, i);
      label(x(0) - 17, y(i) + 5, i);
    }
    label(x(0) - 14, y(0) + 19, "0");
    graph.append(svgEl("path", { d: "M45 24V274H420M40 32L45 23L50 32M412 269L421 274L412 279", fill: "none", stroke: "#283745", "stroke-width": 2 }));
    label(26, 24, "P", "#283745", 18);
    label(431, 294, "Q", "#283745", 18);
    const description = [stages[view], tr("По горизонтали количество Q, по вертикали цена P.", "Quantity Q on the horizontal axis, price P on the vertical axis.")];
    for (const { type, base, sign, shifted } of schedules) {
      if (type === change && view !== 2 && !!shifted !== (view === 1)) continue;
      const at = p => base + sign * p;
      const hi = sign === -1 ? base : 11 - base;
      const name = type + (shifted ? "₁" : "");
      const color = type === "D" ? "#2852b6" : "#a4460f";
      line(x(base), y(0), x(at(hi)), y(hi), color, 3.4, shifted ? "8 5" : "");
      label(x(at(hi)) + 18, y(hi) - 4, name, color, 18);
      description.push(name + " (" + names[type] + ") · P = 2, Q = " + at(2) + " · P = 6, Q = " + at(6) + ".");
    }
    if (review) {
      for (let step = 0; step < 2; step++) {
        if (view < 2 && step !== view) continue;
        const d = schedules[step && change === "D" ? 2 : 0], s = schedules[step && change === "S" ? 2 : 1];
        const p = (d.base - s.base) / 2, q = d.base - p;
        const color = "#00665c";
        line(x(0), y(p), x(q), y(p), color, 1.8, "4 3");
        line(x(q), y(p), x(q), y(0), color, 1.8, "4 3");
        graph.append(svgEl("circle", { cx: x(q), cy: y(p), r: 5.5, fill: color, stroke: "white", "stroke-width": 1.5 }));
        description.push(stages[step] + " · " + tr("равновесие", "equilibrium") + " P = " + p + ", Q = " + q + ".");
      }
    }
    graph.setAttribute("aria-label", description.join(" "));
  }
  draw(2);
  return el("figure", { class: "ex-market", translate: "no" }, switcher, graph,
    el("figcaption", { text: tr("P — цена, Q — количество в условных единицах. Пунктиром показана новая кривая.", "P is price and Q is quantity, both in illustrative units. The dashed curve shows the new schedule.") }));
}

function examPhoto(t, en) {
  const photos = t.policy?.oral?.photos;
  if (photos) return el("div", {class: "ex-photo-pair"}, photos.map((photo, i) =>
    el("div", null, el("strong", { text: (en ? "Photo " : "Фото ") + (i + 1) }), examPhoto(photo, en))));
  if (!t.img) return null;
  const title = t.alt?.[en ? 1 : 0] || (en ? "Photo for question " : "Фото к заданию ") + t.n;
  const photo = el("img", { src: t.img });
  SP.bindThumbnail(photo, title);
  // The thumbnail opens its own lightbox. Do not also trigger the lesson-wide handler.
  photo.addEventListener("click", e => e.stopPropagation());
  return el("div", { class: "figure ex-photo", translate: "no" }, photo, SP.mediaCaption(t.img));
}

function examInstructions(ex, en) {
  const notes = [];
  if (ex.subject === "math511" && ex.kind === "ОГЭ") notes.push(en
    ? "For a grade of 3 or higher, earn at least 8 points in total, including at least 2 from geometry questions 15–19 and 23–25."
    : "Для отметки «3» и выше набери не менее 8 баллов за всю работу, в том числе не менее 2 за геометрию в заданиях 15–19 и 23–25.");
  if (ex.subject === "chemistry") notes.push(en
    ? "Do not carry out these reactions at home. Use the rounded values given in each question."
    : "Не проводи описанные реакции дома. В расчётах используй округлённые значения из условия.");
  if (ex.policy?.sharedWriting) notes.push(en
    ? "For grade 4 you need 26 points with 6 for literacy, for grade 5 you need 33 with 9 for literacy. Factual accuracy counts towards the total only."
    : "Для четвёрки нужно от 26 баллов, в том числе от 6 за грамотность. Для пятёрки — от 33 и от 9 соответственно. Балл за фактическую точность входит только в общую сумму.");
  if (["russian", "russian14", "literature", "english"].includes(ex.subject)) {
    if (ex.tasks.some(t => !t.full)) notes.push(en
      ? "Follow the instructions for each short answer. Write sequences of digits without spaces or punctuation."
      : "В кратких ответах соблюдай формат из условия. Цифры в последовательности пиши слитно.");
  } else if (ex.tasks.some(t => !t.full)) notes.push(en
    ? "For short answers, follow the format in each question. Omit units and enter digit sequences without separators. A decimal point or comma is accepted."
    : "Соблюдай формат ответа из условия. Единицы измерения не указывай. Последовательность цифр пиши слитно. В десятичной дроби можно поставить запятую или точку.");
  if (ex.policy?.minutes) notes.push(en
    ? "For speaking tasks, answer aloud and tick the box. Your microphone is not used. Assess your responses after finishing both parts."
    : "Устные задания выполни вслух и отметь галочкой. Микрофон не используется. После обеих частей оцени ответы по критериям.");
  else if (ex.tasks.some(t => t.full)) notes.push(en
    ? "Write extended responses in the text boxes. After finishing, use the samples and criteria to assess your work."
    : "Развёрнутые ответы пиши в текстовых полях. После завершения сравни их с образцами и оцени по критериям.");
  return notes.join(" ");
}

/* ---------- Страница экзамена ---------- */
SP.pages.exam = function (params) {
  const l = SP.findLesson(params.key);
  const ex = l.exam, s = l.subject;
  const title = SP.examTitle(l);
  const en = SP.courseText.english;
  if (!SP.store.get(l.key)) SP.store.set(l.key, { visited: true });
  const core = ex.tasks.filter(t => !t.optional);
  const maxPts = examMaximum(ex);
  const inputs = {}, choices = {};
  const english = ex.policy?.minutes ? SP.englishExam.session(en) : null;
  const timer = el("div", { class: "ex-timer", title: en ? "Exam time" : "Время экзамена" }, SP.icon("clock") || "", el("span", { text: fmtTime(ex.time * 60) }));
  const start = Date.now();
  const tick = setInterval(() => {
    if (!document.body.contains(timer)) { clearInterval(tick); return; }
    const left = ex.time * 60 - (Date.now() - start) / 1000;
    timer.lastChild.textContent = left > 0 ? fmtTime(left) : (en ? "Time is up" : "Время вышло");
    timer.classList.toggle("late", left < 600);
  }, 1000);

  const list = el("div", { class: "ex-list" });
  const shown = new Set();
  for (const part of ex.parts || [{ from: 1, to: 1e9 }]) {
    if (part.title) list.append(el("div", { class: "ex-part" }, el("h2", { html: examMarkdown(part.title) }), part.note ? el("p", { html: examMarkdown(part.note) }) : null));
    for (const t of ex.tasks.filter(t => t.n >= part.from && t.n <= part.to)) {
      if (t.ctx && !shown.has(t.ctx)) { shown.add(t.ctx); list.append(el("div", { class: "ex-ctx", html: examMarkdown(t.ctx).replace(/\n/g, "<br>") })); }
      const card = el("div", { class: "ex-task" + (t.full ? " full" : "") });
      function makeInput(id) {
        const input = el("input", { id, class: "ex-inp", spellcheck: "false", autocomplete: "off", maxlength: 128 });
        input.addEventListener("keydown", e => {
          if (e.key !== "Enter") return;
          const all = $$(".ex-inp", list);
          all[all.indexOf(input) + 1]?.focus();
        });
        return input;
      }
      const id = "exam-answer-" + t.n;
      let field;
      const oral = t.policy?.oral;
      if (oral) field = el("input", { id, type: "checkbox", class: "ex-spoken" });
      else if (t.full) {
        field = el("textarea", { class: "ex-area", rows: t.rows || 6, placeholder: "Запиши развёрнутый ответ (решение). После завершения ты сравнишь его с образцом и критериями.", spellcheck: "false" });
        field.id = id;
      } else field = makeInput(id);
      const pair = t.check === "pair" && [field, makeInput(id + "-second")];
      if (pair) {
        const names = t.policy.labels[en ? 1 : 0];
        inputs[t.n] = { get value() {
          const values = pair.map(cell => cell.value.trim());
          return values.some(Boolean) ? values.join(";") : "";
        }};
        field = el("div", { class: "ex-pair" }, pair.map((cell, i) =>
          el("div", null, el("label", { class: "ex-al", for: cell.id, text: names[i], translate: "no" }), cell)));
      } else if (oral) {
        inputs[t.n] = { get value() { return field.checked ? (en ? "Answered aloud" : "Ответ дан вслух") : ""; } };
      } else inputs[t.n] = field;
      card.append(
        el("div", { class: "ex-num", text: t.n }),
        el("div", { class: "ex-body" },
          el("div", { class: "ex-q", html: examMarkdown(t.q).replace(/\n/g, "<br>") }),
          examPrompts(t, choices, en),
          t.svg ? el("div", { class: "task-fig", html: t.svg }) : null,
          examPhoto(t, en),
          examTerrain(t, en),
          examMarket(t, en),
          examLocations(t, en, ex),
          examTable(t, en),
          t.say && english ? english.listening(t) :
            t.say ? el("button", { class: "btn small ghost", onclick: () => SP.say(t.say, t.lang || "en-GB") }, SP.icon("sound"), en ? "Play recording" : "Прослушать запись") : null,
          oral ? english.coach(t) : null,
          oral ? el("div", { class: "ex-ans" }, el("label", { class: "ex-answered", for: id }, field, en ? "I answered aloud" : "Я ответил вслух")) :
            el("div", { class: "ex-ans" }, pair ? null : el("label", { class: "ex-al", for: field.id, text: en ? (t.full ? "Extended response" : "Answer") : (t.full ? "Развёрнутый ответ" : "Ответ") }), field,
              t.full ? examWordCounter(field, t.q, en, ["russian", "russian14", "literature"].includes(l.subject.id)) : null),
          el("div", { class: "ex-pts", text: en ? SP.courseText.count(t.pts || 1, "point") : (t.pts || 1) + " " + plural(t.pts || 1, "балл", "балла", "баллов") })));
      list.append(card);
    }
  }

  const finish = () => {
    const short = ex.tasks.filter(t => !t.full), full = ex.tasks.filter(t => t.full);
    const res = {};
    for (const t of short) res[t.n] = Object.assign({ given: inputs[t.n].value }, SP.examCheck(t, inputs[t.n].value, l.key));
    const empty = short.filter(t => !t.optional && res[t.n].state === "skip").length + full.filter(t => !t.optional && !inputs[t.n].value.trim()).length;
    const go = () => {
      clearInterval(tick);
      if (full.length) SP.app.go("examCheck", { key: l.key, res, choices, texts: Object.fromEntries(full.map(t => [t.n, inputs[t.n].value])), spent: (Date.now() - start) / 1000 }, true);
      else SP.examResult(l, res, (Date.now() - start) / 1000);
    };
    if (empty) {
      const close = SP.modal("Не все ответы записаны", el("div", null,
        el("p", { text: en ? `You left ${SP.courseText.count(empty, "question")} blank. Blank answers earn zero points.` :
          `Без ответа ${empty} ${plural(empty, "задание", "задания", "заданий")}. За пустой ответ ставится 0 баллов.` }),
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
          el("div", { class: "kicker", style: { color: s.color }, text: en ? "Spectrum practice paper" : "Тренировочный вариант Spectrum" }),
          el("h1", { text: title }),
          el("div", { class: "ex-meta" },
            el("span", { text: en ? SP.courseText.count(core.length, "question") : core.length + " " + plural(core.length, "задание", "задания", "заданий") }),
            el("span", { text: ex.policy?.minutes ? ex.policy.minutes.join(" + ") + (en ? " min" : " мин") : en ? `Suggested time: ${ex.time} min` : ("время: " + (ex.time >= 60 ? Math.floor(ex.time / 60) + " ч " : "") + (ex.time % 60 ? ex.time % 60 + " мин" : "")) }),
            el("span", { text: en ? `Maximum: ${SP.courseText.count(maxPts, "raw point")}` :
              "максимум " + maxPts + " " + plural(maxPts, "первичный балл", "первичных балла", "первичных баллов") })))),
      el("div", { class: "card ex-intro" }, el("h2", { text: "Инструкция по выполнению работы" }),
        el("p", { html: examMarkdown(ex.intro || "").replace(/\n/g, "<br>") }),
        el("p", { class: "whint", text: examInstructions(ex, en) }),
        examFormatPanel(ex, en)),
      list,
      el("div", { class: "tasks-foot" }, el("button", { class: "btn primary big", onclick: finish }, "ЗАВЕРШИТЬ ЭКЗАМЕН"))));
};

/* ---------- Самопроверка развёрнутых ответов ---------- */
SP.pages.examCheck = function (params) {
  const l = SP.findLesson(params.key), ex = l.exam;
  const en = SP.courseText.english;
  const full = ex.tasks.filter(t => t.full);
  const res = Object.assign({}, params.res);
  const list = el("div");
  const sources = [...new Set((["russian14", "russian", "literature"].includes(l.subject.id) ? ex.tasks : full)
    .map(t => t.ctx).filter(Boolean))];
  const fold = (label, body) => el("details", { class: "ex-ctx" },
    el("summary", { style: { cursor: "pointer", fontWeight: 600 }, text: label }), body);
  const pre = { whiteSpace: "pre-wrap", overflowWrap: "anywhere" };
  const inEnglish = l.subject.id === "english";
  const sampleLabel = l.subject.id === "informatics" ? (en ? "Show a test case" : "Показать контрольный пример") : inEnglish
    ? (en ? "Read a sample response in English" : "Прочитать пример ответа на английском")
    : (en ? "Read a sample response in Russian" : "Прочитать пример ответа на русском");
  for (const t of full) {
    const pts = t.pts || 1;
    const written = !!params.texts[t.n]?.trim();
    const oral = t.policy?.oral;
    const answer = el("div", { style: pre, text: params.texts[t.n], translate: "no" });
    const options = t.criteria || [];
    const selected = params.choices?.[t.n] || 0;
    const topic = t.policy?.topics?.[selected];
    const topicNo = topic ? t.n + "." + (selected + 1) : "";
    const model = topic?.sample || (!selected && t.sample);
    const explanation = topic?.solution?.[en ? 1 : 0];
    const restriction = el("div", { class: "whint ex-restriction", "aria-live": "polite", translate: "no" });
    const counted = written && t.policy?.minWords && examWordCount(params.texts[t.n], !inEnglish);
    const recount = written && t.policy?.minWords ? el("input", { type: "number", min: 0, step: 1, inputmode: "numeric", class: "ex-recount" }) : null;
    const exclude = written && t.policy?.excludeReason ? el("input", {type: "checkbox"}) : null;
    if (recount) recount.value = counted;
    function markedWords() {
      return recount && recount.value !== "" && recount.validity.valid ? Number(recount.value) : counted;
    }
    // A row either sets a total for the whole answer, or contributes to a sum.
    const additive = !options.some(([p]) => p === 0) && options.reduce((n, [p]) => n + p, 0) === pts;
    const available = options.length ? [...new Set(options.map(([p]) => p))].sort((a, b) => a - b)
      : Array.from({ length: pts + 1 }, (_, i) => i);
    const selectors = [];
    let sel = written ? null : 0;
    const total = el("b", { "aria-live": "polite", translate: "no", text: "— / " + pts });
    function updateTotal() {
      if (recount || t.policy?.gates || exclude) {
        const why = examCriterionRules(selectors, t.policy, markedWords(), en, exclude?.checked);
        const length = t.policy?.limit && recount ? SP.englishExam.markedText(answer, params.texts[t.n], markedWords(), t.policy, en) : "";
        restriction.textContent = [why, length].filter(Boolean).join(" ");
      }
      const sum = selectors.reduce((n, s) => n + Number(s.value), 0);
      sel = selectors.every(s => s.value !== "") ? sum : null;
      card.classList.toggle("answered", sel != null);
      total.textContent = (sel == null ? "—" : sum) + " / " + pts;
    }
    const criterion = (p, i) => {
      if (!written || !additive) return p;
      const field = el("select", {
        "aria-label": (en ? "Question " : "Задание ") + t.n + (en ? ", criterion " : ", критерий ") + (i + 1),
        style: { font: "inherit", background: "var(--card)", color: "inherit", borderRadius: "6px", padding: "3px 6px" },
        onchange: updateTotal
      }, el("option", { value: "", text: "—" }), Array.from({ length: p + 1 }, (_, v) => el("option", { value: v, text: v })));
      selectors.push(field);
      return [field, " / " + p];
    };
    const btns = !written ? null : el("div", { class: "ex-score" }, additive ? total : available.map(v => {
      const b = el("button", { class: "btn small", "aria-pressed": "false", text: en ? SP.courseText.count(v, "point") : v + " " + plural(v, "балл", "балла", "баллов"), onclick: () => {
        sel = v;
        $$("button", btns).forEach(x => { x.classList.toggle("primary", x === b); x.setAttribute("aria-pressed", String(x === b)); });
        card.classList.add("answered");
      } });
      return b;
    }));
    const hint = !written ? (en ? "Blank answer · 0 points" : "Нет ответа · 0 баллов") : additive
      ? (en ? "Choose a score for each criterion. Your total is calculated automatically." : "Выбери баллы по каждому критерию. Сумма появится автоматически.")
      : (en ? "Choose the score that best matches your answer." : "Выбери балл по подходящему описанию ответа.");
    const card = el("div", { class: "task" },
      el("div", { class: "task-head" }, el("div", { class: "task-num", text: t.n }), el("div", null, el("div", { class: "task-kind", text: oral ? (en ? "Speaking · Task " : "Устная часть · Задание ") + oral.number : t.optional ? (en ? "Extra practice · scored separately" : "Дополнительное задание · баллы отдельно") : "Задание с развёрнутым ответом" }), el("div", { class: "task-q", html: examMarkdown(t.q).replace(/\n/g, "<br>") }))),
      topic ? el("p", { class: "ex-selected", text: topicNo + "  " + topic.q[en ? 1 : 0], translate: "no" }) : null,
      examPhoto(t, en),
      examTerrain(t, en),
      examMarket(t, en, true),
      examLocations(t, en, ex),
      examTable(topic?.table ? topic : t, en),
      oral?.questions ? fold(en ? "Show interview questions" : "Вопросы интервью", el("ol", {lang: "en", translate: "no"}, oral.questions.map(text => el("li", {text})))) : null,
      el("div", { class: "ex-yours" }, el("b", { text: en ? "Your response: " : "Твой ответ: " }), written ? answer : el("i", { text: en ? "no answer" : "ответ не записан" })),
      t.say ? fold(en ? "Show transcript" : "Открыть текст записи", el("div", { text: t.say, translate: "no", style: pre })) : null,
      el("div", { class: "ex-sol" }, el("b", { text: "Образец ответа / решения" }), el("div", {
        html: examMarkdown(t.solution || ""), style: l.subject.id === "informatics" ? { ...pre, fontFamily: "Consolas, monospace" } : pre
      })),
      explanation ? el("div", { class: "ex-specific", text: explanation, style: pre, translate: "no" }) : null,
      t.graph === "columns" ? examColumns(t, en) : t.graph ? examGraph(t.graph, en) : null,
      model ? fold(oral ? (en ? "Show a speaking example" : "Пример устного ответа") : sampleLabel,
        el("div", { text: model, lang: inEnglish ? "en" : "ru", translate: "no", style: pre })) : null,
      recount ? el("label", { class: "ex-count-label", translate: "no" },
        en ? "Word count for marking" : "Число слов для оценки", recount,
        el("small", { text: en ? "Check the estimate against the exam rules. You can correct the count here." : "Сверь примерный подсчёт с правилами экзамена. Здесь можно уточнить число слов." })) : null,
      exclude ? el("label", { class: "ex-exclude", translate: "no" }, exclude, el("span", { text: t.policy.excludeReason[en ? 1 : 0] })) : null,
      el("div", { class: "whint", text: hint }),
      restriction,
      t.criteria ? el("div", { class: "table-wrap" }, el("table", { class: "t" }, el("thead", null, el("tr", null, el("th", { text: "Критерии оценивания" }), el("th", { text: "Баллы" }))),
        el("tbody", null, t.criteria.map(([p, c], i) => el("tr", null, el("td", { html: examMarkdown(c) }), el("td", { style: { whiteSpace: "nowrap" } }, criterion(p, i))))))) : null,
      btns);
    if (exclude) exclude.addEventListener("change", updateTotal);
    card._eligibleWords = () => written && !exclude?.checked && markedWords() >= (t.policy?.minWords || 0) ? markedWords() : 0;
    if (recount) recount.addEventListener("input", updateTotal);
    if (written && additive && (recount || t.policy?.gates)) updateTotal();
    card._topicNo = topicNo;
    card._get = () => sel;
    card._t = t;
    list.append(card);
  }
  const shared = ex.policy?.sharedWriting ? examWritingMark([...list.children], en) : null;
  const done = () => {
    for (const c of list.children) {
      const t = c._t, v = c._get(), given = params.texts[t.n] || "";
      if (v == null) {
        c.scrollIntoView({ block: "center" });
        ($$("select", c).find(s => !s.value) || $(".ex-score button", c))?.focus();
        return;
      }
      res[t.n] = { state: !given.trim() ? "skip" : v === (t.pts || 1) ? "ok" : v > 0 ? "part" : "bad", pts: v, max: t.pts || 1, given, topicNo: c._topicNo };
    }
    if (shared) {
      const writing = shared.update();
      if (!writing) {
        shared.panel.scrollIntoView({block: "center"});
        $$("select", shared.panel).find(s => !s.value)?.focus();
        return;
      }
      res.writing = writing;
    }
    SP.examResult(l, res, params.spent);
  };
  return el("div", { class: "page" },
    SP.topbar(SP.courseText.crumbs([l.subject.title, SP.examTitle(l)], "Проверка")),
    el("div", { class: "tasks" },
      el("div", { class: "lesson-head" }, el("div", { class: "kicker", text: "Часть с развёрнутым ответом" }), el("h1", { text: "Самопроверка по критериям" }),
        el("p", { class: "lead", text: en ? "Compare each response with the sample. Score every response you wrote, then select Result to see your total." :
          "Сравни ответы с образцами и выставь баллы по критериям за каждое выполненное задание. Затем нажми «Результат»." })),
      sources.map((text, i) => fold((en ? "Read the source text" : "Прочитать исходный текст") + (sources.length > 1 ? " " + (i + 1) : ""),
        el("div", { html: examMarkdown(text), style: pre }))),
      list, shared?.panel,
      el("div", { class: "tasks-foot" }, el("button", { class: "btn primary big", onclick: done }, "РЕЗУЛЬТАТ"))));
};

SP.examResult = function (l, res, spent) {
  const ex = l.exam;
  const core = ex.tasks.filter(t => !t.optional);
  const score = core.reduce((sum, t) => sum + (res[t.n]?.pts || 0), 0) + (ex.policy?.sharedWriting ? res.writing?.pts || 0 : 0);
  const max = examMaximum(ex);
  const gr = SP.examGrade(ex, score, max, res);
  SP.store.set(l.key, { visited: true, status: gr.good ? "done" : "fail", score, max, date: Date.now() });
  SP.app.go("examResult", { key: l.key, res, score, max, spent }, true);
};

function examWritingPractice(ex, en) {
  // A separate, ungraded space on the results page. No drafts go into SP.store.
  const essay = ex.policy?.essay?.[en ? 1 : 0];
  if (!essay) return null;
  const [prompt, sample] = essay;
  const items = en
    ? ["Two dated events", "Two people and their roles", "Causes and effects explained", "Significance of the period assessed"]
    : ["Два события с датами", "Две личности и их роль", "Объяснены причины и последствия", "Оценено значение периода"];
  const status = el("output", { class: "whint" });
  const update = () => {
    const n = (area.value.match(/[\p{L}\p{M}]+(?:[-’'][\p{L}\p{M}]+)*/gu) || []).length;
    const checks = boxes.filter(b => b.checked).length;
    status.textContent = (en ? "Approximate word count: " : "Примерное число слов — ") + n +
      (en ? " · Checks " : " · Проверено ") + checks + " / " + items.length;
  };
  const area = el("textarea", { class: "ex-area", rows: 8, "aria-label": en ? "Essay draft" : "Черновик сочинения", oninput: update });
  const boxes = items.map(() => el("input", { type: "checkbox", onchange: update }));
  update();
  return el("details", { class: "ex-essay card", translate: "no" },
    el("summary", { text: en ? "Optional history essay · ungraded" : "Историческое сочинение · отдельно от ЕГЭ" }),
    el("p", { text: prompt }),
    el("p", { class: "whint", text: en ? "Copy your draft before leaving this page. It will not be saved or scored." :
      "Скопируйте черновик перед выходом со страницы. Он не сохраняется и не влияет на результат." }),
    area, status, el("div", { class: "ex-checklist" }, items.map((item, i) => el("label", null, boxes[i], item))),
    el("details", null, el("summary", { text: en ? "Read a sample essay" : "Прочитать пример сочинения" }),
      el("p", { text: sample, style: { whiteSpace: "pre-line" } })));
}

SP.pages.examResult = function (params) {
  const l = SP.findLesson(params.key), ex = l.exam;
  const { res, score, max } = params;
  const gr = SP.examGrade(ex, score, max, res);
  const en = SP.courseText.english;
  const time = params.spent ? ` · ${en ? "Time" : "время"}: ${fmtTime(params.spent)}` : "";
  const borderNote = ex.scale?.grades ? "A grade of 5 earns a green border." :
    ex.scale?.test ? "A scaled score of 80 or above earns a green border." : "A score of 85% or above earns a green border.";
  const borderRu = ex.scale?.grades ? "Зелёная рамка ставится за отметку «5»." :
    ex.scale?.test ? "Зелёная рамка ставится за 80 и более тестовых баллов." : "Зелёная рамка ставится за результат от 85 %.";
  const extra = ex.tasks.filter(t => t.optional);
  const extraMax = extra.reduce((s, t) => s + (t.pts || 1), 0);
  const extraScore = extra.reduce((s, t) => s + (res[t.n]?.pts || 0), 0);
  const extraNote = extraMax ? (en ? "* Extra practice (separate score): " : "* Дополнительные задания (отдельный результат) — ") + extraScore + " / " + extraMax + "." : "";
  const split = ex.policy?.minutes ? [false, true].map(oral => {
    const group = ex.tasks.filter(t => !!t.policy?.oral === oral);
    const points = group.reduce((sum, t) => sum + (res[t.n]?.pts || 0), 0);
    const total = group.reduce((sum, t) => sum + (t.pts || 1), 0);
    return (oral ? (en ? "Speaking" : "Устная часть") : (en ? "Written paper" : "Письменная часть")) + " " + points + " / " + total;
  }).join(" · ") + "." : "";
  const note = [split, gr.note, en ? borderNote : borderRu, extraNote].filter(Boolean).join(" ");
  const restart = () => { SP.store.reset(l.key); SP.app.stack = SP.app.stack.filter(x => !/^exam/.test(x.page)); SP.app.go("exam", { key: l.key }); };
  const row = t => {
    const r = res[t.n] || { state: "skip", pts: 0, max: t.pts || 1 };
    const shown = t.check === "pair" && r.given ? r.given.split(";").map(x => x || "—").join("  /  ") : r.given;
    return el("tr", { class: "r-" + r.state },
      el("td", { text: t.optional ? t.n + " *" : r.topicNo || t.n }),
      el("td", { text: t.policy?.oral ? (en ? "oral" : "устный") : t.full ? "развёрнутый" : (shown || "—"), translate: !t.full && r.given ? "no" : "yes" }),
      el("td", { text: t.full && r.state !== "skip" ? "по критериям" : { ok: "✓ верно", part: "± частично", bad: "✕ неверно", skip: "— нет ответа" }[r.state] || "" }),   // 1.5: правильный ответ не показываем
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
        el("tbody", null, ex.tasks.map(row), ex.policy?.sharedWriting && res.writing
          ? el("tr", {class: "ex-writing-row", translate: "no"},
            el("td", {text: "1 + 13"}),
            el("td", {text: (en ? "Literacy " : "Грамотность ") + res.writing.literacy + " / 12"}),
            el("td", {text: (en ? "Accuracy " : "Точность ") + res.writing.facts + " / 1"}),
            el("td", {text: res.writing.pts + " / 13"})) : null))),
      examWritingPractice(ex, en),
      el("div", { class: "res-btns" },
        el("button", { class: "btn big", onclick: () => SP.app.backTo("subject") }, "МЕНЮ УРОКОВ"),
        el("button", { class: "btn primary big", onclick: restart }, "ПРОЙТИ ЗАНОВО"))));
};
