/* ==========================================================================
   1.5 · Новые задания для контрольных (04.11.2026).
   Контрольные уроки разделов и контрольные работы раздела «Практика» больше не копируют
   задания уроков. Для каждой темы задания собираются заново:
   1) числовые генераторы тренажёра (SP.gen) — те же темы, другие числа, ответ считается сам;
   2) «новые числа» в заданиях урока: сравнения, порядок чисел, чётность, примеры на действия;
   3) вопросы из материала урока (карточки, таблицы, сравнения, шаги, ленты времени, словарь);
   4) задания урока в другой форме и в новых сочетаниях: «соотнеси вопрос и ответ»,
      «что идёт после…», «что пропущено…», утверждения из разных тем вперемешку.
   Одинаковые задания (в том числе отличающиеся только запятыми и пробелами) отсеиваются,
   задание, совпадающее с заданием из урока, в контрольную не попадает.
   Числа и сочетания выбираются при запуске программы — у каждой попытки свой вариант.
   ========================================================================== */
"use strict";
(function () {
const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const pick = a => a[Math.floor(Math.random() * a.length)];
const plain = s => stripHtml(SP.md(String(s == null ? "" : s), false)).replace(/\s+/g, " ").trim();
const clean = s => String(s).replace(/[*_]/g, "").trim();
/** Подпись задания для поиска повторов: без знаков препинания, пробелов и регистра */
const flat = x => String(x == null ? "" : x).toLowerCase().replace(/ё/g, "е").replace(/[^a-zа-я0-9<>=+\-−×·:/%]+/g, "");
SP.taskSig = t => {
  const body = t.text || t.pairs || t.items || t.options || t.answer || "";
  const set = Array.isArray(body) ? body.map(x => flat(JSON.stringify(x))).sort().join("|") : flat(body);
  return t.type + "#" + flat(t.q) + "#" + set;
};
/** Подпись содержания (без вопроса): одна и та же начинка под разными формулировками — тоже повтор */
const bodySig = t => { const s = SP.taskSig(t); return t.type + "#" + s.slice(s.lastIndexOf("#") + 1); };

const choice = (q, right, wrong, qEn) => {
  const opts = shuffle([String(right), ...[...new Set(wrong.map(String))].filter(w => w !== String(right)).slice(0, 3)]);
  if (opts.length < 2) return null;
  return { type: "single", q, qEn, options: opts, answer: opts.indexOf(String(right)) };
};
const isInt = s => /^\d+$/.test(String(s).trim());
/** Новое число той же «длины»: 7 → 0…9, 58 → 10…99, 347 → 100…999 */
const like = n => { const d = String(n).length; return d === 1 ? R(1, 9) : R(Math.pow(10, d - 1), Math.pow(10, d) - 1); };

/* ---------- 2. Новые числа в заданиях урока ---------- */
const renumber = t => {
  // порядок чисел: «Расставь по возрастанию/убыванию»
  if (t.type === "order" && t.items.length >= 3 && t.items.every(isInt)) {
    const src = t.items.map(Number), desc = src[0] > src[src.length - 1];
    for (let k = 0; k < 20; k++) {
      const xs = [...new Set(src.map(like))];
      if (xs.length < src.length) continue;
      xs.sort((a, b) => desc ? b - a : a - b);
      if (xs.join() !== src.join()) return { type: "order", q: t.q, items: xs.map(String), _kind: "ord" };
    }
    return null;
  }
  // знаки сравнения: «5 [>] 3, 2 [<] 7, 4 [=] 4»
  if (t.type === "fill" && /^(\s*\d+\s*\[[<>=]\]\s*\d+\s*[,;·]?\s*)+$/.test(t.text)) {
    const n = (t.text.match(/\[/g) || []).length, ops = shuffle(["<", ">", "="].concat(n > 3 ? ["<", ">"] : [])).slice(0, n);
    const parts = ops.map(op => {
      const d = R(1, 2), a = d === 1 ? R(1, 9) : R(10, 99);
      let b = op === "=" ? a : like(a);
      if (op === "<" && b <= a) b = a + R(1, 9);
      if (op === ">" && b >= a) { b = Math.max(0, a - R(1, Math.min(9, a))); if (b >= a) b = a - 1; }
      return `${a} [${op}] ${b}`;
    });
    if (parts.some(p => /-/.test(p))) return null;
    return { type: "fill", q: t.q, text: parts.join(", "), extra: t.extra, _kind: "cmp" };
  }
  // чётные и нечётные числа
  if (t.type === "sort" && t.groups.length === 2 && t.items.every(x => isInt(x[0])) && t.groups.some(g => /^чётн/i.test(g)) && t.groups.some(g => /^нечётн/i.test(g))) {
    const ev = t.groups.findIndex(g => /^чётн/i.test(g));
    const xs = new Set();
    for (let tries = 0; xs.size < t.items.length && tries < 100; tries++) xs.add(like(t.items[xs.size][0]));
    if (xs.size < t.items.length) return null;
    const items = [...xs].map(x => [String(x), x % 2 === 0 ? ev : 1 - ev]);
    if (new Set(items.map(i => i[1])).size < 2) items[0] = [String(Number(items[0][0]) + 1), 1 - items[0][1]];
    return { type: "sort", q: t.q, groups: t.groups, items, _kind: "par", _max: 1 };
  }
  // «8 > 3» — верно или неверно
  if (t.type === "tf" && t.items.length >= 2 && t.items.every(([s]) => /^\s*\d+\s*[<>=]\s*\d+\s*$/.test(s))) {
    return { type: "tf", q: t.q, _kind: "tfcmp", _max: 1, items: t.items.map(() => {
      const a = like(R(1, 2) === 1 ? 5 : 50), b = like(a), op = pick(["<", ">", "="]);
      const truth = op === "<" ? a < b : op === ">" ? a > b : a === b;
      return [`${a} ${op} ${b}`, truth];
    }) };
  }
  // пример на одно действие в вопросе: «Вычисли 36 : 4», «Сколько будет 7 · 8?»
  if ((t.type === "input" || t.type === "single") && t.q) {
    const m = String(t.q).match(/(^|[^\d,.])(\d{1,4})\s*([+\-−×·*:])\s*(\d{1,4})(?![\d,.]|\s*[+\-−×·*:=]\s*\d)/);
    const right = t.type === "input" ? [].concat(t.answer)[0] : t.options[t.answer];
    if (!m || !isInt(right)) return null;
    const op = m[3], a0 = +m[2], b0 = +m[4];
    const calc = (a, b) => op === "+" ? a + b : /[-−]/.test(op) ? a - b : /[×·*]/.test(op) ? a * b : b && a % b === 0 ? a / b : NaN;
    if (calc(a0, b0) !== +right) return null;
    let a, b;
    for (let k = 0; k < 30; k++) {
      if (op === ":") { b = like(b0) || 2; const v = like(a0 / b0 || 1); a = b * v; }
      else { a = like(a0); b = like(b0); if (/[-−]/.test(op) && b > a) [a, b] = [b, a]; }
      if ((a !== a0 || b !== b0) && Number.isFinite(calc(a, b)) && calc(a, b) >= 0) break;
    }
    const v = calc(a, b);
    if (!Number.isFinite(v) || v < 0 || (a === a0 && b === b0)) return null;
    const q = t.q.replace(m[0], `${m[1]}${a} ${op} ${b}`);
    if (t.type === "input") return { type: "input", q, answer: [String(v)], _kind: "ar" + op };
    const near = [v + 1, v - 1, v + 10, v - 10, v + 2, v * 2].filter(x => x >= 0 && x !== v);
    const c = choice(q, v, shuffle(near));
    return c && Object.assign(c, { _kind: "ar" + op });
  }
  return null;
};

/* ---------- 4. Задание урока в другой форме ---------- */
const reform = (t, sec) => {
  const out = [];
  const prompt = () => stripHtml(SP.md(t.q)).trim().replace(/[.?!:]+$/, "");
  const englishPrompt = () => SP.courseText.fragment(prompt());
  const term = value => SP.courseText.statement(clean(value));
  if (t.type === "match" && t.pairs.length >= 3) out.push(() => {
    const [a, d] = pick(t.pairs);
    const pool = t.pairs.map(p => p[1]).filter(x => flat(x) !== flat(d));   // варианты — из того же задания, чтобы не было «лишних» подсказок
    return choice(`Что соответствует ${SP.qq(clean(a))}?`, d, shuffle([...new Set(pool)]),
      () => `What matches “${term(a)}”?`);
  });
  if (t.type === "sort" && t.items.length >= 3) out.push(() => {
    const its = shuffle(t.items).slice(0, 3);
    const items = its.map(([x, g], i) => i === 0 && t.groups.length > 1 ? [`${clean(x)} — ${t.groups[(g + R(1, t.groups.length - 1)) % t.groups.length]}`, false] : [`${clean(x)} — ${t.groups[g]}`, true]);
    return { type: "tf", q: `Проверь, верно ли распределено: «${plain(t.q).replace(/[.?!:]+$/, "")}».`, items: shuffle(items) };
  });
  if (t.type === "sort" && t.items.length >= 3 && t.groups.length >= 2) out.push(() => {
    const [x, g] = pick(t.items);
    return choice(`${plain(t.q).replace(/[.?!:]+$/, "")}: куда отнести ${SP.qq(clean(x))}?`, t.groups[g], t.groups,
      () => `${englishPrompt()}. Which group does “${term(x)}” belong to?`);
  });
  if (t.type === "order" && t.items.length >= 3 && !t.items.every(isInt)) out.push(() => {
    const k = R(0, t.items.length - 2);
    return choice(`${plain(t.q).replace(/[.?!:]+$/, "")}: что идёт сразу после ${SP.qq(clean(t.items[k]))}?`, t.items[k + 1], t.items.filter((_, i) => i !== k && i !== k + 1),
      () => `${englishPrompt()}. What comes immediately after “${term(t.items[k])}”?`);
  });
  if (t.type === "order" && t.items.length >= 3 && !t.items.every(isInt)) out.push(() =>
    choice(`${plain(t.q).replace(/[.?!:]+$/, "")}: что должно быть первым?`, t.items[0], t.items.slice(1),
      () => `${englishPrompt()}. What comes first?`));
  if (t.type === "multi" && t.options.length >= 3) out.push(() => {
    const good = t.answer.map(i => t.options[i]), bad = t.options.filter((_, i) => !t.answer.includes(i));
    if (!good.length || !bad.length) return null;
    const right = pick(good);
    return { type: "tf", q: `«${plain(t.q).replace(/[.?!:]+$/, "")}» — верно ли, что подходит каждый вариант?`, items: shuffle([[clean(right), true], ...shuffle(bad).slice(0, 2).map(x => [clean(x), false]), ...(good.length > 1 ? [[clean(pick(good.filter(x => x !== right))), true]] : [])]) };
  });
  if (t.type === "fill") out.push(() => {
    const parts = t.text.split(/\[([^\]]*)\]/);
    const gaps = parts.map((p, i) => i % 2 ? p : null).map((p, i) => [p, i]).filter(x => x[0] != null);
    if (!gaps.length) return null;
    const [ans, gi] = pick(gaps);
    let s = parts.map((p, i) => i % 2 ? (i === gi ? "⟨…⟩" : p) : p).join("").replace(/\{(\w+):([^{}|]*)\}/g, "$2");
    const at = s.indexOf("⟨…⟩");
    let from = Math.max(0, at - 45), to = Math.min(s.length, at + 45);
    while (from > 0 && /\S/.test(s[from - 1])) from--;
    while (to < s.length && /\S/.test(s[to])) to++;
    const ctx = (from > 0 ? "…" : "") + s.slice(from, to).replace(/\n+/g, " ").trim() + (to < s.length ? "…" : "");
    const pool = [...gaps.map(g => g[0]), ...(t.extra || [])].filter(x => x !== ans);
    if (!pool.length) return null;
    return choice(`Что нужно вставить вместо ⟨…⟩? ${plain(ctx).replace("⟨…⟩", "**⟨…⟩**")}`, ans, shuffle([...new Set(pool)]),
      () => {
        if (t.textEn) {
          const complete = t.textEn.split(/\[([^\]]*)\]/);
          if (complete.length === parts.length) {
            complete[gi] = "**⟨…⟩**";
            return "What goes in the blank? " + complete.join("");
          }
        }
        const fragments = ctx.split("⟨…⟩");
        const translated = fragments.map(part => SP.courseText.fragment(part.trim()));
        return "What goes in the blank? " + translated.join(" **⟨…⟩** ");
      });
  });
  if (t.type === "pick") out.push(() => {
    const toks = t.text.split(/\s+/).map(w => w.replace(/^[«"(]+|[.,!?:;»")…—]+$/g, "")).filter(Boolean);
    const good = [...new Set(toks.filter(w => /^\*.+\*$/.test(w)).map(w => w.replace(/\*/g, "")))];
    const bad = [...new Set(toks.filter(w => !/\*/.test(w) && /^[а-яёa-z-]{3,}$/i.test(w)))];
    if (!good.length || bad.length < 2) return null;
    const g = shuffle(good).slice(0, Math.min(3, good.length)), b = shuffle(bad).slice(0, Math.max(2, 5 - g.length));
    const opts = shuffle([...g, ...b]);
    return { type: "multi", q: plain(t.q), options: opts, answer: g.map(x => opts.indexOf(x)) };
  });
  return out;
};

