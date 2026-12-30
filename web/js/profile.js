/* Профиль ученика, страница «Прогресс» и статистика по курсам. */
"use strict";

/* ---------------- Имя (обязательно при первом входе) ---------------- */
SP.askName = function (first) {
  const inp = el("input", { class: "name", maxlength: 30, placeholder: "Как тебя зовут?", value: SP.store.data.user.name || "" });
  const err = el("div", { class: "whint", style: { color: "var(--bad)", minHeight: "18px" } });
  const save = () => {
    const v = inp.value.trim();
    if (!v) { err.textContent = "Напиши имя — так Иннокентий будет к тебе обращаться."; inp.focus(); return; }
    SP.store.data.user.name = v; SP.store.data.user.asked = true; SP.store.save(); close(); SP.app.render();
  };
  inp.addEventListener("keydown", e => { if (e.key === "Enter") save(); });
  const body = el("div", null,
    el("p", { text: first ? "Привет! Spectrum запоминает твой прогресс на этом компьютере. Как к тебе обращаться?" : "Имя показывается в главном меню и в поздравлениях Иннокентия." }),
    inp, err,
    el("div", { style: { display: "flex", gap: "10px", justifyContent: "flex-end", marginTop: "10px" } },
      first ? null : el("button", { class: "btn small ghost", onclick: () => close(), text: "Отмена" }),
      el("button", { class: "btn small primary", onclick: save, text: first ? "Начать" : "Сохранить" })));
  const close = SP.modal(first ? "Добро пожаловать в Spectrum" : "Изменить имя", body, { width: 480, locked: !!first });
  setTimeout(() => inp.focus(), 50);
};
/** Если имени ещё нет — спросить (без возможности пропустить) */
SP.ensureName = function () {
  if (SP.store.data.user.name || $(".modal-bg")) return;
  setTimeout(() => { if (!SP.store.data.user.name && !$(".modal-bg") && !SP.inno.busy) SP.askName(true); }, 300);
};

