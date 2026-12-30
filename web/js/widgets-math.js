/* ==========================================================================
   Виджеты: математика (1–11 класс)
   ========================================================================== */
"use strict";

const INK = "#1e2230", ACC = "#4c5fd5", RED = "#e03131", OK = "#2f9e44", MUT = "#9a9586", GRID = "#ece8de";

/** Квадрат/прямоугольник: рисуется сам, считается периметр и площадь.
 *  o: {a:4, b?:3, mode:'perimeter'|'area'|'root'} */
SP.W.square = function (o) {
  const rect = o.b != null;
  const en=SP.courseText.english;
  const unit=en?" cm":" см";
  const title=o.mode==="area"?(en?"Area":"Площадь"):o.mode==="root"?(en?"Finding a square’s side from its area":"Сторона квадрата по площади"):(en?"Perimeter":"Периметр");
  const box=SP.wbox(o.title || title+(en?" · click to pause":" · нажми для паузы"));
  const [cv, c] = SP.canvas(640, 330);
  box.append(cv);
  let A = o.a || 4, B = rect ? o.b : A;
  const mode = o.mode || "perimeter";
  const ctl = SP.loop(box, (t) => {
    const cell = Math.min(36, 250 / Math.max(A, B));
    const w = A * cell, h = B * cell, x0 = 70, y0 = 30 + (260 - h) / 2;
    const T1 = 4 * 0.7, T2 = mode === "perimeter" ? 0 : A * B * 0.08;
    const cyc = T1 + T2 + 2.5;
    const tt = t % cyc;
    c.clearRect(0, 0, c.W, c.H);
    // сетка
    c.strokeStyle = GRID; c.lineWidth = 1;
    for (let i = 0; i <= A; i++) { c.beginPath(); c.moveTo(x0 + i * cell, y0); c.lineTo(x0 + i * cell, y0 + h); c.stroke(); }
    for (let j = 0; j <= B; j++) { c.beginPath(); c.moveTo(x0, y0 + j * cell); c.lineTo(x0 + w, y0 + j * cell); c.stroke(); }
    // заливка клеток
    if (mode !== "perimeter") {
      const n = clamp(Math.floor((tt - T1) / 0.08), 0, A * B);
      for (let k = 0; k < n; k++) {
        const i = k % A, j = Math.floor(k / A);
        c.fillStyle = "rgba(76,95,213,.18)"; c.fillRect(x0 + i * cell + 2, y0 + j * cell + 2, cell - 4, cell - 4);
        if (cell > 22) { c.fillStyle = ACC; c.font = "600 11px Manrope"; c.textAlign = "center"; c.fillText(k + 1, x0 + i * cell + cell / 2, y0 + j * cell + cell / 2 + 4); }
      }
    }
    // стороны
    const sides = [[x0, y0, x0 + w, y0, A], [x0 + w, y0, x0 + w, y0 + h, B], [x0 + w, y0 + h, x0, y0 + h, A], [x0, y0 + h, x0, y0, B]];
    c.lineCap = "round"; c.lineWidth = 4;
    let shown = [];
    sides.forEach((s, i) => {
      const p = clamp((tt - i * 0.7) / 0.7, 0, 1);
      if (p <= 0) return;
      c.strokeStyle = [RED, ACC, OK, "#f08c00"][i];
      c.beginPath(); c.moveTo(s[0], s[1]); c.lineTo(s[0] + (s[2] - s[0]) * p, s[1] + (s[3] - s[1]) * p); c.stroke();
      if (p === 1) {
        shown.push(s[4]);
        c.fillStyle = c.strokeStyle; c.font = "700 16px Manrope"; c.textAlign = "center";
        const mx = (s[0] + s[2]) / 2, my = (s[1] + s[3]) / 2;
        const solved = mode !== "root" || tt >= T1 + T2;
        c.fillText((solved ? s[4] : "?") + unit, mx + (i === 1 ? 30 : i === 3 ? -28 : 0), my + (i === 0 ? -10 : i === 2 ? 22 : 5));
      }
    });
    // текст справа
    const tx = Math.max(x0 + w + 70, 360);
    c.textAlign = "left"; c.fillStyle = INK;
    c.font = "italic 700 22px Lora";
    if (mode === "perimeter") {
      if(shown.length)c.fillText((shown.length===4?"P = ":"")+shown.join(" + ")+(shown.length===4?" = "+(2*(A+B))+unit:""),tx,110,625-tx);
      c.font = "15px Manrope"; c.fillStyle = MUT;
      c.fillText(en?"Perimeter is the sum of all side lengths":"Периметр — сумма длин всех сторон", tx, 145,625-tx);
      if (shown.length === 4) { c.fillStyle = ACC; c.font = "italic 700 20px Lora"; c.fillText(rect ? "P = 2 · (a + b)" : "P = 4 · a", tx, 190); }
    } else {
      const n = clamp(Math.floor((tt - T1) / 0.08), 0, A * B);
      if (mode === "root") {
        c.fillText("S = " + (A * B) + unit+"²", tx, 100);
        c.font = "15px Manrope"; c.fillStyle = MUT; c.fillText(en?"How long is one side?":"Какой длины сторона?", tx, 132);
        if (n === A * B) { c.fillStyle = ACC; c.font = "italic 700 24px Lora"; c.fillText("a = √" + (A * B) + " = " + A + unit, tx, 180); c.font = "15px Manrope"; c.fillStyle = MUT; c.fillText((en?"because ":"потому что ") + A + " · " + A + " = " + A * A, tx, 210); }
      } else {
        c.fillText((en?"Coloured: ":"Закрашено: ") + n + (en?" of ":" из ") + (A*B), tx, 100,625-tx);
        c.font = "15px Manrope"; c.fillStyle = MUT; c.fillText(en?"Each square covers 1 cm²":"Каждая клетка — 1 см²", tx, 132);
        if (n === A * B) { c.fillStyle = ACC; c.font = "italic 700 22px Lora"; c.fillText("S = " + A + " · " + B + " = " + A * B + unit+"²", tx, 180); }
      }
    }
  }, { clickPause: true });
  const ctrls = el("div", { class: "wctrl" },
    SP.slider(rect ? "a =" : en?"Side a =":"Сторона a =", 1, 8, 1, A, v => { A = v; if (!rect) B = v; ctl.redraw();update(); }),
    rect ? SP.slider("b =", 1, 7, 1, B, v => { B = v; ctl.redraw();update(); }) : null);
  const status=el("div",{class:"winfo",role:"status",translate:"no"});
  function update(){
    status.textContent=mode==="root"?"S = "+(A*A)+unit+"², a = √"+(A*A)+" = "+A+unit:
      mode==="perimeter"?"P = "+[A,B,A,B].join(" + ")+" = "+(2*(A+B))+unit:
      "S = "+A+" × "+B+" = "+(A*B)+unit+"²";
  }
  cv.tabIndex=0;
  cv.setAttribute("aria-label",title+(en?". Press Space to pause or resume.":". Пробел останавливает и возобновляет показ."));
  cv.onkeydown=e=>{if(e.key===" "){e.preventDefault();if(!e.repeat)ctl.pause();}};
  box.append(ctrls,status);
  update();
  return box;
};

/** Перетаскивание чисел в пример: неверно — красный и фишки отлетают назад.
 *  o: {puzzles:[{expr:"_ + _ = 10", chips:[3,7,5,2]}, ...]} (_ — ячейка) */
SP.W.dragmath = function (o) {
  const en = SP.courseText.english;
  const box = SP.wbox(o.title || (en ? "Make a true statement · select or drag numbers" : "Собери верный пример · выбирай или перетаскивай числа"));
  let idx = 0;
  const stage = el("div");
  const info = el("div", { class: "winfo center", "aria-live":"polite", translate:"no" });
  box.append(stage, info);
  const evalSide = s => { s = s.replace(/×|·/g, "*").replace(/:|÷/g, "/").replace(/−/g, "-"); if (!/^[\d+\-*/(). ]+$/.test(s)) return NaN; try { return Function("return (" + s + ")")(); } catch (e) { return NaN; } };
  const test = expr => {
    const m = expr.match(/^(.*?)(=|>|<)(.*)$/); if (!m) return false;
    const a = evalSide(m[1]), b = evalSide(m[3]);
    if (!Number.isFinite(a) || !Number.isFinite(b)) return false;
    return m[2] === "=" ? Math.abs(a - b) < 1e-9 : m[2] === ">" ? a > b : a < b;
  };
  const show = () => {
    const pz = o.puzzles[idx];
    stage.innerHTML = "";
    info.textContent = en
      ? `Example ${idx+1} of ${o.puzzles.length}. Select or drag the numbers to fill the gaps.`
      : `Пример ${idx+1} из ${o.puzzles.length}. Выбери числа по порядку или перетащи их в ячейки.`;
    const row = el("div", { class: "dm-row" });
    const gaps = [];
    pz.expr.split(/(_)/).forEach(p => { if (p === "_") { const g = el("span", { class: "gap" }); gaps.push(g); row.append(g); } else if (p) row.append(el("span", { text: p })); });
    const bank = el("div", { class: "chips bank dm-bank" });
    const chips = pz.chips.map(v => el("div", { class: "dchip", text: v }));
    bank.append(...chips);
    stage.append(row, bank);
    const checkAll = () => {
      if (gaps.some(g => !g.querySelector(".dchip"))) { row.classList.remove("wrong"); return; }
      let s = ""; let gi = 0;
      pz.expr.split(/(_)/).forEach(p => { s += p === "_" ? gaps[gi++].querySelector(".dchip").textContent : p; });
      if (test(s)) {
        row.classList.add("solved"); gaps.forEach(g => g.classList.add("goodgap"));
        info.replaceChildren(el("b",{style:{color:"var(--ok)"},text:en ? "Correct! " : "Верно! "}));
        if (idx < o.puzzles.length - 1) info.append(el("button", { class: "wbtn", text: en ? "Next example →" : "Следующий пример →", onclick: () => { idx++; show(); stage.querySelector(".dchip").focus({preventScroll:true}); } }));
        else info.append(el("button", { class: "wbtn", text: en ? "Start again ↺" : "Сначала ↺", onclick: () => { idx = 0; show(); stage.querySelector(".dchip").focus({preventScroll:true}); } }));
      } else {
        row.classList.add("wrong"); gaps.forEach(g => g.classList.add("badgap"));
        info.replaceChildren(el("b",{style:{color:"var(--bad)"},text:en ? "Try a different combination." : "Попробуй другую комбинацию чисел."}));
        setTimeout(() => { gaps.forEach(g => { g.classList.remove("badgap", "filled"); const ch = g.querySelector(".dchip"); if (ch) bank.append(ch); }); row.classList.remove("wrong"); }, 900);
      }
    };
    chips.forEach(ch => {
      const opts = {
      scope: stage,
      targets: ".dm-row .gap, .dm-bank",
      onDrop: tg => {
        if (row.matches(".solved,.wrong")) return;
        if (!tg || tg.classList.contains("bank")) bank.append(ch);
        else { const old = tg.querySelector(".dchip"); if (old) bank.append(old); tg.append(ch); }
        gaps.forEach(g => g.classList.toggle("filled", !!g.querySelector(".dchip")));
        checkAll();
      },
      onClick: () => {
        if (row.matches(".solved,.wrong")) return;
        if (ch.parentElement !== bank) bank.append(ch); else { const g = gaps.find(g => !g.querySelector(".dchip")); if (g) g.append(ch); }
        gaps.forEach(g => g.classList.toggle("filled", !!g.querySelector(".dchip")));
        checkAll();
      },
      };
      SP.dnd(ch, opts);
      ch.tabIndex = 0;
      ch.setAttribute("role","button");
      ch.onkeydown = e => {
        if (e.key !== "Enter" && e.key !== " ") return;
        e.preventDefault();
        if (e.repeat || row.matches(".solved,.wrong")) return;
        opts.onClick();
        const target = row.classList.contains("solved") ? info.querySelector("button") : bank.querySelector(".dchip");
        target?.focus({preventScroll:true});
      };
    });
  };
  show();
  return box;
};

/** Числовой луч со «скачками»: a + b. o: {a:3, b:4, min:0, max:15, op:'+'|'-'} */
/** Проверка принадлежности точки лучу или ограниченному промежутку. */
SP.W.interval = function(o) {
  const en=SP.courseText.english;
  const box=SP.wbox(SP.i18n.translate(o.title));
  box.setAttribute("translate","no");
  const sets=[
    ["x > 3",3,false,null,false],
    ["x ≥ 3",3,true,null,false],
    ["−1 < x ≤ 4",-1,false,4,true],
    ["x < −3",null,false,-3,false],
    ["x ≤ −3",null,false,-3,true]
  ];
  const plot=el("div"),value=el("div",{class:"bigtext",role:"status"}),rule=el("div",{class:"whint center"});
  const controls=el("div",{class:"wctrl",style:{justifyContent:"center"}});
  const fmt=n=>String(n).replace("-", "−").replace(".",en?".":",");
  const X=x=>320+x*46;
  let index=0,probe=3;
  const slider=SP.slider("x =", -6,6,.5,probe,v=>{probe=v;draw();},fmt);
  const buttons=sets.map(([label],i)=>el("button",{class:"colm-tab",text:label,onclick:()=>{
    index=i;draw();
  }}));
  function draw(){
    const [label,a,left,b,right]=sets[index];
    const yes=(a==null||probe>a||(left&&probe===a))&&(b==null||probe<b||(right&&probe===b));
    const lo=a==null?16:X(a),hi=b==null?624:X(b);
    const interval=(left?"[":"(")+(a==null?"−∞":fmt(a))+(en?", ":"; ")+(b==null?"+∞":fmt(b))+(right?"]":")");
    let g='<path d="M16 96H624l-11 -6v12l11 -6" fill="#263353" stroke="#263353" stroke-width="2"/>';
    for(let i=-6;i<=6;i++)g+='<path d="M'+X(i)+' 90v13" stroke="#263353" stroke-width="2"/><text x="'+X(i)+'" y="126">'+fmt(i)+'</text>';
    g+='<path d="M'+lo+' 96H'+hi+'" stroke="#3659cf" stroke-width="6"/>';
    for(const [x,closed,side] of [[a,left,-1],[b,right,1]]){
      if(x==null)g+='<path d="M'+(side<0?16:624)+' 96l'+(-13*side)+' -9v18z" fill="#3659cf"/>';
      else g+='<circle cx="'+X(x)+'" cy="96" r="8" fill="'+(closed?"#3659cf":"white")+'" stroke="#3659cf" stroke-width="3"/>';
    }
    const color=yes?"#14685f":"#b53826";
    g+='<text x="'+X(probe)+'" y="28" fill="'+color+'">'+fmt(probe)+'</text><path d="M'+X(probe)+' 39V76m-7 -10l7 10l7 -10" fill="none" stroke="'+color+'" stroke-width="3"/>';
    plot.innerHTML='<svg class="fig" viewBox="0 0 640 144" font-size="16" font-family="Manrope" text-anchor="middle" font-weight="800" fill="#243255">'+g+'</svg>';
    buttons.forEach((b,i)=>{b.classList.toggle("on",i===index);b.setAttribute("aria-pressed",String(i===index));});
    value.textContent=label+"   ·   "+interval+"   ·   "+fmt(probe)+(yes?(en?" is included":" входит"):(en?" is excluded":" не входит"));
    rule.textContent=en?"An open circle and a round bracket exclude an endpoint. A filled circle and a square bracket include it. A blue arrow shows that the interval continues indefinitely.":
      "Пустая точка и круглая скобка исключают границу, закрашенная точка и квадратная скобка включают её. Синяя стрелка показывает, что промежуток продолжается неограниченно.";
  }
  controls.append(...buttons);
  box.append(controls,plot,value,el("div",{class:"wctrl"},slider),rule);
  draw();
  return box;
};

