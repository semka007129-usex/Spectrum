/* ==========================================================================
   Задания и результат.
   Типы заданий (поле type):
     single — один ответ          {q, options:[..], answer: индекс}
     multi  — несколько ответов   {q, options:[..], answer:[индексы]}
     input  — ввод ответа         {q, answer:"..." | ["вариант1","вариант2"], pre?, post?, placeholder?}
     tf     — верно/неверно       {q, items:[["утверждение", true|false], ..]}
     match  — соотнесение         {q, pairs:[["термин","определение"], ..]}
     order  — порядок             {q, items:[.. в правильном порядке ..]}
     fill   — перетащи в пропуски {q, text:"к[о]рова", extra:["а"]}   ([..] — пропуск с ответом)
     sort   — по группам          {q, groups:["А","Б"], items:[["слово", индекс группы], ..]}
     pick   — выбери слова        {q, text:"Мама *мыла* раму"}       (*слово* — правильное)
   Поле hint (необязательно) показывается под вопросом.
   ========================================================================== */
"use strict";

SP.T = {};

/* ---------- Перетаскивание (мышь/перо/палец) ---------- */
SP.dnd = function (chip, opts) {
  chip.addEventListener("pointerdown", e => {
    if (e.button !== 0 || !e.isPrimary) return;
    e.preventDefault();
    const r = chip.getBoundingClientRect();
    const dx = e.clientX - r.left, dy = e.clientY - r.top;
    let ghost = null, over = null, moved = false;
    const sx = e.clientX, sy = e.clientY;
    const move = ev => {
      if (ev.pointerId !== e.pointerId) return;
      if (!moved && Math.hypot(ev.clientX - sx, ev.clientY - sy) < 5) return;
      if (!moved) {
        moved = true;
        ghost = chip.cloneNode(true); ghost.classList.add("ghost");
        ghost.style.width = r.width + "px";
        document.body.append(ghost); chip.classList.add("dragging");
      }
      ghost.style.left = ev.clientX - dx + "px"; ghost.style.top = ev.clientY - dy + "px";
      const t = document.elementFromPoint(ev.clientX, ev.clientY);
      const candidate = t && t.closest(opts.targets);
      const target = candidate && opts.scope.contains(candidate) ? candidate : null;
      if (target !== over) { over && over.classList.remove("hover"); over = target; over && over.classList.add("hover"); }
    };
    const up = ev => {
      if (ev.pointerId !== e.pointerId) return;
      document.removeEventListener("pointermove", move); document.removeEventListener("pointerup", up);
      document.removeEventListener("pointercancel", up);
      chip.classList.remove("dragging");
      if (ghost) ghost.remove();
      over && over.classList.remove("hover");
      if (ev.type === "pointercancel" || !chip.isConnected) return;
      if (!moved) { opts.onClick && opts.onClick(); return; }
      opts.onDrop(over);
    };
    document.addEventListener("pointermove", move); document.addEventListener("pointerup", up);
    document.addEventListener("pointercancel", up);
  });
};

// Translating declensions or spelling variants can make different answers identical.
// Keep the original answer identifiers while rendering subject-specific symbols.
function exerciseSymbols(value) {
  if (!SP.courseText.english || typeof value !== "string") return value;
  const subject = SP.app.current()?.params.key?.split(".")[0];
  if (subject === "biology" && !/[А-Яа-яЁё]{2}/.test(value)) {
    const bases = { А: "A", Г: "G", Ц: "C", Т: "T", У: "U" };
    return value.replace(/(?<![а-яёА-ЯЁ])[АГЦТУ](?![а-яёА-ЯЁ])/g, base => bases[base]);
  }
  if (subject === "physics") return ({ Н: "N", с: "s", м: "m", А: "A", В: "V" })[value] || value;
  if (subject === "informatics") return ({ Ж: "B", К: "I", Ч: "U" })[value] || value;
  return value;
}

