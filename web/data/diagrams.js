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
const EYE_SVG = `<svg class="fig" viewBox="0 0 640 340" font-family="Manrope, sans-serif" font-size="12">
<g data-p="sclera"><circle cx="330" cy="170" r="140" fill="#fff" stroke="#adb5bd" stroke-width="10"/></g>
<g data-p="choroid"><circle cx="330" cy="170" r="128" fill="none" stroke="#c2255c" stroke-width="6" stroke-dasharray="560 300" stroke-dashoffset="-120"/></g>
<g data-p="retina"><circle cx="330" cy="170" r="121" fill="none" stroke="#f08c00" stroke-width="6" stroke-dasharray="520 300" stroke-dashoffset="-140"/></g>
<g data-p="vitreous"><circle cx="340" cy="170" r="112" fill="#e7f5ff"/><text x="360" y="176" text-anchor="middle" fill="#74a5c9">стекловидное тело</text></g>
<g data-p="cornea"><path d="M205 95 Q140 170 205 245" fill="#d0ebff" stroke="#4dabf7" stroke-width="5"/></g>
<g data-p="iris"><path d="M214 118 L214 148 M214 192 L214 222" stroke="#1971c2" stroke-width="12" stroke-linecap="round"/></g>
<g data-p="pupil"><rect x="206" y="150" width="16" height="40" fill="none" stroke="#000" stroke-dasharray="3 3"/></g>
<g data-p="lens"><ellipse cx="240" cy="170" rx="18" ry="46" fill="#ffe8cc" stroke="#e8590c" stroke-width="2"/></g>
<g data-p="yellow"><circle cx="465" cy="160" r="9" fill="#fab005"/></g>
<g data-p="blind"><circle cx="458" cy="210" r="8" fill="#fff" stroke="#495057" stroke-width="2"/></g>
<g data-p="nerve"><path d="M462 205 C510 220 540 240 610 250 L610 280 C540 275 500 255 455 225 Z" fill="#ffd8a8" stroke="#e8590c" stroke-width="2"/></g>
<g data-p="light"><path d="M20 140 L210 160 M20 200 L210 180" stroke="#fab005" stroke-width="3"/><path d="M258 160 L465 160 M258 180 L465 160" stroke="#fab005" stroke-width="2" stroke-dasharray="6 4"/><text x="24" y="128" fill="#e67700">свет</text></g></svg>`;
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
const HEART_SVG = `<svg class="fig" viewBox="0 0 600 420" font-family="Manrope, sans-serif" font-size="12" text-anchor="middle">
<g data-p="vc"><rect x="150" y="20" width="34" height="110" rx="10" fill="#4c6ef5"/><rect x="150" y="300" width="34" height="100" rx="10" fill="#4c6ef5"/><text x="120" y="60" fill="#364fc7">полые</text><text x="120" y="74" fill="#364fc7">вены</text></g>
<g data-p="pa"><path d="M250 150 C250 80 230 60 190 40" stroke="#748ffc" stroke-width="30" fill="none"/><text x="190" y="20" fill="#4263eb">лёгочная артерия → в лёгкие</text></g>
<g data-p="aorta"><path d="M330 160 C330 60 380 30 440 40 C480 46 490 80 490 120" stroke="#e03131" stroke-width="34" fill="none"/><text x="470" y="22" fill="#c92a2a">аорта → к телу</text></g>
<g data-p="pv"><rect x="430" y="150" width="90" height="26" rx="10" fill="#ff8787"/><text x="555" y="168" fill="#e03131">лёгочные</text><text x="555" y="182" fill="#e03131">вены</text></g>
<g data-p="ra"><rect x="160" y="120" width="130" height="110" rx="40" fill="#748ffc"/><text x="225" y="170" fill="#fff" font-weight="700">правое</text><text x="225" y="186" fill="#fff" font-weight="700">предсердие</text></g>
<g data-p="la"><rect x="310" y="120" width="130" height="110" rx="40" fill="#ff8787"/><text x="375" y="170" fill="#fff" font-weight="700">левое</text><text x="375" y="186" fill="#fff" font-weight="700">предсердие</text></g>
<g data-p="rv"><path d="M170 240 H290 V330 C290 370 250 390 230 390 C190 360 170 300 170 240 Z" fill="#4263eb"/><text x="235" y="300" fill="#fff" font-weight="700">правый</text><text x="235" y="316" fill="#fff" font-weight="700">желудочек</text></g>
<g data-p="lv"><path d="M310 240 H440 C440 320 400 390 320 400 C312 380 310 360 310 330 Z" fill="#e03131"/><text x="375" y="300" fill="#fff" font-weight="700">левый</text><text x="375" y="316" fill="#fff" font-weight="700">желудочек</text></g>
<g data-p="valves"><path d="M175 235 h110 M315 235 h120" stroke="#fff" stroke-width="5" stroke-dasharray="14 6"/></g>
<g data-p="septum"><rect x="295" y="120" width="10" height="285" fill="#862e9c"/></g></svg>`;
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
<g data-p="lava"><path d="M340 125 C380 170 400 210 450 250 C470 268 490 290 505 300 L490 300 C460 270 420 240 395 210 C370 180 350 150 330 125 Z" fill="#fa5252"/><text x="470" y="240" fill="#c92a2a">лава</text></g>
<g data-p="vent"><path d="M312 125 H328 L334 330 H306 Z" fill="#fd7e14"/><text x="342" y="290" fill="#fff">жерло</text></g>
<g data-p="side"><path d="M318 230 C280 225 250 215 220 205" stroke="#fd7e14" stroke-width="8" fill="none"/><circle cx="218" cy="204" r="7" fill="#fa5252"/></g>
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
SP.patch("obzh", "fire", l => l.blocks.push(DIAGRAM({ title: "Огнетушитель · нажимай на части", svg: EXT_SVG, parts: {
  pin: ["Чека с пломбой", "шаг 1: **выдерни чеку** — без этого рычаг не нажмётся"],
  hose: ["Шланг", "шаг 2: **направь** шланг на огонь, держа его за раструб"],
  nozzle: ["Раструб (сопло)", "направляй струю **на основание пламени**, а не на дым; с расстояния 2–3 м"],
  handle: ["Рычаг", "шаг 3: **нажми на рычаг** — порошок или углекислота выходят под давлением"],
  gauge: ["Манометр", "стрелка должна быть в **зелёной** зоне — значит, огнетушитель заряжен"],
  valve: ["Запорно-пусковое устройство", "открывает выход огнетушащего вещества"],
  body: ["Корпус", "на этикетке — тип: **ОП** — порошковый (почти любой пожар), **ОУ** — углекислотный (электроприборы под напряжением до 1000 В); число — масса заряда в кг"],
} })));