/* ---------------- Окно профиля ---------------- */
SP.profile = function () {
  const u = SP.store.data.user, tp = SP.combinedProgress();
  const body = el("div", { class: "prof" },
    el("div", { class: "prof-head" }, el("div", { class: "prof-ava", translate: "no", text: [...(u.name || "?")][0].toUpperCase() }),
      el("div", null, el("b", { text: u.name || "Гость", translate: u.name ? "no" : "yes" }), el("small", { translate: "no", text: SP.courseText.english
        ? `Completed ${tp.done} of ${tp.total} lessons and activities` : `Пройдено ${tp.done} из ${tp.total} уроков и работ` }))),
    el("div", { class: "prof-list" },
      el("button", { class: "prof-item", onclick: () => { close(); SP.askName(false); } }, SP.icon("user"), el("div", null, el("b", { text: "Изменить имя" }), el("small", { text: "как к тебе обращаться" }))),
      el("button", { class: "prof-item", onclick: () => { close(); SP.app.go("progress"); } }, SP.icon("check"), el("div", null, el("b", { text: "Прогресс" }), el("small", { translate: "no", text: SP.courseText.english ? "results by subject" : "результаты по всем предметам" }))),
      el("button", { class: "prof-item", translate: "no", onclick: () => { close(); SP.replayTours(); } },
        SP.icon("replay"), el("div", null, el("b", { text: SP.courseText.english ? "Tours with Innokenty" : "Экскурсии с Иннокентием" }),
          el("small", { text: SP.courseText.english ? "replay an introduction" : "ещё раз познакомиться с разделом" }))),
      el("button", { class: "prof-item danger", onclick: () => { close(); SP.confirmReset(); } }, SP.icon("cross"), el("div", null, el("b", { text: "Сбросить прогресс" }), el("small", { text: "удалить всё и начать сначала" })))));
  const close = SP.modal("Профиль", body, { width: 460, icon: SP.subjectIcon("user", "#4c5fd5", "ico-s") });
};
// Экскурсии доступны и тем, кто прошёл знакомство до появления озвучки.
SP.replayTours = function () {
  const en = SP.courseText.english;
  const labels = en ? ["Main menu", "Core curriculum", "Reference", "Globe"] : ["Главное меню", "Базовый курс", "Справочник", "Глобус"];
  const list = el("div", { class: "prof-list", translate: "no" },
    ["menu", "basic", "ref", "globe"].map((id, i) => el("button", {
      class: "prof-item", "data-tour": id, onclick: () => {
        close();
        if (id !== "menu") SP.app.go(id);
        SP.inno.tour(id);
      },
    }, SP.icon("replay"), el("b", { text: labels[i] }))));
  const close = SP.modal(en ? "Tours with Innokenty" : "Экскурсии с Иннокентием", list, { width: 420 });
};
SP.resetAll = function () {
  // Сброс результатов не должен неожиданно включать музыку или менять её громкость.
  const { music, effects, track, voice } = SP.audio;
  SP.store.data = { v: 1, user: { name: "", tours: {}, celebrated: {} }, lessons: {}, games: {}, settings: { audio: { music, effects, track, voice } } };
  SP.store.save();
  SP.app.stack = [];
  SP.app.go("menu");
};
SP.confirmReset = function () {
  const close = SP.modal("Сбросить весь прогресс?", el("div", null,
    el("p", { text: "Будут удалены результаты уроков, контрольных и экзаменов, прогресс в играх, имя и пройденные знакомства с Иннокентием. Отменить это действие нельзя." }),
    el("div", { style: { display: "flex", gap: "10px", justifyContent: "flex-end", marginTop: "16px" } },
      el("button", { class: "btn small ghost", text: "Отмена", onclick: () => close() }),
      el("button", { class: "btn small primary danger", text: "Сбросить всё", onclick: () => { close(); SP.resetAll(); } }))), { width: 500 });
};

