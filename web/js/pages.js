/* ==========================================================================
   Страницы: главное меню, «О программе», базовый курс, страница предмета.
   ========================================================================== */
"use strict";

/* ---------- Схематические рисунки вокруг меню ---------- */
SP.DOODLES = {
  atom: '<circle cx="50" cy="50" r="5"/><ellipse cx="50" cy="50" rx="44" ry="16"/><ellipse cx="50" cy="50" rx="44" ry="16" transform="rotate(60 50 50)"/><ellipse cx="50" cy="50" rx="44" ry="16" transform="rotate(-60 50 50)"/>',
  dna: '<path d="M30 5c0 20 40 25 40 45s-40 25-40 45M70 5c0 20-40 25-40 45s40 25 40 45"/><path d="M36 16h28M44 27h12M44 73h12M36 84h28M33 50h34"/>',
  flask: '<path d="M40 8h20M43 8v26L20 80a7 7 0 0 0 6 10h48a7 7 0 0 0 6-10L57 34V8"/><path d="M28 64h44"/><circle cx="45" cy="74" r="3"/><circle cx="58" cy="70" r="2"/><circle cx="52" cy="58" r="2"/>',
  bulb: '<path d="M35 64c-9-7-14-16-14-26a29 29 0 0 1 58 0c0 10-5 19-14 26v10H35z"/><path d="M38 82h24M41 90h18M44 50l6 10 6-10"/>',
  telescope: '<path d="M14 46l58-26 6 14-58 26z"/><path d="M72 20l12-5 6 14-12 5M42 52l-14 38M46 50l14 40M44 51v39"/>',
  book: '<path d="M10 22c14-6 26-6 40 2v62c-14-8-26-8-40-2zM90 22c-14-6-26-6-40 2v62c14-8 26-8 40-2z"/><path d="M18 36c8-3 16-3 24 0M18 48c8-3 16-3 24 0M58 36c8-3 16-3 24 0M58 48c8-3 16-3 24 0"/>',
  compass: '<circle cx="50" cy="12" r="6"/><path d="M47 17L22 90M53 17l25 73M30 66c13 6 27 6 40 0"/><path d="M22 90l-2 6"/>',
  globe: '<circle cx="50" cy="50" r="40"/><ellipse cx="50" cy="50" rx="16" ry="40"/><path d="M10 50h80M16 30h68M16 70h68"/>',
  microscope: '<path d="M40 10h14l-4 40H44zM47 50v10M30 62h40M38 62l-6 22M22 90h56M60 30c18 6 22 30 6 46"/>',
  note: '<path d="M38 74V18l40-8v54"/><ellipse cx="28" cy="76" rx="11" ry="8"/><ellipse cx="68" cy="66" rx="11" ry="8"/><path d="M38 32l40-8"/>',
  column: '<path d="M18 14h64M22 22h56M18 14c0 6 4 8 8 8M82 14c0 6-4 8-8 8M30 22v60M42 22v60M58 22v60M70 22v60M22 82h56M16 90h68"/>',
  thinker: '<path d="M54 12c-14 0-24 10-24 24 0 8 4 13 4 18l-6 10 6 2-2 8c0 5 8 6 14 4l2 12M54 12c14 0 22 10 22 22 0 10-6 16-10 22l2 30"/><path d="M42 40h4M40 30c4-3 8-3 12 0"/>',
  quill: '<path d="M82 8C50 14 28 40 20 88"/><path d="M82 8c-4 26-22 46-46 52M64 22c-10 4-18 12-24 22M72 36l-14 2"/>',
  gear: '<circle cx="50" cy="50" r="14"/><path d="M50 14v10M50 76v10M14 50h10M76 50h10M24.5 24.5l7 7M68.5 68.5l7 7M24.5 75.5l7-7M68.5 31.5l7-7"/><circle cx="50" cy="50" r="27"/>',
  triangle: '<path d="M10 85h80L10 20z"/><path d="M10 75h10v10"/><path d="M76 85a14 14 0 0 0-5-11"/>',
  saturn: '<circle cx="50" cy="50" r="22"/><ellipse cx="50" cy="50" rx="46" ry="12" transform="rotate(-18 50 50)"/>',
  leaf: '<path d="M18 82C14 40 44 14 88 12c0 44-26 74-70 70z"/><path d="M18 82L66 34M40 60l-2-18M52 48l16 2"/>',
  benzene: '<path d="M50 10l34 20v40L50 90 16 70V30z"/><circle cx="50" cy="50" r="18"/>',
  scales: '<path d="M50 10v80M30 90h40M14 26h72"/><path d="M14 26L4 54h20zM86 26l-10 28h20z"/><path d="M4 54c2 8 18 8 20 0M76 54c2 8 18 8 20 0"/>',
  hourglass: '<path d="M24 8h52M24 92h52M30 8c0 24 40 28 40 42S30 68 30 92M70 8c0 24-40 28-40 42s40 18 40 42"/>',
  palette: '<path d="M50 10a40 40 0 1 0 0 80c6 0 8-4 8-8 0-6-6-7-6-12 0-4 4-6 8-6h10a20 20 0 0 0 20-20C90 26 72 10 50 10z"/><circle cx="30" cy="46" r="5"/><circle cx="40" cy="28" r="5"/><circle cx="62" cy="28" r="5"/>',
  wave: '<path d="M5 50c10-30 20-30 30 0s20 30 30 0 20-30 30 0"/><path d="M5 50h90"/>',
  pendulum: '<path d="M20 10h60M50 10l22 60"/><circle cx="74" cy="76" r="8"/><path d="M50 10v66" stroke-dasharray="4 5"/><path d="M50 40a30 30 0 0 0 12-2"/>',
  cell: '<ellipse cx="50" cy="50" rx="42" ry="34"/><circle cx="54" cy="48" r="13"/><circle cx="56" cy="46" r="4"/><ellipse cx="26" cy="40" rx="8" ry="4"/><ellipse cx="30" cy="66" rx="9" ry="4" transform="rotate(20 30 66)"/><circle cx="76" cy="64" r="3"/>',
};
SP.DOODLE_TEXT = ["E = mc²", "a² + b² = c²", "π ≈ 3,14", "∫ f(x) dx", "H₂O", "Cogito, ergo sum", "√2", "Σ", "F = ma", "NaCl", "sin²α + cos²α = 1", "To be or not to be", "Δ", "∞"];
// x, y — проценты; s — размер в px; r — поворот; t — тип (имя рисунка или индекс текста)
SP.DOODLE_LAYOUT = [
  [4, 16, 80, -8, "atom"], [15, 6, 70, 6, "flask"], [27, 12, 0, -4, 1], [36, 4, 60, 10, "bulb"], [60, 5, 70, -6, "telescope"], [74, 13, 0, 4, 0],
  [84, 5, 64, 0, "saturn"], [93, 18, 70, 8, "dna"], [3, 38, 0, 0, 5], [9, 52, 76, -10, "book"], [3, 70, 64, 6, "compass"], [13, 84, 70, -4, "globe"],
  [25, 92, 0, 0, 2], [31, 78, 60, 8, "note"], [44, 92, 56, -6, "leaf"], [55, 88, 0, 0, 3], [66, 80, 70, 4, "microscope"], [77, 92, 0, -4, 4],
  [87, 82, 70, -6, "column"], [94, 64, 66, 6, "thinker"], [88, 44, 0, 0, 8], [96, 36, 50, 0, "gear"], [80, 30, 54, -10, "quill"], [18, 28, 54, 0, "triangle"],
  [21, 62, 0, -6, 11], [80, 66, 0, 4, 6], [6, 92, 50, 0, "benzene"], [96, 94, 50, 0, "hourglass"], [44, 6, 0, 0, 10], [71, 46, 0, 0, 13],
  [24, 44, 46, 0, "scales"], [75, 24, 0, 0, 9], [50, 18, 0, 0, 12], [34, 66, 46, 0, "wave"], [65, 64, 50, 10, "pendulum"], [86, 25, 0, 0, 7],
];
SP.doodles = function () {
  const box = el("div", { class: "doodles" });
  SP.DOODLE_LAYOUT.forEach(([x, y, s, r, t], i) => {
    const d = el("div", { class: "doodle", style: { left: `calc(${x}% - ${(s || 60) / 2}px)`, top: `calc(${y}% - ${(s || 30) / 2}px)`, animationDelay: (-i * 0.73) + "s", animationDuration: (8 + (i % 5)) + "s" } });
    d.style.setProperty("--r", r + "deg");
    if (typeof t === "string") {
      d.style.width = d.style.height = s + "px";
      d.innerHTML = `<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${SP.DOODLES[t]}</svg>`;
    } else {
      d.style.fontFamily = "var(--serif)"; d.style.fontStyle = "italic"; d.style.fontSize = (17 + (i % 3) * 3) + "px"; d.style.whiteSpace = "nowrap";
      d.textContent = SP.courseText.english && t === 2 ? "π ≈ 3.14" : SP.DOODLE_TEXT[t];
    }
    box.append(d);
  });
  return box;
};

