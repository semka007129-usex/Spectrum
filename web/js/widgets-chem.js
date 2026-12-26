/* ==========================================================================
   Полная Периодическая система химических элементов Д. И. Менделеева (длинная форма).
   W("mendeleev", { title?, game?: true })  — клик по элементу: карточка, озвучка, строение атома.
   ========================================================================== */
"use strict";

/* Z|символ|русское название|латинское|масса|категория|как читается символ (если не как название)|факт */
SP.PT_RAW = `1|H|Водород|Hydrogenium|1|nm|аш|Самый лёгкий и самый распространённый элемент во Вселенной. Из него состоят звёзды; вместе с кислородом образует воду H₂O.
2|He|Гелий|Helium|4|ng||Открыт сначала на Солнце (по спектру), а потом на Земле. Им надувают воздушные шары — он легче воздуха и не горит.
3|Li|Литий|Lithium|7|am||Самый лёгкий металл — плавает даже в керосине. Главный элемент аккумуляторов телефонов.
4|Be|Бериллий|Beryllium|9|ae||Входит в драгоценные камни изумруд и аквамарин.
5|B|Бор|Borum|11|ml||Борная кислота — слабый антисептик; соединения бора делают стекло жаропрочным.
6|C|Углерод|Carboneum|12|nm|цэ|Основа всей жизни. Алмаз и графит — это один и тот же углерод, только по-разному уложенный.
7|N|Азот|Nitrogenium|14|nm|эн|Воздух на 78 % состоит из азота. Нужен растениям — поэтому в удобрениях есть азот.
8|O|Кислород|Oxygenium|16|nm|о|Им мы дышим; в воздухе его 21 %. Самый распространённый элемент земной коры.
9|F|Фтор|Fluorum|19|hg||Самый активный неметалл. Фторид в зубной пасте укрепляет эмаль.
10|Ne|Неон|Neon|20|ng||Светится красно-оранжевым в рекламных трубках.
11|Na|Натрий|Natrium|23|am||Мягкий металл, режется ножом и бурно реагирует с водой. В поваренной соли NaCl.
12|Mg|Магний|Magnesium|24|ae||Горит ослепительно белым пламенем. Входит в хлорофилл растений.
13|Al|Алюминий|Aluminium|27|pm||Самый распространённый металл земной коры: лёгкий, не ржавеет. Из него делают самолёты и фольгу.
14|Si|Кремний|Silicium|28|ml|силициум|Песок — это оксид кремния SiO₂. Из кремния делают микросхемы и солнечные батареи.
15|P|Фосфор|Phosphorus|31|nm|пэ|Белый фосфор светится в темноте. Фосфор есть в костях, зубах и ДНК.
16|S|Сера|Sulfur|32|nm|эс|Жёлтое вещество с запахом у вулканов. Из неё делают серную кислоту — «хлеб химии».
17|Cl|Хлор|Chlorum|35,5|hg||Ядовитый жёлто-зелёный газ, но в соединениях — полезен: соль NaCl, обеззараживание воды.
18|Ar|Аргон|Argon|40|ng||Почти 1 % воздуха. Им заполняют лампы накаливания и используют при сварке.
19|K|Калий|Kalium|39|am||Нужен сердцу и мышцам; много калия в бананах и картофеле.
20|Ca|Кальций|Calcium|40|ae||Главный элемент костей и зубов, мела и мрамора.
21|Sc|Скандий|Scandium|45|tm||Предсказан Менделеевым как «экабор» и открыт в Скандинавии в 1879 г.
22|Ti|Титан|Titanium|48|tm||Прочный и лёгкий металл для ракет, самолётов и имплантатов.
23|V|Ванадий|Vanadium|51|tm||Добавка к стали делает её очень прочной.
24|Cr|Хром|Chromium|52|tm||Хромированные детали блестят и не ржавеют. Из-за ярких соединений назван от греч. «цвет».
25|Mn|Марганец|Manganum|55|tm|марганец|Марганцовка KMnO₄ — антисептик фиолетового цвета.
26|Fe|Железо|Ferrum|56|tm|феррум|Главный металл техники: сталь и чугун. Железо в гемоглобине переносит кислород в крови.
27|Co|Кобальт|Cobaltum|59|tm||Даёт синий цвет стеклу и фарфору («кобальтовая сетка»).
28|Ni|Никель|Niccolum|59|tm|никель|Монеты и нержавеющая сталь содержат никель.
29|Cu|Медь|Cuprum|64|tm|купрум|Красный металл, отлично проводит ток — из него провода. Один из первых металлов, известных людям.
30|Zn|Цинк|Zincum|65|tm|цинк|Цинком покрывают железо, чтобы оно не ржавело (оцинковка).
31|Ga|Галлий|Gallium|70|pm||Плавится в ладони (при 30 °C). Тоже предсказан Менделеевым («экаалюминий»).
32|Ge|Германий|Germanium|73|ml||Предсказан Менделеевым («экасилиций»); полупроводник.
33|As|Мышьяк|Arsenicum|75|ml|арсеникум|Сильный яд; в малых количествах использовался в медицине.
34|Se|Селен|Selenium|79|nm||Назван в честь Луны (Селена).
35|Br|Бром|Bromum|80|hg|бром|Единственный неметалл, который при комнатной температуре — жидкость (бурая, с резким запахом).
36|Kr|Криптон|Krypton|84|ng||Название — от греч. «скрытый».
37|Rb|Рубидий|Rubidium|85,5|am||Используется в атомных часах.
38|Sr|Стронций|Strontium|88|ae||Окрашивает пламя салюта в красный цвет.
39|Y|Иттрий|Yttrium|89|tm||Назван по шведской деревне Иттербю, как и ещё три элемента.
40|Zr|Цирконий|Zirconium|91|tm||Не боится коррозии — используется в атомных реакторах.
41|Nb|Ниобий|Niobium|93|tm||Сверхпроводящие магниты содержат ниобий.
42|Mo|Молибден|Molybdaenum|96|tm||Самый тугоплавкий после вольфрама и тантала, добавка к стали.
43|Tc|Технеций|Technetium|98|tm||Первый элемент, полученный искусственно (1937).
44|Ru|Рутений|Ruthenium|101|tm||Открыт в Казани К. Клаусом и назван в честь России (лат. Ruthenia).
45|Rh|Родий|Rhodium|103|tm||Один из самых дорогих металлов, отражает свет как зеркало.
46|Pd|Палладий|Palladium|106|tm||Поглощает водород в огромных количествах.
47|Ag|Серебро|Argentum|108|tm|аргентум|Лучше всех металлов проводит ток и тепло. Ионы серебра убивают микробы.
48|Cd|Кадмий|Cadmium|112|tm||Применяется в аккумуляторах; соединения ядовиты.
49|In|Индий|Indium|115|pm||Входит в экраны смартфонов (прозрачный проводящий слой).
50|Sn|Олово|Stannum|119|pm|станнум|Олово — основа припоя и бронзы (сплав с медью).
51|Sb|Сурьма|Stibium|122|ml|стибиум|В древности сурьмой подводили глаза.
52|Te|Теллур|Tellurium|128|ml||Назван от лат. tellus — «Земля».
53|I|Йод|Iodum|127|hg|йод|Раствор йода — антисептик. Нужен щитовидной железе; много йода в морской капусте.
54|Xe|Ксенон|Xenon|131|ng||Используется в ярких автомобильных фарах.
55|Cs|Цезий|Caesium|133|am||По колебаниям атомов цезия определяется секунда (атомные часы).
56|Ba|Барий|Barium|137|ae||Окрашивает пламя в зелёный цвет.
57|La|Лантан|Lanthanum|139|la||Даёт название семейству лантаноидов.
58|Ce|Церий|Cerium|140|la||Им натирают кремни зажигалок.
59|Pr|Празеодим|Praseodymium|141|la||Окрашивает стекло в жёлто-зелёный цвет.
60|Nd|Неодим|Neodymium|144|la||Самые сильные постоянные магниты — неодимовые.
61|Pm|Прометий|Promethium|145|la||Назван в честь Прометея; радиоактивен.
62|Sm|Самарий|Samarium|150|la||Назван по минералу самарскиту — в честь русского горного инженера В. Самарского-Быховца.
63|Eu|Европий|Europium|152|la||Светится красным в защите евро-банкнот.
64|Gd|Гадолиний|Gadolinium|157|la||Используется в МРТ-диагностике.
65|Tb|Тербий|Terbium|159|la||Даёт зелёное свечение экранов.
66|Dy|Диспрозий|Dysprosium|162,5|la||Название — от греч. «труднодоступный».
67|Ho|Гольмий|Holmium|165|la||Назван в честь Стокгольма.
68|Er|Эрбий|Erbium|167|la||Усиливает сигнал в оптоволокне.
69|Tm|Тулий|Thulium|169|la||Назван по древнему названию Скандинавии — Туле.
70|Yb|Иттербий|Ytterbium|173|la||Ещё один «житель» шведской деревни Иттербю.
71|Lu|Лютеций|Lutetium|175|la||Назван по Лютеции — древнему имени Парижа.
72|Hf|Гафний|Hafnium|178,5|tm||Назван по латинскому имени Копенгагена.
73|Ta|Тантал|Tantalum|181|tm||Назван в честь мифического Тантала; в конденсаторах электроники.
74|W|Вольфрам|Wolframium|184|tm||Самый тугоплавкий металл (3422 °C) — нити ламп накаливания.
75|Re|Рений|Rhenium|186|tm||Назван в честь реки Рейн.
76|Os|Осмий|Osmium|190|tm||Самое плотное вещество на Земле.
77|Ir|Иридий|Iridium|192|tm||Из сплава платины и иридия сделан эталон килограмма.
78|Pt|Платина|Platinum|195|tm||Драгоценный металл; катализатор в автомобилях.
79|Au|Золото|Aurum|197|tm|аурум|Не ржавеет и не тускнеет; из 1 г можно вытянуть проволоку длиной 3 км.
80|Hg|Ртуть|Hydrargyrum|201|tm|гидраргирум|Единственный жидкий металл; пары очень ядовиты — разбитый градусник опасен.
81|Tl|Таллий|Thallium|204|pm||Назван от греч. «зелёная ветка» — по зелёной линии в спектре.
82|Pb|Свинец|Plumbum|207|pm|плюмбум|Тяжёлый мягкий металл, защищает от радиации. От лат. plumbum — «пломба», «водопроводчик» (plumber).
83|Bi|Висмут|Bismuthum|209|pm||Образует красивые радужные кристаллы-«лесенки».
84|Po|Полоний|Polonium|209|pm||Открыт Марией Склодовской-Кюри и назван в честь Польши.
85|At|Астат|Astatum|210|hg||Один из самых редких элементов на Земле.
86|Rn|Радон|Radon|222|ng||Радиоактивный газ; радоновые ванны используют в лечении.
87|Fr|Франций|Francium|223|am||Назван в честь Франции; очень радиоактивен.
88|Ra|Радий|Radium|226|ae||Открыт супругами Кюри; светится в темноте.
89|Ac|Актиний|Actinium|227|ac||Даёт название семейству актиноидов.
90|Th|Торий|Thorium|232|ac||Назван в честь Тора — скандинавского бога грома.
91|Pa|Протактиний|Protactinium|231|ac||Один из самых редких и дорогих элементов.
92|U|Уран|Uranium|238|ac||Топливо атомных электростанций; назван в честь планеты Уран.
93|Np|Нептуний|Neptunium|237|ac||Назван в честь планеты Нептун.
94|Pu|Плутоний|Plutonium|244|ac||Назван в честь Плутона; используется в атомной энергетике.
95|Am|Америций|Americium|243|ac||Есть в дымовых датчиках.
96|Cm|Кюрий|Curium|247|ac||Назван в честь Марии и Пьера Кюри.
97|Bk|Берклий|Berkelium|247|ac||Назван по городу Беркли (США).
98|Cf|Калифорний|Californium|251|ac||Назван в честь штата Калифорния.
99|Es|Эйнштейний|Einsteinium|252|ac||Назван в честь Альберта Эйнштейна.
100|Fm|Фермий|Fermium|257|ac||Назван в честь физика Энрико Ферми.
101|Md|Менделевий|Mendelevium|258|ac||Назван в честь Д. И. Менделеева, создателя этой таблицы.
102|No|Нобелий|Nobelium|259|ac||Назван в честь Альфреда Нобеля.
103|Lr|Лоуренсий|Lawrencium|262|ac||Назван в честь изобретателя циклотрона Э. Лоуренса.
104|Rf|Резерфордий|Rutherfordium|267|tm||Назван в честь Эрнеста Резерфорда, открывшего ядро атома.
105|Db|Дубний|Dubnium|268|tm||Назван в честь подмосковного города Дубны, где его синтезировали.
106|Sg|Сиборгий|Seaborgium|269|tm||Назван в честь Г. Сиборга.
107|Bh|Борий|Bohrium|270|tm||Назван в честь Нильса Бора.
108|Hs|Хассий|Hassium|269|tm||Назван по земле Гессен (Германия).
109|Mt|Мейтнерий|Meitnerium|278|tm||Назван в честь физика Лизы Мейтнер.
110|Ds|Дармштадтий|Darmstadtium|281|tm||Назван по городу Дармштадт.
111|Rg|Рентгений|Roentgenium|282|tm||Назван в честь В. Рентгена.
112|Cn|Коперниций|Copernicium|285|tm||Назван в честь Николая Коперника.
113|Nh|Нихоний|Nihonium|286|pm||Назван по японскому имени Японии — Nihon.
114|Fl|Флеровий|Flerovium|289|pm||Назван в честь Лаборатории ядерных реакций им. Г. Н. Флёрова в Дубне.
115|Mc|Московий|Moscovium|290|pm||Назван в честь Московской области; синтезирован в Дубне.
116|Lv|Ливерморий|Livermorium|293|pm||Назван по Ливерморской лаборатории (США).
117|Ts|Теннессин|Tennessine|294|hg||Назван в честь штата Теннесси.
118|Og|Оганесон|Oganesson|294|ng||Назван в честь российского физика Юрия Оганесяна — самый тяжёлый известный элемент.`;

