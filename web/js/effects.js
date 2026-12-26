/* Отклики интерфейса. Громкость задаёт общая шина эффектов. */
(() => {
  "use strict";
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const controls = 'button, [role="button"], .flip-grid .flip, .ly.has-more, .mitem, .pick-text .pw, .gl-pin';
  const cards = ".rl-card, .pic-btn, .ly.has-more, .gl-item, .gl-rand, .gl-pin";
  const picks = ".opt, .tf-btns button, .mitem, .pick-text .pw, .pt-el, .hs-pt";

  // Затухающий деревянный щелчок, при открытии карточки — пара мягких нот.
  // Параметры нот: частота, длительность, амплитуда, задержка, конечная частота.
  const sounds = {
    blaster: [[890, .118, .068, 0, 130], [1640, .055, .025, 0, 420]],
    shield: [[188, .23, .13, 0, 61], [121, .18, .07, .065, 53]],
    target: [[659, .14, .09], [988, .21, .075, .074], [1318, .165, .042, .118]],
    tap:    [[490, .064, .088, 0, 282], [1130, .033, .018, 0, 790]],
    pick:   [[620, .101, .081, 0, 684], [1340, .055, .013]],
    back:   [[440, .122, .078, 0, 292]],
    tab:    [[363, .079, .066], [544, .095, .052, .028]],
    open:   [[330, .195, .085], [990, .112, .013], [494, .248, .069, .058]],
    onward: [[392, .156, .078], [587, .165, .048, .042]]
  };
  let last = -Infinity;
  function sound(kind) {
    const audio = SP.audio;
    const now = performance.now();
    if (!audio?.effects || now - last < 48) return;
    const ctx = audio.context();
    if (!ctx || !audio.fxBus || ctx.state === "closed") return;
    last = now;
    const start = ctx.currentTime;
    const play = (source, t, length, volume, attack) => {
      const env = ctx.createGain();
      env.gain.setValueAtTime(0, t);
      env.gain.linearRampToValueAtTime(volume, t + attack);
      env.gain.exponentialRampToValueAtTime(.0001, t + length - .004);
      env.gain.linearRampToValueAtTime(0, t + length);
      source.connect(env).connect(audio.fxBus);
      source.onended = () => { source.disconnect(); env.disconnect(); };
      source.start(t);
      source.stop(t + length);
    };
    if (kind === "paper") {
      // Тихий шелест листа, срезаем верх простой фильтрацией шума.
      const sheet = ctx.createBufferSource();
      sheet.buffer = ctx.createBuffer(1, Math.ceil(ctx.sampleRate * .19), ctx.sampleRate);
      const samples = sheet.buffer.getChannelData(0);
      let a = 0, b = 0;
      for (let i = 0; i < samples.length; i++) {
        a += .25 * (Math.random() * 2 - 1 - a);
        b += .08 * (a - b);
        samples[i] = a - b;
      }
      play(sheet, start, .19, .115, .046);
      return;
    }
    for (const [frequency, length, volume, delay = 0, end = frequency] of sounds[kind]) {
      const t = start + delay;
      const tone = ctx.createOscillator();
      tone.frequency.setValueAtTime(frequency, t);
      tone.frequency.exponentialRampToValueAtTime(end, t + length * .56);
      play(tone, t, length, volume, .004);
    }
  }

  SP.gameSound = sound;

  function cue(control) {
    if (control.closest(".u-notebook")) return control.closest(".u-comment") ? "onward" :
      control.parentElement?.querySelectorAll("button").length===1 ? "paper" : "pick";
    if (control.closest(".u-diagram, .u-chain-output, .u-chain-options")) return "pick";
    if (control.matches(cards)) return "open";
    if (control.matches(".x, .back-btn, .more.open > .more-head, .opt.multi.sel, .pw.sel")) return "back";
    if (control.matches(".flip-grid .flip")) return "paper";
    if (control.matches(".menu-btn, .subject-btn, .lesson-btn, .more-head, .btn.big.primary")) return "onward";
    if (control.matches(".tab, .rtab, .lw-tab, .gl-layer-item")) return "tab";
    if (control.matches(picks)) return "pick";
    return "tap";
  }

  // Рисуем поверх кнопки. Её DOM, геометрия, область нажатия и фокус не меняются.
  function ripple(control, event) {
    if (reduced.matches || control.matches(".inno, .gl-pin, .x, .flip")) return;
    const rect = control.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const x = event.detail ? event.clientX - rect.left : rect.width / 2;
    const y = event.detail ? event.clientY - rect.top : rect.height / 2;
    const spot = el("span", { class: "fx-tap", "aria-hidden": "true", style: {
      left: rect.left + "px", top: rect.top + "px", width: rect.width + "px", height: rect.height + "px",
      borderRadius: getComputedStyle(control).borderRadius
    } });
    spot.style.setProperty("--fx-x", x + "px");
    spot.style.setProperty("--fx-y", y + "px");
    // При мгновенной смене страницы не оставляем след на новом экране.
    requestAnimationFrame(() => {
      if (!control.isConnected || reduced.matches) return;
      document.body.append(spot);
      setTimeout(() => spot.remove(), 320);
    });
  }

  // Нативный click покрывает мышь, сенсорный экран, Enter и пробел. Внутренние
  // .click() при инициализации виджетов и смене страниц не должны звучать.
  document.addEventListener("click", event => {
    if (!event.isTrusted || event.button !== 0 || !(event.target instanceof Element)) return;
    const control = event.target.closest(controls);
    if (!control || control.closest(':disabled, [inert], [aria-disabled="true"], .locked')) return;
    ripple(control, event);
    // Не мешаем произношению, плееру и упражнениям, где нужно различать звуки.
    if (control.matches(".ib-replay, .pt-say button, .dc-say, .pbtn, .inno, .dc-arrow, .dc-nb") ||
        (control.matches(".widget button:not([class])") && /^[А-ЯЁ]$/.test(control.textContent)) ||
        control.closest(".widget")?.querySelector(".mt-stage, .bl-row, .piano") ||
        (control.matches(".wbtn") && /^[▶■]/.test(control.textContent))) return;
    sound(cue(control));
  }, { capture: true, passive: true });

  // В словаре страницы листают ещё стрелками и свайпом. Звучит сам поворот
  // листа — один раз, даже если на стрелку нажали несколько раз подряд.
  document.addEventListener("transitionstart", event => {
    if (event.propertyName === "transform" && event.target.matches(".dc-leaf.go")) sound("paper");
  });
  document.addEventListener("change", event => {
    if (event.isTrusted && event.target.matches('input[data-audio="effects"]')) sound("pick");
  });
})();
