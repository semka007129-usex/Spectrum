/* ==========================================================================
   Генераторы заданий для тренажёра (js/trainer.js).
   SP.gen(предмет, [уроки, после которых задание доступно], () => задание)
   Числа случайные, ответ вычисляется тут же — поэтому проверка всегда верная.
   ========================================================================== */
"use strict";

/* ------------------------------ Математика 1–4 ------------------------------ */
SP.gen("math14", ["add"], () => { const a = R(2, 9), b = R(1, 10 - a); return num(generatedPrompt("Calculate: {0} + {1}")`Вычисли: ${a} + ${b}`, a + b); });
SP.gen("math14", ["mental", "column"], () => { const a = R(21, 88), b = R(11, 100 - a); return a + b < 100 ? num(generatedPrompt("Calculate: {0} + {1}")`Вычисли: ${a} + ${b}`, a + b) : num(generatedPrompt("Calculate: {0} − {1}")`Вычисли: ${a + b} − ${b}`, a); });
SP.gen("math14", ["mental", "column"], () => { const a = R(30, 99), b = R(5, a - 5); return num(generatedPrompt("Calculate: {0} − {1}")`Вычисли: ${a} − ${b}`, a - b); });
SP.gen("math14", ["column"], () => { const a = R(18, 79), b = R(11, 100 - a); return num(generatedPrompt("Use column addition: {0} + {1}")`Сложи в столбик: ${a} + ${b}`, a + b); });
SP.gen("math14", ["numbers1000"], () => { const a = R(120, 799), b = R(101, 999 - a); return num(generatedPrompt("Use column addition: {0} + {1}")`Сложи в столбик: ${a} + ${b}`, a + b); });
SP.gen("math14", ["column"], () => { const a = R(31, 100), b = R(11, a - 10); return num(generatedPrompt("Use column subtraction: {0} − {1}")`Вычти в столбик: ${a} − ${b}`, a - b); });
SP.gen("math14", ["numbers1000"], () => { const a = R(400, 999), b = R(101, a - 50); return num(generatedPrompt("Use column subtraction: {0} − {1}")`Вычти в столбик: ${a} − ${b}`, a - b); });
SP.gen("math14", ["mult"], () => { const a = R(2, 9), b = R(2, 9); return num(generatedPrompt("Calculate: {0} × {1}")`Вычисли: ${a} × ${b}`, a * b); });
SP.gen("math14", ["div"], () => { const b = R(2, 9), c = R(2, 9); return num(generatedPrompt("Calculate: {0} ÷ {1}")`Вычисли: ${b * c} : ${b}`, c); });
SP.gen("math14", ["div"], () => { const b = R(3, 9), c = R(2, 9), r = R(1, b - 1); return num(generatedPrompt("Find the remainder: {0} ÷ {1} = {2}, remainder ?")`Найди остаток: ${b * c + r} : ${b} = ${c} (ост. ?)`, r); });
SP.gen("math14", ["order"], () => { const a = R(2, 20), b = R(2, 9), c = R(2, 9); return num(generatedPrompt("Use the order of operations: {0} + {1} × {2}")`Вычисли, соблюдая порядок действий: ${a} + ${b} × ${c}`, a + b * c); });
SP.gen("math14", ["order"], () => { const a = R(2, 9), b = R(2, 9), c = R(2, 9); return num(generatedPrompt("Calculate: ({0} + {1}) × {2}")`Вычисли: (${a} + ${b}) × ${c}`, (a + b) * c); });
SP.gen("math14", ["order"], () => { const n = R(3, 8), p = R(5, 30), k = R(2, n - 1); return num(generatedPrompt("A box holds {0} rows of sweets, {1} in each row. If {2} sweets are sold, how many are left?")`В коробке число рядов — ${n}, конфет в ряду — ${p}. Продано конфет — ${k * p}. Сколько конфет осталось?`, n * p - k * p); });
SP.gen("math14", "measures", () => {
  const n=R(1,9);
  return num(generatedPrompt("A ribbon is 1 dm plus {0} cm long. How long is it in centimetres?")`Лента длиной 1 дм и ещё ${n} см. Какова её длина в сантиметрах?`, n+10, {post:"см"});
});
SP.gen("math14", "measures", () => {
  const n=R(1,9);
  return num(generatedPrompt("You cut {0} cm off a 1 dm ribbon. How many centimetres are left?")`От ленты длиной 1 дм отрезали ${n} см. Сколько сантиметров осталось?`, 10-n, {post:"см"});
});
SP.gen("math14", "measures", () => {
  const m=R(1,19);
  return num(generatedPrompt("It is 9:00 now. How many minutes will pass before 9:{0}?")`Сейчас 9:00. Сколько минут пройдёт до 9:${String(m).padStart(2,"0")}?`, m, {post:"мин"});
});
SP.gen("math14", ["numbers1000"], () => { const m = R(2, 9), cm = R(1, 99); return num(generatedPrompt("Convert to centimetres: {0} m {1} cm.")`Вырази в сантиметрах: ${m} м ${cm} см`, m * 100 + cm, { post: "см" }); });
SP.gen("math14", ["pr-life14"], () => { const kg = R(2, 9), g = R(10, 990); return num(generatedPrompt("Convert to grams: {0} kg {1} g.")`Вырази в граммах: ${kg} кг ${g} г`, kg * 1000 + g, { post: "г" }); });
SP.gen("math14", "pr-life14", () => {
  const n=R(2,9);
  return num(generatedPrompt("How many kopecks are in {0} roubles?")`Сколько копеек в ${n} руб.?`, n*100, {post:"коп."});
});
SP.gen("math14", "pr-life14", () => {
  const n=R(2,6),p=R(1,8)*10;
  return num(generatedPrompt("You buy {0} buns at the same price and pay {1} ₽ in all. How many roubles does one bun cost?")`Количество булочек — ${n}. Все стоят одинаково. Вместе они стоят ${n*p} ₽. Сколько рублей стоит одна булочка?`, p, {post:"₽"});
});
SP.gen("math14", "numbers1000", () => {
  const n=R(2,9);
  return num(generatedPrompt("Convert {0} h into minutes.")`Вырази в минутах ${n} ч.`, n*60, {post:"мин"});
});
SP.gen("math14", "time14", () => {
  const n=R(2,7);
  return num(generatedPrompt("How many days are in {0} weeks?")`Сколько суток в ${n} нед.?`, 7*n, {post:""});
});
SP.gen("math14", "money", () => {
  const n=R(12,89);
  return num(generatedPrompt("A purchase costs {0} ₽. How many roubles in change do you get from 100 ₽?")`Покупка стоит ${n} ₽. Сколько рублей сдачи со 100 ₽?`, 100-n, {post:"₽"});
});

SP.gen("math14", "mass-volume", () => {
  const n=R(2,8),p=R(2,9);
  return num(generatedPrompt("Water is poured into {0} identical buckets, {1} L in each. How many litres is that in all?")`Вёдер было ${n}. В каждое налили по ${p} л воды. Сколько литров воды налили всего?`, n*p, {post:"л"});
});
SP.gen("math14", "mass-volume", () => {
  const n=R(3,9),p=R(1,2);
  return num(generatedPrompt("A bucket of water has a mass of {0} kg. The empty bucket has a mass of {1} kg. How many kilograms of water are there?")`Ведро с водой имеет массу ${n*p+p} кг, пустое — ${p} кг. Какова масса воды в килограммах?`, n*p, {post:"кг"});
});
SP.gen("math14", "mass-volume", () => {
  const n=R(2,8),p=R(3,8);
  return num(generatedPrompt("There are {0} identical full jars containing {1} L in total. How many litres does each hold?")`Сколько литров в каждой из ${n} одинаковых полных банок, если вместе в них ${n*p} л?`, p, {post:"л"});
});
SP.gen("math14", "mass-volume", () => {
  const n=R(40,84);
  return num(generatedPrompt("How many kilograms must you add to {0} kg to make one metric quintal?")`До центнера не хватает нескольких килограммов. Сколько килограммов нужно добавить к ${n} кг?`, 100-n, {post:"кг"});
});
SP.gen("math14", "pr-life14", () => {
  const n=R(2,9);
  return num(generatedPrompt("How many grams are in {0} kg?")`Сколько граммов в ${n} кг?`, n*1000, {post:"г"});
});
SP.gen("math14", "pr-life14", () => {
  const n=R(2,9);
  return num(generatedPrompt("How many kilograms are in {0} t?")`Сколько килограммов в ${n} т?`, n*1000, {post:"кг"});
});
SP.gen("math14", "pr-life14", () => {
  const n=R(4,9),m=R(1,n-1);
  return num(generatedPrompt("A watermelon weighs {0} kg and a melon weighs {1} kg 500 g. How many grams heavier is the watermelon?")`Масса арбуза ${n} кг, а дыни — ${m} кг 500 г. На сколько граммов масса арбуза больше?`, (n-m)*1000-500, {post:"г"});
});

SP.gen("math14", ["numbers1000"], () => { const h = R(1, 5), m = R(5, 55); return num(generatedPrompt("How many minutes are in {0} h {1} min?")`Сколько минут в ${h} ч ${m} мин?`, h * 60 + m, { post: "мин" }); });
SP.gen("math14", ["perimeter"], () => { const a = R(3, 15), b = R(2, 12); return num(generatedPrompt("Find the perimeter of a rectangle with sides of {0} cm and {1} cm.")`Найди периметр прямоугольника со сторонами ${a} см и ${b} см.`, 2 * (a + b), { post: "см" }); });
SP.gen("math14", ["perimeter"], () => { const a = R(3, 10), b = R(2, 10); return num(generatedPrompt("Find the area of a rectangle with sides of {0} cm and {1} cm.")`Найди площадь прямоугольника со сторонами ${a} см и ${b} см.`, a * b, { post: "см²" }); });
SP.gen("math14", ["perimeter"], () => { const a = R(2, 10); return num(generatedPrompt("A square has perimeter {0} cm. Find the side length.")`Периметр квадрата ${4 * a} см. Найди длину его стороны.`, a, { post: "см" }); });
SP.gen("math14", ["fractions"], () => { const n = pick([2, 3, 4, 5, 6, 8, 10]), k = R(2, 9); return num(generatedPrompt("Find 1/{0} of {1}.")`Найди 1/${n} от числа ${n * k}.`, k); });
SP.gen("math14", ["fractions"], () => { const n = pick([3, 4, 5, 6, 8]), m = R(2, n - 1), k = R(2, 9); return num(generatedPrompt("Find {0}/{1} of {2}.")`Найди ${m}/${n} от числа ${n * k}.`, m * k); });
SP.gen("math14", ["place"], () => { const n = R(10, 100); return num(generatedPrompt("How many full tens are there in {0}?")`Сколько всего десятков в числе ${n}?`, Math.floor(n / 10)); });
SP.gen("math14", ["numbers1000"], () => { const n = R(101, 999); return num(generatedPrompt("How many full tens are there in {0}?")`Сколько всего десятков в числе ${n}?`, Math.floor(n / 10)); });

