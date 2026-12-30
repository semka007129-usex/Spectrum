/* ==========================================================================
   1.5 · Новые задания для контрольных (04.11.2026).
   Контрольные уроки разделов и контрольные работы раздела «Практика» больше не копируют
   задания уроков. Для каждой темы задания собираются заново:
   1) числовые генераторы тренажёра (SP.gen) — те же темы, другие числа, ответ считается сам;
   2) «новые числа» в заданиях урока: сравнения, порядок чисел, чётность, примеры на действия;
   3) вопросы из материала урока (карточки, таблицы, сравнения, шаги, ленты времени, словарь);
   4) задания урока в другой форме с условием и вариантами из того же источника.
   Одинаковые задания (в том числе отличающиеся только запятыми и пробелами) отсеиваются,
   задание, совпадающее с заданием из урока, в контрольную не попадает.
   Числа и сочетания выбираются при запуске программы — у каждой попытки свой вариант.
   ========================================================================== */
"use strict";
(function () {
const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const pick = a => a[Math.floor(Math.random() * a.length)];
/** При поиске повторов сохраняем различия в обозначениях аллелей. */
const flat = x => SP.materialKey(x ?? "").replace(/[^~a-zA-Zа-я0-9<>=+\-−×·:/%]+/g, "");
SP.taskSig = t => {
  const body = t.text || t.pairs || t.items || t.options || t.answer || "";
  const set = Array.isArray(body) ? body.map(x => flat(JSON.stringify(x))).sort().join("|") : flat(body);
  return t.type + "#" + flat(t.q) + "#" + set;
};
/** Подпись содержания (без вопроса): одна и та же начинка под разными формулировками — тоже повтор */
const bodySig = t => {
  // У двух разных расчётов может совпасть численный ответ. Сравниваем
  // условия, иначе ответ «5» из одного урока исключает все задачи с ответом «5».
  if (t.type === "input" && /^[+−-]?\d+(?:[.,/]\d+)?$/.test(String([].concat(t.answer)[0]).trim()))
    return "input:" + flat(t.q);
  const s = SP.taskSig(t);
  return t.type + "#" + s.slice(s.lastIndexOf("#") + 1);
};

const choice = (q, right, wrong, qEn) => {
  const opts = shuffle([String(right), ...[...new Set(wrong.map(String))].filter(w => w !== String(right)).slice(0, 3)]);
  if (opts.length < 2) return null;
  return { type: "single", q, qEn, options: opts, answer: opts.indexOf(String(right)) };
};
const isInt = s => /^\d+$/.test(String(s).trim());
// The generated problem must still practise the operation taught in this lesson.
const reviewEn = format => Object.assign(format, {review:true});
const renumber = (t,l) => {
  const id = l.id;
  const bound = ["intro","numbers10","compare"].includes(id) ? 10 : 100;
  const integers = (n,low,high) => {
    const values = new Set();
    for (let i=0; values.size<n && i<80; i++) values.add(R(low,high));
    return values.size===n ? [...values] : null;
  };
  if (t.type === "order" && t.items.length >= 3 && t.items.every(isInt)) {
    const src = t.items.map(Number), desc = src[0] > src[src.length-1];
    const xs=integers(src.length, id==="numbers1000"?100:0, id==="numbers1000"?999:bound);
    if (!xs) return null;
    xs.sort((a,b) => desc ? b-a : a-b);
    return xs.join()===src.join()? null : {
      type:"order", q:t.q, qEn:reviewEn(() => desc?"Order the numbers from greatest to least.":"Order the numbers from least to greatest."),
      items:xs.map(String), _kind:"ord"
    };
  }
  if (t.type === "fill" && /^(\s*\d+\s*\[[<>=]\]\s*\d+\s*[,;·]?\s*)+$/.test(t.text)) {
    const parts = shuffle(["<",">","="]).map(op => {
      const a=R(0,bound-1), b=R(a+1,bound);
      return op==="="? a+" [=] "+a : op==="<"? a+" [<] "+b : b+" [>] "+a;
    });
    return { type:"fill", q:t.q, qEn:reviewEn(() => "Insert the correct comparison signs."), text:parts.join(", "), extra:[], _kind:"cmp" };
  }
  if (t.type === "sort" && t.groups.length === 2 && t.items.every(x => isInt(x[0])) && t.groups.some(g => /^чётн/i.test(g)) && t.groups.some(g => /^нечётн/i.test(g))) {
    const ev=t.groups.findIndex(g => /^чётн/i.test(g));
    const xs=integers(t.items.length,1,99);
    if (!xs) return null;
    if (xs.every(x=>x%2===xs[0]%2)) xs[0]+=xs[0]===99?-1:1;
    return { type:"sort", q:t.q, qEn:reviewEn(() => "Even or odd?"), groups:t.groups, items:xs.map(x=>[String(x),x%2===0?ev:1-ev]), _kind:"par", _max:1 };
  }
  if (t.type === "tf" && t.items.length >= 2 && t.items.every(([s]) => /^\s*\d+\s*[<>=]\s*\d+\s*$/.test(s))) {
    const xs=integers(t.items.length,0,bound);
    if (!xs) return null;
    const items=xs.map((a,i)=>{
      const b=R(0,bound), good=a<b?"<":a>b?">":"=";
      const right=i%2===0, op=right?good:pick(["<",">","="].filter(x=>x!==good));
      return [a+" "+op+" "+b,right];
    });
    return { type:"tf",q:t.q,qEn:reviewEn(() => "True or false?"),items:shuffle(items),_kind:"tfcmp",_max:1 };
  }
  if ((t.type!=="input" && t.type!=="single") || !t.q) return null;
  const m=String(t.q).match(/(^|[^\d,.])(\d{1,4})\s*([+\-−×·*:])\s*(\d{1,4})(?![\d,.]|\s*[+\-−×·*:=]\s*\d)/);
  const right=t.type==="input"?[].concat(t.answer)[0]:t.options[t.answer];
  if (!m || !isInt(right)) return null;
  const op=m[3],a0=+m[2],b0=+m[4];
  const calc=(a,b)=>op==="+"?a+b:/[-−]/.test(op)?a-b:/[×·*]/.test(op)?a*b:b&&a%b===0?a/b:NaN;
  if (calc(a0,b0)!==+right) return null;
  const like=n=>n===0?0:R(10**(String(n).length-1),10**String(n).length-1);
  let a,b;
  for (let k=0;k<32;k++) {
    if (id==="make10") {
      if (op==="+") { a=R(2,9); b=R(11-a,9); }
      else { a=R(11,18); b=R(a-9,9); }
    } else if (id==="mult10") {
      b=b0>=10?b0:R(2,9);
      if (op===":") a=b*(b===10?R(10,99)*10:R(1,9)*100);
      else a=b===100?R(11,99):R(1,9)*10;
    } else if (id==="numbers1000") {
      a=R(1,8)*100; b=R(1,10-a/100)*100;
    } else if (op===":") {
      b=Math.max(2,like(b0)); a=b*like(a0/b0);
      if (String(a).length!==String(a0).length) continue;
    } else {
      a=like(a0); b=like(b0);
      if (/[-−]/.test(op) && b>a) [a,b]=[b,a];
      if ((id==="mental"||id==="column") && (a+b>99 && op==="+" || a===b)) continue;
      if (id==="column" && (op==="+" ? a%10+b%10<10 : a%10>=b%10)) continue;
    }
    const v=calc(a,b);
    if (!Number.isSafeInteger(v) || v<0 || (a===a0 && b===b0)) continue;
    const expr=a+" "+op+" "+b, q=t.q.replace(m[0],m[1]+expr);
    const qEn=reviewEn(()=>{
      if (id==="graphics" || id==="coding" || id==="pr-numsys") {
        const palette=id==="pr-numsys"?" The palette has 256 colours.":"";
        return `A raster image is ${expr} pixels with 8 bits per pixel.${palette} How many bytes are needed for the uncompressed pixel data alone? Exclude headers and any palette.`;
      }
      if (id==="make10") return `Calculate ${expr} by bridging through ten.`;
      if (id==="column-md") return (op===":"?"Use long division. ":"Use long multiplication. ")+expr;
      if (id==="column") return "Calculate in columns. "+expr;
      return "Calculate "+expr+".";
    });
    const kind="ar"+op;
    if (t.type==="input") return {type:"input",q,qEn,answer:[String(v)],_kind:kind};
    const near=[v+1,v-1,v+10,v-10,v+2,a,b].filter(x=>x>=0&&x!==v);
    const c=choice(q,v,shuffle(near),qEn);
    return c && Object.assign(c,{_kind:kind});
  }
  return null;
};

/* Keep the original question, exemplars, emphasis and language together.
   A fragment without its prompt (e.g. "correct?" or "15") is not a new task. */
const reform = t => {
  const out=[];
  const original=()=>{
    if (t.qEn) return t.qEn();
    if (SP.practiceText.active()) return SP.practiceText.question(t);
    if (/^math(?:14|511)\./.test(SP.app.current()?.params.key || "")) return SP.mathPrompt(t.q) || SP.courseText.statement(t.q);
    return SP.courseText.statement(t.q);
  };
  const labels = role => vs => vs.map(x=>SP.practicePhrase(x,t,role));
  const select = (q,en,good,bad,translate=labels()) => {
    const c=choice(q,good,shuffle(bad),reviewEn(en));
    return c && Object.assign(c,{reviewLabels:translate});
  };
  const distinct = xs => new Set(xs.map(SP.materialKey)).size===xs.length;
  if (t.type==="match" && t.pairs.length>=2) {
    const left=t.pairs.map(row=>row[0]),right=t.pairs.map(row=>row[1]);
    if (distinct(left) && distinct(right)) out.push(()=>{
      const [a,d]=pick(t.pairs);
      return select(t.q+"  "+a+" → ?",()=>original()+"  "+SP.practicePhrase(a,t)+" → ?",d,right.filter(x=>x!==d));
    });
  }
  if (t.type==="sort" && t.items.length>=3 && t.groups.length>=2) {
    out.push(()=>{
      const [x,g]=pick(t.items);
      return select(t.q+" К какой группе относится "+SP.qq(x)+"?",
        ()=>original()+" Which group does "+SP.enQuote(SP.practicePhrase(x,t))+" belong to?",t.groups[g],t.groups,labels("group"));
    });
    out.push(()=>{
      const rows=shuffle(t.items).slice(0,3).map(([x,g],i) =>
        [x,t.groups[i===0?(g+R(1,t.groups.length-1))%t.groups.length:g],i!==0]);
      const items=shuffle(rows).map(([x,y,val])=>[x+" → "+y,val]);
      return {type:"tf",q:t.q+" Проверь каждую пару.",qEn:reviewEn(()=>original()+" Check each pairing."),
        items,reviewLabels:values=>values.map(v=>{
          const [x,g]=rows.find(([x,g])=>x+" → "+g===v);
          return SP.practicePhrase(x,t)+" → "+SP.practicePhrase(g,t,"group");
        })};
    });
  }
  if (t.type==="order" && t.items.length>=3 && !t.items.every(isInt)) {
    out.push(()=>{
      const k=R(0,t.items.length-2);
      return select(t.q+" Что идёт сразу после "+SP.qq(t.items[k])+"?",
        ()=>original()+" What comes immediately after "+SP.enQuote(SP.practicePhrase(t.items[k],t))+"?",
        t.items[k+1],t.items.filter((_,i)=>i!==k && i!==k+1));
    });
    out.push(()=>select(t.q+" Что должно быть первым?",()=>original()+" What comes first?",t.items[0],t.items.slice(1)));
  }
  if (t.type==="tf" && t.q==="Верно или неверно?" && t.items.filter(x=>!x[1]).length===1) out.push(()=>{
    const wrong=t.items.length>2 || Math.random()<0.5;
    const good=t.items.find(x=>x[1]!==wrong)[0],bad=t.items.filter(x=>x[1]===wrong).map(x=>x[0]);
    return select(wrong?"Какое утверждение неверно?":"Какое утверждение верно?",
      ()=>wrong?"Which statement is false?":"Which statement is true?",good,bad);
  });
  if (t.type==="multi" && t.options.length>=3) out.push(()=>({
    type:"tf",q:t.q+" Отметь для каждого варианта, подходит ли он.",
    qEn:reviewEn(()=>original()+" Mark each option true if it fits and false otherwise."),
    items:shuffle(t.options.map((x,i)=>[x,t.answer.includes(i)])),reviewLabels:labels()
  }));
  // A single missing word still needs the entire sentence and any instructions.
  // Programming exercises retain their own indentation in the original widget.
  if (t.type==="fill" && !t.text.includes("\n")) out.push(()=>{
    const parts=t.text.split(/\[([^\]]*)\]/), gaps=parts.filter((p,i)=>i%2);
    const en=t.textEn?t.textEn.split(/\[([^\]]*)\]/):parts;
    if (!gaps.length || en.length!==parts.length) return null;
    const words=gaps.concat(t.extra||[]), english=en.filter((p,i)=>i%2).concat(t.extraEn||t.extra||[]);
    const id=R(0,gaps.length-1), blank="**⟨…⟩**";
    const show=(a,english)=>a.map((x,i)=>i===2*id+1?blank:english?exerciseSymbols(x):x).join("");
    const translate=vs=>vs.map(x=>SP.courseText.english?exerciseSymbols(english[words.indexOf(x)]):x);
    return select(t.q+" "+show(parts,false),()=>original()+" "+show(en,true),words[id],words.filter(x=>x!==words[id]),translate);
  });
  if (t.type==="pick" && !t.pickGroups) out.push(()=>{
    const tokens=t.text.split(/\s+/).map(w=>w.replace(/^[«"(]+|[.,!?:;»")…—]+$/g,"")).filter(Boolean);
    const good=[...new Set(tokens.filter(w=>/^\*.+\*$/.test(w)).map(w=>w.replace(/\*/g,"")))];
    const bad=shuffle([...new Set(tokens.filter(w=>/^[а-яёa-z-]{2,}$/i.test(w) && !good.includes(w)))]);
    if (!good.length || !bad.length) return null;
    const sentence=t.text.replace(/\*/g,""), options=shuffle([...good,...bad.slice(0,4)]);
    return {type:"multi",q:t.q+" "+sentence,qEn:reviewEn(()=>original()+" "+sentence),
      options,answer:good.map(x=>options.indexOf(x)),reviewLabels:vs=>vs};
  });
  return out;
};

