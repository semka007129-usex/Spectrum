/* ==========================================================================
   Глобус (1.6): реалистичная карта мира с достопримечательностями и природными местами.
   Карта — плитки web/img/globe/tiles/{z}/{x}/{y}.jpg (Web Mercator, 512 px, уровни 0–6; tools/make_globe.py):
   цвета суши NASA Blue Marble + светотень рельефа Natural Earth, рельеф дна океана. Движок карты — Leaflet 1.9.4
   (web/lib/leaflet, лицензия BSD-2). Границы и подписи стран — js/globe-data.js (tools/make_globe_data.py),
   места — data/globe.js (SP.GLOBE_PLACES), фото — img/globe (tools/fetch_globe.py).
   Одна карта и её темы: SP.GLOBE_LAYERS (кнопка «Тема карты» в левом верхнем углу карты).
   Новая тема = новый список в SP.GLOBE_PLACES (data/globe.js) + строка здесь: id, название, значок, цвет точек, подсказка.
   ========================================================================== */
"use strict";

SP.GLOBE_LAYERS = [
  { id: "sights", t: "Достопримечательности", icon: "🏛️", color: "#e8590c", hint: "Знаменитые здания, крепости, храмы и памятники разных эпох." },
  { id: "nature", t: "Природа", icon: "🌿", color: "#2f9e44", hint: "Горы, водопады, озёра, пустыни, вулканы и другие чудеса природы." },
];
SP.GLOBE_TABS = SP.GLOBE_LAYERS;   // старое имя (1.6.0) — то же самое
SP.GLOBE_TILES = "img/globe/tiles/{z}/{x}/{y}.jpg";
SP.GLOBE_NAMES_ZOOM = 4;          // с какого приближения видны названия мест

/** Фото места: главное и дополнительные (только те, что скачаны — есть подпись в credits.js) */
SP.globePhotos = p => [p.id, p.id + "_2", p.id + "_3"].map(n => `img/globe/${n}.jpg`).filter((src, i) => i === 0 || (SP.CREDITS && SP.CREDITS[src]));
SP.globeThumb = p => `img/globe/thumb/${p.id}.jpg`;

const globeEnglishPlaces = {
  peterhof: "Peterhof", pompeii: "Pompeii", petra: "Petra", borobudur: "Borobudur",
  baiterek: "Bayterek", tikal: "Tikal", elbrus: "Mount Elbrus", kilimanjaro: "Mount Kilimanjaro",
  serengeti: "Serengeti", yosemite: "Yosemite", pamukkale: "Pamukkale"
};
const globeEnglishTypes = {
  "Крепость": "Fortress", "Храм": "Temple", "Музей": "Museum", "Дворец и парк": "Palace and park",
  "Деревянное зодчество": "Wooden architecture", "Мемориал": "Memorial", "Монастырь": "Monastery",
  "Дворец": "Palace", "Театр": "Theatre", "Башня": "Tower", "Небоскрёб": "Skyscraper",
  "Мост": "Bridge", "Аббатство": "Abbey", "Амфитеатр": "Amphitheatre", "Город на воде": "City on the water",
  "Древний город": "Ancient city", "Монастыри": "Monasteries", "Древнее сооружение": "Ancient structure",
  "Замок": "Castle", "Дворец-крепость": "Fortified palace", "Памятник": "Monument", "Мельницы": "Windmills",
  "Крепостная стена": "Defensive wall", "Древняя гробница": "Ancient tomb", "Мавзолей": "Mausoleum",
  "Акведук": "Aqueduct", "Святилище": "Shrine", "Медресе": "Madrasa", "Пагода": "Pagoda",
  "Пирамиды": "Pyramids", "Мечеть": "Mosque", "Пирамида": "Pyramid", "Канал": "Canal", "Древние статуи": "Ancient statues",
  "Озеро": "Lake", "Гейзеры": "Geysers", "Вулкан": "Volcano", "Гора": "Mountain", "Скалы": "Rock formations",
  "Плато": "Plateau", "Пещера": "Cave", "Остров": "Island", "Коса и дюны": "Spit and dunes",
  "Озеро-море": "Inland sea", "Каньон": "Canyon", "Водопад": "Waterfall", "Тропический лес": "Tropical rainforest",
  "Пустыня": "Desert", "Саванна": "Savanna", "Коралловый риф": "Coral reef", "Скала": "Rock formation",
  "Национальный парк": "National park", "Долина": "Valley", "Материк льда": "Ice-covered continent",
  "Фьорд": "Fjord", "Гейзер": "Geyser", "Ледник": "Glacier", "Озёра и водопады": "Lakes and waterfalls",
  "Травертины": "Travertine terraces", "Солёное озеро": "Salt lake", "Острова": "Islands",
  "Залив и острова": "Bay and islands", "Горы": "Mountains", "Солончак": "Salt flat", "Дельта": "Delta",
  "Деревья": "Trees", "Подводная пещера": "Underwater cave", "Атоллы": "Atolls"
};