/* ---------- Профиль ---------- */
SP.totalProgress = function () {
  let done = 0, total = 0;
  for (const s of SP.subjects) { const p = SP.subjectProgress(s); done += p.done; total += p.total; }
  return { done, total };
};
// Окно имени, профиль и статистика по курсам — js/profile.js

/* ---------- Главное меню ---------- */
SP.MENU = [
  { id: "basic", icon: "basic", color: "#4c5fd5", t: "Базовый курс", d: "Школьная программа для 1–11 классов" },
  { id: "higher", icon: "higher", color: "#7048e8", t: "Высший курс", d: "Вузовские дисциплины и практикумы" },
  { id: "profile", icon: "profile", color: "#e8590c", t: "Профильный курс", d: "Узкопрофильные предметы и направления" },
  { id: "other", icon: "other", color: "#2f9e44", t: "Другое", d: "Курсы по отдельным темам" },
  { id: "modes", icon: "modes", color: "#d6336c", t: "Режимы", d: "Викторина, числовая аркада и кроссворды" },
];
SP.pages.menu = function () {
  const user = SP.store.data.user;
  const page = el("div", { class: "page menu-page" },
    SP.doodles(),
    el("div", { class: "menu-tools" },
      el("div", { class: "menu-top" },
        SP.languageButton(), SP.soundPanel(),
        el("button", { class: "btn", "data-top": "ref", onclick: () => SP.app.go("ref") }, SP.icon("book"), "Справочник"),
        el("button", { class: "btn", "data-top": "globe", onclick: () => SP.app.go("globe") }, SP.icon("globe"), "Глобус"),
        el("button", { class: "btn", "data-top": "about", onclick: () => SP.app.go("about") }, SP.icon("info"), "О программе")),
      el("div", { class: "menu-user" },
        el("button", { class: "chip", "data-chip": "name", title: "Профиль: прогресс, имя, сброс", onclick: () => SP.profile() },
          SP.icon("user"), user.name ? el("span", { translate: "no", text: user.name }) : "Гость"),
        SP.statsChip())),
    el("div", { class: "menu-center" },
      el("div", { class: "brand" }, el("img", { src: "img/logo.png", alt: "" }), el("span", { text: "SPECTRUM" })),
      el("h1", { class: "slogan", html: 'ОБРАЗОВАНИЕ ДОЛЖНО БЫТЬ <span class="accent">ИНТЕРЕСНЫМ!</span>' }),
      el("div", { class: "slogan-line" }),
      el("div", { class: "menu-buttons" }, SP.MENU.map((m, i) => {
        const b = el("button", {
          class: "menu-btn" + (m.locked ? " locked" : ""), "data-menu": m.id, style: { animation: `pageIn .4s ease ${0.06 * i}s both` },
          onclick: () => m.locked ? SP.toast("Раздел «" + m.t + "» появится в следующих обновлениях") : SP.app.go(m.id),
        }, SP.subjectIcon(m.icon, m.color), el("div", null, el("div", { class: "t", text: m.t }), el("div", { class: "d", text: m.d })),
          m.locked ? el("span", { class: "soon" }, SP.icon("lock"), "скоро") : el("span", { class: "arrow" }, SP.icon("arrow")));
        if (!m.locked) b.querySelector(".arrow svg").style.cssText = "width:20px;height:20px";
        return b;
      }))),
    el("div", { class: "menu-version", text: "Spectrum " + SP.version + " · © mrsemkaz" }),
    el("div", { class: "menu-hint", html: "<kbd>F11</kbd> полноэкранный режим &nbsp; <kbd>Esc</kbd> назад" }));
  return page;
};