/* ---------- Сочетания заданий из разных тем раздела ---------- */
const mixes = sec => {
  const out = [];
  const qa = sec.qa.filter(([q, a]) => q.length <= 80 && a.length <= 32);
  if (qa.length >= 3) out.push(() => {
    const seen = new Set(), ps = shuffle(qa).filter(([, a]) => !seen.has(flat(a)) && seen.add(flat(a))).slice(0, R(3, 4));
    return ps.length >= 3 ? { type: "match", q: "Соотнеси вопрос и ответ.", pairs: ps, _kind: "mix-qa", _max: 1 } : null;
  });
  if (sec.tf.length >= 4) out.push(() => {
    const seen = new Set(), its = shuffle(sec.tf).filter(([s]) => !seen.has(flat(s)) && seen.add(flat(s))).slice(0, 4);
    if (its.length < 3 || new Set(its.map(x => x[2])).size < 2) return null;
    return { type: "tf", q: "Верно или неверно? (утверждения из разных тем раздела)", items: its.map(x => [x[0], x[1]]), _kind: "mix-tf", _max: 1 };
  });
  if (sec.pairs.length >= 5) out.push(() => {
    const seen = new Set(), ps = shuffle(sec.pairs).filter(([a, d]) => !seen.has(flat(a)) && !seen.has(flat(d)) && seen.add(flat(a)) && seen.add(flat(d))).slice(0, 4);
    if (ps.length < 3 || new Set(ps.map(p => p[2])).size < 2) return null;
    return { type: "match", q: "Соотнеси левую и правую колонки (из разных тем раздела).", pairs: ps.map(p => [p[0], p[1]]), _kind: "mix-pairs", _max: 1 };
  });
  return out;
};

