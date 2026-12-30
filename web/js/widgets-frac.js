/* ==========================================================================
   Действия с обыкновенными дробями по шагам (1.4.4).
   W("fracop", { ops: ["+", "−", "×", ":"] })  — вкладки действий, у каждого свои примеры и «Новый пример»
   W("fracop", { ops: ["+"], examples: { "+": [[1, 3, 1, 4]] } })  — пример a/b + c/d записывается как [a, b, c, d]
   ========================================================================== */
(function () {
  const gcd = (a, b) => b ? gcd(b, a % b) : Math.abs(a);
  const lcm = (a, b) => a / gcd(a, b) * b;
  const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const F = (n, d, cls) => `<span class="${cls || ""}">${SP.frac(n, d)}</span>`;
  const S = (t, cls) => `<span class="${cls || ""}">${t}</span>`;
  const K = (n, d, k, cls) => `<span class="fop-x ${cls || ""}">${k > 1 ? `<span class="fop-k">×${k}</span>` : ""}${SP.frac(n, d)}</span>`;

  /** сократить и выделить целую часть — общие последние шаги */
  function finish(steps, pre, n, d) {
    if (n === 0) { steps.push({ h: pre + S("0", "ok"), t: SP.courseText.english ? `The numerator is zero, so the fraction is zero.` : "Числитель равен 0 — значит, и вся дробь равна 0." }); return; }
    const g = gcd(n, d);
    if (g > 1) {
      steps.push({ h: pre + F(`${n} ${SP.courseText.english?"÷":":"} ${g}`, `${d} ${SP.courseText.english?"÷":":"} ${g}`, "hot"), t: SP.courseText.english ? `Simplify the fraction by dividing the numerator and denominator by ${g}.` : `Дробь можно **сократить**: числитель и знаменатель делятся на ${g}. Делим оба на ${g}.` });
      n /= g; d /= g;
      steps.push({ h: pre + (d === 1 ? S(n, "ok") : F(n, d, "ok")), t: SP.courseText.english ? `${d === 1 ? "The denominator is 1. The result is " + n : "In simplest form: " + SP.frac(n, d)}.` : d === 1 ? `Знаменатель стал 1 — получилось целое число ${n}.` : `После сокращения: ${SP.frac(n, d)}. Дальше не сокращается.` });
      pre += F(n, d) + S(" = ");
    }
    if (d > 1 && n > d) {
      const w = Math.floor(n / d), r = n % d;
      const cel = w % 10 === 1 && w % 100 !== 11 ? "целая" : "целых";
      steps.push({ h: pre + S(w, "ok") + F(r, d, "ok"), t: SP.courseText.english ? `Convert the improper fraction to a mixed number. ${n} ÷ ${d} = ${w} remainder ${r}. The result is ${w} and ${SP.frac(r, d)}.` : `Дробь **неправильная** (числитель больше знаменателя). Выделяем целую часть: ${n} : ${d} = ${w} (ост. ${r}). Получаем ${w} ${cel} и ${SP.frac(r, d)}.` });
    } else if (g === 1 && d > 1) {
      const last = steps[steps.length - 1];
      last.h = last.h.replace(/hot/g, "ok");
      last.t += SP.courseText.english ? ` The fraction ${SP.frac(n, d)} is already in simplest form.` : ` Дробь ${SP.frac(n, d)} несократимая — это и есть ответ.`;
    }
  }

  function plan(op, [a, b, c, d]) {
    const steps = [], sign = { "+": " + ", "−": " − ", "×": " · ", ":": SP.courseText.english?" ÷ ":" : " }[op];
    const start = F(a, b) + S(sign) + F(c, d);
    steps.push({ h: start + S(" = ?", "sm"), t: SP.courseText.english ? `${({"+": "Add", "−": "Subtract", "×": "Multiply", ":": "Divide"})[op]} the fractions.` : { "+": "Нужно сложить две дроби.", "−": "Нужно из первой дроби вычесть вторую.", "×": "Нужно перемножить две дроби.", ":": "Нужно разделить одну дробь на другую." }[op] });
    if (op === "+" || op === "−") {
      const pm = op === "+" ? (x, y) => x + y : (x, y) => x - y;
      if (b === d) {
        steps.push({ h: start + S(" = ") + F(`${a}${sign}${c}`, b, "hot"), t: SP.courseText.english ? `Both denominators are ${b}. ${op === "+" ? "Add" : "Subtract"} the numerators and keep the denominator.` : `Знаменатели **одинаковые** (${b}). ${op === "+" ? "Складываем" : "Вычитаем"} только числители, знаменатель оставляем тем же.` });
        const n = pm(a, c);
        const pre = start + S(" = ") + F(`${a}${sign}${c}`, b) + S(" = ");
        steps.push({ h: pre + F(n, b, "hot"), t: `${a}${sign}${c} = ${n}.` });
        finish(steps, pre + F(n, b) + S(" = "), n, b);
      } else {
        const L = lcm(b, d), k1 = L / b, k2 = L / d;
        steps.push({ h: K(a, b, k1, "hot") + S(sign) + K(c, d, k2, "hot"), t: SP.courseText.english ? `Use the LCM of the two denominators. LCM(${b}, ${d}) = ${L}. Find the multipliers: ${L} ÷ ${b} = ${k1} and ${L} ÷ ${d} = ${k2}.` : `Знаменатели **разные** (${b} и ${d}) — сначала приводим дроби к **общему знаменателю**. Наименьшее общее кратное: НОК(${b}, ${d}) = ${L}. Дополнительные множители: ${L} : ${b} = ${k1}, ${L} : ${d} = ${k2} — пишем их над дробями.` });
        const A = a * k1, C = c * k2;
        steps.push({ h: start + S(" = ") + F(A, L, "hot") + S(sign) + F(C, L, "hot"), t: SP.courseText.english ? `Multiply each numerator and denominator by the corresponding multiplier: ${SP.frac(a, b)} = ${SP.frac(A, L)}, ${SP.frac(c, d)} = ${SP.frac(C, L)}.` : `Умножаем числитель и знаменатель каждой дроби на её дополнительный множитель: ${SP.frac(a, b)} = ${SP.frac(A, L)}, ${SP.frac(c, d)} = ${SP.frac(C, L)}.` });
        const n = pm(A, C);
        const pre = start + S(" = ") + F(A, L) + S(sign) + F(C, L) + S(" = ");
        steps.push({ h: pre + F(n, L, "hot"), t: SP.courseText.english ? `The denominators now match. ${op === "+" ? "Add" : "Subtract"} the numerators: ${A}${sign}${C} = ${n}.` : `Теперь знаменатели одинаковые — ${op === "+" ? "складываем" : "вычитаем"} числители: ${A}${sign}${C} = ${n}.` });
        finish(steps, pre + F(n, L) + S(" = "), n, L);
      }
    } else {
      let u = c, v = d, pre = start + S(" = ");
      if (op === ":") {
        steps.push({ h: pre + F(a, b) + S(" · ") + F(d, c, "hot"), t: SP.courseText.english ? `To divide by a fraction, multiply by its reciprocal: ${SP.frac(c, d)} → ${SP.frac(d, c)}.` : `Чтобы разделить на дробь, нужно **умножить на перевёрнутую** (обратную) дробь: ${SP.frac(c, d)} → ${SP.frac(d, c)}.` });
        pre += F(a, b) + S(" · ") + F(d, c) + S(" = ");
        u = d; v = c;
      }
      steps.push({ h: pre + F(`${a} · ${u}`, `${b} · ${v}`, "hot"), t: SP.courseText.english ? `Multiply the numerators together and the denominators together.` : "Числитель умножаем на числитель, знаменатель — на знаменатель." });
      const n = a * u, m = b * v;
      pre += F(`${a} · ${u}`, `${b} · ${v}`) + S(" = ");
      steps.push({ h: pre + F(n, m, "hot"), t: `${a} · ${u} = ${n}, ${b} · ${v} = ${m}.` });
      finish(steps, pre + F(n, m) + S(" = "), n, m);
    }
    return steps;
  }

  const EX = {
    "+": [[1, 3, 1, 4], [2, 7, 3, 7], [5, 6, 3, 4]],
    "−": [[3, 4, 1, 6], [7, 9, 4, 9], [5, 6, 1, 3]],
    "×": [[2, 3, 3, 4], [4, 5, 5, 8], [3, 7, 2, 5]],
    ":": [[2, 3, 1, 4], [3, 5, 9, 10], [5, 6, 5, 12]],
  };
  const RANDOM = op => {
    for (let tries=0; tries<160; tries++) {
      const b = R(2, 12), d = R(2, 12), a = R(1, b - 1), c = R(1, d - 1);
      if (gcd(a, b) > 1 || gcd(c, d) > 1) continue;
      if (op === "−" && a / b <= c / d) continue;
      return [a, b, c, d];
    }
    return EX[op][1].slice();
  };
  const NAME = { "+": "Сложение", "−": "Вычитание", "×": "Умножение", ":": "Деление" };

  SP.W.fracop = function (o) {
    const en=SP.courseText.english;
    const names=en?{ "+":"Addition", "−":"Subtraction", "×":"Multiplication", ":":"Division" }:NAME;
    const box = SP.wbox(o.title || (en?"Fraction operations · step by step":"Действия с дробями · по шагам"));
    box.setAttribute("translate","no");
    const ops = o.ops || ["+", "−", "×", ":"];
    const lists = {};
    ops.forEach(p => lists[p] = ((o.examples || {})[p] || EX[p]).map(x => x.slice()));
    let op = ops[0], ex = 0, steps, step = 0, timer = null;
    const opTabs = el("div", { class: "colm-tabs" }), exTabs = el("div", { class: "colm-tabs" });
    const view = el("div", { class: "fop" }), expl = el("div", { class: "colm-expl" }), count = el("span", { class: "colm-count" });
    const bPrev = el("button", { class: "wbtn", text: en ? "◀ Back" : "◀ Назад", onclick: () => go(step - 1) });
    const bNext = el("button", { class: "wbtn colm-next", text: en?"Next ▶":"Дальше ▶", onclick: () => go(step + 1) });
    const playLabel = SP.courseText.english ? "▶ Auto" : "▶ Сам";
    const bAuto = el("button", { class: "wbtn", text: playLabel, onclick: () => auto() });
    const stop = () => { if (timer) { clearInterval(timer); timer = null; bAuto.textContent = playLabel; } };
    const auto = () => {
      if (timer) return stop();
      if (step >= steps.length - 1) go(0);
      bAuto.textContent = en?"❚❚ Pause":"❚❚ Пауза";
      timer = setInterval(() => { if (!box.isConnected || step >= steps.length - 1) return stop(); go(step + 1); }, 3200);
    };
    SP.onLeave(stop);
    const go = k => {
      step = Math.max(0, Math.min(steps.length - 1, k));
      view.innerHTML = steps[step].h;
      expl.innerHTML = SP.md(steps[step].t);
      count.textContent = SP.courseText.english ? `Step ${step + 1} of ${steps.length}` : `Шаг ${step + 1} из ${steps.length}`;
      bPrev.disabled = step === 0; bNext.disabled = step === steps.length - 1;
    };
    const tabs = () => {
      opTabs.innerHTML = ""; exTabs.innerHTML = "";
      if (ops.length > 1) ops.forEach(p => opTabs.append(el("button", { class: "colm-tab" + (p === op ? " on" : ""), text: names[p] + " " + (en && p===":"?"÷":p), onclick: () => { op = p; ex = 0; build(); } })));
      lists[op].forEach((x, i) => exTabs.append(el("button", { class: "colm-tab" + (i === ex ? " on" : ""), html: `${SP.frac(x[0], x[1])} ${en&&op===":"?"÷":op} ${SP.frac(x[2], x[3])}`, onclick: () => { ex = i; build(); } })));
      exTabs.append(el("button", { class: "colm-tab", text: en?"🎲 New example":"🎲 Новый пример", onclick: () => { const l = lists[op]; l.push(RANDOM(op)); if (l.length > 6) l.splice(3, 1); ex = l.length - 1; build(); } }));
    };
    const build = () => { stop(); steps = plan(op, lists[op][ex]); tabs(); go(0); };
    box.append(opTabs, exTabs, view, expl, el("div", { class: "wctrl colm-ctrl" }, bPrev, bNext, bAuto,
      el("button", { class: "wbtn", text: en?"↻ Restart":"↻ Заново", onclick: () => { stop(); go(0); } }), count));
    build();
    return box;
  };
  SP.fracPlan = plan;
})();
