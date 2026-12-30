/* New core lessons. The two sides of a | are independently authored texts.
   Values without a separator (numbers, symbols, language examples) stay intact.
   A review test stores the same question when the student switches languages. */
"use strict";
SP.school250 = (() => {
  const sources = SP.programmes;
  const en = () => SP.i18n.language === "en";
  const sides = s => {
    const i = s.indexOf("|");
    return i < 0 ? [s,s] : [s.slice(0,i),s.slice(i+1)];
  };
  const tr = s => sides(s)[+en()];
  const opt = x => Array.isArray(x) ? x.map(opt) : typeof x === "string" ? tr(x) : x;
  const primary = text => {
    const [ru,english] = sides(text);
    if (ru !== english) window.SPECTRUM_EN[ru] = english;
    return ru;
  };
  const task = values => {
    const t = { type:values.type, localised:true };
    for (const [k,v] of Object.entries(values)) if (k !== "type")
      Object.defineProperty(t,k,{enumerable:true,get:() => opt(v)});
    return t;
  };
  const one = (q,a,b,c,reason) => ({type:"single",q,options:[a,b,c],answer:0,reason});
  const two = (q,a,b,c,d,reason) => ({type:"multi",q,options:[a,b,c,d],answer:[0,1],reason});
  const value = (q,answer,reason) => ({type:"input",q,answer:[String(answer)],reason});
  const order = (q,items,reason) => ({type:"order",q,items,reason});
  const pairs = (q,rows,reason) => ({type:"match",q,pairs:rows,reason});
  const check = (a,b,c,reason) => ({
    type:"tf",q:"Верно или неверно?|True or false?",items:shuffle([[a,true],[b,false],[c,true]]),reason
  });
  // Each pair gives a new prompt in both directions. Keep review and drill
  // generators self-contained so a distractor never comes from a later topic.
  function review(sid,id,questions) {
    const m=questions.find(q=>q.type==="match");
    const variants=questions.slice(5);
    for (const side of [0,1]) for (const row of m.pairs) {
      const [ru,english]=sides(row[side]);
      const others=m.pairs.filter(p=>p!==row).map(p=>p[1-side]);
      const label=m.q;
      variants.push(one(sides(label)[0]+"  "+ru+" → ?|"+sides(label)[1]+"  "+english+" → ?",
        row[1-side],others[0],others[1],m.reason));
    }
    SP.gen(sid,[id],()=>task(pick(variants)));
  }
  // A second format for the same topic. Keep the whole set of alternatives
  // when the prompt calls for a particular number of correct selections.
  function reviewVariants(questions) {
    const variants=[];
    for (const t of questions.slice(0,5)) {
      const [ru,english]=sides(t.q);
      if (t.type==="multi") variants.push(()=>task({
        type:"tf",q:ru+" Проверь каждый вариант.|"+english+" Check each option.",
        items:shuffle(t.options.map((x,i)=>[x,t.answer.includes(i)])),reason:t.reason
      }));
      if (t.type==="order" && t.items.length>=3) variants.push(()=>task({
        type:"single",q:ru+" Что должно быть первым?|"+english+" What comes first?",
        options:t.items,answer:0,reason:t.reason
      }));
    }
    return variants;
  }
  const drill = (prompt,yes,no,why,tip) => W("schoolChoice",{prompt,yes,no,why,tip});
  SP.W.schoolChoice = o => {
    const box=SP.wbox(tr("Проверь догадку|Test your prediction"));
    box.setAttribute("translate","no");
    const actions=el("div",{class:"s25-actions"}), out=el("div",{class:"s25-response",role:"status"});
    for (const right of shuffle([true,false])) {
      const button=el("button",{type:"button","aria-pressed":"false",text:tr(right?o.yes:o.no),onclick:()=>{
        for (const other of actions.children) other.setAttribute("aria-pressed",String(other===button));
        out.classList.toggle("right",right);
        out.replaceChildren(el("b",{text:tr(right?"Верно. |Correct. ":"Проверь ещё раз. |Try again. ")}),tr(right?o.why:o.tip));
      }});
      actions.append(button);
    }
    box.append(el("div",{class:"s25-question",text:tr(o.prompt)}),actions,out);
    return box;
  };
  // Small sorting lab with independent feedback and a retry for each case.
  const sort = (question,groups,rows) => W("schoolSort",{question,groups,rows});
  SP.W.schoolSort = o => {
    const box=SP.wbox(tr(o.question));
    box.setAttribute("translate","no");
    const progress=el("div",{class:"s25-meter",role:"status"});
    const answers=new Set();
    function show() {
      progress.textContent=tr("Верных решений|Correct choices")+" · "+answers.size+" / "+o.rows.length;
      progress.classList.toggle("complete",answers.size===o.rows.length);
    }
    for (const [label,target,detail] of o.rows) {
      const row=el("div",{class:"s25-sort"});
      const out=el("div",{class:"s25-response",role:"status"});
      const actions=el("div",{class:"s25-actions"});
      const name=tr(label);
      for (const [index,group] of o.groups.entries()) {
        const button=el("button",{type:"button",text:tr(group),"aria-label":name+" · "+tr(group),"aria-pressed":"false",onclick:()=>{
          const right=index===target;
          for (const other of actions.children) other.setAttribute("aria-pressed",String(other===button));
          if(right) answers.add(row); else answers.delete(row);
          out.classList.toggle("right",right);
          out.textContent=(right?"✓ ":"↺ ")+tr(detail);
          show();
        }});
        actions.append(button);
      }
      row.append(el("b",{text:name}),actions,out);
      box.append(row);
    }
    show();
    box.append(progress);
    return box;
  };
  const model = (title,label,min,max,start,draw) => W("schoolModel",{title,label,min,max,start,draw});
  SP.W.schoolModel = o => {
    const box=SP.wbox(tr(o.title));
    box.setAttribute("translate","no");
    const picture=el("div",{class:"s25-model"});
    const output=el("div",{class:"s25-output",role:"status"});
    const slider=el("input",{type:"range",min:o.min,max:o.max,step:1,value:o.start});
    const number=el("b");
    function change(){
      const n=+slider.value;
      number.textContent=String(n);
      const [image,summary]=o.draw(n,tr);
      picture.innerHTML=image;
      output.textContent=tr(summary);
    }
    slider.addEventListener("input",change);
    box.append(picture,el("label",{class:"s25-range"},tr(o.label),slider,number),output);
    change();
    return box;
  };
  const svg = (body,height=160) => '<svg viewBox="0 0 640 '+height+'" aria-hidden="true" focusable="false">'+body+'</svg>';
  // A point can be moved directly or with two native range inputs. Use the
  // same coordinate conversion in lesson overlays, pointer and keyboard modes.
  const point = (title,x,y,draw) => W("schoolPoint",{title,x,y,draw});
  SP.W.schoolPoint = o => {
    const box=SP.wbox(tr(o.title));
    box.setAttribute("translate","no");
    const picture=el("div",{class:"s25-model s25-plane"});
    const out=el("div",{class:"s25-output",role:"status"});
    const X=x=>320+x*44, Y=y=>202-y*44;
    const label=(x,y,n)=>'<text x="'+x+'" y="'+y+'" font-size="16" text-anchor="middle" fill="#394661">'+n+'</text>';
    let bg='<rect width="640" height="404" fill="#fbfcff"/>';
    for(let i=-6;i<=6;i++) bg+='<path d="M'+X(i)+' 26V378" stroke="#d4ddeb"/>'+label(X(i),399,i);
    for(let j=-4;j<=4;j++) bg+='<path d="M56 '+Y(j)+'H584" stroke="#d4ddeb"/>'+label(32,Y(j)+5,j);
    bg+='<path d="M46 202H599l-10 -5v10l10 -5M320 385V10l-5 10h10l-5 -10" stroke="#4c5d77" stroke-width="2"/>'+
      label(616,208,"x")+label(340,18,"y")+label(305,223,"0");
    const control=(name,limit,initial)=>{
      const slider=el("input",{type:"range",min:-limit,max:limit,value:initial,step:1});
      const number=el("b");
      slider.addEventListener("input",change);
      return {slider,number,row:el("label",{class:"s25-range"},name,slider,number)};
    };
    const h=control("x",6,o.x),v=control("y",4,o.y);
    function change(){
      const x=+h.slider.value,y=+v.slider.value;
      h.number.textContent=x;v.number.textContent=y;
      const [overlay,summary]=o.draw(x,y,X,Y,tr);
      picture.innerHTML=svg(bg+overlay+
        '<path d="M320 '+Y(y)+'H'+X(x)+'V202" fill="none" stroke="#b65527" stroke-width="3" stroke-dasharray="6 6"/>'+
        '<circle cx="'+X(x)+'" cy="'+Y(y)+'" r="10" stroke="white" fill="#b53923" stroke-width="3"/>',404);
      out.textContent="("+x+"; "+y+") · "+tr(summary);
    }
    function place(e){
      const rect=picture.getBoundingClientRect();
      if(!rect.width || !rect.height) return;
      h.slider.value=clamp(Math.round(((e.clientX-rect.left)*640/rect.width-320)/44),-6,6);
      v.slider.value=clamp(Math.round((202-(e.clientY-rect.top)*404/rect.height)/44),-4,4);
      change();
    }
    picture.addEventListener("pointerdown",e=>{
      if(!e.isPrimary || e.button!==0) return;
      picture.setPointerCapture(e.pointerId);place(e);
    });
    picture.addEventListener("pointermove",e=>{
      if(picture.hasPointerCapture(e.pointerId)) place(e);
    });
    box.append(el("div",{class:"s25-question",text:tr("Выбери узел сетки или передвинь ползунки.|Select a grid point or move the sliders.")}),picture,h.row,v.row,out);
    change();
    return box;
  };
  const chart = (title,rows,unit) => W("schoolChart",{title,rows,unit});
  SP.W.schoolChart = o => {
    const box=SP.wbox(tr(o.title)), out=el("div",{class:"s25-output",role:"status"});
    box.setAttribute("translate","no");
    const strip=el("div",{class:"s25-bars"});
    const max=Math.max(...o.rows.map(r=>r[1]));
    for (const [name,n,detail] of o.rows) {
      const button=el("button",{type:"button","aria-pressed":"false",onclick:()=>{
        for (const b of strip.children) b.setAttribute("aria-pressed",String(b===button));
        out.textContent=tr(detail);
      }},el("span",{text:tr(name)}),el("span",{class:"s25-track"},el("i",{style:{width:(100*n/max)+"%"}})),
        el("b",{text:String(n)+" "+tr(o.unit)}));
      strip.append(button);
    }
    out.textContent=tr("Выбери строку и проверь, что означает число.|Select a row to see what the value means.");
    box.append(strip,out);
    return box;
  };
  // A getter keeps the language of a widget embedded in a review tab current.
  const dynamic = (name,make) => ({b:"w",name,get o(){return make();}});
  const path = (q,steps) => dynamic("solve",()=>({q:tr(q),steps:opt(steps),title:tr("Шаг за шагом|Step by step")}));
  const cards = (...rows) => dynamic("cards",()=>({cards:opt(rows),title:tr("Переверни карточки|Turn over the cards")}));
  const steps = (title,...items) => dynamic("steps",()=>({title:tr(title),items:opt(items)}));
  const table = (head,...rows) => () => T(opt(head),opt(rows));
  const detail = (title,body) => () => MORE(tr(title),[P(tr(body))]);
  const tabs = (...rows) => () => TABS(rows.map(([label,body])=>[tr(label),[P(tr(body))]]));
  const photo = (name,cap) => () => IMG(name.includes("/")?name:"img/photo/"+name+".jpg",tr(cap));
  const video = (name,cap) => dynamic("video",()=>({src:"media/video/"+name+".webm",title:tr("Наблюдай за кадром|Watch closely"),cap:tr(cap)}));
  const speak = (...rows) => dynamic("speak",()=>({words:rows.map(([t,h])=>[t,"",h]),lang:"en-GB"}));
  const summary = s => ({b:"note",kind:"ok",native:true,
    get title(){return tr("Главное|Key idea");},get text(){return tr(s);}});
  const build = a => typeof a==="function" ? a() : typeof a!=="string" ? a :
    a.startsWith("#") ? H(tr(a.slice(1))) : P(tr(a));
  // "before" is denoted by a leading <, all other anchors mean "after".
  function add(sid,slug,grade,section,anchor,page,title,lead,blocks,remember,questions,term,extraSources=[]) {
    const id="s25-"+slug;
    const link=sources[sid+(grade>=10?"_s":"")];
    const topic=primary(title), intro=primary(lead);
    const lesson={id,school250:true,grade:String(grade),title:topic,lead:intro,leadEn:sides(lead)[1],
      get blocks(){return [...blocks.map(build),summary(remember)];},
      tasks:questions.slice(0,5).map(task), reviewVariants:reviewVariants(questions),
      get sources(){
        return [[tr("Федеральная рабочая программа, с. |Federal subject curriculum, p. ")+page,link+"#page="+page],
          ...extraSources.map(([title,url])=>[tr(title),url])];
      }
    };
    if(anchor.startsWith("<")) lesson.beforeId=anchor.slice(1); else lesson.afterId=anchor;
    if(term){
      const [word,meaning]=term;
      SP.lessonTerms.set(sid+"."+id,[sides(word)[0],sides(meaning)[0],sides(word)[1],sides(meaning)[1]]);
    }
    review(sid,id,questions);
    SP.extend(sid,{into:section,lessons:[lesson]});
  }
  // Keep the sampled item stable while a learner switches languages.
  const variants = (sid,id,rows) => SP.gen(sid,[id],()=>task(pick(rows)));
  // Additional questions for narrow review sections. The shared bilingual
  // task wrapper stores the same numbers, options and reasoning in both languages.
  function supplement(sid,id,bank) {
    SP.patch(sid,id,l => {
      l.reviewVariants ||= [];
      l.reviewVariants.push(() => task(typeof bank==="function" ? bank() : pick(bank)));
    });
  }
  return {add,one,two,value,order,pairs,check,drill,sort,model,point,svg,chart,path,cards,steps,table,detail,tabs,photo,video,speak,tr,variants,supplement};
})();