// Баланс задач по величинам, чтению данных и уравнениям.
SP.gen("math14", "area-units", () => {
  const n=R(2,9);
  return num(generatedPrompt("A card has an area of {0} dm². What is its area in square centimetres?")`Площадь карточки равна ${n} дм². Вырази её в квадратных сантиметрах.`, n*100);
});
SP.gen("math14", "area-units", () => {
  const n=R(2,9);
  return num(generatedPrompt("A sheet of paper has an area of {0} cm². How many square decimetres is that?")`Лист бумаги имеет площадь ${100*n} см². Сколько это квадратных дециметров?`, n);
});
SP.gen("math14", "area-units", () => {
  const n=R(2,9);
  return num(generatedPrompt("A garden has an area of {0} ares. How many square metres is that?")`Площадь огорода в сотках равна ${n}. Сколько квадратных метров занимает огород?`, n*100);
});
SP.gen("math14", "s25-tile-area", () => {
  const a=R(5,9),b=R(4,8),c=R(1,4),d=R(1,3);
  return num(generatedPrompt("A rectangular corner measuring {2} cm by {3} cm is cut out of a {0} cm by {1} cm rectangle. How many cm² remain?")`От прямоугольника ${a} см × ${b} см отрезали угол в форме прямоугольника ${c} см × ${d} см. Сколько см² осталось?`, a*b-c*d);
});
SP.gen("math14", "s25-capacity", () => {
  const n=R(2,8),d=R(3,8),r=R(1,d-1);
  return num(generatedPrompt("You need to pour {0} L of juice into containers that each hold {1} L. What is the minimum number of containers?")`Нужно разлить ${n*d+r} л сока в одинаковые сосуды по ${d} л. Сколько сосудов потребуется как минимум?`, n+1);
});
SP.gen("math14", "s25-capacity", () => {
  const n=R(2,8),d=R(3,8),r=R(1,d-1);
  return num(generatedPrompt("Fill as many {1} L containers as possible from {0} L of water. How many litres are left?")`Из ${n*d+r} л воды наполнили доверху как можно больше сосудов по ${d} л. Сколько литров осталось?`, r);
});
SP.gen("math14", "money", () => {
  const n=R(2,8),v=R(3,9);
  return num(generatedPrompt("One eraser costs {0} ₽. How many roubles do {1} erasers cost?")`Цена ластика ${v} ₽. Сколько рублей нужно заплатить за ${n} шт.?`, n*v);
});
SP.gen("math14", "money", () => {
  const n=R(2,8),v=R(3,9);
  return num(generatedPrompt("A set of {0} stickers costs {1} ₽. If each costs the same, how many roubles does one cost?")`Число одинаковых наклеек в наборе — ${n}. Набор стоит ${n*v} ₽. Все наклейки стоят поровну. Сколько рублей стоит одна?`, v);
});
SP.gen("math14", "money", () => {
  const v=R(1,8);
  return num(generatedPrompt("You had 1 rouble and spent {0} kopecks. How many kopecks are left?")`В кошельке было 1 ₽. Потратили ${10*v} копеек. Сколько копеек осталось?`, 100-10*v);
});
SP.gen("math14", "time14", () => {
  const n=R(2,5),r=R(2,6);
  return num(generatedPrompt("The exhibition starts in {0} weeks and {1} days. How many days away is it?")`До выставки осталось ${n} нед. и ещё ${r} дн. Сколько всего дней осталось?`, n*7+r);
});
SP.gen("math14", "time14", () => {
  const n=R(2,4);
  return num(generatedPrompt("How many hours are there in {0} full days?")`От начала поездки прошло ровно ${n} сут. Сколько это часов?`, 24*n);
});
SP.gen("math14", "time14", () => {
  const n=R(2,6);
  return num(generatedPrompt("A hike took {0} days. How many complete weeks is that?")`В походе провели ${n*7} дн. Сколько это полных недель?`, n);
});
SP.gen("math14", "s25-elapsed", () => {
  const m=R(32,56),d=R(11,28);
  return num(generatedPrompt("A rehearsal began at 9:{0} and ended at 10:{1} the same morning. How many minutes did it last?")`Репетиция началась в 9:${m} и закончилась в 10:${d} того же утра. Сколько минут она шла?`, 60-m+d);
});
SP.gen("math14", "s25-elapsed", () => {
  const n=R(11,38);
  return num(generatedPrompt("How many minutes pass from 15:{0} to 16:00 on the same day?")`Сколько минут пройдёт от 15:${n} до 16:00 того же дня?`, 60-n);
});
SP.gen("math14", "s25-enumeration", () => {
  const n=R(5,8),m=R(5,8);
  return num(generatedPrompt("Choose one of {0} different colours and one of {1} different patterns. How many combinations are possible?")`На выбор есть ${n} разных цветов и ${m} разных узоров. Сколько сочетаний одного цвета с одним узором возможно?`, n*m);
});
SP.gen("math14", "s25-enumeration", () => {
  const n=R(2,8);
  return num(generatedPrompt("Choose one of two badges and one of {0} different ribbons. How many combinations can you make?")`Нужно выбрать один из двух значков и одну ленту из ${n} разных. Сколько комплектов можно собрать?`, n*2);
});
SP.gen("math14", "s25-bar-chart", () => {
  const n=R(5,9),m=R(5,9);
  return num(generatedPrompt("A bar covers {0} grid squares. Each square represents {1} votes. How many votes does the bar show?")`Столбец диаграммы занимает ${n} клеток. Одна клетка обозначает ${m} голосов. Сколько голосов показывает столбец?`, n*m);
});
SP.gen("math14", "s25-bar-chart", () => {
  const n=R(2,6),m=R(2,6);
  return num(generatedPrompt("Two bars represent {0} and {1} books. How many times as large is the second number as the first?")`Количество книг на одном столбце — ${n}, на другом — ${n*m}. Во сколько раз второе число больше первого?`, m);
});
SP.gen("math14", "expressions14", () => {
  const a=R(2,9),b=R(2,9),c=R(1,9);
  return num(generatedPrompt("Evaluate a × {0} + {1} for a = {2}.")`Найди значение выражения a × ${b} + ${c}, если a = ${a}.`, a*b+c);
});
SP.gen("math14", "expressions14", () => {
  const a=R(6,13),b=R(1,5);
  return num(generatedPrompt("What is the largest whole number that satisfies x + {0} < {1}?")`Какое наибольшее целое число от нуля и выше подходит для x + ${b} < ${a}?`, a-b-1);
});
SP.gen("math14", "expressions14", () => {
  const v=R(2,6),n=R(5,12);
  return num(generatedPrompt("What is the smallest non-negative integer satisfying x × {0} > {1}?")`Какое наименьшее целое неотрицательное число удовлетворяет неравенству x × ${v} > ${v*n}?`, n+1);
});
SP.gen("math14", "equations14", () => {
  const p=R(2,9),q=R(2,9);
  return num(generatedPrompt("Find x if x × {0} = {1}.")`Найди x, если x × ${q} = ${p*q}.`, p);
});
SP.gen("math14", "equations14", () => {
  const p=R(2,9),q=R(2,9);
  return num(generatedPrompt("Find x in {0} ÷ x = {1}.")`Найди x из равенства ${p*q} : x = ${p}.`, q);
});
SP.gen("math14", "equations14", () => {
  const n=R(11,34),v=R(25,60);
  return num(generatedPrompt("Solve {0} − x = {1}.")`Реши уравнение ${v+n} − x = ${v}.`, n);
});
SP.gen("math14", "equations14", () => {
  const n=R(11,34),v=R(35,60);
  return num(generatedPrompt("Solve x − {0} = {1}.")`Реши уравнение x − ${n} = ${v-n}.`, v);
});
SP.gen("math14", "logic14", () => {
  const n=R(1,6),k=R(2,7);
  return num(generatedPrompt("Only geese and goats are in a yard. There are {0} heads and {1} legs. How many goats are there?")`Во дворе только гуси и козы. Всего голов — ${n+k}, ног — ${4*n+2*k}. Сколько коз?`, n);
});
SP.gen("math14", "logic14", () => {
  const n=R(2,7),m=R(2,7);
  return num(generatedPrompt("A garage contains only bicycles and tricycles. There are {0} vehicles with {1} wheels in total. How many are tricycles?")`В гараже только двухколёсные и трёхколёсные велосипеды. Всего велосипедов — ${n+m}, колёс — ${2*n+3*m}. Сколько трёхколёсных?`, m);
});
SP.gen("math14", "add-props", () => {
  const a=R(35,47),b=R(1,9);
  return num(generatedPrompt("Regroup and calculate {0} + {1} + {2}.")`Перегруппируй слагаемые и вычисли ${a} + ${b} + ${50-a}.`, 50+b);
});
SP.gen("math14", "column", () => {
  const a=R(25,39),b=R(11,24);
  return num(generatedPrompt("Compare {0} and {1}. How much greater is the first?")`Сравни числа ${a} и ${b}. На сколько первое больше второго?`, a-b);
});
SP.gen("math14", "circle14", () => {
  const a=R(3,12);
  return num(generatedPrompt("A circle has a radius of {0} cm. What is its diameter in centimetres?")`Радиус окружности равен ${a} см. Чему равен её диаметр в сантиметрах?`, a*2);
});
SP.gen("math14", "angles14", () => {
  const a=R(2,8)*10;
  return num(generatedPrompt("A ray divides a right angle into two angles. One is {0}°. How many degrees is the other?")`Луч делит прямой угол на два. Один равен ${a}°. Сколько градусов в другом?`, 90-a);
});
SP.gen("math14", "money", () => {
  const n=R(3,8),p=R(6,11);
  return num(generatedPrompt("You pay with a {0}-rouble note for {1} postcards costing {2} roubles each. How much change do you get in roubles?")`За несколько одинаковых открыток заплатили купюрой в ${100} рублей. Купили ${n} шт. по ${p} руб. Сколько рублей сдачи получили?`, 100-p*n);
});
SP.gen("math14", "money", () => {
  const p=R(3,7),n=R(4,8);
  return num(generatedPrompt("How many notebooks at {0} roubles each can you buy for {1} roubles?")`Сколько тетрадей по ${p} руб. можно купить на ${p*n} руб.?`, n);
});
SP.gen("math14", "time14", () => {
  const n=R(3,6),m=R(15,35);
  return num(generatedPrompt("Subtract {1} minutes from {0} hours. How many minutes are left?")`Из ${n} ч вычли ${m} мин. Сколько минут осталось?`, n*60-m);
});
SP.gen("math14", "time14", () => {
  const n=R(1,7),m=R(1,6);
  return num(generatedPrompt("Convert {0} min {1} s to seconds.")`Переведи в секунды ${n} мин ${m} с.`, n*60+m);
});
SP.gen("math14", "logic14", () => {
  const n=R(3,8),m=R(4,9);
  return num(generatedPrompt("A car park has {0} cars and motorbikes in total, with {1} wheels. Each car has four wheels and each motorbike has two. How many motorbikes are there?")`На стоянке ${n+m} машин и мотоциклов, всего колёс — ${n*4+m*2}. У машины четыре колеса, у мотоцикла два. Сколько мотоциклов?`, m);
});
SP.gen("math14", "expressions14", () => {
  const a=R(4,8),b=R(2,5);
  return num(generatedPrompt("Evaluate a × a − {0} when a = {1}.")`Вычисли a × a − ${b} при a = ${a}.`, a*a-b);
});
SP.gen("math14", "equations14", () => {
  const p=R(5,14),q=R(2,8);
  return num(generatedPrompt("Which x makes (x + {0}) × {1} = {2} true?")`При каком x верно равенство (x + ${q}) × ${2} = ${(p+q)*2}?`, p);
});
SP.gen("math14", "logic14", () => {
  const a=R(4,8),b=R(2,6);
  return num(generatedPrompt("Two shelves hold {0} books in total. The top shelf has {1} more than the bottom shelf. How many books are on the top shelf?")`На двух полках ${2*a+b} книг, на верхней на ${b} больше, чем на нижней. Сколько книг на верхней полке?`, a+b);
});


