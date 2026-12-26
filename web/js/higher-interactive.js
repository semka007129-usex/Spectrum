"use strict";
// Study cases and live demonstrations share Spectrum's local navigation,
// visibility observer and low-power animation loop. No remote renderers.
(() => {
  const u=SP.higher, {tr}=u;
  const btn=(text,fn,cls="")=>el("button",{type:"button",class:"btn small "+cls,text,onclick:fn});
  u.sentences = text => text.split(/(?<=[.!?…])\s+(?=[A-ZА-ЯЁ0-9«“])/u);
  u.alternatives = choices=>el("span",{class:"u-alternatives",translate:"no"},
    choices.map(s=>el("span",{text:s})));
  function reveal(box,d,actual,ok) {
    const title=el("b",{text:ok?tr("Верно","Correct"):tr("Разберём ответ","Let's work it out")});
    const result=el("div",{class:"u-study-result "+(ok?"success":"revise"),role:"status"},title);
    if(!ok) result.append(el("div",{text:tr("Твой выбор · ","Your choice · ")+actual}));
    result.append(el("div",{class:"u-verdict",text:d.right}),el("div",{text:d.reason}));
    box.append(result);
  }
  // Practise with a number, review a proposed solution, or predict the outcome.
  // Never infer correctness from rendered wording, which can include fractions.
  SP.W.uInvestigation = ({t,subject})=>{
    const d=t.depth, numeric=d.numeric;
    const review=!numeric && (t.ref+subject)%3===1;
    const trial=!numeric && (t.ref+subject)%3===2;
    const name=numeric ? tr("Проверь свой расчёт","Check your calculation") :
      review ? tr("Рецензия на ответ","Review a proposed answer") :
      trial ? tr("Сначала предположи","Make a prediction") : tr("Применим на практике","Put it into practice");
    const box=SP.wbox(name);
    box.classList.add("u-investigation");
    box.setAttribute("translate","no");
    const body=el("div");
    box.append(el("div",{class:"u-prompt",text:d.prompt}),body);
    if(review || trial) body.before(u.alternatives(shuffle([d.right,d.wrong])));
    function start() {
      const row=el("div",{class:"u-choices"}), buttons=[];
      let field;
      body.replaceChildren();
      function check(value,ok) {
        if(field) field.disabled=true;
        for(const [b,right] of buttons) {
          b.disabled=true;
          if(right) b.classList.add("right");
          else if(!ok) b.classList.add("wrong");
        }
        reveal(body,d,value,ok);
        const retry=btn(tr("Ещё раз","Try again"),()=>{start();body.querySelector("input,button").focus({preventScroll:true});});
        body.append(el("div",{class:"u-choices"},retry));
      }
      function offer(label,answer,good) {
        const b=btn(label,()=>check(answer,good));
        buttons.push([b,good]); row.append(b);
      }
      if(numeric) {
        const valid=el("span",{class:"whint",role:"status"});
        const test=()=>{
          const x=field.value.trim().replace(/−/g,"-").replace(",",".");
          if(!/^[+-]?(?:\d+(?:\.\d+)?|\.\d+)$/.test(x)) {
            valid.textContent=tr("Введи число без единиц измерения.","Enter a number without units.");
            field.focus();return;
          }
          submit.disabled=true;
          check(field.value,Number(x)===Number(d.right.replace(/−/g,"-").replace(",",".")));
        };
        const hint=tr("Введи число","Enter a number");
        field=el("input",{class:"inp","aria-label":hint,placeholder:hint,inputmode:"decimal",
          onkeydown:e=>{if(e.key==="Enter"){e.preventDefault();test();}},oninput:()=>valid.textContent=""});
        const submit=btn(tr("Проверить","Check"),test);
        row.append(field,submit,valid);
      } else if(review) {
        const value=shuffle([d.right,d.wrong])[0];
        body.append(el("div",{class:"u-proposal"},el("span",{text:tr("Предложенный ответ","Proposed answer")}),el("b",{text:value})));
        offer(tr("Принимаю","Accept"),value,value===d.right);
        offer(tr("Отклоняю","Reject"),tr("Отклонить ответ «","Reject “")+value+tr("»","”"),value!==d.right);
      } else if(trial) {
        const entry=el("textarea",{rows:2,maxlength:500,placeholder:tr("Запиши гипотезу или сформулируй её про себя","Write a prediction or think it through first")});
        entry.setAttribute("aria-label",entry.placeholder);
        body.append(entry);
        row.append(btn(tr("Сверить рассуждение","Compare reasoning"),()=>{
          entry.readOnly=true;
          row.replaceChildren(el("b",{text:d.right}));
          body.append(el("div",{class:"u-study-result",role:"status",text:d.reason}),
            el("div",{class:"u-choices"},btn(tr("Попробовать снова","Try again"),start)));
        }));
      } else {
        for(const opt of shuffle([d.right,d.wrong])) offer(opt,opt,opt===d.right);
      }
      body.append(row);
    }
    start();
    return box;
  };

  const boards=u.boards=new Map();
  u.board=(key,label,min,max,initial,calculate)=>{
    if(boards.has(key))throw Error("Duplicate demonstration "+key);
    boards.set(key,{key,label,min,max,initial,calculate});
  };
  u.demonstration=(l,t)=>{
    const model=boards.get(l.subject.n+"."+t.ref);
    if(model) return W("uBoard",model);
    return null;
  };

  u.boardQuestion=sample=>{
    const figure=el("div",{class:"u-stage"});
    if(sample.picture) sample.picture(figure)(1,sample.steps.length);
    figure.querySelectorAll(".u-given-result").forEach(n=>n.remove());
    return el("div",{class:"u-board-body nofrac",translate:"no"},figure,
      el("ol",null,sample.steps.slice(0,-1).map(text=>el("li",{text}))));
  };
  // Keep the entire layout stable during playback. Each line is already
  // typeset, and its visible area grows with the current step.
  SP.W.uBoard=m=>{
    const box=SP.wbox(tr("Разбор по шагам","Step-by-step walkthrough"));
    box.classList.add("u-board","nofrac");
    box.setAttribute("translate","no");
    const heading=el("div",{class:"u-prompt"}), stage=el("div",{class:"u-stage"});
    const lines=el("ol",{class:"u-lines"}), body=el("div",{class:"u-board-body"},stage,lines);
    const counter=el("output",{class:"u-counter"}),status=el("div",{class:"whint"});
    const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
    let pos=0, track=[], elapsed=0, paused=reduce, loop=null, length=0, stageTick;
    const previous=btn(tr("← Шаг","← Step"),()=>jump(Math.max(1,Math.ceil(pos)-1)));
    const play=btn("",()=>{if(pos>=track.length)jump(0);setPause(!paused);},"primary");
    const next=btn(tr("Шаг →","Step →"),()=>jump(Math.min(track.length,Math.floor(pos)+1)));
    const reset=btn(tr("Сначала","Restart"),()=>{jump(0);setPause(false);});
    const controls=el("div",{class:"u-choices u-play"},previous,play,next,reset,counter);
    function sync(){
      previous.disabled=pos<=1;next.disabled=pos>=track.length;
      play.textContent=pos>=track.length?tr("Повторить","Replay"):paused?tr("Пуск","Play"):tr("Пауза","Pause");
    }
    function setPause(flag){
      paused=flag;
      if(loop) loop.pause(flag);
      sync();
    }
    function draw(p) {
      pos=p;
      track.forEach(({line},i)=>{
        const local=Math.min(1,Math.max(0,(p-i)*1.6));
        const active=i===Math.max(0,Math.ceil(p)-1);
        line.classList.toggle("current",active);
        line.style.setProperty("--unwritten",(100*(1-local)).toFixed(2)+"%");
        line.classList.toggle("waiting",local===0);
      });
      const value=Math.min(track.length,Math.max(1,Math.ceil(p)))+" / "+track.length;
      if(counter.textContent!==value) { counter.textContent=value; sync(); }
      if(stageTick) stageTick(p/track.length,p);
    }
    function jump(p) {
      elapsed=p===0?0:track[p-1].end;
      draw(p);
      setPause(true);
    }
    function build(v,manual) {
      const sample=m.calculate(v);
      heading.textContent=sample.heading;
      stage.replaceChildren();
      stage.hidden=!sample.picture;
      stageTick=sample.picture?.(stage);
      status.textContent=sample.note || "";
      length=0;
      track=sample.steps.map((s,i)=>{
        const label=el("span",{text:s});
        const line=el("button",{type:"button","aria-label":(i+1)+". "+s,
          onclick:()=>jump(i+1)},el("b",{text:i+1}),label);
        const start=length;
        length+=Math.max(2.2,Math.min(7,s.length/13+1.5));
        return {start,end:length,line};
      });
      lines.replaceChildren(...track.map(x=>el("li",null,x.line)));
      const finished=manual||reduce;
      elapsed=finished?length:0;
      draw(finished?track.length:0);
      setPause(finished);
    }
    box.append(heading,body,controls);
    if(m.max>m.min) {
      const value=el("output");
      const label=typeof m.label==="function"?m.label():m.label;
      const slider=el("input",{type:"range",min:m.min,max:m.max,value:m.initial,"aria-label":label});
      value.textContent=slider.value;
      slider.oninput=()=>{value.textContent=slider.value;build(+slider.value,true);};
      box.append(el("div",{class:"u-controls"},el("label",null,label,value,slider)));
    }
    box.append(status);
    build(m.initial,false);
    loop=SP.loop(box,(_t,dt)=>{
      if(paused)return;
      elapsed+=dt;
      if(elapsed>=length) {draw(track.length);setPause(true);return;}
      const i=track.findIndex(x=>elapsed<x.end), step=track[i];
      draw(i+(elapsed-step.start)/(step.end-step.start));
    });
    if(paused)loop.pause(true);
    return box;
  };
})();