// Short pieces of a source exercise keep its terminology and spelling in a review.
SP.practicePhrase = function (value, source, role) {
  if (!SP.courseText.english) return value;
  if (SP.practiceText.active()) return source ? SP.practiceText.answer(value,source,role) : SP.practiceText.display(value);
  if (/^math(?:14|511)\./.test(SP.app.current()?.params.key || "")) return SP.mathLabel(value);
  const symbol = exerciseSymbols(value);
  return symbol === value ? SP.courseText.statement(value) : symbol;
};
function answerLabels(values, task, role) {
  if (task.reviewLabels) return task.reviewLabels(values, role).map(value => ({html:SP.md(value, false), translate:"no"}));
  if (task.localised) return values.map(text => ({text, translate:"no"}));
  if (SP.courseText.english && /^math(?:14|511)\./.test(SP.app.current()?.params.key || "")) {
    const labels = values.map(value => SP.mathLabel(value));
    if (new Set(labels).size === new Set(values).size) {
      return labels.map(value => ({ html: SP.md(value, false), translate: "no" }));
    }
  }
  if (SP.practiceText.active()) {
    const labels = values.map(value => SP.practiceText.answer(value, task, role));
    // Keep distinct alternatives apart if the translated labels coincide.
    const distinct = new Set(labels).size === new Set(values).size;
    return values.map((value, i) => ({ html: SP.md(distinct ? labels[i] : value, false), translate: "no" }));
  }
  const native = /^(russian|english)/.test(SP.app.current()?.params.key || "");
  const translated = values.map(value => {
    const symbol = exerciseSymbols(value);
    return symbol === value ? SP.courseText.statement(value) : symbol;
  });
  const preserve = native || new Set(translated).size < new Set(values).size;
  return values.map((value, i) => ({
    html: SP.md(preserve ? value : translated[i], !preserve),
    translate: preserve ? "no" : "yes"
  }));
}
const opt = (label, multi) => el("button", { class: "opt" + (multi ? " multi" : "") }, el("span", { class: "box" }), el("span", label));

SP.T.single = function (t) {
  const order = t.noShuffle ? t.options.map((_, i) => i) : shuffle(t.options.map((_, i) => i));
  let sel = null;
  const box = el("div", { class: "opts" });
  const labels = answerLabels(t.options, t);
  order.forEach(i => {
    const b = opt(labels[i]);
    b.onclick = () => { sel = i; $$(".opt", box).forEach(x => x.classList.remove("sel")); b.classList.add("sel"); t._touch(); };
    box.append(b);
  });
  return { node: box, check: () => ({ state: sel == null ? "skip" : sel === t.answer ? "ok" : "bad", correct: t.options[t.answer] }) };
};

SP.T.multi = function (t) {
  const order = shuffle(t.options.map((_, i) => i));
  const sel = new Set();
  const box = el("div", { class: "opts" });
  const labels = answerLabels(t.options, t);
  order.forEach(i => {
    const b = opt(labels[i], true);
    b.onclick = () => { sel.has(i) ? sel.delete(i) : sel.add(i); b.classList.toggle("sel"); t._touch(); };
    box.append(b);
  });
  const ans = new Set(t.answer);
  return {
    node: el("div", null, el("div", { class: "whint", style: { marginTop: "-6px", marginBottom: "10px" }, text: "Можно выбрать несколько вариантов" }), box),
    check: () => ({ state: !sel.size ? "skip" : sel.size === ans.size && [...sel].every(i => ans.has(i)) ? "ok" : "bad", correct: t.answer.map(i => t.options[i]).join("; ") }),
  };
};