/* ----------------------------- Математика 5–11 ----------------------------- */
SP.gen("math511", ["divisibility"], () => { const g = R(2, 12), a = g * R(2, 9), b = g * R(2, 9); return num(generatedPrompt("Find the greatest common divisor of {0} and {1}.")`Найди НОД(${a}; ${b}).`, gcd(a, b)); });
SP.gen("math511", ["divisibility"], () => { const a = R(2, 12), b = R(2, 12); return num(generatedPrompt("Find the least common multiple of {0} and {1}.")`Найди НОК(${a}; ${b}).`, a * b / gcd(a, b)); });
SP.gen("math511", ["fractions"], () => { const b = pick([2, 3, 4, 5, 6]), d = pick([2, 3, 4, 6, 8]), a = R(1, b - 1 || 1), c = R(1, d - 1 || 1); return num(generatedPrompt("Calculate {0}/{1} + {2}/{3}. Give a fraction in lowest terms, such as 5/6, or a whole number.")`Вычисли: ${a}/${b} + ${c}/${d}. Ответ запиши несократимой дробью (например, 5/6) или целым числом.`, frac(a * d + c * b, b * d)); });
SP.gen("math511", ["fractions"], () => { const b = pick([2, 3, 4, 5]), d = pick([2, 3, 5, 7]), a = R(1, 4), c = R(1, 4); return num(generatedPrompt("Calculate {0}/{1} × {2}/{3}. Give a fraction in lowest terms or a whole number.")`Вычисли: ${a}/${b} · ${c}/${d}. Ответ — несократимая дробь или целое число.`, frac(a * c, b * d)); });
SP.gen("math511", ["decimals"], () => { const a = R(11, 99) / 10, b = R(2, 9) / 10; return num(generatedPrompt("Calculate: {0} × {1}")`Вычисли: ${fmt(a)} · ${fmt(b)}`, fmt(a * b)); });
SP.gen("math511", ["decimals"], () => { const a = R(101, 999) / 100, b = R(11, 99) / 10; return num(generatedPrompt("Calculate: {0} + {1}")`Вычисли: ${fmt(a)} + ${fmt(b)}`, fmt(a + b)); });
SP.gen("math511", ["negative"], () => { const a = R(-20, -2), b = R(3, 25); return num(generatedPrompt("Calculate: {0} + {1}")`Вычисли: ${a} + ${b}`, a + b); });
SP.gen("math511", ["negative"], () => { const a = R(-9, -2), b = R(-9, -2); return num(generatedPrompt("Calculate: ({0}) × ({1})")`Вычисли: (${a}) · (${b})`, a * b); });
SP.gen("math511", ["equations"], () => { const x = R(-9, 12), a = R(2, 9), b = R(-15, 15); return num(generatedPrompt("Solve the equation: {0}x {1} {2} = {3}.")`Реши уравнение: ${a}x ${b < 0 ? "−" : "+"} ${Math.abs(b)} = ${a * x + b}`, x, { pre: "x =" }); });
SP.gen("math511", ["linear"], () => { const k = R(-5, 5) || 2, b = R(-9, 9), x = R(-5, 5); return num(generatedPrompt("The function is y = {0}x {1} {2}. Find y when x = {3}.")`Функция задана формулой y = ${k}x ${b < 0 ? "−" : "+"} ${Math.abs(b)}. Найди y при x = ${x}.`, k * x + b, { pre: "y =" }); });
SP.gen("math511", ["powers"], () => { const a = R(2, 5), n = R(2, 4); return num(generatedPrompt("Calculate: {0}^{1} ({2} raised to the power {3}).")`Вычисли: ${a}^${n} (${a} в степени ${n})`, a ** n); });
SP.gen("math511", ["powers"], () => { const a = R(2, 3), m = R(2, 5), n = R(2, 4); return num(generatedPrompt("Calculate: {0}^{1} ÷ {2}^{3}.")`Вычисли: ${a}^${m + n} : ${a}^${m}`, a ** n); });
SP.gen("math511", ["roots"], () => { const a = R(2, 20); return num(generatedPrompt("Calculate: √{0}")`Вычисли: √${a * a}`, a); });
SP.gen("math511", ["roots"], () => { const a = R(2, 9), b = R(2, 9); return num(generatedPrompt("Calculate: √{0} × √{1}")`Вычисли: √${a * a} · √${b * b}`, a * b); });
SP.gen("math511", ["quadratic"], () => { let p = R(-6, 6), q = R(-6, 6); if (p === q) q++; const b = -(p + q), c = p * q; return num(generatedPrompt("Solve x² {0} {1}x {2} {3} = 0. Give the larger root.")`Реши уравнение x² ${b < 0 ? "−" : "+"} ${Math.abs(b)}x ${c < 0 ? "−" : "+"} ${Math.abs(c)} = 0. В ответ запиши больший корень.`, Math.max(p, q)); });
SP.gen("math511", ["quadratic"], () => { const b = R(-9, 9), c = R(-20, 20); return num(generatedPrompt("Find the discriminant of x² {0} {1}x {2} {3} = 0.")`Найди дискриминант уравнения x² ${b < 0 ? "−" : "+"} ${Math.abs(b)}x ${c < 0 ? "−" : "+"} ${Math.abs(c)} = 0.`, b * b - 4 * c, { pre: "D =" }); });
SP.gen("math511", ["inequalities"], () => { const a = R(2, 6), x0 = R(-5, 8), b = R(-10, 10); return choice(generatedPrompt("Solve the inequality: {0}x {1} {2} > {3}.")`Реши неравенство: ${a}x ${b < 0 ? "−" : "+"} ${Math.abs(b)} > ${a * x0 + b}`, `x > ${x0}`, [`x < ${x0}`, `x > ${x0 + 1}`, `x > ${x0 - 1}`]); });
SP.gen("math511", ["progressions"], () => { const a1 = R(-5, 10), d = R(2, 7), n = R(5, 15); return num(generatedPrompt("An arithmetic sequence has a₁ = {0} and d = {1}. Find a{2}.")`Арифметическая прогрессия: a₁ = ${a1}, d = ${d}. Найди a${String(n).replace(/\d/g, i => "₀₁₂₃₄₅₆₇₈₉"[i])}.`, a1 + (n - 1) * d); });
SP.gen("math511", ["progressions"], () => { const b1 = R(1, 5), q = R(2, 3), n = R(3, 6); return num(generatedPrompt("A geometric sequence has b₁ = {0} and q = {1}. Find b{2}.")`Геометрическая прогрессия: b₁ = ${b1}, q = ${q}. Найди b${"₀₁₂₃₄₅₆₇₈₉"[n]}.`, b1 * q ** (n - 1)); });
SP.gen("math511", ["logs"], () => { const a = pick([2, 3, 5]), k = R(2, a === 2 ? 7 : 4); return num(generatedPrompt("Calculate: log{0} {1}")`Вычисли: log${a === 2 ? "₂" : a === 3 ? "₃" : "₅"} ${a ** k}`, k); });
SP.gen("math511", ["derivative"], () => { const a = R(2, 6), n = R(2, 4), x = R(1, 3); return num(generatedPrompt("Find the derivative of f(x) = {0}x^{1} at x = {2}.")`Найди значение производной функции f(x) = ${a}x^${n} в точке x = ${x}.`, a * n * x ** (n - 1), { pre: "f′ =" }); });
SP.gen("math511", ["trig"], () => { const v = pick([["sin 30°", "1/2", "0,5"], ["cos 60°", "1/2", "0,5"], ["sin 90°", "1"], ["cos 0°", "1"], ["tg 45°", "1"], ["cos 90°", "0"], ["sin 0°", "0"]]); return num(generatedPrompt("Calculate: " + v[0].replace("tg", "tan"))`Вычисли: ${v[0]}`, v.slice(1)); });
SP.gen("math511", ["probability"], () => { const r = R(2, 9), b = R(2, 9), t = r + b; return num(generatedPrompt("A box contains {0} red balls and {1} blue balls. What is the probability of drawing a red ball at random? Give a fraction in lowest terms.")`В коробке только красные и синие шары. Красных — ${r}, синих — ${b}. Какова вероятность наугад достать красный шар? Ответ — несократимая дробь.`, frac(r, t)); });
SP.gen("math511", ["combinatorics"], () => { const n = R(3, 6); return num(generatedPrompt("In how many ways can {0} people sit on {1} chairs in a row?")`Группа из ${n} человек садится в ряд на ${n} стульев. Сколько разных рассадок возможно, если на каждом стуле сидит один человек?`, [1, 1, 2, 6, 24, 120, 720][n]); });
SP.gen("math511", ["pr-percent"], () => { const p = pick([5, 10, 15, 20, 25, 30, 40, 50, 75]), n = R(2, 40) * 20; return num(generatedPrompt("Find {0}% of {1}.")`Найди ${p}% от ${n}.`, fmt(n * p / 100)); });
SP.gen("math511", ["pr-percent"], () => { const old = R(10, 90) * 10, p = pick([10, 20, 25, 50]); return num(generatedPrompt("An item originally cost {0} ₽. The price rose by {1}%. What does it cost now?")`Товар стоил ${old} ₽, цену повысили на ${p}%. Сколько стоит товар теперь?`, fmt(old * (1 + p / 100)), { post: "₽" }); });
SP.gen("math511", ["pr-word"], () => { const v = R(4, 15) * 5, t = R(2, 6); return num(generatedPrompt("A bus traveled for {0} h at {1} km/h. How far did it travel?")`Автобус ехал ${t} ч со скоростью ${v} км/ч. Какое расстояние он проехал?`, v * t, { post: "км" }); });
SP.gen("math511", ["g-triangles"], () => { const a = R(30, 80), b = R(20, 150 - a); return num(generatedPrompt("Two angles of a triangle are {0}° and {1}°. Find the third angle.")`Два угла треугольника равны ${a}° и ${b}°. Найди третий угол.`, 180 - a - b, { post: "°" }); });
SP.gen("math511", ["g-pythagoras"], () => { const [a, b, c] = pick([[3, 4, 5], [5, 12, 13], [6, 8, 10], [8, 15, 17], [9, 12, 15], [7, 24, 25], [12, 16, 20]]); return num(generatedPrompt("The legs of a right triangle are {0} and {1}. Find the hypotenuse.")`Катеты прямоугольного треугольника равны ${a} и ${b}. Найди гипотенузу.`, c); });
SP.gen("math511", ["g-pythagoras"], () => { const [a, b, c] = pick([[3, 4, 5], [5, 12, 13], [6, 8, 10], [8, 15, 17], [20, 21, 29]]); return num(generatedPrompt("A right triangle has a hypotenuse of {0} and a leg of {1}. Find the other leg.")`Гипотенуза прямоугольного треугольника ${c}, один катет ${a}. Найди другой катет.`, b); });
SP.gen("math511", ["g-area"], () => { const a = R(3, 20), h = R(2, 12) * 2; return num(generatedPrompt("Find the area of a triangle with base {0} and corresponding height {1}.")`Найди площадь треугольника с основанием ${a} и высотой ${h}, проведённой к нему.`, a * h / 2); });
SP.gen("math511", ["g-area"], () => { const a = R(2, 10), b = a + R(2, 10), h = R(2, 8) * 2; return num(generatedPrompt("A trapezoid has bases {0} and {1} and height {2}. Find its area.")`Основания трапеции ${a} и ${b}, высота ${h}. Найди площадь.`, (a + b) * h / 2); });
SP.gen("math511", ["g-quads"], () => { const a = R(30, 85); return num(generatedPrompt("One angle of a parallelogram is {0}°. Find its obtuse angle.")`Один угол параллелограмма равен ${a}°. Найди его тупой угол.`, 180 - a, { post: "°" }); });
SP.gen("math511", ["g-circle"], () => { const r = R(2, 15); return num(generatedPrompt("A circle has radius {0}. Find the circumference divided by π (C/π).")`Радиус окружности ${r}. Найди длину окружности, делённую на π (то есть C/π).`, 2 * r); });
SP.gen("math511", ["g-polyhedra"], () => { const a = R(2, 9), b = R(2, 9), c = R(2, 9); return num(generatedPrompt("Find the volume of a rectangular prism with edges {0}, {1}, and {2}.")`Найди объём прямоугольного параллелепипеда с рёбрами ${a}, ${b} и ${c}.`, a * b * c); });

