/* ==========================================================================
   Интерактивные схемы (нажимай на части) и урок по PowerPoint.
   Схема = SVG, у частей которого есть data-p="ключ"; подписи — в parts.
   ========================================================================== */
"use strict";

/* --------------------------- PowerPoint --------------------------- */
const PPT_SVG = `<svg viewBox="0 0 760 470" font-family="Segoe UI, Manrope, sans-serif"><rect width="760" height="470" rx="10" fill="#f3f3f3" stroke="#bbb"/>
<rect data-p="title" width="760" height="34" rx="10" fill="#b7472a"/><text x="380" y="22" fill="#fff" font-size="13" text-anchor="middle">Презентация1 — PowerPoint</text>
<g data-p="tabs" font-size="12"><rect x="0" y="34" width="760" height="28" fill="#b7472a"/><text x="14" y="53" fill="#fff">Файл</text><rect x="58" y="38" width="70" height="24" fill="#f3f3f3"/><text x="70" y="55" fill="#333">Главная</text><text x="142" y="53" fill="#fff">Вставка</text><text x="206" y="53" fill="#fff">Конструктор</text><text x="296" y="53" fill="#fff">Переходы</text><text x="370" y="53" fill="#fff">Анимация</text><text x="446" y="53" fill="#fff">Показ слайдов</text><text x="550" y="53" fill="#fff">Вид</text></g>
<g data-p="newslide"><rect x="8" y="66" width="120" height="78" fill="#fff" stroke="#ddd"/><rect x="20" y="74" width="36" height="28" fill="#fbe5dd" stroke="#b7472a"/><text x="38" y="93" font-size="16" text-anchor="middle" fill="#b7472a">+</text><text x="64" y="86" font-size="10" fill="#333">Создать</text><text x="64" y="98" font-size="10" fill="#333">слайд</text><text x="20" y="118" font-size="10" fill="#333">Макет ▾</text><text x="68" y="136" font-size="10" text-anchor="middle" fill="#666">Слайды</text></g>
<g data-p="font"><rect x="132" y="66" width="190" height="78" fill="#fff" stroke="#ddd"/><rect x="140" y="74" width="100" height="20" fill="#fff" stroke="#aaa"/><text x="146" y="88" font-size="11">Calibri</text><rect x="244" y="74" width="30" height="20" fill="#fff" stroke="#aaa"/><text x="250" y="88" font-size="11">28</text><text x="146" y="118" font-size="15" font-weight="bold">Ж</text><text x="168" y="118" font-size="15" font-style="italic">К</text><text x="190" y="118" font-size="15" text-decoration="underline">Ч</text><text x="214" y="118" font-size="15" fill="#c00">A</text><text x="227" y="136" font-size="10" text-anchor="middle" fill="#666">Шрифт</text></g>
<g data-p="draw"><rect x="326" y="66" width="170" height="78" fill="#fff" stroke="#ddd"/><rect x="338" y="76" width="22" height="16" fill="#9bc0e6"/><circle cx="378" cy="84" r="9" fill="#f6c26b"/><path d="M398 92 l10 -16 l10 16z" fill="#9bd18b"/><path d="M428 84 h22 l-6 -5 m6 5 l-6 5" stroke="#555" stroke-width="2" fill="none"/><text x="340" y="118" font-size="11" fill="#333">Фигуры · Упорядочить</text><text x="411" y="136" font-size="10" text-anchor="middle" fill="#666">Рисование</text></g>
<g data-p="design"><rect x="500" y="66" width="250" height="78" fill="#fff" stroke="#ddd"/><rect x="510" y="76" width="70" height="40" fill="#fff" stroke="#bbb"/><rect x="586" y="76" width="70" height="40" fill="#1f3864"/><rect x="662" y="76" width="70" height="40" fill="#e2efda" stroke="#9c9"/><text x="545" y="100" font-size="9" text-anchor="middle">Аа</text><text x="621" y="100" font-size="9" text-anchor="middle" fill="#fff">Аа</text><text x="697" y="100" font-size="9" text-anchor="middle">Аа</text><text x="625" y="136" font-size="10" text-anchor="middle" fill="#666">Темы оформления</text></g>
<g data-p="thumbs"><rect x="8" y="150" width="120" height="282" fill="#e9e9e9"/><g fill="#fff" stroke="#bbb"><rect x="20" y="160" width="96" height="54" stroke="#b7472a" stroke-width="2"/><rect x="20" y="224" width="96" height="54"/><rect x="20" y="288" width="96" height="54"/></g><text x="14" y="172" font-size="9" fill="#555">1</text><text x="14" y="236" font-size="9" fill="#555">2</text><text x="14" y="300" font-size="9" fill="#555">3</text><rect x="30" y="176" width="76" height="6" fill="#b7472a"/><rect x="30" y="240" width="60" height="5" fill="#999"/><rect x="30" y="250" width="70" height="3" fill="#ccc"/><rect x="30" y="304" width="60" height="5" fill="#999"/></g>
<g data-p="slide"><rect x="140" y="150" width="612" height="230" fill="#ddd"/><rect x="190" y="158" width="512" height="214" fill="#fff" stroke="#bbb"/></g>
<g data-p="ptitle"><rect x="220" y="178" width="452" height="46" fill="none" stroke="#999" stroke-dasharray="5 4"/><text x="446" y="208" font-size="20" text-anchor="middle" fill="#333">Заголовок слайда</text></g>
<g data-p="pbody"><rect x="220" y="236" width="452" height="122" fill="none" stroke="#999" stroke-dasharray="5 4"/><text x="236" y="262" font-size="13" fill="#555">• Текст слайда</text><text x="236" y="284" font-size="13" fill="#555">• Не больше 6 строк</text><rect x="560" y="250" width="96" height="90" fill="#e7f0fb" stroke="#9ab"/><text x="608" y="300" font-size="10" text-anchor="middle" fill="#567">рисунок</text></g>
<g data-p="notes"><rect x="140" y="386" width="612" height="46" fill="#fff" stroke="#ccc"/><text x="152" y="414" font-size="12" fill="#888">Заметки к слайду: что сказать на этом слайде…</text></g>
<g data-p="status"><rect y="440" width="760" height="30" fill="#e6e6e6"/><text x="12" y="459" font-size="11" fill="#444">Слайд 1 из 3   Русский</text><g data-p="show"><rect x="560" y="446" width="28" height="18" rx="3" fill="#fff" stroke="#b7472a"/><path d="M570 450 l10 5 l-10 5z" fill="#b7472a"/></g><text x="600" y="459" font-size="11" fill="#444">− ━━●━━ + 70%</text></g></svg>`;

