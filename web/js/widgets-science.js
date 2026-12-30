/* ==========================================================================
   Виджеты: физика, химия, биология, география, информатика
   ========================================================================== */
"use strict";

/** Солнечная система: планеты вращаются, видны траектории. Клик — пауза. */
SP.W.orbit = function (o) {
  const box = SP.wbox(o.title ? SP.i18n.translate(o.title) : SP.courseText.english ? "The eight planets orbit the Sun" : "Восемь планет вокруг Солнца");
  box.setAttribute("translate","no");
  const [cv, c] = SP.canvas(760, 440);
  const P = [
    ["Меркурий", 46, 2.6, "#b0a99f", 0.2408467], ["Венера", 66, 4, "#e9c46a", 0.61519726], ["Земля", 90, 4.4, "#4c8fd5", 1.0000174], ["Марс", 114, 3.4, "#e76f51", 1.8808476],
    ["Юпитер", 152, 9, "#d4a373", 11.862615], ["Сатурн", 186, 7.6, "#e9d8a6", 29.447498], ["Уран", 212, 5.6, "#8ecae6", 84.016846], ["Нептун", 234, 5.4, "#4361ee", 164.79132],
  ];
  const stars = Array.from({ length: 90 }, () => [Math.random() * 760, Math.random() * 440, Math.random() * 1.3]);
  const trail = P.map(() => []);
  let showNames = true;
  const en = SP.courseText.english;
  const labels = en ? ["Mercury", "Venus", "Earth", "Mars", "Jupiter", "Saturn", "Uranus", "Neptune"] : P.map(p => p[0]);
  const info = el("div", { class: "winfo", html: en
    ? "Earth orbits the Sun in <b>one year</b>. Planets farther out have longer paths and lower average speeds. Compare how often Mercury and Earth complete an orbit. Ten seconds of motion represent one Earth year. The model shows circular orbits viewed at an angle and assumes uniform motion, with approximate orbital periods. Sizes and distances are not to scale."
    : "Земля обходит Солнце за <b>один год</b>. У более далёких планет длиннее путь и меньше средняя скорость. Сравни, сколько оборотов успевают сделать Меркурий и Земля. За 10 секунд движения проходит один земной год. На схеме круговые орбиты видны под углом, движение равномерное. Периоды обращения приближённые, размеры и расстояния показаны условно." });
  const ctl = SP.loop(box, (t, dt) => {
    c.fillStyle = "#11131c"; c.fillRect(0, 0, c.W, c.H);
    for (const [x, y, r] of stars) { c.fillStyle = "rgba(255,255,255,.55)"; c.fillRect(x, y, r, r); }
    const cx = c.W / 2, cy = c.H / 2, k = 0.82;
    const planets = [];
    P.forEach(([n, r, s, col, per], i) => {
      c.strokeStyle = "rgba(255,255,255,.12)"; c.lineWidth = 1; c.beginPath(); c.ellipse(cx, cy, r * 1.45, r * k, 0, 0, 7); c.stroke();
      const a = t * (2*Math.PI/10) * P[2][4] / per + i * 1.7;
      const x = cx + r * 1.45 * Math.cos(a), y = cy - r * k * Math.sin(a);
      const tr = trail[i]; if (dt || !tr.length) tr.push([x, y]); if (tr.length > 46) tr.shift();
      for (let j = 1; j < tr.length; j++) { c.strokeStyle = col; c.globalAlpha = j / tr.length * 0.7; c.lineWidth = 2; c.beginPath(); c.moveTo(tr[j - 1][0], tr[j - 1][1]); c.lineTo(tr[j][0], tr[j][1]); c.stroke(); }
      c.globalAlpha = 1;
      c.fillStyle = col; c.beginPath(); c.arc(x, y, s, 0, 7); c.fill();
      if (n === "Сатурн") { c.strokeStyle = "#e9d8a6"; c.lineWidth = 1.5; c.beginPath(); c.ellipse(x, y, s * 2, s * 0.6, -0.4, 0, 7); c.stroke(); }
      planets.push({ x, y, s, label: labels[i] });
    });
    if (showNames) {
      // Prefer an unoccupied position. Keep the outer planets' names inside the canvas.
      const occupied = planets.concat({ x: cx, y: cy, s: 22 }).map(({ x, y, s }) => [x - s, y - s, x + s, y + s]);
      c.font = "600 12px Manrope"; c.textAlign = "left"; c.textBaseline = "alphabetic";
      for (const { x, y, s, label } of planets) {
        const w = Math.ceil(c.measureText(label).width), d = s + 5;
        let best, conflicts = Infinity;
        for (const [left, base] of [[x+d,y-s],[x-w-d,y-s],[x+d,y+s+9],[x-w-d,y+s+9],[x-w/2,y-d],[x-w/2,y+d+11],[x+d,y-s-16],[x-w-d,y-s-16]]) {
          const r = [left - 2, base - 12, left + w + 2, base + 3];
          if (r[0] < 2 || r[2] > c.W-2 || r[1] < 2 || r[3] > c.H-2) continue;
          const count = occupied.filter(a => a[0] < r[2] && a[2] > r[0] && a[1] < r[3] && a[3] > r[1]).length;
          if (count < conflicts) { best = r; conflicts = count; }
          if (!count) break;
        }
        if (best) {
          occupied.push(best);
          c.strokeStyle = "#11131c"; c.lineWidth = 3; c.strokeText(label, best[0]+2, best[3]-3);
          c.fillStyle = "#f4f6fd"; c.fillText(label, best[0]+2, best[3]-3);
        }
      }
    }
    const g = c.createRadialGradient(cx, cy, 2, cx, cy, 30);
    g.addColorStop(0, "#fff7d6"); g.addColorStop(0.4, "#ffd166"); g.addColorStop(1, "rgba(255,170,0,0)");
    c.fillStyle = g; c.beginPath(); c.arc(cx, cy, 30, 0, 7); c.fill();
  });
  const button = el("button",{type:"button",class:"wbtn"});
  const names = el("button",{type:"button",class:"wbtn on","aria-pressed":"true",text:en?"Names":"Названия",onclick:()=>{
    showNames=!showNames;
    names.classList.toggle("on",showNames);
    names.setAttribute("aria-pressed",String(showNames));
    ctl.redraw();
  }});
  function toggle(p){
    const paused=ctl.pause(p);
    button.textContent=paused?(en?"Resume":"Продолжить"):(en?"Pause":"Пауза");
    for(const node of [cv,button])node.setAttribute("aria-pressed",String(paused));
  }
  cv.setAttribute("role","button");cv.tabIndex=0;
  cv.setAttribute("aria-label",(en?"Pause or resume the planetary orbits":"Остановить или запустить движение планет")+" · "+labels.join(", "));
  cv.onclick=button.onclick=()=>toggle();
  cv.onkeydown=e=>{if(e.key===" "||e.key==="Enter"){e.preventDefault();toggle();}};
  box.append(cv,info,el("div",{class:"wctrl"},names,button));
  cv.style.borderRadius = "12px";
  toggle(!!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches);
  return box;
};

/** Атом (модель Бора): электроны на оболочках. o: {elements:["H","He","Li","C","O","Na"]} */
SP.ELEM = { H: [1, "Водород", 1], He: [2, "Гелий", 4], Li: [3, "Литий", 7], Be: [4, "Бериллий", 9], B: [5, "Бор", 11], C: [6, "Углерод", 12], N: [7, "Азот", 14], O: [8, "Кислород", 16], F: [9, "Фтор", 19], Ne: [10, "Неон", 20], Na: [11, "Натрий", 23], Mg: [12, "Магний", 24], Al: [13, "Алюминий", 27], Si: [14, "Кремний", 28], P: [15, "Фосфор", 31], S: [16, "Сера", 32], Cl: [17, "Хлор", 35.5], Ar: [18, "Аргон", 40], K: [19, "Калий", 39], Ca: [20, "Кальций", 40] };
SP.W.atom = function (o) {
  const en = SP.courseText.english;
  const box = SP.wbox(o.title ? SP.i18n.translate(o.title) : en ? "Inside a neutral atom" : "Строение нейтрального атома");
  box.setAttribute("translate","no");
  const [cv,c] = SP.canvas(640,340);
  const list = o.elements || ["H","He","Li","C","N","O","Na","Cl"];
  // Examples of real isotopes. A is the integer number of nucleons in one
  // nucleus. A rounded relative atomic mass would give e.g. chlorine-36.
  const examples = {
    H:[1,2],He:[4,3],Li:[7,6],Be:[9],B:[11,10],C:[12,13],N:[14,15],O:[16,17,18],
    F:[19],Ne:[20,21,22],Na:[23],Mg:[24,25,26],Al:[27],Si:[28,29,30],P:[31],
    S:[32,33,34,36],Cl:[35,37],Ar:[40,36,38],K:[39,41],Ca:[40,42,44]
  };
  let cur = list[0], mass = examples[cur][0];
  const info = el("div",{class:"winfo","aria-live":"polite"});
  const names = en ? ["protons","neutrons","electrons"] : ["протоны","нейтроны","электроны"];
  const colors = ["#c9343e","#6c7788","#2066b5"];
  const element = () => elementName(SP.PT[SP.ELEM[cur][0]-1]);
  // Ground-state electron counts for the first 20 elements only.
  const shells = z => [2,8,8,2].map(n=>{const k=Math.min(n,z);z-=k;return k;}).filter(Boolean);
  const control = SP.loop(box, t=>{
    const z=SP.ELEM[cur][0],cx=182,cy=170;
    c.clearRect(0,0,c.W,c.H);
    c.textAlign="center";
    for (let i=0;i<mass;i++){
      const a=i*2.399963, r=mass===1?0:7.6*Math.sqrt(i+.5);
      const proton=Math.floor((i+1)*z/mass)>Math.floor(i*z/mass);
      const x=cx+r*Math.cos(a),y=cy+r*Math.sin(a);
      c.fillStyle=colors[proton?0:1];
      c.beginPath();c.arc(x,y,5.4,0,Math.PI*2);c.fill();
      if(proton){
        c.fillStyle="#fff";c.font="900 10px Manrope";c.fillText("+",x,y+3.4);
      }
    }
    shells(z).forEach((count,k)=>{
      const R=67+k*29;
      c.strokeStyle="#b9bfd1";c.lineWidth=1.5;
      c.beginPath();c.arc(cx,cy,R,0,Math.PI*2);c.stroke();
      for(let j=0;j<count;j++){
        const a=t*(1.15-k*.25)+j/count*2*Math.PI+k;
        const x=cx+R*Math.cos(a),y=cy+R*Math.sin(a);
        c.fillStyle=colors[2];c.beginPath();c.arc(x,y,6,0,Math.PI*2);c.fill();
        c.fillStyle="#fff";c.font="800 10px Manrope";c.fillText("−",x,y+3.5);
      }
    });
    c.textAlign="left";c.fillStyle="#27344c";c.font="800 58px Lora";c.fillText(cur,390,90);
    c.font="700 18px Manrope";c.fillText(element()+"-"+mass,391,125);
    c.font="700 17px Manrope";c.fillText("Z = "+z+"    A = "+mass,391,157);
    [z,mass-z,z].forEach((n,j)=>{
      c.fillStyle=colors[j];c.fillText("●  "+names[j],391,208+32*j);
      c.fillText(String(n),570,208+32*j);
    });
  });
  const button = el("button",{type:"button",class:"wbtn"});
  function toggle(p){
    const paused = control.pause(p);
    button.textContent = paused ? (en?"Resume":"Продолжить") : (en?"Pause":"Пауза");
    for(const node of [cv,button])node.setAttribute("aria-pressed",String(paused));
  }
  cv.tabIndex=0;cv.setAttribute("role","button");
  cv.onclick=button.onclick=()=>toggle();
  cv.onkeydown=e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();toggle();}};
  const isotopes=el("div",{class:"wctrl atom-isotopes"});
  function render(){
    const z=SP.ELEM[cur][0];
    const label=element()+"-"+mass+" · "+cur+"-"+mass;
    const desc=(en?"Protons and electrons":"Протонов и электронов поровну")+" · Z = "+z+". "+
      (en?"Neutrons":"Нейтронов")+" · A − Z = "+mass+" − "+z+" = "+(mass-z)+". "+
      (en?"Electrons per shell":"Электроны по слоям")+" · "+shells(z).join(" + ")+".";
    info.replaceChildren(el("b",{text:label})," · "+desc);
    cv.setAttribute("aria-label",(en?"Pause or resume":"Запустить или остановить")+" · "+label+". "+desc);
    for(const b of isotopes.querySelectorAll("button")){
      const active=+b.value===mass;
      b.classList.toggle("on",active);b.setAttribute("aria-pressed",String(active));
    }
    control.redraw();
  }
  function select(k){
    cur=k;mass=examples[k][0];
    for(const b of elements.querySelectorAll("button")){
      const active=b.textContent===cur;
      b.classList.toggle("on",active);b.setAttribute("aria-pressed",String(active));
    }
    const a=examples[cur];
    isotopes.replaceChildren(el("span",{text:en?(a.length>1?"Compare isotopes":"Isotope shown"):(a.length>1?"Сравни изотопы":"Показан изотоп")}),
      ...a.map(n=>el("button",{class:"wbtn",type:"button",text:k+"-"+n,value:String(n),onclick:()=>{mass=n;render();}})));
    render();
  }
  const elements=el("div",{class:"wctrl atom-elements"},list.map(k=>el("button",{class:"wbtn",type:"button",text:k,onclick:()=>select(k)})));
  box.append(elements,cv,info,isotopes,el("div",{class:"whint center",text:en
    ?"Z is the number of protons. Isotopes of an element have the same Z but different mass numbers A. The rings show electron shells. Paths, speeds and sizes are schematic."
    :"Z — число протонов. У изотопов одного элемента Z одинаково, а массовые числа A различаются. Кольца обозначают электронные слои. Движение и размеры частиц показаны условно."}),
    el("div",{class:"wctrl"},button));
  select(cur);
  toggle(!!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches);
  return box;
};

/** Клетка: животная или растительная, органоиды живые; клик по органоиду — описание. */
SP.W.cell = function (o) {
  const plant = o.type === "plant", en = SP.courseText.english;
  const title = o.title || (plant ? (en ? "Plant cell" : "Растительная клетка") : (en ? "Animal cell" : "Животная клетка"));
  const hint = en ? "Select a structure in the diagram or its name below. Only some structures are shown, not to scale." :
    "Выбери часть клетки на рисунке или в списке. Показаны лишь некоторые структуры, их размеры условны.";
  const parts = en ? {
    membrane:["Cell membrane","controls how substances enter and leave the cell."],
    cyto:["Cytoplasm","includes fluid and structures outside the nucleus. Many chemical reactions take place here."],
    nucleus:["Nucleus","stores most of the cell’s DNA. This information helps direct the cell’s activities."],
    nucleolus:["Nucleolus","a region within the nucleus where the two parts of a ribosome begin to form."],
    mito:["Mitochondrion","produces most of the ATP in many cells during aerobic respiration. ATP supplies energy for cellular work."],
    ribo:["Ribosomes","join amino acids to make proteins."],
    er:["Endoplasmic reticulum","ribosomes on its rough part make proteins. Its smooth part makes lipids."],
    golgi:["Golgi apparatus","modifies and sorts proteins and lipids and packages them in small vesicles."],
    lyso:["Lysosome","contains enzymes that break down large molecules and worn-out cell parts."],
    vac:plant ? ["Central vacuole","holds cell sap. Water in it helps maintain pressure against the cell wall."] :
      ["Vesicle","a small compartment surrounded by a membrane that can carry substances within the cell."],
    wall:["Cell wall","a strong layer outside the membrane. Plant cell walls contain cellulose. Fungal walls contain chitin and most bacterial walls contain peptidoglycan."],
    chloro:["Chloroplast","captures light energy for photosynthesis. The cell uses this energy to make sugars from water and carbon dioxide."]
  } : {
    membrane:["Клеточная мембрана","регулирует поступление веществ в клетку и их выход из неё."],
    cyto:["Цитоплазма","включает жидкую среду и структуры клетки за пределами ядра. Здесь идут многие химические реакции."],
    nucleus:["Ядро","хранит бо́льшую часть ДНК клетки. Записанная в ней информация помогает управлять работой клетки."],
    nucleolus:["Ядрышко","участок внутри ядра, где начинается сборка двух частей рибосомы."],
    mito:["Митохондрия","при кислородном дыхании во многих клетках образует бо́льшую часть молекул АТФ. Они снабжают энергией процессы в клетке."],
    ribo:["Рибосомы","соединяют аминокислоты в цепочки, из которых образуются белки."],
    er:["Эндоплазматическая сеть","на рибосомах её шероховатой части образуются белки, а в гладкой части — липиды."],
    golgi:["Аппарат Гольджи","изменяет и сортирует белки и липиды, упаковывает их в пузырьки."],
    lyso:["Лизосома","содержит ферменты, которые расщепляют крупные молекулы и отслужившие части клетки."],
    vac:plant ? ["Центральная вакуоль","содержит клеточный сок. Вода в вакуоли помогает поддерживать давление содержимого клетки на стенку."] :
      ["Пузырёк","небольшая полость, окружённая мембраной. В таких пузырьках вещества могут перемещаться по клетке."],
    wall:["Клеточная стенка","прочный слой снаружи мембраны. У растений он содержит целлюлозу, у грибов — хитин, у большинства бактерий — муреин."],
    chloro:["Хлоропласт","улавливает энергию света для фотосинтеза. Благодаря этой энергии клетка образует сахара из углекислого газа и воды."]
  };
  const svg = plant ? `
  <svg class="fig" viewBox="0 0 640 360">
    <rect data-p="wall" x="40" y="20" width="560" height="320" rx="30" fill="#d3f9d8" stroke="#2b8a3e" stroke-width="10"/>
    <rect data-p="membrane" x="54" y="34" width="532" height="292" rx="22" fill="#f4fce3" stroke="#69db7c" stroke-width="3"/>
    <rect data-p="cyto" x="65" y="45" width="510" height="270" rx="14" fill="#ffffec"/>
    <rect data-p="vac" x="250" y="80" width="250" height="190" rx="70" fill="#d0ebff" stroke="#74c0fc" stroke-width="3"><animate attributeName="rx" values="70;80;70" dur="5s" repeatCount="indefinite"/></rect>
    <g data-p="nucleus"><circle cx="150" cy="120" r="48" fill="#e5dbff" stroke="#7048e8" stroke-width="3"/><circle data-p="nucleolus" cx="160" cy="112" r="14" fill="#9775fa"/></g>
    ${[[110, 250, 0], [200, 290, 30], [540, 120, -20], [540, 270, 15], [300, 300, 0]].map(([x, y, r], i) => `<g data-p="chloro" transform="translate(${x},${y}) rotate(${r})"><ellipse rx="30" ry="15" fill="#51cf66" stroke="#2b8a3e" stroke-width="2"/><path d="M-18 -4h36M-18 4h36" stroke="#2b8a3e" stroke-width="2"/><animateTransform attributeName="transform" type="translate" additive="sum" values="0 0;4 -3;0 0" dur="${3 + i}s" repeatCount="indefinite"/></g>`).join("")}
    <g data-p="mito" transform="translate(110,190)"><ellipse rx="26" ry="12" fill="#ffc9c9" stroke="#e03131" stroke-width="2"/><path d="M-18 0 q4 -8 8 0 t8 0 t8 0 t8 0" fill="none" stroke="#e03131" stroke-width="1.5"/><animateTransform attributeName="transform" type="rotate" additive="sum" values="0;8;0" dur="4s" repeatCount="indefinite"/></g>
    ${[[85,75],[90,105],[160,54],[174,59],[218,92],[225,115],[231,174],[180,192],[162,212],[185,230],[160,241],[89,280],[380,296],[475,295]].map(([x,y])=>`<circle data-p="ribo" cx="${x}" cy="${y}" r="3.5" fill="#495057"/>`).join("")}
  </svg>` : `
  <svg class="fig" viewBox="0 0 640 360">
    <ellipse data-p="membrane" cx="320" cy="180" rx="290" ry="160" fill="#fff4e6" stroke="#f08c00" stroke-width="5"><animate attributeName="ry" values="160;154;160" dur="4s" repeatCount="indefinite"/></ellipse>
    <ellipse data-p="cyto" cx="320" cy="180" rx="270" ry="140" fill="#fff9f0" stroke="none"/>
    <g data-p="er"><path d="M360 110 q30 -20 60 0 t60 0 M360 135 q30 -20 60 0 t60 0 M370 160 q30 -20 60 0 t50 0" fill="none" stroke="#1098ad" stroke-width="5" stroke-linecap="round"/></g>
    <g data-p="golgi" transform="translate(440,240)"><path d="M-40 -14 q40 -16 80 0 M-34 0 q34 -14 68 0 M-28 14 q28 -12 56 0" fill="none" stroke="#d6336c" stroke-width="6" stroke-linecap="round"/><circle cx="52" cy="-10" r="5" fill="#d6336c"><animate attributeName="cx" values="52;80;52" dur="3s" repeatCount="indefinite"/></circle></g>
    <g data-p="nucleus"><circle cx="270" cy="170" r="62" fill="#e5dbff" stroke="#7048e8" stroke-width="3"/><circle data-p="nucleolus" cx="282" cy="160" r="18" fill="#9775fa"/><path d="M230 170 q10 -12 20 0 t20 0 M245 195 q10 -12 20 0 t20 0" fill="none" stroke="#7048e8" stroke-width="1.5"/></g>
    ${[[130, 120, 20], [160, 260, -30], [520, 180, 80], [360, 280, 10]].map(([x, y, r], i) => `<g data-p="mito" transform="translate(${x},${y}) rotate(${r})"><ellipse rx="34" ry="15" fill="#ffc9c9" stroke="#e03131" stroke-width="2"/><path d="M-24 0 q4 -9 8 0 t8 0 t8 0 t8 0 t8 0 t8 0" fill="none" stroke="#e03131" stroke-width="1.5"/><animateTransform attributeName="transform" type="translate" additive="sum" values="0 0;6 4;0 0" dur="${3.5 + i}s" repeatCount="indefinite"/></g>`).join("")}
    ${[[220, 277], [463, 83], [110, 190]].map(([x, y], i) => `<circle data-p="lyso" cx="${x}" cy="${y}" r="13" fill="#ffe066" stroke="#f08c00" stroke-width="2"><animate attributeName="r" values="13;15;13" dur="${2 + i}s" repeatCount="indefinite"/></circle>`).join("")}
    <circle data-p="vac" cx="190" cy="80" r="16" fill="#d0ebff" stroke="#74c0fc" stroke-width="2"/>
    ${[[183,118],[194,140],[156,177],[120,150],[144,210],[191,200],[216,238],[263,265],[290,278],[320,254],[338,214],[372,198],[359,182],[294,73],[322,80],[350,75],[376,96],[392,92],[410,97],[420,103],[414,146],[482,183]].map(([x,y])=>`<circle data-p="ribo" cx="${x}" cy="${y}" r="3.5" fill="#495057"/>`).join("")}
  </svg>`;
  for (const k of Object.keys(parts)) if (!svg.includes('data-p="'+k+'"')) delete parts[k];
  const box = SP.W.diagram({title, svg, parts, hint});
  box.setAttribute("translate","no");
  return box;
};