SP.T.input = function (t) {
  const answers = [].concat(t.answer);
  const alt = SP.courseText.english ? t.answerEn ?? window.SPECTRUM_INPUT_EN[t.q] : null;
  const english = alt == null ? null : [].concat(alt);
  if (english) answers.push(...english);
  if (SP.practiceText.active()) answers.push(...answers.flatMap(SP.practiceText.aliases));
  const canonical = value => t.chemicalFormula
    ? String(value).trim().replace(/[₀-₉]/g, c => String(c.codePointAt(0)-0x2080))
    : SP.practiceText.active()
    ? norm(value).replace(/[’‘]/g, "'").replace(/^[«“"]|[»”"]$/g, "")
    : norm(value).replace(/([a-z])[’‘](?=[a-z])/g, "$1'");
  const inp = el("input", { class: "inp", placeholder: t.placeholder || "Твой ответ", spellcheck: "false", oninput: () => t._touch() });
  if (t.wide) inp.style.width = "100%";
  const node = el("div", { class: "inp-row" }, t.pre ? el("span", { class: "inp-pre", html: SP.md(t.pre) }) : null, inp, t.post ? el("span", { class: "inp-pre", html: SP.md(SP.courseText.unit(t.post)) }) : null);
  return {
    node,
    check: () => {
      const v = canonical(inp.value);
      if (!v) return { state: "skip", correct: english?.[0] ?? answers[0] };
      const ok = answers.some(a => {
        if (t.chemicalFormula) return v === canonical(a);
        const n = canonical(a);
        if (n === v || (!english && norm(SP.i18n.translatedAnswer(a)) === v)) return true;
        const decimal = /^[+-]?(?:\d+(?:\.\d+)?|\.\d+)$/;
        const x = v.replace(/\s/g, ""), y = n.replace(/\s/g, "");
        return decimal.test(x) && decimal.test(y) && Number.isFinite(+x) && +x === +y;
      });
      return { state: ok ? "ok" : "bad", correct: english?.[0] ?? answers[0], given: inp.value };
    },
  };
};

SP.T.tf = function (t) {
  const sel = t.items.map(() => null);
  const labels = answerLabels(t.items.map(([s]) => s), t);
  const node = el("div", null, t.items.map((_, i) => {
    const bt = el("button", { text: "Верно" }), bf = el("button", { text: "Неверно" });
    const set = v => { sel[i] = v; bt.classList.toggle("sel", v === true); bf.classList.toggle("sel", v === false); t._touch(); };
    bt.onclick = () => set(true); bf.onclick = () => set(false);
    return el("div", { class: "tf-row" }, el("div", { class: "st", ...labels[i] }), el("div", { class: "tf-btns" }, bt, bf));
  }));
  return {
    node, check: () => ({
      state: sel.every(v => v === null) ? "skip" : sel.every((v, i) => v === t.items[i][1]) ? "ok" : "bad",
      correct: t.items.map(([s, v]) => stripHtml(SP.md(s)) + " — " + (v ? "верно" : "неверно")).join("; "),
    }),
  };
};

SP.T.match = function (t) {
  const colors = ["#4c5fd5", "#f08c00", "#2f9e44", "#d6336c", "#1098ad", "#7048e8", "#e8590c", "#5c940d"];
  const n = t.pairs.length;
  const permute = t.localised && t.pairs.length === 2 ? shuffle : shuffleNot;
  const rightOrder = permute(t.pairs.map((_, i) => i));
  const link = Array(n).fill(null); // link[left] = right
  let picked = null; // {side, idx}
  const L = [], R = [];
  const paint = () => {
    L.forEach((b, i) => { const k = link[i]; const tag = b.querySelector(".tag"); tag.style.background = k == null ? "" : colors[i % colors.length]; tag.textContent = k == null ? "" : i + 1; b.classList.toggle("pick", picked && picked.side === "L" && picked.idx === i); });
    R.forEach((b, j) => { const i = link.indexOf(j); const tag = b.querySelector(".tag"); tag.style.background = i < 0 ? "" : colors[i % colors.length]; tag.textContent = i < 0 ? "" : i + 1; b.classList.toggle("pick", picked && picked.side === "R" && picked.idx === j); });
  };
  const click = (side, idx) => {
    if (side === "L" && link[idx] != null && !picked) { link[idx] = null; paint(); return; }
    if (side === "R" && link.indexOf(idx) >= 0 && !picked) { link[link.indexOf(idx)] = null; paint(); return; }
    if (!picked || picked.side === side) { picked = { side, idx }; paint(); return; }
    const li = side === "L" ? idx : picked.idx, rj = side === "R" ? idx : picked.idx;
    const prev = link.indexOf(rj); if (prev >= 0) link[prev] = null;
    link[li] = rj; picked = null; t._touch(); paint();
  };
  const left = answerLabels(t.pairs.map(p => p[0]), t), right = answerLabels(t.pairs.map(p => p[1]), t);
  t.pairs.forEach((_, i) => L.push(el("div", { class: "mitem", onclick: () => click("L", i) }, el("span", { class: "tag" }), el("span", left[i]))));
  rightOrder.forEach(j => R[j] = el("div", { class: "mitem", onclick: () => click("R", j) }, el("span", { class: "tag" }), el("span", right[j])));
  const node = el("div", null,
    el("div", { class: "whint", style: { marginTop: "-6px", marginBottom: "10px" }, text: "Нажми на элемент слева, затем на подходящий справа. Повторный клик отменяет пару." }),
    el("div", { class: "match" }, el("div", { class: "col" }, L), el("div", { class: "col" }, rightOrder.map(j => R[j]))));
  return {
    node, check: () => ({
      state: link.every(v => v == null) ? "skip" : link.every((v, i) => v != null && t.pairs[v][1] === t.pairs[i][1]) ? "ok" : "bad",
      correct: t.pairs.map(([a, b]) => t.localised ? a+" → "+b : stripHtml(SP.md(a)) + " → " + stripHtml(SP.md(b))).join("; "),
    }),
  };
};