SP.W.numline = function (o) {
  const box = SP.wbox(o.title || "Числовой луч");
  const min = o.min ?? 0, max = o.max ?? 15;
  let a = o.a ?? 3, b = o.b ?? 4, op = o.op || "+";
  const svgBox = el("div");
  const info = el("div", { class: "bigtext" });
  const draw = () => {
    const W = 640, X = v => 30 + (v - min) / (max - min) * (W - 60);
    const res = op === "+" ? a + b : a - b;
    let s = `<svg class="fig" viewBox="0 0 ${W} 150"><line x1="20" y1="110" x2="${W - 10}" y2="110" stroke="${INK}" stroke-width="2"/><path d="M${W - 18} 104 L${W - 8} 110 L${W - 18} 116" fill="none" stroke="${INK}" stroke-width="2"/>`;
    for (let v = min; v <= max; v++) s += `<line x1="${X(v)}" y1="104" x2="${X(v)}" y2="116" stroke="${INK}" stroke-width="1.5"/><text x="${X(v)}" y="136" text-anchor="middle" font-size="14" font-family="Manrope" fill="${v === a ? ACC : v === res ? OK : INK}" font-weight="${v === a || v === res ? 800 : 500}">${v}</text>`;
    const dir = op === "+" ? 1 : -1;
    for (let k = 0; k < b; k++) {
      const x1 = X(a + dir * k), x2 = X(a + dir * (k + 1)), mx = (x1 + x2) / 2;
      s += `<path d="M${x1} 106 Q${mx} 50 ${x2} 106" fill="none" stroke="${op === "+" ? OK : RED}" stroke-width="2.5" stroke-dasharray="200" stroke-dashoffset="200"><animate attributeName="stroke-dashoffset" from="200" to="0" dur=".35s" begin="${k * 0.35}s" fill="freeze"/></path>`;
      s += `<text x="${mx}" y="64" text-anchor="middle" font-size="12" font-weight="800" fill="${op === "+" ? OK : RED}" opacity="0">${op}1<animate attributeName="opacity" from="0" to="1" dur=".2s" begin="${k * 0.35 + 0.2}s" fill="freeze"/></text>`;
    }
    s += `<circle cx="${X(a)}" cy="110" r="7" fill="${ACC}"/><circle cx="${X(res)}" cy="110" r="7" fill="${OK}" opacity="0"><animate attributeName="opacity" to="1" dur=".3s" begin="${b * 0.35}s" fill="freeze"/></circle></svg>`;
    svgBox.innerHTML = s;
    info.textContent = `${a} ${op === "+" ? "+" : "−"} ${b} = ${res}`;
  };
  const steps = SP.slider(SP.courseText.english ? "Steps" : "Число шагов", 0, 9, 1, b, v => { b = v; draw(); });
  const updateRange = () => {
    const limit = Math.min(9, op === "+" ? max - a : a - min);
    steps.querySelector("input").max = limit;
    steps.set(Math.min(limit, b));
  };
  const ctrls = el("div", { class: "wctrl" },
    SP.slider(SP.courseText.english ? "Starting number" : "Стартовое число", min, max, 1, a, v => { a = v; updateRange(); }),
    steps,
    el("button", { class: "wbtn", text: "+ / −", onclick: () => { op = op === "+" ? "-" : "+"; updateRange(); } }));
  box.append(svgBox, info, ctrls);
  updateRange();
  return box;
};

/** Дроби: круг-пицца и полоска. o: {n:3, d:8} */
SP.W.fraction = function (o) {
  const en=SP.courseText.english;
  const box=SP.wbox(o.title || (en?"Fractions · parts of one whole":"Дроби · части одного целого"));
  let n = o.n ?? 3, d = o.d ?? 8;
  const view = el("div",{translate:"no"});
  const info=el("div",{class:"winfo",role:"status",translate:"no"});
  const draw = () => {
    n = Math.min(n, d);
    let s = `<svg class="fig" viewBox="0 0 640 230">`;
    const cx = 120, cy = 115, r = 95;
    for (let i = 0; i < d; i++) {
      const a1 = -Math.PI / 2 + i / d * 2 * Math.PI, a2 = a1 + 2 * Math.PI / d;
      const p = d === 1 ? `<circle cx="${cx}" cy="${cy}" r="${r}"` : `<path d="M${cx} ${cy} L${cx + r * Math.cos(a1)} ${cy + r * Math.sin(a1)} A${r} ${r} 0 0 1 ${cx + r * Math.cos(a2)} ${cy + r * Math.sin(a2)} Z"`;
      s += `${p} fill="${i < n ? "#ffa94d" : "#fff"}" stroke="${INK}" stroke-width="2"/>`;
    }
    const bx = 270, bw = 340;
    for (let i = 0; i < d; i++) s += `<rect x="${bx + i * bw / d}" y="40" width="${bw / d}" height="46" fill="${i < n ? ACC : "#fff"}" fill-opacity="${i < n ? .8 : 1}" stroke="${INK}" stroke-width="2"/>`;
    s += `<text x="${bx}" y="140" font-family="Lora" font-style="italic" font-weight="700" font-size="40" fill="${INK}">${n}</text><line x1="${bx - 4}" y1="152" x2="${bx + 50}" y2="152" stroke="${INK}" stroke-width="3"/><text x="${bx}" y="192" font-family="Lora" font-style="italic" font-weight="700" font-size="40" fill="${INK}">${d}</text>`;
    const parts=en?["Numerator","parts selected","Denominator","equal parts per whole"]:
      ["Числитель","сколько частей взяли","Знаменатель","равных частей в целом"];
    for(let i=0;i<4;i++){
      s+='<text x="350" y="'+[113,135,174,196][i]+'" font-family="Manrope" font-size="16" font-weight="'+
        (i%2?500:800)+'" fill="'+(i%2?MUT:INK)+'">'+parts[i]+'</text>';
    }
    s+="</svg>";
    let gcd=d,k=n;
    while(k)[gcd,k]=[k,gcd%k];
    const frac=n+"/"+d;
    if(o.primary){
      const what=en?(n===0?"Nothing is shaded.":n===d?"The whole shape is shaded.":n+" of "+d+" equal parts "+(n===1?"is":"are")+" shaded."):
        (n===0?"Нет закрашенных частей.":n===d?"Закрашена вся фигура.":"Закрашено частей — "+n+" из "+d+".");
      info.textContent=frac+(n===0?" = 0":n===d?" = 1":gcd>1?" = "+(n/gcd)+"/"+(d/gcd):"")+" · "+what;
    }else{
      const fmt=v=>v.toLocaleString(SP.i18n.locale,{maximumFractionDigits:3});
      info.textContent=frac+(n*1000%d?" ≈ ":" = ")+fmt(n/d)+"    ·    "+frac+
        (n*100000%d?" ≈ ":" = ")+fmt(100*n/d)+"%";
    }
    view.innerHTML = s;
  };
  const numerator = SP.slider(en?"Parts selected":"Взяли частей", 0, d, 1, n, v => { n = v; draw(); });
  box.append(view, el("div", { class: "wctrl" }, numerator,
    SP.slider(en?"Total parts":"Всего частей", 1, 12, 1, d, v => {
      d = v; numerator.querySelector("input").max = d; numerator.set(Math.min(n, d));
    })),info);
  draw();
  return box;
};

/** График функции с ползунками параметров.
 *  o: {fn:"k*x+b", params:{k:[-5,5,0.5,1], b:[-5,5,1,0]}, label:"y = kx + b", range:10} */
SP.W.plot = function (o) {
  // o.range: число R (оси от −R до R, масштаб по x и y одинаковый) или отрезок [xmin, xmax] (высота — o.yrange или по самой функции);
  // o.area: [a, b] — закрасить площадь под первым графиком и посчитать интеграл (o.areaSlider — ползунок для b)
  const en=SP.courseText.english;
  const box = SP.wbox(o.title?SP.i18n.translate(o.title):(en?"Graph of a function":"График функции"));
  const num=n=>String(Math.round(n*100)/100).replace("-", "−").replace(".",en?".":",");
  const point=(x,y)=>"("+num(x)+(en?", ":"; ")+num(y)+")";
  const [cv, c] = SP.canvas(640, 380);
  const vals = {};
  const names = Object.keys(o.params || {});
  names.forEach(k => vals[k] = o.params[k][3]);
  const fns = [].concat(o.fn);
  const fs = fns.map(f => Function(...names, "x", "with(Math){return " + f + "}"));
  const val = (f, x) => { try { return f(...names.map(n => vals[n]), x); } catch (e) { return NaN; } };
  let area = o.area ? o.area.slice() : null;
  const label=el("div",{class:"bigtext",role:"status",translate:"no"});
  const detail=el("div",{class:"whint center",translate:"no"});
  const linear=fns[0]==="k*x+b",quadratic=fns[0]==="a*x*x+b*x+c",market=fns[0]==="10-x"&&fns[1]==="x";
  const view = () => {
    // The full price and quantity range is non-negative. Leave a margin for the axis labels.
    if(market)return [-1,11,-1,11];
    if (!Array.isArray(o.range)) { const R = +o.range || (linear?12:quadratic?17:10), hy = R * c.H / c.W; return [-R, R, -hy, hy]; }
    const [x0, x1] = o.range;
    if (o.yrange) return [x0, x1, ...o.yrange];
    let lo = 0, hi = 0;
    for (let i = 0; i <= 120; i++) for (const f of fs) { const y = val(f, x0 + (x1 - x0) * i / 120); if (isFinite(y)) { lo = Math.min(lo, y); hi = Math.max(hi, y); } }
    const pad = (hi - lo) * 0.12 || 1;
    return [x0, x1, lo - pad, hi + pad];
  };
  const integral = (f, a, b) => { const n = 200, h = (b - a) / n; let s = val(f, a) + val(f, b); for (let i = 1; i < n; i++) s += (i % 2 ? 4 : 2) * val(f, a + i * h); return s * h / 3; };
  const draw = () => {
    const W = c.W, Hh = c.H, [x0, x1, y0, y1] = view();
    const X = x => (x - x0) / (x1 - x0) * W, Y = y => Hh - (y - y0) / (y1 - y0) * Hh;
    const xs = x1 - x0, ys = y1 - y0;
    const gx = xs > 30 ? 5 : 1, gy = ys > 30 ? 5 : 1, lx = xs > 20 ? 5 : xs > 8 ? 2 : 1, ly = ys > 20 ? 5 : ys > 8 ? 2 : 1;
    c.clearRect(0, 0, W, Hh);
    c.strokeStyle = GRID; c.lineWidth = 1;
    for (let i = Math.ceil(x0 / gx) * gx; i <= x1; i += gx) { c.beginPath(); c.moveTo(X(i), 0); c.lineTo(X(i), Hh); c.stroke(); }
    for (let i = Math.ceil(y0 / gy) * gy; i <= y1; i += gy) { c.beginPath(); c.moveTo(0, Y(i)); c.lineTo(W, Y(i)); c.stroke(); }
    const ax = Math.min(Math.max(X(0), 0), W), ay = Math.min(Math.max(Y(0), 0), Hh);
    if (area) {
      const [a, b] = area, f = fs[0];
      c.fillStyle = "rgba(76,95,213,.2)"; c.beginPath(); c.moveTo(X(a), Y(0));
      for (let i = 0; i <= 100; i++) { const x = a + (b - a) * i / 100, y = val(f, x); if (isFinite(y)) c.lineTo(X(x), Y(y)); }
      c.lineTo(X(b), Y(0)); c.closePath(); c.fill();
    }
    c.strokeStyle = INK; c.lineWidth = 1.6;
    c.beginPath(); c.moveTo(0, ay); c.lineTo(W, ay); c.moveTo(ax, 0); c.lineTo(ax, Hh); c.stroke();
    c.fillStyle = INK; c.font = "700 13px Manrope"; c.fillText(market?"Q":"x", W - 14, ay - 8); c.fillText(market?"P":"y", ax + 8, 14);
    c.font = "11px Manrope"; c.fillStyle = MUT;
    for (let i = Math.ceil(x0 / lx) * lx; i < x1; i += lx) if (i && X(i) > 8) c.fillText(i, X(i) - 4, ay + 14);
    for (let i = Math.ceil(y0 / ly) * ly; i < y1; i += ly) if (i && Y(i) > 10 && Y(i) < Hh - 4) c.fillText(i, ax + 9, Y(i) + 4);
    if(fns.some(f=>f.startsWith("log("))&&vals.a!==1){
      c.save();c.strokeStyle="#8691a9";c.lineWidth=1.5;c.setLineDash([6,5]);
      c.beginPath();c.moveTo(X(x0),Y(x0));c.lineTo(X(x1),Y(x1));c.stroke();c.restore();
    }
    fs.forEach((f, k) => {
      if(vals.a===1&&fns[k]==="log(x)/log(a)")return;
      c.strokeStyle = [ACC, RED, OK, "#f08c00"][k]; c.lineWidth = 3; c.beginPath();
      let pen = false;
      for (let px = 0; px <= W; px += 1) {
        const x = x0 + px / W * xs, y = val(f, x);
        if ((market&&(x<0||x>10))||!isFinite(y) || y < y0 - ys * 2 || y > y1 + ys * 2) { pen = false; continue; }
        pen ? c.lineTo(px, Y(y)) : c.moveTo(px, Y(y)); pen = true;
      }
      c.stroke();
    });
    const mark=(x,y,color=INK,open=false)=>{
      if(x<x0 || x>x1 || y<y0 || y>y1)return;
      c.beginPath();c.arc(X(x),Y(y),5,0,Math.PI*2);
      c.fillStyle=open?"white":color;c.fill();
      c.strokeStyle=open?color:"white";c.lineWidth=2;c.stroke();
    };
    const poly=terms=>{
      let p="";
      for(const [a,factor]of terms) {
        if(!a)continue;
        if(p)p+=a<0?" − ":" + ";else if(a<0)p+="−";
        p+=Math.abs(a)===1&&factor?factor:num(Math.abs(a))+factor;
      }
      return "y = "+(p||"0");
    };
    let txt=o.label?SP.i18n.translate(o.label):"",extra="";
    if(linear){
      const {k,b}=vals;
      txt=poly([[k,"x"],[b,""]]);
      const x=Math.abs(k+b)>y1-.4?-1:1;
      mark(0,b);mark(x,k*x+b);
      extra=(en?"Two points on the line":"Две точки прямой")+"  "+point(0,b)+(en?" and ":" и ")+point(x,k*x+b);
    }else if(quadratic){
      const {a,b,c:free}=vals;
      txt=poly([[a,"x²"],[b,"x"],[free,""]]);
      if(!a)extra=en?"With a = 0 this is a straight line. The quadratic formula does not apply.":
        "При a = 0 получаем прямую. Формула корней квадратного уравнения здесь неприменима.";
      else {
        const D=b*b-4*a*free;
        const sign=D<0?(en?"no real roots":"действительных корней нет"):D===0?
          (en?"one distinct real root":"один действительный корень"):(en?"two distinct real roots":"два различных действительных корня");
        extra="D = "+num(D)+" · "+sign;
        if(D>=0){
          const roots=[...new Set([(-b-Math.sqrt(D))/(2*a),(-b+Math.sqrt(D))/(2*a)])].sort((a,b)=>a-b);
          extra+=" · "+roots.map(x=>"x "+(Math.abs(x*100-Math.round(x*100))<1e-8?"= ":"≈ ")+num(x)).join("   ·   ");
          roots.forEach(x=>mark(x,0));
          if(roots.some(x=>x<x0||x>x1))extra+=en?". At least one root is outside the visible interval.":". Хотя бы один корень вне видимого промежутка.";
        }
      }
    }else if(fns[0]==="k/x"){
      txt="y = "+num(vals.k)+" / x,   x ≠ 0";
      if(!vals.k){
        mark(0,0,ACC,true);
        extra=en?"With k = 0 the graph is the x-axis with the origin removed.":"При k = 0 график идёт по оси x без точки (0; 0).";
      }
    }else if(fns[0]==="pow(a,x)"){
      const a=num(vals.a);
      txt=vals.a===1?(en?"y = 1. A logarithm with base 1 is undefined.":"y = 1. Логарифм по основанию 1 не определён."):
        "y = "+a+"ˣ"+(en?" (blue) and ":" (синий) и ")+"y = log(x) / log("+a+")"+(en?" (red)":" (красный)");
    }else if(fns[0]==="7-x"||fns[0]==="5-x"||market){
      const both=market?[5,5]:fns[0]==="7-x"?[4,3]:[2,3];
      mark(...both);
      if(market){
        txt=en?"Demand (blue) and supply (red) meet at (5, 5)":"Спрос (синий) и предложение (красный) пересекаются в точке (5; 5)";
        extra=en?"Quantity Q is on the horizontal axis and price P on the vertical axis. Demand follows P = 10 − Q and supply follows P = Q. At P = 4 buyers want 6 units and sellers offer 4. The shortage is 2 units.":
          "По горизонтали — количество Q, по вертикали — цена P. Спрос задаёт P = 10 − Q, предложение — P = Q. При P = 4 покупатели хотят 6 единиц, а продавцы предлагают 4. Не хватает двух.";
      }
    }
    if (o.annotate) [txt,extra] = o.annotate({vals,mark,num});
    if(area){
      const value=integral(fs[0],...area);
      txt+=(txt?" · ":"")+(en?"area from "+num(area[0])+" to "+num(area[1]):"площадь от "+num(area[0])+" до "+num(area[1]))+
        "   S "+(Math.abs(value*100-Math.round(value*100))<1e-7?"= ":"≈ ")+num(value);
    }
    label.textContent=txt;
    detail.textContent=extra;
    detail.hidden=!extra;
    cv.setAttribute("aria-label",txt+" "+extra);
  };
  box.append(cv, label, detail);
  if (names.length) box.append(el("div", { class: "wctrl" }, names.map(n => SP.slider(n + " =", o.params[n][0], o.params[n][1], o.params[n][2], vals[n], v => { vals[n] = v; draw(); },num))));
  if (area && o.areaSlider) box.append(el("div", { class: "wctrl" }, SP.slider(SP.courseText.english ? "to b =" : "до b =", area[0] + 0.5, Array.isArray(o.range) ? o.range[1] : +o.range, 0.5, area[1], v => { area[1] = v; draw(); },num)));
  if (o.note) {
    const note = SP.courseText.english && o.note.startsWith("∫₀ᵇ x² dx")
      ? "∫₀ᵇ x² dx = b³/3. At b = 2 the area is 8/3 ≈ 2.67. At b = 3 it is exactly 9."
      : o.note;
    box.append(el("div", { class: "whint", html: SP.md(note) }));
  }
  draw();
  return box;
};

