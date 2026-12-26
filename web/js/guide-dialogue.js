"use strict";

SP.courseGuide = function (section) {
  const guide = SP.guides[section], professor = section === "higher";
  const prefix = professor ? "p" : "v";
  const en = SP.i18n.language === "en";
  const t = (ru, english) => en ? english : ru;
  const lines = SP.guideLines[SP.i18n.language][prefix];
  const topics = [
    [16,"Математика","Mathematics"], [18,"Статистика","Statistics"],
    [27,"Информатика","Computer science"], [30,"Физика","Physics"],
    [41,"Астрономия","Astronomy"], [57,"Физика","Physics"],
    [64,"Химия","Chemistry"], [72,"Биология","Biology"],
    [78,"Анатомия","Anatomy"], [82,"Биология","Biology"],
    [92,"Науки о Земле","Earth science"], [94,"Экономика","Economics"],
    [95,"Методы исследования","Research methods"], [96,"Психология","Psychology"],
    [98,"Лингвистика","Linguistics"],
    [99,"Искусство","Art"], [100,"Музыка","Music"],
    [101,"Литература","Literature"], [102,"История","History"]
  ];
  const name = en ? guide.en : guide.name;
  const user = SP.store.data.user;
  const tours = user.tours ||= {};
  const tourKey = section + "Guide";
  const actor = el("button", {
    class: "guide-corner gm-trigger gm-lipsync", type: "button", translate: "no",
    "aria-label": name, "aria-expanded": "false",
    onclick: () => { if (!tours[tourKey]) { if (!bubble) start(); } else nextStory(); }
  }, SP.guideMotion(guide));
  const history = [];
  let bubble, delay, stage, motion;
  const anchor = el("span", {class:"guide-corner", hidden:true});
  const button = (label, action, style = "") =>
    el("button", {type:"button", class:"btn small " + style, text:label, onclick:action});

  function stopMotion() {
    if (!motion) return;
    motion.onfinish = null;
    motion.cancel();
    motion = null;
  }
  // The dialog lives in the top layer. Measure both placements and animate
  // just the transform, keeping the resting position under stylesheet control.
  function moveFrom(from, duration, done) {
    stopMotion();
    if (!from?.width || !actor.animate || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      done?.();
      return;
    }
    const to = actor.getBoundingClientRect();
    if (!to.width) { done?.(); return; }
    const offset = `translate(${from.left - to.left}px, ${from.top - to.top}px) scale(${from.width / to.width})`;
    motion = actor.animate([{ transform: offset }, { transform: "none" }], {
      duration, easing: "cubic-bezier(.36, 0, .18, 1)"
    });
    motion.onfinish = () => { motion = null; done?.(); };
  }

  function layout() {
    if (!bubble) return;
    let {x, y, width, height} = actor.getBoundingClientRect();
    bubble.style.maxWidth = Math.min(stage ? 420 : 330, innerWidth - 24) + "px";
    if (stage) {
      width = Math.min(220, innerHeight * .36);
      x = Math.round(innerWidth * .62 - width / 2);
      if (x < 296) {
        // On very narrow screens keep both the answers and the character visible.
        width = Math.max(50, Math.min(width, (innerHeight - bubble.offsetHeight - 38) / 1.7));
        x = Math.round((innerWidth - width) / 2);
        y = Math.round(innerHeight - width * 1.7 - 12);
      } else {
        bubble.style.maxWidth = Math.min(420, x - 26) + "px";
        y = Math.round(innerHeight * .5 - width * .85);
      }
      height = width * 1.7;
      Object.assign(actor.style, {width:width+"px", left:x+"px", top:y+"px"});
    }
    SP.inno.positionDialogue(bubble, x, y, width, height);
  }
  const observer = new ResizeObserver(layout);
  window.addEventListener("resize", layout);
  function close(restoreFocus = true) {
    clearTimeout(delay);
    if (!bubble) return;
    SP.audio.stopVoice();
    const restore = bubble.contains(document.activeElement);
    observer.disconnect();
    bubble.remove();
    bubble = null;
    actor.classList.remove("is-greeting");
    actor.setAttribute("aria-expanded", "false");
    if (restoreFocus && restore && actor.isConnected) actor.focus({preventScroll:true});
  }
  function show(index, controls, greeting = false, from) {
    close(false);
    actor.classList.toggle("is-greeting", greeting && index === 0);
    actor.setAttribute("aria-expanded","true");
    const play = () => SP.audio.say(prefix + index, actor);
    const heading = el("div", {class:"ib-name"}, el("span", {text:name}),
      SP.audio.voice > 0 && el("button", {type:"button", class:"ib-replay",
        "aria-label":t("Повторить реплику","Play again"), onclick:play}, SP.icon("replay")));
    const text = el("div", {class:"ib-text", "aria-live":"polite", text:lines[index]});
    if (!greeting && professor) {
      const topic = topics.find(([end]) => index <= end);
      text.prepend(el("strong", {text:t(topic[1], topic[2]) + ". "}));
    }
    if (greeting && !index) {
      const start = lines[index].toLowerCase().indexOf(name.toLowerCase());
      if (start >= 0) text.replaceChildren(lines[index].slice(0,start),
        el("strong", {text:lines[index].slice(start,start+name.length)}), lines[index].slice(start+name.length));
    }
    bubble = el("div", {class:"inno-bubble gm-bubble" + (greeting ? " big" : ""),
      role:"dialog", "aria-label":name, translate:"no"},
      heading, text,
      el("div", {class:"ib-btns"}, controls));
    if (from) bubble.classList.add("gm-wait");
    if (greeting) stage.prepend(bubble);
    else document.body.append(bubble);
    layout();
    observer.observe(bubble);
    moveFrom(from, 700, () => {
      bubble.classList.remove("gm-wait");
      play();
      if (greeting) bubble.querySelector(".primary, .gm-answer")?.focus({preventScroll:true});
    });
  }

  // The six extra lines follow the story deck. Two are alternate replies.
  const extra = lines.length - 6;
  function leaveStage() {
    if (!stage) return;
    stage.close();
    for (const prop of ["width", "left", "top"]) actor.style.removeProperty(prop);
    anchor.replaceWith(actor);
    actor.disabled = false;
    stage.remove();
    stage = null;
  }
  function finish() {
    const from = actor.getBoundingClientRect();
    stopMotion();
    tours[tourKey] = true;
    SP.store.save();
    close(false);
    leaveStage();
    moveFrom(from, 900);
    actor.focus({preventScroll:true});
  }
  function introduction(step, from) {
    const sequence = [0, 1, extra, extra + 1, null, extra + 4, extra + 5, 2];
    const controls = [];
    if (step) controls.push(button(t("← Назад", "← Back"), () => {
      history.pop();
      introduction(step - 1);
    }, "ghost"));
    const advance = answer => {
      history.push(answer);
      introduction(step + 1);
    };
    if (step === 3) {
      const answers = professor
        ? [t("В открытой", "Uncovered"), t("Под блюдцем", "Covered")]
        : [t("Первое", "First"), t("Второе", "Second")];
      answers.forEach((text, i) => controls.push(button(text, () => advance(extra + 2 + i), "gm-answer")));
    } else if (step === sequence.length - 1) {
      controls.push(button(t("Начнём!", "Let's go!"), finish, "primary"));
    } else {
      controls.push(button(t("Далее →", "Next →"), () => advance(), "primary"));
    }
    if (step < sequence.length - 1)
      controls.push(el("button", {type:"button", class:"ib-skip", text:t("пропустить","Skip"), onclick:finish}));
    show(sequence[step] ?? history[step - 1], controls, true, from);
  }
  function start() {
    if (!actor.isConnected || bubble || tours[tourKey]) return;
    if (document.querySelector(".modal-bg, dialog[open], .sound-wrap.open")) {
      delay = setTimeout(start, 500);
      return;
    }
    stage = el("dialog", {class:"gm-stage", "aria-label":name, translate:"no",
      oncancel: e => { e.preventDefault(); finish(); }});
    const from = actor.getBoundingClientRect();
    actor.replaceWith(anchor);
    actor.disabled = true;
    stage.append(actor);
    document.body.append(stage);
    stage.showModal();
    introduction(0, from);
  }
  function nextStory() {
    stopMotion();
    const decks = user.guideDecks ||= {};
    const valid = new Set(Array.from({length:extra - 3}, (_,i) => i + 3));
    let deck = decks[section];
    // Merge new lines into an unfinished round without repeating played ones.
    if (!professor && !decks.modesExpanded && extra === 103) {
      if (Array.isArray(deck) && deck.length && deck.every(i => valid.has(i) && i < 27))
        deck = decks[section] = shuffle([...deck, ...[...valid].filter(i => i >= 27)]);
      decks.modesExpanded = true;
    }
    if (!Array.isArray(deck) || !deck.length || deck.some(i => !valid.has(i)))
      deck = decks[section] = shuffle([...valid]);
    const index = deck.pop();
    SP.store.save();
    show(index, [
      button(professor ? t("Ещё факт","Another fact") : t("Ещё!","Another one!"), nextStory),
      button(t("Спасибо!", "Thanks!"), close, "ghost")
    ]);
  }
  function outside(e) {
    if (!bubble || stage || actor.contains(e.target) || bubble.contains(e.target)) return;
    close();
  }
  function escape(e) {
    if (bubble && e.key === "Escape" && (stage || !document.querySelector(".modal-bg, dialog[open]"))) {
      e.stopPropagation();
      e.preventDefault();
      if (!tours[tourKey]) finish(); else close();
    }
  }
  document.addEventListener("pointerdown", outside, true);
  document.addEventListener("keydown", escape, true);
  if (!tours[tourKey]) delay = setTimeout(start, 600);
  SP.onLeave(() => {
    stopMotion();
    window.removeEventListener("resize", layout);
    document.removeEventListener("pointerdown", outside, true);
    document.removeEventListener("keydown", escape, true);
    close(false);
    leaveStage();
  });
  return actor;
};
