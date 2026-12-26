"use strict";
// Cross-sections are original SVG drawings. The selector and the section itself
// address the same layers and stay usable with reduced motion or a keyboard.
(() => {
  const {tr}=SP.higher;
  const atlas=SP.higher.atlas=new Map();
  function section(keys,name,layers,draw) {
    for(const key of keys)atlas.set(key,{name,layers,draw});
  }
  SP.W.uAtlas=m=>{
    const box=SP.wbox(tr(...m.name));
    box.classList.add("u-atlas");box.setAttribute("translate","no");
    const picture=svgEl("svg",{viewBox:"0 0 430 316",role:"img","aria-label":tr(...m.name)});
    const list=el("div",{class:"u-layer-list"});
    const note=el("div",{class:"u-layer-text",role:"status"});
    const choices=m.layers.map(([ru,en,, ,ink],i)=>el("button",{type:"button",class:"u-layer",style:{"color":ink},onclick:()=>set(i)},
      el("span",{text:i+1}),tr(ru,en)));
    list.append(...choices);
    const group=el("div",{class:"u-atlas-grid"},picture,el("div",null,list,note));
    box.append(group);
    function make(tag,opts,parent=picture) {
      const node=svgEl(tag,opts);parent.append(node);return node;
    }
    function text(x,y,value,fill="#273348",size=14) {
      const t=make("text",{x,y,"font-size":size,fill,"text-anchor":"middle","font-weight":700});
      t.textContent=value;return t;
    }
    const route=m.draw({make,text});
    function set(i){
      const layer=m.layers[i];
      choices.forEach((b,j)=>{
        b.setAttribute("aria-pressed",String(i===j));
        route.parts[j].style.opacity=i===j?1:.48;
      });
      note.textContent=tr(layer[2],layer[3]);
    }
    route.parts.forEach((g,i)=>{
      g.style.cursor="pointer";
      g.addEventListener("click",()=>set(i));
    });
    let moving=false,progress=0;
    const play=el("button",{type:"button",class:"btn small primary",onclick:()=>{
      if(progress>=1)progress=0;
      motion(!moving);
    }});
    const slider=el("input",{type:"range",min:0,max:100,value:0,"aria-label":tr(...route.action)});
    const reading=el("div",{class:"u-result"});
    let stage=-1;
    function frame() {
      const {x,y}=route.path.getPointAtLength(progress*route.path.getTotalLength());
      route.marker.setAttribute("cx",x);route.marker.setAttribute("cy",y);
      slider.value=Math.round(progress*100);
      const k=route.steps.findIndex(s=>progress<=s[0]);
      if(k!==stage) {
        stage=k;const [,index,ru,en]=route.steps[k];
        if(index!==null)set(index);
        reading.textContent=tr(ru,en);
      }
    }
    slider.oninput=()=>{motion(false);progress=+slider.value/100;stage=-1;frame();};
    function motion(run) {
      moving=run;loop.pause(!run);
      play.textContent=run?tr("Пауза","Pause"):progress>=1?tr("Повторить","Replay"):tr(...route.action);
    }
    const loop=SP.loop(box,(_t,dt)=>{
      if(!moving)return;
      progress=Math.min(1,progress+dt/7);
      frame();
      if(progress===1)motion(false);
    });
    box.append(el("div",{class:"u-choices u-track"},play,slider),reading);
    motion(false);set(0);frame();
    return box;
  };
  section(["92.29"],["Ворсинка тонкой кишки","A villus in the small intestine"],[
    ["Эпителий","Epithelium","Обращён к просвету, где находится глюкоза. Всасывающая клетка переносит её от свободной поверхности к основанию.","Faces the lumen containing glucose. An absorptive cell transports it from the free surface towards the base.","#305ebe"],
    ["Собственная пластинка","Lamina propria","Заполняет середину ворсинки. Кровеносные капилляры здесь подходят вплотную к эпителию.","Forms the core of the villus. Here blood capillaries run close to the epithelium.","#a43754"],
    ["Мышечная пластинка","Muscularis mucosae","Тонкий слой гладких мышц у основания слизистой обеспечивает местные движения. На рисунке глубже него показана подслизистая основа.","This thin layer of smooth muscle at the base of the mucosa produces local movement. The submucosa lies below it in the drawing.","#71449c"]
  ],({make,text})=>{
    const parts=[0,1,2].map(()=>make("g",{}));
    const surface="M21 221H104Q127 221 129 192L150 99C162 36 263 36 277 99L301 192Q306 221 329 221H409";
    make("path",{d:surface,fill:"none",stroke:"#b3d3fa","stroke-width":32},parts[0]);
    make("path",{d:surface,fill:"none",stroke:"#426ec7","stroke-width":28,"stroke-dasharray":"2 11"},parts[0]);
    make("path",{d:surface,fill:"none",stroke:"#3861a4","stroke-width":9,"stroke-dasharray":"5 8"},parts[0]);
    make("path",{d:"M21 239H104Q141 239 148 193L167 102C178 60 248 60 261 102L284 193Q291 239 329 239H409V253H21Z",fill:"#ffd1bf"},parts[1]);
    const vessels="M193 253C191 192 155 94 208 87C254 80 239 136 238 174L237 253";
    make("path",{d:vessels,stroke:"#bf405d","stroke-width":15,fill:"none"},parts[1]);
    make("path",{d:vessels,stroke:"#ffe1db","stroke-width":6,fill:"none"},parts[1]);
    make("rect",{x:21,y:253,width:388,height:23,rx:5,fill:"#c3a6e2"},parts[2]);
    for(let i=0;i<10;i++)make("ellipse",{cx:41+38*i,cy:264,rx:15,ry:3,fill:"#79579b"},parts[2]);
    make("rect",{x:21,y:277,width:388,height:34,fill:"#ffefd7"});
    text(215,299,tr("Подслизистая основа","Submucosa"));
    text(88,30,tr("Просвет","Lumen"));
    [[113,147],[257,191],[373,264]].forEach(([cx,cy],i)=>{
      make("circle",{cx,cy,r:13,fill:["#305ebe","#a43754","#71449c"][i]},parts[i]);
      const n=text(cx,cy+5,i+1,"white",15);n.style.pointerEvents="none";
    });
    const path=make("path",{d:"M208 13V85Q234 82 238 107",fill:"none",stroke:"#173f46","stroke-width":2.5,"stroke-dasharray":"5 4","pointer-events":"none"});
    const marker=make("circle",{r:7,fill:"#ffd046",stroke:"#173f46","stroke-width":2.5,"pointer-events":"none"});
    return {parts,path,marker,action:["Путь глюкозы","Follow glucose"],steps:[
      [.23,0,"Глюкоза в просвете тонкой кишки. Выбери слой или запусти движение.","Glucose starts in the small intestinal lumen. Select a layer or start the animation."],
      [.50,0,"Молекула пересекает эпителиальную клетку ворсинки.","The molecule crosses an epithelial cell of the villus."],
      [.62,1,"Глюкоза вышла в межклеточную жидкость собственной пластинки.","Glucose has entered the interstitial fluid of the lamina propria."],
      [1,1,"Глюкоза попала в кровь. До мышечной пластинки молекула не доходила.","Glucose has reached the blood without crossing the muscularis mucosae."]
    ]};
  });
})();