/** Тригонометрическая окружность: точка бежит по кругу, видны sin и cos. */
SP.W.trig = function (o) {
  const en=SP.courseText.english;
  const box=SP.wbox(o.title || (en?"Unit circle · click to pause":"Единичная окружность · нажми для паузы"));
  const label=v=>{
    const f=Number(v.toFixed(3));
    return (Math.abs(f-v)<1e-12?" = ":" ≈ ")+String(f).replace(".",en?".":",").replace("-","−");
  };
  const [cv, c] = SP.canvas(640, 320);
  box.append(cv);
  let angle=0;
  const slider=el("input",{type:"range",min:0,max:360,step:1,value:0,"aria-label":en?"Angle in degrees":"Угол в градусах"});
  const degrees=el("b");
  
  const ctl = SP.loop(box, (t, dt) => {
    if(dt)angle=(angle+dt*36)%360;
    const deg=Math.round(angle), ang=deg*Math.PI/180;
    if(+slider.value!==deg)slider.value=deg;
    if(degrees.textContent!==deg+"°") degrees.textContent=deg+"°";
    const cx = 160, cy = 160, r = 120;
    c.clearRect(0, 0, c.W, c.H);
    c.strokeStyle = GRID; c.lineWidth = 1; c.beginPath(); c.moveTo(20, cy); c.lineTo(300, cy); c.moveTo(cx, 20); c.lineTo(cx, 300); c.stroke();
    c.strokeStyle = INK; c.lineWidth = 2; c.beginPath(); c.arc(cx, cy, r, 0, 2 * Math.PI); c.stroke();
    const px = cx + r * Math.cos(ang), py = cy - r * Math.sin(ang);
    c.fillStyle = "rgba(76,95,213,.12)"; c.beginPath(); c.moveTo(cx, cy); c.arc(cx, cy, 34, 0, -ang, true); c.fill();
    c.strokeStyle = INK; c.lineWidth = 2; c.beginPath(); c.moveTo(cx, cy); c.lineTo(px, py); c.stroke();
    c.strokeStyle = RED; c.lineWidth = 3.5; c.beginPath(); c.moveTo(px, cy); c.lineTo(px, py); c.stroke();
    c.strokeStyle = ACC; c.beginPath(); c.moveTo(cx, cy); c.lineTo(px, cy); c.stroke();
    c.fillStyle = INK; c.beginPath(); c.arc(px, py, 6, 0, 7); c.fill();
    // синусоида справа
    const gx = 330, gw = 290;
    c.strokeStyle = GRID; c.beginPath(); c.moveTo(gx, cy); c.lineTo(gx + gw, cy); c.stroke();
    c.strokeStyle = RED; c.lineWidth = 2.5; c.beginPath();
    for (let i = 0; i <= gw; i++) { const a = i / gw * 2 * Math.PI; const y = cy - r * Math.sin(a); i ? c.lineTo(gx + i, y) : c.moveTo(gx, y); }
    c.stroke();
    const gxp = gx + ang / (2 * Math.PI) * gw;
    c.setLineDash([4, 4]); c.strokeStyle = MUT; c.lineWidth = 1; c.beginPath(); c.moveTo(px, py); c.lineTo(gxp, py); c.stroke(); c.setLineDash([]);
    c.fillStyle = RED; c.beginPath(); c.arc(gxp, py, 5, 0, 7); c.fill();

    c.font = "700 15px Manrope"; c.fillStyle = INK; c.fillText("α = " + deg + "°", 20, 30);
    c.fillStyle = RED; c.fillText("sin α"+label(Math.sin(ang)), 20, 300);
    c.fillStyle = ACC; c.fillText("cos α"+label(Math.cos(ang)), 170, 300);
    c.fillStyle = MUT; c.font = "13px Manrope"; c.fillText("y = sin x", gx + gw - 60, 30);
    c.fillStyle=INK;c.font="14px Manrope";c.textAlign="center";
    for(let i=0;i<5;i++){
      const x=gx+gw*i/4;
      c.fillText(["0","π/2","π","3π/2","2π"][i],x,307);
      c.fillRect(x-1,cy-4,2,8);
    }
    c.textAlign="left";
  }, { clickPause: true });
  const setAngle=v=>{angle=v;ctl.pause(true);ctl.redraw();};
  slider.addEventListener("input",()=>setAngle(+slider.value));
  box.append(el("label",{class:"s25-range"},"α",slider,degrees),
    el("div",{class:"wctrl",style:{justifyContent:"center",flexWrap:"wrap"}},
      ...[0,30,45,60,90,180,270,360].map(x=>el("button",{class:"colm-tab",text:x+"°",onclick:()=>setAngle(x)})),
      el("button",{class:"wbtn",text:en?"Play / pause":"Пуск / пауза",onclick:()=>ctl.pause()})));
  return box;
};
SP.W.angleSum = function() {
  const en=SP.courseText.english,box=SP.wbox(en?"Add or subtract two rotations":"Сложи или вычти два угла");
  box.setAttribute("translate","no");
  const diagram=el("div"),identity=el("div",{class:"winfo"}),display=el("div",{class:"bigtext",role:"status"});
  let a=30,b=60,mode=0;
  const radians=d=>d*Math.PI/180, sin=d=>Math.sin(radians(d)), cos=d=>Math.cos(radians(d));
  const result=n=>{
    const v=Number(n.toFixed(3));
    return (Math.abs(n-v)<1e-12?" = ":" ≈ ")+String(v).replace(".",en?".":",").replace("-","−");
  };
  const bSlider=SP.slider("β",0,180,15,b,v=>{b=v;draw();},n=>n+"°");
  function draw(){
    const turn=mode===0?b:mode===1?-b:a,d=a+turn;
    const pos=(deg,r)=>[175+r*cos(deg),155-r*sin(deg)];
    const arc=(start,add,r,color)=>!add?"":'<path d="M'+pos(start,r)+'A'+r+' '+r+' 0 0 '+(add<0?1:0)+' '+pos(start+add,r)+'" stroke="'+color+'" stroke-width="5" fill="none" stroke-linecap="round"/>';
    const ray=(t,col)=>'<path d="M175 155L'+pos(t,120)+'" stroke="'+col+'" stroke-width="3"/><circle cx="'+pos(t,120)[0]+'" cy="'+pos(t,120)[1]+'" r="5" fill="'+col+'"/>';
    const line=(y,t,col)=>'<text x="346" y="'+y+'" fill="'+col+'">'+t+'</text>';
    const colA="#2e54ba",colB="#a6551d",colC="#0e7162";
    const tag=["α + β","α − β","2α"][mode];
    const g='<circle cx="175" cy="155" r="120" fill="#f3f6ff" stroke="#90a2ce" stroke-width="2"/>'+
      '<path d="M32 155H315M175 15V295" stroke="#7280a1" stroke-width="1.5"/>'+
      arc(0,a,55,colA)+arc(a,turn,83,colB)+ray(a,colA)+ray(d,colC)+
      line(66,"α = "+a+"°",colA)+line(102,(mode===2?"α":mode===1?"−β":"β")+" = "+String(turn).replace("-","−")+"°",colB)+
      line(154,tag+" = "+String(d).replace("-","−")+"°",colC)+
      line(209,"sin("+tag+")"+result(sin(d)),"#252f45")+
      line(248,"cos("+tag+")"+result(cos(d)),"#252f45");
    diagram.innerHTML='<svg class="fig" viewBox="0 0 640 310" font-size="21" font-family="Manrope" font-weight="800" style="max-height:340px">'+g+'</svg>';
    identity.textContent=["sin(α + β) = sin α · cos β + cos α · sin β","sin(α − β) = sin α · cos β − cos α · sin β","sin 2α = 2 sin α · cos α"][mode];
    const term1=sin(a)*cos(turn),term2=cos(a)*sin(turn);
    display.textContent="sin("+String(d).replace("-","−")+"°)"+result(term1+term2);
    bSlider.style.display=mode===2?"none":"";
  }
  box.append(schoolTabs(["α + β","α − β","2α"],0,i=>{mode=i;draw();}),diagram,identity,display,
    el("div",{class:"wctrl"},SP.slider("α",0,180,15,a,v=>{a=v;draw();},n=>n+"°"),bSlider),
    el("div",{class:"whint center",text:en?"The blue arc starts at 0°. The orange arc starts where the blue one ends. The green radius shows the result.":
      "Синяя дуга начинается от 0°, оранжевая — от конца синей. Зелёный радиус показывает результат."}));
  draw();return box;
};

SP.W.trigRoots = function() {
  const en=SP.courseText.english,box=SP.wbox(en?"Roots from 0 to 2π inclusive":"Корни от 0 до 2π включительно");
  box.setAttribute("translate","no");
  let mode=0,n=0.5;
  const diagram=el("div"),value=el("div",{class:"bigtext",role:"status"}),rule=el("div",{class:"whint center"});
  function draw(){
    const a=n, fn=mode?Math.cos:Math.sin, label=mode?"cos":"sin";
    const X=d=>55+d*1.5, Y=y=>137-87*y;
    const pts=Array.from({length:361},(_,d)=>[X(d),Y(fn(d*Math.PI/180))]);
    const g='<path d="M44 137H613M55 15V247" stroke="#616f8e" stroke-width="1.8"/>'+
      '<path d="M55 50H595M55 224H595" stroke="#d4ddeb" stroke-width="1.5"/>'+
      '<polyline points="'+pts.join(' ')+'" stroke="#2d55b6" fill="none" stroke-width="3"/>'+
      '<path d="M55 '+Y(a)+'H595" stroke="#c0772f" stroke-width="3" stroke-dasharray="6 4"/>';
    const marks=["0","π/2","π","3π/2","2π"].map((t,i)=>'<text x="'+X(90*i)+'" y="273">'+t+'</text><path d="M'+X(i*90)+' 39V245" stroke="#d4ddeb" stroke-width="1.2"/>').join("");
    const pretty=["0","π/6","π/3","π/2","2π/3","5π/6","π","7π/6","4π/3","3π/2","5π/3","11π/6","2π"];
    const roots=[];
    for(let i=0;i<pretty.length;i++)if(Math.abs(fn(i*Math.PI/6)-a)<1e-9)roots.push(i);
    const dots=roots.map(i=>'<circle cx="'+X(i*30)+'" cy="'+Y(a)+'" r="7" stroke="white" stroke-width="2" fill="#c13024"/>').join("");
    diagram.innerHTML='<svg class="fig" viewBox="0 0 640 292" font-size="17" font-family="Manrope" font-weight="800" text-anchor="middle" fill="#253152" style="max-height:325px">'+
      marks+g+dots+'<text x="30" y="57">1</text><text x="30" y="230">−1</text><text x="612" y="159">x</text><text x="33" y="143">0</text></svg>';
    const target=["−1","−1/2","0","1/2","1"][n*2+2];
    value.textContent=label+" x = "+target+"   →   "+roots.map(i=>pretty[i]).join(en?", ":"; ");
    rule.textContent=(en?"Number of solutions":"Число решений")+" · "+roots.length+(en?
      ". Read the x-coordinates where the blue curve meets the orange line. Count both endpoints when they solve the equation.":
      ". Считай абсциссы общих точек синего графика и оранжевой прямой. Если оба конца подходят, учитывай каждый.");
  }
  box.append(schoolTabs(["sin x = a","cos x = a"],0,i=>{mode=i;draw();}),diagram,value,
    el("div",{class:"wctrl"},SP.slider("a =",-1,1,0.5,n,v=>{n=v;draw();},v=>["−1","−1/2","0","1/2","1"][v*2+2])),rule);
  draw();return box;
};

/** Три задачи: предел наклонов секущих, локальные экстремумы, график f′.
 * На осях одинаковый масштаб. Каждая производная вычисляется по точной формуле. */
SP.W.tangent = function (o) {
  const en=SP.courseText.english;
  const study=o.fn==="x*x*x-3*x",practice=o.fn==="x*x-3*x",sec=!study&&!practice;
  const title=study?(en?"Where does the sign of f′ change?":"Где меняется знак f′?"):
    practice?(en?"Tangent slope and the graph of f′":"Наклон касательной и график f′"):
    (en?"From a secant to a tangent":"От секущей к касательной");
  const box=SP.wbox(title);
  box.setAttribute("translate","no");
  const f=study?x=>x*x*x-3*x:practice?x=>x*x-3*x:x=>x*x/4-2;
  const df=study?x=>3*x*x-3:practice?x=>2*x-3:x=>x/2;
  const formula=study?"x³ − 3x":practice?"x² − 3x":"x²/4 − 2";
  const derivative=study?"3x² − 3":practice?"2x − 3":"x/2";
  const unit=study?48:practice?31:30;
  const X=x=>320+x*unit,Y=y=>(sec?250:192)-y*unit;
  const fmt=v=>String(v).replace(".",en?".":",").replace("-","−");
  const blue="#2753b2",teal="#007768",red="#c33031";
  const plot=el("div",{class:"tangent-plot"});
  const info=el("div",{class:"bigtext",role:"status"}),rule=el("div",{class:"whint center"});
  const legend=el("div",{class:"whint center"});
  const key=(color,label)=>el("strong",{style:{color},text:label});
  legend.append(key(blue,"f(x) = "+formula),"   ·   ",key(red,en?"Tangent":"Касательная"));
  if(!study)legend.append("   ·   ",key(teal,practice?"f′(x) = "+derivative:en?"Secant":"Секущая"));
  let x0=practice?4:study?-1:1,h=2;
  let grid="";
  for(let i=-10;i<=10;i++){
    const x=X(i),y=Y(i);
    if(x>=0&&x<=640)grid+='<path d="M'+x+' 0V384" stroke="'+(i?"#e1e4eb":INK)+'"/>';
    if(y>=0&&y<=384)grid+='<path d="M0 '+y+'H640" stroke="'+(i?"#e1e4eb":INK)+'"/>';
  }
  let numbers='<g font-size="15" fill="'+INK+'" stroke="white" paint-order="stroke" stroke-width="4"><text x="620" y="'+(Y(0)-7)+'">x</text><text x="331" y="18">y</text>';
  for(const a of [-2,-1,0,1,2]){
    numbers+='<text x="'+(X(a)-(a?0:10))+'" y="'+(Y(0)+18)+'" text-anchor="middle">'+fmt(a)+'</text>';
    if(a)numbers+='<text x="311" y="'+(Y(a)+5)+'" text-anchor="end">'+fmt(a)+'</text>';
  }
  numbers+='</g>';
  const line=(k,b,c,dash)=>'<path d="M0 '+Y(b-320*k/unit)+'L640 '+Y(b+320*k/unit)+'" fill="none" stroke="'+c+'" stroke-width="2.6" '+(dash?'stroke-dasharray="8 5"':'')+'/>';
  let path="";
  for(let i=0;i<=640;i++)path+=(i?"L":"M")+i+" "+Y(f((i-320)/unit)).toFixed(3);
  const curve='<path d="'+path+'" stroke="'+blue+'" stroke-width="3.5" fill="none"/>';
  const dot=(x,y,c,r)=>'<circle cx="'+X(x)+'" cy="'+Y(y)+'" r="'+r+'" fill="'+c+'" stroke="white" stroke-width="1.6"/>';
  function draw(){
    const y=f(x0),k=df(x0);
    let extra="";
    if(study){
      rule.textContent="f′(x) = "+derivative+"   ·   "+(k>0?(en?"Positive, f is increasing":"Знак «+», f возрастает"):
        k<0?(en?"Negative, f is decreasing":"Знак «−», f убывает"):
        x0<0?(en?"+ to −, local maximum":"+ → −, локальный максимум"):(en?"− to +, local minimum":"− → +, локальный минимум"));
    }else if(practice){
      extra='<path stroke="#64748b" stroke-dasharray="3 4" d="M'+X(x0)+' '+Y(y)+'V'+Y(k)+'"/>'+line(2,-3,teal,true)+dot(x0,k,teal,6);
      rule.textContent=(en?"The dashed graph gives the tangent slope at the same x₀. ":"Высота точки на пунктирном графике при том же x₀ даёт наклон касательной. ")+"f′("+fmt(x0)+") = "+fmt(k);
    }else{
      const k2=k+h/4;
      if(h)extra=line(k2,y-k2*x0,teal,true)+dot(x0+h,f(x0+h),teal,5);
      rule.textContent=(h?(en?"Secant slope":"Наклон секущей")+"   k = x₀/2 + h/4 = "+fmt(k2):
        (en?"At h = 0 the quotient is undefined. Its limit gives the tangent slope.":"При h = 0 делить на h нельзя. Наклон касательной даёт предел отношения."))+"   ·   f′(x) = x/2";
    }
    plot.innerHTML='<svg viewBox="0 0 640 384" role="img" aria-label="'+title+'" style="display:block;width:100%;max-width:640px;margin:auto;background:#fff;overflow:hidden;border-radius:12px">'+grid+curve+extra+
      line(k,y-k*x0,red,false)+numbers+dot(x0,y,red,h!==0&&sec&&Math.abs(h)<0.25?3.5:6)+'</svg>';
    info.textContent="x₀ = "+fmt(x0)+"   ·   f(x₀) = "+fmt(y)+"   ·   f′(x₀) = "+fmt(k);
  }
  const controls=el("div",{class:"wctrl"},SP.slider("x₀ =",study?-2:practice?-1:-4,study?2:4,study?0.125:0.25,x0,v=>{x0=v;draw();},fmt));
  if(sec)controls.append(SP.slider("h =",-2,2,0.125,h,v=>{h=v;draw();},fmt));
  box.append(legend,plot,info,controls,rule);
  if(o.note)box.append(el("div",{class:"whint",html:SP.md(SP.i18n.translate(o.note))}));
  draw();return box;
};