/** ДНК: вращающаяся двойная спираль. */
// Switch between the nine ordered pairs of parental genotypes in this one-trait model.
SP.W.peaCross = function(o) {
  const en = SP.courseText.english;
  const box=SP.wbox(o.title ? SP.i18n.translate(o.title) : (en?"Pea flower colour":"Окраска цветков гороха"));
  box.setAttribute("translate","no");
  const controls=el("div",{class:"wctrl"}), values=["AA","Aa","aa"];
  const cross=el("div",{class:"pea-cross"});
  const info=el("div",{class:"winfo",role:"status"});
  const names=en?["Parent 1","Parent 2"]:["Растение 1","Растение 2"];
  const parents=names.map(name=>{
    const select=el("select",{"aria-label":name, class:"wbtn"},values.map(v=>el("option",{value:v,text:v})));
    select.value="Aa";
    controls.append(el("label",{class:"mono"},name+" ",select));
    select.onchange=()=>draw();
    return select;
  });
  const purple=en?"purple":"фиолетовые", white=en?"white":"белые";
  const draw=()=>{
    const [x,y]=parents.map(s=>s.value);
    const count={AA:0,Aa:0,aa:0};
    const grid=el("table",{"aria-label":(en?"Punnett square · ":"Решётка Пеннета · ")+x+" × "+y,style:{width:"100%",tableLayout:"fixed"}});
    const body=el("tbody");
    const header=(v,scope)=>el("th",{text:v,scope,style:{textAlign:"center"}});
    const th=header("×","col");
    th.style.width="17%";
    grid.append(el("thead",null,el("tr",null,th,...[...y].map(v=>header(v,"col")))),body);
    for(const a of x) {
      const row=el("tr",null,header(a,"row"));
      for(const b of y){
        const z=[a,b].sort().join("");
        count[z]++;
        const colour=z==="aa"?white:purple;
        const petal=z==="aa"?"#ffffff":"#9d54ca",edge=z==="aa"?"#99a5ba":"#5f3392";
        const icon=el("div",{"aria-hidden":"true", html:
          '<svg width="62" height="51" viewBox="0 0 62 51">'+
          '<path d="M31 48Q24 35 33 25 M30 44Q14 46 12 35Q24 32 30 44 M30 39Q42 29 55 31Q51 40 30 39" stroke="#358054" stroke-width="2" fill="#6aca82"/>'+
          '<g fill="'+petal+'" stroke="'+edge+'" stroke-width="1.5">'+
          '<path d="M31 30C2 17 20 -1 31 7C42 -1 60 17 31 30Z"/>'+
          '<path d="M31 29Q17 10 11 22Q13 34 31 29Q49 34 51 22Q45 10 31 29Z"/>'+
          '<path d="M22 27Q31 20 40 27Q31 39 22 27Z"/></g></svg>'});
        row.append(el("td",{"data-gene":z,style:{textAlign:"center",padding:"7px"}},
          icon,el("b",{class:"mono",text:z}),el("div",{text:colour})));
      }
      body.append(row);
    }
    cross.replaceChildren(grid);
    const pct=count.aa*25;
    info.textContent=x+" × "+y+" · "+values.map(v=>v+" — "+(count[v]*25)+"%").join(", ")+". "+
      (en?"Expected flower colours":"Ожидаемые доли окрасок")+" · "+purple+" "+(100-pct)+"%, "+white+" "+pct+"%.";
  };
  box.append(controls,cross,info,el("div",{class:"whint",text:en
    ?"Rows show the alleles of parent 1 and columns those of parent 2. Each square has probability ¼, even when the same result appears more than once. Compare Aa × Aa with AA × aa."
    :"По строкам — аллели первого растения, по столбцам — второго. Каждая клетка таблицы имеет вероятность ¼, даже когда результат повторяется. Сравни Aa × Aa и AA × aa."}));
  draw();
  return box;
};

/** A shared electron pair, an ion lattice and delocalised electrons. */
SP.W.bondModels = function () {
  const en = SP.courseText.english;
  const show = (ru,eng) => en ? eng : ru;
  const box = SP.wbox(show("Где находятся электроны связи?", "Where are the bonding electrons?"));
  box.setAttribute("translate","no");
  const controls = el("div",{class:"wctrl bond-keys"});
  const figure = el("div",{class:"bond-view"});
  const status = el("div",{class:"winfo",role:"status"});
  const atom = (x,y,label,color,r=33) => `<g><circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/><text x="${x}" y="${y+7}" font-size="21" fill="white" text-anchor="middle" font-weight="700">${label}</text></g>`;
  const dot = (x,y) => `<circle class="bond-electron" cx="${x}" cy="${y}" r="6.5" fill="#6136a5"/>`;
  function molecule(polar) {
    const x=polar?338:320;
    return `<ellipse cx="227" cy="94" rx="${polar?129:135}" ry="79" fill="${polar?'#cae6ff':'#a5dabb'}" fill-opacity="0.62"/><ellipse cx="413" cy="94" rx="135" ry="79" fill="#a5dabb" fill-opacity="0.62"/>` +
      atom(220,94,polar?"H":"Cl",polar?"#305995":"#1d774c",polar?31:43) + atom(420,94,"Cl","#1d774c",43) + dot(x,84) + dot(x,104) +
      (polar?'<g font-size="24" text-anchor="middle" fill="#28324f"><text x="220" y="52">δ+</text><text x="420" y="43">δ−</text></g>':"");
  }
  function lattice(metal) {
    let s="";
    if(metal)s='<rect x="95" y="5" width="450" height="178" rx="45" fill="#e1dcf0"/>';
    for(let i=0;i<2;i++) for(let j=0;j<6;j++){
      const x=140+72*j, y=54+80*i, na=metal||(i+j)%2===0;
      s+=atom(x,y,na?"Na⁺":"Cl⁻",na?"#315a99":"#1d774c",na?24:32);
    }
    if(metal)for(const [x,y] of [[109,67],[179,31],[261,82],[317,36],[459,90],[524,22],[160,99],[179,149],[316,114],[363,91],[461,158],[529,111]])s+=dot(x,y);
    return s;
  }
  const rows=[
    ["Cl₂",()=>molecule(false),show("В молекуле Cl₂ оба атома одинаково притягивают общую пару электронов. Связь ковалентная неполярная. Две фиолетовые точки обозначают электронную пару. Остальные электроны не показаны.","In Cl₂ the two chlorine atoms attract the shared pair equally. This is a non-polar covalent bond. The two purple dots represent the shared pair. Other electrons are omitted.")],
    ["HCl",()=>molecule(true),show("В молекуле HCl общая пара смещена к хлору. На схеме δ− и δ+ означают частичные заряды. Это полярная ковалентная связь. Сравни положение двух точек с Cl₂.","In an HCl molecule the shared pair is drawn towards chlorine. The symbols δ− and δ+ indicate partial charges. This is a polar covalent bond. Compare the two dots with their position in Cl₂.")],
    ["NaCl",()=>lattice(false),show("В кристалле соли положительные и отрицательные ионы чередуются. Их удерживает электростатическое притяжение. Отдельных молекул NaCl в решётке нет. Здесь видна часть одного слоя.","Positive and negative ions alternate in a salt crystal. Electrostatic attraction holds them together. There are no separate NaCl molecules in the lattice. This is part of one layer.")],
    ["Na",()=>lattice(true),show("В металлическом натрии внешние электроны общие для всего кристалла. Фиолетовые точки условно показывают эти подвижные электроны. Благодаря им металл проводит ток.","In sodium metal the outer electrons are shared across the crystal. Purple dots represent these mobile electrons. Their mobility allows the metal to conduct electricity.")]
  ];
  const render = i => {
    const [,draw,body]=rows[i];
    for(const [j,b] of [...controls.children].entries())b.setAttribute("aria-pressed",String(j===i));
    figure.innerHTML=`<svg viewBox="0 0 640 188" width="100%" aria-hidden="true">${draw()}</svg>`;
    status.textContent=body;
  };
  for (const [i,[symbol]] of rows.entries()) controls.append(el("button",{type:"button",class:"wbtn",text:symbol,onclick:()=>render(i)}));
  box.append(controls,figure,status,el("div",{class:"whint",text:show("Схемы условны. Размеры, расстояния и положения электронов не показаны в масштабе.","These diagrams are schematic. Sizes, distances and electron positions are illustrative.")}));
  render(0);
  return box;
};

SP.W.dna = function (o) {
  const en = SP.courseText.english;
  const box = SP.wbox(o.title || (en ? "DNA · complementary bases in a double helix" : "ДНК · комплементарные основания в двойной спирали"));
  box.setAttribute("translate","no");
  const [cv, c] = SP.canvas(640, 260);
  const pairs = ["A-T", "G-C", "T-A", "C-G"]; const col = { A: "#e03131", T: "#f08c00", G: "#2f9e44", C: "#1c7ed6" };
  const ctl = SP.loop(box, (t) => {
    c.clearRect(0, 0, c.W, c.H);
    const N = 26;
    c.lineCap = "round";
    for (const sign of [-1,1]) {
      c.beginPath();
      for (let k=0;k<=(N-1)*6;k++) {
        const i=k/6, a=t*1.5+i*2*Math.PI/10.5;
        c.lineTo(30+i*22.5,130+sign*80*Math.sin(a));
      }
      c.lineWidth=4;
      c.strokeStyle=sign===1?"#495057":"#8996ab";
      c.stroke();
    }
    for (let i = 0; i < N; i++) {
      const x = 30 + i * 22.5, a = t * 1.5 + i * 2 * Math.PI / 10.5, y1 = 130 + 80 * Math.sin(a), y2 = 130 - 80 * Math.sin(a), z = Math.cos(a);
      const [b1, b2] = pairs[i % 4].split("-");
      const ym = (y1 + y2) / 2;
      c.lineWidth = 5; c.strokeStyle = col[b1]; c.beginPath(); c.moveTo(x, y1); c.lineTo(x, ym); c.stroke();
      c.strokeStyle = col[b2]; c.beginPath(); c.moveTo(x, ym); c.lineTo(x, y2); c.stroke();
      c.fillStyle = z > 0 ? "#495057" : "#adb5bd"; c.beginPath(); c.arc(x, y1, 6, 0, 7); c.fill();
      c.fillStyle = z > 0 ? "#adb5bd" : "#495057"; c.beginPath(); c.arc(x, y2, 6, 0, 7); c.fill();
    }
    c.font = "700 15px Manrope";
    const names = en ? ["adenine","thymine","guanine","cytosine"] : ["аденин","тимин","гуанин","цитозин"];
    Object.entries(col).forEach(([base,cc],i)=>{
      c.fillStyle=cc;
      c.fillRect(22+i*153,239,11,11);
      c.fillStyle="#233753";
      c.fillText(base+" · "+names[i],39+i*153,251);
    });
  });
  const button=el("button",{type:"button",class:"wbtn"});
  const label=()=>{
    const action=en ? (ctl.paused?"Resume":"Pause") : (ctl.paused?"Продолжить":"Пауза");
    button.textContent=action;
    cv.setAttribute("aria-label",action+(en?" · DNA model":" · модель ДНК"));
  };
  button.onclick=()=>{ctl.pause();label();};
  cv.setAttribute("role","button");
  cv.tabIndex=0;
  cv.style.background="#f7fafc";
  cv.style.cursor="pointer";
  cv.onclick=()=>button.click();
  cv.onkeydown=e=>{
    if((e.key==="Enter"||e.key===" ")&&!e.repeat){e.preventDefault();button.click();}
  };
  if(matchMedia("(prefers-reduced-motion: reduce)").matches) ctl.pause(true);
  label();
  box.append(cv,el("div",{class:"wctrl"},button),
    el("div", { class:"whint", text:en
      ? "In this model of double-stranded DNA, A pairs with T and G with C. The grey lines represent the two sugar–phosphate backbones. The model rotates so you can see both strands."
      : "В этой модели двухцепочечной ДНК A образует пару с T, а G — с C. Серые линии изображают две сахарофосфатные цепи. При вращении модели можно проследить каждую из них." }));
  return box;
};

/** Фотосинтез: свет + вода + CO₂ → глюкоза + кислород. */
SP.W.photosynthesis = function (o) {
  const en=SP.courseText.english;
  const box = SP.wbox(o.title || (en ? "Photosynthesis" : "Фотосинтез"));
  box.setAttribute("translate","no");
  const stage = el("div", { html: `
  <svg class="fig" aria-hidden="true" viewBox="0 0 640 300">
    <circle cx="70" cy="60" r="34" fill="#ffd43b"><animate attributeName="r" values="34;38;34" dur="3s" repeatCount="indefinite"/></circle>
    ${[0, 1, 2, 3, 4].map(i => `<line x1="110" y1="${60 + i * 12}" x2="250" y2="${110 + i * 14}" stroke="#fab005" stroke-width="3" class="flowline"/>`).join("")}
    <path d="M250 150 C300 60 460 60 520 150 C460 240 300 240 250 150 Z" fill="#69db7c" stroke="#2b8a3e" stroke-width="3"/>
    <path d="M250 150 H520 M320 150 l30 -35 M380 150 l30 -35 M320 150 l30 35 M380 150 l30 35" stroke="#2b8a3e" stroke-width="2" fill="none"/>
    <path d="M385 300 V200" stroke="#2b8a3e" stroke-width="6"/>
    ${[0, 1, 2].map(i => `<text x="0" y="0" font-family="Manrope" font-weight="800" font-size="16" fill="#495057"><animateMotion dur="3s" begin="-${i}s" repeatCount="indefinite" path="M140 250 L280 170"/>CO₂</text>`).join("")}
    ${[0, 1, 2].map(i => `<text x="0" y="0" font-family="Manrope" font-weight="800" font-size="16" fill="#1c7ed6"><animateMotion dur="3s" begin="-${i}s" repeatCount="indefinite" path="M408 279 L408 190"/>H₂O</text>`).join("")}
    ${[0, 1, 2].map(i => `<text x="0" y="0" font-family="Manrope" font-weight="800" font-size="16" fill="#e03131"><animateMotion dur="3s" begin="-${i}s" repeatCount="indefinite" path="M480 120 L610 40"/>O₂</text>`).join("")}
    ${[0, 1].map(i => `<text x="0" y="0" font-family="Manrope" font-weight="800" font-size="14" fill="#915600"><animateMotion dur="4s" begin="-${i * 2}s" repeatCount="indefinite" path="M342 170 L342 282"/>${en ? "sugar" : "сахар"}</text>`).join("")}
    <text x="13" y="280" font-family="Manrope" font-size="13" fill="#526278">${en ? "Carbon dioxide from the air" : "Углекислый газ из воздуха"}</text>
    <text x="482" y="206" font-family="Manrope" font-size="13" fill="#526278">${en ? "Oxygen into the air" : "Кислород в воздух"}</text>
    <text x="400" y="296" fill="#1c7ed6" font-size="14">${en ? "Water from the roots" : "Вода от корней"}</text>
    <text x="373" y="296" text-anchor="end" fill="#915600" font-size="13">${en ? "Sugars to other organs" : "Сахара к другим органам"}</text>
  </svg>` });
  const svg=stage.querySelector("svg");
  const button=el("button",{type:"button",class:"wbtn"});
  const refresh=()=>{
    const paused=svg.animationsPaused();
    stage.classList.toggle("anim-paused",paused);
    button.textContent=paused ? (en ? "Play animation" : "Запустить анимацию") : (en ? "Pause animation" : "Остановить анимацию");
  };
  const toggle=()=>{
    if (svg.animationsPaused()) svg.unpauseAnimations(); else svg.pauseAnimations();
    refresh();
  };
  stage.addEventListener("click",toggle);
  button.addEventListener("click",toggle);
  const formula=el("div",{class:"bigtext",style:{fontSize:"20px"}});
  formula.append("6CO₂ + 6H₂O ",el("span",{style:{color:"#996100"},text:en ? "— light →" : "— свет →"})," C₆H₁₂O₆ + 6O₂");
  box.append(stage, formula, el("div",{class:"dchips"},button));
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) svg.pauseAnimations();
  refresh();
  return box;
};

