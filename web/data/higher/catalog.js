"use strict";
// Permanent IDs follow the original subject list. New entries can join any faculty.
SP.higher.catalog(`
1|math511|Высшая математика|Higher mathematics
2|math511|Математический анализ|Calculus
3|math511|Линейная алгебра|Linear algebra
4|math511|Аналитическая геометрия|Analytic geometry
5|math511|Дискретная математика|Discrete mathematics
6|math511|Теория вероятностей|Probability theory
7|math511|Математическая статистика|Mathematical statistics
8|math511|Дифференциальные уравнения|Differential equations
9|math511|Теория графов|Graph theory
10|math511|Численные методы|Numerical methods
11|math511|Математическая логика|Mathematical logic
12|math511|Комплексный анализ|Complex analysis
13|physics|Общая физика|General physics
14|physics|Теоретическая механика|Theoretical mechanics
15|physics|Квантовая физика|Quantum physics
16|physics|Термодинамика|Thermodynamics
17|physics|Электродинамика|Electrodynamics
18|physics|Оптика|Optics
19|physics|Ядерная физика|Nuclear physics
20|physics|Астрофизика|Astrophysics
21|chemistry|Органическая химия|Organic chemistry
22|chemistry|Неорганическая химия|Inorganic chemistry
23|biology|Биохимия|Biochemistry
24|biology|Генетика|Genetics
25|biology|Микробиология|Microbiology
26|biology|Экология|Ecology
27|geography|Геология|Geology
28|informatics|Основы программирования|Programming fundamentals
29|informatics|Алгоритмы и структуры данных|Algorithms and data structures
30|informatics|Объектно-ориентированное программирование|Object-oriented programming
31|informatics|Базы данных|Databases
32|informatics|Операционные системы|Operating systems
33|informatics|Компьютерные сети|Computer networks
34|lock|Информационная безопасность|Information security
35|informatics|Архитектура компьютеров|Computer architecture
36|informatics|Веб-разработка|Web development
37|informatics|Искусственный интеллект|Artificial intelligence
38|informatics|Машинное обучение|Machine learning
39|art|Компьютерная графика|Computer graphics
40|informatics|Программная инженерия|Software engineering
41|informatics|Робототехника|Robotics
42|math511|Инженерная графика|Engineering drawing
43|math511|Начертательная геометрия|Descriptive geometry
44|physics|Сопротивление материалов|Mechanics of materials
45|chemistry|Материаловедение|Materials science
46|physics|Электротехника|Electrical engineering
47|informatics|Электроника|Electronics
48|informatics|Схемотехника|Circuit design
49|physics|Детали машин|Machine elements
50|physics|Гидравлика|Hydraulics
51|physics|Аэродинамика|Aerodynamics
52|math511|Метрология|Metrology
53|physics|Теория автоматического управления|Automatic control theory
54|obzh|Безопасность жизнедеятельности|Health and safety
55|social|Экономическая теория|Economic theory
56|social|Микроэкономика|Microeconomics
57|globe|Макроэкономика|Macroeconomics
58|doc|Бухгалтерский учёт|Accounting
59|social|Финансы и кредит|Finance and credit
60|social|Менеджмент|Management
61|social|Маркетинг|Marketing
62|social|Предпринимательство|Entrepreneurship
63|globe|Логистика|Logistics
64|math511|Эконометрика|Econometrics
65|clock|Управление проектами|Project management
66|doc|Налогообложение|Taxation
67|book|Философия|Philosophy
68|math511|Логика|Logic
69|user|Психология|Psychology
70|social|Социология|Sociology
71|social|Политология|Political science
72|art|Культурология|Cultural studies
73|history|История России|Russian history
74|globe|Всемирная история|World history
75|higher|Педагогика|Education
76|social|Этика|Ethics
77|voice|Риторика|Rhetoric
78|russian|Русский язык и культура речи|Russian language and style
79|doc|Академическое письмо|Academic writing
80|english|Иностранный язык|Foreign language
81|book|Правоведение|Introduction to law
82|social|Теория государства и права|Theory of state and law
83|doc|Конституционное право|Constitutional law
84|social|Гражданское право|Civil law
85|book|Уголовное право|Criminal law
86|social|Административное право|Administrative law
87|doc|Трудовое право|Labour law
88|globe|Международное право|International law
89|search|Криминалистика|Forensic science
90|biology|Анатомия человека|Human anatomy
91|biology|Физиология человека|Human physiology
92|biology|Гистология|Histology
93|chemistry|Фармакология|Pharmacology
94|biology|Иммунология|Immunology
95|biology|Патологическая анатомия|Pathological anatomy
96|biology|Медицинская биология|Medical biology
97|social|Эпидемиология|Epidemiology
98|social|Общественное здоровье|Public health
99|user|Медицинская психология|Health psychology
100|physics|Медицинская физика|Medical physics
101|chemistry|Общая химия|General chemistry
102|biology|Общая биология|General biology
103|informatics|Информатика|Computer science
`);

