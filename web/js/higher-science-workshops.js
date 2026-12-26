"use strict";
// Build the experiment only when its lesson is opened. Every drawing is a
// snapshot of the current inputs, with no background animation or timer.
(() => {
  const {tr} = SP.higher;
  const experiments = new Map();
  const local = pair => pair.includes("|") ? tr(...pair.split("|")) : pair;
  const fmt = (n, decimals = 3) => (Math.abs(n) < 1e-10 ? 0 : n).toLocaleString(SP.i18n.locale, {
    maximumFractionDigits: decimals, useGrouping: false
  });
  const {PI, sin, cos, sqrt, abs, hypot} = Math;
  const rad = angle => angle * PI / 180;
  const ink = "#263955", teal = "#08778b", violet = "#7046b3", amber = "#b34819",
    grid = "#cdd9e7", mint = "#cdece8", lilac = "#e6def9", peach = "#ffe4c8";
  const points = (count, fn) => Array.from({length:count}, (_, index) => fn(index));
  const div = (cls, ...children) => el("div", {class:cls}, ...children);

  function diagram() {
    // All dynamic labels are text nodes. The same values are available in
    // the live result so a chart never needs a pointing device to explore it.
    const svg = svgEl("svg", {viewBox:"0 0 560 244", "aria-hidden":"true", focusable:"false"});
    svg.style.cursor = "default";
    function add(tag, attrs) {
      const node = svgEl(tag, attrs);
      svg.append(node);
      return node;
    }
    const line = (x1,y1,x2,y2,stroke=ink,width=2,dash="none") =>
      add("line", {x1,y1,x2,y2,stroke,"stroke-width":width,"stroke-linecap":"round","stroke-dasharray":dash});
    const dot = (cx,cy,r=5,fill=teal,stroke="none",width=2) =>
      add("circle", {cx,cy,r,fill,stroke,"stroke-width":width});
    const rect = (x,y,width,height,fill=mint,rx=3,stroke="none") =>
      add("rect", {x,y,width,height,fill,rx,stroke,"stroke-width":1.5});
    const txt = (x,y,value,fill=ink,size=16,anchor="middle") => {
      const text = add("text", {x,y,fill,"font-size":size,"text-anchor":anchor,"font-weight":650});
      text.textContent = value;
    };
    const path = (d,stroke=teal,width=3,fill="none",dash="none") =>
      add("path", {d,stroke,fill,"stroke-width":width,"stroke-linecap":"round",
        "stroke-linejoin":"round","stroke-dasharray":dash});
    const curve = (xy,stroke,width,dash) => path("M"+xy.map(pair => pair.join(" ")).join(" L"),stroke,width,"none",dash);
    const arrow = (x1,y1,x2,y2,color=teal) => {
      const t = Math.atan2(y2-y1,x2-x1), length = Math.min(10,hypot(x2-x1,y2-y1)*0.45);
      line(x1,y1,x2,y2,color,3);
      for (const sign of [-1,1]) line(x2,y2,x2-length*cos(t+sign*.46),y2-length*sin(t+sign*.46),color,3);
    };
    return {svg,line,dot,rect,txt,path,curve,arrow};
  }

  // A range descriptor holds [label, min, max, initial, step]. A choice
  // descriptor cycles through named states, retaining focus on its button.
  const choice = (label, options, start = 0) => ({label, options, start});
  function experiment(key, title, hint, descriptors, render) {
    experiments.set(key, () => {
      const chart = div("u-canvas"), ranges = div("u-controls"), buttons = div("u-choices");
      const result = el("div", {class:"u-result", role:"status", "aria-atomic":"true"});
      const defaults = descriptors.map(d => Array.isArray(d) ? d[3] : d.start);
      const values = defaults.slice(), refresh = [];
      function update() {
        refresh.forEach(fn => fn());
        const view = diagram();
        const text = render(view, ...values);
        chart.replaceChildren(view.svg);
        result.textContent = text;
      }
      descriptors.forEach((descriptor,i) => {
        if (Array.isArray(descriptor)) {
          const [name,min,max,initial,step=1] = descriptor;
          const label = local(name), read = el("output", {"aria-live":"off"});
          const slider = el("input", {type:"range", min, max, step, value:initial, "aria-label":label,
            oninput:() => { values[i] = +slider.value; update(); }});
          ranges.append(el("label", null, label, read, slider));
          refresh.push(() => {
            if (+slider.value !== values[i]) slider.value = values[i];
            read.value = fmt(values[i]);
          });
        } else {
          const button = el("button", {type:"button",class:"btn small",
            onclick:() => { values[i] = (values[i]+1) % descriptor.options.length; update(); }});
          buttons.append(button);
          refresh.push(() => {
            button.textContent = local(descriptor.label) + " · " + local(descriptor.options[values[i]]);
          });
        }
      });
      buttons.append(el("button", {type:"button", class:"btn small", text:tr("Сбросить","Reset"),
        onclick:() => { defaults.forEach((v,i) => {values[i]=v;}); update(); }}));
      const box = SP.wbox(local(title), div("whint", local(hint)), chart, ranges, buttons, result);
      box.classList.add("u-lab");
      box.setAttribute("translate","no");
      update();
      return box;
    });
  }

  experiment("1.19", "Перенеси вершину|Move the vertex",
    "Серая парабола задаёт y = x². Совмести вершину цветной параболы с кольцом в точке (2, 1).|The grey parabola is y = x². Match the coloured vertex to the ring at (2, 1).",
    [["a · по горизонтали|a · horizontal",-4,4,-2],["b · по вертикали|b · vertical",-2,3,0]],
    ({line,curve,txt,dot},a,b) => {
      const X = x => 280+34*x, Y = y => 168-27*y;
      for(let x=-7;x<=7;x++) line(X(x),14,X(x),228,grid,1);
      for(let y=-2;y<=5;y++) line(28,Y(y),532,Y(y),grid,1);
      line(28,Y(0),532,Y(0)); line(X(0),14,X(0),228);
      for(const x of [-4,-2,0,2,4]) txt(X(x)-8,Y(0)+18,x,ink,14);
      for(const y of [-2,1,3,5]) txt(268,Y(y)+5,y,ink,14);
      const branch = (h,k) => points(81,i => {
        const d = (i-40)*sqrt(5.5-k)/40;
        return [X(h+d),Y(k+d*d)];
      });
      curve(branch(0,0),"#8393a8",2);
      curve(branch(a,b)); dot(X(2),Y(1),11,"none",amber,3); dot(X(a),Y(b),6);
      const shift = n => !n ? "" : (n < 0 ? " − " : " + ")+abs(n);
      return "y = "+(a ? "(x"+shift(-a)+")²" : "x²")+shift(b)+"   ·   "+tr("Вершина","Vertex")+" ("+a+", "+b+")  ·  "+
        (a===2 && b===1 ? tr("Совпадение!","Matched!") :
          tr("До цели ","Distance to target ")+fmt(hypot(a-2,b-1)));
    });

  experiment("2.27", "Приближение экспоненты|Approximating the exponential",
    "Сравни eˣ на бирюзовой кривой с многочленом Тейлора около нуля на фиолетовой. Как меняется ошибка при росте степени?|Compare the teal eˣ with its purple Taylor polynomial about zero. How does raising the degree affect error?",
    [["x",-1.5,1.5,1.25,.25],["Степень n|Degree n",0,7,2]],
    ({line,curve,dot,txt},x,n) => {
      function series(t) {
        let term=1, sum=1;
        for(let i=1;i<=n;i++) { term*=t/i; sum+=term; }
        return sum;
      }
      const X = t => 280+152*t, Y = y => 202-39*y;
      line(38,Y(0),525,Y(0)); line(280,14,280,228);
      for (const t of [-1.5,-1,0,1,1.5]) txt(X(t),226,fmt(t));
      for (const y of [1,2,3,4]) {line(38,Y(y),525,Y(y),grid,1); txt(24,Y(y)+5,y);}
      for(const [fn,c] of [[Math.exp,teal],[series,violet]]) {
        curve(points(91,i => [X(i/30-1.5),Y(fn(i/30-1.5))]),c,3,c===teal?"none":"7 5");
      }
      const exact=Math.exp(x), approx=series(x);
      line(X(x),Y(0),X(x),Y(Math.max(exact,approx)),amber,2,"4 4");
      dot(X(x),Y(exact),7,teal); dot(X(x),Y(approx),4,violet);
      const error=abs(exact-approx);
      return "eˣ ≈ "+fmt(exact,6)+"   ·   P"+n+"(x) ≈ "+fmt(approx,6)+"   ·   "+
        tr("Абсолютная ошибка ","Absolute error ")+(error>0 && error<1e-7 ? "< "+fmt(.0000001,7) : fmt(error,7));
    });

  experiment("3.23", "Тень вектора|Vector shadow",
    "Поворачивай прямую вокруг начала координат. Найди положение, где проекция исчезнет, а затем положение, где исчезнет перпендикуляр.|Rotate the line through the origin. Make the projection vanish and then make the perpendicular vanish.",
    [["Угол прямой, °|Line angle, °",-90,90,10,5]],
    ({line,dot,txt,arrow},angle) => {
      const t=rad(angle), x=cos(t), y=-sin(t), d=3*x-3*y, X=258, Y=133;
      const a=X+24*d*x, b=Y+24*d*y;
      const span=Math.min(210,101/Math.max(.001,abs(y)));
      line(X-span*x,Y-span*y,X+span*x,Y+span*y,"#8697ae",2);
      arrow(X,Y,X+72,Y-72,violet); line(a,b,X+72,Y-72,amber,2,"6 4");
      arrow(X,Y,a,b,teal); dot(a,b,5); dot(X,Y,4,ink); txt(X-12,Y+19,"O");
      txt(X+82,Y-80,"v = (3, 3)",violet);
      txt(24,222,tr("Бирюзовый отрезок — проекция","The teal segment is the projection"),teal,15,"start");
      return tr("Проекция","Projection")+" (x = "+fmt(d*x,2)+", y = "+fmt(-d*y,2)+")   ·   "+
        tr("Длина проекции ","Projection length ")+fmt(abs(d))+"   ·   "+
        tr("Остаток ","Residual ")+fmt(hypot(3-d*x,3+d*y));
    });

  experiment("4.15", "Фокус и директриса|Focus and directrix",
    "Двигай точку P вдоль y² = 4ax. Бирюзовый отрезок ведёт к фокусу, оранжевый — перпендикуляр к директрисе. Сравни их длины.|Move P along y² = 4ax. Teal connects it to the focus, orange is perpendicular to the directrix. Compare their lengths.",
    [["a",1,3,2],["y",-4,4,3]],
    ({line,dot,curve,txt},a,y) => {
      const x=y*y/(4*a), X = n=>245+23*n, Y=n=>122-23*n;
      line(86,Y(0),490,Y(0),grid); line(X(-a),16,X(-a),228,amber);
      curve(points(89,i=>{const t=(i-44)/10; return [X(t*t/(4*a)),Y(t)];}),violet);
      line(X(-a),Y(y),X(x),Y(y),amber,3); line(X(a),Y(0),X(x),Y(y),teal,3);
      dot(X(a),Y(0)); dot(X(x),Y(y),5,violet);
      txt(X(-a)-10,35,"x = −"+a,amber,16,"end");
      txt(X(a)+12,145,"F",teal); txt(X(x)+15,Y(y)-7,"P",violet);
      return "P (x = "+fmt(x)+", y = "+y+")   ·   PF ≈ "+fmt(hypot(x-a,y))+"   ·   "+
        tr("До директрисы ","To directrix ")+"x + a ≈ "+fmt(x+a);
    });

  experiment("5.25", "Нечётная рамка|The odd border",
    "Добавь к квадрату новый ряд и новый столбец. Угловую плитку считай один раз. Проверь переход от n² к (n + 1)².|Add a row and a column to the square. Count the corner tile once. Check the step from n² to (n + 1)².",
    [["n",1,10,4],choice("Рамка|Border",["Скрыта|Hidden","Добавлена|Added"])],
    ({rect,txt},n,show) => {
      const s=204/(n+1);
      for(let r=0;r<=n;r++) for(let c=0;c<=n;c++) {
        const edge=r===n || c===n;
        rect(70+c*s,20+r*s,s-2,s-2,edge ? show ? amber : "#e4e9f1" : teal,2);
      }
      txt(408,89,n+"² = "+n*n,teal,22);
      txt(408,128,"2 · "+n+" + 1 = "+(2*n+1),amber,20);
      txt(408,171,show ? (n+1)+"² = "+(n+1)**2 : tr("Сколько всего?","How many in all?"),ink,19);
      return show ? n*n+" + "+(2*n+1)+" = "+(n+1)**2+"   ·   n² + 2n + 1 = (n + 1)²" :
        tr("Открыты плитки исходного квадрата. Их ","Original tile count · ")+n*n+".";
    });

  experiment("6.21", "Сколько успехов?|How many successes?",
    "Бирюзовые столбцы показывают распределение числа успехов в независимых испытаниях. Выбери k и найди самый вероятный исход.|The bars show the success count distribution in independent trials. Choose k and find the most likely outcome.",
    [["n",2,12,8],["p, %",0,100,50,5],["k",0,12,2]],
    ({line,rect,txt},n,percent,k) => {
      const p=percent/100, probs=[];
      let ways=1;
      for(let j=0;j<=n;j++) {
        probs.push(ways*p**j*(1-p)**(n-j));
        ways=ways*(n-j)/(j+1);
      }
      const top=Math.max(...probs), selected=probs[k] || 0;
      for(const q of [0,.5,1]) {
        line(56,206-180*q,540,206-180*q,grid,1);
        txt(49,211-180*q,fmt(100*q)+"%",ink,14,"end");
      }
      for(let i=0;i<=12;i++) {
        const h=180*(probs[i]||0);
        rect(61+37*i,206-h,28,h,i===k ? violet : teal);
        txt(75+37*i,228,i,i===k ? violet : i>n ? "#77859a" : ink);
      }
      const probability = selected>0 && 100*selected<.0001 ? "< "+fmt(.0001,4) : "≈ "+fmt(100*selected,4);
      return "P(X = "+k+") "+probability+"%   ·   E(X) = "+fmt(n*p)+"   ·   "+
        (k>n ? tr("Успехов больше, чем испытаний. Такой исход невозможен.","More successes than trials is impossible.") :
          abs(top-selected)<1e-10 ? tr("Найден максимум.","A mode found.") :
          tr("Есть более вероятный исход.","A more probable outcome exists."));
    });

  experiment("7.30", "Подбери прямую к данным|Fit a line to the data",
    "Меняй наклон и сдвиг y = ax + b. Отрезки показывают остатки. Найди наименьшую сумму их квадратов на доступной сетке.|Change the slope and intercept of y = ax + b. Segments show residuals. Minimise their sum of squares on the available grid.",
    [["a",0,2,1.5,.25],["b",0,4,1,.25]],
    ({line,txt,dot},a,b) => {
      const X=x=>66+99*x, Y=y=>213-16*y, data=[3,2,4,4,7];
      for(const y of [0,3,6,9,12]) { line(66,Y(y),500,Y(y),grid,1); txt(47,Y(y)+5,y); }
      line(66,Y(b),X(4),Y(4*a+b),violet,3);
      let total=0;
      data.forEach((v,x) => {
        const estimate=a*x+b;
        total+=(v-estimate)**2;
        line(X(x),Y(v),X(x),Y(estimate),amber,3);
        dot(X(x),Y(v),6); txt(X(x),235,x);
      });
      return "Σ(y − ŷ)² = "+fmt(total)+"   ·   "+tr("Первый остаток ","First residual ")+fmt(data[0]-b)+
        (a===1 && b===2 ? tr(". Минимум найден.",". Minimum found.") : "");
    });

  experiment("8.27", "Притяжение или отталкивание?|Attraction or repulsion?",
    "Выбирай знак k в y′ = k(y − 4). Сравни решения выше и ниже равновесия y = 4 за две единицы времени.|Choose the sign of k in y′ = k(y − 4). Compare solutions above and below y = 4 over two time units.",
    [["y(0)",2,6,5,.5],choice("k",["−0,5|−0.5","+0,5|+0.5"])],
    ({line,curve,dot,txt},start,mode) => {
      const k=mode ? .5 : -.5, Y=y=>122-17*(y-4), solution=(s,t)=>4+(s-4)*Math.exp(k*t);
      line(62,17,62,220); line(62,122,519,122,amber,2,"6 4");
      txt(46,127,4,amber); txt(62,239,"0"); txt(505,239,"t = 2");
      for(const y of [2,3,5,6,start]) {
        curve(points(51,i=>[62+9*i,Y(solution(y,i/25))]),y===start ? teal : grid,y===start ? 4 : 2);
      }
      dot(62,Y(start)); dot(512,Y(solution(start,2)));
      return "y(2) ≈ "+fmt(solution(start,2))+"   ·   "+
        (start===4 ? tr("Точное равновесие. Сдвинь начальную точку.","Exact equilibrium. Move the initial value.") :
          mode ? tr("Отклонение растёт. Равновесие неустойчиво.","Deviation grows. The equilibrium is unstable.") :
            tr("Отклонение убывает. Решение стремится к 4.","Deviation shrinks. The solution approaches 4."));
    });

  const colours = [teal,violet,amber], colourNames=["Бирюза|Teal","Фиолетовый|Purple","Оранжевый|Orange"];
  experiment("9.30", "Раскрась пятиугольник|Colour a pentagon",
    "Кнопки меняют цвета вершин. Убери все пунктирные рёбра между одинаковыми цветами. Попробуй сначала обойтись двумя цветами.|Buttons cycle the vertex colours. Eliminate dashed edges between identical colours. Try just two colours first.",
    points(5,i=>choice("ABCDE"[i],colourNames,i%2)),
    ({line,dot,txt},...v) => {
      const vertices=points(5,i=>[280+118*sin(2*PI*i/5),123-90*cos(2*PI*i/5)]);
      let conflicts=0;
      for(let i=0;i<5;i++) {
        const j=(i+1)%5, bad=v[i]===v[j];
        if(bad) conflicts++;
        line(...vertices[i],...vertices[j],bad ? amber : "#8093ac",4,bad ? "6 7" : "none");
      }
      vertices.forEach(([x,y],i) => {
        dot(x,y,21,colours[v[i]]);
        txt(x,y+5,"ABCDE"[i]+(v[i]+1),"white",16);
      });
      txt(280,126,tr("Конфликты","Conflicts")+" · "+conflicts,ink,17);
      return tr("Цветов ","Colours ")+new Set(v).size+"   ·   "+
        (conflicts ? tr("Одинаковые соседи на рёбрах ","Edges with equal colours ")+conflicts :
          tr("Получилось. Нечётный цикл требует минимум три цвета.","Solved. An odd cycle requires at least three colours."));
    });

  experiment("10.26", "Интеграл из прямоугольников|An integral from rectangles",
    "Оцени площадь под y = x² от 0 до 2. Высоту задаёт середина каждого участка. Удвой число участков и сравни ошибки.|Estimate the area below y = x² from 0 to 2. Use each interval midpoint for its height. Double the interval count and compare errors.",
    [["Число участков|Intervals",1,32,4]],
    ({line,rect,dot,curve,txt},n) => {
      const X=x=>62+224*x, Y=y=>211-46*y, h=2/n;
      let sum=0;
      for(let i=0;i<n;i++) {
        const x=(i+.5)*h, y=x*x;
        rect(X(i*h),Y(y),224*h,46*y,mint,0,teal);
        sum+=h*y;
      }
      line(62,211,526,211); line(62,16,62,211);
      curve(points(61,i=>[X(i/30),Y((i/30)**2)]),violet);
      for(let i=0;i<n;i++) {const x=(i+.5)*h; dot(X(x),Y(x*x),3,amber);}
      for (const x of [0,1,2]) txt(X(x),234,x);
      txt(43,Y(4)+5,4); txt(105,50,"y = x²",violet,20);
      return tr("Оценка ","Estimate ")+fmt(sum,6)+"   ·   "+tr("Точно 8/3","Exact 8/3")+"   ·   "+
        tr("Ошибка ","Error ")+fmt(8/3-sum,6);
    });

  experiment("11.10", "Проверка логического выражения|Test a logical expression",
    "Найди все наборы, при которых (P ∨ Q) ∧ R истинно. Изменяй входы, чтобы выделить соответствующую строку таблицы.|Find all assignments satisfying (P ∨ Q) ∧ R. Toggle inputs to highlight the corresponding truth-table row.",
    ["P","Q","R"].map((letter,i)=>choice(letter,["0","1"],i===1 ? 1 : 0)),
    ({rect,txt},p,q,r) => {
      const columns=["P","Q","R","P ∨ Q","(P ∨ Q) ∧ R"], X=[62,137,208,301,448];
      columns.forEach((value,i)=>txt(X[i],26,value,ink,16));
      for(let i=0;i<8;i++) {
        const a=i>>2,b=(i>>1)&1,c=i&1, y=54+24*i;
        if(p===a && q===b && r===c) rect(24,y-17,512,22,mint,6);
        [a,b,c,a|b,(a|b)&c].forEach((value,j)=>txt(X[j],y,value,j===4 && value ? teal : ink,16));
      }
      return "("+p+" ∨ "+q+") ∧ "+r+" = "+(p|q)+" ∧ "+r+" = "+((p|q)&r)+"   ·   "+
        (r ? p||q ? tr("Оба условия выполнены.","Both conditions hold.") : tr("P и Q оба ложны.","P and Q are both false.") :
          tr("R выключает всю формулу.","R makes the entire expression false."));
    });

  experiment("12.11", "Комплексный поворот|Complex rotation",
    "Поворачивай число z = 2 + i вокруг нуля множителем exp(iφ). Проверь углы 90° и 180° и сравни модули.|Rotate z = 2 + i around zero by multiplying by exp(iφ). Try 90° and 180° and compare magnitudes.",
    [["φ, °",-180,180,60,15]],
    ({dot,txt,line,arrow},angle) => {
      const t=rad(angle), a=2*cos(t)-sin(t), b=2*sin(t)+cos(t);
      const X=x=>280+42*x, Y=y=>122-42*y;
      line(62,122,490,122,grid); line(280,12,280,232,grid);
      txt(507,127,"Re"); txt(297,23,"Im");
      dot(280,122,42*sqrt(5),"none","#b2bfd2");
      arrow(280,122,X(2),Y(1),violet); arrow(280,122,X(a),Y(b),teal);
      dot(X(a),Y(b),5); txt(39,44,"z",violet,19); txt(39,72,"z′",teal,19);
      return "z′ ≈ "+fmt(a)+(b< -1e-9 ? " − " : " + ")+fmt(abs(b))+"i   ·   "+
        tr("Оба модуля равны √5.","Both magnitudes equal √5.");
    });

  experiment("13.17", "Сцепление тележек|Coupling carts",
    "Первая тележка массой 2 кг едет со скоростью 3 м/с, вторая покоится. Прокрути время через удар на второй секунде. Внешнего импульса нет.|A 2 kg cart travels at 3 m/s toward a stationary cart. Scrub past the collision at 2 s. External impulse is zero.",
    [["Время, с|Time, s",0,5,1,.1],["Масса второй, кг|Second mass, kg",1,6,2]],
    ({line,rect,dot,txt,arrow},t,m) => {
      const after=t>=2, speed=6/(2+m), v1=after ? speed : 3, v2=after ? speed : 0;
      const x2=262+32*speed*Math.max(0,t-2), x1=x2-66-32*3*Math.max(0,2-t);
      line(21,174,539,174);
      for(let i=0;i<16;i++) line(35+32*i,180,35+32*i,189,grid);
      function cart(x,label,v,c) {
        rect(x,103,66,47,c,6); txt(x+33,132,label,"white",18);
        for(const offset of [16,50]) {dot(x+offset,162,11,ink);dot(x+offset,162,4,"white");}
        if(v) arrow(x+9,82,x+9+v*22,82,c);
      }
      cart(x1,"2 "+tr("кг","kg"),v1,teal);
      cart(x2,m+" "+tr("кг","kg"),v2,violet);
      txt(280,37,after ? tr("После удара","After impact") : tr("До удара","Before impact"),ink,19);
      txt(280,222,"p = 2 · 3 = (2 + "+m+") · 6/(2 + "+m+")",ink,17);
      return "v₁ = "+fmt(v1)+", v₂ = "+fmt(v2)+" "+tr("м/с","m/s")+"   ·   p = 6 "+tr("кг·м/с","kg·m/s")+
        "   ·   "+tr("Кинетическая энергия ","Kinetic energy ")+fmt(v1*v1+m*v2*v2/2)+" "+tr("Дж","J");
    });

  experiment("14.13", "След точки обода|Trace a rim point",
    "Колесо катится без скольжения. Оранжевая точка сначала касается дороги. Сделай полный оборот и сравни путь центра с длиной окружности.|The wheel rolls without slipping. The orange point starts on the road. Turn one revolution and compare centre travel with circumference.",
    [["Поворот, °|Rotation, °",0,360,120,5],["Радиус, см|Radius, cm",10,30,20,5]],
    ({line,dot,txt,curve},a,r) => {
      const t=rad(a), R=2*r, cx=88+R*t, cy=193-R;
      function trace(phi) {return [88+R*(phi-sin(phi)),193-R+R*cos(phi)];}
      line(20,193,540,193); line(88,cy,cx,cy,grid,2,"5 4");
      dot(cx,cy,R,"#e1f3f6",teal,3);
      if(a) curve(points(81,i=>trace(i*t/80)),amber,2.5);
      const [x,y]=trace(t);
      line(cx,cy,x,y,teal,3); dot(cx,cy,5); dot(x,y,6,amber);
      line(88,207,cx,207,violet,2); txt(280,231,"s = Rθ = "+fmt(r*t,2)+" "+tr("см","cm"),violet);
      txt(280,32,tr("Траектория точки — циклоида","The rim point traces a cycloid"),ink,18);
      return "θ = "+fmt(t)+" "+tr("рад","rad")+"   ·   s = "+fmt(r*t,2)+" "+tr("см","cm")+"   ·   "+
        tr("За полный оборот ","One turn ")+"2πR ≈ "+fmt(2*PI*r,2)+" "+tr("см","cm");
    });

  experiment("15.22", "Волна между стенками|Wave between walls",
    "Меняй квантовое число частицы в одномерной бесконечной яме. Сопоставь волновую функцию и плотность вероятности. Считай только внутренние узлы.|Vary the quantum number in a one-dimensional infinite well. Compare wavefunction and probability density. Count only interior nodes.",
    [["n",1,8,3],choice("График|Curve",["ψ","‖ψ‖²"])],
    ({line,txt,curve,dot},n,density) => {
      const X=t=>56+448*t, base=density ? 196 : 122;
      line(56,35,56,201,ink,4); line(504,35,504,201,ink,4); line(56,base,504,base,grid);
      curve(points(257,i=>{
        const x=i/256, wave=sin(n*PI*x);
        return [X(x),base-(density ? 149*wave*wave : 68*wave)];
      }),density ? violet : teal);
      for(let i=1;i<n;i++) dot(X(i/n),base,5,amber);
      txt(56,227,"0"); txt(504,227,"L");
      txt(280,25,density ? "L · ‖ψ‖² / 2 = sin²(nπx/L)" : "√(L/2) · ψ = sin(nπx/L)",ink,18);
      return tr("Внутренних узлов ","Interior nodes ")+"n − 1 = "+(n-1)+"   ·   "+
        (n===1 ? tr("Между стенками нулей нет.","No zeros between the walls.") :
          "x/L = "+points(n-1,i=>(i+1)+"/"+n).join(", "));
    });

  experiment("16.16", "Смешай две порции воды|Mix two portions of water",
    "Температуры 20 и 80 °C. Потерь тепла нет, теплоёмкость воды постоянна, посуду не учитываем. Получи 60 °C двумя способами.|Temperatures are 20 and 80 °C. Assume constant specific heat and no heat exchange with the container or surroundings. Reach 60 °C in two ways.",
    [["Холодная вода, г|Cold water, g",50,300,150,25],["Горячая вода, г|Hot water, g",50,300,100,25]],
    ({line,txt,rect,path},cold,hot) => {
      const temp=(20*cold+80*hot)/(cold+hot), unit=tr("г","g");
      function glass(x,w,m,t,color) {
        const h=m*40/w;
        rect(x+2,187-h,w-4,h,color,3);
        path("M"+x+" 36 V188 H"+(x+w)+" V36",ink,2.5);
        txt(x+w/2,24,fmt(t,1)+" °C",ink,18); txt(x+w/2,217,m+" "+unit);
      }
      glass(38,90,cold,20,"#8acfe2"); glass(195,90,hot,80,"#f6b38d");
      glass(363,166,cold+hot,temp,"#bdace8");
      txt(161,110,"+",ink,28); txt(324,110,"=",ink,28);
      line(354,36,354,188,grid);
      return "T = ("+cold+" · 20 + "+hot+" · 80) / "+(cold+hot)+" ≈ "+fmt(temp,2)+" °C"+
        (hot===2*cold ? tr(". Цель достигнута. Горячей воды вдвое больше.",". Target reached. Hot mass is double the cold mass.") : "");
    });

  experiment("17.18", "Две ветви одной цепи|Two parallel branches",
    "На обеих ветвях 12 В. Изменяй сопротивление первой и следи за током во второй. Толщина линии показывает силу тока.|Both branches have 12 V. Vary the first resistance and watch current in the second. Line width represents current.",
    [["R₁, Ω",2,12,4],["R₂, Ω",2,12,6]],
    ({line,rect,txt,dot},r1,r2) => {
      const i1=12/r1, i2=12/r2;
      for(const [x,sign] of [[74,"+"],[486,"−"]]) {
        line(x,60,x,180); dot(x,120,7,ink); txt(x===74 ? 48 : 512,127,sign,ink,26);
      }
      for(const [y,r,i,c] of [[60,r1,i1,teal],[180,r2,i2,violet]]) {
        line(74,y,486,y,c,2+i);
        rect(212,y-18,136,36,"white",4,c); txt(280,y+6,r+" Ω",c,18);
        txt(134,y-15,fmt(i,2)+" "+tr("А","A"),c,16);
      }
      txt(280,126,"U = 12 "+tr("В","V"),ink,20);
      return "I₁ + I₂ = "+fmt(i1+i2)+" "+tr("А","A")+"   ·   R = 12 / (I₁ + I₂) ≈ "+fmt(r1*r2/(r1+r2))+" Ω";
    });

  experiment("18.8", "Когда луч останется в стекле?|When does light stay in the glass?",
    "Луч идёт из стекла в воздух. Измеряй угол от пунктирной нормали и найди границу полного внутреннего отражения. Показаны направления, без расчёта яркости.|Light travels from glass into air. Measure from the dashed normal to find the total internal reflection threshold. Only directions are shown, not intensity.",
    [["Угол падения, °|Incidence angle, °",0,85,35,.5],["n · стекло|n · glass",1.3,1.8,1.5,.05]],
    ({rect,txt,line,arrow},angle,n) => {
      const a=rad(angle), s=n*sin(a), critical=180*Math.asin(1/n)/PI;
      rect(0,122,560,122,"#dbe9f5",0); line(0,122,560,122,ink);
      line(280,10,280,233,"#7f8eab",2,"5 5");
      txt(22,31,tr("Воздух","Air")+" · 1",ink,17,"start");
      txt(22,224,tr("Стекло","Glass")+" · "+fmt(n),ink,17,"start");
      arrow(280-104*sin(a),122+104*cos(a),280,122,teal);
      if(s<=1) arrow(280,122,280+104*s,122-104*sqrt(1-s*s),violet);
      if(angle>0) arrow(280,122,280+104*sin(a),122+104*cos(a),amber);
      else arrow(280,166,280,198,amber);
      txt(534,224,"θ = "+fmt(angle)+"°",teal,16,"end");
      return tr("Критический угол ","Critical angle ")+fmt(critical,2)+"°   ·   "+
        (s>1 ? tr("Полное внутреннее отражение. Преломлённого луча нет.","Total internal reflection. No transmitted ray.") :
          tr("Угол преломления ","Refraction angle ")+fmt(180*Math.asin(s)/PI,2)+"°");
    });

  experiment("19.8", "Сравни размеры ядер|Compare nuclear sizes",
    "Используй приближение R = 1,2 · ∛A фм. Слева эталон A = 27. Сколько нуклонов должно быть в правом ядре, чтобы его радиус был вдвое больше?|Use the approximation R = 1.2 · ∛A fm. The left reference has A = 27. Which nucleon count doubles its radius?",
    [["A",8,240,64]],
    ({dot,line,txt},a) => {
      const unit=tr("фм","fm"), ratio=Math.cbrt(a/27);
      for(const [x,m,c,shade] of [[151,27,teal,mint],[404,a,violet,lilac]]) {
        const r=Math.cbrt(m)*13;
        dot(x,121,r,shade,c,3); dot(x,121,3,c); line(x,121,x+r,121,c,3);
        txt(x,23,"A = "+m,c,18); txt(x,228,"R ≈ "+fmt(1.2*Math.cbrt(m),2)+" "+unit,c,18);
      }
      return "R₂/R₁ ≈ "+fmt(ratio)+"   ·   V₂/V₁ ≈ "+fmt(a/27)+
        (a===216 ? tr(". Объём вырос в восемь раз.",". Volume rose eightfold.") : "");
    });

  experiment("20.19", "Затмение в миниатюре|A miniature transit",
    "Непрозрачная планета проходит через центр равномерно яркой звезды. Смещай планету и следи за кривой блеска. Как радиус влияет на глубину провала?|An opaque planet crosses a uniformly bright stellar disk along a diameter. Move the planet and track the light curve. How does radius affect transit depth?",
    [["Радиус планеты, % от звёздного|Planet radius, % of stellar",5,40,20,5],["Положение, % радиуса|Position, % of radius",-150,150,-30,5]],
    ({line,dot,curve,txt},percent,position) => {
      const r=percent/100, d=position/100;
      // Exact overlapping area of disks with radii 1 and r, divided by π.
      function blocked(x) {
        const z=abs(x);
        if(z>=1+r-1e-10) return 0;
        if(z<=1-r+1e-10) return r*r;
        const a=(z*z+1-r*r)/(2*z), b=(z*z+r*r-1)/(2*z*r);
        return (Math.acos(a)+r*r*Math.acos(b)-z*sqrt(Math.max(0,1-a*a)))/PI;
      }
      dot(133,117,65,"#f6cf73","#d38321",2);
      line(19,117,247,117,"#b78943",1.5,"5 4");
      dot(133+65*d,117,r*65,ink);
      const X=t=>410+78*t, Y=t=>57+blocked(t)*820;
      line(293,57,527,57,grid); line(293,188.2,527,188.2,grid);
      txt(288,62,"100%",ink,14,"end"); txt(288,193,"84%",ink,14,"end");
      txt(410,27,tr("Поток света","Light flux"),ink,17);
      curve(points(121,i=>{const t=i/40-1.5;return [X(t),Y(t)];}),teal,3);
      line(X(d),48,X(d),207,amber,1.5,"4 4"); dot(X(d),Y(d),5,amber);
      txt(410,231,tr("Положение","Position"),ink,16);
      return tr("Сейчас закрыто ","Currently blocked ")+fmt(100*blocked(d),2)+"%   ·   "+
        tr("Максимум ","Maximum ")+"(Rₚ/R★)² = "+fmt(100*r*r,2)+"%";
    });

  experiment("21.13", "С какого конца нумеровать?|Which end comes first?",
    "В цепи шесть атомов углерода. Двигай двойную связь, меняй направление нумерации и получи минимальный номер для названия алкена.|The chain has six carbon atoms. Move the double bond and switch numbering direction to find the lowest locant for the alkene.",
    [["Связь слева|Bond from left",1,5,4],choice("Нумерация|Numbering",["Слева|From left","Справа|From right"])],
    ({line,txt,dot},bond,reverse) => {
      const locant=reverse ? 6-bond : bond, best=Math.min(bond,6-bond);
      for(let j=1;j<=5;j++) {
        const x=58+(j-1)*89;
        if(j===bond) {line(x,111,x+89,111,amber,4);line(x,125,x+89,125,amber,4);}
        else line(x,118,x+89,118,ink,3);
      }
      for(let i=1;i<=6;i++) {
        const x=58+(i-1)*89, num=reverse ? 7-i : i;
        const h=(i===1 || i===6 ? 3 : 2)-(i===bond || i===bond+1 ? 1 : 0);
        const c = num===locant ? amber : teal;
        dot(x,118,23,"#f3f6fa",c,3); txt(x,125,"C",c,21);
        txt(x,67,num,c,19); txt(x,179,["","CH","CH₂","CH₃"][h],ink,17);
      }
      txt(280,224,"C₆H₁₂",violet,19);
      return tr("Номер связи ","Locant ")+locant+"   ·   "+(locant===best ?
        tr("Верно. Название — гекс-"+best+"-ен.","Correct. The name is hex-"+best+"-ene.") :
        tr("При нумерации с другого конца число будет меньше.","Numbering from the other end gives a lower number."));
    });

  experiment("22.27", "Шесть мест вокруг центра|Six sites around a centre",
    "Схема связей, без передачи пространственных углов. Бирюзовый лиганд занимает одно место, фиолетовая дуга соединяет два донора одного лиганда. Сохрани шесть связей, используя всего три лиганда.|This connectivity sketch omits spatial angles. Each teal ligand fills one site. A purple arc connects two donors of one ligand. Keep six bonds using just three ligands.",
    [["Бидентатных лигандов|Bidentate ligands",0,3,1]],
    ({line,dot,path,txt},pairs) => {
      const site=i=>[280+94*cos(i*PI/3),123+94*sin(i*PI/3)];
      for(let i=0;i<6;i++) line(280,123,...site(i),"#889bb2",3);
      for(let i=0;i<pairs;i++) {
        const [x,y]=site(i*2),[u,v]=site(i*2+1);
        path("M"+x+" "+y+" Q"+(280+137*cos((2*i+.5)*PI/3))+" "+(123+137*sin((2*i+.5)*PI/3))+" "+u+" "+v,violet,7);
      }
      for(let i=0;i<6;i++) {
        const [x,y]=site(i), pair=i<2*pairs;
        dot(x,y,18,pair ? violet : teal);
        txt(x,y+5,pair ? "B"+(1+Math.floor(i/2)) : "A"+(i+1-2*pairs),"white",14);
      }
      dot(280,123,24,ink); txt(280,130,"M","white",19);
      txt(45,99,"A × "+(6-2*pairs),teal,18,"start");
      txt(45,143,"B × "+pairs,violet,18,"start");
      return tr("Лигандов ","Ligands ")+(6-pairs)+"   ·   "+tr("Донорных атомов ","Donor atoms ")+
        (6-2*pairs)+" + 2 · "+pairs+" = 6"+(pairs===3 ? tr(". Цель достигнута.",". Target reached.") : "");
    });

  experiment("23.8", "Один шаг по шкале pH|One pH step",
    "Сравни две точки на логарифмической шкале. Меняй pH второй точки на единицу и наблюдай, во сколько раз различаются активности H⁺.|Compare two points on a logarithmic scale. Move the second pH one step and observe the factor between hydrogen ion activities.",
    [["pH A",3,11,5],["pH B",3,11,7]],
    ({line,dot,txt},p,q) => {
      const X=x=>62+54*(x-3);
      line(51,120,507,120,ink,2);
      for(let x=3;x<=11;x++) {
        line(X(x),109,X(x),131,ink); txt(X(x),151,x);
      }
      for(const [k,name,y,c] of [[p,"A",59,teal],[q,"B",199,violet]]) {
        line(X(k),y,X(k),y<120 ? 106 : 159,c,2,"4 4");
        dot(X(k),y,19,c); txt(X(k),y+6,name,"white",18);
      }
      txt(280,23,"a(H⁺) = 10⁻ᵖᴴ",ink,18);
      return p===q ? tr("Активности одинаковы. Отношение 1.","Equal activities. Ratio 1.") :
        tr("Бо́льшая активность в ","Higher activity at ")+(p<q ? "A" : "B")+"   ·   10^"+abs(p-q)+" = "+
        fmt(10**abs(p-q))+tr(" раз"," times");
    });

  experiment("24.26", "Площади генотипов|Genotype areas",
    "В модели Харди — Вайнберга частота A равна p в обоих наборах гамет. Меняй p и найди максимум суммарной доли двух областей Aa.|In the Hardy–Weinberg model, both gamete pools have A frequency p. Change p to maximise the combined share of the two Aa regions.",
    [["p, %",0,100,35,5]],
    ({rect,txt},percent) => {
      const p=percent/100, q=1-p, w=190*p, h=190*q;
      const area=(x,y,a,b,c,label)=>{
        if(a<=0||b<=0) return;
        rect(x,y,a,b,c,0,"white");
        if(Math.min(a,b)>32) txt(x+a/2,y+b/2+6,label,"white",16);
      };
      area(62,27,w,w,teal,"AA"); area(62+w,27,h,w,violet,"Aa");
      area(62,27+w,w,h,violet,"Aa"); area(62+w,27+w,h,h,amber,"aa");
      for(const [j,label,c,value] of [[0,"AA",teal,p*p],[1,"Aa",violet,2*p*q],[2,"aa",amber,q*q]]) {
        rect(300,54+54*j,20,20,c,4);
        txt(332,70+54*j,label+" · "+fmt(100*value,2)+"%",c,18,"start");
      }
      return "q = "+fmt(q)+"   ·   2pq = "+fmt(2*p*q,4)+
        (p===.5 ? tr(". Максимум 50 % при равных частотах.",". Maximum of 50% at equal frequencies.") : "");
    });

  experiment("25.12", "Размер на иллюстрации|Measuring a drawing",
    "На условном рисунке длина масштабной линейки соответствует 5 мкм. Меняй масштаб всей иллюстрации. Какие величины сохраняются?|The scale bar in this schematic represents 5 μm. Resize the whole drawing. Which quantities stay the same?",
    [["Длина объекта, мкм|Object length, μm",5,25,15],["Масштаб, %|Display scale, %",50,150,100,10]],
    ({rect,line,txt,dot},length,zoom) => {
      const scale=zoom/10, width=length*scale, height=2.8*scale;
      const x=280-width/2, y=88-height/2;
      rect(x,y,width,height,mint,height/2,teal);
      dot(x+width*.42,88,height*.25,"#7ab9c5");
      line(x,47,x+width,47,violet); line(x,41,x,53,violet); line(x+width,41,x+width,53,violet);
      const bar=5*scale;
      line(x,164,x+bar,164,ink,4); line(x,157,x,171); line(x+bar,157,x+bar,171);
      txt(x+bar/2,198,"5 "+tr("мкм","μm"),ink,18);
      txt(280,29,"L",violet,18);
      return "L = "+fmt(width/bar)+" × 5 "+tr("мкм","μm")+" = "+length+" "+tr("мкм","μm")+"   ·   "+
        tr("Отношение длин не зависит от масштаба.","The length ratio is independent of scale.");
    });

  const locations=["Нет|Absent","A","B","A + B"];
  experiment("26.27", "Общие виды двух участков|Shared species on two plots",
    "Поочерёдно меняй, где встречается каждый вид. Добейся одинаковых непустых списков, а затем убери все общие виды.|Cycle each species through locations. Make both lists identical and nonempty, then remove every shared species.",
    points(5,i=>choice("Вид "+(i+1)+"|Species "+(i+1),locations,[1,3,2,1,2][i])),
    ({dot,txt},...sites) => {
      dot(221,122,108,mint,teal); dot(339,122,108,"#e6def9aa",violet);
      txt(173,70,"A",teal,21); txt(387,70,"B",violet,21);
      const drawn=[0,0,0,0];
      sites.forEach((s,i)=>{
        if(!s) return;
        const j=drawn[s]++;
        const x=s===3 ? 280 : (s===1 ? 153 : 370) + (j%2)*37;
        const y=s===3 ? 58+j*32 : 101+Math.floor(j/2)*37;
        dot(x,y,14,s===3 ? ink : s===1 ? teal : violet);
        txt(x,y+5,i+1,"white",15);
      });
      const union=drawn[1]+drawn[2]+drawn[3];
      if(!union) return tr("Оба списка пусты. В этой модели 0/0 не определено. Добавь вид.","Both lists are empty. In this model 0/0 is undefined. Add a species.");
      return tr("Общих видов ","Shared species ")+drawn[3]+"   ·   "+tr("Всего разных ","Distinct species ")+union+
        "   ·   J = "+drawn[3]+"/"+union+" ≈ "+fmt(drawn[3]/union);
    });

  experiment("27.25", "Где находится очаг?|Locating an earthquake focus",
    "Местная плоская модель. Изменяй глубину очага и расстояние станции от эпицентра. Найди прямое расстояние 13 км двумя способами.|Use a local flat model. Adjust focal depth and station distance from the epicentre. Find two ways to get a direct distance of 13 km.",
    [["Глубина, км|Depth, km",1,15,9],["До эпицентра, км|To epicentre, km",0,25,12]],
    ({line,rect,txt,dot},h,d) => {
      const x=148, y=49, fx=x+11*d, fy=y+11*h, distance=hypot(h,d);
      rect(0,y,560,244-y,"#f5e5ce",0); line(0,y,560,y,ink);
      line(x,y,x,fy,violet,3,"5 4"); line(x,fy,fx,y,teal,3);
      dot(x,y,5,violet); dot(x,fy,6,amber); dot(fx,y,6,teal);
      txt(x-9,y-14,tr("Эпицентр","Epicentre"),violet,15,"end");
      txt(fx+7,y-14,tr("Станция","Station"),teal,15,"start");
      txt(x-13,fy+8,tr("Очаг","Focus"),amber,16,"end");
      txt(451,220,tr("Разрез","Cross-section"),ink,16);
      return "D = √("+h+"² + "+d+"²) ≈ "+fmt(distance)+" "+tr("км","km")+
        (distance===13 ? tr(". Расстояние найдено.",". Target reached.") : "");
    });

  experiment("101.19", "Собери молекулы A₂B|Assemble A₂B molecules",
    "В модели 2A + B → A₂B одна молекула требует два атома A и один B. Сколько целых молекул получится? Убери остаток, сохранив хотя бы три молекулы.|In the model 2A + B → A₂B, each molecule needs two A atoms and one B atom. How many whole molecules can form? Leave no atoms unused while making at least three molecules.",
    [["A",1,16,9],["B",1,8,6]],
    ({line,dot,txt},a,b) => {
      const n=Math.min(Math.floor(a/2),b), leftA=a-2*n, leftB=b-n;
      txt(28,28,tr("Молекулы","Molecules")+" A₂B",ink,17,"start");
      for(let j=0;j<n;j++) {
        const x=58+63*j;
        line(x-16,81,x,59); line(x,59,x+16,81);
        for(const [t,u,v,c] of [["A",-16,81,teal],["A",16,81,teal],["B",0,59,violet]]) {
          dot(x+u,v,13,c); txt(x+u,v+5,t,"white",14);
        }
      }
      line(24,111,536,111,grid);
      txt(28,141,tr("Остаток","Unused"),ink,17,"start");
      for(const [count,label,y,c] of [[leftA,"A",168,teal],[leftB,"B",208,violet]]) {
        txt(28,y+5,label+" × "+count,c,16,"start");
        for(let j=0;j<count;j++) dot(105+26*j,y,10,c);
      }
      return "A₂B = min(⌊"+a+"/2⌋, "+b+") = "+n+"   ·   "+
        (leftA===0 && leftB===0 ? n>=3 ? tr("Все условия выполнены.","All goals met.") :
          tr("Остатка нет. Собери минимум три молекулы.","No leftovers. Make at least three molecules.") :
          leftB>0 ? tr("Для продолжения не хватает A.","More A is needed to continue.") :
          leftA<2 ? tr("Для ещё одной молекулы нужны оба элемента.","Another molecule requires more of both elements.") :
          tr("Для продолжения не хватает B.","More B is needed to continue."));
    });

  experiment("102.10", "Выравнивание концентраций|Concentrations approach equilibrium",
    "Два равных объёма обмениваются за шаг одной пятой содержимого каждого. Это дискретная модель диффузии. Сравни встречные потоки в начале и через несколько шагов.|Two equal volumes exchange one fifth of each side’s contents per step. This is a discrete diffusion model. Compare opposite flows at the start and several steps later.",
    [["Слева вначале, %|Initially on left, %",0,100,90,5],["Число шагов|Steps",0,12,2]],
    ({line,rect,txt,arrow},left,steps) => {
      const a=50+(left-50)*.6**steps, b=100-a, next=.2*(a-b);
      for(const [x,p,c] of [[42,a,teal],[364,b,violet]]) {
        rect(x,43,154,158,"white",5,grid);
        rect(x+3,198-1.52*p,148,1.52*p,c,3);
        txt(x+77,29,fmt(p,2)+"%",c,18);
      }
      line(280,54,280,191,grid,2,"5 6");
      if(a>0) arrow(208,93,208+1.4*a,93,teal);
      if(b>0) arrow(352,152,352-1.4*b,152,violet);
      txt(280,78,fmt(.2*a,2),teal,17); txt(280,178,fmt(.2*b,2),violet,17);
      txt(280,232,tr("Вместе 100 условных единиц","Total of 100 model units"),ink,16);
      return tr("За следующий шаг ","During the next step ")+
        (next===0 ? tr("потоки равны. Обмен продолжается.","flows balance. Exchange continues.") :
          tr("чистый перенос ","net transfer is ")+fmt(abs(next))+
          (next>0 ? tr(" вправо."," to the right.") : tr(" влево."," to the left.")));
    });

  experiment("103.14", "Полусумматор из двух вентилей|A two-gate half adder",
    "Меняй разряды A и B. Проследи, какой выход даёт младший разряд S и когда возникает перенос C. Прочти результат в порядке CS.|Toggle A and B. Track the low bit S and find when the carry C appears. Read the result in CS order.",
    [choice("A",["0","1"],1),choice("B",["0","1"],0)],
    ({line,dot,txt,rect,path},a,b) => {
      const color=v=>v ? teal : "#889bb0", sum=a^b, carry=a&b;
      for(const [name,v,y] of [["A",a,58],["B",b,186]]) {
        rect(30,y-22,80,44,v ? teal : ink,10); txt(70,y+6,name+" = "+v,"white",17);
      }
      line(110,58,224,58,color(a),3);
      path("M145 58 V166 H224",color(a),3);
      line(110,186,224,186,color(b),3);
      path("M184 186 V175 Q196 166 184 157 V78 H224",color(b),3);
      dot(145,58,5,color(a)); dot(184,186,5,color(b));
      for(const [name,y,v,label] of [["XOR",68,sum,"S"],["AND",176,carry,"C"]]) {
        rect(224,y-30,104,60,v ? mint : "#e4e9f1",9,color(v));
        txt(276,y+6,name,ink,18);
        line(328,y,396,y,color(v),3);
        rect(396,y-22,120,44,v ? teal : ink,10); txt(456,y+6,label+" = "+v,"white",17);
      }
      return "S = "+a+" ⊕ "+b+" = "+sum+"   ·   C = "+a+" ∧ "+b+" = "+carry+"   ·   "+
        tr("Сумма ","Sum ")+carry+sum+"₂ = "+(a+b)+"₁₀";
    });

  SP.W.uSciWorkshop = ({key}) => experiments.get(key)();
  SP.higher.scienceWorkshop = lesson => {
    const key = lesson.subject.n + "." + lesson.id;
    return !lesson.control && experiments.has(key) ? W("uSciWorkshop", {key}) : null;
  };
  SP.higher.scienceWorkshop.keys = new Set(experiments.keys());
})();
