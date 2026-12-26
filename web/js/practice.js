/* ==========================================================================
   Контрольные уроки разделов и раздел «Практика» предмета.
   Собираются автоматически в SP.finalize (core.js) из уже написанных уроков:
   новые уроки сами попадают в контрольные — отдельно ничего писать не нужно.
   Варианты ОГЭ/ЕГЭ регистрируются в data/exams/*.js через SP.exam({...}).
   ========================================================================== */
"use strict";

/** Типы заданий с перетаскиванием и выбором идут первыми — «больше интерактива» */
SP.TASK_PRIORITY = { fill: 0, sort: 1, order: 2, match: 3, pick: 4, tf: 5, multi: 6, single: 7, input: 8 };
SP.pickTasks = function (l, n, shift) {
  const ts = l.tasks.map((t, i) => [t, i]).sort((a, b) => (SP.TASK_PRIORITY[a[0].type] - SP.TASK_PRIORITY[b[0].type]) || a[1] - b[1]).map(x => x[0]);
  const out = [];
  for (let k = 0; k < Math.min(n, ts.length); k++) out.push(ts[(k + (shift || 0)) % ts.length]);
  return out;
};
const gradeSpan = ls => {
  const nums = ls.flatMap(l => String(l.grade || "").match(/\d+/g) || []).map(Number);
  if (!nums.length) return "";
  const a = Math.min(...nums), b = Math.max(...nums);
  return a === b ? String(a) : a + "–" + b;
};
const firstWidget = l => l.blocks.find(b => b.b === "w" && !["steps", "cards", "tree", "type", "pics"].includes(b.name)) || null;
const keyBlocks = l => l.blocks.filter(b => b.b === "note" || (b.b === "w" && b.name === "cards"));

/** Задания для контрольной по темам ls: новые (SP.freshTasks); если нового набралось меньше 5 — добор заданиями уроков */
SP.controlTasks = function (s, ls, n, shift) {
  const fresh = SP.freshTasks ? SP.freshTasks(s, ls, n, shift) : [];
  if (fresh.length >= Math.min(5, n)) return fresh;
  const have = new Set(fresh.map(SP.taskSig));
  const extra = ls.flatMap((l, i) => SP.pickTasks(l, 2, i + (shift || 0))).filter(t => !have.has(SP.taskSig(t)) && have.add(SP.taskSig(t)));
  return fresh.concat(extra).slice(0, n);
};

/** Контрольный урок раздела: повторение всех тем + большой тест */
SP.makeControl = function (s, sec, ls) {
  const per = ls.length > 14 ? 2 : ls.length > 8 ? 3 : 4;
  // 1.5: задания контрольной — новые (js/control-tasks.js), а не копии заданий из уроков
  const tasks = SP.controlTasks(s, ls, Math.min(30, ls.length * per), 0);
  const tabs = ls.map(l => [l.title, [
    l.lead ? P(l.lead) : null,
    ...keyBlocks(l),
    firstWidget(l),
  ].filter(Boolean)]);
  return {
    id: "ctrl-" + (sec.id || ls[0].id),
    keyAs: sec.ctrlKeyAs,   // раздел перенесён из другого предмета целиком — контрольная сохраняет прежний ключ («pe.ctrl-selftrain»)
    control: true,
    title: "Контрольный урок: " + sec.title,
    leadEn: `Review all ${SP.courseText.count(ls.length, "topic")} in this section, then take a test with ${SP.courseText.count(tasks.length, "question")}.`,
    grade: gradeSpan(ls),
    lead: `Повторяем весь раздел «${sec.title}» — ${ls.length} ${plural(ls.length, "тему", "темы", "тем")}. В конце — большой контрольный тест на ${tasks.length} ${plural(tasks.length, "задание", "задания", "заданий")}.`,
    blocks: [
      NOTE("Сначала пролистай вкладки с главным по каждой теме. Если что-то забылось — вернись к уроку раздела, а потом приходи сюда. Контрольный урок засчитывается (зелёная рамка), только если все задания решены верно.", "Как проходить"),
      STEPS(ls.map(l => [l.title, l.lead || ""]), "Темы раздела"),
      TABS(tabs, "Главное по каждой теме · переключай вкладки"),
    ],
    tasks,
  };
};

