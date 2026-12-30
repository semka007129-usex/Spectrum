/* ==========================================================================
   Справочник (главное меню): сокращения, формулы, словари, правители,
   живой мир, карта мира, таблица Менделеева.
   ========================================================================== */
"use strict";

// Names and prose that require historical terminology rather than machine translation.
const referenceEnglish = {
  "Математика": "Mathematics", "Информатика": "Computer Science",
  "География": "Geography", "Физика": "Physics", "Химия": "Chemistry",
  "м": "m", "с": "s", "Н": "N", "А": "A", "Дж": "J", "Кл": "C",
  "Вт": "W", "Ом": "Ω", "Н·м": "N·m", "м/с": "m/s", "Гц": "Hz",
  "дптр": "D", "моль": "mol",
  "Скорпион II": "Scorpion II", "Ден": "Den", "Хасехемуи": "Khasekhemwy",
  "Джосер": "Djoser", "Снофру": "Sneferu", "Нармер": "Narmer",
  "Хуфу (Хеопс)": "Khufu (Cheops)", "Хафра (Хефрен)": "Khafre (Chephren)",
  "Менкаура (Микерин)": "Menkaure (Mycerinus)", "Сахура": "Sahure",
  "Эанатум": "Eannatum", "Нарам-Син": "Naram-Sin", "Пепи II": "Pepi II",
  "Гудеа": "Gudea", "Ур-Намму": "Ur-Nammu", "Сенусерт III": "Senusret III",
  "Аменемхет III": "Amenemhat III", "Хаммурапи": "Hammurabi",
  "Хатшепсут": "Hatshepsut", "Эхнатон": "Akhenaten", "Тутанхамон": "Tutankhamun",
  "Рамсес II": "Ramesses II", "Тахарка": "Taharqa", "Ашшурбанапал": "Ashurbanipal",
  "Дарий I": "Darius I", "Ашока": "Ashoka", "Цинь Шихуанди": "Qin Shi Huang",
  "Гай Юлий Цезарь": "Gaius Julius Caesar", "Траян": "Trajan", "Ираклий I": "Heraclius",
  "Кинич-Ханааб-Пакаль I": "K'inich Janaab' Pakal I", "Сюань-цзун": "Xuanzong",
  "Ирина Афинская": "Irene of Athens", "Сага": "Emperor Saga", "Феофил": "Theophilos",
  "Тай-цзу (династия Сун)": "Taizu of Song", "Василий II Болгаробойца": "Basil II the Bulgar Slayer",
  "Кнуд Великий": "Cnut the Great", "Константин IX Мономах": "Constantine IX Monomachos",
  "Вильгельм I Завоеватель": "William I the Conqueror", "Фридрих I Барбаросса": "Frederick I Barbarossa",
  "Саладин": "Saladin", "Минамото-но Ёритомо": "Minamoto no Yoritomo", "Хубилай": "Kublai Khan",
  "Осман I": "Osman I", "Хунъу": "Hongwu Emperor", "Тимур (Тамерлан)": "Timur (Tamerlane)",
  "Ядвига Анжуйская": "Jadwiga of Poland", "Ицкоатль": "Itzcoatl", "Пачакутек": "Pachacuti",
  "Елизавета I": "Elizabeth I of England", "Нзинга Мбанди": "Nzinga Mbande", "Канси": "Kangxi Emperor",
  "Жан-Жак Дессалин": "Jean-Jacques Dessalines", "Симон Боливар": "Simón Bolívar",
  "Виктория": "Queen Victoria", "Мэйдзи": "Emperor Meiji", "Сунь Ятсен": "Sun Yat-sen",
  "Сукарно": "Sukarno", "Елизавета II": "Elizabeth II", "Нарухито": "Naruhito",
  "Владимир Зеленский": "Volodymyr Zelenskyy", "Карл III": "Charles III",
  "Хавьер Милей": "Javier Milei", "Прабово Субианто": "Prabowo Subianto",
  "Рюрик": "Rurik", "Олег Вещий": "Oleg the Prophet", "Игорь Старый": "Igor of Kyiv",
  "Ольга": "Olga of Kyiv", "Владимир I Святославич (Красное Солнышко)": "Vladimir I Sviatoslavich (the Radiant Sun)",
  "Всеволод Большое Гнездо": "Vsevolod the Big Nest", "Даниил Московский": "Daniel of Moscow",
  "Василий II Тёмный": "Vasily II the Blind", "Иван IV Грозный": "Ivan IV the Terrible",
  "Фёдор I Иоаннович": "Feodor I Ivanovich", "Семибоярщина": "Seven Boyars",
  "Алексей Михайлович Тишайший": "Alexis of Russia", "Екатерина I": "Catherine I of Russia",
  "Пётр II": "Peter II of Russia", "Екатерина II Великая": "Catherine II the Great",
  "Павел I": "Paul I of Russia",
  "Временное правительство (Г. Е. Львов, А. Ф. Керенский)": "Russian Provisional Government (Georgy Lvov and Alexander Kerensky)",
  "В. И. Ленин": "Vladimir Lenin", "И. В. Сталин": "Joseph Stalin",
  "Н. С. Хрущёв": "Nikita Khrushchev", "Л. И. Брежнев": "Leonid Brezhnev",
  "Ю. В. Андропов": "Yuri Andropov", "К. У. Черненко": "Konstantin Chernenko",
  "М. С. Горбачёв": "Mikhail Gorbachev", "Б. Н. Ельцин": "Boris Yeltsin",
  "В. В. Путин": "Vladimir Putin", "Д. А. Медведев": "Dmitry Medvedev",
  "император": "Emperor", "императрица": "Empress", "царь": "Tsar",
  "фараон Древнего Египта": "Pharaoh of ancient Egypt",
  "царь Древнего Египта": "King of ancient Egypt",
  "царь Верхнего Египта": "King of Upper Egypt",
  "неизвестный мастер": "Unknown maker", "неизвестный художник": "Unknown artist",
  "Неизвестный художник": "Unknown artist", "Неизвестный автор": "Unknown creator",
  "общественное достояние": "Public domain", "превью кадрировано": "Thumbnail cropped",
  "миниатюра кадрирована": "Thumbnail cropped", "фотограф неизвестен": "Photographer unknown",
  "фото Метрополитен-музея": "Photograph by the Metropolitan Museum of Art",
  "Метрополитен-музей": "Metropolitan Museum of Art",
  "Золотой солид Ираклия, фото Classical Numismatic Group, Inc. (cngcoins.com)": "Gold solidus of Heraclius, photo by Classical Numismatic Group, Inc. (cngcoins.com)",
  "Сюй Чжунхэ, копия портрета Янь Либэня эпохи Мин, Национальный дворцовый музей, Тайбэй": "Xu Zhonghe, Ming-dynasty copy of a portrait by Yan Liben, National Palace Museum, Taipei",
  "Позднее изображение из сборника «Ушуан пу», ок. 1690": "Later depiction from the Wu Shuang Pu, c. 1690",
  "Серебряный пенни Альфреда, фото Classical Numismatic Group, Inc. (cngcoins.com)": "Silver penny of Alfred, photo by Classical Numismatic Group, Inc. (cngcoins.com)",
  "Каппенбергский реликварий, предположительно портрет Фридриха I, фото Montecappio": "Cappenberg reliquary, possibly a portrait of Frederick I, photo by Montecappio",
  "Реконструкция М. М. Герасимова, фото Shakko": "Reconstruction by M. M. Gerasimov, photo by Shakko",
  "Рисунок из «Кодекса Мендосы», Бодлианская библиотека": "Illustration from the Codex Mendoza, Bodleian Library",
  "Камаледдин Бехзад (атрибуция), музей Топкапы": "Attributed to Kamal al-Din Behzad, Topkapı Palace Museum",
  "Рисунок из «Кодекса Мендосы»": "Illustration from the Codex Mendoza",
  "Мастер круга Тициана, Музей истории искусств, Вена": "Artist from Titian's circle, Kunsthistorisches Museum, Vienna",
  "Неизвестный придворный художник династии Цин, музей Гугун": "Unknown Qing court painter, Palace Museum",
  "Шанхайское фотоателье «Боэр» (上海波尔照相馆)": "Bo'er Photography Studio, Shanghai (上海波尔照相馆)",
  "Владимир Смирнов / ТАСС": "Vladimir Smirnov / TASS",
  "Саймон Доусон / Даунинг-стрит, 10": "Simon Dawson / 10 Downing Street",
  "**Указ о престолонаследии** (по мужской линии); «Манифест о трёхдневной барщине» (1797); Итальянский и Швейцарский походы Суворова; убит заговорщиками-гвардейцами.":
    "He established rules of succession that gave priority to the male line. His 1797 Manifesto on Three-Day Corvée called for peasants to work for their landlords no more than three days a week and forbade compulsory labour on Sundays. Alexander Suvorov led military campaigns in Italy and Switzerland during his reign. Paul was assassinated by conspirators from the Imperial Guard.",
  "Основал IV династию. При нём строились пирамиды в Мейдуме и Дахшуре. Две дахшурские пирамиды, Ломаная и Красная, показывают, как египетские мастера переходили от ступенчатых сооружений к пирамидам с ровными гранями.":
    "Sneferu founded the Fourth Dynasty. His reign saw pyramid building at Meidum and Dahshur. The Bent and Red Pyramids at Dahshur show how Egyptian builders moved from stepped structures to smooth-sided pyramids."
};