SP.T.order = function (t) {
  const labels = answerLabels(t.items, t);
  const list = el("div", { class: "order-list" });
  const items = shuffleNot(t.items.map((_, i) => i));
  let touched = false;
  const renum = () => $$(".oitem", list).forEach((x, i) => x.querySelector(".idx").textContent = i + 1);
  items.forEach(i => {
    const it = el("div", { class: "oitem", "data-i": i }, el("span", { class: "idx" }), el("span", labels[i]), el("span", { class: "grip", text: "⋮⋮" }));
    it.addEventListener("pointerdown", e => {
      if (e.button !== 0 || !e.isPrimary) return;
      e.preventDefault();
      const next = it.nextSibling;
      it.classList.add("dragging");
      const move = ev => {
        if (ev.pointerId !== e.pointerId) return;
        const sibs = $$(".oitem", list).filter(x => x !== it);
        let before = null;
        for (const s of sibs) { const r = s.getBoundingClientRect(); if (ev.clientY < r.top + r.height / 2) { before = s; break; } }
        if (before) list.insertBefore(it, before); else list.append(it);
        renum();
      };
      const up = ev => {
        if (ev.pointerId !== e.pointerId) return;
        it.classList.remove("dragging");
        if (ev.type === "pointercancel") {
          list.insertBefore(it, next); renum();
        } else if (next !== it.nextSibling) {
          touched = true; t._touch();
        }
        document.removeEventListener("pointermove", move);
        document.removeEventListener("pointerup", up);
        document.removeEventListener("pointercancel", up);
      };
      document.addEventListener("pointermove", move); document.addEventListener("pointerup", up);
      document.addEventListener("pointercancel", up);
    });
    list.append(it);
  });
  renum();
  return {
    node: el("div", null, el("div", { class: "whint", style: { marginTop: "-6px", marginBottom: "10px" }, text: "Перетаскивай строки мышью, чтобы расставить их по порядку." }), list),
    check: () => ({
      state: !touched ? "skip" : $$(".oitem", list).every((x, i) => +x.dataset.i === i) ? "ok" : "bad",
      correct: t.items.map(i => stripHtml(SP.md(i))).join(" → "),
    }),
  };
};

