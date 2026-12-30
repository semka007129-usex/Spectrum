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
      const frame = create({ intro, output, draw, rect, dot, path, segment, label, range, button, options });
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

  register("35.18", "Lru", ({ intro, button, rect, label, output }) => {
    intro(tr("Что останется в кэше?", "What stays in the cache?"),
      tr("В кэше два места. Прочти блоки A, B, A, затем C. Какой блок вытеснит C? Проверь, что изменится, если не повторять A.",
        "There are two slots. Read A, B, A, then C. Which block does C evict? Try again without the second A."));
    const entries = [], log = [];
    let hits = 0, misses = 0, evicted = "";
    for (const item of ["A", "B", "C"]) button(tr("Читать ", "Read ") + item, () => {
      const i = entries.indexOf(item);
      evicted = "";
      if (i !== -1) {
        hits++;
        entries.splice(i, 1);
      } else {
        misses++;
        if (entries.length === 2) evicted = entries.shift();
      }
      entries.push(item);
      log.push({ item, hit: i !== -1 });
      if (log.length > 8) log.shift();
    });
    button(tr("Сначала", "Reset"), () => {
      log.length = entries.length = hits = misses = 0;
      evicted = "";
    });
    return () => {
      label(215, 16, tr("Последние обращения", "Recent reads"), ink, 14);
      log.forEach(({item, hit}, i) => {
        const x = 215 + 50 * (i - (log.length - 1) / 2);
        rect(x - 22, 24, 44, 30, hit ? mint : amber);
        label(x, 45, item + (hit ? " ✓" : " ×"), hit ? teal : gold, 15);
      });
      const positions = entries.length === 1 ? ["", entries[0]] : entries;
      [tr("Читали раньше", "Read earlier"), tr("Читали последним", "Most recent")].forEach((caption, i) => {
        const x = 129 + 172 * i;
        label(x, 83, caption, ink, 15);
        rect(x - 72, 94, 144, 52, positions[i] ? pale : "white", 8, line);
        label(x, 128, positions[i] || "—", blue, 24);
      });
      const last = log[log.length - 1];
      const decision = !last ? tr("Кэш пуст", "Cache empty") : last.item +
        (last.hit ? tr(" · попадание ✓", " · hit ✓") : tr(" · промах ×", " · miss ×"));
      output(decision + (evicted ? tr(" · вытеснен ", " · evicted ") + evicted : "") +
        tr(" · попаданий ", " · hits ") + hits + tr(" · промахов ", " · misses ") + misses,
        tr("Слева внизу блок, который LRU вытеснит при следующем промахе в полном кэше. Справа тот, к которому обратились последним.",
          "Once both slots are full, LRU evicts the block on the left on the next miss. The most recently read block is on the right.") +
        tr(" Содержимое кэша · ", " Now cached · ") + (entries.join(", ") || "—") + ".");
    };
  });

  register("36.12", "Flex", ({ intro, range, label, rect, segment, output }) => {
    intro(tr("Кому достанется свободное место?", "Who gets the free space?"),
      tr("Четыре элемента с нулевой базой делят 360 px без промежутков и ограничений. Меняй flex-grow сразу у всех элементов. При каком наименьшем значении они заполнят всю строку?",
        "Four items with zero basis share 360 px with no gaps or size constraints. Find the smallest equal flex-grow value that uses all the space."));
    const grow = range("flex-grow", 0, 1, 0.125, 0.125);
    return () => {
      const total = 4 * grow(), size = 360 * Math.min(total, 1) / 4;
      label(215, 25, tr("Ширина контейнера 360 px", "Container width 360 px"), ink, 16);
      rect(35, 44, 360, 55, amber, 0);
      if (size) for (let i = 0; i < 4; i++) {
        const x = 35 + size * i;
        rect(x, 44, size, 55, i % 2 ? teal : blue, 0);
        label(x + size / 2, 77, size, "white", 15);
      }
      segment(35, 110, 395, 110, ink, 1.5);
      for (let i = 0; i <= 4; i++) segment(35 + 90 * i, 106, 35 + 90 * i, 115, ink, 1.5);
      label(215, 139, tr("Сумма коэффициентов ", "Sum of grow factors ") + fmt(total, 3), ink, 16);
      output(tr("Каждому ", "Each item ") + size + tr(" px · осталось ", " px · unused ") + (360 - 4 * size) + " px",
        total === 1 ? tr("Верно. Четыре раза по 0,25 дают единицу. Все 360 пикселей распределены.",
          "Correct. Four times 0.25 is one. All 360 pixels are allocated.") :
        total < 1 ? tr("Сумма меньше единицы. Каждый элемент получает свою долю от 360 px. Светлый участок остаётся пустым.",
          "The sum is below one. Each item takes its fraction of 360 px. The light area stays empty.") :
          tr("Место уже разделено поровну. Уменьшай коэффициент до границы, после которой появится остаток.",
            "All the space is shared equally. Lower the factor to the point just before unused space appears."));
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

  register("39.13", "Bilinear", ({ intro, range, label, rect, dot, segment, output }) => {
    intro(tr("Четыре отсчёта одного канала", "Four samples of one channel"),
      tr("Значения в углах заданы по шкале от 0 до 100. Найди значение на четверти ширины слева и на трёх четвертях высоты сверху. Сравни с центром.",
        "Corner values use a scale of 0 to 100. Find the value a quarter of the way from the left and three quarters of the way down. Compare it with the centre."));
    const x = range(tr("От левого края", "From left"), 0, 100, 50, 5, "%");
    const y = range(tr("От верхнего края", "From top"), 0, 100, 50, 5, "%");
    const shade = c => "hsl(0 0% " + c + "%)";
    return () => {
      const u = x() / 100, v = y() / 100;
      const top = 100 * u, bottom = 80 * (1 - u) + 20 * u;
      const value = top * (1 - v) + bottom * v;
      const px = 55 + 172 * u, py = 24 + 110 * v;
      rect(55, 24, 172, 110, pale, 0, line);
      segment(55, 24, 227, 24, blue, 3);
      segment(55, 134, 227, 134, blue, 3);
      segment(px, 24, px, 134, teal, 3);
      for (const [cy, left, right, c] of [[24, 0, 100, top], [134, 80, 20, bottom]]) {
        label(39, cy + 6, left, ink, 16, "end");
        label(241, cy + 6, right, ink, 16, "start");
        dot(px, cy, 7, shade(c), blue);
      }
      segment(px, py, 305, py, gold, 1.5, "4 4");
      dot(px, py, 8, shade(value), gold);
      label(362, 30, fmt(top), blue, 17);
      label(362, 140, fmt(bottom), blue, 17);
      rect(310, 48, 104, 62, shade(value), 7, gold);
      label(362, 86, fmt(value), value > 46 ? "#000" : "#fff", 20);
      output(tr("Верх ", "Top ") + fmt(top) + tr(" · низ ", " · bottom ") + fmt(bottom) +
        tr(" · результат ", " · result ") + fmt(value),
        (x() === 25 && y() === 75 ? tr("Верно. ", "Correct. ") : "") +
        fmt(top) + " × " + fmt(1 - v) + " + " + fmt(bottom) + " × " + fmt(v) + " = " + fmt(value) +
        tr(". Образец справа показывает уровень серого.", ". The swatch on the right shows the grey level."));
    };
  });

  register("40.23", "Cases", ({ intro, range, button, rect, label, segment, dot, output }) => {
    intro(tr("Набор проверок для формы", "Test a form"),
      tr("Форма принимает целые числа от 1 до 10, а при выходе за разные границы выдаёт разные сообщения. Подбери по одному тесту на каждую реакцию.",
        "A form accepts integers from 1 through 10. It shows different messages for values below and above this range. Add one test for each response."));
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
        (group(input()) === 1 ? tr("Принять", "Accept") : group(input()) === 0 ? tr("Слишком мало", "Too low") : tr("Слишком много", "Too high")),
        covered.size === 3 ? tr("Все классы покрыты. Теперь проверь отдельно границы 0, 1, 10 и 11.", "All classes covered. Test the boundaries 0, 1, 10 and 11 separately.") :
          tr("Два значения из одного класса дают одинаковое ожидаемое поведение.", "Two values from one class have the same expected behavior."));
    };
  });

  register("41.17", "Robot", ({ intro, range, label, segment, dot, output }) => {
    intro(tr("Два звена манипулятора", "Two-link robot arm"),
      tr("Длины звеньев 6 и 4 см. Задай оба угла равными нулю и предскажи координаты конца. Затем найди углы для точки (6, 4) см. Угол α отсчитывается от оси x, β — от первого звена.",
        "The links are 6 and 4 cm long. Set both angles to zero and predict the tip coordinates. Then find angles that reach (6, 4) cm. Measure α from the x-axis and β from the first link."));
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

  register("42.31", "Washer", ({ intro, range, label, rect, dot, segment, output }) => {
    intro(tr("Шайба в двух проекциях", "Two views of a washer"),
      tr("Наружный диаметр 36 мм. Установи толщину 8 мм и отверстие диаметром 18 мм. Что изменится на каждом виде, если теперь увеличить только толщину?",
        "The outside diameter is 36 mm. Set the thickness to 8 mm and the hole diameter to 18 mm. What changes in each view if you then increase only the thickness?"));
    const bore = range(tr("Диаметр отверстия", "Hole diameter"), 6, 24, 12, 2, mm());
    const height = range(tr("Толщина", "Thickness"), 4, 16, 10, 2, mm());
    return () => {
      const r = 1.5 * bore(), h = 1.5 * height();
      label(104, 19, tr("Вдоль оси", "Along the axis"));
      label(314, 19, tr("Поперёк оси", "Across the axis"));
      dot(104, 88, 54, pale, ink);
      dot(104, 88, r, "white", ink);
      const axis = (x1, y1, x2, y2) => segment(x1, y1, x2, y2, teal, 1, "14 4 2 4");
      axis(41, 88, 167, 88);
      axis(104, 25, 104, 151);
      rect(260, 88 - h, 108, 2 * h, pale, 0, ink);
      axis(314, 81 - h, 314, 95 + h);
      for (const x of [314 - r, 314 + r]) {
        segment(x, 88 - h, x, 88 + h, ink, 1, "5 3");
      }
      label(314, 44, "Ø" + bore() + mm(), blue);
      segment(378, 88 - h, 378, 88 + h, teal, 2);
      for (const y of [88 - h, 88 + h]) segment(373, y, 383, y, teal);
      label(314, 142, height() + mm(), teal);
      output("Ø" + bore() + mm() + tr("  ·  толщина ", "  ·  thickness ") + height() + mm(),
        (bore() === 18 && height() === 8 ? tr("Верно. ", "Correct. ") : "") +
        tr("Диаметр отверстия задаёт размер внутренней окружности на первом виде и расстояние между штриховыми линиями на втором. Толщина задаёт высоту прямоугольника.",
          "Changing the bore diameter changes the inner circle in the axial view and the spacing between the dashed lines in the side view. The height of the rectangle shows the thickness."));
    };
  });

  register("42.26", "Chain", ({ intro, range, segment, rect, label, output }) => {
    intro(tr("Схема размерной цепи", "Dimension chain diagram"),
      tr("Длина детали 100 мм. Подбери A и B так, чтобы остаток C был равен 18 мм. Звёздочкой отмечен справочный размер, полученный расчётом.",
        "Choose A and B on a 100 mm part so the remaining span C is 18 mm. An asterisk marks the calculated reference dimension."));
    const a = range("A", 15, 50, 28, 1, mm()), b = range("B", 15, 45, 37, 1, mm());
    return () => {
      const c = 100 - a() - b();
      const bounds = [25, 25 + 3.8 * a(), 405 - 3.8 * c, 405];
      [a(), b(), c].forEach((value, i) => {
        const s = bounds[i], t = bounds[i + 1], mid = (s + t) / 2;
        rect(s, 54, t - s, 51, [pale, mint, amber][i], 0, ink);
        label(mid, 85, "ABC"[i], ink, 15);
        segment(s, 36, t, 36, ink, 1.4);
        label(mid, 28, i === 2 ? value + "*" : value, i === 2 ? gold : ink, 14);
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

  register("45.12", "Grain", ({ intro, range, options, draw, label, segment, rect, dot, output }) => {
    intro(tr("Измерение зерна на микрофотографии", "Measuring a grain on a micrograph"),
      tr("Справа увеличен выделенный участок сплава ВТ22. Оцени длину синего отрезка по линейке 30 мкм и выставь её ползунком. Сравни три отрезка внутри одного зерна.",
        "The detail on the right enlarges the marked region of a VT22 alloy. Use the 30 μm scale to estimate the blue length, then set the slider. Compare three intercepts across one grain."));
    const microns = units("мкм", "μm");
    const guess = range(tr("Оценка длины", "Length estimate"), 5, 95, 30, 1, microns);
    const choice = options([tr("Верхний", "Upper"), tr("Средний", "Middle"), tr("Нижний", "Lower")]);
    // Image coordinates in the 960 × 718 copy. The original 30 μm scale bar spans about 111 px.
    const chords = [[200, 560, 851], [260, 567, 783], [300, 611, 688]];
    return () => {
      const [y, a, b] = chords[choice()], scale = 30 / 111, answer = (b - a) * scale;
      const shot = { href: "img/photo/grainVT.jpg", preserveAspectRatio: "none" };
      draw("image", { ...shot, x: 4, y: 4, width: 192, height: 143.6 });
      rect(104, 18, 80, 56, "none", 0, "#ffe076");
      const inset = draw("svg", { x: 214, y: 4, width: 210, height: 147, viewBox: "500 70 400 280", overflow: "hidden" });
      inset.append(svgEl("image", { ...shot, x: 0, y: 0, width: 960, height: 718 }));
      const X = p => 214 + (p - 500) * 0.525, Y = 4 + (y - 70) * 0.525;
      segment(X(a), Y, X(b), Y, "white", 5);
      segment(X(a), Y, X(b), Y, blue, 3);
      for (const x of [a,b]) dot(X(x), Y, 3.5, blue, "white");
      rect(220, 9, 144, 23, "white", 4);
      segment(228, 21, 228 + 111 * 0.525, 21, ink, 4);
      label(325, 25, "30" + microns, ink, 13);
      const near = Math.abs(guess() - answer) <= 2;
      output(near ? tr("Верно в пределах 2 мкм. ", "Within 2 μm. ") +
        (b - a) + " × 30 / 111 ≈ " + Math.round(answer) + microns :
        tr("Длина в пикселях исходного снимка ≈ ", "Length in source pixels ≈ ") + (b - a) +
        tr(". Масштабная линейка занимает 111 пикселей.", ". The scale bar spans 111 pixels."),
        tr("Длина зависит от положения линии. Одного отрезка мало для оценки среднего размера зёрен. Снимок и его фрагмент",
          "Intercept length varies with line position. A single intercept cannot give a reliable average grain size. Photo and detail") +
          " · Edward Pleshakov, CrystalGrain.jpg · Wikimedia Commons · CC BY 3.0");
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

  register("46.31", "Circuit", ({ intro, range, options, label, segment, path, dot, output }) => {
    intro(tr("Когда загорится лампа?", "When will the lamp light?"),
      tr("Найди разрыв на схеме. Замкни ключ. В этой модели через лампу пойдёт постоянный ток 2 А. За какое время через неё пройдёт заряд 6 Кл?",
        "Find the gap in the circuit. Close the switch. In this model, a steady current of 2 A will flow through the lamp. How long will it take for 6 C of charge to pass through?"));
    const t = range(tr("Время", "Time"), 1, 5, 1, 1, units("с", "s"));
    const closed = options([tr("Ключ разомкнут", "Open switch"), tr("Ключ замкнут", "Closed switch")]);
    return () => {
      const current = 2 * closed(), charge = current * t(), wire = closed() ? teal : ink;
      path("M83 69V39H186M246 39H342V60M342 104V132H83V89", wire, 3);
      segment(60, 69, 106, 69, ink, 3);
      segment(70, 89, 96, 89, ink, 6);
      label(43, 73, "+", gold, 20); label(43, 96, "−", ink, 20);
      label(128, 84, "6" + units("В", "V"));
      dot(186, 39, 4, wire); dot(246, 39, 4, wire);
      segment(186, 39, closed() ? 246 : 239, closed() ? 39 : 13, wire, 3);
      label(214, 64, closed() ? "0" + units("В", "V") : "6" + units("В", "V"), wire);
      dot(342, 82, 22, closed() ? "#ffe97d" : "white", ink);
      path("M327 67L357 97M327 97L357 67", ink, 2.5);
      if (closed()) path("M274 32L285 39L274 46M176 125L165 132L176 139", teal, 3);
      label(214, 105, "I = " + current + units("А", "A"), wire, 18);
      output("Q = " + current + units("А", "A") + " × " + t() + units("с", "s") + " = " + charge + units("Кл", "C"),
        closed() ? (charge === 6 ? tr("Верно. ", "Correct. ") : "") +
          tr("Стрелки показывают условное направление тока во внешней цепи от плюса к минусу. Между контактами идеального замкнутого ключа напряжение равно нулю.",
            "Arrows show conventional current in the external circuit from positive to negative. The voltage across an ideal closed switch is zero.") :
          tr("Ветвь разомкнута, лампа не горит. Между контактами ключа есть напряжение источника, хотя тока нет.",
            "The path is open and the lamp is off. The source voltage appears across the switch even though no current flows."));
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
        d === 0.4 ? tr("Верно. 5 В × 0,4 = 2 В. Измени частоту при прежнем заполнении. Среднее за период не изменится.",
          "Correct. 5 V × 0.4 = 2 V. Change the frequency while keeping the duty cycle fixed. The mean over a period stays the same.") :
          tr("Пунктир показывает среднее. Умножь 5 В на долю периода, в течение которой сигнал равен 5 В. " +
            (d < 0.4 ? "Увеличь заполнение." : "Уменьши заполнение."),
            "The dashed line shows the mean. Multiply 5 V by the fraction of a period spent at 5 V. " +
            (d < 0.4 ? "Increase the duty cycle." : "Decrease the duty cycle.")));
    };
  });

  register("48.31", "Nodes", ({ intro, button, rect, segment, path, label, dot, output }) => {
    intro(tr("Сравни две схемы", "Compare two schematics"),
      tr("Слева оба резистора соединяют узлы A и B. Сравни их выводы с правой схемой. Совпадают ли соединения?",
        "On the left both resistors connect nodes A and B. Trace their terminals in the right diagram. Are the connections the same?"));
    let parallel = true, answer = null;
    button(tr("Да", "Yes"), () => { answer = true; });
    button(tr("Нет", "No"), () => { answer = false; });
    button(tr("Сменить правую схему", "Change right diagram"), () => { parallel = !parallel; answer = null; });
    return () => {
      const pin = (x, y, name, color, dy) => {
        dot(x, y, 4, color);
        label(x, y + dy, name, color, 16);
      };
      const resistor = (x, y, name) => {
        rect(x - 25, y - 11, 50, 22, "white", 1, ink, 2);
        label(x, y + 5, name, ink, 15);
      };
      segment(215, 8, 215, 150, line, 1.5, "4 5");
      path("M58 57V34H156V57", blue, 3);
      path("M58 99V122H156V99", teal, 3);
      pin(107, 34, "A", blue, -12);
      pin(107, 122, "B", teal, 22);
      [58, 156].forEach((x, i) => {
        rect(x - 11, 57, 22, 42, "white", 1, ink, 2);
        label(x + (i ? 29 : -29), 83, i ? "R₂" : "R₁", ink, 15);
      });
      if (parallel) {
        path("M298 42H249V114H298", blue, 3);
        path("M348 42H397V114H348", teal, 3);
        dot(249, 78, 4, blue); label(232, 83, "A", blue, 16);
        dot(397, 78, 4, teal); label(414, 83, "B", teal, 16);
        resistor(323, 42, "R₂");
        resistor(323, 114, "R₁");
      } else {
        segment(237, 78, 257, 78, blue, 3);
        segment(307, 78, 339, 78, violet, 3);
        segment(389, 78, 409, 78, teal, 3);
        pin(237, 78, "A", blue, -12);
        pin(323, 78, "C", violet, -12);
        pin(409, 78, "B", teal, -12);
        resistor(282, 78, "R₁");
        resistor(364, 78, "R₂");
      }
      const net = tr("Справа", "Right diagram") + "   " +
        (parallel ? "R₁ (A, B)   ·   R₂ (A, B)" : "R₁ (A, C)   ·   R₂ (C, B)");
      const verdict = answer === null ? "" : answer === parallel ? tr("Верно. ", "Correct. ") : tr("Проверь ещё раз. ", "Check again. ");
      output(verdict + net, answer === null ?
        tr("Цветная линия без разрыва обозначает один узел. Прямоугольник разделяет узлы.",
          "An unbroken colored wire represents a single node. A resistor, shown as a rectangle, separates nodes.") :
        parallel ? tr("В обоих рисунках каждый резистор соединяет A и B. Это параллельное соединение. Поворот и перестановка ветвей его не меняют.",
          "Each resistor connects A and B in both drawings. The branches are parallel even after rotation and rearrangement.") :
        tr("Справа резисторы соединены последовательно. Между ними появился узел C без ответвлений. Слева такого узла нет.",
          "On the right the resistors are in series. They share a new node C with no other branch. The left circuit has no such node."));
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
        c ? tr("Верно. При A = B = 1 единица переносится в следующий разряд, а в младшем остаётся ноль.",
          "Correct. With A = B = 1 the carry goes to the next position and the low bit is zero.") :
          tr("XOR даёт бит суммы S. Осмотри входы элемента AND. Когда оба будут равны единице, появится перенос C.",
            "XOR gives the sum bit S. Check the AND inputs. Carry C appears when both inputs are one."));
    };
  });

  register("49.27", "Spring", ({ intro, range, button, label, segment, path, rect, output }) => {
    intro(tr("Пружина под нагрузкой", "Spring under load"),
      tr("Жёсткость k задана в Н/мм. Подбери и запиши две разные пары F и k, при которых пружина сожмётся на 6 мм.",
        "Stiffness k is in N/mm. Find and record two different pairs of F and k that give 6 mm of compression."));
    const force = range("F", 0, 60, 36, 1, units("Н", "N")), k = range("k", 3, 12, 4, 1, units("Н/мм", "N/mm"));
    const pairs = [];
    const record = button(tr("Записать пару", "Record pair"), () => { pairs.push([force(), k()]); });
    const clear = button(tr("Очистить записи", "Clear records"), () => { pairs.length = 0; });
    return () => {
      const dx = force() / k(), end = 353 - dx * 7;
      const duplicate = pairs.some(([f, stiffness]) => f === force() && stiffness === k());
      record.disabled = dx !== 6 || duplicate || pairs.length === 2;
      clear.disabled = !pairs.length;
      rect(49, 26, 13, 105, ink, 2);
      list(7, i => segment(49, 30 + 15 * i, 37, 39 + i * 15, ink, 1.5));
      let d = "M62 78H77";
      list(18, i => { d += "L" + (77 + (end - 92) * (i + 0.5) / 18) + " " + (i % 2 ? 103 : 53); });
      path(d + "L" + (end - 15) + " 78H" + end, blue, 3.2);
      rect(end, 38, 11, 80, teal, 2);
      segment(353, 26, 353, 142, gold, 1.5, "4 5");
      if (force() > 0) {
        const x = end + 16;
        segment(x, 78, x + 17 + force() * 1.15, 78, gold, 3);
        path("M" + (x + 9) + " 71l-9 7 9 7", gold, 3);
      }
      segment(end, 134, 353, 134, teal, 2.5);
      label(203, 29, "F = " + force() + units("Н", "N"), gold, 17);
      label(143, 140, "Δx = " + fmt(dx) + mm(), teal, 16);
      const hint = pairs.length === 2 ? tr("Верно. Обе пары дают сжатие 6 мм. ", "Correct. Both pairs give 6 mm compression. ") :
        duplicate ? tr("Эта пара уже записана. Измени жёсткость и подбери другую силу. ", "Already recorded. Change the stiffness and find another force. ") :
        dx === 6 ? tr("Получено 6 мм. Запиши пару. ", "6 mm reached. Record this pair. ") :
        k() > 10 ? tr("Для такой жёсткости даже 60 Н мало. Уменьши k. ", "Even 60 N is too little for this stiffness. Reduce k. ") :
        tr("При выбранной жёсткости нужна сила F = k × 6 мм. ", "At this stiffness the required force is F = k × 6 mm. ");
      const results = pairs.map(([f, stiffness]) => "(" + f + units("Н", "N") + ", " + stiffness + units("Н/мм", "N/mm") + ")");
      output("Δx = F / k = " + force() + " / " + k() + evaluated(dx) + mm(),
        hint + (results.length ? tr("Записано ", "Recorded ") + results.join("   ·   ") + ". " : "") +
        tr("Пунктир отмечает свободное положение. Модель линейная, без преднагрузки и смыкания витков.",
          "Dashes mark the unloaded position. This linear model ignores preload and coil contact."));
    };
  });

  register("50.14", "Float", ({ intro, range, rect, label, segment, output }) => {
    intro(tr("Как глубоко погружён брусок?", "How much of the block is submerged?"),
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

  register("50.28", "Pump", ({ intro, range, options, label, segment, path, dot, output }) => {
    intro(tr("Где пересекутся кривые?", "Where do the curves meet?"),
      tr("Подбери расход Q, при котором насос даёт ровно нужный сети напор. Затем увеличь высоту подъёма и найди новую рабочую точку.",
        "Find the flow Q where pump head matches system demand. Then increase the lift and find the new operating point."));
    const flow = range(tr("Расход Q", "Flow Q"), 0, 6, 2, 0.5, units("л/с", "L/s"));
    const m = units("м", "m");
    const heads = [1.25, 6, 10.25];
    const level = options(heads.map(h => tr("Подъём ", "Lift ") + fmt(h) + m), 1);
    const X = q => 50 + 41 * q, Y = h => 129 - 5 * h;
    return () => {
      const q = flow(), base = heads[level()];
      const pump = x => 20 - 2 * x, system = x => base + 0.5 * x + 0.25 * x * x;
      const hp = pump(q), hs = system(q), difference = hp - hs;
      [0, 5, 10, 15, 20].forEach(h => {
        segment(X(0), Y(h), X(6), Y(h), h ? pale : ink, 1.4);
        label(39, Y(h) + 4, h, ink, 12, "end");
      });
      segment(X(0), Y(0), X(0), Y(23), ink, 1.4);
      label(27, 15, "H," + m, ink, 13);
      for (let i = 0; i <= 6; i++) label(X(i), 146, i, ink, 13);
      label(359, 146, "Q," + units("л/с", "L/s"), ink, 13);
      segment(X(0), Y(pump(0)), X(6), Y(pump(6)), blue, 3);
      // The exact quadratic passes through both end points. Its initial slope is 0.5.
      path("M50 " + Y(base) + "Q173 " + Y(base + 1.5) + " 296 " + Y(system(6)), teal, 3, "none", "7 4");
      segment(X(q), 11, X(q), Y(0), gold, 1.5, "4 3");
      dot(X(q), Y(hp), 5, blue);
      dot(X(q), Y(hs), difference ? 4 : 7, difference ? "white" : "none", teal, 2.5);
      segment(310, 28, 334, 28, blue, 3);
      segment(310, 83, 334, 83, teal, 3, "6 4");
      label(342, 33, tr("Насос", "Pump"), blue, 15, "start");
      label(342, 88, tr("Сеть", "System"), teal, 15, "start");
      label(360, 57, fmt(hp, 4) + m, blue, 17);
      label(360, 112, fmt(hs, 4) + m, teal, 17);
      const hint = !difference ? tr("Рабочая точка найдена. ", "Operating point found. ") :
        difference > 0 ? tr("Напор насоса больше требуемого. Увеличь расход. ", "Pump head exceeds demand. Increase flow. ") :
          tr("Напора насоса не хватает. Уменьши расход. ", "Pump head is too low. Decrease flow. ");
      output(tr("Разность напоров", "Head difference") + "   " + fmt(hp, 4) + " − " + fmt(hs, 4) + " = " + fmt(difference, 4) + m,
        hint + tr("Здесь Q в л/с, напор в метрах. Насос даёт 20 − 2Q. Сеть требует ", "Here Q is in L/s and head in meters. The pump supplies 20 − 2Q. The system needs ") +
        fmt(base) + " + Q/2 + Q²/4.");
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
        tr("При размахе 4 м хорда равна 2 м, удлинение равно 2. " + (b === 8 ? "Верно, теперь хорда вдвое меньше, а удлинение в четыре раза больше." : "Установи размах 8 м для сравнения."),
          "At a 4 m span the chord is 2 m and the aspect ratio is 2. " + (b === 8 ? "Correct. The chord has halved and the aspect ratio has quadrupled." : "Set the span to 8 m to compare.")));
    };
  });

  register("51.18", "Wake", ({ intro, options, path, segment, label, dot, output }) => {
    intro(tr("За уступом", "Behind a step"),
      tr("Внешний поток идёт вправо. Выбирай датчики от стенки к середине канала. Где воздух движется против основного потока?",
        "The outer flow goes to the right. Try the sensors from the wall toward the center of the channel. Where does air move against the main flow?"));
    const names = ["A", "B", "C", "D", "E"];
    const sensor = options(names, 3);
    const ys = [122, 113, 92, 54, 18], speeds = [-0.8, -0.4, 0.6, 3, 5];
    return () => {
      const i = sensor(), y = ys[i], u = speeds[i];
      path("M8 70H117V134H422V151H8Z", ink, 1.5, line);
      path("M117 70C214 70 261 88 311 111S355 134 396 134H117Z", "none", 0, amber);
      // A schematic streamline pattern, not a velocity-field solver.
      path("M117 70C214 70 261 88 311 111S355 134 396 134", gold, 1.8, "none", "5 4");
      path("M10 19C169 13 266 16 418 34M10 49C237 48 294 54 418 88", blue, 2);
      path("M66 12L74 17L66 22M66 44L74 49L66 54", blue, 2);
      path("M213 86C260 86 305 125 231 125C126 125 128 86 213 86Z", gold, 2);
      path("M157 90L166 93L162 102M258 117L253 124L262 128", gold, 2);
      label(62, 103, tr("Уступ", "Step"), ink, 15);
      label(62, 122, tr("Схема", "Sketch"), ink, 12);
      segment(209, 9, 209, 134, ink, 1, "2 4");
      ys.forEach((v, j) => dot(209, v, j === i ? 5 : 3, j === i ? ink : "white", ink));
      const x = u < 0 ? 168 : 250, dir = Math.sign(u), color = u < 0 ? gold : teal;
      segment(209 + dir * 6, y, x, y, color, 3.5);
      path("M" + (x - dir * 7) + " " + (y - 5) + "L" + x + " " + y + "L" + (x - dir * 7) + " " + (y + 5), color, 3);
      dot(x + dir * 16, y, 10, ink);
      label(x + dir * 16, y + 4.5, names[i], "white", 13);
      output(names[i] + "   ·   u = " + (u > 0 ? "+" : "−") + fmt(Math.abs(u)) + units("м/с", "m/s") +
        (u < 0 ? tr("   ← влево", "   ← left") : tr("   → вправо", "   → right")),
        (u < 0 ? tr("Здесь есть обратное течение. ", "There is reverse flow here. ") :
          tr("Здесь горизонтальная скорость положительна. ", "Horizontal velocity is positive here. ")) +
        tr("Стрелка показывает знак скорости, длина условна. Пунктир отделяет область рециркуляции. Данные учебные.",
          "The arrow gives the direction only. The dashed curve bounds the recirculation region. These are illustrative readings."));
    };
  });

  register("51.24", "Polar", ({ intro, range, label, segment, path, dot, output }) => {
    intro(tr("Наклон луча и качество", "Slope and lift-to-drag ratio"),
      tr("Подбери CL, при котором луч из начала координат имеет самый большой наклон. Чем круче луч, тем больше подъёмной силы приходится на единицу сопротивления.",
        "Adjust CL to make the line from the origin as steep as possible. A steeper line means more lift per unit of drag."));
    const slider = range("CL", 0, 1.2, 0.3, 0.05);
    const X = d => 45 + 1800 * d, Y = l => 130 - 95 * l;
    return () => {
      const cl = slider(), cd = 0.02 + 0.08 * cl * cl;
      [0, 0.5, 1].forEach(l => {
        segment(X(0), Y(l), X(0.14), Y(l), l ? line : ink, 1.3);
        label(34, Y(l) + 4, fmt(l), ink, 12, "end");
      });
      [0.02, 0.06, 0.1, 0.14].forEach(d => {
        segment(X(d), Y(0), X(d), Y(1.2), pale, 1.3);
        label(X(d), 148, fmt(d), ink, 12);
      });
      label(24, 17, "CL", ink, 14);
      label(326, 135, "CD", ink, 14);
      segment(X(0), Y(0), X(0), Y(1.26), ink, 1.4);
      path("M81 130Q81 73 " + X(0.02 + 0.08 * 1.2 ** 2) + " " + Y(1.2), blue, 3);
      const k = cl / cd, end = Math.min(0.14, 1.24 / Math.max(k, 1));
      segment(X(0), Y(0), X(end), Y(end * k), gold, 2.5);
      segment(X(cd), Y(cl), X(cd), Y(0), teal, 1.4, "3 4");
      dot(X(cd), Y(cl), 5, "white", teal);
      label(360, 32, tr("Поляра", "Polar"), blue);
      label(360, 71, "CL / CD", gold);
      label(360, 95, fmt(k, 3), gold, 19);
      output("CD = " + fmt(0.02) + " + " + fmt(0.08) + " × " + fmt(cl) + "² = " + fmt(cd, 4) + "   ·   L/D" + evaluated(k, 3),
        cl === 0.5 ? tr("Максимум найден. Луч касается поляры. Здесь постоянный и квадратичный члены равны.",
          "Maximum found. The line touches the polar. The constant and quadratic terms are equal here.") :
          cl < 0.5 ? tr("Увеличь CL на один шаг и сравни отношения.", "Increase CL by one step and compare the ratios.") :
            tr("Уменьши CL на один шаг и сравни отношения.", "Decrease CL by one step and compare the ratios."));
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
      label(285, 147, "100", ink, 13);
      segment(x(50), 128, x(50), 132, ink, 1.5);
      label(x(50), 147, "50", ink, 13);
      const q = p(), d = delta(q);
      segment(x(q), y(q + d), x(q), 128, gold, 2, "3 4");
      [1, -1].forEach((sign, i) => {
        const c = i ? teal : violet;
        path("M42 128Q" + x(50) + " " + y(50 + sign * 10) + " 285 24", c, 2.5, "none", i ? "6 3" : "none");
        dot(x(q), y(q + sign * d), 4, c, "white");
        label(359, 54 + 43 * i, (i ? "↓ " : "↑ ") + fmt(q + sign * d) + unit, c, 15);
      });
      output("Δ = " + fmt(q + d) + " − " + fmt(q - d) + " = " + fmt(2 * d) + unit,
        (q === 50 ? tr("Максимум найден. ", "Maximum found. ") :
          q < 50 ? tr("Увеличь давление и сравни разности. ", "Increase pressure and compare the differences. ") :
            tr("Уменьши давление и сравни разности. ", "Decrease pressure and compare the differences. ")) +
        tr("По горизонтали отложено давление p, по вертикали показание, оба в кПа. Здесь показания на подъёме и спуске задаёт модель p ± 0,002p(100 − p).",
          "The horizontal axis gives reference pressure p and the vertical axis the reading, both in kPa. The rising and falling branches follow the model p ± 0.002p(100 − p)."));
    };
  });

  register("53.31", "Tank", ({ intro, range, options, path, segment, label, rect, dot, output }) => {
    intro(tr("Удержи уровень воды", "Keep the water level steady"),
      tr("Цель — отметка 10. Из бака каждую минуту уходит 2 л. Сравни два режима, меняя начальный уровень и время. Когда бак вернётся к цели?",
        "The target is mark 10. Two liters drain out each minute. Vary the starting level and time, then compare both modes. When does the tank return to its target?"));
    const start = range(tr("Начальный уровень", "Initial level"), 5, 15, 8);
    const time = range(tr("Прошло", "Elapsed time"), 0, 6, 1, 1, units("мин", "min"));
    const mode = options([tr("Постоянный приток", "Fixed inflow"), tr("По датчику", "Use the sensor")], 1);
    return () => {
      const auto = mode(), t = time();
      const inflow = h => 2 + (auto ? Math.sign(10 - h) : 0);
      const levels = [start()];
      for (let j = 0; j < 6; j++) levels.push(levels[j] + inflow(levels[j]) - 2);
      const h = levels[t], q = inflow(h);
      const y = v => 136 - v * 7.6, x = i => 181 + 37 * i;
      rect(27, y(h), 94, 136 - y(h), "#9dddf6", 0);
      path("M26 11V136H122V11", ink, 3);
      segment(24, y(10), 130, y(10), gold, 2, "6 4");
      label(14, y(10) + 4, "10", gold, 12);
      label(73, (y(h) + 136) / 2 + 6, h, ink, 18);
      label(74, 152, tr("Уровень", "Level"), ink, 13);
      [5, 10, 15].forEach(v => {
        segment(x(0), y(v), x(6), y(v), v === 10 ? gold : line, 1.5, v === 10 ? "6 4" : "none");
        label(169, y(v) + 4, v, v === 10 ? gold : ink, 12, "end");
      });
      path("M181 12V136H407", ink, 1.4);
      label(373, 130, tr("Минуты", "Minutes"), ink, 13);
      segment(x(t), 12, x(t), 136, teal, 1.5, "2 4");
      path(levels.map((v, j) => (j ? "L" : "M") + x(j) + " " + y(v)).join(""), blue, 2.4);
      levels.forEach((v, j) => {
        dot(x(j), y(v), j === t ? 6 : 3.5, j === t ? teal : blue, "white");
        label(x(j), 152, j, ink, 12);
      });
      output(tr("За следующую минуту", "Over the next minute") + "   " + h + " + " + q + " − 2 = " + (h + q - 2),
        (h === 10 ? tr("Цель достигнута. ", "At the target. ") :
          auto ? tr("Уровень приближается к цели. ", "The level is moving toward the target. ") :
            tr("Уровень не меняется. Включи датчик. ", "The level stays fixed. Try the sensor. ")) +
        tr("Одно деление — 1 л. Без датчика поступает 2 л в минуту. С датчиком каждую минуту выбираем приток. Ниже цели подаём 3 л, на цели 2 л, выше цели 1 л.",
          "Each division holds 1 L. Fixed inflow is 2 L per minute. With the sensor we choose the inflow each minute, adding 3 L below target, 2 L at target or 1 L above it."));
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
        tr("Модуль стремится к нулю.", "Magnitude decays to zero.") : Math.abs(a) === 1 ?
          tr("Модуль остаётся равным единице.", "Magnitude stays at one.") :
          tr("Модуль растёт. Масштаб вертикальной оси увеличен.", "Magnitude grows. The vertical scale expands.")) +
        (a < 0 ? tr(" Знак меняется на каждом шаге.", " The sign alternates with every step.") :
          a === 0 ? tr(" Уже на первом шаге отклонение равно нулю.", " Deviation reaches zero on the first step.") :
            tr(" Все значения положительны.", " All values are positive.")));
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