SP.extend("informatics", { into: "Практикум: офисные программы и задачи", lessons: [
  {
    id: "powerpoint", title: "Работа в PowerPoint: презентация к докладу", grade: "5–9",
    lead: "Интерфейс программы для презентаций: слайды, макеты, темы, переходы, анимация и показ.",
    blocks: [
      P("**Программа для презентаций** (Microsoft PowerPoint, LibreOffice Impress, «МойОфис Презентация», Google Презентации) помогает показать доклад на экране: каждая мысль — на отдельном **слайде**. Нажми на любую часть окна."),
      DIAGRAM({ title: "Окно программы для презентаций · нажимай на части", svg: PPT_SVG, parts: {
        title: ["Строка заголовка", "имя файла. Презентация сохраняется в формате **.pptx** (Ctrl + S)"],
        tabs: ["Лента вкладок", "«Главная» — слайды и текст; «Вставка» — картинки, таблицы, видео; «Конструктор» — темы и фон; «Переходы» — смена слайдов; «Анимация» — движение объектов; «Показ слайдов» — запуск"],
        newslide: ["Создать слайд и Макет", "добавляет новый слайд; **макет** — расположение рамок: «Титульный слайд», «Заголовок и объект», «Два объекта», «Пустой слайд»"],
        font: ["Группа «Шрифт»", "шрифт и размер: заголовок — 32–44 пт, текст — не меньше **24 пт**, чтобы было видно с последней парты"],
        draw: ["Рисование", "готовые фигуры, стрелки, выноски; «Упорядочить» — что на переднем плане, что на заднем"],
        design: ["Темы оформления", "готовые сочетания фона, цветов и шрифтов (вкладка «Конструктор»). Одна тема на всю презентацию"],
        thumbs: ["Панель слайдов", "все слайды по порядку: перетаскивай, чтобы поменять порядок; Delete — удалить; Ctrl + D — дублировать"],
        slide: ["Область слайда", "здесь редактируешь текущий слайд"],
        ptitle: ["Заполнитель заголовка", "пунктирная рамка: нажми и пиши заголовок. Каждый слайд — **с заголовком**"],
        pbody: ["Заполнитель текста и рисунка", "текст пунктами, картинка, таблица или диаграмма. Правило «**6 × 6**»: не больше 6 строк по 6 слов"],
        notes: ["Заметки докладчика", "подсказки, что говорить; зрители их не видят — в режиме докладчика они видны только тебе"],
        status: ["Строка состояния", "номер слайда, язык и масштаб"],
        show: ["Показ слайдов", "**F5** — с начала, **Shift + F5** — с текущего слайда; Esc — выход; стрелки или пробел — следующий слайд"],
      } }),
      TABS([
        ["Как сделать хорошую презентацию", [STEPS([["План", "введение — 3–5 главных мыслей — вывод"], ["Титульный слайд", "тема, автор, класс"], ["Один слайд — одна мысль", "заголовок + 3–5 пунктов"], ["Картинки и схемы", "вместо длинного текста"], ["Источники", "последний слайд — откуда взяты сведения"]], "Порядок работы"), L(["**контраст**: тёмный текст на светлом фоне или наоборот", "не больше **2–3 цветов** и **2 шрифтов**", "не читай со слайда — слайд **дополняет** твою речь", "на 1 слайд — примерно **1 минута** доклада"])]],
        ["Переходы и анимация", [W("compare", { a: { t: "Переход", items: ["эффект **смены слайдов**", "вкладка «Переходы»", "например «Выцветание», «Сдвиг»"] }, b: { t: "Анимация", items: ["движение **объекта на слайде**", "вкладка «Анимация»", "вход, выделение, выход, пути перемещения"] } }), NOTE("Анимация хороша, когда показывает **процесс** (например, шаги опыта). Если всё вылетает и крутится — это отвлекает.", "Совет")]],
        ["Горячие клавиши", [T(["Клавиши", "Действие"], [["Ctrl + M", "новый слайд"], ["Ctrl + D", "дублировать объект или слайд"], ["F5 / Shift + F5", "показ с начала / с текущего"], ["B / W", "во время показа: чёрный / белый экран"], ["Ctrl + S", "сохранить"], ["Файл → Экспорт → PDF", "сохранить для печати и отправки"]])]],
      ], "Подробнее"),
    ],
    terms: [["Слайд", "одна страница презентации"], ["Макет слайда", "готовое расположение рамок для заголовка, текста и картинок"], ["Переход", "эффект смены одного слайда другим"]],
    tasks: [
      { type: "match", q: "Соотнеси вкладку и что в ней.", pairs: [["Конструктор", "темы и фон"], ["Переходы", "эффект смены слайдов"], ["Анимация", "движение объектов на слайде"], ["Вставка", "картинки, таблицы, видео"]] },
      { type: "single", q: "Какая клавиша запускает показ с первого слайда?", options: ["F5", "F1", "Esc", "Ctrl + P"], answer: 0 },
      { type: "order", q: "Расставь шаги подготовки презентации.", items: ["составить план", "сделать титульный слайд", "оформить слайды с главными мыслями", "добавить слайд с источниками", "отрепетировать доклад"] },
      { type: "tf", q: "Верно или неверно?", items: [["Текст на слайде лучше не мельче 24 пт", true], ["Лучше вставить на слайд весь текст доклада и читать его", false], ["Заметки докладчика зрители не видят", true]] },
      { type: "single", q: "В каком формате сохраняется презентация PowerPoint?", options: [".pptx", ".docx", ".xlsx", ".txt"], answer: 0 },
    ],
  },
] });

