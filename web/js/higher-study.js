"use strict";
(() => {
  const { tr } = SP.higher;
  // All core exercises are built from ONE localised topic. Only a
  // review test has access to a list of topics from its completed module.
  const quiz = t => ({type:"single",q:t.question,options:t.options,answer:0,reason:t.options[0]+" · "+t.idea});
  const judge = t => ({type:"tf",q:tr("Проверь утверждение.","Check the statement."),items:[t.judgement],
    reason:(t.judgement[1]?tr("Верно.","True."):tr("Неверно.","False."))+" "+t.idea});
  const pair = (set, field) => ({
    type: "match", q: field === "def" ? tr("Соедини понятия и определения.", "Match each concept to its definition.")
      : tr("Подбери пример для каждого понятия.", "Match each concept to its example."),
    pairs: set.map(t => [t.term, t[field]])
  });
  const clean = s => s.replace(/\[/g,"［").replace(/\]/g,"］");
  // Select two or three distinct, content-bearing words from the rule.
  // Never invent an opposing fact or borrow a term from another lesson.
  function cloze(t, detail, full=false) {
    const source=full ? clean(detail) : detail ? clean(SP.higher.sentences(detail)
      .sort((a,b)=>Math.min(190,b.length)-Math.min(190,a.length))[0]) : clean(t.idea);
    const candidates=Array.from(source.matchAll(/[\p{L}\p{M}\d]+(?:[’'‐-][\p{L}\p{M}\d]+)*/gu));
    if(!full && detail && source!==detail && new Set(candidates.map(x=>x[0].toLowerCase())).size<3) return cloze(t, detail, true);
    const key=x=>x[0].toLowerCase();
    const weight=x=>Math.min(x[0].length,13)+(x[0].length>=4 && t.term.toLowerCase().includes(key(x))?3:0);
    const picks=[];
    for(const c of candidates.sort((a,b)=>weight(b)-weight(a))) {
      if(picks.some(x=>key(x)===key(c))) continue;
      if(picks.length>1 && c[0].length<4) break;
      picks.push(c);
      if(picks.length>=(source.length>96?3:2)) break;
    }
    let text=source;
    for(const c of picks.sort((a,b)=>b.index-a.index)) text=text.slice(0,c.index)+"["+c[0]+"]"+text.slice(c.index+c[0].length);
    return {type:"fill",q:detail?tr("Дополни рассуждение из урока.","Complete the reasoning from the lesson."):tr("Восстанови ключевые слова объяснения.","Restore the key words in the explanation."),text,extra:[]};
  }
  // Only mask a final computed quantity when both language versions
  // identify exactly the same number. Do not mask an assigned parameter.
  function example(t) {
    const extract=(s,en)=>{
      const m=s.match(/^(.*?[^<>≤≥!])\s*=\s*([−-]?\d+(?:[.,]\d+)?)(\s*(?:[%°]|раза?|балла?|пассажиров|раз|different orders|times)?[.]?)$/u);
      if(!m || (en && m[2].includes(",")))return;
      const expr=m[1].slice(-60).split(/[=≈]/).pop();
      if(!/\d/.test(expr) || !/[+−×÷·/*^²³⁴√∛]/.test(expr) || /(?:^|[\s,])[\p{L}]\s*$/u.test(expr))return;
      return {stem:m[1].trim(),unit:m[3],number:m[2].replace("−","-").replace(",",".")};
    };
    const en=SP.i18n.language==="en", a=extract(t.example,en);
    if(!a || a.number!==extract(t.parallelExample,!en)?.number)return null;
    return {type:"input",q:tr("Заверши расчёт из примера. Введи число.","Complete the worked calculation. Enter a number.")+" "+a.stem+" = □"+a.unit.replace(/\.$/,""),answer:[a.number],reason:t.example};
  }
  function applied(d) {
    // When the two alternative results are plain numbers, ask for a calculation.
    if (d.numeric) {
      return {type:"input",q:d.prompt+tr(" Введи число."," Enter a number."),answer:[d.right],reason:d.reason};
    }
    return {type:"single",q:d.prompt,options:[d.right,d.wrong],answer:0,reason:d.reason};
  }
  // Work from two actual parameter settings. Only vary the result when the
  // final line changes. Earlier statements may hold for both settings.
  function modelTask(l,t) {
    const key=l.subject.n+"."+t.ref, m=SP.higher.boards.get(key);
    if(!m) return;
    const param=typeof m.label==="function"?m.label():m.label;
    const value=m.initial===m.max?m.initial-1:m.initial+1;
    const sample=m.calculate(value),answer=sample.steps.at(-1);
    for (const x of [m.initial,m.min,m.max]) {
      if(x===value)continue;
      const alt=m.calculate(x),other=alt.steps.at(-1);
      if(other===answer || sample.steps.includes(other) || alt.steps.includes(answer))continue;
      const given=param+" = "+value;
      // In some models both lines are identities, for different inputs.
      // Specify the object being evaluated, including in the spoken prompt.
      const target = {
        "1.2": "g(f(x))", "1.17": "f(a)", "1.27": "n!", "1.30": "y(x)",
        "2.2": "y′(a)", "2.28": "∂f/∂x (1, y)", "2.29": "∇f(a, 0)",
        "3.11": "A[2, j]", "3.15": "kT(v)",
        "6.16": "F(x)", "6.21": "P(X = k)", "6.22": "P(X = k)",
        "8.29": "T(t)", "9.2": "d(1, k + 1)", "9.6": "d⁺(k)",
        "10.7": "uₖ", "11.5": "P(x)"
      }[key];
      const question=target
        ? tr("Какая строка соответствует выражению ","Which line corresponds to ")+target+tr(" при "," for ")+given
        : tr("Как закончится разбор при ","Which line completes the example for ")+given;
      return {type:"single",q:question+"? "+sample.heading,
        boardExample:sample,options:[answer,other],answer:0,
        reason:[...sample.steps,tr("Другой результат получен при ","The other calculation uses ")+param+" = "+x+"."].join(" · ")};
    }
  }
  function practice(l,t) {
    const diagram=SP.higher.figure(l);
    const figure=diagram && SP.higher.figureTask(diagram);
    const core=[quiz(t),judge(t)];
    core.push(cloze(t,t.depth.text));
    const calculation = example(t);
    if(calculation) core.push(calculation);
    const fromModel=modelTask(l,t);
    if(fromModel) core.push(fromModel);
    if(figure) core.push(figure);
    const labTask=SP.higher.studioTask(l);
    if(labTask)core.push(labTask);
    else if(core.length<4)core.unshift(cloze(t));
    core.push(applied(t.depth));
    const numerical=SP.higher.practice(l);
    if(numerical) core.push(numerical);
    return core;
  }
  SP.higher.tasks = function (l, topics, idx) {
    const set=l.control?shuffle(topics):null;
    const items=set ? [...set.map(quiz),pair(set,"def"),judge(set[0]),pair(shuffle(set),"example")] : practice(l,topics[idx]);
    if (set) items.push(applied(set[1].depth));
    return items.map(t=>({...t,localised:true}));
  };
  function explanation(t) {
    const text=t.depth.text;
    const sentences=SP.higher.sentences(text);
    const cut=Math.ceil(sentences.length/2);
    const paras=sentences.length>2 && text.length>230 ?
      [sentences.slice(0,cut).join(" "),sentences.slice(cut).join(" ")] : [text];
    return paras.map(s=>({b:"reading",text:s}));
  }

  // Reuse the same teaching blocks as in the school course. The module
  // recap draws only on earlier material. Quizzes never draw on this recap.
  const literal=s=>s.replace(/&/g,"&amp;").replace(/</g,"&lt;");
  const palette=["#83c9ff","#80d9cc","#ffcc82","#c9b0ee","#f7a9bd","#b2de84"];
  const noteText=(s,title,kind)=>({...NOTE(s,title,kind),native:true});
  const plain=text=>({b:"reading",text});
  function bridge(l,topics,idx) {
    if(!idx)return null;
    const prev=topics.slice(0,idx), current=topics[idx], last=prev[idx-1];
    const heading=tr("Связь с пройденным","Connections to earlier topics");
    const facts=t=>[literal(t.def),literal(t.example)];
    const set=[...prev.slice(-3),current];
    const other=prev.slice(-3);
    const tree=t=>({t:literal(t.term),d:literal(t.def)});
    const compare=()=>W("compare",{title:heading,vs:"↔",
      a:{t:literal(last.term),items:facts(last)},b:{t:literal(current.term),items:facts(current)}});
    const table=()=>T([tr("Понятие","Concept"),tr("Что важно","Key idea"),tr("Пример","Example")],
        set.map(t=>[literal(t.term),...facts(t)]));
    const layers=()=>W("layers",{title:tr("От понятия к примеру","Explore the concepts"),layers:set.map((t,i)=>
      [literal(t.term),literal(t.def),palette[i],null,[plain(t.example),...explanation(t)]])});
    const tabs=()=>TABS(other.map(t=>[literal(t.title),[plain(t.idea),noteText(t.example,tr("Пример","Example"),"fact")]]),
        tr("Вспомни предыдущие темы","Recall earlier topics"));
    const cards=()=>CARDS(set.map(t=>[literal(t.question),literal(t.options[0])]),
      tr("Ответь и переверни карточку","Answer and flip each card"));
    const branches=()=>TREE({t:literal(l.section),d:literal(current.idea),c:set.map(tree)},heading);
    // Compare neighbouring cases or recall a group that has already been taught.
    const options=idx===1?[compare,cards,compare,branches]:[table,layers,tabs,cards,branches,compare];
    return options[(l.subject.n+current.ref)%options.length]();
  }
  function caseStudy(t,subject) {
    const d=t.depth;
    const next=()=>W("uInvestigation",{t,subject});
    if(d.numeric || subject<=12)return next();
    const solution=tr("Обоснование","Reasoning"),answer=tr("Ответ","Answer");
    const mode=(t.ref+subject*3)%9;
    const choices=shuffle([d.right,d.wrong]);
    if(mode===0)return W("solve",{title:tr("Разбор ситуации","Walk through the case"),choices,
      q:literal(d.prompt),steps:[[tr("На что опираться","Relevant principle"),literal(t.idea)],
        [solution,literal(d.reason)],[answer,literal(d.right)]]});
    if(mode===1)return TABS([
      [tr("Условие","Problem"),[plain(d.prompt)]],
      [tr("Варианты","Options"),[plain(d.prompt),L(shuffle([literal(d.right),literal(d.wrong)]),true)]],
      [tr("Решение","Solution"),[plain(d.reason),noteText(d.right,answer,"ok")]]],
      tr("Задача для самостоятельной работы","Try it yourself"));
    if(mode===2)return {...MORE(literal(d.prompt),[plain(d.reason),noteText(d.right,answer,"ok")]),choices};
    return next();
  }
  function gallery(l,topics) {
    const items=[];
    // The final review also serves as a visual index for the subject.
    const final=l.num===l.subject.count;
    const ids=new Set(topics.map(t=>String(t.ref)));
    for(const lesson of l.subject.lessons) {
      if(lesson.control||(!final&&!ids.has(lesson.id)))continue;
      for(const img of SP.higher.media(lesson).filter(b=>b.b==="img")) {
        if(items.some(x=>x[0]===img.src))continue;
        items.push([img.src,lesson.title,img.cap,img.credit]);
      }
    }
    return items.length>=2?W("uGallery",{items,title:final?
      tr("Предмет в иллюстрациях","Subject gallery"):tr("Иллюстрации раздела","Module gallery")}):null;
  }
  SP.W.uGallery=({items,title})=>{
    const box=SP.wbox(title);
    const open=([src,topic,cap,credit])=>{
      const figure=SP.renderBlock(IMG(src,cap,credit));
      figure.classList.add("on");
      SP.modal(topic,el("div",{class:"detail u-detail"},figure),{width:810});
    };
    box.append(el("div",{class:"pics"},items.map(row=>el("button",{class:"pic-btn",onclick:()=>open(row)},
      el("div",{class:"pi"},el("img",{src:row[0],alt:row[1],loading:"lazy",style:{objectPosition:SP.focus(row[0])}})),
      el("div",{class:"pt",text:row[1]})))));
    return box;
  };
  SP.higher.blocks = function (l, topics, idx) {
    if (l.control) return [
      P(tr("Вспомни объяснение по названию. Открывай карточки для сверки, затем попробуй разобрать примеры без подсказок.",
        "Explain each term from memory. Open the cards to check, then try the examples without hints.")),
      W("uNotebook",{topics,review:true}),gallery(l,topics),
      H(tr("Разбор примеров","Worked examples")),
      ...topics.map(t=>MORE(t.term,[plain(t.idea),...explanation(t),plain(t.example),...(t.note?[noteText(t.note,tr("Важно","Key point"),"fact")]:[])]))
    ].filter(Boolean);
    const t=topics[idx], subject=l.subject.n, blocks=SP.higher.opening(l,t), media=SP.higher.media(l);
    const image=media.find(b=>b.b==="img"), videos=media.filter(b=>b!==image);
    const style=(subject*13+t.ref)%7;
    const model=SP.higher.demonstration(l,t);
    const atlas=SP.higher.atlas.get(subject+"."+t.ref);
    const figure=SP.higher.figure(l), lab=SP.higher.lab(l);
    const extra=explanation(t), sentences=SP.higher.sentences(t.depth.text);
    const short=sentences.length>=3&&sentences.length<=4&&sentences.every(s=>s.length<=120);
    const steps=short && /(?:сначала|затем|сравни|проверь|запиши|раздели|получим|first|then|compare|check|divide|multiply|next)/i.test(t.depth.text);
    const intro=t.note ? NOTE(t.def,t.term,"ok") : null;
    const main=tr("Главная мысль","Key idea");
    if (image && !image.src.endsWith(".svg") && style%2===0) {
      blocks.push(ROW(image,[P(t.idea),...(intro?[intro]:[])],"wide-right"));
    } else {
      blocks.push(style===2&&!intro?NOTE(t.idea,main):P(t.idea));
      if(intro)blocks.push(intro);
      if(image)blocks.push(image);
    }
    if(steps&&!model) blocks.push(STEPS(sentences.map(literal),tr("Ход рассуждения","Reasoning step by step")));
    else if(extra.length===2 && [1,3,6].includes(style)) {
      blocks.push(extra[0],noteText(extra[1].text,tr("Обрати внимание","Worth noting"),style===3?"fact":""));
    } else blocks.push(...extra);
    if(videos.length&&style<3)blocks.push(...videos);
    if(style===0 || style===4) blocks.push(NOTE(t.example,tr("Пример","Example"),"fact"));
    else blocks.push(H(model ? tr("От правила к расчёту","From rule to calculation") :
      subject>=81&&subject<=89?tr("Разберём ситуацию","Consider the case"):
      tr("Разберём пример","Worked example")),P(t.example));
    if(model)blocks.push(model);
    const studio=SP.higher.studio(l);
    if(studio)blocks.push(W("uStudio",studio));
    if(atlas)blocks.push(W("uAtlas",atlas));
    if(figure)blocks.push(W("uDiagram",figure));
    if(t.note)blocks.push(NOTE(t.note,tr("На что обратить внимание","What to look out for"),"fact"));
    if(lab)blocks.push(lab);
    if(style>=3)blocks.push(...videos);
    const connection=bridge(l,topics,idx);
    if(connection&&style<3)blocks.push(connection);
    const activity=caseStudy(t,subject);
    if(activity)blocks.push(activity);
    if(connection&&style>=3)blocks.push(connection);
    blocks.push(W("uNotebook",{topics:[t]}));
    return blocks;
  };

  // Retrieval first, explanation second. The three self-checks in a normal
  // lesson are limited to the exact term, rule and worked case under study.
  SP.W.uNotebook = function({topics,review}) {
    const box=SP.wbox(tr("Семинар с Профессором Печиным","Seminar with Professor Pechin"));
    box.classList.add("u-notebook");
    const deck=el("div",{translate:"no"});
    box.append(deck);
    const t=topics[0];
    const cards=review?shuffle(topics).map(x=>[x.term,x.def]):[
      [tr("Объясни своими словами","Explain in your own words")+" · "+t.term,t.def],
      [tr("Какую ситуацию разбирали в примере? Восстанови ход рассуждения.","What situation did we examine? Reconstruct the reasoning."),t.example],
      [tr("Проверь себя. ","Check yourself. ")+t.question, t.options[0]]
    ];
    let i=0;
    function next(){
      const bar=el("div",{class:"u-steps"},cards.map((_,k)=>el("i",{class:k<=i?"seen":""})));
      const prompt=el("div",{class:"u-prompt"}),buttons=el("div",{class:"u-choices"}),feedback=el("div",{class:"u-comment",role:"status"});
      deck.replaceChildren(bar,prompt,buttons,feedback);
      if (i===cards.length) {
        prompt.textContent=tr("Все карточки пройдены.","All cards reviewed.");
        buttons.append(el("button",{class:"btn small",text:tr("Повторить","Repeat"),onclick:()=>{i=0;next();}}));
        return;
      }
      prompt.textContent=cards[i][0];
      const reveal=()=>{
        feedback.replaceChildren(el("div",{text:cards[i][1]}),
          el("button",{class:"btn small primary",text:tr("Далее →","Next →"),onclick:()=>{i++;next();}}));
      };
      if(!review && i===2) {
        for(const option of shuffle(t.options)) {
          const btn=el("button",{class:"btn small",text:option,onclick:()=>{
            for(const b of buttons.children) {
              b.disabled=true;
              if(b.textContent===t.options[0]) b.classList.add("right");
            }
            if(option!==t.options[0])btn.classList.add("wrong");
            reveal();
            feedback.firstChild.textContent=t.idea;
          }});
          buttons.append(btn);
        }
      } else buttons.append(el("button",{class:"btn small",text:tr("Открыть карточку","Reveal card"),onclick:e=>{e.currentTarget.disabled=true;reveal();}}));
    }
    next();
    return box;
  };
})();