/* Дополнительные задачи для тематических контрольных. */
SP.gen("math511", "algebraic-expr", () => {
  const a=R(2,7),b=R(2,8),c=R(3,10);
  return num(generatedPrompt("Evaluate {0}x + y when x = {1} and y = {2}.")`Вычисли ${a}x + y, если x = ${b} и y = ${c}.`, a*b+c);
});
SP.gen("math511", "algebraic-expr", () => {
  const a=R(3,10),b=R(1,6),c=R(2,8);
  return num(generatedPrompt("What is the coefficient of t after simplifying {0}t + {1}t − {2}t?")`Чему равен коэффициент при t после упрощения ${a}t + ${b}t − ${c}t?`, a+b-c);
});
SP.gen("math511", "polynomials", () => {
  const a=R(2,8),b=R(3,10);
  return num(generatedPrompt("Find the constant term of (x + {0})(x + {1}).")`Найди свободный член произведения (x + ${a})(x + ${b}).`, a*b);
});
SP.gen("math511", "polynomials", () => {
  const a=R(2,7),b=R(3,8),c=R(1,9);
  return num(generatedPrompt("Expand {0}x(x + {1}) + {2}x. What is the coefficient of the first power of x?")`Раскрой скобки в ${a}x(x + ${b}) + ${c}x. Найди коэффициент при x первой степени.`, a*b+c);
});
SP.gen("math511", "polynomials", () => {
  const a=R(2,7),b=R(2,7),c=R(2,8);
  return num(generatedPrompt("Find the total degree of the monomial {0} · x^{1} · y^{2}.")`Найди степень одночлена ${a} · x^${b} · y^${c}.`, b+c);
});
SP.gen("math511", "powers", () => {
  const a=R(2,6),b=R(2,7),c=R(2,4);
  return num(generatedPrompt("Find the exponent m if 2^m = 2^{0} · (2^{1})^{2}.")`Вычисли показатель степени m, если 2^m = 2^${a} · (2^${b})^${c}.`, a+b*c);
});
SP.gen("math511", "powers", () => {
  const a=R(3,9),b=R(2,5);
  return num(generatedPrompt("Simplify {0}^{1} / {2}^{3} and give the numerical result.")`Сократи дробь ${a}^${b+2} / ${a}^${b} и запиши число.`, a*a);
});
SP.gen("math511", "factoring", () => {
  const a=R(11,25),b=R(2,8);
  return num(generatedPrompt("Complete the square to evaluate x² − {0}x + {1} at x = {2}.")`Найди значение x² − ${2*b}x + ${b*b} при x = ${a}, выделив квадрат разности.`, (a-b)**2);
});
SP.gen("math511", "factoring", () => {
  const a=R(2,9),b=R(2,8),c=R(3,7);
  return num(generatedPrompt("Factor out the common factor to calculate {0} · {1} + {2} · {3}.")`Вынеси общий множитель и вычисли ${a} · ${b} + ${a} · ${c}.`, a*(b+c));
});
SP.gen("math511", "factoring", () => {
  const a=R(2,10),b=R(2,8);
  return num(generatedPrompt("Factor out just x from {0}x² + {1}x. What is the constant term in parentheses?")`Разложи ${a}x² + ${a*b}x на множители, вынеся только x. Чему равен свободный член в скобках?`, a*b);
});
SP.gen("math511", "rational-fractions", () => {
  const a=R(2,9),b=R(3,7);
  return num(generatedPrompt("Which x is excluded from the domain of (x + {0})/(x − {1})?")`При каком x не определена дробь (x + ${b})/(x − ${a})?`, a);
});
SP.gen("math511", "rational-fractions", () => {
  const a=R(2,8),b=R(1,7),c=R(2,4);
  return num(generatedPrompt("At x = {0} evaluate ({1}x² − {2}x)/(x − {3}) after cancelling the common factor.")`При x = ${b+c} вычисли (${a}x² − ${a*c}x)/(x − ${c}) после сокращения.`, a*(b+c));
});
SP.gen("math511", "probability", () => {
  const a=R(2,7),b=R(2,9);
  return num(generatedPrompt("A bag holds {0} white and {1} black counters. One is picked at random. Give the probability of black as a fraction in lowest terms.")`В мешке только белые и чёрные фишки. Белых — ${a}, чёрных — ${b}. Одну вынимают наугад. Найди вероятность чёрной фишки в виде несократимой дроби.`, frac(b,a+b));
});
SP.gen("math511", "probability", () => {
  const a=R(1,8),b=R(1,7);
  return num(generatedPrompt("Of {0} raffle tickets, {1} win. What is the probability that a ticket chosen at random loses? Give a fraction in lowest terms.")`Всего билетов в лотерее — ${a+b}, выигрышных — ${b}. Найди вероятность проигрыша с одним случайным билетом. Ответ запиши несократимой дробью.`, frac(a,a+b));
});
SP.gen("math511", "probability", () => {
  const a=R(2,9),b=R(3,9);
  return num(generatedPrompt("An integer is chosen uniformly from 1 to {0} inclusive. What is the probability of a multiple of {1}? Give a fraction in lowest terms.")`Равновероятно выбирают целое число от 1 до ${a*b} включительно. Найди вероятность, что оно кратно ${a}. Запиши несократимую дробь.`, frac(1,a));
});
SP.gen("math511", "probability", () => {
  const a=R(3,8);
  return num(generatedPrompt("An ideal spinner has {0} equally likely sectors numbered 1 to {1}. Give the probability of the smallest or largest number as a fraction in lowest terms.")`Число равновероятных секторов на диске равно ${a}. Их номера идут подряд от 1 до ${a}. Найди вероятность выпадения одного из двух крайних номеров. Запиши несократимую дробь.`, frac(2,a));
});
SP.gen("math511", "statistics", () => {
  const a=R(4,20),b=R(2,7);
  return num(generatedPrompt("The mean of two numbers is {0}. One is {1}. Find the other.")`Среднее арифметическое двух чисел равно ${a+b}. Одно число равно ${a+2*b}. Найди второе.`, a);
});
SP.gen("math511", "statistics", () => {
  const a=R(3,17),b=R(2,9),c=R(1,6);
  return num(generatedPrompt("Find the range of {0}, {1}, {2}, {3}.")`Найди размах ряда ${a+b}, ${a}, ${a+b+c}, ${a+1}.`, b+c);
});
SP.gen("math511", "statistics", () => {
  const a=R(2,10),b=R(1,6);
  return num(generatedPrompt("Find the median of {0}, {1}, {2}, {3}.")`Найди медиану ряда с чётным числом элементов — ${a+2*b+1}, ${a}, ${a+2*b}, ${a-1}.`, a+b);
});
SP.gen("math511", "statistics", () => {
  const a=R(4,12);
  return num(generatedPrompt("Find the mode of {0}, {1}, {2}, {3}, {4}.")`Найди моду ряда ${a-1}, ${a}, ${a+3}, ${a}, ${a-2}.`, a);
});
SP.gen("math511", "statistics", () => {
  const a=R(1,9),b=R(2,7);
  return num(generatedPrompt("The mean of {0} values is {1}. What is their sum?")`Количество чисел в ряду равно ${b}, среднее арифметическое равно ${a}. Чему равна их сумма?`, a*b);
});
SP.gen("math511", "statistics", () => {
  const a=R(2,12),b=R(2,9),c=R(1,8);
  return num(generatedPrompt("In {0} rolls of a die, six occurred {1} times. Give its relative frequency as a fraction in lowest terms.")`Всего бросков кубика — ${a+b+c}, выпадений шестёрки — ${a}. Найди её относительную частоту в виде несократимой дроби.`, frac(a,a+b+c));
});
SP.gen("math511", "combinatorics", () => {
  const a=R(4,10);
  return num(generatedPrompt("A captain and a different deputy are chosen from {0} people. How many assignments are possible?")`Число участников равно ${a}. Из них выбирают капитана и заместителя. Сколько вариантов, если роли у разных людей?`, a*(a-1));
});
SP.gen("math511", "combinatorics", () => {
  const a=R(4,10);
  return num(generatedPrompt("How many unordered pairs can be chosen from {0} players?")`В команде число игроков равно ${a}. Сколько разных пар можно выбрать, если порядок неважен?`, a*(a-1)/2);
});
SP.gen("math511", "combinatorics", () => {
  const a=R(3,8),b=R(2,7);
  return num(generatedPrompt("A café offers {0} juices and {1} pastries. How many combinations of one juice and one pastry are possible if all pairings are available?")`В меню соков — ${a}, видов выпечки — ${b}. Сколько наборов из одного сока и одного изделия доступно, если совместимы все варианты?`, a*b);
});
SP.gen("math511", "combinatorics", () => {
  const a=R(3,8),b=R(2,4);
  return num(generatedPrompt("Each of {0} positions can hold any of the same {1} symbols, with repetition allowed. How many codes are possible?")`Длина кода — ${b}. Размер алфавита — ${a}. Символы могут повторяться. Сколько существует кодов этой длины?`, a**b);
});
SP.gen("math511", "combinatorics", () => {
  const a=R(4,9);
  return num(generatedPrompt("A race has {0} competitors. How many podium results are possible if no one ties?")`Число участников забега равно ${a}. Сколько распределений золота, серебра и бронзы возможно без ничьих?`, a*(a-1)*(a-2));
});
SP.gen("math511", "logs", () => {
  const a=R(2,7);
  return num(generatedPrompt("Solve log₂ x = log₂ {0}.")`Реши уравнение log₂ x = log₂ ${a}.`, a);
});
SP.gen("math511", "exp-log-eq", () => {
  const a=R(2,6),b=R(1,5);
  return num(generatedPrompt("Find x if 3^(x − {0}) = {1}.")`Найди x, если 3^(x − ${b}) = ${3**a}.`, a+b);
});
SP.gen("math511", "integral", () => {
  const a=R(2,8),b=R(2,6);
  return num(generatedPrompt("Find the definite integral of f(x) = {0}x from 0 to {1}.")`Вычисли определённый интеграл функции f(x) = ${2*a}x на отрезке от 0 до ${b}.`, a*b*b);
});
SP.gen("math511", "integral", () => {
  const a=R(2,9),b=R(1,5),c=R(2,7);
  return num(generatedPrompt("What is the area under y = {0} from x = {1} to x = {2}?")`Чему равна площадь под графиком y = ${a} между x = ${b} и x = ${b+c}?`, a*c);
});
SP.gen("math511", "trig-eq", () => {
  const a=R(1,6);
  return num(generatedPrompt("How many distinct solutions does sin x = 0 have in [0, {0}π], including the endpoints?")`Сколько различных решений имеет sin x = 0 на отрезке от 0 до ${2*a}π, включая концы?`, 2*a+1);
});
SP.gen("math511", "pr-word", () => {
  const a=R(4,9),b=R(2,6),c=R(2,5);
  return num(generatedPrompt("Two walkers approach each other at {0} and {1} km/h. They start together and meet after {2} h. How many kilometres apart were they at first?")`Два пешехода идут навстречу друг другу со скоростями ${a} и ${b} км/ч. Они вышли одновременно и встретились через ${c} ч. Каким было начальное расстояние в км?`, (a+b)*c);
});
SP.gen("math511", "pr-word", () => {
  const a=R(8,16),b=R(1,4),c=R(2,5);
  return num(generatedPrompt("A boat travels upstream for {0} h. Its still-water speed is {1} km/h and the current is {2} km/h. How many kilometres does it cover?")`Катер идёт против течения ${c} ч. В стоячей воде его скорость ${a} км/ч, скорость течения ${b} км/ч. Какой путь в км он проделал?`, (a-b)*c);
});
SP.gen("math511", "pr-word", () => {
  const a=R(3,8),b=R(4,10);
  return num(generatedPrompt("A solution has a mass of {0} g and contains {1}% salt by mass. How many grams of salt does it contain?")`Масса раствора равна ${a*100} г. Массовая доля соли равна ${b} %. Сколько в нём граммов соли?`, a*b);
});
SP.gen("math511", "pr-percent", () => {
  const a=R(2,6),b=R(2,8);
  return num(generatedPrompt("An item costs {0} ₽ before a {1}% discount. How many roubles will you pay?")`Цена до скидки — ${a*100} ₽, скидка — ${b*10} %. Сколько рублей нужно заплатить?`, 100*a-b*a*10);
});
SP.gen("math511", "pr-percent", () => {
  const a=R(1,9),b=R(2,8);
  return num(generatedPrompt("If {0}% of a number is {1}, what is the number?")`Известно, что ${b*10} % числа составляют ${a*b*10}. Найди число.`, a*100);
});
SP.gen("math511", "pr-equations", () => {
  const a=R(1,6),b=R(2,7);
  return num(generatedPrompt("Find the sum of the roots of (x − {0})(x − {1}) = 0.")`Чему равна сумма корней уравнения (x − ${a})(x − ${a+b}) = 0?`, 2*a+b);
});
SP.gen("math511", "pr-equations", () => {
  const a=R(2,8),b=R(2,5);
  return num(generatedPrompt("Find the positive root of {0}x² = {1}.")`Найди положительный корень уравнения ${b}x² = ${a*a*b}.`, a);
});
SP.gen("math511", "pr-probability", () => {
  const a=R(1,8);
  return num(generatedPrompt("The probability of rain during the day is {0}/10. What is the probability of no rain that day? Give a fraction in lowest terms.")`Вероятность дождя в течение дня равна ${a}/10. Найди вероятность, что за день дождя не будет. Запиши несократимую дробь.`, frac(10-a,10));
});
SP.gen("math511", "pr-probability", () => {
  const a=R(2,6),b=R(2,6);
  return num(generatedPrompt("Two independent events have probabilities 1/{0} and 1/{1}. Give the probability that both occur as a fraction in lowest terms.")`Два события независимы, их вероятности равны 1/${a} и 1/${b}. Найди вероятность наступления обоих. Запиши несократимую дробь.`, frac(1,a*b));
});
SP.gen("math511", "pr-derivative", () => {
  const a=R(2,7),b=R(2,8),c=R(2,6);
  return num(generatedPrompt("Find the tangent slope on y = {0}x² − {1}x at x = {2}.")`Найди наклон касательной к графику y = ${a}x² − ${b}x при x = ${c}.`, 2*a*c-b);
});
SP.gen("math511", "pr-derivative", () => {
  const a=R(2,5),b=R(1,7);
  return num(generatedPrompt("A point has position x(t) = {0}t² + {1}t in metres. Time is in seconds. Find the signed acceleration in m/s².")`Координата x(t) = ${a}t² + ${b}t задана в метрах, время в секундах. Чему равна проекция ускорения на ось в м/с²?`, 2*a);
});
SP.gen("math511", "g-basics", () => {
  const a=R(25,150);
  return num(generatedPrompt("Two angles form a linear pair. If one measures {0}°, how many degrees is the other?")`В паре смежных углов один равен ${a}°. Найди другой в градусах.`, 180-a);
});
SP.gen("math511", "g-basics", () => {
  const a=R(12,86);
  return num(generatedPrompt("A ray bisects an angle of {0}°. How many degrees does each part measure?")`Биссектриса делит угол ${2*a}° пополам. Найди градусную меру одной части.`, a);
});
SP.gen("math511", "g-parallel", () => {
  const a=R(30,85);
  return num(generatedPrompt("Two parallel lines are cut by a transversal. One of the same-side interior angles is {0}°. Find the other in degrees.")`При пересечении двух параллельных прямых секущей один из внутренних односторонних углов равен ${a}°. Найди второй в градусах.`, 180-a);
});
SP.gen("math511", "g-isosceles", () => {
  const a=R(20,80);
  return num(generatedPrompt("A base angle in an isosceles triangle measures {0}°. Find the vertex angle in degrees.")`Угол при основании равнобедренного треугольника равен ${a}°. Сколько градусов в угле при вершине между боковыми сторонами?`, 180-2*a);
});
SP.gen("math511", "g-right-tri", () => {
  const a=R(25,76);
  return num(generatedPrompt("One acute angle of a right triangle measures {0}°. Find the other in degrees.")`Один из острых углов прямоугольного треугольника равен ${a}°. Найди второй в градусах.`, 90-a);
});
SP.gen("math511", "g-triangles", () => {
  const a=R(25,60),b=R(25,68);
  return num(generatedPrompt("Angles A and B of a triangle measure {0}° and {1}°. Find the exterior angle supplementary to C, in degrees.")`Углы треугольника при A и B равны ${a}° и ${b}°. Найди в градусах внешний угол при C, смежный с внутренним.`, a+b);
});
SP.gen("math511", "g-quads", () => {
  const a=R(5,18),b=R(2,8);
  return num(generatedPrompt("Adjacent sides of a parallelogram measure {0} and {1}. Find its perimeter.")`Две соседние стороны параллелограмма равны ${a} и ${b}. Найди его периметр.`, 2*(a+b));
});
SP.gen("math511", "g-area", () => {
  const a=R(2,9),b=R(3,10);
  return num(generatedPrompt("Find the area of a rhombus with diagonals {0} and {1}.")`Найди площадь ромба с диагоналями ${2*a} и ${b}.`, a*b);
});
SP.gen("math511", "g-area", () => {
  const a=R(6,14),b=R(2,7);
  return num(generatedPrompt("A parallelogram has area {0} and base {1}. Find the corresponding height.")`У параллелограмма площадь ${a*b}, основание ${a}. Найди проведённую к нему высоту.`, b);
});
SP.gen("math511", "g-similar", () => {
  const a=R(2,5),b=R(3,12);
  return num(generatedPrompt("The side ratio of two similar triangles, larger to smaller, is {0} : 1. A side of the smaller is {1}. Find the corresponding longer side.")`У подобных треугольников отношение сторон большего к меньшему равно ${a} : 1. Сторона меньшего равна ${b}. Найди соответствующую сторону большего.`, a*b);
});
SP.gen("math511", "g-similar", () => {
  const a=R(2,6),b=R(5,15);
  return num(generatedPrompt("Every side of a triangle is scaled by {0}. The original area is {1}. Find the new area.")`Коэффициент подобия нового треугольника относительно исходного равен ${a}. Площадь исходного треугольника ${b}. Найди новую площадь.`, a*a*b);
});
SP.gen("math511", "g-circle", () => {
  const a=R(3,15);
  return num(generatedPrompt("A disk of diameter {0} has area kπ. Find k.")`Диаметр круга равен ${a*2}. Площадь равна kπ. Найди k.`, a*a);
});
SP.gen("math511", "g-inscribed", () => {
  const a=R(5,16);
  return num(generatedPrompt("A right triangle has hypotenuse {0}. Find the radius of its circumcircle.")`Гипотенуза прямоугольного треугольника равна ${2*a}. Найди радиус его описанной окружности.`, a);
});
SP.gen("math511", "g-inscribed", () => {
  const a=R(62,115);
  return num(generatedPrompt("One angle of a convex cyclic quadrilateral is {0}°. Find the opposite angle in degrees.")`Один угол вписанного в окружность выпуклого четырёхугольника равен ${a}°. Найди противоположный угол в градусах.`, 180-a);
});
SP.gen("math511", "g-vectors", () => {
  const a=R(2,7),b=R(3,11);
  return num(generatedPrompt("Given A({0}, 0) and B({1}, 1) in Cartesian coordinates, find the first component of the vector from A to B.")`Точки A(${a}; 0) и B(${a+b}; 1) заданы в прямоугольной системе. Найди первую координату вектора от A к B.`, b);
});
SP.gen("math511", "g-vectors", () => {
  const a=R(1,7),b=R(2,8);
  return num(generatedPrompt("Find the x-coordinate of the midpoint of the segment with endpoints A({0}, 1) and B({1}, 2).")`Найди абсциссу середины отрезка с концами A(${a}; 1), B(${a+2*b}; 2).`, a+b);
});
SP.gen("math511", "g-motions", () => {
  const a=R(2,10),b=R(2,8);
  return num(generatedPrompt("A point with x-coordinate {0} is moved {1} units to the right along the x-axis. Find its new x-coordinate.")`Точку с абсциссой ${a} сдвинули вдоль оси x вправо на ${b}. Найди новую абсциссу.`, a+b);
});
SP.gen("math511", "g-trig-laws", () => {
  const a=R(2,8),b=R(3,10);
  return num(generatedPrompt("Two sides of a triangle measure {0} and {1}. The included angle is 30°. Find the area.")`Две стороны треугольника равны ${4*a} и ${b}, угол между ними 30°. Вычисли площадь.`, a*b);
});
SP.gen("math511", "g-pr-triangles", () => {
  const a=R(2,8),b=R(2,7);
  return num(generatedPrompt("A triangle has area {0} and base {1}. Find the corresponding height.")`Площадь треугольника равна ${a*b*b}, основание равно ${2*b}. Найди высоту к этому основанию.`, a*b);
});
SP.gen("math511", "g-pr-triangles", () => {
  const a=R(2,7);
  return num(generatedPrompt("A right triangle has legs {0} and {1}. Find its semiperimeter.")`Катеты треугольника равны ${3*a} и ${4*a}. Найди его полупериметр.`, 6*a);
});
SP.gen("math511", "g-pr-stereo", () => {
  const a=R(2,7),b=R(3,10);
  return num(generatedPrompt("The volume of a cylinder is {0}π and the base radius is {1}. Find the height.")`Объём цилиндра равен ${a*a*b}π. Радиус основания ${a}. Найди высоту.`, b);
});
SP.gen("math511", "g-perp", () => {
  const a=R(2,7);
  return num(generatedPrompt("A point is {0} units from a plane. An oblique segment from that point to the plane projects to a segment of length {1}. Find the oblique length.")`Из одной точки вне плоскости проведены перпендикуляр длины ${3*a} и наклонная. Длина проекции наклонной на плоскость равна ${4*a}. Найди наклонную.`, 5*a);
});
SP.gen("math511", "g-perp", () => {
  const a=R(1,6);
  return num(generatedPrompt("An oblique segment of length {0} joins a point to a plane. Its projection on the plane has length {1}. Find the distance from the point to the plane.")`Из точки к плоскости проведена наклонная длины ${13*a}. Её проекция на плоскость имеет длину ${5*a}. Найди расстояние от точки до плоскости.`, 12*a);
});
SP.gen("math511", "g-polyhedra", () => {
  const n=R(3,10);
  return num(generatedPrompt("How many vertices does a prism have if its base has {0} sides?")`Сколько вершин у призмы, если число сторон в основании равно ${n}?`, 2*n);
});
SP.gen("math511", "g-polyhedra", () => {
  const n=R(3,10);
  return num(generatedPrompt("A prism has a base with {0} sides. Count all its edges.")`В основании призмы многоугольник с числом сторон ${n}. Сколько у призмы рёбер?`, 3*n);
});
SP.gen("math511", "g-polyhedra", () => {
  const n=R(3,10);
  return num(generatedPrompt("A pyramid has a base with {0} sides. How many faces does it have including the base?")`Число сторон основания пирамиды равно ${n}. Сколько у неё граней вместе с основанием?`, n+1);
});
SP.gen("math511", "g-polyhedra", () => {
  const n=R(3,10);
  return num(generatedPrompt("A pyramid has {0} vertices. How many edges does it have?")`У пирамиды число вершин равно ${n+1}. Найди число её рёбер.`, 2*n);
});
SP.gen("math511", "g-polyhedra", () => {
  const a=R(10,25),h=R(3,8);
  return num(generatedPrompt("A prism has base area {0}. The distance between its base planes is {1}. Find the volume.")`Площадь основания призмы ${a}, расстояние между плоскостями оснований ${h}. Чему равен объём?`, a*h);
});
SP.gen("math511", "g-polyhedra", () => {
  const a=R(2,8),h=R(3,8);
  return num(generatedPrompt("A pyramid has base area {0} and height {1}. Find its volume.")`Основание пирамиды имеет площадь ${3*a}, высота пирамиды ${h}. Чему равен объём?`, a*h);
});
SP.gen("math511", "g-polyhedra", () => {
  const a=R(2,9);
  return num(generatedPrompt("A cube has volume {0}. Find the length of one edge.")`Объём куба равен ${a**3}. Вычисли длину ребра.`, a);
});
SP.gen("math511", "g-sections", () => {
  const a=R(3,12);
  return num(generatedPrompt("A plane through the centre of a cube parallel to one face cuts a square. The cube has edge length {0}. Find the area of the section.")`Сечение куба плоскостью, параллельной грани и проходящей через центр, — квадрат. Ребро куба равно ${a}. Найди площадь сечения.`, a*a);
});
SP.gen("math511", "g-sections", () => {
  const a=R(3,12);
  return num(generatedPrompt("A plane is perpendicular to an edge of a cube at its midpoint. Find the perimeter of the section if the edge length is {0}.")`Через середину ребра куба провели плоскость перпендикулярно этому ребру. Найди периметр сечения, если длина ребра ${a}.`, 4*a);
});
SP.gen("math511", "g-space-coords", () => {
  const a=R(2,8),b=R(2,7),c=R(1,6);
  return num(generatedPrompt("Find the dot product of ({0}, {1}, {2}) and (1, 2, 3).")`Найди скалярное произведение векторов (${a}; ${b}; ${c}) и (1; 2; 3).`, a+b*2+c*3);
});
SP.gen("math511", "g-space-coords", () => {
  const a=R(1,8),b=R(2,10);
  return num(generatedPrompt("Find the third coordinate of the midpoint of the segment from (1, 2, {0}) to (2, 3, {1}).")`Найди третью координату середины отрезка с концами (1; 2; ${a}) и (2; 3; ${a+2*b}).`, a+b);
});
SP.gen("math511", "g-space-coords", () => {
  const a=R(1,6),b=R(2,10);
  return num(generatedPrompt("For which k are the vectors (1, {0}, 0) and (k, {1}, 1) perpendicular?")`При каком k векторы (1; ${a}; 0) и (k; ${b}; 1) перпендикулярны?`, -a*b);
});
SP.gen("math511", "g-rotation", () => {
  const a=R(2,7),h=R(3,12);
  return num(generatedPrompt("A cylinder has base radius {0} and height {1}. Its volume is kπ. Find k.")`Радиус основания цилиндра ${a}, высота ${h}. Объём равен kπ. Найди k.`, a*a*h);
});
SP.gen("math511", "g-rotation", () => {
  const a=R(2,7),h=R(2,6);
  return num(generatedPrompt("A cone has base radius {0} and height {1}. Its volume is kπ. Find k.")`У конуса радиус основания равен ${a}, высота равна ${3*h}. Объём равен kπ. Найди k.`, a*a*h);
});
SP.gen("math511", "g-rotation", () => {
  const a=R(2,8);
  return num(generatedPrompt("A sphere has diameter {0} and surface area kπ. Find k.")`Диаметр шара равен ${2*a}. Площадь его поверхности равна kπ. Найди k.`, 4*a*a);
});
SP.gen("math511", "g-rotation", () => {
  const a=R(2,7),h=R(3,11);
  return num(generatedPrompt("A right circular cylinder of radius {0} and height {1} has total surface area kπ. Find k.")`Цилиндр с радиусом ${a} и высотой ${h} имеет полную площадь поверхности kπ. Найди k.`, 2*a*(a+h));
});