/* ---------------------- Системный блок компьютера ---------------------- */
const PC_SVG = `<svg class="fig" viewBox="0 0 700 430" font-family="Manrope, sans-serif" font-size="12">
<g data-p="case"><rect x="30" y="16" width="360" height="398" rx="14" fill="#2b2f36"/><rect x="42" y="28" width="336" height="374" rx="8" fill="#3a3f48"/></g>
<g data-p="mb"><rect x="70" y="40" width="270" height="250" rx="4" fill="#1f6f43"/><g stroke="#3fa66b" stroke-width="1.2" fill="none"><path d="M90 280 v-40 h40 M300 60 h20 v60 M110 60 v30 h20"/></g><text x="300" y="282" fill="#bfe8cf" font-size="11" text-anchor="end">материнская плата</text></g>
<g data-p="io"><rect x="48" y="44" width="20" height="110" fill="#9aa1ab"/><g fill="#2b2f36"><rect x="52" y="52" width="12" height="8"/><rect x="52" y="66" width="12" height="8"/><rect x="52" y="80" width="12" height="8"/><circle cx="58" cy="104" r="4"/><circle cx="58" cy="118" r="4"/><rect x="52" y="132" width="12" height="14"/></g></g>
<g data-p="cpu"><rect x="110" y="70" width="90" height="90" rx="6" fill="#c0c6cf"/><circle cx="155" cy="115" r="36" fill="#7d8691"/><g stroke="#c0c6cf" stroke-width="5"><path d="M155 85 v60 M125 115 h60 M134 94 l42 42 M176 94 l-42 42"/></g><circle cx="155" cy="115" r="9" fill="#2b2f36"/><text x="155" y="176" fill="#fff" text-anchor="middle">процессор + кулер</text></g>
<g data-p="ram"><g fill="#0b7285" stroke="#5fd3e6"><rect x="222" y="62" width="12" height="110"/><rect x="240" y="62" width="12" height="110"/><rect x="258" y="62" width="12" height="110"/><rect x="276" y="62" width="12" height="110"/></g><text x="255" y="188" fill="#fff" text-anchor="middle">ОЗУ</text></g>
<g data-p="gpu"><rect x="84" y="206" width="250" height="44" rx="5" fill="#111"/><circle cx="140" cy="228" r="17" fill="#333" stroke="#666"/><circle cx="210" cy="228" r="17" fill="#333" stroke="#666"/><text x="292" y="232" fill="#ffd43b" text-anchor="middle" font-weight="700">GPU</text></g>
<g data-p="psu"><rect x="56" y="320" width="150" height="72" rx="5" fill="#1c1f24" stroke="#555"/><circle cx="100" cy="356" r="26" fill="#2b2f36" stroke="#666"/><path d="M84 356 h32 M100 340 v32" stroke="#555" stroke-width="3"/><text x="160" y="360" fill="#fff" text-anchor="middle">блок питания</text></g>
<g data-p="ssd"><rect x="230" y="318" width="140" height="30" rx="3" fill="#3b5bdb"/><text x="300" y="338" fill="#fff" text-anchor="middle">SSD</text></g>
<g data-p="hdd"><rect x="230" y="356" width="140" height="38" rx="3" fill="#868e96"/><circle cx="270" cy="375" r="13" fill="#adb5bd" stroke="#495057"/><text x="320" y="380" fill="#fff" text-anchor="middle">HDD</text></g>
<g data-p="fan"><circle cx="360" cy="80" r="0"/><rect x="352" y="40" width="22" height="90" rx="3" fill="#495057"/><g stroke="#adb5bd" stroke-width="2"><path d="M356 60 h14 M356 75 h14 M356 90 h14 M356 105 h14"/></g></g>
<g data-p="monitor"><rect x="430" y="40" width="240" height="150" rx="8" fill="#212529"/><rect x="440" y="50" width="220" height="128" fill="#74c0fc"/><path d="M440 178 l70 -60 l40 30 l40 -50 l70 80z" fill="#40c057" opacity=".8"/><rect x="535" y="190" width="30" height="24" fill="#495057"/><rect x="505" y="214" width="90" height="8" rx="4" fill="#495057"/></g>
<g data-p="keyboard"><rect x="430" y="250" width="200" height="56" rx="6" fill="#dee2e6" stroke="#868e96"/><g fill="#fff" stroke="#adb5bd">${Array.from({ length: 3 }, (_, r) => Array.from({ length: 11 }, (_, c) => `<rect x="${438 + c * 17}" y="${257 + r * 15}" width="13" height="11" rx="2"/>`).join("")).join("")}</g></g>
<g data-p="mouse"><rect x="646" y="254" width="32" height="50" rx="16" fill="#dee2e6" stroke="#868e96"/><path d="M662 254 v18" stroke="#868e96"/></g>
<g data-p="speakers"><rect x="430" y="330" width="40" height="70" rx="6" fill="#343a40"/><circle cx="450" cy="352" r="9" fill="#868e96"/><circle cx="450" cy="380" r="13" fill="#868e96"/><rect x="630" y="330" width="40" height="70" rx="6" fill="#343a40"/><circle cx="650" cy="352" r="9" fill="#868e96"/><circle cx="650" cy="380" r="13" fill="#868e96"/></g>
<text x="550" y="370" text-anchor="middle" fill="#868e96">периферия</text></svg>`;
SP.patch("informatics", "pc", l => l.blocks.splice(1, 0, DIAGRAM({ title: "Системный блок и периферия · нажимай на части", svg: PC_SVG, parts: {
  case: ["Корпус системного блока", "металлический короб, в котором закреплены все комплектующие; защищает их и помогает охлаждению"],
  mb: ["Материнская плата", "главная плата: к ней подключено **всё остальное**. По её дорожкам (шинам) детали обмениваются данными"],
  cpu: ["Процессор (CPU) и кулер", "«мозг» компьютера: выполняет команды программ — миллиарды операций в секунду (частота в ГГц). Кулер (радиатор + вентилятор) отводит тепло"],
  ram: ["Оперативная память (ОЗУ)", "быстрая **временная** память: в ней хранятся запущенные программы и открытые файлы. При выключении данные стираются. Объём — обычно 8–32 Гбайт"],
  gpu: ["Видеокарта (GPU)", "строит изображение и передаёт его на монитор; мощная видеокарта нужна для игр, 3D и нейросетей"],
  psu: ["Блок питания", "превращает переменный ток розетки 220 В в постоянный 12, 5 и 3,3 В для деталей компьютера"],
  ssd: ["Твердотельный накопитель (SSD)", "**долговременная** память на микросхемах: быстрый, бесшумный; на нём — операционная система и файлы"],
  hdd: ["Жёсткий диск (HDD)", "долговременная память на вращающихся магнитных дисках: медленнее SSD, но дешевле за гигабайт — для архивов, фильмов"],
  fan: ["Корпусной вентилятор", "прогоняет воздух через корпус: холодный — внутрь спереди, горячий — наружу сзади"],
  io: ["Задняя панель разъёмов", "USB, сетевой порт (Ethernet), аудиовыходы, HDMI/DisplayPort — сюда подключают периферию"],
  monitor: ["Монитор", "устройство **вывода**: показывает изображение. Размер — по диагонали в дюймах, чёткость — разрешение (например 1920 × 1080)"],
  keyboard: ["Клавиатура", "устройство **ввода** текста и команд"],
  mouse: ["Мышь", "устройство **ввода**: управляет указателем на экране"],
  speakers: ["Колонки", "устройство **вывода** звука"],
} })));