/** Общая логика «фишки в ячейки» (для fill и sort) */
function chipBoard(bank, chips, targetsSel, onChange) {
  const place = (chip, target) => {
    if (!target) { bank.append(chip); }
    else if (target.classList.contains("gap")) {
      const old = target.querySelector(".dchip");
      if (old && old !== chip) (chip.parentElement.classList.contains("gap") ? chip.parentElement : bank).append(old);
      target.append(chip);
    } else target.querySelector(".chips").append(chip);
    $$(".gap", bank.closest(".task") || document).forEach(g => g.classList.toggle("filled", !!g.querySelector(".dchip")));
    onChange();
  };
  chips.forEach(c => SP.dnd(c, {
    get scope() { return bank.parentElement; },
    targets: targetsSel + ", .bank",
    onDrop: t => place(c, t && t.classList.contains("bank") ? null : t),
    onClick: () => {
      if (c.parentElement !== bank) place(c, null);
      else { const g = $$(".gap", bank.closest(".task")).find(g => !g.querySelector(".dchip")); if (g) place(c, g); }
    },
  }));
  return place;
}

SP.T.fill = function (t) {
  const nativeText = t.localised || SP.i18n.languageExercise;
  const parts = t.text.split(/\[([^\]]*)\]/);
  // Keep the original answer keys but display the words from this very sentence.
  // An isolated dictionary entry may already include 'the' or 'Mount'.
  const enParts = SP.courseText.english && t.textEn ? t.textEn.split(/\[([^\]]*)\]/) : null;
  const template = enParts && enParts.length === parts.length ? enParts : null;
  const gaps = [];
  const text = el("div", { class: "fill-text", translate: nativeText || template ? "no" : "yes" });
  if (/^\[def\]\s+\w+\(.*?\):\n/.test(t.text)) {
    text.style.whiteSpace="pre-wrap";
    text.style.fontFamily="Consolas, monospace";
  }
  parts.forEach((p, i) => {
    if (i % 2 === 0) { if (template) p = template[i]; if (p) text.append(el("span", { html: SP.md(exerciseSymbols(p), !nativeText && !template).replace(/\n/g, "<br>") })); }
    else { const g = el("span", { class: "gap", "data-a": p }); gaps.push(g); text.append(g); }
  });
  const bank = el("div", { class: "chips bank" });
  const answers = gaps.map((g, i) => [g.dataset.a, template?.[i * 2 + 1]]);
  const extras = (t.extra || []).map((v, i) => [v, template ? t.extraEn?.[i] : undefined]);
  const chips = shuffle([...answers, ...extras]).map(([v, display]) =>
    el("div", { class: "dchip", "data-answer": v, text: display ?? exerciseSymbols(v), translate: nativeText || display != null ? "no" : "yes" }));
  bank.append(...chips);
  chipBoard(bank, chips, ".gap", () => t._touch());
  return {
    node: el("div", null, text, el("div", { class: "whint", style: { marginBottom: "6px" }, text: "Перетащи фишки в пропуски (или просто нажми на фишку)." }), bank),
    check: () => {
      const vals = gaps.map(g => g.querySelector(".dchip")?.dataset.answer ?? null);
      return {
        state: vals.every(v => v == null) ? "skip" : vals.every((v, i) => v === gaps[i].dataset.a) ? "ok" : "bad",
        correct: (template ? t.textEn : t.text).replace(/\[([^\]]*)\]/g, "$1").replace(/\{(\w+):([^{}|]*)\}/g, "$2"),
      };
    },
  };
};

SP.T.sort = function (t) {
  const bank = el("div", { class: "chips bank" });
  const labels = answerLabels(t.items.map(([item]) => item), t), groups = answerLabels(t.groups, t, "group");
  const chips = shuffle(t.items.map((it, i) => i)).map(i => el("div", { class: "dchip", "data-g": t.items[i][1], ...labels[i] }));
  bank.append(...chips);
  const bins = el("div", { class: "bins", style: { gridTemplateColumns: `repeat(${t.groups.length}, 1fr)` } },
    t.groups.map((g, i) => el("div", { class: "bin", "data-g": i }, el("div", { class: "bt", ...groups[i] }), el("div", { class: "chips" }))));
  chipBoard(bank, chips, ".bin", () => t._touch());
  return {
    node: el("div", null, el("div", { class: "whint", style: { marginTop: "-6px", marginBottom: "8px" }, text: "Перетащи каждую фишку в нужную группу." }), bank, bins),
    check: () => {
      const placed = chips.filter(c => c.closest(".bin"));
      return {
        state: !placed.length ? "skip" : placed.length === chips.length && chips.every(c => c.closest(".bin").dataset.g === c.dataset.g) ? "ok" : "bad",
        correct: t.groups.map((g, i) => g + ": " + t.items.filter(x => x[1] === i).map(x => stripHtml(SP.md(x[0]))).join(", ")).join("; "),
      };
    },
  };
};