const valid = t => {
  if (!t || !SP.T[t.type] || !t.q) return false;
  if (t.type === "single") return t.options && t.options.length >= 2 && t.answer >= 0 && t.answer < t.options.length && new Set(t.options).size === t.options.length;
  if (t.type === "multi") return t.options && t.answer.length && t.answer.every(i => i >= 0 && i < t.options.length) && t.answer.length < t.options.length && new Set(t.options).size === t.options.length;
  if (t.type === "match") return t.pairs && t.pairs.length >= 2 && new Set(t.pairs.map(p => flat(p[1]))).size === t.pairs.length && new Set(t.pairs.map(p => flat(p[0]))).size === t.pairs.length;
  if (t.type === "order") return t.items && t.items.length >= 2 && new Set(t.items).size === t.items.length;
  if (t.type === "tf") return t.items && t.items.length >= 2 && t.items.every(x => typeof x[1] === "boolean");
  if (t.type === "fill") return /\[[^\]]+\]/.test(t.text || "");
  if (t.type === "sort") return t.groups && t.items.every(x => x[1] >= 0 && x[1] < t.groups.length);
  if (t.type === "input") return [].concat(t.answer).every(a => String(a).trim());
  return true;
};

/** Подписи всех заданий из уроков предмета — такие в контрольную не берутся */
const lessonSigs = s => {
  if (s._lessonSigs) return s._lessonSigs;
  const all = s.parts.flatMap(p => p.sections).flatMap(sec => sec.lessons).filter(l => !l.control && !l.practice && !l.exam);
  const set = new Set();
  for (const l of all) for (const t of l.tasks || []) { set.add(SP.taskSig(t)); set.add(bodySig(t)); }
  return (s._lessonSigs = set);
};