// Координаты век на исходных портретах 1024 × 1536.
SP.guides = {
  basic: { art: "innokenty", eyes: [[460,257,39,41], [575,270,39,41]],
    name: "Иннокентий", en: "Innokenty",
    bio: "Проводник по базовому курсу. В его книге между формулами спрятаны карты и засушенные листья. Спроси его о чём угодно, и он откроет нужную страницу.",
    bioEn: "Your guide to the core curriculum. He keeps maps and pressed leaves among the formulas in his book. Ask him anything and he’ll find the right page." },
  higher: { art: "professor", eyes: [[419,253,40,44], [532,269,41,43]],
    name: "Профессор Печин", en: "Professor Pechin",
    bio: "Преподаватель высшего курса. Однажды он объяснил производную на примере остывающего чая. С тех пор студенты приносят на лекции по две кружки.",
    bioEn: "He teaches the higher education course. Once he explained derivatives with a cup of cooling tea. Ever since, students have brought two mugs to his lectures." },
  modes: { art: "mila", eyes: [[451,270,40,42], [561,285,39,41]],
    name: "Василиса", en: "Vasilisa",
    bio: "Девушка Иннокентия и ведущая игровых режимов. Придумывает квизы по дороге из школы. Если Иннокентий сразу угадал ответ, Василиса добавляет вопрос с подвохом.",
    bioEn: "Innokenty’s girlfriend and your game host. She writes quizzes on her way home from school. If Innokenty gets the answer right away, Vasilisa adds a trick question." },
};

