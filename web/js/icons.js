/* ==========================================================================
   Иконки: интерфейс + предметы. Все — линейные SVG (stroke = currentColor).
   ========================================================================== */
"use strict";

SP.ICONS = {
  back: '<path d="M15 5l-7 7 7 7"/>',
  arrow: '<path d="M9 5l7 7-7 7"/>',
  language: '<path d="M3 5h12M9 2v3M13 5c-.6 5-4.7 9.5-9 12M6 9c1 2.2 3 4.5 5 6M13 21l4.5-11L22 21M15 17h5"/>',
  nextTrack: '<path d="m5 5 10 7-10 7zM19 5v14"/>',
  voice: '<rect x="9" y="2" width="6" height="13" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v4M9 22h6"/>',
  shuffle: '<path d="m17 3 4 4-4 4m0 2 4 4-4 4M3 7h2c5 0 7 10 12 10h4M3 17h2c2 0 3.2-1.3 4.3-2.7M14.4 8.8C15.3 7.7 16 7 18 7h3"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>',
  lock: '<rect x="5" y="11" width="14" height="10" rx="2.5"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
  doc: '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>',
  book: '<path d="M4 5.5C6.5 4 9.5 4 12 6v14c-2.5-2-5.5-2-8-.5zM20 5.5C17.5 4 14.5 4 12 6v14c2.5-2 5.5-2 8-.5z"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  abbr: '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M7 15l2.2-6 2.2 6M7.8 13h2.8M14 9h3.5M14 12h3.5M14 15h2.5"/>',
  search: '<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>',
  animals: '<path d="M5 17c0-2 2-2.8 3.5-4.7 2-2.5 5-2.5 7 0C17 14.2 19 15 19 17c0 3-3.5 3.5-5.3 2.4a3.1 3.1 0 0 0-3.4 0C8.5 20.5 5 20 5 17Z"/><ellipse cx="5" cy="9.5" rx="1.7" ry="2.3"/><ellipse cx="9.5" cy="5.6" rx="1.7" ry="2.5"/><ellipse cx="14.5" cy="5.6" rx="1.7" ry="2.5"/><ellipse cx="19" cy="9.5" rx="1.7" ry="2.3"/>',
  fungi: '<path d="M2.5 12a9.5 9.5 0 0 1 19 0c-5.5 2-13.5 2-19 0Zm7.3 1.5L9 20c1.9 1.4 4.1 1.4 6 0l-.8-6.5M7 9.5h.1m4.7-3h.1m4.2 3.5h.1"/>',
  bacteria: '<path d="m4.8 12.5 7.7-7.7a4.7 4.7 0 1 1 6.7 6.7l-7.7 7.7a4.7 4.7 0 1 1-6.7-6.7Zm.2 6.7-2 2m.7-6.1L1.5 15m5.9-5.1L5.5 8M12 5.3l-.9-2.1M16 4l.5-2m4.1 5 2-.4M9 15h.1m3-3h.1m3-3h.1"/>',
  viruses: '<path d="M12 5 18 8.5v7L12 19l-6-3.5v-7L12 5Zm0 0V2m6 6.5L21 7m-3 8.5 3 1.5m-9 2v3m-6-6.5L3 17m3-8.5L3 7"/><circle cx="12" cy="12" r="2.5"/>',
  exam: '<path d="M7 3h10v18H7z"/><path d="M10 8h4M10 12h4M10 16h2"/><path d="M4 7h3M4 12h3M4 17h3"/>',
  okrmir: '<circle cx="12" cy="13" r="8"/><path d="M4.5 11c3 .5 4 2.5 3.5 5M14 5.5c-1 2 0 3.5 2 4s3 2 2.5 4"/><path d="M12 5V2.5M12 2.5c2-.5 3.5.5 4 2-2 .5-3.5-.5-4-2z"/>',
  map: '<path d="M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2z"/><path d="M9 4v14M15 6v14"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  cross: '<path d="M6 6l12 12M18 6L6 18"/>',
  play: '<path d="M8 5v14l11-7z"/>',
  pause: '<path d="M8 5v14M16 5v14"/>',
  replay: '<path d="M4 12a8 8 0 1 0 2.4-5.7"/><path d="M4 4v4h4"/>',
  sound: '<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/>',
  // разделы главного меню
  basic: '<path d="M4 5.5C6.5 4 9.5 4 12 5.5v14C9.5 18 6.5 18 4 19.5z"/><path d="M20 5.5C17.5 4 14.5 4 12 5.5v14c2.5-1.5 5.5-1.5 8 0z"/>',
  higher: '<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c3.5 2.5 8.5 2.5 12 0v-5M22 9v6"/>',
  profile: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.2"/>',
  other: '<path d="M12 3l2.2 5.6L20 9.5l-4.5 3.9L17 19l-5-3-5 3 1.5-5.6L4 9.5l5.8-.9z"/>',
  modes: '<rect x="3" y="7" width="18" height="11" rx="5"/><path d="M8 10.5v4M6 12.5h4"/><circle cx="15.5" cy="11.5" r=".6"/><circle cx="17.5" cy="13.5" r=".6"/>',
  telegram: '<path d="M21 4L3 11l6 2 2 6 3-4 5 4z"/><path d="M9 13l9-7"/>',
  discord: '<path d="M7 7c3-1.3 7-1.3 10 0 1.5 2.5 2.5 5.5 2.5 9-1.5 1.2-3 2-4.5 2.3l-1-1.8M7 7C5.5 9.5 4.5 12.5 4.5 16c1.5 1.2 3 2 4.5 2.3l1-1.8"/><circle cx="9.5" cy="12.5" r="1.2"/><circle cx="14.5" cy="12.5" r="1.2"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M4 7l8 6 8-6"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.8 3 2.8 15 0 18M12 3c-2.8 3-2.8 15 0 18"/>',
  key: '<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M16 7l3 3"/>',

  // предметы
  russian: '<path d="M5 20L10.5 4h3L19 20M7.5 14h9"/>',
  math14: '<path d="M7 4v6M4 7h6M14 7h6M5 15l4 4M9 15l-4 4M14 15.5h6M14 18.5h6"/>',
  literature: '<path d="M18 3c-6 1-10 6-11 15l-2 3"/><path d="M7 18c4 0 8-2 10-7M10 13l5-1"/>',
  english: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 5l18 14M21 5L3 19M12 5v14M3 12h18"/>',
  art: '<path d="M12 3a9 9 0 1 0 0 18c1.5 0 2-1 2-2 0-1.5-1.5-1.7-1.5-3 0-1 1-1.6 2-1.6H17a4 4 0 0 0 4-4C21 6.5 17 3 12 3z"/><circle cx="7.5" cy="11" r="1.3"/><circle cx="10" cy="7" r="1.3"/><circle cx="15" cy="7.5" r="1.3"/>',
  music: '<path d="M9 18V5l11-2v13"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="17.5" cy="16" r="2.5"/>',
  pe: '<circle cx="14" cy="4.5" r="2"/><path d="M5 11l4-3 4 1 3 4 3 1M13 9l-2 6 4 3v3M11 15l-3 2-4-1"/>',
  math511: '<path d="M4 20L12 4l8 16z"/><path d="M8 13h8M12 4v16"/>',
  informatics: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M9 20h6M12 16v4M8 8l-2 2 2 2M16 8l2 2-2 2M13 7l-2 6"/>',
  history: '<path d="M4 20h16M5 20V9M9 20V9M15 20V9M19 20V9M3 9h18L12 3z"/>',
  social: '<circle cx="8" cy="8" r="3"/><circle cx="16.5" cy="9" r="2.5"/><path d="M3 19c.7-3.5 2.7-5.5 5-5.5s4.3 2 5 5.5M13.5 14.5c1-.8 2-1.2 3-1.2 2 0 3.7 1.8 4.3 5"/>',
  geography: '<circle cx="12" cy="12" r="9"/><path d="M7 5.5c1.5 2 1 3.5 3 4s2 2.5 1 4 .5 3 2 3.5M15 4.5c-1 1.5 0 3 1.5 3.5s3 0 4 1.5M18 16c-1-1-2.5-1-3 .5"/>',
  biology: '<path d="M6 18c0-8 5-13 14-14-1 9-6 14-14 14z"/><path d="M4 20l7-7M10 12.5v3.5M13 10v3.5h3"/>',
  physics: '<circle cx="12" cy="12" r="1.8"/><ellipse cx="12" cy="12" rx="9" ry="3.6"/><ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(-60 12 12)"/>',
  chemistry: '<path d="M9 3h6M10 3v6L4.5 18.5A1.8 1.8 0 0 0 6 21h12a1.8 1.8 0 0 0 1.5-2.5L14 9V3"/><path d="M7 15h10"/><circle cx="11" cy="18" r=".7"/><circle cx="14" cy="17" r=".7"/>',
  obzh: '<path d="M12 3l8 3v6c0 4.5-3.4 8-8 9-4.6-1-8-4.5-8-9V6z"/><path d="M12 8v8M8 12h8"/>',
};

SP.icon = function (name, cls) {
  const s = svgEl("svg", { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": "1.9", "stroke-linecap": "round", "stroke-linejoin": "round" });
  s.innerHTML = SP.ICONS[name] || "";
  if (cls) s.setAttribute("class", cls);
  return s;
};
/** Цветная плашка с иконкой предмета */
SP.subjectIcon = function (name, color, cls = "ico") {
  const box = el("div", { class: cls, style: { background: color + "1f", color } });
  box.append(SP.icon(name));
  return box;
};