const globePlaceName = p => SP.i18n.language === "en" ?
  (globeEnglishPlaces[p.id] || SP.i18n.translate(p.n)) : p.n;
const globePlaceType = p => SP.i18n.language === "en" ?
  (globeEnglishTypes[p.k] || SP.i18n.translate(p.k)) : p.k;

SP.globeCountry = a3 => {
  const c = (SP.COUNTRIES || {})[a3] || {};
  const g = (SP.GLOBE_COUNTRIES || []).find(x => x.a === a3);
  const originalName = g?.n || c.n || "";
  const name = SP.i18n.language === "en" ? (c.en || SP.i18n.translate(originalName)) : originalName;
  return { name, originalName, flag: c.i ? `img/flags/${c.i}.png` : "", info: c };
};

/** Какая страна в точке (для нажатия на сушу) */
SP.globeCountryAt = function (lon, lat) {
  const inRing = (r, x, y) => {
    let ins = false;
    for (let i = 0, j = r.length - 2; i < r.length; j = i, i += 2) {
      const xi = r[i], yi = r[i + 1], xj = r[j], yj = r[j + 1];
      if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) ins = !ins;
    }
    return ins;
  };
  for (const c of SP.GLOBE_COUNTRIES || []) for (const r of c.p) if (inRing(r, lon, lat)) return c;
  return null;
};