/** Медиана к гипотенузе. Положение C задаётся углом A. */
SP.W.rightMedian = function (o) {
  const en=SP.courseText.english;
  const box=SP.wbox(o.title||(en?"The midpoint of the hypotenuse":"Середина гипотенузы"));
  box.setAttribute("translate","no");
  const holder=el("div"),info=el("div",{class:"bigtext",role:"status"}),note=el("div",{class:"whint center"});
  let angle=30,c=14;
  const fmt=v=>String(Math.round(v*100)/100).replace(".",en?".":",");
  function draw(){
    const t=angle*Math.PI/180,u=Math.cos(t),v=Math.sin(t);
    const R=15*c,A=320-R,B=320+R,Y=265;
    const x=A+2*R*u*u,y=Y-2*R*v*u;
    const ticks=(x1,y1,x2,y2)=>{
      const dx=(x2-x1)/R*7,dy=(y2-y1)/R*7;
      return '<path d="M'+((x1+x2)/2-dy)+' '+((y1+y2)/2+dx)+'l'+(2*dy)+' '+(-2*dx)+'" stroke="#14685f" stroke-width="2.6"/>';
    };
    holder.innerHTML=`<svg class="fig" viewBox="0 0 640 321" font-family="Manrope" font-weight="800" text-anchor="middle" font-size="16" fill="#19264a">
     <path d="M${A} ${Y}A${R} ${R} 0 0 1 ${B} ${Y}" stroke="#79a59a" stroke-dasharray="6 5" stroke-width="2" fill="none"/>
     <polygon points="${A},${Y} ${B},${Y} ${x},${y}" fill="#f3f6ff" stroke="#303e63" stroke-width="3"/>
     <path d="M${A+31} ${Y}A31 31 0 0 0 ${A+31*u} ${Y-31*v}" stroke="#4760ca" stroke-width="3" fill="none"/>
     <path d="M${x-u*13} ${y+v*13}l${v*13} ${u*13}l${u*13} ${-v*13}" stroke="#303e63" stroke-width="2" fill="none"/>
     <line x1="${B}" y1="${Y}" x2="${x}" y2="${y}" stroke="#b74027" stroke-width="4"/>
     <line x1="320" y1="${Y}" x2="${x}" y2="${y}" stroke="#14685f" stroke-width="3"/>
     ${ticks(A,Y,320,Y)}${ticks(320,Y,B,Y)}${ticks(320,Y,x,y)}
     <circle cx="320" cy="${Y}" r="5" fill="#14685f"/>
     <text x="${A-12}" y="${Y+18}">A</text><text x="${B+12}" y="${Y+18}">B</text>
     <text x="${x}" y="${y-12}">C</text><text x="320" y="${Y+29}" fill="#14685f">M</text>
    </svg>`;
    const leg=c*v;
    info.textContent="∠A = "+angle+"°   ·   ∠B = "+(90-angle)+"°   ·   ∠C = 90°";
    note.replaceChildren(el("b",{style:{color:"#14685f"},text:"AM = BM = CM = "+fmt(c/2)}),"   ·   ",
      el("b",{style:{color:"#b74027"},text:"BC "+(angle===30?"= ":"≈ ")+fmt(leg)}),
      el("br"),angle===30?(en?"At 30°, BC also equals half of AB.":"При 30° катет BC тоже равен половине AB."):
        (en?"CM is still half of AB. Set angle A to 30° to compare BC with CM.":"CM по-прежнему составляет половину AB. Установи угол A равным 30° и сравни BC с CM."));
  }
  box.append(holder,info,note,el("div",{class:"wctrl"},
    SP.slider("∠A",10,80,1,angle,n=>{angle=n;draw();},n=>n+"°"),
    SP.slider("AB",8,16,1,c,n=>{c=n;draw();})));
  draw();
  return box;
};
/** Треугольник: перетаскиваемые вершины, углы и их сумма; или теорема Пифагора.
 *  o: {mode:'angles'|'pyth'} */
