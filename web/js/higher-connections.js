"use strict";
// Study prompts and optional, ungraded retrieval. Do not mix these with a
// lesson's assessed tasks. The history is derived from the displayed route,
// never from numeric IDs or a learner's stored completion history.
(() => {
  const u=SP.higher, {tr}=u;
  const prompts=u.prompts=new Map();
  const cards=u.concepts=new Map();
  u.vocabulary=raw=>{
    for(const line of raw.trim().split(/\r?\n/)){
      const [id,...fields]=line.split("|");
      const rows=fields.map(pair=>pair.split("~"));
      if(!u.entries.has("uni"+id)||cards.has(+id)||rows.length!==3||
          !rows.every(parts=>parts.length===4&&parts.every(Boolean)))
        throw Error("Invalid subject vocabulary "+id);
      cards.set(+id,rows);
    }
  };
  u.leads=raw=>{
    let n=0,id=0;
    for(const line of raw.trim().split(/\r?\n/)){
      if(!line)continue;
      if(/^\d+$/.test(line)){
        if(n&&id!==u.baseCount)throw Error("Incomplete lesson leads "+n);
        n=Number(line);id=0;continue;
      }
      const key=n+"."+(++id),pair=line.split("|");
      if(!n||pair.length!==2||!pair.every(Boolean)||prompts.has(key))
        throw Error("Invalid lesson lead "+key);
      prompts.set(key,pair);
    }
    if(id!==u.baseCount)throw Error("Incomplete lesson leads "+n);
  };
  u.opening=(l,t)=>{
    const text=t.opening||tr(...prompts.get(l.subject.n+"."+t.ref));
    const previous=u.read(u.entries.get(l.subject.id)).flatMap(s=>s.topics)
      .slice(0,l.num-1).reverse();
    const terms=cards.get(l.subject.n).map(([a,b,c,d])=>[tr(a,c),tr(b,d)]);
    return [W("uPrelude",{text,previous,terms})];
  };

  function dictionary(terms) {
    const hint=el("div",{class:"u-basics",translate:"no"},
      el("b",{text:tr("Базовые понятия","Key concepts")}));
    for(const [name,meaning] of terms){
      hint.append(el("details",null,el("summary",{text:name}),el("div",{text:meaning})));
    }
    return hint;
  }
  SP.W.uPrelude=({text,previous,terms})=>{
    const lead=el("div",{class:"u-lead",translate:"no"},el("div",{text}));
    if(!previous.length){lead.append(dictionary(terms));return lead;}
    const label=tr("Вспомнить пройденное","Recall earlier topics");
    const box=el("details",{class:"u-recall"},el("summary",{text:label}));
    let built=false;
    const initialise=()=>{
      if(!box.open||built)return;
      built=true;
      const body=el("div",{class:"u-checkpoint"});
      const select=el("select",{"aria-label":tr("Предыдущие темы","Earlier topics")},
        previous.map((t,i)=>el("option",{value:i,text:(previous.length-i)+". "+t.title})));
      const review=()=>{
        const t=previous[Number(select.value)];
        const feedback=el("div",{role:"status"});
        const buttons=el("div",{class:"u-choices"});
        const answer=(opt)=>{
          const correct=opt===t.options[0];
          for(const b of buttons.children){
            b.disabled=true;
            b.classList.toggle("right",b.textContent===t.options[0]);
            b.classList.toggle("wrong",!correct&&b.textContent===opt);
          }
          feedback.replaceChildren(
            el("b",{text:correct?tr("Верно","Correct"):tr("Проверь ответ","Check your answer")}),
            el("div",{text:t.options[0]}),el("div",{class:"u-reason",text:t.idea}),
            el("div",{class:"u-reason",text:t.example}));
        };
        for(const opt of shuffle(t.options))buttons.append(
          el("button",{type:"button",class:"btn small",text:opt,onclick:()=>answer(opt)}));
        buttons.append(el("button",{type:"button",class:"btn small u-refresh",
          text:tr("Вспомнить правило","Review the explanation"),onclick:e=>{
            e.currentTarget.disabled=true;
            feedback.replaceChildren(el("b",{text:t.term}),el("div",{text:t.idea}),
              el("div",{class:"u-reason",text:t.depth.text}));
          }}));
        body.replaceChildren(el("div",{class:"u-prompt",text:t.question}),buttons,feedback);
      };
      select.addEventListener("change",review);
      box.append(select,body,dictionary(terms));review();
    };
    box.addEventListener("toggle",initialise);
    lead.append(box);
    return lead;
  };
})();
