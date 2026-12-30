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
// Revision includes cards and interactive blocks that depend on the active language.
const reviewNote = (ru, en) => ({
  b:"note", native:true,
  get title() { return SP.courseText.english ? "How it works" : "Как проходить"; },
  get text() { return SP.courseText.english ? en : ru; }
});
const firstWidget = l => l.blocks.find(b => b.b === "w" && !["steps", "cards", "tree", "type", "pics"].includes(b.name)) || null;
const keyBlocks = l => l.blocks.filter(b => b.b === "note" || (b.b === "w" && b.name === "cards"));

/** Задания для контрольной по темам ls: новые (SP.freshTasks); если нового набралось меньше 5 — добор заданиями уроков */
SP.controlTasks = function (s, ls, n, shift) {
  let fresh = [];
  // A random choice may collide with an exercise already in the lesson.
  // Try a different full set before accepting a shorter test.
  if (SP.freshTasks) for (let attempt=0;attempt<4 && fresh.length<n;attempt++) {
    const set=SP.freshTasks(s,ls,n,shift);
    if (set.length>fresh.length) fresh=set;
  }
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
  const tabs = () => ls.map(l => [SP.courseText.title(l), [
    l.lead ? P(SP.courseText.lead(l)) : null,
    SP.discovery.cases.has(s.id + "." + l.id) ? { b:"reviewCase", key:l.keyAs || s.id + "." + l.id } : null,
    ...keyBlocks(l),
    firstWidget(l),
  ].filter(Boolean)]);
  return {
    id: "ctrl-" + (sec.id || ls[0].id),
    keyAs: sec.ctrlKeyAs,   // раздел перенесён из другого предмета целиком — контрольная сохраняет прежний ключ («pe.ctrl-selftrain»)
    control: true, reviewIds: ls.map(l => l.id),
    title: "Контрольный урок: " + sec.title,
    leadEn: `Review all ${SP.courseText.count(ls.length, "topic")} in this section, then take a test with ${SP.courseText.count(tasks.length, "question")}.`,
    grade: gradeSpan(ls),
    lead: `Повторяем весь раздел «${sec.title}» — ${ls.length} ${plural(ls.length, "тему", "темы", "тем")}. В конце — большой контрольный тест на ${tasks.length} ${plural(tasks.length, "задание", "задания", "заданий")}.`,
    get blocks() { return [
      reviewNote("Повтори темы на вкладках. Если что-то забылось, открой нужный урок. Для зачёта ответь верно на все вопросы контрольного теста.",
        "Review the topics on the tabs. Revisit individual lessons if needed. Answer every question correctly to pass the section review."),
      STEPS(ls.map(l => [SP.courseText.title(l), SP.courseText.lead(l) || ""]), SP.courseText.english ? "Topics in this section" : "Темы раздела"),
      { ...TABS(tabs(), SP.courseText.english ? "Choose a topic to review" : "Главное по каждой теме · переключай вкладки"), reviewKeys:ls.map(l=>l.key) },
    ]; },
    tasks,
  };
};

/** Раздел «Практика»: контрольные работы по всему предмету + варианты ОГЭ/ЕГЭ */
SP.EXAMS = [];
SP.exam = function (def) { SP.EXAMS.push(def); };

