/* Reviewed school pathways. Lesson IDs are permanent, grade and position
   are curriculum decisions. Build reviews only after all moves are complete. */
"use strict";
SP.sequence = (() => {
  const local = (ru, en) => SP.courseText.english ? en : ru;
  function arrange(s) {
    const plan = SP.schoolPlan[s.id];
    if (!plan) return;
    const sections = s.parts.flatMap(p => p.sections);
    const home = new Map(), entries = new Map(), targets = new Map();
    const planned = new Map(), rank = new Map();
    for (const section of sections) for (const l of section.lessons) {
      const lead = SP.schoolLeads[s.id]?.[l.id];
      if (lead && l.lead) {
        l.leadEn = lead;
      }
      // Review tabs and practice cards use the original strings as keys.
      // Scope the reviewed text to the subject so it also wins over late
      // additions to the common dictionary when switching languages.
      const glossary = (SP.schoolEnglish[s.id] ||= Object.create(null));
      const title = courseTitleCorrections.get(l.title);
      if (title) glossary[l.title] = window.SPECTRUM_EN[l.title] = title;
      if (l.leadEn && l.lead) glossary[l.lead] = l.leadEn;
      home.set(l.id, section);
      entries.set(l.id, l);
    }
    for (const [anchor, controlKey, row, title] of plan) {
      const section = home.get(anchor);
      if (!section) { console.warn("Missing section anchor", s.id, anchor); continue; }
      if (title) section.title = title;
      if (controlKey) {
        section.ctrlKeyAs = controlKey;
        section.id = controlKey.split(".ctrl-")[1];
      }
      rank.set(section, rank.size);
      const list = [];
      planned.set(section, list);
      let grade;
      for (const id of row.split(" ")) {
        if (/^\d+$/.test(id)) { grade = id; continue; }
        const lesson = entries.get(id);
        if (!lesson || targets.has(id)) { console.warn("Check curriculum ID", s.id, id); continue; }
        lesson.grade = grade;
        targets.set(id, section);
        list.push(lesson);
      }
    }
    // Preserve extensions, including those anchored to a lesson that moved
    // to another section. A chain of new lessons can refer to an earlier one.
    for (const l of entries.values()) {
      if (targets.has(l.id)) continue;
      const anchor = l.beforeId || l.afterId, section = targets.get(anchor) || home.get(l.id);
      if (!planned.has(section)) planned.set(section, []);
      const list = planned.get(section);
      let index = list.findIndex(x => x.id === anchor);
      if (index >= 0 && l.afterId) {
        index++;
        while (list[index]?.afterId === anchor) index++;
      } else if (index < 0) {
        if (anchor) console.warn("Missing lesson anchor", s.id, l.id, anchor);
        index = list.findIndex(x => Number(x.grade) > Number(l.grade));
        if (index < 0) index = list.length;
      }
      list.splice(index, 0, l);
      targets.set(l.id, section);
    }
    for (const [sec, list] of planned) sec.lessons = list;
    for (const part of s.parts) part.sections.sort((a,b) => (rank.get(a) ?? Infinity) - (rank.get(b) ?? Infinity));
  }
  // Following the suggested path is optional. For a mixed-grade section its
  // review belongs after the last grade it covers. The general practice bank
  // and timed exams remain available separately for unrestricted rehearsal.
  function path(s, grade) {
    if (s.higher) return s.lessons;
    const lastGrade = l => SP.gradeRange(l.grade)[1];
    const stage = l => l.id === "pr-final" ? 4 : l.moduleReview ? 1 : l.practice ? 3 : l.control ? 2 : 0;
    return s.lessons.filter(l => !l.exam && (!l.practice || l.id === "pr-final" || l.id.startsWith("pr-grade-"))
      && (!grade || (l.id !== "pr-final" && lastGrade(l) === grade)))
      .sort((a,b) => lastGrade(a) - lastGrade(b) || stage(a) - stage(b));
  }
  function visit(l, replaceReader) {
    if (replaceReader) {
      const stack = SP.app.stack;
      while (stack.length > 1 && ["lesson","tasks","result"].includes(stack[stack.length-1].page)) stack.pop();
    }
    const parent = SP.app.current();
    if (parent?.page === "subject" && parent.params.id === l.subject.id) {
      parent.params.part = Math.max(0,l.subject.parts.findIndex(p => p.sections.some(sec => sec.lessons.includes(l))));
      parent.params.topicKey = l.key;
      parent.params.focus = l.section;
      if (parent.params.grade && SP.gradeRange(l.grade)[1] !== parent.params.grade) parent.params.grade = null;
    }
    SP.app.go("lesson", { key: l.key });
  }
  function routeButton(l, label, replaceReader = false) {
    return el("button", {type:"button", class:"route-step", translate:"no", onclick:()=>visit(l,replaceReader)},
      el("span", {text:label}), el("b", {text:SP.courseText.title(l)}), el("span", {"aria-hidden":"true", text:"→"}));
  }
  function start(s, grade, current) {
    const next = path(s, grade).find(l => current.has(l) && SP.store.status(l.key) !== "done");
    if (!next) return null;
    const label = SP.store.status(next.key) === "fail" ? local("Повторить","Review") :
      local("По порядку","Study in order");
    return routeButton(next,label + " · " + SP.courseText.grade(String(SP.gradeRange(next.grade)[1])));
  }
  function next(l) {
    const set = path(l.subject);
    const i = set.findIndex(item => item.key === l.key);
    if (i < 0 || !set[i+1]) return null;
    const to = set[i+1];
    return routeButton(to, local("Далее","Next") + (l.subject.higher ? "" :
      " · " + SP.courseText.grade(String(SP.gradeRange(to.grade)[1]))),true);
  }
  function review(l) {
    if (l.subject.higher || l.exam || l.trainer) return null;
    const active = new Set(l.reviewIds || []);
    const topics = l.subject.lessons.filter(x => active.has(x.id));
    if (!topics.length) return null;
    return el("details",{class:"route-review",translate:"no"},
      el("summary",{text:local("Вернуться к темам этой работы","Revisit the topics in this test")}),
      topics.map(x=>routeButton(x,local("Урок ","Lesson ")+x.num)));
  }
  return { arrange, path, start, next, review, visit };
})();