/** Круговорот воды. */
SP.W.watercycle = function (o) {
  const en = SP.courseText.english;
  const box = SP.wbox(o.title || (en ? "The water cycle · Select the diagram to pause" : "Круговорот воды в природе · нажми для паузы"));
  const stage = el("div", { html: `
  <svg class="fig" translate="no" role="button" tabindex="0" aria-label="${en ? 'Pause or resume the water cycle' : 'Пауза или продолжение показа круговорота воды'}" viewBox="0 0 640 320">
    <rect width="640" height="320" fill="#e7f5ff" rx="10"/>
    <circle cx="560" cy="60" r="32" fill="#ffd43b"/>
    <path d="M0 230 L120 120 L200 190 L260 140 L340 230 Z" fill="#adb5bd"/><path d="M110 130 l10 -10 l12 12 l-8 4z" fill="#fff"/>
    <path d="M0 230 H340 L360 250 H640 V320 H0 Z" fill="#8ce99a"/>
    <path d="M340 250 Q480 240 640 250 V320 H340 Z" fill="#4dabf7"/>
    <path d="M200 230 q30 20 60 10 t80 10" fill="none" stroke="#4dabf7" stroke-width="5"/>
    <g><ellipse cx="200" cy="70" rx="60" ry="24" fill="#fff"/><ellipse cx="240" cy="60" rx="40" ry="22" fill="#fff"/><ellipse cx="170" cy="60" rx="30" ry="18" fill="#fff"/>
      <animateTransform attributeName="transform" type="translate" values="0 0;20 0;0 0" dur="8s" repeatCount="indefinite"/></g>
    ${Array.from({ length: 8 }, (_, i) => `<line x1="${160 + i * 12}" y1="95" x2="${156 + i * 12}" y2="107" stroke="#1c7ed6" stroke-width="2.5" stroke-linecap="round"><animateTransform attributeName="transform" type="translate" values="0 0;0 110" dur="1.2s" begin="${i * 0.15}s" repeatCount="indefinite"/><animate attributeName="opacity" values="1;1;0" dur="1.2s" begin="${i * 0.15}s" repeatCount="indefinite"/></line>`).join("")}
    ${Array.from({ length: 6 }, (_, i) => `<path d="M${420 + i * 30} 245 q-6 -10 0 -20 q6 -10 0 -20" fill="none" stroke="#74c0fc" stroke-width="2.5"><animateTransform attributeName="transform" type="translate" values="0 0;0 -120" dur="3s" begin="${i * 0.5}s" repeatCount="indefinite"/><animate attributeName="opacity" values="0;1;0" dur="3s" begin="${i * 0.5}s" repeatCount="indefinite"/></path>`).join("")}
    <path d="M470 110 Q360 40 270 60" fill="none" stroke="#495057" stroke-width="2" stroke-dasharray="6 6" marker-end="url(#ar)"/>
    <defs><marker id="ar" markerWidth="10" markerHeight="10" refX="6" refY="3" orient="auto"><path d="M0 0 L6 3 L0 6" fill="none" stroke="#495057" stroke-width="1.5"/></marker></defs>
    <text x="450" y="160" font-family="Manrope" font-weight="800" font-size="14" fill="#1c7ed6">1. ${en ? "Evaporation" : "Испарение"}</text>
    <text x="300" y="30" font-family="Manrope" font-weight="800" font-size="14" fill="#495057">2. ${en ? "Condensation in clouds" : "Конденсация (облака)"}</text>
    <text x="28" y="160" font-family="Manrope" font-weight="800" font-size="14" fill="#1c7ed6">3. ${en ? "Precipitation" : "Осадки"}</text>
    <text x="232" y="282" text-anchor="middle" font-family="Manrope" font-weight="800" font-size="14" fill="#2b8a3e">4. ${en ? "Runoff into rivers and seas" : "Сток в реки и моря"}</text>
  </svg>` });
  stage.addEventListener("click", () => { const s = stage.querySelector("svg"); s.animationsPaused() ? s.unpauseAnimations() : s.pauseAnimations(); });
  stage.addEventListener("keydown", e => {
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); stage.click(); }
  });
  box.append(stage);
  return box;
};

/** Электрическая цепь: закон Ома. */
SP.W.circuit = function (o) {
  const en = SP.courseText.english, volt = en ? " V" : " В", amp = en ? " A" : " А", ohm = en ? " Ω" : " Ом";
  const box = SP.wbox(o.title ? SP.i18n.translate(o.title) : en ? "A simple circuit · Ohm’s law" : "Простая цепь · закон Ома");
  box.setAttribute("translate","no");
  let U=6, R=3, closed=true, paused=!!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  const view=el("div",{class:"circuit-view"}), info=el("div",{class:"bigtext",role:"status"});
  const guide=el("div",{class:"whint",text:en?
    "An ideal source, switch and one resistor. Green arrows show conventional current. Blue dots indicate electron drift in the wires, in the opposite direction. The speed is illustrative.":
    "В модели идеальный источник, ключ и один резистор. Зелёные стрелки показывают направление тока, синие точки — встречный дрейф электронов в проводах. Скорость условная."});
  const toggle=el("button",{class:"wbtn",onclick:()=>{closed=!closed;draw();}});
  const stop=el("button",{class:"wbtn",onclick:()=>{paused=!paused;draw();}});
  const label=(x,y,text,fill="#283b59")=>'<text x="'+x+'" y="'+y+'" font-size="17" font-weight="650" fill="'+fill+'" text-anchor="middle">'+text+'</text>';
  const draw=()=>{
    const I=closed ? U/R : 0, flow=I>0, ink=closed?"#107151":"#b44328";
    const rate=(1.15/Math.sqrt(Math.max(I,0.01))).toFixed(3);
    const wire="M106 149V215H540V61H106V126";
    let svg='<svg class="fig" viewBox="0 0 640 264" aria-hidden="true"><path d="M106 149V215H540V61H362M272 61H106V126" fill="none" stroke="#283b59" stroke-width="4"/>';
    if(flow){
      svg+='<path class="electron-drift" d="'+wire+'" fill="none" stroke="#349bdd" stroke-width="7" stroke-linecap="round" stroke-dasharray="1 31">'+
        (paused?"":'<animate attributeName="stroke-dashoffset" from="0" to="-32" dur="'+rate+'s" repeatCount="indefinite"/>')+'</path>'+
        '<path class="current-arrows" d="M153 34H223m-13 -10l13 10l-13 10 M571 101V171m-10 -13l10 13l10 -13 M229 241H159m13 -10l-13 10l13 10" fill="none" stroke="#107151" stroke-width="4"/>'+
        label(134,40,"I","#107151")+label(596,141,"I","#107151");
    }
    svg+='<path d="M80 126H132" stroke="#283b59" stroke-width="4"/><path d="M93 149H119" stroke="#283b59" stroke-width="9"/>'+
      label(151,128,"+","#ad382b")+label(151,162,"−","#345cc2")+label(43,144,U+volt)+
      '<rect x="260" y="195" width="120" height="40" rx="3" fill="#e1edfd" stroke="#27334f" stroke-width="3"/>'+label(320,221,R+ohm)+
      '<path class="contact" d="M272 61L362 '+(closed?61:20)+'" stroke="'+ink+'" stroke-width="5"/><circle cx="272" cy="61" r="6" fill="#283b59"/><circle cx="362" cy="61" r="6" fill="#283b59"/>'+
      label(317,96,closed?(en?"Switch closed":"Ключ замкнут"):(en?"Switch open":"Ключ разомкнут"),ink)+
      label(317,148,closed?"U = "+U+volt:(en?"Open circuit":"Разрыв цепи"))+'</svg>';
    view.innerHTML=svg;
    const value=Number(I.toFixed(3)),sign=U*1000%R?" ≈ ":" = ";
    info.textContent=closed ? "I = U / R = "+U+volt+" / "+R+ohm+sign+String(value).replace(".",en?".":",")+amp :
      (en?"The circuit is open. I = 0 A":"Цепь разомкнута. I = 0 А");
    toggle.classList.toggle("on",closed);
    toggle.textContent=closed?(en?"Open switch":"Разомкнуть ключ"):(en?"Close switch":"Замкнуть ключ");
    stop.textContent=paused?(en?"Show motion":"Показать движение"):(en?"Pause motion":"Пауза");
    stop.disabled=!flow;
  };
  box.append(guide,view,info,el("div",{class:"wctrl"},
    SP.slider(en?"Voltage U":"Напряжение U",0,12,1,U,v=>{U=v;draw();},v=>v+volt),
    SP.slider(en?"Resistance R":"Сопротивление R",1,10,1,R,v=>{R=v;draw();},v=>v+ohm)),
    el("div",{class:"wctrl"},toggle,stop));
  draw();
  return box;
};

/** Равномерное движение: машинка и график s(t). */
SP.W.motion = function (o) {
  const en=SP.courseText.english, metre=en?"m":"м", second=en?"s":"с";
  const box=SP.wbox(o.title||(en?"Uniform motion · select the graph to pause":"Равномерное движение · нажми на график для паузы"));
  const [cv,c]=SP.canvas(640,334);
  const fmt=n=>String(+n.toFixed(1)).replace(".",en?".":",");
  let v=20,offset=0,clock=0;
  const info=el("div",{class:"bigtext",translate:"no"});
  const guide=el("div",{class:"whint",translate:"no",text:en?
    "The car starts at zero. The dot shows distance against time. Pause and change the speed to compare two trips of the same duration.":
    "Машина стартует с нулевой отметки. Точка на графике показывает путь в выбранный момент. Поставь показ на паузу и измени скорость, чтобы сравнить две поездки за одно время."});
  const time=el("input",{type:"range",min:0,max:8,value:0,step:o.primary?1:0.1});
  const label=el("span",{class:"val"});
  const line=(x1,y1,x2,y2,col,w=1)=>{
    c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.stroke();
  };
  const dot=(x,y,r)=>{
    c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fillStyle="#cd4b27";c.fill();
  };
  const ctl=SP.loop(box,t=>{
    clock=t;
    const raw=Math.min(8,(clock+offset+9)%9);
    const T=o.primary?Math.floor(raw+1e-8):Math.round(raw*10)/10;
    const s=v*T, gx=62,gy=298, unitX=66,unitY=.65;
    const road=32+2.4*s, xx=gx+T*unitX, yy=gy-s*unitY;
    c.clearRect(0,0,c.W,c.H);
    c.textAlign="center";c.fillStyle="#424965";c.font="600 12px Manrope";
    line(32,64,608,64,"#8793ae",2);
    for(let i=0;i<=12;i++){
      const x=32+i*48;
      line(x,61,x,70,"#657289",1.5);
      c.fillText(i*20+" "+metre,x,86);
    }
    c.save();c.translate(road,50);c.scale(-1,1);c.font="34px serif";c.fillText("🚗",0,0);c.restore();
    dot(road,64,4.5);
    c.font="600 12px Manrope";
    for(let i=0;i<=8;i++){
      const x=gx+unitX*i;
      line(x,gy-240*unitY,x,gy+4,"#d4dbe9");
      c.fillStyle="#424965";c.fillText(String(i),x,gy+20);
    }
    c.textAlign="right";
    for(let i=0;i<=240;i+=60){
      const y=gy-i*unitY;
      line(gx-4,y,gx+8*unitX,y,"#d4dbe9");
      c.fillStyle="#424965";c.fillText(String(i),gx-9,y+4);
    }
    line(gx,gy,gx,gy-240*unitY-12,"#1e2230",1.6);
    line(gx,gy,gx+8*unitX+9,gy,"#1e2230",1.6);
    c.fillStyle="#1e2230";c.font="700 14px Manrope";c.textAlign="center";
    c.fillText("s, "+metre,gx,118);c.fillText("t, "+second,620,gy+5);
    c.setLineDash([5,4]);
    line(gx,yy,xx,yy,"#cd4b27",1.5);line(xx,yy,xx,gy,"#cd4b27",1.5);
    c.setLineDash([]);
    line(gx,gy,xx,yy,"#4c5fd5",3);
    dot(xx,yy,5);
    const display="t = "+fmt(T)+" "+second+" · s = "+v+" × "+fmt(T)+" = "+fmt(s)+" "+metre;
    if(info.textContent!==display){
      info.textContent=display;time.value=T;label.textContent=fmt(T)+" "+second;
    }
  },{clickPause:true});
  cv.tabIndex=0;
  cv.setAttribute("aria-label",en?"Distance against time. Press Space to pause or resume.":"График пути по времени. Пробел останавливает и возобновляет показ.");
  cv.onkeydown=e=>{if(e.key===" "){e.preventDefault();if(!e.repeat)ctl.pause();}};
  time.oninput=()=>{ctl.pause(true);offset=+time.value-clock;ctl.redraw();};
  box.append(cv,info,el("div",{class:"wctrl",translate:"no"},
    SP.slider(en?"Speed v":"Скорость v",5,30,5,v,x=>{v=x;ctl.redraw();},x=>x+" "+metre+"/"+second),
    el("label",null,en?"Time t":"Время t",time,label)),guide);
  return box;
};

/** Куда добежит спортсмен за заданное число секунд при постоянной скорости? */
SP.W.runner = function (o) {
  const box = SP.wbox(o.title), en = SP.courseText.english;
  const m = en ? "m" : "м", s = en ? "s" : "с";
  const stage = el("div"), info = el("div", { class: "bigtext" });
  info.setAttribute("aria-live", "polite");
  let v = 3, t = 4;
  const draw = () => {
    const d = v * t, x = 44 + 14 * d;
    const marks = Array.from({ length: 9 }, (_, i) =>
      `<path d="M${44 + 84 * i} 97v10" stroke="currentColor"/><text x="${44 + 84 * i}" y="128">${6 * i} ${m}</text>`).join("");
    const steps = Array.from({ length: t }, (_, i) =>
      `<path d="M${44 + 14 * v * i} 95h${14 * v}" stroke="${i % 2 ? "#11846b" : "#5969d6"}" stroke-width="8"/><circle cx="${44 + 14 * v * i}" cy="95" r="3" fill="white"/>`).join("");
    stage.innerHTML = `<svg class="fig" viewBox="0 0 760 145" aria-hidden="true">
      <path d="M44 95h672" stroke="currentColor" opacity=".23" stroke-width="5"/>
      <g text-anchor="middle" fill="currentColor" font-size="16" font-family="Manrope">${marks}</g>
      ${steps}<circle cx="${x}" cy="95" r="6" fill="#ca5634"/>
      <g transform="translate(${x - 42} 6) scale(.42)">${SP.W.figure.at("run", t % 2 ? .78 : .28)}</g>
    </svg>`;
    info.textContent = v + " " + m + "/" + s + " × " + t + " " + s + " = " + d + " " + m;
  };
  box.append(stage, info, el("div", { class: "wctrl" },
    SP.slider(en ? "Speed" : "Скорость", 2, 6, 1, v, n => { v = n; draw(); }, n => n + " " + m + "/" + s),
    SP.slider(en ? "Time" : "Время", 0, 8, 1, t, n => { t = n; draw(); }, n => n + " " + s)
  ), el("div", { class: "winfo", text: en ? "Each coloured segment shows the distance covered in one second." : "Каждый цветной отрезок показывает путь за одну секунду." }));
  draw();
  return box;
};

