/* ==========================================================================
   Запуск приложения
   ========================================================================== */
"use strict";

(function () {
  SP.store.load();
  SP.i18n.start();
  const order = SP.CATALOG.map(c => c.id);
  SP.subjects.sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id));
  SP.finalize();
  // проверка целостности контента (видно в консоли разработчика)
  for (const s of SP.subjects) {
    const ids = new Set();
    for (const l of s.lessons) {
      if (!l.exam) for (const t of l.tasks) if (!SP.T[t.type]) console.warn("Неизвестный тип задания", t.type, l.key);
      if (ids.has(l.id)) console.warn("Повтор id урока", l.key);
      ids.add(l.id);
    }
  }
  SP.audio.init();
  SP.app.go("menu");
  if (window.speechSynthesis) speechSynthesis.getVoices();
})();