const valid = t => {
  if (!t || !SP.T[t.type] || !t.q) return false;
  if (t.type === "single") return t.options && t.options.length >= 2 && t.answer >= 0 && t.answer < t.options.length && new Set(t.options).size === t.options.length;
  if (t.type === "multi") return t.options && t.answer.length && t.answer.every(i => i >= 0 && i < t.options.length) && t.answer.length < t.options.length && new Set(t.options).size === t.options.length;
  if (t.type === "match") return t.pairs && t.pairs.length >= 2 && new Set(t.pairs.map(p => flat(p[1]))).size === t.pairs.length && new Set(t.pairs.map(p => flat(p[0]))).size === t.pairs.length;
  if (t.type === "order") return t.items && t.items.length >= 2 && new Set(t.items).size === t.items.length;
  if (t.type === "tf") return t.items && t.items.length >= 2 && t.items.every(x => typeof x[1] === "boolean");
  if (t.type === "fill") return /\[[^\]]+\]/.test(t.text || "");
  if (t.type === "sort") return t.groups && t.items.every(x => x[1] >= 0 && x[1] < t.groups.length);
  if (t.type === "input") return [].concat(t.answer).every(a => String(a).trim());
  return true;
};

/** Подписи всех заданий из уроков предмета — такие в контрольную не берутся */
const lessonSigs = s => {
  if (s._lessonSigs) return s._lessonSigs;
  const all = s.parts.flatMap(p => p.sections).flatMap(sec => sec.lessons).filter(l => !l.control && !l.practice && !l.exam);
  const set = new Set();
  for (const l of all) for (const t of l.tasks || []) { set.add(SP.taskSig(t)); set.add(bodySig(t)); }
  return (s._lessonSigs = set);
};