/* ------------------------------ Глаз ------------------------------ */
const EYE_SVG = `<svg class="fig" translate="no" viewBox="0 0 640 340" font-family="Manrope,sans-serif" font-size="13" font-weight="700">
<g data-p="sclera"><path d="M212 95 A140 140 0 1 1 212 245" fill="#ffffff" stroke="#adb5bd" stroke-width="10"/></g>
<g data-p="choroid"><path d="M226 95 A128 128 0 1 1 226 245" fill="none" stroke="#c2255c" stroke-width="7"/></g>
<g data-p="retina"><path d="M239 90 A121 121 0 1 1 239 250" fill="none" stroke="#ed7300" stroke-width="7"/></g>
<g data-p="vitreous"><path d="M254 85 A114 114 0 1 1 254 255 L242 222 Q288 170 242 118Z" fill="#dbf0ff"/><text x="342" y="214" text-anchor="middle" fill="#2c5c85">стекловидное тело</text></g>
<path d="M212 95 L241 109 V231 L212 245 Q141 170 212 95" fill="#effaff"/>
<g data-p="cornea"><path d="M212 95 Q140 170 212 245" fill="none" stroke="#3697de" stroke-width="7"/></g>
<g data-p="iris"><path d="M220 107 L220 150 M220 190 L220 233" stroke="#1971c2" stroke-width="12" stroke-linecap="round"/></g>
<g data-p="pupil"><rect x="212" y="156" width="16" height="28" fill="#f3faff" stroke="#343a40" stroke-dasharray="3 3"/></g>
<g data-p="lens"><ellipse cx="248" cy="170" rx="18" ry="46" fill="#ffe8cc" stroke="#cc6600" stroke-width="2"/></g>
<g data-p="nerve"><path d="M449 199 C510 217 540 240 610 250 L610 280 C540 275 500 255 441 219 Z" fill="#ffd8a8" stroke="#e8590c" stroke-width="2"/></g>
<g data-p="light" fill="none" stroke="#e0a000" stroke-width="3">
  <path d="M20 155 H178 L231 161 L265 163 L451 170 M20 185 H178 L231 179 L265 177 L451 170"/>
  <path d="M137 149 L147 155 L137 161 M137 179 L147 185 L137 191"/>
  <text x="24" y="134" fill="#955000" stroke="none">свет</text>
</g>
<g data-p="yellow"><circle cx="451" cy="170" r="8" fill="#ffce25" stroke="#a5620e" stroke-width="2"/></g>
<g data-p="blind"><circle cx="444" cy="210" r="8" fill="#fff" stroke="#495057" stroke-width="2"/></g></svg>`;
SP.patch("biology", "nervous", l => l.blocks.push(DIAGRAM({ title: "Строение глаза · нажимай на части", svg: EYE_SVG, parts: {
  cornea: ["Роговица", "прозрачная «линза-окошко» спереди глаза: первой преломляет свет"],
  iris: ["Радужная оболочка", "окрашенная часть (цвет глаз); мышцы радужки сужают и расширяют зрачок"],
  pupil: ["Зрачок", "отверстие в радужке: на ярком свету сужается, в темноте расширяется"],
  lens: ["Хрусталик", "живая двояковыпуклая линза: меняет кривизну, чтобы фокусировать близкие и далёкие предметы (**аккомодация**)"],
  vitreous: ["Стекловидное тело", "прозрачное студенистое вещество, заполняет глаз и сохраняет его форму"],
  retina: ["Сетчатка", "внутренняя оболочка с рецепторами: **палочки** (сумеречное зрение) и **колбочки** (цвет). Изображение на ней перевёрнутое — мозг его «переворачивает»"],
  yellow: ["Жёлтое пятно", "место наибольшего скопления колбочек — здесь самое чёткое зрение"],
  blind: ["Слепое пятно", "место выхода зрительного нерва: здесь нет рецепторов, и мы ничего не видим"],
  nerve: ["Зрительный нерв", "передаёт сигналы от сетчатки в **затылочную долю** коры головного мозга"],
  choroid: ["Сосудистая оболочка", "питает глаз кровью; её тёмный пигмент поглощает лишний свет"],
  sclera: ["Белочная оболочка (склера)", "плотная наружная оболочка: защищает глаз и держит форму"],
  light: ["Путь света", "роговица → зрачок → хрусталик → стекловидное тело → сетчатка"],
} })));

/* ------------------------------ Сердце ------------------------------ */
function heartFlowDiagram(en) {
  const title = en ? "Blood flow through the heart" : "Путь крови через сердце";
  const blue="#2854ad", red="#ad253d";
  const pair=(x,y,a,b,color="white")=>`<text x="${x}" y="${y}" fill="${color}">${a}<tspan x="${x}" dy="20">${b}</tspan></text>`;
  const chamber=(id,x,y,c,a,b)=>`<g data-p="${id}">
    <rect x="${x}" y="${y}" width="176" height="106" rx="22" fill="${c}"/>
    ${pair(x+88,y+48,a,b)}</g>`;
  return `<svg class="fig" translate="no" viewBox="0 0 760 388" role="img" aria-label="${title}" font-family="Manrope,sans-serif" font-size="16" font-weight="700" text-anchor="middle">
    <g data-p="vc">
      ${pair(97,75,en?"Venae cavae":"Полые вены",en?"from the body":"от тела",blue)}
      <path d="M37 110 H164 V101 L191 116 L164 131 V122 H37 Z" fill="${blue}"/>
    </g>
    <g data-p="pv">
      ${pair(663,75,en?"Pulmonary veins":"Лёгочные вены",en?"from the lungs":"из лёгких",red)}
      <path d="M723 110 H596 V101 L569 116 L596 131 V122 H723 Z" fill="${red}"/>
    </g>
    ${chamber("ra",193,32,"#3e6dcc",en?"Right":"Правое",en?"atrium":"предсердие")}
    ${chamber("la",391,32,"#ca4254",en?"Left":"Левое",en?"atrium":"предсердие")}
    <g data-p="septum"><rect x="374" y="34" width="12" height="284" rx="6" fill="#7950ad"/></g>
    <g data-p="valves">
      ${[281,479].map((x,i)=>`<g transform="translate(${x} 138)">
        <path d="M-7 0 H7 V49 H18 L0 74 L-18 49 H-7 Z" fill="${i?red:blue}"/>
        <path d="M-56 12 Q-24 13 -20 36 M56 12 Q24 13 20 36" stroke="#6747a1" fill="none" stroke-width="9" stroke-linecap="round"/>
      </g>`).join("")}
    </g>
    ${chamber("rv",193,214,blue,en?"Right":"Правый",en?"ventricle":"желудочек")}
    ${chamber("lv",391,214,red,en?"Left":"Левый",en?"ventricle":"желудочек")}
    <g data-p="pa">
      <path d="M191 240 H64 V231 L37 246 L64 261 V252 H191 Z" fill="${blue}"/>
      ${pair(97,283,en?"Pulmonary trunk":"Лёгочный ствол",en?"to the lungs":"к лёгким",blue)}
    </g>
    <g data-p="aorta">
      <path d="M569 240 H696 V231 L723 246 L696 261 V252 H569 Z" fill="${red}"/>
      ${pair(663,283,en?"Aorta":"Аорта",en?"to the body":"к телу",red)}
    </g>
    <text x="281" y="354" fill="${blue}" font-size="14">${en?"Less oxygen":"Меньше кислорода"}</text>
    <text x="479" y="354" fill="${red}" font-size="14">${en?"More oxygen":"Больше кислорода"}</text>
  </svg>`;
}
const HEART_SVG = heartFlowDiagram(false);
SP.patch("biology", "body", l => l.blocks.push(DIAGRAM({ title: "Строение сердца (вид спереди: правая половина сердца — слева на рисунке) · нажимай", svg: HEART_SVG, parts: {
  ra: ["Правое предсердие", "принимает **венозную** кровь (бедную кислородом) от всего тела по полым венам"],
  rv: ["Правый желудочек", "выталкивает венозную кровь в лёгочную артерию — начинается **малый круг** кровообращения"],
  la: ["Левое предсердие", "принимает **артериальную** кровь (богатую кислородом) из лёгких по лёгочным венам"],
  lv: ["Левый желудочек", "самая толстая и сильная камера: выталкивает кровь в аорту — начинается **большой круг**"],
  aorta: ["Аорта", "самая крупная артерия: несёт насыщенную кислородом кровь ко всем органам"],
  pa: ["Лёгочная артерия", "несёт венозную кровь от правого желудочка в лёгкие, где она насыщается кислородом"],
  vc: ["Полые вены", "верхняя и нижняя полые вены приносят венозную кровь от тела в правое предсердие"],
  pv: ["Лёгочные вены", "приносят артериальную кровь из лёгких в левое предсердие"],
  valves: ["Клапаны", "створчатые клапаны между предсердиями и желудочками пропускают кровь **только в одну сторону**"],
  septum: ["Перегородка", "разделяет левую и правую половины: артериальная и венозная кровь не смешиваются"],
} })));