SP.W.triangle = function (o) {
  const mode = o.mode || "angles";
  if(mode==="median")return SP.W.rightMedian(o);
  const en=SP.courseText.english;
  const box = SP.wbox(o.title || (mode==="pyth" ? (en?"Pythagorean theorem":"Теорема Пифагора") :
    (en?"Interior angles of a triangle · drag a vertex":"Сумма углов треугольника · тяни вершины")));
  const holder = el("div");
  const info = el("div", { class: "bigtext" });
  box.append(holder, info);
  if (mode === "pyth") {
    let a = 3, b = 4;
    const draw = () => {
      const unit=36, a2=a*a, b2=b*b, c2=a2+b2, cc=Math.sqrt(c2);
      const A=[0,0], B=[unit*a,0], C=[0,-unit*b];
      const squares=[[B,A,"#bd382d",a2],[A,C,"#3652bc",b2],[C,B,"#15764d",c2]];
      const vertices=[];
      const shapes=squares.map(([p,q,col,area])=>{
        const dx=q[0]-p[0], dy=q[1]-p[1];
        const pts=[p,q,[q[0]+dy,q[1]-dx],[p[0]+dy,p[1]-dx]];
        vertices.push(...pts);
        const x=(p[0]+pts[2][0])/2, y=(p[1]+pts[2][1])/2;
        return '<polygon points="'+pts.join(' ')+'" fill="'+col+'" fill-opacity=".12" stroke="'+col+'" stroke-width="2"/>'+
          '<text x="'+x+'" y="'+(y+7)+'" text-anchor="middle" font-family="Manrope" font-weight="800" font-size="'+(area<5?20:27)+'" fill="'+col+'">'+area+'</text>';
      }).join('');
      const axis=k=>{const values=vertices.map(p=>p[k]);return [Math.min(...values),Math.max(...values)];};
      const [x0,x1]=axis(0),[y0,y1]=axis(1),w=Math.max(x1-x0+36,300),h=Math.max(y1-y0+36,205);
      holder.innerHTML='<svg class="fig" viewBox="'+[(x1+x0-w)/2,(y1+y0-h)/2,w,h].join(" ")+'" style="max-height:405px">'+shapes+
        '<polygon points="'+[A,B,C].join(' ')+'" fill="white" stroke="'+INK+'" stroke-width="2.5"/>'+
        '<path d="M9 0V-9H0" fill="none" stroke="'+INK+'" stroke-width="1.7"/></svg>';
      const label=(s,col)=>'<span style="color:'+col+'">'+s+'</span>';
      info.innerHTML=squares.map((o,i)=>label("abc"[i]+"² = "+o[3],o[2])).join(" &nbsp;·&nbsp; ")+
        "<br>"+a2+" + "+b2+" = "+c2+" &nbsp;→&nbsp; c = √"+c2+
        (Number.isInteger(cc)?" = "+cc:" ≈ "+cc.toFixed(2).replace(".",en?".":","));
    };
    box.append(el("div", { class: "wctrl" }, SP.slider("a =", 1, 8, 1, a, v => { a = v; draw(); }), SP.slider("b =", 1, 6, 1, b, v => { b = v; draw(); })));
    draw();
    return box;
  }
  const P = [[120, 290], [520, 290], [300, 70]];
  const svg = svgEl("svg", { class: "fig", viewBox: "0 0 640 340" });
  svg.style.touchAction = "none";
  holder.append(svg);
  const ang = (p, q, r) => { const a1 = Math.atan2(q[1] - p[1], q[0] - p[0]), a2 = Math.atan2(r[1] - p[1], r[0] - p[0]); let d = Math.abs(a1 - a2) * 180 / Math.PI; if (d > 180) d = 360 - d; return d; };
  const draw = () => {
    const angs = [ang(P[0], P[1], P[2]), ang(P[1], P[0], P[2]), ang(P[2], P[0], P[1])];
    const cols = [RED, ACC, OK];
    let s = `<polygon points="${P.map(p => p.join(",")).join(" ")}" fill="rgba(76,95,213,.06)" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>`;
    P.forEach((p, i) => {
      const q = P[(i + 1) % 3], r = P[(i + 2) % 3];
      const a1 = Math.atan2(q[1] - p[1], q[0] - p[0]), a2 = Math.atan2(r[1] - p[1], r[0] - p[0]);
      let d = a2 - a1; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI;
      const R = 30, e1 = [p[0] + R * Math.cos(a1), p[1] + R * Math.sin(a1)], e2 = [p[0] + R * Math.cos(a2), p[1] + R * Math.sin(a2)];
      s += `<path d="M${p} L${e1} A${R} ${R} 0 0 ${d > 0 ? 1 : 0} ${e2} Z" fill="${cols[i]}" fill-opacity=".35"/>`;
      const mid = a1 + d / 2;
      const ux=Math.cos(mid),uy=Math.sin(mid);
      const name="ABC"[i];
      s += '<text x="'+(p[0]+49*ux)+'" y="'+(p[1]+49*uy+5)+'" text-anchor="middle" font-family="Manrope" font-weight="800" font-size="15" stroke="white" stroke-width="3" paint-order="stroke" fill="'+cols[i]+'">'+Math.round(angs[i])+'°</text>';
      s += '<circle cx="'+p[0]+'" cy="'+p[1]+'" r="10" fill="#fff" stroke="'+INK+'" stroke-width="2.5" style="cursor:grab" tabindex="0" aria-label="'+name+'" data-i="'+i+'"/>'+
        '<text x="'+(p[0]-25*ux)+'" y="'+(p[1]-25*uy+5)+'" text-anchor="middle" font-weight="800" font-family="Manrope" font-size="14">'+name+'</text>';
    });
    svg.innerHTML = s;
    const r = angs.map(Math.round);
    const total = r[0] + r[1] + r[2];
    info.innerHTML = `<span style="color:${RED}">${r[0]}°</span> + <span style="color:${ACC}">${r[1]}°</span> + <span style="color:${OK}">${r[2]}°</span> ${total === 180 ? "=" : "≈"} 180°`;
  };
  box.append(el("div",{class:"whint center",text:en?
    "Move a vertex by dragging or using the arrow keys. The angles are rounded to whole degrees. Their exact sum is always 180°.":
    "Двигай вершины мышью или стрелками. Углы округлены до целых градусов. Их точная сумма всегда равна 180°."}));
  function relocate(i,x,y){
    x=clamp(Math.round(x),40,600);y=clamp(Math.round(y),40,300);
    const [a,b]=P.filter((v,j)=>j!==i);
    const lengths=[Math.hypot(a[0]-x,a[1]-y),Math.hypot(b[0]-x,b[1]-y),Math.hypot(b[0]-a[0],b[1]-a[1])];
    const twiceArea=Math.abs((x-a[0])*(b[1]-a[1])-(y-a[1])*(b[0]-a[0]));
    if(Math.min(...lengths)<148 || twiceArea<84*Math.max(...lengths))return;
    P[i]=[x,y];draw();
  }
  svg.addEventListener("keydown",ev=>{
    const i=Number(ev.target.dataset.i);
    const v={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[ev.key];
    if(!v||!P[i])return;
    ev.preventDefault();
    relocate(i,P[i][0]+v[0]*5,P[i][1]+v[1]*5);
    svg.querySelectorAll("circle")[i].focus({preventScroll:true});
  });
  svg.addEventListener("pointerdown", e => {
    if (!e.isPrimary || e.button !== 0) return;
    const i = e.target.dataset && e.target.dataset.i; if (i == null) return;
    e.preventDefault();
    const pt = svg.createSVGPoint();
    const move = ev => {
      if (ev.pointerId !== e.pointerId || !svg.isConnected) return;
      pt.x = ev.clientX; pt.y = ev.clientY;
      const p = pt.matrixTransform(svg.getScreenCTM().inverse());
      relocate(Number(i),p.x,p.y);
    };
    const up = ev => { if (ev.pointerId !== e.pointerId) return; document.removeEventListener("pointermove", move); document.removeEventListener("pointerup", up); document.removeEventListener("pointercancel", up); };
    document.addEventListener("pointermove", move); document.addEventListener("pointerup", up); document.addEventListener("pointercancel", up);
  });
  draw();
  return box;
};

/** Families of parallelograms. A simultaneous measurement of both diagonals. */
SP.W.quadLab = function(o) {
  const en=SP.courseText.english, box=SP.wbox(SP.i18n.translate(o.title));
  box.setAttribute("translate","no");
  const plot=el("div"),title=el("div",{class:"bigtext",role:"status"}),rule=el("div",{class:"whint center"});
  const a=6;let b=4, angle=60;
  const fmt=x=>x.toFixed(2).replace(".",en?".":",");
  function draw(){
    const t=angle*Math.PI/180,unit=26,dx=b*Math.cos(t)*unit,dy=b*Math.sin(t)*unit;
    const x=310-(a*unit+dx)/2,y=155+dy/2;
    const p=[[x,y],[x+a*unit,y],[x+a*unit+dx,y-dy],[x+dx,y-dy]];
    const text=(x,y,label,col)=>'<text x="'+x+'" y="'+y+'" fill="'+col+'">'+label+'</text>';
    let shape='<polygon points="'+p.join(' ')+'" fill="#e1e9fa" stroke="#293967" stroke-width="3"/>';
    const blue="#2a56b8", red="#b73a29";
    shape+='<path d="M'+p[0]+'L'+p[2]+'" stroke="'+blue+'" stroke-width="3"/><path d="M'+p[1]+'L'+p[3]+'" stroke="'+red+'" stroke-width="3" stroke-dasharray="8 4"/>';
    shape+='<circle cx="310" cy="155" r="5" fill="#263353"/>';
    p.forEach(([x,y],i)=>{shape+=text(x+(i===0||i===3?-17:17),y+(i<2?14:-4),"ABCD"[i],i%2?red:blue);});
    shape+=text(x+unit*a/2,y+25,"a = 6","#263353")+text(x+a*unit+dx/2+45,y-dy/2+6,"b = "+b,"#263353");
    plot.innerHTML='<svg class="fig" viewBox="0 0 640 310" font-family="Manrope" font-size="17" font-weight="800" text-anchor="middle" style="max-height:335px">'+shape+'</svg>';
    const equal=a===b,right=angle===90;
    const name=equal&&right?(en?"Square":"Квадрат"):equal?(en?"Rhombus":"Ромб"):right?(en?"Rectangle":"Прямоугольник"):(en?"Parallelogram":"Параллелограмм");
    title.textContent=name+"   ·   ∠A = "+angle+"°   ·   ∠B = "+(180-angle)+"°";
    rule.textContent="AC ≈ "+fmt(Math.hypot(unit*a+dx,dy)/unit)+"   ·   BD ≈ "+fmt(Math.hypot(unit*a-dx,dy)/unit)+
      (right?(en?"   ·   Equal":"   ·   Равны"):(en?"   ·   Unequal":"   ·   Не равны"))+
      (equal?(en?"   ·   Perpendicular":"   ·   Перпендикулярны"):(en?"   ·   Not perpendicular":"   ·   Не перпендикулярны"));
  }
  box.append(plot,title,rule,el("div",{class:"wctrl"},SP.slider("b =",3,9,1,b,n=>{b=n;draw();}),
    SP.slider("∠A",40,140,5,angle,n=>{angle=n;draw();},n=>n+"°")),
    el("div",{class:"whint center",text:en?"Set b to 6. Then set angle A to 90°. What changes each time?":"Выбери b = 6, затем сделай угол A прямым. Что изменилось на каждом шаге?"}));
  draw();
  return box;
};
SP.W.triangleCentres = function() {
  const en=SP.courseText.english;
  const box=SP.wbox(en?"Two centres of a right triangle":"Два центра прямоугольного треугольника");
  box.setAttribute("translate","no");
  const plot=el("div"),summary=el("div",{class:"bigtext",role:"status"});
  const controls=el("div",{class:"wctrl",style:{justifyContent:"center"}});
  let a=6,b=8,mode=2;
  const fmt=x=>Number(x.toFixed(2)).toString().replace(".",en?".":",");
  const calc=x=>(Math.abs(x-Number(x.toFixed(2)))<1e-8?" = ":" ≈ ")+fmt(x);
  const buttons=(en?["Incircle","Circumcircle","Both"]:["Вписанная","Описанная","Обе окружности"]).map((label,i)=>el("button",{class:"colm-tab",text:label,onclick:()=>{mode=i;draw();}}));
  function draw(){
    const c=Math.hypot(a,b),R=c/2,r=(a+b-c)/2,k=155/R;
    const ox=320,oy=180,x=ox-a*k/2,y=oy+b*k/2;
    const ix=x+k*r,iy=y-k*r;
    const red="#b83d2d",blue="#2d60ba";
    const p=[[x,y],[x+a*k,y],[x,y-b*k]];
    const ring=(x,y,v,color)=>'<circle cx="'+x+'" cy="'+y+'" r="'+v+'" fill="'+color+'" fill-opacity=".08" stroke="'+color+'" stroke-width="3"/>';
    const centre=(x,y,name,color)=>'<circle cx="'+x+'" cy="'+y+'" r="5" fill="'+color+'"/><text x="'+(x+10)+'" y="'+(y+(name==="O"?-8:21))+'" fill="'+color+'">'+name+'</text>';
    let shape=mode!==0?ring(ox,oy,155,blue):"";
    shape+='<polygon points="'+p.join(' ')+'" fill="#e1ecfd" fill-opacity=".54" stroke="#253354" stroke-width="3"/>'+
      '<path d="M'+(x+11)+' '+y+'v-11h-11" stroke="#253354" stroke-width="2" fill="none"/>';
    if(mode!==1) shape+=ring(ix,iy,k*r,red)+'<path d="M'+ix+' '+y+'V'+iy+'H'+x+'" stroke="'+red+'" stroke-width="2" fill="none"/>'+
      centre(ix,iy,"I",red);
    if(mode!==0)shape+='<path d="M'+p[0]+'L320 180" stroke="'+blue+'" stroke-width="2.5" stroke-dasharray="5 5"/>'+centre(ox,oy,"O",blue);
    shape+='<text x="320" y="'+(y+22)+'" text-anchor="middle">a = '+a+'</text><text x="'+(x-12)+'" y="185" text-anchor="end">b = '+b+'</text>';
    plot.innerHTML='<svg class="fig" viewBox="0 0 640 360" font-size="17" font-weight="800" font-family="Manrope" fill="#263353" style="max-height:390px">'+shape+'</svg>';
    summary.textContent="c"+calc(c)+(mode===1?"":"   ·   r"+calc(r))+(mode===0?"":"   ·   R"+calc(R));
    buttons.forEach((v,i)=>{v.setAttribute("aria-pressed",String(mode===i));v.classList.toggle("on",mode===i);});
  }
  controls.append(...buttons);
  box.append(controls,plot,summary,el("div",{class:"wctrl"},SP.slider("a =",3,10,1,a,n=>{a=n;draw();}),SP.slider("b =",3,10,1,b,n=>{b=n;draw();})),
    el("div",{class:"whint center",text:en?"I is at distance r from every side. O is the midpoint of the hypotenuse and is at distance R from each vertex.":
      "От точки I до каждой стороны расстояние r. Точка O — середина гипотенузы, от неё до каждой вершины расстояние R."}));
  draw();
  return box;
};
/** Окружность катится и разворачивается: C = 2πr, S = πr² */
SP.W.circle = function (o) {
  const en=SP.courseText.english;
  const fmt=n=>String(n).replace(".",en?".":",");
  const box = SP.wbox(o.title || (en?"One revolution · click to pause":"Один оборот колеса · нажми для паузы"));
  const [cv, c] = SP.canvas(640, 260);
  box.append(cv);
  let r = 1.5;
  const info = el("div", { class: "bigtext" });
  const ctl = SP.loop(box, (t) => {
    const s = 30, R = r * s, base = 220, x0 = 40;
    const C = 2 * Math.PI * R;
    const cyc = 5; const p = clamp((t % cyc) / 3.5, 0, 1);
    c.clearRect(0, 0, c.W, c.H);
    c.strokeStyle = INK; c.lineWidth = 1.5; c.beginPath(); c.moveTo(20, base); c.lineTo(c.W - 10, base); c.stroke();
    for (let i = 0; i * s < c.W - 40; i++) { c.fillStyle = MUT; c.font = "11px Manrope"; c.fillText(i, x0 + i * s - 3, base + 16); c.beginPath(); c.moveTo(x0 + i * s, base - 4); c.lineTo(x0 + i * s, base + 4); c.stroke(); }
    const cx = x0 + C * p, cy = base - R, rot = p * 2 * Math.PI;
    c.strokeStyle = RED; c.lineWidth = 4; c.beginPath(); c.moveTo(x0, base); c.lineTo(cx, base); c.stroke();
    c.strokeStyle = ACC; c.lineWidth = 3; c.beginPath(); c.arc(cx, cy, R, Math.PI / 2 + rot, Math.PI / 2 + 2 * Math.PI); c.stroke();
    c.strokeStyle = RED; c.lineWidth = 4; c.beginPath(); c.arc(cx, cy, R, Math.PI / 2, Math.PI / 2 + rot); c.stroke();
    c.strokeStyle = INK; c.lineWidth = 1.5; c.beginPath(); c.moveTo(cx, cy); c.lineTo(cx + R * Math.cos(-Math.PI / 2 + rot + Math.PI), cy + R * Math.sin(-Math.PI / 2 + rot + Math.PI)); c.stroke();
    c.fillStyle = INK; c.beginPath(); c.arc(cx, cy, 3, 0, 7); c.fill();
    c.font = "italic 700 14px Lora"; c.fillText("r", cx + 4, cy - 6);
    if (p === 1) { c.fillStyle = RED; c.font = "700 15px Manrope"; c.fillText("C ≈ " + fmt((2 * Math.PI * r).toFixed(2)), x0 + C / 2 - 30, base - 8 - 2 * R - 10 < 20 ? 30 : base + 36); }
  }, { clickPause: true });
  const upd=()=>{info.textContent="r = "+fmt(r)+"  →  C = 2πr ≈ "+fmt((2*Math.PI*r).toFixed(2))+"  ·  S = πr² ≈ "+fmt((Math.PI*r*r).toFixed(2));};
  box.append(info,el("div",{class:"wctrl"},SP.slider(en?"Radius r =":"Радиус r =",0.5,2.5,0.25,r,v=>{r=v;upd();ctl.redraw();},fmt)));
  upd();
  return box;
};

/** Объёмные фигуры: вращение мышью. o: {shapes:['cube','pyramid',...]} */
SP.W.solid = function (o) {
  const box = SP.wbox(o.title || (SP.courseText.english ? "Solid shapes · drag or use the arrow keys to rotate" : "Объёмные фигуры · вращай мышью или стрелками"));
  const [cv, c] = SP.canvas(640, 340);
  const info = el("div", { class: "winfo" });
  const shapes = {
    cube: { n: "Куб", f: "V = a³ · S = 6a²", v: [[-1, -1, -1], [1, -1, -1], [1, 1, -1], [-1, 1, -1], [-1, -1, 1], [1, -1, 1], [1, 1, 1], [-1, 1, 1]], e: [[0, 1], [1, 2], [2, 3], [3, 0], [4, 5], [5, 6], [6, 7], [7, 4], [0, 4], [1, 5], [2, 6], [3, 7]] },
    box: { n: "Прямоугольный параллелепипед", f: "V = a · b · c", v: [[-1.5, -.8, -1], [1.5, -.8, -1], [1.5, .8, -1], [-1.5, .8, -1], [-1.5, -.8, 1], [1.5, -.8, 1], [1.5, .8, 1], [-1.5, .8, 1]], e: [[0, 1], [1, 2], [2, 3], [3, 0], [4, 5], [5, 6], [6, 7], [7, 4], [0, 4], [1, 5], [2, 6], [3, 7]] },
    pyramid: { n: "Пирамида", f: "V = ⅓ · S осн · h", v: [[-1.2, 1, -1.2], [1.2, 1, -1.2], [1.2, 1, 1.2], [-1.2, 1, 1.2], [0, -1.4, 0]], e: [[0, 1], [1, 2], [2, 3], [3, 0], [0, 4], [1, 4], [2, 4], [3, 4]] },
    prism: { n: "Треугольная призма", f: "V = S осн · h", v: [[-1.2, 1, -1], [1.2, 1, -1], [0, -1, -1], [-1.2, 1, 1], [1.2, 1, 1], [0, -1, 1]], e: [[0, 1], [1, 2], [2, 0], [3, 4], [4, 5], [5, 3], [0, 3], [1, 4], [2, 5]] },
    cylinder: { n: "Цилиндр", f: "V = πr²h · S бок = 2πrh", round: (k) => [Math.cos(k), Math.sin(k)], top: 1, bot: 1 },
    cone: { n: "Конус", f: "V = ⅓πr²h", round: (k) => [Math.cos(k), Math.sin(k)], top: 0, bot: 1 },
    sphere: { n: "Шар", f: "V = ⁴⁄₃πr³ · S = 4πr²", sphere: true },
  };
  // вершины для тел вращения
  for (const k in shapes) {
    const s = shapes[k];
    if (s.round) {
      s.v = []; s.e = []; const N = 32;
      for (let i = 0; i < N; i++) { const [x, z] = s.round(i / N * 2 * Math.PI); s.v.push([x * 1.2, 1.1, z * 1.2]); }
      for (let i = 0; i < N; i++) s.e.push([i, (i + 1) % N]);
      if (s.top) { for (let i = 0; i < N; i++) { const [x, z] = s.round(i / N * 2 * Math.PI); s.v.push([x * 1.2, -1.1, z * 1.2]); } for (let i = 0; i < N; i++) s.e.push([N + i, N + (i + 1) % N]); for (let i = 0; i < N; i += 4) s.e.push([i, N + i]); }
      else { s.v.push([0, -1.5, 0]); for (let i = 0; i < N; i += 4) s.e.push([i, N]); }
    }
    if (s.sphere) {
      s.v = []; s.e = []; const N = 28;
      for (let m = 0; m < 6; m++) { const base = s.v.length; for (let i = 0; i < N; i++) { const a = i / N * 2 * Math.PI, ph = m / 6 * Math.PI; s.v.push([1.4 * Math.cos(a) * Math.cos(ph), 1.4 * Math.sin(a), 1.4 * Math.cos(a) * Math.sin(ph)]); s.e.push([base + i, base + (i + 1) % N]); } }
      for (let p = 1; p < 6; p++) { const base = s.v.length; const y = -1.4 + p * 2.8 / 6, rr = Math.sqrt(1.96 - y * y); for (let i = 0; i < N; i++) { const a = i / N * 2 * Math.PI; s.v.push([rr * Math.cos(a), y, rr * Math.sin(a)]); s.e.push([base + i, base + (i + 1) % N]); } }
    }
  }
  if (SP.courseText.english) {
    shapes.pyramid.f = "V = ⅓ · base area · h";
    shapes.prism.f = "V = base area · h";
    shapes.cylinder.f = "V = πr²h, lateral area = 2πrh";
  }
  const list = o.shapes || Object.keys(shapes);
  // A convex edge is visible from outside either of its incident faces.
  // Compute the supporting planes once, even for the polygonal cone and cylinder.
  const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
  const minus=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]];
  const planes=(s,i,j)=>{
    const a=s.v[i],b=s.v[j],u=minus(b,a);
    if(s.sphere) {
      const n=a.map((x,k)=>x+b[k]);
      return [[n,1.4*Math.hypot(...n)]];
    }
    const result=[];
    for(const vertex of s.v){
      const v=minus(vertex,a);
      let n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]];
      const norm=Math.hypot(...n);
      if(norm<1e-8)continue;
      n=n.map(x=>x/norm);
      // The centre of every shape lies inside it. Face normals point outwards.
      if(dot(n,a)<0)n=n.map(x=>-x);
      const d=dot(n,a);
      if(result.some(([q])=>dot(q,n)>1-1e-8)||s.v.some(p=>dot(p,n)>d+1e-8))continue;
      result.push([n,d]);
      if(result.length===2)break;
    }
    return result;
  };
  let cur = list[0], rx = -0.45, ry = 0.6, drag = false, auto = true, zoom = 95;
  const en=SP.courseText.english;
  const names={cube:"Cube",box:"Cuboid",pyramid:"Pyramid",prism:"Triangular prism",cylinder:"Cylinder",cone:"Cone",sphere:"Sphere"};
  const facts={
    cube:["У куба шесть одинаковых квадратных граней. Сколько видно с этой стороны?","A cube has six identical square faces. How many can you see from here?"],
    box:["Представь коробку. Все шесть граней — прямоугольники. Сравни противоположные грани.","Imagine a box. All six faces are rectangles. Compare the opposite faces."],
    prism:["У этой призмы два одинаковых треугольных основания и три прямоугольные боковые грани.","This prism has two identical triangular bases and three rectangular side faces."],
    pyramid:["На модели четыре треугольные грани сходятся в одной вершине. В основании квадрат.","On this model four triangular faces meet at the top. The base is a square."],
    cylinder:["Два одинаковых круга служат основаниями. Между ними проходит изогнутая боковая поверхность.","Two identical disks form the bases. A curved surface connects them."],
    cone:["У конуса одно круглое основание и одна вершина.","A cone has one circular base and an apex."],
    sphere:["У шара нет плоских граней и углов. Линии на рисунке помогают увидеть поворот.","A sphere has no flat faces or corners. The lines show how it turns."]
  };
  if (o.primary) for (const k of list) shapes[k].f = facts[k][+en];
  const name=k=>en?names[k]:shapes[k].n;
  const label=()=>info.replaceChildren(el("b",{text:name(cur)})," · "+shapes[cur].f);
  info.setAttribute("translate","no");
  info.setAttribute("role","status");
  const btns=el("div",{class:"wctrl",translate:"no"},list.map(k=>el("button",{
    class:"wbtn"+(k===cur?" on":""),text:name(k),"aria-pressed":String(k===cur),
    onclick:e=>{
      cur=k;
      for(const b of btns.querySelectorAll("button")){
        b.classList.toggle("on",b===e.currentTarget);
        b.setAttribute("aria-pressed",String(b===e.currentTarget));
      }
      label();
    }
  })));
  label();
  cv.tabIndex=0;
  cv.setAttribute("aria-label",en?"Rotate with the arrow keys. Press Space to pause or resume.":"Стрелки вращают фигуру. Пробел останавливает и возобновляет вращение.");
  cv.onkeydown=e=>{
    if(e.key===" "){
      e.preventDefault(); if(!e.repeat)auto=!auto;
    }else if(["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(e.key)){
      e.preventDefault();auto=false;
      rx+=e.key==="ArrowUp"?-.12:e.key==="ArrowDown" ? .12:0;
      ry+=e.key==="ArrowLeft"?-.12:e.key==="ArrowRight" ? .12:0;
    }
  };
  SP.loop(box, (t, dt) => {
    if (auto && !drag) ry += dt * 0.5;
    const s = shapes[cur];
    const Q = s.v.map(([x, y, z]) => { let X = x * Math.cos(ry) + z * Math.sin(ry), Z = -x * Math.sin(ry) + z * Math.cos(ry); let Y = y * Math.cos(rx) - Z * Math.sin(rx); Z = y * Math.sin(rx) + Z * Math.cos(rx); const k = 4 / (4 + Z); return [X * k, Y * k, Z]; });
    // фигура всегда целиком в окне: масштаб уменьшается, если вершина подходит к краю (и плавно растёт обратно)
    const ext = Math.max(...Q.map(p => Math.max(Math.abs(p[0]) / (c.W / 2 - 16), Math.abs(p[1]) / (c.H / 2 - 16))));
    const need = Math.min(95, 1 / ext);
    zoom = need < zoom ? need : zoom + (need - zoom) * Math.min(1, dt * 0.8);
    const P = Q.map(([X, Y, Z]) => [c.W / 2 + X * zoom, c.H / 2 + Y * zoom, Z]);
    c.clearRect(0, 0, c.W, c.H);
    c.lineCap = "round";
    s.faces ||= s.e.map(([i,j])=>planes(s,i,j));
    const camera=[4*Math.cos(rx)*Math.sin(ry),-4*Math.sin(rx),-4*Math.cos(rx)*Math.cos(ry)];
    const front=s.faces.map(adjacent=>adjacent.some(([n,d])=>dot(n,camera)>=d-1e-8));
    for (const visible of [false,true]) {
      c.strokeStyle = visible ? INK : "#c9c3b4";
      c.lineWidth = visible ? 2.6 : 1.5;
      c.setLineDash(!visible && !s.sphere ? [5, 5] : []);
      s.e.forEach(([a,b],i)=>{
        if(front[i]!==visible)return;
        c.beginPath(); c.moveTo(P[a][0], P[a][1]); c.lineTo(P[b][0], P[b][1]); c.stroke();
      });
    }
    c.setLineDash([]);
  });
  cv.style.cursor = "grab"; cv.style.touchAction = "none";
  cv.addEventListener("pointerdown", e => {
    if (!e.isPrimary || e.button !== 0) return;
    drag = true; auto = false; let lx = e.clientX, ly = e.clientY;
    const mv = ev => { if (ev.pointerId !== e.pointerId) return; ry += (ev.clientX - lx) * 0.01; rx += (ev.clientY - ly) * 0.01; lx = ev.clientX; ly = ev.clientY; };
    const up = ev => { if (ev.pointerId !== e.pointerId) return; drag = false; document.removeEventListener("pointermove", mv); document.removeEventListener("pointerup", up); document.removeEventListener("pointercancel", up); };
    document.addEventListener("pointermove", mv); document.addEventListener("pointerup", up); document.addEventListener("pointercancel", up);
  });
  box.append(cv, info, btns);
  return box;
};