SP.guidePortrait = function (guide, corner = false) {
  const eyes = guide.eyes.map(([x,y,rx,ry]) =>
    `<g transform="translate(${x} ${y}) rotate(10)">
      <ellipse rx="${rx}" ry="${ry}" fill="#fcf2eb"/>
      <path d="M-26 0 Q0 19 26 0" fill="none" stroke="#1b1314" stroke-width="7" stroke-linecap="round"/>
    </g>`).join("");
  return el("div", { class: "guide-art" + (corner ? " guide-corner" : ""), "aria-hidden": "true",
    html: `<svg viewBox="0 0 960 1632"><g transform="translate(-32 75)">
      <ellipse cx="512" cy="1494" rx="257" ry="29" fill="#241729" opacity=".14"/>
      <image href="img/${guide.art}.png" width="1024" height="1536"/>
      <g class="lids">${eyes}</g></g></svg>` });
};

for (const item of SP.MENU.filter(m => ["profile", "other"].includes(m.id))) {
  SP.pages[item.id] = function () {
    const page = el("div", { class: "page" }, SP.topbar("<b>" + item.t + "</b>"),
      el("div", { class: "wrap" }, el("div", { class: "page-head" },
        el("h1", { text: item.t }),
        el("p", { text: SP.i18n.language === "en" ? "This section is still in development." : "Раздел ещё в разработке." }))));
    return page;
  };
}

SP.universe = function () {
  const en = SP.i18n.language === "en";
  return el("section", { class: "card" },
    el("h2", { text: en ? "The Spectrum Universe" : "Вселенная Spectrum" }),
    el("div", { class: "guide-list" }, Object.values(SP.guides).map(g =>
      el("article", null, SP.guidePortrait(g),
        el("h3", { text: en ? g.en : g.name }),
        el("p", { text: en ? g.bioEn : g.bio })))));
};

/* ---------- О программе ---------- */
SP.privacySection = function () {
  const lang = SP.i18n.language;
  const english = lang === "en";
  const inline = line => line.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\((?:https:\/\/|mailto:)[^)]+\))/).map(part => {
    if (part.startsWith("**") && part.endsWith("**")) return el("strong", { text: part.slice(2, -2) });
    const link = /^\[([^\]]+)\]\(((?:https:\/\/|mailto:)[^)]+)\)$/.exec(part);
    if (!link) return part;
    return el("a", { href: link[2], text: link[1] });
  });
  const content = el("div", { class: "license" });
  let list;
  for (const line of SP.privacyText[lang]) {
    if (line.startsWith("- ")) {
      if (!list) { list = el("ul"); content.append(list); }
      list.append(el("li", null, inline(line.slice(2))));
    } else {
      list = null;
      content.append(line.startsWith("## ") ? el("h3", { text: line.slice(3) }) : el("p", null, inline(line)));
    }
  }
  const url = "https://github.com/semka007129-usex/Spectrum/blob/main/PRIVACY.md";
  content.append(el("p", null, el("a", { href: url, text: english ? "View the published policy" : "Открыть опубликованную политику" })));
  return el("section", { class: "card", id: "privacy-policy", lang, translate: "no" },
    el("h2", { text: english ? "Privacy policy" : "Политика конфиденциальности" }), content);
};

