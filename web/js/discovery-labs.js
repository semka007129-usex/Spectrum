/* Course introductions and small, local models. No progress is recorded here. */
"use strict";
(() => {
  const opening = new Map([
    ["russian14.abc", ["Слова можно услышать и записать. Произнеси своё имя и попробуй написать его пальцем в воздухе. В первом уроке будем вслушиваться в речь и подбирать к звукам буквы.","We can hear words and write them down. Say your name and trace it in the air. In this first lesson you’ll listen for sounds and find the Russian letters that represent them."]],
    ["math14.intro", ["На столе лежат ложки и чашки. Как проверить, всем ли хватит ложек, пока ты ещё не умеешь считать? Подбери каждой чашке пару. С таких сравнений начинается математика.","Imagine a table with spoons and cups. How could you check that everyone has a spoon before you know how to count? Pair each cup with a spoon. Comparing groups is a first step in maths."]],
    ["okrmir.intro", ["Оглянись вокруг. Что могло бы появиться здесь без участия человека? Что люди сделали сами? На этих уроках мы будем наблюдать природу и узнавать, как живут люди рядом с нами.","Look around. What could have appeared here without anyone making it? What did people make? In these lessons we’ll observe nature and explore how people live together."]],
    ["literature14.folk", ["Одну историю можно прочесть в книжке, а можно услышать от близких. Послушай, как меняется голос рассказчика, когда говорит герой. Начнём с историй, которые люди передавали друг другу устно.","You can read a story in a book or hear it from someone in your family. Listen to the way the storyteller’s voice changes when a character speaks. We’ll begin with stories passed on by word of mouth."]],
    ["english14.intro", ["На другом языке тоже можно поздороваться, назвать своё имя и найти друга. Начни с короткой фразы, послушай её и представь, кому ты её скажешь.","You can greet someone, introduce yourself and make a friend in another language. Start with a short phrase. Listen to it and imagine who you might say it to."]],
    ["art14.tools", ["Попробуй провести на бумаге две линии одним карандашом, едва касаясь листа и надавив чуть сильнее. В мастерской мы будем выбирать материалы и выяснять, как ими передать то, что замечаем вокруг.","Draw two lines with the same pencil, first barely touching the paper, then pressing a little harder. In the studio we’ll choose materials and learn how to show what we see."]],
    ["music14.around", ["На несколько секунд прислушайся к звукам вокруг. Какой ближе? Какой тянется дольше? Так мы учимся слышать детали, которые помогают музыке передавать настроение.","Listen to the sounds around you for a moment. Which seems closest? Which lasts longest? Noticing these details will help you hear how music conveys a mood."]],
    ["pe.intro", ["Вспомни, как ты идёшь, прыгаешь и ловишь мяч. На физкультуре учатся управлять движениями и замечать самочувствие. Сначала разберёмся, как подготовить место для занятия.","Think about walking, jumping and catching a ball. In physical education we learn to control our movements and notice how we feel. We’ll start by preparing a safe space to exercise."]],
    ["russian.intro", ["Сообщение другу и объявление на двери школы могут говорить об одном событии. Почему слова в них будут разными? В этом курсе ты научишься выбирать точные выражения, видеть устройство слова и проверять написанное.","A text to a friend and a school notice can describe the same event. Why might they use different words? This course explores how Russian words are built, how to choose them for an audience and how to check your writing."]],
    ["math511.intro", ["Сколько плиток нужно для прямоугольного пола? Можно нарисовать ряды, а можно записать, как связаны длина, ширина и число плиток. Геометрия и алгебра помогут решать такие задачи вместе.","How many tiles will cover a rectangular floor? Draw the rows, then write a rule linking the length, width and number of tiles. Geometry and algebra work together to solve problems like this."]],
    ["literature.intro", ["Два читателя могут по-разному оценить поступок героя. На уроках литературы будем искать в тексте детали, которые помогают объяснить свою точку зрения. Начнём с того, кто и как рассказывает историю.","Two readers can disagree about a character’s decision. We’ll look for details in a text to support an interpretation. Start by noticing who tells the story and how."]],
    ["english.s25-be", ["Представь, что знакомишься с участниками школьного клуба. С чего начать рассказ о себе? Сначала соберём простые предложения, затем научимся задавать вопросы и рассказывать о событиях в разное время.","Imagine meeting the other members of a school club. How would you introduce yourself? We’ll start with simple sentences, then learn to ask questions and talk about events at different times."]],
    ["informatics.intro", ["Как превратить список книг в каталог, где легко найти автора? Информатика изучает, как представлять, хранить и обрабатывать информацию. Начнём с задач, для которых достаточно бумаги и карандаша.","How could a list of books become a catalogue you can search by author? Computer science explores ways to represent, store and process information. Our first problems need only pencil and paper."]],
    ["history.intro", ["О прошлом рассказывают вещи, документы и воспоминания. Историк задаёт каждому источнику вопросы. Кто его создал? Когда? Что можно узнать из него самого, а что придётся проверить отдельно?","Objects, documents and memories tell us about the past. Historians ask questions of each source. Who made it? When? What does it show directly and what needs further evidence?"]],
    ["social.intro", ["Ты учишься в классе, общаешься с друзьями, иногда покупаешь что-то в магазине. В каждом случае люди договариваются о правилах и принимают решения. Обществознание помогает разобраться, как это устроено.","In a classroom, among friends or in a shop, people make decisions and agree on rules. Social studies explores how these choices shape the way we live together."]],
    ["geography.intro", ["Почему город вырос у этой реки и как из него попасть в соседний? Географ сопоставляет положение места, природные условия и занятия людей. Научимся читать карту и объяснять связи между местами.","Why did a town grow beside this river? How would you get to the next town? Geographers connect location, natural conditions and human activity. We’ll read maps and explain the links between places."]],
    ["biology.intro", ["Биология изучает жизнь — от отдельного организма до целого леса. Для начала выбери знакомое растение. Как заметить, что оно растёт, если за минуту его вид почти не меняется?","Biology studies life, from a single organism to a whole forest. Think of a familiar plant. How could you tell that it was growing if it barely changed in a minute?"]],
    ["physics.intro0", ["Что общего у падающей капли и летящего мяча? Физика ищет закономерности в явлениях природы. Сначала научимся превращать наблюдение в вопрос, на который можно ответить с помощью измерения.","What do a falling drop and a flying ball have in common? Physics looks for patterns in nature. We’ll start by turning an observation into a question we can answer by measuring something."]],
    ["chemistry.intro", ["Ложка сахара исчезает из виду в чашке воды. Куда делся сахар? Химия изучает вещества, их свойства и превращения. Начнём с различия между предметом и веществом, из которого он сделан.","A spoonful of sugar disappears from sight in water. Where did the sugar go? Chemistry studies substances, their properties and how they change. First, distinguish an object from the material it is made of."]],
    ["art.intro", ["Увидев картину, мы часто сначала называем сюжет. Попробуем сделать ещё один шаг и понять, как линия, цвет и свет направляют наш взгляд. Этот способ наблюдения пригодится и в музее, и на улице.","We often begin by naming the subject of a painting. Take one more step and ask how line, colour and light guide your eye. This way of looking works in a museum and on the street."]],
    ["music.intro", ["По чему узнаёшь знакомую мелодию, даже если её исполняет другой инструмент? На уроках будем различать тембр, ритм и форму, сравнивать исполнения и описывать услышанное своими словами.","How do you recognise a familiar tune when a different instrument plays it? We’ll listen for timbre, rhythm and form, compare performances and describe what we hear in our own words."]],
    ["obzh.intro", ["Безопасность начинается с умения заметить опасность заранее. На учебных примерах разберём, когда стоит остановиться, отойти в безопасное место и обратиться за помощью к взрослым или в экстренные службы.","Safety starts with noticing a risk early. We’ll use examples to decide when to stop, move to safety and ask a trusted adult or the emergency services for help."]],
    ["pe511.intro", ["У одного человека после быстрой ходьбы почти не меняется дыхание, другому нужна пауза. Разберём, как выбирать посильную нагрузку, проверять технику и оставлять время на восстановление.","One person may breathe comfortably after a brisk walk while another needs a break. We’ll explore how to choose a manageable level of effort, check technique and allow time for recovery."]],
  ]);
  const tr = (ru,en) => SP.courseText.english ? en : ru;
  const keyOf = l => l.subject.id + "." + l.id;
  SP.discovery.welcome = l => {
    const text=opening.get(keyOf(l));
    return text ? el("p",{class:"course-intro",translate:"no",text:tr(...text)}) : null;
  };
  // Revisit the question without the original multiple-choice hints.
  // New lessons already have their own conclusions and bilingual glossary.
  SP.discovery.reflect = l => {
    if (l.practice || l.exam || l.control || l.subject.higher) return null;
    const c=SP.discovery.entry(l);
    const word=l.school250 ? SP.gloss.display(l)[0] : null;
    if (!c && !word) return null;
    const prompt=word ? tr("Как ты объяснишь, что значит «"+word[0]+"»? Приведи свой пример.",
      "How would you explain “"+word[0]+"”? Give an example of your own.") : c.ask;
    const title=c?.mode===">" ? tr("Восстанови порядок действий","Recall the sequence") :
      c?.mode==="+" ? tr("Объясни различия","Explain the differences") :
      tr("Проверь себя по памяти","Try it from memory");
    const explanation=el("div",{class:"case-ref-answer"});
    if(word) explanation.append(el("p",{text:word[1]}));
    else {
      if(["choice","#"].includes(c.mode)) explanation.append(el("b",{text:c.choices[0]}));
      SP.discovery.addNotes(explanation,l,true);
    }
    const focus=c?.mode==="+" ? el("div",{class:"case-contrast",text:c.choices.join("  ·  ")}) : null;
    return el("div",{class:"case-ref",translate:"no",style:{"borderLeftColor":l.subject.color}},
      el("b",{class:"case-ref-title",text:title}),
      el("p",{text:prompt}),focus,el("details",null,
        el("summary",{text:tr("Сверить объяснение","Check your explanation")}),explanation));
  };

  const paint = {ink:"#233047",blue:"#4159b5",green:"#0a806b",gold:"#ca711b",line:"#b4bfd2",pale:"#e3eaf5"};
  const {ink,blue,green,gold,line,pale}=paint;
  function figure(root,tag,attrs,text){
    const part=svgEl(tag,attrs);
    if(text!=null)part.textContent=text;
    root.append(part);
    return part;
  }
  function lineTo(g,x1,y1,x2,y2,stroke=ink,width=2) {
    return figure(g,"line",{x1,y1,x2,y2,stroke,"stroke-width":width,"stroke-linecap":"round"});
  }
  function mark(g,cx,cy,r,fill,stroke="none",width=1) {
    return figure(g,"circle",{cx,cy,r,fill,stroke,"stroke-width":width});
  }
  function rect(g,x,y,width,height,fill,rx=4) {
    return figure(g,"rect",{x,y,width,height,fill,rx});
  }
  function label(g,x,y,text,fill=ink,size=15,align="middle") {
    return figure(g,"text",{x,y,fill,"font-size":size,"text-anchor":align,"font-weight":700},text);
  }
  const lab=SP.discovery.lab;
  function model(key,caption,limits,draw) {
    lab.set(key,()=>{
      const area=el("div",{class:"case-model"});
      const g=svgEl("svg",{viewBox:"0 0 400 148","aria-hidden":"true"});
      const output=el("div",{class:"case-readout",role:"status"});
      const panel=el("div",{class:"case-dials"});
      const reminder=el("small",{class:"case-readout",hidden:true,
        text:tr("Ты изменил модель. Вопрос вверху относится к исходному примеру.",
          "You changed the model. The question above refers to the original example.")});
      const original=limits.map(x=>x[3]);
      const controls=limits.map(([title,min,max,initial])=>{
        const display=el("b");
        const slider=el("input",{type:"range","aria-label":tr(...title),min,max,value:initial,step:1});
        panel.append(el("label",null,el("span",null,tr(...title),display),slider));
        return {display,slider};
      });
      const reset=el("button",{type:"button",class:"case-restart",text:tr("Вернуть пример","Restore example"),
        onclick:()=>{controls.forEach(({slider},i)=>slider.value=original[i]);update();}});
      function update(){
        const values=controls.map(({slider,display})=>{display.textContent=slider.value;return Number(slider.value);});
        g.replaceChildren();
        output.textContent=draw(g,...values);
        reset.disabled=values.every((v,i)=>original[i]===v);
        reminder.hidden=reset.disabled;
      }
      for(const {slider} of controls)slider.addEventListener("input",update);
      update();
      area.append(el("div",{class:"case-caption"},el("span",{text:tr(...caption)}),reset),g,panel,output,reminder);
      return area;
    });
  }
  model("math14.angles14",["Поверни часовую стрелку","Move the hour hand"],
    [[["Час","Hour"],1,12,2]],(g,h)=>{
    const a=h*Math.PI/6, angle=Math.min(h,12-h)*30;
    mark(g,110,74,65,"#fff",line,2);
    for(let i=1;i<=12;i++){
      const t=i*Math.PI/6;
      label(g,110+53*Math.sin(t),78-53*Math.cos(t),i,ink,13);
    }
    if(angle)figure(g,"path",{d:"M110 74V46 A28 28 0 0 "+(h<=6?1:0)+" "+(110+28*Math.sin(a))+" "+(74-28*Math.cos(a))+"Z",fill:"#fad4a2"});
    lineTo(g,110,74,110,32,blue,4);
    lineTo(g,110,74,110+35*Math.sin(a),74-35*Math.cos(a),green,6);mark(g,110,74,4,ink);
    label(g,285,70,h+":00",ink,28);
    label(g,285,102,angle+"°",green,23);
    return tr("Рассмотри меньший угол. Между соседними числами на циферблате 30°.","Look at the smaller angle. Adjacent numbers on the clock are 30° apart.");
  });
  model("math14.fractions-compare",["Собери ленту из равных частей","Build a ribbon from equal lengths"],
    [[["Длина одной части, м","Length of one part, m"],1,6,3]],(g,n)=>{
    const w=14*n,x=200-w*2;
    for(let i=0;i<4;i++){rect(g,x+w*i+1,60,w-2,38,i?blue:green,2);label(g,x+w*(i+.5),84,n,"#fff",13);}
    const m=tr(" м"," m");label(g,200,27,tr("Четыре равные части","Four equal parts"));
    lineTo(g,x,114,x+4*w,114);for(let edge of [x,x+4*w])lineTo(g,edge,110,edge,118);
    label(g,200,140,"4 × "+n+m,blue,18);
    return tr("Зелёный участок — четверть всей ленты. Как меняется целое при увеличении каждой части на метр?","Green marks one quarter. What happens to the whole when each part grows by one metre?");
  });
  model("physics.intro",["Деления линейки","Reading a ruler"],
    [[["Число промежутков","Number of intervals"],2,10,5]],(g,n)=>{
    rect(g,16,46,368,64,"#fce5b5",7);
    for(let i=0;i<=n;i++){
      const x=35+330*i/n;lineTo(g,x,47,x,i===0||i===n?84:72);
      if(!i||i===n)label(g,x,101,i?10:0);
    }
    lineTo(g,35,35,35+330/n,35,blue,4);mark(g,35,35,4,blue);mark(g,35+330/n,35,4,blue);
    label(g,200,136,tr("Длина всей шкалы — 10 см","The full scale is 10 cm long"));
    const v=n===5?"10 ÷ 5 = ?":"10 ÷ "+n+" "+(10%n===0?"=":"≈")+" "+(10/n).toLocaleString(SP.i18n.locale,{maximumFractionDigits:2});
    return tr("Шаг между рисками","Distance between marks")+" · "+v+tr(" см"," cm");
  });
  model("informatics.binary",["Сравни три разряда","Explore three bits"],
    [[["Разряд 4","Fours"],0,1,1],[["Разряд 2","Twos"],0,1,0],[["Разряд 1","Ones"],0,1,1]],(g,a,b,c)=>{
    const n=4*a+2*b+c;
    [a,b,c].forEach((enabled,i)=>{
      const x=30+i*116;
      rect(g,x,8,108,116,enabled?blue:pale,11);label(g,x+54,48,enabled,enabled?"#fff":ink,30);
      for(let j=0;j<4>>i;j++)mark(g,x+54+(j-((4>>i)-1)/2)*21,75,7,enabled?"#c3f6df":line);
      label(g,x+54,110,"× "+(4>>i),enabled?"#fff":ink);
    });
    return tr("Сложи веса включённых разрядов","Add the place values of the active bits")+" · "+4*a+" + "+2*b+" + "+c+(n===5?" = ?":" = "+n);
  });
  model("geography.pr-scale",["Измерь другой маршрут","Measure a different route"],
    [[["Расстояние на плане, см","Map distance, cm"],1,8,4]],(g,n)=>{
    rect(g,9,6,382,135,"#e1f1e2",8);
    figure(g,"path",{d:"M8 106 Q63 44 179 112 T392 87",fill:"none",stroke:"#87cbe9","stroke-width":17});
    const x=35+41*n;
    rect(g,23,36,24,24,ink);figure(g,"path",{d:"M18 37L35 21 52 37Z",fill:gold});
    lineTo(g,35,76,x,76,blue,4);mark(g,x,76,6,blue);
    for(let i=0;i<=8;i++){const u=35+41*i;lineTo(g,u,71,u,82,ink,1);label(g,u,100,i,ink,13);}
    label(g,240,40,"1 : 25 000",ink,20);
    return tr("Один сантиметр на плане соответствует 250 м на местности.","One centimetre on this map represents 250 m on the ground.")+" "+n+" × 250 = "+(n===4?"?":n*250)+tr(" м"," m");
  });
  model("math511.inequalities",["Один множитель для обеих точек","One multiplier for both points"],
    [[["Множитель","Multiplier"],-3,3,-2]],(g,k)=>{
    const x=n=>200+18*n;
    lineTo(g,19,88,381,88);lineTo(g,374,82,381,88);lineTo(g,374,94,381,88);
    for(let i=-9;i<=9;i++){lineTo(g,x(i),83,x(i),93,ink,1);if(i%3===0)label(g,x(i),112,i,ink,13);}
    for(const [a,y,colour] of [[3,21,blue],[1,53,green]]){
      const p=x(a*k);
      lineTo(g,p,y+6,p,88,colour,1.5);mark(g,p,88,5,colour);
      label(g,Math.max(51,Math.min(p,349)),y,a+" × ("+k+")",colour);
    }
    return k<0?tr("У большего исходного числа точка теперь левее.","The larger starting number now lies further left."):
      k===0?tr("Обе точки совпали в нуле. Строгое неравенство потеряно.","Both points coincide at zero, so the strict inequality is lost."):
      tr("Положительный множитель сохраняет порядок.","A positive multiplier preserves the order.");
  });
  model("social.taxes-budget",["Измени бюджет города","Adjust the city budget"],
    [[["Доходы, млн ₽","Revenue, ₽ million"],80,110,90],[["Расходы, млн ₽","Spending, ₽ million"],80,110,95]],(g,r,s)=>{
    const f=2.3;
    for(const [i,n,title,color] of [[0,r,tr("Доходы","Revenue"),green],[1,s,tr("Расходы","Spending"),blue]]){
      const y=20+55*i;
      label(g,90,y+23,title,ink,15,"end");rect(g,104,y,n*f,34,color);label(g,104+n*f-10,y+23,n,"#fff",16,"end");
    }
    return tr("Разница за один год","Difference over one year")+" · "+r+" − "+s+" = "+(r-s)+tr(" млн ₽"," million roubles");
  });
  model("geography.pr-climate",["От минимума до максимума","From minimum to maximum"],
    [[["Минимум, °C","Minimum, °C"],-15,0,-8],[["Максимум, °C","Maximum, °C"],0,15,5]],(g,a,b)=>{
    const x=t=>200+11*t;
    rect(g,34,65,332,20,pale,10);rect(g,x(a),65,-a*11,20,blue,0);rect(g,200,65,b*11,20,gold,0);
    for(let j=-15;j<=15;j++){
      lineTo(g,x(j),89,x(j),j%5?94:99,ink,1);
      if(!(j%5))label(g,x(j),117,j,ink,13);
    }
    for(const [u,col,dx] of [[a,blue,-10],[b,gold,10]]){
      mark(g,x(u),75,6,col,"white",1.5);
      lineTo(g,x(u),30,x(u),61,col);
      label(g,x(u)+dx,23,u+"°",col);
    }
    return tr("Амплитуда равна длине выделенного отрезка.","The highlighted length is the temperature range.")+" "+b+" − ("+a+") = "+(a===-8&&b===5?"?":b-a)+" °C";
  });
  model("art.light-shadow",["Сдвинь источник света","Move the light source"],
    [[["Положение лампы","Lamp position"],-5,5,-4]],(g,n)=>{
    const x=200+n*32;
    const gradient=svgEl("radialGradient",{id:"fruit-"+Math.abs(n)+"-"+(n<0?1:0),cx:(50+5*n)+"%",cy:"24%",r:"83%"});
    for(const [offset,color] of [[0,"#ffdda0"],[.55,"#e65935"],[1,"#98363b"]])
      figure(gradient,"stop",{offset,"stop-color":color});
    g.append(gradient);
    rect(g,0,108,400,40,"#e8dece",0);
    figure(g,"ellipse",{cx:200-11*n,cy:113,rx:38+11*Math.abs(n),ry:11,fill:"#716170",opacity:.54});
    figure(g,"path",{d:"M"+x+" 18L162 110H238Z",fill:"#ffd56b",opacity:.27});
    mark(g,x,19,17,"#ffe6a1");mark(g,x,19,10,"#e39117");
    figure(g,"path",{d:"M201 55Q196 34 210 31",fill:"none",stroke:"#664436","stroke-width":4});
    figure(g,"path",{d:"M201 52C208 43 214 42 220 44 C242 50 238 95 221 110 C212 117 208 110 201 111 C188 114 181 116 171 99 C157 72 163 34 191 46Z",fill:"url(#"+gradient.id+")"});
    return tr("Сначала поставь лампу слева, затем справа. Где блик и куда падает тень?","Try the light first on the left, then on the right. Where is the highlight? Which way does the shadow fall?");
  });
  model("chemistry.solutions",["Сохраняется ли масса?","Does the mass change?"],
    [[["Вода, г","Water, g"],50,100,90],[["Сахар, г","Sugar, g"],5,25,10]],(g,a,b)=>{
    const base=128;
    rect(g,26,base-a,54,a,blue);rect(g,104,base-b,54,b,gold);
    rect(g,270,base-a,80,a,blue,0);rect(g,270,base-(a+b),80,b,gold,0);
    lineTo(g,16,129,164,129);lineTo(g,259,129,363,129);
    label(g,92,102,"+");label(g,210,85,"=",ink,24);
    const unit=tr(" г"," g");label(g,54,145,a+unit);label(g,132,145,b+unit);label(g,310,145,(a===90&&b===10?"?":a+b)+unit);
    return tr("Столбцы показывают массы. Цвета в правом столбце обозначают вклад компонентов, хотя сам раствор однороден.","The bars show masses. The colours on the right show each ingredient’s contribution even though the solution is uniform.");
  });
  model("math14.mult",["Места в зрительном зале","Seats in the theatre"],
    [[["Рядов","Rows"],1,5,4],[["Стульев в ряду","Seats per row"],2,9,6]],(g,a,b)=>{
    const x=200-(b-1)*19,y=70-(a-1)*13;
    for(let i=0;i<a;i++)for(let j=0;j<b;j++){
      const left=x+38*j,top=y+26*i;
      rect(g,left-12,top-9,24,17,i%2?green:blue,5);
      rect(g,left-14,top+3,28,8,i%2?"#096354":"#2d458b",4);
    }
    return Array.from({length:a},()=>b).join(" + ")+" = "+b+" × "+a+" = "+(a===4&&b===6?"?":a*b);
  });
  model("math511.logs",["Проследи удвоение","Follow the doubling"],
    [[["Шаг","Step"],0,6,0]],(g,k)=>{
    for(let i=0;i<64;i++){
      const fill=i<2**k?(k&&i>=2**(k-1)?green:blue):pale;
      rect(g,19+(i%16)*23,12+23*Math.floor(i/16),18,18,fill,3);
    }
    label(g,200,133,"2"+["⁰","¹","²","³","⁴","⁵","⁶"][k]+" = "+(2**k),ink,20);
    return tr("Каждый шаг добавляет столько же клеток, сколько было на предыдущем.","Each step adds as many squares as there were on the previous step.");
  });
  model("music14.rhythm",["Ритмический рисунок во времени","Rhythm over time"],
    [[["Темп, ударов в минуту","Tempo, beats per minute"],60,120,80]],(g,n)=>{
    const l=60/n*80;
    for(let i=0;i<4;i++){
      const x=26+i*l;
      rect(g,x,37,l-3,36,i%2?green:blue);
      label(g,x+l/2-1,61,i%2?tr("пель","pel"):tr("ка","ka"),"#fff",14);
    }
    lineTo(g,26,96,346,96);
    for(let j=0;j<=4;j++){lineTo(g,26+80*j,91,26+80*j,101);label(g,26+80*j,123,j);}
    label(g,376,121,tr("с","s"));
    return tr("Четыре равные доли занимают ","Four equal beats take ")+(240/n).toLocaleString(SP.i18n.locale,{maximumFractionDigits:2})+tr(" с. Чем выше темп, тем короче каждая доля."," s. The faster the tempo, the shorter each beat.");
  });
})();
