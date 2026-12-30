/* ==========================================================================
   Вычисления столбиком (1.4.4): сложение, вычитание, умножение, деление уголком.
   W("column", { a: 47, b: 38, op: "+" })            — один пример
   W("column", { op: "×", examples: [[47, 6], [124, 23]], random: true }) — несколько примеров + «Новый пример»
   op: "+", "−", "×", ":". Пример разбирается по шагам: «Дальше», «Назад», «Сам» (автопоказ), «Заново».
   ========================================================================== */
(function () {
  const placeEn = ["Ones", "Tens", "Hundreds", "Thousands", "Ten thousands", "Hundred thousands", "Millions"];
  const PLACE = ["единицы", "десятки", "сотни", "тысячи", "десятки тысяч", "сотни тысяч", "миллионы"];
  const INSTR = ["единицами", "десятками", "сотнями", "тысячами", "десятками тысяч", "сотнями тысяч", "миллионами"];
  const UNIT1 = ["единицу", "десяток", "сотню", "тысячу", "десяток тысяч", "сотню тысяч", "миллион"];
  const Cap = s => s[0].toUpperCase() + s.slice(1);
  const digs = n => String(n).split("").map(Number);
  const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));

  /** Заготовка плана: клетки (r — строка, c — столбец; можно дробные), линии и шаги с подсветкой. */
  function plan() {
    const P = { items: [], lines: [], steps: [] };
    P.cur = 0; // номер шага, на котором появляются новые элементы
    P.cell = (r, c, t, k) => { const it = { r, c, t: String(t), k: k || "", s: P.cur }; P.items.push(it); return it; };
    /** число n, последняя цифра — в столбце c */
    P.num = (r, c, n, k) => digs(n).reverse().map((d, i) => P.cell(r, c - i, d, k)).reverse();
    P.line = (y, x1, x2) => P.lines.push({ y, x1, x2, s: P.cur });
    P.vbar = (x, y1, y2) => P.lines.push({ x, y1, y2, s: P.cur });
    P.step = (text, hot) => { P.steps.push({ text, hot: (hot || []).flat().filter(Boolean) }); P.cur = P.steps.length; };
    return P;
  }

  /* ---------- сложение ---------- */
  function add(a, b) {
    const P = plan(), s = a + b, n = Math.max(String(a).length, String(b).length, String(s).length);
    const A = digs(a).reverse(), B = digs(b).reverse();
    const ra = P.num(1, n, a), rb = P.num(2, n, b);
    const sc = n - Math.max(String(a).length, String(b).length) - 0.15;
    P.cell(1.5, sc, "+", "sign");
    P.line(3, sc, n + 1.05);
    P.step(SP.courseText.english ? `Line up the digits of ${a} and ${b} by place value. Write + on the left and draw a line.` : `Записываем ${a} и ${b} друг под другом: единицы под единицами, десятки под десятками. Знак «+» ставим слева, между числами, и проводим черту.`);
    let carry = 0, carryCell = null;
    for (let i = 0; i < n; i++) {
      const da = A[i], db = B[i], col = n - i;
      const ca = da == null ? null : ra[ra.length - 1 - i], cb = db == null ? null : rb[rb.length - 1 - i];
      if (da == null && db == null) {
        if (!carry) break;
        const out = P.cell(3, col, carry, "res");
        P.step(SP.courseText.english ? `${placeEn[i]}: write the carried 1.` : `${Cap(PLACE[i])}: здесь только запомненная 1 — записываем её в ответ.`, [carryCell, out]);
        carry = 0; continue;
      }
      const sum = (da || 0) + (db || 0) + carry;
      const was = carry, wasCell = carryCell;
      const out = P.cell(3, col, sum % 10, "res");
      const expr = [da, db].filter(x => x != null).join(" + ") + (was ? " + 1" : "");
      let t = `${Cap(PLACE[i])}: ${expr} = ${sum}` + (was ? " (1 мы запомнили раньше)" : "") + ".";
      carry = sum >= 10 ? 1 : 0; carryCell = null;
      if (carry && i < n - 1) {
        carryCell = P.cell(0, col - 1, "1", "carry");
        t += ` Пишем ${sum % 10}, а 1 ${UNIT1[i + 1]} запоминаем — маленькая 1 над ${INSTR[i + 1]}.`;
      } else t += ` Пишем ${sum % 10}.`;
      if (SP.courseText.english) t = `${placeEn[i]}: ${expr} = ${sum}. Write ${sum % 10}${carry ? " and carry 1 to the next column" : ""}.`;
      P.step(t, [ca, cb, wasCell, out]);
    }
    const res = P.items.filter(x => x.k === "res");
    P.step(SP.courseText.english ? `Answer: ${a} + ${b} = ${s}.` : `Ответ: ${a} + ${b} = ${s}.`, res);
    return P;
  }

  /* ---------- вычитание ---------- */
  function sub(a, b) {
    if (b > a) [a, b] = [b, a];
    const P = plan(), d = a - b, n = String(a).length;
    const A = digs(a).reverse(), B = digs(b).reverse(), D = digs(d).reverse();
    const ra = P.num(1, n, a), rb = P.num(2, n, b);
    P.cell(1.5, -0.15, "−", "sign");
    P.line(3, -0.15, n + 1.05);
    P.step(SP.courseText.english ? `Line up the digits of ${a} and ${b} by place value. Write − on the left and draw a line.` : `Записываем ${a} и ${b} друг под другом: единицы под единицами, десятки под десятками. Знак «−» ставим слева, между числами.`);
    let borrow = 0;
    for (let i = 0; i < n; i++) {
      const col = n - i, da = A[i], db = B[i] || 0, hasB = B[i] != null;
      const ca = ra[ra.length - 1 - i], cb = hasB ? rb[rb.length - 1 - i] : null;
      let t = Cap(PLACE[i]) + ": ", cur = da;
      const hot = [ca, cb];
      if (borrow) {
        hot.push(P.items.find(x => x.k === "dot" && x.c === col));
        if (da === 0) { t += `здесь 0. Размениваем 1 ${UNIT1[i + 1]} слева на 10 единиц этого разряда. Одну передаём вправо, остаётся 9. `; cur = 9; }
        else { cur = da - 1; t += `над ${da} стоит точка — мы заняли у него 1, осталось ${cur}. `; }
      }
      let next = 0;
      if (da === 0 && borrow) next = 1;
      if (cur < db) {
        next = 1;
        t += `${borrow ? "Из" : "из"} ${cur} нельзя вычесть ${db} — занимаем 1 ${UNIT1[i + 1]} у соседа слева (ставим над ним точку): ${cur + 10} − ${db} = ${cur + 10 - db}.`;
        cur += 10;
      } else t += hasB ? `${cur} − ${db} = ${cur - db}.` : `вычитать нечего — пишем ${cur}.`;
      if (next) P.cell(0.15, col - 1, "•", "dot");
      const r = cur - db;
      const lead = i >= D.length; // ведущий ноль не пишем
      const out = lead ? null : P.cell(3, col, r, "res");
      if (lead) t += " Ноль в начале числа не пишут.";
      if (SP.courseText.english) {
        const regroup = borrow && da === 0;
        t = placeEn[i] + ": " + (regroup
          ? "Exchange 1 from the left for 10 in this column. Pass 1 to the right, leaving 9. "
          : (borrow ? "We passed 1 to the right. That leaves " + (da - 1) + ". " : "") +
            (next ? "Exchange 1 from the left for 10 in this column. " : "")) +
          `${cur} − ${db} = ${r}.` +
          (lead ? " Omit the leading zero." : "");
      }
      hot.push(out);
      P.step(t, hot);
      borrow = next;
    }
    P.step(SP.courseText.english ? `Answer: ${a} − ${b} = ${d}. Check: ${d} + ${b} = ${a}.` : `Ответ: ${a} − ${b} = ${d}. Проверка сложением: ${d} + ${b} = ${a}.`, P.items.filter(x => x.k === "res"));
    return P;
  }

  /* ---------- умножение ---------- */
  function mul(a, b) {
    if (String(b).length > String(a).length) [a, b] = [b, a];
    const P = plan(), p = a * b, n = Math.max(String(a).length, String(p).length);
    const A = digs(a).reverse(), B = digs(b).reverse();
    const ra = P.num(1, n, a), rb = P.num(2, n, b);
    const sc = n - String(a).length - 0.15;
    P.cell(1.5, sc, "×", "sign");
    P.line(3, sc, n + 1.05);
    P.step(SP.courseText.english ? `Align ${a} and ${b} on the right. Write × on the left and draw a line.` : `Записываем ${a} и ${b} друг под другом, выравнивая по правому краю. Знак «×» — слева, между числами.`);
    if (!p) {
      const zero=P.cell(3,n,0,"res");
      P.step(SP.courseText.english ? `A factor is zero, so ${a} × ${b} = 0.` : `Один из множителей равен нулю, поэтому ${a} × ${b} = 0.`,[ra,rb,zero]);
      return P;
    }
    if (B.length === 1) {
      let carry = 0, carryCell = null;
      for (let i = 0; i < A.length; i++) {
        const col = n - i, x = A[i] * b + carry, last = i === A.length - 1;
        const hot = [ra[ra.length - 1 - i], rb[rb.length - 1], carryCell];
        let t = `${A[i]} × ${b} = ${A[i] * b}` + (carry ? `, и ещё ${carry} запомнили: ${A[i] * b} + ${carry} = ${x}` : "") + ". ";
        if (last) { hot.push(...P.num(3, col, x, "res")); t += `Это последний разряд — пишем ${x} целиком.`; }
        else {
          hot.push(P.cell(3, col, x % 10, "res"));
          carry = Math.floor(x / 10); carryCell = carry ? P.cell(0, col - 1, carry, "carry") : null;
          t += carry ? `Пишем ${x % 10}, а ${carry} запоминаем (пишем маленькой цифрой над следующим разрядом).` : `Пишем ${x}.`;
        }
        if (SP.courseText.english) {
          const prev = x - A[i] * b;
          t = `${A[i]} × ${b}${prev ? " + " + prev : ""} = ${x}. Write ${last ? x : x % 10}${!last && carry ? " and carry " + carry : ""}.`;
        }
        P.step(t, hot);
      }
      P.step(SP.courseText.english ? `Answer: ${a} × ${b} = ${p}.` : `Ответ: ${a} × ${b} = ${p}.`, P.items.filter(x => x.k === "res"));
      return P;
    }
    // многозначный множитель: неполные произведения со сдвигом
    let row = 3;
    const parts = [];
    B.forEach((bd, i) => {
      const bc = rb[rb.length - 1 - i];
      if (bd === 0) { P.step(SP.courseText.english ? `${placeEn[i]}: multiplying by zero gives zero. Skip this row and shift the next product one more place to the left.` : `Цифра ${PLACE[i]} множителя — 0. Умножение на 0 даёт 0, поэтому строку не пишем, а следующее произведение сдвигаем ещё на одну клетку.`, [bc]); return; }
      const x = a * bd;
      const cells = P.num(row, n - i, x, "part");
      parts.push({ x: x * 10 ** i, cells, first: n - i - String(x).length + 1 });
      P.step(SP.courseText.english ? `${placeEn[i]}: ${a} × ${bd} = ${x}. ${i ? "Shift the product " + i + (i === 1 ? " place" : " places") + " to the left." : "Write it below the line."}` : `Умножаем ${a} на ${bd} (${PLACE[i]} множителя): ${a} × ${bd} = ${x}.` +
        (i ? ` Это ${PLACE[i]}, поэтому пишем со сдвигом на ${i} ${i === 1 ? "клетку" : "клетки"} влево — последняя цифра под ${INSTR[i]}.` : " Пишем под чертой."),
        [ra, bc, cells]);
      row++;
    });
    if (parts.length > 1) {
      const pc = Math.min(...parts.map(q => q.first)) - 1.15;
      P.cell((3 + row - 1) / 2, pc, "+", "sign");
      P.line(row, Math.min(pc, n - String(p).length + 0.85), n + 1.05);
      const res = P.num(row, n, p, "res");
      P.step(SP.courseText.english ? `Add the partial products. Empty spaces on the right count as zeros. ${parts.map(q => q.x).join(" + ")} = ${p}.` : `Складываем неполные произведения (пустые клетки справа — это нули): ${parts.map(q => q.x).join(" + ")} = ${p}.`, [parts.map(q => q.cells), res]);
    } else { // все остальные цифры — нули
      P.items.forEach(x => { if (x.k === "part") x.k = "res"; });
      for (let j=0;j<B.length-1;j++) P.cell(3,n-j,0,"res");
    }
    P.step(SP.courseText.english ? `Answer: ${a} × ${b} = ${p}.` : `Ответ: ${a} × ${b} = ${p}.`, P.items.filter(x => x.k === "res"));
    return P;
  }

  /* ---------- деление уголком ---------- */
  function div(a, b) {
    if (!b) throw new RangeError(SP.courseText.english ? "Division by zero" : "На ноль делить нельзя");
    const P = plan(), D = digs(a), L = D.length, q = Math.floor(a / b), rest = a % b;
    const top = P.num(0, L, a);
    const qx = L + 1, qLen = String(q).length;   // делитель — сразу за чертой, в своих клетках
    P.vbar(L + 1, 0, 2);
    P.line(1, L + 1, qx + Math.max(String(b).length, qLen) + 0.15);
    const dv = digs(b).map((d, j) => P.cell(0, qx + j, d));
    P.step(SP.courseText.english ? `Write the dividend ${a} on the left and the divisor ${b} on the right. The quotient goes below the divisor.` : `Записываем делимое ${a} и делитель ${b} «уголком»: делитель — справа за чертой, частное будем писать под ним.`);
    let idx = 0, cur = D[0];
    while (cur < b && idx < L - 1) cur = cur * 10 + D[++idx];
    let qk = 0, row = 0, curCells = top.slice(0, idx + 1);
    P.step(SP.courseText.english ? `Start by dividing ${cur} by ${b}. The quotient has ${qLen} ${qLen === 1 ? "digit" : "digits"}.` : `Первое неполное делимое — ${cur}` + (idx ? ` (одной цифры ${D[0]} мало: ${D[0]} меньше ${b})` : "") + `. В частном будет ${qLen} ${qLen === 1 ? "цифра" : qLen < 5 ? "цифры" : "цифр"}.`, [curCells, dv]);
    for (;;) {
      const k = Math.floor(cur / b), pr = k * b, col = idx + 1;
      const qd = P.cell(1, qx + qk++, k, "res");
      if (k === 0) {
        if(idx===L-1)curCells.slice(-String(cur).length).forEach(cell=>{cell.k="rest";});
        P.step(SP.courseText.english ? `${cur} is less than ${b}. Write 0 in the quotient.` : `${cur} меньше ${b} — в частное пишем 0.`, [curCells, qd]);
      } else {
        const prCells = P.num(row + 1, col, pr);
        P.cell(row + 0.5, col - String(cur).length - 0.15, "−", "sign");
        P.step(SP.courseText.english ? `${b} fits into ${cur} ${k} ${k === 1 ? "time" : "times"}. Write ${k} in the quotient and ${b} × ${k} = ${pr} below ${cur}.` : `Сколько раз ${b} помещается в ${cur}? ${k} ${k > 1 && k < 5 ? "раза" : "раз"}: ${b} × ${k} = ${pr}. Пишем ${k} в частное, а ${pr} — под ${cur}.`, [curCells, dv, qd, prCells]);
        const r = cur - pr;
        P.line(row + 2, col - String(cur).length + 0.9, col + 1.05);
        const last = idx === L - 1;
        const rc = r || last ? P.num(row + 2, col, r, last ? "rest" : "") : [];
        P.step(SP.courseText.english ? `Subtract: ${cur} − ${pr} = ${r}. The remainder is less than ${b}, so this digit is correct.` : `Вычитаем: ${cur} − ${pr} = ${r}. Остаток ${r} меньше ${b} — значит, цифра частного подобрана верно.`, [curCells, prCells, rc]);
        row += 2; curCells = rc; cur = r;
      }
      if (idx === L - 1) break;
      idx++;
      const dc = P.cell(row, idx + 1, D[idx]);
      cur = cur * 10 + D[idx];
      curCells = [...curCells, dc];
      P.step(SP.courseText.english ? `Bring down ${D[idx]} to get ${cur}.` : `Сносим следующую цифру ${D[idx]}: получилось ${cur}.`, [top[idx], dc, curCells]);
    }
    P.step(SP.courseText.english
      ? (rest ? `Answer: ${a} ÷ ${b} = ${q} remainder ${rest}. The remainder is smaller than the divisor.`
        : `Answer: ${a} ÷ ${b} = ${q}. Check: ${q} × ${b} = ${a}.`)
      : rest ? `Цифры делимого закончились. Остаток ${rest} меньше делителя ${b}. Ответ: ${a} : ${b} = ${q} (ост. ${rest}).`
      : `Цифры делимого закончились, остаток 0 — разделилось без остатка. Ответ: ${a} : ${b} = ${q}. Проверка: ${q} × ${b} = ${a}.`,
      P.items.filter(x => x.k === "res" || x.k === "rest"));
    return P;
  }

  const OPS = { "+": add, "−": sub, "-": sub, "×": mul, "*": mul, ":": div, "/": div };
  /** случайный пример «по силам» для каждого действия */
  const RANDOM = {
    "+": o => {
      if(o.wide)return [R(1080,472650),R(1245,499999)];
      const tens=R(o.within100?1:10,o.within100?7:o.within1000?80:89);
      const digit=R(1,9), limit=o.within100?8:o.within1000?98:178;
      return [10*tens+digit,10*R(o.within100?1:10,Math.min(89,limit-tens))+R(10-digit,9)];
    },
    "−": o => {
      if(o.wide){const a=R(6600,999999);return [a,R(1065,a-1200)];}
      const tens=R(o.within100?3:21,o.within100?9:99);
      const digit=R(0,8);
      return [10*tens+digit,10*R(o.within100?1:10,tens-2)+R(digit+1,9)];
    },
    "×": o => o.wide ? [R(1010,3999),R(2,25)] : o.big ? [R(12, 98), R(12, 49)] : [R(12, 399), R(3, 9)],
    ":": o => { const b = o.wide ? R(3,25) : R(2, 9), q = o.wide ? R(405,3999) : R(12, 199), r = Math.random() < .35 ? R(1, b - 1) : 0; return [q * b + r, b]; },
  };
  const NAME = { "+": "Сложение", "−": "Вычитание", "×": "Умножение", ":": "Деление" };

  SP.W.column = function (o) {
    const op = { "-": "−", "*": "×", "/": ":" }[o.op] || o.op || "+";
    const en=SP.courseText.english;
    const name={"+":"Column addition","−":"Column subtraction","×":"Long multiplication",":":"Long division"}[op];
    const box = SP.wbox(o.title || (en ? name+" · step by step" : NAME[op] + " в столбик · по шагам"));
    const list = (o.examples || [[o.a ?? 47, o.b ?? 38]]).map(x => x.slice());
    let ex = 0, P, step = 0, nodes = [], timer = null;
    const W = 40, H = 40;   // 1.5: одна цифра = одна квадратная тетрадная клетка (сетка рисуется на самом поле, .colm)
    const stage = el("div", { class: "colm" }), expl = el("div", { class: "colm-expl", translate:"no", role:"status" }), count = el("span", { class: "colm-count" });
    const tabs = el("div", { class: "colm-tabs", translate:"no" });
    const bPrev = el("button", { class: "wbtn", text: en ? "◀ Back" : "◀ Назад", onclick: () => go(step - 1) });
    const bNext = el("button", { class: "wbtn colm-next", text: en ? "Next ▶" : "Дальше ▶", onclick: () => go(step + 1) });
    const playLabel = SP.courseText.english ? "▶ Auto" : "▶ Автопоказ";
    const bAuto = el("button", { class: "wbtn", text: playLabel, onclick: () => auto() });
    const stop = () => { if (timer) { clearInterval(timer); timer = null; bAuto.textContent = playLabel; } };
    const auto = () => {
      if (timer) return stop();
      if (step >= P.steps.length - 1) go(0);
      bAuto.textContent = en ? "❚❚ Pause" : "❚❚ Пауза";
      timer = setInterval(() => { if (!box.isConnected || step >= P.steps.length - 1) return stop(); go(step + 1); }, 2600);
    };
    SP.onLeave(stop);
    const build = () => {
      const [a, b] = list[ex];
      P = OPS[op](a, b);
      // столбцы округляются до целых клеток: цифры и линии ложатся точно на тетрадную сетку
      const C = c => Math.round(c);
      let minC = 0, maxC = 1, maxR = 1;
      for (const it of P.items) { minC = Math.min(minC, C(it.c)); maxC = Math.max(maxC, C(it.c)); maxR = Math.max(maxR, it.r); }
      for (const l of P.lines) { if (l.x2 != null) maxC = Math.max(maxC, C(l.x2) - 1); if (l.y2 != null) maxR = Math.max(maxR, l.y2); }
      const ox = 1 - minC;   // слева — одна пустая клетка
      stage.innerHTML = "";
      stage.style.width = (maxC + ox + 2) * W + "px";
      stage.style.height = Math.ceil(maxR + 1) * H + "px";
      nodes = P.items.map(it => {
        const n = el("div", { class: "colm-c " + it.k, text: it.t, style: { left: (C(it.c) + ox) * W + "px", top: it.r * H + "px", width: W + "px", height: H + "px" } });
        stage.append(n); return n;
      });
      P.lines.forEach(l => {
        const n = l.x2 != null
          ? el("div", { class: "colm-l", style: { left: (C(l.x1) + ox) * W + "px", width: (C(l.x2) - C(l.x1)) * W + "px", top: l.y * H - 1.5 + "px", height: "3px" } })
          : el("div", { class: "colm-l", style: { left: (C(l.x) + ox) * W - 1.5 + "px", top: l.y1 * H + "px", height: (l.y2 - l.y1) * H + "px", width: "3px" } });
        l.node = n; stage.append(n);
      });
      tabs.querySelectorAll("button").forEach((t, i) => t.classList.toggle("on", i === ex));
      go(0);
    };
    const go = k => {
      step = Math.max(0, Math.min(P.steps.length - 1, k));
      const hot = new Set(P.steps[step].hot);
      P.items.forEach((it, i) => { nodes[i].classList.toggle("hide", it.s > step); nodes[i].classList.toggle("hot", hot.has(it)); });
      P.lines.forEach(l => l.node.classList.toggle("hide", l.s > step));
      expl.innerHTML = SP.md(P.steps[step].text);
      count.textContent = SP.courseText.english ? `Step ${step + 1} of ${P.steps.length}` : `Шаг ${step + 1} из ${P.steps.length}`;
      bPrev.disabled = step === 0; bNext.disabled = step === P.steps.length - 1;
    };
    const tabFor = (x, i) => el("button", { class: "colm-tab", text: `${x[0]} ${op} ${x[1]}`, onclick: () => { stop(); ex = i; build(); } });
    list.forEach((x, i) => tabs.append(tabFor(x, i)));
    const ctrl = el("div", { class: "wctrl colm-ctrl", translate:"no" }, bPrev, bNext, bAuto,
      el("button", { class: "wbtn", text: en ? "↻ Restart" : "↻ Заново", onclick: () => { stop(); go(0); } }),
      o.random ? el("button", { class: "wbtn", text: en ? "🎲 New example" : "🎲 Новый пример", onclick: () => {
        stop(); list.push(RANDOM[op](o)); const fixed=o.examples?.length||1;
        if (list.length > fixed+3) list.splice(fixed,1);
        tabs.innerHTML = ""; list.forEach((x, i) => tabs.append(tabFor(x, i))); ex = list.length - 1; build();
      } }) : null, count);
    box.append(list.length > 1 || o.random ? tabs : el("span"), el("div", { class: "colm-wrap", translate:"no" }, stage), expl, ctrl);
    build();
    return box;
  };
  SP.colPlan = { add, sub, mul, div };
})();