/** Звуковая волна: частота и громкость, можно послушать. */
SP.W.wave = function (o) {
  const en = SP.courseText.english, hz = en ? " Hz" : " Гц";
  const box = SP.wbox(o.title || (en ? "A sound wave" : "Звуковая волна"));
  const [cv, c] = SP.canvas(640, 236);
  let f = 220, A = 60, ctx = null, osc = null, gain = null, phase = 0;
  let rate = 2000;
  const hint = el("div", { class: "whint", translate: "no" });
  const plot = SP.loop(box, (_, dt) => {
    phase = (phase + dt * f / 440) % 1;
    c.clearRect(0, 0, c.W, c.H);
    c.lineWidth = 1; c.strokeStyle = "#d6d3ca"; c.fillStyle = "#625e55";
    c.font = "14px Manrope"; c.textAlign = "center";
    for (let k = 0; k <= 4; k++) {
      const x = 20 + 150 * k;
      c.beginPath(); c.moveTo(x, 8); c.lineTo(x, 205); c.stroke();
      c.fillText(k * 5 + (en ? " ms" : " мс"), x, 226);
    }
    c.strokeStyle = "#9a9586"; c.beginPath(); c.moveTo(20, 106); c.lineTo(620, 106); c.stroke();
    c.strokeStyle = "#4c5fd5"; c.lineWidth = 3; c.beginPath();
    for (let x = 0; x <= 600; x++) {
      const y = 106 - A * Math.sin(2 * Math.PI * (x / 600 * 0.02 * f + phase));
      if (x) c.lineTo(x + 20, y); else c.moveTo(20, y);
    }
    c.stroke();
    if (o.samples) {
      // The window includes t=0 and excludes its right endpoint.
      c.fillStyle = "#b83625";
      for (let n=0; n<rate/50; ++n) {
        const y = 106 - A * Math.sin(2 * Math.PI * (n * f / rate + phase));
        c.beginPath(); c.arc(20 + 30000 * n / rate, y, 3.3, 0, Math.PI*2); c.fill();
      }
    }
  });
  const update = () => {
    const cycles = (f / 50).toFixed(1).replace(".", en ? "." : ",");
    hint.textContent = en ? "Cycles in 20 ms • " + cycles + ". Motion slowed down 440 times. Amplitude is in relative units."
      : "Число колебаний за 20 мс — " + cycles + ". Движение замедлено в 440 раз. Амплитуда в условных единицах.";
    if (o.samples) hint.textContent += en ?
      " Red dots show the sampled values before rounding. At "+rate+" Hz there are "+rate/50+" samples from 0 ms up to but excluding 20 ms. The sampling control only affects the graph." :
      " Красные точки — значения до округления. При частоте дискретизации "+rate+" Гц от 0 до 20 мс без правой границы получаем "+rate/50+" отсчётов. Этот регулятор меняет только график.";
    cv.setAttribute("aria-label", f + hz + " · " + (en ? "amplitude " : "амплитуда ") + A + ". " + hint.textContent);
    plot.redraw();
  };
  const start = en ? "▶ Play tone" : "▶ Послушать", stopText = en ? "■ Stop" : "■ Стоп";
  const btn = el("button", { class: "wbtn", translate: "no", text: start, "aria-pressed": "false" });
  const stop = () => {
    if (osc) { osc.stop(); SP.audio.foreground(osc, false); osc = gain = null; }
    btn.textContent = start; btn.setAttribute("aria-pressed", "false");
  };
  btn.onclick = () => {
    if (osc) return stop();
    ctx = ctx || new AudioContext();
    if (ctx.state === "suspended") ctx.resume();
    osc = ctx.createOscillator(); gain = ctx.createGain();
    osc.frequency.value = f; gain.gain.value = A / 400;
    osc.connect(gain).connect(ctx.destination);
    SP.audio.foreground(osc, true);
    osc.start();
    btn.textContent = stopText; btn.setAttribute("aria-pressed", "true");
  };
  const freeze = el("button", { class: "wbtn", translate: "no", "aria-pressed": "false", text: en ? "Freeze graph" : "Остановить график" });
  freeze.onclick = () => {
    const paused = plot.pause();
    freeze.setAttribute("aria-pressed", String(paused));
    freeze.textContent = paused ? (en ? "Resume graph" : "Запустить график") : (en ? "Freeze graph" : "Остановить график");
  };
  SP.onLeave(() => { stop(); ctx?.close(); });
  box.append(cv, hint, el("div", { class: "wctrl", translate: "no" },
    SP.slider(o.samples ? (en ? "Tone frequency" : "Частота тона") : (en ? "Frequency" : "Частота"), 110, 880, 110, f, v => { f = v; if (osc) osc.frequency.value = f; update(); }, v => v + hz),
    SP.slider(en ? "Amplitude" : "Амплитуда", 10, 90, 10, A, v => { A = v; if (gain) gain.gain.value = A / 400; update(); }),
    o.samples ? SP.slider(en ? "Sampling rate" : "Частота дискретизации",2000,4000,1000,rate,v=>{ rate=v; update(); },v=>v+hz) : null,
    btn, freeze));
  update();
  return box;
};

/** Агрегатные состояния: частицы при разной температуре. */
SP.W.states = function (o) {
  const en = SP.courseText.english;
  const box = SP.wbox(o.title || (en ? "States of water" : "Состояния воды"));
  const [cv, c] = SP.canvas(640, 260);
  let T = 10;
  const info = el("div", { class: "winfo", role:"status", translate:"no" });
  const hint = el("div", { class:"whint", text:en
    ? "Pure water at normal atmospheric pressure. Dots represent molecules. Distances and speeds are schematic. At a transition the two views show possible phases, not the proportions present."
    : "Чистая вода при нормальном атмосферном давлении. Точки обозначают молекулы. Расстояния и скорости условны. При переходе между состояниями показаны две возможные фазы без указания их количества." });
  const names = en ? ["Ice", "Liquid water", "Water vapour"] : ["Лёд", "Жидкая вода", "Водяной пар"];
  const descriptions = en ? [
    "In ice, molecules vibrate around fixed positions. Ice keeps its shape and volume.",
    "At 0 °C ice and liquid water can coexist. During melting or freezing, the temperature can stay the same as heat is transferred.",
    "Molecules stay close but move past one another. Water takes the shape of the container while its volume stays nearly constant. Evaporation can occur below boiling point.",
    "At 100 °C liquid water and vapour can coexist. During boiling, bubbles of vapour form throughout the water. Boiling does not turn all the liquid into gas at once.",
    "Vapour molecules are much further apart. They move freely through the available space. Pure water vapour is invisible."
  ] : [
    "Во льду молекулы колеблются около постоянных положений. Лёд сохраняет форму и объём.",
    "При 0 °C лёд и жидкая вода могут существовать вместе. Пока лёд тает или вода замерзает, тепло передаётся, а температура может не меняться.",
    "Молекулы держатся близко и перемещаются друг относительно друга. Вода принимает форму сосуда и почти сохраняет объём. С поверхности вода испаряется и до кипения.",
    "При 100 °C жидкая вода и пар могут существовать вместе. При кипении пузырьки пара образуются во всём объёме воды. Вся жидкость сразу в газ не превращается.",
    "Молекулы пара находятся далеко друг от друга и свободно движутся во всём доступном объёме. Сам водяной пар невидим."
  ];
  const phases = [[0], [0,1], [1], [1,2], [2]];
  const phase = () => T < 0 ? 0 : T === 0 ? 1 : T < 100 ? 2 : T === 100 ? 3 : 4;
  let previous = -1;
  // A pair of panels at a phase boundary illustrates coexistence.
  // Within a panel, moving dots rebound from the walls and exchange normal
  // velocity components on contact. The lattice has no translational drift.
  const dots = Array.from({length:48}, (_,i) => ({
    x:0, y:0, a:i*2.4, vx:Math.cos(i*2.4), vy:Math.sin(i*2.4)
  }));
  function move(start, n, w, gas, reset, dt) {
    const top = gas ? 51 : 222, bottom = 241, columns = gas ? n/4 : n/2;
    const dist = dt*(gas ? 125+.45*T : 41+.22*T);
    const keep = p => {
      if (p.x < 9 || p.x > w-9) { p.x = clamp(p.x,9,w-9); p.vx = p.x === 9 ? Math.abs(p.vx) : -Math.abs(p.vx); }
      if (p.y < top || p.y > bottom) { p.y = clamp(p.y,top,bottom); p.vy = p.y === top ? Math.abs(p.vy) : -Math.abs(p.vy); }
    };
    for (let i=0; i<n; i++) {
      const p = dots[start+i];
      if (reset) {
        p.x = (i%columns+.5)*w/columns;
        p.y = gas ? 74+47*Math.floor(i/columns) : 223+17*Math.floor(i/columns);
      }
      p.x += dist*p.vx; p.y += dist*p.vy; keep(p);
    }
    for (let round=0; round<3; round++) {
      let clear=true;
      for (let i=start; i<start+n; i++) for (let j=i+1; j<start+n; j++) {
        const p = dots[i], q = dots[j], dx = p.x-q.x, dy = p.y-q.y;
        const sq = dx*dx+dy*dy;
        if (sq >= 196) continue;
        clear=false;
        const d = Math.sqrt(sq), nx = d ? dx/d : 1, ny = d ? dy/d : 0;
        const shift = (14-d)/2;
        p.x += shift*nx; p.y += shift*ny; q.x -= shift*nx; q.y -= shift*ny;
        const dv = (p.vx-q.vx)*nx+(p.vy-q.vy)*ny;
        if (dv < 0) { p.vx -= dv*nx; p.vy -= dv*ny; q.vx += dv*nx; q.vy += dv*ny; }
        keep(p); keep(q);
      }
      if (clear) break;
    }
  }
  const ctl = SP.loop(box, (t, dt) => {
    const k = phase(), pair = phases[k];
    const reset = previous !== k;
    if (reset) {
      previous = k;
      const title = pair.map(j => names[j]).join(" + ");
      info.innerHTML = "<b>" + title + ".</b> " + descriptions[k];
      cv.setAttribute("aria-label", title);
    }
    c.clearRect(0, 0, c.W, c.H);
    const n = 48/pair.length, w = 624/pair.length-12;
    pair.forEach((state, j) => {
      const left = 14 + (w+12)*j;
      c.strokeStyle = "#576480"; c.lineWidth = 2; c.strokeRect(left, 42, w, 208);
      c.fillStyle = "#354968"; c.font = "700 16px Manrope"; c.textAlign = "center";
      c.fillText(names[state],left+w/2,27);
      if (state === 1) {
        c.fillStyle = "#e3f2ff"; c.fillRect(left+1, 214, w-2, 35);
      }
      if (state !== 0) move(j*n,n,w,state === 2,reset,dt);
      for (let i=0; i<n; i++) {
        const p = dots[i + n*j];
        let x,y;
        if (state === 0) {
          const columns = n/4, vibration = 1.4+(T+40)/60;
          x = left + w/2 + (i%columns-(columns-1)/2)*23 + Math.cos(p.a+15*t)*vibration;
          y = 239 - Math.floor(i/columns)*21 + Math.sin(17*t+p.a)*vibration;
        } else { x = left+p.x; y = p.y; }
        c.fillStyle = ["#459acb","#4057c1","#7b879a"][state];
        c.beginPath(); c.arc(x,y,7,0,Math.PI*2); c.fill();
      }
    });
  });
  const sl = SP.slider(en ? "Temperature" : "Температура", -40, 160, 5, T, v => { T = v; ctl.redraw(); }, v => v + " °C");
  const controls = el("div", { class:"wctrl" }, sl);
  for (const v of [-10,0,20,100,120]) controls.append(el("button", { class:"wbtn", text:v+" °C", onclick:()=>sl.set(v) }));
  box.append(cv, info, controls, hint);
  return box;
};

/** Маятник. */
SP.W.pendulum = function (o) {
  const en = SP.courseText.english, m = en ? " m" : " м";
  const box = SP.wbox(o.title ? SP.i18n.translate(o.title) : en ? "Simple pendulum" : "Математический маятник");
  box.setAttribute("translate","no");
  const [cv,c] = SP.canvas(640,302);
  const info=el("div",{class:"bigtext",role:"status"});
  const hint=el("div",{class:"whint",text:en?
    "The length l runs from the pivot to the centre of the bob. Start at 8° and neglect air resistance. The period formula is an approximation for small angles. Quadruple the length and compare the periods.":
    "Длину l измеряем от точки подвеса до центра груза. Начальное отклонение 8°. Сопротивлением воздуха пренебрегаем. Формула периода приближённая и подходит для малых углов. Увеличь длину в четыре раза и сравни периоды."});
  const initial=8*Math.PI/180, g=9.8;
  const fmt=(n,d=2)=>n.toFixed(d).replace(".",en?".":",");
  let length=1, angle=initial, velocity=0;
  const sim=SP.loop(box,(_,dt)=>{
    // Integrate the nonlinear pendulum. Substeps keep the shortest one stable.
    const steps=Math.max(1,Math.ceil(dt*360)),h=dt/steps;
    for(let i=0;i<steps;i++){
      velocity-=0.5*h*g*Math.sin(angle)/length;
      angle+=velocity*h;
      velocity-=0.5*h*g*Math.sin(angle)/length;
    }
    const len=100*length, ox=180,oy=21, x=ox+len*Math.sin(angle), y=oy+len*Math.cos(angle);
    const potential=clamp((1-Math.cos(angle))/(1-Math.cos(initial)),0,1);
    c.clearRect(0,0,c.W,c.H);
    c.fillStyle="#293951";c.fillRect(110,13,140,8);
    c.setLineDash([4,5]);c.strokeStyle="#8694ab";c.lineWidth=1.5;
    c.beginPath();c.moveTo(ox,oy);c.lineTo(ox,oy+len+14);c.stroke();c.setLineDash([]);
    c.textAlign="right";c.font="600 14px Manrope";
    for(let i=0;i<=10;i++){
      const v=oy+25*i;
      c.fillStyle="#455572";c.fillRect(83-(i%2?7:13),v-1,i%2?7:13,2);
      if(!(i%2))c.fillText(fmt(i/4,1)+m,63,v+5);
    }
    c.fillStyle="#293951";c.fillRect(83,oy,1,250);
    c.strokeStyle="#243553";c.lineWidth=2;
    c.beginPath();c.moveTo(ox,oy);c.lineTo(x,y);c.stroke();
    c.fillStyle="#c94a27";c.beginPath();c.arc(x,y,11,0,Math.PI*2);c.fill();
    c.textAlign="left";c.fillStyle="#273757";c.font="600 17px Manrope";
    c.fillText(en?"Share of mechanical energy":"Доля механической энергии",297,50);
    function energy(name,colour,top,fraction){
      c.fillStyle=colour;c.fillText(name,297,top);
      c.fillStyle="#e1e6f3";c.fillRect(297,top+14,280,22);
      c.fillStyle=colour;c.fillRect(297,top+14,280*fraction,22);
    }
    energy(en?"Gravitational potential":"Потенциальная","#4355bf",103,potential);
    energy(en?"Kinetic":"Кинетическая","#077468",181,1-potential);
    c.fillStyle="#283b59";c.fillText(en?"Total · 100%":"Всего · 100 %",297,265);
  });
  const button=el("button",{class:"wbtn"});
  function toggle(p){
    const paused=sim.pause(p);
    button.textContent=paused?(en?"Resume":"Продолжить"):(en?"Pause":"Пауза");
    button.setAttribute("aria-pressed",String(paused));
    cv.setAttribute("aria-pressed",String(paused));
  }
  cv.setAttribute("role","button");cv.tabIndex=0;
  cv.onclick=button.onclick=()=>toggle();
  cv.onkeydown=e=>{if(e.key===" "||e.key==="Enter"){e.preventDefault();toggle();}};
  function reset(){
    angle=initial;velocity=0;
    const period=fmt(2*Math.PI*Math.sqrt(length/g));
    info.textContent="T ≈ 2π√(l/g) ≈ "+period+(en?" s":" с")+" · g = "+fmt(g,1)+(en?" m/s²":" м/с²");
    cv.setAttribute("aria-label",(en?"Pause or resume the pendulum":"Остановить или запустить маятник")+" · l = "+fmt(length)+m+" · "+info.textContent);
    sim.redraw();
  }
  box.append(hint,cv,info,el("div",{class:"wctrl"},
    SP.slider(en?"Length l":"Длина l",0.25,2.5,0.25,length,v=>{length=v;reset();},v=>fmt(v)+m),
    button,el("button",{class:"wbtn",text:en?"Reset position":"В начало",onclick:reset})));
  toggle(!!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches);
  reset();
  return box;
};

/** Призма: белый свет раскладывается в спектр. */
SP.W.prism = function (o) {
  const en = SP.courseText.english;
  const box = SP.wbox(o.title ? SP.i18n.translate(o.title) : en ? "Dispersion of light" : "Дисперсия света");
  box.setAttribute("translate","no");
  // A 60° prism with a vertical entry face. The refractive indices approximate
  // SCHOTT N-F2 in air (linear interpolation between tabulated wavelengths).
  const samples = [
    [656.3,1.61506,"#ff655c","красный","red"], [610,1.61840,"#ff922f","оранжевый","orange"],
    [580,1.62076,"#ffe462","жёлтый","yellow"], [546.1,1.62408,"#5bd894","зелёный","green"],
    [486.1,1.63208,"#52dced","голубой","light blue"], [465,1.63628,"#4f91ff","синий","blue"],
    [410,1.64943,"#ac87ff","фиолетовый","violet"]
  ];
  const rad=Math.PI/180, x=200, y=116, apex=18;
  const a=42, b=y+(x-a)*Math.tan(40*rad);
  const rays=samples.map(([nm,n,colour,ru,name])=>{
    const refraction = Math.asin(Math.sin(40*rad)/n);
    const inside = -refraction;
    const exitX = x+(y-apex)/(Math.tan(30*rad)-Math.tan(inside));
    const through = y+(exitX-x)*Math.tan(inside);
    const departure = Math.asin(n*Math.sin(60*rad-refraction))-60*rad;
    const end = through+(682-exitX)*Math.tan(departure);
    return {nm,colour, label:en?name:ru, exitX,through,end,
      path:"M"+x+" "+y+"L"+exitX+" "+through+"L682 "+end};
  });
  const diagram=el("div",{class:"prism-plot"});
  // Interpolate the colours of adjacent sample rays for a continuous spectrum.
  const bands=[];
  for(let i=1;i<rays.length;i++){
    const u=rays[i-1], v=rays[i];
    const blend=(a,b,k)=>a+(b-a)*k;
    const byte=(s,j)=>parseInt(s.substr(1+2*j,2),16);
    const steps=Math.ceil(v.end-u.end);
    for(let j=0;j<=steps;j++){
      const t=j/steps;
      const rgb=[0,1,2].map(k=>Math.round(blend(byte(u.colour,k),byte(v.colour,k),t)));
      bands.push('<path d="M'+blend(u.exitX,v.exitX,t)+' '+blend(u.through,v.through,t)+'L682 '+blend(u.end,v.end,t)+'" stroke="rgb('+rgb+')" stroke-width="1.7"/>');
    }
  }
  diagram.innerHTML='<svg class="fig" viewBox="0 0 720 280" role="img" aria-label="'+
    (en?"White light refracts at both prism faces and spreads into a spectrum":"Белый свет преломляется на двух гранях призмы и превращается в спектр")+'">'+
    '<rect width="720" height="280" rx="14" fill="#151a32"/>'+
    '<path class="prism-glass" d="M'+x+' '+apex+'L'+(x+215*Math.cos(30*rad))+' '+(apex+107.5)+'L'+x+' '+(apex+215)+'Z" fill="#3c465e" stroke="#b7c9f1" stroke-width="2"/>'+
    '<path d="M'+a+' '+b+'L'+x+' '+y+'" stroke="#fff" stroke-width="5" class="prism-input"/>'+
    '<g fill="none" class="prism-spectrum">'+
    '<path d="M'+x+' '+y+'L'+rays[3].exitX+' '+rays[3].through+'" stroke="white" stroke-width="3"/>'+bands.join("")+'</g>'+
    '<g fill="none" stroke-width="3.5" stroke-linejoin="round">'+rays.map(r=>'<path data-nm="'+r.nm+'" d="'+r.path+'" stroke="'+r.colour+'" opacity="0"/>').join("")+'</g>'+
    '<g fill="#f3f6ff" font-family="Manrope" font-size="16" font-weight="700">'+
    '<text x="24" y="148">'+(en?"White light":"Белый свет")+'</text>'+
    '<text x="264" y="148" text-anchor="middle">'+(en?"Glass":"Стекло")+'</text>'+
    '<text x="680" y="57" text-anchor="end">'+(en?"Spectrum":"Спектр")+'</text>'+
    '<text x="680" y="'+(rays[0].end-28)+'" text-anchor="end" fill="'+rays[0].colour+'">'+rays[0].label+'</text>'+
    '<text x="680" y="'+(rays[6].end+22)+'" text-anchor="end" fill="'+rays[6].colour+'">'+rays[6].label+'</text></g></svg>';
  const reading=el("div",{class:"whint center",role:"status"});
  const paths=diagram.querySelectorAll("[data-nm]");
  const panel=el("div",{class:"wctrl prism-controls"});
  const buttons=[en?"All":"Все",...rays.map(r=>r.label)].map((s,i)=>el("button",{
    type:"button",class:"wbtn",text:s,onclick:()=>choose(i)
  }));
  function choose(i){
    const r=rays[i-1];
    paths.forEach((p,k)=>p.setAttribute("opacity",k===i-1?"1":"0"));
    buttons.forEach((b,k)=>b.setAttribute("aria-pressed",String(k===i)));
    diagram.querySelector(".prism-spectrum").setAttribute("opacity",r?".22":"1");
    const value=r ? (en?"Highlighted ray":"Выделен луч")+" · "+r.label+
      (o.title?"":" · ≈ "+Math.round(r.nm)+(en?" nm":" нм"))+". " : "";
    reading.textContent = value+(en
      ? "The colours blend into each other. In this glass violet light bends more than red light. Select a colour to follow its path."
      : "Цвета плавно переходят один в другой. В этом стекле фиолетовый свет отклоняется сильнее красного. Выбери цвет и проследи путь луча.");
  }
  choose(0);
  panel.append(...buttons);
  box.append(diagram,panel,reading);
  return box;
};

