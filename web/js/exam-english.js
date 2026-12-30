/* English practice papers. Playback and speaking drills are local to the
   current attempt. Only the learner's scores go into progress storage. */
"use strict";

SP.englishExam = (() => {
  // Treat 'I've', 'e-mail', 'U.K.', '12.5%' and '123 456' as one word each.
  const word = /(?:\p{L}\.){2,}|(?:\d{1,3}(?:[ \u00a0\u202f,]\d{3})+|\d+)(?:[.,]\d+)?(?![\p{L}\p{N}'’‑-])|[\p{L}\p{N}]+(?:[-’'‑][\p{L}\p{N}]+)*/gu;
  function words(value) { return [...value.matchAll(word)]; }
  function markedText(node, answer, count, policy, en) {
    if (!policy?.limit || count <= policy.limit) {
      node.textContent = answer;
      return "";
    }
    const cut = words(answer)[policy.keep]?.index;
    node.textContent = cut == null ? answer : answer.slice(0, cut);
    if (cut != null) node.append(el("span", { class: "ex-uncounted", text: answer.slice(cut) }));
    return en
      ? "Over " + policy.limit + " words. Assess only the first " + policy.keep + " words." + (cut == null ? "" : " The shaded part is beyond the estimated cut.")
      : "В ответе больше " + policy.limit + " слов. Оцени только первые " + policy.keep + "." + (cut == null ? "" : " Программа выделила слова за примерной границей проверки.");
  }

  // Waiting for each utterance avoids dropping lines on long interviews.
  // Stop explicitly before a new prompt. Ignore delayed callbacks from older runs.
  function session(en) {
    const tr = (ru, english) => en ? english : ru;
    let current = null;
    function stop() {
      const job = current;
      if (!job) return;
      current = null;
      clearTimeout(job.next);
      if (job.timer) clearInterval(job.timer);
      if (job.voice) {
        SP.stopSpeech();
      }
      job.finish();
    }
    SP.onLeave(stop);
    function start(finish) {
      stop();
      current = { finish };
      return current;
    }
    function speed(owner) {
      const field = el("select", { "aria-label": tr("Скорость записи", "Playback speed") });
      for (const n of [0.75, 0.9, 1, 1.15]) {
        const value = String(n);
        field.append(el("option", { value, text: (en ? value : value.replace(".", ",")) + "×" }));
      }
      field.value = "1";
      field.onchange = () => {
        const job = owner();
        if (job && current === job) job.voice?.setSpeed?.(+field.value);
      };
      return { node: el("label", { class: "ex-speed" }, tr("Скорость", "Speed"), field), field };
    }
    function speak(job, speedField, text, voice, next, failed) {
      const rate = +speedField.value;
      const u = SP.say(text, "en-GB", 0.9 * rate, voice);
      if (!u) { failed(); return; }
      job.voice = u;
      u.setSpeed?.(rate);
      const end = u.onend, error = u.onerror;
      u.onend = ev => {
        end(ev);
        if (job !== current || job.voice !== u) return;
        job.voice = null;
        next();
      };
      u.onerror = ev => {
        error(ev);
        if (job !== current || job.voice !== u) return;
        job.voice = null;
        failed();
      };
    }
    function listening(t) {
      const lines = t.say.split("\n");
      const indication = el("span", { class: "whint", role: "status" });
      const play = el("button", { class: "btn small ghost ex-listen" });
      const label = () => play.replaceChildren(SP.icon("sound") || "", tr("Слушать","Listen"));
      label();
      const script = el("details", { class: "ex-script" },
        el("summary", { text: tr("Показать текст вместо аудио","Read instead of listening") }),
        el("div", { lang: "en", text: t.say }));
      let attempts = 0, line = 0, job;
      const pace = speed(() => job);
      const summary = () => {
        indication.textContent = tr("Прослушано полностью — ","Completed plays · ") + attempts;
      };
      play.onclick = () => {
        if (job === current) { stop(); return; }
        job = start(() => { label(); summary(); });
        play.textContent = tr("Остановить","Stop");
        line = 0;
        function read() {
          if (current !== job) return;
          if (!play.isConnected) { stop(); return; }
          if (line === lines.length) { attempts++; stop(); return; }
          indication.textContent = tr("Фрагмент ","Part ") + (line + 1) + " / " + lines.length;
          speak(job, pace.field, lines[line], t.policy?.dialogue ? line % 2 : t.policy?.speakers ? line : 0,
            () => { line++; job.next = setTimeout(read, 320); },
            () => { stop(); script.open = true; });
        }
        read();
      };
      summary();
      return el("div", { class: "ex-listening", translate: "no" }, play, pace.node, indication, script);
    }

    // One student-controlled round for a reading or monologue, one per question
    // for an interview. A spoken question does not consume any answer time.
    function coach(t) {
      const { prep, seconds, cues, questions } = t.policy.oral;
      const steps = (questions || cues || [""]).length;
      const status = el("strong", { role: "status" });
      const clock = el("span", { class: "ex-stopwatch", role: "timer" });
      const line = el("span", { lang: "en" });
      const show = el("details", { class: "ex-script" },
        el("summary", { text: tr("Показать вопрос","Show question") }), line);
      const next = el("button", { class: "btn small primary ex-advance" });
      const reset = el("button", { class: "btn small ghost", text: tr("Сначала","Reset") });
      let job, round;
      const pace = questions ? speed(() => job) : null;
      const frame = el("div", { class: "ex-coach", translate: "no" }, status, clock, pace?.node, next, reset, questions ? show : line);
      function clear() {
        round = -1;
        clock.textContent = fmtTime(prep || seconds);
        status.textContent = prep ? tr("Подготовка","Preparation") : tr("Интервью","Interview");
        next.textContent = tr("Начать","Start");
        next.disabled = false;
        line.textContent = "";
        show.hidden = reset.hidden = true;
        show.open = false;
      }
      function tick(length) {
        if (job !== current) return;
        const end = Date.now() + length * 1000;
        function update() {
          const left = Math.max(0, Math.ceil((end - Date.now()) / 1000));
          clock.textContent = fmtTime(left);
          if (!left) {
            clearInterval(job.timer);
            status.textContent = tr("Время вышло","Time is up");
          }
        }
        next.disabled = false;
        job.timer = setInterval(update, 250);
        update();
      }
      reset.onclick = () => { if (job === current) stop(); else clear(); };
      next.onclick = () => {
        if (round < 0) {
          job = start(clear);
          reset.hidden = false;
          round = 0;
          if (prep) {
            next.textContent = tr("К ответу","Start speaking");
            tick(prep);
            return;
          }
        }
        clearInterval(job.timer);
        if (round === steps) {
          stop();
          status.textContent = tr("Тренировка завершена","Practice complete");
          clock.textContent = "";
          next.textContent = tr("Повторить","Try again");
          return;
        }
        const idx = round++;
        next.textContent = round === steps ? tr("Закончить","Finish") : tr("Дальше","Next");
        const speaking = () => {
          status.textContent = tr("Ответ","Response") + (steps > 1 ? " " + round + " / " + steps : "");
          tick(seconds);
        };
        if (questions) {
          next.disabled = true;
          status.textContent = tr("Вопрос ","Question ") + round + " / " + steps;
          clock.textContent = fmtTime(seconds);
          line.textContent = questions[idx];
          show.hidden = false;
          show.open = false;
          speak(job, pace.field, questions[idx], 0, speaking, () => { show.open = true; speaking(); });
        } else {
          line.textContent = cues?.[idx] || "";
          speaking();
        }
      };
      clear();
      return frame;
    }
    return { listening, coach };
  }
  return { words, markedText, session };
})();
