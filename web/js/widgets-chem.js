/* ==========================================================================
   Полная Периодическая система химических элементов Д. И. Менделеева (длинная форма).
   W("mendeleev", { title?, game?: true })  — клик по элементу: карточка, озвучка, строение атома.
   ========================================================================== */
"use strict";

/* Z|символ|русское название|латинское|масса|категория|как читается символ (если не как название)|факт|пример A|распределение по оболочкам
 * Сокращённые стандартные атомные веса CIAAW. В квадратных скобках — A из таблицы IUPAC (04.05.2022).
 * Пример A для остальных элементов выбран по изотопному составу CIAAW.
 */
SP.PT_RAW = `1|H|Водород|Hydrogenium|1,0080|nm|аш|Водород — самый лёгкий и самый распространённый химический элемент во Вселенной. В составе многих звёзд он преобладает. С кислородом водород образует воду H₂O.|1|1
2|He|Гелий|Helium|4,0026|ng||Гелий впервые обнаружили в спектре Солнца. Газ легче воздуха и не горит, поэтому им наполняют воздушные шары.|4|2
3|Li|Литий|Lithium|6,94|am||Литий — самый лёгкий металл. Его соединения используют во многих аккумуляторах, в том числе в телефонах.|7|2,1
4|Be|Бериллий|Beryllium|9,0122|ae||Бериллий входит в состав минерала берилла. Изумруд и аквамарин — его разновидности.|9|2,2
5|B|Бор|Borum|10,81|ml||Соединения бора используют при изготовлении термостойкого боросиликатного стекла.|11|2,3
6|C|Углерод|Carboneum|12,011|nm|цэ|Алмаз и графит состоят из углерода. Свойства у них разные, потому что атомы соединены и расположены по-разному.|12|2,4
7|N|Азот|Nitrogenium|14,007|nm|эн|В сухом воздухе около 78 % азота по объёму. Растениям нужен азот, поэтому многие удобрения содержат его соединения.|14|2,5
8|O|Кислород|Oxygenium|15,999|nm|о|В сухом воздухе около 21 % кислорода по объёму. По массе кислород — самый распространённый элемент земной коры.|16|2,6
9|F|Фтор|Fluorum|18,998|hg||Фтор — очень активный неметалл. В зубную пасту добавляют его соединения — фториды, которые помогают защищать зубную эмаль.|19|2,7
10|Ne|Неон|Neon|20,180|ng||Электрический разряд в неоне даёт красно-оранжевое свечение. Его используют в световых вывесках.|20|2,8
11|Na|Натрий|Natrium|22,990|am||Натрий — мягкий металл, который бурно реагирует с водой. В поваренной соли натрий присутствует в виде ионов Na⁺.|23|2,8,1
12|Mg|Магний|Magnesium|24,305|ae||Магний горит ярким белым пламенем. Атом магния входит в состав молекулы хлорофилла.|24|2,8,2
13|Al|Алюминий|Aluminium|26,982|pm||Алюминий — самый распространённый металл земной коры. Из него делают фольгу, а его лёгкие сплавы применяют в самолётах.|27|2,8,3
14|Si|Кремний|Silicium|28,085|ml|силициум|Песок часто содержит диоксид кремния SiO₂. Кремний высокой чистоты используют в микросхемах и солнечных элементах.|28|2,8,4
15|P|Фосфор|Phosphorus|30,974|nm|пэ|Фосфор входит в состав костей, зубов и ДНК. Белый фосфор может слабо светиться на воздухе.|31|2,8,5
16|S|Сера|Sulfur|32,06|nm|эс|Обычная кристаллическая сера жёлтая и не имеет запаха. Одно из её главных применений — производство серной кислоты.|32|2,8,6
17|Cl|Хлор|Chlorum|35,45|hg||При комнатной температуре хлор — ядовитый жёлто-зелёный газ. Хлорид натрия входит в состав поваренной соли, а некоторые другие соединения хлора применяют для обеззараживания воды.|35|2,8,7
18|Ar|Аргон|Argon|39,95|ng||В сухом воздухе около 0,93 % аргона по объёму. Его используют в лампах и как защитный газ при сварке.|40|2,8,8
19|K|Калий|Kalium|39,098|am||Ионы калия необходимы для работы нервов и мышц. Калий содержится, например, в картофеле и бананах.|39|2,8,8,1
20|Ca|Кальций|Calcium|40,078|ae||Соединения кальция встречаются в костях и зубах. Мел и мрамор состоят главным образом из карбоната кальция.|40|2,8,8,2
21|Sc|Скандий|Scandium|44,956|tm||Менделеев предсказал существование этого элемента и назвал его экабором. В 1879 году шведский химик Ларс Нильсон открыл скандий.|45|2,8,9,2
22|Ti|Титан|Titanium|47,867|tm||Прочные и сравнительно лёгкие сплавы титана применяют в авиации и космической технике. Из титана делают и медицинские имплантаты.|48|2,8,10,2
23|V|Ванадий|Vanadium|50,942|tm||Добавка ванадия может повысить прочность стали.|51|2,8,11,2
24|Cr|Хром|Chromium|51,996|tm||Хромирование даёт блестящее покрытие и может защитить металл от коррозии. Название элемента происходит от греческого слова «цвет».|52|2,8,13,1
25|Mn|Марганец|Manganum|54,938|tm|марганец|Перманганат калия KMnO₄ содержит марганец. Это сильный окислитель, дающий фиолетовый водный раствор.|55|2,8,13,2
26|Fe|Железо|Ferrum|55,845|tm|феррум|Железо — основа стали и чугуна. В составе гемоглобина оно участвует в переносе кислорода кровью.|56|2,8,14,2
27|Co|Кобальт|Cobaltum|58,933|tm||Некоторые соединения кобальта придают стеклу и глазури на фарфоре синий цвет.|59|2,8,15,2
28|Ni|Никель|Niccolum|58,693|tm|никель|Никель входит в состав некоторых монет и многих марок нержавеющей стали.|58|2,8,16,2
29|Cu|Медь|Cuprum|63,546|tm|купрум|Медь хорошо проводит электрический ток, поэтому из неё делают провода. Это один из первых металлов, которые научился обрабатывать человек.|63|2,8,18,1
30|Zn|Цинк|Zincum|65,38|tm|цинк|Цинковое покрытие защищает сталь от ржавления. Этот способ защиты называют цинкованием.|64|2,8,18,2
31|Ga|Галлий|Gallium|69,723|pm||Галлий плавится примерно при 30 °C. Менделеев предсказал существование этого элемента и назвал его экаалюминием.|69|2,8,18,3
32|Ge|Германий|Germanium|72,630|ml||Германий — полупроводник. До открытия элемента Менделеев предсказал его свойства и называл его экасилицием.|74|2,8,18,4
33|As|Мышьяк|Arsenicum|74,922|ml|арсеникум|Многие неорганические соединения мышьяка высокотоксичны. Арсенид галлия — полупроводник.|75|2,8,18,5
34|Se|Селен|Selenium|78,971|nm||Название происходит от греческого имени Селена. Так звали богиню Луны.|80|2,8,18,6
35|Br|Бром|Bromum|79,904|hg|бром|Бром — красно-бурая жидкость. Среди неметаллов только он жидкий при 20 °C и обычном атмосферном давлении.|79|2,8,18,7
36|Kr|Криптон|Krypton|83,798|ng||Название криптона происходит от греческого слова со значением «скрытый».|84|2,8,18,8
37|Rb|Рубидий|Rubidium|85,468|am||Рубидий используют в некоторых атомных часах.|85|2,8,18,8,1
38|Sr|Стронций|Strontium|87,62|ae||Соли стронция придают красный цвет огням фейерверков.|88|2,8,18,8,2
39|Y|Иттрий|Yttrium|88,906|tm||В честь шведской деревни Иттербю названы сразу четыре элемента — иттрий, тербий, эрбий и иттербий.|89|2,8,18,9,2
40|Zr|Цирконий|Zirconium|91,222|tm||Сплавы циркония устойчивы к коррозии. Их применяют в ядерных реакторах.|90|2,8,18,10,2
41|Nb|Ниобий|Niobium|92,906|tm||Сплавы ниобия применяют в сверхпроводящих магнитах.|93|2,8,18,12,1
42|Mo|Молибден|Molybdaenum|95,95|tm||У молибдена высокая температура плавления. Добавка молибдена может повысить прочность и износостойкость стали.|98|2,8,18,13,1
43|Tc|Технеций|Technetium|[97]|tm||В 1937 году технеций первым из химических элементов открыли в образце, где он образовался искусственно.|97|2,8,18,13,2
44|Ru|Рутений|Ruthenium|101,07|tm||В 1844 году Карл Клаус открыл рутений в Казани. Элемент назван в честь России, по-латыни Ruthenia.|102|2,8,18,15,1
45|Rh|Родий|Rhodium|102,91|tm||Родий — редкий металл, хорошо отражающий свет.|103|2,8,18,16,1
46|Pd|Палладий|Palladium|106,42|tm||Палладий способен поглощать большие количества водорода.|106|2,8,18,18
47|Ag|Серебро|Argentum|107,87|tm|аргентум|При обычных условиях чистое серебро проводит электрический ток и тепло лучше других металлов.|107|2,8,18,18,1
48|Cd|Кадмий|Cadmium|112,41|tm||Кадмий входит в состав никель-кадмиевых аккумуляторов. Кадмий и многие его соединения токсичны.|114|2,8,18,18,2
49|In|Индий|Indium|114,82|pm||Оксид индия с добавкой олова образует прозрачный проводящий слой в некоторых сенсорных экранах.|115|2,8,18,18,3
50|Sn|Олово|Stannum|118,71|pm|станнум|Олово входит в состав многих припоев. Сплав меди с оловом — оловянная бронза.|120|2,8,18,18,4
51|Sb|Сурьма|Stibium|121,76|ml|стибиум|В древности сульфид сурьмы применяли в косметике для глаз.|121|2,8,18,18,5
52|Te|Теллур|Tellurium|127,60|ml||Теллур получил название от латинского слова tellus — «Земля».|130|2,8,18,18,6
53|I|Йод|Iodum|126,90|hg|йод|Йод необходим для образования гормонов щитовидной железы. Его содержат многие морские водоросли.|127|2,8,18,18,7
54|Xe|Ксенон|Xenon|131,29|ng||Ксенон применяют в некоторых ярких автомобильных фарах.|132|2,8,18,18,8
55|Cs|Цезий|Caesium|132,91|am||Секунда в СИ определяется через частоту перехода между двумя сверхтонкими уровнями невозмущённого основного состояния атома цезия-133. Эта частота равна ровно 9 192 631 770 Гц.|133|2,8,18,18,8,1
56|Ba|Барий|Barium|137,33|ae||Некоторые соли бария придают огням фейерверков зелёный цвет.|138|2,8,18,18,8,2
57|La|Лантан|Lanthanum|138,91|la||Лантан дал название ряду лантаноидов.|139|2,8,18,18,9,2
58|Ce|Церий|Cerium|140,12|la||Сплавы церия используют в «кремнях» зажигалок. При трении такой сплав даёт искры.|140|2,8,18,19,9,2
59|Pr|Празеодим|Praseodymium|140,91|la||Некоторые соединения празеодима окрашивают стекло в жёлтый цвет.|141|2,8,18,21,8,2
60|Nd|Неодим|Neodymium|144,24|la||Из сплава неодима, железа и бора делают очень сильные постоянные магниты.|142|2,8,18,22,8,2
61|Pm|Прометий|Promethium|[145]|la||Прометий назван в честь Прометея. Все его изотопы радиоактивны.|145|2,8,18,23,8,2
62|Sm|Самарий|Samarium|150,36|la||Самарий назван по минералу самарскиту. Минерал получил имя в честь горного инженера Василия Самарского-Быховца.|152|2,8,18,24,8,2
63|Eu|Европий|Europium|151,96|la||Соединения европия могут давать красное свечение. Это свойство применяют в некоторых защитных красках.|153|2,8,18,25,8,2
64|Gd|Гадолиний|Gadolinium|157,25|la||Соединения гадолиния входят в состав некоторых контрастных препаратов для магнитно-резонансной томографии (МРТ).|158|2,8,18,25,9,2
65|Tb|Тербий|Terbium|158,93|la||Некоторые соединения тербия используют в люминофорах, дающих зелёное свечение.|159|2,8,18,27,8,2
66|Dy|Диспрозий|Dysprosium|162,50|la||Название диспрозия происходит от греческого слова со значением «труднодоступный».|164|2,8,18,28,8,2
67|Ho|Гольмий|Holmium|164,93|la||Гольмий назван в честь Стокгольма. Латинское название города — Holmia.|165|2,8,18,29,8,2
68|Er|Эрбий|Erbium|167,26|la||Ионы эрбия в специальном оптическом волокне помогают усиливать световой сигнал.|166|2,8,18,30,8,2
69|Tm|Тулий|Thulium|168,93|la||Тулий назван в честь Туле. Так в древности называли область на далёком севере Европы.|169|2,8,18,31,8,2
70|Yb|Иттербий|Ytterbium|173,05|la||Иттербий назван в честь шведской деревни Иттербю.|174|2,8,18,32,8,2
71|Lu|Лютеций|Lutetium|174,97|la||Лютеций назван по латинскому имени Парижа — Лютеция.|175|2,8,18,32,9,2
72|Hf|Гафний|Hafnium|178,49|tm||Гафний получил название от Hafnia — латинского имени Копенгагена.|180|2,8,18,32,10,2
73|Ta|Тантал|Tantalum|180,95|tm||Тантал назван в честь героя древнегреческих мифов. Его используют в компактных конденсаторах.|181|2,8,18,32,11,2
74|W|Вольфрам|Wolframium|183,84|tm||У вольфрама самая высокая температура плавления среди металлов, около 3 400 °C. Из него делают нити ламп накаливания.|184|2,8,18,32,12,2
75|Re|Рений|Rhenium|186,21|tm||Назван в честь реки Рейн.|187|2,8,18,32,13,2
76|Os|Осмий|Osmium|190,23|tm||Осмий — один из самых плотных элементов при обычных условиях.|192|2,8,18,32,14,2
77|Ir|Иридий|Iridium|192,22|tm||Из сплава платины с иридием изготовлен международный прототип килограмма. До 2019 года он определял единицу массы в СИ.|193|2,8,18,32,15,2
78|Pt|Платина|Platinum|195,08|tm||Платина — драгоценный металл. Её используют в некоторых каталитических нейтрализаторах выхлопных газов.|195|2,8,18,32,17,1
79|Au|Золото|Aurum|196,97|tm|аурум|Золото устойчиво к потускнению. Из него можно вытянуть очень тонкую проволоку.|197|2,8,18,32,18,1
80|Hg|Ртуть|Hydrargyrum|200,59|tm|гидраргирум|При 20 °C и обычном давлении ртуть — жидкий металл. Её пары токсичны.|202|2,8,18,32,18,2
81|Tl|Таллий|Thallium|204,38|pm||Название таллия связано с яркой зелёной линией в его спектре и происходит от греческого слова со значением «зелёный побег».|205|2,8,18,32,18,3
82|Pb|Свинец|Plumbum|207,2|pm|плюмбум|Свинец — плотный мягкий металл. Он ослабляет гамма-излучение, поэтому его используют в защитных экранах. Символ Pb происходит от латинского plumbum.|208|2,8,18,32,18,4
83|Bi|Висмут|Bismuthum|208,98|pm||Кристаллы висмута могут принимать ступенчатую форму. Радужные цвета появляются из-за интерференции света в тонком слое оксида на поверхности.|209|2,8,18,32,18,5
84|Po|Полоний|Polonium|[209]|pm||Полоний открыли Мария Склодовская-Кюри и Пьер Кюри. Его назвали в честь родины Марии — Польши.|209|2,8,18,32,18,6
85|At|Астат|Astatum|[210]|hg||Астат — очень редкий радиоактивный элемент.|210|2,8,18,32,18,7
86|Rn|Радон|Radon|[222]|ng||Радон — радиоактивный благородный газ. Он может накапливаться в помещениях. Длительное воздействие радона повышает риск рака лёгкого.|222|2,8,18,32,18,8
87|Fr|Франций|Francium|[223]|am||Франций назван в честь Франции. Все его изотопы радиоактивны.|223|2,8,18,32,18,8,1
88|Ra|Радий|Radium|[226]|ae||В 1898 году Мария Склодовская-Кюри, Пьер Кюри и Гюстав Бемон сообщили об открытии радия.|226|2,8,18,32,18,8,2
89|Ac|Актиний|Actinium|[227]|ac||По имени актиния назван ряд актиноидов.|227|2,8,18,32,18,9,2
90|Th|Торий|Thorium|232,04|ac||Торий получил название в честь Тора, персонажа скандинавской мифологии.|232|2,8,18,32,18,10,2
91|Pa|Протактиний|Protactinium|231,04|ac||Протактиний — редкий радиоактивный металл.|231|2,8,18,32,20,9,2
92|U|Уран|Uranium|238,03|ac||Уран назван в честь планеты Уран. Его применяют в топливе атомных электростанций.|238|2,8,18,32,21,9,2
93|Np|Нептуний|Neptunium|[237]|ac||Назван в честь планеты Нептун.|237|2,8,18,32,22,9,2
94|Pu|Плутоний|Plutonium|[244]|ac||Плутоний назван в честь Плутона. Изотоп плутоний-238 используют в источниках энергии для некоторых космических аппаратов.|244|2,8,18,32,24,8,2
95|Am|Америций|Americium|[243]|ac||Америций-241 используют в некоторых ионизационных датчиках дыма.|243|2,8,18,32,25,8,2
96|Cm|Кюрий|Curium|[247]|ac||Назван в честь Марии и Пьера Кюри.|247|2,8,18,32,25,9,2
97|Bk|Берклий|Berkelium|[247]|ac||Берклий назван в честь города Беркли в Калифорнии.|247|2,8,18,32,27,8,2
98|Cf|Калифорний|Californium|[251]|ac||Название дано в честь Калифорнийского университета и штата Калифорния.|251|2,8,18,32,28,8,2
99|Es|Эйнштейний|Einsteinium|[252]|ac||Назван в честь Альберта Эйнштейна.|252|2,8,18,32,29,8,2
100|Fm|Фермий|Fermium|[257]|ac||Назван в честь физика Энрико Ферми.|257|2,8,18,32,30,8,2
101|Md|Менделевий|Mendelevium|[258]|ac||Менделевий назван в честь Дмитрия Ивановича Менделеева, сформулировавшего периодический закон.|258|2,8,18,32,31,8,2
102|No|Нобелий|Nobelium|[259]|ac||Назван в честь Альфреда Нобеля.|259|2,8,18,32,32,8,2
103|Lr|Лоуренсий|Lawrencium|[262]|ac||Лоуренсий назван в честь Эрнеста Лоуренса, изобретателя циклотрона.|262|2,8,18,32,32,8,3
104|Rf|Резерфордий|Rutherfordium|[267]|tm||Резерфордий назван в честь Эрнеста Резерфорда, предложившего ядерную модель атома.|267|2,8,18,32,32,10,2
105|Db|Дубний|Dubnium|[268]|tm||Дубний назван в честь подмосковного города Дубны, одного из центров исследований по синтезу этого элемента.|268|2,8,18,32,32,11,2
106|Sg|Сиборгий|Seaborgium|[269]|tm||Сиборгий назван в честь химика Гленна Сиборга.|269|2,8,18,32,32,12,2
107|Bh|Борий|Bohrium|[270]|tm||Борий назван в честь физика Нильса Бора.|270|2,8,18,32,32,13,2
108|Hs|Хассий|Hassium|[269]|tm||Название дано по латинскому имени немецкой земли Гессен — Hassia.|269|2,8,18,32,32,14,2
109|Mt|Мейтнерий|Meitnerium|[277]|tm||Назван в честь физика Лизы Мейтнер.|277|2,8,18,32,32,15,2
110|Ds|Дармштадтий|Darmstadtium|[281]|tm||Дармштадтий назван в честь города Дармштадта в Германии.|281|2,8,18,32,32,17,1
111|Rg|Рентгений|Roentgenium|[282]|tm||Рентгений назван в честь Вильгельма Конрада Рентгена, открывшего рентгеновские лучи.|282|2,8,18,32,32,18,1
112|Cn|Коперниций|Copernicium|[285]|tm||Назван в честь Николая Коперника.|285|2,8,18,32,32,18,2
113|Nh|Нихоний|Nihonium|[286]|pm||Название происходит от «Нихон» — одного из японских названий Японии.|286|2,8,18,32,32,18,3
114|Fl|Флеровий|Flerovium|[290]|pm||Назван в честь Лаборатории ядерных реакций им. Г. Н. Флёрова в Дубне.|290|2,8,18,32,32,18,4
115|Mc|Московий|Moscovium|[290]|pm||Московий назван в честь Московской области, где находится Дубна.|290|2,8,18,32,32,18,5
116|Lv|Ливерморий|Livermorium|[293]|pm||Элемент назван в честь Ливерморской национальной лаборатории имени Эрнеста Лоуренса в Калифорнии.|293|2,8,18,32,32,18,6
117|Ts|Теннессин|Tennessine|[294]|hg||Назван в честь штата Теннесси.|294|2,8,18,32,32,18,7
118|Og|Оганесон|Oganesson|[294]|ng||Оганесон назван в честь физика Юрия Оганесяна. Его порядковый номер — 118.|294|2,8,18,32,32,18,8`;

