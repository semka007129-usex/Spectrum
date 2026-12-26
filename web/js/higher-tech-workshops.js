/* Spectrum · higher education · hands-on technology and engineering.
   Each experiment owns only its current lesson's DOM and in-memory state. */
"use strict";
(() => {
  const { tr } = SP.higher;
  const names = new Map();
  const ink = "#20344e", blue = "#3056b5", teal = "#08786f", gold = "#af500b", violet = "#7341ae";
  const line = "#bacadf", pale = "#e3ebfa", mint = "#d1f2eb", amber = "#ffead2";
  const list = (n, fn) => Array.from({ length: n }, (_, i) => fn(i));
  const fmt = (n, places = 2) => {
    const rounded = +n.toFixed(places);
    return (rounded || 0).toLocaleString(SP.i18n.locale, { maximumFractionDigits: places, useGrouping: false });
  };
  const evaluated = (n, places = 2) =>
    (Math.abs(n - +n.toFixed(places)) < 1e-12 ? " = " : " ≈ ") + fmt(n, places);
  const units = (ru, en) => " " + tr(ru, en);
  const mm = () => units("мм", "mm");
  const deg = a => a * Math.PI / 180;

  SP.higher.techWorkshop = l => {
    const name = !l.control && names.get(l.subject.n + "." + l.id);
    return name ? W(name, {}) : null;
  };

  // A fixed coordinate frame keeps diagrams readable on narrow displays.
  // Only a local input event redraws a frame. There are no timers or background loops.
  function register(key, identity, create) {
    const name = "uTech" + identity;
    names.set(key, name);
    SP.W[name] = function () {
      const title = el("div", { class: "wt" });
      const task = el("div", { class: "u-prompt" });
      const figure = svgEl("svg", { viewBox: "0 0 430 158", "aria-hidden": "true", style: "cursor:default" });
      const sliders = el("div", { class: "u-controls" });
      const controls = el("div", { class: "u-choices" });
      const result = el("div", { class: "u-result", role: "status", "aria-atomic": "true",
        style: { color: ink, overflowWrap: "anywhere", fontVariantNumeric: "tabular-nums" } });
      const note = el("div", { class: "whint" });
      const box = SP.wbox(null, title, task, el("div", { class: "u-canvas" }, figure), sliders, controls, result, note);
      box.classList.add("u-lab", "u-tech");
      box.setAttribute("translate", "no");
      function intro(name, goal) {
        title.textContent = name;
        task.textContent = goal;
      }
      function output(value, explanation) {
        result.textContent = value;
        note.textContent = explanation;
      }
      function draw(tag, attrs) {
        const node = svgEl(tag, attrs);
        figure.append(node);
        return node;
      }
      const rect = (x, y, width, height, fill, r = 5, stroke = "none") =>
        draw("rect", { x, y, width, height, rx: r, fill, stroke, "stroke-width": 1.5 });
      const dot = (cx, cy, r, fill, stroke = "none") =>
        draw("circle", { cx, cy, r, fill, stroke, "stroke-width": 2 });
      const path = (d, stroke = ink, width = 2, fill = "none", dash = "none") =>
        draw("path", { d, stroke, fill, "stroke-width": width, "stroke-linecap": "round",
          "stroke-linejoin": "round", "stroke-dasharray": dash });
      const segment = (x, y, u, v, color = line, weight = 2, dash = "none") =>
        path("M" + x + " " + y + "L" + u + " " + v, color, weight, "none", dash);
      function label(x, y, text, color = ink, size = 15, anchor = "middle") {
        draw("text", { x, y, fill: color, "text-anchor": anchor, "font-size": size,
          "font-weight": 650, "font-family": "inherit" }).textContent = text;
      }
      // Range and option groups expose their current value through a getter,
      // so keyboard and pointer input always use the same calculation.
      function range(name, min, max, initial, step = 1, unit = "") {
        const value = el("output");
        const input = el("input", { type: "range", min, max, step, value: initial, "aria-label": name,
          style: { minWidth: "0" } });
        const sync = () => {
          value.textContent = fmt(+input.value, 3) + unit;
          input.setAttribute("aria-valuetext", value.textContent);
        };
        input.addEventListener("input", () => { sync(); render(); });
        sync();
        sliders.append(el("label", { style: { minWidth: "0" } }, name, value, input));
        return () => +input.value;
      }
      function button(text, run) {
        const b = el("button", { type: "button", class: "btn small", text, onclick: () => { run(); render(); } });
        controls.append(b);
        return b;
      }
      function options(items, initial = 0) {
        let index = initial;
        function select(i) {
          index = i;
          buttons.forEach((b, j) => {
            b.setAttribute("aria-pressed", String(j === i));
            b.classList.toggle("primary", j === i);
          });
        }
        const buttons = items.map((text, i) => button(text, () => select(i)));
        select(initial);
        return () => index;
      }
      const frame = create({ intro, output, rect, dot, path, segment, label, range, button, options });
      function render() {
        figure.replaceChildren();
        frame();
      }
      if (!controls.children.length) controls.remove();
      if (!sliders.children.length) sliders.remove();
      render();
      return box;
    };
  }

  register("28.19", "Filter", ({ intro, range, rect, label, segment, output }) => {
    intro(tr("Фильтр массива", "Array filter"),
      tr("Подбери порог k, чтобы условие x ≥ k оставило ровно три числа.", "Find a threshold k so that x ≥ k keeps exactly three numbers."));
    const data = [4, 9, 2, 6, 1, 8, 3];
    const k = range(tr("Порог k", "Threshold k"), 1, 10, 4);
    return () => {
      const kept = data.filter(x => x >= k());
      let j = 0;
      data.forEach((x, i) => {
        const keep = x >= k(), a = 38 + i * 59;
        rect(a - 23, 15, 46, 40, keep ? teal : pale);
        label(a, 41, x, keep ? "white" : ink, 19);
        if (keep) {
          const b = 215 + (j++ - (kept.length - 1) / 2) * 59;
          segment(a, 55, b, 104, teal);
          rect(b - 23, 104, 46, 40, mint, 6, teal);
          label(b, 130, x, teal, 19);
        } else label(a, 79, "×", gold, 19);
      });
      if (!kept.length) label(215, 126, "∅", gold, 24);
      output("x ≥ " + k() + "   →   [" + kept.join(", ") + "]   ·   n = " + kept.length,
        kept.length === 3 ? tr("Готово. Исходный порядок трёх значений сохранился.", "Done. The three values retain their original order.") :
          tr("Каждое число проходит проверку отдельно. Равенство тоже подходит.", "Each number is tested separately. Equality counts too."));
    };
  });

  register("29.15", "Selection", ({ intro, rect, label, button, output }) => {
    intro(tr("Сортировка выбором по шагам", "Selection sort step by step"),
      tr("Следи за минимумом в неотсортированной части. Предскажи первый обмен.", "Track the minimum in the unsorted part. Predict the first swap."));
    const a = [7, 4, 8, 2, 6, 3], frames = [];
    let i = 0, comparisons = 0, swaps = 0;
    function save(done, m, j, note) {
      frames.push({ row: a.slice(), done, m, j, note, comparisons, swaps });
    }
    save(0, 0, -1, tr("Начинаем с первого кандидата.", "Start with the first candidate."));
    for (let p = 0; p < a.length - 1; p++) {
      let m = p;
      for (let j = p + 1; j < a.length; j++) {
        const old = a[m];
        if (a[j] < old) m = j;
        comparisons++;
        save(p, m, j, "min(" + old + ", " + a[j] + ") = " + a[m]);
      }
      if (p !== m) {
        [a[p], a[m]] = [a[m], a[p]];
        swaps++;
      }
      save(p === a.length - 2 ? a.length : p + 1, -1, -1,
        p === m ? tr("Минимум уже на месте.", "The minimum is already in place.") :
          tr("Обмен позиций ", "Swap positions ") + (p + 1) + " ↔ " + (m + 1));
    }
    const prev = button(tr("← Назад", "← Back"), () => i--);
    const next = button(tr("Шаг →", "Step →"), () => i++);
    button(tr("Сначала", "Restart"), () => { i = 0; });
    return () => {
      prev.disabled = i === 0;
      next.disabled = i === frames.length - 1;
      const f = frames[i];
      f.row.forEach((v, j) => {
        const x = 48 + j * 67, c = j < f.done ? teal : j === f.m ? gold : blue;
        rect(x - 24, 132 - 12 * v, 48, 12 * v, c);
        label(x, 124, v, "white", 17);
        if (j === f.m) label(x, 124 - 12 * v, "min", gold, 14);
        if (j === f.j) label(x, 151, "↑", violet, 19);
        if (j < f.done) label(x, 151, "✓", teal, 16);
      });
      output(i + " / " + (frames.length - 1) + "  ·  " + f.note,
        tr("Сравнений ", "Comparisons ") + f.comparisons + tr(" · Обменов ", " · Swaps ") + f.swaps +
        tr(". Галочки отмечают готовую часть, стрелка указывает проверенное число.", ". Checks mark sorted values. The arrow shows the value just tested."));
    };
  });

  register("30.13", "Copy", ({ intro, options, button, rect, label, segment, output }) => {
    intro(tr("Один вложенный объект или два", "One nested object or two"),
      tr("Измени поле B после копирования. Сравни значение в A для обоих способов.", "Change a field in B after copying. Compare A for both methods."));
    const deep = options([tr("Поверхностная", "Shallow"), tr("Глубокая", "Deep")]);
    let changes = 0;
    const edit = button("B.item.n += 1", () => { changes++; });
    button(tr("Сброс", "Reset"), () => { changes = 0; });
    return () => {
      const a = { item: { n: 1 } }, b = deep() ? { item: { ...a.item } } : { ...a };
      b.item.n += changes;
      edit.disabled = changes === 99;
      [a, b].forEach((obj, j) => {
        const x = 112 + j * 206, y = deep() ? x : 215;
        rect(x - 63, 13, 126, 40, pale, 8, blue);
        label(x, 39, j ? "B.item" : "A.item", blue, 17);
        segment(x, 53, y, 100, violet, 3);
        if (!j || deep()) {
          rect(y - 63, 100, 126, 42, mint, 8, teal);
          label(y, 127, "n = " + obj.item.n, teal, 18);
        }
      });
      output("A.item.n = " + a.item.n + "   ·   B.item.n = " + b.item.n, a.item === b.item ?
        tr("Копируется ссылка. Оба поля ведут к одному объекту.", "The reference is copied. Both fields point to the same object.") :
        tr("У B теперь свой вложенный объект. Данные A не меняются.", "B now owns a separate nested object. A remains unchanged."));
    };
  });

  register("31.19", "Join", ({ intro, options, label, rect, segment, output }) => {
    intro(tr("Строки без пары", "Rows without a match"),
      tr("Слева три клиента, справа три заказа. Найди, что происходит с клиентом B без заказа.", "Three clients on the left, three orders on the right. Track client B with no orders."));
    const left = options(["INNER JOIN", "LEFT JOIN"]);
    return () => {
      const orders = ["A", "A", "C"], rows = [];
      ["A", "B", "C"].forEach((id, i) => {
        const y = 31 + 48 * i;
        rect(14, y - 17, 60, 34, pale);
        label(44, y + 5, id, blue);
        const matches = orders.map((o, j) => o === id ? j : -1).filter(j => j >= 0);
        matches.forEach(j => {
          segment(74, y, 157, 31 + j * 48, teal, 2.5);
          rows.push([id, j + 1]);
        });
        if (!matches.length && left()) rows.push([id, null]);
        rect(157, y - 17, 82, 34, mint);
        label(198, y + 5, orders[i] + " · " + (i + 1), teal);
      });
      label(266, 85, "→", ink, 22);
      rows.forEach(([id, n], i) => {
        const y = 79 + (i - (rows.length - 1) / 2) * 37;
        rect(295, y - 15, 121, 30, n ? pale : amber);
        label(355, y + 5, id + "  ·  " + (n || "NULL"), n ? ink : gold);
      });
      output(tr("Строк результата ", "Result rows ") + rows.length + "   ·   B → " + (left() ? "NULL" : "∅"),
        tr("Два заказа дают две строки для A. LEFT JOIN сохраняет B с пустой частью заказа.", "Two orders give A two rows. LEFT JOIN keeps B with a missing order marked NULL."));
    };
  });

  register("32.25", "Race", ({ intro, button, rect, label, output }) => {
    intro(tr("Два потока и один счётчик", "Two threads and a counter"),
      tr("Каждый поток читает x, затем записывает прочитанное плюс один. Получи сначала 1, потом 2.", "Each thread reads x, then writes its reading plus one. Produce 1 first, then 2."));
    let x, saved, log;
    function reset() { x = 0; saved = [null, null]; log = []; }
    reset();
    const actions = ["A", "B"].map((id, i) => button(id, () => {
      const read = saved[i] === null;
      if (read) saved[i] = x;
      else x = saved[i] + 1;
      log.push(id + (read ? " ← " : " → ") + x);
      if (!read) saved[i] = "done";
    }));
    button(tr("Сброс", "Reset"), reset);
    return () => {
      actions.forEach((b, i) => {
        const id = i ? "B" : "A", done = saved[i] === "done";
        b.disabled = done;
        b.textContent = id + " · " + (done ? "✓" : saved[i] === null ? tr("Читать", "Read") : tr("Записать", "Write"));
        const cx = 77 + i * 276;
        rect(cx - 60, 22, 120, 69, done ? mint : pale, 10);
        label(cx, 48, id, i ? violet : blue, 20);
        label(cx, 76, done ? "✓" : saved[i] === null ? "—" : saved[i] + " + 1", ink, 17);
      });
      rect(155, 22, 120, 69, ink, 10);
      label(215, 63, "x = " + x, "white", 22);
      log.forEach((e, i) => label(57 + i * 105, 132, e, ink, 16));
      output("x = " + x + "   ·   " + log.length + " / 4", log.length < 4 ?
        tr("Меняй порядок операций. Чтение сохраняет локальную копию.", "Vary the order of operations. A read saves a local copy.") :
        x === 1 ? tr("Оба прочитали 0. Вторая запись затёрла результат первого увеличения.", "Both read 0. The second write overwrote the first increment.") :
          tr("Второй поток прочитал уже обновлённое значение. В этот раз оба увеличения сохранены.", "The second thread read the updated value. Both increments survived this time."));
    };
  });

  register("33.29", "Bottleneck", ({ intro, range, label, rect, dot, output }) => {
    intro(tr("Путь файла через три канала", "A file across three links"),
      tr("Ускорь поток до 60 Мбит/с. Определи, какая модернизация не даст прироста.", "Raise throughput to 60 Mbit/s. Identify an upgrade that gives no gain."));
    const rateUnit = units("Мбит/с", "Mbit/s");
    const caps = [40, 20, 80].map((v, i) => range("C" + (i + 1), 10, 100, v, 10, rateUnit));
    return () => {
      const rates = caps.map(f => f()), rate = Math.min(...rates);
      rates.forEach((v, i) => {
        const x = 26 + 126 * i, c = v === rate ? gold : blue;
        rect(x, 75 - v / 4, 126, v / 2, c === gold ? amber : pale, 0, c);
        rect(x, 75 - rate / 4, 126, rate / 2, c, 0);
        label(x + 63, 31, "C" + (i + 1) + " = " + v, c);
        label(x + 63, 133, v === rate ? "min" : "+" + (v - rate), c);
      });
      list(4, i => dot(26 + i * 126, 75, 12, ink, "white"));
      output("min(" + rates.join(", ") + ") = " + rate + rateUnit, tr(
        "Один длинный поток без потерь и накладных расходов. Плюс показывает неиспользованную пропускную способность.",
        "One long stream with no loss or overhead. Plus signs show unused capacity."));
    };
  });

  register("34.13", "Roles", ({ intro, options, button, rect, label, output }) => {
    intro(tr("Права в редакции журнала", "Journal permissions"),
      tr("Настрой роли. Читатель только читает, автор ещё меняет черновики, редактору нужны все три права.",
        "Configure the roles. A reader only reads, an author also edits drafts, and an editor needs all three permissions."));
    const roles = [tr("Читатель", "Reader"), tr("Автор", "Author"), tr("Редактор", "Editor")];
    const rights = [tr("Чтение", "Read"), tr("Правка", "Edit"), tr("Публикация", "Publish")];
    const row = options(roles), access = [3, 1, 3];
    const toggles = rights.map((r, i) => button(r, () => { access[row()] ^= 1 << i; }));
    return () => {
      let missing = 0, extra = 0;
      rights.forEach((r, j) => {
        label(167 + j * 102, 22, r, ink, 14);
        const on = !!(access[row()] & (1 << j));
        toggles[j].textContent = (on ? "✓ " : "+ ") + r;
        toggles[j].setAttribute("aria-pressed", String(on));
      });
      roles.forEach((role, i) => {
        const y = 49 + 40 * i;
        rect(7, y - 17, 416, 35, i === row() ? pale : "#fff");
        label(17, y + 5, role, i === row() ? blue : ink, 15, "start");
        rights.forEach((_, j) => {
          const on = !!(access[i] & (1 << j)), wanted = i >= j;
          if (on && !wanted) extra++;
          if (!on && wanted) missing++;
          label(167 + j * 102, y + 6, on ? "✓" : "−", on === wanted ? teal : gold, 20);
        });
      });
      output(tr("Лишних разрешений ", "Excess permissions ") + extra + tr(" · Недостающих ", " · Missing ") + missing,
        extra + missing ? tr("Выбери роль в первой группе кнопок и меняй её права во второй. Оранжевым отмечены расхождения.",
          "Select a role, then toggle its permissions. Orange marks differences.") :
          tr("У каждой роли есть ровно те действия, которые нужны ей по условию.", "Each role has exactly the permissions needed for this policy."));
    };
  });

  register("35.6", "Byte", ({ intro, button, rect, label, output }) => {
    intro(tr("Собери байт", "Build a byte"),
      tr("Переключай разряды беззнакового байта. Составь число 173.", "Toggle the bits of an unsigned byte. Make 173."));
    let value = 33;
    const bits = list(8, i => 1 << (7 - i));
    const buttons = bits.map(bit => button(String(bit), () => { value ^= bit; }));
    return () => {
      bits.forEach((bit, i) => {
        const x = 36.5 + 51 * i, active = !!(value & bit);
        buttons[i].classList.toggle("primary", active);
        buttons[i].setAttribute("aria-pressed", String(active));
        label(x, 34, bit, active ? blue : ink, 15);
        rect(x - 21, 49, 42, 63, active ? blue : pale, 8);
        label(x, 89, active ? 1 : 0, active ? "white" : ink, 25);
        label(x, 137, "b" + (7 - i), ink, 13);
      });
      output((bits.filter(b => b & value).join(" + ") || "0") + " = " + value,
        value === 173 ? tr("Верно. 10101101₂ = 173₁₀.", "Correct. 10101101₂ = 173₁₀.") :
          tr("Подпись сверху показывает вес разряда. Суммируются только включённые веса.",
            "The number above each bit is its weight. Add only the active weights."));
    };
  });

  register("36.10", "Box", ({ intro, range, options, rect, label, output }) => {
    intro(tr("Из чего складывается ширина", "What determines box width"),
      tr("Задано width = 240 px. Сравни два способа учёта рамок и отступов.", "Width is set to 240 px. Compare two ways of accounting for borders and padding."));
    const gap = range("padding", 0, 40, 20, 2, " px");
    const border = range("border", 0, 12, 4, 1, " px");
    const inside = options(["content-box", "border-box"]);
    return () => {
      const p = gap(), b = border(), extra = 2 * (p + b);
      const w = 240 - (inside() ? extra : 0), full = w + extra;
      rect(215 - full / 2, 57 - p - b, full, 26 + extra, ink, 0);
      rect(215 - w / 2 - p, 57 - p, w + 2 * p, 26 + 2 * p, "#ffc677", 0);
      rect(215 - w / 2, 57, w, 26, mint, 0);
      label(215, 75, w + " px", teal, 15);
      label(215, 150, "↔  " + full + " px", blue, 15);
      output(w + " + 2 × (" + p + " + " + b + ") = " + full + " px",
        tr("Зелёный прямоугольник показывает содержимое, жёлтый слой показывает padding. Наружный margin здесь равен нулю.",
          "Green shows the content and yellow shows padding. The outside margin is zero here."));
    };
  });

  register("37.13", "Frontier", ({ intro, range, label, segment, dot, output }) => {
    intro(tr("Следующая вершина A*", "Next A* node"),
      tr("У A оценка остатка 4, у B она равна 2. Подбери цены пути до вершин, при которых оценки f совпадут.",
        "A has a remaining-cost estimate of 4 and B has 2. Find path costs that make the f scores equal."));
    const costA = range("g(A)", 1, 10, 3), costB = range("g(B)", 1, 10, 4);
    return () => {
      const a = costA() + 4, b = costB() + 2;
      [a, b].forEach((f, i) => {
        const y = i ? 121 : 37, c = f === Math.min(a, b) ? teal : blue;
        segment(46, 79, 205, y, c, 3);
        segment(205, y, 384, 79, c, 2, "5 5");
        dot(205, y, 21, c);
        label(205, y + 6, i ? "B" : "A", "white", 18);
        label(112, i ? 125 : 42, "g = " + (i ? costB() : costA()), c);
        label(303, i ? 125 : 42, "h = " + (i ? 2 : 4), c);
      });
      [46, 384].forEach((x, i) => { dot(x, 79, 21, ink); label(x, 85, i ? "G" : "S", "white", 18); });
      output("f(A) = " + a + "   ·   f(B) = " + b + "   →   " + (a === b ? "A / B" : a < b ? "A" : "B"),
        a === b ? tr("Оценки равны. Для выбора нужна договорённость о разрешении ничьей.", "Scores tie. The choice now depends on a tie-breaking rule.") :
          tr("Из двух открытых вершин выбираем вершину с меньшей суммой g + h. Пунктир показывает оценку оставшегося пути.",
            "Expand the open node with smaller g + h. Dashes mark a heuristic estimate of the remaining cost."));
    };
  });

  register("38.20", "Threshold", ({ intro, range, segment, dot, label, rect, output }) => {
    intro(tr("Граница решения классификатора", "Classifier decision threshold"),
      tr("Плюсы и минусы обозначают истинные классы. Выбери порог без пропущенных плюсов и с минимумом ложных срабатываний.",
        "Plus and minus signs show true classes. Find a threshold missing no positives with as few false alarms as possible."));
    const samples = [[10, 0], [25, 0], [35, 1], [53, 0], [65, 1], [83, 1], [96, 1]];
    const k = range(tr("Порог", "Threshold"), 0, 100, 60, 1, "%");
    return () => {
      const x = p => 25 + p * 3.8;
      rect(x(k()), 23, x(100) - x(k()), 94, mint, 0);
      segment(25, 117, 405, 117, ink);
      segment(x(k()), 18, x(k()), 117, teal, 3);
      let fp = 0, fn = 0;
      samples.forEach(([p, yes]) => {
        const hit = p >= k();
        if (hit && !yes) fp++;
        if (!hit && yes) fn++;
        dot(x(p), 66, 15, hit === !!yes ? blue : gold);
        label(x(p), 72, yes ? "+" : "−", "white", 18);
        label(x(p), 104, p, ink, 13);
      });
      label(215, 143, "p ≥ " + k() + "%   →   +", teal);
      output(tr("Ложных тревог ", "False alarms ") + fp + tr(" · Пропусков ", " · Misses ") + fn,
        !fn && fp === 1 ? tr("Оптимум при этом условии. Отрицательный объект с 53 % нельзя убрать, сохранив плюс с 35 %.",
          "Optimal under this condition. Rejecting the 53% negative would also reject the 35% positive.") :
          tr("Зелёная зона означает прогноз «плюс». Оранжевые точки показывают ошибки.", "Green indicates predicted positives. Orange dots mark errors."));
    };
  });

  register("39.5", "Rgb", ({ intro, range, label, rect, output }) => {
    intro(tr("Пиксель в трёх каналах", "A pixel in three channels"),
      tr("Воспроизведи цвет образца справа, RGB (48, 172, 212). Затем выключи один из каналов.", "Match the right swatch, RGB (48, 172, 212). Then turn off one channel."));
    const channels = ["R", "G", "B"].map((name, i) => range(name, 0, 255, [220, 95, 55][i]));
    return () => {
      const rgb = channels.map(f => f());
      const hex = "#" + rgb.map(c => c.toString(16).padStart(2, "0")).join("").toUpperCase();
      rgb.forEach((c, i) => {
        const y = 17 + 46 * i;
        label(23, y + 21, "RGB"[i]);
        rect(41, y, 119, 30, "#e1e6f0", 5);
        rect(41, y, 119 * c / 255, 30, ["#cf3548", "#16875d", "#395fd0"][i], 5);
      });
      rect(181, 16, 113, 105, hex, 8, line);
      rect(300, 16, 113, 105, "#30ACD4", 8, line);
      label(237, 144, hex, ink, 15);
      label(356, 144, "#30ACD4", ink, 15);
      output("RGB (" + rgb.join(", ") + ")  →  " + hex,
        hex === "#30ACD4" ? tr("Точное совпадение. Шестнадцатеричные пары равны 30, AC и D4.", "Exact match. The hexadecimal pairs are 30, AC and D4.") :
          tr("Каждый канал занимает 8 бит. В коде цвета ему соответствуют две шестнадцатеричные цифры.", "Each 8-bit channel takes two hexadecimal digits in the color code."));
    };
  });

  register("40.23", "Cases", ({ intro, range, button, rect, label, segment, dot, output }) => {
    intro(tr("Набор проверок для формы", "Test a form"),
      tr("Форма принимает целые числа от 1 до 10. Собери по одному тесту на каждую из трёх областей.",
        "A form accepts integers from 1 through 10. Add one test for each of the three regions."));
    const input = range(tr("Тестовое значение", "Test value"), -4, 15, 5);
    const cases = new Set(), group = x => x < 1 ? 0 : x <= 10 ? 1 : 2;
    button(tr("Добавить тест", "Add test"), () => cases.add(input()));
    button(tr("Очистить", "Clear"), () => cases.clear());
    return () => {
      const x = n => 25 + (n + 4) * 20;
      const covered = new Set([...cases].map(group));
      [[-4, 0], [1, 10], [11, 15]].forEach(([a, b], i) => {
        const mid = (x(a) + x(b)) / 2;
        rect(x(a) - 9, 23, x(b) - x(a) + 18, 83, i === 1 ? mint : amber);
        label(mid, 48, a + " … " + b, ink, 15);
        label(mid, 83, covered.has(i) ? "✓" : "—", covered.has(i) ? teal : ink, 21);
      });
      segment(25, 115, 405, 115, ink);
      for (const n of cases) dot(x(n), 115, 6, blue);
      label(x(input()), 142, "↑", gold, 22);
      output(tr("Покрытие ", "Coverage ") + covered.size + " / 3  ·  " + input() + " → " +
        (group(input()) === 1 ? tr("Принять", "Accept") : tr("Отклонить", "Reject")),
        covered.size === 3 ? tr("Все классы покрыты. Теперь проверь отдельно границы 0, 1, 10 и 11.", "All classes covered. Test the boundaries 0, 1, 10 and 11 separately.") :
          tr("Два значения из одного класса дают одинаковое ожидаемое поведение.", "Two values from one class have the same expected behavior."));
    };
  });

  register("41.17", "Robot", ({ intro, range, label, segment, dot, output }) => {
    intro(tr("Два звена манипулятора", "Two-link robot arm"),
      tr("Звенья длиной 6 и 4 см. Поставь конец в точку (6, 4). Второй угол задаётся относительно первого звена.",
        "The links are 6 and 4 cm long. Reach (6, 4). The second angle is relative to the first link."));
    const a = range(tr("Плечо α", "Shoulder α"), -25, 70, 25, 5, "°");
    const b = range(tr("Локоть β", "Elbow β"), -90, 110, 30, 5, "°");
    return () => {
      const t = deg(a()), u = deg(a() + b());
      const x1 = 6 * Math.cos(t), y1 = 6 * Math.sin(t);
      const x2 = x1 + 4 * Math.cos(u), y2 = y1 + 4 * Math.sin(u);
      const y = n => 92 - 8.5 * n;
      // Use the same physical scale in both axes.
      const X = n => 160 + 8.5 * n;
      segment(115, y(0), 260, y(0), line);
      segment(X(0), 12, X(0), 145, line);
      list(11, i => segment(X(i), 89, X(i), 95, line, 1));
      dot(X(6), y(4), 9, "none", gold);
      segment(X(0), y(0), X(x1), y(y1), blue, 8);
      segment(X(x1), y(y1), X(x2), y(y2), teal, 7);
      dot(X(0), y(0), 7, ink);
      dot(X(x1), y(y1), 5, "white", blue);
      dot(X(x2), y(y2), 5, gold, "white");
      label(56, 55, "α = " + a() + "°", blue);
      label(56, 89, "β = " + b() + "°", teal);
      label(337, 53, "x = " + fmt(x2), ink, 17);
      label(337, 84, "y = " + fmt(y2), ink, 17);
      label(337, 119, "◎  (6, 4)", gold);
      const d = Math.hypot(x2 - 6, y2 - 4);
      output(tr("До цели ", "Distance to target ") + fmt(d) + units("см", "cm"),
        (d < 1e-8 ? tr("Цель достигнута. ", "Target reached. ") : "") +
        "x = 6 cos α + 4 cos(α + β),   y = 6 sin α + 4 sin(α + β).");
    };
  });

  register("42.26", "Chain", ({ intro, range, segment, rect, label, output }) => {
    intro(tr("Размерная цепь на чертеже", "Dimension chain"),
      tr("Размести два участка на детали длиной 100 мм так, чтобы остаток C был равен 18 мм.",
        "Fit two spans on a 100 mm part so that the remaining span C is 18 mm."));
    const a = range("A", 15, 50, 28, 1, mm()), b = range("B", 15, 45, 37, 1, mm());
    return () => {
      const c = 100 - a() - b();
      const bounds = [25, 25 + 3.8 * a(), 405 - 3.8 * c, 405];
      [a(), b(), c].forEach((value, i) => {
        const s = bounds[i], t = bounds[i + 1], mid = (s + t) / 2;
        rect(s, 54, t - s, 51, [pale, mint, amber][i], 0, ink);
        label(mid, 85, "ABC"[i], ink, 15);
        segment(s, 36, t, 36, ink, 1.4);
        label(mid, 28, value, i === 2 ? gold : ink, 14);
      });
      bounds.forEach((v, i) => {
        segment(v, 31, v, 51, ink, 1);
        segment(v - 4, 40, v + 4, 32, ink, 1.6);
        if (!i || i === 3) segment(v, 108, v, 133, ink, 1);
      });
      segment(25, 128, 405, 128, ink, 1.4);
      label(215, 148, 100 + mm());
      output("C = 100 − " + a() + " − " + b() + " = " + c + mm(),
        c === 18 ? tr("Получено 18 мм. Чтобы сохранить остаток, изменение A нужно компенсировать противоположным изменением B.",
          "18 mm reached. Offset any change in A with an equal and opposite change in B to preserve the remainder.") :
          tr("Общая длина фиксирована. Каждый дополнительный миллиметр A или B уменьшает C на миллиметр.",
            "Total length is fixed. Each extra millimeter in A or B shortens C by one millimeter."));
    };
  });

  register("43.9", "Monge", ({ intro, range, segment, label, dot, output }) => {
    intro(tr("Две проекции одной точки", "Two projections of one point"),
      tr("Проследи за проекциями P после совмещения плоскостей. Измени только глубину y, затем только высоту z.",
        "Watch the projections of P on the unfolded planes. Change depth y alone, then height z alone."));
    const x = range("x", 1, 25, 16), y = range("y", 1, 6, 5), z = range("z", 1, 6, 3);
    return () => {
      const u = 386 - 10 * x(), v = 79 - 10 * z(), w = 79 + 10 * y();
      segment(26, 79, 386, 79, ink);
      segment(386, 10, 386, 149, ink);
      segment(u, v, u, w, blue, 1.7, "4 3");
      segment(u, v, 386, v, line, 1, "3 4");
      segment(u, w, 386, w, line, 1, "3 4");
      dot(u, v, 6, violet);
      dot(u, w, 6, teal);
      dot(u, 79, 3, ink);
      label(u - 23, v + 3, "P₂", violet);
      label(u - 23, w + 6, "P₁", teal);
      label(20, 72, "x"); label(406, 21, "z"); label(406, 145, "y");
      label(402, 84, "O");
      label(67, 29, tr("Спереди", "Front"), violet, 14);
      label(67, 137, tr("Сверху", "Top"), teal, 14);
      output("P₁(x, y) = (" + x() + ", " + y() + ")   ·   P₂(x, z) = (" + x() + ", " + z() + ")",
        tr("У проекций общая координата x. Линия связи перпендикулярна оси x.", "The projections share x. Their connecting line is perpendicular to the x-axis."));
    };
  });

  register("44.6", "Moment", ({ intro, range, rect, label, path, segment, output }) => {
    intro(tr("Равновесие балки", "Balancing a beam"),
      tr("Слева сила 6 Н на плече 2 м. Подбери силу и плечо справа для нулевого момента относительно опоры.",
        "A 6 N load acts 2 m to the left. Choose the force and arm on the right for zero moment about the support."));
    const force = range("F", 1, 12, 4, 1, units("Н", "N")), arm = range("d", 1, 4, 2, 1, units("м", "m"));
    return () => {
      const m = 12 - force() * arm();
      rect(37, 97, 356, 11, ink, 2);
      path("M215 108L195 136H235Z", teal, 2, mint);
      segment(173, 137, 257, 137, ink);
      list(9, i => segment(55 + i * 40, 100, 55 + i * 40, 105, "white", 2));
      [6, force()].forEach((v, i) => {
        const x = 215 + 40 * (i ? arm() : -2), c = i ? blue : gold, top = 94 - 6 * v;
        segment(x, top, x, 93, c, 3);
        path("M" + (x - 4) + " 89l4 5 4 -5", c, 2.5);
        label(x, top - 5, v + units("Н", "N"), c);
        label(x, 130, (i ? arm() : 2) + units("м", "m"), c);
      });
      output("ΣM = 6 × 2 − " + force() + " × " + arm() + " = " + m + units("Н·м", "N·m"),
        m ? (m > 0 ? tr("Преобладает момент против часовой стрелки.", "The counterclockwise moment dominates.") :
          tr("Преобладает момент по часовой стрелке.", "The clockwise moment dominates.")) :
          tr("Моменты равны по модулю. Для равновесия невесомой балки реакция вверх равна ",
            "Moments match in magnitude. For this weightless beam, the upward reaction for equilibrium is ") + (6 + force()) + units("Н", "N") + ".");
    };
  });

  register("45.15", "Vacancy", ({ intro, button, dot, label, segment, output }) => {
    intro(tr("Вакансия в решётке", "A vacancy in a lattice"),
      tr("Перемести пустой узел из центра к кольцу за четыре шага. Соседний атом переходит на свободное место.",
        "Move the empty site from the center to the ring in four steps. A neighboring atom jumps into the vacant site."));
    let x = 3, y = 2, count = 0, last;
    const steps = [[-1, 0, "←"], [0, -1, "↑"], [0, 1, "↓"], [1, 0, "→"]];
    const actions = steps.map(([dx, dy, symbol]) => button(symbol, () => {
      last = [x, y]; x += dx; y += dy; count++;
    }));
    [tr("Влево", "Left"), tr("Вверх", "Up"), tr("Вниз", "Down"), tr("Вправо", "Right")]
      .forEach((text, i) => actions[i].setAttribute("aria-label", text));
    button(tr("Сброс", "Reset"), () => { x = 3; y = 2; count = 0; last = null; });
    return () => {
      steps.forEach(([dx, dy], i) => { actions[i].disabled = x + dx < 0 || x + dx > 6 || y + dy < 0 || y + dy > 4; });
      const X = i => 113 + 34 * i, Y = j => 23 + 28 * j;
      list(7, i => segment(X(i), Y(0), X(i), Y(4), line, 1));
      list(5, j => segment(X(0), Y(j), X(6), Y(j), line, 1));
      list(35, i => {
        const u = i % 7, v = Math.floor(i / 7);
        const here = x === u && y === v, jumped = last && last[0] === u && last[1] === v;
        dot(X(u), Y(v), 10, here ? "white" : jumped ? gold : blue, here ? gold : "white");
      });
      dot(X(6), Y(1), 14, "none", teal);
      label(372, 85, count, ink, 22);
      output(tr("Атомов 34 · Вакансий 1 · Шагов ", "34 atoms · 1 vacancy · Steps ") + count,
        (x === 6 && y === 1 ? tr("Цель достигнута. ", "Target reached. ") : "") +
        tr("Стрелка задаёт движение вакансии. Оранжевый атом движется навстречу. Схема показывает возможные переходы.",
          "Arrows move the vacancy. The orange atom moves the opposite way. This model shows possible jumps."));
    };
  });

  register("46.28", "Transformer", ({ intro, range, rect, label, path, output }) => {
    intro(tr("Витки идеального трансформатора", "Ideal transformer turns"),
      tr("В модели переменное входное напряжение 6 В. Подбери число витков для 9 В на выходе.",
        "The model has a 6 V AC input. Find a turn count that gives a 9 V output."));
    const n1 = range("N₁", 2, 12, 8), n2 = range("N₂", 2, 12, 4);
    return () => {
      const v = 6 * n2() / n1();
      rect(127, 13, 176, 132, "#62758b", 13);
      rect(150, 34, 130, 90, "#f3f6fa", 5);
      [n1(), n2()].forEach((n, i) => {
        const x = i ? 291 : 139, c = i ? teal : gold;
        list(n, j => path("M" + (x - 22) + " " + (79 + (j - (n - 1) / 2) * 7) + "q22 -5 44 0", c, 4));
        label(i ? 369 : 61, 58, "N" + (i ? "₂" : "₁") + " = " + n, c);
        label(i ? 369 : 61, 98, fmt(i ? v : 6) + units("В", "V"), ink, 18);
      });
      label(215, 85, "Φ(t)", ink, 19);
      output("U₂ = 6 × " + n2() + " / " + n1() + evaluated(v) + units("В", "V"),
        (v === 9 ? tr("Получено 9 В. ", "9 V reached. ") : "") +
        tr("Для идеальной модели при одинаковом потоке на виток отношение действующих напряжений равно отношению витков.",
          "With the same flux per turn in this ideal model, the RMS voltage ratio equals the turns ratio."));
    };
  });

  register("47.21", "Pulse", ({ intro, range, segment, path, label, rect, output }) => {
    intro(tr("Импульсы разной ширины", "Pulse widths"),
      tr("Сигнал переключается между 0 и 5 В. Получи средний уровень 2 В без изменения амплитуды.",
        "The signal switches between 0 and 5 V. Produce a 2 V average without changing amplitude."));
    const duty = range(tr("Заполнение", "Duty cycle"), 0, 100, 60, 5, "%");
    const rate = range(tr("Частота", "Frequency"), 1, 5, 3, 1, units("Гц", "Hz"));
    return () => {
      const d = duty() / 100, dx = 355 / rate();
      [5, 0].forEach((v, i) => {
        label(22, 38 + i * 78, v + units("В", "V"), ink, 13);
        segment(48, 33 + i * 78, 403, 33 + i * 78);
      });
      list(rate(), i => {
        const x = 48 + i * dx;
        rect(x, 33, d * dx, 78, pale, 0);
        if (d === 0 || d === 1) segment(x, 111 - d * 78, x + dx, 111 - d * 78, blue, 3);
        else path("M" + x + " 111V33H" + (x + d * dx) + "V111H" + (x + dx), blue, 3);
      });
      segment(48, 111 - 78 * d, 403, 111 - 78 * d, gold, 2.5, "6 6");
      label(225, 141, tr("Интервал 1 с", "1 s interval"), ink, 14);
      output("T" + evaluated(1000 / rate()) + units("мс", "ms") + "   ·   t₁" + evaluated(1000 * d / rate()) +
        units("мс", "ms") + "   ·   " + tr("Среднее", "Mean") + evaluated(5 * d) + units("В", "V"),
        tr("Пунктир показывает среднее 5D, где D — доля периода на высоком уровне. При фиксированном D частота его не меняет.",
          "The dashed mean equals 5D, where D is the fraction of time high. Changing frequency at fixed D leaves it unchanged."));
    };
  });

  register("48.28", "HalfAdder", ({ intro, button, rect, segment, label, dot, output }) => {
    intro(tr("Полусумматор из двух элементов", "A two-gate half adder"),
      tr("Переключай A и B. Найди комбинацию, при которой возникает перенос.", "Toggle A and B. Find the combination that produces a carry."));
    let a = 0, b = 0;
    const ba = button("A", () => { a ^= 1; }), bb = button("B", () => { b ^= 1; });
    return () => {
      const s = a ^ b, c = a & b;
      [a, b].forEach((v, i) => {
        const y = 43 + 72 * i, color = v ? teal : ink;
        const btn = i ? bb : ba;
        btn.textContent = (i ? "B = " : "A = ") + v;
        btn.setAttribute("aria-pressed", String(!!v));
        btn.classList.toggle("primary", !!v);
        label(42, y + 6, btn.textContent, color, 18);
        segment(78, y, 117, y, color, 2.5);
        dot(117, y, 4, color);
        [33, 105].forEach(y2 => segment(117, y, 175, y2 + 20 * i, color, 2.5));
      });
      [s, c].forEach((v, i) => {
        const y = 43 + i * 72, color = v ? teal : ink;
        rect(175, y - 25, 86, 50, v ? mint : pale, 7, color);
        label(218, y + 6, i ? "AND" : "XOR", color, 18);
        segment(261, y, 319, y, color, 2.5);
        dot(319, y, 5, color);
        label(368, y + 6, (i ? "C" : "S") + " = " + v, color, 18);
      });
      output(a + " + " + b + " = " + c + s + "₂   ·   2C + S = " + (2 * c + s),
        tr("XOR даёт младший бит S. AND даёт перенос C в следующий разряд.", "XOR gives the low bit S. AND gives carry C into the next position."));
    };
  });

  register("49.27", "Spring", ({ intro, range, label, segment, path, rect, output }) => {
    intro(tr("Пружина под нагрузкой", "Spring under load"),
      tr("Жёсткость k задана в Н/мм. Получи сжатие 6 мм двумя разными комбинациями силы и жёсткости.",
        "Stiffness k is in N/mm. Produce 6 mm of compression with two different force and stiffness combinations."));
    const force = range("F", 0, 60, 36, 1, units("Н", "N")), k = range("k", 3, 12, 4, 1, units("Н/мм", "N/mm"));
    return () => {
      const dx = force() / k(), end = 353 - dx * 7;
      rect(49, 26, 13, 105, ink, 2);
      list(7, i => segment(49, 30 + 15 * i, 37, 39 + i * 15, ink, 1.5));
      let d = "M62 78H77";
      list(18, i => { d += "L" + (77 + (end - 92) * (i + 0.5) / 18) + " " + (i % 2 ? 103 : 53); });
      path(d + "L" + (end - 15) + " 78H" + end, blue, 3.2);
      rect(end, 38, 11, 80, teal, 2);
      segment(353, 26, 353, 142, gold, 1.5, "4 5");
      if (force() > 0) {
        const x = end + 16;
        segment(x, 78, x + 17 + force() * 1.5, 78, gold, 3);
        path("M" + (x + 9) + " 71l-9 7 9 7", gold, 3);
      }
      segment(end, 134, 353, 134, teal, 2.5);
      label(203, 29, "F = " + force() + units("Н", "N"), gold, 17);
      label(143, 140, "Δx = " + fmt(dx) + mm(), teal, 16);
      output("Δx = F / k = " + force() + " / " + k() + evaluated(dx) + mm(),
        (dx === 6 ? tr("Получено 6 мм. ", "6 mm reached. ") : "") +
        tr("Пунктир отмечает свободное положение. Модель линейная, без начального натяга и смыкания витков.",
          "Dashes mark the unloaded position. This linear model ignores preload and coil contact."));
    };
  });

  register("50.14", "Float", ({ intro, range, rect, label, segment, output }) => {
    intro(tr("Как глубоко погружён брусок", "How deep does a block float"),
      tr("Однородный брусок свободно плавает. Подбери плотности так, чтобы над поверхностью осталась четверть объёма.",
        "A uniform block floats freely. Find densities that leave a quarter of its volume above the surface."));
    const density = units("кг/м³", "kg/m³");
    const block = range(tr("Брусок", "Block"), 100, 800, 600, 25, density);
    const fluid = range(tr("Жидкость", "Fluid"), 850, 1200, 1000, 50, density);
    return () => {
      const ratio = block() / fluid(), top = 80 - (1 - ratio) * 70;
      rect(0, 80, 430, 78, "#d0eafb", 0);
      rect(67, top, 153, 70, "#ffcb81", 3, gold);
      rect(67, 80, 153, 70 * ratio, "#9ed6cd", 0);
      segment(0, 80, 430, 80, blue, 1.8);
      segment(224, top, 250, top, gold);
      segment(224, top + 70, 250, top + 70, teal);
      segment(245, top, 245, 80, gold, 2.5);
      segment(245, 80, 245, top + 70, teal, 2.5);
      label(333, 49, fmt((1 - ratio) * 100, 1) + "%", gold, 20);
      label(333, 124, fmt(ratio * 100, 1) + "%", teal, 20);
      output(tr("Погружено ", "Submerged ") + block() + " / " + fluid() + evaluated(100 * ratio, 1) + "%",
        (ratio === 0.75 ? tr("Четверть объёма над поверхностью. ", "One quarter is above the surface. ") : "") +
        tr("Масса вытесненной жидкости равна массе бруска. Выталкиванием воздуха пренебрегаем.",
          "Displaced fluid mass equals block mass. Air buoyancy is neglected."));
    };
  });

  register("51.8", "Wing", ({ intro, range, segment, rect, label, output }) => {
    intro(tr("Крыло с постоянной площадью", "A wing of constant area"),
      tr("Вид сверху. Площадь прямоугольного крыла 8 м². Удвой начальный размах 4 м и сравни удлинение.",
        "Top view. A rectangular wing has an area of 8 m². Double the initial 4 m span and compare aspect ratios."));
    const span = range(tr("Размах b", "Span b"), 3, 10, 4, 0.5, units("м", "m"));
    return () => {
      const b = span(), chord = 8 / b, w = b * 32, h = chord * 32;
      const x = 215 - w / 2, y = 81 - h / 2;
      rect(x, y, w, h, mint, 1, teal);
      segment(215, y - 5, 215, y + h + 5, teal, 1.6, "3 4");
      segment(x, 28, x + w, 28, ink, 1.5);
      [x, x + w].forEach(u => segment(u, 23, u, y - 2, ink, 1));
      segment(x - 9, y, x - 9, y + h, blue);
      segment(x - 14, y, x - 4, y, blue);
      segment(x - 14, y + h, x - 4, y + h, blue);
      label(215, 21, "b = " + fmt(b) + units("м", "m"));
      label(x - 25, 86, "c", blue, 17);
      label(215, 146, "S = 8 " + tr("м²", "m²"), teal);
      output("c = S / b" + evaluated(chord) + units("м", "m") + "   ·   AR = b² / S" + evaluated(b * b / 8, 3),
        tr("При удвоении размаха хорда c уменьшается вдвое. Удлинение вырастает в четыре раза при той же площади.",
          "Doubling span halves chord c. Aspect ratio becomes four times as large for the same area."));
    };
  });

  register("52.13", "Hysteresis", ({ intro, range, segment, label, path, dot, output }) => {
    intro(tr("Два показания при одном давлении", "Two readings at one pressure"),
      tr("Меняй давление. Найди наибольший разрыв между показаниями при повышении и снижении давления.",
        "Vary pressure. Locate the largest gap between readings taken as pressure rises and falls."));
    const unit = units("кПа", "kPa"), p = range(tr("Давление", "Pressure"), 0, 100, 25, 5, unit);
    return () => {
      const x = v => 42 + v * 2.43, y = v => 128 - v * 1.04;
      const delta = v => 0.002 * v * (100 - v);
      segment(42, 13, 42, 128, ink);
      segment(42, 128, 293, 128, ink);
      label(25, 134, "0", ink, 13);
      label(21, 28, "100", ink, 13);
      label(283, 147, "100", ink, 13);
      const q = p(), d = delta(q);
      segment(x(q), y(q + d), x(q), 128, gold, 2, "3 4");
      [1, -1].forEach((sign, i) => {
        const c = i ? teal : violet;
        path(list(51, j => (j ? "L" : "M") + x(2 * j) + " " + y(2 * j + sign * delta(2 * j))).join(""), c, 2.5);
        dot(x(q), y(q + sign * d), 4, c, "white");
        label(359, 54 + 43 * i, (i ? "↓ " : "↑ ") + fmt(q + sign * d) + unit, c, 15);
      });
      output("Δ = " + fmt(q + d) + " − " + fmt(q - d) + " = " + fmt(2 * d) + unit,
        tr("По горизонтали отложено опорное давление, по вертикали показание. Здесь две учебные ветви p ± 0,002p(100 − p).",
          "Horizontal axis shows reference pressure, vertical axis shows the reading. The model branches are p ± 0.002p(100 − p)."));
    };
  });

  register("53.29", "Stability", ({ intro, range, path, label, segment, dot, output }) => {
    intro(tr("Что произойдёт с отклонением", "How deviation evolves"),
      tr("Начни с e₀ = 1. Проверь множители −1, затем −0,8, 0 и 1,1. Определи, когда отклонение затухает.",
        "Start at e₀ = 1. Test multipliers −1, −0.8, 0 and 1.1. Identify when the deviation decays."));
    const gain = range(tr("Множитель a", "Multiplier a"), -1.2, 1.2, -0.8, 0.1);
    return () => {
      const a = gain(), samples = list(11, i => a ** i);
      const scale = Math.max(1, Math.abs(samples[10])), x = i => 49 + 35 * i, y = v => 78 - v * 54 / scale;
      segment(49, 15, 49, 141, ink);
      segment(49, 78, 410, 78, ink);
      label(24, 28, fmt(scale, 1), ink, 13);
      label(24, 137, fmt(-scale, 1), ink, 13);
      const color = Math.abs(a) < 1 ? teal : Math.abs(a) === 1 ? blue : gold;
      path(samples.map((v, i) => (i ? "L" : "M") + x(i) + " " + y(v)).join(""), color, 2.3);
      samples.forEach((v, i) => {
        dot(x(i), y(v), 4, color, "white");
        if (!(i % 2)) label(x(i), 151, i, ink, 12);
      });
      output("eₖ₊₁ = a · eₖ    ·    e₁₀" + evaluated(samples[10], 10), (Math.abs(a) < 1 ?
        tr("Модуль убывает к нулю.", "Magnitude decays to zero.") : Math.abs(a) === 1 ?
          tr("Модуль остаётся равным единице.", "Magnitude stays at one.") :
          tr("Модуль растёт. Масштаб вертикальной оси увеличен.", "Magnitude grows. The vertical scale expands.")) +
        tr(" Отрицательный множитель меняет знак на каждом шаге.", " A negative multiplier alternates the sign."));
    };
  });

  register("54.23", "Attendance", ({ intro, range, button, rect, label, dot, output }) => {
    intro(tr("Сверка списка на учебной эвакуации", "Headcount during an evacuation drill"),
      tr("В списке 12 студентов, преподаватель и 3 гостя. Отметь всех, кого удалось подтвердить, и сообщи о расхождении.",
        "The list includes 12 students, one instructor and 3 visitors. Record everyone confirmed and report any discrepancy."));
    const students = range(tr("Студенты", "Students"), 0, 12, 11);
    const guests = range(tr("Гости", "Visitors"), 0, 3, 2);
    let teacher = true, report = null;
    const toggle = button("", () => { teacher = !teacher; });
    const data = () => [students(), Number(teacher), guests()];
    button(tr("Составить сводку", "Prepare report"), () => { report = data().join("/"); });
    return () => {
      const counts = data(), present = counts.reduce((x, y) => x + y, 0), missing = 16 - present;
      toggle.textContent = tr("Преподаватель", "Instructor") + (teacher ? " ✓" : " —");
      toggle.setAttribute("aria-pressed", String(teacher));
      const names = [tr("Студенты", "Students"), tr("Преподаватель", "Instructor"), tr("Гости", "Visitors")];
      [12, 1, 3].forEach((n, i) => {
        const y = 34 + i * 45;
        rect(7, y - 19, 416, 38, "white", 8);
        label(16, y + 5, names[i], ink, 14, "start");
        list(n, j => dot(150 + j * 18, y, 6, j < counts[i] ? teal : amber, j < counts[i] ? teal : gold));
        label(390, y + 5, counts[i] + "/" + n, counts[i] === n ? teal : gold, 14);
      });
      const summary = report === counts.join("/") ?
        [12, 1, 3].map((n, i) => names[i] + " " + counts[i] + "/" + n).join(" · ") :
        tr("Подтверждено ", "Confirmed ") + present + " / 16";
      output(summary + tr(" · Не подтверждено ", " · Unconfirmed ") + missing,
        tr("Учебная модель ничего не отправляет. В реальной ситуации сразу сообщи о пропавших ответственному и спасателям. Не возвращайся на поиски.",
          "This exercise sends nothing. In a real emergency, promptly alert the coordinator and rescuers to missing people. Do not go back to search."));
    };
  });

  SP.higher.techWorkshop.keys = new Set(names.keys());
})();