// Some targets are expressions. Grade their words individually, but keep
// each expression intact in feedback and in derived exercises.
SP.pickUnits = function (task, correctWords) {
  const groups = task.pickGroups;
  if (!groups || groups.reduce((s,n) => s+n,0) !== correctWords.length) return correctWords;
  let start=0;
  return groups.map(n => {
    const phrase=correctWords.slice(start,start+n).join(" ");
    start+=n;
    return phrase;
  });
};
SP.T.pick = function (t) {
  const box = el("div", { class: "pick-text", translate: SP.i18n.languageExercise ? "no" : "yes" });
  const targets = [];
  const words = [];
  t.text.split(/(\s+)/).forEach(tok => {
    if (/^\s+$/.test(tok) || /^[.,!?:;—–\-«»()]+$/.test(tok)) { box.append(tok); return; }
    const m = tok.match(/^([«"(]*)(\*?)([^*]+?)\*?([.,!?:;»")…—]*)$/);
    if (!m) { box.append(tok); return; }
    const w = el("span", { class: "pw", html: m[3], role:"button", tabindex:0, "aria-pressed":"false" });
    w.onclick = () => {
      w.setAttribute("aria-pressed", String(w.classList.toggle("sel")));
      t._touch();
    };
    w.onkeydown = e => {
      if (e.key !== "Enter" && e.key !== " ") return;
      e.preventDefault();
      if (!e.repeat) w.click();
    };
    if (m[2]) targets.push(w);
    words.push(w);
    box.append(m[1], w, m[4]);
  });
  return {
    node: el("div", null, el("div", { class: "whint", style: { marginTop: "-6px", marginBottom: "6px" }, text: "Нажимай на слова, чтобы выделить их." }), box),
    check: () => {
      const sel = words.filter(w => w.classList.contains("sel"));
      return {
        state: !sel.length ? "skip" : sel.length === targets.length && targets.every(w => w.classList.contains("sel")) ? "ok" : "bad",
        correct: SP.pickUnits(t, targets.map(w => w.textContent)).join(", "),
      };
    },
  };
};

SP.KIND = { single: "Выбери один ответ", multi: "Выбери все верные ответы", input: "Впиши ответ", tf: "Верно или неверно", match: "Соотнеси", order: "Расставь по порядку", fill: "Заполни пропуски", sort: "Распредели по группам", pick: "Найди в тексте" };

/* ---------- Страница заданий ---------- */
function questionLabel(task, prefix = "") {
  if (task.localised) return { text:prefix + task.q, translate:"no" };
  if (SP.courseText.english && task.qEn?.review) return { translate:"no", html:prefix + SP.md(task.qEn(), false) };
  if (SP.practiceText.active()) return { translate: "no", html: prefix + SP.md(SP.practiceText.question(task), false) };
  if (SP.courseText.english && /^math(?:14|511)\./.test(SP.app.current()?.params.key || "")) {
    const prompt = SP.mathPrompt(task.q);
    if (prompt) return { translate: "no", html: prefix + SP.md(prompt, false) };
  }
  return { html: prefix + SP.md(SP.courseText.english && task.qEn ? exerciseSymbols(task.qEn()) : SP.courseText.question(task.q)) };
}

