// «Числовой истребитель». Условия рассчитаны на устный счёт во время полёта.
"use strict";

(() => {
  const int = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const pick = items => items[int(0, items.length - 1)];
  const sup = n => String(n).replace(/\d/g, digit => "⁰¹²³⁴⁵⁶⁷⁸⁹"[digit]);
  const sub = n => String(n).replace(/\d/g, digit => "₀₁₂₃₄₅₆₇₈₉"[digit]);
  const signed = { min: -Infinity };
  const triples = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17]];

  // В каждом классе чередуем типы примеров. Ответ хранится числом до локализации.
  const grades = [
    null,
    [
      () => {
        const a = int(1, 10), b = int(1, 10);
        return [`${a} + ${b} = ?`, a + b, { max: 20 }];
      },
      () => {
        const a = int(3, 20), b = int(1, a);
        return [`${a} − ${b} = ?`, a - b, { max: a }];
      },
      () => {
        const a = int(1, 9), b = int(1, 10);
        return [`? + ${a} = ${a + b}`, b, { max: 10 }];
      },
      () => {
        const a = int(5, 15), b = int(1, a);
        return [`${a} − ? = ${a - b}`, b, { max: a }];
      },
    ],
    [
      () => {
        const a = int(11, 80), b = int(5, 100 - a);
        return [`${a} + ${b} = ?`, a + b, { max: 100 }];
      },
      () => {
        const a = int(20, 99), b = int(3, a);
        return [`${a} − ${b} = ?`, a - b];
      },
      () => {
        const a = int(2, 3), b = int(2, 10);
        return [`${a} × ${b} = ?`, a * b, { step: a }];
      },
      () => {
        const a = int(2, 3), b = int(2, 10);
        return [`${a * b} ÷ ${a} = ?`, b];
      },
      t => {
        const a = int(1, 9), b = int(1, 9);
        return [t(`${a} дм ${b} см = ? см`, `${a} dm ${b} cm = ? cm`), a * 10 + b, { step: 10 }];
      },
    ],
    [
      () => {
        const a = int(4, 9), b = int(3, 9);
        return [`${a} × ${b} = ?`, a * b, { step: a }];
      },
      () => {
        const a = int(4, 9), b = int(2, 9);
        return [`${a * b} ÷ ${a} = ?`, b];
      },
      () => {
        const a = int(2, 9), b = int(2, 6), c = int(2, 6);
        return [`${a} + ${b} × ${c} = ?`, a + b * c, { trap: (a + b) * c }];
      },
      () => {
        const a = int(3, 8), b = int(2, 7), c = int(1, a * b - 1);
        return [`(${c} + ${a * b - c}) ÷ ${a} = ?`, b];
      },
      t => {
        const a = int(2, 10);
        return [t(`Квадрат, сторона ${a}. P = ?`, `Square, side ${a}. Perimeter = ?`), 4 * a, { step: 2, trap: a * a }];
      },
    ],
    [
      () => {
        const a = int(11, 24), b = int(2, 5);
        return [`${a} × ${b} = ?`, a * b, { step: b }];
      },
      () => {
        const a = int(3, 9), b = int(11, 20);
        return [`${a * b} ÷ ${a} = ?`, b, { trap: a }];
      },
      t => {
        const h = int(1, 6), m = pick([5, 10, 15, 20, 30, 45]);
        return [t(`${h} ч ${m} мин = ? мин`, `${h} h ${m} min = ? min`), h * 60 + m, { step: 15, trap: h * 100 + m }];
      },
      t => {
        const v = 10 * int(3, 9), h = int(2, 5);
        return [t(`${v} км/ч × ${h} ч = ? км`, `${v} km/h × ${h} h = ? km`), v * h, { step: 10 }];
      },
      t => {
        const a = int(3, 12), b = int(2, 8);
        return [t(`Площадь прямоугольника ${a} × ${b}?`, `Area of a ${a} × ${b} rectangle?`), a * b, { step: b, trap: 2 * (a + b) }];
      },
    ],
    [
      t => {
        const p = pick([5, 10, 20, 25, 50, 75]), n = int(1, 10) * 20;
        return [t(`${p}% от ${n} = ?`, `${p}% of ${n} = ?`), p * n / 100, { step: p / 5 }];
      },
      (t, fmt) => {
        const a = int(1, 49), b = int(1, 49);
        return [`${fmt(a / 10)} + ${fmt(b / 10)} = ?`, (a + b) / 10, { step: 0.1 }];
      },
      t => {
        const d = int(3, 9), a = int(2, d - 1), b = int(2, 10);
        return [t(`${a}/${d} от ${d * b} = ?`, `${a}/${d} of ${d * b} = ?`), a * b, { step: b, trap: b }];
      },
      (t, fmt) => {
        const a = int(1, 9) * 10 + int(1, 9);
        return [`${fmt(a / 100)} × 10 = ?`, a / 10, { step: 1, trap: a }];
      },
      t => {
        const a = int(2, 7);
        return [t(`Куб, ребро ${a}. Объём = ?`, `Cube, edge ${a}. Volume = ?`), a ** 3, { step: a, trap: a * a }];
      },
    ],
    [
      () => {
        const a = int(2, 15), b = int(2, 15);
        return [`−${a} + ${b} = ?`, b - a, { ...signed, trap: a - b }];
      },
      () => {
        const a = int(2, 9), b = int(2, 9);
        return [`−${a} × (−${b}) = ?`, a * b, { ...signed, step: b, trap: -a * b }];
      },
      () => {
        const a = int(2, 20), b = int(2, 20);
        return [`|−${a}| − ${b} = ?`, a - b, { ...signed, trap: b - a }];
      },
      () => {
        const a = int(2, 8), b = int(3, 9), k = int(2, 6);
        return [`x/${b * k} = ${a}/${b}. x = ?`, a * k, { step: k, trap: a }];
      },
      t => {
        const d = int(2, 10), n = int(2, 7);
        return [t(`НОД(${d * n}, ${d * (n + 1)}) = ?`, `GCD(${d * n}, ${d * (n + 1)}) = ?`), d, { min: 1 }];
      },
    ],
    [
      (t, fmt) => {
        const a = int(2, 7), b = int(1, 9), x = int(-5, 7);
        return [`${a}x + ${b} = ${fmt(a * x + b)}. x = ?`, x, signed];
      },
      (t, fmt) => {
        const a = int(2, 6), b = int(1, 9), x = int(-4, 6);
        return [`f(x) = ${a}x − ${b}. f(${fmt(x)}) = ?`, a * x - b, { ...signed, trap: a * x + b }];
      },
      () => {
        const a = int(2, 7), b = int(2, 6), c = int(1, 5);
        return [`${a}${sup(b)} × ${a}${sup(c)} = ${a}ˣ. x = ?`, b + c, { trap: b * c }];
      },
      t => {
        const a = int(2, 9) * 10, b = int(2, 7) * 10;
        return [t(`Углы треугольника ${a}°, ${b}°, ?°`, `Triangle angles ${a}°, ${b}°, ?°`), 180 - a - b, { step: 10, min: 10, max: 170 }];
      },
      () => {
        const a = int(2, 9);
        return [`(${a}x)² = kx², x ≠ 0. k = ?`, a * a, { trap: a * 2 }];
      },
    ],
    [
      () => {
        const n = int(3, 16);
        return [`√${n * n} = ?`, n];
      },
      () => {
        const a = int(2, 7), b = int(1, 6);
        return [`√(${a * a} × ${b * b}) = ?`, a * b, { trap: a + b }];
      },
      t => {
        const [a, b, c] = pick(triples);
        return [t(`Катеты ${a} и ${b}. Гипотенуза = ?`, `Legs ${a} and ${b}. Hypotenuse = ?`), c, { min: b + 1, trap: a + b }];
      },
      t => {
        const b = int(2, 8), c = int(1, 9);
        const equation = `x² + ${b}x + ${c} = 0`;
        return [t(`Дискриминант ${equation}?`, `Discriminant of ${equation}?`), b * b - 4 * c, { ...signed, step: 4, trap: b * b + 4 * c }];
      },
      () => {
        const a = int(2, 8), x = int(2, 9);
        return [`y = ${a * x}/x, x = ${x}. y = ?`, a, { min: 1 }];
      },
    ],
    [
      t => {
        const a = int(1, 7), d = int(2, 6), n = int(3, 7);
        return [t(`Арифм. прогр. a₁=${a}, d=${d}. a${sub(n)}=?`, `Arithmetic a₁=${a}, d=${d}. a${sub(n)}=?`), a + (n - 1) * d, { step: d, trap: a + n * d }];
      },
      t => {
        const b = int(1, 6), q = int(2, 3), n = int(3, 4);
        return [t(`Геом. прогр. b₁=${b}, q=${q}. b${sub(n)}=?`, `Geometric b₁=${b}, r=${q}. b${sub(n)}=?`), b * q ** (n - 1), { step: b, trap: b * q ** n }];
      },
      t => {
        const a = int(1, 6), b = int(a + 1, 10);
        return [t(`Больший корень x²−${a + b}x+${a * b}=0?`, `Larger root of x²−${a + b}x+${a * b}=0?`), b, { trap: a }];
      },
      (t, fmt) => {
        const x = int(-5, 8), y = int(1, 9);
        return [`x+y=${fmt(x + y)}, x−y=${fmt(x - y)}. x=?`, x, { ...signed, trap: y }];
      },
      t => {
        const n = int(1, 9);
        return [t(`Красных карт ${n} из 10. P(красной)?`, `Red cards ${n} out of 10. P(red)?`), n / 10, { step: 0.1, max: 1, trap: (10 - n) / 10 }];
      },
    ],
    [
      () => {
        const a = int(2, 5), x = int(1, 4);
        return [`${a}ˣ = ${a ** x}. x = ?`, x];
      },
      () => {
        const a = int(2, 5), n = int(0, 4);
        return [`log${sub(a)} ${a ** n} = ?`, n];
      },
      () => {
        const n = int(2, 9);
        return [`∛${n ** 3} = ?`, n];
      },
      () => {
        const k = 2 * int(1, 8);
        const [expression, value] = pick([["sin 30°", 0.5], ["cos 60°", 0.5], ["cos 120°", -0.5], ["sin 270°", -1], ["cos 180°", -1]]);
        return [`${k} × ${expression} = ?`, k * value, { ...signed, trap: -k * value }];
      },
      t => {
        const area = 3 * int(2, 9), h = int(2, 6);
        return [t(`Пирамида, S осн.=${area}, h=${h}. V=?`, `Pyramid, base area ${area}, h=${h}. V=?`), area * h / 3, { step: h, trap: area * h }];
      },
    ],
    [
      (t, fmt) => {
        const a = int(2, 4), b = int(1, 8), x = int(-3, 4);
        return [`f(x)=${a}x²+${b}x. f′(${fmt(x)})=?`, 2 * a * x + b, { ...signed, trap: 2 * a * x }];
      },
      (t, fmt) => {
        const b = int(2, 8), x = int(-4, 4);
        return [`f(x)=x³−${b}x. f′(${fmt(x)})=?`, 3 * x * x - b, { ...signed, trap: 3 * x * x + b }];
      },
      () => {
        const n = int(2, 6), a = int(1, 4);
        return [`∫₀${sup(n)} ${2 * a}x dx = ?`, a * n * n, { step: a, trap: 2 * a * n * n }];
      },
      () => {
        const a = int(2, 5), n = int(1, 3), b = int(1, 8);
        return [`log${sub(a)}(x − ${b}) = ${n}. x = ?`, a ** n + b, { min: b + 1, trap: a ** n }];
      },
      t => {
        const a = int(2, 7), b = int(1, 12);
        return [t(`Минимум x² − ${2 * a}x + ${b}?`, `Minimum of x² − ${2 * a}x + ${b}?`), b - a * a, { ...signed, trap: a }];
      },
      t => {
        const r = int(2, 5), h = int(2, 7);
        return [t(`Цилиндр, r=${r}, h=${h}. V/π = ?`, `Cylinder, r=${r}, h=${h}. V/π = ?`), r * r * h, { step: h, trap: 2 * r * h }];
      },
    ],
    // Уровень 12 выбирается отдельно от школьных классов.
    [
      () => {
        const a = int(1, 6), b = int(1, 6), c = int(1, 6), d = int(1, 6);
        return [`det [[${a}, ${b}], [${c}, ${d}]] = ?`, a * d - b * c, { ...signed, trap: b * c - a * d }];
      },
      t => {
        const a = int(1, 9), b = int(1, 9), c = int(1, 9), d = int(1, 9);
        return [`${t("След", "Trace")} [[${a}, ${b}], [${c}, ${d}]] = ?`, a + d, { trap: b + c }];
      },
      () => {
        const a = int(1, 6), b = int(1, 6), c = int(1, 6), d = int(1, 6);
        return [`(${a}, ${b}) · (${c}, −${d}) = ?`, a * c - b * d, { ...signed, trap: a * c + b * d }];
      },
      () => {
        const a = int(2, 9), b = int(2, 5);
        return [`lim (x→0) sin(${a * b}x)/(${b}x) = ?`, a, { trap: a * b }];
      },
      () => {
        const a = int(1, 8), b = int(2, 6), c = int(1, 9), d = int(1, 9);
        return [`lim (x→∞) (${a * b}x+${c})/(${b}x+${d}) = ?`, a, { trap: a * b }];
      },
      () => {
        const a = int(2, 4), x = int(1, 4), y = int(1, 4);
        return [`f(x,y)=${a}x²y. fₓ(${x}, ${y})=?`, 2 * a * x * y, { step: a, trap: a * x * x }];
      },
      () => {
        const a = int(1, 7), b = int(2, 5);
        return [`f(x)=ln(${a * b}x+${b}). f′(0)=?`, a, { trap: a * b }];
      },
      () => {
        const n = int(1, 4), a = int(1, 4);
        return [`∫₀${sup(n)} ${3 * a}x² dx = ?`, a * n ** 3, { step: a, trap: 3 * a * n ** 3 }];
      },
      () => {
        const a = int(1, 5), b = int(2, 5), c = int(1, 5), d = int(2, 5);
        return [`Re((${a}+${b}i)(${c}+${d}i)) = ?`, a * c - b * d, { ...signed, trap: a * c + b * d }];
      },
      () => {
        const a = int(1, 6), b = int(2, 6);
        return [`Im((${a}−${b}i)²) = ?`, -2 * a * b, { ...signed, step: 2, trap: 2 * a * b }];
      },
      () => {
        const [a, b, c] = pick(triples);
        return [`|${a} + ${b}i| = ?`, c, { trap: a + b }];
      },
      () => {
        const a = int(2, 8), b = int(2, 8);
        return [`y′ = −${a}y, y(0)=${b}. y′(0)=?`, -a * b, { ...signed, step: a, trap: a * b }];
      },
      () => {
        const a = int(2, 9), b = int(2, 9);
        return [`F(x,y)=(${a}x, −${b}y). div F = ?`, a - b, { ...signed, trap: a + b }];
      },
    ],
  ];

  // Случайное положение верного числа в диапазоне, иногда ещё один вариант
  // соответствует характерной ошибке. Границы заданы в единицах ответа.
  function options(value, { min = 0, max = Infinity, step = 1, trap } = {}) {
    const low = Math.max(0, 3 - Math.floor((max - value) / step + 1e-8));
    const high = Math.min(3, Math.floor((value - min) / step + 1e-8));
    const pos = int(low, high);
    const choices = [value];
    for (let i = 0; i < 4; i++) if (i !== pos) choices.push(value + (i - pos) * step);
    if (trap >= min && trap <= max && choices.every(x => Math.abs(x - trap) > 1e-8)) choices[int(1, 3)] = trap;
    return choices;
  }

  const previous = [];
  SP.flightMath = function (grade, en) {
    const level = Math.max(1, Math.min(grades.length - 1, Math.trunc(grade) || 1));
    const types = grades[level];
    const last = previous[level];
    let index = int(0, types.length - (last == null ? 1 : 2));
    if (last != null && index >= last) index++;
    previous[level] = index;
    const t = (ru, english) => en ? english : ru;
    const fmt = n => String(Math.round(n * 100) / 100).replace("-", "−").replace(".", en ? "." : ",");
    const [question, answer, range] = types[index](t, fmt);
    return { question, answers: options(answer, range).map(fmt) };
  };
})();