function referenceText(text) {
  if (!text || SP.i18n.language !== "en") return text;
  return referenceEnglish[text] || SP.i18n.translate(text);
}

// Practice uses the same translated names as the portrait cards.
SP.rulerNames = values => {
  if (SP.i18n.language !== "en") return values;
  const byName = new Map(SP.RULERS.flatMap(era => era.list.map(([name, , , , , en]) => [name, en?.name])));
  return values.map(name => referenceText(byName.get(name) || name));
};

function reignYears(years) {
  if (SP.i18n.language !== "en") return years;
  return years.replace(/^ок\. /, "c. ")
    .replace(/начало ([IVXLCDM]+) в\./, (_, century) => "Early " + englishCentury(century))
    .replace(/ (?:гг?\. )?до н\. э\./g, " BCE").replace(/ гг?\. н\. э\./g, " CE").replace(/ гг?\./g, "")
    .replace(/, регент с (\d+) года/, ", regent from $1")
    .replace(/, глава военной администрации с (\d+) года/, ", head of the military government from $1")
    .replace(/, сохранял влияние до (\d+)/, ", remained influential until $1")
    .replace(/\(диктатуры с перерывами\)/, "(intermittent dictatorships)")
    .replace(/\(самостоятельно с (\d+)\)/, "(ruled independently from $1)")
    .replace(/\(Киев\)/, "(Kyiv)").replace(/март–октябрь/, "March–October")
    .replace(/\b(\d{4}) и (\d{4})/, "$1 and $2").replace(/(^|, )с (\d+)/g, "$1since $2");
}

