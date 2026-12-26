// node tools/check-flight-math.js
// Проверяем именно видимые формулировки, без доступа к внутренним данным игры.
"use strict";
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const source = fs.readFileSync(path.resolve(__dirname, "../web/js/flight-math.js"), "utf8");

function game(seed) {
  const math = Object.create(Math);
  math.random = () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 2 ** 32;
  };
  const ctx = { Math: math, SP: {} };
  vm.runInNewContext(source, ctx);
  return ctx.SP.flightMath;
}

const gcd = (a, b) => b === 0 ? a : gcd(b, a % b);
const derivative = (f, x) => (f(x + 0.00001) - f(x - 0.00001)) / 0.00002;
const degrees = angle => angle * Math.PI / 180;
const digit = s => "₀₁₂₃₄₅₆₇₈₉".indexOf(s);
const power = s => "⁰¹²³⁴⁵⁶⁷⁸⁹".indexOf(s);
const num = text => Number(text.replace("−", "-").replace(",", "."));
const solvers = [
  [/^([\d.]+) \+ ([\d.]+) = \?$/, (a, b) => a + b],
  [/^(\d+) - (\d+) = \?$/, (a, b) => a - b],
  [/^\? \+ (\d+) = (\d+)$/, (a, b) => b - a],
  [/^(\d+) - \? = (\d+)$/, (a, b) => a - b],
  [/^([\d.]+) × (\d+) = \?$/, (a, b) => a * b],
  [/^(\d+) ÷ (\d+) = \?$/, (a, b) => a / b],
  [/^(\d+) dm (\d+) cm = \? cm$/, (a, b) => a * 10 + b],
  [/^(\d+) \+ (\d+) × (\d+) = \?$/, (a, b, c) => a + b * c],
  [/^\((\d+) \+ (\d+)\) ÷ (\d+) = \?$/, (a, b, c) => (a + b) / c],
  [/^Square, side (\d+)\. Perimeter = \?$/, a => a + a + a + a],
  [/^(\d+) h (\d+) min = \? min$/, (a, b) => a * 60 + b],
  [/^(\d+) km\/h × (\d+) h = \? km$/, (a, b) => a * b],
  [/^Area of a (\d+) × (\d+) rectangle\?$/, (a, b) => a * b],
  [/^(\d+)% of (\d+) = \?$/, (a, b) => a * b / 100],
  [/^(\d+)\/(\d+) of (\d+) = \?$/, (a, b, c) => c * a / b],
  [/^Cube, edge (\d+)\. Volume = \?$/, a => a * a * a],
  [/^(-\d+) \+ (\d+) = \?$/, (a, b) => a + b],
  [/^(-\d+) × \((-\d+)\) = \?$/, (a, b) => a * b],
  [/^\|(-\d+)\| - (\d+) = \?$/, (a, b) => Math.abs(a) - b],
  [/^x\/(\d+) = (\d+)\/(\d+)\. x = \?$/, (a, b, c) => a * b / c],
  [/^GCD\((\d+), (\d+)\) = \?$/, gcd],
  [/^(\d+)x \+ (\d+) = (-?\d+)\. x = \?$/, (a, b, c) => (c - b) / a],
  [/^f\(x\) = (\d+)x - (\d+)\. f\((-?\d+)\) = \?$/, (a, b, x) => a * x - b],
  [/^(\d)(.) × (\d)(.) = (\d)ˣ\. x = \?$/, (a, b, c, d, k) => Math.log(a ** power(b) * c ** power(d)) / Math.log(k)],
  [/^Triangle angles (\d+)°, (\d+)°, \?°$/, (a, b) => 180 - a - b],
  [/^\((\d+)x\)² = kx², x ≠ 0\. k = \?$/, a => (a * 2) ** 2 / 4],
  [/^√(\d+) = \?$/, Math.sqrt],
  [/^√\((\d+) × (\d+)\) = \?$/, (a, b) => Math.sqrt(a * b)],
  [/^Legs (\d+) and (\d+)\. Hypotenuse = \?$/, Math.hypot],
  [/^Discriminant of x² \+ (\d+)x \+ (\d+) = 0\?$/, (b, c) => b ** 2 - 4 * c],
  [/^y = (\d+)\/x, x = (\d+)\. y = \?$/, (a, x) => a / x],
  [/^Arithmetic a₁=(\d+), d=(\d+)\. a(.)=\?$/, (a, d, n) => {
    for (let i = 1; i < digit(n); i++) a += d;
    return a;
  }],
  [/^Geometric b₁=(\d+), r=(\d+)\. b(.)=\?$/, (a, r, n) => {
    for (let i = 1; i < digit(n); i++) a *= r;
    return a;
  }],
  [/^Larger root of x²-(\d+)x\+(\d+)=0\?$/, (b, c) => (b + Math.sqrt(b * b - 4 * c)) / 2],
  [/^x\+y=(-?\d+), x-y=(-?\d+)\. x=\?$/, (a, b) => (a + b) / 2],
  [/^Red cards (\d+) out of 10\. P\(red\)\?$/, n => n / 10],
  [/^(\d+)ˣ = (\d+)\. x = \?$/, (a, b) => Math.log(b) / Math.log(a)],
  [/^log(.) (\d+) = \?$/, (a, b) => Math.log(b) / Math.log(digit(a))],
  [/^∛(\d+) = \?$/, Math.cbrt],
  [/^(\d+) × (sin|cos) (\d+)° = \?$/, (a, fn, b) => a * Math[fn](degrees(b))],
  [/^Pyramid, base area (\d+), h=(\d+)\. V=\?$/, (a, h) => a * h / 3],
  [/^f\(x\)=(\d+)x²\+(\d+)x\. f′\((-?\d+)\)=\?$/, (a, b, x) => derivative(t => a * t * t + b * t, x)],
  [/^f\(x\)=x³-(\d+)x\. f′\((-?\d+)\)=\?$/, (b, x) => derivative(t => t ** 3 - b * t, x)],
  [/^∫₀(.) (\d+)x dx = \?$/, (n, k) => power(n) * (k * power(n)) / 2],
  [/^log(.)\(x - (\d+)\) = (\d+)\. x = \?$/, (a, b, c) => digit(a) ** c + b],
  [/^Minimum of x² - (\d+)x \+ (\d+)\?$/, (b, c) => {
    const vertex = b / 2;
    return vertex ** 2 - b * vertex + c;
  }],
  [/^Cylinder, r=(\d+), h=(\d+)\. V\/π = \?$/, (r, h) => r ** 2 * h],
];
const university = [
  [/^det \[\[(\d+), (\d+)\], \[(\d+), (\d+)\]\] = \?$/, (a, b, c, d) => a * (d - c * b / a)],
  [/^Trace \[\[(\d+), (\d+)\], \[(\d+), (\d+)\]\] = \?$/, (a, b, c, d) => a + d],
  [/^\((\d+), (\d+)\) · \((\d+), (-\d+)\) = \?$/, (a, b, c, d) => a * c + b * d],
  [/^lim \(x→0\) sin\((\d+)x\)\/\((\d+)x\) = \?$/, (a, b) => Math.sin(a * 1e-8) / (b * 1e-8)],
  [/^lim \(x→∞\) \((\d+)x\+(\d+)\)\/\((\d+)x\+(\d+)\) = \?$/, (a, b, c, d) => (a * 1e12 + b) / (c * 1e12 + d)],
  [/^f\(x,y\)=(\d+)x²y\. fₓ\((\d+), (\d+)\)=\?$/, (a, x, y) => derivative(t => a * t * t * y, x)],
  [/^f\(x\)=ln\((\d+)x\+(\d+)\)\. f′\(0\)=\?$/, (a, b) => derivative(t => Math.log(a * t + b), 0)],
  [/^∫₀(.) (\d+)x² dx = \?$/, (n, k) => {
    const b = power(n), f = x => k * x ** 2;
    return b * (f(0) + 4 * f(b / 2) + f(b)) / 6;
  }],
  [/^Re\(\((\d+)\+(\d+)i\)\((\d+)\+(\d+)i\)\) = \?$/, (a, b, c, d) =>
    Math.hypot(a, b) * Math.hypot(c, d) * Math.cos(Math.atan2(b, a) + Math.atan2(d, c))],
  [/^Im\(\((\d+)-(\d+)i\)²\) = \?$/, (a, b) => (a ** 2 + b ** 2) * Math.sin(2 * Math.atan2(-b, a))],
  [/^\|(\d+) \+ (\d+)i\| = \?$/, Math.hypot],
  [/^y′ = (-\d+)y, y\(0\)=(\d+)\. y′\(0\)=\?$/, (a, b) => derivative(t => b * Math.exp(a * t), 0)],
  [/^F\(x,y\)=\((\d+)x, (-\d+)y\)\. div F = \?$/, (a, b) => derivative(x => a * x, 0) + derivative(y => b * y, 0)],
];