/** Весы-уравнение: x + b = c. Убираем одинаковое с обеих сторон. o: {x:4, b:3} */
SP.W.balance = function (o) {
  const en=SP.courseText.english;
  const box=SP.wbox(o.title || (en?"An equation as a balance":"Уравнение как весы"));
  box.setAttribute("translate","no");
  const remove=el("button",{class:"wbtn",text:en?"Remove 1 from each side":"Убрать по 1 с обеих сторон",
    onclick:()=>{if(b>0){b--;right--;draw();}}});
  const X = o.x ?? 4; let b = o.b ?? 3; const total = X + b;
  let right = total;
  const view = el("div"), info = el("div", { class: "bigtext",role:"status" });
  const draw = () => {
    remove.disabled=b===0;
    const w = (i, x, y) => `<g transform="translate(${x},${y})"><rect x="-13" y="-26" width="26" height="26" rx="5" fill="#ffa94d" stroke="${INK}" stroke-width="1.5"/><text y="-8" text-anchor="middle" font-weight="800" font-size="12" font-family="Manrope">1</text></g>`;
    let s = `<svg class="fig" viewBox="0 0 640 250"><path d="M320 230 L300 250 H340 Z" fill="${INK}"/><line x1="320" y1="230" x2="320" y2="90" stroke="${INK}" stroke-width="4"/><line x1="90" y1="90" x2="550" y2="90" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>`;
    s += `<line x1="160" y1="90" x2="160" y2="150" stroke="${INK}" stroke-width="1.5"/><line x1="480" y1="90" x2="480" y2="150" stroke="${INK}" stroke-width="1.5"/><path d="M70 150 H250 L235 165 H85 Z" fill="#dee2e6" stroke="${INK}" stroke-width="1.5"/><path d="M390 150 H570 L555 165 H405 Z" fill="#dee2e6" stroke="${INK}" stroke-width="1.5"/>`;
    s += `<g><rect x="80" y="104" width="42" height="46" rx="7" fill="${ACC}" stroke="${INK}" stroke-width="1.5"/><text x="101" y="134" text-anchor="middle" font-family="Lora" font-style="italic" font-weight="700" font-size="22" fill="#fff">x</text></g>`;
    for (let i = 0; i < b; i++) s += w(i, 140 + (i % 4) * 28, 150 - Math.floor(i / 4) * 28);
    for (let i = 0; i < right; i++) s += w(i, 410 + (i % 5) * 28, 150 - Math.floor(i / 5) * 28);
    s += `</svg>`;
    view.innerHTML = s;
    info.innerHTML = b > 0 ? `x + ${b} = ${right}` : `<span style="color:var(--ok)">x = ${right}</span> 🎉`;
  };
  box.append(view, info, el("div", { class: "wctrl", style: { justifyContent: "center" } },
    remove,
    el("button", { class: "wbtn", text: en ? "Restart ↺" : "Сначала ↺", onclick: () => { b = o.b ?? 3; right = total; draw(); } })),
    el("div", { class: "whint center", text: en ? "Removing the same mass from both pans keeps the scales balanced." : "Весы остаются в равновесии, если с обеих чаш убрать одинаковый груз." }));
  draw();
  return box;
};

/** Вероятность: бросаем кубик много раз. */
function schoolTabs(names,selected,onPick) {
  const box=el("div",{class:"wctrl",style:{justifyContent:"center",flexWrap:"wrap"}});
  const buttons=names.map((name,i)=>el("button",{class:"colm-tab",text:name,onclick:()=>{select(i);onPick(i);}}));
  function select(index){
    buttons.forEach((b,j)=>{b.classList.toggle("on",index===j);b.setAttribute("aria-pressed",String(index===j));});
  }
  select(selected);
  box.append(...buttons);
  return box;
}

/** A cube in orthographic projection. Each cross-section vertex is an edge midpoint. */
SP.W.cubeLab = function(o) {
  const en=SP.courseText.english,section=o.section;
  const box=SP.wbox(section?(en?"A plane through the cube":"Секущая плоскость куба"):SP.i18n.translate(o.title));
  box.setAttribute("translate","no");
  const diagram=el("div"),value=el("div",{class:"winfo",role:"status"}),rule=el("div",{class:"whint center"});
  const vertices=[[0,0,0],[1,0,0],[1,1,0],[0,1,0],[0,0,1],[1,0,1],[1,1,1],[0,1,1]];
  const edges=[[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]];
  // In coordinates of the unit cube: z=1/2, x+y+z=1/2, x+y+z=3/2.
  const cuts=[[8,9,10,11],[0,3,8],[1,2,11,7,4,9]];
  const edgeSets=[1,2,10];
  const red="#bb3829", blue="#244fba",green="#10785f";
  const labels=section?(en?["Parallel to the base","Cut off a corner","Through the centre"]:
      ["Параллельно основанию","Срезать угол","Через центр"]):
    ["AB, BC","AB, CD","AB, CC₁"];
  let mode=section?0:2,turn=56;
  function draw(){
    const a=turn*Math.PI/180,t=.44,s=183,x0=section?210:320;
    const project=([x,y,z])=>[
      x0+s*((x-.5)*Math.cos(a)+(y-.5)*Math.sin(a)),
      178+s*(((x-.5)*Math.sin(a)-(y-.5)*Math.cos(a))*Math.sin(t)-(z-.5)*Math.cos(t))];
    const p=vertices.map(project);
    let g="";
    const path=(coords,col,w,dash)=>'<path d="M'+coords.join('L')+'" stroke="'+col+'" stroke-width="'+w+'" '+(dash?'stroke-dasharray="6 5"':'')+' stroke-linecap="round" fill="none"/>';
    const edge=(i,col,w,dash)=>path(edges[i].map(j=>p[j]),col,w,dash);
    const dot=([x,y],col,r)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+col+'"/>';
    edges.forEach(([i,j],k)=>{if(i===3||j===3)g+=edge(k,"#8490a8",2,true);});
    if(section){
      const ps=cuts[mode].map(q=>{
        const [u,v]=edges[q];
        return project(vertices[u].map((x,i)=>(x+vertices[v][i])/2));
      });
      const label=(x,y,n)=>'<text x="'+x+'" y="'+y+'" fill="#21446a">'+n+'</text>';
      const regular=ps.map((_,i)=>[516+84*Math.sin(Math.PI*2*i/ps.length),181-84*Math.cos(Math.PI*2*i/ps.length)]);
      const polygon=v=>'<polygon points="'+v.join(' ')+'" fill="#9adcc9" fill-opacity=".72" stroke="'+green+'" stroke-width="3"/>';
      g+=polygon(ps)+polygon(regular)+label(516,61,en?"True shape":"Форма сечения");
      for(const q of [...ps,...regular])g+=dot(q,green,5);
      g+=label(516,308,(en?"Sides":"Сторон")+" · "+ps.length);
      value.textContent=(en?[
        "Square. Join the midpoints of the four vertical edges.",
        "Equilateral triangle. The plane passes through the midpoints of the three edges meeting at one lower corner.",
        "Regular hexagon. The plane is perpendicular to a body diagonal and passes through the centre. It cuts all six faces."]:[
        "Квадрат. Соедини середины четырёх вертикальных рёбер.",
        "Равносторонний треугольник. Плоскость проходит через середины трёх рёбер, сходящихся в одной нижней вершине.",
        "Правильный шестиугольник. Плоскость через центр куба перпендикулярна пространственной диагонали и пересекает все шесть граней."])[mode];
      rule.textContent=en?"The left view is a projection. Compare it with the section seen face-on at the right.":
        "Слева проекция куба. Справа то же сечение при взгляде перпендикулярно его плоскости.";
    }
    edges.forEach(([i,j],k)=>{if(i!==3&&j!==3)g+=edge(k,"#2b3850",section?1.8:2.5,false);});
    if(!section){
      g+=edge(0,blue,6,false)+edge(edgeSets[mode],red,6,mode===1);
      const names=["A","B","C","D","A₁","B₁","C₁","D₁"];
      p.forEach(([x,y],i)=>{
        const col=i<2?blue:edges[edgeSets[mode]].includes(i)?red:"#273857";
        g+=dot([x,y],col,4)+'<text x="'+(x+(i===0||i===3||i===4||i===7?-17:17))+'" y="'+(y+(i<4?17:-9))+'" fill="'+col+'" stroke="white" stroke-width="4" paint-order="stroke">'+names[i]+'</text>';
      });
      value.textContent=(en?["The lines meet at B.","Parallel lines in the plane ABCD.","Skew lines. They do not meet and cannot lie in one plane."]:
        ["Прямые пересекаются в точке B.","Параллельные прямые в плоскости ABCD.","Скрещивающиеся прямые. Они не пересекаются и не лежат в одной плоскости."])[mode];
      rule.textContent=en?"The selected edges are blue and red. A crossing on the screen need not be an intersection in space.":
        "Выбранные рёбра выделены синим и красным. Пересечение на рисунке ещё не означает пересечения в пространстве.";
    }
    diagram.innerHTML='<svg class="fig" viewBox="0 0 640 356" font-size="17" font-family="Manrope" font-weight="800" text-anchor="middle" style="max-height:385px">'+g+'</svg>';
  }
  box.append(schoolTabs(labels,mode,i=>{mode=i;draw();}),diagram,value,
    el("div",{class:"wctrl"},SP.slider(en?"View angle":"Угол обзора",35,75,1,turn,n=>{turn=n;draw();},n=>n+"°")),rule);
  draw();
  return box;
};
SP.W.rigid = function(o) {
  const en=SP.courseText.english,box=SP.wbox(SP.i18n.translate(o.title));
  box.setAttribute("translate","no");
  const points=[[2,3],[1,1],[4,1]],plot=el("div"),value=el("div",{class:"winfo",role:"status"}),rule=el("div",{class:"whint center"});
  const sep=en?", ":"; ",notation=p=>"("+p.join(sep).replaceAll("-","−")+")";
  const X=x=>320+x*32,Y=y=>182-y*32;
  const labels=en?["Reflect in the y-axis","Half-turn about O","90° anticlockwise","Translate by (4, −1)"]:
    ["Симметрия относительно y","Поворот на 180°","90° против часовой стрелки","Сдвиг на (4; −1)"];
  const blue="#2754c4",red="#b3382c";
  let grid="";
  for(let i=-9;i<=9;i++)grid+='<path d="M'+X(i)+' 22V342" stroke="#dce1ec"/>';
  for(let i=-5;i<=5;i++)grid+='<path d="M32 '+Y(i)+'H608" stroke="#dce1ec"/>';
  grid+='<path d="M20 182H619l-9 -5v10l9 -5M320 350V12l-5 9h10l-5 -9" fill="#45567a" stroke="#45567a" stroke-width="1.5"/>'+
    '<g fill="#415277"><text x="624" y="200">x</text><text x="337" y="18">y</text><text x="306" y="201">O</text>'+
    '</g>';
  function draw(i) {
    const transform=([x,y])=>[[-x,y],[-x,-y],[-y,x],[x+4,y-1]][i];
    const image=points.map(transform);
    let s=grid;
    if(i===0)s+='<path d="M320 22V342" stroke="#1b8271" stroke-width="3"/>';
    if(i===1||i===2)s+='<circle cx="320" cy="182" r="4" fill="#1b8271"/>';
    const path=ps=>ps.map(([x,y])=>[X(x),Y(y)].join(",")).join(" ");
    if(i!==2)s+='<polyline points="'+path([points[0],image[0]])+'" fill="none" stroke="#1a7d71" stroke-width="2" stroke-dasharray="5 6"/>';
    else s+='<path d="M384 86A115.37764 115.37764 0 0 0 224 118" fill="none" stroke="#1a7d71" stroke-width="2" stroke-dasharray="5 6"/>';
    for(const [ps,col,suffix] of [[points,blue,""],[image,red,"′"]]){
      s+='<polygon points="'+path(ps)+'" stroke="'+col+'" fill="'+col+'" fill-opacity=".12" stroke-width="3" stroke-linejoin="round"/>';
      const mx=ps.reduce((a,p)=>a+p[0],0)/3,my=ps.reduce((a,p)=>a+p[1],0)/3;
      ps.forEach(([x,y],n)=>{
        const d=Math.hypot(x-mx,y-my);
        s+='<circle cx="'+X(x)+'" cy="'+Y(y)+'" r="4" fill="'+col+'"/>'+
          '<text x="'+(X(x)+20*(x-mx)/d)+'" y="'+(Y(y)-20*(y-my)/d+6)+'" fill="'+col+'" stroke="white" stroke-width="4" paint-order="stroke">'+"ABC"[n]+suffix+'</text>';
      });
    }
    plot.innerHTML='<svg class="fig" viewBox="0 0 640 364" text-anchor="middle" font-family="Manrope" font-weight="800" font-size="16" style="max-height:374px">'+s+'</svg>';
    const formula=en?["−x, y","−x, −y","−y, x","x + 4, y − 1"]:["−x; y","−x; −y","−y; x","x + 4; y − 1"];
    value.textContent=notation(["x","y"])+" → ("+formula[i]+")   ·   A"+notation(points[0])+" → A′"+notation(image[0]);
    rule.textContent=en?"The blue triangle maps to the red one. Each grid step is 1. Check that BC and B′C′ both have length 3.":
      "Синий треугольник переходит в красный. Шаг сетки равен 1. Проверь, что длины BC и B′C′ равны 3.";
  }
  box.append(schoolTabs(labels,0,draw),plot,value,rule);
  draw(0);return box;
};
SP.W.pairsLab = function() {
  const en=SP.courseText.english,box=SP.wbox(en?"Two people from one group":"Выбираем двоих из группы");
  box.setAttribute("translate","no");
  let n=4,mode=0;
  const grid=el("div"),value=el("div",{class:"bigtext",role:"status"}),rule=el("div",{class:"whint center"});
  function draw(){
    const letters="ABCDEFG";
    let tiles="",count=0;
    for(let i=0;i<n;i++)for(let j=0;j<n;j++){
      const allowed=i!==j,shown=allowed&&(!mode||i<j);
      if(shown)count++;
      const x=320-33*(n-1)+66*j, y=29+43*i;
      tiles+='<rect x="'+(x-30)+'" y="'+(y-18)+'" width="60" height="36" rx="8" fill="'+(shown?"#dcebf9":"#f2f1ee")+'"/>'+
        '<text x="'+x+'" y="'+(y+6)+'" fill="'+(shown?"#253d84":"#777572")+'">'+(allowed?letters[i]+letters[j]:"—")+'</text>';
      if(allowed&&!shown)tiles+='<path d="M'+(x-21)+' '+(y+6)+'l42 -12" stroke="#a64736" stroke-width="2"/>';
    }
    grid.innerHTML='<svg class="fig" viewBox="0 0 640 '+(15+n*43)+'" font-size="17" font-weight="800" text-anchor="middle" font-family="Manrope" style="max-height:345px">'+tiles+'</svg>';
    value.textContent=n+" × "+(n-1)+(mode?" ÷ 2":"")+" = "+count;
    rule.textContent=mode?(en?"A and B form the same team as B and A. Count each pair once. A dash rules out choosing a person twice.":
      "AB и BA — одна и та же команда. Считаем каждую пару один раз. Прочерк означает, что одного человека нельзя выбрать дважды."):
      (en?"The first letter names the captain, the second the deputy. AB and BA are different assignments. A dash means one person cannot take both roles.":
        "Первая буква обозначает капитана, вторая — заместителя. AB и BA распределяют роли по-разному. Прочерк означает, что один человек не может занять обе должности.");
  }
  box.append(schoolTabs(en?["Captain and deputy","Two team members"]:["Капитан и заместитель","Два участника команды"],0,i=>{mode=i;draw();}),
    grid,value,el("div",{class:"wctrl"},SP.slider(en?"Group size":"Человек в группе",2,7,1,n,v=>{n=v;draw();})),rule);
  draw();
  return box;
};
SP.W.coinLab = function(o) {
  const en=SP.courseText.english,box=SP.wbox(SP.i18n.translate(o.title));
  box.setAttribute("translate","no");
  let n=2,mode=0;
  const grid=el("div"),value=el("div",{class:"bigtext",role:"status"});
  function draw(){
    const size=2**n,cols=Math.min(4,size),rows=size/cols;
    let tiles="",count=0;
    for(let i=0;i<size;i++){
      const s=i.toString(2).padStart(n,"0"),heads=s.split("1").length-1;
      const chosen=[heads>=1,heads===1,heads===0,heads===n][mode];
      if(chosen)count++;
      const x=320+152*(i%cols-(cols-1)/2),y=38+65*Math.floor(i/cols);
      tiles+='<g transform="translate('+x+' '+y+')"><rect x="-72" y="-27" width="144" height="54" rx="10" stroke="'+(chosen?"#237569":"#e6e3db")+'" stroke-width="2" fill="'+(chosen?"#daf5eb":"#f1f0eb")+'"/>';
      for(let j=0;j<n;j++){
        const head=s[j]==="1",dx=31*(j-(n-1)/2);
        tiles+='<circle cx="'+dx+'" cy="0" r="13" fill="'+(head?"#28488a":"#f8cb66")+'"/>'+
          '<text x="'+dx+'" y="5" fill="'+(head?"white":"#352513")+'">'+(en?(head?"H":"T"):(head?"О":"Р"))+'</text>';
      }
      tiles+='</g>';
    }
    grid.innerHTML='<svg class="fig" viewBox="0 0 640 '+(12+65*rows)+'" font-size="15" font-weight="800" text-anchor="middle" font-family="Manrope">'+tiles+'</svg>';
    value.textContent="P = "+count+"/"+size+" = "+String(count/size).replace(".",en?".":",");
  }
  box.append(schoolTabs(en?["At least one head","Exactly one head","No heads","All heads"]:
    ["Хотя бы один орёл","Ровно один орёл","Ни одного орла","Только орлы"],0,i=>{mode=i;draw();}),grid,value,
    el("div",{class:"wctrl"},SP.slider(en?"Tosses":"Бросков",1,4,1,n,v=>{n=v;draw();})),
    el("div",{class:"whint center",text:en?"H means heads and T means tails. Each tile is one equally likely sequence, read from left to right. Green tiles match the event.":
      "О — орёл, Р — решка. На каждой карточке одна последовательность бросков слева направо. Все они равновероятны. Подходящие карточки выделены зелёным."}));
  draw();
  return box;
};
SP.W.dice = function (o) {
  const en = SP.courseText.english;
  const box = SP.wbox(o.title ? SP.i18n.translate(o.title) : en ? "Rolling a fair die" : "Бросаем правильный кубик");
  box.setAttribute("translate","no");
  const count = [0,0,0,0,0,0], chart = el("div"), status = el("div",{class:"whint center",role:"status"});
  let total = 0, last;
  const pct = x => (100*x).toFixed(1).replace(".",en?".":",") + "%";
  const dots = [[0],[1,4],[1,0,4],[1,2,3,4],[1,2,3,4,0],[1,2,3,4,5,6]];
  const draw = () => {
    let svg = '<rect x="22" y="71" width="106" height="106" rx="19" fill="white" stroke="#264370" stroke-width="3"/>';
    if (total) {
      for (const i of dots[last]) {
        const [x,y] = [[75,124],[46,95],[104,95],[46,153],[104,153],[46,124],[104,124]][i];
        svg += '<circle cx="'+x+'" cy="'+y+'" r="9" fill="#264370"/>';
      }
    } else svg += '<text x="75" y="131">—</text>';
    const top = Math.max(1,...count);
    count.forEach((v,i)=>{
      const x=185+i*77, h=v/top*140;
      svg+='<rect x="'+(x-23)+'" y="'+(170-h)+'" width="46" height="'+h+'" rx="5" fill="'+SP.PALETTE[i]+'"/>'+
        '<text x="'+x+'" y="196">'+(i+1)+'</text>';
      if(total) svg+='<text x="'+x+'" y="218" font-size="15" fill="#415376">'+v+'</text>'+
        '<text x="'+x+'" y="242" font-size="16" fill="#25439d">'+pct(v/total)+'</text>';
    });
    if(total){
      const y=170-140*total/(6*top);
      svg+='<path d="M146 '+y+'H615" stroke="#c33833" stroke-width="3" stroke-dasharray="7 5"/>';
    }
    chart.innerHTML='<svg class="fig" viewBox="0 0 640 250" text-anchor="middle" font-family="Manrope" font-size="19" font-weight="800" fill="#212b46">'+svg+'</svg>';
    status.textContent=(en?"Rolls":"Бросков")+" · "+total+(total?(en?"   /   Last roll":"   /   Выпало")+" · "+(last+1):"");
  };
  const roll = k => {
    for(let i=0;i<k;i++){last=Math.floor(6*Math.random());count[last]++;total++;}
    draw();
  };
  box.append(chart,status,el("div",{class:"wctrl"},
    ...[1,10,100,1000].map(k=>el("button",{class:"wbtn",text:k===1?(en?"Roll once":"Бросить один раз"):"×"+k,onclick:()=>roll(k)})),
    el("button",{class:"wbtn",text:en?"Reset":"Сброс",onclick:()=>{count.fill(0);total=0;draw();}})),
    el("div",{class:"whint",text:en?
      "Read down each column for the face, count and percentage. The red line shows 1/6 ≈ 16.7%. Roll again. Did the percentage for six get closer to the line or move further away?":
      "Под каждым столбцом указаны грань, число её выпадений и их доля в процентах. Красная линия показывает 1/6 ≈ 16,7%. Брось ещё раз. Доля шестёрок приблизилась к линии или отдалилась?"}));
  draw();
  return box;
};