SP.pages.tasks = function (params) {
  const l = SP.findLesson(params.key);
  const s = l.subject;
  if (l.trainer) l.tasks = SP.trainer.build(s);   // тренажёр: каждый раз новый набор
  const list = el("div");
  const runs = l.tasks.map((t0, i) => {
    const t = Object.assign({}, t0);
    const card = el("div", { class: "task", style: { animationDelay: Math.min(i, 6) * 0.05 + "s" } });
    t._touch = (active=true) => card.classList.toggle("answered",active!==false);
    const r = SP.T[t.type](t);
    const topicName = t.topic;
    const topic = topicName ? (SP.courseText.english ? "Topic: " + SP.courseText.title({id:"topic",title:topicName}) : "Тема: " + topicName) : "";
    const practice = SP.practiceText.active();
    const hint = practice && t.hint ? SP.practiceText.display(t.hint) : t.hint;
    card.append(
      el("div", { class: "task-head" }, el("div", { class: "task-num", text: i + 1 }),
        el("div", null, el("div", { class: "task-kind", text: SP.KIND[t.type] }), el("div", { class: "task-q", ...questionLabel(t) }),
          hint || topic ? el("div", { class: "whint", translate: practice ? "no" : "yes", html: [hint, topic].filter(Boolean).map(text => SP.md(text, !practice)).join(" · ") }) : null)),
      t.svg ? el("div", { class: "task-fig", html: t.svg }) : "",
      t.dataTable ? SP.renderBlock(t.dataTable) : null,
      t.figure ? el("div", { class:"u-question-figure", translate:"no" }, SP.higher.renderFigure(t.figure, t.missing)) : null,
      t.boardExample ? SP.higher.boardQuestion(t.boardExample) : null,
      r.node);
    list.append(card);
    return { t: t0, r };
  });
  const finish = () => {
    const results = runs.map(({ t, r }) => Object.assign({ q: t.q, qEn: t.qEn, localised:t.localised, reason:t.reason }, r.check()));
    const score = results.filter(x => x.state === "ok").length;
    const skipped = results.filter(x => x.state === "skip").length;
    const go = () => {
      SP.store.set(l.key, { visited: true, status: score === results.length ? "done" : "fail", score, max: results.length, date: Date.now() });
      SP.app.go("result", { key: l.key, results, score }, true);
    };
    if (skipped) {
      const close = SP.modal("Не все задания выполнены", el("div", null,
        el("p", { text: SP.courseText.english ?
          `You left ${SP.courseText.count(skipped, "exercise")} unanswered. Skipped exercises count as incorrect.` :
          `Ты не ответил(а) на ${skipped} ${plural(skipped, "задание", "задания", "заданий")}. Невыполненные задания засчитываются как ошибки.` }),
        el("div", { style: { display: "flex", gap: "10px", justifyContent: "flex-end", marginTop: "16px" } },
          el("button", { class: "btn small ghost", text: "Вернуться к заданиям", onclick: () => close() }),
          el("button", { class: "btn small primary", text: "Показать результат", onclick: () => { close(); go(); } }))), { width: 520 });
    } else go();
  };
  return el("div", { class: "page" },
    SP.topbar(SP.courseText.crumbs([s.title, SP.courseText.title(l)], "Задания")),
    el("div", { class: s.higher ? "tasks u-tasks" : "tasks" },
      el("div", { class: "lesson-head" },
        el("div", { class: "kicker", style: { color: s.color }, text: SP.courseText.kicker(l, true) }),
        el("h1", { text: SP.courseText.title(l) }),
        el("p", { class: "lead", text: SP.courseText.english ?
          `${SP.courseText.count(l.tasks.length, "exercise")}. Answer every question, then select View Results. A perfect score earns a green border.` :
          `${l.tasks.length} ${plural(l.tasks.length, "задание", "задания", "заданий")}. Ответь на все, затем нажми «Результат». Чтобы урок засчитался (зелёная рамка), все ответы должны быть верными.` })),
      list,
      el("div", { class: "tasks-foot" }, el("button", { class: "btn primary big", onclick: finish }, "РЕЗУЛЬТАТ"))));
};