// Keep the source lesson data stable for navigation, search and saved progress.
const courseTitleCorrections = new Map([
  ["Свойства умножения","Properties of multiplication"],
  ["Умножение и деление на 10, 100, 1000","Multiplying and dividing by 10, 100 and 1,000"],
  ["Время и календарь","Telling time and using a calendar"],
  ["Наша Родина — Россия","Our home country, Russia"],
  ["Москва — столица России","Moscow, the capital of Russia"],
  ["Города России: Золотое кольцо и города-герои","The Golden Ring and Russia’s Hero Cities"],
  ["Растения: части растения, деревья, кустарники, травы","Parts of a plant · Trees, shrubs and herbaceous plants"],
  ["Солнце, Земля, Луна и звёзды","The Sun, Earth, the Moon and stars"],
  ["Всемирное наследие: чудеса России и мира","World Heritage sites in Russia and beyond"],
  ["Великая Отечественная война 1941–1945 годов","The Great Patriotic War of 1941–1945"],
  ["Былины: богатыри земли Русской","Byliny and the epic heroes of Rus’"],
  ["Местоимения: I — my, he — his, she — her","Personal pronouns and possessive determiners · I and my, he and his, she and her"],
  ["Мастерская художника: материалы","The artist’s studio · Tools and materials"],
  ["Цвет: основные, составные, тёплые и холодные","Primary and secondary colours, warm and cool colours"],
  ["Рисуем природу: времена года","Drawing the seasons"],
  ["Рисуем животных и птиц","Drawing animals and birds"],
  ["Архитектура: дома и города","Architecture · Houses and cities"],
  ["Аппликация, коллаж и оригами","Appliqué, collage and origami"],
  ["Дизайн вокруг нас: открытка, плакат, книга","Designing postcards, posters and books"],
  ["Искусство народов мира: Египет, Греция, Средневековье, Япония","Art around the world · Egypt, Greece, medieval Europe and Japan"],
  ["Мажор и минор","Major and minor keys"],
  ["Музыка праздника: Новый год, Масленица, День Победы","Music for celebrations · New Year, Maslenitsa and Victory Day"],
  ["Симфонический оркестр","The symphony orchestra"],
  ["Опера и балет — сказки на сцене","Fairy tales on stage in opera and ballet"],
  ["Разминка и техника безопасности","Warming up and exercising safely"],
  ["Осанка и закаливание","Posture and gradual exposure to cold"],
  ["Физические качества","Components of physical fitness"],
  ["Спортивные игры","Team sports"],
  ["Коньки, хоккей и фигурное катание","Ice skating, hockey and figure skating"],
  ["Олимпийские игры и ГТО","The Olympic Games and the GTO fitness programme"],
  ["Выражения с переменными: скобки и подобные слагаемые","Algebraic expressions · Expanding brackets and collecting like terms"],
  ["Линейные уравнения","Linear equations"],
  ["Линейная функция y = kx + b","The linear function y = kx + b"],
  ["Производная","The derivative"],
  ["Координаты и векторы","Coordinates and vectors"],
  ["Questions and negatives: do, does, did; there is / there are","Questions and negatives with do, does and did · There is and there are"],
  ["Countable and uncountable: some, any, much, many","Countable and uncountable nouns · Some, any, much and many"],
  ["Страны и Британия","Countries and places in the UK"],
  ["Кодирование текста, изображений и звука","Encoding text, images and sound"],
  ["История вычислительной техники","A history of computing"],
  ["Поиск информации в интернете","Finding information online"],
  ["Python: цифры числа, делимость и максимум","Python · Working with digits, testing divisibility and finding a maximum"],
  ["Электронные таблицы: формулы и функции","Spreadsheet formulas and functions"],
  ["Графы и деревья: кратчайший путь","Graphs and trees · Finding the shortest path"],
  ["Базы данных: таблицы и запросы","Database tables and queries"],
  ["Древняя Индия и Древний Китай","Ancient India and China"],
  ["Римская империя и рождение христианства","The Roman Empire and the rise of Christianity"],
  ["Страны Востока в Средние века: Китай, Япония, Индия","Medieval China, Japan and India"],
  ["Восточные славяне: как жили наши предки","The daily lives of the Eastern Slavs"],
  ["Раздробленность Руси: Новгород, Владимир, Галич","The fragmentation of Rus’ · Novgorod, Vladimir and Halych"],
  ["Александр Невский: защита северо-западных рубежей","Alexander Nevsky and the defence of the north-west"],
  ["Реформация и абсолютизм в Европе","The Reformation and absolutism in Europe"],
  ["Культура России XVIII века","Russian culture in the 18th century"],
  ["Эпоха Просвещения и революции в Европе и Америке","Enlightenment and revolution in Europe and America"],
  ["Отечественная война 1812 года","Napoleon’s invasion of Russia in 1812"],
  ["Россия в XIX веке: декабристы и Великие реформы","The Decembrists and the Great Reforms in 19th-century Russia"],
  ["Золотой век русской культуры (XIX век)","The Golden Age of Russian culture in the 19th century"],
  ["Россия в начале XX века и Первая мировая война","Russia in the early 20th century and the First World War"],
  ["Революции 1917 года и образование СССР","The revolutions of 1917 and the formation of the USSR"],
  ["Гражданская война и НЭП","The Russian Civil War and the New Economic Policy"],
  ["Вторая мировая война: мировой масштаб","The Second World War as a global conflict"],
  ["От космоса до современной России","From the space age to modern Russia"],
  ["Культура России XX века","Russian culture in the 20th century"],
  ["Все правители России: от Рюрика до наших дней","Rulers of Russia from Rurik to the present"],
  ["Как менялись границы России","How Russia’s borders changed"],
  ["Человек и природа: экологическая ответственность","People, nature and environmental responsibility"],
  ["Деньги и финансовая грамотность","Money and financial literacy"],
  ["Экономика и рынок","The economy and the market"],
  ["Спрос, предложение и рыночная цена","Supply, demand and market prices"],
  ["Производство, фирма и предпринимательство","Production, firms and entrepreneurship"],
  ["Право, правонарушения и ответственность","Law, offences and liability"],
  ["Государство и формы правления","The state and forms of government"],
  ["Права и ответственность несовершеннолетних","The rights and responsibilities of minors"],
  ["Наука, образование и религия","Science, education and religion"],
  ["Типы обществ и общественный прогресс","Types of society and social progress"],
  ["Познание и истина","Knowledge and truth"],
  ["Земля во Вселенной","Earth in the universe"],
  ["Глобус, карта и координаты","Globes, maps and coordinates"],
  ["Гидросфера","The hydrosphere"],
  ["Северная и Южная Америка, Евразия","The Americas and Eurasia"],
  ["Евразия — самый большой материк","Eurasia, the largest continent"],
  ["Страны мира: интерактивная политическая карта","Countries of the world · Interactive political map"],
  ["География России","The geography of Russia"],
  ["Природные зоны России","Russia’s natural zones"],
  ["Мировое хозяйство и научно-техническая революция","The world economy and technological change"],
  ["Глобальные проблемы человечества","Global challenges"],
  ["Увеличительные приборы: лупа и микроскоп","Magnifying glasses and microscopes"],
  ["Размножение растений: семенное и вегетативное","Plant reproduction by seeds and vegetative propagation"],
  ["Выделение и кожа","Excretion and the role of the skin"],
  ["Нервная система и органы чувств","The nervous system and sense organs"],
  ["Эндокринная система и гормоны","The endocrine system and hormones"],
  ["Магнитное поле","Magnetic fields"],
  ["Линзы. Глаз и очки","Lenses, the eye and glasses"],
  ["Солнечная система и Вселенная","The Solar System and the universe"],
  ["Молекулярная физика: газовые законы","Molecular physics and the gas laws"],
  ["Термодинамика: внутренняя энергия и законы","Internal energy and the laws of thermodynamics"],
  ["Электромагнитная индукция и переменный ток","Electromagnetic induction and alternating current"],
  ["Композиция и перспектива","Composition and perspective"],
  ["Портрет: пропорции лица и характер","Portraits · Facial proportions and character"],
  ["Древний мир и Средневековье","Art of the ancient world and the Middle Ages"],
  ["Иконопись Древней Руси","Icon painting in medieval Rus’"],
  ["Импрессионизм и искусство XX века","Impressionism and 20th-century art"],
  ["Русское искусство конца XIX — XX века: от Врубеля до Малевича","Russian art at the turn of the 20th century"],
  ["Театр, кино и фотография как виды искусства","Theatre, cinema and photography"],
  ["Гербы и эмблемы: язык символов","Coats of arms and emblems · The language of symbols"],
  ["Цифровое искусство и дизайн","Digital art and design"],
  ["Опера, балет, мюзикл","Opera, ballet and the musical"],
  ["Великие композиторы мира","Great composers from around the world"],
  ["Духовная музыка и колокольные звоны","Sacred music and bell ringing"],
  ["Гимны, марши и музыка России","Anthems, marches and Russian music"],
  ["Джаз, рок, поп, электронная музыка","Jazz, rock, pop and electronic music"],
  ["Музыка и литература","Music and literature"],
  ["Музыка и живопись","Music and painting"],
  ["Музыка в кино и театре","Music in film and theatre"],
  ["Газ, электричество и вода дома","Gas, electricity and water at home"],
  ["Безопасность в городе: транспорт, метро, лифт, незнакомцы","Urban safety · Public transport, lifts and strangers"],
  ["Безопасность в природе","Staying safe outdoors"],
  ["Поход и автономное выживание","Hiking and wilderness survival"],
  ["Техногенные аварии: химические, радиационные, гидродинамические","Industrial accidents · Chemicals, radiation and dam failures"],
  ["Здоровье и вредные привычки","Health and harmful habits"],
  ["Первая помощь","First aid"],
  ["Кровотечения, переломы, ожоги: первая помощь","First aid for bleeding, fractures and burns"],
  ["Экстремизм: как распознать вербовку","Extremism and how to recognise recruitment tactics"],
  ["Вооружённые Силы России и военная служба","The Russian Armed Forces and military service"],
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
    if (lesson.exam) return SP.examTitle(lesson);
    if (lesson.control) return "Section review: " + SP.i18n.translate(lesson.section);
    if (lesson.id === "pr-final") return "Final subject test";
    if (lesson.id.startsWith("pr-work-")) return "Practice test " + lesson.id.slice(8);
    if (lesson.moduleReview) return lesson.titleEn;
    if (lesson.id.startsWith("pr-grade-")) return `Grade ${lesson.grade} review test`;
    // Resolve the target subject even in search, history and the next-lesson
    // link, where the active page can have a different key or none at all.
    return courseTitleCorrections.get(lesson.title)
      ?? SP.schoolEnglish?.[lesson.subject?.id]?.[lesson.title]
      ?? SP.i18n.revision(lesson.title, lesson.key)
      ?? SP.i18n.translate(lesson.title);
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
    return [...new Set([type, SP.i18n.translate(lesson.section), this.grade(lesson.grade)].filter(Boolean))].join(" · ");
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
  const secs = s.parts.flatMap(p => p.sections);
  // Keep the topics of numbered practice tests stable for existing saves
  // when the recommended path introduces noun cases before adjectives.
  const testOrder = all.slice();
  if (s.id === "russian14") {
    const adj = all.findIndex(l => l.id === "adj14"), decl = all.findIndex(l => l.id === "declension14");
    if (decl >= 0 && adj > decl) [testOrder[decl], testOrder[adj]] = [all[adj], all[decl]];
  }
  for (let k = 0; k < works; k++) {
    const part = testOrder.filter((l, i) => i % works === k);
    const tasks = SP.controlTasks(s, part, Math.min(30, part.length * 2), k);
    lessons.push({
      id: "pr-work-" + (k + 1), practice: true, reviewIds: part.map(l => l.id),
      title: "Контрольная работа № " + (k + 1),
      leadEn: `Test your knowledge of ${SP.courseText.count(part.length, "topic")} from different sections of this subject.`,
      grade: gradeSpan(part),
      lead: `Задания по ${part.length} ${plural(part.length, "теме", "темам", "темам")} из разных разделов предмета — проверь, что помнишь весь курс.`,
      blocks: [
        reviewNote("В работе встретятся темы из разных разделов. Повтори их по карточкам, затем нажми «Завершить урок».",
          "This test covers several sections. Use the cards to review the topics, then select “Finish lesson”."),
        W("cards", { get title() { return SP.courseText.english ? "Review the topics on this test" : "Темы этой работы · нажми, чтобы вспомнить"; }, get cards() { return part.map(l => [SP.courseText.title(l), SP.courseText.lead(l) || l.section]); } }),
      ],
      tasks,
    });
  }
  // The school timetable for 2026/27 starts social studies in Grade 9.
  // Keep the three former revision records as focused reviews. No progress
  // is lost and no obsolete school year is presented as mandatory.
  if (s.id === "social") {
    const sets = [
      ["Человек и общение","People and communication","intro human activity family communication finance"],
      ["Нормы и общество","Social norms and society","morality nature-man economy culture rights law"],
      ["Экономика и потребитель","Economics and consumers","society supply-demand firm taxes-budget inflation consumer-rights"]
    ];
    sets.forEach(([ru,en,ids],i) => {
      const topics = ids.split(" ").map(id=>all.find(l=>l.id===id));
      const tasks = SP.controlTasks(s, topics, topics.length*2, 6+i);
      lessons.push({
        id:"pr-grade-"+(6+i), practice:true, moduleReview:true, reviewIds:topics.map(l=>l.id),
        grade:"9", title:"Повторение. "+ru, titleEn:"Review · "+en,
        lead:"Сопоставь знакомые ситуации с понятиями из этих шести тем.",
        leadEn:"Use ideas from these six topics to interpret everyday situations.",
        blocks:[W("cards",{get title() { return SP.courseText.english ? "Review the topics on this test" : "Темы этой работы · нажми, чтобы вспомнить"; }, get cards() { return topics.map(l => [SP.courseText.title(l),SP.courseText.lead(l) || l.section]); }})],
        tasks,
      });
    });
  }
  // 1.5: годовые контрольные — темы, которые начинают изучать в этом классе (класс без 3 тем пропускается)
  const [gmin, gmax] = SP.gradeRange(s.grades);
  if (gmax > gmin) for (let g = gmin; g <= gmax; g++) {
    const ls = all.filter(l => SP.gradeRange(l.grade)[0] === g);
    if (ls.length < 3) continue;
    const tasks = SP.controlTasks(s, ls, Math.min(30, ls.length * (ls.length > 12 ? 1 : 2)), g);
    lessons.push({
      id: "pr-grade-" + g, practice: true, reviewIds: ls.map(l => l.id),
      title: "Контрольная за " + g + " класс",
      leadEn: `Review ${SP.courseText.count(ls.length, "topic")} introduced in Grade ${g} with ${SP.courseText.count(tasks.length, "question")}.`,
      grade: String(g),
      lead: `Темы, которые начинают изучать в ${g} классе, — ${ls.length} ${plural(ls.length, "тема", "темы", "тем")}, ${tasks.length} ${plural(tasks.length, "задание", "задания", "заданий")}.`,
      blocks: [
        reviewNote(`Повтори темы за ${g} класс по карточкам. Нажми «Завершить урок», чтобы перейти к заданиям. Для зачёта ответь верно на все вопросы.`,
          `Review the Grade ${g} topics on the cards. Select “Finish lesson” to open the exercises. Answer all questions correctly to pass.`),
        W("cards", { get title() { return SP.courseText.english ? "Review the Grade " + g + " topics" : "Темы " + g + " класса · нажми, чтобы вспомнить"; }, get cards() { return ls.map(l => [SP.courseText.title(l), SP.courseText.lead(l) || l.section]); } }),
      ],
      tasks,
    });
  }
  // итоговая: по заданию на тему, но не больше 40 — темы берутся равномерно по всему курсу
  const pool = all.length > 40 ? Array.from({ length: 40 }, (x, i) => all[Math.floor(i * all.length / 40)]) : all;
  const finalTasks = SP.controlTasks(s, pool, pool.length, 0);
  lessons.push({
    id: "pr-final", practice: true, reviewIds: pool.map(l => l.id),
    title: "Итоговая контрольная по предмету",
    leadEn: `Take the final test with ${SP.courseText.count(finalTasks.length, "question")} covering the subject.`,
    grade: gradeSpan(all),
    lead: `Проверь, как связаны темы разных разделов. В работе ${finalTasks.length} ${plural(finalTasks.length, "задание", "задания", "заданий")}.`,
    blocks: [
      { b:"note", native:true, get title() { return SP.courseText.english ? "Final review" : "Перед началом"; }, get text() { return SP.courseText.english ? "This test draws on several sections. Use the topic list to revisit a lesson before you start." : "В работе встретятся вопросы из разных разделов. Перед началом можно открыть нужный урок в списке тем."; } },
      W("tree", {
        get title() { return SP.courseText.english ? "Review by section" : "Повторение по разделам"; },
        root:{ t:s.title, c:secs.map(sec => ({
          t:sec.title, topics:()=>sec.lessons.filter(l=>!l.control && !l.exam && !l.practice)
        })) }
      }),
    ],
    tasks: finalTasks,
  });
  for (const ex of SP.EXAMS.filter(e => e.subject === s.id)) {
    lessons.push({ id: ex.id, exam: ex, title: ex.title, grade: ex.grade || (ex.kind === "ОГЭ" ? "9" : "11"), blocks: [], tasks: ex.tasks });
  }
  return { title: "Практика", id: "practice", noControl: true, practice: true, lessons };
};