/** Часы со стрелками. */
SP.W.clock = function (o) {
  const en = SP.courseText.english;
  const box = SP.wbox(o.title || (en ? "Clock · move the slider" : "Часы · двигай ползунок"));
  let m = o.m ?? 9 * 60 + 15;
  const face=el("div"), info=el("div",{translate:"no",role:"status"});
  // Keep the speech button focused while the slider changes the time.
  const english = o.englishTime ? el("button",{type:"button",class:"wbtn en-clock",lang:"en-GB",translate:"no",
    onclick:()=>SP.say(SP.englishTimeOfDay(m),"en-GB")}, SP.icon("sound"),el("span")) : null;
  const hours=["двенадцать","час","два","три","четыре","пять","шесть","семь","восемь","девять","десять","одиннадцать"];
  const nextHour=["первого","второго","третьего","четвёртого","пятого","шестого","седьмого","восьмого","девятого","десятого","одиннадцатого","двенадцатого"];
  const draw = () => {
    const h = Math.floor(m / 60) % 12, mm = m % 60;
    let s = `<svg class="fig" viewBox="0 0 220 220"><circle cx="110" cy="110" r="100" fill="#fff" stroke="${INK}" stroke-width="4"/>`;
    for (let i = 0; i < 60; i++) { const a = i / 60 * 2 * Math.PI, r1 = i % 5 ? 92 : 84; s += `<line x1="${110 + r1 * Math.sin(a)}" y1="${110 - r1 * Math.cos(a)}" x2="${110 + 97 * Math.sin(a)}" y2="${110 - 97 * Math.cos(a)}" stroke="${INK}" stroke-width="${i % 5 ? 1 : 3}"/>`; }
    for (let i = 1; i <= 12; i++) { const a = i / 12 * 2 * Math.PI; s += `<text x="${110 + 70 * Math.sin(a)}" y="${110 - 70 * Math.cos(a) + 6}" text-anchor="middle" font-family="Manrope" font-weight="800" font-size="17">${i}</text>`; }
    const ah = (h + mm / 60) / 12 * 2 * Math.PI, am = mm / 60 * 2 * Math.PI;
    s += `<line x1="110" y1="110" x2="${110 + 41 * Math.sin(ah)}" y2="${110 - 41 * Math.cos(ah)}" stroke="${RED}" stroke-width="7" stroke-linecap="round"/><line x1="110" y1="110" x2="${110 + 59 * Math.sin(am)}" y2="${110 - 59 * Math.cos(am)}" stroke="${ACC}" stroke-width="4" stroke-linecap="round"/><circle cx="110" cy="110" r="6" fill="${INK}"/></svg>`;
    face.innerHTML = s;
    const hour=h||12, next=(h+1)%12;
    const phrase = english && en
      ? (m === 0 || m === 720 ? "" : hour+":"+String(mm).padStart(2,"0")+(m<720?" am":" pm"))
      : en
      ? (mm===0 ? hour+" o’clock" : mm===15 ? "Quarter past "+hour : mm===30 ? "Half past "+hour : mm===45 ? "Quarter to "+(next||12) : "")
      : (mm===0 ? "Ровно "+hours[h] : mm===15 ? "Четверть "+nextHour[h] : mm===30 ? "Половина "+nextHour[h] : mm===45 ? "Без четверти "+hours[next] : "");
    const time=String(Math.floor(m/60)).padStart(2,"0")+":"+String(mm).padStart(2,"0");
    const hand=(color,label)=>el("span",{style:{color,fontWeight:800},text:label});
    info.replaceChildren(el("div",{class:"bigtext",style:{textAlign:"left"},text:time}),
      el("p",{style:{margin:"6px 0"}},
        hand("var(--bad)",en?"Short hand":"Короткая стрелка"),
        en ? (mm ? " · between "+hour+" and "+(next||12) : " · on "+hour)
           : (mm ? " · между "+hour+" и "+(next||12) : " · на "+hour), el("br"),
        hand("var(--accent)",en?"Long hand":"Длинная стрелка"), (en?" · minutes ":" · минут ")+mm),
      el("p",{style:{margin:"0",color:"var(--muted)"},text:phrase}));
    if (english) english.lastChild.textContent = SP.englishTimeOfDay(m);
  };
  const timeControl=SP.slider(en?"Time of day":"Время суток", 0, 1439, 1, m, v => {
    m=v;
    draw();
    timeControl.querySelector("input").setAttribute("aria-valuetext",info.firstElementChild.textContent);
  }, () => "");
  const details = english ? el("div",null,info,english) : info;
  box.append(el("div",{class:"clock-wrap"},face,details),el("div",{class:"wctrl"},timeControl));
  draw();
  return box;
};

/** Счёт предметами (1–4 класс): o: {a:3, b:2, op:'+'|'-'|'×'|':', item:'🍎'}
 *  «−»: из a убираем b (зачёркнуты); «×»: a предметов повторяем b раз (b групп по a);
 *  «:»: a предметов раздаём поровну в b групп, остаток — отдельно в красной рамке. */
SP.W.apples = function (o) {
  const en=SP.courseText.english;
  const box = SP.wbox(o.title || (en ? "Count the objects" : "Считаем предметы"));
  const op = { "-": "−", "*": "×", "x": "×", "/": ":" }[o.op] || o.op || "+";
  let a = o.a ?? 3, b = o.b ?? 2;
  const it = o.item || "🍎";
  const view = el("div"), info = el("div", { class: "bigtext", role:"status", translate:"no" });
  const item = (i, extra) => el("span", { text: it, class: extra, style: { animationDelay: i * 0.04 + "s" } });
  const row = n => { const r = el("div", { class: "emoji-row" }); for (let i = 0; i < n; i++) r.append(item(i)); return r; };
  const group = (n, from) => { const g = el("div", { class: "emoji-group" }); for (let i = 0; i < n; i++) g.append(item(from + i)); return g; };
  const draw = () => {
    view.innerHTML = "";
    for(const [button,i,step] of controls) {
      const v=i?b:a;
      button.disabled=step<0 ? v<=lim[i][0] :
        v>=lim[i][1] || (op==="−" && i===1 && b===a) || (op==="+" && a+b>=o.maxTotal);
    }
    if (op === "+") {
      const rb = row(b); rb.classList.add("emoji-alt");
      view.append(row(a), el("div", { class: "emoji-sign", text: "+" }), rb);
      info.textContent = `${a} + ${b} = ${a + b}`;
    } else if (op === "−") {
      const r = el("div", { class: "emoji-row" });
      for (let i = 0; i < a; i++) r.append(item(i, i >= a - b ? "gone" : null));
      view.append(r);
      info.textContent = `${a} − ${b} = ${a - b}`;
    } else if (op === "×") {
      const r = el("div", { class: "emoji-row" });
      for (let g = 0; g < b; g++) r.append(group(a, g * a));
      view.append(r);
      info.textContent = b > 1 && b <= 5 ? `${Array(b).fill(a).join(" + ")} = ${a} × ${b} = ${a * b}` : `${a} × ${b} = ${a * b}`;
    } else {
      const q = Math.floor(a / b), rest = a - q * b;
      const r = el("div", { class: "emoji-row" });
      for (let g = 0; g < b; g++) r.append(group(q, g * q));
      if (rest) { const g = group(rest, q * b); g.classList.add("rest"); r.append(g); }
      view.append(r);
      info.textContent = `${a} : ${b} = ${q}` + (rest ? (en ? ` (remainder ${rest})` : ` (ост. ${rest})`) : "");
    }
  };
  const lim = { "+": [[0, 10], [0, 10]], "−": [[1, 12], [0, 12]], "×": [[1, 6], [1, 6]], ":": [[1, 24], [1, 6]] }[op];
  const names = (en
    ? { "+":["First group","Second group"], "−":["Start with","Take away"], "×":["In each group","Number of groups"], ":":["Total","Number of groups"] }
    : { "+":["Первая группа","Вторая группа"], "−":["Было","Убираем"], "×":["В каждой группе","Число групп"], ":":["Всего","Число групп"] })[op];
  const fix = () => { a = Math.max(lim[0][0], Math.min(lim[0][1], a)); b = Math.max(lim[1][0], Math.min(lim[1][1], b)); if (op === "−" && b > a) b = a; };
  const controls = [];
  const ctr = (k, i) => {
    const button = step => {
      const plus = step > 0;
      const btn=el("button", {class:"wbtn",text:plus?"+":"−",
        "aria-label":names[i]+" · "+(en ? (plus?"increase":"decrease") : (plus?"увеличить":"уменьшить")),
        onclick:()=>{if(i===0)a+=step;else b+=step;fix();draw();}});
      controls.push([btn,i,step]);
      return btn;
    };
    return el("span", {class:"wlab",translate:"no"},names[i],button(-1),button(1));
  };
  fix();
  box.append(view, info, el("div", { class: "wctrl", style: { justifyContent: "center" } }, ctr("a", 0), ctr("b", 1)));
  draw();
  return box;
};

/** Магазин: выбираем покупки и купюру — считаем стоимость и сдачу.
 *  o: {goods: [["📒", "Тетрадь", 20], …], notes: [50, 100, 200, 500]} */
