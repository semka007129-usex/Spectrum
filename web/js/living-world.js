"use strict";

SP.livingWorldData = Object.create(null);

(() => {
  const categories = [
    ["animals", "Животные", "Animals", "animals"],
    ["plants", "Растения", "Plants", "biology"],
    ["fungi", "Грибы", "Fungi", "fungi"],
    ["bacteria", "Бактерии", "Bacteria", "bacteria"],
    ["viruses", "Вирусы", "Viruses", "viruses"],
  ];
  const ranks = {
    domain: ["Домен", "Domain"], realm: ["Реалм", "Realm"], subrealm: ["Подреалм", "Subrealm"],
    superkingdom: ["Надцарство", "Superkingdom"], kingdom: ["Царство", "Kingdom"], subkingdom: ["Подцарство", "Subkingdom"],
    superphylum: ["Надтип", "Superphylum"], phylum: ["Тип", "Phylum"], subphylum: ["Подтип", "Subphylum"],
    infraphylum: ["Инфратип", "Infraphylum"], parvphylum: ["Парвтип", "Parvphylum"],
    superdivision: ["Надотдел", "Superdivision"], division: ["Отдел", "Division"], subdivision: ["Подотдел", "Subdivision"],
    gigaclass: ["Гигакласс", "Gigaclass"], megaclass: ["Мегакласс", "Megaclass"], superclass: ["Надкласс", "Superclass"], class: ["Класс", "Class"],
    subclass: ["Подкласс", "Subclass"], infraclass: ["Инфракласс", "Infraclass"],
    superorder: ["Надотряд", "Superorder"], order: ["Отряд", "Order"], suborder: ["Подотряд", "Suborder"],
    infraorder: ["Инфраотряд", "Infraorder"], parvorder: ["Парвотряд", "Parvorder"],
    superfamily: ["Надсемейство", "Superfamily"], family: ["Семейство", "Family"], subfamily: ["Подсемейство", "Subfamily"],
    tribe: ["Триба", "Tribe"], subtribe: ["Подтриба", "Subtribe"],
    genus: ["Род", "Genus"], subgenus: ["Подрод", "Subgenus"], species: ["Вид", "Species"], subspecies: ["Подвид", "Subspecies"],
  };

  const bilingual = (value, language) => typeof value === "string" ? value : value?.[language];

  function licenseLink(image, language) {
    const label = bilingual(image.license, language);
    const cc = label.match(/\bCC\s+(BY(?:-SA)?)(?:\s+)(\d\.\d)\b/i);
    const url = image.licenseUrl || (cc && `https://creativecommons.org/licenses/${cc[1].toLowerCase()}/${cc[2]}/`)
      || (/^CC0\b/i.test(label) && "https://creativecommons.org/publicdomain/zero/1.0/");
    const caption = language === "ru" && /^public domain$/i.test(label) ? "Общественное достояние" : label;
    return url ? el("a", { href: url, text: caption }) : caption;
  }

  function showSpecies(species, category, opener, container) {
    const language = SP.i18n.language;
    const en = language === "en";
    const name = species.name[language];
    const image = species.image;
    const cap = bilingual(image.caption, language);
    const figure = el("figure", { class: "lw-figure" },
      el("img", { src: image.path, alt: cap || name }),
      el("figcaption", null, cap && el("span", { class: "lw-image-caption", text: cap }),
        el("a", { href: image.url, text: bilingual(image.credit, language) }), " · ", licenseLink(image, language),
        el("span", { class: "lw-image-caption", text: en ? "Image resized or compressed for this reference." : "Изображение масштабировано или сжато для справочника." })));

    const botanical = category === "plants" || category === "fungi";
    let scientific = en;
    const lineage = el("dl", { class:"lw-taxonomy" });
    function drawLineage() {
      const taxonomy = Object.entries(ranks).filter(([rank]) => species.taxonomy[rank]).map(([rank, [ru, english]]) => {
        if (botanical) ru = ru.replace(/тип/i, value => value === "Тип" ? "Отдел" : "отдел")
          .replace(/отряд/i, value => value === "Отряд" ? "Порядок" : "порядок");
        const taxon = species.taxonomy[rank];
        const native = SP.taxonNamesRU[rank]?.[taxon] || (rank === "species" ? species.name.ru : taxon);
        const italic = category === "viruses" || ["genus","subgenus","species","subspecies"].includes(rank);
        const value = scientific ? (italic ? el("i", { text: taxon }) : taxon) : native;
        return el("div", null, el("dt", { text: en ? english : ru }), el("dd", null, value));
      });
      lineage.replaceChildren(...taxonomy);
    }
    drawLineage();
    const switchNames = en ? null : el("button", {type:"button",class:"btn small lw-toggle","aria-pressed":"false",
      text:"Научные названия", onclick:()=>{
        scientific = !scientific;
        switchNames.setAttribute("aria-pressed", String(scientific));
        drawLineage();
      }});
    const body = el("div", { class: "modal-body lw-dialog-body" },
      el("div", { class: "lw-overview" }, figure,
        el("div", null,
          el("p", { class: "lw-scientific" }, el("i", { text: species.scientific })),
          el("h4", { text: en ? "Description" : "Описание" }),
          species.description[language].split(/\n\n+/).map(text => el("p", { text })),
          el("h4", { text: category === "viruses" ? (en ? "Natural hosts" : "Природные хозяева") : (en ? "Range and habitat" : "Ареал и среда обитания") }),
          el("p", { text: species.habitat[language] }))),
      el("div", { class: "lw-fact" }, el("h4", { text: en ? "Did you know?" : "Интересный факт" }), el("p", { text: species.fact[language] })),
      el("div", {class:"lw-tax-head"}, el("h4", { text: en ? "Taxonomic classification" : "Систематическое положение" }), switchNames),
      lineage,
      !en && el("p",{class:"lw-tax-help",text:"У редких групп без общепринятого русского названия дано чтение кириллицей. Кнопка «Научные названия» показывает исходную запись."}),
      el("h4", { text: en ? "Sources" : "Источники" }),
      el("ul", { class: "lw-sources" }, species.sources.map(source =>
        el("li", null, el("a", { href: source.url, text: bilingual(source.label, language) })))));

    const closeLabel = en ? "Close" : "Закрыть";
    const dismiss = () => {
      dialog.close();
      dialog.remove();
      opener.focus({ preventScroll: true });
    };
    const close = el("button", { class: "x", type: "button", autofocus: true, title: closeLabel,
      "aria-label": closeLabel, text: "✕", onclick: dismiss });
    const dialog = el("dialog", { class: "modal lw-dialog", translate: "no", "aria-labelledby": "lw-species-title",
      onkeydown: e => { if (e.key === "Escape") e.stopPropagation(); },
      onmousedown: e => {
        if (e.target !== dialog || e.button !== 0) return;
        const { left, right, top, bottom } = dialog.getBoundingClientRect();
        if (e.clientX < left || e.clientX > right || e.clientY < top || e.clientY > bottom) dismiss();
      },
      oncancel: e => { e.preventDefault(); dismiss(); } },
    el("div", { class: "modal-head" }, el("h3", { id: "lw-species-title", text: name }), close), body);
    container.append(dialog);
    dialog.showModal();
  }

  SP.livingWorld = function (params) {
    const language = SP.i18n.language;
    const en = language === "en";
    const root = el("section", { class: "living-world", translate: "no" });
    const tablist = el("div", { class: "lw-categories", role: "tablist", "aria-label": en ? "Living World categories" : "Категории раздела «Живой мир»" });
    root.append(tablist);

    const views = categories.map(([id, ru, english, icon]) => {
      const label = en ? english : ru;
      const tabId = `lw-tab-${id}`;
      const panelId = `lw-panel-${id}`;
      const tab = el("button", { id: tabId, type: "button", class: `lw-tab lw-${id}`, role: "tab", "aria-controls": panelId },
        el("span", { class: "lw-tab-icon", "aria-hidden": "true" }, SP.icon(icon)), label);
      const panel = el("div", { id: panelId, role: "tabpanel", "aria-labelledby": tabId });
      tablist.append(tab);
      root.append(panel);
      return { id, tab, panel };
    });

    function select(index) {
      const { id, panel } = views[index];
      params.livingCategory = id;
      for (const [i, view] of views.entries()) {
        view.tab.setAttribute("aria-selected", String(i === index));
        view.tab.tabIndex = i === index ? 0 : -1;
        view.panel.hidden = i !== index;
      }
      if (panel.childElementCount) return;
      const { locale } = SP.i18n;
      const collator = new Intl.Collator(locale);
      const species = SP.livingWorldData[id].slice().sort((a, b) => collator.compare(a.name[language], b.name[language]));
      const groups = new Map();
      for (const entry of species) {
        const [initial] = entry.name[language].trim().normalize("NFC");
        const letter = initial.toLocaleUpperCase(locale);
        if (!groups.has(letter)) groups.set(letter, []);
        const card = el("button", { type: "button", class: "rl-card lw-card", "data-species": entry.id,
          onclick: () => showSpecies(entry, id, card, root) },
        el("img", { src: entry.image.path, alt: "", loading: "lazy", decoding: "async" }),
        el("div", null, el("b", { text: entry.name[language] }), el("small", null, el("i", { text: entry.scientific }))));
        groups.get(letter).push(card);
      }
      for (const letter of [...groups.keys()].sort(collator.compare)) {
        panel.append(el("div", { class: "lw-letter-group" },
          el("h3", { class: "lw-letter", text: letter }),
          el("div", { class: "rl-grid lw-grid" }, groups.get(letter))));
      }
    }

    views.forEach(({ tab }, index) => {
      tab.onclick = () => select(index);
      tab.onkeydown = e => {
        const next = { ArrowLeft: (index + views.length - 1) % views.length, ArrowRight: (index + 1) % views.length,
          Home: 0, End: views.length - 1 }[e.key];
        if (next === undefined) return;
        e.preventDefault();
        select(next);
        views[next].tab.focus();
      };
    });

    select(Math.max(0, views.findIndex(view => view.id === params.livingCategory)));
    return root;
  };
})();
