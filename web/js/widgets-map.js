/* ==========================================================================
   Интерактивная карта (подложка — Natural Earth, см. mapdata.js и tools/make_maps.py).
   MAP({
     region: "europe" | "rus" | "med" | "eurasia" | "russia" | "world",
     view: [запад, юг, восток, север]?   — приблизить часть региона,
     title, hint,
     areas:  [{ name, color, poly: [[долгота, широта], …] | polys: [poly, …], d: "описание", stage?, under? (под сушей — океаны) }],
     arrows: [{ path: [[долгота, широта], …], color, name, d, stage? }],
     points: [[долгота, широта, "название", "описание", "img/…"?], …]  (или объекты {ll, t, d, img, stage}),
     labels: [[долгота, широта, "подпись", "big" | "sea"?], …],
     stages: ["IX век", "XI век", …]   — кнопки этапов; stage: номер или массив номеров
   })
   ========================================================================== */
"use strict";

SP.mapProj = function (region, view) {
  const R = SP.MAPDATA[region];
  const [w, s, e, n] = view || R.box;
  const rad = Math.PI / 180;
  const conic = region !== "world" && region !== "med";
  let fwd;
  if (conic) {
    const p1 = (s + (n - s) * 0.2) * rad, p2 = (s + (n - s) * 0.8) * rad, p0 = (s + n) / 2 * rad, l0 = (w + e) / 2 * rad;
    const N = (Math.cos(p1) - Math.cos(p2)) / (p2 - p1), G = Math.cos(p1) / N + p1, r0 = G - p0;
    fwd = (lon, lat) => { const r = G - lat * rad, t = N * (lon * rad - l0); return [r * Math.sin(t), -(r0 - r * Math.cos(t))]; };
  } else {
    const k = Math.cos((s + n) / 2 * rad);
    fwd = (lon, lat) => [lon * rad * k, -lat * rad];
  }
  // рамка вида
  let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
  for (let i = 0; i <= 20; i++) for (const [lo, la] of [[w + (e - w) * i / 20, s], [w + (e - w) * i / 20, n], [w, s + (n - s) * i / 20], [e, s + (n - s) * i / 20]]) {
    const [x, y] = fwd(lo, la); x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y);
  }
  const W = 1000, sc = W / (x1 - x0), H = Math.round((y1 - y0) * sc);
  const P = (lon, lat) => { const [x, y] = fwd(lon, lat); return [(x - x0) * sc, (y - y0) * sc]; };
  return { P, W, H, sc };
};

