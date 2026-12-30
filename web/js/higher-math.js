"use strict";
// The objects are inert recipes. Only the open topic creates a player or an SVG.
(() => {
  const {tr,board}=SP.higher;
  const teal="#0b827b", blue="#4757ba", pink="#be365d", grey="#718299";
  const f=x=>{
    const rounded=Number(x.toFixed(5));
    // For example, sin(2π) is a tiny negative floating-point residue.
    return (rounded===0 ? 0 : rounded).toLocaleString(SP.i18n.locale,{useGrouping:false,maximumFractionDigits:5});
  };
  const rad=Math.PI/180, sq=x=>x*x;
  const sample=(heading,steps,note,picture)=>({heading,steps,note,picture});
  const add=(id,label,min,max,calc,initial=Math.ceil((min+max)/2))=>board(id,label,min,max,initial,calc);
  const formula=(id,label,lo,hi,fn,start)=>add(id,label,lo,hi,n=>{
    const [heading,...steps]=fn(n);return sample(heading,steps);
  },start);
  function stage(root,height=240) {
    const svg=svgEl("svg",{viewBox:"0 0 640 "+height,"aria-hidden":"true"});
    root.append(svg);
    const animations=[];
    function item(tag,attr) {
      const o=svgEl(tag,attr);svg.append(o);return o;
    }
    function label(x,y,t,fill=grey,size=17,anchor="middle"){
      const a=item("text",{x,y,fill,"font-size":size,"font-weight":700,"text-anchor":anchor});
      a.textContent=t;return a;
    }
    function path(d,color=blue,phase=0,width=3,fill="none"){
      const p=item("path",{d,stroke:color,fill,"stroke-width":width,"stroke-linecap":"round","stroke-linejoin":"round"});
      if(phase>=0) {
        p.setAttribute("pathLength","1");p.setAttribute("stroke-dasharray","1");
        animations.push(t=>p.setAttribute("stroke-dashoffset",Math.max(0,1-Math.max(0,t-phase)*3)));
      }
      return p;
    }
    function dot(x,y,c=blue,open=false,r=6) {
      return item("circle",{cx:x,cy:y,r,fill:open?"white":c,stroke:c,"stroke-width":2.5});
    }
    return {svg,item,label,path,dot,animations,play:t=>animations.forEach(fn=>fn(t))};
  }
  function chart(xlo,xhi,ylo,yhi,curves,points=[],extra,equal=false,axes=["x","y"]) {
    return root=>{
      const h=equal?308:178, w=equal?h*(xhi-xlo)/(yhi-ylo):550;
      const left=325-w/2, bottom=29+h;
      const g=stage(root,h+62);
      const X=x=>left+(x-xlo)*w/(xhi-xlo),Y=y=>bottom-(y-ylo)*h/(yhi-ylo);
      const a=X(Math.max(xlo,Math.min(xhi,0))),b=Y(Math.max(ylo,Math.min(yhi,0)));
      const {path,label,dot}=g;
      for(let j=1;j<=4;j++)path("M"+left+" "+(bottom-j*h/5)+"h"+w,"#dce4ef",-1,1);
      path("M"+(left-10)+" "+b+"H"+(left+w+14)+" M"+a+" "+(bottom+8)+"V17",grey,-1,1.5);
      label(left+w+23,b+6,axes[0]);label(a-14,21,axes[1]);label(left,bottom+25,f(xlo));label(left+w,bottom+25,f(xhi));
      curves.forEach((fn,i)=>{
        let d="",pen=false;
        for(let j=0;j<=220;j++) {
          const x=xlo+j*(xhi-xlo)/220,y=fn(x);
          if(!Number.isFinite(y)||y<ylo-1e-7||y>yhi+1e-7){pen=false;continue;}
          d+=(pen?"L":"M")+X(x).toFixed(2)+" "+Y(y).toFixed(2);pen=true;
        }
        if(d)path(d,[blue,teal,pink][i%3],i*.18);
      });
      if(extra)extra(g,X,Y);
      for(const [x,y,t,open] of points) {
        dot(X(x),Y(y),pink,open);
        if(t)label(Math.max(66,Math.min(574,X(x)+(Math.abs(X(x)-a)<10?18:0))),Y(y)+(Y(y)>55?-13:23),t,pink,16);
      }
      return g.play;
    };
  }
  const axis=(a,b,openA,openB)=>root=>{
    const {path,label,dot,play}=stage(root,118);
    path("M35 64H604l-10 -7m10 7l-10 7",grey,-1,2);
    label(616,70,"x");
    path("M155 64H485",teal,.24,7);
    dot(155,64,teal,openA,9);dot(485,64,teal,openB,9);
    label(155,101,a);label(485,101,b);
    label(320,35,(openA?"(":"[")+a+" ; "+b+(openB?")":"]"),teal,22).classList.add("u-given-result");
    return play;
  };
  const columns=(arr,mark=-1,start=1)=>root=>{
    const {item,label,play,animations,path}=stage(root,194);
    const step=560/arr.length,peak=Math.max(...arr.map(Math.abs),1e-9);
    path("M32 155H610",grey,-1,1);
    arr.forEach((v,i)=>{
      const x=40+step*(i+.5),h=Math.abs(v)*120/peak,color=i===mark?pink:i%2?teal:blue;
      const rect=item("rect",{x:x-step*.34,y:155,width:step*.68,height:0,rx:5,fill:color});
      label(x,179,Array.isArray(start)?start[i]:i+start,grey,14);
      const value=label(x,148-h,f(v),color,Math.min(16,step*.25));
      value.classList.add("u-given-result");
      animations.push(t=>{
        const progress=Math.min(1,Math.max(0,(t-.55*i/arr.length)*3));
        rect.setAttribute("y",155-h*progress);rect.setAttribute("height",h*progress);value.setAttribute("opacity",progress);
      });
    });
    return play;
  };
  const circle=(angle,r=1,center=false)=>root=>{
    const {item,path,dot,label,play,animations}=stage(root,244);
    item("circle",{cx:290,cy:121,r:96,fill:"#eef1ff",stroke:blue,"stroke-width":2});
    path("M135 121H442 M290 12V232",grey,-1,1.5);
    const arm=path("M290 121",pink,-1),proj=path("M290 121",teal,-1,2);
    // Show direction when motion is reduced or the rotation has finished.
    if(Math.abs(angle)===2*Math.PI){
      const sign=Math.sign(angle);
      for(const a of [Math.PI/4,5*Math.PI/4]){
        const x=290+96*Math.cos(a),y=121+96*Math.sin(a);
        const point=s=>[x-12*sign*Math.sin(a)+s*6*Math.cos(a),y+12*sign*Math.cos(a)+s*6*Math.sin(a)].join(" ");
        path("M"+point(-1)+"L"+x+" "+y+"L"+point(1),blue,-1,3);
      }
    }
    const tip=dot(290,121,pink);
    label(460,126,center?"x − 2":"x");label(275,17,center?"y + 1":"y");if(center)label(274,147,"C");label(116,40,"r = "+f(r),blue);
    animations.push(t=>{
      const a=angle*Math.min(1,t*1.6),x=290+96*Math.cos(a),y=121-96*Math.sin(a);
      arm.setAttribute("d","M290 121L"+x+" "+y);proj.setAttribute("d","M290 121H"+x+"V"+y);
      tip.setAttribute("cx",x);tip.setAttribute("cy",y);
    });
    return play;
  };

  // Higher mathematics
  add("1.1","a",2,12,a=>sample("√(a − x) / (x − 1)"+tr("   при x > 1","   for x > 1"),[
    tr("Под корнем нужно a − x ≥ 0. Значит, x ≤ ","The radical needs a − x ≥ 0. Hence x ≤ ")+a+".",
    tr("По дополнительному условию x > 1. Сам по себе знаменатель исключил бы только x = 1.","The extra condition is x > 1. The denominator alone would only exclude x = 1."),
    "1 < x ≤ "+a+"    →    (1 ; "+a+"]"
  ],tr("Пустая точка исключена. В закрашенной корень равен нулю, а знаменатель ненулевой.",
    "The open endpoint is excluded. At the closed endpoint the radical is zero and the denominator is nonzero."),axis(1,a,true,false)));
  add("1.2","x",1,7,x=>sample("f(x) = x²,   g(x) = x + 2",[
    "g("+x+") = "+x+" + 2 = "+(x+2),
    "f(g("+x+")) = "+(x+2)+"² = "+sq(x+2),
    "g(f("+x+")) = "+x+"² + 2 = "+(x*x+2)
  ],tr("Столбцы показывают результаты в двух разных порядках. В каком случае число 2 тоже попадает под квадрат?",
       "The bars show the two orders. In which order does the 2 also get squared?"),columns([sq(x+2),x*x+2])));
  add("1.3","n",2,8,n=>sample("2ᵗ = "+2**n,["t = log₂ "+2**n,2**n+" = "+Array(n).fill(2).join(" × "),"t = "+n],
    tr("Каждый новый столбец соответствует ещё одному удвоению.","Each new bar represents one more doubling."),columns(Array.from({length:n},(_,i)=>2**(i+1)))));
  add("1.4","n",1,9,n=>sample(tr("Сумма первых n членов","Sum of the first n terms")+"   ·   q = 1/2",[n===1?"S = 1":n===2?"S = 1 + 1/2":"S = 1 + 1/2 + … + (1/2)ⁿ⁻¹",
    "S − S/2 = 1 − 1/"+2**n,"S = 2(1 − 1/"+2**n+") ≈ "+f(2*(1-2**(-n)))],
    tr("После вычитания совпадающие члены исчезают. Сумма остаётся меньше двух.","Subtracting cancels matching terms. The sum stays below two."),columns(Array.from({length:n},(_,i)=>2**(-i)))));
  formula("1.5","a",2,9,a=>[a**3+"^(2/3)","a = ∛"+a**3+" = "+a,a**3+"^(2/3) = (∛"+a**3+")²",a+"² = "+a*a]);
  formula("1.6","a",1,6,a=>["1 / (√"+(a*a+1)+" − "+a+")","(√"+(a*a+1)+" + "+a+") / ("+(a*a+1)+" − "+a+"²)",(a*a+1)+" − "+a*a+" = 1","√"+(a*a+1)+" + "+a]);
  add("1.7","a",1,5,a=>sample("x² − "+2*a+"x + "+(a*a+1),["−"+2*a+" / 2 = −"+a,"x² − "+2*a+"x + "+a*a+" + 1","(x − "+a+")² + 1"],
    tr("У вершины квадрат обращается в ноль. Сравни абсциссу вершины с половиной коэффициента при x.",
       "At the vertex the square vanishes. Compare its x-coordinate with half the coefficient of x."),chart(-1,7,0,10,[x=>sq(x-a)+1],[[a,1,"("+a+", 1)"]])));
  formula("1.8","b",2,8,b=>["x³ − "+b**3,b**3+" = "+b+"³","x³ − b³ = (x − b)(x² + bx + b²)","(x − "+b+")(x² + "+b+"x + "+b*b+")"]);
  add("1.9","a",1,5,a=>sample("(x² − "+a*a+") / (x − "+a+")",["x ≠ "+a,"x² − "+a*a+" = (x − "+a+")(x + "+a+")","y = x + "+a+",  x ≠ "+a],
    tr("Выколотая точка напоминает об исходном знаменателе.","The open circle preserves the original restriction."),chart(-1,7,0,13,[x=>x+a],[[a,2*a,"",true]])));
  add("1.10","c",1,7,c=>sample("x² − 4x + "+c+" = 0",["a = 1,   b = −4,   c = "+c,"D = (−4)² − 4 · "+c+" = "+(16-4*c),
    tr("Различных действительных корней — ","Distinct real roots · ")+(c<4?2:c===4?1:0)],
    tr("Сравни знак D и число пересечений с осью x.","Compare the sign of D with the number of x-intercepts."),chart(-1,5,-4,8,[x=>sq(x)-4*x+c])));
  formula("1.11","a",1,7,a=>["x² − "+(a+3)+"x + "+(3*a)+" = 0","x₁ + x₂ = "+(a+3),"x₁ · x₂ = "+(3*a),"(x − "+a+")(x − 3) = 0"]);
  formula("1.12","a",2,6,a=>["x⁴ − "+(a*a+1)+"x² + "+a*a+" = 0","t = x² ≥ 0","(t − 1)(t − "+a*a+") = 0","x² = 1  ∨  x² = "+a*a,"x = ±1, ±"+a]);
  add("1.13","a",1,7,a=>sample("(x − "+a+")/(x + 2) ≤ 0",["x ≠ −2,   x − "+a+" = 0   ⇔   x = "+a,
    "x = 0    →    −"+a+"/2 < 0","−2 < x ≤ "+a],
    tr("При x < −2 и x > a знаки совпадают. В точке −2 дробь не определена.","The signs agree for x < −2 and x > a. At −2 the fraction is undefined."),axis(-2,a,true,false)));
  add("1.14","r",1,7,r=>sample("|x − 2| ≤ "+r,["−"+r+" ≤ x − 2 ≤ "+r,"2 − "+r+" ≤ x ≤ 2 + "+r,(2-r)+" ≤ x ≤ "+(2+r)],
    tr("Обе границы находятся на одинаковом расстоянии от числа 2.","Both endpoints are equally far from 2."),axis(2-r,2+r,false,false)));

  add("1.15","b",0,6,b=>sample("y = (x − 1)² + "+b,["(x − 1)² ≥ 0", "y(1) = "+b, "y ≥ "+b+"    ⇒    x = 1 + √(y − "+b+")"+tr(" подходит"," works")],
    tr("Подстановка справа показывает, что любое значение выше минимума достижимо.","Substitution on the right shows that every value above the minimum is attained."),chart(-3,5,-1,12,[x=>sq(x-1)+b],[[1,b,"min"]])));
  add("1.16","a",2,6,a=>sample("f(x) = "+a+"x + 1",["y − 1 = "+a+"x","x = (y − 1)/"+a,"f⁻¹(x) = (x − 1)/"+a],
    tr("Два графика зеркально симметричны относительно прямой y = x.","The two graphs reflect across y = x."),chart(-5,5,-5,5,[x=>a*x+1,x=>(x-1)/a,x=>x],[],null,true)));
  add("1.17","a",1,4,a=>sample("f(x) = x² − 1",["f(−x) = (−x)² − 1 = x² − 1","f(−"+a+") = "+(a*a-1),"f("+a+") = "+(a*a-1)],
    tr("Формула доказывает симметрию для всех x, а пара точек её иллюстрирует.","The identity proves symmetry for all x. The pair of points illustrates it."),chart(-5,5,-3,19,[x=>x*x-1],[[-a,a*a-1],[a,a*a-1]])));
  add("1.18","k",1,5,k=>sample("y = sin(kx)    ·    k = "+k,["k(x + T) = kx + 2π","kT = 2π","T = 2π/"+k+" ≈ "+f(2*Math.PI/k)],
    tr("На отрезке от 0 до 2π умещается ровно k циклов.","Exactly k cycles fit between 0 and 2π."),chart(0,2*Math.PI,-1.3,1.3,[x=>Math.sin(k*x)])));
  add("1.19","a",0,5,a=>sample("y = (x − a)² + 1",["x − "+a+" = 0","x = "+a,"y("+a+") = 1"],
    tr("Сравни вершины исходной синей параболы и её зелёной копии после переноса.","Compare the vertices of the original blue parabola and the translated green one."),chart(-3,8,-1,12,[x=>x*x,x=>sq(x-a)+1],[[a,1]])));
  add("1.20","α (°)",15,345,a=>sample("α = "+a+"°",["180° = π rad","α = "+a+" · π / 180","α ≈ "+f(a*rad)+" rad"],
    tr("В единичной окружности длина дуги равна величине угла в радианах.","On the unit circle arc length equals the angle in radians."),circle(a*rad)),90);
  add("1.21","α (°)",0,360,a=>sample("P = (cos α, sin α)",["α = "+a+"°","x ≈ "+f(Math.cos(a*rad)),"y ≈ "+f(Math.sin(a*rad))],
    tr("У проекции слева от начала координат косинус отрицателен.","A projection to the left of the origin gives a negative cosine."),circle(a*rad)),120);
  add("1.22","α (°)",0,360,a=>sample("cos² α + sin² α",["cos² α ≈ "+f(sq(Math.cos(a*rad))),"sin² α ≈ "+f(sq(Math.sin(a*rad))),"x² + y² = 1"],
    tr("Сумма квадратов проекций равна квадрату радиуса. Компоненты округлены.","The squared projections sum to the squared radius. Components are rounded."),circle(a*rad)),45);
  add("1.23","α (°)",0,90,a=>sample("sin(α + 30°)",["sin α · cos 30° + cos α · sin 30°","(√3 · sin "+a+"° + cos "+a+"°) / 2","sin "+(a+30)+"° ≈ "+f(Math.sin((a+30)*rad))],
    tr("Следи за высотой точки при добавлении 30°.","Track the point’s height as 30° is added."),circle((a+30)*rad)));
  add("1.24","α (°)",0,180,a=>sample("sin(2α) = 2 sin α cos α",["2α = "+2*a+"°","2 · sin "+a+"° · cos "+a+"°","sin "+2*a+"° ≈ "+f(Math.sin(2*a*rad))],
    tr("Показан удвоенный угол. Почему при α = 90° высота равна нулю?","The doubled angle is shown. Why is the height zero at α = 90°?"),circle(2*a*rad)),30);
  const series=n=>Array.from({length:n},(_,i)=>2+3*i);
  add("1.25","n",2,10,n=>sample("a₁ = 2,   d = 3",["aₙ = a₁ + (n − 1)d","aₙ = 2 + "+(n-1)+" · 3","aₙ = "+(3*n-1)],
    tr("До члена с номером n делаем n − 1 переходов.","It takes n − 1 steps to reach term n."),columns(series(n),n-1)));
  add("1.26","n",2,10,n=>sample("Sₙ = "+series(n).join(" + "),["aₙ = 2 + "+(n-1)+" · 3 = "+(3*n-1),"2Sₙ = "+n+" · (2 + "+(3*n-1)+")","Sₙ = "+n*(3*n+1)/2],
    tr("Сложи ряд с его копией в обратном порядке. У каждой пары одна и та же сумма.","Add a reversed copy of the sequence. Every pair has the same sum."),columns(series(n))));
  const seq=n=>Array.from({length:n},(_,i)=>i+1),fact=n=>seq(n).reduce((a,b)=>a*b,1);
  formula("1.27","n",2,8,n=>[n+"!",n+" · "+(n-1)+"!",seq(n).reverse().join(" · "),n+"! = "+fact(n)]);
  add("1.28","n",2,8,n=>{
    const a=Array.from({length:n+1},(_,k)=>fact(n)/(fact(k)*fact(n-k)));
    return sample("(1 + x)ⁿ   ·   n = "+n,["C(n,k) = n! / (k! · (n − k)!)","k = 0, …, "+n+"   →   "+a.join(", "),"x = 1   →   2ⁿ = "+2**n],
      tr("Первый столбец относится к k = 0. Сумма всех коэффициентов равна 2ⁿ.","The first bar represents k = 0. All the coefficients sum to 2ⁿ."),columns(a,-1,0));
  });
  add("1.29","B",20,130,b=>sample("A = 80,   B = "+b,["Δ = B − A = "+(b-80),"Δ/A = "+f((b-80)/80), "Δ/A = "+f(100*(b-80)/80)+" %"],
    tr("База сравнения — первый столбец. Уменьшению соответствует отрицательное изменение.","The first bar is the reference. A decrease gives a negative change."),columns([80,b])),100);
  add("1.30","x",1,5,x=>sample("A(1, 2),   B(5, 10)",["t = (x − 1)/(5 − 1) = "+f((x-1)/4),"y = 2 + t · (10 − 2)","y("+x+") = "+2*x],
    tr("Доля пути по горизонтали равна доле приращения по вертикали.","The fraction of horizontal travel equals the fraction of vertical change."),chart(0,6,0,12,[v=>v>=1&&v<=5?2*v:NaN],[[1,2],[5,10],[x,2*x]])));
  // Calculus
  const screen=(id,label,lo,hi,run,start)=>add(id,label,lo,hi,n=>{
    const [picture,heading,...steps]=run(n);
    return sample(heading,steps,"",picture);
  },start);
  const approx=(x)=>" ≈ "+f(x);
  const xs=(n,fn)=>seq(n).map(fn);
  screen("2.1","a",1,5,a=>[chart(-1,7,-1,13,[x=>x+a],[[a,2*a,"",true]]),
    "lim (x² − "+a*a+")/(x − "+a+"),  x → "+a,
    "x² − "+a*a+" = (x − "+a+")(x + "+a+"),   x ≠ "+a,
    "lim (x + "+a+") = "+2*a,tr("Предел существует даже при выколотой точке.","The limit exists despite the hole.")]);
  screen("2.2","a",0,4,a=>[chart(-1,5,-3,19,[x=>x*x,x=>2*a*x-a*a],[[a,a*a]]),
    "y = x²,   x = a = "+a,"((a + h)² − a²)/h = 2a + h   (h ≠ 0)",
    "h → 0    →    2a + h → 2a","y′("+a+") = "+2*a]);
  screen("2.3","a",1,6,a=>[chart(-1,7,-4,12,[x=>a*x-x*x],[[a/2,a*a/4,"max"]]),
    "y = "+(a===1?"":a)+"x − x²","y′ = "+a+" − 2x = 0","x = "+f(a/2)+tr("   →   знак y′ меняется с + на −","   →   y′ changes from + to −"),"max y = "+f(a*a/4)]);
  const shade=(limit,fn,scale=1)=>(g,X,Y)=>{
    const p=g.item("path",{fill:teal,opacity:.18});
    g.animations.push(t=>{
      const end=limit*Math.min(1,t*1.7);
      const points=Array.from({length:61},(_,i)=>end*i/60);
      p.setAttribute("d","M"+X(0)+" "+Y(0)+points.map(x=>"L"+X(x)+" "+Y(scale*fn(x))).join("")+"L"+X(end)+" "+Y(0)+"Z");
    });
  };
  screen("2.4","b",1,6,b=>[chart(0,7,0,14,[x=>2*x],[],shade(b,x=>2*x)),
    "∫₀ᵇ 2x dx,   b = "+b,"F(x) = x²","F("+b+") − F(0) = "+b+"² − 0",
    tr("Площадь треугольника","Triangle area")+" = "+b*b]);
  screen("2.5","n",2,12,n=>[columns(xs(n,k=>1/k),n-1),"aₙ = 1/n","aₙ = 1/"+n+approx(1/n),"n > 1/ε   ⇒   1/n < ε   (ε > 0)","lim aₙ = 0"]);
  screen("2.6","k",1,5,k=>[chart(-1,1,-1.2,1.2,[x=>x*x,x=>-x*x,x=>x?x*x*Math.sin(k/x):0]),
    "x² sin("+k+"/x),  x → 0"+tr("   (на графике f(0) = 0)","   (plotted with f(0) = 0)"),"−1 ≤ sin("+k+"/x) ≤ 1    (x ≠ 0)","−x² ≤ x² sin("+k+"/x) ≤ x²",
    tr("Обе границы стремятся к нулю.","Both bounds approach zero.")]);
  screen("2.7","a",1,4,a=>[chart(-3,3,0,5,[x=>x<0?2:NaN,x=>x>=0?a:NaN],[[0,2,"",true],[0,a]]),
    "x < 0 → y = 2,    x ≥ 0 → y = "+a,"x → 0⁻    ⇒    y → 2","x → 0⁺    ⇒    y → "+a,
    a===2?tr("Предел равен 2.","The limit is 2."):tr("Двустороннего предела нет.","There is no two-sided limit.")]);
  formula("2.8","a",2,7,a=>["("+a+"x² + x)/(2x² + 1),    x → ∞",tr("Разделим на x² сверху и снизу.","Divide top and bottom by x²."),
    "("+a+" + 1/x)/(2 + 1/x²)","lim = "+a+"/2 = "+f(a/2)]);
  screen("2.9","a",0,5,a=>[chart(-2,3,-1,6,[x=>x*x+1],[[1,2,"",true],[1,a]]),
    "f(x) = x² + 1  (x ≠ 1),  f(1) = "+a,"x → 1    ⇒    f(x) → 2","f(1) = "+a,
    a===2?tr("Функция непрерывна в 1.","The function is continuous at 1."):tr("Для непрерывности нужно изменить f(1) на 2.","Set f(1) to 2 for continuity.")]);
  formula("2.10","a",1,6,a=>["y = x²(x + "+a+")","u′ = 2x,   v′ = 1","y′ = 2x(x + "+a+") + x²","y′ = 3x² + "+2*a+"x"]);
  formula("2.11","a",1,6,a=>["y = x/(x + "+a+"),   x ≠ −"+a,"u′ = 1,   v′ = 1","y′ = ((x + "+a+") − x)/(x + "+a+")²","y′ = "+a+"/(x + "+a+")²"]);
  formula("2.12","a",2,7,a=>["y = ("+a+"x + 1)³","u = "+a+"x + 1    →    u′ = "+a,"y′ = 3u² · u′","y′ = "+3*a+"("+a+"x + 1)²"]);
  formula("2.13","r",1,8,r=>["x² + y² = "+r*r+",   y ≠ 0","2x + 2y · y′ = 0","2y · y′ = −2x","y′ = −x/y"]);
  formula("2.14","a",1,7,a=>["y = (x + "+a+")ˣ,   x > 0","ln y = x ln(x + "+a+")","y′/y = ln(x + "+a+") + x/(x + "+a+")","y′ = (x + "+a+")ˣ (ln(x + "+a+") + x/(x + "+a+"))"]);
  screen("2.15","a",1,4,a=>[chart(-1,5,-3,20,[x=>x*x,x=>2*a*x-a*a],[[a,a*a]]),"y = x²    ·    a = "+a,
    "f(a) = "+a*a+",   f′(a) = "+2*a,"y − "+a*a+" = "+2*a+"(x − "+a+")","y = "+2*a+"x − "+a*a]);
  formula("2.16","Δx × 100",1,9,n=>["y = x²,   x = 2,   Δx = "+f(n/100),"dy = 2x dx = "+f(n/25),"Δy = 4Δx + (Δx)² = "+f(n/25+sq(n/100)),"Δy − dy = "+f(sq(n/100))]);
  screen("2.17","a",0,4,a=>[chart(-1,6,-1,10,[x=>sq(x-a)],[[a,0]]),"f(x) = (x − "+a+")²","f′(x) = 2(x − "+a+")","f′(x) > 0    ⇔    x > "+a,tr("Функция строго возрастает при x ≥ ","The function increases strictly for x ≥ ")+a]);
  screen("2.18","a",0,4,a=>[chart(-2,6,-9,9,[x=>(x-a)**3],[[a,0]]),"y = (x − "+a+")³","y′ = 3(x − "+a+")²","y″ = 6(x − "+a+")",
    tr("Вторая производная меняет знак при x = ","The second derivative changes sign at x = ")+a]);
  screen("2.19","b",2,6,b=>[chart(0,7,-4,39,[x=>x*x,x=>b*x,x=>b*x-b*b/4],[[b/2,b*b/4]]),"f(x) = x²,   [0, "+b+"]",
    "(f(b) − f(0))/b = "+b,"f′(c) = 2c = "+b,"c = "+f(b/2)]);
  screen("2.20","C",-3,3,c=>[chart(-3,3,-4,10,[x=>x*x+c]),"F′(x) = 2x,   F(0) = "+c,"F(x) = x² + C","C = "+c,"F(x) = x² + ("+c+")"],1);
  formula("2.21","a",1,6,a=>["∫ 2x(x² + "+a+")² dx","u = x² + "+a+",  du = 2x dx","∫ u² du = u³/3 + C","(x² + "+a+")³/3 + C"]);
  formula("2.22","a",2,6,a=>["∫ "+a+"x eˣ dx","u = "+a+"x,   dv = eˣ dx","uv − ∫ v du = "+a+"x eˣ − "+a+" ∫ eˣ dx",a+"(x − 1)eˣ + C"]);
  screen("2.23","a",1,6,a=>[chart(0,a,0,a*a*1.2,[x=>a*x,x=>x*x],[[0,0],[a,a*a]]),"y = "+a+"x    ·    y = x²",
    "x² = "+a+"x    →    x = 0, "+a,"S = ∫₀ᵃ ("+a+"x − x²) dx,   a = "+a,"S = "+a+"³/2 − "+a+"³/3 = "+a**3+"/6"]);
  formula("2.24","b",2,30,b=>["lim (b → ∞) ∫₁ᵇ (1/x²) dx","F(x) = −1/x","F("+b+") − F(1) = 1 − 1/"+b+approx(1-1/b),"b → ∞   ⇒   1 − 1/b → 1"]);
  screen("2.25","n",2,10,n=>[columns(xs(n,j=>1+1/j)),"aₙ = 1 + 1/n","aₙ = 1 + 1/"+n+approx(1+1/n),"lim aₙ = 1 ≠ 0",tr("Ряд расходится.","The series diverges.")]);
  screen("2.26","k",1,6,k=>[columns(xs(6,j=>(k/4)**j)),"aₙ = ("+k+"/4)ⁿ","aₙ₊₁ / aₙ = "+f(k/4),
    k===4?tr("Признак не решает вопрос. Все члены равны 1.","The test is inconclusive. Every term is 1."):k<4?"L < 1":"L > 1",
    k<4?tr("Ряд сходится.","The series converges."):tr("Ряд расходится.","The series diverges.")]);
  screen("2.27","n",1,5,n=>{
    const p=x=>1+xs(n,k=>x**k/fact(k)).reduce((a,b)=>a+b,0);
    return [chart(-2,2,-1,8,[Math.exp,p]),"eˣ   ·   x₀ = 0","Pₙ(x) = Σ xᵏ/k!   (k = 0 … "+n+")","Pₙ(1)"+approx(p(1)),"e − Pₙ(1)"+approx(Math.E-p(1))];
  });
  formula("2.28","y",1,6,y=>["f(x,y) = x²y + y³","y = "+y+"    →    f(x,"+y+") = "+y+"x² + "+y**3,"∂f/∂x = 2xy","∂f/∂x (1, "+y+") = "+2*y]);
  formula("2.29","a",1,5,a=>["f(x,y) = x² + 3y","∂f/∂x = 2x    ·    ∂f/∂y = 3","∇f = (2x, 3)","∇f("+a+", 0) = ("+2*a+", 3)"]);
  formula("2.30","b",1,6,b=>["∬ x dA,   (x, y) ∈ [0, 2] × [0, "+b+"]","∫₀² x dx = [x²/2]₀² = 2","[2y]₀ᵇ = 2b","2 · "+b+" = "+2*b]);
  // Vectors are drawn in a single scale for both axes.
  const vec=(...points)=>{
    const values=points.map(f);
    return "("+values.join(values.some(v=>v.includes(","))?"; ":", ")+")";
  };
  function vectors(arrows){
    return root=>{
      const g=stage(root),{path,label,dot}=g;
      const scale=93/Math.max(1,...arrows.flat().filter(Number.isFinite).map(Math.abs));
      path("M55 120H586 M320 16V222",grey,-1,1.5);label(598,126,"x");label(300,23,"y");
      arrows.forEach(([x,y,a,b,s],i)=>{
        const X=v=>320+v*scale,Y=v=>120-v*scale;
        const color=[blue,teal,pink,"#b56912"][i%4];
        const d=Math.atan2(y-b,a-x);
        if(x!==a||y!==b) {
          const wing=h=>[X(a)-11*Math.cos(d+h),Y(b)-11*Math.sin(d+h)].join(" ");
          path("M"+X(x)+" "+Y(y)+"L"+X(a)+" "+Y(b)+"M"+wing(-.5)+"L"+X(a)+" "+Y(b)+"L"+wing(.5),color,.13*i);
        } else dot(X(x),Y(y),color);
        if(s)label(X(a)+(a>=x?14:-14),Y(b)+(b>0?-7:13),s,color,15);
      });
      return g.play;
    };
  }
  const mv=(id,label,lo,hi,fn,start)=>screen(id,label,lo,hi,n=>{
    const [ar,...lines]=fn(n);return [vectors(ar),...lines];
  },start);
  mv("3.1","k",1,5,k=>[[[0,0,k,k,"ku"],[k,k,k+2,k-2,"v"],[0,0,k+2,k-2]],"u = (1, 1),  v = (2, −2)","ku = "+vec(k,k),"ku + v = ("+k+" + 2, "+k+" − 2)","ku + v = "+vec(k+2,k-2)]);
  mv("3.2","a",0,6,a=>[[[0,0,a,2,"u"],[0,0,3,3,"v"],[3,3,a+3,5],[a,2,a+3,5]],"u = "+vec(a,2)+",  v = (3, 3)","det = u₁v₂ − u₂v₁","det = "+a+" · 3 − 2 · 3 = "+(3*a-6),tr("Площадь","Area")+" = |det| = "+Math.abs(3*a-6)]);
  formula("3.3","b",3,9,b=>["x + y = "+b+",   x − y = 1","2x = "+(b+1),"x = "+f((b+1)/2),"y = "+b+" − x = "+f((b-1)/2)]);
  mv("3.4","a",1,5,a=>[[[0,0,a,0,"Av"],[0,0,1,0]],"A = diag(a, 2),   a = "+a+",   v = (1, 0)ᵀ","Av = "+vec(a,0)+"ᵀ","Av = "+a+"v","λ = "+a]);
  mv("3.5","k",-2,4,k=>[[[0,0,2,2,"u"],[2,2,2+k,1,"v"],[0,0,2+k,1]],"u = (2, 2),   v = "+vec(k,-1),"x = 2 + ("+k+") = "+(2+k),"y = 2 − 1 = 1","u + v = "+vec(2+k,1)]);
  mv("3.6","k",-4,4,k=>[[[0,0,2,1,"v"],[0,0,2*k,k]],"v = (2, 1)","kv = ("+k+" · 2, "+k+" · 1)","kv = "+vec(k*2,k),"‖kv‖ = "+Math.abs(k)+"√5"],-2);
  mv("3.7","t",-4,4,t=>[[[0,0,-8,-4],[0,0,8,4],[0,0,t*2,t,"tv"]],"v = (2, 1)","tv = (2t, t)","t = "+t+"  →  tv = "+vec(t*2,t),"span{v} = {(x, y) ∈ ℝ² : x = 2y}"],2);
  mv("3.8","k",1,5,k=>[[[0,0,1,2,"u"],[0,0,2,k,"v"]],"u = (1, 2),  v = "+vec(2,k),"v = cu   ⇒   2 = c · 1   ⇒   c = 2","2u = (2, 4),   v = "+vec(2,k),k===4?tr("Зависимы, v = 2u.","Dependent, v = 2u."):tr("Независимы. Векторы не пропорциональны.","Independent. The vectors are not proportional.")]);
  mv("3.9","x",1,5,x=>[[[0,0,x,0,"xe₁"],[x,0,x,3,"3e₂"],[0,0,x,3]],"e₁ = (1, 0),   e₂ = (0, 1)","v = "+vec(x,3),"v = "+vec(x,0)+" + (0, 3)","v = "+x+"e₁ + 3e₂"]);
  const matrix=(rows,cols,active)=>root=>{
    const g=stage(root,198);
    for(let i=0;i<rows;i++)for(let j=0;j<cols;j++){
      const x=320+(j-(cols-1)/2)*70,y=97+(i-(rows-1)/2)*40;
      const enabled=active(i,j),o=g.item("rect",{x:x-31,y:y-17,rx:9,width:62,height:34,fill:enabled?"#dce4ff":"#e6ecf2"});
      const t=g.label(x,y+5,"a"+(i+1)+(j+1),enabled?blue:grey);
      g.animations.push(v=>{const alpha=Math.min(1,Math.max(0,4*v-2*(cols*i+j)/(rows*cols)));o.setAttribute("opacity",alpha);t.setAttribute("opacity",alpha);});
    }
    return g.play;
  };
  screen("3.10","n",1,7,n=>[matrix(3,n,()=>true),"A   (3 × n)",tr("Строки","Rows")+" · m = 3",tr("Столбцы","Columns")+" · n = "+n,"mn = 3 · "+n+" = "+3*n]);
  // A column becomes a row. Cell names stay attached to their original entries.
  const transposeGrid=j=>root=>{
    const g=stage(root,228);
    g.label(160,24,"A",blue,19);
    g.label(472,24,"Aᵀ",teal,19);
    g.path("M307 125H345l-9 -6m9 6l-9 6",grey,-1,2);
    for(let i=1;i<=3;i++)for(let k=1;k<=4;k++){
      const target=i===2 && k===j, sub="₀₁₂₃₄";
      for(const flip of [false,true]){
        const x=flip?472+(i-2)*62:160+(k-2.5)*62;
        const y=flip?125+(k-2.5)*44:125+(i-2)*44;
        const colour=flip?teal:blue;
        const cell=g.item("rect",{x:x-28,y:y-19,rx:7,width:56,height:38,
          fill:target?colour:k===j?(flip?"#cdece8":"#dce4ff"):"#e6ecf2"});
        const name=g.label(x,y+5,"a"+sub[i]+sub[k],target?"white":k===j?colour:grey,18);
        if(flip)g.animations.push(t=>{
          const opacity=Math.max(0,Math.min(1,4*t-.5*k-.15*i));
          cell.setAttribute("opacity",opacity);
          name.setAttribute("opacity",opacity);
        });
      }
    }
    return g.play;
  };
  screen("3.11","j",1,4,j=>[transposeGrid(j),"A  ·  3 × 4,   i = 2","Aᵀ  ·  4 × 3","(Aᵀ)ⱼᵢ = Aᵢⱼ","A[2, "+j+"] → Aᵀ["+j+", 2]"]);
  formula("3.12","x",1,6,x=>["A = [[1, 2], [3, 0]],  v = "+vec(x,1)+"ᵀ","1 · "+x+" + 2 · 1 = "+(x+2),"3 · "+x+" + 0 = "+3*x,"Av = "+vec(x+2,3*x)+"ᵀ"]);
  formula("3.13","k",1,6,k=>["A = [[1, 2], [0, 1]], B = [["+k+", 1], [1, 0]]","(AB)₁₁ = "+k+" + 2 = "+(k+2),"(AB)₁₂ = 1 + 0 = 1","AB = [["+ (k+2)+", 1], [1, 0]]"]);
  screen("3.14","n",2,4,n=>[matrix(n,n,(i,j)=>i===j),"Aᵢⱼ = i + j","Aᵢᵢ = 2i","tr A = "+xs(n,i=>2*i).join(" + "),"tr A = "+n*(n+1)]);
  formula("3.15","k",1,6,k=>["T(x, y) = (2x, 3y),   v = (1, 2)","T(v) = (2, 6)","T("+k+"v) = T"+vec(k,2*k)+" = "+vec(2*k,6*k),k+"T(v) = "+vec(2*k,6*k)]);
  formula("3.16","t",-4,4,t=>["T(x, y) = x + 2y","x + 2y = 0   ⇔   x = −2y","ker T = {t(−2, 1) : t ∈ ℝ}","t(−2, 1) = "+vec(-2*t,t)+",   T"+vec(-2*t,t)+" = 0"],2);
  mv("3.17","x",-4,4,x=>[[[0,0,x,2],[0,0,x,0,"Tv"]],"T(x, y) = (x, 0)","v = "+vec(x,2),"Tv = "+vec(x,0),"Im T = span{(1, 0)}"],3);
  formula("3.18","a",1,5,a=>["A = [[1, 2], [2, "+a+"]]","R₂ ← R₂ − 2R₁","R₂ = "+vec(0,a-4),"rank A = "+(a===4?1:2)]);
  formula("3.19","r",1,5,r=>["T : ℝ⁵ → ℝ⁵,   rank T = "+r,"dim ker T + rank T = 5","dim ker T = 5 − "+r,"dim ker T = "+(5-r)]);
  mv("3.20","a",1,7,a=>[[[0,0,a,4,"v"],[0,0,a,0],[a,0,a,4]],"v = "+vec(a,4),"‖v‖² = "+a+"² + 4²","‖v‖² = "+(a*a+16),"‖v‖"+approx(Math.hypot(a,4))],3);
  mv("3.21","a",1,6,a=>[[[0,0,a,2,"v"],[0,0,a/Math.hypot(a,2),2/Math.hypot(a,2)]],"v = "+vec(a,2),"‖v‖ = √"+(a*a+4),"u = v/‖v‖ ≈ "+vec(a/Math.hypot(a,2),2/Math.hypot(a,2)),"‖u‖ = 1"]);
  mv("3.22","k",1,5,k=>[[[0,0,k,2,"u"],[0,0,-2,k,"v"]],"u = "+vec(k,2)+",   v = "+vec(-2,k),"u · v = "+k+" · (−2) + 2 · "+k,"u · v = 0","u ⟂ v"]);
  mv("3.23","x",1,5,x=>[[[0,0,x,3,"v"],[0,0,x,0,"p"],[x,0,x,3]],"v = "+vec(x,3)+",  e = (1, 0)","‖e‖ = 1,   v · e = "+x,"p = (v · e)e = "+vec(x,0),"v − p = (0, 3)"]);
  mv("3.24","k",1,5,k=>[[[0,0,k,2,"v"],[0,0,k,0],[0,0,0,2,"w"]],"u = (1, 0),   v = "+vec(k,2),"p = (v · u)u = "+vec(k,0),"w = v − p = (0, 2)","u · w = 0"]);
  formula("3.25","a",1,6,a=>["I = [[1, 0], [0, 1]],   v = "+vec(a,2)+"ᵀ","1 · "+a+" + 0 · 2 = "+a,"0 · "+a+" + 1 · 2 = 2","Iv = "+vec(a,2)+"ᵀ = v"]);
  formula("3.26","a",2,7,a=>["A = diag("+a+", 2)","det A = "+2*a+" ≠ 0","A⁻¹ = diag(1/"+a+", 1/2)","AA⁻¹ = diag(1, 1)"]);
  formula("3.27","a",2,7,a=>["A = diag(1, "+a+")","p(λ) = det(λI − A)","p(λ) = (λ − 1)(λ − "+a+")","p(λ) = λ² − "+(a+1)+"λ + "+a]);
  formula("3.28","a",2,8,a=>["A = [[1, "+(a-1)+"], [0, "+a+"]]","A(1, 0)ᵀ = (1, 0)ᵀ","A(1, 1)ᵀ = "+a+"(1, 1)ᵀ","P = [[1, 1], [0, 1]]","P⁻¹AP = diag(1, "+a+")"]);
  formula("3.29","a",1,5,a=>["A = [[1, 2], ["+a+", 3]]","Aᵀ = [[1, "+a+"], [2, 3]]","a₁₂ = 2,  a₂₁ = "+a,a===2?"Aᵀ = A":"Aᵀ ≠ A"]);
  formula("3.30","x",1,6,x=>["A = [[2, 1], [1, 3]],  v = "+vec(x,1)+"ᵀ","Av = "+vec(2*x+1,x+3)+"ᵀ","vᵀAv = "+x+" · "+(2*x+1)+" + "+(x+3),"vᵀAv = "+(2*x*x+2*x+3)]);
  // Analytic geometry
  const d2=(x,y)=>"√"+(x*x+y*y)+approx(Math.hypot(x,y));
  mv("4.1","b",1,7,b=>[[[0,0,3,b,"B"],[0,0,3,0],[3,0,3,b]],"A(0, 0),   B"+vec(3,b),"Δx = 3,   Δy = "+b,"d² = 3² + "+b+"²","d = "+d2(3,b)],4);
  screen("4.2","b",2,6,b=>[chart(0,4,0,9,[x=>1+(b-1)*x/3],[[0,1,"A"],[3,b,"B"]]),"A(0, 1),   B"+vec(3,b),"k = (y₂ − y₁)/(x₂ − x₁)","k = "+(b-1)+"/3","y = "+(b-1)+"x/3 + 1"]);
  screen("4.3","r",1,7,r=>[circle(0,r,true),"(x − 2)² + (y + 1)² = "+r*r,"C = (2, −1)","r = √"+r*r+" = "+r,tr("Крайняя правая точка","Rightmost point")+" · "+vec(2+r,-1)]);
  mv("4.4","k",1,6,k=>[[[0,0,1,2,"u"],[0,0,-k,1,"v"]],"u = (1, 2),  v = "+vec(-k,1),"u · v = −"+k+" + 2","u · v = "+(2-k),k===2?"u ⟂ v":"u · v ≠ 0"]);
  mv("4.5","x",1,6,x=>[[[1,-1,x,2,"B"],[0,0,1,-1,"A"]],"A(1, −1),   B"+vec(x,2),"Δx = "+x+" − 1","Δy = 2 − (−1)","AB⃗ = "+vec(x-1,3)]);
  mv("4.6","x",1,7,x=>[[[0,0,x,2,"B"],[0,0,x/2,1,"M"]],"A(0, 0),   B"+vec(x,2),"xₘ = (0 + "+x+")/2","yₘ = (0 + 2)/2","M"+vec(x/2,1)]);
  mv("4.7","k",1,5,k=>[[[0,0,6,3,"B"],[0,0,6*k/(k+1),3*k/(k+1),"M"]],"A(0, 0), B(6, 3),   AM : MB = "+k+" : 1","t = AM/AB = "+k+"/"+(k+1),"M = A + t(B − A)","M ≈ "+vec(6*k/(k+1),3*k/(k+1))]);
  screen("4.8","φ (°)",0,360,a=>[circle(rad*a,3),"r = 3,   φ = "+a+"°","x = r cos φ"+approx(3*Math.cos(rad*a)),"y = r sin φ"+approx(3*Math.sin(rad*a)),"P ≈ "+vec(3*Math.cos(rad*a),3*Math.sin(rad*a))],60);
  mv("4.9","k",-3,4,k=>[[[0,0,1,2,"u"],[0,0,k,k*2,"v"]],"u = (1, 2),   v = "+vec(k,2*k),"u₁v₂ − u₂v₁ = "+2*k+" − 2 · ("+k+")","det = 0","v = "+k+"u"+(k===0?tr("   (направления нет)","   (no direction)"):"")],-2);
  screen("4.10","b",1,6,b=>[chart(-1,5,-4,8,[x=>b-2*x],[[0,b],[b/2,0]]),"2x + y − "+b+" = 0","y = "+b+" − 2x","x = 0 → y = "+b,"y = 0 → x = "+f(b/2)]);
  mv("4.11","t",-2,4,t=>[[[0,0,1,1,"A"],[1,1,1+t,1+2*t,"P"]],"P = (1, 1) + t(1, 2)","x = 1 + ("+t+")","y = 1 + 2 · ("+t+")","P"+vec(1+t,1+2*t)],2);
  screen("4.12","a",1,6,a=>[chart(-1,7,-1,7,[x=>x,x=>a-x],[[a/2,a/2]],null,true),"y = x,   y = "+a+" − x","2x = "+a,"x = y = "+f(a/2),"P"+vec(a/2,a/2)]);
  screen("4.13","b",1,6,b=>[chart(-3,4,-3,10,[x=>x,x=>x+b]),"y = x,   y = x + "+b,"k₁ = k₂ = 1","b₁ = 0,   b₂ = "+b,"b₂ − b₁ = "+b+" ≠ 0    ⇒    ℓ₁ ∥ ℓ₂"]);
  mv("4.14","y",1,6,y=>[[[0,0,4,0],[2,y,2,0],[2,y,2,y,"P"]],"P"+vec(2,y)+",   ℓ : y = 0","H = (2, 0)","PH ⟂ ℓ","d(P, ℓ) = |"+y+"| = "+y]);
  screen("4.15","p",1,5,p=>[chart(-4,4,-6,6,[x=>x*x/(4*p),x=>-p],[[0,p,"F"]],null,true),"x² = "+4*p+"y","x² = 4py    →    p = "+p,"F"+vec(0,p),tr("Директриса","Directrix")+" · y = −"+p]);
  const ellipse=(a,b)=>root=>{
    const g=stage(root), c=Math.sqrt(a*a-b*b),scale=95/b;
    g.path("M42 120H600 M320 12V228",grey,-1,1);
    const x=a*scale,y=b*scale;
    g.path("M"+(320-x)+" 120a"+x+" "+y+" 0 1 1 "+2*x+" 0a"+x+" "+y+" 0 1 1 "+(-2*x)+" 0");
    for(const sign of [-1,1])g.dot(320+sign*c*scale,120,pink);
    g.label(320,105,"2c",pink);
    g.path("M"+(320-c*scale)+" 120h"+2*c*scale,pink,.35);return g.play;
  };
  screen("4.16","a",3,6,a=>[ellipse(a,2),"x²/"+a*a+" + y²/4 = 1","a = "+a+",  b = 2","c² = "+a*a+" − 4","c = √"+(a*a-4)+approx(Math.sqrt(a*a-4))]);
  // Parametrise each branch by y to include its vertex at y = 0.
  // Sampling y(x) near a vertical tangent left gaps next to both vertices.
  const hyper=(a,b,guide)=>root=>{
    const g=stage(root,342), step=23, X=x=>320+x*step,Y=y=>166-y*step;
    g.path("M165 166H475 M320 317V14",grey,-1,1.5);
    g.label(488,172,"x");g.label(304,18,"y");
    const limit=Math.min(6,b*Math.sqrt(sq(6/a)-1));
    for(const sign of [-1,1]) {
      if(guide) {
        const extent=Math.min(6,6*a/b), h=sign*extent*b/a;
        g.path("M"+X(-extent)+" "+Y(-h)+"L"+X(extent)+" "+Y(h),teal,-1,1.8)
          .setAttribute("stroke-dasharray","7 5");
      }
      let path="";
      for(let j=-100;j<=100;j++){
        const y=limit*j/100,x=sign*a*Math.hypot(1,y/b);
        path+=(j===-100?"M":"L")+X(x).toFixed(2)+" "+Y(y).toFixed(2);
      }
      g.path(path,blue,0);g.dot(X(sign*a),Y(0),pink,false,4);
      g.label(X(sign*a)-sign*14,Y(0)+23,(sign<0?"−":"")+a,pink,16);
    }
    return g.play;
  };
  screen("4.17","a",1,5,a=>[hyper(a,2,false),"x²/"+a*a+" − y²/4 = 1","x²/"+a*a+" = 1 + y²/4 ≥ 1","|x| ≥ "+a,"y = 0 → x = ±"+a]);
  screen("4.18","a",3,6,a=>[ellipse(a,2),"a = "+a+",   b = 2","c = √(a² − b²) = √"+(a*a-4),"e = c/a","e"+approx(Math.sqrt(a*a-4)/a)]);
  screen("4.19","b",1,5,b=>[hyper(3,b,true),"x²/9 − y²/"+b*b+" = 1",tr("Асимптоты   ","Asymptotes   ")+"x²/9 − y²/"+b*b+" = 0","y² = "+b*b+"x²/9","y = ±"+b+"x/3"]);
  formula("4.20","a",1,7,a=>["u = "+vec(a,0,0)+", v = (0, 3, 0)","w₁ = w₂ = 0","w₃ = "+a+" · 3 − 0","u × v = "+vec(0,0,3*a)]);
  mv("4.21","a",1,6,a=>[[[0,0,a,0,"B"],[0,0,0,3,"C"],[a,0,0,3]],"A(0, 0),  B"+vec(a,0)+", C(0, 3)","det = "+a+" · 3","S = |det|/2","S = "+f(1.5*a)]);
  formula("4.22","h",1,6,h=>["u = (2, 0, 0), v = (0, 3, 0), w = "+vec(0,0,h),"u × v = (0, 0, 6)","(u × v) · w = 6 · "+h,"V = "+6*h]);
  formula("4.23","z",-3,3,z=>["u = (1, 0, 0), v = (0, 1, 0), w = "+vec(2,3,z),"u × v = (0, 0, 1)","(u × v) · w = "+z,z===0?tr("Векторы компланарны.","The vectors are coplanar."):tr("Векторы некомпланарны.","The vectors are not coplanar.")]);
  formula("4.24","r",1,8,r=>["C(1, 2, 3),   r = "+r,"P = (x, y, z)","‖P − C‖² = r²","(x − 1)² + (y − 2)² + (z − 3)² = "+r*r]);
  formula("4.25","a",1,6,a=>["P(1, 0, 2),   n = "+vec(a,1,2),"n · (X − P) = 0",a+"(x − 1) + y + 2(z − 2) = 0",a+"x + y + 2z = "+(a+4)]);
  formula("4.26","z",1,6,z=>["A(1, 0, 0),   B"+vec(3,1,z),"v = B − A = "+vec(2,1,z),"P = A + tv","P = (1 + 2t, t, "+z+"t)"]);
  formula("4.27","a",1,7,a=>["P(t) = (t, 2t, "+a+" − t)","z = 0   →   "+a+" − t = 0","t = "+a,"P = "+vec(a,2*a,0)]);
  formula("4.28","a",0,6,a=>["n₁ = (1, 0, 0),   n₂ = "+vec(a,1,0),"|n₁ · n₂| = "+a,"cos α = "+a+"/√"+(a*a+1),"α"+approx(Math.acos(a/Math.hypot(a,1))/rad)+"°"]);
  formula("4.29","z",1,7,z=>["P"+vec(2,1,z)+tr("    Плоскость z = 0","    Plane z = 0"),"n = (0, 0, 1)","(P · n)n = "+vec(0,0,z),"H = P − (P · n)n = (2, 1, 0)"]);
  formula("4.30","h",1,6,h=>["P(t) = (t, 0, 0),   Q(s) = (0, s, "+h+")","(1, 0, 0) × (0, 1, 0) ≠ 0","0 ≠ "+h+"   ⇒   P(t) ≠ Q(s)",tr("Прямые скрещиваются.","The lines are skew.")]);
  // Discrete mathematics
  const set=a=>"{"+a.join(", ")+"}";
  function cells(data,selected) {
    return root=>{
      const g=stage(root,96);
      data.forEach((v,i)=>{
        const x=320+Math.min(70,575/data.length)*(i-(data.length-1)/2);
        const box=g.item("rect",{x:x-22,y:20,width:44,height:54,rx:10,fill:selected(v,i)?teal:"#dae3ee"});
        const num=g.label(x,53,v,selected(v,i)?"white":grey,18);
        g.animations.push(t=>{const a=t*2.6>i/data.length?1:.1;num.setAttribute("opacity",a);box.setAttribute("opacity",a);});
      });
      return g.play;
    };
  }
  const sets=(id,symbol,test)=>screen(id,"n",1,7,n=>{
    const A=seq(n),B=[2,4,6,8],keep=x=>test(A.includes(x),B.includes(x)),out=seq(8).filter(keep);
    return [cells(seq(8),keep),"U = {1, …, 8},   A = "+set(A)+",   B = "+set(B),"A = "+set(A),"B = "+set(B),"A "+symbol+" B = "+set(out),"|A "+symbol+" B| = "+out.length];
  });
  sets("5.1","∩",(a,b)=>a&&b);
  sets("5.2","∪",(a,b)=>a||b);
  formula("5.3","n",2,9,n=>["C(n, 2)   ·   n = "+n,"n(n − 1) = "+n*(n-1),tr("Каждая пара учтена дважды.","Each pair was counted twice."),"C(n, 2) = "+n*(n-1)/2]);
  // Count routes by the last step. The square at (1,1) cannot be entered.
  screen("5.4","k",1,6,k=>{
    const counts=Array.from({length:4},()=>Array(k+1).fill(0));
    for(let y=0;y<4;y++)for(let x=0;x<=k;x++){
      if(x===0&&y===0) counts[y][x]=1;
      else if(x!==1||y!==1) counts[y][x]=(x?counts[y][x-1]:0)+(y?counts[y-1][x]:0);
    }
    const grid=root=>{
      const g=stage(root,254),step=76,left=320-k*step/2;
      for(let y=0;y<4;y++)for(let x=0;x<=k;x++){
        const X=left+step*x,Y=212-53*y,blocked=x===1&&y===1,goal=y===3&&x===k;
        if(x>0)g.path("M"+(X-step+27)+" "+Y+"h22",grey,-1,1.8);
        if(y>0)g.path("M"+X+" "+(Y+18)+"v17",grey,-1,1.8);
        g.item("rect",{x:X-27,y:Y-18,width:54,height:36,rx:9,fill:blocked?"#fbe1eb":goal?teal:x||y?"#dce4ef":blue});
        const cell=g.label(X,Y+6,blocked?"×":counts[y][x],blocked?pink:goal||!x&&!y?"white":blue,18);
        if(goal)cell.classList.add("u-given-result");
        if(!blocked)g.animations.push(t=>cell.setAttribute("opacity",t>=(x+y)/(k+4)?1:.06));
      }
      g.label(left,246,"(0, 0)",blue,15);g.label(left+k*step,22,"("+k+", 3)",teal,15);
      return g.play;
    };
    return [grid,tr("Вправо и вверх","Right and up")+"   (0, 0) → ("+k+", 3)",
      tr("Старт — 1 путь. В (1, 1) вход запрещён.","Start with 1 path. Cell (1, 1) is blocked."),
      tr("Складывай числа слева и снизу.","Add the counts from the left and below."),
      "N("+k+", 3) = "+counts[3][k-1]+" + "+counts[2][k]+" = "+counts[3][k]];
  });
  screen("5.5","n",1,7,n=>[cells(seq(7),x=>x<=n&&x>3),"A = "+set(seq(n))+",  B = {1, 2, 3}","A ∖ B = "+set(seq(n).filter(x=>x>3)),n>3?"4 ∈ A, 4 ∉ B":"A ∖ B = ∅",n>3?"A ⊈ B":"A ⊆ B"]);
  sets("5.6","∖",(a,b)=>a&&!b);
  sets("5.7","△",(a,b)=>a!==b);
  formula("5.8","n",1,5,n=>["A = "+set(seq(n))+",  B = {x, y}","|A| = "+n+",  |B| = 2","A × B = "+set(seq(n).flatMap(i=>["("+i+", x)","("+i+", y)"])),"|A × B| = "+2*n]);
  screen("5.9","n",1,8,n=>[columns(xs(n,i=>2**i)),"A = "+set(seq(n)),tr("Для каждого элемента есть два выбора.","There are two choices per element."),Array(n).fill(2).join(" × ")+" = "+2**n,"|𝒫(A)| = 2ⁿ = "+2**n]);
  formula("5.10","a",1,5,a=>["R = ≤,   A = {1, …, 5}","a = "+a+"   →   "+a+" ≤ "+a,"∀a ∈ A   a ≤ a",tr("Отношение рефлексивно.","The relation is reflexive.")]);
  formula("5.11","a",1,7,a=>["x R y   ⇔   |x − y| ≤ 2","|"+a+" − 4| = "+Math.abs(a-4),"|4 − "+a+"| = "+Math.abs(a-4),"|x − y| = |y − x|   ⇒   (x R y ⇔ y R x)"]);
  formula("5.12","a",1,6,a=>["R = ≤,   b = 3",
    a+" ≤ 3    "+(a<=3?tr("верно","true"):tr("неверно","false")),
    "3 ≤ "+a+"    "+(3<=a?tr("верно","true"):tr("неверно","false")),
    tr("Оба условия верны только при a = b.","Both conditions hold only when a = b.")]);
  formula("5.13","k",1,7,k=>["a = "+k+", b = "+(k+1)+", c = "+(k+3),k+" < "+(k+1),(k+1)+" < "+(k+3),"a < c    (a = "+k+", c = "+(k+3)+")"]);
  screen("5.14","a",1,8,a=>[cells(seq(8),x=>x%3===a%3),"x R y   ⇔   x ≡ y (mod 3),  A = {1, …, 8}", "a = "+a,"a mod 3 = "+a%3,"[a] = "+set(seq(8).filter(x=>x%3===a%3))]);
  formula("5.15","a",0,3,a=>["f : ℝ → ℝ,  f(x) = "+a+"x + 1","f(x) = f(y)",""+a+"(x − y) = 0",a?"x = y   ⇒   "+tr("инъекция","injective"):"f(1) = f(2) = 1   ⇒   "+tr("нет инъекции","not injective")]);
  screen("5.16","n",1,6,n=>[cells(seq(6),x=>x<=n),"f : {1, …, "+n+"} → {1, …, 6}","f(x) = x","Im f = "+set(seq(n)),n===6?tr("Все цели достигнуты, есть сюръекция.","Every target is hit, so f is onto."):"6 ∉ Im f"]);
  formula("5.17","k",0,4,k=>["f : {0, 1, 2, 3, 4} → {0, 1, 2, 3, 4}","f(x) = (x + "+k+") mod 5","0, 1, 2, 3, 4 → "+[0,1,2,3,4].map(x=>(x+k)%5).join(", "),"f⁻¹(y) = (y − "+k+") mod 5"]);
  formula("5.18","b",2,9,b=>[tr("Делимость натуральных чисел","Divisibility of positive integers"),"a = 2,   b = "+b,
    "b mod a = "+b%2+",   a mod b = "+2%b,b%2?tr("Пара несравнима.","The pair is incomparable."):tr("Сравнимы, ","Comparable, ")+"2 ∣ "+b]);
  screen("5.19","n",3,9,n=>[cells(seq(n).slice(1),x=>x===2||x===3||x===5||x===7),tr("Порядок по делимости","Divisibility order")+"    A = "+set(seq(n).slice(1)),
    "A = "+set(seq(n).slice(1)),tr("Минимальный элемент не имеет в A другого делителя.","A minimal element has no other divisor in A."),tr("Минимальные элементы ","Minimal elements ")+set([2,3,5,7].filter(x=>x<=n))]);
  formula("5.20","n",1,7,n=>["A ∩ B = ∅", "|A| = "+n+",  |B| = 4","|A ∪ B| = |A| + |B|","|A ∪ B| = "+(n+4)]);
  formula("5.21","n",2,8,n=>[tr("Разные элементы в ряд","Distinct items in a row"),"n = "+n,seq(n).reverse().join(" · "),"P = "+n+"! = "+fact(n)]);
  formula("5.22","n",3,8,n=>["A(n, 3)","n = "+n,n+" · "+(n-1)+" · "+(n-2),"n!/(n − 3)! = "+fact(n)/fact(n-3)]);
  formula("5.23","n",2,6,n=>["A".repeat(n)+"BC","N = "+(n+2)+"! = "+fact(n+2),"n! = "+fact(n),"N/n! = "+fact(n+2)/fact(n)]);
  formula("5.24","n",4,15,n=>[tr("Разложи n предметов по трём ящикам","Place n objects in three boxes"),"n = "+n,"k = ⌈n/3⌉ = "+Math.ceil(n/3), "3(k − 1) = "+3*(Math.ceil(n/3)-1)+" < "+n,tr("Хотя бы в одном ящике не меньше k предметов. Точная граница k = ","At least one box holds k or more objects. The sharp bound is k = ")+Math.ceil(n/3)]);
  formula("5.25","k",1,8,k=>["Sₙ = 1 + … + n","S₁ = 1 = 1 · 2/2","Sₖ = k(k + 1)/2   ⇒   Sₖ₊₁ = Sₖ + k + 1","Sₖ₊₁ = (k + 1)(k + 2)/2","k = "+k+"   →   Sₖ₊₁ = "+(k+1)*(k+2)/2]);
  formula("5.26","x",-4,4,x=>["∀x ∈ ℤ   x² ≥ x + 1 ?","x² = "+x*x,"x + 1 = "+(x+1),x*x<x+1?tr("Контрпример найден.","Counterexample found."):tr("Этот x не опровергает утверждение. Проверь x = 0.","This x does not refute the claim. Try x = 0.")]);
  formula("5.27","n",1,8,n=>["x₀ = 3,   xₖ₊₁ = xₖ + 2","xₙ = 3 + 2n","xₙ = "+(3+2*n),"(3 + 2n) mod 2 = 1"]);
  formula("5.28","a",10,30,a=>[a+" ÷ 4","q = ⌊"+a+"/4⌋ = "+Math.floor(a/4),"r = "+a+" − 4 · "+Math.floor(a/4)+" = "+a%4,"0 ≤ r < 4,   r = "+a%4]);
  screen("5.29","k",1,20,k=>[cells([0,1,2,3,4,5,6],v=>v===(5+k)%7),"0 → 1 → … → 6 → 0,   x₀ = 5","x₀ = 5,   k = "+k,"xₖ = (5 + k) mod 7","xₖ = "+(5+k)%7]);
  formula("5.30","n",1,25,n=>[tr("Вместимость коробки — 6","Box capacity · 6"),"n = "+n,"k = ⌈"+n+"/6⌉",6*(Math.ceil(n/6)-1)+" < "+n+" ≤ "+6*Math.ceil(n/6),"k = "+Math.ceil(n/6)]);

  // Discrete sample spaces and probability trees. All counts are exact;
  // rounding happens only when a final decimal is displayed.
  const share=(a,b)=>a+"/"+b+approx(a/b);
  function fork(p,q,r) {
    return root=>{
      const g=stage(root,232);
      const split=(a,b,x,y,t,u,c,phase)=>{
        g.path("M"+a+" "+b+"L"+x+" "+y,c,phase);
        g.label((a+x)/2,(b+y)/2+(y<b?-9:19),t,c);
        g.dot(x,y,c);const result=g.label(x+17,y+5,u,c,17,"start");
        if(x>300)result.classList.add("u-given-result");
      };
      g.dot(60,116);
      [p,1-p].forEach((w,i)=>{
        const c=i?teal:blue,y=62+108*i,u=i?"B":"A",v=i?r:q;
        split(60,116,259,y,f(w),u,c,0);
        split(300,y,485,y-30,f(v),u+"+  "+f(v*w),c,.34);
        split(300,y,485,y+30,f(1-v),u+"−  "+f((1-v)*w),c,.42);
      });
      return g.play;
    };
  }
  screen("6.1","k",1,6,k=>[cells(seq(6),i=>i<=k),tr("Честный кубик","Fair die"),"A = {X ≤ "+k+"}","|A| = "+k+",   |Ω| = 6","P(A) = "+share(k,6)]);
  screen("6.2","k",1,6,k=>[cells(seq(6),i=>i>k),tr("На честном кубике выпало больше k","A fair die shows more than k"),"P(X ≤ k) = "+k+"/6","P(X > k) = 1 − "+k+"/6","P = "+share(6-k,6)]);
  screen("6.3","n",1,7,n=>[columns(xs(n,j=>2**-j),n-1),tr("Только орлы в n независимых бросках честной монеты","All heads in n independent fair tosses"),"p = 1/2",Array(n).fill("½").join(" × "),"P = "+share(1,2**n)]);
  screen("6.4","k",2,6,k=>[cells(seq(k),i=>i%2===0),tr("Чётное при условии X ≤ k · честный кубик","Even given X ≤ k · fair die"),"B = {1, …, "+k+"}","|A ∩ B| = "+Math.floor(k/2),"P(A | B) = "+share(Math.floor(k/2),k)]);
  screen("6.5","k",0,10,k=>[cells(seq(10),v=>v<=k),tr("Группируем результаты по исходу","Group observations by outcome"),"N = 10,   N(A) = "+k,"ν(A) = N(A)/N",share(k,10)]);
  screen("6.6","k",1,5,k=>[cells(seq(6),i=>i===k||i===6),tr("На честном кубике выпало k или 6","A fair six-sided die shows k or 6"),"k = "+k+",   {k} ∩ {6} = ∅","P = 1/6 + 1/6","P = 1/3"]);
  screen("6.7","k",2,6,k=>{
    const a=Math.floor(k/2);return [cells(seq(6),i=>i%2===0||i<=k),tr("Чётное или не больше k · честный кубик","Even or at most k · fair die"),
      "|A| = 3,  |B| = "+k,"|A ∩ B| = "+a,"P(A ∪ B) = (3 + "+k+" − "+a+")/6"+approx((3+k-a)/6)];});
  screen("6.8","k",2,8,k=>[cells(seq(8),i=>i<=k),tr("Из восьми предметов цветных "+k+". Какова вероятность выбрать подряд два цветных без возвращения?","Of eight items, "+k+" are coloured. What is the probability of drawing two coloured items without replacement?"),
    "P(A₁) = "+k+"/8","P(A₂ | A₁) = "+(k-1)+"/7","P(A₁ ∩ A₂) = "+share(k*(k-1),56)]);
  const subsegment=b=>root=>{
    const g=stage(root,128), x=i=>63+51*i;
    g.path("M"+x(0)+" 60H"+x(10),grey,-1,2);
    for(let i=0;i<=10;i++){
      g.path("M"+x(i)+" 55v11",grey,-1,2);
      g.label(x(i),99,i,i===b?pink:grey);
    }
    g.dot(x(2),60,teal,false,5);g.dot(x(b),60,pink,false,5);
    if(b>2)g.path("M"+x(2)+" 60H"+x(b),teal,.08,4);
    g.label((x(2)+x(b))/2,31,"[2, "+b+"]",blue);
    return g.play;
  };
  screen("6.9","b",2,10,b=>[subsegment(b),
    tr("Равномерно на [0, 10]","Uniform on [0, 10]"),"2 ≤ X ≤ "+b,"L = "+b+" − 2 = "+(b-2),"P = "+share(b-2,10)]);
  screen("6.10","k",1,9,k=>[cells(seq(10),i=>i<=k),tr("Две группы из 10 равновероятных исходов","Partition 10 equally likely outcomes"),"A = {1, …, "+k+"}","B = Ω ∖ A","P(A) + P(B) = "+f(k/10)+" + "+f(1-k/10)+" = 1"]);
  screen("6.11","k",1,9,k=>[fork(k/10,.6,.2),tr("Читаем путь A → +","Read the path A → +"),"P(A) = "+k+"/10","P(+ | A) = "+f(.6),"P(A ∩ +) = "+f(.06*k)]);
  screen("6.12","k",1,9,k=>[fork(k/10,.6,.2),tr("Сложи оба пути со знаком +","Add both paths ending in +"),"A+   "+f(k/10)+" × "+f(.6)+" = "+f(.06*k),"B+   "+f(1-k/10)+" × "+f(.2)+" = "+f(.2-.02*k),"P(+) = "+f(.2+.04*k)]);
  screen("6.13","k",1,9,k=>[fork(k/10,.6,.2),tr("Среди всех + ищем долю A","Find the share of A among all + outcomes"),"P(A ∩ +) = "+f(.06*k),"P(+) = "+f(.06*k)+" + "+f(.2-.02*k),"P(A | +) = "+f(.06*k)+"/"+f(.2+.04*k)+approx(.06*k/(.2+.04*k))]);
  screen("6.14","k",1,9,k=>[columns([k,10-k]),tr("Шансы за и против","Odds in favour and against"),"p = "+f(k/10),"1 − p = "+f(1-k/10),tr("Шансы в пользу события   ","Odds in favour   ")+k+" ∶ "+(10-k)]);
  screen("6.15","k",1,6,k=>[columns([k/10,.3,(7-k)/10],2),"X ∈ {1, 2, 3}","p₁ = "+k+"/10,  p₂ = 3/10","p₁ + p₂ + p₃ = 1","p₃ = "+f((7-k)/10)]);
  const discreteCDF=x=>root=>{
    const g=stage(root,264), X=v=>85+112*v, Y=y=>221-186*y;
    const values=[0,.2,.5,1,1];
    g.path("M58 221H572 M85 231V14",grey,-1,1.5);
    g.label(579,227,"x");g.label(64,22,"F",grey,16);
    for(const v of [.2,.5,1]){
      g.path("M83 "+Y(v)+"H533","#d6e0e9",-1,1);
      g.label(60,Y(v)+6,f(v),grey,16);
    }
    for(let i=0;i<5;i++){
      const y=Y(values[i]);
      g.label(X(i),248,i,i===x?pink:grey);
      if(i<4)g.path("M"+X(i)+" "+y+"h112",blue,i*.14);
      if(i>0&&i<4){
        g.dot(X(i),Y(values[i-1]),blue,true,5);
        g.dot(X(i),y,blue,false,5);
      }
    }
    g.path("M"+X(x)+" 221V"+Y(values[x]),pink,.05,1.6);
    g.dot(X(x),Y(values[x]),pink,false,5).classList.add("u-given-result");
    return g.play;
  };
  screen("6.16","x",0,4,x=>[discreteCDF(x),"F(x) = P(X ≤ x)","P(X = 1) = "+f(.2)+",  P(X = 2) = "+f(.3)+",  P(X = 3) = "+f(.5),tr("Сложи вероятности исходов слева от x и в самой точке.","Add the masses to the left of x and at x."),"F("+x+") = "+f([0,.2,.5,1,1][x])]);
  screen("6.17","k",0,10,k=>[chart(0,1,0,2.1,[x=>2*x],[],(g,X,Y)=>g.item("polygon",{points:[X(0),Y(0),X(k/10),Y(0),X(k/10),Y(k/5)].join(" "),fill:blue,opacity:.25})),
    "f(x) = 2x,   0 ≤ x ≤ 1","b = k/10 = "+f(k/10),"P(X ≤ b) = ∫₀ᵇ 2x dx","P = b² = "+f(sq(k/10))]);
  screen("6.18","k",1,9,k=>[columns([1-k/10,k/10]),tr("Выплата 1 или 2","Payout of 1 or 2"),"P(2) = "+k+"/10","E[X] = 1 · "+f(1-k/10)+" + 2 · "+f(k/10),"E[X] = "+f(1+k/10)]);
  formula("6.19","a",1,8,a=>["Y = aX + 3","E[X] = 2,   a = "+a,"E[Y] = aE[X] + 3",a+" · 2 + 3 = "+(2*a+3)]);
  screen("6.20","k",0,10,k=>[columns([1-k/10,k/10],-1,0),"X ∼ Bernoulli(k/10)",tr("Столбцы соответствуют 0 и 1.","Bars correspond to 0 and 1."),"E[X] = p = "+f(k/10),"Var(X) = p(1 − p) = "+f(k*(10-k)/100)]);
  screen("6.21","k",0,6,k=>{
    const c=j=>fact(6)/fact(j)/fact(6-j);return [columns(xs(7,j=>c(j-1)/64),k,0),"X ∼ Bin(6, ½)",tr("Число успехов от 0 до 6","Success count from 0 to 6"),"C(6, "+k+") = "+c(k),"P(X = "+k+") = "+share(c(k),64)];});
  screen("6.22","k",1,7,k=>[columns(xs(7,j=>.7**(j-1)*.3),k-1),tr("Номер первого успеха · независимые попытки","Trial of first success · independent trials"),"p = "+f(.3),tr("Неудач подряд   ","Consecutive failures   ")+(k-1),"P(X = "+k+") = "+f(.7)+"^"+(k-1)+" · "+f(.3)+approx(.7**(k-1)*.3)]);
  screen("6.23","k",0,7,k=>[columns(xs(8,j=>Math.exp(-2)*2**(j-1)/fact(j-1)),k,0),"X ∼ Poisson(2)",tr("Показаны значения k от 0 до 7.","Showing k from 0 to 7."),"P(X = k) = e⁻² · 2ᵏ / k!","k = "+k+"   →   P"+approx(Math.exp(-2)*2**k/fact(k))]);
  screen("6.24","t",1,6,t=>[chart(0,7,0,1.1,[x=>Math.exp(-x/2)],[[t,Math.exp(-t/2),"S"]],null,false,["t","S"]),tr("Вероятность ждать дольше t","Probability of waiting longer than t"),"λ = 1/2,   S(t) = e^(−λt)","λt = "+f(t/2),"P(X > t)"+approx(Math.exp(-t/2))]);
  formula("6.25","a",1,7,a=>[tr("Два равновероятных исхода ±a","Two equally likely outcomes ±a"),"E[X] = (−"+a+" + "+a+")/2 = 0","E[X²] = "+a*a,"Var(X) = E[X²] − E[X]² = "+a*a]);
  formula("6.26","a",-3,3,a=>["Y = aX + 1,   Var(X) = 2","a = "+a,"Cov(X, 1) = 0","Cov(X, Y) = a · Var(X) = "+(a*2)]);
  formula("6.27","n",2,8,n=>[tr("Сумма независимых величин с дисперсией 4","Sum of independent variables with variance 4"),"n = "+n,"Var(Sₙ) = 4n = "+4*n,"σ(Sₙ) = √"+4*n+approx(2*Math.sqrt(n))]);
  screen("6.28","k",1,5,k=>[chart(1,5,0,1.1,[x=>1/sq(x)],[[k,1/sq(k),"1/k²"]],null,false,["k","y"]),"σ > 0","k = "+k,"P(|X − μ| ≥ kσ) ≤ 1/k²","1/k² = "+share(1,sq(k))]);
  screen("6.29","n",1,10,n=>[columns(xs(n,i=>.25/i),n-1),tr("Дисперсия доли орлов · независимые броски честной монеты","Variance of the proportion of heads · independent fair tosses"),"E[X̄] = ½","Var(X̄) = 1/(4n) = "+share(1,4*n),tr("При росте n разброс доли убывает.","The spread of the proportion shrinks as n grows.")]);
  screen("6.30","n",2,10,n=>[columns(xs(n+1,i=>fact(n)/fact(i-1)/fact(n-i+1)/2**n),-1,0),tr("Число орлов от 0 до n · независимые честные броски","Heads from 0 to n · independent fair tosses"),"E[Sₙ] = n/2 = "+f(n/2),"Zₙ = (Sₙ − n/2) / (√n/2)",tr("При n → ∞ распределение Zₙ стремится к N(0, 1).","As n → ∞, the distribution of Zₙ approaches N(0, 1).")]);


  // Descriptive statistics. A shared scale lets the position of an outlier
  // move independently of the median and the interquartile range.
  function strip(values,low,high,marks=[]) {
    return root=>{
      const g=stage(root,152), X=x=>50+(x-low)*540/(high-low);
      g.path("M38 85H604",grey,-1,1.5);
      g.label(50,121,f(low));g.label(590,121,f(high));
      const seen=new Map();
      values.forEach((v,i)=>{
        const h=seen.get(v)||0;seen.set(v,h+1);
        const point=g.dot(X(v),73-h*15,blue,false,5);
        g.animations.push(t=>point.setAttribute("opacity",t*1.8>=i/values.length?1:.05));
      });
      marks.forEach(([x,lab],i)=>{
        const c=i?pink:teal;
        g.path("M"+X(x)+" 33V98",c,.45+i*.08,2);
        g.label(X(x),i?142:22,lab+(Math.abs(x-Number(x.toFixed(5)))>1e-12?" ≈ ":" = ")+f(x),c,16);
      });
      return g.play;
    };
  }
  screen("7.1","x",1,15,x=>[strip([2,4,6,x],0,16,[[(12+x)/4,"x̄"]]),"2, 4, 6, "+x,"Σxᵢ = "+(12+x),"n = 4","x̄ = "+share(12+x,4)]);
  screen("7.2","x",5,40,x=>[strip([1,2,3,4,x],0,42,[[3,"Me"],[(10+x)/5,"x̄"]]),"1, 2, 3, 4, "+x,"Me = 3","x̄ = "+f((10+x)/5),tr("Правый край движется. Место третьего числа сохраняется.","The rightmost point moves. The third value stays in place.")]);
  screen("7.3","d",1,9,d=>[strip([10-d,10,10+d],0,20,[[10,"x̄"]]),tr("Выборочная дисперсия с делителем n − 1","Sample variance using n − 1"),(10-d)+", 10, "+(10+d)+"   ⇒   x̄ = 10","Σ(xᵢ − x̄)² = 2 · "+d+"²","s² = "+(2*d*d)+"/2 = "+d*d]);
  screen("7.4","k",1,9,k=>[columns([.5,k/10],1),tr("Доля группы в населении и в опросе","Population and survey shares of one group"),"p = ½,   p̂ = "+k+"/10","p̂ − p = "+f(k/10-.5),tr("Расхождение само по себе ещё не доказывает систематическое смещение.","A discrepancy alone does not establish systematic bias.")]);
  screen("7.5","n",1,10,n=>[cells(seq(10),v=>v<=n),tr("Все 10 мастерских города","All ten workshops in a town"),"N = 10,   n = "+n,"n/N = "+f(n/10),n===10?tr("Охвачена вся совокупность.","The whole population is included."):tr("Осталось вне выборки   ","Outside the sample   ")+(10-n)]);
  formula("7.6","n",2,9,n=>[tr("Три замера у каждого человека","Three measurements per person"),tr("Участников   ","Participants   ")+n,tr("Записей   ","Records   ")+3*n,tr("Если изучаем людей, единиц наблюдения   ","If people are the units of observation, their count is ")+n]);
  screen("7.7","k",1,8,k=>[columns([k,9-k,3],-1,["A","B","C"]),tr("Маршруты A, B и C · число рейсов","Routes A, B and C · trip counts"),"A → "+k+",  B → "+(9-k)+",  C → 3","N = 12",tr("Можно сравнить число рейсов. Среднее названий не определено.","Counts can be compared. There is no mean of route names.")]);
  screen("7.8","k",1,5,k=>[cells(["I","II","III","IV","V"],(_,j)=>j===k-1),tr("Уровни от I до V","Levels I to V"),tr("Ранг   ","Rank   ")+k,tr("Уровней ниже   ","Lower levels   ")+(k-1),tr("Одинаковые шаги ранга могут означать разный прирост.","Equal rank steps can represent unequal gains.")]);
  screen("7.9","k",0,10,k=>[cells(seq(10),i=>i<=k),tr("Доля ответов «да» в десяти анкетах","Share of yes responses in ten forms"),"n = 10,   k = "+k,"k/n = "+f(k/10),f(10*k)+" %"]);
  screen("7.10","k",1,7,k=>[columns([2,k,4],-1,["A","B","C"]),tr("Частоты категорий A, B, C","Frequencies of categories A, B, C"),"A → 2, B → "+k+", C → 4","max = "+Math.max(k,4),k===4?tr("Моды B и C","Modes B and C"):tr("Мода   ","Mode   ")+(k>4?"B":"C")]);
  screen("7.11","x",4,15,x=>[strip([2,3,4,x],0,16),"2, 3, 4, "+x,"min = 2,  max = "+x,"R = "+x+" − 2 = "+(x-2)]);
  screen("7.12","x",7,20,x=>[strip([1,2,3,5,6,x],0,21,[[2,"Q₁"],[6,"Q₃"]]),tr("Квартили как медианы половин","Quartiles as medians of halves"),"1, 2, 3   ∣   5, 6, "+x,"Q₁ = 2,   Q₃ = 6","IQR = 6 − 2 = 4"]);
  screen("7.13","x",7,20,x=>[strip([1,2,3,5,6,x],0,21,[[12,"U"]]),"1, 2, 3, 5, 6, "+x,tr("Медианы половин   ","Medians of halves   ")+"Q₁ = 2, Q₃ = 6","U = 6 + "+f(1.5)+" · 4 = 12",x>12?tr("Проверь наблюдение за верхней границей.","Inspect the observation above the upper fence."):tr("Верхняя граница не превышена.","The upper fence is not exceeded.")]);
  screen("7.14","w",1,4,w=>{
    const d=.6/w;return [chart(0,w+1,0,.7,[],[],(g,X,Y)=>[[0,1,.4],[1,1+w,d]].forEach(([a,b,h],i)=>g.item("rect",{x:X(a),y:Y(h),width:X(b)-X(a),height:Y(0)-Y(h),fill:i?teal:blue,opacity:.75}))),
      tr("Площадь столбца равна доле","Bar area equals relative frequency"),
      "h₁ = "+f(.4)+" / 1","h₂ = "+f(.6)+" / "+w+approx(d),"ΣS = "+f(.4)+" + "+f(.6)+" = 1"];});
  formula("7.15","n",1,8,n=>[tr("Выбираем n из 8 без возвращения","Sample n out of 8 without replacement"),"C(8, "+n+") = "+fact(8)/fact(n)/fact(8-n),
    tr("Все наборы равновероятны.","All subsets of size n are equally likely."),tr("Вероятность включения данного участника   ","Inclusion probability for a given participant   ")+share(n,8)]);
  screen("7.16","k",1,4,k=>[columns([2*k,3*k]),tr("Пропорциональный отбор из групп 40 и 60","Proportional allocation from groups of 40 and 60"),"n = 5k = "+5*k,"n₁ = n · 40/100 = "+2*k,"n₂ = n · 60/100 = "+3*k]);
  screen("7.17","k",1,6,k=>[cells(seq(6),i=>i<=k),tr("Выбранные классы поставим в начало списка","List the selected classes first"),tr("В каждом классе 20 учеников.","Each class has 20 pupils."),tr("Выбрано классов   ","Classes sampled   ")+k,tr("Всего учеников в выбранных классах   ","Total pupils in the selected classes   ")+20*k]);
  formula("7.18","b",1,12,b=>[tr("До и после · две пары измерений","Before and after · two pairs"),"4 → 6,   7 → "+b,"d₁ = 2,   d₂ = "+(b-7),"d̄ = "+f((b-5)/2)]);
  screen("7.19","r",1,3,r=>[cells(seq(12),i=>(i-r)%3===0),tr("Каждый третий после случайного выбора старта","Every third unit with a random starting position"),"N = 12,  n = 4,  h = 3","r = "+r,xs(4,j=>r+3*(j-1)).join(" → ")]);
  formula("7.20","k",0,12,k=>[tr("Точечная оценка доли","Point estimate of a proportion"),"n = 12,   k = "+k,"p̂ = k/n","p̂ = "+share(k,12)]);
  formula("7.21","x",3,8,x=>[tr("Одинаково вероятны две оценки","Two equally likely estimates"),"θ = 5,    T ∈ {2, "+x+"}","E[T] = "+f((2+x)/2),"E[T] − θ = "+f((2+x)/2-5),x===8?tr("Ожидание совпало с параметром.","The expected value equals the parameter."):tr("Ожидание отличается от параметра.","The expected value differs from the parameter.")]);
  screen("7.22","m",1,8,m=>[columns(xs(8,i=>6/i),m-1,xs(8,i=>i*i)),tr("Стандартная ошибка при разных n · независимые наблюдения с σ = 6","Standard error by sample size n · independent observations with σ = 6"),"n = m² = "+m*m,"SE = σ/√n","SE = "+share(6,m)]);
  screen("7.23","m",1,8,m=>[strip([],5,35,[[20-11.76/m,"L"],[20+11.76/m,"U"]]),tr("95 % · независимая нормальная выборка, σ известна","95% · independent normal sample, known σ"),
    "x̄ = 20,   σ = 6,   n = "+m*m,"Δ ≈ "+f(1.96)+" · 6 / "+m+" ≈ "+f(11.76/m),"["+f(20-11.76/m)+" ; "+f(20+11.76/m)+"]"]);
  formula("7.24","k",1,9,k=>[tr("Средние двух групп 10 и 20","Group means of 10 and 20"),"n₁ = "+k+",   n₂ = "+(10-k),"x̄ = (10 · "+k+" + 20 · "+(10-k)+")/10","x̄ = "+(20-k)]);
  formula("7.25","x",7,13,x=>["H₀: μ = 10,   H₁: μ ≠ 10","x̄ = "+x,"x̄ − 10 = "+(x-10),tr("Для решения нужна модель разброса среднего.","A decision requires a model for the variability of the mean.")]);
  screen("7.26","z",1,3,z=>[chart(-4,4,0,.45,[x=>Math.exp(-x*x/2)/Math.sqrt(2*Math.PI)],[],(g,X,Y)=>{
    for(let i=0;i<60;i++){let x=z+(4-z)*i/60;g.path("M"+X(x)+" "+Y(0)+"V"+Y(Math.exp(-sq(x)/2)/Math.sqrt(2*Math.PI)),pink,.3,1)}
    g.label(X(z),Y(0)+25,z,pink);
  },false,["z","φ"]),tr("Правосторонний Z-тест","Right-tailed Z test"),tr("При H₀ статистика Z имеет распределение N(0, 1).","Under H₀, Z has distribution N(0, 1)."),"z = "+z,"p = P(Z ≥ "+z+" | H₀)"+approx([0,.15865525393,.02275013195,.00134989803][z])]);
  formula("7.27","k",1,10,k=>[tr("Тест с вероятностью ошибки I рода α","Test with type I error probability α"),"H₀ "+tr("верна","is true")+",   α = "+k+" %",tr("Сколько раз в среднем ошибочно отклоним H₀ за 100 повторов?","Expected false rejections in 100 repetitions"),"100 · "+f(k/100)+" = "+k]);
  formula("7.28","k",1,9,k=>[tr("При заданной альтернативе","At a specified alternative"),"β = "+f(k/10),tr("Мощность = 1 − β","Power = 1 − β"),"1 − "+f(k/10)+" = "+f(1-k/10)]);
  screen("7.29","a",-3,3,a=>[chart(-2,2,-5,7,[x=>1+a*x],[-1,0,1].map(x=>[x,1+a*x])), "y = ax + 1","x ∈ {−1, 0, 1},  a = "+a,"sₓ = 1,   sᵧ = "+Math.abs(a),a?"r = a/|a| = "+Math.sign(a):tr("Здесь y постоянно. Корреляция не определена.","Here y is constant, so there is no correlation coefficient.")]);
  screen("7.30","y",1,9,y=>[chart(0,5,0,11,[x=>2*x+1],[[2,y,"y"]],(g,X,Y)=>g.path("M"+X(2)+" "+Y(5)+"V"+Y(y),pink,.34)), "ŷ = 2x + 1","x = 2   ⇒   ŷ = 5","y = "+y,"e = y − ŷ = "+(y-5)]);


  // Differential equations. The line field and the solution curves use the
  // same coordinate transform, including the unequal screen scales.
  const exp=Math.exp;
  screen("8.1","k",1,4,k=>{
    const d=["y","y′","y″","y‴","y⁽⁴⁾"];
    return [cells(d.slice(1),(_,i)=>i===k-1),d[k]+" + y² = 0",tr("Старшая производная   ","Highest derivative   ")+d[k],
      tr("Показатель степени y не задаёт порядок.","The exponent of y does not set the order."),tr("Порядок   ","Order   ")+k];});
  screen("8.2","a",-3,3,a=>[chart(-2,2,-4,8,[x=>x*x+a],[[0,a,"A"]]),"y′ = 2x,   y(0) = "+a,"y = x² + C","y(0) = C","C = "+a]);
  screen("8.3","k",-2,2,k=>[chart(0,1.5,0,9,[x=>exp(k*x)],[[1,exp(k),"eᵏ"]]),"y′ = ky,   y(0) = 1","k = "+k,"y(x) = e^(kx)","y(1)"+approx(exp(k))]);
  screen("8.4","ω",1,5,w=>[chart(0,2*Math.PI,-1.3,1.3,[x=>Math.cos(w*x)]),"y″ + "+w*w+"y = 0","y = cos("+w+"x)","y″ = −"+w*w+" cos("+w+"x)","T = 2π/"+w+approx(2*Math.PI/w)]);
  screen("8.5","k",1,5,k=>[chart(-1,1,-1,6,[x=>k*x*x]),"y′ = 6x,   y = "+k+"x²","y′ = "+2*k+"x","y′ − 6x = "+(2*k-6)+"x",k===3?tr("Равенство верно при всех x.","The equality holds for all x."):tr("Равенство только при x = 0. Это не решение на интервале.","Equality only at x = 0 does not give a solution on an interval.")]);
  screen("8.6","C",-3,3,c=>[chart(-3,3,-7,7,[x=>x-3,x=>x+3,x=>x+c],[[0,c,"C"]]),"y′ = 1","y = x + C","C = "+c,tr("Меняется высота прямой. Наклон равен 1.","The line shifts in height. Its slope stays 1.")]);
  screen("8.7","C",-2,2,c=>[chart(-3,3,-4,7,[x=>x*x/2+c],[],(g,X,Y)=>{
    for(let i=-5;i<=5;i++)for(let j=-3;j<=6;j+=1.5){
      const x=i/2,dx=10/Math.hypot(X(1)-X(0),x*(Y(1)-Y(0)));
      g.path("M"+X(x-dx)+" "+Y(j-x*dx)+"L"+X(x+dx)+" "+Y(j+x*dx),teal,-1,1.6);
    }
  }),"y′ = x","m(x, y) = x","y = x²/2 + C,   C = "+c,tr("В одном столбце наклоны одинаковы.","Slopes agree within each column.")]);
  screen("8.8","a",1,5,a=>[chart(0,4,0,7,[x=>a,x=>a+(6-a)*exp(-x),x=>a-a*exp(-x)]),"y′ = "+a+" − y","y′ = 0","y = "+a,tr("Стационарное решение постоянно.","The equilibrium solution is constant.")]);
  screen("8.9","a",1,5,a=>[chart(-2,6,0,6,[x=>x<a?1/(a-x):NaN],[],(g,X,Y)=>g.path("M"+X(a)+" 26V207",pink,.2,2)),"y′ = y²,   y(0) = 1/"+a,"y = 1/("+a+" − x)","x → "+a+"−   ⇒   y → +∞","x ∈ (−∞, "+a+")"]);
  screen("8.10","a",1,5,a=>[chart(-2,2,0,12,[x=>a*exp(-x)],[[0,a]]),"y′ = −y,   y(0) = "+a,"y > 0   ⇒   dy/y = −dx","ln(y/"+a+") = −x","y = "+a+"e⁻ˣ"]);
  screen("8.11","a",1,5,a=>[chart(0,4,0,6,[x=>a*(1-exp(-x))]),"y′ + y = "+a+",   y(0) = 0","μ = eˣ","(eˣy)′ = "+a+"eˣ","eˣy = "+a+"(eˣ − 1)","y = "+a+"(1 − e⁻ˣ)"]);
  screen("8.12","C",-2,2,c=>[chart(.1,3,-7,10,[x=>x*(Math.log(x)+c)]),"y′ = 1 + y/x,   x > 0","y = vx,   y′ = v + xv′","xv′ = 1,   v = ln x + C","y = x(ln x + C),   C = "+c]);
  screen("8.13","C",1,8,c=>[chart(.2,5,0,9,[x=>c/x]),"y dx + x dy = 0,   xy = C,   x > 0","d(xy) = 0","xy = "+c,"y = "+c+"/x,   x > 0"]);
  screen("8.14","C",1,6,c=>[chart(-4,2,0,1.1,[x=>1/(1+c*exp(x))]),"y′ + y = y²,   y ≠ 0","v = 1/y,   v′ = −y′/y²","v′ − v = −1,   v = 1 + Ceˣ","y = 1/(1 + "+c+"eˣ)",tr("При делении также проверь решение y = 0 отдельно.","Check y = 0 separately after division.")]);
  formula("8.15","a",1,6,a=>["y″ − "+a*a+"y = 0","y = e^(rx)","r² − "+a*a+" = 0","r = ±"+a,"y = C₁e^("+a+"x) + C₂e^(−"+a+"x)"]);
  screen("8.16","a",1,5,a=>[chart(0,3,0,1.1,[x=>exp(-a*x),x=>x*exp(-a*x)]),"y″ + "+2*a+"y′ + "+a*a+"y = 0","(r + "+a+")² = 0","r₁ = r₂ = −"+a,"y = (C₁ + C₂x)e^(−"+a+"x)"]);
  screen("8.17","b",1,5,b=>[chart(0,5,-1.1,1.1,[x=>exp(-x)*Math.cos(b*x),x=>exp(-x)*Math.sin(b*x)]),"y″ + 2y′ + "+(1+b*b)+"y = 0","(r + 1)² = −"+b*b,"r = −1 ± "+b+"i","y = e⁻ˣ(C₁cos("+b+"x) + C₂sin("+b+"x))"]);
  formula("8.18","a",1,7,a=>["y₁ = 1,  y₂ = "+a+"x","y₁′ = 0,   y₂′ = "+a,"W = y₁y₂′ − y₂y₁′","W = "+a+" ≠ 0",tr("Решения y″ = 0 линейно независимы.","These solutions of y″ = 0 are linearly independent.")]);
  screen("8.19","a",-3,3,a=>[chart(0,2*Math.PI,-4,4,[Math.sin,Math.cos,x=>a*Math.sin(x)+Math.cos(x)]),"y″ + y = 0","u = sin x,   v = cos x","a = "+a,"y = au + v   ⇒   y″ = −y"]);
  screen("8.20","a",1,6,a=>[chart(0,4,0,9,[x=>a,x=>a+2*exp(-x)]),"y′ + y = "+a+",   y(0) = a + 2,   a = "+a,"yₚ = "+a,"yₚ′ + yₚ = 0 + "+a,"y = "+a+" + Ce⁻ˣ,  C = 2"]);
  formula("8.21","a",1,6,a=>["y′ + y = "+a+"x","yₚ = Ax + B","Ax + (A + B) = "+a+"x","A = "+a+",   B = −"+a,"yₚ = "+a+"(x − 1)"]);
  screen("8.22","a",1,4,a=>[chart(-2,1,-2,12,[x=>exp(x),x=>a*x*exp(x)]),"y′ − y = "+a+"eˣ","(Ceˣ)′ − Ceˣ = 0","yₚ = A xeˣ,  yₚ′ − yₚ = Aeˣ","A = "+a]);
  screen("8.23","b",-4,5,b=>[chart(0,2,-5,6,[x=>1+(b-1)*x/2],[[0,1],[2,b]]),"y″ = 0,  y(0) = 1,  y(2) = "+b,"y = Ax + B,   B = 1","2A + 1 = "+b,"A = "+f((b-1)/2)]);
  screen("8.24","n",1,6,n=>[chart(0,Math.PI,-1.25,1.25,[x=>Math.sin(n*x)],[[0,0],[Math.PI,0]]),"−y″ = λy,   y(0) = y(π) = 0","y = sin("+n+"x)","−y″ = "+n*n+"y","λ = "+n*n]);
  formula("8.25","k",1,6,k=>["y″ = −"+k+"y","u = y,   v = y′","u′ = v,   v′ = −"+k+"u","(u, v) = (2, 1) ⇒ (u′, v′) = (1, −"+2*k+")"]);
  screen("8.26","r",1,6,r=>[circle(-2*Math.PI,r),"x′ = y,  y′ = −x","(x² + y²)′ = 2xy − 2yx = 0","x(0) = "+r+",  y(0) = 0","x² + y² = "+r*r]);
  screen("8.27","a",-2,2,a=>[chart(0,3,-5,5,[x=>exp(a*x),x=>-exp(a*x)]),"y′ = ay","a = "+a,"y = Ce^(ax)",a<0?tr("Ноль асимптотически устойчив.","Zero is asymptotically stable."):a===0?tr("Отклонение сохраняется. Ноль устойчив.","The deviation stays constant. Zero is stable."):tr("Ненулевое отклонение растёт по модулю. Ноль неустойчив.","A nonzero deviation grows in magnitude. Zero is unstable.")]);
  screen("8.28","K",2,9,k=>[chart(0,8,0,10,[x=>k,x=>k/(1+(k-1)*exp(-x))]),"y′ = y(1 − y/K),  y(0) = 1","K = "+k,"y = K/(1 + (K − 1)e⁻ˣ)","lim y = "+k+"   (x → +∞)"]);
  screen("8.29","t",1,12,t=>[chart(0,12,0,85,[x=>20+60*exp(-x/4),x=>20],[[t,20+60*exp(-t/4),"T"]],null,false,["t","T"]),"T′ = −(T − 20)/4","T(0) = 80","T(t) = 20 + 60 e^(−t/4)","T("+t+")"+approx(20+60*exp(-t/4))+" °C"]);
  screen("8.30","q",1,5,q=>[chart(0,30,0,105,[t=>100*exp(-q*t/20)],[],null,false,["t","m"]),tr("20 л однородной смеси · приток чистой воды равен оттоку смеси","20 L well-mixed tank · pure water inflow equals mixture outflow"),"q = "+q+tr(" л/мин"," L/min"),"m′ = −qm/20,   m(0) = 100"+tr(" г"," g"),"m(10) = 100e^(−q/2)"+approx(100*exp(-q/2))+tr(" г"," g")]);


  // The graph builder uses numbered vertices in drawing order. The selected
  // edge set, colours and direction markers are separate from the topology.
  const pathEdges=n=>xs(n-1,i=>[i,i+1]);
  const cycleEdges=n=>[...pathEdges(n),[n,1]];
  const complete=n=>seq(n).flatMap(i=>seq(i-1).map(j=>[j,i]));
  const spokes=n=>xs(n-1,i=>[1,i+1]);
  function network(n,edges,opt={}) {
    return root=>{
      const g=stage(root,254);
      const points=xs(n,i=>{
        if(opt.line)return [60+520*(i-1)/(n-1),136];
        if(opt.star&&i===1)return [320,127];
        const angle=(i-1-(opt.star?1:0))*2*Math.PI/(n-(opt.star?1:0))-Math.PI/2;
        return [320+220*Math.cos(angle),127+96*Math.sin(angle)];
      });
      edges.forEach(([a,b,w],i)=>{
        const [x,y]=points[a-1],[u,v]=points[b-1],s=Math.hypot(u-x,v-y);
        const dx=(u-x)/s,dy=(v-y)/s;
        const c=opt.pick?(opt.pick(a,b,i)?teal:"#c3cddc"):blue;
        const X=u-19*dx,Y=v-19*dy;
        g.path("M"+(x+18*dx)+" "+(y+18*dy)+"L"+X+" "+Y,c,.6*i/edges.length,3);
        if(opt.directed)g.path("M"+(X-12*dx+5*dy)+" "+(Y-12*dy-5*dx)+"L"+X+" "+Y+"L"+(X-12*dx-5*dy)+" "+(Y-12*dy+5*dx),c,.6*i/edges.length+.06,3);
        if(w!==undefined)g.label((x+u)/2-18*dy,(y+v)/2+18*dx+4,String(w),pink);
      });
      points.forEach(([x,y],j)=>{
        const c=opt.color?.(j+1)||blue;
        g.dot(x,y,c,false,17);g.label(x,y+6,j+1,"white");
      });
      return g.play;
    };
  }
  const chain=(n,opt={})=>network(n,pathEdges(n),{line:true,...opt});
  const ring=(n,opt={})=>network(n,cycleEdges(n),opt);
  const star=(n,opt={})=>network(n,spokes(n),{star:true,...opt});
  const paint=x=>x?teal:blue;
  screen("9.1","n",4,9,n=>[star(n),tr("Степени вершин звезды","Degrees in a star"),"deg(1) = "+(n-1),tr("Листьев степени 1   ","Leaves of degree 1   ")+(n-1),"Σ deg(v) = "+2*(n-1)+" = 2|E|"]);
  screen("9.2","k",1,5,k=>[chain(6,{color:i=>i<=k+1?teal:blue,pick:(a,b)=>b<=k+1}),tr("Поиск в ширину из вершины 1","Breadth-first search from vertex 1"),"L₀ = {1}","L"+k+" = {"+(k+1)+"}","d(1, "+(k+1)+") = "+k]);
  screen("9.3","n",3,9,n=>[star(n),"|V| = "+n,tr("У каждого листа только один путь к центру.","Every leaf has just one path to the centre."),tr("Циклов нет. Граф связен.","The graph is connected and acyclic."),"|E| = n − 1 = "+(n-1)]);
  screen("9.4","n",3,8,n=>[ring(n),tr("Эйлеров цикл","Euler circuit"),"deg(v) = 2   ∀v",tr("Каждое ребро встречается ровно один раз.","Each edge occurs exactly once."),[...seq(n),1].join(" → ")]);
  screen("9.5","k",1,5,k=>[chain(6,{pick:a=>a===k}),tr("Простой неориентированный граф","Simple undirected graph"),"e = {"+k+", "+(k+1)+"}","{"+(k+1)+", "+k+"} = e",tr("При смене порядка новое ребро не возникает.","Reversing the order adds no edge.")]);
  screen("9.6","k",1,5,k=>[chain(6,{directed:true,pick:a=>a===k}),tr("Читаем направление дуги","Read arc direction"),k+" → "+(k+1),tr("Обратной дуги на рисунке нет.","No reverse arc is drawn."),"d⁺("+k+") = 1"]);
  screen("9.7","w",1,9,w=>[network(3,[[1,2,2],[2,3,w],[1,3,7]],{pick:(a,b,i)=>w===5||(w<5?i<2:i===2)}),tr("Из 1 в 3 · выделены все кратчайшие маршруты","From 1 to 3 · all shortest routes highlighted"),"1 → 2 → 3   ∣   2 + "+w+" = "+(2+w),"1 → 3   ∣   7","min = "+Math.min(w+2,7)]);
  screen("9.8","i",1,5,i=>[chain(5,{color:j=>paint(j===i),pick:(a,b)=>a===i||b===i}),tr("Строка матрицы смежности","Adjacency matrix row"),"i = "+i,"Aᵢⱼ = 1 ⇔ |i − j| = 1","[ "+xs(5,j=>Math.abs(i-j)===1?1:0).join("  ")+" ]"]);
  screen("9.9","v",1,6,v=>[star(6,{color:i=>paint(i===v),pick:(a,b)=>v===a||v===b}),tr("Соседи вершины v","Neighbours of vertex v"),"v = "+v,"N(v) = "+set(v===1?[2,3,4,5,6]:[1]),"deg(v) = "+(v===1?5:1)]);
  screen("9.10","k",1,5,k=>[network(6,pathEdges(6).filter(([a])=>a!==k),{line:true,color:i=>paint(i<=k)}),tr("Две компоненты","Two connected components"),"A = "+set(seq(k)),"B = "+set(seq(6).slice(k)),tr("Между ними нет пути.","There is no path between them.")]);
  screen("9.11","k",1,5,k=>[chain(6,{pick:a=>a===k}),tr("Удали выделенное ребро мысленно · c(G) — число компонент","Imagine removing the highlighted edge · c(G) counts components"),"e = {"+k+", "+(k+1)+"}","c(G) = 1,   c(G − e) = 2",tr("Число компонент выросло. Ребро — мост.","The component count increases. The edge is a bridge.")]);
  screen("9.12","v",1,6,v=>[chain(6,{color:i=>i===v?pink:blue}),tr("Сколько компонент останется без вершины v и её рёбер?","How many components remain without v and its incident edges?"),"v = "+v,"c(G − v) = "+(v===1||v===6?1:2),v===1||v===6?tr("Это конец пути. Граф остаётся связным.","This is an endpoint. The graph stays connected."):tr("Это точка сочленения.","This is a cut vertex.")]);
  screen("9.13","k",2,6,k=>[ring(6,{directed:true,color:i=>paint(i===k)}),tr("Направленный цикл","Directed cycle"),"d(1, "+k+") = "+(k-1),"d("+k+", 1) = "+(7-k),tr("Следуя по циклу, из любой вершины можно попасть в любую другую.","Following the cycle takes any vertex to every other vertex.")]);
  screen("9.14","v",1,7,v=>[chain(7,{pick:a=>a<v,color:i=>paint(i===v)}),tr("Длина кратчайшего пути","Length of a shortest path"),"v = "+v+",   d(1, v)",tr("Считаем рёбра на пути.","Count its edges."),"d = "+(v-1)]);
  screen("9.15","n",3,8,n=>[network(n,complete(n)),"K"+n,"deg(v) = "+(n-1),"2|E| = n(n − 1)","|E| = "+n*(n-1)/2]);
  screen("9.16","n",3,8,n=>[chain(n,{color:i=>paint(i%2)}),tr("Чётные и нечётные номера","Even and odd vertices"),"A = "+set(seq(n).filter(i=>i%2)),"B = "+set(seq(n).filter(i=>!(i%2))),tr("Концы каждого ребра в разных долях.","Each edge joins opposite parts.")]);
  screen("9.17","n",3,8,n=>[ring(n),tr("Регулярный граф","Regular graph"),"n = "+n,"deg(v) = 2","2|E| = 2 · "+n]);
  screen("9.18","n",4,8,n=>[network(n,[...cycleEdges(n),...xs(n-3,i=>[1,i+2])]),tr("Разбиение выпуклого многоугольника","Triangulate a convex polygon"),tr("Из вершины 1 проведено диагоналей — ","Diagonals from vertex 1 — ")+(n-3),"|E| = "+(2*n-3),tr("Внутренних пересечений рёбер нет.","No edge interiors cross.")]);
  screen("9.19","n",3,8,n=>[ring(n),tr("Цикл на плоскости","A plane cycle"),"V = "+n+",    E = "+n,tr("Считаем внутреннюю и внешнюю грани.","Count the interior and exterior faces."),"V − E + F = "+n+" − "+n+" + 2 = 2"]);
  screen("9.20","k",1,6,k=>[network(6,[[1,2],[2,3],[2,4],[1,5],[5,6]],{color:i=>paint(i<=k),pick:(a,b)=>b<=k}),tr("Обход в глубину · сначала меньший номер","Depth-first search · smaller neighbour first"),tr("Старт в вершине 1.","Start at vertex 1."),tr("Порядок обнаружения   ","Discovery order   ")+seq(k).join(" → "),tr("После 3 возвращаемся к 2 перед посещением 4.","After 3, return to 2 before visiting 4.")]);
  screen("9.21","n",3,7,n=>[chain(n,{directed:true}),tr("Порядок зависимостей","Dependency order"),tr("Первая вершина не имеет входящих дуг.","The first vertex has no incoming arc."),tr("Удаляем её и повторяем.","Remove it and repeat."),seq(n).join(" → ")]);
  screen("9.22","w",1,8,w=>[network(3,[[1,2,2],[2,3,w],[1,3,6]],{directed:true}),tr("Уточняем расстояние до 3","Relax the distance to 3"),"d₁ = 0,   d₂ = 2,   d₃ = 6","d₂ + w = 2 + "+w+" = "+(w+2),"d₃ ← min(6, "+(2+w)+") = "+Math.min(6,w+2)]);
  screen("9.23","n",3,7,n=>[network(n,complete(n),{pick:(a,b)=>Math.abs(a-b)===1||Math.abs(a-b)===n-1}),tr("Гамильтонов цикл","Hamiltonian cycle"),seq(n).join(" → ")+" → 1",tr("До возврата каждая вершина посещена один раз.","Every vertex appears once before the return."),tr("Длина цикла   ","Cycle length   ")+n]);
  screen("9.24","n",3,8,n=>[chain(n,{color:i=>paint(i===1||i===n)}),tr("Диаметр пути","Path diameter"),"d(i, j) = |i − j|","max d(i, j) = d(1, "+n+")","D = "+(n-1)]);
  screen("9.25","k",1,6,k=>[ring(6,{pick:(a,b,i)=>i!==k-1}),tr("Остов цикла выделен цветом","A spanning tree highlighted on the cycle"),tr("Исключим ребро   ","Omit edge   ")+k+" — "+(k%6+1),"V = 6,   E′ = 5",tr("Сохранилась связность, цикл исчез.","The vertices stay connected and the cycle disappears.")]);
  screen("9.26","w",1,7,w=>{
    const e=[[1,2,2],[2,3,w],[1,3,5]],sorted=[...e].sort((a,b)=>a[2]-b[2]);
    return [network(3,e,{pick:(a,b,i)=>e[i]!==sorted[2]}),tr("Краскал · веса по неубыванию","Kruskal · non-decreasing weights"),sorted.map(x=>x[2]).join(" ≤ "),tr("Третье ребро замкнуло бы цикл.","The third edge would close a cycle."),"W = "+(sorted[0][2]+sorted[1][2])];});
  screen("9.27","n",3,8,n=>[chain(n,{pick:i=>i%2}),tr("Пары без общей вершины","Pairs with no shared vertex"),"n = "+n,"2|M| ≤ n","|M| = ⌊n/2⌋ = "+Math.floor(n/2)]);
  screen("9.28","n",3,8,n=>[chain(n,{color:i=>paint(i%2)}),tr("Независимые вершины выделены зелёным","Green vertices are independent"),"I = "+set(seq(n).filter(i=>i%2)),tr("Соседние номера отличаются на 1.","Adjacent labels differ by 1."),"|I| = "+Math.ceil(n/2)]);
  screen("9.29","n",3,8,n=>[star(n,{color:i=>paint(i===1)}),tr("Все рёбра звезды выходят из центра","All edges of a star touch its centre"),"|E| = "+(n-1),"C = {1}","|C| = 1"]);
  screen("9.30","n",3,8,n=>[ring(n,{color:i=>n%2&&i===n?pink:paint(i%2)}),tr("Раскраска цикла","Cycle colouring"),"n = "+n,n%2?tr("В нечётном цикле два цвета дают конфликт на замыкающем ребре.","Two colours conflict on the closing edge of an odd cycle."):tr("Два цвета можно чередовать по всему циклу.","Two colours alternate around the whole cycle."),"χ = "+(n%2?3:2)]);


  // Numerical analysis. Keep the unrounded iterate for each computation.
  screen("10.1","n",1,9,n=>{
    let a=1,b=2,m=0;
    for(let i=1;i<n;i++){m=(a+b)/2;if(m*m<2)a=m;else b=m;}
    m=(a+b)/2;
    return [strip([m],a-(b-a)/8,b+(b-a)/8,[[a,"a"],[b,"b"]]),"x² − 2 = 0,   x ∈ [1, 2]","n = "+n+",   m = (a + b)/2"+approx(m),"m² − 2"+approx(m*m-2),m*m<2?tr("Сохраняем [m, b].","Keep [m, b]."):tr("Сохраняем [a, m].","Keep [a, m].")];});
  screen("10.2","a",1,4,a=>{
    const z=(a+2/a)/2;
    return [chart(0,4.5,-4,16,[x=>x*x-2,x=>2*a*(x-z)],[[z,0,"x₁"],[a,a*a-2,"A"]]),"f(x) = x² − 2","x₀ = "+a+",  f′(x₀) = "+2*a,"x₁ = x₀ − f(x₀)/f′(x₀)","x₁"+approx(z)];});
  screen("10.3","x",1,4,x=>[chart(0,5,0,26,[t=>t*t,t=>2*x*t-x*x+1],[[x-1,sq(x-1)],[x+1,sq(x+1)]]),"f(x) = x²,   h = 1","x = "+x,"D = [f(x + h) − f(x − h)]/(2h)","D = ("+sq(x+1)+" − "+sq(x-1)+")/2 = "+2*x]);
  function quadrature(n,mid) {
    return chart(0,1,0,1.1,[sq],[],(g,X,Y)=>{
      for(let i=0;i<n;i++){
        const a=i/n,b=(i+1)/n,m=sq((a+b)/2);
        g.path("M"+X(a)+" "+Y(0)+"V"+Y(mid?m:a*a)+"L"+X(b)+" "+Y(mid?m:b*b)+"V"+Y(0)+"Z",teal,i*.6/n,1.5,"#15988a22");
      }
    });
  }
  screen("10.4","n",1,10,n=>[quadrature(n,false),"∫₀¹ x² dx = 1/3","h = 1/"+n,"Tₙ = h(½ f(0) + Σ f(ih) + ½ f(1)),   1 ≤ i < n","Tₙ"+approx(1/3+1/(6*n*n)),"Tₙ − 1/3"+approx(1/(6*n*n))]);
  formula("10.5","k",1,5,k=>{const a=Number(Math.PI.toFixed(k));return ["π ≈ "+f(a),tr("Знаков после запятой   ","Decimal places   ")+k,"Δ = |π − "+f(a)+"|","Δ ≈ "+f(Math.abs(Math.PI-a)*1e6)+" × 10⁻⁶"];});
  formula("10.6","x",1,8,x=>["Δ = "+f(.1)+",   x = "+x,"δ = Δ/|x|","δ = "+f(.1)+"/"+x,"δ"+approx(10/x)+" %"]);
  formula("10.7","k",1,5,k=>["x = 2/3",tr("Знаков после запятой k = ","Decimal places k = ")+k,tr("Округляем   ","Rounded value   ")+f(Number((2/3).toFixed(k))),tr("uₖ — половина единицы последнего разряда.","uₖ is half a unit in the last place."),"|Δ| ≤ uₖ,   uₖ = ½ × 10^(−"+k+")"]);
  formula("10.8","n",1,5,n=>{
    const x=10**-n,a=1+x,b=Number(a.toFixed(2));
    return [tr("Округление до сотых перед вычитанием","Round to hundredths before subtracting"),f(a)+" − 1 = "+f(x),f(b)+" − 1 = "+f(b-1),tr("Относительная ошибка разности   ","Relative error in the difference   ")+(n>2?"100 %":"0 %")];});
  screen("10.9","p",1,4,p=>[columns(xs(4,i=>2**(-i*p)),-1,['h = 1/2','1/4','1/8','1/16']),"E(h) = hᵖ","E(h)/E(h/2) = 2ᵖ = "+2**p,"p = log₂ "+2**p+" = "+p]);
  formula("10.10","k",-3,3,k=>["2x = 10","x̃ = 5 + k/10 = "+f(5+k/10),"r = 2x̃ − 10 = "+f(k/5),"|x − x̃| = |r|/2 = "+f(Math.abs(k)/10)]);
  screen("10.11","n",1,8,n=>[columns(xs(n,k=>2*(1-2**-k)),n-1),"x₀ = 0,   xₖ₊₁ = 1 + xₖ/2","x* = 1 + x*/2 = 2","n = "+n+",   xₙ = 2(1 − 2⁻ⁿ)","xₙ"+approx(2*(1-2**-n))]);
  screen("10.12","k",1,9,k=>[chart(0,Math.ceil(10/(10-k))+1,0,Math.ceil(10/(10-k))+1,[x=>x,x=>1+k*x/10],[[10/(10-k),10/(10-k),"x*"]],null,true),"g(x) = 1 + qx","q = k/10 = "+f(k/10),"|g(x) − g(y)| = q|x − y|","q < 1   ⇒   x* = 1/(1 − q)"+approx(1/(1-k/10))]);
  screen("10.13","b",2,5,b=>[chart(0,5,-4,24,[x=>x*x-2,x=>(b+1)*(x-1)-1],[[1,-1],[b,b*b-2],[1+1/(b+1),0]]),"f(x) = x² − 2,   a = 1,   b = "+b,"m = (f(b) − f(a))/(b − a) = "+(b+1),"c = a − f(a)/m","c"+approx(1+1/(b+1))]);
  formula("10.14","n",1,10,n=>[tr("Остановка по оценке ошибки середины","Stop using the midpoint error bound"),"ε = "+f(.01)+",   L₀ = 1","Lₙ = 2⁻ⁿ,   Lₙ/2"+approx(2**(-n-1)),2**(-n-1)<=.01?tr("Граница ошибки достигнута.","The error bound meets the tolerance."):tr("Продолжай делить интервал.","Keep halving the interval.")]);
  const pivotGrid=a=>root=>{
    const g=stage(root,158);
    const rows=[[a,2],[5,1]];
    g.path("M240 20H218V138H240 M400 20H422V138H400",grey,-1,3);
    rows.forEach((row,i)=>{
      row.forEach((value,j)=>{
        const x=275+j*90,y=53+i*52;
        const tint=j?grey:i?teal:blue;
        g.item("rect",{x:x-39,y:y-23,rx:7,width:78,height:46,fill:j?"#e6ecf2":i?"#cdece8":"#dce4ff"});
        g.label(x,y+7,value,tint,23);
      });
      g.label(173,60+i*52,i?"R₂":"R₁",i?teal:blue,20);
    });
    return g.play;
  };
  screen("10.15","a",0,6,a=>[pivotGrid(a),tr("Выбор по первому столбцу","Choose by the first column"),"R₁ = "+vec(a,2)+",   R₂ = "+vec(5,1),"max(|"+a+"|, |5|) = "+Math.max(5,a),
    a<5?"R₁ ↔ R₂":a===5?tr("Равенство модулей. Можно оставить первую строку.","Magnitudes tie. Keeping the first row is valid."):tr("Первая строка остаётся на месте.","Keep the first row.")]);
  formula("10.16","b",1,6,b=>["2x + y = 8,  3y = "+3*b,"y = "+3*b+"/3 = "+b,"2x = 8 − "+b,"x = "+f((8-b)/2)]);
  const stationary=(v,gs)=>{
    const x=(6-v)/4;return ["4x + y = 6,  x + 3y = 7","(x₀, y₀) = "+vec(0,v),"x₁ = (6 − y₀)/4 = "+f(x),"y₁ = (7 − "+(gs?"x₁":"x₀")+")/3"+approx((7-(gs?x:0))/3),
      gs?tr("Подставляем уже обновлённый x.","Use the newly updated x."):tr("В обеих строках используются старые значения.","Both rows use the previous values.")];};
  formula("10.17","y₀",0,5,v=>stationary(v,false));
  formula("10.18","y₀",0,5,v=>stationary(v,true));
  formula("10.19","k",1,6,k=>["A = diag(1, 10^(−"+k+"))","‖A‖₂ = 1","‖A⁻¹‖₂ = 10^"+k,"κ₂(A) = "+10**k]);
  screen("10.20","i",0,2,i=>{
    const fn=x=>[.5*(x-1)*(x-2),x*(2-x),.5*x*(x-1)][i];
    return [chart(-.3,2.3,-.4,1.6,[fn],[0,1,2].map(x=>[x,fn(x)])),"x₀ = 0,  x₁ = 1,  x₂ = 2","i = "+i,"Lᵢ(x) = "+["(x − 1)(x − 2)/2","x(2 − x)","x(x − 1)/2"][i],vec(fn(0),fn(1),fn(2))];});
  formula("10.21","b",2,7,b=>["f(x) = x²,   a = 1,   b = "+b,"f(b) − f(a) = "+(b*b-1),"b − a = "+(b-1),"f[a,b] = "+(b+1)]);
  screen("10.22","k",0,8,k=>[chart(0,4,0,6,[x=>x<=2?1+2*x:8-1.5*x],[[k/2,k<=4?k+1:8-.75*k]]),"(0, 1) → (2, 5) → (4, 2)","x = k/2 = "+f(k/2),k<=4?"L(x) = 1 + 2x":"L(x) = 5 − "+f(1.5)+"(x − 2)","L(x) = "+f(k<=4?k+1:8-.75*k)]);
  screen("10.23","c",1,7,c=>[chart(0,4,0,8,[x=>c],[[1,2],[2,4],[3,6]],(g,X,Y)=>[2,4,6].forEach((v,i)=>g.path("M"+X(i+1)+" "+Y(v)+"V"+Y(c),teal,.3))),"ŷ = c","S = (2 − c)² + (4 − c)² + (6 − c)²","c = "+c+"   ⇒   S = "+(8+3*sq(c-4)),"S = 8 + 3(c − 4)²   ⇒   min S = 8"]);
  screen("10.24","x",3,7,x=>[chart(0,8,0,17,[t=>t<=2?2*t:NaN,t=>t>=2?2*t:NaN],[[1,2],[2,4],[x,2*x,"?"]]),"(1, 2),  (2, 4)","x = "+x+" > 2","L(x) = 2x = "+2*x,tr("За пределами данных линейная модель остаётся предположением.","Beyond the data, linearity remains an assumption.")]);
  screen("10.25","k",1,8,k=>[chart(.5,2.2,0,5,[sq,x=>1+(2+1/k)*(x-1)],[[1,1],[1+1/k,sq(1+1/k)]]),"f(x) = x²,  x = 1","h = 1/"+k,"D₊ = ((1 + h)² − 1)/h = 2 + h","D₊"+approx(2+1/k)]);
  screen("10.26","n",1,9,n=>[quadrature(n,true),"∫₀¹ x² dx","h = 1/"+n,"Mₙ = h Σ ((i − ½)h)²,   1 ≤ i ≤ n","Mₙ ≈ "+(1/3-1/(12*n*n)).toFixed(5).replace(".",tr(",","."))]);
  screen("10.27","a",1,4,a=>[chart(0,2,0,18,[x=>a*x*x],[[0,0],[1,a],[2,4*a]]),"f(x) = "+a+"x²,   0 ≤ x ≤ 2","S = (f(0) + 4f(1) + f(2))/3","S = (0 + 4 · "+a+" + "+4*a+")/3","S = "+share(8*a,3)]);
  const evolve=(id,derive,update)=>screen(id,"k",1,10,k=>{
    const h=k/10,y=update(h);return [chart(0,1,0,1.1,[x=>exp(-x),x=>x<=h?1+(y-1)*x/h:NaN],[[h,y]]),
      "y′ = −y,   y(0) = 1","h = k/10 = "+f(h),...derive,"y(h) = e^(−h)"+approx(exp(-h)),"y₁"+approx(y)];});
  evolve("10.28",["y₁ = y₀ − hy₀ = 1 − h"],h=>1-h);
  evolve("10.29",["y₁ = y₀ − hy₁","y₁ = 1/(1 + h)"],h=>1/(1+h));
  evolve("10.30",["ŷ = 1 − h","y₁ = 1 − h(1 + ŷ)/2"],h=>1-h+h*h/2);


  // Truth-table rows stay visible as the learner tests different inputs.
  const bit=x=>x?"1":"0",implies=(a,b)=>!a||b;
  function truthBoard(i,expr,rule,explain) {
    screen("11."+i,"k",1,4,k=>{
      const rows=xs(4,j=>{const p=j>2,q=j%2===0;return [p,q,rule(p,q)];});
      const [a,b,r]=rows[k-1];
      const pic=root=>{
        const g=stage(root,221);
        ["P","Q",tr("Значение","Value")].forEach((t,c)=>g.label(150+170*c,26,t,grey,19));
        rows.forEach((row,j)=>{
          g.item("rect",{x:69,y:38+j*43,width:502,height:39,rx:9,fill:j===k-1?"#dce4ff":"#f2f5fc"});
          row.forEach((v,c)=>{
            const cell=g.label(150+170*c,65+j*43,bit(v),c===2?(v?teal:pink):blue,21);
            if(j===k-1&&c===2)cell.classList.add("u-given-result");
            g.animations.push(t=>cell.setAttribute("opacity",c!==2||t>.46+j*.08?1:0));
          });
        });
        return g.play;
      };
      return [pic,expr,"k = "+k+",   P = "+bit(a)+",   Q = "+bit(b),explain(a,b,r),expr+"   ↦   "+bit(r)];
    });
  }
  truthBoard(1,"P ∧ Q",(a,b)=>a&&b,()=>tr("Обе части должны быть истинны.","Both parts must be true."));
  truthBoard(2,"P → Q",implies,()=>tr("Единственная ложная строка — P = 1, Q = 0.","The only false row has P = 1 and Q = 0."));
  truthBoard(3,"¬(P ∧ Q)",(a,b)=>!(a&&b),(a,b)=>"¬P ∨ ¬Q = "+bit(!a)+" ∨ "+bit(!b));
  screen("11.4","n",1,6,n=>[cells(seq(n),i=>i>=4),"¬(∀x ∈ A   x < 4)","A = "+set(seq(n)),"∃x ∈ A   x ≥ 4",n>=4?tr("Свидетель   x = 4","Witness   x = 4"):tr("Таких элементов нет.","There is no witness.")]);
  formula("11.5","x",1,7,x=>["P(x) ∶ x + 1 = 5","x = "+x,(x+1)+" = 5 ?","P("+x+") = "+bit(x===4)]);
  truthBoard(6,"¬P",a=>!a,()=>tr("Значение Q не влияет на отрицание P.","Q does not affect the negation of P."));
  truthBoard(7,"P ∨ Q",(a,b)=>a||b,()=>tr("Достаточно одной истины. Обе тоже подходят.","One true input suffices. Two also work."));
  truthBoard(8,"P ⊕ Q",(a,b)=>a!==b,()=>tr("Требуется ровно одна истина.","Exactly one input must be true."));
  truthBoard(9,"P ↔ Q",(a,b)=>a===b,()=>tr("Сравни значения P и Q на равенство.","Check whether P and Q agree."));
  truthBoard(10,"(P ∨ Q) ∧ ¬Q",(a,b)=>(a||b)&&!b,(a,b)=>"P ∨ Q = "+bit(a||b)+",   ¬Q = "+bit(!b));
  truthBoard(11,"P ∨ ¬P",a=>a||!a,()=>tr("В последнем столбце только единицы.","The last column contains only ones."));
  truthBoard(12,"P ∧ ¬P",a=>a&&!a,()=>tr("В последнем столбце только нули.","The last column contains only zeros."));
  truthBoard(13,"P ∧ ¬Q",(a,b)=>a&&!b,()=>tr("Для выполнимости достаточно одной строки с результатом 1.","One row with result 1 establishes satisfiability."));
  truthBoard(14,"(P ∧ Q) → Q",(a,b)=>implies(a&&b,b),()=>tr("Нет случая с истинной посылкой и ложным выводом.","No row has a true premise and a false conclusion."));
  truthBoard(15,"P ∨ P",a=>a||a,a=>"P ∨ P = "+bit(a)+" ∨ "+bit(a)+" = P");
  truthBoard(16,"P ∨ (P ∧ Q)",(a,b)=>a||(a&&b),(a,b)=>"P ∧ Q = "+bit(a&&b)+",   P ∨ (P ∧ Q) = P");
  screen("11.17","k",1,8,k=>{
    const a=k>4,b=(k-1)%4>1,c=k%2===0;
    return [cells(["P","Q","R"],(_,i)=>[a,b,c][i]),"P ∧ (Q ∨ R) ⇔ (P ∧ Q) ∨ (P ∧ R)",
      "(P, Q, R) = "+vec(+a,+b,+c),bit(a)+" ∧ "+bit(b||c)+" = "+bit(a&&(b||c)),
      bit(a&&b)+" ∨ "+bit(a&&c)+" = "+bit((a&&b)||(a&&c))];});
  truthBoard(18,"¬Q → ¬P",(a,b)=>implies(!b,!a),(a,b)=>"P → Q = "+bit(implies(a,b)));
  truthBoard(19,"¬P ∨ Q",(a,b)=>!a||b,(a,b)=>"P → Q = "+bit(implies(a,b)));
  truthBoard(20,"((P → Q) ∧ P) → Q",(a,b)=>implies(implies(a,b)&&a,b),(a,b)=>"(P → Q) ∧ P = "+bit(implies(a,b)&&a));
  truthBoard(21,"((P → Q) ∧ ¬Q) → ¬P",(a,b)=>implies(implies(a,b)&&!b,!a),(a,b)=>"(P → Q) ∧ ¬Q = "+bit(implies(a,b)&&!b));
  screen("11.22","k",1,8,k=>{
    const a=k>4,b=(k-1)%4>1,c=k%2===0,pre=implies(a,b)&&implies(b,c);
    return [cells(["P","Q","R"],(_,i)=>[a,b,c][i]),"((P → Q) ∧ (Q → R)) → (P → R)",
      "(P, Q, R) = "+vec(+a,+b,+c),"(P → Q) ∧ (Q → R) = "+bit(pre),"P → R = "+bit(implies(a,c)),bit(pre)+" → "+bit(implies(a,c))+" = 1"];});
  truthBoard(23,"((P ∨ Q) ∧ ¬P) → Q",(a,b)=>implies((a||b)&&!a,b),(a,b)=>"(P ∨ Q) ∧ ¬P = "+bit((a||b)&&!a));
  truthBoard(24,"((P → Q) ∧ Q) → P",(a,b)=>implies(implies(a,b)&&b,a),(a,b)=>!a&&b?tr("Контрпример. Посылки истинны, вывод ложен.","Counterexample. True premises, false conclusion."):tr("Поищи контрпример при P = 0 и Q = 1.","Try P = 0 and Q = 1 for a counterexample."));
  screen("11.25","x",1,10,x=>[cells(seq(10),v=>v===x),"P(x) ∶ 3 ∣ x","x = "+x,"x mod 3 = "+x%3,"P(x) = "+bit(x%3===0)]);
  screen("11.26","n",1,6,n=>[cells(seq(n),v=>v===5),"∃x ∈ D   x² = 25","D = "+set(seq(n)),"x = 5 ∈ D ?",tr("Значение   ","Truth value   ")+bit(n>=5)]);
  screen("11.27","x",1,7,x=>[cells(seq(5),v=>v>x),"P(x) ∶ ∃y ∈ {1, …, 5}   y > x",tr("y связана квантором, x свободна.","y is bound and x is free."),"x = "+x,"P(x) = "+bit(x<5)]);
  screen("11.28","n",1,8,n=>[cells(seq(n),v=>v>5),"¬(∀x ∈ A   x ≤ 5)","A = "+set(seq(n)),"∃x ∈ A   x > 5",tr("Значение отрицания   ","Value of negation   ")+bit(n>5)]);
  screen("11.29","n",1,8,n=>[cells(seq(n),v=>v%4===0),"¬(∃x ∈ A   4 ∣ x)","A = "+set(seq(n)),"∀x ∈ A   4 ∤ x",tr("Значение отрицания   ","Value of negation   ")+bit(n<4)]);
  screen("11.30","n",1,5,n=>[root=>{
    const g=stage(root,256);
    g.label(320,20,"y");g.label(152,143,"x");
    for(const i of seq(n)){
      g.label(320+(i-(n+1)/2)*41,42,String(i),blue);
      g.label(191,143+(i-(n+1)/2)*39,String(i),blue);
    }
    for(const i of seq(n))for(const j of seq(n)){
      const mark=g.dot(320+(j-(n+1)/2)*41,137+(i-(n+1)/2)*39,i===j?teal:"#dae1ec",i!==j,12);
      g.animations.push(t=>mark.setAttribute("opacity",t>.58*(i-1)/n?1:.05));
    }
    return g.play;
  },"R(x, y) ∶ x = y","D = "+set(seq(n)),"∀x ∃y R(x, y)   ↦   1",tr("Ищи столбец, в котором отмечены все строки.","Look for one column marked in every row."),"∃y ∀x R(x, y)   ↦   "+bit(n===1)]);


  const cis=t=>vec(Math.cos(t),Math.sin(t));
  function plane(n,outer,inner=0,radius=false) {
    return root=>{
      const g=stage(root,252),r=105/Math.max(outer,n,1);
      const draw=(a,fill)=>g.item("circle",{cx:314,cy:125,r:a*r,fill,stroke:blue,"stroke-width":2,"stroke-dasharray":"5 5"});
      draw(outer,"#d4f1ed");if(inner)draw(inner,"white");
      g.path("M91 125H555 M314 11V238",grey,-1,1.3);
      g.label(580,131,"Re");g.label(291,21,"Im");
      g.path("M314 125h"+n*r,pink);g.dot(314+n*r,125,pink,radius);
      g.label(314+n*r,151,radius?"R":"z",pink);
      return g.play;
    };
  }
  mv("12.1","a",1,7,a=>[[[0,0,a,0],[a,0,a,4],[0,0,a,4,"z"]],"z = "+a+" + 4i","|z|² = "+a+"² + 4² = "+(a*a+16),"|z| = √"+(a*a+16)+approx(Math.hypot(a,4))],3);
  mv("12.2","a",1,6,a=>[[[0,0,a,1,"z"],[0,0,a,-1,"z̄"]],"z = "+a+" + i","z̄ = "+a+" − i","zz̄ = "+(a*a+1),"1/z = ("+a+" − i)/"+(a*a+1)]);
  screen("12.3","k",1,8,k=>[circle(k*Math.PI/4),"z = 1,   w = (1 + i)/√2","|w| = 1,   φ = π/4 = 45°","z · wᵏ   ⇒   kφ = "+k+"π/4","(Re, Im) ≈ "+cis(k*Math.PI/4)]);
  formula("12.4","a",1,6,a=>["f(z) = z²,  z₀ = "+a,"[f(z₀ + h) − f(z₀)]/h = 2z₀ + h","h → 0,   h ∈ ℂ","f′(z₀) = 2z₀ = "+2*a]);
  mv("12.5","b",-5,5,b=>[[[0,0,3,b,"z"]],"z = 3 + ("+b+")i","Re z = 3",tr("Коэффициент при i — действительное число.","The coefficient of i is real."),"Im z = "+b]);
  screen("12.6","n",0,15,n=>[circle(n*Math.PI/2),"i⁴ = 1","n = "+n,"n mod 4 = "+n%4,"iⁿ = "+["1","i","−1","−i"][n%4]]);
  mv("12.7","a",1,5,a=>[[[0,0,a,2,"z"],[a,2,a-2,3,"w"],[0,0,a-2,3]],"z = "+a+" + 2i,  w = −2 + i","Re(z + w) = "+(a-2),"Im(z + w) = 3","z + w = "+(a-2)+" + 3i"]);
  mv("12.8","a",1,5,a=>[[[0,0,a,1,"z"],[0,0,a-1,a+1,"zw"]],"("+a+" + i)(1 + i)",a+" + ("+(a+1)+")i + i²","i² = −1",(a-1)+" + "+(a+1)+"i"]);
  formula("12.9","a",1,7,a=>["("+a+" + i)/(1 − i)","(1 − i)(1 + i) = 2","("+a+" + i)(1 + i) = "+(a-1)+" + "+(a+1)+"i",f((a-1)/2)+" + "+f((a+1)/2)+"i"]);
  screen("12.10","k",-6,6,k=>[circle(k*Math.PI/6),"e^(it) = cos t + i sin t","t = "+k+"π/6","cos t"+approx(Math.cos(k*Math.PI/6)),"sin t"+approx(Math.sin(k*Math.PI/6))]);
  mv("12.11","a",1,6,a=>[[[0,0,a,1,"z"],[0,0,-1,a,"iz"]],"z = "+a+" + i","i² = −1","φ = +π/2","iz = −1 + "+a+"i"]);
  screen("12.12","n",1,6,n=>[circle(n*Math.PI/6,2**n),"z = 2e^(iπ/6)","|zⁿ| = 2ⁿ = "+2**n,"zⁿ = "+2**n+"e^(i · "+n+"π/6)","(Re, Im) ≈ "+vec(2**n*Math.cos(n*Math.PI/6),2**n*Math.sin(n*Math.PI/6))]);
  screen("12.13","n",2,9,n=>[root=>{
    const g=stage(root,252);g.item("circle",{cx:320,cy:125,r:97,stroke:blue,"stroke-width":2,fill:"#f1f3ff"});
    for(let i=0;i<n;i++){
      const a=i*2*Math.PI/n,x=320+97*Math.cos(a),y=125-97*Math.sin(a);
      g.path("M320 125L"+x+" "+y,teal,i*.6/n);g.dot(x,y,teal);
      g.label(320+114*Math.cos(a),131-114*Math.sin(a),i,blue);
    }
    return g.play;},
    "zⁿ = 1,   n = "+n,"|z| = 1","zₖ = e^(2πik/"+n+"),   k = 0, …, "+(n-1),"Δφ = 2π/"+n+approx(2*Math.PI/n)]);
  screen("12.14","k",-2,2,k=>[circle(Math.PI/4+2*k*Math.PI),"e^(z + 2πik)","k = "+k+",   z = iπ/4","e^(2πik) = 1","e^(z + 2πik) = eᶻ"]);
  screen("12.15","x",0,5,x=>[plane(x,3),"D = {z ∶ |z| < 3}","z = "+x,"|z| = "+x,x<3?"z ∈ D":"z ∉ D"]);
  screen("12.16","x",0,6,x=>[plane(x,5,2),"A = {z ∶ 2 < |z| < 5}","z = "+x,"|z| = "+x,x>2&&x<5?"z ∈ A":"z ∉ A"]);
  screen("12.17","k",-2,2,k=>[circle(Math.PI/2+2*k*Math.PI),"eʷ = i,   k = "+k,"Re w = ln |i| = 0","Im w = π/2 + 2πk","Im w"+approx(Math.PI/2+2*k*Math.PI)]);
  screen("12.18","k",-3,3,k=>[circle(k*Math.PI/4,2),"−π < Arg z < π","z = 2e^(i · "+k+"π/4)","Log z = ln 2 + i Arg z","(Re, Im) ≈ "+vec(Math.LN2,k*Math.PI/4)]);
  mv("12.19","a",1,4,a=>[[[0,0,a,1,"z"],[0,0,a/(a*a+1),-1/(a*a+1),"w"]],"w = 1/z,   z = "+a+" + i","w = z̄/|z|²","w = ("+a+" − i)/"+(a*a+1),"|w|"+approx(1/Math.hypot(a,1))]);
  formula("12.20","a",1,5,a=>["f(z) = x + iay","a = "+a,"uₓ = 1,  vᵧ = "+a,"uᵧ = −vₓ = 0",a===1?tr("Оба равенства выполнены.","Both equations hold."):tr("Нарушено равенство uₓ = vᵧ.","The equation uₓ = vᵧ fails.")]);
  formula("12.21","n",1,6,n=>["f(z) = z^"+n,"f′(z) = "+(n===1?"1":n+"z^"+(n-1)),tr("Производная существует во всей комплексной плоскости.","The derivative exists throughout the complex plane."),tr("Многочлен — целая функция.","A polynomial is entire.")]);
  formula("12.22","a",1,5,a=>["u = x² − ay²","uₓₓ = 2,   uᵧᵧ = −"+2*a,"Δu = "+(2-2*a),a===1?tr("Функция гармоническая.","The function is harmonic."):tr("Лапласиан отличен от нуля.","The Laplacian is nonzero.")]);
  formula("12.23","x",-3,3,x=>["f(z) = z²,   z₀ = "+x,"f′(z₀) = "+2*x,"|f′(z₀)| = "+2*Math.abs(x),x?tr("Ненулевая производная. Углы локально сохраняются.","Nonzero derivative. Angles are locally preserved."):tr("В точке z₀ отображение не конформно.","The map is not conformal at z₀.")]);
  formula("12.24","m",1,6,m=>["f(z) = (z − 1)^"+m+" · (z + 2)","g(z) = z + 2","g(1) = 3 ≠ 0",tr("Порядок нуля при z = 1   ","Order of the zero at z = 1   ")+m]);
  screen("12.25","a",1,6,a=>[plane(a,a,0,true),"Σ (z/"+a+")ⁿ,   n ≥ 0","|z/"+a+"| < 1","|z| < "+a,"R = "+a]);
  formula("12.26","a",1,6,a=>["1/(z − "+a+"),   |z| > "+a,"= (1/z) · 1/(1 − "+a+"/z)","= Σ aⁿ/zⁿ⁺¹,   a = "+a+",  n ≥ 0","= 1/z + "+a+"/z² + "+a*a+"/z³ + …"]);
  formula("12.27","a",1,6,a=>["f(z) = (z² − "+a*a+")/(z − "+a+")","z ≠ "+a+"   ⇒   f(z) = z + "+a,"lim f(z) = "+2*a+"   (z → "+a+")",tr("Задаём значение продолжения   ","Define the extension by   ")+"f("+a+") = "+2*a]);
  formula("12.28","m",1,6,m=>["f(z) = (1 + z)/z^"+m,"zᵐ f(z) = 1 + z","lim zᵐ f(z) = 1 ≠ 0   (z → 0)",tr("Порядок полюса   ","Pole order   ")+m]);
  formula("12.29","a",1,6,a=>["f(z) = (1 + "+a+"z + z²)/z²","f(z) = 1/z² + "+a+"/z + 1",tr("Берём коэффициент при 1/z.","Read the coefficient of 1/z."),"Res(f, 0) = "+a]);
  screen("12.30","a",1,6,a=>[circle(2*Math.PI),"f(z) = "+a+"/z,   |z| = 1",tr("Один обход против часовой стрелки.","One counterclockwise turn."),"Res(f, 0) = "+a,"∮ f(z) dz = 2πi · "+a+" = "+2*a+"πi"]);

})();
