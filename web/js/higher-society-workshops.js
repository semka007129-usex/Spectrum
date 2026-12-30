"use strict";
// Short experiments for economics, humanities and population studies.
// A lesson carries only its key. Build interactive controls when it is opened.
(() => {
  const {tr} = SP.higher;
  const local = pair => pair.includes("|") ? tr(...pair.split("|")) : pair;
  const fmt = n => n.toLocaleString(SP.i18n.locale, {maximumFractionDigits: 2});
  const activities = new Map();
  const div = (cls, ...kids) => el("div", {class: cls}, ...kids);
  const buttons = () => div("u-choices");
  const button = (label, action) => el("button", {type:"button", class:"btn small", onclick: action, text:local(label)});
  const status = () => el("div", {class:"u-result", role:"status", "aria-atomic":"true"});
  const colors = ["#087e96", "#7352bf", "#b65327", "#467634"];
  function panel(title, prompt, ...parts) {
    const box = SP.wbox(local(title), div("whint", local(prompt)), ...parts);
    box.classList.add("u-lab");
    return box;
  }
  function bars(rows) {
    const max = Math.max(1, ...rows.map(row => row[1]));
    return rows.map(([name, value], i) => el("div", {style:{marginTop:"12px"}},
      el("div", {style:{display:"flex", gap:"12px", justifyContent:"space-between", fontSize:"15px"}},
        el("span", {text:local(name)}), el("b", {text:fmt(value)})),
      el("div", {"aria-hidden":"true", style:{background:"var(--line)", borderRadius:"6px", marginTop:"4px"}},
        el("div", {style:{width:(100*value/max)+"%", height:"10px", background:colors[i%4], borderRadius:"6px"}}))));
  }
  // All inputs are integer steps. Exact fractions are kept until display.
  function balance(key, title, prompt, ranges, solve) {
    activities.set(key, () => {
      const chart = div(""), controls = div("u-controls"), out = status();
      const sliders = [];
      function update() {
        const [rows, message] = solve(...sliders.map(slider => +slider.value));
        chart.replaceChildren(...bars(rows));
        out.textContent = message;
      }
      for (const [label, min, max, initial, step = 1] of ranges) {
        const read = el("output", {text:fmt(initial)});
        const slider = el("input", {type:"range", min, max, step, value:initial, "aria-label":local(label),
          oninput: () => { read.textContent = fmt(+slider.value); update(); }});
        sliders.push(slider);
        controls.append(el("label", null, local(label), read, slider));
      }
      const box = panel(title, prompt, chart, el("div", {style:{marginTop:"18px"}}, controls), out);
      update();
      return box;
    });
  }

  balance("55.9", "Две бригады|Two crews",
    "Первая собрала 120 деталей за 20 человеко-часов. Добейся того же выпуска в час у второй при другом объёме.|The first made 120 parts in 20 person-hours. Match its hourly output with a different total.",
    [["Детали|Parts",30,180,90,6],["Человеко-часы|Person-hours",5,30,18]], (n,h) => [
      [["A",6],["B",n/h]], n+" ÷ "+h+" = "+fmt(n/h)+" · "+tr("деталей за человеко-час","parts per person-hour")+
      (n===6*h ? tr(". Производительность совпала.",". Productivity matches.") : "")
    ]);
  balance("56.25", "Места на пароме|Ferry places",
    "При цене 10 спрос и предложение равны 60. Снизь предельную цену и посмотри, сколько мест не хватает.|At price 10 supply and demand both equal 60. Lower the cap to see how many places are missing.",
    [["Предел цены|Price cap",2,10,7]], p => [
      [["Спрос|Demand",100-4*p],["Предложение|Supply",20+4*p]],
      tr("Не хватает мест","Shortage")+" · "+(80-8*p)+"   (100 − 4P) − (20 + 4P)"
    ]);
  balance("57.11", "Покупательная способность|Purchasing power",
    "Год назад доход был 1000. Найди сочетание, при котором денежный доход вырос, а купить можно меньше.|Last year income was 1000. Make money income grow while buying power falls.",
    [["Рост дохода, %|Income growth, %",0,30,10],["Рост цен, %|Price growth, %",0,30,15]], (g,p) => {
      const money = 1000+10*g, real = money/(1+p/100);
      return [[["Год назад|Last year",1000],["Сейчас|Today",money],["В прежних ценах|At old prices",real]],
        fmt(money)+" ÷ "+fmt(1+p/100)+" = "+fmt(real)+" · "+tr("изменение в прежних ценах","change at old prices")+" "+fmt(real-1000)];
    });
  balance("58.21", "Два прихода на склад|Two deliveries",
    "Первые пять книг обошлись по 12, следующие пять по 20. Изменяй число проданных книг и найди границу первой партии.|The first five books cost 12 each and the next five cost 20 each. Sell books to find the batch boundary.",
    [["Продано|Sold",0,10,4]], n => {
      const a = Math.min(n,5), b = n-a, cost = 12*a+20*b;
      return [[["Списано по ФИФО|FIFO cost of sales",cost],["Остаток в деньгах|Inventory value",160-cost]],
        a+" × 12 + "+b+" × 20 = "+cost+". "+tr("Вместе с остатком всегда 160.","Cost plus remaining stock always totals 160.")];
    });
  balance("59.13", "Шесть платежей|Six payments",
    "В модели каждый месяц возвращают 100 из 600 основного долга и проценты на остаток до платежа. Комиссий нет.|Each month repays 100 of an initial 600 plus interest on the opening balance. No fees.",
    [["Номер месяца|Month",1,6,2],["Ставка в месяц, %|Monthly rate, %",0,5,2]], (m,r) => {
      const start = 700-100*m, fee = start*r/100;
      return [[["До платежа|Opening principal",start],["После платежа|Closing principal",start-100]],
        tr("Проценты","Interest")+" · "+start+" × "+r+"% = "+fee+". "+tr("Платёж","Payment")+" · 100 + "+fee+" = "+(100+fee)];
    });
  balance("60.16", "Выбор подрядчика|Choosing a contractor",
    "Оценки качества и скорости из 10 у А равны 9 и 5, у Б равны 6 и 8. Меняй вес качества. Остальное приходится на скорость.|Quality and speed scores out of 10 are 9 and 5 for A, 6 and 8 for B. Assign quality a weight and leave the rest for speed.",
    [["Вес качества, %|Quality weight, %",0,100,30,5]], w => [
      [["A",5+4*w/100],["B",8-2*w/100]],
      tr("Вес скорости","Speed weight")+" · "+(100-w)+"%. "+(w===50 ? tr("Оценки равны.","A tie.") : tr("Лидирует ","Leader ")+(w>50?"A":"B"))
    ]);
  balance("61.19", "На кассе|At checkout",
    "Цену 100 дважды снижают. Попробуй получить ровно 40% общей скидки, используя два снижения.|A price of 100 is reduced twice. Find a combined discount of exactly 40% using both reductions.",
    [["Скидка 1, %|Discount 1, %",5,50,20,5],["Скидка 2, %|Discount 2, %",5,50,10,5]], (a,b) => {
      const final = (100-a)*(100-b)/100;
      return [[["Исходная цена|Original price",100],["После первой скидки|After first discount",100-a],["К оплате|Price due",final]],
        tr("Общая скидка","Combined discount")+" · "+fmt(100-final)+"%. "+tr("Второй процент от суммы ","The second rate applies to ")+(100-a)+"."];
    });
  balance("62.24", "Запас времени стартапа|Startup runway",
    "В кассе 1200. Сравни поступления и расходы за месяц. Найди режим, в котором резерв перестанет сокращаться.|Cash starts at 1200. Adjust monthly receipts and payments until reserves stop shrinking.",
    [["Поступает|Receipts",0,600,200,50],["Уходит|Payments",100,600,400,50]], (a,b) => [
      [["Поступления|Receipts",a],["Расходы|Payments",b]],
      b>a ? "1200 ÷ "+(b-a)+" = "+fmt(1200/(b-a))+" "+tr("мес. при постоянном оттоке.","months at steady net outflow.") :
        tr("В этой модели резерв не убывает. Чистый поток ","Reserves hold in this model. Net flow ")+(a-b)+"."
    ]);
  balance("63.25", "Сто заказов|One hundred orders",
    "Двадцать опоздали. Часть неполных заказов тоже опоздала. Как меняется результат, когда нарушения пересекаются?|Twenty arrived late. Some incomplete orders were late as well. What changes when failures overlap?",
    [["Неполные|Incomplete",10,40,15],["Оба нарушения|Both issues",0,10,5]], (n,both) => [
      [["Только поздние|Late only",20-both],["Только неполные|Incomplete only",n-both],["С обеими проблемами|Both",both],["В срок и полностью|On time in full",80-n+both]],
      "OTIF = (100 − 20 − "+n+" + "+both+") / 100 = "+(80-n+both)+"%"
    ]);
  balance("64.29", "Сравнение двух магазинов|Two-store comparison",
    "До изменения витрины продавали 50 и 40 товаров. Витрину изменили только в A. Подстрой продажи после изменения и обнули разность разностей.|Stores sold 50 and 40 items before A changed its window display. Set later sales so the difference in differences vanishes.",
    [["После в A|A after",30,90,68],["После в B|B after",30,90,45]], (a,b) => [
      [["A · "+tr("до","before"),50],["A · "+tr("после","after"),a],["B · "+tr("до","before"),40],["B · "+tr("после","after"),b]],
      "("+a+" − 50) − ("+b+" − 40) = "+(a-b-10)+". "+tr("Причинный вывод требует дополнительных предпосылок, включая параллельность трендов.","Causal interpretation needs further assumptions, including parallel trends.")
    ]);
  balance("65.14", "Открытие выставки|Opening an exhibition",
    "Печать и монтаж идут параллельно с первого дня. После обеих работ нужен день приёмки. Меняй сроки и следи за резервом.|Printing and installation run in parallel from day one. Acceptance takes a day after both finish. Watch the slack change.",
    [["Печать, дни|Print days",1,14,5],["Монтаж, дни|Installation days",1,14,8]], (a,b) => {
      const end = Math.max(a,b);
      return [[["Печать|Printing",a],["Монтаж|Installation",b],["До открытия с приёмкой|Time including acceptance",end+1]],
        tr("Резерв в днях. Печать ","Slack in days. Printing ")+(end-a)+tr(", монтаж ",", installation ")+(end-b)+"."];
    });
  balance("66.29", "Цена выпавших сделок|Foregone trades",
    "Линейная модель без внешних эффектов. До налога заключали 100 сделок. Каждый пункт условного налога уменьшает объём на две сделки.|Linear model without externalities. From 100 trades before tax, each unit of fictional tax removes two trades.",
    [["Налог на сделку|Tax per trade",0,50,15]], t => [
      [["Поступления|Revenue",t*(100-2*t)],["Безвозвратная потеря|Deadweight loss",t*t]],
      tr("Осталось сделок ","Trades left ")+(100-2*t)+". "+tr("Площадь треугольника","Triangle area")+" · "+t+" × "+2*t+" ÷ 2 = "+t*t
    ]);


  balance("97.22", "Одинаковый тест, разные группы|Same test, different groups",
    "Вымышленные данные для 1000 человек. Из каждых 100 с состоянием тест выявляет 90. Из каждых 100 без него у 10 результат ложноположительный. Меняй состав группы.|Fictional group of 1000. The test identifies 90 of every 100 with the condition and gives false positives for 10 of every 100 without it. Change the group mix.",
    [["С состоянием, %|With condition, %",1,99,10]], p => {
      const tp = 9*p, fp = 100-p;
      return [[["Истинно положительные|True positives",tp],["Ложноположительные|False positives",fp]],
        tr("Среди всех положительных подтверждено ","Confirmed among positive results ")+tp+" / "+(tp+fp)+" = "+fmt(100*tp/(tp+fp))+"%."];
    });
  balance("98.13", "Что скрыло среднее?|What did the average hide?",
    "В двух районах живут 1000 человек. До остановки за десять минут доходят 90% жителей A и 50% жителей B. Измени численность районов, сохранив проценты.|Two districts have 1000 residents together. A stop is within ten minutes for 90% of A and 50% of B. Change population shares with local rates fixed.",
    [["Жители A|Residents in A",100,900,500,50]], a => {
      const covered = a*9/10+(1000-a)/2;
      return [[["A, %",90],["B, %",50],[tr("Весь город","Entire city")+", %",covered/10]],
        fmt(covered)+" / 1000 = "+fmt(covered/10)+"%. "+tr("Разрыв между районами по-прежнему 40 процентных пунктов.","The district gap remains 40 percentage points.")];
    });

  // Toggle several features independently and redraw only the diagram and result.
  function switches(key, title, prompt, labels, initial, calculate) {
    activities.set(key, () => {
      const controls = buttons(), chart = div(""), out = status(), selected = initial.slice();
      function show() {
        Array.from(controls.children).forEach((btn, i) => {
          btn.classList.toggle("primary", selected[i]);
          btn.setAttribute("aria-pressed", String(selected[i]));
        });
        const [nodes, msg] = calculate(...selected);
        chart.replaceChildren(...nodes);
        out.textContent = msg;
      }
      labels.forEach((s,i) => controls.append(button(s, () => { selected[i] = !selected[i]; show(); })));
      const box = panel(title, prompt, controls, chart, out);
      show();
      return box;
    });
  }
  switches("68.20", "Таблица двух сигналов|Two-input truth table",
    "Переключай P и Q. Найди строку, в которой импликация P → Q ложна.|Toggle P and Q. Locate the row in which P → Q is false.",
    ["P", "Q"], [false,false], (p,q) => {
      const code = 2*Number(p)+Number(q);
      const table = el("table", {class:"t"},
        el("thead",null,el("tr",null,["P","Q","P ∧ Q","P ∨ Q","P → Q"].map(h=>el("th",{text:h})))),
        el("tbody",null,[[0,0],[0,1],[1,0],[1,1]].map(([x,y],i) =>
          el("tr",null,[x,y,x&&y,x||y,Number(!x||y)].map(v=>el("td",{
            style:i===code ? {background:"#d3f4ed", color:"#124b46", fontWeight:"800"} : {}, text:v}))))));
      return [[div("table-wrap",table)], "P = "+Number(p)+", Q = "+Number(q)+" · "+
        (p&&!q ? tr("Условие выполнено, следствие ложно.","The condition holds but the consequence is false.") :
          tr("В этой строке импликация истинна.","The implication is true in this row."))];
    });

  function picture() {
    return svgEl("svg",{viewBox:"0 0 540 170","aria-hidden":"true"});
  }
  activities.set("69.12", () => {
    const svg = svgEl("svg", {viewBox:"0 0 460 284", role:"img",
      "aria-label":tr("В центре силуэт вазы. Слева и справа те же контуры образуют два лица в профиль.",
        "The outline of a central vase also forms two faces in profile on either side.")});
    svg.style.cursor = "default";
    const middle = svgEl("rect", {width:460,height:284});
    const edge = "M0 0 H148 Q167 18 174 47 Q177 58 175 66 C172 74 163 82 166 89 "+
      "L192 125 Q196 133 188 135 L176 138 Q174 141 179 149 Q184 155 174 159 "+
      "L167 160 Q179 162 178 168 Q178 172 171 176 Q165 181 170 190 "+
      "C177 209 160 219 142 218 C119 216 110 226 110 240 Q110 262 152 284 H0 Z";
    const left = svgEl("path", {d:edge}), right = svgEl("path", {d:edge, transform:"translate(460 0) scale(-1 1)"});
    svg.append(middle, left, right);
    const controls = buttons(), out = status();
    const choices = [
      ["Без подсказки|No hint", "#fff", "#223247",
        "Попробуй перевести внимание с центра на края, не меняя рисунок.|Try shifting attention from the centre to the sides without changing the picture."],
      ["Центр|Centre", "#116e85", "#ecf6f7",
        "Проследи края вазы от широкого горлышка до основания.|Trace the vase from its broad rim to its base."],
      ["Края|Sides", "#ecf6f7", "#116e85",
        "Найди на каждом профиле нос, губы и подбородок. Обе границы остались на месте.|Find each nose, lips and chin. Neither boundary has moved."]
    ];
    function show(i) {
      const [,vase,faces,msg] = choices[i];
      middle.setAttribute("fill",vase);
      left.setAttribute("fill",faces);
      right.setAttribute("fill",faces);
      Array.from(controls.children).forEach((btn,j) => {
        btn.classList.toggle("primary", i===j);
        btn.setAttribute("aria-pressed", String(i===j));
      });
      out.textContent = local(msg);
    }
    choices.forEach(([label],i) => controls.append(button(label,()=>show(i))));
    show(0);
    return panel("Один контур, два прочтения|One outline, two perceptions",
      "Что ты замечаешь первым? Обрати внимание на белую область, затем на два тёмных силуэта. Для подсказки выбери область внизу.|What do you notice first? Look at the white area and then at the two dark silhouettes. Choose an area below for a hint.",
      div("u-canvas",svg),controls,out);
  });

  activities.set("69.13", () => {
    const field = div("u-canvas"), out = status();
    const label = tr("Промежуток внутри пар","Within-pair spacing");
    const slider = el("input", {type:"range", min:12,max:136,value:28,step:4,"aria-label":label});
    const read = el("output");
    const box = panel("Как глаз объединяет точки|How the eye groups dots",
      "Цвет и размер точек не меняются. Перемещай ползунок. Когда три пары перестают выделяться?|Color and size stay fixed. Move the slider. When do the three pairs stop standing out?",
      field, div("u-controls", el("label",null,label,read,slider)), out);
    function show() {
      const gap = +slider.value, svg = picture();
      read.textContent = String(gap);
      for (let x of [110,270,430]) for (let side of [-1,1]) {
        svg.append(svgEl("circle", {cx:x+side*gap/2,cy:85,r:5,fill:"#5335af"}));
      }
      field.replaceChildren(svg);
      out.textContent = tr("Расстояния между центрами","Distances between centers")+" · "+
        [gap,160-gap,gap,160-gap,gap].join("   /   ")+(gap===80 ? tr(". Все равны.",". All equal.") : "");
    }
    slider.addEventListener("input", show);
    show();
    return box;
  });

  switches("70.14","Два круга знакомств|Two circles of friends",
    "Внутри каждой тройки знакомы все. Добавляй связи между группами. Может ли новость от A дойти до F через знакомых?|Each trio is fully connected. Add links between groups. Can news from A reach F through acquaintances?",
    ["C — D","A — E","B — F"], [false,false,false], (...flags) => {
      const svg = picture(), pos = [[60,85],[160,32],[160,138],[380,138],[380,32],[480,85]];
      function edge(a,b,color) {
        svg.append(svgEl("line",{x1:pos[a][0],y1:pos[a][1],x2:pos[b][0],y2:pos[b][1],stroke:color,"stroke-width":4}));
      }
      [[0,1],[1,2],[2,0],[3,4],[4,5],[5,3]].forEach(([a,b])=>edge(a,b,"#62859c"));
      [[2,3],[0,4],[1,5]].forEach(([a,b],i)=>{if(flags[i]) edge(a,b,"#c15815");});
      pos.forEach(([cx,cy],i)=>{
        svg.append(svgEl("circle",{cx,cy,r:19,fill:i<3?"#087e96":"#7352bf"}));
        const text = svgEl("text",{x:cx,y:cy+7,"text-anchor":"middle",fill:"#fff","font-size":"20"});
        text.textContent = "ABCDEF"[i];
        svg.append(text);
      });
      const n = flags.filter(Boolean).length;
      return [[div("u-canvas",svg)], tr("Всего связей ","Total links ")+(6+n)+". "+
        (n ? tr("Теперь связаны все шестеро.","All six are connected now.") : tr("Между тройками пути нет.","No path connects the two groups."))];
    });
  switches("71.22", "Совет из ста мест|A council of 100",
    "Собери большинство из партий A, B, C и D. Затем убери одну партию и проверь, сохранится ли большинство.|Build a majority from parties A, B, C and D. Remove one party and see whether the majority survives.",
    ["A · 38","B · 27","C · 21","D · 14"], [true,false,false,false], (...flags) => {
      const seats = [38,27,21,14], total = seats.reduce((sum,n,i)=>sum+(flags[i]?n:0),0);
      const svg = picture();
      let j=0;
      seats.forEach((n,i)=>{
        for(let k=0;k<n;k++,j++) svg.append(svgEl("circle",{cx:23+26*(j%20),cy:25+30*Math.floor(j/20),r:10,fill:flags[i]?colors[i]:"#ced8e2"}));
      });
      return [[div("u-canvas",svg)], total+" / 100 · "+(total>=51 ? tr("Большинство собрано.","Majority achieved.") :
        tr("До большинства не хватает ","Seats still needed ")+(51-total)+".")];
    });


  // A date dial with archival landmarks. The learner estimates each date
  // before seeing the gap to a named historical anchor.
  function timeline(key, title, first, last, start, events) {
    activities.set(key, () => {
      const strip = buttons(), dial = el("input",{type:"range",min:first,max:last,step:1,value:start,
        "aria-label":tr("Выбрать год","Select year")});
      const year = el("output"), out = status(), field = div("u-canvas");
      const check = button("Сверить дату|Check date", reveal);
      const next = button("Дальше|Next", () => select((active+1)%events.length));
      const controls = div("u-choices",check,next);
      let active = 0;
      function draw(revealed=false) {
        const svg = picture(), x = date => 36 + (date-first)*468/(last-first);
        svg.append(svgEl("line",{x1:36,x2:504,y1:84,y2:84,stroke:"#88a1b3","stroke-width":4}));
        function mark(d,y,color) {
          const label = svgEl("text",{x:x(d),y,"text-anchor":"middle",fill:color,"font-size":19});
          label.textContent = d;
          svg.append(svgEl("line",{x1:x(d),x2:x(d),y1:84,y2:y>84?y-20:y+6,stroke:color,"stroke-width":2}),
            svgEl("circle",{cx:x(d),cy:84,r:6,fill:color}),label);
        }
        mark(first,118,"#46647b");
        mark(last,118,"#46647b");
        mark(+dial.value,40,"#6438b4");
        if(revealed) mark(events[active][0],151,"#087e71");
        field.replaceChildren(svg);
        year.textContent = dial.value;
      }
      function select(i) {
        active = i;
        Array.from(strip.children).forEach((btn,j)=>{
          btn.classList.toggle("primary",i===j);
          btn.setAttribute("aria-pressed",String(i===j));
        });
        draw();
        out.textContent = local(events[i][1])+" · "+tr("Выбери год.","Choose a year.");
      }
      function reveal() {
        const [date, event, context] = events[active], diff = Math.abs(+dial.value-date);
        draw(true);
        out.textContent = date+" · "+local(event)+". "+(diff ? tr("Расхождение в годах ","Difference in years ")+diff+". " :
          tr("Точное попадание! ","Exactly right! "))+local(context);
      }
      events.forEach(([,name],i)=>strip.append(button(name,()=>select(i))));
      dial.addEventListener("input",()=>select(active));
      const box = panel(title, "Выбери событие и поставь метку на шкалу. Стрелки на клавиатуре сдвигают её на год.|Choose an event and place a marker on the line. Arrow keys move it one year.",
        strip,field,div("u-controls",el("label",null,tr("Твоя дата","Your date"),year,dial)),controls,out);
      select(0);
      return box;
    });
  }
  timeline("73.14","Между Доном и Угрой|Between the Don and the Ugra",1350,1510,1400,[
    [1380,"Куликовская битва|Battle of Kulikovo","До Угры оставался век.|The Ugra standoff was still a century away."],
    [1382,"Поход Тохтамыша на Москву|Tokhtamysh attacks Moscow","Прошло два года после победы над Мамаем.|Two years had passed since Mamai’s defeat."],
    [1478,"Присоединение Новгорода|Annexation of Novgorod","Московское государство расширилось за два года до стояния на Угре.|Moscow expanded two years before the Ugra standoff."],
    [1480,"Стояние на Угре|Stand on the Ugra","Отступление Ахмата связывают с концом зависимости Москвы от Орды.|Akhmat’s retreat marks the end of Moscow’s dependence on the Horde."],
    [1497,"Судебник Ивана III|Ivan III’s law code","После Угры прошло 17 лет.|Seventeen years had passed since the Ugra standoff."]
  ]);
  timeline("74.30","Повороты XX века|Turning points of the 20th century",1900,1960,1925,[
    [1914,"Начало Первой мировой|World War I begins","28 июня в Сараеве убили эрцгерцога Франца Фердинанда. В ходе Июльского кризиса 28 июля Австро-Венгрия объявила войну Сербии.|Archduke Franz Ferdinand was assassinated in Sarajevo on 28 June. During the July Crisis, Austria-Hungary declared war on Serbia on 28 July."],
    [1918,"Перемирие с Германией|Armistice with Germany","В ноябре прекратились бои на Западном фронте.|Fighting on the Western Front ceased in November."],
    [1939,"Вторжение в Польшу|Invasion of Poland","Нападение нацистской Германии 1 сентября обычно считают началом Второй мировой войны.|Nazi Germany’s invasion on September 1 conventionally marks the start of World War II."],
    [1945,"Создание ООН|United Nations founded","Устав подписан в июне, вступил в силу в октябре.|The Charter was signed in June and took effect in October."],
    [1947,"Раздел Британской Индии|Partition of British India","В августе появились независимые Индия и Пакистан.|India and Pakistan gained independence in August."]
  ]);

  // In each case two independent choices change the conclusion.
  // Read the four outcomes by row, then by column.
  function scenario(key, title, scenario, rows, columns, outcomes, {photo, chooseRuleFirst=false}={}) {
    activities.set(key, () => {
      let row=chooseRuleFirst ? -1 : 0, col=row;
      const out = status(), first = buttons(), second = buttons();
      const compareHint = div("whint",tr("Измени один выбор, оставив второй прежним. Что изменилось в выводе?","Change one choice while holding the other fixed. What changes in the conclusion?"));
      const caption = photo && el("figcaption", {style:{marginTop:"7px", textAlign:"center", fontSize:"1rem"}});
      const illustration = photo && el("figure", {style:{margin:"12px 0"}},
        el("img", {src:photo.src, alt:local(photo.alt), width:1100, height:488,
          style:{display:"block", width:"100%", maxWidth:"620px", height:"auto", margin:"0 auto", borderRadius:"10px"}}),
        caption);
      const update = () => {
        for (const [group, index] of [[first,row],[second,col]]) {
          Array.from(group.children).forEach((btn,i)=>{
            btn.classList.toggle("primary",i===index);
            btn.setAttribute("aria-pressed",String(i===index));
          });
        }
        if (chooseRuleFirst) {
          second.style.display = row<0 ? "none" : "";
          compareHint.hidden = col<0;
          if (row<0 || col<0) {
            out.textContent = row<0
              ? tr("Какое правило ты примешь, пока не знаешь своей роли?", "Which rule will you accept before you know your role?")
              : tr("Теперь примерь по очереди обе роли.", "Now try each role in turn.");
            return;
          }
        }
        if (caption) caption.textContent = local(rows[row])+" · "+local(columns[col]);
        out.textContent = local(outcomes[row*2+col]);
      };
      rows.forEach((s,i)=>first.append(button(s,()=>{row=i;update();})));
      columns.forEach((s,i)=>second.append(button(s,()=>{col=i;update();})));
      const box=panel(title,scenario,illustration,first,second,out,compareHint);
      update();
      return box;
    });
  }
  scenario("67.8","Диалог о щедрости|A dialogue on generosity",
    "Выбери определение щедрости и испытай его на поступке. Мотив и размер дара могут расходиться.|Choose a definition of generosity and test it against an act. Motive and size can diverge.",
    ["Важен размер дара|Size matters","Важно желание помочь|Desire to help matters"],
    ["Большой дар ради славы|Large gift for fame","Малая помощь из сочувствия|Small gift from compassion"],[
      "Критерий выполнен. Но назовём ли мы щедрым того, кто хотел только известности?|The criterion holds. Would someone seeking only fame count as generous?",
      "Малый дар исключён. Что если человек отдал почти всё, что имел?|The small gift is excluded. What if it was almost all the giver owned?",
      "Большой дар сам по себе ничего не говорит о желании помочь. Как мы узнаем мотив?|A large gift alone cannot reveal a wish to help. How could we know the motive?",
      "Сочувствие подходит. Достаточно ли одного доброго намерения без действия?|Compassion qualifies. Would good intentions without action be enough?"
    ]);
  scenario("72.13","Мост в кадре|A bridge in the frame",
    "Один снимок Тауэрского моста в Лондоне можно подписать по-разному. Выбери, где опубликовать фотографию и какую подпись дать. Как изменится смысл?|This photograph shows Tower Bridge in London. Choose where to publish it and which caption to use. How does that change its meaning?",
    ["Строительный журнал|Engineering magazine","Семейный альбом|Family album"],
    ["«Снова вместе»|“Together again”","«После долгой зимы»|“After a long winter”"],[
      "В журнале заголовок может намекать на восстановление сообщения между берегами.|In a magazine the caption might suggest a restored link between riverbanks.",
      "Возможная тема публикации связана с состоянием сооружения после холодов.|The article might address the condition of the structure after winter.",
      "В семейном альбоме мост может стать образом встречи после разлуки.|In a family album the bridge could suggest reunion after separation.",
      "Мост может напоминать о первой весенней прогулке. Для уверенного толкования нужна история снимка.|The bridge may recall a first spring walk. A firmer reading needs the photograph’s history."
    ], {photo:{src:"img/photo/tower_bridge.jpg", alt:"Две башни Тауэрского моста и огни над Темзой в сумерках|The two towers of Tower Bridge and lights over the Thames at dusk"}});
  scenario("75.19","Найди сбой в решении|Locate the error",
    "Ученик раскрыл скобки в 3(x + 2). Выбери его запись и способ проверки.|A learner expands 3(x + 2). Choose a proposed expansion and test method.",
    ["3x + 2","3x + 6"], ["x = 0","x = 4"],[
      "Слева 6, справа 2. При нуле особенно хорошо видно, что второе слагаемое забыли умножить на 3.|Left 6, right 2. Zero isolates the term the learner forgot to multiply by 3.",
      "Слева 18, справа 14. Разница 4 равна двум пропущенным двойкам.|Left 18, right 14. The gap of 4 is the two missing copies of 2.",
      "Обе части дают 6. Одна проверка согласуется с решением. Общий довод даёт распределительный закон.|Both give 6. One check supports the answer. The distributive law establishes it generally.",
      "Обе части дают 18. Правило умножает и x, и 2 на один множитель 3.|Both give 18. The rule multiplies both x and 2 by the same factor 3."
    ]);
  scenario("76.23","До распределения ролей|Before roles are assigned",
    "На занятии два участника. Один читает оригинал, другому нужен перевод. Выбери правило, не зная, кем ты окажешься, а затем сравни последствия для обоих.|There are two learners. One reads the original and the other needs a translation. Choose a rule without knowing which person you will be, then compare the effects on both.",
    ["Общий текст без перевода|One text, no translation","По запросу есть перевод|Translation on request"],
    ["Мне нужен перевод|I need translation","Я читаю оригинал|I read the original"],[
      "Место выделено, но материал остаётся недоступным. Какой риск пришлось бы принять до знания роли?|You have a seat but cannot access the material. What risk would you accept before knowing your role?",
      "У тебя есть доступ. Смог бы ты защитить правило, если бы роль досталась случайно?|You have access. Could you defend the rule if your role were assigned randomly?",
      "Перевод открывает доступ. При обсуждении ресурсов нужно учесть и стоимость его подготовки.|Translation opens access. Its preparation cost matters when discussing resources.",
      "Ты читаешь оригинал, а другой участник получает помощь. Что ты выбрал бы до распределения ролей?|You read the original while another participant gets support. What would you choose before assignment?"
    ], {chooseRuleFirst:true});


  activities.set("77.25", () => {
    const words = tr(["Мы","покажем","макет","завтра"],["We","will present","the model","tomorrow"]);
    const questions = tr(["Кто покажет макет?","Что вы сделаете с макетом?","Что вы покажете?","Когда вы покажете макет?"],
      ["Who will present the model?","What will you do with the model?","What will you present?","When will you present it?"]);
    const line=buttons(), out=status();
    const choose = i => {
      Array.from(line.children).forEach((btn,j)=>{
        btn.classList.toggle("primary",j===i);
        btn.setAttribute("aria-pressed",String(j===i));
      });
      out.textContent=tr("Так может звучать ответ на вопрос «","This emphasis might answer “")+questions[i]+tr("»","”");
    };
    words.forEach((s,i)=>line.append(button(s,()=>choose(i))));
    choose(3);
    return panel("Сыграй четыре реплики|Perform four readings",
      "Выдели слово или группу слов. Произнеси всю фразу вслух с ударением в этом месте.|Select a word or phrase. Say the entire line aloud with emphasis there.", line, out);
  });

  scenario("78.17","Редактор объявлений|Editing a Russian notice",
    "Собери инструкцию из двух частей. Следи за тем, какой предлог требует глагол.|Build a Russian instruction from two parts. Watch which verb needs a preposition.",
    ["Оплатите","Заплатите"],["проезд","за проезд"],[
      "«Оплатите проезд» соответствует норме. Оплатить что? Проезд.|Оплатите проезд is standard. Оплатить takes a direct object here.",
      "«Оплатите за проезд» смешивает две модели. Убери «за» или поменяй глагол.|Оплатите за проезд mixes two patterns. Drop за or change the verb.",
      "В этом значении «заплатить» требует «за» перед названием услуги. Добавь предлог.|Here заплатить takes за before the service. Add the preposition.",
      "«Заплатите за проезд» соответствует норме. Заплатить за что? За проезд.|Заплатите за проезд is standard. Заплатить за что? За проезд."
    ]);
  scenario("79.20","Граница утверждения|How far can we claim?",
    "В двух группах средний результат различается. Выбери способ формирования групп и глагол для статьи.|Two groups have different average results. Select how groups were formed and choose wording for a paper.",
    ["Участники выбрали курс сами|Learners chose a course","Курс назначен по жребию|Course assigned at random"],
    ["Связано с результатом|Associated with outcomes","Вызвало улучшение|Caused improvement"],[
      "Осторожное описание наблюдаемой связи. Мотивация могла повлиять и на выбор курса, и на результат.|A cautious account of association. Motivation could affect both course choice and outcomes.",
      "Самостоятельный выбор оставляет альтернативные объяснения. Такого сравнения для причинного вывода мало.|Self-selection leaves alternative explanations. This comparison alone cannot establish cause.",
      "Фраза осторожна. Если сравнение по назначению проведено корректно, можно обсуждать оценку эффекта и её неопределённость.|Cautious wording. A valid comparison by assignment supports discussing an estimated effect and its uncertainty.",
      "Жребий усиливает причинный довод, но не гарантирует улучшения. Нужны направление, размер эффекта, неопределённость и проверка потерь.|Randomization supports causal reasoning but does not guarantee improvement. Check direction, effect size, uncertainty and attrition."
    ]);
  scenario("80.17","Вопрос в библиотеке|A library question",
    "Подбери порядок слов в английском вопросе. Выбери начало и окончание.|Choose a beginning and ending to test word order in English questions.",
    ["Where …","Can you tell me where …"],["is the library?","the library is?"],[
      "Where is the library? В прямом вопросе is идёт перед подлежащим.|Where is the library? In a direct question is comes before the subject.",
      "Для обычного прямого вопроса поменяй местами the library и is.|For an ordinary direct question swap the library and is.",
      "Внутри рамки Can you tell me нужен порядок утверждения. Перенеси is в конец.|Inside Can you tell me use statement order. Move is to the end.",
      "Can you tell me where the library is? Слова the library предшествуют is в косвенном вопросе.|Can you tell me where the library is? The subject the library precedes is inside the embedded question."
    ]);
  scenario("99.23","Выбор формата встречи|Choosing a meeting format",
    "Для беседы об организации визита доступны два равноценных формата. Сначала выбери предпочтение посетителя, затем предложение координатора.|Two formats work equally well for a scheduling conversation. Choose a visitor preference, then a coordinator’s proposal.",
    ["Хочу избежать дороги|I want to avoid travel","Мне проще говорить лично|I prefer talking in person"],
    ["Предложить видеосвязь|Offer a video call","Предложить встречу в центре|Offer a visit to the center"],[
      "Предложение учитывает дорогу. Уточни, удобны ли связь и место для приватного разговора, и оставь выбор человеку.|The offer avoids travel. Check connectivity and privacy, and leave the choice to the visitor.",
      "Встреча в центре потребует дороги. Обсуди доступные варианты и спроси, что предпочтительнее.|A visit requires travel. Discuss available options and ask which the visitor prefers.",
      "Видеосвязь может не отвечать предпочтению. Спроси, что важно в личном общении, и предложи выбор.|Video may miss the preference. Ask what matters about meeting in person and offer a choice.",
      "Предложение соответствует пожеланию. Осталось согласовать время и проверить, удобно ли добраться.|The offer fits the preference. Agree on a time and check whether travel works."
    ]);

  SP.W.uSocWorkshop = ({key}) => activities.get(key)();
  SP.higher.societyWorkshop = l => {
    const key = l.subject.n+"."+l.id;
    return !l.control && activities.has(key) ? W("uSocWorkshop",{key}) : null;
  };
  SP.higher.societyWorkshop.keys = new Set(activities.keys());
})();