/**
 * Новые задания по темам ls (уроки одного раздела или подборка тем со всего предмета).
 * n — сколько заданий нужно; shift — сдвиг, чтобы разные работы начинали с разных тем.
 */
SP.freshTasks = function (s, ls, n, shift) {
  ls = ls.filter(l => l && !l.control && !l.practice && !l.exam);
  if (!ls.length || n <= 0) return [];
  const banned = lessonSigs(s), sig = new Set(), body = new Set(), qCount = {}, kinds = {};
  const out = [];
  const add = (t, topic) => {
    if (!valid(t)) return false;
    const k = SP.taskSig(t), b = bodySig(t), qk = flat(t.q) + (t.reviewLabels ? "#" + flat(topic) : "");
    if (banned.has(k) || banned.has(b) || sig.has(k) || body.has(b)) return false;
    if (qCount[qk]) return false;                 // общие инструкции к разным темам допустимы только при разном содержании
    const fam = (String(t.q).match(/^Соотнеси по таблице урока: (.+?) →/) || [])[1];   // одна таблица с разными столбцами — один раз
    if (fam && kinds["tbl" + flat(fam)]) return false;
    const kind = t._kind, max = t._max || 2;      // и не больше двух заданий одного вида (сравнения, порядок чисел…)
    if (kind && (kinds[kind] || 0) >= max) return false;
    if (fam) kinds["tbl" + flat(fam)] = 1;
    delete t._kind; delete t._max;
    if (kind) kinds[kind] = (kinds[kind] || 0) + 1;
    sig.add(k); body.add(b); qCount[qk] = (qCount[qk] || 0) + 1;
    t.topic = topic;
    out.push(t);
    return true;
  };
  // Give every topic its own turn, including in the final test. An item without
  // its source diagram, table or sentence would not be a valid stand-alone task.
  const gens = SP.generatorsFor(s, ls);
  const srcs = ls.map(l => {
    const mine=SP.generatorsFor(s,[l]);
    const tasks=l.school250 ? [] : shuffle((l.tasks||[]).filter(t=>!t.svg && !t.dataTable));
    const numbers=tasks.filter(t=>renumber(t,l));
    return {
      l,
      fresh: [...mine.map(g => () => Object.assign(g.make() || {}, { _kind: "g" + gens.indexOf(g), _max: 1 })), ...numbers.map(t => () => renumber(t,l))],
      mat: SP.trainerFromLesson(l).map((f,fi) => () => Object.assign(f() || {}, { _kind: "m:" + l.id + ":" + (f.family ?? fi), _max: 1 })),
      form: tasks.filter(t=>!numbers.includes(t)).flatMap((t,i) => reform(t).map(f=>
        () => Object.assign(f() || {}, {_kind:"f:"+l.id+":"+i, _max:1}))),
      extra: (l.reviewVariants || []).map((f,i)=>()=>Object.assign(f(),{_kind:"v:"+l.id+":"+i,_max:1}))
    };
  });
  const tryOne = (fs,topic) => {
    for (const f of shuffle(fs)) {
      try { if (add(f(),topic)) return true; }
      catch (e) { console.warn("control",s.id,topic,e); }
    }
    return false;
  };
  const order = ls.map((_, i) => (i + (shift || 0)) % ls.length);
  for (let round=0; round<12 && out.length<n; round++) {
    let added=0;
    for (const i of order) {
      if (out.length>=n) break;
      const x=srcs[i], topic=x.l.title;
      const seq = round%2===0 ? [x.fresh,x.mat,x.form,x.extra] : [x.mat,x.form,x.extra,x.fresh];
      for (let attempt=0; attempt<(round===0?4:1); attempt++) {
        if (seq.some(fs=>fs.length && tryOne(fs,topic))) { added++; break; }
      }
    }
    if (!added && round>=3) break;
  }
  const at = t => { const i = ls.findIndex(l => t.topic === l.title); return i < 0 ? ls.length : i; };
  return out.map((t, i) => [t, at(t), i]).sort((a, b) => a[1] - b[1] || a[2] - b[2]).map(x => x[0]).slice(0, n);
};
})();
