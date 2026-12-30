"use strict";
SP.higher.order = {
  2: [1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,19,17,18,20,21,22,23,24,25,26,27,28,29,30],
  4: [1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,18,17,19,20,21,22,23,24,25,26,27,28,29,30],
  7: [1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,19,18,20,21,22,23,24,25,26,27,28,29,30],
  11: [1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,19,18,20,21,22,23,24,25,26,27,28,29,30],
  12: [1,2,3,4,5,6,7,8,9,10,14,11,12,13,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30],
  20: [1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,22,21,23,24,25,26,27,28,29,30],
  27: [1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,21,20,22,23,24,25,26,27,28,29,30],
  29: [1,2,3,4,5,6,9,7,8,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30],
  32: [1,2,3,4,5,9,6,7,8,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30],
  43: [1,4,2,3,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30],
  50: [1,2,4,3,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30],
  51: [1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,23,20,21,22,24,25,26,27,28,29,30],
  54: [1,2,3,4,5,6,7,8,9,13,10,11,12,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30],
  70: [1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,30,25,26,27,28,29],
  71: [1,2,3,4,5,6,7,8,9,10,11,12,14,13,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30],
  74: [1,2,3,4,5,6,7,8,9,10,11,12,13,14,16,15,18,17,19,20,21,22,23,24,25,26,27,28,29,30],
  82: [1,2,3,4,5,8,9,6,7,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30],
  85: [1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,19,17,18,20,21,22,23,24,25,26,27,28,29,30],
  88: [1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,18,16,17,19,20,21,22,23,24,25,26,27,28,29,30],
  91: [1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,23,20,21,22,24,25,26,27,28,29,30],
  94: [1,2,3,4,5,6,7,8,9,10,11,14,12,13,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30],
  102: [1,2,3,4,5,6,7,8,9,10,11,12,13,14,19,15,17,16,18,20,21,22,23,24,25,26,27,28,29,30],
  103: [1,2,3,4,5,6,9,7,8,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30]
};
SP.higher.introQuiz(`
81.1|1|Норма рассчитана на применение к целой группе подходящих случаев.|A rule is intended for a class of cases within its scope.
81.2|0|Вещь, которую передают, сама является носителем обязанностей по договору.|The item delivered itself bears contractual duties.
81.3|1|Юридические последствия могут зависеть от события вне воли сторон.|Legal consequences can depend on events beyond the parties’ control.
81.4|0|Равенство сторон и властное подчинение описывают один способ регулирования.|Equality and authoritative subordination describe the same regulatory relationship.
82.1|0|Наличие собственных правил превращает любой клуб в государство.|Having rules makes any club a state.
82.2|1|Федерация предполагает разграничение власти с субъектами.|A federation divides authority with its constituent units.
82.3|0|Гипотеза нормы описывает само требуемое действие вместо условия.|A rule’s hypothesis specifies the required act instead of the condition.
82.4|1|Для понимания пункта может понадобиться определение из другой части документа.|Understanding a clause may require a definition elsewhere in the document.
83.1|0|Местный акт может иметь более высокую юридическую силу, чем Конституция РФ.|A local act can outrank the Russian Constitution.
83.2|1|Разделение властей предполагает самостоятельность ветвей власти.|Separation of powers involves independent branches.
83.3|0|Все вопросы относятся исключительно к ведению субъектов РФ.|Every matter falls exclusively under regional jurisdiction in Russia.
83.4|0|Право обратиться в суд гарантирует победу по делу.|The right to go to court guarantees winning.
84.1|1|Целью сделки может быть прекращение гражданских обязанностей.|A transaction can aim to end civil obligations.
84.2|0|Обычная поездка на собственном велосипеде сама по себе передаёт собственность другому.|Riding one’s own bicycle by itself transfers ownership to another person.
84.3|1|Обязанность может состоять в воздержании от действия.|An obligation may require refraining from an act.
84.4|0|Одного неподтверждённого предложения достаточно, чтобы доказать взаимное согласие.|One unconfirmed proposal establishes mutual consent.
85.1|0|Для признания деяния преступлением вина не имеет значения.|Culpability is irrelevant to whether an act is a crime.
85.2|1|При косвенном умысле возможно безразличное отношение к предвидимым последствиям.|Indirect intent can involve indifference to foreseen consequences.
85.3|1|При легкомыслии по статье 26 УК РФ лицо предвидит возможность общественно опасных последствий.|Under Article 26 of the Russian Criminal Code, a person acting with recklessness foresees possible harmful consequences.
85.4|0|Одного замысла уже достаточно для покушения.|An idea alone amounts to an attempt.
86.1|1|Правонарушение может выражаться в бездействии.|An offence may take the form of an omission.
86.2|0|Само начало производства окончательно устанавливает вину.|Starting proceedings alone establishes guilt conclusively.
86.3|1|По КоАП РФ доказательства, полученные с нарушением закона, использовать нельзя.|Under the Russian Code of Administrative Offences, evidence obtained in violation of the law must not be used.
86.4|0|Административный штраф представляет собой только устное замечание.|An administrative fine is merely an oral remark.
87.1|1|При анализе трудовых отношений учитывают, как организован процесс работы.|How work is organised matters in assessing employment.
87.2|0|Работник в трудовом договоре является стороной, предоставляющей работу работодателю.|Under an employment contract the worker provides a job to the employer.
87.3|1|С 9 до 17 с исключённым часовым перерывом учтут семь рабочих часов.|From 9 to 17 with an excluded one-hour break, seven hours count.
87.4|1|При ежегодном оплачиваемом отпуске сохраняется место работы.|The job is retained during annual paid leave.
88.1|0|Чем больше территория государства, тем выше его юридический статус по принципу суверенного равенства.|Under sovereign equality greater area gives a state higher legal status.
88.2|0|Постоянный обмен сувенирами из одной вежливости сам образует международный обычай.|Regular gift exchanges out of courtesy alone create international custom.
88.3|1|При посредничестве третья сторона помогает искать согласие.|In mediation a third party helps seek agreement.
88.4|0|Любой частный заявитель может быть стороной спорного дела в Международном суде ООН.|Any private individual may be a party to a contentious ICJ case.
89.1|1|Версия нуждается в проверке даже при наличии измерений.|A hypothesis still needs checking when measurements exist.
89.2|0|Пробел в записи передачи всегда доказывает подмену.|A gap in transfer records always proves substitution.
89.3|0|Совпадение общего серийного признака само по себе однозначно устанавливает источник.|A shared mass-produced feature alone identifies a unique source.
89.4|1|Если часы отстают на три минуты, к показанию прибавляют три минуты.|If a clock runs three minutes slow, add three minutes to the reading.
90.1|1|Правая сторона модели определяется с позиции самой модели.|The model’s right side is defined from its own perspective.
90.2|0|Фронтальная плоскость делит тело на верхнюю и нижнюю части.|The frontal plane separates upper and lower portions.
90.3|1|Локоть дистальнее плечевого сустава.|The elbow is distal to the shoulder.
90.4|0|Предсердия направляют кровь прямо в крупные артерии.|Atria send blood directly into large arteries.
91.1|1|Рецептор обнаруживает изменение регулируемой величины.|A receptor detects a change in the regulated variable.
91.2|0|Парциальное давление отдельного газа всегда равно полному давлению смеси разных газов.|The partial pressure of one gas always equals total pressure in a mixture of different gases.
91.3|0|У взрослого человека с нормальным последовательным соединением кругов кровообращения для расчёта минутного объёма сердца нужно сложить выбросы обоих желудочков.|In an adult with the normal systemic and pulmonary circuits in series, cardiac output is calculated by adding the outputs of the two ventricles.
91.4|1|Один медиатор может вызывать разные ответы в клетках с разными рецепторами.|One transmitter may elicit different responses in cells with different receptors.
92.1|1|Форма видимого профиля трубки зависит от направления среза.|The profile of a tube depends on section orientation.
92.2|0|Полярность эпителия означает полную одинаковость его апикальной и базальной сторон.|Epithelial polarity means the apical and basal sides are identical.
92.3|1|Матрикс расположен вне клеток.|The extracellular matrix lies outside cells.
92.4|0|Вставочные диски соединяют только клетки гладкой мышечной ткани.|Intercalated discs connect only smooth muscle cells.
93.1|1|Действие вещества на организм изучает фармакодинамика.|Pharmacodynamics studies what a substance does to the body.
93.2|0|В модели любое связывание с рецептором обязательно его активирует.|Every binding event in the model necessarily activates the receptor.
93.3|1|Без нового поступления через два периода в модели останется четверть исходного количества.|Without further input the model leaves one quarter after two half-lives.
93.4|0|Чтобы получить клиренс, скорость выведения умножают на концентрацию.|Clearance is the elimination rate multiplied by concentration.
94.1|1|Барьер может ограничить проникновение частиц.|A barrier can limit particle entry.
94.2|0|Специфический адаптивный ответ в модели обходится без лимфоцитов.|The model’s specific adaptive response involves no lymphocytes.
94.3|0|Связывание антитела всегда означает полное обезвреживание мишени.|Antibody binding always means complete neutralisation.
94.4|1|При повторной встрече с тем же антигеном ответ может развиваться быстрее.|A repeat encounter with the same antigen may trigger a faster response.
95.1|1|Макроскопический осмотр позволяет описать видимые без микроскопа изменения.|Gross examination can describe changes visible without a microscope.
95.2|0|Увеличение только размера клеток при постоянном их числе называют гиперплазией.|An increase in cell size alone at fixed cell count is called hyperplasia.
95.3|0|Любое повреждение клетки сразу необратимо.|Every cellular injury is immediately irreversible.
95.4|1|При регенерации могут восстанавливаться утраченные клетки.|Regeneration can restore lost cells.
96.1|0|Вся ДНК типичной клетки человека находится только в ядре.|All DNA of a typical human cell is confined to the nucleus.
96.2|1|При транскрипции матрицей служит ДНК.|Transcription uses DNA as template here.
96.3|1|Если в каждой из четырёх хромосом по две хроматиды, всего их восемь.|Four duplicated chromosomes contain eight chromatids.
96.4|0|Сходный геном всегда означает одинаковую специализацию клеток.|Similar genomes always mean identical cell specialisation.
100.1|1|После двух слоёв половинного ослабления в модели остаётся четверть интенсивности.|Two half-value layers leave a quarter of the intensity in this model.
100.2|0|В единственной плоской проекции структуры никогда не перекрываются.|Structures never overlap in a single projection.
100.3|1|Чтобы вычислить глубину в модели эха, учитывают путь туда и обратно.|Echo depth calculations account for a round trip.
100.4|0|Если ширину поля сохранить, а число столбцов удвоить, шаг пикселя удвоится.|Doubling column count at fixed field width doubles pixel pitch.
1.1|1|Функция √(x + 2) определена при x = −2.|The function √(x + 2) is defined at x = −2.
1.2|0|Для вычисления g(f(x)) сначала применяют g к x.|To evaluate g(f(x)), first apply g to x.
1.3|1|Чтобы увеличить объём с 1 до 32 путём удвоений, нужно пять шагов.|Growing from 1 to 32 by repeated doubling takes five doublings.
1.4|0|Бесконечная сумма 1 + 1/2 + 1/4 + … с отношением 1/2 равна 3.|The infinite sum 1 + 1/2 + 1/4 + … with ratio 1/2 is 3.
2.1|0|Если функция не определена в точке, то конечного предела в этой точке быть не может.|A function undefined at a point cannot have a finite limit there.
2.2|1|Для координаты s(t) = 4t + 1 в СИ мгновенная скорость равна 4 м/с при любом t.|For position s(t) = 4t + 1 in SI, instantaneous velocity is 4 m/s at every t.
2.3|1|При смене знака производной с плюса на минус в точке гладкой функции возникает локальный максимум.|A smooth function has a local maximum where its derivative changes from positive to negative.
2.4|0|При постоянном расходе 3 л/мин за 4 минуты поступает 7 л.|A constant flow of 3 L/min delivers 7 L in 4 minutes.
3.1|0|В линейной комбинации векторов запрещены отрицательные коэффициенты.|Linear combinations of vectors cannot use negative coefficients.
3.2|1|Матрица 2 × 2 с двумя одинаковыми строками имеет нулевой определитель.|A 2 × 2 matrix with identical rows has determinant zero.
3.3|0|Сложение уравнений x + y = 8 и x + y = 8 исключает переменную y.|Adding the equations x + y = 8 and x + y = 8 eliminates y.
3.4|1|Если для ненулевого v выполнено Av = −2v, то v является собственным вектором A.|If nonzero v satisfies Av = −2v, then v is an eigenvector of A.
4.1|1|Точки (2, 1) и (2, −5) находятся на расстоянии 6 друг от друга.|The points (2, 1) and (2, −5) are 6 units apart.
4.2|0|Прямая через (1, 0) и (1, 4) имеет нулевой угловой коэффициент.|The line through (1, 0) and (1, 4) has slope zero.
4.3|1|Окружность x² + y² = 25 имеет радиус 5.|The circle x² + y² = 25 has radius 5.
4.4|0|Векторы (1, 2) и (2, 1) перпендикулярны.|The vectors (1, 2) and (2, 1) are perpendicular.
5.1|0|В пересечение множеств {1, 2} и {2, 4} входит 4.|The intersection of {1, 2} and {2, 4} contains 4.
5.2|1|Списки из 5 и 7 разных имён с двумя общими дают 10 уникальных имён.|Lists of 5 and 7 distinct names sharing two names give 10 unique names.
5.3|1|При выборе неупорядоченной пары перестановка двух участников не создаёт новую пару.|Swapping two members does not create a new unordered pair.
5.4|0|Если первые два числа 1 и 2, а далее берут сумму двух предыдущих, то третье число равно 4.|If the first two numbers are 1 and 2 and later terms sum the previous two, the third is 4.
6.1|1|При восьми равновероятных исходах событие из двух исходов имеет вероятность 1/4.|Among eight equally likely outcomes an event containing two has probability 1/4.
6.2|0|Если вероятность события 0,25, то вероятность дополнения тоже 0,25.|An event of probability 0.25 has a complement of probability 0.25.
6.3|0|Вероятности двух независимых событий складывают, чтобы получить вероятность обоих одновременно.|Adding the probabilities of two independent events gives the probability of both occurring.
6.4|1|При условии «выбран студент первого курса» долю отличников считают среди первокурсников.|Given that the student is in the first year, the share of top achievers is taken among first-year students.
7.1|1|При добавлении к выборке ещё одного наблюдения, равного её среднему, среднее сохраняется.|Adding an observation equal to the sample mean leaves the mean unchanged.
7.2|0|Замена 100 на 1000 в ряду 1, 2, 100 изменит медиану.|Replacing 100 by 1,000 in 1, 2, 100 changes the median.
7.3|0|У совокупности из трёх одинаковых чисел положительная дисперсия.|A population of three identical numbers has positive variance.
7.4|1|Опрос только посетителей библиотеки может исказить оценку читательских привычек всех студентов.|Surveying only library visitors can bias estimates of all students’ reading habits.
8.1|1|Уравнение y″ + (y′)⁴ = 0 имеет второй порядок.|The equation y″ + (y′)⁴ = 0 is second order.
8.2|0|Из семейства y = 2x + C условие y(1) = 5 выбирает C = 5.|In the family y = 2x + C the condition y(1) = 5 selects C = 5.
8.3|1|При y′ = 0,5y удвоение y удваивает скорость изменения.|For y′ = 0.5y doubling y doubles its rate of change.
8.4|0|Уравнение y″ + 9y = 0 описывает гармонические колебания с угловой частотой 9.|The equation y″ + 9y = 0 describes harmonic oscillations of angular frequency 9.
9.1|0|В конечном неориентированном графе сумма степеней может равняться 11.|A finite undirected graph can have a degree sum of 11.
9.2|1|В невзвешенном графе все соседи старта, кроме него самого, находятся на расстоянии одного ребра.|All neighbours other than the start itself are one edge away in an unweighted graph.
9.3|1|Связный неориентированный граф без циклов с 7 вершинами имеет 6 рёбер.|A connected acyclic undirected graph on 7 vertices has 6 edges.
9.4|0|Эйлеров путь обязан проходить каждую вершину ровно один раз.|An Euler trail must visit every vertex exactly once.
10.1|1|При делении пополам отрезка от 2 до 10 середина равна 6.|Bisecting the interval from 2 to 10 gives a midpoint of 6.
10.2|0|Обычный шаг Ньютона делит значение функции на нулевую производную без ограничений.|The ordinary Newton step freely permits division by a zero derivative.
10.3|1|Для центральной разности в точке 4 с шагом 1 используют значения в 3 и 5.|A central difference at 4 with step 1 uses values at 3 and 5.
10.4|0|Для одной трапеции ширины 2 с высотами 4 и 6 оценка интеграла равна 20.|One trapezoid of width 2 with heights 4 and 6 estimates the integral as 20.
11.1|0|Для истинности конъюнкции достаточно одного истинного операнда из двух.|One true operand out of two suffices for a conjunction to be true.
11.2|1|В классической логике импликация с ложным основанием истинна.|In classical logic an implication with a false antecedent is true.
11.3|0|Отрицание «идёт дождь или снег» равносильно фразе «нет дождя или нет снега».|The negation of “it rains or snows” is equivalent to “it does not rain or it does not snow”.
11.4|1|Фразу «все страницы пронумерованы» опровергает одна страница без номера.|One unnumbered page refutes “all pages are numbered”.
12.1|1|Модуль числа −8i равен 8.|The modulus of −8i is 8.
12.2|0|Число, сопряжённое к 4 − i, равно −4 + i.|The conjugate of 4 − i is −4 + i.
12.3|1|Умножение на i переводит точку i в точку −1.|Multiplication by i sends i to −1.
12.4|0|Для существования комплексной производной достаточно проверить предел только вдоль действительной оси.|Checking the limit along the real axis alone establishes complex differentiability.
13.1|1|При неизменном пути дополнительная остановка уменьшает среднюю скорость за всю поездку.|For a fixed trip distance, an added stop lowers the average speed over the entire trip.
13.2|0|При той же ненулевой равнодействующей удвоение массы удваивает ускорение.|For the same nonzero net force doubling mass doubles acceleration.
13.3|0|Постоянная сила, перпендикулярная перемещению, совершает положительную работу.|A constant force perpendicular to the displacement does positive work.
13.4|1|Волна длиной 2 м при частоте 5 Гц имеет фазовую скорость 10 м/с.|A wave of wavelength 2 m and frequency 5 Hz has phase speed 10 m/s.
14.1|0|Если линия действия силы пересекает ось вращения, момент силы относительно оси максимален и ненулевой.|When the force line intersects the rotation axis, its torque about that axis is maximal and nonzero.
14.2|1|На невесомом рычаге силы 10 Н и 20 Н с плечами 2 м и 1 м дают равные по модулю моменты.|On a weightless lever forces of 10 N and 20 N with arms of 2 m and 1 m have equal torque magnitudes.
14.3|1|Центр масс двух равных точечных грузов лежит посередине между ними.|The centre of mass of two equal point masses lies halfway between them.
14.4|0|Точечная масса на оси вращения даёт ненулевой вклад в момент инерции относительно этой оси.|A point mass on the rotation axis contributes a nonzero moment of inertia about that axis.
15.1|1|При частоте 2ν энергия фотона равна 2hν.|At frequency 2ν a photon has energy 2hν.
15.2|0|В однофотонной модели фотона с энергией 2 эВ достаточно для выхода электрона при работе выхода 3 эВ.|In the one-photon model a 2 eV photon can eject an electron against a work function of 3 eV.
15.3|0|При равных ненулевых модулях импульса частицы разной массы имеют разные длины волн де Бройля.|At equal nonzero momentum magnitudes particles of different masses have different de Broglie wavelengths.
15.4|1|Амплитуды исхода 0,3 и −0,3 дают одинаковую вероятность при измерении в соответствующем базисе.|Outcome amplitudes of 0.3 and −0.3 give equal probabilities when measured in the corresponding basis.
16.1|0|Температура 0 °C соответствует 0 К.|A temperature of 0 °C equals 0 K.
16.2|1|Если закрытый газ получил 100 Дж теплоты и не совершал работы при отсутствии других обменов, его внутренняя энергия выросла на 100 Дж.|A closed gas gaining 100 J of heat with no work or other exchanges gains 100 J of internal energy.
16.3|1|У фиксированного количества идеального газа при постоянной температуре произведение pV постоянно.|For a fixed amount of ideal gas at constant temperature the product pV is constant.
16.4|0|Если тепловая машина за цикл получает от нагревателя 500 Дж и даёт 100 Дж работы, её КПД равен 80 %.|An engine receiving 500 J from the hot reservoir and delivering 100 J of work per cycle has 80% efficiency.
17.1|1|На положительный пробный заряд электрическая сила действует по направлению поля.|The electric force on a positive test charge points along the field.
17.2|0|При переносе 6 Кл за 3 с средний ток равен 18 А.|Transferring 6 C in 3 s gives a mean current of 18 A.
17.3|1|При неизменной ёмкости удвоение напряжения удваивает модуль заряда обкладки конденсатора.|At fixed capacitance doubling the voltage doubles the magnitude of the plate charge.
17.4|0|Постоянный магнитный поток через один виток сам по себе даёт ненулевую ЭДС индукции.|Constant magnetic flux through a single turn by itself gives nonzero induced emf.
18.1|0|Если угол падения от нормали равен 20°, то угол отражения от нормали равен 70°.|An incidence angle of 20° from the normal gives a reflection angle of 70° from the normal.
18.2|1|В среде с показателем преломления 1,5 фазовая скорость света равна двум третям c.|In a medium of refractive index 1.5 the phase speed of light is two thirds of c.
18.3|0|При фокусном расстоянии +2 м оптическая сила линзы равна +2 дптр.|A focal length of +2 m gives a lens power of +2 D.
18.4|1|Две одинаково поляризованные волны равной амплитуды в фазе дают удвоенную амплитуду при сложении.|Two equally polarised in-phase waves of equal amplitude combine to give twice the amplitude.
19.1|1|У ядра с 6 протонами и 8 нейтронами массовое число равно 14.|A nucleus with 6 protons and 8 neutrons has mass number 14.
19.2|0|Разные изотопы одного элемента отличаются числом протонов.|Different isotopes of one element differ in proton count.
19.3|1|После двух периодов полураспада в среднем остаётся четверть исходных ядер без пополнения.|After two half-lives an average of one quarter of the original nuclei remain without replenishment.
19.4|0|Один беккерель соответствует одному распаду в минуту в среднем.|One becquerel corresponds to one decay per minute on average.
20.1|0|При удвоении годичного параллакса вычисленное по нему расстояние до звезды удваивается.|Doubling annual parallax doubles the stellar distance inferred from it.
20.2|1|Одинаковый видимый блеск может наблюдаться у звёзд разной светимости на разных расстояниях.|Stars of different luminosities at different distances can have the same apparent brightness.
20.3|1|У чёрного тела произведение абсолютной температуры на длину волны максимума спектра, заданного на единицу длины волны, постоянно.|For a blackbody, the peak wavelength multiplied by the absolute temperature is constant when the spectrum is expressed per unit wavelength.
20.4|0|Если лабораторная линия 500 нм наблюдается при 490 нм, смещение z положительно.|If a laboratory line at 500 nm appears at 490 nm, its shift z is positive.
21.1|0|Ациклический алкан с четырьмя атомами углерода имеет формулу C₄H₈.|An acyclic alkane with four carbons has the formula C₄H₈.
21.2|1|Один только поворот рисунка молекулы сохраняет порядок соединения атомов.|Simply rotating a molecular drawing preserves atom connectivity.
21.3|0|Каждая группа OH, включая OH в составе COOH, является спиртовой.|Every OH group, including the OH in COOH, is alcoholic.
21.4|1|Свободное вращение вокруг двойной связи C=C ограничено.|Free rotation about a C=C double bond is restricted.
22.1|1|Нейтральный атом, получив один дополнительный электрон, приобретает заряд −e.|A neutral atom gaining one electron acquires a charge of −e.
22.2|0|Один ион Na⁺ и один ион O²⁻ образуют электрически нейтральную формульную единицу.|One Na⁺ and one O²⁻ ion form an electrically neutral formula unit.
22.3|1|Сумма степеней окисления всех атомов в ионе SO₄²⁻ равна −2.|The sum of oxidation states of all atoms in SO₄²⁻ is −2.
22.4|0|В сопряжённой кислотно-основной паре частицы различаются на два протона.|Members of a conjugate acid–base pair differ by two protons.
23.1|1|Замыкание концов линейной пептидной цепи одной пептидной связью увеличивает число таких связей на одну.|Joining the ends of a linear peptide chain with one peptide bond increases the peptide bond count by one.
23.2|0|Фермент ускоряет реакцию за счёт повышения энергетического барьера.|An enzyme speeds a reaction by raising its energy barrier.
23.3|0|Мышечные клетки животных запасают глюкозу главным образом в виде целлюлозы.|Animal muscle cells store glucose mainly as cellulose.
23.4|1|В фосфолипидном бислое гидрофобные хвосты обращены к его середине.|In a phospholipid bilayer hydrophobic tails face the interior.
24.1|0|В записи Aa буквы обозначают два разных гена.|In the notation Aa the letters represent two different genes.
24.2|1|Из доминантности аллеля не следует, что он чаще встречается в популяции.|Allele dominance does not imply a higher population frequency.
24.3|1|В простой менделевской модели гетерозигота Aa передаёт аллель A с вероятностью 1/2.|In a simple Mendelian model an Aa heterozygote transmits A with probability 1/2.
24.4|0|При подсчёте частоты A одна особь Aa даёт две копии A.|When counting A frequency one Aa individual contributes two A copies.
25.1|1|В бактериальной клетке основная ДНК расположена в области нуклеоида.|Most bacterial cell DNA lies in the nucleoid region.
25.2|0|Малый размер клетки сам по себе доказывает, что дрожжи относятся к бактериям.|Small cell size alone proves that yeasts are bacteria.
25.3|0|Каждая вирусная частица обязательно имеет наружную липидную оболочку.|Every virion must have an outer lipid envelope.
25.4|1|Микроскопические водоросли могут служить пищей мелким водным рачкам.|Microscopic algae can feed small aquatic crustaceans.
26.1|0|При той же численности удвоение площади удваивает среднюю плотность популяции.|At fixed count doubling area doubles mean population density.
26.2|1|Всеядный вид может находиться на разных уровнях в разных пищевых цепях.|An omnivore may occupy different levels in different food chains.
26.3|0|Совместное обитание двух видов само по себе доказывает мутуализм.|Two species living together is enough to prove mutualism.
26.4|1|Смена сообществ на заброшенном поле с сохранившейся почвой обычно относится ко вторичной сукцессии.|Community change on an abandoned field with retained soil is usually secondary succession.
27.1|1|В граните могут одновременно присутствовать зёрна кварца и полевого шпата.|Granite may contain both quartz and feldspar grains.
27.2|0|Порядок залегания осадочных слоёв сам по себе позволяет вычислить их возраст в годах.|Bed order alone gives the ages of sedimentary layers in years.
27.3|1|Если две плиты удаляются от оси хребта в противоположные стороны по 3 см в год, полное расхождение составляет 6 см в год.|If two plates move away from a ridge axis in opposite directions at 3 cm per year each, full spreading is 6 cm per year.
27.4|0|Выветривание обязательно включает перенос обломков на новое место.|Weathering necessarily includes transporting fragments elsewhere.
101.1|0|Один моль молекул воды содержит вдвое больше молекул, чем один моль молекул кислорода.|A mole of water molecules contains twice as many molecules as a mole of oxygen molecules.
101.2|1|При молярной массе 20 г/моль масса 60 г соответствует трём молям.|At 20 g/mol a mass of 60 g represents three moles.
101.3|1|Для молярной концентрации используют полный объём раствора.|Molar concentration uses the total solution volume.
101.4|0|Чтобы уравнять число атомов, допустимо менять индексы внутри формул исходных веществ.|One may balance atom counts by changing subscripts within reactant formulas.
102.1|0|У растительной клетки стенка полностью заменяет мембрану.|The plant cell wall fully replaces the plasma membrane.
102.2|1|В одной клетке могут одновременно идти процессы синтеза и распада.|Synthesis and breakdown may occur simultaneously in one cell.
102.3|1|Преимущество наследуемого признака может зависеть от условий среды.|The advantage of a heritable trait may depend on environmental conditions.
102.4|0|Описание экосистемы ограничивается перечнем живых организмов.|Describing an ecosystem requires only a list of living organisms.
55.1|0|При выборе одного из трёх взаимоисключающих занятий альтернативная стоимость равна сумме ценностей двух остальных.|Choosing one of three mutually exclusive activities costs the sum of the values of both alternatives forgone.
55.2|1|Расход, одинаковый при обоих вариантах выпуска, не меняет разницу их затрат.|An expense identical under two output options does not change their cost difference.
55.3|0|На эффективной границе при тех же ресурсах и технологии можно увеличить выпуск обоих благ одновременно.|At the efficient frontier both outputs can grow together with unchanged resources and technology.
55.4|1|Самый быстрый работник не обязательно имеет наименьшую альтернативную стоимость каждого продукта.|The fastest worker need not have the lowest opportunity cost for every product.
56.1|1|При неизменных прочих условиях изменение цены самого товара ведёт к движению вдоль кривой спроса.|All else equal, changing a good’s own price moves along its demand curve.
56.2|0|Если покупатели хотят и могут купить 90 билетов, а продавцы предлагают 60 по текущей цене, образуется избыток.|If buyers demand 90 tickets and sellers offer 60 at the current price, there is a surplus.
56.3|1|Если цена выросла на 3%, а объём спроса при прочих равных снизился на 6%, модуль отношения этих процентов равен двум.|If price rises 3% and quantity demanded falls 6% all else equal, the absolute ratio of quantity change to price change is two.
56.4|0|Если готовность платить за покупку равна её цене, выигрыш покупателя строго положителен.|When willingness to pay equals the price paid, consumer surplus is strictly positive.
57.1|0|При оценке ВВП можно полностью сложить продажи зерна, муки из него и готового хлеба без двойного счёта.|Adding full sales of grain, the flour made from it and the finished bread measures GDP without double counting.
57.2|1|Если количества не изменились, выпуск в одних и тех же базовых ценах останется прежним.|If quantities are unchanged, output valued at the same base prices stays constant.
57.3|1|Для простой фиксированной корзины рост стоимости с 200 до 230 означает подорожание на 15%.|For a fixed basket a cost increase from 200 to 230 means a 15% price rise.
57.4|0|В учебной модели человека без работы относят к безработным даже при отсутствии поиска и готовности приступить.|In this model someone without a job counts as unemployed even if neither seeking nor available for work.
58.1|1|При активах 800 и обязательствах 300 собственный капитал равен 500.|With assets of 800 and liabilities of 300, equity is 500.
58.2|0|Двойная запись допускает проводку с общей суммой по дебету 90 и по кредиту 70.|Double-entry bookkeeping permits a journal entry with total debits of 90 and credits of 70.
58.3|1|При отсрочке платежа за уже выполненную услугу у исполнителя может возникнуть требование к клиенту.|Delayed payment for a completed service can give the provider a receivable from the customer.
58.4|0|Линейная амортизация по модели распределяет всю цену покупки даже при положительной ликвидационной стоимости.|Under this model straight-line depreciation allocates the whole purchase price even when residual value is positive.
59.1|1|При простых процентах без дополнительных операций база начисления не меняется от периода к периоду.|With simple interest and no other transactions, the interest base stays constant across periods.
59.2|0|Ежегодная капитализация при положительной ставке оставляет базу следующего года равной первоначальной сумме.|Annual compounding at a positive rate leaves next year’s interest base equal to the original principal.
59.3|1|При положительной ставке дисконтирования текущая стоимость положительного платежа через год меньше его будущей суммы.|At a positive discount rate, the present value of a positive one-year payment is below its future amount.
59.4|0|Если из платежа 90 на проценты ушло 15, основной долг уменьшился на 90.|If 15 of a payment of 90 covers interest, principal falls by 90.
60.1|1|Исходное значение показателя помогает оценить масштаб изменения, предусмотренного целью.|An indicator’s starting value helps assess the scale of a planned change.
60.2|0|Делегирование задачи полностью снимает с руководителя ответственность за организацию работы.|Delegation fully removes a manager’s responsibility for organizing work.
60.3|1|Задачи, требующие много поддержки, могут влиять на выбор подходящего числа прямых подчинённых.|Tasks requiring substantial support can affect the appropriate number of direct reports.
60.4|0|Фраза «всё плохо» сама по себе указывает конкретный проверяемый шаг исправления.|“Everything is bad” by itself specifies a verifiable step for improvement.
61.1|1|Различия в потребностях покупателей могут служить основанием сегментации.|Differences in buyer needs can support segmentation.
61.2|0|Для позиционирования не нужно учитывать, с какими альтернативами аудитория сравнивает продукт.|Positioning need not consider the alternatives against which audiences compare a product.
61.3|1|Один запуск продукта может одновременно менять цену и продвижение.|One product launch can change both pricing and promotion.
61.4|0|Сравнивать конверсии разных каналов можно без оговорок, даже если целевые действия у них разные.|Channel conversion rates can be compared without qualification even when the target actions differ.
62.1|1|Заранее определённый порог успеха помогает проверить гипотезу спроса.|A predetermined success threshold helps test a demand hypothesis.
62.2|0|Минимальный жизнеспособный продукт обязан включать все второстепенные функции до первого испытания.|A minimum viable product must include all secondary features before the first test.
62.3|0|При цене 60 и переменных затратах 60 на единицу каждая продажа покрывает ещё 60 постоянных расходов.|At a price of 60 and variable cost of 60 per unit, each sale covers an additional 60 of fixed costs.
62.4|1|При неизменном положительном вкладе единицы удвоение постоянных затрат удваивает расчётный объём безубыточности до округления.|At constant positive unit contribution, doubling fixed costs doubles break-even volume before rounding.
63.1|1|Время обязательной приёмки до готовности товара входит в срок пополнения.|Required receiving time before goods are available is part of replenishment lead time.
63.2|0|Точка заказа сама по себе задаёт размер каждой закупаемой партии.|The reorder point alone sets the size of every replenishment lot.
63.3|0|Для расчёта оборачиваемости по себестоимости средний запас следует оценивать по розничным ценам.|For turnover based on cost of goods sold, average inventory should be valued at retail prices.
63.4|1|Ускорение участка перед узким местом может увеличить очередь без роста выпуска всей линии.|Speeding up a station before a bottleneck can increase queues without raising line output.
64.1|1|В модели ŷ = 8 + 3x увеличение x на две единицы повышает прогноз на шесть.|In ŷ = 8 + 3x increasing x by two raises the prediction by six.
64.2|0|Точка выше линии регрессии имеет отрицательный остаток при расчёте «наблюдение минус прогноз».|A point above the regression line has a negative residual using observed minus fitted.
64.3|0|При сложении квадратов остатки 4 и −4 взаимно уничтожаются.|Residuals of 4 and −4 cancel when summing their squares.
64.4|1|Если общий фактор влияет на обе изучаемые величины, его пропуск может исказить оценку эффекта.|If a common factor influences both variables, omitting it may distort the estimated effect.
65.1|1|Явное исключение доставки помогает заметить, что запрос курьерского модуля расширяет проект каталога.|Explicitly excluding delivery helps reveal that a courier module expands a catalog project.
65.2|0|При декомпозиции одну и ту же работу нужно полностью учесть в двух дочерних пакетах.|Decomposition requires counting the same work in full in two child packages.
65.3|0|Две параллельные работы длительностью 3 и 8 дней при общем старте и свободных ресурсах обязательно займут вместе 11 дней.|Parallel tasks lasting 3 and 8 days with a shared start and ample resources must take 11 days together.
65.4|1|Ожидаемая потеря 100 совместима с фактическим ущербом 500 в отдельном случае.|An expected loss of 100 is compatible with actual damage of 500 in a single case.
66.1|0|Если из дохода 800 разрешено вычесть 300, налоговая база в этой модели всё равно равна 800.|If 300 may be deducted from income of 800, the tax base in this model is still 800.
66.2|1|В ступенчатой модели более высокая ставка применяется только к части базы в соответствующем диапазоне.|Under a bracket model a higher rate applies only to the base within its band.
66.3|0|При прогрессивной шкале средняя ставка всегда равна ставке на последнюю часть дохода.|Under progressive rates the average rate always equals the rate on the last portion of income.
66.4|1|Для уменьшения начисленного НДС в учебной модели используют только входной налог, разрешённый к вычету.|Only eligible input VAT reduces output VAT in the model.
67.1|0|Замена материала шахматной фигуры обязательно меняет её роль в игре.|Changing the material of a chess piece necessarily changes its role in play.
67.2|1|Правильная догадка может совпасть с фактом даже без надёжного основания.|A lucky guess may match a fact without reliable grounds.
67.3|1|Единственное наблюдение не гарантирует универсальности вывода обо всех случаях.|One observation cannot guarantee a universal conclusion about all cases.
67.4|0|В задаче о корабле Тесея критерий непрерывности истории и критерий исходного материала обязательно указывают на один корабль.|In the ship of Theseus puzzle historical continuity and original material necessarily select the same ship.
68.1|1|В тексте заключение может стоять раньше обосновывающих его посылок.|A conclusion can appear before its supporting premises in a text.
68.2|1|Проверка формы дедуктивного вывода сама по себе не подтверждает фактическую истинность посылок.|Checking deductive validity alone does not establish that the premises are factually true.
68.3|0|Из «если идёт дождь, дорожка мокрая» и мокрой дорожки обязательно следует дождь.|“If it rains, the path is wet” and a wet path together guarantee rain.
68.4|0|Число 15 служит контрпримером к тезису «все кратные пяти нечётны».|The number 15 is a counterexample to “all multiples of five are odd.”
69.1|1|Знакомая структура ряда может облегчить его удержание в рабочей памяти.|A familiar pattern may help keep a sequence in working memory.
69.2|0|Если усвоенный звук вызывает слюноотделение, именно слюноотделение является условным стимулом.|When a learned sound elicits salivation, salivation itself is the conditioned stimulus.
69.3|0|Намерения поощрить поступок достаточно, чтобы доказать действие подкрепления.|An intention to reward behavior suffices to establish reinforcement.
69.4|1|Поиск только подтверждающих примеров может скрыть данные против исходного мнения.|Looking only for confirming cases may hide evidence against an initial belief.
70.1|0|Один человек в принципе не может одновременно занимать несколько социальных позиций.|One person cannot possibly hold several social positions at once.
70.2|1|Освоение норм нового коллектива во взрослом возрасте может быть частью социализации.|Learning a new workplace’s norms in adulthood can be part of socialization.
70.3|1|Увеличение опроса на одной парковке может сохранить перекос отбора.|Enlarging a survey at one parking lot can leave selection bias in place.
70.4|0|Одна лишь посещаемость собраний полностью отражает и помощь жителям вне собраний.|Meeting attendance alone fully captures help given outside meetings.
71.1|1|Исполнение закона и разрешение спора о его применении можно поручить разным органам.|Implementing a law and resolving a dispute about its use can be assigned to different bodies.
71.2|0|Наличие нескольких областей само по себе доказывает федеративное устройство.|The mere presence of multiple regions proves federalism.
71.3|1|Из 50 мест доле в 20% в простой пропорциональной модели без порога соответствует 10 мест.|In a simple threshold-free proportional model 20% of 50 seats gives 10 seats.
71.4|0|В модели с явкой по регистрации долю голосов кандидата обязательно считают от всех зарегистрированных избирателей.|If turnout uses registered voters, this model must also calculate candidate vote share using all registered voters.
72.1|0|Обычай подавать чай гостю первым является таким же материальным предметом, как чашка.|Serving the guest tea first is a physical object in the same sense as a cup.
72.2|1|Одна форма звезды может иметь разные значения на карте и костюме.|The same star shape may have different meanings on a map and a costume.
72.3|0|Понимание местного смысла обычая обязательно требует его одобрить.|Understanding a custom’s local meaning requires endorsing it.
72.4|1|Заимствованный ритм можно исполнять на местных инструментах, сохраняя его рисунок.|A borrowed rhythm can keep its pattern when played on local instruments.
73.1|1|Сохранение прежних обрядов после 988 года совместимо с постепенной христианизацией Руси.|Older rites persisting after 988 are compatible with gradual Christianization of Rus’.
73.2|0|По Судебнику 1497 года пожилое обозначало продолжительность осеннего срока перехода.|Under the law code of 1497 pozhiloe meant the length of the autumn period for moving.
73.3|0|Ништадтский мир 1721 года завершил войну России с Францией.|The Treaty of Nystad in 1721 ended a war between Russia and France.
73.4|1|Реформа 1861 года различала личное освобождение и приобретение земельного надела.|The 1861 reform distinguished personal emancipation from acquiring a land allotment.
74.1|1|Земледелие могло некоторое время сосуществовать с собирательством.|Farming could coexist with gathering for a time.
74.2|0|Греческий полис состоял только из городских зданий, без гражданской общины и окрестностей.|A Greek polis consisted solely of city buildings, with no civic community or surrounding territory.
74.3|1|Шёлковые пути включали и морские маршруты.|The Silk Roads included maritime routes.
74.4|0|Механизация оставляла ритм фабричного труда полностью независимым от скорости машин.|Mechanization kept the pace of factory work entirely independent of machine speed.
75.1|0|Для проверки умения сравнивать два источника достаточно пересказа одного текста.|Retelling one text suffices to assess comparison of two sources.
75.2|1|Один и тот же тест может выполнять разные функции в зависимости от использования ответов.|One test can serve different purposes depending on how the responses are used.
75.3|1|Разобранный пример полезно сопровождать объяснением причин выбора каждого шага.|A worked example benefits from explaining why each step was chosen.
75.4|0|Узнавание текста при перечитывании гарантирует его воспроизведение без подсказок.|Recognizing a text during rereading guarantees unaided recall.
76.1|1|При оценке поступка по последствиям выбор показателя уже выражает ценностное решение.|In judging actions by consequences, choosing a metric already reflects a value judgment.
76.2|0|В этике долга любое обещание теряет силу, как только нарушение сулит личную выгоду.|In duty ethics any promise loses force as soon as breaking it offers personal gain.
76.3|0|Одного честного поступка достаточно для безошибочного вывода об устойчивом характере человека.|One honest action suffices for an infallible judgment about a person’s lasting character.
76.4|1|При распределении десяти часов в отношении три к двум группы получат шесть и четыре часа.|Splitting ten hours in a three-to-two ratio gives the groups six and four hours.
77.1|1|Для начинающей аудитории может потребоваться пояснение осей графика перед сравнением данных.|A novice audience may need chart axes explained before comparing data.
77.2|0|Высокий авторитет оратора сам по себе гарантирует истинность любого его утверждения.|A speaker’s authority alone guarantees the truth of every claim.
77.3|1|В одном испытании маршрут на 28 минут оказался на 12 минут быстрее маршрута на 40 минут.|In one trial a 28-minute route took 12 minutes less than a 40-minute route.
77.4|0|По эмоциональной силе одного случая можно точно вычислить частоту подобных событий.|The emotional force of a single case gives the exact frequency of similar events.
78.1|1|В нормативной форме «они позвоня́т» ударение падает на последний слог.|In standard Russian они позвоня́т, the stress falls on the final syllable of the verb.
78.2|1|Одна презентация может быть и эффектной, и эффективной.|One presentation can be both эффектной (striking) and эффективной (effective).
78.3|0|Для прямого значения «помочь брату с одеждой» правильно «надеть брата».|Надеть брата is correct for the literal meaning “dress one’s brother.”
78.4|0|Во фразе «Изучив карту, маршрут стал понятен» подлежащее называет человека, изучившего карту.|In Изучив карту, маршрут стал понятен, the grammatical subject names the person who studied the map.
79.1|1|Уточнение периода и измеряемого признака помогает подобрать данные к вопросу исследования.|Specifying the period and measured feature helps match data to a research question.
79.2|0|Результаты одного семинара без дополнительных оснований доказывают предпочтения всех студентов страны.|One seminar’s findings establish the preferences of all students nationwide without further evidence.
79.3|1|При парафразе важно сохранить и число участников исходного исследования, и состав группы, если эти данные приводятся.|A paraphrase reporting the original participant count and group composition should preserve both accurately.
79.4|0|Рост посещаемости с 80 до 100 за равные периоды составляет 20% относительно начального значения.|Attendance increasing from 80 to 100 over equal periods is a 20% rise relative to the initial value.
80.1|0|Фраза I have visited Rome in 2022 соответствует изученной модели для конкретного завершённого года.|I have visited Rome in 2022 follows the stated pattern for a specific finished year.
80.2|1|В If it rains, we will stay inside форма rains относится к возможному будущему условию.|In If it rains, we will stay inside, rains refers to a possible future condition.
80.3|1|В просьбе Could you send the file? слово could смягчает обращение.|In the request “Could you send the file?” could makes the wording more polite.
80.4|0|В нейтральной английской речи сравнительную форму shorter нужно обязательно дополнять more.|In standard English the comparative shorter must be preceded by more.
97.1|1|В точечную распространённость входят случаи, начавшиеся ранее и сохраняющиеся на дату оценки.|Point prevalence includes cases that began earlier and are still present on the assessment date.
97.2|0|При подсчёте риска первого случая в исходную группу риска включают и тех, у кого состояние уже есть.|For a first-occurrence risk, the initial at-risk group includes those who already have the condition.
97.3|1|Для прямого сравнения рисков в учебной модели используют одинаковые периоды наблюдения.|The lesson’s direct risk comparison uses matching observation periods.
97.4|0|Увеличение систематически смещённой выборки само по себе устраняет ошибку отбора.|Enlarging a systematically biased sample removes selection bias by itself.
98.1|0|Одинаковое число парков на 10 тысяч жителей гарантирует одинаковую площадь и доступность парков.|Equal park counts per 10,000 residents guarantee equal park area and accessibility.
98.2|1|При одинаковом расстоянии до учреждения время поездки может различаться.|Travel times can differ despite equal distances to a facility.
98.3|1|Реабилитация для уменьшения последствий перенесённой болезни относится к третичной профилактике.|Rehabilitation aimed at reducing the consequences of disease is tertiary prevention.
98.4|0|Охват занятий в 80% сам доказывает усвоение материала 80% приглашённых.|An 80% attendance rate alone proves that 80% of invitees learned the material.
99.1|1|Закрытый вопрос может быть полезен для проверки отдельного факта.|A closed question can help clarify a specific fact.
99.2|0|Главная цель обратного пересказа — выставить слушателю оценку за дословное повторение.|The main goal of teach-back is to grade the listener for verbatim repetition.
99.3|0|Одна фраза о плохом сне позволяет безошибочно определить переживание собеседника.|One comment about poor sleep establishes the speaker’s feelings with certainty.
99.4|1|Понятность памятки полезно проверить с людьми, которым она адресована.|It is useful to check a guide’s clarity with its intended readers.
28.1|1|При присваивании x = x + 1 правая часть использует прежнее значение x.|In the assignment x = x + 1 the right side uses the old value of x.
28.2|0|Ровно 60 баллов удовлетворяют условию «больше 60».|Exactly 60 points satisfy “more than 60”.
28.3|0|Если начать с единицы и сложить числа 2 и 3, накопитель покажет 5.|Starting at one and accumulating 2 and 3 gives a total of 5.
28.4|1|Аргументы позволяют вызвать одну и ту же функцию с разными исходными значениями.|Arguments let the same function run with different inputs.
29.1|1|В списке 7, 7, 9 поиск первого вхождения 7 можно остановить после первой проверки.|In the list 7, 7, 9 a search for the first 7 can stop after one check.
29.2|0|Для двоичного поиска по значениям порядок элементов массива не играет роли.|Element order is irrelevant to binary search by value.
29.3|1|Операция отмены на основе стека сначала снимает последнее ещё не отменённое действие.|Stack-based undo removes the most recent action that has not yet been undone.
29.4|0|В обычной очереди печати новое задание ставят перед всеми ожидающими заданиями.|An ordinary print queue places a new job ahead of all waiting jobs.
30.1|0|Все экземпляры одного класса обязаны одновременно хранить одинаковые значения своих свойств.|All instances of a class must hold identical property values at all times.
30.2|1|Метод может отклонить недопустимое изменение до записи нового значения в закрытое поле.|A method can reject an invalid change before writing to a private field.
30.3|0|При композиции каждая часть обязательно продолжает существовать независимо после уничтожения целого.|In composition each part must survive independently when the whole is destroyed.
30.4|1|Круг и квадрат могут отвечать на один вызов вычисления площади по разным формулам.|A circle and a square can answer the same area request using different formulas.
31.1|0|Если остальные значения уникальны, в столбце первичного ключа допускается один NULL.|If all other values are unique, a primary key column permits one NULL.
31.2|1|Два разных заказа могут ссылаться внешним ключом на одного покупателя.|Two different orders can refer to the same customer through a foreign key.
31.3|0|При внутреннем соединении запись без подходящей пары всё равно появляется в результате один раз.|An inner join includes a record with no match exactly once.
31.4|1|При полном откате транзакции с двумя изменениями отменяются оба изменения.|A full rollback of a transaction with two changes reverses both changes.
32.1|1|Несколько независимо запущенных процессов могут выполнять инструкции из одного файла программы.|Several independently launched processes can execute instructions from the same program file.
32.2|0|Потоки одного процесса обязательно имеют полностью изолированные адресные пространства.|Threads within one process must have completely isolated address spaces.
32.3|1|При круговом планировании готовые потоки получают процессорное время по очереди.|Round-robin scheduling gives ready threads turns on the processor.
32.4|0|Для 9 КиБ достаточно двух страниц по 4 КиБ, если последняя занята частично.|Two 4 KiB pages suffice for 9 KiB if the final page is partially used.
33.1|0|Одному доменному имени всегда соответствует ровно один IP-адрес.|A domain name always maps to exactly one IP address.
33.2|1|Маршрутизатор может выбрать следующий участок пути по адресу назначения и таблице маршрутов.|A router can select the next hop using the destination address and its routing table.
33.3|1|В десятичных единицах файл размером 5 МБ содержит 40 Мбит данных.|In decimal units a 5 MB file contains 40 Mbit of data.
33.4|0|Время полного обмена запросом и ответом учитывает только путь до получателя запроса.|A request and response round trip counts only the path to the request recipient.
34.1|0|Принцип минимальных привилегий требует дать всем ролям одинаковые права независимо от задач.|Least privilege requires giving all roles identical permissions regardless of their tasks.
34.2|1|Два запомненных пароля относятся к одному фактору знания.|Two memorised passwords belong to the same knowledge factor.
34.3|0|Совпадение числа файлов в архиве и исходной папке само по себе доказывает читаемость всех восстановленных файлов.|Matching file counts in the archive and source folder alone prove that all restored files are readable.
34.4|1|Обновление приложения может исправить ранее известную проблему защиты.|An application update can fix a previously known security issue.
35.1|0|При добавлении одного бита к трём количество сочетаний увеличивается всего на одно.|Adding a bit to three bits increases the number of patterns by just one.
35.2|1|Команда процессора может прочитать операнды из регистров и записать результат в регистр.|A processor instruction can read operands from registers and write the result into a register.
35.3|0|Попадание в кэш означает, что нужного блока данных в нём нет.|A cache hit means the required data block is absent from that cache.
35.4|1|При одинаковой тактовой частоте вычисление в 200 тактов занимает вдвое больше времени, чем в 100 тактов.|At the same clock rate 200 cycles take twice as long as 100 cycles.
36.1|1|В относительном пути к файлу фрагмент ../ обозначает переход к родительской папке.|In a relative file path the segment ../ goes up to the parent folder.
36.2|0|Если рядом с полем виден текст, программа чтения с экрана всегда автоматически считает его именем поля.|Any visible text beside a field is always automatically treated as its name by a screen reader.
36.3|0|Позднее объявление CSS всегда побеждает даже при более низком приоритете.|A later CSS declaration always wins even when it has lower priority.
36.4|1|Разные ресурсы одной веб-страницы могут получить разные коды ответа HTTP.|Different resources on one web page can receive different HTTP status codes.
37.1|1|Цель агента влияет на выбор полезных сведений о среде.|An agent’s goal influences which observations of its environment are useful.
37.2|0|Две ситуации с разными допустимыми действиями всегда можно без потери информации описать одним состоянием.|Two situations with different allowed actions can always share one state description without losing information.
37.3|1|Путь из трёх шагов стоимостью по 2 единицы дешевле одного шага стоимостью 7.|Three steps costing 2 units each are cheaper than one step costing 7.
37.4|0|При движении по клеткам только вдоль осей за один шаг можно одновременно сократить расстояние по обеим осям.|With axis-aligned grid moves only, one step can reduce both coordinate distances at once.
38.1|0|Для прогноза в момент заказа подходит фактическое время доставки, которое станет известно позже.|Actual delivery time learned later is an available feature when predicting at order time.
38.2|1|Категории классификатора можно обозначать числами, например 0 и 1.|Classifier categories can have numeric labels such as 0 and 1.
38.3|1|При наблюдаемом значении 8 прогнозы 6 и 10 имеют одинаковую абсолютную ошибку.|For an observed value of 8, predictions of 6 and 10 have equal absolute errors.
38.4|0|Идеальный результат на обучающих примерах сам по себе исключает переобучение.|Perfect performance on the training examples alone rules out overfitting.
39.1|0|Если удвоить ширину и высоту растра в пикселях, число пикселей увеличится только вдвое.|Doubling both raster width and height in pixels only doubles the pixel count.
39.2|1|При равномерном масштабировании прямоугольника положительным коэффициентом отношение его сторон сохраняется.|Uniform scaling by a positive factor preserves a rectangle’s aspect ratio.
39.3|1|При параллельном переносе треугольника все три его угла сохраняются.|Translating a triangle preserves all three angles.
39.4|0|При обычном наложении верхний слой с нулевой непрозрачностью полностью скрывает фон.|In normal compositing a top layer with zero opacity completely hides the background.
40.1|1|Требование «при неверном коде показать сообщение об ошибке» задаёт проверяемое поведение.|The requirement “show an error message for an invalid code” specifies testable behaviour.
40.2|0|Для проверки обеих сторон верхней границы 100 достаточно испытать только значения 98 и 99.|Testing just 98 and 99 checks both sides of an upper limit of 100.
40.3|1|Сравнение соседних версий помогает найти изменение, после которого появилась ошибка.|Comparing adjacent versions helps locate the change after which a defect appeared.
40.4|0|После исправления достаточно всегда проверять только новый код, поскольку старые функции измениться не могут.|After a fix it is always sufficient to test only new code because existing functions cannot change.
41.1|0|Две координаты, одна из которых полностью определяется другой, задают две независимые степени свободы.|Two coordinates, one fully determined by the other, give two independent degrees of freedom.
41.2|1|При неизменных длинах звеньев изменение угла между ними может изменить вылет манипулятора.|Changing the angle between fixed-length links can change a robot arm’s reach.
41.3|1|На идеальной дифференциальной платформе равные линейные скорости колёс вперёд без скольжения дают прямолинейное движение.|An ideal differential platform travels straight when both wheels move forward at equal linear speeds without slip.
41.4|0|При проскальзывании колеса число оборотов всегда точно определяет пройденный путь по длине окружности.|With wheel slip the revolution count and circumference always give the exact distance travelled.
42.1|1|При масштабе 1:4 отрезок длиной 5 см на чертеже соответствует 20 см на детали, если нет обрыва и проекционного укорочения.|At 1:4 a 5 cm line on the drawing represents 20 cm on the part if there is no break or foreshortening.
42.2|0|На виде прямоугольной коробки сверху видны её ширина и высота вместо ширины и глубины.|The top view of a rectangular box shows width and height instead of width and depth.
42.3|1|Если размеры чертежа даны в миллиметрах, Ø20 соответствует радиусу 10 мм.|On a drawing dimensioned in millimetres, Ø20 corresponds to a radius of 10 mm.
42.4|0|Разрез требует физически распилить изображаемую деталь перед построением чертежа.|A sectional drawing requires physically cutting the part before drawing it.
43.1|1|У прямоугольной проекции точки на плоскость XY координата z равна нулю.|The orthogonal projection of a point onto the XY plane has z equal to zero.
43.2|0|Прямоугольная проекция наклонного отрезка длиннее самого отрезка.|The orthogonal projection of an oblique segment is longer than the segment.
43.3|0|Если длина горизонтальной проекции равна 6 см, а перепад высот 8 см, длина наклонного отрезка равна 14 см.|For a 6 cm horizontal projection and an 8 cm rise the inclined segment is 14 cm long.
43.4|1|Разные точки могут лежать на одной проецирующей прямой и иметь одну и ту же проекцию.|Distinct points on a single projecting line can have the same projection.
44.1|0|При заданной силе растяжения удвоение площади сечения удваивает среднее нормальное напряжение.|At fixed tensile force doubling the cross-sectional area doubles average normal stress.
44.2|1|При одинаковом абсолютном удлинении у вдвое более длинного исходного стержня относительное удлинение вдвое меньше.|For equal extensions a bar with twice the initial length has half the strain.
44.3|1|Для подстановки в закон Гука деформацию 0,1 % записывают как 0,001.|For Hooke’s law, a strain of 0.1% is entered as 0.001.
44.4|0|Если единственную поперечную силу на конце консоли уменьшить вдвое, момент у заделки при прежней длине не изменится.|Halving the only transverse tip force leaves the fixed-end moment unchanged at the same cantilever length.
45.1|1|Две сплошные однородные детали одного объёма при разной плотности имеют разные массы.|Two uniform solid parts of equal volume and different densities have different masses.
45.2|0|Именно упругая часть деформации сохраняется в образце после полной разгрузки.|The elastic part of deformation is the part that remains after full unloading.
45.3|1|Сравнение твёрдости по размерам отпечатков требует одинаковых условий испытания.|Comparing hardness by indentation size requires consistent test conditions.
45.4|0|При одинаковом небольшом нагреве два свободных стержня из одного материала всегда удлиняются на одинаковое число миллиметров независимо от длины.|Under the same small temperature rise, free rods of one material always extend by equal millimetres regardless of length.
46.1|0|При постоянном напряжении удвоение сопротивления омического резистора удваивает ток.|At fixed voltage doubling an ohmic resistance doubles the current.
46.2|1|Через два последовательно соединённых резистора разного сопротивления течёт один и тот же ток.|Two resistors of different values in series carry the same current.
46.3|0|Если сопротивления двух параллельных ветвей различаются, их напряжения обязательно различны.|Two parallel branches with different resistances must have different voltages.
46.4|1|При постоянном напряжении 12 В и токе 0,5 А мощность нагрузки равна 6 Вт.|At a steady 12 V and 0.5 A the load power is 6 W.
47.1|1|В режиме проводимости условный ток идеального диода идёт от анода к катоду.|When an ideal diode conducts, conventional current flows from anode to cathode.
47.2|0|При неизменном напряжении увеличение ёмкости вдвое уменьшает модуль заряда обкладки вдвое.|At fixed voltage doubling capacitance halves the magnitude of charge on a plate.
47.3|1|В ключевой модели управляющий сигнал переключает транзистор между состояниями малого и большого сопротивления.|In the switch model the control signal switches a transistor between low and high resistance.
47.4|0|При амплитуде входа 50 мВ и выхода 1 В усиление по амплитуде равно 0,02.|An input amplitude of 50 mV and output amplitude of 1 V give an amplitude gain of 0.02.
48.1|1|Два входящих тока 3 и 4 мА и один выходящий 7 мА удовлетворяют балансу узла.|Two incoming currents of 3 and 4 mA and one outgoing current of 7 mA satisfy node balance.
48.2|0|В ненагруженном делителе из двух последовательных резисторов большее падение напряжения приходится на меньшее сопротивление при ненулевом токе.|In an unloaded two-resistor series divider with nonzero current the smaller resistance has the larger voltage drop.
48.3|1|Если на входе «плюс» компаратора 4 В, а на входе «минус» 2 В, модель даёт высокий уровень.|With 4 V at the positive comparator input and 2 V at the negative input the model outputs high.
48.4|0|Две единицы и один ноль на входах трёхвходового И дают единицу по большинству голосов.|Two ones and one zero at the inputs of a three-input AND produce one by majority vote.
49.1|1|Цилиндрические колёса на неподвижных параллельных осях при внешнем зацеплении вращаются в противоположные стороны.|Externally meshed cylindrical gears on fixed parallel axes rotate in opposite directions.
49.2|0|Удвоение радиуса шкива при прежней касательной силе уменьшает момент вдвое.|Doubling pulley radius at fixed tangential force halves torque.
49.3|1|Осевую нагрузку на подшипник создаёт сила, направленная вдоль оси вала.|A force along the shaft axis applies an axial bearing load.
49.4|0|У однозаходной резьбы ход винта всегда равен двум шагам.|A single-start screw always advances two thread pitches per turn.
50.1|0|При неизменной нормальной силе уменьшение площади поршня снижает давление на жидкость.|At constant normal force reducing piston area lowers pressure on the fluid.
50.2|1|При одинаковых плотности жидкости, глубине и ускорении свободного падения прирост давления в покоящейся жидкости не зависит от формы сосуда.|At equal density, depth and gravity, the pressure increase in a static liquid is independent of vessel shape.
50.3|1|Поток со средней скоростью 3 м/с через сечение 0,02 м² имеет расход 0,06 м³/с.|Flow at a mean speed of 3 m/s through 0.02 m² has a volume flow rate of 0.06 m³/s.
50.4|0|В идеальном прессе на одной высоте больший поршень получает меньшую прибавку давления, чем малый.|In an ideal press at equal elevation, the larger piston receives a smaller pressure increase than the small piston.
51.1|1|При фиксированной путевой скорости встречный ветер увеличивает воздушную скорость относительно штиля.|At fixed ground speed a headwind raises airspeed compared with still air.
51.2|1|При неизменной воздушной скорости увеличение плотности воздуха вдвое удваивает скоростной напор.|At fixed airspeed doubling air density doubles dynamic pressure.
51.3|0|Сила аэродинамического сопротивления направлена вдоль движения аппарата относительно воздуха в ту же сторону.|Aerodynamic drag points in the same direction as the vehicle’s motion relative to the air.
51.4|0|Подъёмная сила всегда направлена параллельно набегающему потоку.|Lift always acts parallel to the incoming flow.
52.1|0|Между пятью соседними отметками шкалы находится пять промежутков.|Five consecutive scale marks enclose five intervals.
52.2|1|Если весы завышают массу на 3 г, аддитивная поправка в этой точке равна −3 г.|If scales read 3 g high, the additive correction at that point is −3 g.
52.3|0|Среднее арифметическое серии вещественных показаний может превысить наибольшее показание.|The arithmetic mean of real-valued readings can exceed the largest reading.
52.4|1|У серии одинаковых измеренных значений размах равен нулю.|A series of identical measured values has zero range.
53.1|1|Если измеренное значение совпало с заданием, ошибка регулирования равна нулю.|If the measured value equals the setpoint, control error is zero.
53.2|0|В замкнутой системе с обратной связью измеренный выход никогда не влияет на команду.|In a closed feedback loop the measured output never affects the command.
53.3|0|У П-регулятора без ограничений при неизменном усилении удвоение ненулевой ошибки оставляет ненулевую пропорциональную добавку без изменения.|For a proportional controller without output limits, doubling a nonzero error at fixed gain leaves the nonzero proportional term unchanged.
53.4|1|При скачке от нуля к положительному установившемуся значению процент превышения относят к установившемуся значению.|For a step from zero to a positive final value, percentage overshoot uses the final value as its reference.
54.1|0|Для оценки риска достаточно знать только вероятность события независимо от тяжести последствий.|Event likelihood alone determines risk regardless of consequence severity.
54.2|0|При выборе защиты возможность устранить источник опасности рассматривают последней.|Eliminating the hazard is the last option considered when selecting protective measures.
54.3|1|В России о пожаре можно сообщить из безопасного места по номеру 101 или 112.|In Russia a fire can be reported from a safe place by calling 101 or 112.
54.4|1|При пожаре для эвакуации нельзя пользоваться обычным пассажирским лифтом.|An ordinary passenger lift must not be used to evacuate during a fire.
103.1|0|Трёх бит достаточно для десяти разных символов в двоичном коде фиксированной длины.|Three bits suffice for ten distinct symbols in a fixed-length binary code.
103.2|1|Один кибибайт содержит на 24 байта больше, чем один десятичный килобайт.|One kibibyte contains 24 bytes more than one decimal kilobyte.
103.3|1|Если сохранять только плотно упакованные несжатые пиксели, переход с 8 на 24 бита на пиксель при том же числе пикселей утраивает объём данных.|At the same pixel count, increasing storage from 8 to 24 bits per pixel triples the size of the packed, uncompressed pixel data alone.
103.4|0|В UTF-8 каждая скалярная величина Unicode занимает ровно два байта.|In UTF-8 every Unicode scalar value occupies exactly two bytes.
`);