SP.W.map = function (o) {
  // Early regional maps need a closer view than the later continental maps.
  const initialStage = o.currentStage ?? 0;
  const source = o;
  if (o.stageViews?.[initialStage]) o = { ...o, view: o.stageViews[initialStage] };
  // Historical regions may have their own outlines instead of present-day borders.
  if (o.countries?.some(a => a.polys)) {
    const areas = o.countries.filter(a => a.polys);
    o = { ...o, countries:o.countries.filter(a => !a.polys), areas:areas.concat(o.areas || []), landAreas:true };
  }
  const box = SP.wbox(o.title || "Карта · нажимай на области и точки");
  if (!SP.MAPDATA || !SP.MAPDATA[o.region || "europe"]) { box.append(el("div", { class: "whint", text: "Нет данных карты" })); return box; }
  const region = o.region || "europe";
  let D = SP.MAPDATA[region];
  if ((region === "russia" || region === "eurasia") && o.view?.[2] > 180) {
    // The regional layers end at 180°. Continue Chukotka using Natural Earth’s
    // matching western-hemisphere rings, without changing the shared map data.
    const extra = (SP.MAPDATA.world?.countries.find(c => c.a === "RUS")?.p || [])
      .filter(r => r.every((v, i) => i % 2 || v < -165))
      .map(r => r.map((v, i) => i % 2 ? v : v + 360));
    D = { ...D, land:D.land.concat(extra), countries:D.countries.map(c =>
      c.a === "RUS" ? { ...c, p:c.p.concat(extra) } : c) };
  }
  if (o.frontiers === 1991) {
    // Natural Earth and the local supplement both include the Crimean coast.
    // On end-of-1991 maps keep one ring in Ukraine, without mutating other periods.
    const peninsula = r => r.every((v,i) => i % 2 ? v >= 44 && v < 46.5 : v >= 32 && v < 37);
    const rings = D.countries.find(c => c.a === "RUS").p.filter(peninsula);
    if (rings.length) D = { ...D, countries:D.countries.map(c => {
      if (c.a === "RUS") return { ...c, p:c.p.filter(r => !peninsula(r)) };
      if (c.a === "UKR") return { ...c, p:c.p.filter(r => !peninsula(r)).concat([rings[0]]) };
      return c;
    }) };
  }
  const { P, W, H } = SP.mapProj(region, o.view);
  const flat = (arr, close) => { let d = ""; for (let i = 0; i < arr.length; i += 2) { const [x, y] = P(arr[i], arr[i + 1]); d += (i ? "L" : "M") + x.toFixed(1) + " " + y.toFixed(1); } return d + (close ? "Z" : ""); };
  const coord = (lon, lat) => P(lon, lat).map(v => v.toFixed(1)).join(" ");
  const ll = (pts, close) => {
    let path = "";
    for (const [i, [lon, lat]] of pts.entries()) {
      // Split a voyage at the antimeridian so it resumes on the opposite edge.
      if (i && region === "world" && !close) {
        const [prev, y] = pts[i - 1];
        if (Math.abs(lon - prev) > 180) {
          const edge = prev > 0 ? 180 : -180;
          const span = lon + 2 * edge - prev;
          const cross = span ? y + (lat - y) * (edge - prev) / span : y;
          path += "L" + coord(edge, cross) + "M" + coord(-edge, cross);
        }
      }
      path += (i ? "L" : "M") + coord(lon, lat);
    }
    return path + (close ? "Z" : "");
  };
  SP.mapSerial = (SP.mapSerial || 0) + 1;
  const marker = "route-" + SP.mapSerial, coast = "coast-" + SP.mapSerial;
  let svg = `<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg"><defs>` +
    `<marker id="${marker}" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="context-stroke"/></marker></defs>` +
    `<path class="land" d="${D.land.map(r => flat(r, true)).join("")}"/>` +
    `<path class="lake" d="${D.lakes.map(r => flat(r, true)).join("")}"/>` +
    `<path class="river" d="${D.rivers.map(r => flat(r, false)).join("")}"/><g class="ov"></g></svg>`;
  const stage = el("div", { class: "map-stage", html: svg });
  const ov = stage.querySelector(".ov");
  const info = el("div", { class: "winfo", html: o.hint || (SP.courseText.english ? "Select a coloured area, arrow or point on the map." : "Нажми на цветную область, стрелку или точку на карте.") });
  const items = [];
  const inStage = (it, k) => it.stage == null || k == null || [].concat(it.stage).includes(k);
  const show = (t, d, img) => { info.innerHTML = (img ? `<img class="tl-img" src="${img}" alt="" style="object-position:${SP.focus(img)}">` : "") + `<b>${SP.md(t)}</b>` + (d ? " — " + SP.md(d) : ""); SP.bindThumbnail(info.querySelector(".tl-img"), t); };
  // границы современных стран (по коду ISO-3: "RUS", "UKR"…) — для СССР, Российской империи, России, союзов
  if (o.borders && D.countries) {
    const g = svgEl("g", { class: "borders" });
    for (const c of D.countries) g.append(svgEl("path", { d: c.p.map(r => flat(r, true)).join(""), class: "cborder" }));
    ov.before(g);
  }
  for (const a of o.countries || []) {
    const codes = [].concat(a.a);
    const d = (D.countries || []).filter(c => codes.includes(c.a)).map(c => c.p.map(r => flat(r, true)).join("")).join("");
    const p = svgEl("path", { class: "area", d, fill: a.color, "fill-opacity": a.opacity || 0.42, stroke: a.color });
    p.addEventListener("click", () => show(a.name, a.d, a.img));
    ov.append(p); items.push([a, p]);
  }
  const land = stage.querySelector(".land");
  if (o.landAreas) {
    const clip = svgEl("clipPath", { id: coast });
    clip.append(svgEl("path", { d: land.getAttribute("d") }));
    stage.querySelector("defs").append(clip);
  }
  for (const a of o.areas || []) {
    // under: true — область рисуется ПОД сушей (океаны и моря: многоугольник можно провести через материки, суша его закроет)
    const p = svgEl("path", { class: "area", d: [].concat(a.polys || [a.poly]).map(q => ll(q, true)).join(""), fill: a.color, "fill-opacity": a.opacity || 0.42, stroke: a.color });
    p.addEventListener("click", () => show(a.name, a.d, a.img));
    if (o.landAreas && !a.under) p.setAttribute("clip-path", "url(#" + coast + ")");
    if (a.under) land.before(p); else ov.append(p);
    items.push([a, p]);
  }
  for (const a of o.arrows || []) {
    const p = svgEl("path", { class: "arrow", d: ll(a.path, false), stroke: a.color || "#c92a2a", "marker-end": "url(#" + marker + ")" });
    const hit = svgEl("path", { d: ll(a.path, false), stroke: "transparent", "stroke-width": 16, fill: "none", style: "cursor:pointer" });
    hit.addEventListener("click", () => show(a.name || "Направление", a.d));
    const g = svgEl("g"); g.append(p, hit); ov.append(g); items.push([a, g]);
  }
  for (const [lo, la, t, kind] of o.labels || []) {
    const [x, y] = P(lo, la);
    const tx = svgEl("text", { x, y, class: "lbl " + (kind || ""), "text-anchor": "middle" }); tx.textContent = t; ov.append(tx);
  }
  const index = o.indexed && el("div", { class: "dchips", translate: "no" });
  if (index && !o.hint) info.textContent = SP.courseText.english
    ? "Choose a number on the map or a name below."
    : "Выбери номер на карте или название под ней.";
  info.setAttribute("aria-live", "polite");
  for (const [i, p0] of (o.points || []).entries()) {
    const p = Array.isArray(p0) ? { ll: [p0[0], p0[1]], t: p0[2], d: p0[3], img: p0[4] } : p0;
    const [x, y] = P(p.ll[0], p.ll[1]);
    const name = stripHtml(SP.md(p.t));
    const g = svgEl("g", { class: "pt", role: "button", tabindex: "0", "aria-label": name });
    const [dx, dy] = index && o.offsets && o.offsets[i] || [0, 0];
    const colour = p.color || (p.cap ? "#c92a2a" : "#1e2230");
    const c = svgEl("circle", { cx: x + dx, cy: y + dy, r: index ? 13 : p.cap ? 7 : 5.5, fill: colour });
    const tx = svgEl("text", { x: x + (index ? dx : 9), y: y + dy + 4.5 });
    if (index) {
      if (dx || dy) {
        g.append(svgEl("line", { x1:x, y1:y, x2:x+dx, y2:y+dy, stroke:colour, "stroke-width":1.8 }),
          svgEl("circle", { cx:x, cy:y, r:4, fill:colour, style:"stroke-width:1" }));
      }
      tx.setAttribute("style", "text-anchor:middle;fill:white;stroke:none;font-size:14px");
      tx.textContent = i + 1;
      const title = svgEl("title"); title.textContent = name; g.append(title);
      const b = el("button", { class:"pt-lg", "aria-pressed":"false", text:(i + 1) + ". " + name, onclick:() => g.dispatchEvent(new Event("click")) });
      index.append(b); items.push([p,b]);
    } else tx.textContent = p.t;
    g.append(c, tx);
    g.addEventListener("click", () => {
      if (index) {
        for (const [n, btn] of [...index.children].entries()) btn.setAttribute("aria-pressed", String(n === i));
        for (const dot of ov.querySelectorAll(".pt[aria-pressed=true]")) dot.setAttribute("aria-pressed", "false");
        g.setAttribute("aria-pressed", "true");
      }
      show(p.t, p.d, p.img);
    });
    g.addEventListener("keydown", e => {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); g.dispatchEvent(new Event("click")); }
    });
    ov.append(g); items.push([p, g]);
  }
  for (const [item, group] of items) {
    if (!item.name) continue;
    const target = group.matches(".area") ? group : group.querySelector(".arrow")?.nextElementSibling;
    if (!target) continue;
    target.setAttribute("role", "button");
    target.setAttribute("tabindex", "0");
    target.setAttribute("aria-label", stripHtml(SP.md(item.name)));
    target.addEventListener("keydown", e => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        if (!e.repeat) target.dispatchEvent(new Event("click"));
      }
    });
  }
  box.append(stage);
  if (index) box.append(index);
  const leg = [...(o.countries || []), ...(o.areas || [])].filter(a => a.legend !== false);
  const legend = el("div", { class:"map-legend" });
  const updateLegend = k => {
    const visible = new Map(leg.filter(a => inStage(a, k)).map(a => [a.name, a]));
    legend.replaceChildren(...[...visible.values()].map(a =>
      el("span", {role:"button", tabindex:0, style:{cursor:"pointer"},
        onclick:() => show(a.name, a.d, a.img),
        onkeydown:e => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            if (!e.repeat) e.currentTarget.click();
          }
        }
      }, el("i", { style:{ background:a.color } }), stripHtml(SP.md(a.name)))));
    legend.hidden = visible.size === 0;
  };
  if (leg.length) box.append(legend);
  if (!o.stages) updateLegend(null);
  if (o.stages) {
    const prompt = info.innerHTML;
    const btns = el("div", { class: "map-stages" });
    const set = k => {
      if (o.stageViews && k !== initialStage) {
        const next = SP.W.map({ ...source, currentStage:k });
        box.replaceWith(next);
        next.querySelectorAll(".map-stages button")[k].focus({ preventScroll:true });
        return;
      }
      $$("button", btns).forEach((b, i) => {
        b.classList.toggle("primary", i === k);
        b.setAttribute("aria-pressed", String(i === k));
      });
      for (const [it, node] of items) {
        node.style.display = inStage(it, k) ? "" : "none";
        if (node.hasAttribute("aria-pressed")) node.setAttribute("aria-pressed", "false");
      }
      updateLegend(k);
      info.innerHTML = o.stageInfo?.[k] ? SP.md(o.stageInfo[k]) : prompt;
    };
    o.stages.forEach((t, k) => btns.append(el("button", { class: "btn small", text: t, onclick: () => set(k) })));
    box.insertBefore(btns, stage);
    set(initialStage);
  }
  box.append(info);
  return box;
};