SP.pages.about = function () {
  const school = SP.subjects.flatMap(s=>s.lessons);
  const lessons = school.filter(l=>!l.control && !l.exam && !l.practice).length;
  const exams = school.filter(l=>l.exam).length;
  const reviews = school.length - lessons - exams;
  const fields = SP.higher.faculties.length;
  const higherReviews = SP.higher.reviewCount * SP.higher.entries.size;
  const en = SP.courseText.english;
  const contact = (icon, color, label, value, action) => el("button", { class: "contact", onclick: action },
    el("div", { class: "ci", style: { background: color } }, SP.icon(icon)), el("div", null, el("small", { text: label }), el("b", { text: value })));
  const copy = async (txt, msg) => {
    try { await navigator.clipboard.writeText(txt); SP.toast(msg); }
    catch { SP.toast(txt); }
  };
  return el("div", { class: "page" },
    SP.topbar("<b>О программе</b>"),
    el("div", { class: "about" },
      el("div", { class: "about-hero" }, el("img", { src: "img/logo.png", alt: "Spectrum" }),
        el("div", null, el("h1", { text: "Spectrum" }), el("p", { text: "Интерактивные образовательные курсы · версия " + SP.version }))),
      el("div", { class: "card" }, el("h2", { text: "О программе" }),
        el("p", { translate:"no", text: en
          ? "Spectrum is a free self-study app for school and university students. Explore an example, try an interactive model and check your reasoning with practice questions."
          : "Spectrum — бесплатная программа для самостоятельного обучения школьников и студентов. Начни с примера, исследуй интерактивную модель и проверь свои рассуждения в заданиях." }),
        el("p", { translate:"no", text: en
          ? "The school curriculum follows Russian educational standards. You can study in Russian or English. Progress is stored on your device. For lesson exercises, a green border means all answers are correct. Practice exams have their own targets, shown with the results. A red border means the activity needs another attempt."
          : "Школьные курсы ориентированы на российские образовательные стандарты (ФГОС). Учиться можно на русском и английском языках. Прогресс хранится на твоём устройстве. Урок получает зелёную рамку за все правильные ответы. У тренировочных экзаменов свои пороги, они указаны на экране результата. Красная рамка означает, что стоит попробовать ещё раз." }),
        el("p", { translate:"no" }, el("b",{text:en ? "Core curriculum" : "Базовый курс"}), en
          ? " · " + SP.subjects.length + " subjects, " + lessons + " lessons, " + reviews + " practice and review activities, " + exams + " exams."
          : " · Предметов — " + SP.subjects.length + ", уроков — " + lessons + ", тренировочных и контрольных работ — " + reviews + ", экзаменов — " + exams + "."),
        el("p", { translate:"no" }, el("b",{text:en ? "Higher education" : "Высший курс"}), en
          ? " · " + fields + " fields, " + SP.higher.entries.size + " subjects, " + SP.higher.totalLessons + " lessons and " + higherReviews + " review tests."
          : " · Направлений — " + fields + ", дисциплин — " + SP.higher.entries.size + ", уроков — " + SP.higher.totalLessons + ", контрольных работ — " + higherReviews + "."),
        el("p", { class: "about-edition", translate: "no", text: SP.i18n.language === "en"
          ? "The 2026 edition uses sources available in 2026. Statistics refer to the periods indicated. Check the law in force on the date of the event."
          : "Материалы этой версии подготовлены по источникам, доступным в 2026 году. Статистика относится к указанным периодам. Правовые нормы сверяй с редакцией закона на дату события." })),
      SP.universe(),
      el("div", { class: "card" }, el("h2", { text: "Разработчик" }),
        el("p", { html: "Автор и правообладатель программы — <b>mrsemkaz</b>. По вопросам, предложениям и сообщениям об ошибках пишите:" }),
        el("div", { class: "contacts" },
          contact("telegram", "#229ed9", "Telegram", "@mrsemkaz", () => SP.host.open("https://t.me/mrsemkaz")),
          contact("discord", "#5865f2", "Discord", "mrsemkaz", () => copy("mrsemkaz", "Ник Discord скопирован: mrsemkaz")),
          contact("mail", "#e8590c", "Почта", "semka007129@gmail.com", () => SP.host.open("mailto:semka007129@gmail.com")))),
      SP.privacySection(),
      el("div", { class: "card" }, el("h2", { text: "Лицензионное соглашение" }),
        el("div", { class: "license", html: `
          <p>Используя программу Spectrum, вы соглашаетесь со следующими условиями.</p>
          <ol>
            <li><b>Разрешено</b> бесплатно использовать программу в личных и образовательных целях: для самостоятельного обучения, на уроках в школах, кружках и других учебных заведениях.</li>
            <li><b>Разрешено</b> бесплатно передавать программу другим людям только в неизменном виде, с сохранением сведений об авторе.</li>
            <li><b>Запрещено</b> любое коммерческое использование: продажа программы или доступа к ней, платное распространение, размещение рекламы, включение в платные продукты и услуги.</li>
            <li><b>Запрещено</b> изменять программу, её код, интерфейс и учебные материалы, в том числе с помощью систем искусственного интеллекта; декомпилировать, дизассемблировать, создавать производные и модифицированные версии.</li>
            <li><b>Запрещено</b> удалять или изменять сведения об авторе, названия и знаки правообладателя.</li>
            <li>Программа предоставляется «как есть». Автор не несёт ответственности за возможные ошибки и последствия использования программы.</li>
            <li>Все права, прямо не предоставленные настоящим соглашением, сохраняются за автором. Изменения программы вносит только правообладатель.</li>
          </ol>
          <p><b>Разработка.</b> Программа Spectrum разработана с помощью Claude Code — ИИ-ассистента для программирования компании Anthropic — по замыслу, заданию и под руководством правообладателя (mrsemkaz). Все обновления программы также выполняются через Claude Code по запросу правообладателя. Все права на программу принадлежат mrsemkaz.</p>` })),
      el("div", { class: "card" }, el("h2", { text: "Авторские права" }),
        el("div", { class: "license", html: `
          <p>© 2026 mrsemkaz. Все права защищены. Программа Spectrum, её код, дизайн, иллюстрации и учебные тексты являются объектами авторского права (ст. 1259 ГК РФ).</p>
          <p>${SP.i18n.language === 'en' ? "Learning materials draw on textbooks from the federal list and publicly available sources. Open the lesson materials for sources and further reading. The images, recordings and videos come from Wikimedia Commons and other collections or were created for Spectrum. See the credits for attribution and licensing. Living World cards list the creator, license and original source for each illustration. Flags are from flagcdn.com. The base map is from Natural Earth (public domain). The Globe uses NASA Blue Marble imagery, Natural Earth terrain and Leaflet (© Volodymyr Agafonkin, BSD-2). The Russian and English–Russian dictionaries use Wiktionary data (ru.wiktionary.org, CC BY-SA 4.0, via Wiktextract and kaikki.org), with vocabulary chosen using FrequencyWords (H. Dave, CC BY-SA 4.0) and lesson materials. The practice papers are original exercises based on FIPI exam materials and FIOKO assessment guidelines. Manrope and Lora are distributed under SIL Open Font License 1.1. Microsoft Edge WebView2 © Microsoft Corporation." : "Учебные материалы опираются на школьные учебники из федерального перечня и открытые источники. Ссылки для чтения приведены в материалах уроков. В программе использованы изображения, аудиозаписи и видео из Wikimedia Commons и других коллекций, а также материалы, созданные для Spectrum. Сведения об авторах и лицензиях приведены в подписях и списках источников. В карточках «Живого мира» под каждой иллюстрацией указаны автор, лицензия и ссылка на оригинал. Флаги — flagcdn.com. Картографическая основа — Natural Earth (общественное достояние). Карта раздела «Глобус» — снимки NASA Blue Marble и рельеф Natural Earth (общественное достояние), движок карты — Leaflet (© В. Агафонкин, лицензия BSD-2). Русский и англо-русский словари Справочника составлены по материалам Викисловаря (ru.wiktionary.org, лицензия CC BY-SA 4.0; выгрузка wiktextract, kaikki.org), слова подобраны по частотному словарю FrequencyWords (H. Dave, CC BY-SA 4.0) и текстам уроков. Тренировочные варианты ОГЭ и ЕГЭ ориентированы на материалы ФИПИ, а задания ВПР — на материалы ФИОКО. Шрифты Manrope и Lora распространяются по лицензии SIL Open Font License 1.1. Компонент Microsoft Edge WebView2 © Microsoft Corporation."}</p>` })),
      el("div", { class: "card" }, el("h2", { text: "Управление" }),
        el("div", { class: "keys", html: `<kbd>F11</kbd><span>полноэкранный режим (как в играх) — вкл/выкл</span><kbd>Esc</kbd><span>назад / закрыть окно / выйти из полноэкранного режима</span><kbd>Мышь ◂</kbd><span>боковая кнопка мыши «назад»</span><kbd>Клик</kbd><span>по анимации — пауза / продолжить</span>` }))));
};

