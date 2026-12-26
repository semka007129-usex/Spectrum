"use strict";

(() => {
  const groups = {
    primary: [1,2,3,4], junior: [5,6], middle: [7,8,9], senior: [10,11], higher: [12],
    mix: Array.from({length:12}, (_,i)=>i+1)
  };
  function bestFor(mode) {
    const n = SP.store.data.games.flight?.records?.[mode];
    return Number.isSafeInteger(n) && n > 0 ? n : 0;
  }
  SP.flightBest = () => Math.max(...Object.keys(groups).map(bestFor));

  function landscape() {
    return el("div", {class:"nf-sky", "aria-hidden":"true"},
      el("div", {class:"nf-moon"}),
      el("div", {class:"nf-stars"}), el("div", {class:"nf-stars nf-near"}),
      el("div", {class:"nf-horizon", html:`<svg viewBox="0 0 1000 220" preserveAspectRatio="none">
        <circle cx="786" cy="112" r="63" fill="#ffdeaa" opacity=".8"/>
        <path fill="#f3c4ba" opacity=".66" d="M0 94h1000v4H0zM645 76h242l-20 4H680zM69 70h210l60 5H35z"/>
        <path fill="#856da0" d="M0 41l78 45 63-14 125 61 47-27 56 13 76-35 45 24 97-40 107 48 59-6 44 21 117-74 26 10 60-47v200H0Z"/>
        <path fill="#4a4980" d="M0 116l90-55 179 93 57-21 73 12 77-46 127 64 69-22 122 22 109-65 29 5 68-30v147H0Z"/>
        <path fill="#313764" d="M0 91l93 37 36-8 71 42 160 19 107-38 141 41 59-5 63 15 90-38 72-1 75-44 33 12v97H0Z"/>
        <path fill="#1e284d" d="M0 138l72 21 58 26 99 5 103 30H0ZM1000 134l-70 40-57-4-95 34-111 16h333Z"/>
      </svg>`}));
  }

  SP.pages.flight = function () {
    const en = SP.i18n.language === "en";
    const text = (ru,eng) => en ? eng : ru;
    const title = text("Числовой истребитель","Number Fighter");
    const games = SP.store.data.games;
    const names = {primary:text("1–4 класс","Grades 1–4"), junior:text("5–6 класс","Grades 5–6"),
      middle:text("7–9 класс","Grades 7–9"), senior:text("10–11 класс","Grades 10–11"),
      higher:text("Высшая математика","Higher mathematics"),
      mix:text("Всё сразу","All levels")};
    let mode = Object.keys(groups).includes(games.flight?.mode) ? games.flight.mode : "mix";
    let best = bestFor(mode), score = 0, streak = 0, lives = 3;
    let gradeQueue = [], phase = "ready", targets = [], shots = [];
    let clock = 0, nextWave = 0, cooldown = 0, messageUntil = 0, closeDialog, newBest;
    let px = .5, py = .83, pointer = null, speed = 0, answer;
    const keys = new Set();

    const problem = el("strong", {class:"nf-problem","aria-live":"polite", text:title});
    const level = el("span", {class:"nf-level"});
    const hearts = el("span", {class:"nf-hearts",role:"img"}, Array.from({length:3},()=>el("i",{"aria-hidden":"true",text:"♥"})));
    const hits = el("b"), series = el("b"), record = el("b");
    const pilot = el("div", {class:"nf-pilot","aria-hidden":"true"},
      el("i"), el("i"), el("img", {src:"img/number-jet.svg", alt:""}));
    const guide = el("div", {class:"nf-guide"});
    const actors = el("div", {class:"nf-actors"});
    const alert = el("span", {class:"nf-alert", role:"status"});
    const overlay = el("div", {class:"nf-overlay"});
    const field = el("div", {class:"nf-field", tabindex:"0", "aria-label":title},
      landscape(), guide, pilot, actors, alert, overlay);
    const pause = el("button", {class:"btn small", translate:"no", onclick:()=>togglePause()});
    const reset = el("button",{class:"btn small nf-reset",onclick:confirmReset},SP.icon("replay"),text("Сброс","Reset"));
    const page = el("div", {class:"page nf-page"},
      SP.topbar(text("Режимы","Game modes") + " › <b>" + title + "</b>",null,
        el("div",{class:"nf-tools",translate:"no"},pause,reset)),
      el("main", {class:"nf-main",translate:"no"},
        el("div", {class:"nf-equation"},level,problem),
        field,
        el("div", {class:"nf-status"},
          el("span", {class:"nf-lives"},text("Жизни","Lives"),hearts),
          el("span",null,text("Сбито","Hits"),hits), el("span",null,text("Серия","Streak"),series),
          el("span",null,text("Рекорд","Best"),record))));
    const choose = el("div", {class:"nf-levels",role:"group","aria-label":text("Сложность","Difficulty")},
      Object.keys(groups).map(id=>el("button",{text:names[id],"data-level":id,onclick:()=>pick(id)})));
    function pick(id) {
      field.dataset.mode = mode = id;
      best = bestFor(id);
      for (const button of choose.children) button.setAttribute("aria-pressed",button.dataset.level === id);
      hud();
    }
    const start = el("button",{class:"btn primary",onclick:()=>resume()},SP.icon("play"),text("Взлететь","Take off"));
    const help = el("div",{class:"nf-help"},
      el("h2",{text:text("Сбей верный ответ","Shoot the right answer")}),
      el("p",{text:text("Веди самолёт мышью. Стреляй левой кнопкой, удерживай для очереди.","Move with the mouse. Left-click to shoot or hold for a burst.")}),
      el("p",{text:text("Неверное попадание или пропуск верного ответа стоит одной жизни. После третьей ошибки сравним счёт с рекордом.","A wrong hit or a missed answer costs one life. After three mistakes, your score counts towards your record.")}),
      choose, el("div",{class:"nf-launch"},start),
      el("small",{text:text("Также можно играть стрелками и пробелом или вести пальцем.","You can also use the arrow keys and Space or drag on a touch screen.")}));
    overlay.append(help);
    pause.hidden = true;

    function save() {
      if (games.flight?.mode === mode && bestFor(mode) === best) return;
      games.flight = {mode,records:{...games.flight?.records,[mode]:best}};
      SP.store.save();
    }
    function hud() {
      hits.textContent = score;
      series.textContent = streak;
      record.textContent = best;
      hearts.setAttribute("aria-label",lives+" / 3");
      [...hearts.children].forEach((item,i)=>item.classList.toggle("empty",i>=lives));
    }
    function confirmReset() {
      if (closeDialog || phase === "down") return;
      pauseGame();
      const cancel = el("button",{class:"btn small",onclick:()=>closeDialog()},text("Отмена","Cancel"));
      page.inert = true;
      closeDialog = SP.modal(text("Сбросить прогресс истребителя?","Reset Number Fighter?"),
        el("div",{translate:"no"},
          el("p",{text:text("Текущий полёт завершится. Рекорды всех шести режимов будут удалены. Другие игры и уроки сохранятся.",
            "This ends the current flight and clears all six records. Other games and lessons will keep their progress.")}),
          el("div",{class:"nf-tools"},cancel,el("button",{class:"btn small primary danger nf-confirm",onclick:()=>{
            closeDialog();
            delete games.flight;
            SP.store.save();
            SP.app.render();
          }},text("Сбросить","Reset")))),{width:460,onClose:()=>{
          closeDialog = null;
          page.inert = false;
          reset.focus({preventScroll:true});
        }});
      cancel.focus();
    }
    function announce(msg, kind, seconds) {
      alert.textContent = msg;
      alert.className = "nf-alert " + kind;
      messageUntil = clock + seconds;
    }
    function damage(msg) {
      streak = 0;
      lives--;
      announce(msg + "  −1 ♥","bad",1.24);
      SP.gameSound("shield");
      pilot.classList.remove("nf-hit");
      void pilot.offsetWidth;
      pilot.classList.add("nf-hit");
      hud();
      if (!lives) {
        phase = "down";
        newBest = score > best;
        if (newBest) { best = score; save(); hud(); }
        pointer = null;
        keys.clear();
        pause.hidden = true;
        reset.disabled = true;
        guide.hidden = true;
        pilot.classList.add("nf-down");
      }
    }
    function results() {
      phase = "over";
      loop.pause(true);
      reset.disabled = false;
      actors.replaceChildren();
      alert.textContent = "";
      const again = el("button",{class:"btn primary nf-again",onclick:()=>{
        score = streak = clock = cooldown = messageUntil = 0;
        lives = 3;
        gradeQueue = [];
        guide.hidden = false;
        pilot.classList.remove("nf-hit","nf-down");
        px = .5;
        py = .83;
        placePilot();
        hud();
        phase = "ready";
        resume();
      }},SP.icon("replay"),text("Ещё раз","Fly again"));
      overlay.replaceChildren(el("div",{class:"nf-help nf-results"},
        el("h2",{text:newBest ? text("Новый рекорд!","New record!") : text("Полёт завершён","Flight over")}),
        el("p",{text:names[mode]}),
        el("strong",{text:text("Сбито","Hits")+" · "+score+"   /   "+text("Рекорд","Best")+" · "+best}),
        el("p",{text:text("Верный ответ","Correct answer")+" · "+answer}),
        el("div",{class:"nf-launch"},again,el("button",{class:"btn",text:text("Выбор режима","Choose mode"),onclick:()=>SP.app.render()}))));
      overlay.hidden = false;
      again.focus({preventScroll:true});
    }
    function wave() {
      actors.replaceChildren();
      shots = [];
      nextWave = 0;
      if (!gradeQueue.length) gradeQueue = shuffle(groups[mode]);
      const grade = gradeQueue.pop();
      const task = SP.flightMath(grade,en);
      problem.textContent = task.question;
      problem.classList.toggle("long",task.question.length > 21);
      level.textContent = grade === 12 ? names.higher : text(grade + " класс","Grade " + grade);
      answer = task.answers[0];
      // Все четыре числа доступны в начале волны. Сложные примеры падают медленнее.
      speed = 1 / (8 + grade * .85);
      const offsets = shuffle([0,.021,.042,.063]);
      targets = shuffle(task.answers).map((value,i)=>{
        const x = (i + .5) / 4;
        const y = -.04 - offsets[i];
        const node = el("div",{class:"nf-target", text:value, style:{left:x*100+"%",top:y*100+"%"}});
        actors.append(node);
        return {node,x,y,prevY:y,value,live:true};
      });
    }
    function finish(hit) {
      if (hit) {
        score++;
        streak++;
        announce(text("Верно","Correct") + "  ·  " + answer,"ok",.85);
        SP.gameSound("target");
        hud();
      } else {
        damage(text("Упущен ответ ","Missed ") + answer);
      }
      nextWave = clock + (hit ? .9 : 1.45);
      for (const t of targets) if (t.live) t.node.classList.add("nf-fade");
      for (const b of shots) b.node.remove();
      shots = [];
    }
    function placePilot() {
      pilot.style.left = guide.style.left = px*100 + "%";
      pilot.style.top = guide.style.height = py*100 + "%";
    }
    function shoot() {
      if (nextWave || clock < cooldown) return;
      cooldown = clock + .22;
      const node = el("i", {class:"nf-shot",style:{left:px*100+"%",top:py*100+"%"}});
      actors.append(node);
      shots.push({node,x:px,y:py});
      SP.gameSound("blaster");
    }

    // Координаты в долях поля сохраняются при изменении размера окна.
    // Пересекаем весь путь снаряда за кадр, чтобы не пропускать цели при низкой частоте кадров.
    function step(_,dt) {
      if (phase === "down") {
        clock += dt;
        if (clock >= messageUntil) results();
        return;
      }
      if (phase !== "play") return;
      clock += dt;
      if (messageUntil && clock >= messageUntil) { alert.textContent = ""; messageUntil = 0; }
      if (keys.size) {
        px = clamp(px + (keys.has("ArrowRight") - keys.has("ArrowLeft")) * dt * .64,.075,.925);
        py = clamp(py + (keys.has("ArrowDown") - keys.has("ArrowUp")) * dt * .7,.43,.86);
        placePilot();
      }
      if (nextWave) {
        if (clock < nextWave) return;
        wave();
      }
      if (pointer !== null || keys.has("Space")) shoot();
      for (const t of targets) {
        if (!t.live) continue;
        // Быстрый вход сверху одинаков для всех классов, затем темп зависит от задачи.
        t.prevY = t.y;
        t.y += (t.y < .065 ? .28 : speed) * dt;
        t.node.style.top = t.y*100 + "%";
        if (t.y > 1 + halfH) {
          t.live = false;
          t.node.remove();
          if (t.value === answer) { finish(false); return; }
        }
      }
      for (let n=shots.length-1;n>=0;n--) {
        const b = shots[n], prevY = b.y;
        b.y -= dt * 1.85;
        b.node.style.top = b.y*100 + "%";
        const t = targets.find(t => t.live && prevY >= 0 && t.y + halfH >= 0 && Math.abs(t.x-b.x)<=halfW &&
          t.y + halfH >= b.y && t.prevY - halfH <= prevY);
        if (!t && b.y > -.04) continue;
        b.node.remove();
        shots.splice(n,1);
        if (!t) continue;
        t.live = false;
        if (t.value === answer) {
          t.node.classList.add("nf-correct");
          finish(true);
          return;
        }
        t.node.classList.add("nf-wrong");
        damage(text("Ошибка","Wrong hit"));
        if (!lives) return;
      }
    }
    let halfW, halfH;
    function resize() {
      const w = field.clientWidth, h = field.clientHeight;
      const width = Math.min(108, w * .215), height = clamp(h*.091,38,58);
      halfW = width / (2*w);
      halfH = height / (2*h);
      field.style.setProperty("--target-w",width+"px");
      field.style.setProperty("--target-h",height+"px");
    }
    function steer(e) {
      if (phase !== "play" || !e.isPrimary || (pointer !== null && e.pointerId !== pointer)) return;
      const rect = field.getBoundingClientRect();
      px = clamp((e.clientX-rect.left)/rect.width,.075,.925);
      py = clamp((e.clientY-rect.top)/rect.height,.43,.86);
      placePilot();
    }
    field.addEventListener("pointermove",steer);
    field.addEventListener("pointerdown",e=>{
      if (phase !== "play" || e.button !== 0 || !e.isPrimary) return;
      e.preventDefault();
      field.focus({preventScroll:true});
      field.setPointerCapture(e.pointerId);
      pointer = e.pointerId;
      steer(e);
      shoot();
    });
    for (const event of ["pointerup","pointercancel","lostpointercapture"]) {
      field.addEventListener(event,e=>{ if (e.pointerId === pointer) pointer = null; });
    }
    const loop = SP.loop(field,step);
    loop.pause(true);
    function resume() {
      resize();
      if (phase === "ready") {
        save();
        wave();
      }
      phase = "play";
      pause.hidden = false;
      pause.replaceChildren(SP.icon("pause"),text("Пауза","Pause"));
      overlay.hidden = true;
      field.focus({preventScroll:true});
      loop.pause(false);
    }
    function pauseGame() {
      if (phase !== "play") return;
      phase = "paused";
      pointer = null;
      keys.clear();
      loop.pause(true);
      pause.replaceChildren(SP.icon("play"),text("Продолжить","Resume"));
      const play = el("button",{class:"btn primary",onclick:resume},SP.icon("play"),text("Продолжить","Resume"));
      overlay.replaceChildren(el("div",{class:"nf-help"},
        el("h2",{text:text("Пауза","Paused")}),
        el("p",{text:text("Стреляй левой кнопкой мыши или пробелом. При попадании в неверный ответ цель исчезает, а пример остаётся.","Fire with the left mouse button or Space. A wrong answer disappears, but the problem stays.")}),
        el("div",{class:"nf-launch"},play,
          el("button",{class:"btn",text:text("Новый полёт","New flight"),onclick:()=>SP.app.render()}))));
      overlay.hidden = false;
      play.focus({preventScroll:true});
    }
    function togglePause() {
      if (phase === "play") pauseGame();
      else if (phase === "paused") resume();
    }
    const onKey = e=>{
      if (closeDialog || e.ctrlKey || e.metaKey || e.altKey || phase === "ready") return;
      if (e.code === "KeyP") {
        e.preventDefault();
        if (!e.repeat) togglePause();
        return;
      }
      if (phase !== "play" || !["ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Space"].includes(e.code)) return;
      if (e.target.closest("button")) return;
      e.preventDefault();
      keys.add(e.code);
      if (e.code === "Space" && !e.repeat) shoot();
    };
    const keyUp = e=>keys.delete(e.code);
    const hide = ()=>{ if (document.hidden) pauseGame(); };
    window.addEventListener("keydown",onKey);
    window.addEventListener("keyup",keyUp);
    window.addEventListener("blur",pauseGame);
    document.addEventListener("visibilitychange",hide);
    const observer = new ResizeObserver(resize);
    observer.observe(field);
    SP.onLeave(()=>{
      phase = "left";
      closeDialog?.();
      loop.pause(true);
      observer.disconnect();
      window.removeEventListener("keydown",onKey);
      window.removeEventListener("keyup",keyUp);
      window.removeEventListener("blur",pauseGame);
      document.removeEventListener("visibilitychange",hide);
    });
    pick(mode);
    placePilot();
    return page;
  };
})();
