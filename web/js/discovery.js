/* A short, ungraded problem introduces each core topic. The example is
   revisited in the notes and the relevant review, never scored twice. */
"use strict";
SP.discovery = (() => {
  const cases = new Map(), lab = new Map();
  const tr = (ru, en) => SP.courseText.english ? en : ru;
  function register(subject, data) {
    for (const line of data.trim().split(/\r?\n/)) {
      if (!line.trim()) continue;
      const [id, ask, option, note, askEn, optionEn, noteEn] = line.split("|").map(s => s.trim());
      const key = subject + "." + id;
      if (cases.has(key) || !ask || !askEn || !option || !optionEn || !note || !noteEn)
        throw new Error("Incomplete introduction " + key);
      cases.set(key, [[ask,option,note],[askEn,optionEn === "=" ? option : optionEn,noteEn]]);
    }
  }
  function entry(l) {
    const key = l.subject.id + "." + l.id;
    const row = cases.get(key);
    if (!row) return null;
    const [ask,spec,note] = row[Number(SP.courseText.english)];
    const mode = ["#",">","+","-"].includes(spec[0]) ? spec[0] : "choice";
    const choices = (mode==="choice" ? spec : spec.slice(1)).split("~");
    return {key,ask,mode,choices,note};
  }
  function addNotes(body, l, short=false) {
    const c=entry(l);
    if (!c) return;
    if (!short) body.append(el("p",{translate:"no"},el("b",{text:c.ask})));
    if (c.mode==="+") {
      const notes = c.note.split("~");
      body.append(el("ul",{translate:"no"},c.choices.map((item,i)=>el("li",null,el("b",{text:item})," — ",notes[i]))));
    } else {
      if (c.mode===">") body.append(el("div",{translate:"no",class:"case-trace",text:c.choices.join(" → ")}));
      body.append(el("p",{translate:"no",text:c.note}));
    }
  }
  function intro(l) {
    const c=entry(l);
    if (!c) return null;
    const {key,ask,mode,choices,note}=c;
    const label=mode===">" ? tr("Собери цепочку","Build the sequence") :
      mode==="+" ? tr("Сравни","Compare") : mode==="#" ? tr("Прикинь в уме","Estimate first") :
      mode==="-" ? tr("Наблюдение","Observation") : tr("Как думаешь?","What do you think?");
    const prompt=el("p",{class:"case-prompt",text:ask});
    const answer=el("div",{class:"case-note",role:"status","aria-live":"polite"});
    const buttons=el("div",{class:"case-actions"});
    const box=el("div",{class:"case-start widget",translate:"no"},
      el("div",{class:"case-tag",text:label}),prompt,buttons,answer);
    if (l.caseDiagram) {
      const diagram = el("div", { html: l.caseDiagram, role: "img", translate: "no" });
      diagram.setAttribute("aria-label", ask);
      prompt.after(diagram);
    }
    box.style.setProperty("--subject-color",l.subject.color);
    function button(text,run,host=buttons) {
      const b=el("button",{type:"button",class:"case-btn",onclick:()=>run(b),text});
      host.append(b);
      return b;
    }
    function explain(correct) {
      const status = correct===true ? tr("Верно. ","Correct. ") : correct===false ? tr("Посмотрим внимательнее. ","Take a closer look. ") : "";
      answer.replaceChildren(el("b",{text:status}),note);
    }
    function picked(b) {
      for (const other of buttons.querySelectorAll("button")) other.setAttribute("aria-pressed",String(other===b));
    }
    if (mode==="-") {
      button(choices[0] || tr("Разобрать пример","Explore the example"),b=>{
        const open = !answer.textContent;
        b.setAttribute("aria-expanded",String(open));
        if(open) explain(); else answer.replaceChildren();
      }).setAttribute("aria-expanded","false");
    } else if (mode==="+") {
      const notes=note.split("~");
      choices.forEach((v,i)=>button(v,b=>{
        picked(b);
        answer.textContent=notes[i];
      }).setAttribute("aria-pressed","false"));
    } else if (mode==="#") {
      const text=tr("Твой ответ","Your answer");
      const input=el("input",{class:"case-number",type:"text",inputmode:"decimal",autocomplete:"off",placeholder:text,"aria-label":text});
      const normal=s=>s.trim().replace(/−/g,"-").replace(",",".");
      function check(){
        const v=normal(input.value);
        if (!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(v)) {
          answer.textContent=tr("Введи число без единиц измерения.","Enter a number without units.");
          return;
        }
        explain(Number(v)===Number(normal(choices[0])));
      }
      input.addEventListener("keydown",ev=>{if(ev.key==="Enter"){ev.preventDefault();check();}});
      input.addEventListener("input",()=>answer.replaceChildren());
      buttons.append(input);
      button(tr("Проверить","Check"),check);
      button(tr("Ход решения","Show working"),()=>explain());
    } else if (mode===">") {
      const trace=el("div",{class:"case-trace",role:"status"});
      const chosen=[];
      const items=el("div",{class:"case-actions"});
      const pick=shuffle(choices);
      if (pick[0]===choices[0]) pick.push(pick.shift());
      buttons.append(items);
      box.insertBefore(trace,answer);
      pick.forEach(v=>button(v,b=>{
        const next=choices[chosen.length];
        if(v!==next) {
          answer.textContent=tr("Попробуй другой шаг. ","Try another step. ")+tr("Уже собрано ","Steps in order ")+chosen.length+"/"+choices.length+".";
          return;
        }
        chosen.push(v);
        b.disabled=true;
        answer.replaceChildren();
        trace.textContent=chosen.join(" → ");
        if(chosen.length===choices.length) explain(true);
      },items));
      button(tr("Заново","Reset"),()=>{
        chosen.length=0;
        for (const b of items.children) b.disabled=false;
        answer.replaceChildren();
        trace.replaceChildren();
      }).classList.add("case-reset");
    } else {
      for (const option of shuffle(choices)) {
        const node=button(option,b=>{
          picked(b);
          for (const other of buttons.children) {
            other.classList.toggle("case-right",other.dataset.right==="1");
            other.classList.toggle("case-miss",other===b && option!==choices[0]);
          }
          explain(option===choices[0]);
        });
        node.setAttribute("aria-pressed","false");
        node.dataset.right=option===choices[0]?"1":"0";
      }
    }
    if (lab.has(key)) box.insertBefore(lab.get(key)(),buttons);
    return box;
  }
  return {register,entry,addNotes,intro,lab,cases};
})();