/* ---------- Базовый курс: выбор предмета ---------- */
SP.courseQuery = text => String(text || "").toLowerCase().replace(/ё/g, "е").replace(/[-–—]/g, " ").trim();

SP.courseSearch = function (params, draw) {
  const en = SP.courseText.english;
  const placeholder = en ? "Search subjects and topics" : "Поиск по предметам и темам";
  const input = el("input", { type: "search", placeholder, "aria-label": placeholder, value: params.query || "", spellcheck: "false" });
  const status = el("span", { class: "u-status", role: "status" });
  const results = el("div", { class: "u-catalog" });
  function update() {
    params.query = input.value;
    const q = SP.courseQuery(input.value);
    const grid = el("div", { class: "subject-grid" });
    draw(grid, q);
    const found = grid.querySelectorAll(".subject-btn").length;
    status.textContent = q ? (en ? "Subjects found: " : "Найдено предметов: ") + found : "";
    results.replaceChildren(found ? grid : el("p", { class: "whint", text: en ? "Try another word or part of one." : "Попробуй другое слово или его часть." }));
    if (grid.isConnected) {
      SP.i18n.render(grid);
      requestAnimationFrame(() => { if (grid.isConnected) SP.fit(grid); });
    }
  }
  input.addEventListener("input", update);
  update();
  if (params.scroll) requestAnimationFrame(() => { if (results.isConnected) $("#view").scrollTop = params.scroll; });
  return { tools: el("div", { class: "u-tools" }, el("label", null, SP.icon("search"), input), status), results };
};

