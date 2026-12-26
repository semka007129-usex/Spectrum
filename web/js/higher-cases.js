"use strict";
// Two independent facts. A different inference at each intersection.
(() => {
  const { tr } = SP.higher;
  const cases = new Map();
  function add(key, prompt, a,b,c,d, outcomes) { cases.set(key, {prompt, switches:[[a,b],[c,d]], outcomes}); }
  const text = s => s.includes("|") ? tr(...s.split("|")) : s;
  add("81.22", "Архив принимает заявку, только если есть подпись и приложена опись. Меняй состав пакета.|An archive accepts a request only with both signature and inventory. Change the contents.",
    "Без подписи|Unsigned","Подписано|Signed","Нет описи|No inventory","Опись есть|Inventory attached", [
      "Нет обоих обязательных элементов.|Both requirements are missing.",
      "Опись не заменяет подпись. Выполнено одно условие из двух.|An inventory does not replace a signature. One of two conditions is met.",
      "Подпись есть, но перечень документов ещё нужен.|The request is signed but the inventory is still needed.",
      "Пакет полон по обоим критериям. Решение по существу ещё не принято.|Both filing conditions are met. The merits are still undecided."
    ]);
  add("82.20", "В учебном положении об архиве измени глагол и адресата. Как изменится юридическая роль действия?|Change the verb and addressee in a fictional archive rule. How does the legal role change?",
    "Заявитель|Applicant","Секретарь|Secretary","Вправе|May","Обязан|Must", [
      "Заявитель вправе запросить копию. Выбор остаётся за ним.|The applicant may request a copy. The choice is theirs.",
      "Заявитель обязан приложить документ. Возникает требование действовать.|The applicant must attach a document. This imposes a duty.",
      "Секретарь вправе запросить пояснение. Проверь пределы полномочия.|The secretary may request clarification. Check the scope of authority.",
      "Секретарь обязан зарегистрировать обращение. В модели нет свободы отказаться.|The secretary must register the request. The model allows no discretion to refuse."
    ]);
  add("83.23", "Палаты парламента рассматривают федеральный закон. Что известно по двум отметкам в карточке?|The chambers consider a federal law. What follows from two status fields?",
    "Бюджет|Budget","Иной вопрос вне ст. 106|Other matter outside Art. 106","Внесён проект|Bill introduced","Принят Думой|Adopted by Duma", [
      "Бюджетный проект ещё не принят. После принятия Думой потребуется рассмотрение Советом Федерации.|The budget bill is pending. Federation Council review is required after Duma adoption.",
      "Для федерального бюджета статья 106 требует рассмотрения Советом Федерации. Подписание — отдельный этап.|Article 106 requires Federation Council review of the federal budget. Signature is a separate step.",
      "Внесение и принятие различаются независимо от темы проекта.|Introduction and adoption are distinct for any bill.",
      "Закон передают в Совет Федерации. Отсутствие вопроса в статье 106 не отменяет передачу по статье 105.|The law goes to the Federation Council. Article 105 still requires transmission even outside Article 106."
    ]);
  add("84.23", "Оферта предусматривает 12 стульев по 100 единиц. Покупатель отвечает с такими условиями. Другие пункты совпадают.|An offer specifies 12 chairs at 100 each. Change the reply, keeping the other terms fixed.",
    "12 штук|12 chairs","15 штук|15 chairs","По 100|100 each","По 90|90 each", [
      "Совпадение по количеству и цене. При согласии без оговорок это акцепт. Итог 1200.|Quantity and price match. Unconditional agreement is acceptance. Total 1200.",
      "Изменена цена. Итог 1080, но ответ на иных условиях не является акцептом исходной оферты.|The price changes. Total 1080, but a reply on different terms is not acceptance.",
      "Цена прежняя, количество другое. Итог 1500, предложены изменённые условия.|Same price, different quantity. Total 1500 on changed terms.",
      "Изменены оба условия. Сумма 1350 сама по себе не доказывает заключения договора.|Both terms change. A total of 1350 alone does not establish a contract."
    ]);
  add("85.11", "Условная поправка вступила в силу 1 июня. Сравни дату завершённого деяния и влияние поправки. Остальные условия одинаковы.|A model amendment takes effect on 1 June. Vary the date of completed conduct and the effect of the change.",
    "Май|May","Июль|July","Смягчает|More lenient","Ужесточает|Harsher", [
      "Деяние совершено раньше. Улучшающий положение закон имеет обратную силу по статье 10 УК РФ.|Conduct predates the change. Article 10 gives a favourable law retroactive effect.",
      "Деяние совершено раньше. Ухудшающую поправку назад не распространяют.|Earlier conduct is not subject to retrospective worsening.",
      "В июле действует новая норма. Здесь достаточно правила о времени совершения.|The new provision already applies in July. No retroactivity is needed.",
      "Поправка уже действовала в июле. Это обычное применение по времени, а не обратная сила.|The change was in force in July. This is ordinary prospective application."
    ]);
  add("86.22", "Проверяется время события. Установи свойства записи в электронном журнале.|Investigate the time of an event. Set two properties of a log entry.",
    "О нужном событии|Relevant event","О другом событии|Unrelated event","Часы сверены|Clock verified","Часы сбиты|Clock inaccurate", [
      "Запись относится к вопросу, точность времени поддерживается сверкой. Нужна оценка вместе с другими сведениями.|The record is relevant and timing has support. Assess it with the other evidence.",
      "Событие нужное, но время требует проверки. Относимость не гарантирует достоверность.|Right event, uncertain time. Relevance does not guarantee reliability.",
      "Время записано точно, но к нужному событию запись не относится.|Accurate timing does not make an unrelated event relevant.",
      "Нет связи с нужным событием и есть сомнение в отметке времени. Это два самостоятельных недостатка.|No connection to the event and doubtful timing are two separate limitations."
    ]);
  add("87.19", "Смена без перерывов. Посчитай, сколько часов приходится на интервал 22:00–06:00. Конец смены на следующие сутки.|A continuous shift ends next day. Count hours within 22:00–06:00.",
    "21:00","23:00","03:00","07:00",[
      "5 часов, от 22:00 до 03:00. Час до 22:00 не входит.|5 hours from 22:00 to 03:00. Exclude the first hour.",
      "8 часов. Оба края смены выходят за пределы ночного времени.|8 hours. Both ends of the shift fall outside the night interval.",
      "4 часа. Вся смена лежит в ночном интервале.|4 hours. The entire shift falls inside the night interval.",
      "7 часов, от 23:00 до 06:00. Последний час дневной.|7 hours from 23:00 to 06:00. Exclude the last hour."
    ]);
  add("88.14", "По условиям вымышленного договора он вступает в силу в день получения десятой грамоты. Для государства A требуется своя грамота. Поздние участники присоединяются в день сдачи.|A model treaty enters into force upon the tenth deposit. State A must also deposit its own instrument. Later parties join upon deposit.",
    "Всего 9|9 total","Всего 10|10 total","A не сдало|A has not deposited","A сдало|A has deposited",[
      "Не достигнут общий порог, и согласие A указанным способом отсутствует.|The threshold is unmet and A has not expressed consent this way.",
      "A выразило согласие, но до вступления договора в силу не хватает ещё одной грамоты.|A has consented but one more deposit is needed for entry into force.",
      "Договор вступил в силу, однако A пока не участвует. Общая дата не заменяет согласия A.|The treaty is in force but A is not yet a party. General entry does not replace A’s consent.",
      "Порог достигнут и A входит в число участников. Оба условия выполнены.|The threshold is met and A is among the parties. Both conditions hold."
    ]);
  add("89.21", "В проверочном наборе заранее известна истинная метка. Сопоставь её с решением модели.|A validation set has a known true label. Compare it with the model decision.",
    "Истина +|True +","Истина −|True −","Решение +|Decision +","Решение −|Decision −",[
      "Истинно положительное решение. Признак обнаружен верно.|True positive. A present feature is detected.",
      "Ложноотрицательное решение. Существующий признак пропущен.|False negative. A present feature is missed.",
      "Ложноположительное решение. Указан отсутствующий признак.|False positive. An absent feature is reported.",
      "Истинно отрицательное решение. Отсутствие установлено верно.|True negative. Absence is correctly identified."
    ]);

  add("90.10", "Выбери сторону сердца и камеру. Проследи путь крови от этой точки в норме у взрослого.|Choose a side and a chamber. Follow the normal path of blood in an adult.",
    "Правая сторона|Right side","Левая сторона|Left side","Предсердие|Atrium","Желудочек|Ventricle",[
      "Правое предсердие → трёхстворчатый клапан → правый желудочек. Кровь вернулась из большого круга.|Right atrium → tricuspid valve → right ventricle. Blood has returned from the systemic circuit.",
      "Правый желудочек → клапан лёгочного ствола → лёгочный ствол → лёгочные артерии. Здесь начинается малый круг.|Right ventricle → pulmonary valve → pulmonary trunk → pulmonary arteries. The pulmonary circuit starts here.",
      "Левое предсердие → митральный клапан → левый желудочек. Малый круг заканчивается в левом предсердии.|Left atrium → mitral valve → left ventricle. The pulmonary circuit ends in the left atrium.",
      "Левый желудочек → аортальный клапан → аорта. Отсюда кровь направляется по большому кругу.|Left ventricle → aortic valve → aorta. Blood enters the systemic circuit."
    ]);
  add("91.27", "В модели объём мёртвого пространства равен 150 мл. Меняй глубину и частоту дыхания. Найди два режима с одинаковой минутной вентиляцией и разной альвеолярной.|Dead space is 150 mL in this model. Vary breath volume and rate. Find two settings with equal minute ventilation but different alveolar ventilation.",
    "300 мл|300 mL","500 мл|500 mL","12 в минуту|12 per min","20 в минуту|20 per min",[
      "Всего 3,6 л/мин. Альвеолярная вентиляция (300 − 150) × 12 = 1800 мл/мин.|Total 3.6 L/min. Alveolar ventilation (300 − 150) × 12 = 1800 mL/min.",
      "Всего 6 л/мин. При частом дыхании (300 − 150) × 20 = 3000 мл/мин приходится на альвеолярную вентиляцию.|Total 6 L/min. At the higher rate, alveolar ventilation is (300 − 150) × 20 = 3000 mL/min.",
      "Всего 6 л/мин. При более глубоком дыхании (500 − 150) × 12 = 4200 мл/мин приходится на альвеолярную вентиляцию.|Total 6 L/min. With deeper breaths, alveolar ventilation is (500 − 150) × 12 = 4200 mL/min.",
      "Всего 10 л/мин. Альвеолярная вентиляция (500 − 150) × 20 = 7000 мл/мин.|Total 10 L/min. Alveolar ventilation (500 − 150) × 20 = 7000 mL/min."
    ]);
  add("92.10", "Определи тип эпителия. В однослойной модели каждая клетка достигает поверхности. У многослойного эпителия смотри на форму верхних клеток.|Classify an epithelium. In this simple model all cells reach the surface. For stratified tissue use the shape of the surface cells.",
    "Один слой|One layer","Несколько слоёв|Several layers","Плоские|Flat","Кубические|Cuboidal",[
      "Однослойный плоский. Примером служит эндотелий сосудов.|Simple squamous. One example is the endothelium of blood vessels.",
      "Однослойный кубический. Так выглядят многие отделы почечных канальцев.|Simple cuboidal. It lines many regions of the kidney tubules.",
      "Многослойный плоский. Даже если базальные клетки высокие, название определяется поверхностным слоем.|Stratified squamous. Even if basal cells are tall, the surface layer gives the tissue its name.",
      "Многослойный кубический. Встречается, например, в выводных протоках потовых желёз.|Stratified cuboidal. It occurs in sweat gland ducts, for example."
    ]);
  add("93.29", "В начале концентрация равна 2 условным единицам. Выбери конечную концентрацию и время до второго замера. Оцени площадь под кривой методом трапеций.|Initial concentration is 2 arbitrary units. Select the final concentration and interval. Estimate the area under the curve using the trapezoidal rule.",
    "Конец 4|Final 4","Конец 8|Final 8","1 ч|1 h","3 ч|3 h",[
      "(2 + 4) / 2 × 1 = 3. На прямом отрезке достаточно взять среднюю высоту и умножить на время.|(2 + 4) / 2 × 1 = 3. For a straight segment multiply mean height by duration.",
      "(2 + 4) / 2 × 3 = 9. Утроили время при тех же высотах и получили втрое большую площадь.|(2 + 4) / 2 × 3 = 9. Tripling time with both heights fixed triples the area.",
      "(2 + 8) / 2 × 1 = 5. Высота справа удвоилась, но левая осталась прежней. Площадь выросла с 3 до 5.|(2 + 8) / 2 × 1 = 5. Right height doubled, left height stayed fixed. Area rose from 3 to 5.",
      "(2 + 8) / 2 × 3 = 15. Единица площади — единица концентрации, умноженная на час. Между замерами предполагается линейный рост.|(2 + 8) / 2 × 3 = 15. Area has units of concentration times hours. Linear growth is assumed between observations."
    ]);
  add("94.29", "Раздели два признака иммунитета. Откуда взялась защита и как она была получена?|Separate two aspects of immunity. What produces the protection, and how is it acquired?",
    "Собственный ответ|Own response","Готовые антитела|Transferred antibodies","Естественный путь|Natural route","Медицинское вмешательство|Medical intervention",[
      "Естественный активный иммунитет. После перенесённой инфекции может сформироваться иммунная память.|Natural active immunity. An infection can induce immune memory.",
      "Вакцинация вызывает собственный иммунный ответ. Это пример активного иммунитета.|Vaccination elicits the recipient’s immune response. This is active immunity.",
      "Материнские IgG проходят через плаценту. Это временная пассивная защита ребёнка.|Maternal IgG crosses the placenta. This provides temporary passive protection for the infant.",
      "Перенос готовых защитных антител даёт пассивную защиту. Сами переданные антитела не образуют клетки памяти.|Administration of protective antibodies provides passive immunity. The transferred antibodies themselves do not form memory cells."
    ]);
  add("95.28", "В учебной схеме обнаружены два опухолевых очага. Изменяй сведения об их связи. Какой вывод обоснован?|Two tumour sites appear in a teaching diagram. Change the evidence about their relationship. What can we infer?",
    "Рост непрерывен|Continuous growth","Очаги разделены|Separate sites","Общее происхождение установлено|Common origin established","Происхождение неизвестно|Origin unknown",[
      "Непрерывное распространение одной опухоли в соседнюю ткань — местная инвазия. Отдельный вторичный очаг здесь не описан.|Direct spread of one tumour into adjacent tissue is local invasion. No separate secondary deposit is described.",
      "Соприкосновения недостаточно, чтобы определить происхождение клеток. Нужны данные о границе и составе очагов.|Contact alone does not establish cell origin. Tissue boundaries and composition need to be studied.",
      "Отдельный очаг, образованный клетками, перенесёнными из первичной опухоли, соответствует метастазу.|A separate focus formed by cells that travelled from the primary tumour is a metastasis.",
      "Два раздельных очага могут иметь разное происхождение. По расположению одному нельзя отличить метастаз от второй первичной опухоли.|Two distinct sites can have different origins. Location alone cannot distinguish a metastasis from a second primary tumour."
    ]);
  add("96.22", "Начни с клетки, в которой две пары гомологичных хромосом (2n = 4). Сосчитай хромосомы и молекулы ядерной ДНК в одной дочерней клетке после каждого деления.|Start with two homologous chromosome pairs (2n = 4). Count chromosomes and nuclear DNA molecules per daughter cell after each division.",
    "После мейоза I|After meiosis I","После мейоза II|After meiosis II","Хромосомы|Chromosomes","Молекулы ДНК|DNA molecules",[
      "2 хромосомы. Гомологи разошлись. Две сестринские хроматиды одной хромосомы пока соединены.|2 chromosomes. Homologues have separated. Each chromosome still has two joined sister chromatids.",
      "4 молекулы. У каждой из двух хромосом по две хроматиды с одной молекулой ДНК в каждой.|4 molecules. Each of the two chromosomes has two chromatids, each containing one DNA molecule.",
      "2 хромосомы. Разошедшиеся сестринские хроматиды стали самостоятельными хромосомами в разных клетках.|2 chromosomes. Separated sister chromatids have become individual chromosomes in different cells.",
      "2 молекулы. Перед вторым делением повторного удвоения ДНК не было.|2 molecules. There was no second round of DNA replication before the second division."
    ]);
  add("100.18", "Выбери центр и ширину окна КТ. Полосы показывают те же пять значений в HU. Ниже окна — чёрный цвет, выше — белый, внутри яркость меняется линейно.|Set the centre and width of a CT display window. Bars represent the same five values in HU. Values below the window are black, those above are white, with a linear scale in between.",
    "Центр 0|Centre 0","Центр 100|Centre 100","Ширина 100|Width 100","Ширина 400|Width 400",[
      "От −50 до 50 HU. Значения 100 и 200 отображаются одинаково белыми.|From −50 to 50 HU. Values 100 and 200 are both white.",
      "От −200 до 200 HU. Видно различие всех пяти участков.|From −200 to 200 HU. All five sections look different.",
      "От 50 до 150 HU. Значения −200, −100 и 0 теперь совпадают по яркости.|From 50 to 150 HU. Values −200, −100 and 0 now have equal brightness.",
      "От −100 до 300 HU. Значение 100 оказывается в середине шкалы. Исходные данные не изменились.|From −100 to 300 HU. The value 100 is now mid-grey. The underlying data are unchanged."
    ]);

  function diagram(key, a, b) {
    if (key === "100.18") {
      const row = el("div", { class: "u-window" });
      for (const n of [-200,-100,0,100,200]) {
        const c = Math.max(0, Math.min(1, .5 + (n - 100*a)/(b ? 400 : 100)));
        row.append(el("div", { style: { backgroundColor:"hsl(0 0% " + 100*c + "%)", color:c < .48 ? "#fff" : "#101015" }, text:n }));
      }
      return row;
    }
    const svg = svgEl("svg",{viewBox:"0 0 360 118","aria-hidden":"true"});
    const rect = (x,y,width,height,fill,rx=4) => svg.append(svgEl("rect",{x,y,width,height,fill,rx}));
    const label = (x,y,t,fill="#183158") => {
      const tag = svgEl("text",{x,y,"font-size":13,"text-anchor":"middle",fill});
      tag.textContent=t; svg.append(tag);
    };
    if (key==="92.10") {
      rect(10,100,340,5,"#b24a69");
      function layer(end,h,n,fill) {
        const w = 336/n;
        for (let i=0;i<n;i++) {
          rect(12+i*w,end-h,w-2,h-2,fill);
          svg.append(svgEl("ellipse",{cx:11+i*w+w/2,cy:end-h/2-1,rx:h<20?12:7,ry:h<20?3:7,fill:"#8c2968"}));
        }
      }
      if(a) { layer(100,31,11,"#efb0ce"); layer(69,29,12,"#f7cdde"); }
      layer(a?40:100,b?34:14,b?10:5,"#dfa5e6");
    } else if (key==="93.29") {
      const x = b?316:140, y = a?14:54;
      svg.append(svgEl("polygon",{points:"52,94 52,74 "+x+","+y+" "+x+",94",fill:"#bbe5ee"}));
      svg.append(svgEl("path",{d:"M52 74L"+x+" "+y,stroke:"#087e96","stroke-width":3}));
      rect(51,5,2,90,"#355277"); rect(52,94,283,2,"#355277");
      label(31,78,2); label(x+12,y+5,a?8:4); label(52,111,0); label(x,111,b?3:1);
    } else if(key==="91.27") {
      const total = (a?500:300)*(b?20:12), dead=150*(b?20:12);
      rect(15,18,330,24,"#e1e6f4"); rect(15,18,total*.033,24,"#4265bd");
      rect(15,53,330,24,"#e1e6f4"); rect(15,53,(total-dead)*.033,24,"#087e73");
      label(155,99,tr("Всего / альвеолярная, мл/мин","Total / alveolar, mL/min"));
      label(15+total*.0165,35,total,"#fff"); label(15+(total-dead)*.0165,70,total-dead,"#fff");
    } else return null;
    return svg;
  }
  SP.W.uCase = ({key}) => {
    const {prompt,switches,outcomes} = cases.get(key);
    const box = SP.wbox(tr("Практикум · два условия","Workshop · two conditions"));
    box.classList.add("u-case");
    box.setAttribute("translate","no");
    const flags = [0,0], seen = new Set(), result = el("div", {class:"u-result",role:"status"});
    const panels = switches.map((pair,i) => el("div", {class:"u-choices"}, pair.map((s,j) =>
      el("button",{class:"btn small",text:text(s),onclick:()=>{flags[i]=j;draw();}}))));
    const meter = el("div", {class:"whint"});
    function draw() {
      const n = 2*flags[0]+flags[1];
      seen.add(n);
      panels.forEach((p,i) => Array.from(p.children).forEach((btn,j) => {
        btn.classList.toggle("primary",flags[i]===j);
        btn.setAttribute("aria-pressed",String(flags[i]===j));
      }));
      const figure = diagram(key, ...flags);
      result.replaceChildren(...(figure ? [figure] : []), el("div",{text:text(outcomes[n])}));
      meter.textContent = tr("Проверено сочетаний","Combinations explored")+" · "+seen.size+" / 4";
    }
    box.append(el("div",{text:text(prompt)}),...panels,result,meter);
    draw();
    return box;
  };
  SP.higher.caseWorkshop = l => {
    const key = l.subject.n+"."+l.id;
    return !l.control && cases.has(key) ? W("uCase",{key}) : null;
  };
  SP.higher.caseWorkshop.keys = new Set(cases.keys());
})();