const englishElementFacts = `Hydrogen is the lightest and most abundant element in the universe. Stars contain mostly hydrogen. With oxygen it forms water, H₂O.
Helium was first identified in the spectrum of the Sun. Because it is lighter than air and nonflammable, it is used in balloons.
Lithium is the lightest metal. Lithium compounds are used in many rechargeable batteries.
Beryllium is a constituent of beryl, a mineral whose varieties include emerald and aquamarine.
Boron compounds are used to make heat-resistant borosilicate glass.
Diamond and graphite are both made of carbon, with their atoms arranged differently.
Nitrogen makes up about 78% of dry air. Plants need it, so many fertilisers contain nitrogen compounds.
Oxygen makes up about 21% of dry air. It is also the most abundant element in Earth’s crust by mass.
Fluorine is the most reactive nonmetal. Fluoride compounds in toothpaste help protect tooth enamel.
Neon glows red-orange in gas-discharge tubes.
Sodium is a soft metal that reacts vigorously with water. Table salt contains sodium ions.
Magnesium burns with a bright white flame. It is also a component of chlorophyll.
Aluminium is the most abundant metal in Earth’s crust. Its low density makes it useful in aircraft and foil.
Silicon dioxide is a common component of sand. Pure silicon is used in chips and solar cells.
Phosphorus is a component of bones, teeth and DNA. White phosphorus can glow faintly in air.
Elemental sulfur is yellow. One of its main industrial uses is making sulfuric acid.
Chlorine is a toxic greenish-yellow gas. Chlorine compounds range from table salt to water disinfectants.
Argon makes up just under 1% of dry air. It is used in light bulbs and as a shielding gas in welding.
Potassium is essential for nerve and muscle function. Potatoes and bananas contain potassium.
Calcium compounds occur in bones, teeth, chalk and marble.
Mendeleev predicted scandium under the name eka-boron. It was discovered in Scandinavia in 1879.
Titanium is strong and lightweight, making it useful in aircraft, spacecraft and medical implants.
Adding vanadium to steel can improve its strength.
Chromium plating gives a shiny, corrosion-resistant finish. Its name comes from a Greek word for colour.
Potassium permanganate (KMnO₄) forms an intensely purple solution and is a strong oxidising agent.
Iron is the main constituent of steel and cast iron. Iron in haemoglobin helps carry oxygen in blood.
Cobalt compounds give glass and porcelain an intense blue colour.
Nickel is used in certain coins and many stainless steels.
Copper conducts electricity well and is widely used in wiring. It was one of the first metals worked by humans.
A zinc coating protects steel against rust. The process is called galvanising.
Gallium melts at about 30 °C and can melt in a warm hand. Mendeleev predicted it as eka-aluminium.
Mendeleev predicted germanium as eka-silicon. It is a semiconductor.
Arsenic and many of its compounds are toxic. Some arsenic compounds have medical uses.
Selenium is named after Selene, the Greek personification of the Moon.
Bromine is the only nonmetal that is liquid at typical room temperature. It is reddish-brown.
Krypton is named after the Greek word for hidden.
Rubidium is used in atomic clocks.
Strontium salts give fireworks a red colour.
Yttrium is one of four elements named after the Swedish village of Ytterby.
Zirconium alloys resist corrosion and are used in nuclear reactors.
Niobium alloys are used to make superconducting magnets.
Molybdenum has a high melting point. It is added to some steels to improve their properties.
Technetium was the first element to be produced artificially and identified as a new element, in 1937.
Karl Klaus identified ruthenium in Kazan and named it after Ruthenia, a Latin name associated with Russia.
Rhodium is a scarce, highly reflective metal.
Palladium can absorb substantial amounts of hydrogen.
Silver has the highest electrical and thermal conductivity of any metal under ordinary conditions.
Cadmium is used in some rechargeable batteries. Cadmium compounds can be toxic.
Indium tin oxide is a transparent conductor used in touchscreens.
Tin is used in solders and is commonly alloyed with copper to make bronze.
Antimony compounds were historically used in eye cosmetics.
Tellurium is named after tellus, the Latin word for Earth.
Iodine is needed for thyroid hormones. Seaweed is a rich source, and some iodine preparations are antiseptics.
Xenon is used in some high-intensity car headlamps.
A transition in caesium-133 defines the SI second and provides a reference for atomic clocks.
Barium compounds give fireworks a green colour.
Lanthanum gives its name to the lanthanides.
Cerium alloys can produce the sparks in lighter flints.
Praseodymium compounds can colour glass yellow-green.
Neodymium alloys are used to make some of the strongest permanent magnets.
Promethium is radioactive and named after Prometheus.
Samarium was named after the mineral samarskite, itself named after mining official Vasili Samarsky-Bykhovets.
Europium compounds produce red luminescence in some security inks.
Gadolinium compounds are used in some MRI contrast agents.
Terbium compounds are used in some green phosphors.
Dysprosium takes its name from a Greek word meaning hard to obtain.
Holmium takes its name from Holmia, the Latin name for Stockholm.
Erbium is used to amplify light signals in optical fibres.
Thulium is named after Thule, an ancient name for a region in the far north of Europe.
Ytterbium is named after the Swedish village of Ytterby.
Lutetium is named after Lutetia, the Roman name for Paris.
Hafnium comes from Hafnia, the Latin name for Copenhagen.
Tantalum is named after Tantalus from Greek mythology. It is used in compact electronic capacitors.
Tungsten has the highest melting point of any metal, around 3,422 °C, and is used in incandescent bulb filaments.
Rhenium is named after the Rhine River.
Osmium is one of the densest elements.
The former international prototype of the kilogram was made from a platinum–iridium alloy.
Platinum is a precious metal used in some catalytic converters.
Gold resists tarnishing and can be drawn into extremely fine wire.
Mercury is liquid at room temperature. Its toxic vapour makes a broken mercury thermometer hazardous.
Thallium was named after a Greek word for a green shoot because of a bright green line in its spectrum.
Lead is a dense, soft metal used in some radiation shielding. Its symbol Pb comes from Latin plumbum.
Bismuth can form multicoloured stepped crystals.
Marie and Pierre Curie discovered polonium. Its name honours Marie’s homeland, Poland.
Astatine is an extremely rare and radioactive element.
Radon is a radioactive noble gas that can accumulate inside buildings.
Francium is highly radioactive. It was named in honour of France.
Marie and Pierre Curie discovered radium. Its radiation can cause nearby materials to glow.
Actinium gives its name to the actinides.
Thorium is named after Thor, the Norse god of thunder.
Protactinium is a rare radioactive metal.
Uranium is used as fuel in nuclear power plants. Its name comes from the planet Uranus.
Neptunium is named after the planet Neptune.
Plutonium is named after Pluto. Some of its isotopes are used in nuclear or spacecraft power systems.
Americium-241 is used in some ionisation smoke detectors.
Curium is named after Marie and Pierre Curie.
Berkelium is named after Berkeley, California.
Californium is named after California.
Einsteinium is named after Albert Einstein.
Fermium is named after physicist Enrico Fermi.
Mendelevium honours Dmitri Mendeleev, who developed the periodic table.
Nobelium honours Alfred Nobel.
Lawrencium honours Ernest Lawrence, inventor of the cyclotron.
Rutherfordium is named after Ernest Rutherford, who discovered the atomic nucleus.
Dubnium is named after Dubna, Russia, a site of research into its synthesis.
Seaborgium honours chemist Glenn Seaborg.
Bohrium honours physicist Niels Bohr.
Hassium takes its name from Hassia, the Latin name for the German state of Hesse.
Meitnerium is named after physicist Lise Meitner.
Darmstadtium is named after Darmstadt, Germany.
Roentgenium honours Wilhelm Conrad Röntgen, who discovered X-rays.
Copernicium is named after Nicolaus Copernicus.
Nihonium is named after Nihon, one of the Japanese names for Japan.
Flerovium is named after the Flerov Laboratory of Nuclear Reactions in Dubna.
Moscovium is named after Moscow Oblast, where Dubna is located.
Livermorium is named after Lawrence Livermore National Laboratory in California.
Tennessine takes its name from the US state of Tennessee.
Oganesson honours physicist Yuri Oganessian and has atomic number 118.`.split("\n");