SP.pages.basic = function (params = {}) {
  const course = SP.courseText;
  const matches = (text, q) => SP.courseQuery(text).includes(q) || (course.english && SP.courseQuery(SP.i18n.translate(text)).includes(q));
  const index = new Map();
  function find(s, q) {
    if (!index.has(s)) {
      const topics = [];
      s.parts.forEach((part, i) => part.sections.forEach(sec => {
        for (const l of sec.lessons) {
          const label = l.exam ? SP.examTitle(l) : course.title(l);
          topics.push({ part: i, focus: sec.title, topicKey: l.key, label,
            text: SP.courseQuery([l.title, label, sec.title, part.title, SP.i18n.translate(sec.title), SP.i18n.translate(part.title || "")].join(" ")) });
        }
      }));
      index.set(s, topics);
    }
    return index.get(s).find(t => t.text.includes(q));
  }
  const { tools, results } = SP.courseSearch(params, (grid, q) => {
    let lastGroup = null, i = 0;
    for (const s of SP.subjects) {
      const hit = q && !matches(s.title, q) && !matches(s.group, q);
      const topic = hit && find(s, q);
      if (hit && !topic) continue;
      if (s.group !== lastGroup) { grid.append(el("div", { class: "grade-label", text: s.group })); lastGroup = s.group; }
      const p = SP.subjectProgress(s);
      const lessons = s.lessons.filter(l => !l.control && !l.exam && !l.practice).length;
      const works = p.total - lessons;
      const info = course.english
        ? `${course.grade(s.grades)} · ${course.count(lessons, "lesson")} · ${works} ${works === 1 ? "activity" : "activities"}`
        : `${s.grades} · ${lessons} ${plural(lessons, "урок", "урока", "уроков")} · ${works} ${plural(works, "работа", "работы", "работ")}`;
      grid.append(el("button", { class: "subject-btn", style: q ? { animation: "none" } : { animationDelay: (i++ * 0.03) + "s" }, onclick: () => {
        params.scroll = $("#view").scrollTop;
        SP.app.go("subject", { id: s.id, part: topic?.part, focus: topic?.focus, topicKey: topic?.topicKey });
      } }, SP.subjectIcon(s.icon, s.color),
        el("div", null, el("div", { class: "name", text: s.title }), el("div", { class: "meta", translate: "no", text: info + (p.done ? ` · ✓ ${p.done}/${p.total}` : "") }),
          topic ? el("div", { class: "u-preview", text: topic.label }) : null),
        el("div", { class: "bar", style: { width: (p.done / p.total * 100) + "%" } })));
    }
  });
  return el("div", { class: "page" },
    SP.topbar("<b>Базовый курс</b>"),
    el("div", { class: "wrap" },
      el("div", { class: "page-head" }, el("h1", { text: "Базовый курс" }), el("p", { text: "Общеобразовательная школьная программа. Выбери предмет." })),
      tools, results));
};

