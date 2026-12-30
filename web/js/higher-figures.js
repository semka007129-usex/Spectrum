"use strict";
// Accessible vector diagrams. Labels live in one bilingual record per example.
// A lesson only builds its own SVG, and a student can practise before the quiz.
(() => {
  const { tr } = SP.higher;
  const figures = new Map();
  SP.higher.figures = figures;
  SP.higher.addFigures = raw => {
    for (const line of raw.trim().split(/\r?\n/).filter(Boolean)) {
      const [key, type, ...items] = line.split("|").map(s => s.trim());
      if (figures.has(key)) throw Error("Duplicate diagram " + key);
      figures.set(key, { key, type, items });
    }
  };
  const names = {
    bars:["Сравнение величин","Comparing values"], pair:["Связи","Connections"],
    flow:["Последовательность","Sequence"], fork:["Структура","Structure"],
    cycle:["Цикл","Cycle"], timeline:["Хронология","Timeline"]
  };
  const colors = [["#4852ba","#eceeff"],["#08776e","#def6f1"],["#ab5022","#fff0de"],["#8b4189","#f8e9f8"],["#1b639a","#e0f2ff"]];
  const translation = s => s.includes("/") ? tr(...s.split("/")) : s;
  const format = n => Number(n).toLocaleString(SP.i18n.locale, {maximumFractionDigits:8, useGrouping:false});
  function details(f) {
    const numeric = f.type==="bars" || f.type==="timeline";
    return f.items.map(s => {
      const cut=numeric?s.lastIndexOf("="):s.length;
      const label=translation(s.slice(0,cut)).trim();
      const value=numeric ? Number(s.slice(cut+1)):null;
      return { label, value, answer:numeric ? format(value):label };
    });
  }
  function diagram(f, missing=-1, active=-1, progress=null) {
    const rows=details(f), n=rows.length, width=740;
    const hidden=i=>progress!=null ? i>=progress : missing>=0 && i!==missing &&
      (f.type==="pair" ? i%2===missing%2 : f.type==="fork" ? i===(missing===0?1:0) :
       f.type==="flow"||f.type==="cycle" ? i===(missing+1)%n : false);
    const h=f.type==="bars" ? 56*n+34 : f.type==="flow" ? 172 : f.type==="cycle" ? 332 : f.type==="timeline"?215:242;
    const root=svgEl("svg",{viewBox:"0 0 "+width+" "+h,role:"img","aria-label":tr(...names[f.type])+" · "+
      rows.map((r,i) => hidden(i)?"…":i===missing ? r.value==null?"?":r.label+" ?" : r.label+(r.value==null?"":" "+format(r.value))).join(", ")});
    function make(tag,a,content) {
      const node=svgEl(tag,a);
      if (content!=null) node.textContent=content;
      root.append(node);
      return node;
    }
    const rect=(x,y,w,height,fill,rx=12,style={})=>make("rect",{x,y,width:w,height,rx,fill,...style});
    const line=(d,stroke="#99a9c5",size=2.5)=>make("path",{d,fill:"none",stroke,"stroke-width":size,"stroke-linecap":"round","stroke-linejoin":"round"});
    function label(x,y,t,max=160,size=17,fill="#192d4a",anchor="middle"){
      const parts=[], longest=Math.max(6,Math.floor(max/(size*.58)));
      for(const word of String(t).split(" ")) {
        const last=parts[parts.length-1];
        if(last && last.length+word.length+1<=longest) parts[parts.length-1]+=" "+word;
        else parts.push(word);
      }
      const fs=Math.min(size,...parts.map(s=>max/Math.max(1,s.length*.72)));
      parts.forEach((s,i)=>make("text",{x,y:y+(i-(parts.length-1)/2)*(fs+4)+fs*.34,fill,"font-size":fs,"font-weight":720,"text-anchor":anchor},s));
    }
    function box(i,x,y,w,height=87) {
      const [ink,soft]=colors[i];
      rect(x-w/2,y-height/2,w,height,i===missing?"white":soft,14,{stroke:i===missing?"#7444be":i===active?ink:"none","stroke-width":2.5,"stroke-dasharray":i===missing?"5 5":""});
      if (i===missing) label(x,y,"?",40,28,"#7444be");
      else label(x,y,hidden(i)?"…":rows[i].label,w-16,17,ink);
    }
    function arrow(x,y,x2,y2){
      line("M"+x+" "+y+"L"+x2+" "+y2);
      const a=Math.atan2(y2-y,x2-x), p=b=>(x2-8*Math.cos(b))+" "+(y2-8*Math.sin(b));
      line("M"+p(a-.6)+" L"+x2+" "+y2+" L"+p(a+.6));
    }
    if(f.type==="bars"){
      const top=Math.max(...rows.map(r=>r.value))||1;
      rows.forEach((r,i)=>{
        const y=43+i*56, [ink,soft]=colors[i];
        if(active===i)rect(5,y-26,730,52,soft,11);
        label(125,y,r.label,223,16);
        rect(252,y-12,382,24,"#e8ebf3",8);
        if(i!==missing && r.value>0)rect(252,y-12,382*r.value/top,24,ink,8);
        if(i===missing) rect(252,y-12,382,24,"white",8,{stroke:ink,"stroke-dasharray":"5 5"});
        label(686,y,i===missing?"?":format(r.value),84,18,ink);
      });
      line("M246 15V"+(h-17));
    } else if (f.type==="pair") {
      for (let i=0;i<2;i++) {
        const y=65+112*i;
        box(i*2,176,y,316); box(i*2+1,564,y,316);
        arrow(346,y,394,y);
      }
    } else if(f.type==="flow"){
      const span=720/n;
      for(let i=0;i<n;i++){
        const x=10+span*(i+.5);
        box(i,x,90,span-32,109);
        make("circle",{cx:x,cy:34,r:15,fill:colors[i][0]});
        label(x,34,i+1,24,15,"#fff");
        if (i<n-1) arrow(x+span/2-11,90,x+span/2+11,90);
      }
    } else if (f.type==="fork"){
      const step=720/(n-1);
      const x=i=>10+step*(i-.5);
      line("M370 88 V116 M"+x(1)+" 116 H"+x(n-1));
      box(0,370,49,330,76);
      for(let i=1;i<n;i++){
        arrow(x(i),116,x(i),136);
        box(i,x(i),188,Math.min(step-16,300),90);
      }
    } else if(f.type==="cycle"){
      // Multiplication by i starts on the positive real axis and turns anticlockwise.
      const positiveRotation=f.key==="12.6" || f.key==="12.11";
      const points=rows.map((r,i)=>{
        const angle=2*Math.PI*i/n;
        return positiveRotation ? [370+257*Math.cos(angle),166-117*Math.sin(angle)]
          : [370+257*Math.sin(angle),166-117*Math.cos(angle)];
      });
      points.forEach(([x,y],i)=>{
        const [u,v]=points[(i+1)%n], dx=u-x, dy=v-y;
        const k=1/Math.max(Math.abs(dx)/98,Math.abs(dy)/47);
        arrow(x+dx*k,y+dy*k,u-dx*k,v-dy*k);
      });
      points.forEach(([x,y],i)=>box(i,x,y,184,80));
    } else {
      line("M22 78H716");
      rows.forEach((r,i)=>{
        const x=10+720/n*(i+.5);
        make("circle",{cx:x,cy:78,r:11,stroke:"#fff","stroke-width":3,fill:colors[i][0]});
        label(x,41,hidden(i)?"…":i===missing?"?":format(r.value),720/n-10,21,colors[i][0]);
        label(x,144,hidden(i)?i+1:r.label,720/n-15,16);
      });
    }
    return root;
  }
  SP.higher.figure = l => figures.get(l.subject.n+"."+l.id);
  SP.higher.figureTask = f => {
    const rows=details(f), type=f.type;
    const distinct = rows.filter((x,i)=>rows.findIndex(y=>y.answer===x.answer)===i);
    if(type==="bars") {
      const problem=SP.higher.barQuestions?.[f.key];
      if(problem){
        const [missing,value,expression,ru,en]=problem;
        const answer=format(value);
        const working=tr(expression.replace(/, /g,"; ").replace(/\./g,","),expression);
        return {type:"input",q:tr(ru,en),answer:[answer],reason:working+" = "+answer,figure:f,missing};
      }
      const max = Math.max(...rows.map(x=>x.value));
      const min = Math.min(...rows.map(x=>x.value));
      return {type:"input",q:tr("По диаграмме найди разность наибольшего и наименьшего значений.","Use the chart to find the difference between the largest and smallest values."),
        answer:[format(+(max-min).toFixed(8))],figure:f};
    }
    // A masked date, a connection or a step in the example the student saw.
    // Repeated nodes are removed from the options, but kept in the diagram.
    if(distinct.length<2) return null;
    const index=type==="fork"?0:type==="pair"?3:Math.floor(rows.length/2);
    const valid=rows[index].answer;
    return { type:"single",q:tr("Что было на месте знака вопроса в схеме из урока?","What was under the question mark in the lesson diagram?"),
      options:[valid,...distinct.map(x=>x.answer).filter(x=>x!==valid)],answer:0,figure:f,missing:index };
  };
  SP.higher.renderFigure=diagram;
  SP.W.uDiagram = f => {
    const rows=details(f);
    const box=SP.wbox(tr(...names[f.type]));
    box.classList.add("u-diagram");
    box.setAttribute("translate","no");
    const canvas=el("div",{class:"u-diagram-scroll"}), tools=el("div",{class:"u-choices"});
    const note=el("div",{class:"whint",role:"status"});
    const btn=(title,run)=>el("button",{class:"btn small",text:title,onclick:run});
    const again=btn(tr("Показать схему","Show diagram"),show);
    let step=0;
    function show(){
      canvas.replaceChildren(diagram(f));
      tools.replaceChildren(btn(tr("Скрыть подпись","Hide a label"),quiz));
      if (f.type==="timeline") {
        tools.append(btn(tr("Расставить события","Order events"),sequence));
        note.textContent=tr("Запомни порядок событий, затем собери шкалу по памяти.","Study the order of events, then rebuild the timeline from memory.");
      } else if (f.type==="bars") compare();
      else note.textContent=tr("Запомни связи, затем восстанови пропущенную подпись.","Study the links, then restore a missing label.");
    }
    function sequence(){
      let done=0;
      const instruction=tr("Начни с первого события и двигайся по времени.","Choose events from earliest to latest.");
      canvas.replaceChildren(diagram(f,-1,-1,done));
      note.textContent=instruction;
      tools.replaceChildren(...shuffleNot(rows.map((_,i)=>i)).map(i=>btn(rows[i].label,e=>{
        const choice=e.currentTarget;
        if(i!==done){
          choice.classList.add("wrong");
          note.textContent=tr("Есть более раннее событие. Попробуй ещё раз.","There is an earlier event. Try again.");
          return;
        }
        choice.disabled=true;
        choice.classList.add("right");
        for(const b of tools.children)b.classList.remove("wrong");
        canvas.replaceChildren(diagram(f,-1,-1,++done));
        note.textContent=rows[i].label+" · "+rows[i].answer;
        if(done===rows.length){
          note.textContent=tr("Всё верно! Проверь время каждого события.","Correct! Check the time of each event.");
          tools.replaceChildren(btn(tr("Повторить","Try again"),sequence),again);
        }
      })),again);
    }
    function compare(){
      let first=0;
      const select=i=>{
        const items=rows.map((r,j)=>el("option",{value:j,text:r.label}));
        const menu=el("select",{"aria-label":tr("Величина ","Value ")+(i+1)},items);
        menu.value=String(i);
        menu.onchange=()=>{first=+menu.value;update();};
        return menu;
      };
      const a=select(0),b=select(1);
      const delta=el("strong");
      function update(){
        const d=rows[+a.value].value-rows[+b.value].value;
        delta.textContent="= "+format(+d.toFixed(8));
        canvas.replaceChildren(diagram(f,-1,first));
      }
      note.replaceChildren(el("div",{class:"u-delta"},a,"−",b,delta)); update();
    }
    function quiz(){
      // Two different inputs can deliberately give the same output, e.g.
      // orthogonal projection. The reverse question then has two answers.
      const manyToOne=f.type==="pair" && rows[1].answer===rows[3].answer;
      const i=manyToOne ? 1+2*(step++%2) : step++%rows.length;
      canvas.replaceChildren(diagram(f,i));
      note.textContent=tr("Что было на месте вопросительного знака?","What was under the question mark?");
      const options=new Set(rows.map(r=>r.answer));
      if(f.type==="bars" && options.size===1){
        const x=rows[i].value;
        // Equal bars are intentional in examples about balanced measurements.
        // Add numerical alternatives without changing the displayed observations.
        options.add(format(0));options.add(format(x*2));
      }
      const answers=shuffle([...options]);
      tools.replaceChildren(...answers.map(s=>btn(s, e=>{
        if (s!==rows[i].answer) {
          e.currentTarget.classList.add("wrong");
          e.currentTarget.disabled=true;
          note.textContent=tr("Попробуй ещё раз.","Try again.");
          return;
        }
        note.textContent=tr("Верно! ","Correct! ")+rows[i].answer;
        canvas.replaceChildren(diagram(f,-1,i));
        tools.replaceChildren(btn(tr("Следующий пропуск","Next gap"),quiz),again);
      })),again);
    }
    show();
    box.append(canvas,note,tools);
    return box;
  };
})();