/* ------------------------------ Вулкан ------------------------------ */
const VOLCANO_SVG = `<svg class="fig" viewBox="0 0 640 400" font-family="Manrope, sans-serif" font-size="12">
<rect width="640" height="400" fill="#e7f5ff"/>
<g data-p="ash"><g fill="#868e96" opacity=".85"><circle cx="320" cy="60" r="34"/><circle cx="360" cy="40" r="28"/><circle cx="285" cy="45" r="24"/><circle cx="395" cy="70" r="22"/><circle cx="340" cy="90" r="20"/></g><text x="430" y="40" fill="#495057">пепел и газы</text></g>
<g data-p="crust"><rect y="300" width="640" height="100" fill="#a9825a"/><path d="M0 330 H640 M0 360 H640" stroke="#8b6b49" stroke-width="2"/></g>
<g data-p="cone"><path d="M90 300 L280 120 H360 L550 300 Z" fill="#8d6e63"/><path d="M130 280 L290 140 M500 280 L352 140" stroke="#6d4c41" stroke-width="3"/><text x="160" y="270" fill="#fff">конус</text></g>
<g data-p="crater"><path d="M280 120 Q320 145 360 120" fill="#5d4037"/><text x="370" y="114" fill="#5d4037">кратер</text></g>
<g data-p="lava"><path d="M330 128 Q348 110 363 114 C390 130 410 168 438 185 S482 232 517 257 Q529 263 556 300 H540 C513 267 471 238 430 197 S390 151 353 125 L333 132 Z" fill="#fa5252"/><text x="503" y="224" fill="#c92a2a">лава</text></g>
<g data-p="vent"><path d="M312 125 H328 L334 330 H306 Z" fill="#fd7e14"/><text x="342" y="290" fill="#fff">жерло</text></g>
<g data-p="side"><path d="M318 230 C280 225 244 215 191 204" stroke="#fd7e14" stroke-width="8" fill="none"/><circle cx="191" cy="204" r="7" fill="#fa5252"/></g>
<g data-p="chamber"><ellipse cx="320" cy="360" rx="120" ry="30" fill="#e8590c"/><text x="320" y="365" fill="#fff" text-anchor="middle" font-weight="700">магматический очаг</text></g></svg>`;
SP.patch("geography", "litho", l => l.blocks.push(DIAGRAM({ title: "Строение вулкана · нажимай на части", svg: VOLCANO_SVG, parts: {
  chamber: ["Магматический очаг", "скопление расплавленной горной породы (**магмы**) в земной коре на глубине нескольких километров"],
  vent: ["Жерло", "канал, по которому магма поднимается к поверхности"],
  crater: ["Кратер", "чашеобразное углубление на вершине вулкана, где выходит жерло"],
  cone: ["Вулканический конус", "гора из застывших слоёв лавы, пепла и обломков от прошлых извержений"],
  lava: ["Лава", "магма, излившаяся на поверхность; температура 1000–1200 °C"],
  ash: ["Пепел и вулканические газы", "мелкие частицы породы и газы (пар, углекислый газ, сернистый газ) поднимаются на километры"],
  side: ["Боковой кратер", "магма может прорваться не только наверху, но и сбоку конуса"],
  crust: ["Земная кора", "вулканы чаще всего стоят на **границах литосферных плит**: Камчатка, Курилы, Исландия, Япония. Самый высокий действующий вулкан Евразии — **Ключевская Сопка** (Камчатка)"],
} })));