SP.W.shop = function (o) {
  const en=SP.courseText.english;
  const box=SP.wbox(o.title || (en?"Shop · choose items and a banknote":"Магазин · выбирай покупки и купюру"));
  const goods = (o.goods || [["📒", "Тетрадь", 20], ["✏️", "Карандаш", 15], ["🍎", "Яблоко", 12], ["🧃", "Сок", 45]]).map(g => ({ e: g[0], t: g[1], p: g[2], n: 0 }));
  goods[0].n=3;
  const notes=o.notes||[50,100,200,500];
  const extended=notes.some(n=>n>100)&&notes.includes(100);
  let paid=notes.includes(100)?100:notes[0],small=extended;
  const list=el("div",{class:"shop-list",translate:"no"}),money=el("div",{class:"shop-notes",translate:"no"});
  const info=el("div",{class:"shop-info",role:"status",translate:"no"});
  const challenge=el("button",{class:"wbtn",translate:"no",onclick:()=>{
    small=!small;
    if(small){
      paid=100;
      if(total()>100)goods.forEach(g=>{g.n=0;});
    }
    draw();
  }});
  const total=()=>goods.reduce((s,g)=>s+g.p*g.n,0);
  for(const g of goods){
    const t=en?SP.i18n.translate(g.t):g.t;
    g.less=el("button",{class:"wbtn",text:"−","aria-label":(en?"Remove one item, ":"Уменьшить количество, ")+t,
      onclick:()=>{if(g.n>0)g.n--;draw();}});
    g.more=el("button",{class:"wbtn",text:"+","aria-label":(en?"Add one item, ":"Увеличить количество, ")+t,
      onclick:()=>{if(g.n<9&&(!small||total()+g.p<=100))g.n++;draw();}});
    g.count=el("b",{class:"shop-n"});
    g.row=el("div",{class:"shop-item"},
      el("span",{class:"shop-e",text:g.e}),el("span",{class:"shop-t"},el("b",{text:t}),el("small",{text:g.p+" ₽"})),
      g.less,g.count,g.more);
    list.append(g.row);
  }
  const bills=notes.map(value=>{
    const button=el("button",{class:"shop-note",text:value+" ₽",onclick:()=>{paid=value;draw();}});
    money.append(button);
    return {value,button};
  });
  function draw(){
    const sum=total();
    for(const g of goods){
      g.row.classList.toggle("on",!!g.n);g.count.textContent=g.n;
      g.less.disabled=!g.n;g.more.disabled=g.n===9||(small&&sum+g.p>100);
    }
    challenge.textContent=small?(en?"Try amounts above 100 ₽":"Попробовать суммы больше 100 ₽"):
      (sum>100?(en?"Clear and return to 100 ₽":"Очистить корзину и вернуться к суммам до 100 ₽"):(en?"Limit to 100 ₽":"Суммы до 100 ₽"));
    for(const {value,button} of bills){
      button.hidden=small&&value>100;button.classList.toggle("on",value===paid);
      button.setAttribute("aria-pressed",String(value===paid));
    }
    if(!sum){info.textContent=en?"Use + to add an item.":"Добавь покупку кнопкой «+».";return;}
    const parts=goods.filter(g=>g.n).map(g=>g.n>1?g.p+" × "+g.n:String(g.p));
    const expr=parts.length===1&&!parts[0].includes("×")?sum:parts.join(" + ")+" = "+sum;
    const cost=(en?"Total":"Стоимость")+" — <b>"+expr+" ₽</b>";
    const short=paid<sum;
    const choice=bills.some(b=>!b.button.hidden&&b.value>=sum);
    const tip=choice?(en?"Choose a larger banknote.":"Выбери купюру побольше."):
      (en?"One banknote is not enough. Remove some items.":"Одной из доступных купюр не хватит. Убери часть покупок.");
    info.innerHTML="<p>"+cost+"</p><p>"+(en?"You pay ":"Даём ")+paid+" ₽. "+
      (short?(en?"Short by ":"Не хватает " )+'<b class="c-red">'+sum+" − "+paid+" = "+(sum-paid)+" ₽.</b> "+tip:
      (en?"Change":"Сдача")+' — <b class="c-green">'+paid+" − "+sum+" = "+(paid-sum)+" ₽.</b>")+"</p>";
  }
  box.append(list,el("div",{class:"shop-pay",translate:"no"},el("span",{class:"wlab",text:en?"Pay with":"Платим купюрой"}),money,extended?challenge:null),info);
  draw();
  return box;
};

/** Таблица умножения: наведи на клетку — увидишь прямоугольник a × b */
SP.W.multtable = function (o) {
  const en = SP.courseText.english;
  const box = SP.wbox(o.title || (en ? "Multiplication table · choose a cell" : "Таблица умножения · выбери клетку"));
  const N=10;
  const tbl=el("div",{class:"times-grid",translate:"no"});
  const info=el("div",{class:"bigtext",role:"status",translate:"no"});
  const cells=[];
  function select(r,c) {
    for(const [cell,i,j] of cells) {
      const current = i===r && j===c;
      cell.classList.toggle("times-inside",i<=r && j<=c);
      cell.classList.toggle("times-result",current);
      cell.setAttribute("aria-pressed",String(current));
      cell.tabIndex=current ? 0 : -1;
    }
    const label=en ? r+(r===1?" row of ":" rows of ")+c : r+" "+plural(r,"ряд","ряда","рядов")+" по "+c;
    info.replaceChildren(c+" × "+r+" = ",el("span",{style:{color:"var(--accent)"},text:r*c}),
      el("span",{class:"times-note",text:" ("+label+")"}));
  }
  for(let r=0;r<=N;r++)for(let c=0;c<=N;c++){
    if(!r || !c) {tbl.append(el("span",{text:r||c||"×"}));continue;}
    const pick=()=>select(r,c);
    const cell=el("button",{type:"button",text:r*c,"aria-label":c+" × "+r+" = "+r*c,
      onmouseenter:pick,onclick:pick,onfocus:pick,
      onkeydown:e=>{
        const offset={ArrowLeft:-1,ArrowRight:1,ArrowUp:-N,ArrowDown:N}[e.key];
        if(!offset)return;
        e.preventDefault();
        if((offset===-1&&c===1)||(offset===1&&c===N))return;
        cells[(r-1)*N+c-1+offset]?.[0].focus({preventScroll:true});
      }});
    cells.push([cell,r,c]);tbl.append(cell);
  }
  select(4,3);
  box.append(tbl,info);
  return box;
};

// Russian nominative cardinals used by the language exercise (0–999).
function spellRussianCardinal(n) {
  const small = "ноль один два три четыре пять шесть семь восемь девять десять одиннадцать двенадцать тринадцать четырнадцать пятнадцать шестнадцать семнадцать восемнадцать девятнадцать".split(" ");
  const tens = [null,null,"двадцать","тридцать","сорок","пятьдесят","шестьдесят","семьдесят","восемьдесят","девяносто"];
  const hundreds = [null,"сто","двести","триста","четыреста","пятьсот","шестьсот","семьсот","восемьсот","девятьсот"];
  if (n<20) return small[n];
  const rest=n%100;
  return [hundreds[Math.floor(n/100)],tens[Math.floor(rest/10)],small[rest<20?rest:rest%10]].filter(part=>part&&part!==small[0]).join(" ");
}

/** A column holds one digit. A change of ten units carries into the next column. */
SP.W.place = function (o) {
  const en=SP.courseText.english;
  const box=SP.wbox(o.title || (en?"Place value":"Разряды числа"));
  const initial=o.n??247;
  const max=o.max??(initial>9999?1000000:initial>999?9999:999);
  const names=en?["Ones","Tens","Hundreds","Thousands","Ten thousands","Hundred thousands","Millions"]:
    ["Единицы","Десятки","Сотни","Тысячи","Десятки тысяч","Сотни тысяч","Миллионы"];
  const fmt=n=>n.toLocaleString(SP.i18n.locale);
  const places=el("div",{class:"place-strip",translate:"no"});
  const result=el("div",{class:"place-sum",role:"status",translate:"no"});
  const spelling=o.russianWords&&max<=999 ? el("div",{class:"place-words",lang:"ru",role:"status",translate:"no",
    style:{textAlign:"center",fontSize:"18px",fontWeight:700,color:"var(--accent)",lineHeight:"1.3",minHeight:"2.6em",padding:"6px 0",overflowWrap:"anywhere"}}):null;
  const slider=el("input",{type:"range",min:0,max,step:1,value:initial,"aria-label":en?"Change the number":"Измени число"});
  const field=el("input",{type:"number",min:0,max,step:1,value:initial,class:"inp"});
  const controls=el("div",{class:"wctrl place-adjust",translate:"no"},
    el("label",null,en?"Number":"Число",field),slider);
  const columns=[];
  let n=initial;
  const change=next=>{
    if(!Number.isSafeInteger(next)||next<0||next>max) return;
    n=next;
    field.value=n;
    draw();
  };
  for(let i=String(max).length-1;i>=0;i--){
    const amount=10**i;
    const label=names[i];
    const action=delta=>el("button",{type:"button",class:"wbtn",
      text:delta>0?"+":"−",
      "aria-label":(delta>0?(en?"Add ":"Прибавить "):(en?"Subtract ":"Вычесть "))+fmt(amount),
      onclick:()=>change(n+delta*amount)});
    const digit=el("strong"), plus=action(1), minus=action(-1);
    const col=el("div",{class:"place-col place-"+i%3},
      el("span",{text:label}),plus,digit,minus,el("small",{text:fmt(amount)}));
    columns.push({digit,minus,plus,col,amount});
    places.append(col);
  }
  function draw(){
    const valid=Number.isSafeInteger(n)&&n>=0&&n<=max;
    field.setAttribute("aria-invalid",String(!valid));
    if(valid)slider.value=n;
    const parts=[];
    for(const {digit,minus,plus,col,amount} of columns){
      const v=valid?Math.floor(n/amount)%10:0;
      digit.textContent=valid?v:"–";
      col.classList.toggle("leading",valid&&amount>Math.max(1,n));
      plus.disabled=!valid||n+amount>max;
      minus.disabled=!valid||n<amount;
      if(v)parts.push(fmt(v*amount));
    }
    if(spelling) spelling.textContent=valid?spellRussianCardinal(n):"";
    result.textContent=valid?fmt(n)+" = "+(parts.join(" + ")||"0"):
      (en?"Enter a whole number from 0 to ":"Введи целое число от 0 до ")+fmt(max)+".";
  }
  slider.oninput=()=>change(slider.valueAsNumber);
  field.oninput=()=>{n=field.valueAsNumber;draw();};
  const intro=en?"Add or subtract one unit of a place. Watch what happens as you go from 9 to 10 or from 99 to 100.":
    "Прибавляй или вычитай по одной единице выбранного разряда. Проследи, как меняются цифры при переходе от 9 к 10 и от 99 к 100.";
  const tip=spelling?(en?"Read the number in Russian. Watch the spelling as you move from 19 to 20 and then 21.":"Прочитай число. Проследи за написанием при переходе от 19 к 20 и затем к 21."):intro;
  box.append(el("div",{class:"whint",text:tip,translate:"no"}),places,result,spelling,controls);
  draw();
  return box;
};

/** Координатная плоскость: клик ставит точку. */
SP.W.coords = function (o) {
  const en=SP.courseText.english, pair=o.vector || o.symmetry;
  const title=o.title ? SP.i18n.translate(o.title) : o.vector ?
    (en?"Move A or B to change vector AB":"Меняй вектор AB перемещением точек A и B") :
    (en?"Coordinate plane · select a grid point":"Координатная плоскость · выбери узел сетки");
  const box=SP.wbox(title);
  box.setAttribute("translate","no");
  const svg=svgEl("svg",{class:"fig",viewBox:"0 0 640 414",style:"cursor:crosshair;touch-action:none"});
  const info=el("div",{class:"bigtext",role:"status"}), desc=el("div",{class:"whint center"});
  const X=x=>320+x*24, Y=y=>207-y*24;
  const grid=(x,y,n,anchor="middle")=>'<text x="'+x+'" y="'+y+'" font-size="12" font-family="Manrope" text-anchor="'+anchor+'" fill="#546177">'+n+'</text>';
  let bg='<rect x="14" y="16" width="612" height="382" fill="#fcfcff" rx="8"/>';
  for(let i=-12;i<=12;i++){
    bg+='<path d="M'+X(i)+' 25V389" stroke="#dee2ef"/>';
    if(i && !(i%2))bg+=grid(X(i),224,i);
  }
  for(let i=-7;i<=7;i++){
    bg+='<path d="M25 '+Y(i)+'H615" stroke="#dee2ef"/>';
    if(i && !(i%2))bg+=grid(309,Y(i)+4,i,"end");
  }
  bg+='<path d="M20 207H620m0 0l-9 -5v10l9 -5M320 391V20m0 0l-5 9h10l-5 -9" stroke="'+INK+'" stroke-width="1.8" fill="'+INK+'"/>'+
    grid(631,211,"x")+grid(329,16,"y")+grid(309,224,"0","end");
  const A=o.vector?[2,-1]:[3,2], B=[5,3],buttons=[];
  const point=()=>o.vector&&mode==="B"?B:A;
  let mode=o.symmetry?"y":o.vector?"B":"A";
  const rule=el("div",{class:"wctrl",style:{justifyContent:"center"}});
  const label=p=>"("+p[0]+(en?", ":"; ")+p[1]+")";
  const fmt=p=>'<path d="M320 '+Y(p[1])+'H'+X(p[0])+'V207" stroke-width="2" stroke-dasharray="4 4" fill="none"';
  const dot=(p,name,color)=>'<circle cx="'+X(p[0])+'" cy="'+Y(p[1])+'" r="7" stroke="white" stroke-width="2" fill="'+color+'"/>'+
    '<text x="'+(X(p[0])+(p[0]===12&&name.length>2?-49:10))+'" y="'+(Y(p[1])-9)+'" font-size="15" font-weight="800" stroke="white" stroke-width="4" paint-order="stroke" fill="'+color+'">'+name+'</text>';
  function draw(){
    const [x,y]=A;
    let layer=bg;
    if(o.symmetry) {
      B[0]=mode==="x"?x:-x;B[1]=mode==="y"?y:-y;
      layer+= mode==="O"?'<circle cx="320" cy="207" r="5" fill="#348975"/>':
        '<path d="'+(mode==="x"?"M24 207H616":"M320 24V390")+'" stroke="#348975" stroke-width="3"/>';
      layer+='<line x1="'+X(x)+'" y1="'+Y(y)+'" x2="'+X(B[0])+'" y2="'+Y(B[1])+'" stroke="#ad7120" stroke-width="2" stroke-dasharray="4 3"/>';
      info.textContent="A"+label(A)+" → A′"+label(B);
      desc.textContent=({x:"(x, y) → (x, −y)",y:"(x, y) → (−x, y)",O:"(x, y) → (−x, −y)"})[mode].replaceAll(", ",en?", ":"; ");
    }else if(o.vector){
      const dx=B[0]-x,dy=B[1]-y,D=Math.hypot(dx,dy);
      if(D) {
        const ax=X(x),ay=Y(y),bx=X(B[0]),by=Y(B[1]),angle=Math.atan2(by-ay,bx-ax)*180/Math.PI;
        layer+='<path d="M'+ax+' '+ay+'H'+bx+'V'+by+'" stroke="#ad7120" stroke-dasharray="5 4" stroke-width="2" fill="none"/>'+
          '<g transform="translate('+ax+' '+ay+') rotate('+angle+')" fill="'+INK+'"><path d="M0 0H'+(24*D-8)+'" stroke="'+INK+'" stroke-width="3"/>'+
          '<path d="M'+(24*D-6)+' 0l-11 -5v10z"/></g>';
      }
      info.textContent="A"+label(A)+"   B"+label(B)+"   →   AB = "+label([dx,dy]);
      desc.textContent=D?(en?"Components":"Координаты вектора")+"   Δx = "+B[0]+" − ("+x+") = "+dx+",  Δy = "+B[1]+" − ("+y+") = "+dy+".":
        (en?"A and B coincide. The zero vector has length 0 and no unique direction.":"A и B совпадают. Длина нулевого вектора равна 0, единственного направления у него нет.");
    }else{
      layer+=fmt(A)+' stroke="'+ACC+'"/>';
      const roman=x>0?(y>0?"I":"IV"):(y>0?"II":"III");
      const where=x&&y?(en?"Quadrant "+roman:roman+" четверть"):
        !x&&!y?(en?"origin":"начало координат"):(en?"on the ":"на оси ")+(y?"y":"x")+(en?"-axis":"");
      info.textContent="A"+label(A)+" — "+where;
      desc.textContent=en?"The x-coordinate comes first. The y-coordinate comes second.":"Сначала читаем координату x, затем y.";
    }
    const same=pair&&B[0]===x&&B[1]===y;
    layer+=dot(A,same?(o.vector?"A=B":"A=A′"):"A",ACC);
    if(pair&&!same)layer+=dot(B,o.vector?"B":"A′",RED);
    svg.innerHTML=layer;
    svg.setAttribute("aria-label",info.textContent);
    buttons.forEach(([key,b])=>{b.classList.toggle("on",key===mode);b.setAttribute("aria-pressed",String(key===mode));});
  }
  const axes=[12,7].map((r,i)=>{
    const slider=el("input",{type:"range",step:1,min:-r,max:r});
    const number=el("b");
    slider.addEventListener("input",()=>{point()[i]=Number(slider.value);sync();});
    const name=el("span");
    return {slider,number,name,row:el("label",{class:"s25-range"},name,slider,number)};
  });
  function sync(){
    axes.forEach(({slider,number,name},i)=>{
      slider.value=point()[i];number.textContent=point()[i];
      name.textContent=(o.vector?mode+" ":"")+(i?"y":"x");
    });
    draw();
  }
  const opts=o.vector?[["A",en?"Move A":"Двигать A"],["B",en?"Move B":"Двигать B"]]:
    o.symmetry?[["y",en?"y-axis":"Ось y"],["x",en?"x-axis":"Ось x"],["O",en?"Origin O":"Центр O"]]:[];
  for(const [key,name]of opts){
    const b=el("button",{class:"colm-tab",text:name,onclick:()=>{mode=key;sync();}});
    rule.append(b);buttons.push([key,b]);
  }
  function place(e){
    const pt=svg.createSVGPoint();pt.x=e.clientX;pt.y=e.clientY;
    const c=pt.matrixTransform(svg.getScreenCTM().inverse());
    point()[0]=Math.max(-12,Math.min(12,Math.round((c.x-320)/24)));
    point()[1]=Math.max(-7,Math.min(7,Math.round((207-c.y)/24)));
    sync();
  }
  svg.addEventListener("pointerdown",e=>{if(e.isPrimary&&e.button===0){svg.setPointerCapture(e.pointerId);place(e);}});
  svg.addEventListener("pointermove",e=>{if(svg.hasPointerCapture(e.pointerId))place(e);});
  if(pair)box.append(rule);
  box.append(svg,info,desc,axes[0].row,axes[1].row);
  sync();
  return box;
};