/** Раздел «Практика»: контрольные работы по всему предмету + варианты ОГЭ/ЕГЭ */
SP.EXAMS = [];
SP.exam = function (def) { SP.EXAMS.push(def); };

// Keep the source lesson data stable for navigation, search and saved progress.
const courseTitleCorrections = new Map([
  ["П. И. Чайковский — детям: «Детский альбом» и «Времена года»", "Tchaikovsky for children: Children's Album and The Seasons"],
  ["Гимн России и музыка о Родине", "Russia's national anthem and patriotic music"],
  ["Музыка народов мира", "Music traditions around the world"],
  ["Великие композиторы — детям: Бах, Моцарт, Бетховен, Глинка", "Great composers for young listeners: Bach, Mozart, Beethoven, and Glinka"],
]);
const exerciseTerminology = new Map([
  ["«Ёлочкой»", "Herringbone climb"], ["Ёлочкой", "Herringbone climb"],
  ["«Полуёлочкой»", "Half-herringbone climb"], ["Полуёлочкой", "Half-herringbone climb"],
  ["«Лесенкой»", "Sidestep climb"], ["Лесенкой", "Sidestep climb"],
  ["лыжи носками врозь, опора на внутренние рёбра — для крутых подъёмов", "Angle the ski tips outward and grip with the inside edges on steep climbs"],
  ["одна лыжа прямо, другая под углом — подъём наискосок", "Point one ski straight ahead and angle the other outward to climb diagonally"],
  ["боком к склону, приставными шагами — самый надёжный на крутом склоне", "Stand sideways to the slope and step uphill one ski at a time"],
  ["И (∧)", "AND (∧)"], ["ИЛИ (∨)", "OR (∨)"],
  ["целой", "whole"], ["половинной", "half"], ["четвертной", "quarter"],
  ["половинных", "half"], ["четвертных", "quarter"], ["восьмых", "eighth"],
]);
const exerciseUnits = new Map(Object.entries({
  "м": "m", "см": "cm", "мм": "mm", "км": "km", "км/ч": "km/h", "м/с": "m/s", "м/с²": "m/s²",
  "см²": "cm²", "м²": "m²", "см³": "cm³", "м³": "m³", "кг": "kg", "г": "g", "г/моль": "g/mol",
  "ч": "h", "с": "s", "мин": "min", "Н": "N", "Па": "Pa", "Дж": "J", "Вт": "W", "Ом": "Ω",
  "В": "V", "А": "A", "Гц": "Hz", "моль": "mol", "л": "L", "байт": "bytes", "бит": "bits",
  "чел./км²": "people/km²", "уд./мин": "bpm",
}));
const generatedQuestionFormats = [
  [/^Картинка (\d+)\s*×\s*(\d+) пикселей, (\d+) бит на пиксель\. Сколько байт(?: она займёт)?\?$/, ([width, height, depth]) =>
    `An image is ${width} × ${height} pixels at ${depth} bits per pixel. How many bytes does it need?`],
  [/^Картинка (\d+)\s*×\s*(\d+) пикселей, (\d+) цветов\. Объём в байтах\?$/, ([width, height, colors]) =>
    `An image is ${width} × ${height} pixels and uses a palette of ${colors} colors. What is its size in bytes?`],
  [/^Выбери верное описание: (.+) — это…$/, ([concept]) => `Choose the correct definition of ${concept}.`],
  [/^Соотнеси по таблице урока: (.+) → (.+)\.$/, ([left, right]) => `Match the two columns from the lesson table: ${left} and ${right}.`],
  [/^Распредели: (.+) или (.+)\?$/, ([first, second]) => `Sort each item into ${first} or ${second}.`],
  [/^Восстанови правильный порядок: (.+)\.$/, ([topic]) => `Put the steps in the correct order: ${topic}.`],
  [/^Проверь, верно ли распределено: «(.+)»\.$/, ([question]) => `Check whether each item is in the correct group: ${question}.`],
  [/^«(.+)» — верно ли, что подходит каждый вариант\?$/, ([question]) => `Which options satisfy the prompt “${question}”? Mark each statement true or false.`],
  [/^Кто совершил это открытие: (.+)\?$/, ([discovery]) => `Who made this discovery: ${discovery}?`],
];
SP.courseText = {
  get english() { return SP.i18n.language === "en"; },
  grade(grade) {
    if (!grade) return "";
    if (!this.english) return grade + " класс";
    const [first, last] = SP.gradeRange(grade);
    return first === last ? `Grade ${first}` : `Grades ${first}–${last}`;
  },
  title(lesson) {
    if (lesson.subject?.higher) return lesson.title;
    if (!this.english) return lesson.title;
    if (lesson.control) return "Section review: " + SP.i18n.translate(lesson.section);
    if (lesson.id === "pr-final") return "Final subject test";
    if (lesson.id.startsWith("pr-work-")) return "Practice test " + lesson.id.slice(8);
    if (lesson.id.startsWith("pr-grade-")) return `Grade ${lesson.grade} review test`;
    return courseTitleCorrections.get(lesson.title) || SP.i18n.translate(lesson.title);
  },
  exam(kind) {
    if (!this.english) return kind;
    return { "ОГЭ": "OGE", "ЕГЭ": "EGE", "ВПР": "VPR" }[kind] || kind;
  },
  count(number, name) { return `${number} ${name}${number === 1 ? "" : "s"}`; },
  kicker(lesson, exercises = false) {
    const type = this.english
      ? (lesson.control ? "Section review" : lesson.practice ? "Practice" : `Lesson ${lesson.num}`)
      : (lesson.control ? "Контрольный урок" : lesson.practice ? "Практика" : `Урок ${lesson.num}`);
    if (exercises) return type + (this.english ? " · Exercises" : " · Задания");
    return [type, SP.i18n.translate(lesson.section), this.grade(lesson.grade)].filter(Boolean).join(" · ");
  },
  crumbs(trail, current) {
    const label = text => String(SP.i18n.translate(text))
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    return [...trail.map(label), `<b>${label(current)}</b>`].join(" › ");
  },
  lead(lesson) {
    return this.english && lesson.leadEn ? lesson.leadEn : lesson.lead;
  },
  question(source) {
    if (!this.english || !source) return source;
    for (const [pattern, format] of generatedQuestionFormats) {
      const match = pattern.exec(source);
      if (match) return format(match.slice(1).map(text => this.fragment(text)));
    }
    return source;
  },
  fragment(source) {
    const translated = this.statement(source);
    if (!this.english || !/[А-Яа-яЁё]{2}/.test(translated)) return translated;
    for (const ending of ["?", ".", ":", "!"]) {
      const withEnding = this.statement(source + ending);
      if (!/[А-Яа-яЁё]{2}/.test(withEnding)) return withEnding.replace(/[.?!:]+$/, "");
    }
    return translated;
  },
  unit(source) { return this.english ? exerciseUnits.get(source) || SP.measurements.unit(source) : source; },
  statement(source) {
    if (!this.english || !source || typeof source !== "string") return source;
    if (SP.app.current()?.params.key?.startsWith("informatics.")) {
      const operator = { "И": "AND", "ИЛИ": "OR", "НЕ": "NOT" }[source];
      if (operator) return operator;
    }
    const fixed = exerciseTerminology.get(source);
    if (fixed) return fixed;
    const split = source.indexOf(" — ");
    const left = split > 0 && exerciseTerminology.get(source.slice(0, split));
    if (left) return left + " — " + this.statement(source.slice(split + 3));
    const translated = SP.i18n.translate(source);
    if (translated !== source && !/[А-Яа-яЁё]{2}/.test(translated)) return translated;
    const quoted = source.match(/^«(.+)»$/);
    if (quoted) return "“" + this.statement(quoted[1]) + "”";
    if (split > 0) return this.statement(source.slice(0, split)) + " — " + this.statement(source.slice(split + 3));
    return translated;
  },
};