/* ---------------------- Средневековый замок ---------------------- */
const CASTLE_SVG = `<svg class="fig" viewBox="0 0 680 400" font-family="Manrope, sans-serif" font-size="12">
<rect width="680" height="400" fill="#e7f5ff"/><rect y="330" width="680" height="70" fill="#8ce99a"/>
<g data-p="moat"><path d="M0 340 H680 V372 H0 Z" fill="#4dabf7"/><text x="600" y="362" fill="#fff">ров</text></g>
<g data-p="wall"><rect x="70" y="200" width="540" height="140" fill="#adb5bd"/><g fill="#adb5bd">${Array.from({ length: 27 }, (_, i) => `<rect x="${70 + i * 20}" y="188" width="12" height="14"/>`).join("")}</g></g>
<g data-p="merlons"><path d="M70 188 h540" stroke="#495057" stroke-width="2" stroke-dasharray="12 8"/></g>
<g data-p="tower"><rect x="40" y="150" width="70" height="190" fill="#868e96"/><path d="M34 150 L75 96 L116 150 Z" fill="#c92a2a"/><rect x="570" y="150" width="70" height="190" fill="#868e96"/><path d="M564 150 L605 96 L646 150 Z" fill="#c92a2a"/><rect x="70" y="200" width="10" height="30" fill="#212529"/><rect x="600" y="200" width="10" height="30" fill="#212529"/></g>
<g data-p="keep"><rect x="270" y="60" width="140" height="160" fill="#868e96"/><g fill="#868e96">${Array.from({ length: 7 }, (_, i) => `<rect x="${270 + i * 21}" y="48" width="14" height="14"/>`).join("")}</g><rect x="330" y="100" width="20" height="34" rx="10" fill="#212529"/><path d="M340 48 V14" stroke="#495057" stroke-width="2"/><path d="M340 14 h26 l-6 8 l6 8 h-26" fill="#e03131"/></g>
<g data-p="gate"><path d="M310 340 V280 Q340 250 370 280 V340 Z" fill="#5c3d2e"/><path d="M314 290 h52 M314 305 h52 M314 320 h52 M325 280 v60 M340 270 v70 M355 280 v60" stroke="#212529" stroke-width="2"/></g>
<g data-p="bridge"><path d="M300 340 L380 340 L380 348 L300 348 Z" fill="#8b5a2b"/><path d="M300 340 L280 300 M380 340 L400 300" stroke="#495057" stroke-width="2"/></g>
<g data-p="chapel"><rect x="440" y="250" width="70" height="80" fill="#dee2e6"/><path d="M432 250 L475 214 L518 250 Z" fill="#5f3dc4"/><path d="M475 214 v-16 M468 205 h14" stroke="#495057" stroke-width="2"/></g>
<g data-p="yard"><rect x="150" y="270" width="110" height="60" fill="#e9ecef"/><text x="205" y="305" text-anchor="middle" fill="#495057">двор</text></g></svg>`;
SP.patch("history", "middleages", l => l.blocks.push(DIAGRAM({ title: "Средневековый замок · нажимай на части", svg: CASTLE_SVG, parts: {
  keep: ["Донжон", "главная башня — жилище феодала и последнее убежище при осаде; на ней флаг владельца"],
  wall: ["Крепостная стена", "толщиной до нескольких метров; по верху — боевой ход для защитников"],
  merlons: ["Зубцы", "защищали лучников: стреляли в промежутки между зубцами, прячась за ними"],
  tower: ["Угловые башни", "выступали из стены, чтобы обстреливать врага сбоку; в стенах — узкие бойницы"],
  gate: ["Ворота и решётка", "самое уязвимое место; опускная железная решётка (герса) перекрывала проход"],
  bridge: ["Подъёмный мост", "на цепях: при опасности его поднимали, и ров становился непреодолимым"],
  moat: ["Ров", "широкая канава с водой вокруг стен — мешала подвести осадные башни и сделать подкоп"],
  chapel: ["Часовня", "небольшая церковь внутри замка — религия была важной частью жизни"],
  yard: ["Двор", "здесь были колодец, конюшни, кузница, склады — замок мог долго выдерживать осаду"],
} })));

/* ------------------------- Растение (1–4 класс) ------------------------- */
const PLANT_SVG = `<svg class="fig" viewBox="0 0 520 420" font-family="Manrope, sans-serif" font-size="12">
<rect width="520" height="300" fill="#e7f5ff"/><rect y="300" width="520" height="120" fill="#a9825a"/>
<g data-p="root"><g stroke="#f1e3c8" stroke-width="5" fill="none" stroke-linecap="round"><path d="M260 300 V390"/><path d="M260 320 L210 360 M260 330 L310 370 M260 350 L225 395 M260 360 L300 400 M210 360 L190 380 M310 370 L335 385"/></g><text x="360" y="350" fill="#fff">корень</text></g>
<g data-p="stem"><path d="M260 300 C258 240 262 180 260 110" stroke="#2f9e44" stroke-width="9" fill="none"/><text x="272" y="250" fill="#2b8a3e">стебель</text></g>
<g data-p="leaf"><path d="M258 230 C210 200 170 210 150 240 C190 250 230 250 258 230 Z" fill="#40c057"/><path d="M262 190 C310 160 350 168 372 198 C330 210 292 208 262 190 Z" fill="#40c057"/><path d="M258 230 L160 240 M262 190 L365 198" stroke="#2b8a3e" stroke-width="2"/><text x="120" y="226" fill="#2b8a3e">лист</text></g>
<g data-p="flower"><g fill="#f783ac">${[0, 60, 120, 180, 240, 300].map(a => `<ellipse cx="${260 + 26 * Math.cos(a * Math.PI / 180)}" cy="${90 + 26 * Math.sin(a * Math.PI / 180)}" rx="20" ry="13" transform="rotate(${a} ${260 + 26 * Math.cos(a * Math.PI / 180)} ${90 + 26 * Math.sin(a * Math.PI / 180)})"/>`).join("")}</g><circle cx="260" cy="90" r="14" fill="#fcc419"/><text x="305" y="60" fill="#c2255c">цветок</text></g>
<g data-p="fruit"><circle cx="372" cy="130" r="18" fill="#e03131"/><path d="M372 112 C368 104 360 100 352 100" stroke="#2b8a3e" stroke-width="3" fill="none"/><path d="M352 100 C330 105 300 130 262 150" stroke="#2f9e44" stroke-width="4" fill="none"/><text x="398" y="134" fill="#c92a2a">плод с семенами</text></g>
<g data-p="sun"><circle cx="460" cy="50" r="28" fill="#fcc419"/><text x="460" y="96" text-anchor="middle" fill="#e67700">свет</text></g></svg>`;
SP.patch("okrmir", "plants", l => l.blocks.splice(1, 0, DIAGRAM({ title: "Части растения · нажимай", svg: PLANT_SVG, parts: {
  root: ["Корень", "держит растение в земле и всасывает из почвы **воду** с растворёнными минеральными веществами"],
  stem: ["Стебель", "держит листья и цветки; по нему вода идёт от корня вверх, а питательные вещества — от листьев вниз"],
  leaf: ["Лист", "«кухня» растения: на свету из воды и углекислого газа делает питательные вещества и выделяет **кислород**"],
  flower: ["Цветок", "яркие лепестки привлекают насекомых-опылителей; из цветка развивается плод"],
  fruit: ["Плод с семенами", "внутри — семена; из семени вырастет новое растение"],
  sun: ["Солнечный свет", "без света растение не может питаться — поэтому комнатные растения ставят на подоконник"],
} })));