SP.PT_CAT = {
  am: ["Щелочные металлы", "#ffc9c9"], ae: ["Щёлочноземельные металлы", "#ffd8a8"], tm: ["Переходные металлы", "#fff3bf"], pm: ["Другие металлы", "#d3f9d8"],
  ml: ["Полуметаллы", "#c3fae8"], nm: ["Неметаллы", "#d0ebff"], hg: ["Галогены", "#e5dbff"], ng: ["Благородные газы", "#fcc2d7"], la: ["Лантаноиды", "#ffe3e3"], ac: ["Актиноиды", "#f3d9fa"],
};
SP.PT = SP.PT_RAW.split("\n").map(line => {
  const [z, s, n, lat, m, c, rd, f] = line.split("|");
  return { z: +z, s, n, lat, m, c, rd: rd || n.toLowerCase(), f };
});
const englishElementNames = {
  H: "Hydrogen", Be: "Beryllium", B: "Boron", C: "Carbon", N: "Nitrogen", O: "Oxygen",
  F: "Fluorine", Na: "Sodium", Si: "Silicon", Cl: "Chlorine", K: "Potassium",
  Mn: "Manganese", Fe: "Iron", Co: "Cobalt", Ni: "Nickel", Cu: "Copper", Zn: "Zinc",
  As: "Arsenic", Br: "Bromine", Mo: "Molybdenum", Ag: "Silver", Sn: "Tin",
  Sb: "Antimony", I: "Iodine", W: "Tungsten", Au: "Gold", Hg: "Mercury",
  Pb: "Lead", Bi: "Bismuth", At: "Astatine"
};
const elementName = e => SP.i18n.language === "en" ? englishElementNames[e.s] || e.lat : e.n;
SP.ptPos = function (z) {
  if (z === 1) return [1, 1]; if (z === 2) return [1, 18];
  if (z <= 10) return [2, z <= 4 ? z - 2 : z + 8];
  if (z <= 18) return [3, z <= 12 ? z - 10 : z];
  if (z <= 36) return [4, z - 18];
  if (z <= 54) return [5, z - 36];
  if (z >= 57 && z <= 71) return [9, z - 54];
  if (z >= 89 && z <= 103) return [10, z - 86];
  if (z <= 86) return [6, z <= 56 ? z - 54 : z - 68];
  return [7, z <= 88 ? z - 86 : z - 100];
};
/** Распределение электронов по слоям (правило Клечковского + основные исключения) */
SP.shells = function (z) {
  const ex = { 24: [2, 8, 13, 1], 29: [2, 8, 18, 1], 41: [2, 8, 18, 12, 1], 42: [2, 8, 18, 13, 1], 44: [2, 8, 18, 15, 1], 45: [2, 8, 18, 16, 1], 46: [2, 8, 18, 18], 47: [2, 8, 18, 18, 1], 78: [2, 8, 18, 32, 17, 1], 79: [2, 8, 18, 32, 18, 1] };
  if (ex[z]) return ex[z];
  const order = [[1, 0], [2, 0], [2, 1], [3, 0], [3, 1], [4, 0], [3, 2], [4, 1], [5, 0], [4, 2], [5, 1], [6, 0], [4, 3], [5, 2], [6, 1], [7, 0], [5, 3], [6, 2], [7, 1]];
  const sh = []; let left = z;
  for (const [n, l] of order) { if (left <= 0) break; const k = Math.min(left, 2 * (2 * l + 1)); sh[n - 1] = (sh[n - 1] || 0) + k; left -= k; }
  return sh.map(x => x || 0);
};