/* --------------------------------- Физика --------------------------------- */
SP.gen("physics", ["motion", "pr-kinematics"], () => { const t = R(2, 12), v = R(2, 30); return num(generatedPrompt("An object travels {0} m in {1} s at constant speed. Find its speed (v = s / t).")`Тело прошло ${v * t} м за ${t} с, двигаясь равномерно. Найди скорость (v = s / t).`, v, { post: "м/с" }); });
SP.gen("physics", ["motion", "pr-kinematics"], () => { const v = R(36, 108), t = R(2, 5); return num(generatedPrompt("A train travels at {0} km/h. How far will it go in {1} h (s = v × t)?")`Поезд едет со скоростью ${v} км/ч. Какой путь он пройдёт за ${t} ч (s = v · t)?`, v * t, { post: "км" }); });
SP.gen("physics", ["motion", "pr-kinematics"], () => { const a = R(1, 5), t = R(2, 10), v0 = R(0, 10); return num(generatedPrompt("An object moving in a straight line speeds up from {0} m/s with a constant acceleration of {1} m/s². Find its speed after {2} s (v = v₀ + at).")`Тело движется прямолинейно и равноускоренно. Начальная скорость ${v0} м/с, ускорение ${a} м/с² направлено вдоль движения. Какой будет скорость через ${t} с (v = v₀ + a·t)?`, v0 + a * t, { post: "м/с" }); });
SP.gen("physics", ["newton", "pr-forces"], () => { const m = R(2, 50), a = R(1, 8); return num(generatedPrompt("A net force accelerates an object of mass {0} kg at {1} m/s². Find the net force (F = ma).")`На тело массой ${m} кг действуют силы, сообщающие ему ускорение ${a} м/с². Найди равнодействующую (F = m · a).`, m * a, { post: "Н" }); });
SP.gen("physics", ["newton", "pr-forces"], () => { const m = R(2, 120); return num(generatedPrompt("Find the gravitational force on an object of mass {0} kg (F = mg; g = 10 N/kg).")`Найди силу тяжести, действующую на тело массой ${m} кг (F = m · g, g = 10 Н/кг).`, m * 10, { post: "Н" }); });
SP.gen("physics", ["newton", "pr-forces"], () => { const k = R(2, 20) * 10, x = R(1, 10); return num(generatedPrompt("A spring with stiffness {0} N/m stretches by {1} cm. Find the magnitude of the spring force (F = kx).")`Жёсткость пружины ${k} Н/м, её растянули на ${x} см. Найди силу упругости (F = k · x).`, fmt(k * x / 100), { post: "Н" }); });
SP.gen("physics", ["pressure", "pr-pressure"], () => { const S = pick([0.01, 0.02, 0.05, 0.1, 0.2, 0.5]), p = R(2, 40) * 100; return num(generatedPrompt("A perpendicular force of {0} N is distributed uniformly over {1} m². Find the pressure (p = F / S).")`Перпендикулярная поверхности сила ${fmt(p * S)} Н равномерно распределена по площади ${fmt(S)} м². Найди давление (p = F / S).`, p, { post: "Па" }); });
SP.gen("physics", ["pressure", "pr-pressure"], () => { const h = R(1, 20); return num(generatedPrompt("Find the pressure due to the water alone at a depth of {0} m (p = ρgh, ρ = 1000 kg/m³, g = 10 N/kg).")`Найди давление столба воды на глубине ${h} м (p = ρgh, ρ = 1000 кг/м³, g = 10 Н/кг).`, 10000 * h, { post: "Па" }); });
SP.gen("physics", ["energy", "pr-energy"], () => { const m = R(1, 10), v = R(2, 10); return num(generatedPrompt("An object of mass {0} kg moves at {1} m/s. Find its kinetic energy (E = mv² / 2).")`Тело массой ${m} кг движется со скоростью ${v} м/с. Найди кинетическую энергию (E = mv² / 2).`, fmt(m * v * v / 2), { post: "Дж" }); });
SP.gen("physics", ["energy", "pr-energy"], () => { const m = R(1, 20), h = R(2, 30); return num(generatedPrompt("An object of mass {0} kg is raised to a height of {1} m. Find the increase in its gravitational potential energy (E = mgh, g = 10 N/kg).")`Тело массой ${m} кг поднято на высоту ${h} м. Найди увеличение потенциальной энергии (E = mgh, g = 10 Н/кг).`, m * h * 10, { post: "Дж" }); });
SP.gen("physics", ["energy", "pr-energy"], () => { const A = R(2, 60) * 100, t = R(2, 20); return num(generatedPrompt("An engine does {0} J of work in {1} s. Find its power (N = A / t).")`Двигатель совершил работу ${A * t} Дж за ${t} с. Найди мощность (N = A / t).`, A, { post: "Вт" }); });
SP.gen("physics", ["heat", "pr-heat"], () => { const m = R(1, 5), dt = R(5, 60); return num(generatedPrompt("How much heat is needed to raise the temperature of {0} kg of water by {1} °C (Q = cmΔt, c = 4200 J/(kg·°C))?")`Сколько теплоты нужно, чтобы нагреть ${m} кг воды на ${dt} °C (Q = cmΔt, c = 4200 Дж/(кг·°C))?`, 4200 * m * dt, { post: "Дж" }); });
SP.gen("physics", ["electricity", "pr-circuits"], () => { const R0 = R(2, 50), I = R(1, 10); return num(generatedPrompt("A conductor has a resistance of {0} Ω and a current of {1} A. Find the voltage (U = IR).")`Сопротивление проводника ${R0} Ом, сила тока ${I} А. Найди напряжение (U = I · R).`, I * R0, { post: "В" }); });
SP.gen("physics", ["electricity", "pr-circuits"], () => { const R0 = R(2, 20), I = R(1, 10); return num(generatedPrompt("A voltage of {0} V is applied across a resistance of {1} Ω. Find the current (I = U / R).")`Напряжение ${I * R0} В, сопротивление ${R0} Ом. Найди силу тока (I = U / R).`, I, { post: "А" }); });
SP.gen("physics", ["electricity", "pr-circuits"], () => { const a = R(2, 30), b = R(2, 30); return num(generatedPrompt("Two resistors, {0} Ω and {1} Ω, are connected in series. Find their total resistance.")`Резисторы ${a} Ом и ${b} Ом соединены последовательно. Найди общее сопротивление.`, a + b, { post: "Ом" }); });
SP.gen("physics", ["electricity", "pr-circuits"], () => { const U = pick([12, 24, 220]), I = R(1, 10); return num(generatedPrompt("A DC device operates at {0} V and draws {1} A. Find its power (P = UI).")`В цепи постоянного тока напряжение ${U} В, сила тока ${I} А. Найди мощность (P = U · I).`, U * I, { post: "Вт" }); });
SP.gen("physics", ["waves", "pr-waves"], () => { const f = R(2, 50) * 10, l = pick([0.5, 1, 2, 3, 4]); return num(generatedPrompt("A wave has a frequency of {0} Hz and a wavelength of {1} m. Find its speed (v = λν).")`Частота волны ${f} Гц, длина волны ${fmt(l)} м. Найди скорость волны (v = λ · ν).`, fmt(f * l), { post: "м/с" }); });
SP.gen("physics", ["waves", "pr-waves"], () => { const T = pick([0.1, 0.2, 0.5, 2, 4, 5]); return num(generatedPrompt("The period of oscillation is {0} s. Find the frequency (ν = 1 / T).")`Период колебаний ${fmt(T)} с. Найди частоту (ν = 1 / T).`, fmt(1 / T), { post: "Гц" }); });
SP.gen("physics", ["density"], () => { const V = R(2, 20), rho = pick([1000, 2700, 7800, 900]); return num(generatedPrompt("Find the mass of an object with volume {0} m³ and density {1} kg/m³ (m = ρV).")`Найди массу тела объёмом ${String(V / 1000).replace(".", ",")} м³ из вещества плотностью ${rho} кг/м³ (m = ρV).`, fmt(rho * V / 1000), { post: "кг" }); });