// Each line lists six modules in teaching order. A number keeps the module;
// [module, topic IDs, optional RU heading, EN heading] refines its contents.
// ID 31 is inserted once, before the first topic, in all 103 subjects.
(() => {
  const {route} = SP.higher;
  route(1,[1,[32,1,2,15,16],"Функция и её аргумент","Functions and their inputs"],[2,[5,8,7,9,6]],3,
    [4,[17,19,33,3,4],"Графики и рост","Graphs and growth"],[5,[20,21,18,22,23,24]],6);
  route(2,[2,[5,1,7,6,9]],[1,[8,2,32,15,16],"От предела к производной","From limits to derivatives"],3,
    [4,[19,17,3,18]],[5,[20,4,21,22,23,24]],6);
  route(3,[2,[5,6,1,7,8,9]],[3,[10,12,13,11,25,14]],[1,[32,3,2,26],"Системы и обратимость","Systems and invertibility"],
    4,5,[6,[4,27,28,29,30]]);
  route(4,[2,[1,5,6,7,8]],[1,[9,2,3,32,4],"Линии и углы","Lines and angles"],3,4,5,6);
  route(5,[2,[1,2,6,5,7]],[1,[8,9,3,4],"Пары и варианты","Pairs and choices"],
    [6,[28,29,30,26,27,25],"Целые числа и доказательства","Integers and proofs"],
    [3,[32,10,11,12,13,14]],[4,[33,15,16,17,18,19]],5);
  route(6,[1,[1,4,3,2]],2,3,[4,[32,15,16,17,18,19]],
    [5,[25,20,21,22,23,24],"Дисперсия и модели распределений","Variance and probability models"],[6,[26,27,28,29,30]]);
  route(7,2,[1,[1,24,2,3,4],"Центр, разброс и смещение","Centre, spread and bias"],3,4,[5,[20,21,22,23]],6);
  route(8,[1,[32,1,6,2,5]],[2,[7,8,9,3,4]],3,[4,[19,33,15,16,17,18]],5,6);
  route(9,[2,[5,1,6,8,9]],[1,[32,7,14,2,3,4],"Расстояния и маршруты","Distances and walks"],[3,[10,11,12,13]],
    [4,[15,16,17,19,18]],5,6);
  route(10,2,[1,[1,32,2,3,4],"Корни, наклоны и площади","Roots, slopes and areas"],3,[4,[33,15,16,17,18,19]],5,6);
  route(11,[2,[5,6,1,7,8]],[1,[2,9,3,4],"От связок к кванторам","From connectives to quantifiers"],3,4,5,6);
  route(12,[2,[5,6,7,8,1]],[1,[2,9,3,32,4],"Геометрия комплексного числа","Geometry of complex numbers"],3,4,[5,[20,21,22,23]],[6,[25,24,26,27,28,29,30]]);
  route(13,[2,[1,5,6,7,8]],[3,[9,2,10,11,12,13]],[4,[3,15,16,18,17,19]],5,
    [1,[14,25,26,27,28],"От вращения к колебаниям","From rotation to oscillations"],
    [6,[32,4,29,30],"Волны и звук","Waves and sound"]);
  route(14,2,3,[1,[1,2,3,4],"Силы и распределение массы","Forces and mass distribution"],4,5,[6,[25,26,27,28,29,30]]);
  route(15,[1,[1,5,2,3,32]],[2,[6,7,8,9]],[3,[4,10,11,12,13,14]],4,5,6);
  route(16,2,[1,[1,2,10,3,4],"Энергия и температура","Energy and temperature"],
    [3,[17,11,12,13,14],"Работа и газовые законы","Work and gas laws"],[4,[15,16,18,19]],5,6);
  route(17,[2,[5,6,7,1,8]],[3,[9,10,11,12,13]],[1,[3,14,2,15],"Конденсатор и ток","Capacitance and current"],
    [4,[16,17,18,19]],[5,[20,21,22,23,24,4]],6);
  route(18,[1,[1,32,2,3,4]],2,3,4,5,6);
  route(20,[2,[5,6,7,8,1,9]],[1,[2,32,3,4],"Что рассказывает свет","What light reveals"],3,4,5,6);
  route(21,[1,[5,1,2,4,3]],[2,[6,7,8,9]],3,4,5,6);
  route(22,[1,[1,10,2,3,4]],2,[3,[11,12,13,14]],4,5,[6,[25,27,26,28,29,30]]);
  route(23,2,[3,[10,1,11,12,13,14]],[1,[2,3,4,32],"Вещества в живой клетке","Substances in a living cell"],4,5,6);
  route(24,[2,[5,6,1,7,8]],[3,[9,10,11,12,13,14]],[1,[2,3,25,4],"От клеток к популяции","From cells to populations"],4,5,[6,[26,27,28,29,30]]);
  route(25,[1,[5,1,2,3,4]],[2,[6,7,8,9]],3,4,5,6);
  route(26,2,[1,[1,2,3,4],"Виды в сообществе","Species in a community"],3,4,5,6);
  route(27,2,[1,[1,2,3,4],"Горные породы и процессы","Rocks and processes"],3,4,5,6);
  route(28,[2,[1,5,6,7,8]],[3,[9,10,11,12,13,14]],[1,[2,32,3,4],"Условия, циклы и функции","Conditions, loops and functions"],4,5,6);
  route(29,1,2,3,4,[5,[20,21,22,32,23,24]],[6,[27,25,26,28,29,30]]);
  route(30,2,[1,[1,2,3,4],"Состояние и поведение","State and behaviour"],[3,[10,11,13,14]],4,[5,[20,21,22,23,24,12]],6);
  route(31,[2,[5,6,7,32,9,8]],[1,[1,2,3,4],"Ключи и операции","Keys and operations"],3,[4,[15,16,17,18,19]],5,6);
  route(32,2,[1,[1,2,3,4],"Процессы и память","Processes and memory"],3,4,5,6);
  route(33,[2,[5,6,8,9,15,10]],[3,[7,11,12,13,14]],[1,[22,1,2,3,4],"Путь запроса","The path of a request"],[4,[16,17,18,19]],[5,[20,21,23,24]],6);
  route(34,[2,[8,9,5,6,7]],3,[1,[1,2,3,4],"Защита на практике","Protection in practice"],4,5,6);
  route(35,[1,[1,5,6,7,8,9],"Биты, байты и запись чисел","Bits, bytes and number representations"],[2,[2,4,16,15],"Регистры, такты и память","Registers, clock cycles and memory"],3,[4,[3,17,18,19],"Кэш и локальность","Caching and locality"],5,6);
  route(36,2,[1,[20,1,2,4],"От адреса к ответу сервера","From URL to server response"],[3,[15,16,3,10,11],"Дерево документа и стили","Document tree and styles"],[4,[12,13,14,17,18,19],"Раскладка и события","Layout and events"],[5,[21,22,23,24]],6);
  route(37,[2,[1,5,6,7,2],"Агент и среда","Agents and environments"],[1,[8,9,3,4],"Действия и маршрут","Actions and routes"],3,4,5,6);
  route(38,[1,[5,1,6,2,3],"Данные и прогноз","Data and predictions"],[2,[25,26,27,7,8,9],"Выборки и подготовка данных","Data splits and preprocessing"],3,4,5,[6,[4,30,29,28]]);
  route(39,[1,[1,2,3,10,11],"Формы, размеры и масштаб","Shapes, dimensions and scale"],[2,[5,6,7,8,9]],[3,[4,12,13,14],"Слои, интерполяция и сглаживание","Layers, interpolation and antialiasing"],4,5,6);
  route(40,2,[1,[1,14,23,2],"От требования к проверке","From a requirement to a test"],[3,[10,11,12,13]],[4,[3,15,16,17,18,19]],[5,[20,21,22,24,4]],6);
  route(41,[2,[9,5,6,7,8]],[1,[1,2,3,4],"Движение механизмов","Mechanisms in motion"],3,[4,[15,16,17,19,18]],5,6);
  route(42,[1,[1,2,3,10],"Масштаб, виды и размеры","Scale, views and dimensions"],2,[3,[11,12,13,14]],4,[5,[20,4,21,22,23,24]],[6,[25,27,28,26,30,29]]);
  route(44,2,[1,[1,2,3,4],"Деформация и нагрузка","Deformation and load"],3,4,5,6);
  route(45,2,[1,[1,2,3,4],"Свойства материалов","Material properties"],3,4,5,6);
  route(46,[2,[5,6,7,9]],[1,[1,8,2,3,4],"Резисторы и мощность","Resistors and power"],3,4,5,6);
  route(47,2,[1,[1,2,3,4],"Элементы цепи","Circuit components"],3,[4,[15,16,17,20,18,19],"Транзисторы и усиление","Transistors and amplification"],[5,[21,22,23,24],"Импульсы и полоса частот","Pulses and bandwidth"],6);
  route(48,[1,[5,1,32,6,2]],[2,[7,8,9,3,4],"Источники и сигналы","Sources and signals"],3,[4,[17,15,16,18,19]],5,6);
  route(49,[2,[2,5,3,6,7],"Момент, вал и опоры","Torque, shafts and bearings"],[1,[8,9,1,4],"Соединения и движение","Connections and motion"],3,[4,[15,16,17,19,18]],5,6);
  route(50,[1,[1,10,5,2,4]],[2,[8,6,7,9]],[3,[11,12,13,14]],[4,[3,15,16,17,18,19],"Движение жидкости","Fluid flow"],5,6);
  route(51,2,[3,[10,11,1,2,12],"Скорость и давление","Speed and pressure"],[1,[13,14,3,4],"Подобие потоков и силы","Flow similarity and forces"],4,5,6);
  route(52,2,[1,[1,2,3,4],"Показания прибора","Instrument readings"],3,4,5,6);
  route(53,[2,[5,6,7,8]],[1,[1,2,3,9],"Управление и обратная связь","Control and feedback"],[3,[15,10,11,12,13,14],"Входы и звенья системы","Inputs and system blocks"],[4,[4,16,17,18,19],"Переходный процесс","Transient response"],5,6);
  route(55,2,[1,[1,2,3,4],"Выбор и альтернативы","Choice and alternatives"],3,4,5,6);
  route(56,[1,[1,32,2,3,4]],2,3,4,5,6);
  route(58,2,[1,[1,32,2,3,4],"Записи и баланс","Entries and the balance sheet"],3,4,5,6);
  route(61,2,[1,[1,2,3,4],"Выбор аудитории","Choosing an audience"],3,4,5,6);
  route(62,2,[1,[1,2,3,4],"От гипотезы к выручке","From hypothesis to revenue"],3,4,5,6);
  route(63,2,[1,[1,2,3,4],"Сроки и пополнение","Timing and replenishment"],3,4,5,6);
  route(64,2,3,[1,[1,2,3,4],"Регрессия и остатки","Regression and residuals"],4,5,6);
  route(65,2,3,[1,[1,2,3,4],"Работы, путь и риски","Work, paths and risk"],4,5,6);
  route(66,2,3,[1,[1,2,3,4],"Расчёт в учебной модели","Calculations in a model"],4,5,6);
  route(67,2,[1,[1,2,3,4],"Существование и знание","Existence and knowledge"],3,4,5,6);
  route(69,2,[1,[1,2,3,4],"Память и поведение","Memory and behaviour"],3,4,5,6);
  route(71,2,[1,[1,2,4,3],"Власть и представительство","Power and representation"],3,4,5,6);
  route(73,[1,[5,6,1,7,8],"Русь в ранних источниках","Early sources on Rus’"],
    [2,[9,10,11,12,13],"Княжества и Орда","Principalities and the Horde"],[3,[14,2,15,16],"От объединения к царству","Unification and the tsardom"],
    [4,[17,18,19,20,3,21],"От Смуты к империи","From the Time of Troubles to the empire"],
    [5,[22,23,4,24,25],"Общество и реформы","Society and reform"],[6,[26,27,28,29,32,30]]);
  route(74,[1,[1,6,5,7,8],"Земледелие и первые государства","Farming and early states"],
    [2,[2,11,10,9,3,12],"От полиса к империям","From city-states to empires"],
    [3,[13,16,14,15],"Византия, Китай и исламский мир","Byzantium, China and the Islamic world"],
    [4,[19,18,17,20],"Города, империи и печать","Cities, empires and printing"],
    [5,[21,22,23,4,24],"Новые связи и индустриализация","Global connections and industrialisation"],6);
  route(75,[2,[6,5,7,8,9]],[1,[1,2,3,4],"Цель и самостоятельная работа","Goals and independent work"],3,4,5,6);
  route(76,2,[1,[1,2,3,4],"Как оценивать поступок","Evaluating an action"],3,4,5,6);
  route(78,2,[1,[1,2,3,4],"Выбор слова и формы","Word choice and word forms"],3,4,5,6);
  route(80,2,[3,[10,11,32,12,13,14]],[1,[1,2,3,4],"Опыт, условия и просьбы","Experience, conditions and requests"],4,5,6);
  route(82,2,[1,[1,2,3,4],"Государство и норма","State and legal rule"],3,4,5,6);
  route(84,2,[1,[1,2,3,4],"Сделка и обязательство","Transactions and obligations"],3,4,5,6);
  route(85,2,3,4,[1,[1,2,3,4],"Вина и стадии деяния","Culpability and stages of an offence"],[5,[20,21,22,23,32,24]],6);
  route(86,2,[1,[1,2,3,4],"Основы ответственности","Basics of liability"],3,4,5,6);
  route(87,2,[1,[1,2,3,4],"Договор, работа и отдых","Contracts, work and rest"],3,4,5,6);
  route(88,[2,[8,9,5,6,7]],[1,[1,2,3,4],"Принципы и споры","Principles and disputes"],3,4,5,6);
  route(90,1,2,3,4,[5,[32,20,21,22,23,24]],6);
  route(91,2,[1,[1,2,3,4],"Регуляция и обмен","Regulation and exchange"],3,4,5,6);
  route(92,2,[1,[1,2,3,4],"Ткани на срезе","Tissues in section"],3,4,5,6);
  route(93,[1,[1,32,2,3,4]],2,3,4,5,6);
  route(96,[2,[1,5,6,7,8]],[1,[9,10,11,2],"От органелл к нуклеиновым кислотам","From organelles to nucleic acids"],
    [3,[12,13,14,4]],[4,[3,15,16,17,18,19]],5,6);
  route(97,1,2,3,4,[5,[32,20,21,22,23,24]],6);
  route(99,2,[1,[1,2,3,4],"Вопросы и понимание","Questions and understanding"],3,4,5,6);
  route(100,[1,[2,4,1,3]],2,[3,[32,10,11,12,13,14]],4,5,6);
  route(101,2,3,[1,[1,2,3,4],"Частицы и количества","Particles and amounts"],4,5,6);
  route(102,[1,[1,5,6,7,8]],[2,[9,2,4,25,32],"Организм и среда","Organisms and environment"],3,4,5,
    [6,[26,27,28,29,3,30]]);
})();