SP.pages.globe = function (params) {
  // Leaflet живёт в window.L: глобальное имя L занято блоком урока «список» (lesson.js)
  const L = window.L && window.L.map ? window.L : null;
  // выбранная тема карты запоминается в настройках ученика
  const st = SP.store.data.settings || (SP.store.data.settings = {});
  let tab = Math.max(0, SP.GLOBE_LAYERS.findIndex(x => x.id === (params.layer || st.globeLayer)));
  const stage = el("div", { class: "gl-stage" });
  const mapBox = el("div", { class: "gl-map" });
  const card = el("div", { class: "gl-card", hidden: true });
  const listBox = el("div", { class: "gl-list" });
  const search = el("input", { class: "gl-search", placeholder: "Найти место…", spellcheck: "false" });
  const side = el("div", { class: "gl-side" },
    el("div", { class: "gl-side-head" }, SP.icon("search"), search,
      el("button", { class: "gl-fold", title: "Скрыть список", html: "‹", onclick: () => stage.classList.add("folded") })),
    listBox,
    el("button", { class: "btn gl-rand", onclick: () => { const ps = places(); open(ps[Math.random() * ps.length | 0], true); } }, "🎲 Случайное место"));
  const loading = el("div", { class: "gl-loading" }, el("div", { class: "gl-spin" }), "Загружаю карту…");
  const hint = el("div", { class: "gl-hint", html: "<b>Колёсико мыши</b> — приблизить или отдалить · <b>перетаскивай</b> карту · <b>нажми на точку</b> — фото и рассказ · нажми на страну — сведения о ней" });
  const unfold = el("button", { class: "btn gl-unfold", onclick: () => stage.classList.remove("folded") }, SP.icon("search"), "Все места");
  // кнопка «Тема карты»: что показывать на карте (достопримечательности, природа, в будущем — другие темы)
  const layerBtn = el("button", { class: "gl-layer-btn", title: "Сменить тему карты", "aria-haspopup": "true" });
  const layerMenu = el("div", { class: "gl-layer-menu", hidden: true });
  const tools = el("div", { class: "gl-tools" }, el("div", { class: "gl-layer" }, layerBtn, layerMenu), unfold);
  stage.append(mapBox, side, tools, card, loading);
  const places = () => SP.GLOBE_PLACES[SP.GLOBE_LAYERS[tab].id] || [];

  const page = el("div", { class: "page globe-page" },
    SP.topbar("<b>Глобус</b>"),
    el("div", { class: "wrap gl-wrap" },
      el("div", { class: "page-head" }, el("h1", { text: "Глобус" }),
        el("p", { text: "Реалистичная карта мира: настоящие цвета Земли из космоса и объёмный рельеф гор и океанского дна. Путешествуй по странам и открывай самые интересные места планеты." })),
      stage, hint,
      el("p", { class: "gl-src", text: "Карта: NASA Blue Marble и Natural Earth (общественное достояние); движок карты — Leaflet (BSD-2). Фото — Wikimedia Commons, автор и лицензия указаны под каждым снимком." })));

  if (!L) { loading.textContent = "Не удалось загрузить движок карты (lib/leaflet)."; return page; }

  /* ---------- карта ---------- */
  const map = L.map(mapBox, {
    zoomSnap: 0.25, zoomDelta: 0.5, wheelPxPerZoomLevel: 110, minZoom: 1, maxZoom: 9,
    maxBounds: [[-85.05, -180], [85.05, 180]], maxBoundsViscosity: 1, worldCopyJump: false,
    attributionControl: false, zoomControl: false, preferCanvas: true, fadeAnimation: !SP.lowPower,
  });
  L.control.zoom({ position: "topright", zoomInTitle: "Приблизить", zoomOutTitle: "Отдалить" }).addTo(map);
  L.control.scale({ position: "bottomright", imperial: false, maxWidth: 140 }).addTo(map);
  const tiles = L.tileLayer(SP.GLOBE_TILES, { tileSize: 512, zoomOffset: -1, minNativeZoom: 1, maxNativeZoom: 7, noWrap: true,
    bounds: [[-85.05, -180], [85.05, 180]], keepBuffer: SP.lowPower ? 1 : 3, updateWhenZooming: false }).addTo(map);
  let loaded = false;
  tiles.on("load", () => { if (!loaded) { loaded = true; loading.classList.add("off"); } });
  setTimeout(() => loading.classList.add("off"), 4000);

  // границы стран — одна линия из многих частей (быстро рисуется на canvas)
  const borders = L.polyline((SP.GLOBE_BORDERS || []).map(f => { const r = []; for (let i = 0; i < f.length; i += 2) r.push([f[i + 1], f[i]]); return r; }),
    { color: "#fff", weight: 1, opacity: 0.55, interactive: false, smoothFactor: 1 }).addTo(map);

  // подписи стран (появляются при приближении — порог MIN_LABEL из Natural Earth)
  const countryLayer = L.layerGroup().addTo(map);
  const cLabels = (SP.GLOBE_COUNTRIES || []).map(c => {
    const m = L.marker([c.ll[1], c.ll[0]], { interactive: false, keyboard: false,
      icon: L.divIcon({ className: "gl-country r" + Math.min(6, Math.max(1, Math.round(c.r))),
        html: el("span", { text: SP.globeCountry(c.a).name }), iconSize: [0, 0] }) });
    m._z = c.z;
    return m;
  });

  // места
  const placeLayer = L.layerGroup().addTo(map);
  let markers = new Map(), active = null;

  const fitMin = () => {
    const w = mapBox.clientWidth || 900, h = mapBox.clientHeight || 600;
    const z = Math.max(Math.log2(w / 256), Math.log2(h / 256));
    map.setMinZoom(Math.floor(z * 4) / 4);
  };
  const updateZoom = () => {
    const z = map.getZoom();
    for (const m of cLabels) { const on = z >= m._z; if (on && !countryLayer.hasLayer(m)) countryLayer.addLayer(m); else if (!on && countryLayer.hasLayer(m)) countryLayer.removeLayer(m); }
    mapBox.classList.toggle("names", z >= SP.GLOBE_NAMES_ZOOM);
    mapBox.classList.toggle("far", z < 3);
    borders.setStyle({ weight: z < 3 ? 0.7 : z < 5 ? 1 : 1.4, opacity: z < 3 ? 0.4 : 0.6 });
  };
  map.on("zoomend", updateZoom);
  // названия мест не налезают друг на друга: видимые подписи раскладываются по очереди, лишние прячутся
  const declutter = () => {
    const taken = [];
    const cur = active && markers.get(active.id) && markers.get(active.id).getElement();
    const names = $$(".gl-pin .gl-name", mapBox).sort((a, b) => (b.closest(".gl-pin") === cur) - (a.closest(".gl-pin") === cur));
    for (const n of names) {
      n.classList.toggle("hid", false);
      const r = n.getBoundingClientRect();
      if (!r.width) continue;
      if (taken.some(t => r.left < t.right + 4 && r.right > t.left - 4 && r.top < t.bottom + 2 && r.bottom > t.top - 2)) n.classList.toggle("hid", true);
      else taken.push(r);
    }
  };
  map.on("zoomend moveend", () => requestAnimationFrame(declutter));

  /* ---------- окно места ---------- */
  const closeCard = () => {
    card.hidden = true; card.innerHTML = "";
    if (active) SP.inno.relayout();
    if (active) { const m = markers.get(active.id); m && m.getElement() && m.getElement().classList.remove("on"); }
    active = null;
  };
  const open = (p, fly) => {
    if (!p) return;
    if (active) { const m0 = markers.get(active.id); m0 && m0.getElement() && m0.getElement().classList.remove("on"); }
    active = p;
    const mk = markers.get(p.id);
    if (mk && mk.getElement()) mk.getElement().classList.add("on");
    const ll = L.latLng(p.ll[1], p.ll[0]);
    const z = fly ? Math.max(map.getZoom(), 5) : map.getZoom();
    // точка — в левой части карты, чтобы окно справа её не закрывало
    // центр свободной части карты: между списком мест (если открыт) и окном места
    const target = () => {
      const W = mapBox.clientWidth, cw = (card.offsetWidth || 360) + 14;
      const left = stage.classList.contains("folded") || !side.offsetWidth ? 0 : side.offsetWidth + 14;
      const cx = (left + (W - cw)) / 2;
      return map.unproject(map.project(ll, z).add([W / 2 - cx, 0]), z);
    };
    card.hidden = false;
    drawCard(p);
    const t = target();
    const px = map.latLngToContainerPoint(ll), lim = side.offsetWidth && !stage.classList.contains("folded") ? side.offsetWidth + 30 : 30;
    if (fly) map.flyTo(t, z, { duration: 1.1 }); else if (px.x < lim || px.x > mapBox.clientWidth - (card.offsetWidth || 360) - 30 || px.y < 30 || px.y > mapBox.clientHeight - 30) map.panTo(t);
    SP.inno.relayout();
    $$(".gl-item", listBox).forEach(n => n.classList.toggle("on", n.dataset.id === p.id));
  };
  const drawCard = p => {
    const tabInfo = SP.GLOBE_LAYERS[tab];
    const cn = SP.globeCountry(p.c);
    const photos = SP.globePhotos(p);
    let pi = 0;
    const name = globePlaceName(p);
    const img = el("img", { class: "gl-photo", src: photos[0], alt: name, title: "Открыть крупно", onclick: () => SP.lightbox(photos[pi], name) });
    const credit = el("div", { class: "gl-credit" });
    const dots = photos.length > 1 ? el("div", { class: "gl-dots" }) : null;
    const show = i => {
      pi = (i + photos.length) % photos.length;
      img.src = photos[pi]; credit.textContent = SP.credit(photos[pi]) || "";
      if (dots) $$("i", dots).forEach((d, j) => d.classList.toggle("on", j === pi));
    };
    if (dots) photos.forEach((x, i) => dots.append(el("i", { onclick: e => { e.stopPropagation(); show(i); } })));
    const fig = el("div", { class: "gl-fig" }, img,
      photos.length > 1 ? el("button", { class: "gl-nav prev", title: "Предыдущее фото", onclick: () => show(pi - 1), html: "‹" }) : null,
      photos.length > 1 ? el("button", { class: "gl-nav next", title: "Следующее фото", onclick: () => show(pi + 1), html: "›" }) : null,
      dots, el("span", { class: "gl-kind", style: { background: tabInfo.color }, text: globePlaceType(p) }));
    img.onerror = () => { fig.classList.add("noimg"); };
    card.innerHTML = "";
    card.append(
      el("button", { class: "x gl-x", title: "Закрыть (Esc)", onclick: closeCard, html: "✕" }),
      fig, credit,
      el("div", { class: "gl-body" },
        el("h3", { text: name }),
        el("div", { class: "gl-where" }, cn.flag ? el("img", { src: cn.flag, alt: "" }) : null,
          el("span", null, cn.name, p.p ? [" · ", el("span", { text: p.p })] : null)),
        el("div", { class: "gl-facts" }, (p.f || []).map(([a, b]) => el("div", null, el("small", { text: a }), el("b", { text: b })))),
        el("p", { class: "gl-d", text: p.d }),
        p.x && p.x.length ? el("div", { class: "gl-x-list" }, el("div", { class: "gl-x-t", text: "Интересно" }), el("ul", null, p.x.map(t => el("li", { text: t })))) : null,
        el("div", { class: "gl-ll", text: fmtLL(p.ll) })));
    show(0);
    card.scrollTop = 0;
  };
  const fmtLL = ([lon, lat]) => {
    const f = v => Math.abs(v).toFixed(2).replace(".", ",") + "°";
    if (lon > 180) lon -= 360;
    if (SP.i18n.language === "en") {
      const degrees = value => Math.abs(value).toFixed(2) + "°";
      return `Coordinates: ${degrees(lat)} ${lat >= 0 ? "N" : "S"}, ${degrees(lon)} ${lon >= 0 ? "E" : "W"}`;
    }
    return `Координаты: ${f(lat)} ${lat >= 0 ? "с. ш." : "ю. ш."}, ${f(lon)} ${lon >= 0 ? "в. д." : "з. д."}`;
  };

  /* ---------- нажатие на страну ---------- */
  map.on("click", e => {
    const c = SP.globeCountryAt(e.latlng.lng, e.latlng.lat);
    if (!c) return;
    const cn = SP.globeCountry(c.a), inf = cn.info;
    const english = SP.i18n.language === "en";
    const pop = !inf.pop ? "" : english ? inf.pop.toLocaleString("en-US") :
      (inf.pop >= 1e6 ? (inf.pop / 1e6).toFixed(1).replace(".", ",") + " млн" : Math.round(inf.pop / 1000) + " тыс.") + " чел.";
    const year = c.a === "RUS" ? "2024" : "2019";
    // считаем места только выбранной темы — точки других тем на карте не видны
    const n = places().filter(p => p.c === c.a).length;
    L.popup({ className: "gl-cpop", maxWidth: 260, autoPan: true })
      .setLatLng(e.latlng)
      .setContent(el("div", { class: "gl-cp" },
        cn.flag ? el("img", { src: cn.flag, alt: "" }) : null,
        el("b", { text: cn.name }),
        inf.cap ? el("span", null, english ? "Capital: " : "Столица: ", el("i", { text: inf.cap, style: { fontStyle: "normal" } })) : null,
        pop ? el("span", { text: english ? `Population: ${pop} (${year})` : `Население: ${pop} (${year})` }) : null,
        el("span", { class: "gl-cp-n" }, SP.GLOBE_LAYERS[tab].icon + " ",
          n ? [el("span", { text: SP.GLOBE_LAYERS[tab].t }), ": " + n] :
            (english ? "No places in this theme" : "В этой теме мест нет"))))
      .openOn(map);
  });

  /* ---------- тема карты ---------- */
  const drawLayerMenu = () => {
    const ti = SP.GLOBE_LAYERS[tab];
    layerBtn.innerHTML = "";
    layerBtn.append(el("span", { class: "gl-layer-ico", text: ti.icon }),
      el("span", { class: "gl-layer-txt" }, el("small", { text: "Тема карты" }), el("b", { text: ti.t })),
      el("span", { class: "gl-layer-car", text: "▾" }));
    layerMenu.innerHTML = "";
    layerMenu.append(el("div", { class: "gl-layer-h", text: "Выбери тему карты" }));
    SP.GLOBE_LAYERS.forEach((x, i) => {
      const k = (SP.GLOBE_PLACES[x.id] || []).length;
      const item = el("button", { class: "gl-layer-item" + (i === tab ? " on" : ""),
        onclick: () => { layerMenu.hidden = true; if (i !== tab) setLayer(i); } },
        el("span", { class: "gl-layer-ico", text: x.icon }),
        el("span", { class: "gl-layer-txt" }, el("b", { text: x.t }), el("small", { text: x.hint })),
        el("span", { class: "gl-layer-n", text: String(k), title: k + " " + plural(k, "место", "места", "мест") }));
      item.style.setProperty("--c", x.color);   // CSS-переменную нельзя задать через style-объект
      layerMenu.append(item);
    });
  };
  const setLayer = i => {
    tab = i; params.layer = SP.GLOBE_LAYERS[i].id; st.globeLayer = params.layer; SP.store.save();
    search.value = ""; map.closePopup(); drawTab();
  };
  layerBtn.onclick = e => { e.stopPropagation(); layerMenu.hidden = !layerMenu.hidden; };
  const onDocClick = e => { if (!layerMenu.hidden && !e.target.closest(".gl-layer")) layerMenu.hidden = true; };
  document.addEventListener("mousedown", onDocClick, true);

  const drawTab = () => {
    const ti = SP.GLOBE_LAYERS[tab];
    closeCard();
    drawLayerMenu();
    placeLayer.clearLayers(); markers = new Map();
    mapBox.style.setProperty("--pin", ti.color);
    stage.style.setProperty("--pin", ti.color);
    layerBtn.title = `Сменить тему карты · сейчас: ${ti.t} (${places().length} ${plural(places().length, "место", "места", "мест")})`;
    for (const p of places()) {
      const name = globePlaceName(p);
      const m = L.marker([p.ll[1], p.ll[0]], { title: name, riseOnHover: true,
        icon: L.divIcon({ className: "gl-pin", iconSize: [0, 0],
          html: el("div", null, el("div", { class: "gl-dot" },
            el("img", { src: SP.globeThumb(p), alt: "", onerror: e => e.target.remove() })),
          el("div", { class: "gl-name", text: name })) }) });
      m.on("click", ev => { L.DomEvent.stopPropagation(ev); map.closePopup(); open(p, false); });
      m.addTo(placeLayer); markers.set(p.id, m);
    }
    drawList();
    requestAnimationFrame(() => typeof declutter === "function" && declutter());
  };
  const drawList = () => {
    listBox.innerHTML = "";
    const q = search.value.trim();
    const all = places().map(p => {
      const country = SP.globeCountry(p.c);
      return [globePlaceName(p), [p.n, country.name, country.originalName, p.p, p.k, SP.i18n.translate(p.p), globePlaceType(p)].filter(Boolean).join(" "), p];
    });
    const searchable = text => norm(text) + " " + norm(SP.i18n.translate(text));
    const found = q ? all.filter(([n, extra]) => (searchable(n) + " " + searchable(extra)).includes(norm(q))) :
      all.slice().sort((a, b) => SP.i18n.translate(a[0]).localeCompare(SP.i18n.translate(b[0]), SP.i18n.locale));
    for (const [, , p] of found) {
      const cn = SP.globeCountry(p.c);
      listBox.append(el("button", { class: "gl-item" + (active && active.id === p.id ? " on" : ""), "data-id": p.id, onclick: () => { map.closePopup(); open(p, true); } },
        el("img", { src: SP.globeThumb(p), alt: "", loading: "lazy", onerror: e => e.target.replaceWith(el("i", { class: "gl-noimg" })) }),
        el("span", null, el("b", { text: globePlaceName(p) }), el("small", null, cn.name,
          p.k ? [" · ", el("span", { text: globePlaceType(p) })] : null))));
    }
    if (!found.length) listBox.append(el("p", { class: "gl-empty", text: "Ничего не найдено" }));
  };
  search.oninput = drawList;

  // Esc закрывает окно места, а не уходит со страницы
  const onKey = e => {
    if (e.key !== "Escape" || $(".lightbox") || $(".modal-bg")) return;
    if (!layerMenu.hidden) { e.stopImmediatePropagation(); layerMenu.hidden = true; return; }
    if (active) { e.stopImmediatePropagation(); closeCard(); }
  };
  document.addEventListener("keydown", onKey, true);
  const ro = new ResizeObserver(() => { map.invalidateSize(); fitMin(); });
  const prev = SP.app.cleanup;
  SP.app.cleanup = () => { document.removeEventListener("keydown", onKey, true); document.removeEventListener("mousedown", onDocClick, true); ro.disconnect(); try { map.remove(); } catch (e) { } prev && prev(); };

  drawTab();
  let started = false;
  const start = () => {
    if (started || !mapBox.isConnected) return;
    started = true;
    map.invalidateSize(); fitMin();
    map.setView([30, 20], Math.max(map.getMinZoom(), 2), { animate: false });
    updateZoom();
    ro.observe(mapBox);
  };
  requestAnimationFrame(start); setTimeout(start, 60);
  return page;
};
