/* Фактория. Постоянные ID в сохранении общие для двух языков.
   Десятки объединены по темам. В каждой строке вопрос, верный ответ,
   три отвлекающих варианта и пояснение для разбора. */
(() => {
  "use strict";
  const topics = [
    ["other", "Космос", "Space"],
    ["globe", "Мировой океан", "Oceans"],
    ["geography", "География", "Geography"],
    ["animals", "Животные", "Animals"],
    ["biology", "Растения", "Plants"],
    ["chemistry", "Элементы", "Elements"],
    ["okrmir", "Погода", "Weather"],
    ["history", "Памятники мира", "World heritage"],
    ["art", "Искусство", "Art"],
    ["literature", "Открытия", "Discoveries"],
  ];
  const bank = [
    // NASA Science · https://science.nasa.gov/solar-system/planets/
    [1, ["Какая планета ближе всех к Солнцу?", "Меркурий", "Венера", "Земля", "Марс", "Год на Меркурии длится около 88 земных суток."],
        ["Which planet is closest to the Sun?", "Mercury", "Venus", "Earth", "Mars", "A year on Mercury lasts about 88 Earth days."]],
    [2, ["На какой планете Солнечной системы самая горячая поверхность?", "Венера", "Меркурий", "Марс", "Земля", "Плотная атмосфера Венеры удерживает тепло."],
        ["Which planet in our solar system has the hottest surface?", "Venus", "Mercury", "Mars", "Earth", "The thick atmosphere of Venus traps heat."]],
    [3, ["Куда отправиться, чтобы увидеть Большое красное пятно?", "К Юпитеру", "К Марсу", "К Нептуну", "К Сатурну", "Это гигантский вихрь в атмосфере Юпитера."],
        ["Where would you go to see the Great Red Spot?", "Jupiter", "Mars", "Neptune", "Saturn", "It is a giant storm in Jupiter’s atmosphere."]],
    [4, ["Какая планета вращается почти лёжа на боку?", "Уран", "Юпитер", "Земля", "Марс", "Наклон оси вращения Урана составляет около 98°."],
        ["Which planet spins almost on its side?", "Uranus", "Jupiter", "Earth", "Mars", "Uranus has an axial tilt of about 98°."]],
    [5, ["Какое тело в 2006 году отнесли к карликовым планетам?", "Плутон", "Нептун", "Титан", "Европу", "Теперь в Солнечной системе насчитывают восемь планет."],
        ["Which body was classified as a dwarf planet in 2006?", "Pluto", "Neptune", "Titan", "Europa", "Our solar system now counts eight planets."]],
    [6, ["Из чего в основном состоят кольца Сатурна?", "Из частиц льда", "Из облаков водорода", "Из капель ртути", "Из кристаллов соли", "В кольцах есть и пыль, но преобладает водяной лёд."],
        ["What are Saturn’s rings mostly made of?", "Ice particles", "Hydrogen clouds", "Mercury droplets", "Salt crystals", "The rings contain dust too, but water ice dominates."]],
    [7, ["Какое место от Солнца занимает Земля?", "Третье", "Второе", "Четвёртое", "Пятое", "Ближе к Солнцу находятся Меркурий и Венера."],
        ["What is Earth’s position from the Sun?", "Third", "Second", "Fourth", "Fifth", "Mercury and Venus are closer to the Sun."]],
    [8, ["Что придаёт Марсу красноватый оттенок?", "Оксиды железа", "Пары йода", "Медь в ядре", "Океаны лавы", "Красноватая пыль Марса содержит окисленное железо."],
        ["What gives Mars its reddish colour?", "Iron oxides", "Iodine vapour", "Copper in its core", "Oceans of lava", "Martian dust contains oxidised iron."]],
    [9, ["Какая из этих планет относится к ледяным гигантам?", "Нептун", "Сатурн", "Юпитер", "Венера", "Два ледяных гиганта в нашей системе — Уран и Нептун."],
        ["Which of these planets is an ice giant?", "Neptune", "Saturn", "Jupiter", "Venus", "Uranus and Neptune are our two ice giants."]],
    [10, ["Как называют планету за пределами Солнечной системы?", "Экзопланета", "Астероид", "Пульсар", "Туманность", "Многие экзопланеты обращаются вокруг других звёзд."],
         ["What do we call a planet outside our solar system?", "Exoplanet", "Asteroid", "Pulsar", "Nebula", "Many exoplanets orbit other stars."]],

    // NOAA · https://oceanservice.noaa.gov/facts/
    [11, ["Какой океан самый большой по площади?", "Тихий", "Атлантический", "Индийский", "Северный Ледовитый", "Он простирается от Азии и Австралии до Америки."],
         ["Which ocean covers the largest area?", "Pacific", "Atlantic", "Indian", "Arctic", "It stretches from Asia and Australia to the Americas."]],
    [12, ["Где находится Бездна Челленджера?", "В Марианском жёлобе", "В Красном море", "В Бенгальском заливе", "В озере Байкал", "Глубина там достигает почти 11 километров."],
         ["Where is Challenger Deep?", "Mariana Trench", "Red Sea", "Bay of Bengal", "Lake Baikal", "It reaches a depth of almost 11 kilometres."]],
    [13, ["Какое море ограничено течениями со всех сторон?", "Саргассово", "Чёрное", "Каспийское", "Балтийское", "Саргассово море находится в Северной Атлантике."],
         ["Which sea is bounded on all sides by ocean currents?", "Sargasso Sea", "Black Sea", "Caspian Sea", "Baltic Sea", "The Sargasso Sea lies in the North Atlantic."]],
    [14, ["К кому относятся коралловые полипы?", "К животным", "К растениям", "К грибам", "К бактериям", "Полипы ловят пищу щупальцами."],
         ["What are coral polyps?", "Animals", "Plants", "Fungi", "Bacteria", "Polyps use tentacles to catch food."]],
    [15, ["Какое небесное тело сильнее всего влияет на морские приливы на Земле?", "Луна", "Солнце", "Венера", "Юпитер", "Солнце тоже вызывает приливы, но влияние Луны сильнее."],
         ["Which celestial body has the greatest effect on Earth’s ocean tides?", "Moon", "Sun", "Venus", "Jupiter", "The Sun causes tides too, but the Moon has a larger effect."]],
    [16, ["Какой океан самый маленький по площади?", "Северный Ледовитый", "Индийский", "Атлантический", "Тихий", "Его площадь составляет около 14 млн км²."],
         ["Which ocean is the smallest by area?", "Arctic", "Indian", "Atlantic", "Pacific", "Its area is around 14 million km²."]],
    [17, ["Что обычно создаёт волны на поверхности открытого океана?", "Ветер", "Извержения", "Дождь", "Землетрясения", "Двигаясь над водой, воздух передаёт ей энергию."],
         ["What usually produces waves on the open ocean?", "Wind", "Eruptions", "Rain", "Earthquakes", "Air transfers energy to the water as it blows over it."]],
    [18, ["Через какой океан лежит прямой морской путь из Лиссабона в Нью-Йорк?", "Атлантический", "Тихий", "Индийский", "Южный", "Лиссабон и Нью-Йорк лежат на разных берегах Атлантики."],
         ["Which ocean does a ship cross on a direct voyage from Lisbon to New York?", "Atlantic", "Pacific", "Indian", "Southern", "The two cities lie on opposite sides of the Atlantic."]],
    [19, ["Какая соль преобладает в морской воде?", "Поваренная соль", "Пищевая сода", "Мел", "Гипс", "В морской воде больше всего ионов натрия и хлора."],
         ["Which salt is most abundant in seawater?", "Table salt", "Baking soda", "Chalk", "Gypsum", "Sodium and chloride are the most abundant ions in seawater."]],
    [20, ["Что узнаёт моряк по времени возвращения эха от морского дна?", "Глубину", "Солёность", "Температуру", "Скорость ветра", "За это время звук проходит путь до дна и обратно."],
         ["What does an echo sounder measure by timing a sound pulse reflected from the seabed?", "Depth", "Salinity", "Temperature", "Wind speed", "The pulse travels to the bottom and back."]],

    // National Geographic Education · https://education.nationalgeographic.org/resource/continent/
    // UNESCO · https://whc.unesco.org/en/list/754/
    [21, ["Какая вершина выше всех над уровнем моря?", "Эверест", "Килиманджаро", "Монблан", "Эльбрус", "Эверест поднимается почти на 8 849 м над уровнем моря."],
         ["Which peak is highest above sea level?", "Everest", "Kilimanjaro", "Mont Blanc", "Elbrus", "Everest rises nearly 8,849 m above sea level."]],
    [22, ["Какое озеро самое глубокое в мире?", "Байкал", "Виктория", "Ладожское", "Верхнее", "Глубина Байкала превышает 1 600 метров."],
         ["Which is the deepest lake in the world?", "Baikal", "Victoria", "Ladoga", "Superior", "Lake Baikal is over 1,600 metres deep."]],
    [23, ["На каком материке расположены Анды?", "Южная Америка", "Северная Америка", "Австралия", "Африка", "Они тянутся вдоль западной окраины материка."],
         ["On which continent are the Andes?", "South America", "North America", "Australia", "Africa", "They run along the continent’s western edge."]],
    [24, ["Какая река впадает в Средиземное море?", "Нил", "Амазонка", "Ганг", "Волга", "Дельта Нила лежит на севере Египта."],
         ["Which river flows into the Mediterranean Sea?", "Nile", "Amazon", "Ganges", "Volga", "The Nile Delta lies in northern Egypt."]],
    [25, ["Какая из этих пустынь лежит на севере Африки?", "Сахара", "Атакама", "Гоби", "Калахари", "Сахара простирается от Атлантики до Красного моря."],
         ["Which desert lies in northern Africa?", "Sahara", "Atacama", "Gobi", "Kalahari", "The Sahara stretches from the Atlantic to the Red Sea."]],
    [26, ["Какой материк пересекают и экватор, и нулевой меридиан?", "Африка", "Австралия", "Южная Америка", "Антарктида", "Африка лежит сразу в четырёх полушариях."],
         ["Which continent is crossed by both the equator and the prime meridian?", "Africa", "Australia", "South America", "Antarctica", "Africa spans all four hemispheres."]],
    [27, ["У берегов какой страны расположен Большой Барьерный риф?", "Австралия", "Индия", "Бразилия", "Мексика", "Он тянется вдоль побережья Квинсленда."],
         ["The Great Barrier Reef lies off the coast of which country?", "Australia", "India", "Brazil", "Mexico", "It stretches along the coast of Queensland."]],
    [28, ["Какой пролив разделяет Азию и Северную Америку?", "Берингов", "Гибралтарский", "Магелланов", "Босфор", "Он соединяет Чукотское море с Беринговым."],
         ["Which strait separates Asia from North America?", "Bering Strait", "Strait of Gibraltar", "Strait of Magellan", "Bosporus", "It connects the Chukchi Sea to the Bering Sea."]],
    [29, ["Какой материк окружает Южный полюс?", "Антарктида", "Австралия", "Южная Америка", "Африка", "Южный полюс находится на материковом ледяном щите."],
         ["Which continent surrounds the South Pole?", "Antarctica", "Australia", "South America", "Africa", "The South Pole lies on a continental ice sheet."]],
    [30, ["В какой горной системе находится Эверест?", "Гималаи", "Альпы", "Кавказ", "Кордильеры", "Вершина лежит на границе Непала и Китая."],
         ["Which mountain range contains Everest?", "Himalayas", "Alps", "Caucasus", "Rocky Mountains", "The summit lies on the border between Nepal and China."]],

    // San Diego Zoo Wildlife Alliance · https://animals.sandiegozoo.org/animals
    [31, ["Какое млекопитающее откладывает яйца?", "Утконос", "Бобр", "Барсук", "Коала", "Из яиц вылупляются и детёныши ехидн."],
         ["Which mammal lays eggs?", "Platypus", "Beaver", "Badger", "Koala", "Young echidnas hatch from eggs too."]],
    [32, ["Какое млекопитающее способно к активному машущему полёту?", "Летучая мышь", "Белка-летяга", "Шерстокрыл", "Сахарная летяга", "Остальные три могут только планировать."],
         ["Which mammal is capable of powered flight?", "Bat", "Flying squirrel", "Colugo", "Sugar glider", "The other three can only glide."]],
    [33, ["Какая живая птица самая крупная по массе?", "Африканский страус", "Эму", "Императорский пингвин", "Андский кондор", "Взрослый страус может весить более 100 кг."],
         ["Which living bird is the heaviest?", "Common ostrich", "Emu", "Emperor penguin", "Andean condor", "An adult ostrich can weigh over 100 kg."]],
    [34, ["Чем в основном питается большая панда?", "Бамбуком", "Эвкалиптом", "Рыбой", "Орехами", "В ход идут побеги, листья и стебли бамбука."],
         ["What makes up most of a giant panda’s diet?", "Bamboo", "Eucalyptus", "Fish", "Nuts", "Pandas eat bamboo shoots, leaves and stems."]],
    [35, ["Какое животное быстрее всех бегает по суше на короткой дистанции?", "Гепард", "Лев", "Зебра", "Борзая", "Рекордную скорость гепард держит лишь несколько секунд."],
         ["Which animal runs fastest over a short distance on land?", "Cheetah", "Lion", "Zebra", "Greyhound", "A cheetah sustains its top speed for only a few seconds."]],
    [36, ["Какое животное самое тяжёлое из живущих сегодня?", "Синий кит", "Африканский слон", "Китовая акула", "Кашалот", "Масса синего кита может превышать 150 тонн."],
         ["Which is the heaviest living animal?", "Blue whale", "African elephant", "Whale shark", "Sperm whale", "A blue whale can weigh over 150 tonnes."]],
    [37, ["Листья каких деревьев составляют основу рациона коалы?", "Эвкалиптов", "Дубов", "Клёнов", "Берёз", "Коалы выбирают определённые виды эвкалиптов."],
         ["Which leaves make up most of a koala’s diet?", "Eucalyptus", "Oak", "Maple", "Birch", "Koalas favour certain eucalyptus species."]],
    [38, ["Сколько позвонков в шее жирафа?", "7", "12", "21", "32", "Столько же, сколько у человека, но они гораздо длиннее."],
         ["How many neck vertebrae does a giraffe usually have?", "7", "12", "21", "32", "The same number as a human, but much longer."]],
    [39, ["Где детёныш кенгуру продолжает развиваться сразу после рождения?", "В сумке матери", "В норе", "В гнезде", "В дупле", "Новорождённый сам добирается до сумки."],
         ["Where does a kangaroo develop immediately after birth?", "In its mother’s pouch", "In a burrow", "In a nest", "In a hollow tree", "The newborn crawls to the pouch on its own."]],
    [40, ["Какое из этих животных относится к рыбам?", "Китовая акула", "Дельфин", "Косатка", "Морж", "Китовая акула дышит жабрами."],
         ["Which of these animals is a fish?", "Whale shark", "Dolphin", "Orca", "Walrus", "Whale sharks breathe through gills."]],

    // OpenStax Biology 2e · https://openstax.org/books/biology-2e/pages/30-chapter-summary
    [41, ["Как называется зелёный пигмент листьев?", "Хлорофилл", "Меланин", "Гемоглобин", "Каротин", "Хлорофилл поглощает свет для фотосинтеза."],
         ["What is the green pigment in leaves?", "Chlorophyll", "Melanin", "Haemoglobin", "Carotene", "Chlorophyll absorbs light for photosynthesis."]],
    [42, ["Какую часть растения представляет собой клубень картофеля?", "Видоизменённый стебель", "Корень", "Плод", "Семя", "Картофельные глазки — это почки."],
         ["What part of a plant is a potato tuber?", "Modified stem", "Root", "Fruit", "Seed", "The eyes of a potato are buds."]],
    [43, ["Какой газ нужен растению для образования сахаров на свету?", "Углекислый газ", "Гелий", "Водород", "Неон", "Из CO₂ растение получает углерод."],
         ["Which gas supplies carbon for making sugars in photosynthesis?", "Carbon dioxide", "Helium", "Hydrogen", "Neon", "The plant uses carbon from CO₂ to build sugars."]],
    [44, ["В какой части дуба образуется больше всего сахаров на свету?", "В листьях", "В корнях", "В коре ствола", "В желудях", "В клетках листа много хлоропластов, где идёт фотосинтез."],
         ["Which part of an oak makes the most sugar using sunlight?", "Leaves", "Roots", "Bark", "Acorns", "Leaf cells contain many chloroplasts, where photosynthesis takes place."]],
    [45, ["Как лист регулирует газообмен с воздухом?", "Через устьица", "Через лепестки", "Через тычинки", "Через корневые волоски", "Замыкающие клетки меняют ширину устьичной щели."],
         ["How does a leaf regulate gas exchange with the air?", "Through stomata", "Through petals", "Through stamens", "Through root hairs", "Guard cells change the width of each pore."]],
    [46, ["По какой части растения вода от корней поднимается к листьям?", "По стеблю", "По лепесткам", "По семенам", "По тычинкам", "В стебле есть проводящие сосуды, по которым движется вода."],
         ["Which part of a flowering plant carries water from roots to leaves?", "Stem", "Petals", "Seeds", "Stamens", "The stem contains vessels that conduct water."]],
    [47, ["Какое растение образует споры, но не образует семян?", "Папоротник", "Сосна", "Дуб", "Пшеница", "У многих папоротников споры созревают снизу на листьях."],
         ["Which plant makes spores but no seeds?", "Fern", "Pine", "Oak", "Wheat", "Many ferns form spores beneath their leaves."]],
    [48, ["Где у цветковых растений формируется пыльца?", "В пыльниках тычинок", "В чашелистиках", "В лепестках", "В корнях", "Пыльник расположен на верхушке тычинки."],
         ["Where do flowering plants produce pollen?", "In anthers", "In sepals", "In petals", "In roots", "The anther is at the tip of a stamen."]],
    [49, ["Зачем растению корневые волоски?", "Впитывать больше воды", "Привлекать опылителей", "Рассеивать семена", "Защищать цветки", "Волоски увеличивают поверхность контакта с почвой."],
         ["What is the role of root hairs?", "Absorb more water", "Attract pollinators", "Disperse seeds", "Protect flowers", "Root hairs increase the area in contact with soil."]],
    [50, ["Как называют длинные побеги, которыми земляника разрастается по земле?", "Усы", "Клубни", "Луковицы", "Колючки", "На узлах усов укореняются новые растения."],
         ["Which shoots allow strawberry plants to spread across the ground?", "Runners", "Tubers", "Bulbs", "Thorns", "New plants take root at nodes along the runners."]],

    // Royal Society of Chemistry · https://periodic-table.rsc.org/
    [51, ["Какой металл в таблице Менделеева обозначен Au?", "Золото", "Серебро", "Алюминий", "Медь", "Обозначение происходит от латинского aurum."],
         ["Which metal has the symbol Au?", "Gold", "Silver", "Aluminium", "Copper", "The symbol comes from the Latin word aurum."]],
    [52, ["Какой металл жидкий при комнатной температуре 20 °C?", "Ртуть", "Свинец", "Натрий", "Олово", "Ртуть замерзает примерно при −39 °C."],
         ["Which metal is liquid at a room temperature of 20 °C?", "Mercury", "Lead", "Sodium", "Tin", "Mercury freezes at about −39 °C."]],
    [53, ["Какой газ самый лёгкий?", "Водород", "Гелий", "Азот", "Кислород", "В ядре атома водорода всего один протон."],
         ["Which is the lightest gas?", "Hydrogen", "Helium", "Nitrogen", "Oxygen", "Every hydrogen nucleus has just one proton."]],
    [54, ["Какой элемент скрывается и в алмазе, и в графите карандаша?", "Углерод", "Кремний", "Кальций", "Кислород", "Разница в свойствах связана с расположением атомов и связями."],
         ["Which element forms diamond and the graphite in a pencil?", "Carbon", "Silicon", "Calcium", "Oxygen", "The atoms bond in different arrangements."]],
    [55, ["Каким газом обычно наполняют летающие шарики на праздниках?", "Гелием", "Аргоном", "Ксеноном", "Криптоном", "Гелий легче воздуха и не горит."],
         ["Which gas is commonly used to make party balloons float?", "Helium", "Argon", "Xenon", "Krypton", "Helium is lighter than air and does not burn."]],
    [56, ["Какой металл в обычном стальном гвозде притягивается к магниту?", "Железо", "Олово", "Медь", "Свинец", "Основной металл в составе стали — железо."],
         ["Which metal in an ordinary steel nail is attracted to a magnet?", "Iron", "Tin", "Copper", "Lead", "Iron is the main metal in steel."]],
    [57, ["Какой газ составляет около 78 % объёма сухого воздуха Земли?", "Азот", "Кислород", "Аргон", "Углекислый газ", "На кислород приходится ещё около 21 %."],
         ["Which gas accounts for about 78% of dry air on Earth by volume?", "Nitrogen", "Oxygen", "Argon", "Carbon dioxide", "Oxygen accounts for about another 21%."]],
    [58, ["Какой металл скрывается за буквами Na в формуле поваренной соли?", "Натрий", "Калий", "Магний", "Кальций", "Формула поваренной соли — NaCl."],
         ["Which metal does Na stand for in the formula of table salt, NaCl?", "Sodium", "Potassium", "Magnesium", "Calcium", "Salt crystals contain sodium ions, Na⁺."]],
    [59, ["Какой металл служит основой бронзы и латуни?", "Медь", "Железо", "Алюминий", "Серебро", "В латуни к меди добавляют цинк, в классической бронзе — олово."],
         ["Which metal is the main ingredient of both bronze and brass?", "Copper", "Iron", "Aluminium", "Silver", "Brass contains zinc. Traditional bronze contains tin."]],
    [60, ["Какой металл обычно используют для нити лампы накаливания?", "Вольфрам", "Свинец", "Медь", "Серебро", "Вольфрам выдерживает сильный нагрев без плавления."],
         ["Which metal is typically used for the glowing filament in an incandescent bulb?", "Tungsten", "Lead", "Copper", "Silver", "Tungsten can get very hot without melting."]],

    // Met Office · https://weather.metoffice.gov.uk/learn-about/weather/
    // NOAA · https://www.nssl.noaa.gov/education/svrwx101/hail/
    [61, ["Что разделяет солнечный свет на цвета радуги во время дождя?", "Капли воды", "Пылинки", "Зёрна пыльцы", "Порывы ветра", "Лучи разных цветов преломляются в капле под разными углами."],
         ["What separates sunlight into the colours of a rainbow during rain?", "Water droplets", "Dust particles", "Pollen grains", "Gusts of wind", "Different colours of light bend at different angles in water."]],
    [62, ["Сколько главных лучей обычно у звёздчатой снежинки?", "Шесть", "Четыре", "Пять", "Восемь", "Такую симметрию задаёт строение кристалла льда."],
         ["How many main arms does a typical star-shaped snowflake have?", "Six", "Four", "Five", "Eight", "The structure of ice crystals gives them this symmetry."]],
    [63, ["Что во время грозы движется в воздухе быстрее всего?", "Свет вспышки молнии", "Звук грома", "Порыв ветра", "Капля дождя", "Свет обгоняет звук. Поэтому мы видим далёкую молнию раньше, чем слышим гром."],
         ["What travels fastest through the air during a storm?", "Light from a lightning flash", "The sound of thunder", "A gust of wind", "A raindrop", "Light outruns sound. We see distant lightning before we hear thunder."]],
    [64, ["Как называют капли воды, которые за ясную ночь образуются из водяного пара на траве?", "Роса", "Морось", "Иней", "Град", "Охлаждаясь у травинок, водяной пар превращается в капли."],
         ["What do we call the drops that form from water vapour on grass on a clear night?", "Dew", "Drizzle", "Frost", "Hail", "Water vapour condenses on the cool blades of grass."]],
    [65, ["Как называется облако у самой земли, в котором плохо видно дорогу?", "Туман", "Метель", "Ливень", "Смерч", "Мельчайшие капли воды в воздухе рассеивают свет."],
         ["What do we call a cloud at ground level that makes the road hard to see?", "Fog", "Blizzard", "Downpour", "Tornado", "Tiny water droplets in the air scatter light."]],
    [66, ["Что иногда падает из грозовых облаков летом в виде шариков льда?", "Град", "Иней", "Роса", "Морось", "Высоко в облаке капли воды замерзают на поверхности градин."],
         ["What can fall from a summer thunderstorm as balls of ice?", "Hail", "Frost", "Dew", "Drizzle", "High in the cloud, water droplets freeze onto hailstones."]],
    [67, ["Какой прибор показывает температуру воздуха?", "Термометр", "Барометр", "Компас", "Флюгер", "На метеостанции термометр защищают от прямых солнечных лучей."],
         ["Which instrument measures air temperature?", "Thermometer", "Barometer", "Compass", "Wind vane", "Weather stations shield thermometers from direct sunlight."]],
    [68, ["Что показывает флюгер на крыше?", "Направление ветра", "Количество осадков", "Температуру воздуха", "Влажность воздуха", "Стрелка обычного флюгера указывает туда, откуда дует ветер."],
         ["What does a weather vane on a roof show?", "Wind direction", "Rainfall", "Air temperature", "Humidity", "The arrow usually points to where the wind comes from."]],
    [69, ["Что представляет собой молния?", "Электрический разряд", "Отражение Солнца", "Раскалённый камень", "След самолёта", "Молния может вспыхнуть даже внутри одного облака."],
         ["What is lightning?", "An electrical discharge", "A reflection of the Sun", "A glowing rock", "An aircraft trail", "A lightning flash can take place inside a single cloud."]],
    [70, ["Откуда дует северный ветер?", "С севера", "С юга", "С запада", "С востока", "Ветер называют по той стороне, откуда он приходит."],
         ["Where does a northerly wind come from?", "The north", "The south", "The west", "The east", "Winds are named for the direction they come from."]],

    // UNESCO World Heritage Centre · https://whc.unesco.org/en/list/
    [71, ["В какой стране находится Тадж-Махал?", "Индия", "Непал", "Иран", "Пакистан", "Беломраморный мавзолей стоит в городе Агра."],
         ["Which country is home to the Taj Mahal?", "India", "Nepal", "Iran", "Pakistan", "The white marble mausoleum stands in Agra."]],
    [72, ["Какой древний город вырублен в скалах на территории Иордании?", "Петра", "Помпеи", "Троя", "Карфаген", "Часть зданий Петры высечена прямо в песчанике."],
         ["Which ancient city was partly carved into the cliffs of Jordan?", "Petra", "Pompeii", "Troy", "Carthage", "Some of Petra’s buildings were cut into sandstone."]],
    [73, ["Кто построил Мачу-Пикчу?", "Инки", "Майя", "Ацтеки", "Римляне", "Комплекс находится в перуанских Андах."],
         ["Who built Machu Picchu?", "The Incas", "The Maya", "The Aztecs", "The Romans", "The site lies in the Peruvian Andes."]],
    [74, ["В каком городе на Акрополе стоит Парфенон?", "Афины", "Рим", "Стамбул", "Александрия", "Парфенон был посвящён богине Афине."],
         ["Which city has the Parthenon on its Acropolis?", "Athens", "Rome", "Istanbul", "Alexandria", "The Parthenon was dedicated to Athena."]],
    [75, ["Чем служит знаменитая падающая башня в Пизе?", "Колокольней", "Маяком", "Водонапорной башней", "Мельницей", "Это отдельно стоящая колокольня собора."],
         ["What is the Leaning Tower of Pisa?", "A bell tower", "A lighthouse", "A water tower", "A windmill", "It is a freestanding bell tower for the cathedral."]],
    [76, ["Какой памятник на юге Англии известен кругом из огромных камней?", "Стоунхендж", "Колизей", "Пантеон", "Ангкор-Ват", "Стоунхендж расположен на Солсберийской равнине."],
         ["Which monument in southern England is famous for a circle of huge stones?", "Stonehenge", "Colosseum", "Pantheon", "Angkor Wat", "Stonehenge stands on Salisbury Plain."]],
    [77, ["Какая страна подарила США статую Свободы?", "Франция", "Канада", "Великобритания", "Испания", "Статую открыли в Нью-Йоркской гавани в 1886 году."],
         ["Which country gave the Statue of Liberty to the United States?", "France", "Canada", "United Kingdom", "Spain", "It was unveiled in New York Harbor in 1886."]],
    [78, ["Что находится в гавани Сиднея под белыми сводами, похожими на паруса?", "Оперный театр", "Вокзал", "Стадион", "Ратуша", "Автор проекта — датский архитектор Йорн Утзон."],
         ["Which building on Sydney Harbour has white, sail-like roofs?", "Opera House", "Railway station", "Stadium", "Town hall", "Danish architect Jørn Utzon designed it."]],
    [79, ["На каком плато находится пирамида Хеопса?", "Гиза", "Тибет", "Декан", "Колорадо", "Плато Гиза находится рядом с Каиром."],
         ["Which plateau is home to the Great Pyramid of Khufu?", "Giza", "Tibet", "Deccan", "Colorado", "The Giza Plateau lies near Cairo."]],
    [80, ["Для чего в первую очередь строили Великую Китайскую стену?", "Для защиты границ", "Для орошения полей", "Для защиты от приливов", "Для проведения гонок", "Система укреплений включала и сторожевые башни."],
         ["What was the main purpose of the Great Wall of China?", "Defending borders", "Irrigating fields", "Stopping tides", "Holding races", "Watchtowers were part of the defences."]],

    // Коллекции Лувра, Уффици, MoMA, Метрополитен-музея, MUNCH и музея королевы Софии.
    [81, ["Кто написал «Мону Лизу»?", "Леонардо да Винчи", "Рафаэль", "Микеланджело", "Клод Моне", "Второе название картины — «Джоконда»."],
         ["Who painted the Mona Lisa?", "Leonardo da Vinci", "Raphael", "Michelangelo", "Claude Monet", "Another name for the painting is La Gioconda."]],
    [82, ["Какая гора видна вдали на «Большой волне в Канагаве» Хокусая?", "Фудзи", "Этна", "Везувий", "Монблан", "Гравюра входит в серию «Тридцать шесть видов Фудзи»."],
         ["Which mountain is visible in the distance in Hokusai’s Great Wave?", "Fuji", "Etna", "Vesuvius", "Mont Blanc", "The print belongs to Thirty-six Views of Mount Fuji."]],
    [83, ["Кто написал «Звёздную ночь» в 1889 году?", "Винсент ван Гог", "Поль Сезанн", "Эдуар Мане", "Клод Моне", "Ван Гог написал картину в Сен-Реми во Франции."],
         ["Who painted the swirling sky in The Starry Night of 1889?", "Vincent van Gogh", "Paul Cézanne", "Édouard Manet", "Claude Monet", "Van Gogh painted it in Saint-Rémy, France."]],
    [84, ["Какие предметы словно плавятся на картине Дали «Постоянство памяти»?", "Часы", "Ключи", "Зеркала", "Скрипки", "Мягкие часы появились на полотне в 1931 году."],
         ["What appears to melt in Dalí’s The Persistence of Memory?", "Watches", "Keys", "Mirrors", "Violins", "Dalí painted the soft watches in 1931."]],
    [85, ["На чём стоит богиня на картине Боттичелли «Рождение Венеры»?", "На раковине", "На облаке", "На лодке", "На скале", "Ветер несёт Венеру к берегу моря."],
         ["What does the goddess stand on in Botticelli’s The Birth of Venus?", "A shell", "A cloud", "A boat", "A rock", "The wind blows Venus towards the shore."]],
    [86, ["Кто создал знаменитый «Крик» с фигурой на фоне красного неба?", "Эдвард Мунк", "Эдгар Дега", "Поль Гоген", "Иван Айвазовский", "Норвежский художник создал несколько версий «Крика»."],
         ["Who created The Scream, with a figure against a red sky?", "Edvard Munch", "Edgar Degas", "Paul Gauguin", "Ivan Aivazovsky", "The Norwegian artist made several versions."]],
    [87, ["Кто написал «Гернику» в 1937 году?", "Пабло Пикассо", "Сальвадор Дали", "Хуан Миро", "Анри Матисс", "В картине преобладают чёрный, белый и оттенки серого."],
         ["Who painted Guernica in 1937?", "Pablo Picasso", "Salvador Dalí", "Joan Miró", "Henri Matisse", "Black, white and shades of grey dominate the painting."]],
    [88, ["В каком музее выставлена Венера Милосская?", "Лувр", "Эрмитаж", "Прадо", "Уффици", "Статую нашли на греческом острове Милос."],
         ["Which museum displays the Venus de Milo?", "Louvre", "Hermitage", "Prado", "Uffizi", "The statue was found on the Greek island of Milos."]],
    [89, ["Какую богиню изображает крылатая статуя с острова Самофракия?", "Нику", "Афину", "Геру", "Деметру", "Ника у древних греков олицетворяла победу."],
         ["Which goddess is depicted in the winged statue from Samothrace?", "Nike", "Athena", "Hera", "Demeter", "Nike personified victory for the ancient Greeks."]],
    [90, ["Какой материал служил печатной формой для традиционной японской ксилографии?", "Дерево", "Стекло", "Мрамор", "Медь", "Мастер вырезал рельеф на доске и наносил краску."],
         ["What material formed the printing blocks for traditional Japanese ukiyo-e prints?", "Wood", "Glass", "Marble", "Copper", "A craftsperson cut a relief into a board and applied colour."]],

    // NASA History, CERN и Nobel Prize · https://www.nasa.gov/history/
    // https://home.cern/science/computing/the-birth-of-the-web/
    // https://www.nobelprize.org/prizes/physics/1901/rontgen/facts/
    [91, ["Как назывался корабль, на котором Юрий Гагарин полетел в космос?", "«Восток-1»", "«Восход-2»", "«Союз-1»", "«Аполлон-11»", "Первый полёт человека в космос состоялся 12 апреля 1961 года."],
         ["Which spacecraft carried Yuri Gagarin into space?", "Vostok 1", "Voskhod 2", "Soyuz 1", "Apollo 11", "The first human spaceflight took place on 12 April 1961."]],
    [92, ["В каком году вывели на орбиту первый искусственный спутник Земли?", "1957", "1945", "1961", "1969", "«Спутник-1» запустили 4 октября."],
         ["In what year was the first artificial Earth satellite launched?", "1957", "1945", "1961", "1969", "Sputnik 1 launched on 4 October."]],
    [93, ["Кто первым ступил на поверхность Луны?", "Нил Армстронг", "Базз Олдрин", "Майкл Коллинз", "Алексей Леонов", "Следом за Армстронгом на Луну вышел Базз Олдрин."],
         ["Who stepped onto the Moon first?", "Neil Armstrong", "Buzz Aldrin", "Michael Collins", "Alexei Leonov", "Buzz Aldrin followed Armstrong onto the lunar surface."]],
    [94, ["Кто стал первой женщиной в космосе?", "Валентина Терешкова", "Светлана Савицкая", "Салли Райд", "Мэй Джемисон", "В 1963 году Терешкова летала на корабле «Восток-6»."],
         ["Who was the first woman in space?", "Valentina Tereshkova", "Svetlana Savitskaya", "Sally Ride", "Mae Jemison", "Tereshkova flew aboard Vostok 6 in 1963."]],
    [95, ["Кто предложил проект Всемирной паутины в 1989 году?", "Тим Бернерс-Ли", "Алан Тьюринг", "Билл Гейтс", "Стив Джобс", "В то время Бернерс-Ли работал в ЦЕРНе."],
         ["Who proposed the World Wide Web in 1989?", "Tim Berners-Lee", "Alan Turing", "Bill Gates", "Steve Jobs", "Berners-Lee was working at CERN at the time."]],
    [96, ["Какая исследовательница получила Нобелевские премии и по физике, и по химии?", "Мария Склодовская-Кюри", "Ирен Жолио-Кюри", "Дороти Ходжкин", "Лиза Мейтнер", "Она получила премии в 1903 и 1911 годах."],
         ["Which scientist won Nobel Prizes in both Physics and Chemistry?", "Marie Curie", "Irène Joliot-Curie", "Dorothy Hodgkin", "Lise Meitner", "She received them in 1903 and 1911."]],
    [97, ["Что открыл Вильгельм Рентген в 1895 году?", "Икс-лучи", "Электрон", "Нейтрон", "Планету Нептун", "За это открытие он получил первую Нобелевскую премию по физике."],
         ["What did Wilhelm Röntgen discover in 1895?", "X-rays", "The electron", "The neutron", "Neptune", "He won the first Nobel Prize in Physics for this discovery."]],
    [98, ["Чем управляли братья Райт во время знаменитых полётов в декабре 1903 года?", "Самолётом с мотором", "Дирижаблем", "Вертолётом", "Воздушным шаром", "Первый из четырёх полётов того дня занял 12 секунд."],
         ["What did the Wright brothers fly on their famous flights in December 1903?", "A powered aeroplane", "An airship", "A helicopter", "A hot-air balloon", "The first of four flights that day lasted 12 seconds."]],
    [99, ["Какая экспедиция впервые доставила людей на поверхность Луны?", "«Аполлон-11»", "«Аполлон-8»", "«Аполлон-13»", "«Аполлон-17»", "Лунный модуль «Орёл» сел в Море Спокойствия."],
         ["Which mission first landed humans on the Moon?", "Apollo 11", "Apollo 8", "Apollo 13", "Apollo 17", "The lunar module Eagle landed in the Sea of Tranquility."]],
    [100, ["Чему был посвящён первый в мире сайт?", "Самой Всемирной паутине", "Прогнозу погоды", "Картам городов", "Продажам книг", "На сайте ЦЕРНа объяснялось, как пользоваться сетью WWW."],
          ["What was the world’s first website about?", "The Web itself", "Weather forecasts", "City maps", "Book sales", "The CERN site explained how to use the World Wide Web."]],
  ];

  const total = bank.length;
  function readProgress(mode) {
    // Первые сохранения содержат одну сотню без названия курса.
    const all = SP.store.data.games.factoria;
    const saved = mode === "basic" ? (all?.basic ?? all) : all?.higher;
    const valid = ids => new Set(Array.isArray(ids)
      ? ids.filter(id => Number.isInteger(id) && id > 0 && id <= total) : []);
    const done = valid(saved?.done);
    const repeat = valid(saved?.repeat);
    done.forEach(id => repeat.delete(id));
    const attempts = Number.isSafeInteger(saved?.attempts) ? saved.attempts : 0;
    return {done, repeat, attempts: Math.max(attempts, done.size + repeat.size)};
  }
  SP.factoriaProgress = () => readProgress("basic").done.size + readProgress("higher").done.size;

  SP.pages.factoria = function () {
    const lang = SP.i18n.language;
    const t = (ru, en) => lang === "en" ? en : ru;
    const title = t("Фактория", "Factoria");
    const names = {basic:t("Базовый курс","Core curriculum"), higher:t("Высший курс","Higher education")};
    const sets = {basic:{topics, bank}, higher:SP.higherFacts};
    let mode, cards, done, repeat, attempts, timer = null, closePanel = null;
    const courses = el("div", {class:"fq-courses", role:"group", "aria-label":t("Выбор курса", "Course")},
      Object.keys(names).map(id => el("button", {"data-course":id, onclick:() => select(id)},
        SP.icon(id), names[id])));
    const page = el("div", {class: "page fq-page"});
    const progress = el("button", {class:"btn small", onclick: review},
      SP.icon("profile"), t("Прогресс", "Progress"));
    const reset = el("button", {class:"btn small", onclick: confirmReset, title:t("Сбросить уровни", "Reset levels")},
      SP.icon("replay"), t("Сброс", "Reset"));
    const count = el("span", {class:"fq-count"});
    const fill = el("div");
    const arena = el("div", {class:"fq-arena"});
    page.append(
      SP.topbar(t("Режимы", "Game modes") + " › <b>" + title + "</b>", null,
        el("div", {class:"fq-actions", translate:"no"}, progress, reset)),
      el("main", {class:"fq-main", translate:"no", lang},
        el("div", {class:"fq-head"},
          el("h1", {text:title}), courses,
          el("div", {class:"fq-score"}, SP.icon("check"), count, " / " + total)),
        el("div", {class:"fq-track", "aria-hidden":"true"}, fill),
        arena));

    function select(id) {
      if (id === mode || closePanel) return;
      clearTimeout(timer);
      queue = [];
      const remember = !!mode;
      mode = id;
      cards = new Map(sets[mode].bank.map(([key, ru, en]) => [key, {ru, en}]));
      ({done, repeat, attempts} = readProgress(mode));
      for (const button of courses.children) button.setAttribute("aria-pressed", button.dataset.course === mode);
      page.dataset.activeCourse = mode;
      const label = names[mode];
      progress.title = t("Прогресс", "Progress") + " · " + label;
      reset.title = t("Сбросить уровни", "Reset levels") + " · " + label;
      if (remember) save();
      next();
    }
    function save() {
      const record = key => {
        const state = key === mode ? {done, repeat, attempts} : readProgress(key);
        return {done:[...state.done], repeat:[...state.repeat], attempts:state.attempts};
      };
      SP.store.data.games.factoria = {mode, basic:record("basic"), higher:record("higher")};
      SP.store.save();
    }
    function update() {
      count.textContent = done.size;
      count.parentNode.setAttribute("aria-label", t("Пройдено ", "Completed ") + done.size + " / " + total);
      fill.style.width = 100 * done.size / total + "%";
    }
    function panel(heading, body, width) {
      const opener = document.activeElement;
      body.setAttribute("translate", "no");
      closePanel = SP.modal(heading, body, {width, onClose: () => {
        closePanel = null;
        page.inert = false;
        if (opener?.isConnected && !opener.disabled) opener.focus({preventScroll:true});
      }});
      page.inert = true;
      const dialog = body.closest(".modal");
      dialog.setAttribute("role", "dialog");
      dialog.setAttribute("aria-modal", "true");
      dialog.setAttribute("aria-label", heading);
      dialog.querySelector(".x").focus();
    }
    function confirmReset() {
      panel(t("Сбросить уровни?", "Reset levels?"), el("div", {class:"fq-reset"},
        el("p", null, el("strong", {text:names[mode]}), " · " + done.size + " / " + total),
        el("p", {text:t("Все 100 вопросов этого курса снова появятся в игре. Прогресс второго курса и остальных игр сохранится.",
          "All 100 questions in this course will return. Progress in the other course and games will be kept.")}),
        el("div", {class:"fq-actions"},
          el("button", {class:"btn small", onclick:() => closePanel()}, t("Отмена","Cancel")),
          el("button", {class:"btn small fq-delete", onclick:() => {
            clearTimeout(timer);
            closePanel();
            queue = [];
            done.clear();
            repeat.clear();
            attempts = 0;
            save();
            next();
          }}, t("Сбросить уровни","Reset levels")))), 434);
    }
    function review() {
      const stat = (number, name, cls) => el("div", {class:cls}, el("b", {text:number}), name);
      const body = el("div", {class:"fq-review"},
        el("div", {class:"fq-stats"},
          stat(done.size, t("Пройдено","Solved"),"fq-positive"),
          stat(repeat.size, t("Повторить","To retry"),"fq-negative"),
          stat(total - done.size - repeat.size, t("Новые","Untried"),"")),
        el("p", {text: t("Всего ответов", "Total answers") + " · " + attempts}));
      if (!attempts) {
        body.append(el("p", {text:t("После первого ответа здесь появится разбор. Вопросы с ошибками вернутся в игру.",
          "Your first answer will appear here. Questions you miss will return to the game.")}));
      }
      for (const [ids, label, icon] of [[repeat,t("На повторение","To retry"),"replay"],[done,t("Пройденные вопросы","Solved questions"),"check"]]) {
        if (!ids.size) continue;
        body.append(el("h4", {text:label}));
        for (const id of [...ids].reverse()) {
          const [question, answer, , , , fact] = cards.get(id)[lang];
          body.append(el("details", null,
            el("summary", null, SP.icon(icon), el("span", {text:question}), SP.icon("arrow")),
            el("p", null, el("strong", {text:answer}), " · ", fact)));
        }
      }
      panel(t("Прогресс","Progress") + " · " + names[mode], body, 570);
    }
    function finish() {
      arena.replaceChildren(el("section", {class:"fq-finish"},
        SP.icon("other"), el("h2", {text:t("Все 100 фактов открыты!", "All 100 facts unlocked!")}),
        el("p", {text:names[mode] + " · " + t("Всего ответов", "Total answers") + " · " + attempts}),
        el("div", {class:"fq-actions"},
          el("button", {class:"btn small", onclick:review}, t("Посмотреть ответы", "Review answers")),
          el("button", {class:"btn small primary", onclick:confirmReset}, t("Играть заново", "Play again")))));
    }
    // Ошибочный вопрос возвращаем через 3–6 ходов. Если вопросов осталось
    // меньше, до повтора доигрываем очередь до конца.
    let queue = [];
    function next() {
      timer = null;
      update();
      if (done.size === total) return finish();
      if (!queue.length) queue = shuffle([...cards.keys()].filter(id => !done.has(id)));
      const id = queue.shift();
      const [question, answer, a, b, c, fact] = cards.get(id)[lang];
      const [icon, ru, en] = sets[mode].topics[Math.floor((id - 1) / 10)];
      const cue = el("div", {class:"fq-cue", role:"status"},
        SP.icon("shuffle"), t("Верные ответы сохраняются. Ошибёшься — вопрос вернётся.",
          "Correct answers are saved. Missed questions come back."));
      const options = el("div", {class:"fq-options"});
      let answered = false, correctOption;
      function choose(value, button) {
        if (answered || closePanel) return;
        answered = true;
        const correct = value === answer;
        attempts++;
        if (correct) {
          repeat.delete(id);
          done.add(id);
        } else {
          repeat.delete(id);
          repeat.add(id);
          queue.splice(Math.min(queue.length, 3 + Math.floor(Math.random() * 4)), 0, id);
        }
        for (const opt of options.children) {
          opt.disabled = true;
          if (opt === correctOption || opt === button) {
            const right = opt === correctOption;
            opt.classList.add(right ? "fq-good" : "fq-bad");
            opt.firstChild.replaceChildren(SP.icon(right ? "check" : "cross"));
          }
        }
        cue.classList.add(correct ? "fq-positive" : "fq-negative");
        cue.replaceChildren(el("div", null,
          el("b", {text:correct ? t("Верно! ", "Correct! ") : t("Ошибка. ", "Incorrect. ")}), fact));
        save();
        update();
        timer = setTimeout(next, 2000);
      }
      shuffle([answer, a, b, c]).forEach((value,i) => {
        const option = el("button", {class:"fq-answer",
          onclick:e => choose(value, e.currentTarget)},
          el("span", {class:"fq-key", "aria-hidden":"true", text:i+1}), el("span", {text:value}));
        if (value === answer) correctOption = option;
        options.append(option);
      });
      arena.replaceChildren(el("div", {class:"fq-question", "aria-live":"polite"},
        SP.icon("globe","fq-globe"),
        el("div", {class:"fq-topic"}, SP.icon(icon), t(ru,en),
          repeat.has(id) && el("span", {text:t("Повторение","Retry")})),
        el("h2", {text:question})), options, cue);
    }
    function hotkey(e) {
      if (e.repeat || e.altKey || e.ctrlKey || e.metaKey || closePanel || timer || !/^[1-4]$/.test(e.key)) return;
      arena.querySelectorAll(".fq-answer")[Number(e.key)-1]?.click();
    }
    document.addEventListener("keydown", hotkey);
    SP.onLeave(() => {
      clearTimeout(timer);
      document.removeEventListener("keydown", hotkey);
      if (closePanel) closePanel();
    });
    select(SP.store.data.games.factoria?.mode === "higher" ? "higher" : "basic");
    return page;
  };
})();
