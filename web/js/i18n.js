"use strict";

(() => {
  let catalog = Object.assign(window.SPECTRUM_EN, {
    "Что течёт по проводам и почему лампочка светит.": "What flows through a wire, and why does a light bulb glow?",
    "Электрическая цепь · закон Ома": "Electric circuit · Ohm’s law",
    "Ток в цепи: чем больше сила тока, тем ярче лампа": "Current in a circuit · A larger current makes the bulb glow brighter",
    "Цепь разомкнута — тока нет": "The circuit is open. No current flows.",
    "Величина": "Quantity",
    "Обозначение": "Symbol",
    "Единица": "Unit",
    "Прибор": "Instrument",
    "Сила тока": "Electric current",
    "амперметр (последовательно)": "ammeter (in series)",
    "вольт (В)": "volt (V)",
    "вольтметр (параллельно)": "voltmeter (in parallel)",
    "ом (Ом)": "ohm (Ω)",
    "омметр": "ohmmeter",
    "ватт (Вт)": "watt (W)",
    "Вт": "W",
    "ампер": "ampere",
    "вольт": "volt",
    "ом": "ohm",
    "ватт": "watt",
    "Закон Ома": "Ohm’s law",
    "**Закон Ома для участка цепи**: I = U / R. Ток тем больше, чем больше напряжение, и тем меньше, чем больше сопротивление.": "**Ohm’s law** gives the current in a circuit as I = U / R. For a fixed resistance, increasing the voltage increases the current. For a fixed voltage, increasing the resistance reduces the current.",
    "ток одинаковый: I = I₁ = I₂": "the same current flows through each component (I = I₁ = I₂)",
    "напряжения складываются": "the voltage drops add up",
    "перегорит одна лампа — погаснут все (старая гирлянда)": "if one bulb burns out, all the lights go out, as in older strings of lights",
    "напряжение одинаковое": "the voltage is the same across each branch",
    "токи складываются": "the branch currents add up",
    "так подключены приборы в квартире": "household appliances are connected this way",
    "U = 12 В, R = 4 Ом. Сила тока (А)?": "U = 12 V, R = 4 Ω. What is the current in amperes?",
    "I = 2 А, R = 5 Ом. Напряжение (В)?": "I = 2 A, R = 5 Ω. What is the voltage in volts?",
    "Соотнеси величину и единицу.": "Match each quantity to its unit.",
    "Как подключают вольтметр?": "How should a voltmeter be connected?",
    "Как соединены приборы в квартире?": "How are household appliances connected?",
    "последовательно": "in series",
    "Нажми на элемент слева, затем на подходящий справа. Повторный клик отменяет пару.": "Select an item on the left, then its match on the right. Select either item again to undo the match.",
    "МАТЕРИАЛ": "LESSON NOTES",
    "Дочитал до конца? Впереди __SP0__ __SP1__.": "Ready to practice? Exercises ahead: __SP0__.",
    "Настройки": "Settings",
    "Параметры программы.": "Application preferences.",
    "Для разработчика": "Developer tools",
    "Язык программы": "Application language",
    "Назад": "Back",
    "Назад (Esc)": "Back (Esc)",
    "Гость": "Guest",
    "Прогресс": "Progress",
    "Справочник": "Reference",
    "Глобус": "Globe",
    "О программе": "About",
    "Базовый курс": "Core curriculum",
    "Высший курс": "Higher education",
    "Вузовские дисциплины и практикумы": "University subjects and practical exercises",
    "Профильный курс": "Specialized courses",
    "Другое": "Other courses",
    "Режимы": "Game modes",
    "Викторина, числовая аркада и кроссворды": "Trivia, a maths arcade game and crosswords",
    "Будут удалены результаты уроков, контрольных и экзаменов, прогресс в играх, имя и пройденные знакомства с Иннокентием. Отменить это действие нельзя.": "This will erase your lesson, test and exam results, game progress, name and completed tours with Innokenty. This cannot be undone.",
    "Школьная программа для 1–11 классов": "School curriculum for grades 1–11",
    "Spectrum ориентирован на российские образовательные стандарты (ФГОС). Учиться можно на русском и английском языках. Прогресс сохраняется на твоём компьютере. Зелёная рамка отмечает уроки, пройденные без ошибок, красная — уроки с ошибками.": "Spectrum follows Russian educational standards (FGOS). You can study in Russian or English. Progress is saved on your computer. A green border marks lessons completed without mistakes. A red border marks lessons with mistakes.",
    "Начальная школа": "Primary school",
    "Средние и старшие классы": "Middle and high school",
    "есть ошибки — попробуй ещё раз": "Needs review — try again",
    "Ничего не найдено.": "No results found.",
    "Европа": "Europe", "Азия": "Asia", "Африка": "Africa",
    "Антарктида": "Antarctica", "Австралия и Океания": "Australia and Oceania",
    "От Рюрика до наших дней · нажми на карточку": "From Rurik to the present · Select a card",
    "От Древнего Египта до наших дней · нажми на карточку": "From ancient Egypt to the present · Select a card",
    "Древняя Русь (IX–XII вв.)": "Early Rus’ (9th–12th centuries)",
    "Раздробленность и Северо-Восточная Русь (XII–XIII вв.)": "Fragmentation and northeastern Rus’ (12th–13th centuries)",
    "Московское княжество и Русское государство (XIII–XVI вв.)": "The Principality of Moscow and the Russian state (13th–16th centuries)",
    "Смутное время (1598–1613)": "Time of Troubles (1598–1613)",
    "Династия Романовых: XVII век": "The Romanovs in the 17th century",
    "Российская империя (1721–1917)": "Russian Empire (1721–1917)",
    "Революция и СССР (1917–1991)": "Revolution and the USSR (1917–1991)",
    "Российская Федерация (с 1991)": "Russian Federation (since 1991)",
    "скоро": "Coming soon",
    "ОБРАЗОВАНИЕ ДОЛЖНО БЫТЬ": "LEARNING SHOULD BE",
    "ИНТЕРЕСНЫМ!": "ENGAGING!",
    "полноэкранный режим": "Fullscreen",
    "назад": "back",
    "▶ __SP0__": "▶ __SP0__",
    "РУССКИЙ СЛОВАРЬ": "RUSSIAN DICTIONARY",
    "АНГЛО-РУССКИЙ СЛОВАРЬ": "ENGLISH–RUSSIAN DICTIONARY",
    "Мелодия": "Melody",
    "Соотнеси вопрос и ответ.": "Match each question to its answer.",
    "Соотнеси понятие и его объяснение.": "Match each term with its explanation.",
    "Соотнеси левую и правую колонки (из разных тем раздела).": "Match the items from different topics in this section.",
    "Соотнеси слово и перевод.": "Match each word with its translation.",
    "Верно или неверно? (утверждения из разных тем раздела)": "Decide whether each statement is true or false.",
    "Расставь события в хронологическом порядке (от раннего к позднему).": "Arrange the events from earliest to latest.",
    "Линейная функция y = kx + b": "Linear function y = kx + b",
    "Таблица Менделеева: как её читать": "How to read the periodic table",
    "I = ширина · высота · i": "I = width · height · i",
    "Максимальный пульс ≈ __SP0__": "Maximum heart rate ≈ __SP0__",
    "уд/мин (__SP0__) →": "bpm (__SP0__) →",
    "Учимся сравнивать числа знаками >, < и = и узнавать, на сколько одно число больше другого.": "Learn to compare numbers using >, < and = and find how much larger one number is than another.",
    "Нил (≈ 6650 км) или Амазонка — спорят учёные": "The Nile (about 6,650 km) or the Amazon. Scientists disagree.",
    "приписываем два нуля": "append two zeros",
    "Внутри компьютера — миллиарды крошечных переключателей (": "Inside a computer are billions of tiny switches (",
    "транзисторов": "transistors",
    "). У каждого два состояния: ток есть (": "). Each has two states: current flows (",
    "— наука о прошлом человечества. Она рассказывает, как жили люди, как появлялись и исчезали": "is the study of humanity’s past. It explores how people lived, how",
    "государства": "states",
    ", кто правил ими и почему мир стал таким, каким мы его видим.": "rose and fell, who ruled them, and how the world became what it is today.",
    "— А. С. Пушкин": "— Alexander Pushkin",
    "Реши: __SP0__": "Solve: __SP0__",
    "Чему равно __SP0__?": "What is __SP0__?",
    "Вычисли уголком: __SP0__": "Use long division: __SP0__",
    "__SP0__ сот.": "__SP0__ hundreds",
    "__SP0__ дес.": "__SP0__ tens",
    "__SP0__ ед.": "__SP0__ ones",
    "__SP0__ мин": "__SP0__ min",
    "см. в титрах": "see the credits",
    "Учебные материалы составлены на основе школьных учебников, входящих в федеральный перечень, и открытых источников; ссылки на источники приведены в каждом уроке в окне «Материал». Репродукции картин —": "The learning materials draw on school textbooks from the federal list and publicly available sources. Source links are available under Material in each lesson. Art reproductions are from",
    "Карта: NASA Blue Marble и Natural Earth (общественное достояние); движок карты — Leaflet (BSD-2). Фото — Wikimedia Commons, автор и лицензия указаны под каждым снимком.": "Map imagery: NASA Blue Marble and Natural Earth (public domain). Map engine: Leaflet (BSD-2). Photographs: Wikimedia Commons. The creator and license are shown under each image.",
    "Вычисли в столбик: __SP0__": "Calculate using the column method: __SP0__",
    "Машина едет со скоростью __SP0__ км/ч. Какое расстояние она проедет за __SP1__ ч?": "A car is travelling at __SP0__ km/h. How far will it travel in __SP1__ hours?",
    "Восстанови правильный порядок.": "Put the items in the correct order.",
    "К какой группе относится __SP0__?": "Which group does __SP0__ belong to?",
    "К какому отделу относится __SP0__?": "Which division does __SP0__ belong to?",
    "Какую функцию выполняет __SP0__?": "What is the function of __SP0__?",
    "Интерактивные образовательные курсы · версия __SP0__": "Interactive educational courses · version __SP0__"
  });
  const cyrillic = /[\u0400-\u04ff]/;
  const equationSigns = /[=≠≤≥≈]/g;
  const relationSignature = value => (value.match(equationSigns) || []).join("");
  let folded, templates;
  const escape = s => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const counts = [
    [/урок(?:ов|а)?/, "lesson", "lessons"],
    [/задани(?:е|я|й)/, "task", "tasks"],
    [/балл(?:ов|а)?/, "point", "points"],
    [/мест(?:о|а)?/, "place", "places"],
    [/слов(?:о|а)?/, "word", "words"],
    [/страниц(?:а|ы)?/, "page", "pages"]
  ].map(([ending, one, many]) => [
    new RegExp("(^|[·(]\\s*)([\\d,.]+)\\s+" + ending.source + "(?![а-яё])", "g"), one, many
  ]);
  // Индексы английского словаря не требуются при запуске на русском языке.
  function prepareEnglish() {
    if (folded) return;
    // Поздние правки имеют приоритет. Не держим вторую копию всего словаря.
    const base = SP.englishCatalog();
    Object.setPrototypeOf(base, null);
    window.SPECTRUM_EN = catalog = Object.assign(base, catalog);
    folded = new Map();
    const patterns = [];
    for (const source of Object.keys(catalog)) {
      folded.set(source.toLowerCase(), catalog[source]);
      // A caption can be a fragment of a larger template and start at any index.
      if (/__SP\d+__/.test(source)) patterns.push([source, catalog[source]]);
    }
    templates = patterns
    .map(([source, target]) => {
      const positions = [];
      const parts = source.split(/__SP(\d+)__/);
      const pattern = parts.map((part, i) => {
        if (!(i % 2)) return escape(part);
        positions.push(Number(part));
        return "(.+?)";
      }).join("");
      const literals = parts.filter((_, i) => !(i % 2));
      const anchor = literals.reduce((longest, literal) => literal.length > longest.length ? literal : longest, "");
      return { pattern: new RegExp("^" + pattern + "$", "s"), positions, target, anchor,
        specificity: literals.join("").length };
    }).sort((a, b) => b.specificity - a.specificity);
  }
  const attrs = ["title", "aria-label", "placeholder", "alt", "label", "data-tip"];
  const ignored = "script, style, .math, .mono, .mw, [contenteditable], [translate=no]";
  const originals = new WeakMap();
  let language = "ru";

  // A Russian spelling example is meaningful only in its course. Never apply
  // these short dictionary entries to a map, a unit or an unrelated subject.
  const primaryKeys = new Set(["russian.sounds", "russian.consonants", "russian.unstressed", "russian.signs"]);
  function revision(source, key = SP.app?.current?.()?.params?.key) {
    const subject = SP.lessonIndex?.[key]?.subject?.id;
    const entry = window.SPECTRUM_SCHOOL_REVIEW_EN?.[subject]?.[source];
    if (typeof entry === "string") return entry;
  }
  function courseEntry(source) {
    const route = SP.app?.current?.();
    const key = route?.params?.key || "";
    // The formula index reuses original rows outside the lesson route. Only
    // inherit an unambiguous reading from the quantitative subjects here.
    if (route?.page === "ref" && source.length >= 10) {
      let candidate;
      for (const id of ["math14","math511","informatics","physics","chemistry"]) {
        const label = window.SPECTRUM_SCHOOL_REVIEW_EN?.[id]?.[source];
        if (typeof label !== "string") continue;
        if (candidate && candidate !== label) { candidate = null; break; }
        candidate = label;
      }
      if (candidate) return candidate;
    }
    const revised = SP.schoolEnglish?.[SP.lessonIndex?.[key]?.subject?.id]?.[source];
    if (typeof revised === "string") return revised;
    const entry = revision(source, key);
    if (entry !== undefined) return entry;
    if (key.startsWith("informatics.") && Object.hasOwn(window.SPECTRUM_CODE_FILES_EN || {}, source))
      return window.SPECTRUM_CODE_FILES_EN[source];
    if (!key.startsWith("russian") || !["lesson", "tasks", "result"].includes(route?.page)) return;
    const primary = key.startsWith("russian14.") || primaryKeys.has(key);
    if (primary && Object.hasOwn(window.SPECTRUM_PRIMARY_EN, source)) return window.SPECTRUM_PRIMARY_EN[source];
    const upper = window.SPECTRUM_RUSSIAN_EN;
    if (upper && Object.hasOwn(upper, source)) return upper[source];
    if (/^[А-Яа-яЁё]$/.test(source)) return source;
  }

  function english(text, depth = 0) {
    if (!text || !cyrillic.test(text)) return text;
    const source = text.trim();
    // Generated practice dates vary between sessions and need no catalogue entry.
    const date = source.match(/^(\d+(?:[–-]\d+)?)\s*(?:гг?\.\s*)?(до\s+)?н\.\s*э\.$/i);
    if (date) return text.replace(source, date[1] + (date[2] ? " BCE" : " CE"));
    const scoped = courseEntry(source);
    if (scoped !== undefined) return text.replace(source, () => scoped);
    const normalized = source.replace(/\s+/g, " ");
    // Число с электрической единицей на схеме или ползунке. Отдельные буквы А и В могут быть метками.
    if (SP.measurements && /^\d+(?:[.,]\d+)?\s*(?:В|Вт|Ом|А)$/.test(source)) return SP.measurements.numberUnits(text);
    let translated = catalog[source] || catalog[normalized] || folded.get(normalized.toLowerCase());
    if ((!translated || cyrillic.test(translated)) && source.includes("Wikimedia Commons")) {
      const attribution = (translated || source).replace(/Автор:/g, "Creator:")
        .replace(/общественное достояние/gi, "Public domain")
        .replace(/см\. в титрах/gi, "see the credits")
        .replace(/запись — Wikimedia Commons/g, "recording from Wikimedia Commons");
      if (attribution !== source) translated = attribution;
    }
    if (!translated && depth < 3) for (const { pattern, positions, target, anchor } of templates) {
      if (!normalized.includes(anchor)) continue;
      const match = pattern.exec(normalized);
      if (!match) continue;
      translated = target.replace(/__SP(\d+)__/g, (token, n) => {
        const index = positions.indexOf(Number(n));
        return index < 0 ? token : english(match[index + 1], depth + 1);
      });
      break;
    }
    if (!translated) {
      const year = /^(\d{3,4})\s+год(?:а)?$/.exec(source);
      translated = year ? year[1] : counts.reduce((value, [pattern, one, many]) =>
        value.replace(pattern, (_, prefix, amount) => prefix + amount + " " + (amount === "1" ? one : many)), source);
      if (translated !== source) translated = translated.replace(/ \+ контрольный$/, " + review test");
      else if (depth < 3 && /\s+—\s+/.test(source)) {
        translated = source.split(/(\s+—\s+)/).map((part, i) => i % 2 ? part : english(part, depth + 1)).join("");
      }
    }
    if (depth < 3 && cyrillic.test(translated)) {
      translated = translated.replace(/[«“]([^«»“”]+)[»”]/g, (quoted, part) =>
        quoted.replace(part, () => english(part, depth + 1)));
    }
    const relations = relationSignature(source);
    if (relations && relationSignature(translated) !== relations) translated = source;
    if (relations || /[A-Za-z]{2,}/.test(translated)) {
      translated = SP.measurements?.numberUnits(translated) ?? translated;
    }
    return text.replace(source, () => translated);
  }

  function localize(node, field, current, write) {
    let fields = originals.get(node);
    const previous = fields?.[field];
    const original = previous?.translated === current ? previous.original : current;
    const translated = language === "en" ? english(original) : original;
    if (translated === current) return;
    if (!fields) originals.set(node, fields = Object.create(null));
    fields[field] = { original, translated };
    write(translated);
  }

  function render(root) {
    if (root.nodeType === Node.TEXT_NODE) {
      const parent = root.parentElement;
      if (!parent || parent.tagName === "TEXTAREA" || parent.closest(ignored)) return;
      if (parent.tagName === "OPTION" && !parent.hasAttribute("value")) {
        parent.value = parent.value;
      }
      localize(root, "text", root.data, value => { root.data = value; });
      return;
    }
    if (root.nodeType !== Node.ELEMENT_NODE || root.closest(ignored)) return;
    for (const attr of attrs) localize(root, attr, root.getAttribute(attr), value => root.setAttribute(attr, value));
    for (const child of root.childNodes) render(child);
  }

  SP.i18n = {
    courseEntry,
    revision,
    get language() { return language; },
    get locale() { return language === "en" ? "en-US" : "ru-RU"; },
    get label() { return language === "en" ? "English" : "Русский"; },
    get languageExercise() {
      return /^(russian|literature|english)/.test(SP.app.current()?.params.key || "");
    },
    translate: text => language === "en" ? english(text) : text,
    translatedAnswer(text) {
      return this.languageExercise ? text : this.translate(text);
    },
    start() {
      let saved;
      try { saved = localStorage.getItem("spectrum.language"); } catch { }
      const initial = window.__SPECTRUM_LANG || saved || "ru";
      this.set(initial);
      new MutationObserver(records => {
        if (language === "ru") return;
        for (const record of records) {
          if (record.type === "childList") record.addedNodes.forEach(render);
          else render(record.target);
        }
      }).observe(document.body, {
        subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: attrs
      });
    },
    set(next) {
      language = next === "en" ? "en" : "ru";
      if (language === "en") prepareEnglish();
      document.documentElement.lang = language;
      render(document.body);
    },
    toggle() {
      this.set(language === "en" ? "ru" : "en");
      if (SP.host.ok) SP.host.send({ type: "setLanguage", value: language });
      else try { localStorage.setItem("spectrum.language", language); } catch { }
      SP.app.render();
      document.querySelector("[data-setting=language]")?.focus({ preventScroll: true });
    },
    render(root) { if (language === 'en') render(root); }
  };
})();