/**
 * Новые задания по темам ls (уроки одного раздела или подборка тем со всего предмета).
 * n — сколько заданий нужно; shift — сдвиг, чтобы разные работы начинали с разных тем.
 */
SP.freshTasks = function (s, ls, n, shift) {
  ls = ls.filter(l => l && !l.control && !l.practice && !l.exam);
  if (!ls.length || n <= 0) return [];
  const banned = lessonSigs(s), sig = new Set(), body = new Set(), qCount = {}, kinds = {};
  const out = [];
  const add = (t, topic) => {
    if (!valid(t)) return false;
    const k = SP.taskSig(t), b = bodySig(t), qk = flat(t.q);
    if (banned.has(k) || banned.has(b) || sig.has(k) || body.has(b)) return false;
    if (qCount[qk]) return false;                 // одна и та же формулировка — один раз («Расставь по возрастанию»)
    const fam = (String(t.q).match(/^Соотнеси по таблице урока: (.+?) →/) || [])[1];   // одна таблица с разными столбцами — один раз
    if (fam && kinds["tbl" + flat(fam)]) return false;
    const kind = t._kind, max = t._max || 2;      // и не больше двух заданий одного вида (сравнения, порядок чисел…)
    if (kind && (kinds[kind] || 0) >= max) return false;
    if (fam) kinds["tbl" + flat(fam)] = 1;
    delete t._kind; delete t._max;
    if (kind) kinds[kind] = (kinds[kind] || 0) + 1;
    sig.add(k); body.add(b); qCount[qk] = (qCount[qk] || 0) + 1;
    t.topic = topic;
    out.push(t);
    return true;
  };
  // общий «склад» раздела для сочетаний
  const sec = { pairs: [], qa: [], tf: [] };
  ls.forEach((l, li) => {
    for (const t of l.tasks || []) {
      if (t.type === "match") sec.pairs.push(...t.pairs.map(([a, d]) => [clean(a), clean(d), li]));
      if (t.type === "tf") sec.tf.push(...t.items.map(([x, v]) => [clean(x), v, li]));
      const q = plain(t.q);
      if (t.type === "single" && /[?]\s*$/.test(q) && q.length <= 80 && !/\.\.\.|…|_/.test(q) && t.options[t.answer] != null) sec.qa.push([q, clean(t.options[t.answer])]);
      if (t.type === "input" && /[?]\s*$/.test(q) && q.length <= 80) sec.qa.push([q, clean([].concat(t.answer)[0])]);
    }
  });
  // источники заданий по каждой теме
  const gsrc = new Set([s.id, ...ls.map(l => (l.keyAs || "").split(".")[0]).filter(Boolean)]);
  // генератор берётся, если он про эти темы: «общие» (даты со всего курса и т. п.) — только когда в работе большая часть их тем
  const idsLs = new Set(ls.map(l => l.id));
  const gens = [...gsrc].flatMap(id => SP.GEN[id] || []).filter(g => g.at.filter(a => idsLs.has(a)).length * 2 >= g.at.length);
  const srcs = ls.map(l => {
    const mine = gens.filter(g => g.at.includes(l.id));
    const tasks = shuffle(l.tasks || []);
    return {
      l,
      fresh: [...mine.map(g => () => Object.assign(g.make() || {}, { _kind: "g" + gens.indexOf(g), _max: 1 })), ...tasks.map(t => () => renumber(t))],   // новые числа
      mat: (SP.trainerFromLesson ? SP.trainerFromLesson(l, ls) : []).map((f, fi) => () => Object.assign(f() || {}, { _kind: "m" + l.id + fi, _max: 1 })),   // из материала урока
      form: tasks.filter(t => !renumber(t)).flatMap(t => reform(t, sec)),             // в другой форме (числовые — только с новыми числами)
    };
  });
  const mx = mixes(sec);
  const tryOne = (fs, topic) => {
    for (const f of shuffle(fs)) { let t = null; try { t = f(); } catch (e) { t = null; } if (add(t, topic)) return true; }
    return false;
  };
  const order = ls.map((_, i) => (i + (shift || 0)) % ls.length);
  let round = 0, guard = 0;
  while (out.length < n && guard++ < 12) {
    let added = 0;
    for (const i of order) {
      if (out.length >= n) break;
      const x = srcs[i], topic = x.l.title;
      // чередуем источники: на чётных кругах — новые числа, затем материал, затем другая форма
      const seq = round % 2 === 0 ? [x.fresh, x.mat, x.form] : [x.mat, x.form, x.fresh];
      if (seq.some(fs => fs.length && tryOne(fs, topic))) added++;
      if (mx.length && out.length < n && out.length % 6 === 5) tryOne(mx, "весь раздел");
    }
    round++;
    if (!added && guard > 3) break;
  }
  // запас: темы, где ничего нового не собралось, — сочетания раздела
  let tries = 0;
  while (out.length < n && mx.length && tries++ < 10) tryOne(mx, "весь раздел");
  // по порядку тем раздела; сочетания «весь раздел» — в конце
  const at = t => { const i = ls.findIndex(l => t.topic === l.title); return i < 0 ? ls.length : i; };
  return out.map((t, i) => [t, at(t), i]).sort((a, b) => a[1] - b[1] || a[2] - b[2]).map(x => x[0]).slice(0, n);
};
})();