const covered = new Set();
function solve(question, grade) {
  for (const [pattern, compute] of grade === 12 ? university : solvers) {
    const match = pattern.exec(question.replaceAll("−", "-"));
    if (!match) continue;
    covered.add(pattern);
    return compute(...match.slice(1).map(x => Number.isFinite(+x) ? +x : x));
  }
  throw new Error("Unrecognised question: " + question);
}

const ru = game(124123), en = game(124123);
const max = { question: 0, answer: 0 };
const rounds = 5000;
for (let grade = 1; grade <= 12; grade++) {
  const seen = new Set();
  let previous;
  for (let i = 0; i < rounds; i++) {
    const russian = ru(grade, false), english = en(grade, true);
    const expected = solve(english.question, grade);
    if (grade === 12) assert.equal(russian.question.replace("След", "Trace"), english.question);
    assert(!/[а-яё]/i.test(english.question), english.question);
    assert.equal(russian.question.match(/\?/g)?.length, 1);
    assert.notEqual(previous, english.question);
    seen.add(english.question);
    previous = english.question;
    const numbers = q => q.replaceAll(/(\d),(\d)/g, "$1.$2").match(/\d+(?:\.\d+)?|[⁰¹²³⁴⁵⁶⁷⁸⁹₀-₉]/g).sort();
    assert.deepEqual(numbers(russian.question), numbers(english.question), russian.question);
    for (const { question, answers } of [russian, english]) {
      max.question = Math.max(max.question, question.length);
      assert(question.length <= 34, question);
      assert.equal(answers.length, 4);
      assert.equal(new Set(answers.map(num)).size, 4);
      for (let j = 0; j < answers.length; j++) {
        const answer = answers[j];
        max.answer = Math.max(max.answer, answer.length);
        assert(answer.length <= 6 && /^−?\d+(?:[,.]\d+)?$/.test(answer), answer);
        assert(!answer.includes(answers === russian.answers ? "." : ","));
        assert.equal(Math.abs(num(answer) - expected) < 1e-6, j === 0, question + " → " + answers.join(" / "));
        if (grade <= 4) assert(Number.isInteger(num(answer)) && num(answer) >= 0);
        if (grade === 1) assert(num(answer) <= 20);
      }
    }
  }
  assert(seen.size > 80, "Few questions at grade " + grade);
  console.log("Grade", grade, "distinct prompts sampled", seen.size);
}
assert.equal(covered.size, solvers.length + university.length);
console.log("Passed", 24 * rounds, "RU/EN rounds. Maximum lengths", max);
