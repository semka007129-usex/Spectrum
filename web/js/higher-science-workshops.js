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
      const X = t => 280+152*t, Y = y => 184-36*y;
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
      const t=rad(angle), x=cos(t), y=-sin(t), d=3*x-3*y, X=212, Y=119;
      const a=X+24*d*x, b=Y+24*d*y;
      const span=Math.min(184,103/Math.max(.001,abs(y)));
      line(X-span*x,Y-span*y,X+span*x,Y+span*y,"#8697ae",2);
      arrow(X,Y,X+72,Y-72,violet); line(a,b,X+72,Y-72,amber,2,"6 4");
      arrow(X,Y,a,b,teal); dot(a,b,5); dot(X,Y,4,ink);
      for(const [row,col,caption] of [[0,violet,"v = (3, 3)"],[1,teal,tr("Проекция","Projection")],[2,amber,tr("Остаток","Residual")]]){
        const y0=78+row*40;
        line(406,y0,429,y0,col,3,row===2?"6 4":"none");
        txt(440,y0+5,caption,col,16,"start");
      }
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
    [["n",1,8,3],choice("График|Curve",["ψ","∣ψ∣²"])],
    ({line,txt,curve,dot},n,density) => {
      const X=t=>56+448*t, base=density ? 196 : 122;
      line(56,35,56,201,ink,4); line(504,35,504,201,ink,4); line(56,base,504,base,grid);
      curve(points(257,i=>{
        const x=i/256, wave=sin(n*PI*x);
        return [X(x),base-(density ? 149*wave*wave : 68*wave)];
      }),density ? violet : teal);
      for(let i=1;i<n;i++) dot(X(i/n),base,5,amber);
      txt(56,227,"0"); txt(504,227,"L");
      txt(280,25,density ? "L · ∣ψ(x)∣² / 2 = sin²(nπx/L)" : "√(L/2) · ψ = sin(nπx/L)",ink,18);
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
      return "I₁ + I₂ ≈ "+fmt(i1+i2)+" "+tr("А","A")+"   ·   R = 12 / (I₁ + I₂) ≈ "+fmt(r1*r2/(r1+r2))+" Ω";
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

  experiment("19.30", "Раздели две линии спектра|Separate two spectral lines",
    "Две линии дают гауссовы пики одинаковой ширины. Высота каждого принята за единицу. Тёмная кривая показывает их сумму без шума, оранжевый отрезок — ширину первого пика на половине высоты. Сужай пики при неизменных энергиях.|Two lines give Gaussian peaks of equal width. Each has unit height. The dark curve shows their sum without noise. The orange segment marks the first peak’s full width at half maximum. Narrow the peaks at fixed energies.",
    [["Ширина на полувысоте, кэВ|Full width at half maximum, keV",1,10,8],["Разность энергий, кэВ|Energy gap, keV",1,10,3]],
    ({line,curve,txt,dot},w,d) => {
      const unit=tr("кэВ","keV"), X=e=>46+(e-90)*16, Y=h=>200-82*h;
      const peak=(e,centre)=>Math.exp(-4*Math.LN2*((e-centre)/w)**2);
      line(X(90),Y(0),X(120),Y(0));
      for(const h of [0,.5,1,1.5,2]){
        txt(35,Y(h)+5,fmt(h),ink,13,"end");
        if(h)line(X(90),Y(h),X(120),Y(h),grid,1,"3 5");
      }
      for(let e=90;e<=120;e+=5){
        line(X(e),Y(0),X(e),Y(0)+4);
        txt(X(e),222,e,ink,14);
      }
      txt(286,240,tr("Энергия, кэВ","Energy, keV"),ink,14);
      txt(46,20,"100 "+unit,teal,15,"start");
      txt(286,20,(100+d)+" "+unit,violet,15);
      txt(526,20,tr("Сумма","Sum"),ink,15,"end");
      for(const [color,f] of [[teal,e=>peak(e,100)],[violet,e=>peak(e,100+d)],
                              [ink,e=>peak(e,100)+peak(e,100+d)]]) {
        curve(points(301,i=>[X(90+i/10),Y(f(90+i/10))]),color,color===ink?3:2.5,color===ink?"none":"5 4");
      }
      const l=X(100-w/2),r=X(100+w/2),half=Y(.5);
      line(l,half,r,half,amber,3);
      dot(l,half,4,amber);dot(r,half,4,amber);
      // The midpoint of two equal Gaussians changes from a maximum to
      // a minimum at d = 2σ. This is a shape test for the noiseless sum.
      const two=d>w/sqrt(2*Math.LN2);
      return "E₁ = 100 "+unit+" · E₂ = "+(100+d)+" "+unit+
        tr(" · Ширина первого пика относительно E₁ = "," · First peak width relative to E₁ = ")+w+"%. "+
        (two ? tr("В сумме два максимума.","The sum has two maxima.") :
          tr("В сумме один максимум.","The sum has a single maximum."));
    });

  experiment("20.19", "Затмение в миниатюре|A miniature transit",
    "Непрозрачная планета проходит через центр равномерно яркой звезды. Смещай планету и следи за кривой блеска. Как радиус влияет на глубину провала?|An opaque planet crosses a uniformly bright stellar disk along a diameter. Move the planet and track the light curve. How does radius affect transit depth?",
    [["Радиус планеты, % от звёздного|Planet radius, % of stellar radius",5,40,20,5],["Положение, % радиуса звезды|Position, % of stellar radius",-150,150,-30,5]],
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

  experiment("20.22", "Звезда на диаграмме|Placing a star on the diagram",
    "Меняй температуру и радиус модели. Оранжевое кольцо отмечает Солнце. Двигай точку вверх при одной температуре. Во сколько раз нужно изменить радиус, чтобы подняться на одно деление по вертикали?|Vary the model’s temperature and radius. The orange ring marks the Sun. Move the point up at fixed temperature. By what factor must you change the radius to rise one vertical interval?",
    [["Температура, К|Temperature, K",3000,12000,9000,100],
      choice("Радиус|Radius",["0,01 R☉|0.01 R☉","0,1 R☉|0.1 R☉","1 R☉","10 R☉","100 R☉"],1)],
    ({line,txt,dot},t,k) => {
      const radius=10**(k-2), luminosity=radius**2*(t/5772)**4;
      const X=v=>85+(12000-v)/9000*436, Y=power=>106-14*power;
      txt(118,15,"L / L☉",ink,14);
      for(let i=0;i<7;i++){
        const y=Y(6-2*i);
        line(85,y,521,y,grid,1.3);
        txt(71,y+5,["10⁶","10⁴","10²","1","10⁻²","10⁻⁴","10⁻⁶"][i],ink,15,"end");
      }
      for(const value of [12000,10500,9000,7500,6000,4500,3000]){
        const x=X(value);
        line(x,22,x,190,grid,1.3);
        txt(x,210,value,ink,14);
      }
      txt(303,234,tr("Эффективная температура, К","Effective temperature, K"),ink,16);
      const x=X(t), y=Y(Math.log10(luminosity));
      line(85,y,x,y,teal,1.6,"4 4"); line(x,y,x,190,teal,1.6,"4 4");
      dot(X(5772),Y(0),9,"none",amber,2.5);
      dot(x,y,6,teal,"white",1.3);
      return "T☉ = 5772 K   ·   L / L☉ = (R / R☉)² × (T / T☉)⁴ ≈ "+fmt(+luminosity.toPrecision(4),10);
    });

  experiment("21.6", "Какие атомы скрыты?|Which atoms are implicit?",
    "Посчитай атомы углерода, затем раскрой подписи. Переключись с цепи на кольцо. Что произойдёт с числом атомов C, если одну вершину займёт кислород?|Count the carbon atoms, then reveal the labels. Switch from the chain to a ring. What happens to the carbon count if oxygen takes the place of one vertex?",
    [choice("Скелет|Skeleton",["Цепь|Chain","Кольцо с ветвью|Branched ring","Кольцо с O|Ring with O"]),
      choice("Подписи|Labels",["Скрыты|Off","Видны|On"])],
    ({line,txt,dot},state,show) => {
      const corners=state ? points(5,i=>[232+97*sin(rad(i*72)),123-97*cos(rad(i*72))])
        : points(5,i=>[78+101*i,i%2 ? 86 : 144]);
      if(state) corners.push([corners[1][0]+102*cos(rad(18)),corners[1][1]-102*sin(rad(18))]);
      const edges=state ? [[0,1],[1,2],[2,3],[3,4],[4,0],[1,5]] : [[0,1],[1,2],[2,3],[3,4]];
      const count=Array(corners.length).fill(0);
      for(const [a,b] of edges){
        line(...corners[a],...corners[b],ink,3); count[a]++; count[b]++;
      }
      const oxygen=state===2;
      corners.forEach(([x,y],i)=>{
        const o=oxygen && !i;
        if(!show && !o)return;
        dot(x,y,o?15:24,"#f3f6fa");
        txt(x,y+7,o?"O":["","CH₃","CH₂","CH"][count[i]],o?amber:teal,20);
      });
      if(!show)return tr("Сначала посчитай концы, углы и точки ветвления.","Start with the unlabelled ends, corners and branch points.");
      return [tr("Два конца и три угла","Two ends and three corners")+"   ·   C₅H₁₂",
        tr("Пять C в кольце и один на конце ветви","Five C in the ring and one at the end of the branch")+"   ·   C₆H₁₂",
        tr("Четыре C в кольце и один на конце ветви","Four C in the ring and one at the end of the branch")+"   ·   C₅H₁₀O"][state];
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

  experiment("21.25", "По какую сторону двойной связи?|Which side of the double bond?",
    "Сравни две схемы бут-2-ена. Поменяй местами группы справа, затем замени одну из двух групп CH₃ на H и повтори сравнение. Смена рисунка здесь не изображает вращение вокруг C=C.|Compare two drawings of but-2-ene. Swap the groups on the right, then replace one of the two CH₃ groups with H and compare again. The change of drawing does not represent rotation about C=C.",
    [choice("Алкен|Alkene",["Бут-2-ен|But-2-ene","Пропен|Propene"]),
      choice("Справа|Right side",["CH₃ сверху|CH₃ above","CH₃ снизу|CH₃ below"])],
    ({line,txt},short,swap)=>{
      for(const y of [114,126]) line(227,y,333,y,ink,3);
      for(const [x,side] of [[210,-1],[350,1]]){
        txt(x,128,"C",ink,24);
        for(const sign of [-1,1]){
          const methyl=side<0 ? !short && sign<0 : (sign>0)===!!swap;
          line(x+9*side,120+14*sign,x+38*side,120+64*sign,methyl?teal:ink,3);
          txt(x+48*side,128+83*sign,methyl?(side===1?"CH₃":"H₃C"):"H",methyl?teal:ink,20);
        }
      }
      return short ? tr("Два H слева. Обе записи дают один и тот же пропен.","Two H atoms on the left. Both drawings give the same propene.") :
        swap ? tr("Транс-бут-2-ен. Группы CH₃ по разные стороны.","Trans-but-2-ene. The CH₃ groups are on opposite sides.") :
        tr("Цис-бут-2-ен. Обе группы CH₃ с одной стороны.","Cis-but-2-ene. Both CH₃ groups are on the same side.");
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

  experiment("23.12","Соседи по виткам|Across the turns",
    "Развернём участок идеальной α-спирали в числовую ленту из 11 остатков. Выбери карбонильную группу C=O. Найдётся ли справа от неё партнёр для водородной связи внутри отрезка?|Read an ideal 11-residue α helix as a numbered strip. Choose a carbonyl group, C=O. Can you find its hydrogen bond partner to the right within the strip?",
    [["Номер остатка i|Residue number i",1,11,3]],
    ({line,txt,path,dot},i)=>{
      const x=n=>46+(n-1)*47, j=i+4;
      line(x(1),138,x(11),138,ink,3);
      if(j<=11){
        path("M"+x(i)+" 113 V91 Q"+x(i)+" 70 "+(x(i)+23)+" 70 H"+(x(j)-23)+" Q"+x(j)+" 70 "+x(j)+" 91 V113",violet,3,"none","6 5");
        txt(x(i)+94,44,"C=O ··· H–N",violet,20);
        txt(x(j),190,"N–H",violet,17);
      }else txt(280,71,"i + 4 = "+j+" > 11",amber,22);
      for(let n=1;n<=11;n++){
        const c=n===i?teal:n===j?violet:mint;
        dot(x(n),138,19,c); txt(x(n),144,n,c===mint?ink:"white",16);
      }
      txt(x(i),190,"C=O",teal,17);
      return j<=11 ? "C=O ("+i+") ··· H–N ("+j+")   ·   "+i+" + 4 = "+j :
        tr("За пределами отрезка. В паре понадобился бы остаток ","Outside the strip. The pair would need residue ")+j+".";
    });

  experiment("23.18","Сколько концов у ветвей?|Counting branch tips",
    "Кружок обозначает остаток глюкозы. Серые линии показывают связи α(1→4), фиолетовые — α(1→6). Добавляй короткие ветви и считай бирюзовые невосстанавливающие концы. Это схема связей, размеры условны.|Each circle is a glucose residue. Grey links are α(1→4) and purple links are α(1→6). Add short branches and count the teal nonreducing ends. This diagram shows connectivity only.",
    [["Число ветвей|Branches",0,7,3]],
    ({dot,txt,line},n)=>{
      const x=i=>48+58*i;
      line(x(0),151,x(8),151,"#8093a9",4);
      for(const b of [4,2,6,3,7,1,5].slice(0,n)){
        line(x(b),101,x(b),151,violet,4);
        line(x(b),51,x(b),101,"#8093a9",4);
        dot(x(b),101,15,mint,teal); dot(x(b),51,16,teal);
      }
      for(let i=0;i<=8;i++)dot(x(i),151,16,i===0?amber:i===8?teal:mint,i===0?amber:teal);
      txt(29,205,tr("Восстанавливающий","Reducing end"),amber,16,"start");
      txt(531,205,tr("Невосстанавливающий","Nonreducing end"),teal,16,"end");
      return tr("Остатков ","Residues ")+(9+2*n)+"   ·   "+tr("Связей ","Links ")+(8+2*n)+"   ·   "+
        tr("Невосстанавливающих концов ","Nonreducing ends ")+"1 + "+n+" = "+(n+1);
    });

  experiment("23.23","Общие рёбра стероидного ядра|Shared edges in a steroid nucleus",
    "Вершины обозначают атомы углерода. Пристроим к первому кольцу по очереди ещё три. Сколько новых атомов добавит последнее кольцо? Показано только соединение колец, без заместителей и кратности связей.|Each vertex is a carbon atom. Add three more rings, one by one. How many new atoms does the last ring add? Only the ring connections are shown. Substituents and bond orders are omitted.",
    [["Число колец|Rings",1,4,3]],
    ({dot,txt,path,line},k)=>{
      const w=54*sqrt(3),x=151,groups=[[x,162],[x+w,162],[x+1.5*w,81],[x+2*w+27/Math.tan(PI/5),81]];
      const vertices=new Map(),edges=new Map();
      for(let i=0;i<k;i++){
        const [cx,cy]=groups[i], n=i===3?5:6, r=n===6?54:27/sin(PI/5);
        const ring=points(n,j=>[cx+r*cos(2*PI*j/n+(n===6?PI/6:0)),cy+r*sin(2*PI*j/n+(n===6?PI/6:0))]);
        const id=([a,b])=>Math.round(a)+","+Math.round(b);
        for(let j=0;j<n;j++){
          const a=ring[j],b=ring[(j+1)%n],key=[id(a),id(b)].sort().join(":");
          if(!vertices.has(id(a)))vertices.set(id(a),[...a,i]);
          edges.set(key,[...a,...b,edges.has(key)]);
        }
        path("M"+ring.map(p=>p.join(" ")).join(" L")+" Z",ink,2,i===k-1?mint:lilac);
        txt(cx,cy+6,"ABCD"[i],ink,19);
      }
      for(const [a,b,c,d,shared] of edges.values())if(shared)line(a,b,c,d,amber,6);
      for(const [px,py,i] of vertices.values())dot(px,py,6,i===k-1?teal:violet);
      return tr("Разных атомов C ","Distinct carbon atoms ")+[6,4,4,3].slice(0,k).join(" + ")+(k>1?" = "+vertices.size:"")+
        "   ·   "+tr("Общих рёбер ","Shared edges ")+(k-1);
    });

  experiment("24.7","Два способа записать AaBb|Two arrangements for AaBb",
    "Каждая полоса — одна хромосома пары. Сравни два возможных расположения вариантов. Какие буквы находятся на одной хромосоме с A в каждом случае?|Each strip is one chromosome of a pair. Compare two possible arrangements. Which letter shares a chromosome with A in each case?",
    [choice("Вариант|Arrangement",["1","2"])],
    ({line,rect,txt,dot},s)=>{
      const rows=s ? ["Ab","aB"] : ["AB","ab"];
      for(const x of [165,335])line(x,30,x,218,"#8499b6",2,"4 6");
      for(const [i,y,c] of [[0,77,teal],[1,167,violet]]){
        rect(60,y-15,380,30,c,15);
        for(const [j,x] of [[0,165],[1,335]]){
          dot(x,y,24,"white",c,3);
          txt(x,y+7,rows[i][j],c,23);
        }
        txt(493,y+7,rows[i],c,22);
      }
      return tr("Генотип AaBb. По хромосомам ","Genotype AaBb. On the two chromosomes, ")+rows.join(" / ")+".";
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

  experiment("25.22","Что означает «9 + 2»?|What does “9 + 2” mean?",
    "Это поперечный срез типичного подвижного жгутика эукариот. Проследи за внешними дублетами и сравни их с одиночными трубочками в центре. Показаны только микротрубочки.|This is a cross section of a typical motile eukaryotic flagellum. Follow the outer doublets and compare them with the central singlets. Only microtubules are shown.",
    [choice("Выделить|Highlight",["Дублеты|Doublets","Центр|Centre","Всё|All"])],
    ({dot,txt},focus)=>{
      const outer=focus===1?"#95a4b9":teal, inner=focus===0?"#95a4b9":violet;
      for(let i=0;i<9;i++){
        const a=i*2*PI/9-PI/2;
        for(const [j,color,fill] of [[1,outer,focus===1?"white":mint],[-1,outer,"white"]]){
          const x=171+78*cos(a)-8*j*sin(a), y=122+78*sin(a)+8*j*cos(a);
          dot(x,y,10,fill,color,3);
        }
        txt(171+107*cos(a),127+107*sin(a),i+1,outer,14);
      }
      for(const x of [158,184])dot(x,122,10,"white",inner,3);
      txt(312,78,tr("По краю","Around the edge"),outer,17,"start");
      txt(312,107,"9 × 2 = 18",outer,22,"start");
      txt(312,158,tr("В центре","At the centre"),inner,17,"start");
      txt(312,187,"2 × 1 = 2",inner,22,"start");
      return [
        tr("У двух трубочек одного дублета есть общий участок стенки.","The two tubules in a doublet share part of their wall."),
        tr("В центре две отдельные полные микротрубочки.","The centre contains two separate complete microtubules."),
        tr("Девять дублетов и две одиночные трубочки. Всего 18 + 2 = 20.","Nine doublets and two singlets give 18 + 2 = 20 tubules in all.")
      ][focus];
    });

  const locations=["Нет|Absent","A","B","A + B"];
  experiment("26.14","Доля от какой группы?|Which denominator?",
    "По вертикали — доля исходного поколения, по горизонтали — возраст. Меняй долю доживших до двух лет и долю выживших за следующий год среди двухлетних. Точки соединены только для наглядности.|The vertical axis shows the fraction of the original cohort, the horizontal axis age. Vary survival to age two and survival through the next year among two-year-olds. Lines only connect observations.",
    [["До двух лет, %|To age two, %",10,100,60,5],["Из двухлетних до трёх, %|From two to three, %",0,100,75,5]],
    ({txt,dot,line,curve},a,b)=>{
      const c=a*b/100, Y=t=>198-t*1.52;
      for(let t=0;t<=100;t+=25){
        line(72,Y(t),517,Y(t),grid,1.3);
        txt(60,Y(t)+5,t+"%",ink,14,"end");
      }
      for(const [x,age] of [[84,0],[360,2],[498,3]])txt(x,225,age+tr(" г."," yr"),ink,16);
      curve([[84,Y(100)],[360,Y(a)]],teal,3);
      curve([[360,Y(a)],[498,Y(c)]],violet,3);
      for(const [x,n,col] of [[84,100,teal],[360,a,teal],[498,c,violet]]){
        dot(x,Y(n),6,col); txt(x,Y(n)-15,fmt(n,2)+"%",col,17);
      }
      return tr("К трём годам от исходной группы ","Surviving to age three from the original cohort ")+
        a+"% × "+b+"% = "+fmt(c,2)+"%";
    });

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

  experiment("26.29","Сколько леса в глубине?|How much interior forest?",
    "Оба участка занимают 6400 м². На схеме они показаны в одном масштабе. Меняй глубину влияния края. Где раньше исчезнет бирюзовая внутренняя часть?|The two patches each cover 6,400 m² and are drawn to the same scale. Vary the distance that edge effects reach. Which patch loses its teal interior first?",
    [["Глубина, м|Edge depth, m",0,45,10]],
    ({rect,txt},d)=>{
      const areas=[];
      for(const [cx,w,h] of [[114,80,80],[382,160,40]]){
        const scale=1.86,a=Math.max(0,w-2*d),b=Math.max(0,h-2*d);
        txt(cx,24,w+" × "+h+tr(" м"," m"),ink,17);
        rect(cx-w*scale/2,115-h*scale/2,w*scale,h*scale,peach,0,amber);
        if(a*b)rect(cx-a*scale/2,115-b*scale/2,a*scale,b*scale,teal,0);
        txt(cx,222,a+" × "+b+" = "+a*b+tr(" м²"," m²"),teal,17);
        areas.push(a*b);
      }
      return tr("Площадь ядра в квадрате ","Square core area ")+areas[0]+tr(" м²   ·   в прямоугольнике "," m²   ·   rectangle core area ")+areas[1]+tr(" м²"," m²");
    });

  experiment("27.15","Возраст в ядре складки|Age at the core of a fold",
    "Цвета обозначают пласты трёх возрастов. Мысленно убери всё выше пунктира. Прочти возраст оставшихся пород вдоль горизонтального среза. Где молодые породы в середине?|Colours represent beds of three ages. Imagine removing everything above the dashed line. Read the ages along the horizontal cut. When are the youngest beds in the middle?",
    [choice("Изгиб|Bend",["Вниз|Down","Вверх|Up"]),choice("Вид|View",["Разрез|Section","После размыва|After erosion"])],
    ({path,txt,line,rect},up,cut)=>{
      const ages=up?[50,70,90,70,50]:[90,70,50,70,90];
      const layer=(y,n)=>points(81,k=>[30+500*k/80,y+(up?1:-1)*73*(k/40-1)**2+n]);
      const first=layer(up?57:140,0),second=layer(up?57:140,25);
      rect(30,34,500,156,peach,0);
      for(const [pts,color] of [[first,mint],[second,lilac]]){
        path("M30 190 L"+pts.map(p=>p.join(" ")).join(" L")+" L530 190 Z",color,1,color);
      }
      if(cut)rect(25,27,510,84,"#f3f6fb",0);
      line(30,111,530,111,ink,2,"6 5");
      for(const [i,x] of [47,94,280,466,513].entries()){
        rect(x-16,97,32,28,"white",7);
        txt(x,117,ages[i],ink,16);
      }
      txt(280,23,tr("Возраст пород, млн лет","Age of beds, million years"),ink,16);
      for(const [x,color,age] of [[124,peach,50],[245,mint,70],[367,lilac,90]]){
        rect(x,209,22,22,color,3); txt(x+32,226,age,ink,16,"start");
      }
      return ages.join(" → ")+(up?tr(". Древнее ядро, антиклиналь.",". Older core, anticline."):tr(". Молодое ядро, синклиналь.",". Younger core, syncline."));
    });

  experiment("27.16","Движение по разлому|Slip along a fault",
    "Слева и справа цветом отмечен один пласт. У правого блока основание лежит на наклонной плоскости разлома. Смотри, как меняется высота пласта на этом блоке при сбросе и при обратном движении.|Colour marks the same bed on both sides. The right block rests above the inclined fault plane. Track its bed elevation during normal slip and when the motion is reversed.",
    [["Подъём или опускание, м|Rise or drop, m",-12,12,-6]],
    ({line,arrow,txt,path},dy)=>{
      const x=y=>205+.66*y, shift=-dy*4;
      function patch(a,b,right,c){
        const edge=right?535:25;
        path("M"+edge+" "+a+" H"+x(a)+" L"+x(b)+" "+b+" H"+edge+" Z",c,1,c);
      }
      for(const [r,s] of [[false,0],[true,shift]]){
        patch(36,111+s,r,peach); patch(111+s,133+s,r,teal); patch(133+s,206,r,lilac);
      }
      line(x(36),36,x(206),206,ink,3);
      if(dy){
        line(x(122),122,515,122,ink,1.8,"6 6");
        arrow(477,122,477,122+shift,ink);
      }
      txt(126,23,tr("Лежачий блок","Footwall"),ink);
      txt(403,23,tr("Висячий блок","Hanging wall"),ink);
      txt(280,232,tr("Вертикальная разность ","Vertical offset ")+(dy>0?"+":"")+dy+tr(" м"," m"),ink,16);
      return dy===0 ? tr("Пласт на одной высоте. Смещения нет.","The marker bed is level. No displacement.") :
        dy<0 ? tr("Висячий блок ниже. Это сброс.","The hanging wall is lower. This is a normal fault.") :
        tr("Висячий блок выше. Это взброс.","The hanging wall is higher. This is a reverse fault.");
    });

  experiment("27.25", "Где находится очаг?|Locating an earthquake focus",
    "Местная плоская модель. Изменяй глубину очага и расстояние станции от эпицентра. Найди три сочетания, при которых по прямой до очага 13 км. В одном из них станция стоит прямо над очагом.|Use a local flat model. Adjust focal depth and station distance from the epicentre. Find three combinations that put the focus 13 km from the station in a straight line. In one, the station sits directly above the focus.",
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
        (h*h+d*d===169 ? tr(". Расстояние найдено.",". Target reached.") : "");
    });

  experiment("91.12", "После пика импульса|After the spike",
    "Сдвигай метку по условному графику нейрона. Пунктир показывает потенциал покоя. На каком участке потенциал приближается к нему сверху?|Follow the marker on this illustrative neuronal trace. The dashed line marks rest. Where does voltage approach that line from above?",
    [["Номер точки|Point number",1,14,7]],
    ({line,curve,dot,txt,arrow},n) => {
      const values = [-70,-70,-61,-50,-18,20,30,20,-20,-60,-70,-80,-74,-70];
      const y = mv => 76 - mv*1.52;
      const coords = values.map((mv,i)=>[76+i*34,y(mv)]);
      const [x0,y0] = coords[n-1], mv = values[n-1], previous = values[n-2];
      for (const tick of [30,0,-40,-70]) {
        line(60,y(tick),535,y(tick),tick===-70 ? violet : grid,1.8,tick===-70 ? "6 6" : "none");
        txt(49,y(tick)+5,String(tick).replace("-","−"),tick===-70?violet:ink,15,"end");
      }
      arrow(60,214,60,10,ink); arrow(60,214,536,214,ink);
      txt(90,19,tr("мВ","mV"),ink,15);
      txt(516,235,tr("время","time"),ink,15,"end");
      curve(coords,teal,3.5);
      coords.forEach(([x,y])=>dot(x,y,3.8,teal));
      line(x0,214,x0,y0,amber,1.5,"3 4");
      dot(x0,y0,6.6,amber,"white"); txt(x0,y0-14,n,amber,15);
      const note = n<=2 ? tr("Покой.","Rest.") : n<7 ? tr("Восходящая фаза.","Rising phase.") :
        n===7 ? tr("Вершина импульса.","Peak of the spike.") : n<=11 ? tr("Реполяризация до уровня покоя.","Repolarisation towards rest.") :
        n<14 ? tr("Потенциал ниже уровня покоя.","Voltage is below rest.") : tr("Возврат к уровню покоя.","Return to rest.");
      const signed = x => (x>0?"+":"")+String(x).replace("-","−");
      return (n>1?signed(previous)+" → ":"")+signed(mv)+tr(" мВ. "," mV. ")+note;
    });

  experiment("95.13", "По какую сторону стенки?|Inside or outside the vessel?",
    "В двух условных срезах одинаковое число красных клеток. Сравни их положение относительно стенки сосуда. На каком срезе виден выход крови в ткань?|Two model sections show the same number of red cells. Compare their positions relative to the vessel wall. Which section shows blood outside the vessel?",
    [choice("Срез|Section",["A","B"],1)],
    ({path,line,dot,txt},b) => {
      for (let i=0; i<10; i++) {
        const x=20+55*i;
        path("M"+x+" 18 q-12 15 0 42 M"+x+" 189 q15 21 0 39","#c7bedc",4);
      }
      path("M20 78 Q280 64 540 78 L540 166 Q280 180 20 166 Z","none",0,"#ffe7df");
      for (const [y,d] of [[78,-14],[166,14]]) {
        const edge="M20 "+y+" Q280 "+(y+d)+" 540 "+y;
        path(edge,violet,15); path(edge,lilac,10);
      }
      const cells = [[74,127],[143,101],[231,132],[310,100],[373,146],[483,115],
        ...(b ? [[207,31],[441,206]] : [[192,110],[418,102]])];
      for (const [x,y] of cells) {dot(x,y,14,"#ee7767","#ae3c37");dot(x,y,7,"#ffb9a2");}
      txt(49,39,b?"B":"A",ink,18);
      const outside=b?2:0;
      return tr("В просвете сосуда ","Inside the vessel ")+(8-outside)+tr(", в окружающей ткани ",", in the surrounding tissue ")+outside+". "+
        (b ? tr("Расположение указывает на кровоизлияние, но само по себе не устанавливает его причину.",
        "The pattern indicates haemorrhage. It cannot by itself establish the cause.") :
        tr("Наполнение сосуда кровью само по себе не доказывает кровоизлияния.","Blood filling a vessel does not by itself establish haemorrhage."));
    });

  experiment("96.17", "Экватор веретена|The spindle equator",
    "Найди четыре удвоенные хромосомы между двумя полюсами веретена. Спрячь пунктир и проверь, изменилось ли положение хромосом.|Locate four duplicated chromosomes between two spindle poles. Hide the dashed line and check whether any chromosome has moved.",
    [choice("Пунктир|Dashed line",["Виден|Visible","Скрыт|Hidden"])],
    ({path,line,dot,txt},hidden) => {
      path("M46 122 C46 -24 514 -24 514 122 C514 268 46 268 46 122Z",teal,3,"#e1f4f4");
      if(!hidden) line(280,5,280,239,amber,2.4,"5 5");
      for(const y of [50,98,146,194]) {
        for(const s of [-1,1]) {
          const pole=280+168*s, near=280+6*s, tip=280+20*s;
          line(pole,122,near,y,"#6e94ac",1.9);
          path("M"+tip+" "+(y-16)+" Q"+(280-16*s)+" "+y+" "+tip+" "+(y+16),violet,7);
          dot(near,y,3.6,amber);
        }
      }
      for(const x of [112,448])dot(x,122,8,teal,"#fff");
      return hidden ?
        tr("Хромосомы остались на месте. Каждая состоит из двух сестринских хроматид.",
          "The chromosomes are in the same positions. Each consists of two sister chromatids.") :
        tr("Пунктир отмечает плоскость расположения хромосом. По обе стороны от неё находятся полюса веретена.",
          "The dashed line marks the plane of chromosome alignment. Spindle poles lie on either side.");
    });

  experiment("101.31", "Сколько атомов в воде?|Count the atoms in water",
    "Рассмотри три молекулы воды. Меняй число молекул и проверь, какое отношение числа атомов H к числу атомов O сохраняется.|Look at the three water molecules. Change the number of molecules and check which ratio of H atoms to O atoms stays the same.",
    [["Число молекул H₂O|Number of H₂O molecules",1,5,3]],
    ({txt,dot,line},n) => {
      for(let j=0;j<n;j++){
        const x=280+(j-(n-1)/2)*106;
        for(const sign of [-1,1]){
          const hx=x+sign*33;
          line(x,77,hx,103,ink,8);
          dot(hx,103,15,"#ffffff",ink);
          txt(hx,109,"H",ink,16);
        }
        dot(x,77,24,"#b43e3b");
        txt(x,84,"O","white",20);
      }
      line(32,153,528,153,grid,1);
      txt(150,198,"H   "+n+" × 2 = "+(n*2),ink,20);
      txt(410,198,"O   "+n+" × 1 = "+n,"#a93733",20);
      return tr("Молекул воды","Water molecules")+"  "+n+"   ·   "+tr("Атомов H","H atoms")+"  "+(2*n)+"   ·   "+
        tr("Атомов O","O atoms")+"  "+n+"   ·   "+tr("Всего атомов","Total atoms")+"  "+3*n;
    });

  experiment("101.7", "Слои и капли|Layers and droplets",
    "Рассмотри масло и воду в двух состояниях смеси. Передвинь ползунок, чтобы заменить слой масла каплями. Считай только жидкие фазы.|Compare oil and water in two arrangements. Move the slider to replace the oil layer with droplets. Count only the liquid phases.",
    [["0 — слой, 1–10 — число капель|0 for a layer, 1–10 for droplets",0,10,0]],
    ({txt,rect,dot,line},n) => {
      const oil="#ffd375", water="#bce6f7";
      rect(49,38,295,178,water,0);
      if(!n){
        rect(49,38,295,57,oil,0);
        line(49,95,344,95,amber,2);
      }else{
        const r=29/Math.cbrt(n);
        for(let i=0;i<n;i++){
          const row = i<5?0:1, size = row?n-5:Math.min(5,n);
          dot(196+(i-5*row-(size-1)/2)*56,n<=5?127:84+row*83,r,oil,amber,1.5);
        }
      }
      line(47,22,47,218); line(346,22,346,218); line(47,218,346,218);
      for(const [y,color,name] of [[74,oil,tr("Масло","Oil")],[119,water,tr("Вода","Water")]]){
        rect(385,y-11,21,21,color,4,ink); txt(418,y+5,name,ink,17,"start");
      }
      txt(385,184,tr("Жидких фаз","Liquid phases")+"  2",teal,17,"start");
      return (n ? tr("Капель масла","Oil droplets")+"  "+n : tr("Слой масла над водой","One layer of oil above the water"))+
        "   ·   "+tr("Масло образует одну фазу, вода — вторую.","The oil forms one phase and the water forms the other.");
    });

  experiment("101.29", "Как быстро установится равновесие?|How quickly does the mixture approach equilibrium?",
    "Вначале есть только A. В модели A ⇄ B обе константы скорости умножаются на одно число. Меняй его и сравнивай долю B в один и тот же момент. Пунктир показывает равновесие.|Start with A only. In this A ⇄ B model both rate constants are multiplied by the same factor. Vary it and compare the fraction of B at the same time. The dashed line marks equilibrium.",
    [["Время, с|Time, s",0,60,10],["Множитель скорости|Rate multiplier",2,5,3]],
    ({txt,line,curve,dot},time,factor) => {
      const X=t=>53+7.86*t, Y=b=>195-1.95*b;
      // First-order, constant volume. k(A→B) = 0.07/s and k(B→A) = 0.03/s.
      const share=(t,k)=>70*(-Math.expm1(-0.1*k*t));
      for(const b of [0,35,70]){
        line(X(0),Y(b),X(60),Y(b),b===0?ink:grid,1.5);
        txt(41,Y(b)+5,b+"%",ink,14,"end");
      }
      for(const t of [0,10,20,30,40,50,60]){
        line(X(t),Y(0),X(t),Y(0)+4,ink,1.5);
        txt(X(t),216,t,ink,14);
      }
      line(X(0),45,X(0),195,ink,1.5);
      txt(288,238,tr("Время, с","Time, s"),ink,14);
      for(const [k,c,x,label] of [[1,violet,65,tr("Без катализатора","No catalyst")],[factor,teal,300,tr("С катализатором","With catalyst")]]){
        line(x,22,x+22,22,c,4);
        txt(x+30,27,label,c,15,"start");
        curve(points(241,i=>[X(i/4),Y(share(i/4,k))]),c,3);
      }
      line(X(0),Y(70),X(60),Y(70),ink,1.5,"5 5");
      line(X(time),Y(0),X(time),Y(70),ink,1.3,"3 5");
      for(const [k,c] of [[1,violet],[factor,teal]])dot(X(time),Y(share(time,k)),5,c,"white",1.3);
      return tr("Доля B без катализатора","Fraction of B without catalyst")+"  "+fmt(share(time,1),2)+"%   ·   "+
        tr("с катализатором","with catalyst")+"  "+fmt(share(time,factor),2)+"%   ·   "+tr("в равновесии","at equilibrium")+"  70%";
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

  experiment("102.9", "Клетки и организмы|Cells and organisms",
    "Сравни амёб с таким же числом клеток одного листа. Сколько самостоятельных организмов представлено в каждой группе? Размеры условны.|Compare individual amoebae with the same number of cells in one leaf. How many organisms are represented on each side? Sizes are schematic.",
    [["Клеток с каждой стороны|Cells on each side",2,8,8]],
    ({txt,dot,line,path,rect},n)=>{
      txt(143,27,tr("Амёбы","Amoebae"),ink,17);
      txt(417,27,tr("Часть листа","Part of a leaf"),ink,17);
      line(280,20,280,218,grid,2);
      for(let j=0;j<n;j++){
        const row=n<=4?0:Math.floor(j/4);
        const cols=n<=4?n:row===0?4:n-4;
        const x=143+(j%4-(cols-1)/2)*61, y=n<=4?120:82+row*76;
        const edges=points(61,i=>{
          const t=i*PI/30,r=19+4*cos(3*t+j)+3*sin(5*t-j)+1.5*sin(7*t);
          return [x+r*cos(t),y+r*sin(t)];
        });
        path("M"+edges.map(p=>p.join(" ")).join(" L")+"Z",violet,1.8,lilac);
        dot(x+3,y+1,5,violet);dot(x-7,y-6,3,"white");
        const a=417+(j%4-(Math.min(n,4)-1)/2)*55,b=n<=4?120:90+row*60;
        rect(a-27,b-29,54,58,"#e1f3df",4,"#498657");
        dot(a+3,b-4,5,"#658c92");
        for(const [u,v] of [[-17,-14],[-16,11],[16,-17],[16,10],[3,19]])dot(a+u,b+v,4,"#378149");
      }
      txt(143,222,tr("Организмов","Organisms")+"  "+n,violet,16);
      txt(417,222,tr("Организмов","Organisms")+"  1",teal,16);
      return tr("Каждая амёба — отдельный организм. Все показанные справа клетки принадлежат одному растению.",
        "Each amoeba is a separate organism. All the cells on the right belong to one plant.");
    });

  experiment("102.17", "Хлоропласт в разрезе|Inside a chloroplast",
    "Переключай подсветку. Найди один тилакоид, стопку тилакоидов и среду, которая их окружает. Это упрощённая схема.|Switch the highlight to find one thylakoid, a stack of thylakoids and the fluid around them. This is a simplified diagram.",
    [choice("Выделено|Highlight",["Тилакоид|Thylakoid","Грана|Granum","Строма|Stroma"])],
    ({txt,dot,line,path,rect},mode)=>{
      rect(28,53,504,164,"#c0dfc0",82,"#285f46");
      rect(37,62,486,146,mode===2?"#ffe7b0":"#edf7e2",73,"#428454");
      for(const x of [154,277])rect(x,127,99,9,"#93c29d",3,"#2e7447");
      for(const [i,x] of [142,265,388].entries()){
        for(let j=0;j<5;j++){
          const highlight=i===1&&(mode===1||mode===0&&j===0),y=90+18*j;
          rect(x-43,y,86,15,highlight?"#ffe2b4":"#97d2a3",7,highlight?amber:"#2a7346");
          line(x-33,y+7,x+33,y+7,highlight?amber:"#448f61",2);
        }
      }
      const xx=[265,313,449][mode];
      if(mode===1)path("M309 89 H315 V178 H309",amber,2.4);
      const end=[91,90,116][mode];
      line(xx,37,xx,end,amber,2.4);dot(xx,end,4,amber);
      txt(xx,27,[tr("Тилакоид","Thylakoid"),tr("Грана","Granum"),tr("Строма","Stroma")][mode],amber,17);
      return [
        tr("Тилакоид — мембранный мешочек. В его мембране находится хлорофилл и идут световые реакции.","A thylakoid is a membrane sac. Its membrane contains chlorophyll and hosts the light reactions."),
        tr("Грана — стопка тилакоидов. Соседние граны соединены мембранными перемычками.","A granum is a stack of thylakoids. Membranes connect neighbouring grana."),
        tr("Строма окружает тилакоиды. В ней ферменты цикла Кальвина помогают включать углерод CO₂ в органические вещества.","Stroma surrounds the thylakoids. Here the enzymes of the Calvin cycle help incorporate carbon from CO₂ into organic compounds.")
      ][mode];
    });

  experiment("102.29", "Поворот ветвей дерева|Rotating tree branches",
    "Проследи путь от двух концов ветвей к их общему узлу. Меняй порядок ветвей, затем выбери другую пару близких родственников. Длина линий здесь не измеряет время.|Trace two branch tips back to their shared node. Rotate the branches, then select a different pair of close relatives. Line lengths do not measure time here.",
    [choice("Поворот|Rotation",["Исходный вид|Original","Вокруг узла|At the node","У корня|At the root","Оба узла|Both nodes"]),choice("Пара|Pair",["A + B","B + C","A + C"])],
    ({txt,dot,line},flip,pair)=>{
      const [a,b,c]=["ABC","BCA","ACB"][pair];
      const first=flip%2?b:a,second=flip%2?a:b;
      const xs=flip>=2?[275,440,110]:[110,275,440];
      const x=(xs[0]+xs[1])/2,x0=(x+xs[2])/2;
      for(let i=0;i<3;i++){
        const col=i<2?teal:violet;
        line(xs[i],56,xs[i],i===2?176:108,col,3);
        dot(xs[i],48,19,col);
        txt(xs[i],54,[first,second,c][i],"white",17);
      }
      line(xs[0],108,xs[1],108,teal,3); line(x,108,x,176,teal,3);
      line(x,176,xs[2],176,ink,3); dot(x,108,7,amber,"white"); dot(x0,176,7,ink,"white");
      const side=flip>=2?-1:1;
      txt(x+side*17,139,tr("Общий узел","Shared node"),amber,16,side<0?"end":"start");
      txt(x0,209,tr("Корень","Root"),ink,16);
      return tr("Порядок подписей","Tip order")+"  "+(flip>=2?[c,first,second]:[first,second,c]).join(" · ")+"   —   "+
        tr("Ближайшая пара","Closest pair")+"  "+a+" + "+b+". "+tr("Поворот сохраняет родство.","Rotation preserves relationships.");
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
