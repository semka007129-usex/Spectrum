"use strict";
// Loaded only by the standalone course verifier, never by the installed app.
/* ---------------- Автопроверки ---------------- */
const wait = ms => new Promise(r => setTimeout(r, ms));
SP.devScan = async function (say) {
  const all = SP.subjects.flatMap(s => s.lessons);
  const course = SP.courseText;
  const en = course.english;
  const back = SP.app.stack.slice();
  const out = [], errs = [];
  const onErr = e => errs.push(e.message);
  window.addEventListener("error", onErr);
  for (let i = 0; i < all.length; i++) {
    const l = all[i];
    const subject = SP.i18n.translate(l.subject.title);
    const title = l.exam ? SP.examTitle(l) : course.title(l);
    say(en ? `Checking ${i + 1} of ${all.length}: ${subject} — ${title}…` :
      `Проверяю ${i + 1} из ${all.length}: ${l.subject.title} — ${l.title}…`);
    try {
      SP.app.go(l.exam ? "exam" : "lesson", { key: l.key }, true);
      await wait(90);
      const v = $("#view");
      const over = $$("*", v).filter(e => !(e instanceof SVGElement) && !e.matches(".ul") && e.clientWidth > 0 && e.scrollWidth > e.clientWidth + 2 && getComputedStyle(e).overflowX === "visible");
      const imgs = $$("img", v).filter(im => im.complete && im.naturalWidth === 0);
      // рисунок: видимые фигуры (кроме линий сетки и движущихся подписей) не должны выходить за рамку SVG
      const svgs = $$("svg.fig, .diag svg", v).filter(sv => { const R = sv.getBoundingClientRect(); if (!R.width) return false; return $$("path,rect,circle,ellipse,polygon,text,image", sv).some(n => { if (n.closest("[class*='flowline']") || n.querySelector("animateMotion,animateTransform") || n.closest("g")?.querySelector(":scope > animateTransform")) return false; const r = n.getBoundingClientRect(); return r.width > 0 && r.width < R.width && (r.left < R.left - 3 || r.right > R.right + 3 || r.top < R.top - 3 || r.bottom > R.bottom + 3); }); });
      const cvs = $$("canvas", v).filter(cv => { try { const c = cv.getContext("2d"), W = cv.width, H = cv.height; const px = [...c.getImageData(0, 0, W, 2).data, ...c.getImageData(0, H - 2, W, 2).data, ...c.getImageData(0, 0, 2, H).data, ...c.getImageData(W - 2, 0, 2, H).data]; let n = 0, k = 0; for (let j = 3; j < px.length; j += 4) { k++; if (px[j] > 40) n++; } return n > 0 && n / k < 0.85; } catch (e) { return false; } });
      const p = [];
      if (over.length) p.push((en ? "Text overflow: " : "текст вылезает: ") + over.slice(0, 2).map(e => (e.className || e.tagName) + "«" + e.textContent.slice(0, 18) + "»").join(", "));
      if (imgs.length) p.push((en ? "Missing image: " : "нет картинки: ") + imgs.map(im => im.getAttribute("src")).join(", "));
      if (svgs.length) p.push(en ? `Illustrations outside the frame: ${svgs.length}` : "рисунок выходит за рамку (" + svgs.length + ")");
      if (cvs.length) p.push(en ? `Animations touching the edge: ${cvs.length}. Check visually. Graphs and waves may reach the edge by design.` : "анимация касается края окна — проверь глазами, графики и волны идут до края нарочно (" + cvs.length + ")");
      if (!l.exam) { SP.app.go("tasks", { key: l.key }, true); await wait(30); }
      if (p.length) out.push(`${subject} (${en ? course.grade(l.subject.grades) : l.subject.grades}) › ${title}: ${p.join("; ")}`);
    } catch (e) { out.push(`${subject} › ${title}: ${en ? "ERROR" : "ОШИБКА"} ${e.message}`); }
  }
  window.removeEventListener("error", onErr);
  SP.app.stack = back; SP.app.render();
  const summary = en ? `Pages checked: ${all.length}. Issues found: ${out.length}. Script errors: ${errs.length}.` :
    `Проверено страниц: ${all.length}. Найдено замечаний: ${out.length}. Ошибок скриптов: ${errs.length}.`;
  const issues = out.concat(errs.map(e => (en ? "Script: " : "Скрипт: ") + e)).join("\n");
  return summary + "\n\n" + (issues || (en ? "All checks passed ✓" : "Всё в порядке ✓"));
};
SP.devTrainers = function (say) {
  const bad = [];
  const course = SP.courseText;
  const en = course.english;
  for (const s of SP.subjects) for (let i = 0; i < 20; i++) {
    let ts = [];
    const subject = SP.i18n.translate(s.title);
    try { ts = SP.trainer.build(s); } catch (e) { bad.push(subject + ": " + e.message); break; }
    if (ts.length < 5) bad.push(en ? `${subject} (${course.grade(s.grades)}): got ${course.count(ts.length, "exercise")}` :
      `${s.title} (${s.grades}): собрано ${ts.length} заданий`);
    for (const t of ts) {
      const question = en ? (t.qEn ? t.qEn() : course.statement(course.question(t.q))) : t.q;
      try { SP.T[t.type](Object.assign({ _touch() { } }, t)).check(); }
      catch (e) { bad.push(`${subject}: ${en ? 'Exercise “' + question + '”' : "задание «" + question + "»"} — ${e.message}`); }
      if (/NaN|undefined/.test(JSON.stringify(t))) bad.push(`${subject}: «${question}» — ${en ? "Missing value" : "пустое значение"}`);
    }
  }
  const summary = en ? `Practice generators: ${course.count(SP.subjects.length, "subject")} × 20 sets. ` :
    `Тренажёры: ${SP.subjects.length} ${plural(SP.subjects.length, "предмет", "предмета", "предметов")} × 20 наборов. `;
  say(summary + (bad.length ? `${en ? "Issues" : "Замечаний"}: ${bad.length}\n` + [...new Set(bad)].join("\n") : (en ? "All checks passed ✓" : "Всё в порядке ✓")));
};
SP.devExams = function (say) {
  const bad = []; let n = 0;
  const en = SP.courseText.english;
  for (const s of SP.subjects) for (const l of s.lessons.filter(x => x.exam)) for (const t of l.exam.tasks) {
    n++;
    if (!t.full && (t.a == null || [].concat(t.a).some(a => String(a).trim() === ""))) bad.push(en ?
      `${SP.examTitle(l)}, question ${t.n}: Missing answer` : `${l.title}, задание ${t.n}: нет ответа`);
    if (t.full && !t.solution) bad.push(en ?
      `${SP.examTitle(l)}, question ${t.n}: Missing sample solution` : `${l.title}, задание ${t.n}: нет образца решения`);
  }
  const summary = en ? `Exam questions checked: ${n}. ` : `Проверено заданий экзаменов: ${n}. `;
  say(summary + (bad.length ? `${en ? "Issues" : "Замечаний"}: ${bad.length}\n` + bad.join("\n") : (en ? "All answer keys present ✓" : "Все ключи на месте ✓")));
};
SP.devMedia = async function (say) {
  const srcs = new Set();
  const en = SP.courseText.english;
  const walk = x => { if (typeof x === "string") { if (/^(img|media)\/.+\.(jpg|jpeg|png|svg|webp|mp3|ogg|oga|mp4|webm)$/i.test(x)) srcs.add(x); } else if (Array.isArray(x)) x.forEach(walk); else if (x && typeof x === "object") Object.values(x).forEach(walk); };
  for (const s of SP.subjects) for (const l of s.lessons) walk(l.blocks);
  const list = [...srcs], bad = [];
  for (let i = 0; i < list.length; i++) {
    say(en ? `Checking file ${i + 1} of ${list.length}…` : `Проверяю файлы: ${i + 1} из ${list.length}…`);
    try { const r = await fetch(list[i], { method: "HEAD" }); if (!r.ok) bad.push(list[i]); } catch (e) { bad.push(list[i]); }
  }
  const summary = en ? `Media files checked: ${list.length}. ` : `Файлов в уроках: ${list.length}. `;
  say(summary + (bad.length ? `${en ? "Missing" : "Не найдено"}: ${bad.length}\n` + bad.join("\n") : (en ? "All media files present ✓" : "Все файлы на месте ✓")));
};