function englishCentury(roman) {
  const values = { I: 1, V: 5, X: 10, L: 50, C: 100, D: 500, M: 1000 };
  const n = [...roman].reduce((sum, digit, i) => sum + (values[digit] < values[roman[i + 1]] ? -values[digit] : values[digit]), 0);
  const suffix = n % 100 >= 11 && n % 100 <= 13 ? "th" : ({ 1: "st", 2: "nd", 3: "rd" }[n % 10] || "th");
  return `${n}${suffix} century`;
}

function portraitCredit(credit) {
  if (!credit || SP.i18n.language !== "en") return credit;
  const translatedParts = referenceText(credit).split(/\s*\s[·–-]\s\s*/);
  const originalParts = credit.split(" · ");
  return originalParts.map((part, i) => {
    const photographed = part.match(/^фото\s*:?\s*(.+)$/i);
    if (photographed && !/[А-Яа-яЁё]/.test(photographed[1])) return "Photo by " + photographed[1];
    const translated = referenceText(part);
    if (/[А-Яа-яЁё]/.test(translated) && translatedParts.length === originalParts.length) {
      return translatedParts[i];
    }
    return translated;
  }).join(" · ");
}

function rulerCards(heading, groups) {
  const box = SP.wbox(heading);
  for (const [era, rulers] of groups) {
    box.append(el("h3", { class: "rl-era", text: era }));
    box.append(el("div", { class: "rl-grid" }, rulers.map(({ name, years, title, image, thumbnail, description, position, credit, source }) => {
      name = referenceText(name);
      years = reignYears(years);
      title = referenceText(title);
      const placeholder = () => el("div", { class: "rl-ph", text: name[0] });
      const portrait = image ? el("img", {
        src: thumbnail || image, alt: "", loading: "lazy", style: position && { objectPosition: position },
        onerror: e => e.target.replaceWith(placeholder()),
      }) : placeholder();
      return el("button", {
        class: "rl-card",
        onclick: () => SP.detail(name, `${years} · ${title}`, image && [image, portraitCredit(credit), source], referenceText(description)),
      }, portrait, el("div", null, el("b", { text: name }), el("small", { text: years })));
    })));
  }
  return box;
}