/** Рычаг: правило моментов. */
SP.W.lever = function (o) {
  const en = SP.courseText.english, kg=en?" kg":" кг", m=en?" m":" м", Nm=en?" N·m":" Н·м";
  const box = SP.wbox(o.title || (en?"Balancing a lever · F₁l₁ = F₂l₂":"Равновесие рычага · F₁l₁ = F₂l₂"));
  box.setAttribute("translate","no");
  let m1 = 2, l1 = 3, m2 = 3, l2 = 2;
  const view = el("div", {class:"lever-view"}), info = el("div",{class:"bigtext",role:"status"});
  const guide=el("div",{class:"whint",text:en?
    "Compare the moments just before release. Ignore the beam’s mass. Each division is 1 m and g = 10 N/kg. The longer the arm, the greater the turning effect of the same force.":
    "Сравни моменты сил перед отпусканием рычага. Массой рычага пренебрегаем. Одно деление — 1 м, g = 10 Н/кг. Чем больше плечо при той же силе, тем больше момент."});
  const message=el("div",{class:"winfo",role:"status"});
  const draw = () => {
    const left=10*m1*l1, right=10*m2*l2, d=left-right, sign=d===0?"=":d>0?">":"<";
    let svg='<svg class="fig" viewBox="0 0 640 240" aria-hidden="true"><path d="M320 83L299 125H341Z" fill="#24334d"/><rect x="57" y="71" width="526" height="13" rx="4" fill="#ffb751" stroke="#293750" stroke-width="2"/>';
    for(let i=-6;i<=6;i++) svg+='<path d="M'+(320+i*42)+' 72v11" stroke="#283752" stroke-width="1.5"/>';
    for(const [side,mass,arm,color] of [[-1,m1,l1,"#b53d25"],[1,m2,l2,"#4058c9"]]){
      const x=320+side*arm*42,mid=(320+x)/2, h=mass*12;
      svg+='<g class="lever-load" fill="'+color+'"><path stroke="'+color+'" stroke-width="2" d="M320 44H'+x+' M'+x+' 37V71 M320 37V71 M'+x+' 84V111"/>'+
        '<text x="'+mid+'" y="30" text-anchor="middle" font-weight="700" font-size="16">'+arm+m+'</text>'+
        '<rect x="'+(x-18)+'" y="111" width="36" height="'+h+'" stroke="#2a3047" rx="4"/>'+
        '<text x="'+x+'" y="'+(133+h)+'" text-anchor="middle" font-weight="700" font-size="16">'+mass+kg+'</text></g>';
    }
    view.innerHTML=svg+'</svg>';
    info.textContent=10*m1+(en?" N × ":" Н × ")+l1+m+" = "+left+Nm+"  "+sign+"  "+right+Nm+" = "+10*m2+(en?" N × ":" Н × ")+l2+m;
    message.textContent=!d?(en?"The moments balance.":"Моменты равны. Рычаг в равновесии."):
      d>0?(en?"The left end will go down.":"Опустится левый конец."):
        (en?"The right end will go down.":"Опустится правый конец.");
    message.textContent+=en?" Moment difference · "+Math.abs(d)+Nm:" Разница между моментами · "+Math.abs(d)+Nm;
  };
  box.append(guide,view,info,message,el("div",{class:"wctrl"},
    SP.slider(en?"Mass 1":"Масса 1",1,6,1,m1,v=>{m1=v;draw();},v=>v+kg),
    SP.slider(en?"Arm 1":"Плечо 1",1,6,1,l1,v=>{l1=v;draw();},v=>v+m),
    SP.slider(en?"Mass 2":"Масса 2",1,6,1,m2,v=>{m2=v;draw();},v=>v+kg),
    SP.slider(en?"Arm 2":"Плечо 2",1,6,1,l2,v=>{l2=v;draw();},v=>v+m)));
  draw();
  return box;
};

/** Уравнивание химической реакции: подбор коэффициентов.
 *  o: {left:["H2","O2"], right:["H2O"], hint?:[ru,en]} */
SP.parseFormula = function (f) {
  const res = {};
  const add = (el, n) => res[el] = (res[el] || 0) + n;
  const re = /\(([^)]+)\)(\d*)|([A-Z][a-z]?)(\d*)/g; let m;
  while ((m = re.exec(f))) {
    if (m[1]) { const inner = SP.parseFormula(m[1]); const k = +(m[2] || 1); for (const e in inner) add(e, inner[e] * k); }
    else add(m[3], +(m[4] || 1));
  }
  return res;
};
SP.sub = f => f.replace(/(\d+)/g, d => [...d].map(x => "₀₁₂₃₄₅₆₇₈₉"[x]).join(""));
SP.W.reaction = function (o) {
  const en = SP.courseText.english;
  const text = (ru,eng) => en ? eng : ru;
  const box = SP.wbox(o.title ? SP.i18n.translate(o.title) : text("Уравняй реакцию", "Balance the equation"));
  box.setAttribute("translate","no");
  const all = [...o.left, ...o.right], firstRight = o.left.length;
  const atoms = all.map(SP.parseFormula);
  const elements = [...new Set(atoms.flatMap(Object.keys))];
  const k = all.map(() => 1);
  const eq = el("div", { class:"bigtext chem-eq", style:{display:"flex",gap:"8px",justifyContent:"center",alignItems:"center",flexWrap:"wrap"} });
  const table = el("div", { class:"winfo", role:"status", "aria-atomic":"true" });
  const gcd = (a,b) => b ? gcd(b,a%b) : a;
  const draw = () => {
    const rows = elements.map(symbol => {
      const count = side => atoms.reduce((sum,c,i) => sum + ((i < firstRight) === side ? k[i] * (c[symbol] || 0) : 0), 0);
      return [symbol,count(true),count(false)];
    });
    table.innerHTML = rows.map(([s,L,R]) => `<b>${s}</b>: ${text("слева","left")} ${L}, ${text("справа","right")} ${R} ${L === R ? "✓" : "✗"}`).join(" &nbsp;·&nbsp; ");
    const balanced = rows.every(([,L,R]) => L === R);
    const divisor = k.reduce(gcd);
    if (balanced) {
      const msg = divisor === 1 ? text("Уравнено! Коэффициенты наименьшие целые.", "Balanced with the smallest whole-number coefficients.")
        : text("Уравнено! Чтобы получить наименьшие целые коэффициенты, раздели все числа на " + divisor + ".", "Balanced! Divide all coefficients by " + divisor + " to get the smallest whole numbers.");
      table.append(el("br"),el("b",{style:{color:"var(--ok)"},text:msg}));
    }
  };
  all.forEach((f,i) => {
    if (i) eq.append(el("span", {text:i === firstRight ? "→" : "+"}));
    const value = el("span",{style:{color:"var(--accent)"}});
    const adjust = delta => el("button", { class:"wbtn", type:"button", text:delta > 0 ? "+" : "−", onclick:() => {
      k[i] = Math.min(9,Math.max(1,k[i]+delta));
      update();
      draw();
    }});
    const dec = adjust(-1), inc = adjust(1);
    const update = () => {
      value.textContent = k[i] === 1 ? "" : k[i];
      for (const [b,step,atLimit] of [[dec,text("Уменьшить","Decrease"),1],[inc,text("Увеличить","Increase"),9]]) {
        b.setAttribute("aria-label",step + text(" коэффициент перед "," coefficient of ") + SP.sub(f) + text(". Сейчас ",". Current value ") + k[i]);
        b.setAttribute("aria-disabled",String(k[i] === atLimit));
      }
    };
    update();
    eq.append(el("span", {class:"chem-term",style:{display:"inline-flex",alignItems:"center",gap:"4px"}},
      dec, value, el("span",{text:SP.sub(f)}), inc));
  });
  box.append(eq,table,el("div",{class:"whint",text:text(
    "Меняй коэффициенты от 1 до 9. Единицу не пишут. Слева и справа должно быть поровну атомов каждого элемента.",
    "Adjust the coefficients from 1 to 9. A coefficient of 1 is left unwritten. Match the atom counts for every element on both sides.")}));
  if (o.hint) box.append(el("details",{class:"chem-hint"},el("summary",{text:text("Подсказка","Hint")}),el("p",{text:o.hint[+en]})));
  draw();
  return box;
};

/** Мини-таблица Менделеева (1–20 + пояснения). */
SP.W.ptable = function (o) {
  const en = SP.courseText.english;
  const box = SP.wbox(o.title ? SP.i18n.translate(o.title) : en ? "Periodic table · Select one of the first 20 elements" : "Периодическая система · выбери один из первых 20 элементов");
  box.setAttribute("translate","no");
  const pos = { H: [1, 1], He: [1, 8], Li: [2, 1], Be: [2, 2], B: [2, 3], C: [2, 4], N: [2, 5], O: [2, 6], F: [2, 7], Ne: [2, 8], Na: [3, 1], Mg: [3, 2], Al: [3, 3], Si: [3, 4], P: [3, 5], S: [3, 6], Cl: [3, 7], Ar: [3, 8], K: [4, 1], Ca: [4, 2] };
  const kind = s => ["He", "Ne", "Ar"].includes(s) ? "#e5dbff" : ["Li", "Na", "K", "Be", "Mg", "Ca", "Al"].includes(s) ? "#ffe8cc" : ["B", "Si"].includes(s) ? "#d3f9d8" : "#d0ebff";
  const grid = el("div", { class:"pt-mini", style: { display: "grid", gridTemplateColumns: "repeat(8, minmax(0, 1fr))", gap: "5px" } });
  const info = el("div", { class: "winfo", "aria-live":"polite", text: en
    ? "Rows are periods and columns are groups. This compact table shows groups 1, 2 and 13–18."
    : "Строки — периоды, столбцы — группы. В этой сокращённой таблице показаны группы 1, 2 и 13–18." });
  for (const group of [1, 2, 13, 14, 15, 16, 17, 18]) grid.append(el("small", { class: "center", text: group }));
  for (let r = 1; r <= 4; r++) for (let g = 1; g <= 8; g++) {
    const s = Object.keys(pos).find(k => pos[k][0] === r && pos[k][1] === g);
    if (!s) { grid.append(el("div")); continue; }
    const [z, n, m] = SP.ELEM[s];
    const name = en ? elementName(SP.PT[z - 1]) : n;
    const group = g > 2 ? g + 10 : g;
    const type = {
      "#e5dbff": en ? "Noble gas" : "Благородный газ",
      "#ffe8cc": en ? "Metal" : "Металл",
      "#d3f9d8": en ? "Metalloid" : "Полуметалл",
      "#d0ebff": en ? "Nonmetal" : "Неметалл"
    }[kind(s)];
    grid.append(el("button", { style: { border: "1.5px solid var(--frame)", borderRadius: "9px", background: kind(s), padding: "6px 2px", cursor: "pointer", textAlign: "center", lineHeight: 1.1 },
      "aria-pressed":"false", title:name, onclick: event => {
        for (const b of grid.querySelectorAll("button")) b.setAttribute("aria-pressed", String(b === event.currentTarget));
        info.innerHTML = en
        ? `<b>${name} (${s})</b> — atomic number ${z}, period ${r}, group ${group}, relative atomic mass ≈ ${m}. ${type}.`
        : `<b>${name} (${s})</b> — № ${z}, период ${r}, группа ${group}, относительная атомная масса ≈ ${m.toLocaleString("ru-RU")}. ${type}.`;
      } },
      el("div", { style: { fontSize: "10px", color: "var(--muted)" }, text: z }), el("div", { style: { fontWeight: 800, fontSize: "18px" }, text: s }), el("div", { style: { fontSize: "9.5px" }, text: name })));
  }
  const key = el("div", { class:"whint" });
  const labels = en ? ["Metals","Non-metals","Metalloids","Noble gases"] : ["Металлы","Неметаллы","Полуметаллы","Благородные газы"];
  ["Li","C","B","He"].forEach((symbol,i) => key.append(el("span", { style:{ background:kind(symbol), color:"#202634", padding:"1px 6px", borderRadius:"4px" }, text:labels[i] })," "));
  box.append(grid, info, key);
  return box;
};

/** Шкала pH. */
SP.W.phscale = function (o) {
  const en = SP.courseText.english;
  const text = (ru,eng) => en ? eng : ru;
  const box = SP.wbox(o.title ? SP.i18n.translate(o.title) : text("Шкала pH при 25 °C", "The pH scale at 25 °C"));
  box.setAttribute("translate","no");
  // Illustrative examples from the EPA scale. pH varies with the sample.
  const items = [[1,"желудочный сок","gastric fluid"],[2,"лимонный сок","lemon juice"],
    [3,"уксус","vinegar"],[3.7,"апельсиновый сок","orange juice"],[5,"кофе","coffee"],
    [5.6,"яичный желток","egg yolk"],[6.6,"молоко","milk"],[7,"чистая вода","pure water"],
    [8,"морская вода","seawater"],[8.3,"раствор пищевой соды","baking soda solution"],
    [10.7,"суспензия гидроксида магния","milk of magnesia"],[11.5,"бытовой раствор аммиака","household ammonia"],
    [12.7,"раствор гипохлорита натрия","hypochlorite bleach"],[13.7,"раствор гидроксида натрия","sodium hydroxide solution"]];
  const scale = el("div", { class:"ph-scale" }, el("div", { class:"ph-mark" }));
  const info = el("div", { class:"winfo", role:"status" });
  const fmt = n => String(n).replace(".",en?".":",");
  const render = v => {
    scale.firstChild.style.left = v/14*100 + "%";
    const medium = v < 7 ? text("кислая среда","acidic") : v === 7 ? text("нейтральная среда","neutral") : text("щелочная среда","alkaline");
    const near = items.filter(([p]) => Math.sign(p-7) === Math.sign(v-7))
      .sort(([x],[y]) => Math.abs(x-v)-Math.abs(y-v))[0];
    const example = Math.abs(near[0]-v) <= .51 ? text(" Похожий пример — "," Comparable example: ") + near[en?2:1] + " (pH ≈ " + fmt(near[0]) + ")." : "";
    const exponent = Math.round((7-v)*10)/10;
    const comparison = exponent === 0 ? text(" Активности ионов H⁺ и OH⁻ одинаковы."," H⁺ and OH⁻ activities are equal.")
      : text(" Отношение активности H⁺ к её значению при pH 7 равно ", "Ratio of H⁺ activity to its value at pH 7: ")
        + "10<sup>" + fmt(exponent).replace("-","−") + "</sup>.";
    info.innerHTML = "<b>pH " + fmt(v) + "</b> — " + medium + "." + example + "<br>" + comparison;
  };
  const labels = el("div",{class:"ph-labels"},Array.from({length:15},(_,i)=>el("span",{text:i,style:{left:i/14*100+"%"}})));
  const slider = SP.slider("pH",0,14,.1,7,render,fmt);
  const preset = el("div",{class:"wctrl ph-samples"});
  for(const [p,ru,eng] of items) {
    if ([2,5,6.6,7,8,8.3,11.5].includes(p)) preset.append(el("button",{type:"button",class:"wbtn",text:text(ru,eng),onclick:()=>slider.set(p)}));
  }
  box.append(scale, labels, info, el("div", { class:"wctrl" },slider), preset, el("div",{class:"whint",text:text(
    "Значения для образцов приблизительны и зависят от состава. Цвета условно передают шкалу универсального индикатора. Показан привычный участок шкалы, возможны и другие значения.",
    "Sample values are approximate and depend on composition. Colours illustrate a universal indicator scale. Values outside this typical range are possible.")}));
  render(7);
  return box;
};

/** Сердце и пульсовые зоны. */
SP.W.heart = function (o) {
  const box = SP.wbox(o.title || (SP.courseText.english ? "Pulse and beats per minute" : "Пульс и число ударов в минуту"));
  if (o.mode === "cpr") {
    const marker = el("div", { class: "center", style: { fontSize: "64px", color: "var(--bad)" }, text: "●" });
    const label = SP.courseText.english ? "Chest compressions per minute" : "Нажатий на грудную клетку в минуту";
    const setRate = rate => { marker.style.animation = `compression ${60 / rate}s ease-in-out infinite`; };
    box.append(marker, el("div", { class: "wctrl" }, SP.slider(label, 100, 120, 1, 110, setRate)));
    setRate(110);
    return box;
  }
  const en = SP.courseText.english, isPE = o.mode === "adult";
  const heart = el("div", { class: "center", style: { fontSize: "64px", lineHeight: 1, width: "fit-content", margin: "8px auto" }, text: "❤️" });
  heart.setAttribute("aria-hidden", "true");
  let count = 18, age = 30;
  const info = el("div", { class: "winfo", translate: "no" });
  info.setAttribute("aria-live", "polite");
  const upd = () => {
    const bpm = 4 * count;
    heart.style.animation = `beat ${60 / bpm}s ease-in-out infinite`;
    info.textContent = en
      ? `At a steady rate, ${count} beats in 15 s give about ${count} × 4 = ${bpm} beats per minute.`
      : `При ровном ритме за 15 с насчитали ${count} уд. За минуту получится примерно ${count} × 4 = ${bpm} уд/мин.`;
  };
  box.append(heart, info, el("div", { class: "wctrl" }, SP.slider(en ? "Beats in 15 seconds" : "Ударов за 15 секунд", 15, 40, 1, count, v => { count = v; upd(); })));
  upd();
  if (isPE) {
    const estimate = el("div", { class: "winfo", translate: "no" });
    estimate.setAttribute("aria-live", "polite");
    const show = () => {
      estimate.textContent = en
        ? `A separate adult example. Estimated maximum heart rate ≈ 220 − ${age} = ${220 - age} bpm. This is a rough estimate for adults. Never use it to set a child's exercise intensity.`
        : `Отдельный пример для взрослого. Примерная максимальная частота пульса ≈ 220 − ${age} = ${220 - age} уд/мин. Это грубая оценка для взрослых. Детям по ней нельзя подбирать нагрузку.`;
    };
    box.append(estimate, el("div", { class: "wctrl" }, SP.slider(en ? "Adult age in years" : "Возраст взрослого в годах", 20, 70, 1, age, v => { age = v; show(); })));
    show();
  }
  return box;
};