/* --------------------------------- Химия --------------------------------- */
const CHEM_M = [["H₂O", 18], ["CO₂", 44], ["NaCl", 58.5], ["H₂SO₄", 98], ["HCl", 36.5], ["NaOH", 40], ["CaCO₃", 100], ["O₂", 32], ["NH₃", 17], ["CH₄", 16], ["Fe₂O₃", 160], ["CuO", 80], ["MgO", 40], ["KOH", 56], ["HNO₃", 63], ["C₂H₅OH", 46]];
const CHEM_Z = [["H", "водород", 1], ["He", "гелий", 2], ["Li", "литий", 3], ["C", "углерод", 6], ["N", "азот", 7], ["O", "кислород", 8], ["Na", "натрий", 11], ["Mg", "магний", 12], ["Al", "алюминий", 13], ["S", "сера", 16], ["Cl", "хлор", 17], ["K", "калий", 19], ["Ca", "кальций", 20], ["Fe", "железо", 26], ["Cu", "медь", 29]];
SP.gen("chemistry", ["chem-calc", "pr-mass"], () => { const [f, M] = pick(CHEM_M); return num(generatedPrompt("Find the molar mass of {0}. Use rounded atomic masses (Cl = 35.5, Fe = 56, Cu = 64).")`Найди молярную массу ${f}. Используй округлённые атомные массы (Cl = 35,5, Fe = 56, Cu = 64).`, fmt(M), { post: "г/моль" }); });
SP.gen("chemistry", ["chem-calc", "pr-stoich"], () => { const [f, M] = pick(CHEM_M.filter(x => Number.isInteger(x[1]))), n = pick([0.5, 1, 2, 3, 4, 5]); return num(generatedPrompt("What is the mass of {0} mol of {1} (m = nM)? Use rounded atomic masses (Fe = 56, Cu = 64).")`Какова масса ${fmt(n)} моль ${f} (m = n · M)? Используй округлённые атомные массы (Fe = 56, Cu = 64).`, fmt(n * M), { post: "г" }); });
SP.gen("chemistry", ["chem-calc", "pr-stoich"], () => { const [f, M] = pick(CHEM_M.filter(x => Number.isInteger(x[1]))), n = R(1, 6); return num(generatedPrompt("How many moles are in {0} g of {1} (n = m / M)? Use rounded atomic masses (Fe = 56, Cu = 64).")`Сколько моль вещества содержится в ${n * M} г ${f} (n = m / M)? Используй округлённые атомные массы (Fe = 56, Cu = 64).`, n, { post: "моль" }); });
SP.gen("chemistry", ["chem-calc", "pr-stoich"], () => { const n = pick([0.5, 1, 2, 3]); return num(generatedPrompt("What volume does {0} mol of ideal gas occupy at 0 °C and 1 atm (V = n × 22.4 L/mol)?")`Какой объём займут ${fmt(n)} моль идеального газа при 0 °C и 1 атм (V = n · 22,4 л/моль)?`, fmt(n * 22.4), { post: "л" }); });
SP.gen("chemistry", ["solutions", "pr-solutions"], () => { const m = pick([50, 100, 200, 250, 400, 500]), w = pick([2, 4, 5, 10, 15, 20, 25]); return num(generatedPrompt("A solution contains {1} g of salt and {0} g of water. Find the mass percentage of salt in the solution.")`В ${fmt(m - m * w / 100)} г воды растворили ${fmt(m * w / 100)} г соли. Найди массовую долю соли в растворе.`, fmt(w), { post: "%" }); });
SP.gen("chemistry", ["solutions", "pr-solutions"], () => { const m = pick([100, 200, 300, 500]), w = pick([5, 10, 20, 25]); return num(generatedPrompt("How many grams of salt are present in {0} g of a {1}% solution?")`Сколько граммов соли содержится в ${m} г ${w}%-ного раствора?`, fmt(m * w / 100), { post: "г" }); });
// Names of elements are common nouns in English prose. Keep symbols case-sensitive.
const elementCase = prompt => ({
  q: prompt.q,
  qEn: () => prompt.qEn().replace(/[A-Z][a-z]{2,}/g, (word, index) => index ? word.toLowerCase() : word)
});
SP.gen("chemistry", ["atoms", "ptable", "mendeleev"], () => { const [s, n, z] = pick(CHEM_Z); return num(elementCase(generatedPrompt("How many electrons are in a neutral atom of {0} ({1})?")`Сколько электронов в нейтральном атоме элемента ${s} (${n})?`), z); });
SP.gen("chemistry", ["atoms", "ptable", "mendeleev"], () => { const [s, n, z] = pick(CHEM_Z); return choice(elementCase(generatedPrompt("What is the atomic number of {0} ({1})?")`Какой порядковый номер у элемента ${n} (${s})?`), z, near(z, R(1, 3))); });

/* ------------------------------- Информатика ------------------------------- */
SP.gen("informatics", ["binary", "pr-numsys"], () => { const n = R(5, 120); return num(generatedPrompt("Convert {0} to binary.")`Переведи число ${n} в двоичную систему счисления.`, n.toString(2), { post: "₂" }); });
SP.gen("informatics", ["binary", "pr-numsys"], () => { const n = R(5, 120); return num(generatedPrompt("Convert the binary number {0}₂ to decimal.")`Переведи двоичное число ${n.toString(2)}₂ в десятичную систему.`, n); });
SP.gen("informatics", ["pr-numsys"], () => { const n = R(20, 255); return num(generatedPrompt("Convert {0} to hexadecimal. Use uppercase letters.")`Переведи число ${n} в шестнадцатеричную систему (буквы — заглавные латинские).`, [n.toString(16).toUpperCase(), n.toString(16)], { post: "₁₆" }); });
SP.gen("informatics", ["pr-numsys"], () => { const n = R(9, 200); return num(generatedPrompt("Convert {0} to octal.")`Переведи число ${n} в восьмеричную систему.`, n.toString(8), { post: "₈" }); });
SP.gen("informatics", ["units"], () => { const k = R(2, 16); return num(generatedPrompt("How many bytes are in {0} KiB?")`Сколько байт в ${k} Кбайт, если 1 Кбайт = 1024 байта?`, k * 1024, { post: "байт" }); });
SP.gen("informatics", ["units"], () => { const b = R(2, 64); return num(generatedPrompt("How many bits are in {0} bytes?")`Сколько бит в ${b} байтах?`, b * 8, { post: "бит" }); });
SP.gen("informatics", ["coding"], () => { const i = pick([8, 16]), K = R(2, 30) * 64; return num(generatedPrompt("A text has {0} characters. Each uses exactly {1} bits. What is its size in bytes?")`В тексте ${K} символов. Каждый занимает ровно ${i} бит. Каков информационный объём текста в байтах?`, K * i / 8, { post: "байт" }); });
SP.gen("informatics", ["coding"], () => { const i = R(2, 8); return num(generatedPrompt("How many distinct symbols can {0} bits encode (N = 2ⁱ)?")`Сколько различных символов можно закодировать ${i} битами (N = 2ⁱ)?`, 2 ** i); });
SP.gen("informatics", ["logic"], () => { const A = R(0, 1), B = R(0, 1), op = pick([["И (∧)", (a, b) => a & b], ["ИЛИ (∨)", (a, b) => a | b]]); return choice(generatedPrompt("What is A {0} B when A = {1} and B = {2}?")`Чему равно A ${op[0]} B при A = ${A}, B = ${B}?`, String(op[1](A, B)), [String(1 - op[1](A, B))]); });
SP.gen("informatics", ["python", "python2"], () => { const a = R(10, 99), b = R(2, 9); const op = pick([["//", Math.floor(a / b)], ["%", a % b]]); return num(generatedPrompt("What does this Python program print?\n{code:print({0} {1} {2})}")`Что выведет программа на Python?\n{code:print(${a} ${op[0]} ${b})}`, op[1]); });
SP.gen("informatics", ["python", "python2"], () => { const n = R(3, 7), s = R(1, 5); return num(generatedPrompt("What is the final value of s?\n{code:s = {0}} · {code:for i in range({1}): s = s + 2}")`Чему будет равна переменная s?\n{code:s = ${s}} · {code:for i in range(${n}): s = s + 2}`, s + 2 * n); });
SP.gen("informatics", ["spreadsheets", "excel"], () => { const v = [R(1, 50), R(1, 50), R(1, 50)]; return num(generatedPrompt("Cells A1, A2, and A3 contain {0}. What does =SUM(A1:A3) return?")`В ячейках A1, A2, A3 записаны числа ${v.join(", ")}. Что покажет формула =СУММ(A1:A3)?`, v[0] + v[1] + v[2]); });
SP.gen("informatics", ["spreadsheets", "excel"], () => { const v = [R(1, 30) * 3, R(1, 30) * 3, R(1, 30) * 3]; return num(generatedPrompt("Cells B1:B3 contain {0}. What does =AVERAGE(B1:B3) return?")`В ячейках B1:B3 — числа ${v.join(", ")}. Что покажет формула =СРЗНАЧ(B1:B3)?`, fmt((v[0] + v[1] + v[2]) / 3)); });

/* --------------------------------- География --------------------------------- */
// Control sets share these prompts with practice. Values in the questions are rounded.
for (const [id, ru, en, result] of [
  ["continents", "Для сравнения возьми площади Евразии 54,6 и Африки 30,3 млн км². На сколько миллионов км² первая больше?", "Use 54.6 million km² for Eurasia and 30.3 million km² for Africa. How much larger is Eurasia in millions of km²?", 24.3],
  ["america-eurasia", "Если площади Северной и Южной Америки равны примерно 24,3 и 17,8 млн км², какова их сумма в миллионах км²?", "North and South America cover about 24.3 and 17.8 million km². Find the combined area in millions of km².", 42.1],
  ["africa-australia", "Антарктида занимает около 14,1 млн км², Австралия — 7,7 млн км². Найди разность в миллионах км².", "Antarctica covers about 14.1 million km² and Australia about 7.7 million km². Find the difference in millions of km².", 6.4],
  ["countries", "Сколько государств — членов ООН имеют общую сухопутную границу с Россией?", "How many UN member states share a land border with Russia?", 14],
  ["ecology", "В каком году по современному календарю был создан Баргузинский заповедник?", "In what year, using the Gregorian calendar, was Barguzin Nature Reserve established?", 1917],
  ["global-problems", "Сколько Целей устойчивого развития ООН принято в 2015 году?", "How many Sustainable Development Goals did the UN adopt in 2015?", 17],
  ["world-countries", "Сколько государств состоит в ООН по данным урока?", "According to the lesson, how many countries are UN member states?", 193]
]) SP.gen("geography", id, () => num({q:ru, qEn:()=>en}, result));

