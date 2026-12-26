/* Run with Node from the project root. Audit both localisations independently.
   No browser, network connection or existing Spectrum profile is required. */
"use strict";
const fs = require("node:fs"), vm = require("node:vm"), path = require("node:path");
const root = path.resolve(__dirname, "../web");
const read = file => fs.readFileSync(path.join(root, file), "utf8");
const check = (v, msg) => { if (!v) { console.error(msg); process.exitCode = 1; } };
const sources = [...read("index.html").matchAll(/<script src="((?:js\/higher|data\/higher\/)[^"]+)"/g)].map(m => m[1]);
const base = read("js/lesson.js");
const context = vm.createContext({ SP: { pages:{}, i18n:{}, courseText:{}, W:{}, T:{}, KIND:{}, CREDITS:{}, store:{status:()=>""} } });
const run = (s, filename) => vm.runInContext(s, context, { filename });
const SP = context.SP;
run(read("js/core.js").split("\n").filter(l => l.startsWith("function shuffle(")).join("\n"),"core.js");
run(base.slice(base.indexOf("const H ="),base.indexOf("SP.W =")), "lesson.js");
run(read("js/widgets-plus.js").split("\n").find(x => x.startsWith("const VIDEO =")), "video.js");
run(read("js/icons.js").split("SP.icon =")[0], "icons.js");
for (const file of sources) run(read(file), file);
const u = SP.higher;
const registry = new Map(), numeric = [];
const exportDir = path.resolve(__dirname, "../build");
run(read("js/credits.js"), "js/credits.js");
run(read("data/higher/credits.js"), "data/higher/credits.js");
check(u.entries.size === 103 && u.faculties.length === 8,"Catalog size");
for (const lang of ["ru","en"]) {
  SP.i18n.language = lang;
  SP.i18n.locale = lang === "en" ? "en-US" : "ru-RU";
  SP.courseText.english = lang === "en";
  const keys = new Set(), media = new Set(), types = {};
  let lessons = 0, tests = 0, labs = 0, tasks = 0;
  let untranslated = 0, studios = 0, charts = 0, boards = 0, activities = 0;
  for (const e of u.entries.values()) {
    check(SP.ICONS[e.icon], "Missing icon " + e.id);
    const indexed=u.read(e, true);
    const s = u.subject(e.id), topics = new Set(), live = new Set();
    const projection = secs=>JSON.stringify(secs.map(s=>[s.title,s.topics.map(t=>[t.ref,t.title,t.term])]));
    check(projection(indexed)===projection(u.read(e)), "Incorrect search index "+s.id);
    check(s.sources.length && s.lessons.length === 36, "Missing lessons/sources: " + s.id);
    check(s.parts[0].sections.map(x=>x.lessons.length-1).sort().join()===u.sizes.slice().sort().join(), "Module sizes: " + s.id);
    if(u.order[e.n])check(s.lessons.filter(l=>!l.control).map(l=>+l.id).join()===u.order[e.n].join(),"Invalid progression " + s.id);
    for (const section of u.read(e)) {
      for (const t of section.topics) {
        const tag = s.id + " " + t.title;
        check(t.depth?.text && t.depth.prompt && t.depth.reason && t.depth.right && t.depth.wrong &&
          t.depth.right!==t.depth.wrong && t.depth.text!==t.idea && t.depth.text!==t.example,"Missing case "+tag);
        check(t.idea && t.example && t.title && t.term && t.def && t.idea!==t.example,"Missing explanation/example "+tag);
        check(!topics.has(t.title.toLowerCase()),"Duplicate topic "+tag);
        topics.add(t.title.toLowerCase());
        if (lang === "en" && ![78,80,103].includes(s.n) && /[А-Яа-яЁё]{2}/.test([t.title,t.term,t.idea,t.example,t.note,t.question,...t.options,t.judgement[0],...Object.values(t.depth||{})].join(" "))) {
          console.warn("Russian text in English entry:",tag); untranslated++;
        }
        check(!/[\[\]]/.test(t.term),"Invalid fill term "+tag);
        check(!/<[a-z]+[ >]/i.test([t.idea,t.term,t.example,t.title].join(" ")), "HTML-like text "+tag);
        check(t.question && t.options.length===(t.ref<=4?3:2) && t.options.every(Boolean), "Options "+tag);
        check(t.judgement[0] && typeof t.judgement[1]==="boolean", "True/false "+tag);
      }
    }
    for (const l of s.lessons) {
      const k = l.key;
      check(!keys.has(k), "Duplicate key "+k);
      keys.add(k);
      if (l.control) tests++; else lessons++;
      check(l.terms.length>=4 && [0,1].every(i => new Set(l.terms.map(pair=>pair[i])).size===l.terms.length), "Glossary "+k);
      const flatten = list => list.flatMap(b=>b.b==="row" ? [...flatten(b.left),...flatten(b.right)] : [b]);
      const blocks = flatten(l.blocks);
      for (const b of blocks) {
        if (b.b === "note" || b.b === "reading") {
          check(typeof b.text === "string" && b.text.trim() && !b.text.includes("[object Object]"),
            `Invalid ${b.b} text ${lang} ${k}`);
        }
      }
      check(blocks.length >= 4 && blocks.some(b=>b.name==="uNotebook"),"Lesson blocks "+k);
      const studio=blocks.find(b=>b.name==="uStudio")?.o;
      const visual=blocks.filter(b=>b.name?.startsWith("u")&&!["uNotebook","uInvestigation","uGallery"].includes(b.name));
      if(!l.control) {
        const sample=studio?.chart;
        if(studio) {
          studios++;
          check(studio.rows.length>=2&&studio.rows.every(r=>r.length===2&&r.every(Boolean)),"Incomplete activity "+k);
          check(studio.heading===l.title&&u.label(l),"Unlabelled activity "+k);
        }
        if(sample) {
          charts++;
          check(sample.label && sample.values.length===studio.rows.length && sample.values.every(Number.isFinite),"Chart data "+k);
        }
        if(blocks.some(b=>b.name==="uBoard"))boards++;
        check(visual.length>0&&(!studio||visual.length===1),"Subject activity missing or redundant "+k);
        check(blocks.some(b=>["uInvestigation","solve"].includes(b.name)||["tabs","more"].includes(b.b)),"Missing applied case "+k);
        activities+=visual.length;
      }
      for (const b of blocks) {
        const file = b.src || b.o?.src;
        if(file) {
          media.add(file);
          check(fs.existsSync(path.join(root,file)), "Missing asset "+file);
        }
        if(b.name==="uPlot") {
          labs++;
          const m=b.o;
          for (let x=m.min;x<=m.max;x++) for(let p=m.start;p<=m.limit;p++)
            check(Number.isFinite(m.fn(x,p)), "Invalid model "+k);
        }
      }
      const qs=l.tasks;
      const figures=blocks.filter(b=>b.b==="img").map(b=>b.src);
      const gallery=blocks.filter(b=>b.name==="uGallery").flatMap(b=>b.o.items.map(r=>r[0]));
      check(gallery.every(src=>fs.existsSync(path.join(root,src))),"Gallery file "+k);
      const videos=blocks.map(b=>b.o?.src).filter(x=>x?.endsWith(".webm"));
      for (const file of [...videos,...figures]) {
        if(file.startsWith("media/video/real_") || file.startsWith("media/video/v_")) live.add(file);
        if (/^img\/photo\/|^media\/video\/real_/.test(file))
          check(SP.CREDITS[file]?.license && SP.CREDITS[file]?.page, "Missing attribution " + file);
      }
      const row = registry.get(k) || {key:k,id:e.n+"."+l.id,n:e.n,num:l.num,review:l.control,
        figures,gallery,videos,studio:studio?.mode||"",chart:!!studio?.chart,
        visuals:visual.map(b=>b.name),widgets:blocks.filter(b=>b.name && b.name!=="video").map(b=>b.name),
        diagram:u.figure(l)?.type || "",workshop:u.workshops.some(w=>w.keys.has(e.n+"."+l.id)),
        sources:s.sources.filter(Array.isArray).map(v=>v[1])};
      check(row.sources.length && row.sources.every(link=>/^https:\/\//.test(link)), "Invalid reading links " + k);
      check(row.figures.join()===figures.join() && row.videos.join()===videos.join(), "Translation changed media " + k);
      row[lang]={title:l.title,subject:s.title,group:s.group,section:l.section,exercises:qs.map(t=>t.type)};
      check(row.ru.exercises.length===qs.length,"Unequal RU/EN task counts "+k);
      check(row.studio===(studio?.mode||"")&&row.chart===!!studio?.chart,"Inconsistent activity translation "+k);
      registry.set(k,row);
      if(qs[3]?.type==="input")numeric.push([k,lang,qs[3].q,qs[3].answer[0]].join(" | "));
      check(qs.length >= (l.control ? 7 : 5) && qs.length<=10,"Questions "+k);
      for (const t of qs) {
        tasks++; types[t.type]=(types[t.type]||0)+1;
        check(t.q && typeof t.q==="string","Prompt "+k);
        if (t.options) {
          // Capitalisation carries meaning in genetics, chemistry and code.
          check(new Set(t.options.map(v=>v.trim())).size===t.options.length, "Duplicate option "+k);
          check([t.answer].flat().every(i=>t.options[i]),"Invalid answer "+k);
        }
        if (t.type==="fill")check(t.text.split("[").length>=3 && t.text.split("[").length<=4 && !t.extra.length, "Fill "+k);
        if (t.type==="uChain")check(t.items.every(Boolean)&&t.items.length>=2&&new Set(t.items).size===t.items.length,"Order "+k+" "+t.items);
        if (t.type==="tf")check(t.items.every(([s,v])=>s && typeof v==="boolean"),"True/false "+k);
        if (t.type==="input")check(t.answer.every(a=>a && !/NaN|Infinity/.test(a)), "Input "+k);
        if (t.type==="match")check(t.pairs.every(([a,b])=>a&&b)&&
          [0,1].every(c=>new Set(t.pairs.map(row=>row[c])).size===t.pairs.length),"Match "+k);
      }
    }
    check(live.size >= 4, "Need four different documentary clips for " + s.id + ", found " + live.size);
  }
  check(lessons===3090 && tests===618 && keys.size===u.progress().total,"Totals");
  check(studios===Object.keys(u.visuals).length && charts===Object.keys(u.series).length && boards===360,"Orphan visuals");
  console.log({lang,lessons,tests,tasks,labs,media:media.size,types,untranslated,studios,charts,boards,activities});
}
if (process.argv.includes("--registry")) {
  fs.mkdirSync(exportDir,{recursive:true});
  const rows=[...registry.values()];
  fs.writeFileSync(path.join(exportDir,"higher-registry.json"),JSON.stringify(rows));
  fs.writeFileSync(path.join(exportDir,"higher-numeric.txt"),numeric.join("\n"));
  const data = [["ID","Направление","Предмет","Раздел","№ урока","Урок","Subject","Module","Lesson","Заданий","Типы RU","Types EN","Изображение","Видео","Интерактивы","Вид схемы","Практикум","Вид разбора","Числовая диаграмма","Источники по предмету"]];
  for (const r of rows.filter(r=>!r.review)) data.push([r.key,r.ru.group,r.ru.subject,r.ru.section,r.num,r.ru.title,r.en.subject,r.en.section,r.en.title,
    r.ru.exercises.length,r.ru.exercises.join(", "),r.en.exercises.join(", "),r.figures.join(" "),r.videos.join(" "),r.widgets.join(", "),r.diagram,r.workshop?"Да":"",r.studio,r.chart?"Да":"",r.sources.join(" ")]);
  const quote = x=>'"'+String(x).replaceAll('"','""')+'"';
  fs.writeFileSync(path.join(exportDir,"higher-registry.csv"),"\ufeff"+data.map(r=>r.map(quote).join(";")).join("\r\n")+"\r\n");
}
