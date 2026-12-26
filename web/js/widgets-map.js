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
  const box = SP.wbox(o.title || "Карта · нажимай на области и точки");
  if (!SP.MAPDATA || !SP.MAPDATA[o.region || "europe"]) { box.append(el("div", { class: "whint", text: "Нет данных карты" })); return box; }
  const region = o.region || "europe";
  const D = SP.MAPDATA[region];
  const { P, W, H } = SP.mapProj(region, o.view);
  const flat = (arr, close) => { let d = ""; for (let i = 0; i < arr.length; i += 2) { const [x, y] = P(arr[i], arr[i + 1]); d += (i ? "L" : "M") + x.toFixed(1) + " " + y.toFixed(1); } return d + (close ? "Z" : ""); };
  const ll = (pts, close) => pts.map(([lo, la], i) => { const [x, y] = P(lo, la); return (i ? "L" : "M") + x.toFixed(1) + " " + y.toFixed(1); }).join("") + (close ? "Z" : "");
  let svg = `<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg"><defs>` +
    `<marker id="mah" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="context-stroke"/></marker></defs>` +
    `<path class="land" d="${D.land.map(r => flat(r, true)).join("")}"/>` +
    `<path class="lake" d="${D.lakes.map(r => flat(r, true)).join("")}"/>` +
    `<path class="river" d="${D.rivers.map(r => flat(r, false)).join("")}"/><g class="ov"></g></svg>`;
  const stage = el("div", { class: "map-stage", html: svg });
  const ov = stage.querySelector(".ov");
  const info = el("div", { class: "winfo", html: o.hint || "Нажми на цветную область, стрелку или точку на карте." });
  const items = [];
  const inStage = (it, k) => it.stage == null || k == null || [].concat(it.stage).includes(k);
  const show = (t, d, img) => { info.innerHTML = (img ? `<img class="tl-img" src="${img}" alt="" style="object-position:${SP.focus(img)}">` : "") + `<b>${SP.md(t)}</b>` + (d ? " — " + SP.md(d) : ""); const im = info.querySelector(".tl-img"); if (im) im.onclick = () => SP.lightbox(img, stripHtml(SP.md(t))); };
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
  for (const a of o.areas || []) {
    // under: true — область рисуется ПОД сушей (океаны и моря: многоугольник можно провести через материки, суша его закроет)
    const p = svgEl("path", { class: "area", d: [].concat(a.polys || [a.poly]).map(q => ll(q, true)).join(""), fill: a.color, "fill-opacity": a.opacity || 0.42, stroke: a.color });
    p.addEventListener("click", () => show(a.name, a.d, a.img));
    if (a.under) land.before(p); else ov.append(p);
    items.push([a, p]);
  }
  for (const a of o.arrows || []) {
    const p = svgEl("path", { class: "arrow", d: ll(a.path, false), stroke: a.color || "#c92a2a", "marker-end": "url(#mah)" });
    const hit = svgEl("path", { d: ll(a.path, false), stroke: "transparent", "stroke-width": 16, fill: "none", style: "cursor:pointer" });
    hit.addEventListener("click", () => show(a.name || "Направление", a.d));
    const g = svgEl("g"); g.append(p, hit); ov.append(g); items.push([a, g]);
  }
  for (const [lo, la, t, kind] of o.labels || []) {
    const [x, y] = P(lo, la);
    const tx = svgEl("text", { x, y, class: "lbl " + (kind || ""), "text-anchor": "middle" }); tx.textContent = t; ov.append(tx);
  }
  for (const p0 of o.points || []) {
    const p = Array.isArray(p0) ? { ll: [p0[0], p0[1]], t: p0[2], d: p0[3], img: p0[4] } : p0;
    const [x, y] = P(p.ll[0], p.ll[1]);
    const g = svgEl("g", { class: "pt" });
    const c = svgEl("circle", { cx: x, cy: y, r: p.cap ? 7 : 5.5, fill: p.color || (p.cap ? "#c92a2a" : "#1e2230") });
    const tx = svgEl("text", { x: x + 9, y: y + 4.5 }); tx.textContent = p.t;
    g.append(c, tx);
    g.addEventListener("click", () => { show(p.t, p.d, p.img); });
    ov.append(g); items.push([p, g]);
  }
  box.append(stage);
  if (o.stages) {
    const btns = el("div", { class: "map-stages" });
    const set = k => {
      $$("button", btns).forEach((b, i) => b.classList.toggle("primary", i === k));
      for (const [it, node] of items) node.style.display = inStage(it, k) ? "" : "none";
      if (o.stageInfo && o.stageInfo[k]) info.innerHTML = SP.md(o.stageInfo[k]);
    };
    o.stages.forEach((t, k) => btns.append(el("button", { class: "btn small", text: t, onclick: () => set(k) })));
    box.insertBefore(btns, stage);
    set(0);
  }
  const leg = [...(o.countries || []), ...(o.areas || [])].filter(a => a.legend !== false);
  if (leg.length) box.append(el("div", { class: "map-legend" }, [...new Map(leg.map(a => [a.name, a])).values()].map(a => el("span", null, el("i", { style: { background: a.color } }), a.name))));
  box.append(info);
  return box;
};