/** Человечек из палочек (1.5): скелет с суставами (плечо, локоть, бедро, колено) — поза задаётся углами,
    ноги всегда стоят на полу (таз сам опускается при приседании), руки «на поясе» считаются обратной кинематикой.
    o: { move: "jack", moves?: ["jack", "run", …] (кнопки), title, fps?: 12 (видна смена кадров), onion?: true (тени прошлых кадров) }
    Движения — SP.FIG_MOVES. Углы конечностей — от вертикали вниз (+ — вправо), наклон корпуса — от вертикали вверх. */
SP.FIG_MOVES = {
  jack: "Прыжки «звёздочка»", squat: "Приседания", tilt: "Наклоны в стороны", bend: "Наклоны вперёд-назад",
  march: "Шаг на месте", run: "Бег на месте", jump: "Прыжок вверх", lunge: "Выпады", stretch: "Потягивание",
  armcircle: "Круги руками", clap: "Хлопки в ритм", dance: "Танец", wave: "Привет!",
};
(function () {
  const TOR = 60, NECK = 17, U = 30, F = 28, TH = 34, SH = 34, GROUND = 194;
  const rad = d => d * Math.PI / 180, S = d => Math.sin(rad(d)), C = d => Math.cos(rad(d));
  const wave01 = p => (1 - Math.cos(2 * Math.PI * p)) / 2;          // 0 → 1 → 0 за цикл
  const mix = (a, b, k) => typeof a === "number" ? a + (b - a) * k : Array.isArray(a) ? a.map((x, i) => mix(x, b[i], k)) : a;
  const blend = (A, B, k) => { const o = {}; for (const key in A) o[key] = key in B ? mix(A[key], B[key], k) : A[key]; for (const key in B) if (!(key in o)) o[key] = B[key]; return o; };
  const ease = k => k * k * (3 - 2 * k);
  const frames = (list, p) => {                                       // ключевые позы [[p, поза], …], последняя = первая
    for (let i = 0; i < list.length - 1; i++) if (p >= list[i][0] && p <= list[i + 1][0]) return blend(list[i][1], list[i + 1][1], ease((p - list[i][0]) / (list[i + 1][0] - list[i][0] || 1)));
    return list[0][1];
  };
  const DOWN_S = { aL: [3, 5], aR: [6, 8] };
  // каждое движение: [период в секундах, вид "front" | "side", поза(p)]
  const M = {
    jack: [1.0, "front", p => { const k = wave01(p); return Object.assign(blend({ aL: [-8, -6], aR: [8, 6], lL: [-3, -3], lR: [3, 3] }, { aL: [-160, -172], aR: [160, 172], lL: [-20, -20], lR: [20, 20] }, k), { t: 0, lift: 16 * Math.abs(Math.sin(2 * Math.PI * p)) }); }],
    squat: [2.0, "side", p => blend({ t: 0, ...DOWN_S, lL: [0, 0], lR: [0, 0] }, { t: 28, aL: [84, 88], aR: [88, 92], lL: [80, -28], lR: [80, -28] }, ease(wave01(p)))],
    tilt: [2.6, "front", p => { const q = Math.sin(2 * Math.PI * p), r = Math.max(q, 0), l = Math.max(-q, 0);
      const arm = (down, over, slide) => down.map((d, i) => d + r * (over[i] - d) + l * (slide[i] - d));
      return { t: 24 * q, aL: arm([-8, -6], [-170, -210], [-22, -22]), aR: arm([8, 6], [22, 22], [170, 210]), lL: [-12, -12], lR: [12, 12] }; }],
    bend: [3.0, "side", p => { const q = Math.sin(2 * Math.PI * p); return { t: q > 0 ? 55 * q : 22 * q, dx: -6 * Math.max(q, 0), hands: "hips", lL: [0, 0], lR: [0, 0] }; }],
    march: [1.2, "side", p => { const q = Math.sin(2 * Math.PI * p);
      return { t: 0, anchor: "fixed", lR: [70 * Math.max(q, 0), 0], lL: [70 * Math.max(-q, 0), 0], aR: [-32 * q, -32 * q + 12], aL: [32 * q, 32 * q + 12] }; }],
    run: [0.7, "side", p => { const leg = ph => { const th = 20 + 50 * Math.sin(ph); return [th, th - (45 + 25 * Math.cos(ph))]; };
      const a = 2 * Math.PI * p, arm = ph => { const u = -40 * Math.sin(ph); return [u, u + 85]; };
      return { t: 10, anchor: "fixed", lift: 4 + 4 * Math.sin(4 * Math.PI * p - Math.PI / 2), lR: leg(a), lL: leg(a + Math.PI), aR: arm(a), aL: arm(a + Math.PI) }; }],
    jump: [1.6, "side", p => frames([
      [0, { t: 0, ...DOWN_S, lL: [0, 0], lR: [0, 0], lift: 0 }],
      [0.22, { t: 30, aL: [-45, -30], aR: [-40, -25], lL: [70, -30], lR: [70, -30], lift: 0 }],
      [0.36, { t: -4, aL: [160, 168], aR: [155, 162], lL: [0, 0], lR: [0, 0], lift: 6 }],
      [0.52, { t: 0, aL: [150, 160], aR: [145, 155], lL: [40, -20], lR: [40, -20], lift: 40 }],
      [0.68, { t: 8, aL: [95, 100], aR: [90, 95], lL: [8, -4], lR: [8, -4], lift: 0 }],
      [0.82, { t: 24, aL: [80, 85], aR: [75, 80], lL: [62, -26], lR: [62, -26], lift: 0 }],
      [1, { t: 0, ...DOWN_S, lL: [0, 0], lR: [0, 0], lift: 0 }],
    ], p)],
    lunge: [2.6, "side", p => blend({ t: 0, hands: "hips", lL: [0, 0], lR: [0, 0] }, { t: 0, lR: [80, 0], lL: [-20, -78] }, ease(wave01(p)))],
    stretch: [3.0, "front", p => { const k = ease(wave01(p)); return Object.assign(blend({ aL: [-8, -6], aR: [8, 6] }, { aL: [-172, -178], aR: [172, 178] }, k), { t: 0, lL: [-3, -3], lR: [3, 3], lift: 5 * k }); }],
    armcircle: [1.8, "side", p => { const a = 10 + 360 * p; return { t: 0, aR: [a, a], aL: [a + 180, a + 180], lL: [-6, -6], lR: [6, 6] }; }],
    clap: [0.8, "front", p => { const k = ease(wave01(p)); return Object.assign(blend({ aL: [-60, 240], aR: [60, -240] }, { aL: [-30, 120], aR: [30, -120] }, k), { t: 3 * Math.sin(2 * Math.PI * p), lL: [-6, -6], lR: [6, 6] }); }],
    dance: [1.6, "front", p => { const q = Math.sin(2 * Math.PI * p);
      return { t: 8 * q, dx: 8 * q, aL: [-110 + 45 * q, -150 + 50 * q], aR: [110 + 45 * q, 150 + 50 * q], lL: [-8 - 6 * Math.max(-q, 0), -8 + 14 * Math.max(-q, 0)], lR: [8 + 6 * Math.max(q, 0), 8 - 14 * Math.max(q, 0)] }; }],
    wave: [1.2, "front", p => ({ t: 3 * Math.sin(2 * Math.PI * p), aL: [-8, -6], aR: [135, 160 + 28 * Math.sin(2 * Math.PI * p)], lL: [-4, -4], lR: [4, 4] })],
  };

  // руки на поясе: двухзвенная обратная кинематика (локоть — наружу/назад)
  const ik = (s, w, side) => {
    let dx = w[0] - s[0], dy = w[1] - s[1], d = Math.hypot(dx, dy);
    if (d > U + F - 0.5) { const k = (U + F - 0.5) / d; dx *= k; dy *= k; d = U + F - 0.5; }
    const base = Math.atan2(dy, dx), al = Math.acos(Math.min(1, Math.max(-1, (U * U + d * d - F * F) / (2 * U * d))));
    const e1 = [s[0] + U * Math.cos(base + al), s[1] + U * Math.sin(base + al)], e2 = [s[0] + U * Math.cos(base - al), s[1] + U * Math.sin(base - al)];
    return [(side < 0 ? e1[0] < e2[0] : e1[0] > e2[0]) ? e1 : e2, [s[0] + dx, s[1] + dy]];
  };

  /** Координаты суставов для позы */
  const solve = (pz, view) => {
    const P = Object.assign({ t: 0, aL: [-8, -6], aR: [8, 6], lL: [0, 0], lR: [0, 0], lift: 0, dx: 0, anchor: "mean" }, pz);
    const legOff = l => [TH * S(l[0]) + SH * S(l[1]), TH * C(l[0]) + SH * C(l[1])];
    const hw = view === "front" ? 7 : 0, sw = view === "front" ? 10 : 0;
    const oL = legOff(P.lL), oR = legOff(P.lR);
    const hy = GROUND - P.lift - Math.max(oL[1], oR[1]);
    const hx = 100 + P.dx - (P.anchor === "fixed" ? 0 : (oL[0] + oR[0]) / 2);
    const tx = S(P.t), ty = -C(P.t);                                   // направление корпуса вверх
    const H = [hx, hy], N = [hx + TOR * tx, hy + TOR * ty], head = [N[0] + NECK * tx, N[1] + NECK * ty];
    const px = -ty, py = tx;                                           // перпендикуляр к корпусу (вправо)
    const sh = sgn => [N[0] + sgn * sw * px, N[1] + sgn * sw * py], hp = sgn => [hx + sgn * hw, hy];
    const limb = (o, a, l1, l2) => { const m = [o[0] + l1 * S(a[0]), o[1] + l1 * C(a[0])]; return [o, m, [m[0] + l2 * S(a[1]), m[1] + l2 * C(a[1])]]; };
    let armL, armR;
    if (P.hands === "hips") {
      const waist = sgn => [hx + 9 * tx + sgn * (hw + 6) * px, hy + 9 * ty + sgn * (hw + 6) * py];
      const sL = sh(-1), sR = sh(1);
      armL = [sL, ...ik(sL, view === "side" ? [waist(0)[0] - 2, waist(0)[1]] : waist(-1), -1)];
      armR = [sR, ...ik(sR, view === "side" ? [waist(0)[0] + 2, waist(0)[1]] : waist(1), view === "side" ? -1 : 1)];
    } else { armL = limb(sh(-1), P.aL, U, F); armR = limb(sh(1), P.aR, U, F); }
    return { H, N, head, armL, armR, legL: limb(hp(-1), P.lL, TH, SH), legR: limb(hp(1), P.lR, TH, SH), view, t: P.t };
  };

  const pts = a => a.map(p => p[0].toFixed(1) + "," + p[1].toFixed(1)).join(" ");
  /** SVG-разметка фигуры (вид сбоку — дальние конечности светлее, стопы вперёд) */
  const figSvg = (J, opacity) => {
    const far = J.view === "side" ? "#8d94a6" : "#1e2230", ink = "#1e2230";
    const foot = leg => J.view === "side" ? `<polyline points="${pts([leg[2], [leg[2][0] + 10, leg[2][1]]])}"/>` : "";
    const eyes = J.view === "side" ? `<circle cx="${J.head[0] + 6}" cy="${J.head[1] - 2}" r="2" fill="${ink}" stroke="none"/>`
      : `<circle cx="${J.head[0] - 5}" cy="${J.head[1] - 2}" r="2" fill="${ink}" stroke="none"/><circle cx="${J.head[0] + 5}" cy="${J.head[1] - 2}" r="2" fill="${ink}" stroke="none"/>`;
    return `<g opacity="${opacity}" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="7">
      <g stroke="${far}"><polyline points="${pts(J.armL)}"/><polyline points="${pts(J.legL)}"/>${foot(J.legL)}</g>
      <g stroke="${ink}"><polyline points="${pts([J.H, J.N])}"/>${J.view === "front" ? `<polyline points="${pts([J.legL[0], J.legR[0]])}"/><polyline points="${pts([J.armL[0], J.armR[0]])}"/>` : ""}
      <polyline points="${pts(J.legR)}"/>${foot(J.legR)}<polyline points="${pts(J.armR)}"/></g>
      <circle cx="${J.head[0]}" cy="${J.head[1]}" r="15" fill="#ffd8a8" stroke="${ink}" stroke-width="3"/>${eyes}</g>`;
  };

  SP.W.figure = function (o) {
    const box = SP.wbox(o.title || (SP.courseText.english ? "Exercise · select to pause" : "Упражнение · клик — пауза"));
    const list = (o.moves || [o.move || "jack"]).filter(k => M[k]);
    let cur = M[o.move] ? o.move : list[0];
    const view = el("div", { class: "fig-stage" });
    const svg = el("div", { class: "fig-svg" }), info = o.fps ? el("div", { class: "fig-fps" }) : null;
    view.append(svg); if (info) view.append(info);
    const draw = t => {
      const [per, vw, fn] = M[cur];
      const index = o.fps ? Math.floor(t * o.fps + 1e-8) : 0;
      const tq = o.fps ? index / o.fps : t;
      const at = tt => solve(fn(((tt / per) % 1 + 1) % 1), vw);
      const ghosts = o.onion && o.fps ? figSvg(at(tq - 2 / o.fps), 0.13) + figSvg(at(tq - 1 / o.fps), 0.26) : "";
      svg.innerHTML = `<svg class="fig" viewBox="0 0 200 200" style="max-height:260px"><line x1="14" y1="${GROUND + 2}" x2="186" y2="${GROUND + 2}" stroke="#ced4da" stroke-width="3"/>${ghosts}${figSvg(at(tq), 1)}</svg>`;
      if (info) info.textContent = o.fps + (SP.courseText.english ? " frames per second · frame " : " кадров в секунду · кадр ") + (index % o.fps + 1);
    };
    let playhead = 0;
    const player = SP.loop(view, (_, dt) => { playhead += dt; draw(playhead); }, { clickPause: !info });
    box.append(view);
    if (info) {
      // The digital-art activity uses discrete, inspectable frames. A step
      // starts at the boundary of the displayed frame, including after a wrap.
      const en = SP.courseText.english;
      info.style.position = "static";
      const move = n => {
        player.pause(true);
        const frame = Math.floor(playhead * o.fps + 1e-8);
        playhead = Math.max(0, frame + n) / o.fps;
        draw(playhead);
        sync();
      };
      const toggle = () => { player.pause(); sync(); };
      const button = (label, action) => el("button", { type:"button", class:"wbtn", text:label, onclick:action });
      const back = button(en ? "Previous frame" : "Предыдущий кадр", () => move(-1));
      const play = button("", toggle);
      const next = button(en ? "Next frame" : "Следующий кадр", () => move(1));
      function sync() {
        play.textContent = player.paused ? (en ? "Play" : "Продолжить") : (en ? "Pause" : "Пауза");
        back.disabled = player.paused && playhead < 1 / o.fps;
      }
      view.addEventListener("click", toggle);
      box.append(el("div", { class:"wctrl fig-controls" }, back, play, next));
      sync();
    }
    if (list.length > 1) {
      const btns = el("div", { class: "wctrl" }, list.map(k => el("button", { class: "wbtn" + (k === cur ? " on" : ""), "aria-pressed":String(k===cur), text: SP.courseText.english ? ({ jack: "Jumping jacks", squat: "Squats", tilt: "Side bends", bend: "Forward and backward bends", march: "Marching on the spot", run: "Running on the spot", jump: "Vertical jump", lunge: "Lunges", stretch: "Stretching", armcircle: "Arm circles", clap: "Rhythmic clapping", dance: "Dance", wave: "Wave" })[k] : SP.FIG_MOVES[k], onclick: e => {
        cur = k;
        $$(".wbtn", btns).forEach(b => {
          b.classList.toggle("on", b === e.currentTarget);
          b.setAttribute("aria-pressed", String(b === e.currentTarget));
        });
        player.redraw();
      } })));
      box.append(btns);
    }
    return box;
  };
  /** Поза движения k в фазе p (0…1) — SVG-фрагмент; для проверки в консоли */
  SP.W.figure.at = (k, p) => figSvg(solve(M[k][2](p), M[k][1]), 1);
})();