SP.makePractice = function (s) {
  const all = s.parts.flatMap(p => p.sections).flatMap(sec => sec.lessons.filter(l => !l.control && !l.exam && !l.practice));
  if (all.length < 3) return null;
  const lessons = [];
  const tr = SP.makeTrainer && SP.makeTrainer(s);
  if (tr) lessons.push(tr);
  const works = Math.max(2, Math.min(6, Math.ceil(all.length / 12)));
  const secs = s.parts.flatMap(p => p.sections.map(x => x.title));
  for (let k = 0; k < works; k++) {
    const part = all.filter((l, i) => i % works === k);
    const tasks = SP.controlTasks(s, part, Math.min(30, part.length * 2), k);
    lessons.push({
      id: "pr-work-" + (k + 1), practice: true,
      title: "Контрольная работа № " + (k + 1),
      leadEn: `Test your knowledge of ${SP.courseText.count(part.length, "topic")} from different sections of this subject.`,
      grade: gradeSpan(part),
      lead: `Задания по ${part.length} ${plural(part.length, "теме", "темам", "темам")} из разных разделов предмета — проверь, что помнишь весь курс.`,
      blocks: [
        NOTE("Контрольная работа собирает темы со всего предмета вперемешку — как на настоящей контрольной. Повтори темы из списка ниже, затем нажми «Завершить урок».", "Как проходить"),
        W("cards", { title: "Темы этой работы · нажми, чтобы вспомнить", cards: part.map(l => [l.title, l.lead || l.section]) }),
      ],
      tasks,
    });
  }
  // 1.5: годовые контрольные — темы, которые начинают изучать в этом классе (класс без 3 тем пропускается)
  const [gmin, gmax] = SP.gradeRange(s.grades);
  if (gmax > gmin) for (let g = gmin; g <= gmax; g++) {
    const ls = all.filter(l => SP.gradeRange(l.grade)[0] === g);
    if (ls.length < 3) continue;
    const tasks = SP.controlTasks(s, ls, Math.min(30, ls.length * (ls.length > 12 ? 1 : 2)), g);
    lessons.push({
      id: "pr-grade-" + g, practice: true,
      title: "Контрольная за " + g + " класс",
      leadEn: `Review ${SP.courseText.count(ls.length, "topic")} introduced in Grade ${g} with ${SP.courseText.count(tasks.length, "question")}.`,
      grade: String(g),
      lead: `Темы, которые начинают изучать в ${g} классе, — ${ls.length} ${plural(ls.length, "тема", "темы", "тем")}, ${tasks.length} ${plural(tasks.length, "задание", "задания", "заданий")}.`,
      blocks: [
        NOTE(`Годовая контрольная проверяет программу **${g} класса**. Повтори темы из списка, затем нажми «Завершить урок». Работа засчитывается (зелёная рамка), если все задания решены верно.`, "Как проходить"),
        W("cards", { title: "Темы " + g + " класса · нажми, чтобы вспомнить", cards: ls.map(l => [l.title, l.lead || l.section]) }),
      ],
      tasks,
    });
  }
  // итоговая: по заданию на тему, но не больше 40 — темы берутся равномерно по всему курсу
  const pool = all.length > 40 ? Array.from({ length: 40 }, (x, i) => all[Math.floor(i * all.length / 40)]) : all;
  const finalTasks = SP.controlTasks(s, pool, pool.length, 0);
  lessons.push({
    id: "pr-final", practice: true,
    title: "Итоговая контрольная по предмету",
    leadEn: `Take the final test with ${SP.courseText.count(finalTasks.length, "question")} covering the subject.`,
    grade: gradeSpan(all),
    lead: `По одному заданию на ${pool.length < all.length ? pool.length + " тем со всего курса" : "каждую тему курса"} — ${finalTasks.length} ${plural(finalTasks.length, "задание", "задания", "заданий")}.`,
    blocks: [
      NOTE("Итоговая работа охватывает **все темы** предмета. Если ошибок много — посмотри, к каким урокам относятся задания, и повтори их.", "Главная проверка"),
      TREE({ t: s.title, c: secs.map(t => ({ t })) }, "Разделы, которые входят в итоговую работу"),
    ],
    tasks: finalTasks,
  });
  for (const ex of SP.EXAMS.filter(e => e.subject === s.id)) {
    lessons.push({ id: ex.id, exam: ex, title: ex.title, grade: ex.grade || (ex.kind === "ОГЭ" ? "9" : "11"), blocks: [], tasks: ex.tasks });
  }
  return { title: "Практика", id: "practice", noControl: true, practice: true, lessons };
};
