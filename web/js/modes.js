"use strict";

(() => {
  const globe = `<g transform="translate(170 92) rotate(-17)">
    <path d="M0 -76V70M-22 70H22M0 -68a68 68 0 0 0 0 136" fill="none" stroke="#283f90" stroke-width="6" stroke-linecap="round"/>
    <circle r="57" fill="#447cea" stroke="#273d88" stroke-width="3"/>
    <g fill="#72dfb9"><path d="M-50 -26l11 6 6 13 14 7 11 4 2 17 10 5 1 17 6 7 6-16 13-21-19-9L2 6-17-5l11-12-5-8 9-22-20-4a56 56 0 0 0-28 25"/><path d="M18-52l-4 18 19 5 8 20 14-7a57 57 0 0 0-37-36"/></g>
    <path d="M-56 0H56M-45 33Q0 22 45 33M-45 -33Q0 -22 45 -33M0-57C-39-45-39 45 0 57C39 45 39-45 0-57Z" fill="none" stroke="white" opacity=".34" stroke-width="1.5"/>
    </g><g transform="translate(228 29) rotate(11)"><path d="M0 10Q0 0 10 0H48Q58 0 58 10V42Q58 52 48 52H25L10 63V52Q0 52 0 42Z" fill="#fff" stroke="#273d88" stroke-width="3"/>
    <path d="M19 19C21 6 44 12 37 24Q35 27 29 30V32M29 40V41" stroke="#ed7355" stroke-width="6" stroke-linecap="round" fill="none"/></g>`;
  const sky = `<g transform="translate(174 93) rotate(24)">
    <path d="M-11 38V130M11 38V130" stroke="#87faff" stroke-width="5"/><path d="M-11 38V130M11 38V130" stroke="white" stroke-width="2"/>
    <image href="img/number-jet.svg" x="-60" y="-62" width="120" height="126"/>
    <path d="M0-74V-104M0-112V-140" stroke="#adfaff" stroke-linecap="round" stroke-width="5"/></g>
    <g font-size="21" font-weight="800" text-anchor="middle" fill="#fff">
    <g transform="translate(68 58) rotate(-10)"><rect x="-28" y="-20" width="56" height="40" rx="12" fill="#22366b" stroke="#76e3ff" stroke-width="2"/><text y="7">16</text></g>
    <g transform="translate(278 105) rotate(9)"><rect x="-28" y="-20" width="56" height="40" rx="12" fill="#22366b" stroke="#76e3ff" stroke-width="2"/><text y="7">42</text></g></g>`;
  function crossword(en) {
    const rows = en ? ["  P  ","  E  ","WHALE","  R  ","  L  "] : ["  В  ","  О  ","ПОЛЕ ","  Н  ","  А  "];
    return '<g transform="translate(93 11) rotate(-6 80 80)">' + rows.map((row,y) =>
      [...row].map((c,x) => c.trim() ? `<g transform="translate(${32*x} ${32*y})">
        <rect width="32" height="32" rx="4" fill="${y===2&&x===2?'#ffde72':'white'}" stroke="#215457" stroke-width="2"/>
        <text x="16" y="23" text-anchor="middle" fill="#215457" font-size="19" font-weight="800">${c}</text></g>` : "").join("")
    ).join("") + `</g><g transform="translate(273 40) rotate(32)" stroke="#215457" stroke-width="2.5" stroke-linejoin="round">
      <rect width="20" height="92" rx="6" fill="#ff9072"/><path d="M0 15H20V92L10 114 0 92Z" fill="#ffda66"/>
      <path d="M0 91L10 114 20 91 10 95Z" fill="#fff2cb"/><path d="M6 105H14L10 114Z" fill="#215457"/>
      <path d="M0 14H20V22H0Z" fill="white"/><path d="M6 25V88" stroke="#fff1ba" stroke-width="3"/></g>`;
  }
  SP.pages.modes = function () {
    const en = SP.i18n.language === "en";
    const games = [
      ["factoria", globe, en ? "Factoria" : "Фактория",
        en ? "Two quizzes with 100 questions each, from space to art." : "Две викторины по 100 вопросов — от космоса до искусства.",
        en ? "Answered correctly" : "Верных ответов", SP.factoriaProgress() + " / 200"],
      ["flight", sky, en ? "Number Fighter" : "Числовой истребитель",
        en ? "Solve the problem and shoot the right answer before it falls." : "Реши пример и сбей правильный ответ, пока он не упал.",
        en ? "Best score" : "Рекорд", SP.flightBest()],
      ["crossford", crossword(en), en ? "CrossFord" : "КроссФорд",
        en ? "Try 50 crosswords, from everyday words to specialist terms." : "Разгадай 50 кроссвордов. Начни с простых слов и дойди до научных терминов.",
        en ? "Puzzles solved" : "Разгадано", SP.crossfordProgress() + " / 50"]
    ];
    return el("div", {class:"page modes-page"}, SP.topbar("<b>Режимы</b>"),
      el("main", {class:"wrap", translate:"no"},
        el("div", {class:"page-head"}, el("h1", {text:en ? "Game modes" : "Режимы"}),
          el("p", {text:en ? "Choose a game" : "Выбери игру"})),
        el("div", {class:"modes-shelf"}, games.map(([id, art, title, intro, label, value]) =>
          el("button", {class:"modes-tile", "data-game":id, onclick:()=>SP.app.go(id)},
            el("span", {class:"modes-art", html:`<svg viewBox="0 0 350 186" aria-hidden="true">
              <g fill="currentColor"><path d="M86 89l3 9 9 3-9 3-3 9-3-9-9-3 9-3Z M243 120l3 8 8 3-8 3-3 8-3-8-8-3 8-3ZM112 27l2 5 5 2-5 2-2 5-2-5-5-2 5-2Z"/>
              <circle cx="64" cy="142" r="3"/><circle cx="298" cy="52" r="3"/></g>${art}</svg>`}),
            el("span", {class:"modes-body"}, el("strong", {text:title}), el("span",{text:intro})),
            el("span", {class:"modes-result"}, label, el("b",{text:value}), SP.icon("arrow"))
          )
        ))), SP.courseGuide("modes"));
  };
})();
