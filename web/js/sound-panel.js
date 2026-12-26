/* Переключатель языка и панели главного меню. */
"use strict";

SP.languageButton = function () {
  const en = SP.i18n.language === "en";
  return el("button", {
    class: "btn", "data-top": "language", "data-setting": "language", translate: "no",
    title: en ? "Switch to Russian" : "Переключить на английский",
    onclick: () => SP.i18n.toggle(),
  }, SP.icon("language"), el("span", { lang: en ? "ru" : "en", text: en ? "Русский" : "English" }));
};

// Открытая панель закрывается по Esc, при смене страницы и при уходе фокуса.
SP.menuDropdown = function (id, button, panel) {
  const wrap = el("div", { class: id + "-wrap" }, button, panel);
  panel.id = id + "-drop";
  button.setAttribute("aria-controls", panel.id);
  const events = ["pointerdown", "focusin", "keydown"];
  function show(open) {
    wrap.classList.toggle("open", open);
    panel.inert = !open;
    button.setAttribute("aria-expanded", String(open));
    for (const type of events) {
      if (open) document.addEventListener(type, dismiss, true);
      else document.removeEventListener(type, dismiss, true);
    }
  }
  function dismiss(e) {
    if (e.type === "keydown") {
      if (e.key !== "Escape") return;
      e.stopPropagation();
      e.preventDefault();
      button.focus({ preventScroll: true });
    } else if (wrap.contains(e.target)) return;
    show(false);
  }
  show(false);
  button.addEventListener("click", () => show(panel.inert));
  const previous = SP.app.cleanup;
  SP.app.cleanup = () => { show(false); previous?.(); };
  return wrap;
};

SP.soundPanel = function () {
  const en = SP.i18n.language === "en";
  const audio = SP.audio;
  const tracks = en
    ? ["Shuffle", "Morning Light", "Paper Kite", "Orbits", "Quiet Waltz", "Mint and Lime", "Constellations", "Pencils", "After the Rain", "Northern Wind", "On the Waves"]
    : ["Разная", "Утренний свет", "Бумажный змей", "Орбиты", "Тихий вальс", "Мята и лайм", "Созвездия", "Карандаши", "После дождя", "Северный ветер", "По волнам"];
  const sound = en ? "Sound" : "Звук";
  const button = el("button", { class: "btn", "data-top": "sound", translate: "no" },
    SP.icon("sound"), sound, SP.icon("arrow", "chev"));

  function slider(key, label, icon) {
    const value = el("b", { "aria-hidden": "true" });
    const input = el("input", { type: "range", min: 0, max: 100, value: audio[key],
      "data-audio": key, "aria-label": label });
    function update() {
      value.textContent = input.value + "%";
      input.setAttribute("aria-valuetext", value.textContent);
      input.style.setProperty("--level", value.textContent);
    }
    update();
    input.addEventListener("input", () => {
      audio.set(key, input.valueAsNumber);
      update();
    });
    return el("label", { class: "sound-level" }, SP.icon(icon), label, value, input);
  }

  const name = el("span", { "aria-live": "polite" });
  const hint = el("small", { id: "track-note" });
  const track = el("button", { class: "sound-track", "data-audio": "track", "aria-describedby": hint.id },
    SP.icon("shuffle"), el("span", null, name, hint), SP.icon("nextTrack"));
  const next = () => (audio.track + 1) % tracks.length;
  function updateTrack() {
    track.title = en ? `Switch to “${tracks[next()]}”` : `Включить «${tracks[next()]}»`;
    name.textContent = tracks[audio.track];
    hint.textContent = audio.track ? (en ? "On repeat" : "На повторе")
      : (en ? "Every 5 minutes" : "Каждые 5 минут");
    track.firstChild.replaceWith(SP.icon(audio.track ? "replay" : "shuffle"));
  }
  updateTrack();
  track.addEventListener("click", () => {
    audio.set("track", next());
    updateTrack();
  });
  const panel = el("div", { class: "sound-drop", role: "group", "aria-label": sound, translate: "no" },
    slider("music", en ? "Music" : "Музыка", "music"),
    slider("effects", en ? "Effects" : "Эффекты", "sound"),
    slider("voice", en ? "Innokenty’s voice" : "Голос Иннокентия", "voice"),
    track);
  return SP.menuDropdown("sound", button, panel);
};