SP.gen("geography", "s25-age-pyramid", () => {
  const b = R(40,115), g = R(40,115);
  return num(generatedPrompt("An age pyramid shows {0} boys and {1} girls aged 5–9. How many children are in this band?")`На пирамиде в группе 5–9 лет ${b} мальчиков и ${g} девочек. Определи общую численность группы.`, b+g);
});
SP.gen("geography", "s25-age-pyramid", () => {
  const share = R(4,23), n = R(12,65)*1000;
  return num(generatedPrompt("A town has {0} people. Children under 15 account for {1}% of them. How many people are under 15?")`В городе ${n} жителей. Дети младше 15 лет составляют ${share} % населения. Сколько таких детей в городе?`, n*share/100);
});
SP.gen("geography", "s25-resources", () => {
  const b = R(40,90), n = R(2,7);
  return num(generatedPrompt("Ore reserves are {0} million tonnes. Output stays at {1} million tonnes a year. How many years will the reserves last if there are no new discoveries or revisions?")`Запасы руды — ${b*n} млн т, ежегодная добыча — ${n} млн т. На сколько лет хватит запаса без пополнения и переоценки?`, b);
});
SP.gen("geography", "s25-resources", () => {
  const years = R(10,30), n = R(4,9);
  return num(generatedPrompt("A deposit can supply {0} million tonnes annually for exactly {1} years. Find its initial reserves in millions of tonnes if there are no revisions.")`При добыче ${n} млн т в год руду можно добывать ровно ${years} лет. Найди начальные запасы в миллионах тонн без переоценки и пополнения.`, n*years);
});
SP.gen("geography", "population", () => {
  const r = R(9,45), n = R(50,150);
  return num(generatedPrompt("A region averages {0} residents per km² over {1} km². How many people live there?")`Средняя плотность населения — ${r} чел./км², площадь — ${n*100} км². Сколько человек живёт в регионе?`, r*n*100);
});
SP.gen("geography", "population", () => {
  const b = R(150,900), d = R(200,850);
  return num(generatedPrompt("A region records {0} births and {1} deaths in a year. Find the natural population change in people. Use a minus sign for a decrease.")`За год в регионе родилось ${b} человек, умерло ${d}. Найди естественный прирост в людях. При убыли поставь знак минус.`, b-d);
});
SP.gen("geography", "s25-rhine", () => {
  const n = R(25,65), river=R(5,20);
  return num(generatedPrompt("Of {0} containers arriving at Rotterdam, {1} continue by river and the rest by rail. How many leave by rail?")`В Роттердам прибыли контейнеры — всего ${n}. Из них по реке отправили ${river}, остальные по железной дороге. Сколько контейнеров отправили по железной дороге?`, n-river);
});
SP.gen("geography","ecology",()=>{
  const growth=R(18,50), extra=R(4,17);
  return num(generatedPrompt("A forest grows {0} m³ of wood annually. Logging removes {1} m³ a year. How many m³ does it lose in a year with no other changes?")`В лесу прирост древесины — ${growth} м³ в год. Вырубают ${growth+extra} м³ в год. На сколько кубометров уменьшится запас за год без других изменений?`, extra);
});
SP.gen("geography","ecology",()=>{
  const loss=R(1,8), years=R(5,9);
  return num(generatedPrompt("A forest loses {0} m³ of timber each year after growth is accounted for. What is the total loss in m³ over {1} years if this rate stays constant?")`С учётом прироста запас древесины ежегодно сокращается на ${loss} м³. На сколько кубометров он уменьшится при том же темпе за ${years} лет?`, loss*years);
});
SP.gen("geography","countries",()=>{
  const n=R(11,37), area=pick([2,4,5,8]);
  return num(generatedPrompt("A country has {0} million residents and covers {1} thousand km². Calculate the average population density in people per km².")`Население страны — ${n} млн человек, площадь — ${area*100} тыс. км². Найди среднюю плотность в людях на квадратный километр.`, n*10/area);
});
SP.gen("geography","countries",()=>{
  const n=R(2,10), d=R(2,18);
  return num(generatedPrompt("A country covers {0} million km² with a mean density of {1} people per km². What is its population in millions?")`Площадь страны — ${n} млн км² при средней плотности ${d} чел./км². Сколько миллионов человек в стране?`, d*n);
});
SP.gen("geography","continents",()=>num({q:"На сколько частей света принято делить Евразию в этой школьной модели?",qEn:()=>"How many world regions does Eurasia comprise in the six-continent convention used here?"},2));
SP.gen("geography", "pr-scale", () => {
  const n=R(2,14), cm=R(3,11);
  return num(generatedPrompt("One centimetre on the map represents {0} km. How many kilometres does {1} cm represent?")`В 1 см на карте ${n} км. Сколько километров на местности соответствует ${cm} см?`, n*cm);
});
SP.gen("geography", "pr-scale", () => {
  const d=R(2,16), cm=R(4,11);
  return num(generatedPrompt("A distance of {0} km is shown on a map with a scale of 1 to {1}. Find its length on the map in centimetres.")`Расстояние ${d*cm} км показано в масштабе 1 к ${d*100000}. Какова длина отрезка на карте в сантиметрах?`, cm);
});
SP.gen("geography", "pr-scale", () => {
  const lo=R(10,40), step=R(2,12);
  return num(generatedPrompt("Two points on one meridian lie at {0}° N and {1}° N. How far apart are they along the meridian in km, using 111 km per degree?")`Две точки на одном меридиане лежат на ${lo}° и ${lo+step}° северной широты. Сколько между ними километров вдоль меридиана, если на каждый градус приходится 111 км?`, step*111);
});
SP.gen("geography", "pr-scale", () => {
  const n=R(2,17), scale=R(2,9);
  return num(generatedPrompt("One centimetre on a plan stands for {0} m. What distance in centimetres on the ground does a {1} cm segment on the plan represent?")`В 1 см на плане ${n*10} м. Каково расстояние на местности в сантиметрах, если отрезок на плане равен ${scale} см?`, n*scale*1000);
});
SP.gen("geography", "pr-time", () => {
  const t=R(2,11);
  return num(generatedPrompt("How many degrees does Earth turn relative to the direction of the Sun in {0} hours if it turns through 15° per hour?")`На сколько градусов Земля повернётся за ${t} ч относительно направления на Солнце, если принять скорость вращения равной 15° в час?`, t*15);
});
SP.gen("geography", "pr-time", () => {
  const lat=R(12,75);
  return num(generatedPrompt("What is the Sun’s altitude in degrees at local solar noon at {0}° N when the solar declination is 0°?")`Найди высоту Солнца в градусах в местный солнечный полдень при склонении 0° на широте ${lat}° с. ш.`, 90-lat);
});
SP.gen("geography", "pr-time", () => {
  const utc=R(9,18), d=R(2,5);
  return num(generatedPrompt("It is {1}:00 in the UTC+{0} time zone. What is the hour in UTC?")`В зоне UTC+${d} часы показывают ${utc} ч ровно. Сколько полных часов показывают в это время часы по UTC?`, utc-d);
});
SP.gen("geography", "pr-climate", () => {
  const hi=R(4,20), cold=R(1,20);
  return num(generatedPrompt("The day’s highest temperature was +{0} °C and its lowest was −{1} °C. What was the daily temperature range in degrees Celsius?")`Самая высокая температура за сутки +${hi} °C, самая низкая −${cold} °C. Чему равна суточная амплитуда в градусах Цельсия?`, hi+cold);
});
SP.gen("geography", "pr-climate", () => {
  const av=R(-8,17), delta=R(2,7);
  return num(generatedPrompt("Four readings were {0} °C, {1} °C, {2} °C and {3} °C. Find their arithmetic mean in degrees Celsius.")`Четыре наблюдения дали ${av-delta} °C, ${av+1} °C, ${av+delta} °C и ${av-1} °C. Найди среднее арифметическое в градусах Цельсия.`, av);
});
SP.gen("geography", "pr-climate", () => {
  const actual=R(2,16);
  return num(generatedPrompt("Air contains {0} g of water vapour per m³. At the same temperature, saturated air contains 20 g per m³. What is the relative humidity as a percentage?")`В 1 м³ воздуха содержится ${actual} г водяного пара. При той же температуре для насыщения нужно всего 20 г в 1 м³. Какова относительная влажность в процентах?`, 5*actual);
});
SP.gen("geography", "pr-population", () => {
  const a=R(20,250), d=R(20,250);
  return num(generatedPrompt("During one year {0} people moved into a district and {1} moved out. Find net migration in people. Use a minus sign for a decrease.")`За один год число прибывших в район составило ${a}, выбывших — ${d}. Найди сальдо миграции в людях. При убыли поставь знак минус.`, a-d);
});
SP.gen("geography", "pr-population", () => {
  const b=R(4,16), d=R(7,18), n=R(10,50);
  return num(generatedPrompt("There were {0} live births and {1} deaths, with zero net migration and no other changes. Find the population change in people. Use a minus sign for a decrease.")`Число родившихся — ${b*n}, умерших — ${d*n}, сальдо миграции равно нулю. На сколько человек изменилось население при прочих равных условиях? Убыль укажи со знаком минус.`, (b-d)*n);
});
SP.gen("geography", "pr-population", () => {
  const p=R(15,86), total=R(2,15);
  return num(generatedPrompt("Of a region’s {0} thousand inhabitants, {1} thousand live in urban areas. What percentage of the population is urban?")`Всего в регионе ${total*100} тыс. жителей. Из них ${p*total} тыс. — городское население. Найди долю городского населения в процентах.`, p);
});
SP.gen("geography", "world-economy", () => {
  const n=R(4,12), f=R(12,75), price=R(30,60);
  return num(generatedPrompt("A bakery paid {0} units for flour to make {1} loaves. Households bought all the bread at {2} units per loaf. What was the value of the final output?")`Пекарня купила муку за ${f} единиц и выпекла из неё ${n} одинаковых буханок. Семьи купили их по ${price} единиц за штуку. Чему равна стоимость конечного выпуска по этим продажам?`, n*price);
});
SP.gen("geography", "world-economy", () => {
  return num({q:"Сколько государств входит в Евразийский экономический союз по данным урока?",qEn:()=>"How many countries belong to the Eurasian Economic Union in this lesson?"}, 5);
});
SP.gen("geography", "world-countries", () => {
  return num({q:"Сколько у Совета Безопасности ООН постоянных членов?",qEn:()=>"How many permanent members does the UN Security Council have?"}, 5);
});
SP.gen("geography", "world-countries", () => {
  return num({q:"Сколько государств со статусом наблюдателя при ООН перечислено в уроке?",qEn:()=>"How many UN non-member observer states are named in the lesson?"}, 2);
});
SP.gen("geography", "global-problems", () => {
  return num({q:"До какого года рассчитана принятая в 2015 году Повестка дня ООН в области устойчивого развития?",qEn:()=>"What is the target year of the UN Agenda for Sustainable Development adopted in 2015?"}, 2030);
});
SP.gen("geography", "global-problems", () => {
  const n=R(30,75),saved=R(5,25);
  return num(generatedPrompt("A school used to discard {0} kg of food each week. A new menu cut weekly waste by {1} kg. How many kilograms are discarded per week now?")`Раньше в школе выбрасывали ${n} кг продуктов в неделю. После изменения меню потери сократились на ${saved} кг в неделю. Сколько килограммов теперь выбрасывают за неделю?`, n-saved);
});
SP.gen("geography", "world-economy", () => {
  const n=R(35,75),t=R(3,14);
  return num(generatedPrompt("Services account for {0}% of employment in a region with {1} thousand workers. How many thousand people work in services?")`Сфера услуг даёт работу ${n} % занятых региона. Всего в экономике занято ${t*100} тыс. человек. Сколько тысяч человек работает в сфере услуг?`, n*t);
});
SP.gen("geography", "population", () => {
  const x=R(120,400), y=R(60,200);
  return num(generatedPrompt("Natural increase was {0} people and net migration was +{1} people in one year. With no other changes, by how many people did the population grow?")`Естественный прирост за год составил ${x} чел., миграционный прирост — ${y} чел. Нет иных изменений. На сколько человек выросло население?`, x+y);
});
SP.gen("geography", ["maps", "pr-scale"], () => { const sc = pick([10000, 25000, 50000, 100000, 200000, 500000, 1000000]), cm = R(2, 12); return num(generatedPrompt("A map has scale 1:{0}. Two points are {1} cm apart on the map. Find the actual distance in kilometers.")`Масштаб карты 1 : ${sc.toLocaleString("ru-RU")}. Расстояние на карте ${cm} см. Каково расстояние на местности в километрах?`, fmt(cm * sc / 100000), { post: "км" }); });
SP.gen("geography", ["pr-time"], () => { const msk = R(6, 18), d = pick([[2, "Екатеринбург"], [4, "Красноярск"], [7, "Владивосток"], [-1, "Калининград"], [9, "Петропавловск-Камчатский"], [5, "Иркутск"]]); return num(generatedPrompt("It is {0}:00 in Moscow. What time is it in {1} (offset from Moscow: {2}{3} h)? Give the hour.")`В Москве ${msk}:00. Сколько времени в городе ${d[1]} (разница с Москвой ${d[0] > 0 ? "+" : ""}${d[0]} ч)? Ответ — число часов.`, (msk + d[0] + 24) % 24, { post: ":00" }); });
SP.gen("geography", ["atmo", "pr-climate"], () => { const t = R(10, 30), h = R(1, 5); return num(generatedPrompt("The temperature at the foot of a mountain is +{0} °C. What is the temperature {1} km higher if it falls by 6 °C per kilometer?")`У подножия горы +${t} °C. Какая температура на высоте ${h} км, если с подъёмом на 1 км воздух охлаждается на 6 °C?`, t - 6 * h, { post: "°C" }); });
SP.gen("geography", ["population", "pr-population"], () => { const S = R(2, 30) * 1000, d = R(2, 120); return num(generatedPrompt("A region has an area of {0} km² and a population of {1}. Find the population density.")`Площадь региона ${S.toLocaleString("ru-RU")} км², население ${(S * d).toLocaleString("ru-RU")} человек. Найди плотность населения.`, d, { post: "чел./км²" }); });

