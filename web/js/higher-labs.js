"use strict";
(() => {
  const { tr } = SP.higher;
  // A plotted variable, a parameter and the relationship between them.
  // Integer slider positions also form a pool of independent numerical exercises.
  const models = new Map(), illustrations = new Map(), films = new Map();
  const keyOf = l => l.subject.n + "." + l.id;
  const local = pair => tr(...pair.split("|"));
  const fmt = n => n.toLocaleString(SP.i18n.locale, { maximumFractionDigits: 3, useGrouping: false });
  const assign = (label, value) => {
    const [name, unit] = label.split(", ");
    if (unit === "%") return name + tr(" (в %) = ", " (in %) = ") + value;
    return name + " = " + value + (unit ? " " + unit : "");
  };
  function model(key, formula, x, max, p, limit, fn, prompt, min = 1, start = 1) {
    models.set(key, { formula, x, max, p, limit, fn, prompt, min, start });
  }
  model("1.2", "f(g(x)) = (x + a)²", "x", 10, "a", 6, (x,a)=>(x+a)**2, "Сравни с x² + a. Почему меняется результат?|Compare with x² + a. Why is the result different?", -10);
  model("1.4", "Sₙ = a(1 − 0.5ⁿ) / 0.5", "n", 12, "a", 8, (n,a)=>2*a*(1-2**(-n)), "Приблизь сумму к удвоенному первому члену. Заметь, как уменьшается каждый следующий вклад.|Bring the sum close to twice its first term. Notice how each contribution shrinks.");
  model("2.2", "f′(x) = 2ax", "x", 8, "a", 6, (x,a)=>2*a*x, "На графике показана производная функции f(x) = ax². Где исходная парабола перестаёт убывать?|The graph shows the derivative of f(x) = ax². Where does the parabola stop decreasing?", -8);
  model("2.3", "y = ax − x²", "x", 10, "a", 12, (x,a)=>a*x-x*x, "Найди вершину для чётного a. Проверь, что она находится при x = a/2.|Find the peak for even a. Check that it occurs at x = a/2.",0);
  model("3.2", "det [[a,2],[3,b]] = ab − 6", "a", 10, "b", 6, (a,b)=>a*b-6, "Найди три пары, при которых столбцы зависимы. Определитель обращается в ноль.|Find three pairs making the columns dependent. The determinant becomes zero.",0);
  model("4.1", "d = √(x² + y²)", "x", 12, "y", 12, Math.hypot, "Сравни длину отрезка от начала координат при x = 3, y = 4 и при перестановке координат.|Compare distance from the origin at x = 3, y = 4 with the coordinates reversed.",0);
  model("5.3", "C(n,2) · k = n(n − 1)k / 2", "n", 16, "k", 4, (n,k)=>n*(n-1)*k/2, "В каждом из k клубов по n игроков. Сколько партий нужно, чтобы в своём клубе каждый сыграл с каждым один раз?|Each of k clubs has n players. Count games if every pair in the same club plays once.",2);
  model("6.2", "P = 1 − (1 − p/100)ⁿ", "n", 12, "p, %", 100, (n,p)=>1-(1-p/100)**n, "Хотя бы один успех за n независимых попыток. Задай вероятность одной попытки в процентах (p = 20) и найди первый n с P больше 0,5.|At least one success in n independent trials. Set the single-trial probability in percent (p = 20) and find the first n with P above 0.5.");
  model("7.1", "m = (2 + 4 + x + y) / 4", "x", 30, "y", 10, (x,y)=>(6+x+y)/4, "Увеличь одно из четырёх наблюдений на 8. На сколько вырастет среднее?|Increase one of four observations by 8. How much does the mean increase?",0);
  model("8.3", "y(t) = a·exp(0.2t)", "t", 10, "a", 6, (t,a)=>a*Math.exp(.2*t), "В момент t = 0 значение равно a. Сравни рост за два одинаковых интервала.|At t = 0 the value is a. Compare growth over two equal intervals.",0);
  model("9.1", "E = n(n − 1)/2 − k", "n", 14, "k", 6, (n,k)=>n*(n-1)/2-k, "Из полного простого графа с n вершинами удалили k разных рёбер. Удвой E, чтобы получить сумму степеней.|Remove k distinct edges from a complete simple graph of n vertices. Double E to find the degree sum.",4,0);
  model("10.4", "Tₙ = a(1/3 + 1/(6n²))", "n", 15, "a", 9, (n,a)=>a*(1/3+1/(6*n*n)), "Это сумма трапеций для ax² на [0, 1] с равными шагами. Удвой n и сравни отклонение от a/3.|This is the equal-step trapezoidal sum for ax² on [0, 1]. Double n and compare the error from a/3.");
  model("11.1", "A ∧ B", "A", 1, "B", 1, (a,b)=>a*b, "Проверь все четыре комбинации. Единица означает истину.|Test all four combinations. One represents true.",0,0);
  model("12.1", "|z|² = x² + y²", "x", 8, "y", 8, (x,y)=>x*x+y*y, "Показан квадрат модуля. Отрази точку относительно мнимой оси, сменив знак x.|The graph shows the squared modulus. Reflect the point across the imaginary axis by reversing x.",-8,0);
  model("13.2", "a = F / m", "F, N", 30, "m, kg", 10, (f,m)=>f/m, "Равнодействующая направлена вдоль оси. Удвой массу при постоянной силе и сравни ускорения в м/с².|The net force acts along the axis. Double mass at fixed force and compare accelerations in m/s².",0);
  model("13.4", "v = λf", "λ, m", 12, "f, Hz", 16, (x,f)=>x*f, "Подбери разные пары частоты и длины волны с общей скоростью 24 м/с.|Find frequency and wavelength pairs giving the same speed of 24 m/s.");
  model("14.2", "M = F · d − 12", "d, m", 10, "F, N", 12, (d,f)=>d*f-12, "Противодействующий момент равен 12 Н·м. Добейся равновесия рычага двумя способами.|A 12 N·m moment acts in the opposite direction. Balance the lever in two ways.",0);
  model("15.1", "E / h = nν", "ν, THz", 10, "n", 6, (f,n)=>f*n, "Полная энергия n одинаковых фотонов, делённая на постоянную Планка, в ТГц. Хватит ли удвоения частоты при уменьшении n вдвое?|Total energy of n identical photons divided by Planck’s constant, in THz. Can doubling frequency offset halving n?");
  model("16.3", "p = k / V", "V, L", 12, "k, kPa·L", 60, (v,k)=>k/v, "Здесь k = nRT. Для фиксированного количества идеального газа при постоянной температуре удвой объём и сравни давления в кПа.|Here k = nRT. Double the volume of a fixed amount of ideal gas at constant temperature and compare pressures in kPa.");
  model("17.2", "q = I · t", "t, s", 20, "I, A", 6, (t,i)=>t*i, "При постоянном токе за сколько секунд пройдёт заряд 12 Кл? Меняй силу тока.|How many seconds does a constant current need to carry 12 C? Change the current.",0);
  model("18.3", "D = 100 / f + a", "f, cm", 100, "a, D", 6, (f,a)=>100/f+a, "Две тонкие линзы вплотную в воздухе. Первая имеет фокусное расстояние f, вторая оптическую силу a. Ответ в диоптриях.|Two thin lenses in contact in air. The first has focal length f and the second power a. Read combined power in dioptres.",10,0);
  model("19.3", "N = N₀ · 2^(−k)", "k", 9, "N₀", 128, (k,n)=>n*2**(-k), "Ожидаемое число оставшихся ядер через k периодов. Дробное ожидание допустимо, фактическое число целое.|Expected nuclei after k half-lives. The expectation can be fractional even though actual counts are whole.",0);
  model("20.2", "F / F₀ = L / r²", "r", 12, "L", 16, (r,L)=>L/r**2, "Светимость и расстояние даны относительно эталона. Удвой расстояние. Во сколько раз нужно увеличить светимость, чтобы вернуть прежний поток?|Luminosity and distance are relative to a reference. Double distance. By what factor must luminosity increase to restore the flux?");
  model("21.1", "H = k · (2n + 2)", "n", 12, "k", 5, (n,k)=>k*(2*n+2), "Посчитай атомы водорода в k молекулах ациклического алкана с n атомами углерода в каждой.|Count the hydrogen atoms in k molecules of an acyclic alkane with n carbon atoms each.");
  model("22.1", "q/e = Z − N", "Z", 18, "N", 18, (z,n)=>z-n, "Z протонов и N электронов. Подбери нейтральную систему, а затем убери электрон. Это подсчёт заряда, устойчивость здесь не рассматриваем.|For Z protons and N electrons, find neutrality and remove one electron. Count charge only, ignoring stability.");
  model("23.1", "B = n − k", "n", 20, "k", 5, (n,k)=>n-k, "Распредели n аминокислотных остатков между k отдельными линейными цепями. B показывает общее число пептидных связей в остове.|Split n amino acid residues into k separate linear chains. B counts backbone peptide bonds.",10);
  model("24.4", "p = (2x + y)/40", "x", 10, "y", 10, (x,y)=>(2*x+y)/40, "В группе из 20 диплоидных особей x имеют AA, y имеют Aa, остальные aa. Найди частоту аллеля A.|Of 20 diploid individuals x have AA, y have Aa, the rest aa. Find the frequency of allele A.",0,0);
  model("26.1", "D = N / S", "N", 80, "S, km²", 10, (n,s)=>n/s, "Число особей на квадратный километр. Сравни участки с разной площадью и одинаковой плотностью.|Individuals per square kilometre. Compare different areas with the same density.",0);


  model("28.3", "s = 0; for i = 1…n: s += k·i", "n", 12, "k", 5, (n,k)=>n*(n+1)*k/2, "Отследи аккумулятор s на каждом шаге. Проверь при k = 2 и n = 4 вручную.|Trace the running total s. Check k = 2 and n = 4 by hand.",0);
  model("29.1", "C = k · n", "n", 30, "k", 12, (n,k)=>n*k, "Если элемент каждый раз отсутствует, то k полных линейных поисков по n записям требуют C сравнений.|When the element is always absent, k complete linear searches of n records need C comparisons.");
  model("31.3", "JOIN → m · n", "m", 12, "n", 12, (m,n)=>m*n, "Для одного ключа слева m строк, справа n. Сколько пар вернёт внутреннее соединение по этому ключу?|For one key there are m rows on the left and n on the right. How many pairs does an inner join produce?",0,0);
  model("32.4", "P = ⌈N / B⌉", "N, KiB", 64, "B, KiB", 12, (n,b)=>Math.ceil(n/b), "Посчитай страницы размером B под N КиБ при заполнении с начала страницы. Где скачок при B = 4?|Count pages of size B needed for N KiB from a page boundary. Where are the jumps for B = 4?");
  model("33.3", "t = 8S / v", "S, MB", 50, "v, Mbit/s", 40, (s,v)=>8*s/v, "Время передачи файла в секундах. Считаем десятичные мегабайты при постоянной полезной скорости.|Transfer time in seconds. Use decimal megabytes and a constant payload rate.");
  model("35.1", "N = k · 2ⁿ", "n", 10, "k", 4, (n,k)=>k*2**n, "Каждая из k независимых таблиц имеет n-битные адреса. N показывает общее число строк во всех таблицах.|Each of k separate tables uses n-bit addresses. N counts rows across the tables.");
  model("37.3", "c = 3x + 5y", "x", 10, "y", 8, (x,y)=>3*x+5*y, "Маршрут состоит из x участков по 3 и y участков по 5 единиц. Найди разные маршруты одинаковой стоимости.|A route uses x edges costing 3 and y costing 5. Find different routes with equal cost.",0,0);
  model("38.3", "L = (y − ŷ)²", "ŷ", 12, "y", 12, (x,y)=>(y-x)**2, "Зафиксируй наблюдение y. Сравни прогнозы выше и ниже него на две единицы.|Fix the observed y. Compare predictions two units above and below it.",0,0);
  model("39.4", "R = (α·200 + (100 − α)·B) / 100", "α, %", 100, "B", 255, (a,b)=>a*2+(1-a/100)*b, "Линейное смешивание одного канала с непрозрачным фоном B. Доля α задаётся в процентах. Сравни крайние положения.|Blend one channel over an opaque background B. Alpha is entered as a percentage. Compare the endpoints.",0,0);
  model("41.2", "R = L₁ + L₂", "L₁", 10, "L₂", 10, (a,b)=>a+b, "Максимальный вылет плоского манипулятора при полном выпрямлении. Поменяй длины звеньев местами.|Maximum reach of a planar arm at full extension. Swap the segment lengths.");
  model("42.1", "l = L / k", "L, mm", 200, "k", 20, (l,k)=>l/k, "Формула для отношения 1:k. Подбери k, чтобы показать 100 мм отрезком в 25 мм. Ползунок позволяет исследовать и произвольные отношения. Для рабочего чертежа масштаб выбирают из стандартного ряда.|For a ratio of 1:k, choose k to show 100 mm as 25 mm. The slider also explores nonstandard ratios. Select a standard scale for a working drawing.");
  model("43.3", "L² = d² + h²", "d", 12, "h", 12, (d,h)=>d*d+h*h, "Длина горизонтальной проекции d, перепад высот h. Показан квадрат истинной длины. Сравни с d².|Horizontal projection length d, height change h. Compare squared true length with d².",0,0);
  model("44.1", "σ = F / A", "F, N", 100, "A, mm²", 20, (f,a)=>f/a, "Среднее нормальное напряжение при центральном растяжении в МПа. Удвой площадь поперечного сечения.|Mean normal stress under axial tension in MPa. Double the cross-sectional area.");
  model("45.1", "m = ρV", "V, cm³", 30, "ρ, g/cm³", 12, (v,r)=>v*r, "Сравни массы в граммах для сплошных деталей равного объёма из разных материалов.|Compare masses in grams of equal-volume solid parts with different densities.");
  model("46.1", "I = U / R", "U, V", 24, "R, Ω", 24, (u,r)=>u/r, "Идеальный резистор. Найди три пары напряжения и сопротивления для тока 0,5 А.|An ideal resistor. Find three voltage and resistance pairs giving 0.5 A.",0);
  model("47.2", "Q = CU", "U, V", 10, "C, µF", 10, (u,c)=>u*c, "Модуль заряда обкладки в микрокулонах. Как влияет на график увеличение ёмкости?|Charge magnitude on one plate in microcoulombs. How does increasing capacitance change the graph?",0);
  model("48.2", "U₂ = 12R₂ / (R₁ + R₂)", "R₂, Ω", 20, "R₁, Ω", 20, (b,a)=>12*b/(a+b), "Делитель без нагрузки, вход 12 В. Добейся 6 В на втором резисторе.|An unloaded voltage divider on a 12 V supply. Obtain 6 V across the second resistor.");
  model("49.4", "s = n · p", "n", 12, "p, mm", 8, (n,p)=>p*n, "Для однозаходного винта шаг p равен перемещению за оборот. Найди путь за n оборотов.|For a single-start screw, pitch p is travel per turn. Find travel after n turns.",0);
  model("50.2", "p = 10hρ", "h, m", 12, "ρ, kg/L", 3, (h,r)=>10*h*r, "Избыточное давление в кПа. Прими g ≈ 10 м/с². Вода соответствует ρ = 1 кг/л.|Gauge pressure in kPa. Take g ≈ 10 m/s². Use ρ = 1 kg/L for water.",0);
  model("51.2", "q = ρv² / 2", "v, m/s", 30, "ρ, kg/m³", 4, (v,r)=>r*v*v/2, "Скоростной напор в Па. Удвой скорость при постоянной плотности. Во сколько раз изменится q?|Dynamic pressure in Pa. Double the speed at a fixed density. By what factor does q change?",0);
  model("52.2", "Δ = x − x₀", "x", 20, "x₀", 20, (x,z)=>x-z, "Показание x и опорное значение x₀. Заметь, когда погрешность меняет знак.|Reading x and reference x₀. Find the point where the error changes sign.",0,0);
  model("53.3", "u = K · e", "e", 10, "K", 6, (e,k)=>e*k, "Пропорциональное звено без ограничений. Измени знак ошибки и величину коэффициента.|Proportional control without saturation. Change the error sign and the gain.",-10);
  model("55.3", "Y = 60 − kX", "X", 10, "k", 6, (x,k)=>60-k*x, "Ресурс равен 60 часам. На единицу X уходит k часов, на единицу Y один час. Сколько Y остаётся произвести?|You have 60 hours. Each X takes k hours and each Y takes one. How many Y can still be made?",0);
  model("56.2", "Qᵈ − Qˢ = a − 2P", "P", 10, "a", 20, (p,a)=>a-2*p, "Учебный рынок с Qᵈ = a − P и Qˢ = P. При каком P исчезает избыток спроса? Попробуй чётное a.|Model demand is a − P and supply is P. At what price does excess demand vanish? Try even a.",0,10);
  model("57.3", "C = 2p + 3q", "p", 24, "q", 12, (p,q)=>2*p+3*q, "Корзина содержит 2 единицы первого товара и 3 второго. Повышение какой цены на единицу сильнее влияет на стоимость?|The basket contains 2 of the first good and 3 of the second. Which unit price increase matters more?");
  model("58.1", "E = A − L", "A", 30, "L", 16, (a,l)=>a-l, "Собственный капитал E, активы A и обязательства L. Найди область отрицательного капитала.|Equity E, assets A and liabilities L. Find the negative equity region.",0,0);
  model("59.2", "S = 100(1 + r/100)ⁿ", "n", 10, "r, %", 10, (n,r)=>100*(1+r/100)**n, "Условные единицы, постоянная годовая ставка, ежегодная капитализация без комиссий. Сравни с простым процентом.|Illustrative units with a fixed annual rate, annual compounding and no fees. Compare with simple interest.",0);
  model("61.4", "C = 100x / n", "x", 10, "n", 100, (x,n)=>100*x/n, "Из n посетителей зарегистрировалось x. C показывает конверсию в процентах.|Of n visitors, x signed up. C is conversion as a percentage.",0,10);
  model("62.4", "π = qm − 60", "q", 30, "m", 12, (q,m)=>q*m-60, "Маржинальный доход с единицы m, постоянные расходы 60, объём продаж q. Найди точку безубыточности.|Contribution per unit is m, fixed costs 60 and sales q. Find break-even sales.",0);
  model("63.2", "R = dL + 10", "d", 20, "L", 10, (d,l)=>d*l+10, "Стабильный спрос d в сутки и поставка за L суток. Добавь 10 единиц страхового запаса.|Steady daily demand d with lead time L in days. Allow 10 units of safety stock.");
  model("64.2", "e = y − (2x + 1)", "x", 10, "y", 20, (x,y)=>y-2*x-1, "Прогноз по прямой 2x + 1. При каком x модель переоценивает наблюдение y?|The line predicts 2x + 1. At which x does it overestimate observation y?",0);
  model("65.3", "T = max(a,b) + 2", "a", 12, "b", 12, (a,b)=>Math.max(a,b)+2, "Две работы стартуют параллельно, после обеих нужны ещё два дня. Сократи более короткую из них. Что стало со сроком?|Two jobs start in parallel, with two days of work after both. Shorten the faster job. Does completion change?");
  model("66.2", "T = 0.1·min(x,50) + r·max(0,x−50)/100", "x", 100, "r, %", 30, (x,r)=>.1*Math.min(x,50)+r*Math.max(0,x-50)/100, "Вымышленная шкала. Первые 50 единиц облагаются по 10 %, остаток по r %. Найди излом графика.|Fictional scale. The first 50 units are taxed at 10%, the rest at r%. Find the bend in the graph.",0,11);


  model("69.1", "g = ⌈n / k⌉", "n", 24, "k", 8, (n,k)=>Math.ceil(n/k), "Раздели n символов на группы по k. Сколько групп получится, если последняя может быть неполной? Это модель группировки, а не измерение объёма памяти.|Group n symbols into chunks of k, allowing an incomplete final chunk. This illustrates grouping, not memory capacity.");
  model("71.4", "V = 100b / N", "b", 50, "N", 100, (b,n)=>100*b/n, "В учебной модели из N избирателей проголосовало b. Сравни явку в процентах при одинаковом b.|In a model election b of N voters participated. Compare percentage turnout at fixed b.",0,50);
  model("89.4", "t = x + d", "x, min", 45, "d, min", 10, (x,d)=>x+d, "Минуты после 12:00. Часы отстают на d минут, а на записи x минут. Восстанови показание эталона.|Minutes after noon. The clock is d minutes slow and shows x minutes. Reconstruct the reference reading.",0,0);
  model("91.3", "Q = fV / 1000", "f, min⁻¹", 120, "V, mL", 100, (f,v)=>f*v/1000, "Учебный расчёт минутного объёма в л/мин для заданной частоты и ударного объёма. Индивидуальные нормы по графику не определяют.|Illustrative output in L/min from rate and stroke volume. This does not determine individual reference ranges.",40,40);
  model("93.3", "A = A₀ / 2ⁿ", "n", 8, "A₀", 64, (n,a)=>a/2**n, "Модель первого порядка в условных единицах. Меняй число периодов полувыведения без нового поступления вещества.|First-order model in arbitrary units. Vary elapsed half-lives with no further input.",0);
  model("95.2", "V = Nv", "N", 16, "v", 8, (n,v)=>n*v, "Учебная модель одинаковых клеток без промежутков. Сравни рост объёма одной клетки и увеличение числа клеток.|A model of identical cells with no gaps. Compare increasing individual volume with increasing cell count.");
  model("96.3", "C = 2n · k", "n", 12, "k", 6, (n,k)=>2*n*k, "В каждой из k модельных клеток n хромосом, в каждой по две хроматиды. Найди суммарное число хроматид.|Each of k model cells has n duplicated chromosomes. Count all chromatids.");
  model("97.1", "P = 100x / n", "x", 20, "n", 200, (x,n)=>100*x/n, "В группе из n человек состояние есть у x на одну и ту же дату. Сравни доли в процентах.|In a group of n people, x have a condition on the same date. Compare percentages.",0,20);
  model("98.4", "C = 100x / n", "x", 50, "n", 100, (x,n)=>100*x/n, "Посетили занятие x человек из n приглашённых. Как меняется процент охвата при фиксированном x?|Of n invited participants x attended. How does percentage coverage change at a fixed x?",0,50);
  model("100.3", "d = ct / 2000", "t, µs", 80, "c, m/s", 1600, (t,c)=>t*c/2000, "Импульс прошёл до границы и обратно. Показана глубина в миллиметрах, среда однородна.|A pulse travelled to an interface and back. Depth is in millimetres, assuming a uniform medium.",0,1400);
  model("101.2", "m = nM", "n, mol", 12, "M, g/mol", 100, (n,m)=>n*m, "Сравни массы в граммах одинаковых количеств вещества при M = 18 и M = 44.|Compare masses in grams of equal amounts at M = 18 and M = 44.");
  model("103.3", "S = w · h · 3", "w, px", 200, "h, px", 100, (w,h)=>w*h*3, "Размер в байтах несжатого RGB-растра без заголовков и выравнивания строк. На канал выделено 8 бит.|Size in bytes of uncompressed RGB data without headers or row padding. Each channel uses 8 bits.");

  model("84.25", "P = Cr/100", "C", 1000, "r, %", 10, (c,r)=>c*r/100, "Только учебная модель. Договор задаёт разовую неустойку r % от суммы C. Сравни, как повлияют удвоение базы и удвоение процента.|Fictional contract with a one-time penalty of r% on amount C. Compare doubling the base and doubling the percentage.",10);
  model("87.17", "T = d · h", "d", 5, "h", 8, (d,h)=>d*h, "Работа по h часов в каждый из d рабочих дней. Найди два варианта графика на 24 рабочих часа.|Work h hours on each of d working days. Find two schedules with 24 hours in total.");
  model("91.8", "Q = k(3n − 2n)", "n", 12, "k", 5, (n,k)=>n*k, "Чистый перенос положительных зарядов наружу за n циклов одного насоса равен J. График показывает сумму Q = kJ для k насосов.|Net positive charges moved out in n cycles of one pump equal J. The graph shows Q = kJ for k pumps.",0);
  model("91.22", "EF = 100V / E", "V, mL", 70, "E, mL", 180, (v,e)=>100*v/e, "Учебная модель. V — ударный объём, E — конечный диастолический объём. Сравни долю в процентах при разных E.|Educational model. V is stroke volume and E is end-diastolic volume. Compare percentages for different E.",20,80);
  model("92.5", "M = ab", "a, ×", 40, "b, ×", 15, (a,b)=>a*b, "Объектив даёт увеличение a, окуляр b. Какими комбинациями получишь увеличение 200×? Разрешение эта модель не предсказывает.|The objective magnifies by a, the eyepiece by b. Which pairs give 200×? This model does not predict resolution.");
  model("92.7", "L = xn / 50", "x, px", 200, "n, µm", 40, (x,n)=>x*n/50, "Полоска в 50 пикселей соответствует n мкм. Какова длина объекта шириной x пикселей в микрометрах?|A 50-pixel scale bar represents n µm. Find the length in micrometres of an object spanning x pixels.");
  model("93.21", "θ = C / (C + Kd)", "C", 24, "Kd", 12, (c,d)=>c/(c+d), "Абстрактные единицы, независимые одинаковые участки. Добейся заполнения половины мест и сравни несколько значений Kd.|Arbitrary units and independent identical sites. Reach half occupancy at several values of Kd.",0);
  model("93.25", "E = Emax · C / (C + 4)", "C", 36, "Emax", 100, (c,m)=>m*c/(c+4), "Модель с нулевым исходным эффектом. Сравни пределы ответа при постоянной EC50 = 4. Здесь нет лекарственных доз.|A zero-baseline model. Compare response ceilings with fixed EC50 = 4. These are not drug doses.",0,20);
  model("95.12", "ΔV = F − L", "F", 20, "L", 20, (f,l)=>f-l, "Условная модель баланса. F единиц жидкости поступает, L удаляется за один шаг. Найди область накопления.|Model balance. F units of fluid enter and L leave per step. Find the region of accumulation.",0,0);
  model("96.11", "Gₙ = N(100 − 2A) / 2", "A, %", 50, "N", 10, (a,n)=>(50-a)*n, "Двуцепочечная ДНК из 100N оснований. График показывает число гуанинов при доле аденина A %. Доля G в процентах умножается на N.|Double-stranded DNA with 100N bases. The graph shows guanine count at A% adenine, obtained by multiplying G percentage by N.",0);
  SP.W.uPlot = function (m) {
    const box = SP.wbox(tr("Лаборатория", "Lab") + " · " + m.formula);
    box.classList.add("u-lab");
    box.setAttribute("translate", "no");
    const canvas = el("div", { class: "u-canvas" });
    const output = el("div", { class: "u-result", role: "status" });
    const controls = el("div", { class: "u-controls" });
    const slider = (name, min, max) => {
      const value = el("output");
      const input = el("input", { type: "range", min, max, value: Math.round((min + max)/2), "aria-label": name });
      controls.append(el("label", null, name, value, input));
      input.oninput = () => { value.value = input.value; draw(); };
      value.value = input.value;
      return input;
    };
    const x = slider(m.x, m.min, m.max), p = slider(m.p, m.start, m.limit);
    function draw() {
      const vals = Array.from({ length: m.max-m.min+1 }, (_,i) => m.fn(m.min+i, +p.value));
      const lo = Math.min(0,...vals), hi = Math.max(0,...vals);
      const X = i => 93 + 510*i/(vals.length-1);
      const Y = v => 211 - 172*(v-lo)/(hi-lo || 1);
      const k = +x.value-m.min, y = vals[k];
      const px = X(k), py = Y(y);
      canvas.innerHTML = `<svg viewBox="0 0 640 258" role="img" aria-label="${m.formula}">
        <g font-size="15" font-weight="600" fill="#435574">
        ${[0,.25,.5,.75,1].map(f => {
          const v = lo + f*(hi-lo);
          return hi === lo && f ? "" : `<path d="M92 ${Y(v)}H604" stroke="#d4ddeb"/><text x="84" text-anchor="end" y="${Y(v)+5}">${fmt(v)}</text>`;
        }).join("")}
        <path d="M93 27V211M93 ${Y(0)}H611" fill="none" stroke="#647794" stroke-width="1.5"/>
        <text x="93" y="238" text-anchor="middle">${m.min}</text><text x="603" y="238" text-anchor="middle">${m.max}</text>
        <text x="345" y="238" text-anchor="middle">${m.x}</text>
        <polyline points="${vals.map((v,i)=>X(i)+","+Y(v)).join(" ")}" fill="none" stroke="#4c5fd5" stroke-width="3" stroke-linejoin="round"/>
        ${vals.length<=32?vals.map((v,i)=>`<circle cx="${X(i)}" cy="${Y(v)}" r="3.5" fill="#4c5fd5"/>`).join(""):""}
        <path d="M${px} 211V${py}H93" fill="none" stroke="#087e96" stroke-width="2" stroke-dasharray="4 5"/>
        <circle cx="${px}" cy="${py}" r="7" stroke="white" stroke-width="2" fill="#d6336c"/>
        <text x="${Math.min(580,Math.max(120,px))}" y="${py-13}" text-anchor="middle" fill="#a32055">${fmt(y)}</text></g></svg>`;
      output.replaceChildren(el("b", { text: tr("Результат", "Result") + " ≈ " + fmt(y) }), "  ·  " + assign(m.x,x.value) + ", " + assign(m.p,p.value));
    }
    canvas.onclick = e => {
      const rect = canvas.firstChild.getBoundingClientRect();
      const f = ((e.clientX-rect.left)*640/rect.width-93)/510;
      x.value = Math.round(m.min+f*(m.max-m.min)); x.oninput();
    };
    draw();
    box.append(el("div", { text: local(m.prompt) }), canvas, controls, output,
      el("div", { class: "whint", text: tr("Выбери точку на графике или двигай ползунки. Линия соединяет расчёты для целых значений первого параметра.",
        "Select a point or move the sliders. Lines connect samples at integer values of the first parameter.") }));
    return box;
  };
  SP.higher.lab = l => {
    const model = models.get(keyOf(l));
    for (const workshop of SP.higher.workshops) {
      if (workshop.keys.has(keyOf(l))) return workshop(l);
    }
    return model ? W("uPlot", model) : null;
  };
  SP.higher.practice = l => {
    const m = models.get(keyOf(l));
    if (!m) return null;
    const a = Math.round((m.min+3*m.max)/4), b = keyOf(l) === "42.1" ? 5 : Math.round((3*m.start+m.limit)/4);
    const v = m.fn(a,b);
    return { type: "input", q: tr("Вычисли по формуле из лаборатории", "Calculate as in the lab") + " · " + m.formula +
      " · " + assign(m.x,a) + ", " + assign(m.p,b) + ". " + tr("Ответ числом, при необходимости округли до тысячных.", "Enter a number, rounding to three decimal places if needed."),
      answer: [fmt(v), String(+v.toFixed(3)), String(v)] };
  };


  const art = (key, file, cap) => illustrations.set(key, [file,cap]);
  const film = (key, file, cap) => films.set(key, [file,cap]);
  SP.higher.addFilms = records => {
    for (const [k,[file,caption]] of Object.entries(records)) {
      if (films.has(k)) throw Error("Duplicate film key " + k);
      film(k,file,caption);
    }
  };
  SP.higher.addPictures = raw => {
    for(const line of raw.trim().split(/\r?\n/).filter(Boolean)) {
      const [k,file,ru,en]=line.split("|");
      if (!file || !ru || !en || illustrations.has(k)) throw Error("Check picture " + k);
      art(k,file,ru+"|"+en);
    }
  };
  film("2.15","higher_tangent","Наклон красной касательной меняет знак в вершине параболы. Останови ролик в точке минимума.|The red tangent changes slope sign at the vertex. Pause at the minimum.");
  film("2.4","higher_integral","Прямоугольники по средним точкам приближают площадь под параболой на [0, 1]. Сравни оценку с 1/3.|Midpoint rectangles approximate the area under the parabola on [0, 1]. Compare the estimate with 1/3.");
  film("12.3","higher_rotation","Поворот единичного вектора и график его мнимой части. Когда она максимальна?|A unit vector rotates as its imaginary part is plotted. When is it largest?");
  film("13.4","higher_wave","Следи за красной точкой. Профиль волны движется вправо, а эта точка колеблется по вертикали.|Watch the red dot. The wave travels right while the dot oscillates vertically.");
  film("16.3","higher_heat","Изотерма идеального газа. Объём и давление в условных единицах, движение частиц показано схематично.|Ideal gas isotherm. Volume and pressure in arbitrary units, with schematic particle motion.");
  film("19.3","higher_decay","Начальное число ядер 320. Отметки показывают ожидаемое количество через целые периоды полураспада.|Start with 320 nuclei. Dots show expected counts at whole half-lives.");
  film("29.8","higher_sort","Пузырьковая сортировка. Соседи меняются местами, если левый больше. Подсчитай сравнения за первый проход и за последний.|Bubble sort swaps neighbours when the left one is larger. Count comparisons on the first and last passes.");
  film("41.2","higher_orbit","Звенья длиной 125 и 90 показаны в одном масштабе. Угол θ₁ отсчитывается от оси x, θ₂ — от первого звена. Золотая линия — след конца руки. Радиусы окружностей равны 125 + 90 и 125 − 90. Когда конец ближе всего к внешней границе?|The links of lengths 125 and 90 use the same scale. Angle θ₁ is measured from the x-axis and θ₂ from the first link. Gold traces the tip. The circles have radii 125 + 90 and 125 − 90. When does the tip come closest to the outer circle?");
  film("53.4","higher_feedback","Красная линия — задание r = 1, синяя — выход y. Найди первый пик, на котором y ≈ 1,58. Какой знак имеет ошибка e = r − y? Какая доля полного изменения приходится на превышение?|The red line is the setpoint r = 1 and the blue line is the output y. Locate the first peak, where y ≈ 1.58. What is the sign of the error e = r − y? What fraction of the full change is the overshoot?");
  film("59.2","higher_interest","Синие столбцы — простые проценты, зелёные — сложные. Начальная сумма 100, условная ставка 10 % за период.|Blue bars show simple interest and green bars compound interest. Initial value 100, illustrative rate 10% per period.");
  film("56.2","higher_demand","Красная точка отмечает равновесие при сдвиге спроса. Предложение остаётся прежним.|The red point marks equilibrium as demand shifts. Supply stays fixed.");
  film("91.2","higher_diffusion","Схема перераспределения частиц между одинаковыми объёмами. Числа могут колебаться даже вблизи равновесия.|Schematic redistribution of particles between equal volumes. Counts can fluctuate even near equilibrium.");
  film("8.4","v_pendulum","Наблюдай смену направления скорости в крайних точках маятника.|Watch the pendulum reverse direction at its turning points.");
  film("14.4","v_newton_cradle","Проследи за крайним шариком маятника Ньютона. Между ударами его центр движется по дуге. Если считать шарик материальной точкой, какое расстояние до оси подвеса войдёт в формулу mr²?|Follow an end ball in Newton’s cradle. Its centre travels along an arc between impacts. In a point-mass model, which distance to the suspension axis should be used in mr²?");
  film("17.1","v_lightning","Молния — видимое проявление электрического разряда. Заметь ветвление каналов.|Lightning is a visible discharge. Notice the branching channels.");
  film("20.1","higher_parallax","Наблюдатель движется по орбите. Сравни видимое положение ближней звезды относительно далёких при смене точки наблюдения. Масштаб условный.|The observer moves in orbit. Compare the nearby star’s apparent position against distant stars as the viewpoint changes. Not to scale.");
  film("26.2","v_bear_salmon","Бурый медведь ловит лосося. В какую сторону направить стрелку переноса энергии, если медведь съест рыбу?|A brown bear fishes for salmon. Which way should an arrow showing energy transfer point if the bear eats the fish?");
  film("26.3","v_bee","Пчела посещает цветки. Что получает пчела и какую пользу может получить растение, если насекомое перенесёт пыльцу на другой цветок того же вида?|A bee visits flowers. What does the bee gain, and how might the plant benefit if the bee carries pollen to another flower of the same species?");
  film("27.1","v_volcano","Вулканический материал остывает на поверхности. Вспомни, к какой группе относятся возникающие породы.|Volcanic material cools at the surface. What family of rocks forms?");
  film("27.4","v_glacier","Ледник переносит обломки. Отдели наблюдаемое движение льда от долгосрочного изменения рельефа.|Glaciers transport debris. Distinguish ice motion from long-term landscape change.");
  film("96.3","v_mitosis","Найди момент расхождения сестринских хроматид.|Look for the moment sister chromatids separate.");
  film("102.1","v_cyclosis","Обрати внимание на перемещение содержимого растительной клетки.|Look for movement within the plant cell.");
  film("102.2","v_germination","Прорастание в ускоренной съёмке. В начале роста используются запасные вещества семени.|Germination in time lapse. Early growth uses stored nutrients.");
  art("3.1","rubik","Выбери вершину куба. Из неё выходят три ребра. Сложи векторы вдоль двух рёбер и укажи конец суммы. Куда он переместится при добавлении третьего вектора?|Choose a corner of the cube. Add the vectors along two edges that start there and locate the endpoint of their sum. Where does it move if you add the third edge vector?");
  art("4.3","soap_bubble","Если считать пузырь сферой, его контур в ортогональной проекции будет окружностью. Проведи две непараллельные хорды. Почему серединные перпендикуляры к ним пересекутся в центре?|Model the bubble as a sphere. Its outline in an orthogonal projection is a circle. Draw two non-parallel chords. Why do their perpendicular bisectors meet at the centre?");
  art("13.2","newton","Исаак Ньютон. По второму закону Ньютона ускорение тела постоянной массы пропорционально равнодействующей. Как изменится ускорение при удвоении равнодействующей?|Isaac Newton. By Newton’s second law, the acceleration of an object of constant mass is proportional to the net force. What happens to acceleration if that force doubles?");
  art("15.2","einstein","Альберт Эйнштейн связал энергию кванта света с частотой. В однофотонной модели свет ниже пороговой частоты не выбивает электроны. Какое свойство света нужно изменить, чтобы перейти порог?|Albert Einstein linked the energy of a light quantum to its frequency. In the single-photon model, light below the threshold frequency cannot eject electrons. What property of the light must change to cross that threshold?");
  art("17.4","magnet_lines","Железные опилки выстраиваются вдоль линий магнитного поля. Представь маленькую плоскую рамку там, где поле почти однородно. Как расположить плоскость рамки, чтобы поток стал нулевым?|Iron filings align along magnetic field lines. Imagine a small flat loop where the field is nearly uniform. How should the plane of the loop be oriented for zero flux?");
  art("18.2","rainbow","Разные длины волн преломляются в воде по-разному. Результат виден в радуге.|Different wavelengths refract differently in water, separating the colours of a rainbow.");
  art("19.1","npp","Электростанция преобразует энергию ядерных процессов в электрическую через тепловой цикл.|A nuclear station converts nuclear energy into electricity via a thermal cycle.");
  art("20.2","hubble_deep","На глубоком снимке объекты находятся на разных расстояниях. По блеску нельзя напрямую сравнить светимости.|Objects in a deep field lie at different distances. Apparent brightness alone cannot rank luminosities.");
  art("22.2","salt_crystals","Кристаллы галита состоят из ионов Na⁺ и Cl⁻. Сколько отрицательных ионов уравновешивают заряд десяти положительных? Сократи это отношение до наименьших целых чисел.|Halite crystals contain Na⁺ and Cl⁻ ions. How many negative ions balance the charge of ten positive ions? Reduce the ratio to the smallest whole numbers.");
  art("23.1","hemoglobin","В молекуле гемоглобина взрослого человека четыре полипептидные цепи. Допустим, в каждой цепи учебной модели по 10 остатков. Сколько связей между соседними остатками будет во всех цепях вместе?|Adult human haemoglobin contains four polypeptide chains. Imagine a simplified model with 10 residues in each chain. How many bonds link adjacent residues across all four chains?");
  art("24.1","dna_model","Модель двойной спирали ДНК. Аллели одного гена могут различаться последовательностью оснований. Почему общая форма спирали не позволяет различить такие варианты?|A model of the DNA double helix. Alleles of a gene may differ in their base sequences. Why is the overall shape of the helix insufficient to distinguish them?");
  art("25.1","bacteria","Обрати внимание на форму клеток. Внешнего вида недостаточно для определения вида.|Notice the cell shapes. Appearance alone cannot establish species.");
  art("25.2","yeast","Дрожжи относятся к эукариотам. Размер без масштаба снимка оценивать трудно.|Yeasts are eukaryotes. Size is hard to infer without a scale.");
  art("26.4","lichen","Лишайники могут заселять недавно обнажившуюся породу. Какие наблюдения на одном и том же участке показали бы, что состав сообщества со временем меняется?|Lichens can colonise newly exposed rock. What observations at the same site would show that its community is changing over time?");
  art("27.2","grand_canyon","Проследи границу двух осадочных слоёв вдоль стенки каньона. Какой из них образовался раньше, если слои сохранили исходный порядок? Можно ли по одному снимку узнать их возраст в годах?|Trace the boundary between two sedimentary layers along the canyon wall. If the original order is intact, which formed first? Can this photograph alone tell us their ages in years?");
  art("32.1","eniac","Сравни физическое оборудование ранней ЭВМ с современным понятием процесса.|Contrast the physical equipment of an early computer with the modern concept of a process.");
  art("35.2","motherboard","Системная плата соединяет компоненты, а регистры находятся внутри процессора.|A motherboard connects components. Registers are inside the processor.");
  art("42.2","tower_bridge","Представь вид моста сверху. Какие размеры башен придётся искать на другом виде?|Imagine a top view. Which tower dimensions require another view?");
  art("44.4","bridge_crimea","На мосту видны промежуточные опоры. Теперь представь консоль с заделкой на одном конце и грузом на другом. Как изменится момент у заделки, если груз сдвинуть ближе к ней?|Notice the intermediate supports under the bridge. Now imagine a cantilever fixed at one end with a load at the other. What happens to the moment at the fixed end if the load moves closer to it?");
  art("45.3","malachite","Цвет минерала виден на снимке, а твёрдость требует отдельного измерения.|A photo shows mineral colour. Hardness needs a separate measurement.");
  art("46.4","solar_panels","Для оценки выработки энергии важно знать изменение мощности в течение дня.|Estimating energy generation requires power over the day.");
  art("50.2","hydro_dam","Представь две точки на стенке плотины под водой. Одна находится на глубине 2 м, вторая на глубине 4 м. Как отличаются добавки давления от воды при одинаковой плотности?|Imagine two points on a dam wall, one 2 m below the water surface and the other 4 m below it. How do the pressures due to the water alone compare if its density is uniform?");
  art("51.1","wind_farm","Лопасть встречает поток, зависящий от ветра и её собственного движения.|Flow relative to a blade depends on both wind and blade motion.");
  art("52.1","thermometer","На шкале термометра выбери две соседние подписанные отметки. Раздели разность температур на число промежутков между ними. Почему важно считать именно промежутки?|Pick two adjacent numbered marks on the thermometer. Divide their temperature difference by the number of intervals between them. Why does it matter that you count intervals?");
  art("54.1","extinguisher","Средство защиты и источник опасности играют разные роли при анализе риска.|A protective device and a hazard have different roles in risk analysis.");
  art("57.1","magnitogorsk","На металлургическом комбинате сырьё превращается в готовый прокат. Как в примере с зерном и хлебом, нам понадобится стоимость промежуточных затрат. Что произойдёт при двойном учёте сырья?|At a steelworks, raw materials are turned into rolled steel. As in the example of grain and bread, intermediate inputs matter. What would happen if the raw materials were counted twice?");
  art("63.1","transsib","Вагон-ресторан. Для поставки продуктов учти оформление заказа, перевозку и приёмку.|A dining car. Food supply lead time includes order processing, transport and receipt.");
  art("71.1","duma","На снимке улица Охотный Ряд в Москве. В сером здании с флагом справа работает Государственная Дума, одна из двух палат Федерального Собрания. Как называется другая палата? Проверь состав и полномочия палат по главе 5 Конституции РФ.|This is Okhotny Ryad Street in Moscow. The grey building with the flag on the right houses the State Duma, one of the two chambers of Russia’s Federal Assembly. What is the other chamber called? Consult Chapter 5 of the Russian Constitution to check their composition and powers.");
  art("72.1","lascaux","Наскальный рисунок можно изучать и как материальный объект, и как систему знаков.|A cave painting can be studied both as a physical object and as a system of signs.");
  art("73.1","baptism","Художественная интерпретация события. Сравни задачи художника и летописца.|An artistic interpretation. Compare the aims of a painter and a chronicler.");
  art("73.2","ivan3","Иван III. Сопоставь портрет с текстом Судебника 1497 года. Какой из этих источников поможет выяснить, когда и на каких условиях крестьянин мог сменить землевладельца?|Ivan III. Compare the portrait with the text of the 1497 law code. Which source would help you find out when and under what conditions a peasant could change landowners?");
  art("73.3","peter1","Портрет Петра I. Вспомни два события 1721 года. Какое из них изменило международное положение России, а какое отразило это изменение в титуле правителя?|Portrait of Peter I. Recall two events of 1721. Which one changed Russia’s international position, and which one reflected that change in the ruler’s title?");
  art("73.4","alexander2","Александр II. Какие положения реформы 1861 года пришлось бы искать в документах? Отдельно назови вопросы о личной свободе крестьян и о правах на землю.|Alexander II. Which details of the 1861 reform would you need to look up in written sources? Ask separate questions about peasants’ personal freedom and their rights to land.");
  art("74.2","parthenon","Парфенон на Афинском акрополе. О чём можно судить по облику храма? Какие письменные источники понадобятся, чтобы узнать, кто имел право голоса в собрании?|The Parthenon on the Acropolis in Athens. What can we learn from the temple itself? Which written sources could tell us who was allowed to vote in the Assembly?");
  art("74.4","steam_engine","Паровая машина служила источником механической энергии. Какие условия выбора места для фабрики менялись, когда производство переставало зависеть от водяного колеса?|A steam engine supplied mechanical power. Once a factory no longer relied on a waterwheel, how did that affect the choice of its location?");
  art("81.1","hammurabi","Сопоставь носитель древней правовой записи и современную публикацию закона.|Compare the medium of an ancient legal text with a modern statute publication.");
  art("83.2","duma","Здание Государственной Думы. К какой ветви власти относится парламент?|The State Duma building. Which branch includes parliament?");
  art("90.3","skeleton","Найди плечевую кость, предплечье и кисть. Назови их от проксимального отдела к дистальному.|Locate the upper arm, forearm and hand from proximal to distal.");
  art("90.4","heart.svg","Два круга кровообращения. Камеры правой половины сердца отмечены синим, левой — красным. 1 и 3 — предсердия, 2 и 4 — желудочки. Вверху лёгкие, внизу остальные органы.|The two circulatory circuits. Right heart in blue, left heart in red. 1 and 3 are atria, 2 and 4 are ventricles. Lungs above, other organs below.");
  art("91.4","neuron","У нервной клетки видны отростки. Вспомни, что должно произойти в химическом синапсе, чтобы сигнал перешёл к другой клетке. Какие детали этого процесса слишком малы для такого снимка?|Locate the processes extending from the nerve cell. What must happen at a chemical synapse for a signal to reach the next cell? Which details are too small to see in this image?");
  art("92.1","skin_histology","На срезе кожи найди участок с плотно расположенными клетками и участок с заметным межклеточным матриксом. Проведи мысленную границу между ними и объясни свой выбор.|Find an area of tightly packed cells and an area with noticeable extracellular matrix in this section of skin. Trace the boundary between them and explain your choice.");
  art("94.2","blood_cells","Клетки крови выполняют разные функции. Иммунная защита связана с лейкоцитами.|Blood cells perform different roles. White cells take part in immune defence.");
  art("96.1","cells_micro","Клетки красного лука под микроскопом. Не все органеллы различимы в световой микроскоп.|Red onion cells under a microscope. Some organelles are too small for light microscopy.");
  art("96.2","dna_model","Историческая модель ДНК. Представь, как пары оснований соединяют две цепи.|A historical model of DNA. Visualise how base pairs connect the two strands.");
  art("100.2","em_xray","На рентгенограмме кисти изображение кольца накладывается на изображение пальца. Можно ли по одной проекции определить точную глубину каждого предмета вдоль луча?|On this hand radiograph the ring overlaps the image of a finger. Can a single projection show the exact depth of each object along the beam?");
  art("101.3","lab_glassware","Объём раствора входит в знаменатель выражения для молярной концентрации.|Solution volume is the denominator of molar concentration.");
  art("101.4","water_model","В модели воды найди атом кислорода и два атома водорода. Сколько атомов каждого элемента должно быть слева в уравнении реакции, если справа образовались только две молекулы воды?|Locate the oxygen atom and the two hydrogen atoms in the water model. If the products are exactly two water molecules, how many atoms of each element must be on the reactant side?");
  art("102.3","darwin","Чарльз Дарвин. Подумай, какие признаки могут передаваться потомству.|Charles Darwin. Which traits might be inherited?");
  art("102.4","coral","Рассмотри риф и мысленно раздели его компоненты на живые и неживые. Как изменение прозрачности воды может повлиять на количество света, достигающего дна?|Examine the reef and separate its living and non-living components. How might a change in water clarity affect the amount of light reaching the seabed?");
  SP.higher.media = l => {
    const k = keyOf(l);
    const blocks=[];
    if (illustrations.has(k)) {
      const [id, caption] = illustrations.get(k);
      blocks.push(id.endsWith(".svg") ? IMG("img/higher/" + id, local(caption),"Spectrum") :
        IMG((id.startsWith("globe/") ? "img/" : "img/photo/") + id + ".jpg", local(caption)));
    }
    if (films.has(k)) {
      const [id, caption] = films.get(k);
      const title = id.startsWith("higher_") ? tr("Учебная анимация", "Animated model") : tr("Видео к уроку", "Lesson video");
      const video = VIDEO("media/video/" + id + ".webm", title, local(caption));
      if (id.startsWith("higher_")) video.o.cap += " · Spectrum";
      blocks.push(video);
    }
    return blocks;
  };
  SP.higher.label = l => {
    if(l.control)return tr("Повторение раздела","Module review");
    const key = keyOf(l);
    const parts = [];
    if (l.id==="31") parts.push(tr("Введение", "Introduction"));
    const studio=SP.higher.studioLabel?.(key);
    if(studio)parts.push(studio);
    if (SP.higher.boards?.has(key)) parts.push(tr("Разбор по шагам", "Walkthrough"));
    if (SP.higher.atlas?.has(key)) parts.push(tr("Атлас", "Atlas"));
    if (models.has(key)) parts.push(tr("Лаборатория", "Lab"));
    if (SP.higher.workshops.some(w => w.keys.has(key))) parts.push(tr("Практикум", "Workshop"));
    if (films.has(key)) parts.push(tr("Видео", "Video"));
    if (illustrations.has(key)) parts.push(tr("Иллюстрация", "Illustration"));
    if (SP.higher.figure?.(l)) parts.push(tr("Схема", "Diagram"));
    return parts.join(" · ") || tr("Разбор примера", "Worked example");
  };
})();