/** Правители России: карточки по эпохам (используется и в уроке истории) */
SP.W.rulers = function (o) {
  const groups = SP.RULERS.map(({ era, list }) => [era, list.map(([name, years, title, image, description, english]) => ({
    name, years, title, image, description, ...(SP.i18n.language === "en" && english),
  }))]);
  return rulerCards(o && o.title || "Правители России · нажми на карточку", groups);
};

/** Лидеры эпох: век определяется по году начала правления. */
function worldRulerCards() {
  const groups = new Map();
  for (const ruler of SP.worldRulers.slice().sort((a, b) => a.year - b.year)) {
    const century = SP.toRoman(Math.ceil(Math.abs(ruler.year) / 100));
    const era = SP.i18n.language === "en" ?
      englishCentury(century) + (ruler.year < 0 ? " BCE" : " CE") :
      `${century} век${ruler.year < 0 ? " до н. э." : ""}`;
    if (!groups.has(era)) groups.set(era, []);
    groups.get(era).push(ruler);
  }
  return rulerCards("От Древнего Египта до наших дней · нажми на карточку", groups);
}

/** Все формулы предметов — собираются из таблиц уроков автоматически */
SP.collectFormulas = function () {
  const out = [];
  for (const s of SP.subjects) {
    if (!SP.SYMBOLS[s.id] || !Object.keys(SP.SYMBOLS[s.id]).length) continue;
    const rows = [];
    for (const l of s.lessons) {
      if (l.control || l.practice || l.exam) continue;
      const walk = bs => { for (const b of bs || []) {
        if (!b) continue;
        if (b.b === "table") for (const r of b.rows) { const t = r.map(c => stripHtml(SP.md(c,false))).join(" | "); if (/=/.test(t) && /[A-Za-zα-ωρλνηπ]/.test(t)) rows.push([l, r]); }
        if (b.b === "row") { walk(b.left); walk(b.right); }
        if (b.b === "tabs") for (const [, x] of b.tabs) walk(x);
        if (b.b === "more") walk(b.blocks);
      } };
      walk(l.blocks);
    }
    if (rows.length) out.push([s, rows]);
  }
  return out;
};

/* Вкладки: [id, название, построить]. params.tab — id вкладки (старые номера тоже понимаются),
   params.from — ключ урока, если словарь открыт кнопкой из урока (тогда слева внизу — «Вернуться к уроку»). */