/* -------------------- Воинские звания ВС РФ: погоны -------------------- */
// Схематичные погоны (повседневно-парадный вариант, сухопутные войска): s — звёзды [x, y, r], l — лычки, p — просветы
SP.RANKS = [
  ["Солдаты и сержанты", [
    ["Рядовой", "чистый погон без знаков различия", { }],
    ["Ефрейтор", "одна узкая поперечная лычка", { l: [[0, 6]] }],
    ["Младший сержант", "две узкие лычки", { l: [[0, 6], [10, 6]] }],
    ["Сержант", "три узкие лычки", { l: [[0, 6], [10, 6], [20, 6]] }],
    ["Старший сержант", "одна широкая поперечная лычка", { l: [[0, 16]] }],
    ["Старшина", "одна широкая продольная лычка", { lv: true }],
  ]],
  ["Прапорщики", [
    ["Прапорщик", "две звёздочки вдоль погона, без просветов", { s: [[25, 70, 5], [25, 52, 5]] }],
    ["Старший прапорщик", "три звёздочки вдоль погона", { s: [[25, 74, 5], [25, 58, 5], [25, 42, 5]] }],
  ]],
  ["Младшие офицеры (один просвет)", [
    ["Младший лейтенант", "одна малая звезда на просвете", { p: 1, s: [[25, 70, 5]] }],
    ["Лейтенант", "две малые звезды по бокам от просвета", { p: 1, s: [[14, 74, 5], [36, 74, 5]] }],
    ["Старший лейтенант", "три малые звезды: две по бокам, одна на просвете", { p: 1, s: [[14, 74, 5], [36, 74, 5], [25, 56, 5]] }],
    ["Капитан", "четыре малые звезды: две по бокам, две на просвете", { p: 1, s: [[14, 74, 5], [36, 74, 5], [25, 56, 5], [25, 40, 5]] }],
  ]],
  ["Старшие офицеры (два просвета)", [
    ["Майор", "одна большая звезда между просветами", { p: 2, s: [[25, 70, 7]] }],
    ["Подполковник", "две большие звезды на просветах", { p: 2, s: [[16, 74, 7], [34, 74, 7]] }],
    ["Полковник", "три большие звезды: две на просветах, одна между ними", { p: 2, s: [[16, 74, 7], [34, 74, 7], [25, 52, 7]] }],
  ]],
  ["Высшие офицеры (погоны с зигзагообразным шитьём)", [
    ["Генерал-майор", "одна звезда", { g: true, s: [[25, 72, 7]] }],
    ["Генерал-лейтенант", "две звезды вдоль погона", { g: true, s: [[25, 76, 7], [25, 56, 7]] }],
    ["Генерал-полковник", "три звезды вдоль погона", { g: true, s: [[25, 80, 7], [25, 61, 7], [25, 42, 7]] }],
    ["Генерал армии", "одна большая звезда и эмблема Вооружённых Сил", { g: true, s: [[25, 70, 13]], e: true }],
    ["Маршал Российской Федерации", "большая звезда и Государственный герб России — высшее воинское звание", { g: true, s: [[25, 70, 13]], e: true, m: true }],
  ]],
];
const star = (x, y, r, fill) => { let d = ""; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.42 : r; d += (i ? "L" : "M") + (x + rr * Math.cos(a)).toFixed(1) + " " + (y + rr * Math.sin(a)).toFixed(1); } return `<path d="${d}Z" fill="${fill}" stroke="#8a6d1d" stroke-width=".6"/>`; };
SP.boardSvg = function (o) {
  const field = o.g ? "#d4a72c" : "#4f5d36", gold = o.g ? "#f3f0e6" : "#e8c34a";
  let s = `<svg viewBox="0 0 50 120" width="50" height="120"><path d="M3 118 V22 L25 4 L47 22 V118 Z" fill="${field}" stroke="${o.g ? "#9c7a12" : "#2f3a1f"}" stroke-width="1.5"/>`;
  if (o.g) s += `<path d="M8 112 ${Array.from({ length: 11 }, (_, i) => `L${i % 2 ? 42 : 8} ${104 - i * 7.5}`).join(" ")}" stroke="#b8901c" stroke-width="1.5" fill="none"/>`;
  if (o.p === 1) s += `<rect x="23" y="26" width="4" height="92" fill="#c92a2a"/>`;
  if (o.p === 2) s += `<rect x="14" y="26" width="4" height="92" fill="#c92a2a"/><rect x="32" y="26" width="4" height="92" fill="#c92a2a"/>`;
  for (const [y, h] of o.l || []) s += `<rect x="3" y="${92 - y - h}" width="44" height="${h}" fill="${gold}"/>`;
  if (o.lv) s += `<rect x="18" y="20" width="14" height="98" fill="${gold}"/>`;
  if (o.e) s += o.m ? `<path d="M19 36 l6 -8 l6 8 l-3 8 h-6z" fill="#c92a2a" stroke="#8a6d1d" stroke-width=".8"/>` : `<circle cx="25" cy="38" r="7" fill="#c92a2a" stroke="#8a6d1d"/>`;
  for (const [x, y, r] of o.s || []) s += star(x, y, r, o.g ? "#e9ecef" : "#f2c94c");
  s += `<circle cx="25" cy="18" r="4" fill="${o.g ? "#b8901c" : "#c5a53a"}" stroke="#6b5413"/></svg>`;
  return s;
};
SP.W.ranks = function (o) {
  const box = SP.wbox(o.title || "Воинские звания и погоны ВС РФ · наведи или нажми на погон");
  const info = el("div", { class: "winfo", html: "Нажми на погон — появится описание знаков различия." });
  for (const [group, list] of SP.RANKS) {
    box.append(el("div", { class: "rk-group", text: group }), el("div", { class: "rk-row" }, list.map(([name, d, opt]) =>
      el("button", { class: "rk", title: name + ": " + d, onclick: e => { $$(".rk", box).forEach(b => b.classList.remove("sel")); e.currentTarget.classList.add("sel"); info.innerHTML = `<b>${name}</b> — ${d}.`; } },
        el("span", { class: "rk-b", html: SP.boardSvg(opt) }), el("span", { class: "rk-n", text: name })))));
  }
  box.append(info, el("p", { class: "whint", text: "Схема знаков различия сухопутных войск по Указу Президента РФ № 531 от 08.05.2005 «О военной форме одежды, знаках различия военнослужащих…» (с изменениями; данные на 2024 год). Звёзды и лычки — на погонах повседневной и парадной формы; на полевой форме — погон цвета ткани." }));
  return box;
};
SP.patch("obzh", "defense", l => {
  const i = l.blocks.findIndex(b => b.b === "tabs");
  l.blocks.splice(i < 0 ? l.blocks.length : i, 0,
    P("Каждый военнослужащий имеет **воинское звание**. Оно показано на **погонах**: у солдат и сержантов — лычки, у прапорщиков — звёздочки без просветов, у офицеров — звёзды и **просветы** (продольные полосы), у генералов — золотое зигзагообразное шитьё."),
    W("ranks", {}),
    T(["Войсковые звания", "Корабельные звания (ВМФ)"], [["рядовой", "матрос"], ["ефрейтор", "старший матрос"], ["младший сержант", "старшина 2-й статьи"], ["сержант", "старшина 1-й статьи"], ["старший сержант", "главный старшина"], ["старшина", "главный корабельный старшина"], ["прапорщик / старший прапорщик", "мичман / старший мичман"], ["лейтенанты", "те же: младший лейтенант, лейтенант, старший лейтенант"], ["капитан", "капитан-лейтенант"], ["майор", "капитан 3-го ранга"], ["подполковник", "капитан 2-го ранга"], ["полковник", "капитан 1-го ранга"], ["генерал-майор", "контр-адмирал"], ["генерал-лейтенант", "вице-адмирал"], ["генерал-полковник", "адмирал"], ["генерал армии", "адмирал флота"], ["Маршал Российской Федерации", "—"]]));
  l.tasks.push({ type: "order", q: "Расставь офицерские звания от младшего к старшему.", items: ["лейтенант", "капитан", "майор", "полковник", "генерал-майор"] },
    { type: "match", q: "Соотнеси войсковое и корабельное звание.", pairs: [["капитан", "капитан-лейтенант"], ["майор", "капитан 3-го ранга"], ["генерал-майор", "контр-адмирал"]] });
});