/* ---------- Страница результата ---------- */
SP.pages.result = function (params) {
  const l = SP.findLesson(params.key);
  const { results, score } = params;
  const max = results.length;
  const pct = max ? Math.round(score / max * 100) : 0;
  const C = 2 * Math.PI * 64;
  const color = pct === 100 ? "var(--ok)" : pct >= 60 ? "var(--warn)" : "var(--bad)";
  const ring = el("div", { class: "ring", html: `<svg viewBox="0 0 150 150"><circle cx="75" cy="75" r="64" fill="none" stroke="#efece4" stroke-width="13"/><circle class="arc" cx="75" cy="75" r="64" fill="none" stroke="${color}" stroke-width="13" stroke-linecap="round" stroke-dasharray="${C}" stroke-dashoffset="${C}" style="transition:stroke-dashoffset 1.2s ease .2s"/></svg>` },
    el("div", { class: "rv" }, el("div", null, el("b", { text: score + "/" + max }), el("small", { text: pct + "%" }))));
  setTimeout(() => { const a = ring.querySelector(".arc"); if (a) a.style.strokeDashoffset = C * (1 - score / max); }, 50);
  const title = pct === 100 ? "Отлично! Урок пройден" : pct >= 60 ? "Хорошо, но есть ошибки" : "Стоит повторить урок";
  const sub = pct === 100 ? "Все задания выполнены верно — урок отмечен зелёным." :
    l.subject.higher ? SP.higher.tr("Разбери ошибки ниже и попробуй ещё раз. Для зачёта нужно выполнить все задания верно.",
      "Review the mistakes below and try again. Complete every exercise correctly to pass.") :
    "Урок отмечен красным. Ниже видно, в каких заданиях ошибки (правильные ответы не показываются — так лучше запоминается). Повтори урок и пройди его заново.";
  const restart = () => {
    // Keep the last submitted Higher Education score until the next submission.
    if (!l.subject.higher) SP.store.reset(l.key);
    SP.app.stack = SP.app.stack.filter(x => x.page !== "result" && x.page !== "tasks" && x.page !== "lesson");
    SP.app.go("lesson", { key: l.key });
  };
  return el("div", { class: "page" },
    SP.topbar(SP.courseText.crumbs([l.subject.title, SP.courseText.title(l)], "Результат"), () => SP.app.backTo("subject")),
    el("div", { class: "result" },
      el("div", { class: "score-card" }, ring, el("div", null, el("h1", { text: title }), el("p", { text: sub }),
        el("p", { style: { marginTop: "8px", color: "var(--muted)", fontSize: "14px" }, text: `Верно: ${results.filter(r => r.state === "ok").length} · Ошибки: ${results.filter(r => r.state === "bad").length} · Не решено: ${results.filter(r => r.state === "skip").length}` }))),
      el("div", { class: "res-list" }, results.map((r, i) => el("div", { class: "res-item " + (r.state === "ok" ? "ok" : r.state === "bad" ? "bad" : "skip") },
        el("div", { class: "mk", text: r.state === "ok" ? "✓" : r.state === "bad" ? "✕" : "—" }),
        el("div", null,
          el("div", { class: "q", ...questionLabel(r, (i + 1) + ". ") }),
          el("div", { class: "a" }, r.state === "ok" ? "Верно" :
            r.state === "skip" ? "Не решено — вернись к уроку и попробуй ещё раз." : [
              r.given ? ["Твой ответ: ", el("b", { translate: "no", text: r.given }), " — неверно. "] : "Неверно. ",
              "Повтори урок и найди ошибку сам(а)."
            ]),
          r.reason && el("details",{class:"u-reason",translate:"no"},
            el("summary",{text:SP.higher.tr("Разбор решения","Solution explained")}),el("div",{text:r.reason})))))),
      pct === 100 ? SP.sequence.next(l) : SP.sequence.review(l),
      el("div", { class: "res-btns" },
        el("button", { class: "btn big", onclick: () => SP.app.backTo("subject") }, "МЕНЮ УРОКОВ"),
        el("button", { class: "btn primary big", onclick: restart }, "ПРОЙТИ ЗАНОВО"))));
};