SP.pages.ref = function (params) {
  const dictTab = id => () => { const v = SP.dictView(id, { from: params.from && SP.findLesson(params.from) }); dictOff = v; return v; };
  let dictOff = null;
  const tabs = [
    ["abbr", "Сокращения", () => { const pg = SP.pages.abbr({ embedded: true }); const w = el("div"); w.append(...pg.querySelector(".abbr-page").children); return w; }],
    ["formulas", "Формулы", () => {
      const w = el("div");
      const wording=(l,c)=>SP.courseText.english?
        SP.schoolEnglish?.[l.subject.id]?.[c] ?? SP.i18n.revision(c,l.key) ?? referenceText(c):c;
      w.append(el("p",{class:"whint",translate:"no",text:SP.courseText.english?
        "Select a marked formula for its symbols. Select a lesson title to see the formula in context.":
        "Выбери отмеченную строку, чтобы увидеть обозначения. Нажми на название урока, чтобы открыть объяснение формулы."}));
      for (const [s, rows] of SP.collectFormulas()) {
        const tb = el("table", { class: "t" }, el("tbody", null, rows.map(([l, r]) => el("tr", { "data-lesson":l.key }, r.map(c => el("td", { html: SP.md(wording(l,c),false) })),
          el("td", null, el("a", { href: "#", text: wording(l,l.title), onclick: e => { e.preventDefault(); e.stopPropagation(); SP.app.go("lesson", { key: l.key }); } }))))));
        const grades = SP.courseText.english ? SP.courseText.grade(s.grades) : s.grades;
        const card = el("div", { class: "card" }, el("h2", null, SP.subjectIcon(s.icon, s.color, "ico-s"), " " + referenceText(s.title) + " · " + grades), el("div", { class: "table-wrap" }, tb));
        SP.formulas.enhance(card, { subject: s });
        w.append(card);
      }
      return w;
    }],
    ["terms", "Словарь терминов", () => {
      const q = el("input", { class: "gl-search", placeholder: "Найти термин…", spellcheck: "false" });
      const list = el("div", { class: "gl-list" });
      const all = SP.GLOSS.map(({t, d}) => [SP.gloss.label(t, d), d, t])
        .sort((a, b) => a[0].localeCompare(b[0], SP.i18n.locale));
      const draw = () => {
        list.replaceChildren();
        for (const [term, definition] of SP.searchSort(q.value, all))
          list.append(el("div", { class: "gl-item" }, el("b", { text: term }), el("span", { html: SP.md(definition) })));
        if (!list.childElementCount) list.append(el("p", { class: "whint", text: SP.i18n.translate("Ничего не найдено.") }));
      };
      q.oninput = draw; draw();
      const hint = SP.courseText.english ? `${all.length} definitions across all subjects. Select a term with a dotted underline in a lesson to see its meaning.`
        : `${all.length} ${plural(all.length, "определение", "определения", "определений")} по всем предметам. Нажми на слово с пунктирным подчёркиванием в уроке, чтобы узнать его значение.`;
      return el("div", null, el("p", { class: "whint", text: hint }), q, list);
    }],
    ["dict-ru", "Русский словарь", dictTab("ru")],
    ["dict-en", "Англо-русский словарь", dictTab("en")],
    ["rulers", "Правители России", () => SP.W.rulers({ title: "От Рюрика до наших дней · нажми на карточку" })],
    ["world-rulers", "Лидеры эпох", worldRulerCards],
    ["living-world", "Живой мир", () => SP.livingWorld(params)],
    ["worldmap", "Карта мира", () => SP.W.worldmap({ start: "RUS" })],
    ["mendeleev", "Таблица Менделеева", () => SP.W.mendeleev({ start: 1 })],
  ];
  // Старые номера вкладок продолжают открывать те же разделы.
  const oldTabIds = { 6: "worldmap", 7: "mendeleev", 8: "world-rulers" };
  const idx = tab => {
    if (typeof tab === "number") {
      const i = clamp(tab, 0, 8);
      tab = oldTabIds[i];
      if (!tab) return i;
    }
    return Math.max(0, tabs.findIndex(([id]) => id === tab));
  };
  let cur = idx(params.tab || 0);
  const pane = el("div", { class: "ref-pane" });
  const strip = el("div", { class: "tabs ref-tabs" });
  const page = el("div", { class: "page" });
  const closeDict = () => { if (dictOff && dictOff.__off) dictOff.__off(); dictOff = null; };
  const show = i => {
    closeDict();
    cur = i; params.tab = tabs[i][0];
    $$(".tab", strip).forEach((t, j) => t.classList.toggle("active", i === j));
    const isDict = /^dict-/.test(tabs[i][0]);
    page.classList.toggle("ref-dict", isDict);
    document.body.classList.toggle("dc-open", isDict);
    pane.innerHTML = "";
    const n = tabs[i][2]();
    pane.append(n);
    SP.reveal(pane); $$(".reveal", pane).forEach(x => x.classList.add("on"));
    if (pane.isConnected) requestAnimationFrame(() => { if (pane.isConnected) SP.fit(pane); });
  };
  tabs.forEach(([id, t], i) => strip.append(el("button", { class: "tab", "data-ref": id, text: t, onclick: () => show(i) })));
  // словарь открыт из урока — кнопка возврата на месте кнопки «МАТЕРИАЛ» урока
  const from = params.from && SP.findLesson(params.from);
  page.append(
    SP.topbar(from ? SP.courseText.crumbs([from.subject.title, SP.courseText.title(from)], "Справочник") : "<b>Справочник</b>"),
    el("div", { class: "wrap abbr-page" },
      el("div", { class: "page-head" }, el("h1", { text: "Справочник" }), el("p", { text: "Сокращения, формулы, термины, словари, правители разных эпох, живой мир, карта мира и таблица Менделеева." })),
      strip, pane),
    from ? el("div", { class: "dict-back" }, el("button", { class: "btn small", title: "Вернуться к уроку «" + from.title + "»", onclick: () => SP.app.back() }, SP.icon("back"), "ВЕРНУТЬСЯ К УРОКУ")) : null);
  const prev = SP.app.cleanup;
  SP.app.cleanup = () => { closeDict(); document.body.classList.remove("dc-open"); prev && prev(); };
  show(cur);
  return page;
};