/* ---------- Страница предмета: разделы и уроки ---------- */
SP.pages.subject = function (params) {
  const s = SP.subjectMap[params.id] || SP.higher.subject(params.id);
  const p = SP.subjectProgress(s);
  const course = SP.courseText;
  const content = el("div");
  const parts = s.parts;
  let active = params.part || 0;
  // фильтр по классу (1.5): у каждого урока ровно один класс (SP.finalize), поэтому урок виден только в своей вкладке;
  // контрольный урок раздела — в классе последнего урока раздела; из «Практики» — только «Контрольная за N класс»
  // и экзамен своего класса (ВПР 4, ОГЭ 9, ЕГЭ 11); тренажёр, контрольные работы и итоговая — во вкладке «все»
  const [gmin, gmax] = SP.gradeRange(s.grades);
  const fits = l => {
    const g = params.grade;
    if (!g) return true;
    const [a, b] = SP.gradeRange(l.grade);
    if (l.exam) return a === g;
    if (l.practice) return /^pr-grade-/.test(l.id) && a === g;
    if (l.control) return b === g;
    return a === g;
  };

  const sectionSummary = (section, lessons) => {
    if (section.practice) {
      const exams = new Set(lessons.filter(l => l.exam).map(l => course.exam(l.exam.kind)));
      const tests = lessons.some(l => !l.exam) ? [course.english ? "Practice tests" : "контрольные работы"] : [];
      return [...tests, ...exams].join(" · ");
    }
    const count = lessons.filter(lesson => !lesson.control).length;
    const review = lessons.some(lesson => lesson.control);
    if (course.english) return course.count(count, "lesson") + (review ? " + review test" : "");
    return count + " " + plural(count, "урок", "урока", "уроков") + (review ? " + контрольный" : "");
  };

  const drawPart = () => {
    content.innerHTML = "";
    if (!s.higher && !parts[active].sections.every(sec => sec.practice)) {
      const current = new Set(parts[active].sections.flatMap(sec => sec.lessons));
      const first = SP.sequence.start(s, params.grade, current);
      if (first) content.append(first);
    }
    for (const sec of parts[active].sections) {
      const ls = sec.lessons.filter(fits);
      if (!ls.length) continue;
      content.append(el("div", { class: "section" },
        el("div", { class: "section-title" }, el("h2", { text: sec.title }), el("span", { class: "n", text: sectionSummary(sec, ls) })),
        el("div", { class: "lesson-grid" }, ls.map(l => {
          const st = SP.store.status(l.key);
          const rec = SP.store.get(l.key);
          const sub = st === "done" ? (course.english ? "Completed ✓" : "Пройдено ✓") : st === "fail" ? `${course.english ? "Needs review" : "Есть ошибки"} · ${rec.score}/${rec.max}` : (s.higher ? SP.higher.label(l) : course.grade(l.grade));
          const kind = l.exam ? (l.exam.kind === "ОГЭ" ? " exam oge" : " exam ege") : l.control ? " control" : l.practice ? " practice" : "";
          const badge = l.exam ? course.exam(l.exam.kind) : l.control ? (course.english ? "R" : "К") : l.practice ? (course.english ? "P" : "П") : l.num;
          const minutes = l.exam?.policy?.minutes?.join(" + ") || l.exam?.time;
          const tasks = l.exam?.tasks.length;
          const examSummary = l.exam && (course.english
            ? `${course.count(tasks, "task")} · ${minutes} min`
            : `${tasks} ${plural(tasks, "задание", "задания", "заданий")} · ${minutes} мин`);
          const sub2 = l.exam && !st ? examSummary : l.control && !st
            ? (course.english ? "Review the section and take a test" : "повторение раздела и большой тест") : sub;

          return el("button", { class: "lesson-btn " + st + kind + (params.topicKey === l.key ? " u-found" : ""), onclick: () => SP.app.go(l.exam ? "exam" : "lesson", { key: l.key }) },
            el("div", { class: "num", text: badge }), el("div", null, el("div", { class: "t", text: l.exam ? SP.examTitle(l) : course.title(l) }), sub2 ? el("div", { class: "s", text: sub2 }) : null));
        }))));
    }
    if (!$(".section", content)) content.append(el("p", { class: "gf-empty", text: course.english ? `No lessons for grade ${params.grade} here. Choose another tab or select All.` : `Здесь нет уроков для ${params.grade} класса — выбери другую вкладку или «все».` }));
  };
  drawPart();
  const gfilter = gmax > gmin ? el("div", { class: "grade-filter" }, el("span", { class: "gf-l", text: "Класс" }),
    [0, ...Array.from({ length: gmax - gmin + 1 }, (x, i) => gmin + i)].map(g => el("button", {
      class: "gf-btn" + ((params.grade || 0) === g ? " active" : ""), text: g ? String(g) : course.english ? "All" : "все", title: course.english ? (g ? `Grade ${g} lessons` : "All lessons") : g ? `Уроки ${g} класса` : "Все уроки курса",
      onclick: e => { params.grade = g || null; $$(".gf-btn", e.target.parentNode).forEach(b => b.classList.toggle("active", b === e.target)); drawPart(); SP.reveal(content); SP.fit(content); },
    }))) : null;
  const tabs = parts.length > 1 ? el("div", { class: "tabs" }, parts.map((pt, i) => el("button", {
    class: "tab" + (i === active ? " active" : ""), text: pt.title,
    onclick: e => { active = i; params.part = i; $$(".tab", e.target.parentNode).forEach((t, j) => t.classList.toggle("active", j === i)); drawPart(); SP.reveal(content); },
  }))) : null;

  if (!s.higher) SP.checkSubjectDone(s);
  if (params.focus) requestAnimationFrame(() => {
    const section = $$(".section", content)[parts[active].sections.filter(sec=>sec.lessons.some(fits)).findIndex(sec => sec.title === params.focus)];
    const hit = $(".u-found", content);
    if (hit?.isConnected) hit.scrollIntoView({ block: "center" });
    else if (section?.isConnected) section.scrollIntoView({ block: "start" });
  });
  return el("div", { class: "page" },
    SP.topbar(course.crumbs(s.higher ? ["Высший курс", s.group] : ["Базовый курс"], s.title)),
    el("div", { class: "wrap" },
      el("div", { class: "subject-hero" },
        SP.subjectIcon(s.icon, s.color),
        el("div", null, el("h1", { text: s.title }), el("p", { text: s.higher ? s.group + " · " + SP.higher.summary(s) : (course.english ? course.grade(s.grades) : s.grades) + " · " + SP.i18n.translate(s.desc) })),
        el("div", { class: "stats" },
          el("div", { class: "num", text: `${p.done} / ${p.total}` }), el("div", { class: "lbl", translate: "no", text: course.english ? "lessons and activities completed" : "уроков и работ пройдено" }),
          el("div", { class: "pbar" }, el("i", { class: "g", style: { width: p.done / p.total * 100 + "%" } }), el("i", { class: "r", style: { width: p.fail / p.total * 100 + "%" } })))),
      el("div", { class: "legend", translate: "no", html: course.english
        ? '<span><i></i>not yet graded</span><span><i class="g"></i>completed</span><span><i class="r"></i>try again</span>'
        : '<span><i></i>нет результата</span><span><i class="g"></i>пройдено</span><span><i class="r"></i>попробуй ещё раз</span>' }),
      gfilter, tabs, content));
};
