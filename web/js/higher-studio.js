/* Topic-specific, offline demonstrations. Only the open lesson is parsed.
   Rows are plain text. Comparisons, formulas and source excerpts may contain < and >. */
"use strict";
(() => {
  const u=SP.higher, {tr}=u;
  const titles={
    dial:["Измени условие","Change the conditions"],
    path:["Шаг за шагом","Step by step"],
    timeline:["Ход событий","Sequence of events"],
    layers:["Изучи по частям","Explore the parts"],
    match:["Соедини пары","Make the connections"],
    cards:["Переверни карточки","Turn the cards over"],
    compare:["Сравни два случая","Compare two cases"]
  };
  u.studioLabel=key=>{
    const raw=u.visuals?.[key], lesson=u.additional.get(key);
    if(!raw&&!lesson)return "";
    if(u.series?.[key])return tr("Диаграмма","Chart");
    const mode=lesson?.mode||raw.slice(0,raw.indexOf("|"));
    const names={
      dial:["Модель","Model"],path:["По шагам","Walkthrough"],layers:["Слои","Layers"],
      match:["Связи","Connections"],cards:["Карточки","Flashcards"],
      compare:["Сравнение","Comparison"],timeline:["Шкала времени","Timeline"]
    };
    return tr(...names[mode]);
  };
  u.studio=l=>{
    const key=l.subject.n+"."+l.id, data=u.visuals[key];
    const lesson=u.additional.get(key);
    const raw=u.series[key], chart=raw&&{label:tr(raw[0],raw[1]),values:raw[2]};
    if(lesson) {
      const rows=lesson[SP.i18n.language].slice(14).map(s=>s.split("~"));
      return {heading:l.title,mode:lesson.mode,rows,chart};
    }
    if(!data)return null;
    const [mode,...parts]=data.split("|");
    const rows=parts.map(p=>{
      const [a,b,c,d]=p.split("~");
      return [tr(a,c),tr(b,d)];
    });
    return {heading:l.title,mode,rows,chart};
  };
  const button=(text,action,cls="btn small")=>el("button",{type:"button",class:cls,text,onclick:action});
  const numbered=(k,child)=>el("span",{class:"us-index",text:child??k+1,"aria-hidden":"true"});
  const hint=text=>el("div",{class:"whint",text});
  function tint(node,i) {node.dataset.color=i;return node;}
  function faces(box,rows,compare) {
    const panel=el("div",{class:compare?"us-compare":"us-cards"});
    const all=button("",()=>setAll(!open.every(Boolean)));
    const open=rows.map(()=>compare);
    const tiles=rows.map(([front,back],i)=>{
      const tile=tint(button("",()=>{open[i]=!open[i];update();},"us-tile"),i);
      tile.append(el("strong",null,numbered(i),front),el("span",{class:"us-answer",text:back}),el("span",{class:"us-pull"}));
      panel.append(tile);
      return tile;
    });
    function setAll(value){open.fill(value);update();}
    function update(){
      tiles.forEach((b,i)=>{
        b.setAttribute("aria-expanded",open[i]);
        b.children[1].hidden=!open[i];
        b.lastChild.textContent=open[i]?tr("Свернуть ↑","Hide ↑"):tr("Открыть ↓","Reveal ↓");
      });
      all.textContent=open.every(Boolean)?tr("Скрыть пояснения","Hide explanations"):
        compare?tr("Сравнить оба","Show both"):tr("Открыть все","Reveal all");
    }
    const controls=el("div",{class:"u-choices"},all);
    if(compare) {
      // Cover just one half to recall the second case from the first.
      controls.append(button(tr("Поменять местами","Swap sides"),()=>panel.prepend(panel.lastChild)));
    }
    update();
    box.append(panel,controls);
  }
  function connect(box,rows) {
    const n=rows.length,indices=rows.map((_,k)=>k);
    const reorder=()=>n===2?shuffle(indices):shuffleNot(indices);
    const order=reorder();
    // Equal row heights keep the curves centred at any font size, without a resize listener.
    const grid=el("div",{class:"us-match",style:{gridTemplateRows:"repeat("+n+",1fr)"}});
    const lines=svgEl("svg",{viewBox:"0 0 100 "+(n*100),preserveAspectRatio:"none","aria-hidden":"true"});
    grid.append(lines);
    const status=el("div",{role:"status",class:"whint"});
    const done=new Set(),cols=[[],[]];
    let picked=null;
    for(const side of [0,1]) {
      rows.forEach((row,i)=>{
        const b=button("",()=>choose(side,i),"us-piece");
        b.append(numbered(i,"·"),el("span",{text:row[side]}));
        b.style.gridColumn=side?3:1;
        b.style.gridRow=1+(side?order.indexOf(i):i);
        cols[side][i]=b;
      });
      grid.append(...(side?order:rows.map((_,i)=>i)).map(i=>cols[side][i]));
    }
    function render(message) {
      lines.replaceChildren();
      for(const i of done) {
        const y=i*100+50,z=order.indexOf(i)*100+50;
        const line=svgEl("path",{d:"M0 "+y+" C55 "+y+" 45 "+z+" 100 "+z,"vector-effect":"non-scaling-stroke"});
        lines.append(tint(line,i));
      }
      cols.forEach((list,side)=>list.forEach((b,i)=>{
        b.disabled=done.has(i);
        const on=picked?.side===side&&picked.i===i;
        b.setAttribute("aria-pressed",on);
        b.firstChild.textContent=done.has(i)?i+1:on?"?":"·";
        if(done.has(i))tint(b,i);else delete b.dataset.color;
      }));
      status.textContent=done.size+" / "+n+"   ·   "+(message||tr("Выбери фрагменты из двух столбцов.","Pick one item in each column."));
    }
    function choose(side,i) {
      if(!picked||side===picked.side) {
        picked=picked?.i===i?null:{side,i};
        render(picked?tr("Теперь найди пару в другом столбце.","Now find its partner in the other column."):null);
        return;
      }
      if(picked.i!==i){render(tr("Связь другая. Попробуй ещё раз.","Try another connection."));return;}
      done.add(i);picked=null;
      render(done.size===n?tr("Все связи восстановлены.","All pairs connected."):tr("Верно! Продолжай.","Correct! Keep going."));
    }
    const reset=button(tr("Заново","Start over"),()=>{
      picked=null;done.clear();
      order.splice(0,n,...reorder());
      order.forEach((key,i)=>{const b=cols[1][key];b.style.gridRow=i+1;grid.append(b);});
      render();
    });
    const answer=button(tr("Показать связи","Show connections"),()=>{
      picked=null;rows.forEach((_,i)=>done.add(i));render(tr("Проследи линии от одного столбца к другому.","Follow the lines across the two columns."));
    });
    box.append(grid,status,el("div",{class:"u-choices"},reset,answer));
    render();
  }

  // Signed scalar results share one zero baseline. Use authored numbers, never
  // try to guess a value or a unit from the prose of a translated example.
  const display=x=>x.toLocaleString(SP.i18n.locale,{maximumSignificantDigits:10,useGrouping:false});
  u.studioTask=l=>{
    const example=u.studio(l);
    if(!example)return;
    const {mode,rows,chart,heading}=example;
    if(mode==="path"||mode==="timeline") {
      return {type:"uChain",q:tr("Восстанови последовательность из разбора «","Rebuild the sequence from “")+heading+tr("».","”."),
        items:rows.map(([a,b])=>a+" — "+b)};
    }
    if(chart && !["85.27","92.6"].includes(l.subject.n+"."+l.id)) {
      const {values,label}=chart;
      const unique=values.map(display);
      const valid=unique.map((v,i)=>i).filter(i=>unique.indexOf(unique[i])===unique.lastIndexOf(unique[i]));
      if(valid.length) {
        const answer=valid[l.id%valid.length];
        return {type:"single",q:tr("При каком условии в примере получено это значение? ","Which setting in the example gave this value? ")+
          label+" · "+unique[answer],options:rows.map(r=>r[0]),answer,reason:rows[answer].join(" — ")};
      }
    }
    if(new Set(rows.map(r=>r[1])).size===rows.length)
      return {type:"match",q:tr("Восстанови пары из разбора «","Match the pairs from “")+heading+tr("».","”."),pairs:shuffle(rows)};
  };
  // Use native buttons so that a sequence can also be assembled by keyboard.
  SP.KIND.uChain=SP.KIND.order;
  SP.T.uChain=t=>{
    const chosen=[];
    const out=el("div",{class:"u-chain-output","data-empty":tr("Выбери первый шаг","Choose the first step")});
    const choices=el("div",{class:"u-choices u-chain-options"});
    const labels=t.items.map((text,i)=>button(text,()=>{
      chosen.push(i);
      render();
      (choices.querySelector("button:not(:disabled)")||out.lastChild).focus({preventScroll:true});
    }));
    const order=(t.items.length===2?shuffle:shuffleNot)(labels);
    choices.append(...order);
    function render() {
      labels.forEach((b,i)=>b.disabled=chosen.includes(i));
      out.replaceChildren(...chosen.map((id,k)=>{
        const b=button(t.items[id],()=>{
          chosen.splice(k,1);
          render();
          labels[id].focus({preventScroll:true});
        });
        b.prepend(numbered(k));
        b.setAttribute("aria-label",tr("Убрать шаг ","Remove step ")+(k+1)+" · "+t.items[id]);
        return b;
      }));
      t._touch(chosen.length>0);
    }
    const node=el("div",{translate:"no",class:"u-chain"},hint(tr("Нажимай на шаги по порядку. Повторный щелчок по выбранному шагу убирает его.",
      "Select each step in order. Select an added step again to remove it.")),out,choices);
    return {node,check:()=>({
      state:!chosen.length?"skip":chosen.length===t.items.length&&chosen.every((v,i)=>v===i)?"ok":"bad",
      correct:t.items.join(" → ")
    })};
  };
  function chartControls(chart,rows,select) {
    const {values,label}=chart,lo=Math.min(0,...values),hi=Math.max(0,...values);
    const pc=x=>(x-lo)*100/(hi-lo||1), zero=pc(0);
    const holder=el("div",{class:"us-chart"},el("strong",{text:label}));
    const bars=values.map((v,i)=>{
      const b=tint(button("",()=>select(i),"us-bar"),i);
      b.setAttribute("aria-label",rows[i][0]+" · "+label+" · "+display(v));
      const track=el("span",{class:"us-axis"},
        el("span",{class:"us-zero",style:{left:zero+"%"}}),
        el("span",{class:"us-value",style:{left:Math.min(zero,pc(v))+"%",width:Math.abs(pc(v)-zero)+"%",transformOrigin:v<0?"right":"left"}}));
      b.append(numbered(i),track,el("b",{text:display(v)}));
      holder.append(b);
      return b;
    });
    return {holder,bars};
  }
  function explore(box,rows,mode,chart) {
    const n=rows.length, dial=mode==="dial", layers=mode==="layers", path=mode==="path";
    const rail=el("div",{class:"us-rail"});
    const out=el("div",{class:"us-out",role:"status","aria-atomic":"true"});
    const controls=el("div",{class:"u-choices us-controls"});
    const graph=chart&&chartControls(chart,rows,select);
    let index=0,elapsed=0,loop,play,slider;
    const picks=rows.map(([label],i)=>{
      const b=tint(button("",()=>select(i),"us-pick"),i);
      b.append(numbered(i),el("span",{text:label}));
      return b;
    });
    rail.append(...picks);
    const prev=button(dial?"−":"←",()=>select(index-1)),next=button(dial?"+":"→",()=>select(index+1));
    prev.setAttribute("aria-label",tr("Предыдущий","Previous"));
    next.setAttribute("aria-label",tr("Следующий","Next"));
    controls.append(prev);
    if(dial) {
      slider=el("input",{type:"range",min:0,max:n-1,step:1,value:0,"aria-label":tr("Выбери условие","Select a condition"),
        oninput:e=>select(+e.target.value)});
      controls.append(slider);
    }
    if(path) {
      play=button("",()=>{
        if(loop.paused&&index===n-1)select(0);
        pause(!loop.paused);
      },"btn small primary");
      controls.append(play);
      loop=SP.loop(box,(_,dt)=>{
        if(!dt)return;
        elapsed+=dt;
        if(elapsed>=Math.max(3,rows[index][1].length/14))select(index+1,true);
      });
      pause(true);
    }
    controls.append(next);
    function pause(value){
      loop.pause(value);
      play.textContent=value?(index===n-1?tr("Сначала","Replay"):tr("▶ Пуск","▶ Play")):tr("Ⅱ Пауза","Ⅱ Pause");
    }
    function select(i,auto=false) {
      index=Math.max(0,Math.min(n-1,i));elapsed=0;
      if(loop&&(!auto||index===n-1))pause(true);
      prev.disabled=!index;next.disabled=index===n-1;
      const [label,detail]=rows[index];
      if(graph)graph.bars.forEach((b,k)=>b.setAttribute("aria-pressed",k===index));
      if(slider){slider.value=index;slider.setAttribute("aria-valuetext",label);}
      picks.forEach((b,k)=>{
        b.setAttribute("aria-pressed",index===k);
        b.classList.toggle("us-past",k<index);
      });
      tint(out,index);
      out.replaceChildren(el("strong",null,numbered(index),label),el("div",{text:detail}));
    }
    if(layers) {
      box.append(el("div",{class:"us-stack"},rail,out),hint(tr("Нажми на полосу, чтобы изучить эту часть.","Select a strip to examine that part.")));
    } else {
      box.append(rail);
      if(dial) {
        box.append(controls);
        if(graph)box.append(graph.holder);
        box.append(out);
      } else box.append(out,controls);
    }
    const recap=el("details",{class:"us-recap"},
      el("summary",{text:dial?tr("Сверить значения","Compare values"):tr("Весь разбор","Full walkthrough")}),
      el("table",{class:"t"},el("tbody",null,rows.map(([a,b],i)=>tint(el("tr",null,
        el("th",{scope:"row",text:a}),el("td",{text:b})),i)))));
    box.append(recap);
    select(0);
  }
  SP.W.uStudio=({heading,mode,rows,chart})=>{
    const box=SP.wbox(tr(...titles[mode])+" · "+heading);
    box.classList.add("u-studio","nofrac");
    box.dataset.kind=mode;
    box.setAttribute("translate","no");
    if(mode==="cards"||mode==="compare")faces(box,rows,mode==="compare");
    else if(mode==="match")connect(box,rows);
    else explore(box,rows,mode,chart);
    return box;
  };
})();