const englishElementFacts = `Hydrogen is the lightest and most abundant element in the universe. Many stars are mostly hydrogen. With oxygen it forms water, H₂O.
Helium was first identified in the spectrum of the Sun. Because it is lighter than air and nonflammable, it is used in balloons.
Lithium is the lightest metal. Its compounds are used in many rechargeable batteries, including those in mobile phones.
Beryllium is a constituent of beryl, a mineral whose varieties include emerald and aquamarine.
Boron compounds are used to make heat-resistant borosilicate glass.
Diamond and graphite are both made of carbon, with their atoms arranged differently.
Nitrogen makes up about 78% of dry air by volume. Plants need nitrogen, so many fertilisers contain nitrogen compounds.
Oxygen makes up about 21% of dry air by volume. It is also the most abundant element in Earth’s crust by mass.
Fluorine is a highly reactive non-metal. Many toothpastes contain fluorides, compounds of fluorine that help protect tooth enamel.
An electric discharge in neon produces the red-orange glow seen in some illuminated signs.
Sodium is a soft metal that reacts vigorously with water. Table salt contains sodium ions, Na⁺.
Magnesium burns with a bright white flame. It is also a component of chlorophyll.
Aluminium is the most abundant metal in Earth’s crust. It is used in foil, and lightweight aluminium alloys are used in aircraft.
Silicon dioxide is a common component of sand. Pure silicon is used in chips and solar cells.
Phosphorus is a component of bones, teeth and DNA. White phosphorus can glow faintly in air.
Common crystalline sulfur is yellow and odourless. One of its main industrial uses is making sulfuric acid.
At room temperature chlorine is a toxic greenish-yellow gas. Sodium chloride is found in table salt, and some other chlorine compounds are used to disinfect water.
Argon accounts for about 0.93% of dry air by volume. It is used in light bulbs and as a shielding gas in welding.
Potassium ions are essential for nerve and muscle function. Potatoes and bananas contain potassium.
Calcium compounds occur in bones and teeth. Chalk and marble consist primarily of calcium carbonate.
Mendeleev predicted this element and called it eka-boron. In 1879 the Swedish chemist Lars Nilson discovered scandium.
Strong, lightweight titanium alloys are used in aircraft and spacecraft. Titanium is also used in medical implants.
Adding vanadium to steel can improve its strength.
Chromium plating gives a shiny, corrosion-resistant finish. Its name comes from a Greek word for colour.
Potassium permanganate (KMnO₄) forms an intensely purple solution and is a strong oxidising agent.
Iron is the main constituent of steel and cast iron. Iron in haemoglobin helps carry oxygen in blood.
Some cobalt compounds colour glass and porcelain glazes blue.
Nickel is used in certain coins and many stainless steels.
Copper conducts electricity well and is widely used in wiring. It was one of the first metals worked by humans.
A zinc coating protects steel against rust. The process is called galvanising.
Gallium melts at about 30 °C. Mendeleev predicted it and called it eka-aluminium.
Mendeleev predicted germanium as eka-silicon. It is a semiconductor.
Many inorganic compounds of arsenic are highly toxic. Gallium arsenide is a semiconductor.
Selenium is named after Selene, the Greek personification of the Moon.
Bromine is reddish-brown. It is the only non-metal that is liquid at 20 °C and ordinary atmospheric pressure.
Krypton is named after the Greek word for hidden.
Rubidium is used in some atomic clocks.
Strontium salts give fireworks a red colour.
Four elements are named after the Swedish village of Ytterby — yttrium, terbium, erbium and ytterbium.
Zirconium alloys resist corrosion and are used in nuclear reactors.
Niobium alloys are used to make superconducting magnets.
Molybdenum has a high melting point. Adding it to steel can improve strength and wear resistance.
Technetium was the first element to be discovered in an artificially produced sample, in 1937.
Karl Klaus discovered ruthenium in Kazan in 1844. He named it after Ruthenia, a Latin name for Russia.
Rhodium is a scarce, highly reflective metal.
Palladium can absorb substantial amounts of hydrogen.
Silver has the highest electrical and thermal conductivity of any metal under ordinary conditions.
Cadmium is used in nickel-cadmium rechargeable batteries. Cadmium and many of its compounds are toxic.
Indium tin oxide forms a transparent conducting layer in some touchscreens.
Tin is used in many solders. An alloy of copper and tin is called tin bronze.
Antimony sulfide was historically used in eye cosmetics.
Tellurium is named after tellus, the Latin word for Earth.
Iodine is needed to make thyroid hormones. Many seaweeds contain iodine.
Xenon is used in some high-intensity car headlamps.
The SI second is defined using the transition frequency between two hyperfine levels of the unperturbed ground state of caesium-133. This frequency is exactly 9,192,631,770 Hz.
Some barium salts give fireworks a green colour.
Lanthanum gives its name to the lanthanoids.
Cerium alloys can produce sparks in lighter flints.
Some praseodymium compounds colour glass yellow.
Neodymium, iron and boron are combined to make very strong permanent magnets.
Promethium is named after Prometheus. All its isotopes are radioactive.
Samarium was named after the mineral samarskite, itself named after mining official Vasili Samarsky-Bykhovets.
Europium compounds produce red luminescence in some security inks.
Gadolinium compounds are used in some MRI contrast agents.
Terbium compounds are used in some green phosphors.
Dysprosium takes its name from a Greek word meaning hard to obtain.
Holmium takes its name from Holmia, the Latin name for Stockholm.
Erbium ions in specially made optical fibres help amplify light signals.
Thulium is named after Thule, an ancient name for a region in the far north of Europe.
Ytterbium is named after the Swedish village of Ytterby.
Lutetium is named after Lutetia, the Roman name for Paris.
Hafnium comes from Hafnia, the Latin name for Copenhagen.
Tantalum is named after Tantalus from Greek mythology. It is used in compact electronic capacitors.
Tungsten has the highest melting point of all metals, about 3,400 °C. It is used in incandescent bulb filaments.
Rhenium is named after the Rhine River.
Osmium is one of the densest elements under ordinary conditions.
The international prototype kilogram is made of a platinum–iridium alloy. It defined the SI unit of mass until 2019.
Platinum is a precious metal used in some catalytic converters.
Gold resists tarnishing and can be drawn into extremely fine wire.
Mercury is a liquid metal at 20 °C and ordinary pressure. Its vapour is toxic.
Thallium was named after a Greek word for a green shoot because of a bright green line in its spectrum.
Lead is a dense, soft metal. It attenuates gamma rays and is used in radiation shields. Its symbol Pb comes from Latin plumbum.
Bismuth can form stepped crystals. Their iridescent colours arise from interference of light in a thin surface layer of oxide.
Marie and Pierre Curie discovered polonium. Its name honours Marie’s homeland, Poland.
Astatine is an extremely rare and radioactive element.
Radon is a radioactive noble gas that can build up indoors. Long-term exposure raises the risk of lung cancer.
Francium is named after France. All its isotopes are radioactive.
In 1898 Marie Curie, Pierre Curie and Gustave Bémont announced the discovery of radium.
Actinium gives its name to the actinoids.
Thorium is named after Thor from Norse mythology.
Protactinium is a rare radioactive metal.
Uranium is used as fuel in nuclear power plants. Its name comes from the planet Uranus.
Neptunium is named after the planet Neptune.
Plutonium is named after Pluto. Plutonium-238 is used in power sources for some spacecraft.
Americium-241 is used in some ionisation smoke detectors.
Curium is named after Marie and Pierre Curie.
Berkelium is named after Berkeley, California.
Californium is named after the University of California and the state of California.
Einsteinium is named after Albert Einstein.
Fermium is named after physicist Enrico Fermi.
Mendelevium honours Dmitri Mendeleev, who formulated the periodic law.
Nobelium honours Alfred Nobel.
Lawrencium honours Ernest Lawrence, inventor of the cyclotron.
Rutherfordium is named after Ernest Rutherford, who proposed the nuclear model of the atom.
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
  am: ["Щелочные металлы", "#ffc9c9"], ae: ["Щёлочноземельные металлы", "#ffd8a8"], tm: ["Элементы d-блока", "#fff3bf"], pm: ["Другие металлы", "#d3f9d8"],
  ml: ["Полуметаллы", "#c3fae8"], nm: ["Неметаллы", "#d0ebff"], hg: ["Галогены", "#e5dbff"], ng: ["Благородные газы", "#fcc2d7"], la: ["Лантаноиды", "#ffe3e3"], ac: ["Актиноиды", "#f3d9fa"],
};
SP.PT = SP.PT_RAW.split("\n").map(line => {
  const [z, s, n, lat, m, c, rd, f, a, sh] = line.split("|");
  return { z: +z, s, n, lat, m, c, rd: rd || n.toLowerCase(), f, a: +a, shells: sh.split(',').map(Number) };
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
// Основные состояния нейтральных атомов, по NIST ASD (1–103) и RSC. Для 104–118 использованы расчётные конфигурации.
SP.shells = z => SP.PT[z - 1].shells.slice();

SP.W.mendeleev = function (o) {
  const english = SP.i18n.language === "en";
  const label = (ru, en) => english ? en : ru;
  const box = SP.wbox(o.title ? SP.i18n.translate(o.title) : label("Периодическая система Д. И. Менделеева · нажми на элемент", "Periodic table · Select an element"));
  box.setAttribute("translate","no");
  const names = { am:"Alkali metals", ae:"Alkaline earth metals", tm:"d-block elements", pm:"Other metals", ml:"Metalloids", nm:"Non-metals", hg:"Halogens", ng:"Noble gases", la:"Lanthanoids", ac:"Actinoids" };
  const category = k => english ? names[k] : SP.PT_CAT[k][0];
  const grid = el("div", { class: "pt-grid" });
  const card = el("div", { class: "pt-card", "aria-live": "polite", "aria-atomic": "true" });
  const cells = {};
  let filter = null, selected = null;
  // номера групп и периодов
  for (let g = 1; g <= 18; g++) grid.append(el("div", { class: "pt-gn", style: { gridColumn: g + 1, gridRow: 1 }, text: g }));
  for (let p = 1; p <= 7; p++) grid.append(el("div", { class: "pt-pn", style: { gridColumn: 1, gridRow: p + 1 }, text: p }));
  grid.append(el("div", { class: "pt-ref la", style: { gridColumn: 4, gridRow: 7 }, text: "57–71" }), el("div", { class: "pt-ref ac", style: { gridColumn: 4, gridRow: 8 }, text: "89–103" }));
  grid.append(el("div", { class: "pt-fl", style: { gridColumn: "2 / 4", gridRow: 10 }, text: category("la") }), el("div", { class: "pt-fl", style: { gridColumn: "2 / 4", gridRow: 11 }, text: category("ac") }));
  const show = e => {
    if (selected) {
      cells[selected.z].classList.remove("active");
      cells[selected.z].setAttribute("aria-pressed","false");
    }
    selected = e;
    if (!e) return;
    cells[e.z].classList.add("active");
    cells[e.z].setAttribute("aria-pressed","true");
    const [p, g0] = SP.ptPos(e.z);
    const period = p >= 9 ? (p === 9 ? 6 : 7) : p, group = p >= 9 ? null : g0;
    const sh = SP.shells(e.z);
    const [, col] = SP.PT_CAT[e.c];
    const name = elementName(e);
    const mass = english ? e.m.replace(",", ".") : e.m;
    const bracket = mass.startsWith("[");
    const massLabel = bracket ? label("Массовое число A", "Mass number A") : label("Отн. атомная масса Aᵣ", "Relative atomic mass Aᵣ");
    const fact = english ? englishElementFacts[e.z - 1] : e.f;
    card.innerHTML = "";
    card.append(
      el("div", { class: "pt-big", style: { background: col } }, el("small", { text: e.z }), el("b", { text: e.s }), el("span", { text: name }), el("i", { text: mass })),
      el("div", { class: "pt-info" },
        el("h3", null, name + " ", name !== e.lat ? el("span", { class: "lat", text: "(" + e.lat + ")" }) : null),
        el("div", { class: "pt-say" },
          el("button", { class: "btn small", onclick: () => english ? SP.say(name, "en-US", 0.9, 0, "element") : SP.say(`${e.n}. В формулах: ${e.rd}.`, "ru-RU", 0.9) }, SP.icon("sound"), label("Послушать", "Listen")),
          el("span", { html: label(`Один из вариантов чтения <b>${e.s}</b> в формулах — <b>«${e.rd}»</b>`, `Chemical symbol: <b>${e.s}</b>`) })),
        el("div", { class: "pt-facts" },
          el("span", { html: `${english ? "Atomic number" : "Порядковый номер"}: <b>${e.z}</b>` }), el("span", { html: `${massLabel}: <b>${mass}</b>` }),
          el("span", { html: `${label("Период", "Period")}: <b>${period}</b>` }),
          group ? el("span", { html: `${label("Группа", "Group")}: <b>${group}</b>` }) : null,
          el("span", { text: category(e.c) }),
          el("span", { html: `${label("Изотоп", "Isotope")} <b>${e.s}-${e.a}</b> · ${label("протонов", "protons")}: <b class="c-red">${e.z}</b>, ${label("электронов", "electrons")}: <b class="c-blue">${e.z}</b>, ${label("нейтронов", "neutrons")}: <b>${e.a} − ${e.z} = ${e.a - e.z}</b>` }),
          el("span", { html: `${label("Электроны по слоям", "Electrons per shell")}${e.z > 103 ? label(" (прогноз)", " (predicted)") : ""}: <b>${sh.join(", ")}</b> · ${label("занято слоёв", "occupied shells")}: ${sh.length}` })),
        e.z === 46 ? el("p", { class:"pt-fact", text:label("Исключение! У палладия в основном состоянии пятый слой пуст, хотя элемент находится в пятом периоде.", "Palladium is an exception. Its fifth shell is empty in the ground state, even though it is in period 5.") }) : null,
        fact ? el("p", { class: "pt-fact", text: fact }) : null));
  };
  for (const e of SP.PT) {
    const [r, c] = SP.ptPos(e.z);
    const cell = el("button", { class: "pt-el", "aria-pressed":"false", style: { gridColumn: c + 1, gridRow: r + 1, background: SP.PT_CAT[e.c][1] }, title: elementName(e), onclick: () => { if (game.on) game.click(e); else show(e); } },
      el("small", { text: e.z }), el("b", { text: e.s }), el("span", { text: elementName(e) }));
    cell.dataset.c = e.c;
    cells[e.z] = cell;
    grid.append(cell);
  }
  const legend = el("div", { class: "pt-legend" }, Object.entries(SP.PT_CAT).map(([k, [, col]]) => el("button", { class: "pt-lg", "aria-pressed":"false", onclick: ev => {
    filter = filter === k ? null : k;
    $$(".pt-lg", legend).forEach(b => {
      const active = b === ev.currentTarget && !!filter;
      b.classList.toggle("on", active);
      b.setAttribute("aria-pressed", String(active));
    });
    $$(".pt-el", grid).forEach(x => x.classList.toggle("dim", !!filter && x.dataset.c !== filter));
  } }, el("i", { style: { background: col } }), category(k))));
  // игра «Найди элемент»
  const game = { on: false, score: 0, n: 0, target: null };
  const gbar = el("div", { class: "pt-game" });
  const pickT = () => {
    const pool = SP.PT.filter(e => e !== game.target && (e.z <= 56 || [79, 80, 82, 92, 101].includes(e.z)));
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
    if (!ok) {
      const answer = cells[game.target.z];
      answer.classList.add("hit");
      setTimeout(() => answer.classList.remove("hit"), 900);
    }
    SP.toast(english
      ? (ok ? `Correct! ${elementName(e)} (${e.s}).` : `That is ${elementName(e)}. ${elementName(game.target)} is ${game.target.s}.`)
      : (ok ? "Верно! " + e.n + " (" + e.s + ")" : "Это " + e.n + ". " + game.target.n + " — " + game.target.s));
    pickT();
  };
  const gq = el("div", { class: "pt-gq", "aria-live":"polite", text: label("Игра: найди элемент в таблице по названию.", "Find an element by name.") });
  let last = null;
  const gb = el("button", { class: "btn small", "aria-pressed":"false", text: label("Играть: найди элемент", "Play: Find the element"), onclick: () => {
    game.on = !game.on; gb.textContent = game.on ? label("Закончить игру", "End game") : label("Играть: найди элемент", "Play: Find the element"); gb.classList.toggle("primary", game.on);
    gb.setAttribute("aria-pressed",String(game.on));
    grid.classList.toggle("pt-playing", game.on);
    card.hidden = game.on;
    if (filter) legend.querySelector(".on").click();
    for (const e of SP.PT) {
      const b = cells[e.z];
      b.title = game.on ? e.s : elementName(e);
      b.classList.remove("hit", "miss");
      if (game.on) b.setAttribute("aria-label", e.z + " " + e.s);
      else b.removeAttribute("aria-label");
    }
    if (game.on) {
      last = selected;
      show(null);
      game.score = 0;
      game.n = 0;
      pickT();
      return;
    }
    show(last);
    gq.textContent = label(`Игра окончена: ${game.score} из ${game.n}. Нажми на любой элемент, чтобы узнать о нём.`, `Final score: ${game.score} of ${game.n}. Select an element to learn about it.`);
  } });
  gbar.append(gb, gq);
  const guide = el("div", { class:"whint pt-guide", text:label(
    "Цвета условны. Два ряда внизу продолжают 6-й и 7-й периоды. В карточке показан нейтральный атом и пример изотопа. Число нейтронов равно A − Z. В квадратных скобках указано массовое число изотопа по таблице ИЮПАК 2022 года. Для остальных элементов дана сокращённая стандартная относительная атомная масса (CIAAW). В задачах часто используют округлённые значения.",
    "Colours indicate broad categories. The two rows below belong to periods 6 and 7. Each card shows a neutral atom of one isotope. Its neutron count is A − Z. Square brackets give an isotope’s mass number from the 2022 IUPAC table. Other entries show abridged standard atomic weights (CIAAW). Exercises often use rounded values.") });
  box.append(el("div", { class: "pt-scroll" }, grid), legend);
  if (o.game !== false) box.append(gbar);
  box.append(card, guide);
  show(SP.PT[o.start ? o.start - 1 : 25]);
  return box;
};