/* ---------------- Страница «Прогресс» ---------------- */
SP.pages.progress = function (params = {}) {
  const higher = !!params.higher;
  const tp = higher ? SP.higher.progress() : SP.totalProgress();
  const subjects = higher ? [...SP.higher.entries.values()].filter(e => {
    const p = SP.higher.progress([e]);
    return p.done || p.fail;
  }).map(e => SP.higher.subject(e.id)) : SP.subjects;
  let fail = 0; for (const s of subjects) fail += SP.subjectProgress(s).fail;
  const list = el("div", { class: "prog-list" });
  for (const s of subjects) {
    const p = SP.subjectProgress(s);
    const done = s.lessons.filter(l => SP.store.status(l.key));
    const body = el("div", { class: "prog-body" }, done.length ? done.map(l => {
      const r = SP.store.get(l.key);
      return el("button", { class: "prog-row " + r.status, onclick: () => {
        if (higher) SP.app.stack.push({ page: "subject", params: { id: s.id, focus: l.section } });
        SP.app.go(l.exam ? "exam" : "lesson", { key: l.key });
      } },
        el("span", { class: "mk", text: r.status === "done" ? "✓" : "✕" }),
        el("span", { class: "pt", text: l.exam ? SP.examTitle(l) : SP.courseText.title(l) }),
        el("span", { class: "ps", text: l.section }),
        el("span", { class: "sc", text: r.max ? `${r.score}/${r.max}` : "" }),
        el("span", { class: "dt", text: r.date ? new Date(r.date).toLocaleDateString(SP.i18n.locale) : "" }));
    }) : el("p", { class: "whint", translate: "no", text: SP.courseText.english ? "No results yet." : "Результатов пока нет." }));
    const card = el("div", { class: "card prog-card" + (done.length ? "" : " empty") },
      el("button", { class: "prog-top", onclick: () => card.classList.toggle("open") },
        SP.subjectIcon(s.icon, s.color, "ico-s"),
        el("div", null, el("b", { text: s.title }), el("small", null,
          higher ? null : [el("span", { text: SP.courseText.english ? SP.courseText.grade(s.grades) : s.grades }), " · "], el("span", { text: s.group }))),
        el("div", { class: "pbar" }, el("i", { class: "g", style: { width: p.done / p.total * 100 + "%" } }), el("i", { class: "r", style: { width: p.fail / p.total * 100 + "%" } })),
        el("span", { class: "n", text: `${p.done} / ${p.total}` }), el("span", { class: "chev", text: "▾" })),
      body);
    list.append(card);
  }
  return el("div", { class: "page" },
    SP.topbar("<b>Прогресс</b>"),
    el("div", { class: "wrap" },
      el("div", { class: "page-head" }, el("h1", { text: "Мой прогресс" }), el("p", { text: "Все пройденные уроки, контрольные и экзамены. Нажми на предмет, чтобы раскрыть список, а на урок — чтобы открыть его." })),
      el("div", { class: "tabs" }, ["Базовый курс", "Высший курс"].map((text, i) =>
        el("button", { class: "tab" + (higher === !!i ? " active" : ""), text, onclick: () => {
          params.higher = !!i; SP.app.render();
        } }))),
      el("div", { class: "prog-sum" },
        el("div", null, el("b", { text: tp.done }), el("small", { translate: "no", text: SP.courseText.english ? "completed" : "пройдено" })),
        el("div", { class: "bad" }, el("b", { text: fail }), el("small", { translate: "no", text: SP.courseText.english ? "needs review" : "стоит повторить" })),
        el("div", null, el("b", { text: tp.total - tp.done - fail }), el("small", { text: "ещё впереди" })),
        el("div", null, el("b", { text: Math.round(tp.done / tp.total * 100) + "%" }), el("small", { text: higher ? SP.higher.tr("Высшего курса", "of higher education") : "Базового курса" }))),
      higher && !subjects.length && el("p", { class: "whint", text: SP.higher.tr("Здесь появятся предметы с результатами заданий.", "Subjects will appear here after you complete exercises.") }),
      list));
};

/* ---------------- Статистика по курсам (выпадает из счётчика) ---------------- */
SP.courseStats = function () {
  return SP.MENU.filter(m => m.id !== "modes").map(m => {
    if (m.id === "basic") { const t = SP.totalProgress(); return { t: m.t, color: m.color, done: t.done, total: t.total }; }
    if (m.id === "higher") return { t: m.t, color: m.color, ...SP.higher.progress() };
    return { t: m.t, color: m.color, done: 0, total: 0, soon: true };
  });
};
SP.combinedProgress = (stats = SP.courseStats()) => stats.reduce((sum, p) =>
  ({ done: sum.done + p.done, total: sum.total + p.total }), { done: 0, total: 0 });
SP.statsChip = function () {
  const stats = SP.courseStats(), tp = SP.combinedProgress(stats);
  const panel = el("div", { class: "stats-drop" }, stats.map(c => el("div", { class: "sd-row" + (c.soon ? " later" : "") },
    el("i", { style: { background: c.color } }), el("span", { text: c.t }),
    el("b", { text: c.soon ? "скоро" : `${c.done} / ${c.total}` }),
    el("div", { class: "sd-bar" }, el("div", { style: { width: c.total ? c.done / c.total * 100 + "%" : "0", background: c.color } })))));
  const chip = el("button", { class: "chip", "data-chip": "stats", title: SP.courseText.english ? "Completed lessons and activities · View progress by course" : "Пройденные уроки и работы · нажми, чтобы увидеть статистику по курсам" },
    SP.icon("check"), `${tp.done} / ${tp.total}`, el("span", { class: "chev", text: "▾" }));
  return SP.menuDropdown("stats", chip, panel);
};