/** Светофор для пешеходов и машин. */
SP.W.traffic = function (o) {
  const en = SP.courseText.english;
  const box = SP.wbox(o.title || (en ? "Traffic lights · click to pause" : "Светофор · нажми для паузы"));
  const [cv, c] = SP.canvas(640, 260);
  const info = el("div", { class: "winfo" });
  info.setAttribute("translate","no");
  const messages = en ? [
    "The pedestrian signal is red. Wait on the pavement, even if there are no cars.",
    "The vehicle signal is amber. The pedestrian signal is still red. Wait.",
    "The pedestrian signal is green. Look both ways. Cross only when safe and keep watching for turning vehicles.",
    "The pedestrian signal is red again. Do not start crossing. The vehicles will soon have a green light."
  ] : [
    "Пешеходам красный. Жди на тротуаре, даже если машин нет.",
    "У машин жёлтый сигнал, у пешеходов всё ещё красный. Подожди.",
    "Пешеходам зелёный. Посмотри в обе стороны. Переходи только тогда, когда это безопасно, и следи за поворачивающими машинами.",
    "Пешеходам снова красный. Не начинай переход. Скоро машинам загорится зелёный."
  ];
  function pedestrian(x,y,walk,colour) {
    c.save(); c.translate(x,y); c.fillStyle=c.strokeStyle=colour; c.lineWidth=5; c.lineCap="round";
    c.beginPath(); c.arc(walk?3:0,-18,5,0,Math.PI*2); c.fill();
    c.beginPath(); c.moveTo(walk?2:0,-9); c.lineTo(0,5);
    c.moveTo(-12,walk?1:6); c.lineTo(walk?-5:-9,-9); c.lineTo(walk?4:9,-9); c.lineTo(12,walk?-2:6);
    c.moveTo(walk?-13:-5,22); c.lineTo(0,4); c.lineTo(walk?13:5,22); c.stroke(); c.restore();
  }
  let lastPhase = -1;
  SP.loop(box, (t) => {
    const T = t % 12; const ph = T < 5 ? 0 : T < 6.5 ? 1 : T < 11 ? 2 : 3; // 0 зелёный машинам, 1 жёлтый, 2 красный, 3 красный+жёлтый
    c.clearRect(0, 0, c.W, c.H);
    c.fillStyle = "#343a40"; c.fillRect(60, 20, 80, 220); c.fillRect(95, 240, 10, 20);
    const lamp = (y, col, on) => { c.fillStyle = on ? col : "#495057"; c.beginPath(); c.arc(100, y, 26, 0, 7); c.fill(); if (on) { c.shadowColor = col; c.shadowBlur = 30; c.fill(); c.shadowBlur = 0; } };
    lamp(60, "#ff6b6b", ph >= 2); lamp(130, "#ffd43b", ph === 1 || ph === 3); lamp(200, "#51cf66", ph === 0);
    // пешеходный
    c.fillStyle = "#343a40"; c.fillRect(240, 60, 70, 140);
    const pedGo = ph === 2;
    pedestrian(275, 94, false, pedGo ? "#596169" : "#ff7777");
    pedestrian(275, 164, true, pedGo ? "#56e696" : "#596169");
    // зебра
    for (let i = 0; i < 7; i++) { c.fillStyle = "#dee2e6"; c.fillRect(360 + i * 38, 150, 24, 90); }
    if (pedGo) pedestrian(352 + (T-6.5) * 60, 192, true, "#107448");
    else { const x = 640 - ((T % 6) / 6) * 300; c.font = "40px serif"; if (ph === 0) c.fillText("🚗", x, 140); }
    if (ph !== lastPhase) {
      lastPhase = ph;
      info.textContent = messages[ph];
    }
  }, { clickPause: true });
  box.append(cv, info, el("div", {class:"whint",translate:"no",text: en ? "This is one possible signal sequence. Follow the pedestrian signal at your crossing." : "Здесь показан один из вариантов переключения. На своём переходе смотри на пешеходный светофор."}));
  return box;
};

/** Разделяем неподвижный север схемы и выбранный азимут. */
SP.W.compass = function (o) {
  const en = SP.i18n.language === "en";
  const box = SP.wbox(o.title || (en ? "Compass bearings · choose a direction" : "Стороны горизонта · выбери направление"));
  const dirs = en
    ? [["N", "North", 0], ["NE", "Northeast", 45], ["E", "East", 90], ["SE", "Southeast", 135], ["S", "South", 180], ["SW", "Southwest", 225], ["W", "West", 270], ["NW", "Northwest", 315]]
    : [["С", "Север", 0], ["СВ", "Северо-восток", 45], ["В", "Восток", 90], ["ЮВ", "Юго-восток", 135], ["Ю", "Юг", 180], ["ЮЗ", "Юго-запад", 225], ["З", "Запад", 270], ["СЗ", "Северо-запад", 315]];
  const svg = svgEl("svg", { class: "fig", viewBox: "0 0 300 300", style: "max-height:320px" });
  let s = `<circle cx="150" cy="150" r="130" fill="#fff" stroke="#1e2230" stroke-width="3"/><circle cx="150" cy="150" r="118" fill="none" stroke="#e4e0d6"/>`;
  for (let i = 0; i < 72; i++) { const a = i * 5 * Math.PI / 180; const r1 = i % 9 === 0 ? 108 : 114; s += `<line x1="${150 + r1 * Math.sin(a)}" y1="${150 - r1 * Math.cos(a)}" x2="${150 + 118 * Math.sin(a)}" y2="${150 - 118 * Math.cos(a)}" stroke="#adb5bd"/>`; }
  dirs.forEach(([k, , a]) => { const r = a % 90 ? 80 : 92; const rad = a * Math.PI / 180; s += `<text data-a="${a}" role="button" aria-label="${dirs[a/45][1]} ${a}°" tabindex="0" x="${150 + r * Math.sin(rad)}" y="${150 - r * Math.cos(rad) + 6}" text-anchor="middle" font-family="Manrope" font-weight="800" font-size="${a % 90 ? 13 : 20}" fill="${a === 0 ? "#e03131" : "#1e2230"}" style="cursor:pointer">${k}</text>`; });
  s += '<path d="M150 76 L143 146 L157 146 Z" fill="#d53e43"/><path d="M150 224 L143 154 L157 154 Z" fill="#8d939c"/>';
  s += '<path class="bearing-arc" fill="none" stroke="#2968c1" stroke-width="2.5"/><g class="bearing-pointer" style="transition:transform .35s ease;transform-origin:150px 150px" opacity="0"><path d="M150 150V104" fill="none" stroke="#2968c1" stroke-width="4"/><path d="M150 88 L142 108 L158 108 Z" fill="#2968c1"/></g><circle cx="150" cy="150" r="6" fill="#fff" stroke="#1e2230" stroke-width="2"/>';
  svg.innerHTML = s;
  svg.setAttribute("translate","no");
  const info = el("div", {class:"winfo",translate:"no",role:"status",text:en
    ? "Face north. South is behind you, east is to your right and west is to your left. Choose a direction on the dial."
    : "Встань лицом к северу. Позади будет юг, справа восток, слева запад. Выбери направление на шкале."});
  const notes = en
    ? ["Polaris indicates approximately true north in the Northern Hemisphere.","Halfway between north and east.","One quarter turn clockwise from north.","Halfway between east and south.","At local solar noon in central Russia, the Sun is due south.","Halfway between south and west.","Three quarters of a turn clockwise from north.","Halfway between west and north."]
    : ["В Северном полушарии Полярная звезда помогает найти направление примерно на географический север.","Посередине между севером и востоком.","Четверть оборота от севера по часовой стрелке.","Посередине между востоком и югом.","В средней полосе России в местный солнечный полдень Солнце находится на юге.","Посередине между югом и западом.","Три четверти оборота от севера по часовой стрелке.","Посередине между западом и севером."];
  function select(e) {
    const value=e.target.dataset?.a;
    if (value==null) return;
    if (e.type==="keydown") {
      if(e.key!=="Enter" && e.key!==" ") return;
      e.preventDefault();
    }
    const a=Number(value),rad=a*Math.PI/180;
    const arrow=svg.querySelector(".bearing-pointer");
    arrow.setAttribute("opacity","1");
    arrow.style.transform="rotate("+a+"deg)";
    const end=(150+36*Math.sin(rad))+" "+(150-36*Math.cos(rad));
    svg.querySelector(".bearing-arc").setAttribute("d",a?"M150 114 A36 36 0 "+Number(a>180)+" 1 "+end:"");
    for(const node of svg.querySelectorAll("[data-a]")) {
      const current=node===e.target;
      node.setAttribute("aria-pressed",String(current));
      node.setAttribute("fill",current?"#215caf":node.dataset.a==="0"?"#d53e43":"#1e2230");
    }
    info.innerHTML="<b>"+dirs[a/45][1]+"</b> — "+(en?"bearing ":"азимут ")+a+"°. "+notes[a/45];
  }
  svg.addEventListener("click",select);
  svg.addEventListener("keydown",select);
  box.append(svg,info,el("div",{class:"whint",translate:"no",text:en
    ?"Red marks north on this diagram. Blue shows your bearing, measured clockwise from north. A real magnetic compass follows the local magnetic field. Check its markings. Magnetic and true north can differ."
    :"Красным на схеме отмечен север. Синим показан выбранный азимут. Его отсчитывают от севера по часовой стрелке. Стрелка настоящего компаса ориентируется по магнитному полю. Проверь её обозначения. Магнитный север может отличаться от географического."}));
  return box;
};

/** Смена времён года: Земля вокруг Солнца с наклоном оси. */
SP.W.seasons = function (o) {
  const en = SP.courseText.english;
  const box = SP.wbox(o.title || (en ? "Why the seasons change" : "Почему меняются времена года"));
  const [cv, c] = SP.canvas(640, 328);
  const info = el("div", { class: "winfo" });
  const events = en ? ["December solstice", "March equinox", "June solstice", "September equinox"] :
    ["Декабрьское солнцестояние", "Мартовское равноденствие", "Июньское солнцестояние", "Сентябрьское равноденствие"];
  const names = en ? ["Winter", "Spring", "Summer", "Autumn"] : ["Зима", "Весна", "Лето", "Осень"];
  const explanation = en ?
    "Earth’s axis tilts about 23.5° from a line perpendicular to its orbit and points almost the same way throughout the year. When the north tilts towards the Sun, days in Russia are longer and the midday Sun is higher. The seasons are reversed in the south." :
    "Ось Земли отклонена примерно на 23,5° от перпендикуляра к плоскости орбиты. За год её направление почти не меняется. Когда север наклонён к Солнцу, дни в России длиннее и Солнце в полдень выше. В Южном полушарии сезоны противоположны.";
  const controls = el("div", { class: "dchips" });
  const quarter = Math.PI / 2, tilt = 23.44 * Math.PI / 180;
  const width = 242, height = 99, u = height / width, v = Math.sqrt(1 - u * u);
  let angle = 0, last = -1;
  cv.style.cursor = "pointer";
  const ctl = SP.loop(box, (_, dt) => {
    angle = (angle + dt * .34) % (4 * quarter);
    const k = Math.floor(angle / quarter) % 4;
    if (k !== last) {
      last = k;
      const line = en ? names[k] + " in the Northern Hemisphere" : names[k] + " в Северном полушарии";
      info.innerHTML = "<b>" + line + "</b>. " + explanation;
      cv.setAttribute("aria-label", line);
    }
    const ca = Math.cos(angle), sa = Math.sin(angle);
    const x = 320 + width * ca, y = 164 - height * sa;
    c.clearRect(0, 0, 640, 328);
    c.strokeStyle = "#8898ad"; c.setLineDash([5, 6]); c.lineWidth = 1.5;
    c.beginPath(); c.ellipse(320, 164, width, height, 0, 0, 4 * quarter); c.stroke(); c.setLineDash([]);
    const g = c.createRadialGradient(320, 164, 4, 320, 164, 43);
    g.addColorStop(0, "#fff3bf"); g.addColorStop(.63, "#ffc234"); g.addColorStop(1, "rgba(255,185,59,0)");
    c.fillStyle = g; c.beginPath(); c.arc(320, 164, 43, 0, 4 * quarter); c.fill();
    c.font = "700 14px Manrope"; c.fillStyle = "#815014"; c.textAlign = "center"; c.fillText(en ? "Sun" : "Солнце", 320, 169);
    // Orthographic view of a circular orbit. The illuminated hemisphere faces
    // the Sun in 3D. A semicircle on the screen would be wrong at the equinoxes.
    const r = 28, depth = sa * v;
    c.save(); c.translate(x, y); c.rotate(Math.atan2(u * sa, -ca));
    c.beginPath(); c.arc(0, 0, r, 0, 4 * quarter); c.fillStyle = "#182f58"; c.fill();
    c.beginPath(); c.arc(0, 0, r, -quarter, quarter);
    for (let i = 0; i <= 56; i++) {
      const t = quarter - Math.PI * i / 56;
      c.lineTo(-r * depth * Math.cos(t), r * Math.sin(t));
    }
    c.fillStyle = "#52b7eb"; c.fill(); c.restore();
    const nx = Math.sin(tilt), ny = -v * Math.cos(tilt);
    c.beginPath(); c.moveTo(x - 42 * nx, y - 42 * ny); c.lineTo(x + 42 * nx, y + 42 * ny);
    c.strokeStyle = "#eb4c3f"; c.lineWidth = 2.5; c.stroke();
    c.fillStyle = "#c62c26"; c.fillText(en ? "N" : "С", x + 47 * nx, y + 47 * ny - 1);
    c.fillStyle = "#40557b"; c.font = "600 12px Manrope";
    c.fillText(en ? "Astronomical seasons · Diagram not to scale" : "Астрономические сезоны · Схема без масштаба", 320, 320);
  });
  const play = el("button", { class: "btn small primary" });
  function pause(value) {
    ctl.pause(value);
    play.textContent = value ? (en ? "Resume" : "Продолжить") : (en ? "Pause" : "Пауза");
  }
  play.onclick = cv.onclick = () => pause(!ctl.paused);
  events.forEach((text, i) => controls.append(el("button", { class: "btn small", text, onclick: () => {
    pause(true); angle = i * quarter; ctl.redraw();
  } })));
  controls.append(play);
  pause(false);
  box.append(cv, controls, info);
  return box;
};

/** Вращающийся глобус с сеткой координат и точкой. */
SP.W.globe = function (o) {
  const en = SP.courseText.english;
  const box = SP.wbox(o.title || (en ? "Latitude and longitude" : "Широта и долгота на глобусе"));
  const [cv, c] = SP.canvas(640, 340);
  const info = el("div", { class:"bigtext", "aria-live":"polite", translate:"no" });
  const places = [
    ["Москва","Moscow",55.75,37.6], ["Санкт-Петербург","St Petersburg",59.9,30.3],
    ["Владивосток","Vladivostok",43.1,131.9], ["Экватор, 0°","Equator, 0°",0,20],
    ["Северный полюс","North Pole",90,0], ["Каир","Cairo",30.04,31.24],
    ["Нью-Йорк","New York City",40.71,-74], ["Сидней","Sydney",-33.87,151.21],
    ["Кито","Quito",-0.22,-78.51], ["Южный полюс","South Pole",-90,0]
  ];
  let lat=55.75, lon=37.6, rot=lon;
  const rad=Math.PI/180, cx=175, cy=170, r=147;
  const sphere=(a,b)=>[Math.cos(a*rad)*Math.sin(b*rad),Math.sin(a*rad),Math.cos(a*rad)*Math.cos(b*rad)];
  const shores=(SP.MAPDATA?.world?.land||[]).map(ring=>Array.from({length:ring.length/2},(_,i)=>sphere(ring[i*2+1],ring[i*2])));
  const parallel=a=>Array.from({length:121},(_,i)=>sphere(a,i*3));
  const meridian=b=>Array.from({length:61},(_,i)=>sphere(i*3-90,b));
  const grid=[-60,-30,30,60].map(parallel).concat(Array.from({length:11},(_,i)=>meridian((i+1)*30)));
  const equator=parallel(0), greenwich=meridian(0);
  let row=parallel(lat), column=meridian(lon);
  const legend=[
    ["#f5c449",en?"Equator (0° latitude)":"Экватор (широта 0°)"],
    ["#fa7574",en?"Prime meridian (0°)":"Нулевой меридиан (0°)"],
    ["#6dcfb3",en?"Coastlines":"Береговые линии"],
    ["#9ab6dc",en?"Grid every 30°":"Сетка через 30°"],
    ["#c4b5ff",en?"Selected parallel":"Выбранная параллель"],
    ["#52e0fa",en?"Selected meridian":"Выбранный меридиан"]
  ];
  const ctl=SP.loop(box, (_,dt)=>{
    rot=(rot-10*dt)%360;
    const angle=Math.sign(lat)*Math.min(50,Math.abs(lat)*0.55)*rad;
    const cp=Math.cos(angle), sp=Math.sin(angle), cr=Math.cos(rot*rad), sr=Math.sin(rot*rad);
    const project=([a,b,d])=>{
      const z=d*cr+a*sr;
      return [cx+r*(a*cr-d*sr),cy-r*(b*cp-z*sp),b*sp+z*cp];
    };
    c.clearRect(0,0,c.W,c.H);
    const g=c.createRadialGradient(113,97,8,cx,cy,r);
    g.addColorStop(0,"#3575a7");g.addColorStop(0.9,"#1b436b");g.addColorStop(1,"#112f52");
    c.fillStyle=g;c.beginPath();c.arc(cx,cy,r,0,Math.PI*2);c.fill();
    const line=(pts,col,width)=>{
      c.strokeStyle=col;c.lineWidth=width;c.beginPath();let pen=false;
      for(const point of pts){
        const [x,y,z]=project(point);
        if(z<0){pen=false;continue;}
        if(pen)c.lineTo(x,y);else c.moveTo(x,y);
        pen=true;
      }
      c.stroke();
    };
    for(const coast of shores)line(coast,legend[2][0],1.3);
    for(const item of grid)line(item,"rgba(219,232,255,.55)",0.9);
    line(equator,legend[0][0],2.4);line(greenwich,legend[1][0],2.4);
    if(Math.abs(lat)<90){
      if(lat!==0)line(row,"#c4b5ff",2.5);
      if(lon!==0)line(column,"#52e0fa",2.5);
    }
    const [x,y,z]=project(sphere(lat,lon));
    if(z>=-1e-8){
      c.fillStyle="#e03131";c.beginPath();c.arc(x,y,6,0,Math.PI*2);c.fill();
      c.strokeStyle="#fff";c.lineWidth=2;c.stroke();
    }
    c.fillStyle="#eef4fa";c.beginPath();c.roundRect(343,35,288,270,16);c.fill();
    c.font="bold 14px Manrope";c.fillStyle="#142f49";
    c.fillText(en?"Reading the globe":"Как читать глобус",359,66,253);
    c.font="14px Manrope";
    for(const [i,[col,label]]of legend.entries()){
      if(i>=4&&(Math.abs(lat)===90||(i===4?lat:lon)===0))continue;
      c.fillStyle=col;
      c.fillRect(359,87+i*31,22,4);c.fillStyle="#1e3348";c.fillText(label,391,94+i*31,229);
    }
    c.font="bold 12px Manrope";c.fillStyle="#465a74";
    c.fillText(z>=-1e-8?(en?"Red dot · selected location":"Красная точка — выбранное место"):
      (en?"The point is on the far side":"Точка на обратной стороне"),359,286,256);
  });
  const play=el("button",{class:"wbtn"});
  const pause=p=>{
    ctl.pause(p);
    play.textContent=p?(en?"Rotate":"Вращать"):(en?"Pause":"Пауза");
  };
  const sel=el("div",{class:"wctrl",translate:"no"});
  const choose=(i,stop=true)=>{
    const [ru,name,a,b]=places[i];lat=a;lon=b;rot=b;row=parallel(a);column=meridian(b);
    const fmt=v=>Math.abs(v).toFixed(1).replace(".",en?".":",")+"°";
    const la=fmt(lat)+(lat===0?"":lat>0?(en?" N":" с. ш."):(en?" S":" ю. ш."));
    const lo=Math.abs(lat)===90?(en?"all meridians meet here":"здесь сходятся все меридианы"):
      fmt(lon)+(lon===0?"":lon>0?(en?" E":" в. д."):(en?" W":" з. д."));
    info.textContent=la+" · "+lo;
    cv.setAttribute("aria-label",(en?name:ru)+" · "+info.textContent);
    [...sel.children].forEach((btn,j)=>{btn.classList.toggle("on",i===j);btn.setAttribute("aria-pressed",String(i===j));});
    pause(stop);ctl.redraw();
  };
  places.forEach(([ru,name],i)=>sel.append(el("button",{class:"wbtn",text:en?name:ru,onclick:()=>choose(i)})));
  play.onclick=cv.onclick=()=>pause(!ctl.paused);
  cv.setAttribute("role","img");
  box.append(cv,info,sel,el("div",{class:"wctrl"},play));
  choose(0,matchMedia("(prefers-reduced-motion: reduce)").matches);
  return box;
};