SP.W.mendeleev = function (o) {
  const english = SP.i18n.language === "en";
  const label = (ru, en) => english ? en : ru;
  const box = SP.wbox(o.title || label("Периодическая система Д. И. Менделеева · нажми на элемент", "Periodic table · Select an element"));
  const grid = el("div", { class: "pt-grid" });
  const card = el("div", { class: "pt-card" });
  const cells = {};
  let filter = null;
  // номера групп и периодов
  for (let g = 1; g <= 18; g++) grid.append(el("div", { class: "pt-gn", style: { gridColumn: g + 1, gridRow: 1 }, text: g }));
  for (let p = 1; p <= 7; p++) grid.append(el("div", { class: "pt-pn", style: { gridColumn: 1, gridRow: p + 1 }, text: p }));
  grid.append(el("div", { class: "pt-ref la", style: { gridColumn: 4, gridRow: 7 }, text: "57–71" }), el("div", { class: "pt-ref ac", style: { gridColumn: 4, gridRow: 8 }, text: "89–103" }));
  grid.append(el("div", { class: "pt-fl", style: { gridColumn: "2 / 4", gridRow: 10 }, text: "Лантаноиды" }), el("div", { class: "pt-fl", style: { gridColumn: "2 / 4", gridRow: 11 }, text: "Актиноиды" }));
  const show = e => {
    $$(".pt-el", grid).forEach(x => x.classList.remove("active")); cells[e.z].classList.add("active");
    const [p, g0] = SP.ptPos(e.z);
    const period = p >= 9 ? (p === 9 ? 6 : 7) : p, group = p >= 9 ? 3 : g0;
    const sh = SP.shells(e.z);
    const [cat, col] = SP.PT_CAT[e.c];
    const name = elementName(e);
    const mass = english ? e.m.replace(",", ".") : e.m;
    const fact = english ? englishElementFacts[e.z - 1] : e.f;
    card.innerHTML = "";
    card.append(
      el("div", { class: "pt-big", style: { background: col } }, el("small", { text: e.z }), el("b", { text: e.s }), el("span", { text: name }), el("i", { text: mass })),
      el("div", { class: "pt-info" },
        el("h3", null, name + " ", name !== e.lat ? el("span", { class: "lat", text: "(" + e.lat + ")" }) : null),
        el("div", { class: "pt-say" },
          el("button", { class: "btn small", onclick: () => english ? SP.say(name, "en-US", 0.9) : SP.say(`${e.n}. Символ ${e.s} читается: ${e.rd}.`, "ru-RU", 0.9) }, SP.icon("sound"), label("Послушать", "Listen")),
          el("span", { html: label(`Символ <b>${e.s}</b> читается в формулах: <b>«${e.rd}»</b>`, `Chemical symbol: <b>${e.s}</b>`) })),
        el("div", { class: "pt-facts" },
          el("span", { html: `${english ? "Atomic number" : "Порядковый номер"}: <b>${e.z}</b>` }), el("span", { html: `${english ? "Relative atomic mass" : "Отн. атомная масса"}: <b>${mass}</b>` }),
          el("span", { html: `${english ? "Period" : "Период"}: <b>${period}</b>` }), el("span", { html: `${english ? "Group" : "Группа"}: <b>${group}</b>` }), el("span", { html: `${english ? "Family" : "Семейство"}: <b>${SP.i18n.translate(cat)}</b>` }),
          el("span", { html: `${english ? "Protons" : "Протонов"}: <b class="c-red">${e.z}</b>, ${english ? "electrons" : "электронов"}: <b class="c-blue">${e.z}</b>, ${english ? "neutrons" : "нейтронов"} ≈ <b>${Math.max(0, Math.round(parseFloat(e.m.replace(",", "."))) - e.z)}</b>` }),
          el("span", { html: `${english ? "Electrons per shell" : "Электроны по слоям"}: <b>${sh.join(", ")}</b> (${english ? "shells" : "слоёв"}: ${sh.length})` })),
        fact ? el("p", { class: "pt-fact", text: fact }) : null));
  };
  for (const e of SP.PT) {
    const [r, c] = SP.ptPos(e.z);
    const cell = el("button", { class: "pt-el", style: { gridColumn: c + 1, gridRow: r + 1, background: SP.PT_CAT[e.c][1] }, title: elementName(e), onclick: () => { if (game.on) game.click(e); else show(e); } },
      el("small", { text: e.z }), el("b", { text: e.s }), el("span", { text: elementName(e) }));
    cell.dataset.c = e.c;
    cells[e.z] = cell;
    grid.append(cell);
  }
  const legend = el("div", { class: "pt-legend" }, Object.entries(SP.PT_CAT).map(([k, [t, col]]) => el("button", { class: "pt-lg", onclick: ev => {
    filter = filter === k ? null : k;
    $$(".pt-lg", legend).forEach(b => b.classList.toggle("on", b === ev.currentTarget && !!filter));
    $$(".pt-el", grid).forEach(x => x.classList.toggle("dim", !!filter && x.dataset.c !== filter));
  } }, el("i", { style: { background: col } }), t)));
  // игра «Найди элемент»
  const game = { on: false, score: 0, n: 0, target: null };
  const gbar = el("div", { class: "pt-game" });
  const pickT = () => {
    const pool = SP.PT.filter(e => e.z <= 56 || [79, 80, 82, 92, 101].includes(e.z));
    game.target = pool[Math.random() * pool.length | 0];
    gq.innerHTML = english
      ? `Find <b>${elementName(game.target)}</b> <span class="whint">Score: ${game.score} of ${game.n}</span>`
      : `Найди: <b>${game.target.n}</b> &nbsp;<span class="whint">счёт ${game.score} из ${game.n}</span>`;
  };
  game.click = e => {
    game.n++;
    const ok = e.z === game.target.z;
    if (ok) game.score++;
    cells[e.z].classList.add(ok ? "hit" : "miss"); setTimeout(() => cells[e.z].classList.remove("hit", "miss"), 700);
    if (!ok) { cells[game.target.z].classList.add("hit"); setTimeout(() => cells[game.target.z].classList.remove("hit"), 900); }
    SP.toast(english
      ? (ok ? `Correct! ${elementName(e)} (${e.s}).` : `That is ${elementName(e)}. ${elementName(game.target)} is ${game.target.s}.`)
      : (ok ? "Верно! " + e.n + " (" + e.s + ")" : "Это " + e.n + ". " + game.target.n + " — " + game.target.s));
    pickT();
  };
  const gq = el("div", { class: "pt-gq", text: label("Игра: найди элемент в таблице по названию.", "Find an element by name.") });
  const gb = el("button", { class: "btn small", text: label("Играть: найди элемент", "Play: Find the element"), onclick: () => {
    game.on = !game.on; gb.textContent = game.on ? label("Закончить игру", "End game") : label("Играть: найди элемент", "Play: Find the element"); gb.classList.toggle("primary", game.on);
    if (game.on) { game.score = 0; game.n = 0; pickT(); } else gq.textContent = label(`Игра окончена: ${game.score} из ${game.n}. Нажми на любой элемент, чтобы узнать о нём.`, `Final score: ${game.score} of ${game.n}. Select an element to learn about it.`);
  } });
  gbar.append(gb, gq);
  box.append(el("div", { class: "pt-scroll" }, grid), legend, o.game === false ? null : gbar, card);
  show(SP.PT[o.start ? o.start - 1 : 25]);
  return box;
};