/* --------------------------- Огнетушитель --------------------------- */
const EXT_SVG = `<svg class="fig" viewBox="0 0 520 400" font-family="Manrope, sans-serif" font-size="12">
<g data-p="body"><rect x="200" y="110" width="110" height="270" rx="40" fill="#e03131"/><rect x="215" y="200" width="80" height="70" rx="6" fill="#fff"/><text x="255" y="232" text-anchor="middle" font-weight="700">ОП-4</text><text x="255" y="250" text-anchor="middle" font-size="10">порошковый</text></g>
<g data-p="valve"><rect x="230" y="78" width="50" height="36" rx="6" fill="#495057"/></g>
<g data-p="handle"><path d="M240 80 L180 50 L184 42 L252 70 Z" fill="#343a40"/><path d="M270 80 L330 64 L332 74 L274 90 Z" fill="#868e96"/></g>
<g data-p="pin"><circle cx="262" cy="70" r="12" fill="none" stroke="#fcc419" stroke-width="4"/><path d="M262 82 v8" stroke="#fcc419" stroke-width="3"/></g>
<g data-p="gauge"><circle cx="300" cy="100" r="14" fill="#fff" stroke="#212529" stroke-width="2"/><path d="M300 100 l7 -7" stroke="#2f9e44" stroke-width="2"/><path d="M290 96 a10 10 0 0 1 10 -6" stroke="#2f9e44" stroke-width="3" fill="none"/></g>
<g data-p="hose"><path d="M240 110 C150 140 140 240 160 300" stroke="#212529" stroke-width="10" fill="none"/></g>
<g data-p="nozzle"><path d="M152 296 L170 296 L178 340 L144 340 Z" fill="#212529"/></g></svg>`;
SP.patch("obzh", "fire", l => l.blocks.push(DIAGRAM({ title: "Устройство огнетушителя. Изучи схему вместе со взрослым", svg: EXT_SVG, parts: {
  pin: ["Чека с пломбой", "чека блокирует случайный пуск, а пломба помогает заметить её снятие. Не трогай исправный огнетушитель ради опыта"],
  hose: ["Шланг", "по шлангу подаётся огнетушащее вещество. Разные типы огнетушителей устроены по-разному"],
  nozzle: ["Раструб (сопло)", "формирует струю. Раструб углекислотного огнетушителя при работе сильно охлаждается. Опасно касаться его голыми руками"],
  handle: ["Рычаг", "управляет выпуском вещества под давлением. Обращаться с устройством должен подготовленный взрослый"],
  gauge: ["Манометр", "на моделях с индикатором зелёная зона означает рабочий диапазон давления. Состояние прибора проверяет специалист"],
  valve: ["Запорно-пусковое устройство", "открывает выход огнетушащего вещества"],
  body: ["Корпус", "на этикетке указаны вид вещества и допустимые классы пожара. ОП означает порошковый огнетушитель, ОУ — углекислотный. Подходят они для разных условий"],
} })));

