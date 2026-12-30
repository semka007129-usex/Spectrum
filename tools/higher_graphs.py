"""Short silent films for Spectrum: graph reading and parametric geometry.
Run from the root with Python, Pillow and ffmpeg. All units in the captions
refer to the model shown, not observations. One optional argument selects a key."""
from math import cos, sin, sqrt, exp, log, pi, asin, atan, factorial, floor
from pathlib import Path
import subprocess, sys, json
from PIL import Image, ImageDraw
import higher_motion as m

RATE=15
entries={}
def graph(key,title,domain,fn,ru,en,axis="x",out="y",style="line"):
    assert key not in entries
    entries[key]=(title,domain,fn,ru+"|"+en,axis,out,style)
def plane(key,title,turns,fn,ru,en):
    graph(key,title,(0,turns),fn,ru,en,"t","y","plane")

graph("1.17","y = x²     •     y = x³",(-1.5,1.5),lambda x:(x*x,x**3),"Сравни значения синей и зелёной кривых в точках −1 и 1. Какая из функций чётная?","Compare blue and green at −1 and 1. Which function is even?")
graph("1.18","y = sin x    •    T = 2π",(0,4*pi),sin,"Две полные волны. Сравни высоту точки после сдвига аргумента на 2π.","Two complete waves. Compare the height after shifting the argument by 2π.")
graph("1.19","y = x²    •    y = (x − 2)² + 1",(-1,3),lambda x:(x*x,(x-2)**2+1),"Найди вершину каждой параболы. Определи сдвиг по обеим осям.","Find each vertex and the shift along each axis.")
plane("1.21","x = cos t        y = sin t",2*pi,lambda a:(cos(a),sin(a)),"Отметь моменты, когда точка на единичной окружности пересекает оси. Аргумент в радианах.","Watch the unit circle point cross the axes. The angle is in radians.")
graph("1.24","sin x    •    sin 2x",(0,2*pi),lambda x:(sin(x),sin(2*x)),"Сколько периодов у каждой кривой на отрезке от 0 до 2π?","Count periods of each curve from 0 to 2π.")
graph("1.30","P(1, 2)     Q(5, 10)     y = 2x",(1,5),lambda x:2*x,"Останови маркер в середине отрезка и проверь линейную интерполяцию между P и Q.","Pause halfway along the segment and check linear interpolation between P and Q.")
graph("2.5","a(n) = 1/n",(1,25),lambda n:1/n,"Проследи за приближением членов последовательности к нулю. Заметь, что ни один из показанных членов не равен нулю.","Trace successive terms towards zero. None of the terms shown is zero.","n","a","points")
graph("2.6","−x²    •    x² sin(1/x)    •    x²",(-1,1),lambda x:(-x*x, x*x*sin(1/x) if x else 0,x*x),"Средняя функция в нуле продолжена значением 0. Посмотри, как сближаются ограничивающие параболы.","The middle function is extended by 0 at the origin. Watch its two bounds meet.")
graph("2.12","f(x) = sin(x²)    •    f'(x) = 2x cos(x²)",(0,3),lambda x:(sin(x*x),2*x*cos(x*x)),"Когда синяя кривая меняет направление, зелёная производная проходит через ноль. Найди первый такой момент.","When the blue curve reverses direction the green derivative crosses zero. Locate the first such point.")
graph("2.17","f(x) = x³ − 3x    •    f'(x) = 3x² − 3",(-2,2),lambda x:(x**3-3*x,3*x*x-3),"Синяя функция возрастает там, где зелёная производная положительна. Укажи два интервала.","The blue function rises where the green derivative is positive. Locate two intervals.")
graph("2.18","y = x³    •    y'' = 6x",(-2,2),lambda x:(x**3,6*x),"В нуле меняются знак второй производной и направление изгиба кубической параболы.","At zero the second derivative changes sign and the cubic changes concavity.")
graph("2.20","F(x) = x² + C     •     C = 0, 2, 4",(-2,2),lambda x:(x*x,x*x+2,x*x+4),"Три первообразные для 2x. Почему расстояние по вертикали между соседними кривыми постоянно?","Three antiderivatives of 2x. Why is the vertical distance between neighbouring curves constant?")
graph("2.23","y = x    •    y = x²",(0,1),lambda x:(x,x*x),"Вертикальный отрезок показывает высоту полоски между кривыми. Где она максимальна?","The vertical segment spans the gap between the curves. Where is it longest?")
graph("2.27","sin x    •    x    •    x − x³/6",(-2,2),lambda x:(sin(x),x,x-x**3/6),"Сравни синус с приближениями первой и третьей степени вблизи нуля и у краёв.","Compare sine with its first- and third-degree approximations near zero and at the edges.")
plane("3.6","v(t) = (t − 2) · (1, 0.5)",4,lambda t:(t-2,(t-2)*.5),"Маркер — конец вектора. Когда числовой множитель меняет знак, направление обращается.","The marker is the vector tip. Direction reverses as the scalar changes sign.")
plane("3.21","v = (3, 4)      u = v / 5",1,lambda t:(3*(1-.8*t),4*(1-.8*t)),"Длина уменьшается с 5 до 1. Направление сохраняется, в конце показан единичный вектор.","Length falls from 5 to 1 without a direction change. The final vector has unit length.")
plane("3.23","v = (3, 4)    →    (3, 0)",1,lambda t:(3,4*(1-t)),"Конец вектора движется перпендикулярно оси x к концу его ортогональной проекции.","The tip moves perpendicular to the x axis until it reaches its orthogonal projection.")
graph("3.30","Q(x, 1) = x² + 1    •    x² − 1",(-2,2),lambda x:(x*x+1,x*x-1),"Два сечения квадратичных форм x² + y² и x² − y² при y = 1. Где знак различается?","Two sections of x² + y² and x² − y² at y = 1. Where do the signs differ?")
plane("4.6","A = (−3, −2)      B = (3, 4)",1,lambda t:(6*t-3,6*t-2),"При t = 0,5 маркер находится на одинаковом расстоянии от A и B. Найди его координаты.","At t = 0.5 the point lies halfway from A to B. Read its coordinates.")
plane("4.8","r = 0.4t     •     x = r cos t,  y = r sin t",4*pi,lambda t:(.4*t*cos(t),.4*t*sin(t)),"Угол и радиус одновременно растут. Проследи, как полярная запись задаёт спираль.","Angle and radius increase together. Watch polar coordinates trace a spiral.")
graph("4.12","y = 2x − 1    •    y = 5 − x",(0,4),lambda x:(2*x-1,5-x),"Найди общий набор координат двух прямых. Сравни показания при x = 2.","Locate the shared point of the two lines. Compare values at x = 2.")
graph("4.13","y = 0.5x + 1    •    y = 0.5x − 2",(-4,4),lambda x:(.5*x+1,.5*x-2),"Наклоны равны. Проследи, как сохраняется вертикальная разность значений.","The slopes agree. Track the constant vertical difference.")
plane("4.16","x = 4 cos t     y = 2 sin t",2*pi,lambda t:(4*cos(t),2*sin(t)),"Точка обходит эллипс. Найди его большую и малую полуоси.","The marker traces an ellipse. Read both semiaxis lengths.")
graph("4.19","y = √(1 + x²)    •    y = x    •    y = −x",(-4,4),lambda x:(sqrt(1+x*x),x,-x),"Верхняя ветвь гиперболы y² − x² = 1 и две асимптоты. Где расстояние до ближайшей прямой меньше?","Upper branch of y² − x² = 1 and both asymptotes. Where is the distance to the nearer line smaller?")
graph("5.30","y = ceil(n / 3)",(1,18),lambda n:(n+2)//3,"По три билета в наборе. Следи за числом наборов при росте числа билетов. Последний набор бывает неполным.","Three tickets per pack. Watch the pack count change as tickets are added. The last pack may be partial.","n","y","points")
graph("6.16","F(x) = P(X ≤ x)    •    X = 1, 2, 3, 4",(0,5),lambda x:min(4,floor(x))/4,"Четыре равновероятных исхода. Каждая ступенька прибавляет вероятность одного исхода.","Four equally likely outcomes. Each step adds the probability of one outcome.","x","F","step")
graph("6.21","P(X = k)     •     n = 12,  p = 0.5",(0,12),lambda k:factorial(12)/factorial(k)/factorial(12-k)/4096,"Число успехов в 12 независимых испытаниях. Найди ось симметрии распределения.","Successes in 12 independent trials. Find the distribution’s axis of symmetry.","k","P","points")
graph("6.23","P(X = k) = exp(−4) · 4^k / k!",(0,14),lambda k:exp(-4)*4**k/factorial(k),"Распределение Пуассона со средним 4. Найди два одинаковых наибольших значения вероятности.","A Poisson distribution with mean 4. Find two equal largest probabilities.","k","P","points")
graph("6.24","P(T > t) = exp(−0.5t)",(0,10),lambda x:exp(-.5*x),"Вероятность ждать дольше t в экспоненциальной модели. Сравни доли на двух равных интервалах.","Probability of waiting longer than t in an exponential model. Compare ratios over two equal intervals.","t","P")
graph("7.2","1, 2, 3, 4, x     •     (10 + x)/5    •    3",(4,24),lambda x:((10+x)/5,3),"Синим показано среднее пяти чисел, зелёным — медиана. Меняется только крайнее справа наблюдение.","Blue is the mean of five values, green is the median. Only the largest value changes.")
graph("7.22","SE = 6 / √n",(1,64),lambda x:6/sqrt(x),"Модель независимых наблюдений со стандартным отклонением 6. Сравни ошибки среднего при n = 4 и n = 16.","Independent observations with standard deviation 6. Compare standard errors at n = 4 and n = 16.","n","SE","points")
graph("8.6","y' = 2x      •     C = −3, 0, 3",(-2.5,2.5),lambda x:(x*x-3,x*x,x*x+3),"У семейства решений y = x² + C при каждом x одинаковый наклон. Сравни начальные условия.","Members of y = x² + C have the same slope for each x. Compare initial values.")
plane("8.26","x' = v     v' = −x     •     (x, v)",2*pi,lambda t:(cos(t),-sin(t)),"По горизонтали координата, по вертикали скорость. Определи направление движения по фазовой траектории.","Position is horizontal, velocity vertical. Find the direction around the phase portrait.")
graph("8.28","N(t) = 100 / (1 + 9 exp(−t))",(0,8),lambda t:100/(1+9*exp(-t)),"Логистический рост при ёмкости 100. На каком уровне наклон становится наибольшим?","Logistic growth with capacity 100. At what level is the slope largest?","t","N")
graph("8.29","T(t) = 20 + 60 exp(−0.5t)",(0,10),lambda x:(20+60*exp(-.5*x),20),"Температура тела приближается к температуре среды. Сравни изменения за первую и последнюю единицы времени.","Body temperature approaches ambient temperature. Compare the first and last time units.","t","T")
graph("10.12","x(n + 1) = 0.5 x(n) + 1    •    x(0) = 10",(0,10),lambda n:2+8*.5**n,"Следующий член вдвое ближе к неподвижной точке 2. Проверь по первым трём отсчётам.","Each term halves the distance to the fixed point 2. Check the first three readings.","n","x","points")
graph("10.22","y = x²    •    h = 1",(-2,2),lambda x:(x*x,floor(x)**2+(x-floor(x))*(2*floor(x)+1)),"Зелёные отрезки соединяют точки параболы с целыми абсциссами. Где ошибка интерполяции равна нулю?","Green segments connect points on the parabola with integer x. Where is interpolation error zero?")
graph("10.28","y' = y    •    y(0) = 1    •    h = 0.25",(0,2),lambda x:(exp(x),1.25**floor(4*x)*(1+x-floor(4*x)/4)),"Синим показано точное решение, зелёным — ломаная явного метода Эйлера. Как меняется разрыв?","Blue is the exact solution and green the explicit Euler polygon. How does the gap change?")
plane("12.5","z(t) = (2t − 3) + i(t − 2)",3,lambda t:(2*t-3,t-2),"Ось x показывает действительную часть, y — мнимую. В какой момент число становится действительным?","The x axis is real, y imaginary. When is the number real?")
plane("12.10","exp(−it) = cos t − i sin t",2*pi,lambda t:(cos(t),-sin(t)),"Проследи за модулем экспоненты при чисто мнимом аргументе. Сравни точки при 0 и π.","Track the modulus for a purely imaginary exponent. Compare the points at 0 and π.")
plane("12.12","(2 exp(it))² = 4 exp(2it)",2*pi,lambda t:(4*cos(2*t),4*sin(2*t)),"При возведении в квадрат угол удваивается. Сколько оборотов видно за один оборот исходного числа?","Squaring doubles the angle. Count the turns during one rotation of the original number.")

graph("13.8","s = 0.5at²     •     a = 1, 2, 3",(0,5),lambda t:(.5*t*t,t*t,1.5*t*t),"Из состояния покоя три тела движутся с разными постоянными ускорениями. Сравни пути за одинаковое время.","Three bodies start at rest with different constant accelerations. Compare distances over the same time.","t","s")
graph("13.9","h = 45 − 5t²     •     g ≈ 10 m/s²",(0,3),lambda t:45-5*t*t,"Высота в метрах при свободном падении из состояния покоя без сопротивления воздуха. Сравни первую и третью секунды.","Height in metres for free fall from rest without drag. Compare the first second with the third.","t","h")
graph("13.12","F = kx     •     k = 20, 40 N/m",(0,.3),lambda x:(20*x,40*x),"Модуль упругой силы в ньютонах при удлинении x в метрах. Какая из двух пружин жёстче?","Elastic force magnitude in newtons against extension in metres. Which spring is stiffer?","x","F")
graph("13.18","E = mv²/2     •     m = 2 kg",(0,6),lambda v:v*v,"Кинетическая энергия в джоулях при скорости в м/с. Во сколько раз она вырастет при удвоении скорости?","Energy in joules versus speed in m/s. How does doubling speed change kinetic energy?","v","E")
graph("13.24","v = Q / A      •     Q = 12",(1,6),lambda A:12/A,"Неизменный объёмный расход несжимаемой жидкости. Как меняется средняя скорость при расширении сечения?","Fixed volume flow of an incompressible fluid. How does mean speed vary with cross-section?","A","v")
graph("13.26","sin(2πt)    •    sin(4πt)",(0,2),lambda t:(sin(2*pi*t),sin(4*pi*t)),"Два сигнала за две секунды. Подсчитай полные колебания и сравни частоты.","Two signals over two seconds. Count full oscillations and compare frequencies.","t","y")
graph("13.27","x = A cos t     •     A = 1, 2, 3",(0,2*pi),lambda t:(cos(t),2*cos(t),3*cos(t)),"Сравни три смещения в крайних положениях и при прохождении положения равновесия.","Compare three displacements at their extremes and at equilibrium.","t","x")
graph("13.30","I = P / (4πr²)     •     P = 40π",(1,5),lambda r:10/(r*r),"Сферическая волна без потерь. Сравни интенсивности на расстояниях 1, 2 и 4 от источника.","Lossless spherical wave. Compare intensities at distances 1, 2 and 4.","r","I")
plane("14.6","x = 4t       y = 10t − 5t²",2,lambda t:(4*t,10*t-5*t*t),"Траектория без сопротивления при постоянном ускорении вниз. Найди момент достижения вершины.","Trajectory under constant downward acceleration without drag. Find the time of maximum height.")
plane("14.13","x = t − sin t − π       y = 1 − cos t",2*pi,lambda t:(t-sin(t)-pi,1-cos(t)),"Относительно середины пути отмечена точка обода колеса единичного радиуса. За один оборот без скольжения она описывает арку циклоиды.","Rim point of a unit wheel relative to the midpoint of the path. One turn without slipping traces a cycloid arch.")
graph("14.23","ω = L / I      •      L = 6",(1,6),lambda i:6/i,"Сохраняется момент импульса относительно оси. Сравни угловые скорости при разных моментах инерции.","Angular momentum about the axis is constant. Compare angular speeds as inertia changes.","I","ω")
graph("14.24","E = Iω² / 2      •      I = 1, 3",(0,4),lambda x:(.5*x*x,1.5*x*x),"Сравни энергию вращения двух тел при одной угловой скорости.","Compare rotational energies of two bodies at the same angular speed.","ω","E")
graph("15.3","λ = h / p     •     λ/λ₀ = 1 / (p/p₀)",(.5,4),lambda x:1/x,"По горизонтали относительный импульс, по вертикали относительная длина волны де Бройля. Сравни два произведения.","Relative momentum horizontally and relative de Broglie wavelength vertically. Compare products for two points.","p/p₀","λ/λ₀")
graph("15.20","ψ / A = sin(πx/L)    •    sin(2πx/L)",(0,1),lambda x:(sin(pi*x),sin(2*pi*x)),"Волновые функции в бесконечно глубокой одномерной яме показаны без нормировочного множителя. Обрати внимание на стенки.","Two wave functions in a one-dimensional infinite well without the normalisation factor. Check both walls.","x/L","ψ")
graph("15.21","E(n) / E(1) = n²",(1,8),lambda n:n*n,"Энергии уровней в одномерной бесконечной яме. Как меняется промежуток между соседними уровнями?","Levels of a one-dimensional infinite well. How does adjacent level spacing change?","n","E/E₁","points")
graph("15.22","ψ / A = sin(4πx/L)",(0,1),lambda x:sin(4*pi*x),"Четвёртое состояние в одномерном бесконечном ящике. Подсчитай внутренние нули, исключив стенки.","Fourth state in a one-dimensional infinite well. Count the internal zeros, excluding the walls.","x/L","ψ")
graph("16.11","p/p₀ = T/T₀      •      V = const",(.5,2),lambda x:x,"Изохора для фиксированного количества идеального газа. Обе величины даны относительно начальных значений, температура абсолютная.","Constant volume for a fixed amount of ideal gas. Both ratios refer to initial values, using absolute temperature.","T/T₀","p/p₀")
graph("16.12","V = nRT / p      •      nR / p = 0.1",(200,400),lambda t:.1*t,"В модели постоянного давления температура дана в кельвинах. Во сколько раз растёт объём от 200 до 400 К?","Constant pressure model with temperature in kelvin. By what factor does volume grow from 200 to 400 K?","T","V")
graph("16.16","T₁ = 50 + 30 exp(−t)    •    T₂ = 50 − 30 exp(−t)",(0,5),lambda t:(50+30*exp(-t),50-30*exp(-t)),"Два тела с равными постоянными теплоёмкостями обмениваются теплом без потерь. Температуры в °C, время условное.","Two bodies of equal constant heat capacity exchange heat without loss. Temperatures in °C, arbitrary time units.","t","T")
graph("16.28","η = 1 − 300 / T      •      T ≥ 300 K",(300,900),lambda T:1-300/T,"Идеальный цикл Карно. Температура холодильника 300 К. Останови ролик на КПД 0,5.","Ideal Carnot cycle with a 300 K cold reservoir. Pause at efficiency 0.5.","T","η")
graph("17.7","F / F₀ = (r₀/r)²",(.5,3),lambda x:1/(x*x),"Заряды постоянны. По горизонтали расстояние в единицах r₀, по вертикали модуль силы относительно F₀.","Fixed charges. Horizontal axis is separation in units of r₀ and vertical axis is force magnitude relative to F₀.","r/r₀","F/F₀")
graph("17.14","W = CU² / 2      •      C = 2 µF",(0,5),lambda x:x*x,"Энергия конденсатора в микроджоулях. Напряжение задано в вольтах. Сравни 2 и 4 В.","Capacitor energy in microjoules versus voltage in volts. Compare 2 and 4 V.","U","W")
graph("17.24","Φ / (BS) = cos θ",(0,pi),cos,"Угол в радианах между нормалью и полем. Проследи смену знака потока при переходе через π/2.","Angle in radians between the normal and the field. Observe the flux sign change at π/2.","θ","Φ/BS")
graph("17.28","U / U₀ = 1 − exp(−t/RC)",(0,5),lambda x:1-exp(-x),"Зарядка из нулевого состояния от источника постоянного напряжения. Сравни относительный уровень через одну и три постоянные времени.","Charging from zero at fixed supply voltage. Compare the fraction after one and three time constants.","t/RC","U/U₀")
graph("18.7","sin θ₂ = sin θ₁ / 1.5",(0,85),lambda x:(x,asin(sin(x*pi/180)/1.5)*180/pi),"Переход из среды с показателем 1 в среду с показателем 1,5. Синий угол падения и зелёный угол преломления измерены в градусах от нормали.","From index 1 to 1.5. Blue incidence angle and green refraction angle in degrees, measured from the normal.","θ₁","θ")
graph("18.10","b = af / (a − f)     •     f = 2",(2.5,10),lambda a:2*a/(a-2),"Собирающая линза. Для действительного изображения проследи, куда уходит расстояние b при приближении предмета к фокусу. Читай график справа налево.","Converging lens forming a real image. Read the curve towards smaller a to follow the object approaching the focus.","a","b")
graph("18.17","sin x    •    sin(x + π/2)    •    sin(x + π)",(0,2*pi),lambda x:(sin(x),cos(x),-sin(x)),"Одинаковая частота при трёх начальных фазах. Какие две волны всё время находятся в противофазе?","Equal frequency and three initial phases. Which two waves stay in antiphase?")
graph("18.24","I / I₀ = cos² θ",(0,pi),lambda a:cos(a)**2,"Закон Малюса для линейно поляризованного света. Сравни относительную интенсивность при 0, π/4 и π/2.","Malus’s law for linearly polarised light. Compare relative intensity at 0, π/4 and π/2.","θ","I/I₀")
graph("19.22","P = exp(−λt)      •      λ = 0.25, 1",(0,8),lambda t:(exp(-.25*t),exp(-t)),"Вероятность того, что ядро ещё не распалось. Как постоянная распада меняет крутизну кривой?","Probability a nucleus has not yet decayed. Compare two decay constants.","t","P")
graph("19.23","N₁ = 100 exp(−t)    •    N₂ = 100 − N₁",(0,5),lambda t:(100*exp(-t),100*(1-exp(-t))),"Модель со стабильным дочерним ядром без исходных дочерних ядер. Сумма ожидаемых чисел остаётся постоянной.","Model with stable daughter nuclei and none initially. The sum of expected counts stays constant.","t","N")
graph("20.13","L/L₀ = (T/T₀)⁴     •     R = const",(.5,2),lambda x:x**4,"Сравни светимости двух сфер одного радиуса в модели чёрного тела при удвоении абсолютной температуры.","Compare luminosities of equal-radius blackbody spheres as absolute temperature doubles.","T/T₀","L/L₀")
plane("20.15","e = 0.6     •     x = 5(cos t − e)    y = 4 sin t",2*pi,lambda a:(5*(cos(a)-.6),4*sin(a)),"Фокус с центральным телом в начале координат. Здесь t — параметр эллипса, а не физическое время. Сравни наименьшее и наибольшее расстояния.","The central body is at the focus at the origin. Here t is an ellipse parameter, not physical time. Compare minimum and maximum distances.")
graph("20.17","T² = a³     •     T = a^(3/2)",(.25,4),lambda x:x**1.5,"Малые тела вокруг Солнца. В приближённой модели большая полуось в астрономических единицах, период в годах.","Small bodies orbiting the Sun. Approximate model in astronomical units and years.","a","T")
graph("20.19","ΔF / F = (r/R)²",(0,.2),lambda x:x*x,"Приближение однородного диска звезды при полном наложении планеты. Как зависит относительный спад потока от отношения радиусов?","Uniform stellar disc with the planet fully in front. Compare fractional flux loss to the radius ratio.","r/R","ΔF/F")
graph("24.26","p²     •     2p(1 − p)     •     (1 − p)²",(0,1),lambda p:(p*p,2*p*(1-p),(1-p)**2),"Модель Харди — Вайнберга для двух аллелей. Найди максимум зелёной кривой частоты гетерозигот.","Hardy–Weinberg model for two alleles. Locate the maximum of the green heterozygote-frequency curve.","p","f")
graph("26.12","N = K / (1 + 4 exp(−t))    •    K = 50",(0,6),lambda t:(50/(1+4*exp(-t)),50),"Модель популяции при постоянной ёмкости среды K. Посмотри, как замедляется рост.","Population model with fixed carrying capacity K. Watch growth slow down.","t","N")
graph("38.14","L(w) = (w − 3)²     •     w(n) = 3 + 4 · 0.6^n",(0,10),lambda n:16*.6**(2*n),"Показано значение потерь после каждого шага градиентного спуска из w = 7 с шагом 0,2. Значения w задаёт формула сверху.","Loss after each gradient descent step starting at w = 7 with learning rate 0.2. The formula above gives w.","n","L","points")
plane("39.15","x = 2 cos t − sin t     •     y = 2 sin t + cos t",pi,lambda t:(2*cos(t)-sin(t),2*sin(t)+cos(t)),"Поворот точки (2, 1) вокруг начала координат на пол-оборота. Где окажется точка?","Rotate (2, 1) through half a turn around the origin. Predict the endpoint.")
graph("39.22","h = fH / z      •     fH = 120",(1,10),lambda z:120/z,"Высота проекции h при росте глубины z. Объект не меняет своего размера и параллелен плоскости кадра.","Projected height h as depth z increases. Object size is fixed, parallel to the image plane.","z","h")
graph("44.24","δ = FL³ / (3EI)     •     F/(3EI) = 0.01 mm/m³",(0,5),lambda l:.01*l**3,"При неизменной поперечной силе на конце консоли длина L дана в метрах, прогиб δ в миллиметрах. Сравни прогибы при L = 2 м и L = 4 м.","A cantilever carries a constant transverse tip load. Length L is in metres and deflection δ in millimetres. Compare deflections at L = 2 m and L = 4 m.","L (m)","δ (mm)")
graph("46.22","sin t     •     sin(t − π/3)",(0,4*pi),lambda t:(sin(t),sin(t-pi/3)),"Зелёный сигнал отстаёт от синего. Сравни положения соседних максимумов двух сигналов.","Green lags blue. Compare neighbouring peaks of the two signals.","t","u")
graph("47.19","u = 3 sin t     •     −2 ≤ v ≤ 2",(0,4*pi),lambda t:(3*sin(t),min(2,max(-2,3*sin(t)))),"Синяя синусоида ограничена на уровнях −2 и 2. Где форма выходного сигнала отличается от исходной?","Blue sine wave clipped at −2 and 2. Where does the output differ from the input?","t","u")
graph("50.21","v = 1 − x²     •     x = r / R",(-1,1),lambda x:1-x*x,"Нормированный профиль установившегося ламинарного течения в круглой трубе. Здесь r — координата вдоль диаметра от оси со знаком.","Normalised fully developed laminar flow in a circular pipe. Here r is signed position across the diameter from the axis.","x","v")
graph("53.19","y = exp(−0.3t) sin(3t)",(0,10),lambda t:exp(-.3*t)*sin(3*t),"Затухающие колебания. Сравни два соседних положительных пика.","Damped oscillation. Compare two successive positive peaks.","t","y")
graph("56.17","AC = 24/Q + 3",(1,16),lambda q:24/q+3,"Постоянные издержки 24, переменные на единицу 3. Почему средние издержки не падают ниже 3?","Fixed cost 24, variable cost per unit 3. Why does average cost stay above 3?","Q","AC")
graph("59.3","PV = 100 / 1.1^n",(0,10),lambda n:100/1.1**n,"Условная ставка дисконтирования 10 % за период. Сравни приведённую стоимость платежа 100 для разных сроков.","Illustrative discount rate 10% per period. Compare the present value of a payment of 100 for different dates.","n","PV","points")
graph("64.19","y = 4x − x²     •     y = 4",(0,4),lambda x:(4*x-x*x,4),"Квадратичная модель. Найди максимум и две точки с одним значением отклика по разные стороны вершины.","Quadratic model. Find the maximum and equal responses on either side of the vertex.")
graph("91.24","Q = ΔP / R     •     ΔP = 12",(1,8),lambda r:12/r,"Перепад давлений фиксирован. Проверь поток при значениях сопротивления 3 и 6. Условные единицы.","Fixed pressure difference. Compare flow at resistance 3 and 6. Arbitrary units.","R","Q")
graph("93.18","A(n) = 100 · 0.8^n",(0,10),lambda n:100*.8**n,"Первый порядок в учебной модели. После каждого шага остаётся 80 % предыдущего количества.","First-order model. Each step retains 80% of the previous amount.","n","A","points")
graph("93.26","E = 80C / (C + 4)",(0,24),lambda x:80*x/(x+4),"Условная модель с максимумом 80 и нулевым фоном. При какой концентрации ответ равен 40?","Illustrative model with ceiling 80 and zero baseline. Which concentration gives response 40?","C","E")
graph("100.12","M / M₀ = 1 − exp(−t/T₁)",(0,5),lambda t:1-exp(-t),"Продольное восстановление от нулевого начального значения. Отметь долю равновесной намагниченности при t = T₁.","Longitudinal recovery starting at zero. Read the fraction of equilibrium magnetisation at t = T₁.","t/T₁","M/M₀")
graph("100.13","M / M₀ = exp(−t/T₂)",(0,5),lambda t:exp(-t),"Идеальный спад поперечной намагниченности. Сравни уровень через T₂ и через два таких интервала.","Ideal transverse magnetisation decay. Compare levels after one and two T₂ intervals.","t/T₂","M/M₀")


def short(x):
    return f"{x:.3f}".rstrip("0").rstrip(".") if abs(x)>=0.0005 else "0"

def render(key,entry):
    title,(a,b),fn,caption,axis,out,kind=entry
    path=Path(f"web/media/video/higher_{key.replace('.','_')}.webm")
    if len(sys.argv)>1 and key not in sys.argv[1:]: return
    if len(sys.argv)==1 and path.exists() and path.stat().st_size>0:return
    print(key,flush=True)
    colors=[m.blue,m.teal,"#944caa"]
    samples=round(b-a) if kind=="points" else 360
    def at(v):
        r=fn(v)
        return r if isinstance(r,tuple) else (r,)
    def arg(i):
        return a+i if kind=="points" else a+(b-a)*i/samples
    values=[at(arg(i)) for i in range(samples+1)]
    x0,x1=a,b
    lo=min([0]+[v for row in values for v in row])
    hi=max([0]+[v for row in values for v in row])
    if kind=="plane":
        span=max(abs(lo),abs(hi),1)*1.12
        lo,hi=-span,span
        x0,x1=-span*2.15,span*2.15
    def X(x):return 400+(x-(x1+x0)/2)*(516 if kind=="plane" else 604)/(x1-x0)
    def Y(y):return 189-(y-(lo+hi)/2)*240/(hi-lo)
    def pos(i,k=0):
        return (X(values[i][0]),Y(values[i][1])) if kind=="plane" else (X(arg(i)),Y(values[i][k]))
    bg=Image.new("RGB",(m.W*m.S,m.H*m.S),"#f9fbff")
    m.draw=ImageDraw.Draw(bg)
    m.label(400,29,title,m.ink,22)
    for i in range(5):
        y=lo+i*(hi-lo)/4
        m.line([(93,Y(y)),(719,Y(y))],"#dde2ef",1)
        if kind!="plane":m.label(47,Y(y),short(y),m.ink,15)
        x=x0+(x1-x0)*i/4
        m.line([(X(x),61),(X(x),311)],"#dde2ef",1)
        if kind!="plane":m.label(X(x),330,short(x),m.ink,15)
    zero=X(max(x0,min(x1,0)))
    m.line([(zero,56),(zero,315)],"#8493ad")
    m.line([(90,Y(0)),(730,Y(0))],"#8493ad")
    m.label(754,Y(0),"x" if kind=="plane" else axis,m.ink,17)
    m.label(zero-12,53,out,m.ink,16)
    if kind=="plane":
        for k in (-1,1):
            m.line([(X(k),Y(0)-4),(X(k),Y(0)+4)],m.ink)
    def curve(j,k):
        arr=[pos(i,k) for i in range(j+1)]
        if len(arr)<2:return
        if kind=="step":
            for (x,y),(xx,yy) in zip(arr,arr[1:]):
                m.line([(x,y),(xx,y)],colors[k],3)
                if yy!=y:
                    m.dot(xx,y,4,"white",colors[k]);m.dot(xx,yy,4,colors[k])
        else: m.line(arr,colors[k],3)
    if kind not in ("plane","points"):
        for k in range(len(values[0])):curve(samples,k)
    args=["ffmpeg","-v","error","-y","-f","rawvideo","-pix_fmt","rgb24","-s","800x400","-r",str(RATE),"-i","-","-c:v","libvpx-vp9","-threads","3","-speed","5","-crf","25","-b:v","0","-pix_fmt","yuv420p",str(path)]
    with subprocess.Popen(args,stdin=subprocess.PIPE) as p:
        for i in range(10*RATE):
            u=max(0,min(1,(i-.6*RATE)/(8.7*RATE)))
            if key=="44.24":
                # Hold the two readings requested in the lesson at exactly 2 m and 4 m.
                for start,stop,left,right in ((9,51,0,.4),(51,65,.4,.4),(65,107,.4,.8),(107,121,.8,.8),(121,140,.8,1)):
                    if start<=i<=stop:
                        u=left+(right-left)*(i-start)/(stop-start)
                        break
            j=round(samples*u)
            canvas=bg.copy()
            m.draw=ImageDraw.Draw(canvas)
            x,y=pos(j)
            if kind=="plane":
                curve(j,0)
                m.line([(zero,Y(0)),(x,y)],m.teal,2)
                m.line([(x,Y(0)),(x,y),(zero,y)],"#a0aac4",1)
                m.dot(x,y,7,m.red)
            elif kind=="points":
                for h in range(j+1):
                    xi,yi=pos(h)
                    m.line([(xi,Y(0)),(xi,yi)],"#afc2e8",max(2,min(22,330//samples)))
                    m.dot(xi,yi,5,colors[0] if h<j else m.red)
            else:
                m.line([(x,61),(x,310)],"#d889a3",2)
                for k,v in enumerate(values[j]):m.dot(*pos(j,k),7,colors[k],"white")
            n=len(values[j])
            m.label(400-n*90,367,f"{axis} = {short(arg(j))}",m.red,20)
            for k,v in enumerate(values[j]):
                name=("x","y")[k] if kind=="plane" else out
                m.label(400-n*90+180*(k+1),367,f"{name} ≈ {short(v)}",colors[k],20)
            p.stdin.write(canvas.resize((800,400),Image.Resampling.BILINEAR).tobytes())
    if p.returncode:raise SystemExit(p.returncode)

if __name__=="__main__":
    for key,entry in entries.items():
        render(key,entry)
    records={k:["higher_"+k.replace(".","_"),e[3]] for k,e in entries.items()}
    for name,_ in records.values():
        assert Path(f"web/media/video/{name}.webm").stat().st_size>0
    Path("web/data/higher/films.js").write_text('"use strict";\nSP.higher.addFilms('+json.dumps(records,ensure_ascii=False,indent=2)+');\n',encoding="utf-8")