/* --------------------------- Физкультура, ОБЖ, окружающий мир --------------------------- */
SP.gen("pe", ["pulse"], () => {
  const age = R(2, 7) * 10;
  return num(generatedPrompt("For an adult aged {0}, use 220 minus age to estimate maximum heart rate in beats per minute.")`Возраст взрослого в годах — ${age}. По формуле «220 минус возраст» оцени максимальную частоту пульса в ударах в минуту.`, 220 - age, { post: "уд/мин" });
});
SP.gen("pe", ["pr-bmi"], () => {
  const [h, m] = pick([[1.65, 60], [1.71, 66], [1.72, 72], [1.8, 79], [1.89, 84]]);
  return num(generatedPrompt("Use the example data for an adult (height {0} m, mass {1} kg). Calculate m / h² to one decimal place. No interpretation is required.")`Используй условные данные взрослого: рост ${fmt(h)} м, масса ${m} кг. Вычисли m / h² и округли до десятых. Интерпретировать результат не нужно.`, fmt(Math.round(m / h / h * 10) / 10));
});
SP.gen("pe", ["pulse", "pr-bmi"], () => { const p = R(15, 30); return num(generatedPrompt("There were {0} heartbeats in 15 seconds. What is the heart rate in beats per minute?")`Число ударов за 15 секунд равно ${p}. Оцени частоту пульса в ударах в минуту.`, p * 4, { post: "уд./мин" }); });
SP.gen("pe", ["pulse"], () => {
  const p = R(32, 45);
  return num(generatedPrompt("A count gives {0} heartbeats in 30 seconds. Estimate the number of beats per minute.")`Число ударов за 30 с равно ${p}. Сколько это ударов в минуту?`, p * 2, { post: "уд./мин" });
});
SP.gen("okrmir", ["weather14"], () => { const t1 = R(-15, 5), d = R(2, 12); return num(generatedPrompt("The temperature was {0} °C in the morning. By lunchtime it had risen by {1} °C. What was the temperature then?")`Утром термометр показывал ${t1} °C, к обеду потеплело на ${d} °C. Сколько градусов стало?`, t1 + d, { post: "°C" }); });
SP.gen("okrmir", "space", () => {
  const turns = R(2, 6);
  return num(generatedPrompt("Earth takes about 24 hours to complete one day and night. About how many hours are there in {0} days?")`В сутках 24 часа. Сколько часов в ${turns} сутках?`, turns * 24);
});
SP.gen("okrmir", "planets14", () =>
  num({ q: "Сколько ледяных гигантов среди восьми планет Солнечной системы?", qEn: () => "How many of the eight planets in the Solar System are ice giants?" }, 2));
SP.gen("okrmir", "heritage14", () =>
  num({ q: "Сколько глав у Преображенской церкви в Кижах?", qEn: () => "How many domes does the Church of the Transfiguration at Kizhi have?" }, 22));
SP.gen("okrmir", "heritage14", () =>
  num({ q: "Какова наибольшая глубина Байкала в метрах?", qEn: () => "What is Lake Baikal’s maximum depth in metres?" }, 1642));
SP.gen("okrmir", "orient", () =>
  num({ q: "Сколько основных сторон горизонта без промежуточных направлений?", qEn: () => "How many cardinal directions are there, excluding intermediate directions?" }, 4));

/* ---------------------------- История: правители ---------------------------- */
SP.gen("history", ["rulers"], () => {
  const starts = new Set(), names = new Set();
  const all = SP.RULERS.flatMap(e => e.list).filter(r => /^\d{3,4}–\d{3,4}$/.test(r[1]));
  const rs = shuffle(all).filter(([r, p]) => {
    const year = parseInt(p);
    if (starts.has(year) || names.has(r)) return false;
    starts.add(year); names.add(r); return true;
  }).slice(0, 4).sort((a, b) => parseInt(a[1]) - parseInt(b[1]));
  return { type: "order", q: "Расставь имена по первой дате в каждой карточке, начиная с самой ранней.",
    qEn: () => "Order the names by the first year shown on each card, earliest first.", items: rs.map(r => r[0]), reviewLabels: SP.rulerNames };
});
SP.gen("history", ["rulers"], () => {
  const all = SP.RULERS.flatMap(e => e.list).filter(r => /^\d{3,4}–\d{3,4}$/.test(r[1]));
  const r = pick(all);
  const t = choice(generatedPrompt("Which card lists the dates “{0}”?")`К чьей карточке относятся даты «${r[1]}»?`, r[0], shuffle(all.filter(x => x[1] !== r[1] && x[0] !== r[0])).map(x => x[0]));
  t.reviewLabels = SP.rulerNames;
  return t;
});

/* -------------------- Русский язык: банки слов для орфограмм -------------------- */
const RU_ZHI = ["ж[и]вот", "ш[и]рокий", "маш[и]на", "ч[а]шка", "полезная пищ[а]", "щ[у]ка", "ч[у]до", "новые лыж[и]", "высокие камыш[и]", "тёмная туч[а]", "площ[а]дь", "я ищ[у]", "ж[и]раф", "ш[и]пы", "берёзовая рощ[а]", "ч[а]йник", "я крич[у]", "восковая свеч[а]"].filter(w => w.includes("["));
SP.gen("russian14", ["zhishi"], () => ({ type: "fill", q: "Вставь пропущенную букву.", text: shuffle(RU_ZHI).slice(0, 5).join(", "), extra: ["ы", "я", "ю"] }));
const RU_PAIR = [["ду[б]", "дубы"], ["гла[з]", "глаза"], ["сне[г]", "снега"], ["кро[т]", "кроты"], ["моро[з]", "морозы"], ["хле[б]", "хлеба"], ["мё[д]", "медовый"], ["но[ж]", "ножи"], ["шар[ф]", "шарфы"], ["ко[т]", "коты"], ["сапо[г]", "сапоги"], ["ёр[ш]", "ерши"], ["коро[в]ка", "корова"], ["ло[д]ка", "лодочка"]];
SP.gen("russian14", ["paired"], () => ({ type: "fill", q: "Вставь парную согласную (проверь словом, где после неё гласный).", text: shuffle(RU_PAIR).slice(0, 5).map(([w, check]) => w + " (" + check + ")").join(", "), extra: ["п", "с", "к", "д", "ш"] }));
SP.gen("russian14", ["paired"], () => { const ps = shuffle(RU_PAIR).slice(0, 3); return { type: "match", q: "Подбери проверочное слово.", pairs: ps.map(([w, c]) => [w.replace(/\[(.)\]/, "$1"), c]) }; });
SP.gen("russian14", ["capital"], () => {
  const big = ["Москва", "Волга", "Пушкин", "Мурка", "Байкал", "Казань", "Ирина", "Барсик", "Урал", "Нева"], small = ["город", "река", "поэт", "кошка", "озеро", "девочка", "собака", "гора", "улица", "лес"];
  return { type: "sort", q: "Какие слова в середине предложения нужно начать с большой буквы? Среди слов есть географические названия, имена, фамилии и клички животных.", qEn: () => "Which words need a capital letter in the middle of a sentence? The list includes place names, first names, surnames and pets’ names.", groups: ["С большой", "С маленькой"], items: shuffle([...shuffle(big).slice(0, 3).map(w => [w.toLowerCase(), 0]), ...shuffle(small).slice(0, 3).map(w => [w, 1])]) };
});
const RU_POS = [["ёлка", 0], ["дом", 0], ["ученик", 0], ["радость", 0], ["зелёный", 1], ["весёлая", 1], ["тёплое", 1], ["высокий", 1], ["бежать", 2], ["рисует", 2], ["читал", 2], ["поёт", 2]];
SP.gen("russian14", ["pos14"], () => ({ type: "sort", q: "Распредели слова по частям речи.", groups: ["Существительное", "Прилагательное", "Глагол"], items: shuffle([0, 1, 2].flatMap(g => shuffle(RU_POS.filter(x => x[1] === g)).slice(0, 2))) }));
const RU_PRE = [["пр[е]красный", "е"], ["пр[и]ехать", "и"], ["пр[и]морский", "и"], ["пр[е]мудрый", "е"], ["пр[и]клеить", "и"], ["пр[е]рвать", "е"], ["пр[и]школьный", "и"], ["пр[е]высить", "е"], ["пр[и]открыть", "и"], ["пр[е]увеличить", "е"]];
SP.gen("russian", ["prefixes"], () => ({ type: "fill", q: "Вставь Е или И в приставку ПРЕ-/ПРИ-.", text: shuffle(RU_PRE).slice(0, 5).map(x => x[0]).join(", "), extra: [] }));
const RU_ZS = ["ра[с]сказ", "бе[з]донный", "и[с]пить", "ра[з]бить", "во[с]ход", "бе[с]конечный", "и[з]давна", "ни[з]вергнуть", "ра[с]писание", "бе[з]дельник"];
SP.gen("russian", ["prefixes"], () => ({ type: "fill", q: "Вставь З или С на конце приставки.", text: shuffle(RU_ZS).slice(0, 5).join(", "), extra: [] }));
const RU_NE = [["(не)брежный", 0], ["(не)навидеть", 0], ["(не)вежа", 0], ["(не)был", 1], ["(не)знал", 1], ["(не)видя", 1], ["(не)весёлый, а грустный", 1], ["(не)далеко, а близко", 1]];
SP.gen("russian", ["ne"], () => ({ type: "sort", q: "НЕ слитно или раздельно?", groups: ["Слитно", "Раздельно"], items: shuffle([...shuffle(RU_NE.filter(x => !x[1])).slice(0, 2), ...shuffle(RU_NE.filter(x => x[1])).slice(0, 3)]) }));

/* -------------------------- Английский: неправильные глаголы -------------------------- */
const EN_IRR = [["go", "went", "gone", "идти"], ["see", "saw", "seen", "видеть"], ["write", "wrote", "written", "писать"], ["take", "took", "taken", "брать"], ["eat", "ate", "eaten", "есть"], ["buy", "bought", "bought", "покупать"], ["swim", "swam", "swum", "плавать"], ["give", "gave", "given", "давать"], ["do", "did", "done", "делать"], ["come", "came", "come", "приходить"], ["drink", "drank", "drunk", "пить"], ["speak", "spoke", "spoken", "говорить"], ["know", "knew", "known", "знать"], ["make", "made", "made", "делать, создавать"]];
SP.gen("english", ["past", "perfect"], () => { const v = pick(EN_IRR); return num(generatedPrompt("Write the simple past of “{0}” ({1}).")`Напиши вторую форму (Past Simple) глагола «${v[0]}» (${v[3]}).`, v[1]); });
SP.gen("english", ["perfect", "passive"], () => { const v = pick(EN_IRR); return num(generatedPrompt("Write the past participle of “{0}”.")`Напиши третью форму (Past Participle) глагола «${v[0]}».`, v[2]); });
SP.gen("english", ["present"], () => {
  const [p, ok, base, past] = pick([
    ["He", "plays", "play", "played"], ["She", "watches", "watch", "watched"],
    ["My cat", "sleeps", "sleep", "slept"], ["Tom", "goes", "go", "went"],
    ["It", "flies", "fly", "flew"]
  ]);
  return choice(generatedPrompt("Choose the correct simple present form. {0} ___ every day.")`Выбери верную форму: ${p} ___ every day. (Present Simple)`, ok, [base, base + "ing", past]);
});
SP.gen("english14", ["plural"], () => { const w = pick([["box", "boxes"], ["cat", "cats"], ["child", "children"], ["mouse", "mice"], ["tooth", "teeth"], ["bus", "buses"], ["man", "men"], ["baby", "babies"], ["dog", "dogs"], ["fox", "foxes"]]); return num(generatedPrompt(w[0] === "mouse" ? "Write the plural for the animal: one {0} → two …" : "Write the plural: one {0} → two …")`Напиши множественное число: one ${w[0]} → two …${w[0] === "mouse" ? " (животное)" : ""}`, w[0] === "bus" ? [w[1], "busses"] : w[1]); });
SP.gen("english14", ["articles"], () => { const w = pick(["apple", "orange", "egg", "umbrella", "elephant", "cat", "dog", "book", "pen", "ball", "owl", "bike"]); return choice(generatedPrompt("Which indefinite article fits the gap? ___ {0}")`Какой неопределённый артикль поставить на месте пропуска? ___ ${w}`, /^[aeiou]/.test(w) ? "an" : "a", ["a", "an"]); });
SP.gen("english14", ["numbers-dates"], () => { const n = R(11, 99); const ones = ["", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine"], teens = ["ten", "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen"], tens = ["", "", "twenty", "thirty", "forty", "fifty", "sixty", "seventy", "eighty", "ninety"]; const w = n < 20 ? teens[n - 10] : tens[n / 10 | 0] + (n % 10 ? "-" + ones[n % 10] : ""); return num(generatedPrompt("Write {0} in English. Use a hyphen between the tens and the ones if both are present.")`Напиши число ${n} словами по-английски. Если есть и десятки, и единицы, поставь между ними дефис.`, [w, w.replace("-", "‐"), w.replace("-", "‑")]); });

/* ------------------------- Музыка: длительности и лад ------------------------- */
SP.gen("music14", ["rhythm"], () => { const a = pick([["целой", 4], ["половинной", 2], ["четвертной", 1]]), b = pick([["половинных", 2], ["четвертных", 1], ["восьмых", 0.5]].filter(x => x[1] < a[1])); return num(generatedPrompt("How many {0} notes fit in one {1} note?")`Сколько ${b[0]} длительностей помещается в одной ${a[0]}?`, a[1] / b[1]); });
SP.gen("music14", ["notes"], () => { const notes = ["до", "ре", "ми", "фа", "соль", "ля", "си"]; const i = R(0, 5); const names = ["do", "re", "mi", "fa", "sol", "la", "si"];
  return num(generatedPrompt(`Which solfège note comes after “${names[i]}”?`)`Какая нота идёт после ноты «${notes[i]}»?`, notes[i + 1], { answerEn: [names[i+1], ...(i===5 ? ["ti"] : i===3 ? ["so"] : [])] }); });