/* -------------------- Воинские звания ВС РФ: погоны -------------------- */
// Simplified shoulder boards. Star positions and stripe counts follow
// Russian Defence Ministry Order 525, section V, tables 1 and 2.
SP.RANKS = [
  ["Солдаты, сержанты и старшины", [
    ["Рядовой", "нет звёзд и нашивок по званию", {}],
    ["Ефрейтор", "одна узкая поперечная нашивка", { l: [[0, 7]] }],
    ["Младший сержант", "две узкие поперечные нашивки", { l: [[0, 7], [9, 7]] }],
    ["Сержант", "три узкие поперечные нашивки", { l: [[0, 7], [9, 7], [18, 7]] }],
    ["Старший сержант", "одна широкая поперечная нашивка", { l: [[0, 21]] }],
    ["Старшина", "одна широкая продольная нашивка", { lv: true }],
  ]],
  ["Прапорщики", [
    ["Прапорщик", "две малые звезды вдоль погона без просветов", { s: [[25,98,5.2],[25,78,5.2]] }],
    ["Старший прапорщик", "три малые звезды вдоль погона без просветов", { s: [[25,98,5.2],[25,78,5.2],[25,58,5.2]] }],
  ]],
  ["Младшие офицеры · один просвет", [
    ["Младший лейтенант", "одна малая звезда на просвете", { p:1, s:[[25,82,5.2]] }],
    ["Лейтенант", "две малые звезды по бокам от просвета", { p:1, s:[[14,98,5.2],[36,98,5.2]] }],
    ["Старший лейтенант", "две малые звезды по бокам и одна выше на просвете", { p:1, s:[[14,98,5.2],[36,98,5.2],[25,78,5.2]] }],
    ["Капитан", "две малые звезды по бокам и две выше на просвете", { p:1, s:[[14,98,5.2],[36,98,5.2],[25,78,5.2],[25,58,5.2]] }],
  ]],
  ["Старшие офицеры · два просвета", [
    ["Майор", "одна звезда между просветами", { p:2, s:[[25,82,8]] }],
    ["Подполковник", "две звезды на просветах", { p:2, s:[[14,98,8],[36,98,8]] }],
    ["Полковник", "две звезды на просветах и одна выше между ними", { p:2, s:[[14,98,8],[36,98,8],[25,78,8]] }],
  ]],
  ["Высшие офицеры", [
    ["Генерал-майор", "одна вышитая звезда", { g:true, s:[[25,82,8.8]] }],
    ["Генерал-лейтенант", "две вышитые звезды вдоль погона", { g:true, s:[[25,98,8.8],[25,78,8.8]] }],
    ["Генерал-полковник", "три вышитые звезды вдоль погона", { g:true, s:[[25,98,8.8],[25,78,8.8],[25,58,8.8]] }],
    ["Генерал армии", "большая звезда, выше неё красная звезда в венке", { g:true, s:[[25,82,16]], e:true }],
    ["Маршал Российской Федерации", "большая звезда, над ней двуглавый орёл Государственного герба России без геральдического щита", { g:true, s:[[25,90,16]], e:true, m:true }],
  ]],
];
SP.RANKS_EN = [
  ["Soldiers, sergeants and sergeant majors", [
    ["Private", "no rank stripes or stars"],
    ["Lance corporal", "one narrow crosswise stripe"],
    ["Junior sergeant", "two narrow crosswise stripes"],
    ["Sergeant", "three narrow crosswise stripes"],
    ["Senior sergeant", "one broad crosswise stripe"],
    ["Sergeant major", "one broad lengthwise stripe"]
  ]],
  ["Warrant officers", [
    ["Warrant officer", "two small stars in a column with no coloured lines"],
    ["Senior warrant officer", "three small stars in a column with no coloured lines"]
  ]],
  ["Junior officers · one coloured line", [
    ["Junior lieutenant", "one small star on the line"],
    ["Lieutenant", "one small star on either side of the line"],
    ["Senior lieutenant", "two small stars side by side and one above them on the line"],
    ["Captain", "two small stars side by side and two above them on the line"]
  ]],
  ["Senior officers · two coloured lines", [
    ["Major", "one star between the lines"],
    ["Lieutenant colonel", "one star on each line"],
    ["Colonel", "one star on each line and one above them in the middle"]
  ]],
  ["General officers and marshal", [
    ["Major general", "one embroidered star"],
    ["Lieutenant general", "two embroidered stars in a column"],
    ["Colonel general", "three embroidered stars in a column"],
    ["Army general", "a large star with a red star in a wreath above it"],
    ["Marshal of the Russian Federation", "a large star with the double-headed eagle from the national coat of arms above it, without the shield"]
  ]]
];
const star = (x, y, r, fill) => { let d = ""; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.42 : r; d += (i ? "L" : "M") + (x + rr * Math.cos(a)).toFixed(1) + " " + (y + rr * Math.sin(a)).toFixed(1); } return `<path d="${d}Z" fill="${fill}" stroke="#8a6d1d" stroke-width=".6"/>`; };
SP.boardSvg = function (o) {
  const rim = o.g ? "#c92a2a" : "#374121", gold = "#f4ce58";
  let s = '<svg aria-hidden="true" viewBox="0 0 50 120" width="50" height="120"><path d="M3 118V15L14 5H36L47 15V118Z" fill="#4f5d36" stroke="'+rim+'" stroke-width="2"/>';
  if (o.g) for (let y=27;y<116;y+=6) s += '<path d="M5 '+y+'l20 -4 20 4" stroke="#788059" fill="none" stroke-width="1.6"/>';
  for (const x of o.p===2 ? [14,36] : o.p===1 ? [25] : [])
    s += '<rect x="'+(x-1.6)+'" y="6" width="3.2" height="111" fill="#d92a35"/>';
  for (const [y,h] of o.l || []) s += '<rect x="3" y="'+(82-y-h)+'" width="44" height="'+h+'" fill="'+gold+'"/>';
  if (o.lv) s += '<path d="M14.5 6H35.5V117H14.5Z" fill="'+gold+'"/>';
  if (o.e && o.m) {
    // The eagle is deliberately schematic at this scale.
    s += '<g fill="'+gold+'" stroke="#8a6d1d" stroke-width=".4"><path d="M22 48L19 42H14L18 38L23 40L25 44L27 40L32 38L36 42H31L28 48L39 42L41 40L40 52L35 50L37 56L30 53L32 59L27 56L30 63H20L23 56L18 59L20 53L13 56L15 50L10 52L9 40L11 42Z"/><path d="M14 37L13 33L17 35L19 32L21 35L24 33L22 37ZM28 37L26 33L29 35L31 32L33 35L37 33L36 37ZM22 32L20 27L23 29L25 25L27 29L30 27L28 32Z"/></g>';
  } else if (o.e) {
    s += '<path d="M21 30a13 13 0 1 0 8 0" fill="none" stroke="'+gold+'" stroke-width="3" stroke-dasharray="3 1"/>' + star(25,42,10,"#f03e3e");
  }
  for(const [x,y,r] of o.s || []) s += star(x,y,r,gold);
  return s + '<circle cx="25" cy="15" r="4" fill="#c5a53a" stroke="#6b5413"/></svg>';
};
SP.W.ranks = function (o) {
  const en = SP.courseText.english;
  const box = SP.wbox(o.title || (en ? "Russian military ranks · select a shoulder board" : "Войсковые звания ВС РФ · выбери погон"));
  box.setAttribute("translate","no");
  const info = el("div", { class:"winfo", role:"status", text:en ? "Select a shoulder board to see what the insignia mean." : "Нажми на погон, чтобы прочитать описание знаков различия." });
  SP.RANKS.forEach(([group,list],i)=>{
    const labels = en ? SP.RANKS_EN[i] : [group,list];
    const row = el("div", { class:"rk-row" });
    list.forEach(([, , opt], j)=>{
      const [name,desc] = labels[1][j];
      const button = el("button", { class:"rk", type:"button", title:name+" — "+desc, onclick:()=>{
        for (const b of box.querySelectorAll(".rk")) {
          b.classList.toggle("sel",b===button);
          b.setAttribute("aria-pressed",String(b===button));
        }
        info.replaceChildren(el("b",{text:name}), " — "+desc+".");
      } }, el("span",{class:"rk-b",html:SP.boardSvg(opt)}), el("span",{class:"rk-n",text:name}));
      button.setAttribute("aria-pressed","false");
      row.append(button);
    });
    box.append(el("div",{class:"rk-group",text:labels[0]}),row);
  });
  box.append(info,el("p",{ class:"whint", text:en
    ? "Simplified shoulder boards for comparison. Markings, colours and proportions vary by uniform. The English names describe Russian ranks. See Presidential Decree 293 of 11 March 2010 and Defence Ministry Order 525 of 9 October 2020, section V, tables 1 and 2."
    : "Учебная схема для сравнения. Просветы — цветные продольные полосы на офицерских погонах. Цвета, размеры и эмблемы показаны условно. Внешний вид зависит от формы одежды. См. Указ Президента РФ № 293 от 11.03.2010 и приказ Министра обороны РФ № 525 от 09.10.2020, раздел V, таблицы 1 и 2." }));
  return box;
};
SP.patch("obzh", "defense", l => {
  const i = l.blocks.findIndex(b => b.b === "tabs");
  l.blocks.splice(i < 0 ? l.blocks.length : i, 0,
    P("Воинское звание и должность — разные понятия. Знаки различия на погонах могут включать звёзды и полосы. У разных составов и видов формы они выглядят по-разному. Сравни войсковые и корабельные звания по строкам таблицы."),
    W("ranks", {}),
    T(["Войсковые звания", "Корабельные звания (ВМФ)"], [["рядовой", "матрос"], ["ефрейтор", "старший матрос"], ["младший сержант", "старшина 2-й статьи"], ["сержант", "старшина 1-й статьи"], ["старший сержант", "главный старшина"], ["старшина", "главный корабельный старшина"], ["прапорщик / старший прапорщик", "мичман / старший мичман"], ["лейтенанты", "те же: младший лейтенант, лейтенант, старший лейтенант"], ["капитан", "капитан-лейтенант"], ["майор", "капитан 3-го ранга"], ["подполковник", "капитан 2-го ранга"], ["полковник", "капитан 1-го ранга"], ["генерал-майор", "контр-адмирал"], ["генерал-лейтенант", "вице-адмирал"], ["генерал-полковник", "адмирал"], ["генерал армии", "адмирал флота"], ["Маршал Российской Федерации", "—"]]));
  l.tasks.push({ type: "order", q: "Расставь офицерские звания от младшего к старшему.", items: ["лейтенант", "капитан", "майор", "полковник", "генерал-майор"] },
    { type: "match", q: "Соотнеси войсковое и корабельное звание.", pairs: [["капитан", "капитан-лейтенант"], ["майор", "капитан 3-го ранга"], ["генерал-майор", "контр-адмирал"]] });
});