/** Двоичный код: переключатели битов. */
SP.W.binary = function (o) {
  const en = SP.courseText.english;
  const box = SP.wbox(o.title || (en ? "Binary numbers · Toggle the bits" : "Двоичное число · переключай биты"));
  box.setAttribute("translate","no");
  const n = o.bits || 8, bits = Array(n).fill(0);
  const row = el("div", { class:"bits" }), val = el("div", { class:"bigval", role:"status" });
  const weights = bits.map((_,i) => 2 ** (n - 1 - i));
  const buttons = weights.map((w,i) => {
    const button = el("button",{type:"button","aria-label":(en ? "Bit with weight " : "Бит с весом ") + w,
      onclick:() => { bits[i] ^= 1; draw(); }});
    row.append(el("div",{class:"bit"},button,el("small",{text:w})));
    return button;
  });
  const draw = () => {
    bits.forEach((v,i) => {
      buttons[i].classList.toggle("one",!!v);
      buttons[i].textContent = v;
      buttons[i].setAttribute("aria-pressed",String(!!v));
    });
    const parts = weights.filter((_,i) => bits[i]);
    const d = parts.reduce((s,w) => s+w,0);
    val.replaceChildren(bits.join("")+"₂ = "+(parts.length > 1 ? parts.join(" + ")+" = " : ""),
      el("span",{style:{color:"var(--accent)"},text:d}),"₁₀");
    if (n === 8 && d >= 32 && d < 127) {
      const symbol = d === 32 ? (en ? "space" : "пробел") : "«" + String.fromCharCode(d) + "»";
      val.append(el("span",{style:{fontSize:"15px",color:"var(--muted)"},text:" (ASCII · "+symbol+")"}));
    }
  };
  box.append(el("p",{class:"whint",text:en
    ? "Each button changes a bit between 0 and 1. Add the values under the 1s. Can you make 5 using 4 and 1?"
    : "Кнопка меняет один бит с 0 на 1 и обратно. Сложи числа под единицами. Попробуй получить 5 с помощью 4 и 1."}), row, val);
  if (n===8) box.append(el("div",{class:"whint",text:en
    ? "The small numbers ₂ and ₁₀ show the base. For values from 32 to 126 you can also see the corresponding printable character in the ASCII table. Try 65."
    : "Индексы ₂ и ₁₀ обозначают основания систем счисления. Для чисел от 32 до 126 здесь показан и печатный символ из таблицы кодов ASCII. Проверь число 65."}));
  draw();
  return box;
};

/** Исполнитель «Робот»: составь программу из команд. o: {grid:["S..#","..#.","...F"]} */
SP.W.robot = function (o) {
  const en = SP.courseText.english;
  const box = SP.wbox(en ? "Robot · write a program that ends at ★" : "Робот · составь программу с финишем на ★");
  box.setAttribute("translate", "no");
  const G = o.grid || ["S...#", ".##..", "...#.", "#...F"];
  const W = G[0].length;
  const directions = [[0,-1,"↑","вверх","up"],[0,1,"↓","вниз","down"],[-1,0,"←","влево","left"],[1,0,"→","вправо","right"]];
  const name = i => directions[i][en ? 4 : 3];
  const grid = el("div", { class: "rgrid", style: { gridTemplateColumns: `repeat(${W}, 44px)` } });
  const commands = el("div", { class: "rprog" });
  const status = el("div", { class: "winfo", role:"status", "aria-live":"polite" });
  const tip = en ? "Each command moves the robot one square. Avoid walls and the edge of the grid. Run starts over. Step executes just one command." :
    "Одна команда перемещает робота на клетку. Обходи стены и оставайся в пределах поля. «Запуск» начинает с начала, «Шаг» выполняет одну команду.";
  const path = [], cells = [], program = [];
  let start, x, y, next = 0, running = false, done = false;
  G.forEach((row, j) => [...row].forEach((ch, i) => {
    if (ch === "S") start = [i,j];
    const c = el("div",{ class:"rcell"+(ch === "#" ? " wall" : ""), text:ch==="F" ? "★" : "" });
    grid.append(c); cells.push(c);
  }));
  function show(message, color) {
    status.textContent = message;
    status.style.color = color ? "var(--"+color+")" : "";
    status.style.fontWeight = color ? "bold" : "";
  }
  function draw(active = -1) {
    cells.forEach((c, i) => {
      c.classList.toggle("path", path.includes(i));
      c.textContent = i === y*W+x ? "🤖" : G[Math.floor(i/W)][i%W] === "F" ? "★" : "";
    });
    commands.replaceChildren(...program.map((d,i)=>el("span",{class:i===active?"now":"",text:name(d)})));
    if (!program.length) commands.append(el("small",{style:{color:"var(--muted)"},text:en?"No commands yet":"Команд пока нет"}));
    Array.from(buttons.children).forEach((b,i)=>{ b.disabled = running || (i>=4 && !program.length); });
  }
  function reset() {
    [x,y] = start; path.length = 0; next = 0; done = false;
    draw();
    show(program.length ? (en ? "Commands ready: " : "Команд в программе: ")+program.length : tip);
  }
  const position = () => en ? `Row ${y+1}, column ${x+1}.` : `Строка ${y+1}, столбец ${x+1}.`;
  function move() {
    const d = program[next], [dx,dy] = directions[d];
    const cell = G[y+dy]?.[x+dx];
    if (!cell || cell === "#") {
      done = true;
      show(en ? `Command ${next+1} (${name(d)}) would ${cell ? "hit a wall" : "leave the grid"}. ${position()}` :
        `Отказ. Команда ${next+1} «${name(d)}» ведёт ${cell ? "в стену" : "за край поля"}. ${position()}`, "bad");
      return;
    }
    path.push(y*W+x); x+=dx; y+=dy; next++;
    done = next === program.length;
    if (!done) show((en ? "Step " : "Шаг ")+next+". "+position());
    else if (cell === "F") show((en ? "Goal reached! Commands executed: " : "Цель достигнута! Выполнено команд: ")+next, "ok");
    else show(position()+(en?" The program must end at ★. Try editing the commands.":" Программа должна закончиться на ★. Исправь команды."));
  }
  async function run() {
    if (running || !program.length) return;
    running = true; reset();
    while (!done) {
      draw(next);
      await new Promise(resolve=>setTimeout(resolve,420));
      if (!box.isConnected) { running = false; return; }
      move();
    }
    running = false;
    draw(next < program.length ? next : -1);
  }
  function step() {
    if (running || !program.length) return;
    if (done) reset();
    const current = next;
    move(); draw(current);
  }
  const edit = fn => () => { if (!running) { fn(); reset(); } };
  const button = (text,onclick,extra) => el("button",{class:"wbtn",type:"button",text,onclick,...extra});
  const buttons = el("div", { class:"wctrl" }, directions.map((d,i)=>button(d[2]+" "+name(i),edit(()=>program.push(i)))),
    button("⌫",edit(()=>program.pop()),{"aria-label":en?"Remove last command":"Удалить последнюю команду"}),
    button(en?"▶ Run":"▶ Запуск",run,{class:"wbtn on"}),button(en?"Step":"Шаг",step),button(en?"Clear":"Очистить",edit(()=>program.length=0)));
  box.append(el("div",{class:"robot-wrap"},grid,el("div",null,el("b",{text:en?"Program":"Программа"}),commands,buttons)), status);
  reset();
  return box;
};

/** Визуализация сортировки пузырьком. */
SP.W.sortviz = function () {
  const en = SP.courseText.english;
  const box = SP.wbox(en ? "Bubble sort · one pair at a time" : "Сортировка пузырьком · одна пара за шаг");
  box.setAttribute("translate","no");
  const [cv,c] = SP.canvas(640,222);
  const info=el("div",{class:"winfo"}),description=el("div",{class:"whint"});
  const button=(label,fn)=>el("button",{class:"wbtn",type:"button",text:label,onclick:fn});
  const play=button("",()=>setPlaying(!running));
  const next=button(en?"Next pair":"Следующая пара",()=>{setPlaying(false);change(k+1);});
  const prev=button(en?"Previous pair":"Предыдущая пара",()=>{setPlaying(false);change(k-1);});
  const reset=button(en?"Shuffle":"Перемешать",()=>{setPlaying(false);init();change(0);});
  let steps=[],k=0,elapsed=0,running=false;
  function init() {
    const a=shuffle([1,2,3,4,5,6,7,8,9,10]);
    steps=[{array:a.slice(),pass:0,last:9}];
    for(let i=0;i<a.length-1;i++){
      const last=a.length-1-i;
      for(let j=0;j<last;j++){
        const x=a[j],y=a[j+1];
        if(x>y)[a[j],a[j+1]]=[y,x];
        steps.push({array:a.slice(),pass:i+1,last:j===last-1?last-1:last,j,x,y});
      }
    }
  }
  function change(index) {
    k=Math.max(0,Math.min(index,steps.length-1));elapsed=0;
    const {array,pass,last,j,x,y}=steps[k],done=k===steps.length-1;
    prev.disabled=k===0; next.disabled=done;
    if(done)setPlaying(false);
    c.clearRect(0,0,c.W,c.H);
    array.forEach((v,i)=>{
      const left=40+i*58,h=v*17;
      c.fillStyle=done||i>last?"#21704b":(i===j||i===j+1)?"#bb5a04":"#4c5fd5";
      c.fillRect(left,200-h,44,h);
      c.fillStyle="#fff"; c.font="800 14px Manrope"; c.textAlign="center"; c.fillText(v,left+22,195);
    });
    if(k>0) {
      c.fillStyle="#bb5a04";
      c.fillRect(40+j*58,205,102,4);
    }
    const label=en?"Comparison "+k+" of 45":"Сравнений "+k+" из 45";
    const op=k===0 ? (en?"Starting order. Compare from left to right.":"Исходный порядок. Сравнивай слева направо.") :
      (en?"Pass ":"Проход ")+pass+". "+x+(x>y?" > ":" < ")+y+(x>y?(en?" — swap.":" — меняем местами."):(en?" — keep this order.":" — порядок верный."));
    info.textContent=label+". "+op+(done?(en?" Sorted.":" Готово."):"");
    description.textContent=en?"The line marks the pair just compared. Green bars are in their final positions.":"Черта отмечает только что проверенную пару. Зелёные столбики уже на своих местах.";
    cv.setAttribute("aria-label",array.join(", ")+". "+info.textContent);
    play.textContent=running?(en?"Pause":"Пауза"):done?(en?"Replay":"Сначала"):(en?"Play":"Запустить");
  }
  function setPlaying(on) {
    running=on;
    if(running && k===steps.length-1)change(0);
    playback.pause(!running);
    play.textContent=running?(en?"Pause":"Пауза"):(en?"Play":"Запустить");
  }
  init();
  const playback=SP.loop(box,(_,dt)=>{
    if(!running)return;
    elapsed+=dt;
    if(elapsed>=0.85) change(k+1);
  });
  box.append(cv,info,el("div",{class:"wctrl"},prev,play,next,reset),description);
  cv.addEventListener("click",()=>setPlaying(!running));
  cv.style.cursor="pointer";
  change(0);
  setPlaying(true);
  return box;
};

/** Логические элементы: И, ИЛИ, НЕ. */
SP.W.logic = function (o) {
  const en=SP.courseText.english;
  const box=SP.wbox(en ? "Logic · change inputs A and B" : "Логика · переключай значения A и B");
  box.setAttribute("translate","no");
  let A=1,B=0;
  const view=el("div",{class:"logic-results","aria-live":"polite"});
  function row(name,sym,val,desc) {
    return el("div",{style:{display:"flex",alignItems:"center",gap:"12px",padding:"8px 0",borderBottom:"1px dashed var(--line)",flexWrap:"wrap"}},
      el("b",{style:{width:"126px"},text:name}),el("span",{class:"mono",text:sym}),
      el("span",{style:{flex:"1 1 152px",color:"var(--muted)",fontSize:"14px"},text:desc}),
      el("strong",{style:{width:"46px",height:"34px",borderRadius:"9px",display:"grid",placeItems:"center",color:"#fff",background:val?"var(--ok)":"var(--bad)"},text:String(val)}));
  }
  function draw() {
    for(const [b,key,v] of [[ba,"A",A],[bb,"B",B]]) {
      b.textContent=key+" = "+v;
      b.classList.toggle("on",!!v);
      b.setAttribute("aria-pressed",String(!!v));
    }
    view.replaceChildren(
      row(en?"AND":"И (AND)",A+" ∧ "+B,A&B,en?"True only if both inputs are true.":"Истина, только если оба входа истинны."),
      row(en?"OR":"ИЛИ (OR)",A+" ∨ "+B,A|B,en?"True if at least one input is true.":"Истина, если хотя бы один вход равен 1."),
      row(en?"NOT A":"НЕ A (NOT)","¬"+A,1-A,en?"Reverses the value of A.":"Меняет значение A на противоположное."),
      row(en?"Exclusive OR":"Исключающее ИЛИ",A+" ⊕ "+B,A^B,en?"True if the inputs differ.":"Истина, если значения входов разные.")
    );
    if(o.extended) view.append(
      row(en?"Implication":"Импликация",A+" → "+B,(1-A)|B,en?"False only if A is true and B is false.":"Ложь только при A = 1 и B = 0."),
      row(en?"Equivalence":"Эквиваленция",A+" ≡ "+B,Number(A===B),en?"True when the inputs agree.":"Истина, когда значения входов совпадают.")
    );
  }
  const ba=el("button",{class:"wbtn",type:"button",onclick:()=>{A^=1;draw();}});
  const bb=el("button",{class:"wbtn",type:"button",onclick:()=>{B^=1;draw();}});
  box.append(el("div",{class:"wctrl",style:{marginTop:0,marginBottom:"8px"}},ba,bb),view);
  draw();
  return box;
};

/** Пиксельная картинка: рисуй и смотри код. */
SP.W.pixels = function (o) {
  const en = SP.courseText.english;
  const box = SP.wbox(o.title || (en ? "Pixel grid · Draw your own picture" : "Сетка пикселей · создай свой рисунок"));
  box.setAttribute("translate","no");
  const N=8;
  const smile=["00111100","01000010","10100101","10000001","10100101","10011001","01000010","00111100"].join("").split("").map(Number);
  const px = smile.slice();
  const grid = el("div",{class:"pixel-grid",role:"group","aria-label":en?"Pixel editor":"Редактор пикселей",
    style:{display:"grid",gridTemplateColumns:"repeat(8, 32px)",gap:"2px",touchAction:"none"}});
  const code = el("div",{class:"mono pixel-data",style:{whiteSpace:"pre",lineHeight:1.5,fontSize:"16px",padding:"10px",display:"block"}});
  function draw() {
    cells.forEach((c,i) => {
      c.style.backgroundColor = px[i] ? "#000" : "#fff";
      c.setAttribute("aria-pressed",String(!!px[i]));
    });
    code.textContent = Array.from({length:N},(_,r)=>px.slice(r*N,(r+1)*N).join("")).join("\n");
  }
  let current=0, pointer=null, paint=0;
  function activate(i) {
    cells[current].tabIndex=-1;
    current=i;
    cells[i].tabIndex=0;
    cells[i].focus({preventScroll:true});
  }
  function move(e,i) {
    const x=i%N, y=Math.floor(i/N);
    const next={ArrowLeft:x>0?i-1:i,ArrowRight:x<N-1?i+1:i,ArrowUp:y>0?i-N:i,ArrowDown:y<N-1?i+N:i}[e.key];
    if (next!=null) { e.preventDefault(); activate(next); }
  }
  const cells=px.map((_,i)=>{
    const row=1+Math.floor(i/N),col=1+i%N;
    const c=el("button",{type:"button",tabindex:i===0?0:-1,
      "aria-label":(en ? "Row "+row+", column "+col : "Строка "+row+", столбец "+col),
      style:{width:"32px",height:"32px",padding:0,borderRadius:"4px",cursor:"pointer",border:"1px solid #8794a2"},
      onkeydown:e=>move(e,i),
      onclick:e=>{if(e.detail===0){px[i]^=1;draw();}},
      onpointerdown:e=>{
        if(e.button!==0 || !e.isPrimary || pointer!==null)return;
        e.preventDefault();
        pointer=e.pointerId;
        grid.setPointerCapture(pointer);
        activate(i);
        paint=1-px[i];
        px[i]=paint;
        draw();
      }});
    grid.append(c);
    return c;
  });
  grid.addEventListener("pointermove",e=>{
    if (e.pointerId!==pointer) return;
    const i=cells.indexOf(document.elementFromPoint(e.clientX,e.clientY));
    if(i>=0 && px[i]!==paint){px[i]=paint;draw();}
  });
  const release=e=>{if(e.pointerId===pointer)pointer=null;};
  for(const name of ["pointerup","pointercancel","lostpointercapture"])grid.addEventListener(name,release);
  const hint = en
    ? "Drag over the grid, or use the arrow keys and Space. Black pixels are 1 and white pixels are 0. Read from left to right, one row at a time."
    : "Проводи по полю мышью или используй стрелки и пробел. Чёрный пиксель — 1, белый — 0. Читай код построчно, слева направо.";
  box.append(el("p",{class:"whint",text:hint}),
    el("div",{style:{display:"flex",gap:"24px",flexWrap:"wrap",alignItems:"center"}}, grid,
      el("div",null,el("b",{text:en?"Binary pixel data":"Код пикселей"}),code)),
    el("div",{class:"wctrl"},
      el("button",{type:"button",class:"wbtn",text:en?"Clear grid":"Очистить",onclick:()=>{px.fill(0);draw();}}),
      el("button",{type:"button",class:"wbtn",text:en?"Restore picture":"Вернуть рисунок",onclick:()=>{px.splice(0,px.length,...smile);draw();}})),
    el("div",{class:"whint",text:en
      ? "1 bit per pixel. The raw pixel data take 8 × 8 × 1 = 64 bits, or 8 bytes. A file may also store a header and a palette."
      : "На пиксель отведён 1 бит. Несжатые данные пикселей занимают 8 × 8 × 1 = 64 бита, или 8 байт. В файле могут храниться ещё заголовок и палитра."}));
  draw();
  return box;
};
