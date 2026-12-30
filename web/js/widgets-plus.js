/* ==========================================================================
   Spectrum 1.2: подсказки к формулам, кликабельные схемы, карта мира со странами,
   аудиоплеер, видео, интерактивные схемы-диаграммы, нейрон, анатомия человека.
   ========================================================================== */
"use strict";

const measurementUnits = {
  "м": "m", "м/с": "m/s", "м/с²": "m/s²", "м²": "m²", "м³": "m³", "см": "cm", "см²": "cm²", "см³": "cm³",
  "нм": "nm", "пк": "pc", "эВ": "eV", "мм": "mm", "дм": "dm", "дм²": "dm²", "дм³": "dm³", "км": "km", "км/ч": "km/h", "км²": "km²", "км³": "km³", "л": "L", "мл": "mL",
  "с": "s", "мин": "min", "ч": "h", "сут": "d", "лет": "years", "К": "K", "°С": "°C", "а": "a", "га": "ha", "т": "t", "ц": "q",
  "г": "g", "кг": "kg", "кг·м/с": "kg·m/s", "кг/м²": "kg/m²", "кг/м³": "kg/m³", "моль": "mol", "Дж/(моль·K)": "J/(mol·K)", "л/моль": "L/mol",
  "г/моль": "g/mol", "кг/моль": "kg/mol", "1/моль": "mol⁻¹",
  "Н": "N", "Н/м": "N/m", "Н/кг": "N/kg", "Н·м": "N·m", "Н·м²/кг²": "N·m²/kg²", "Па": "Pa",
  "Дж": "J", "кДж": "kJ", "Дж/кг": "J/kg", "Дж·с": "J·s", "Дж/(кг·°C)": "J/(kg·°C)",
  "Вт": "W", "кВт": "kW", "кВт·ч": "kWh", "А": "A", "В": "V", "Ом": "Ω", "Кл": "C", "Тл": "T", "Ф": "F",
  "Гц": "Hz", "МГц": "MHz", "кГц": "kHz", "мВб": "mWb", "Вб": "Wb", "кПа": "kPa", "мкс": "μs", "км/с": "km/s", "дптр": "D", "мм рт. ст.": "mmHg", "Дж/К": "J/K", "Дж/(моль·К)": "J/(mol·K)", "Н/Кл": "N/C", "В/м": "V/m",
  "бит": "bit", "бит/с": "bit/s", "Кбайт": "KiB", "КиБ": "KiB", "пикс.": "px", "байт": "bytes", "тыс. км": "thousand km", "млн км": "million km",
  "ед²": "square units", "ед³": "cubic units", "шт.": "items", "чел.": "people", "чел./км²": "people/km²",
  "р.": "RUB", "руб.": "RUB", "р./кВт·ч": "RUB/kWh", "уд": "beats", "уд/мин": "bpm", "уд./мин": "bpm", "раз": "×",
  "Н (ньютон)": "N (newton)", "А (ампер)": "A (ampere)", "В (вольт)": "V (volt)",
  "Па (или кг·м/с)": "Pa (or kg·m/s)", "Дж/кг (или м)": "J/kg (or m)", "Дж/кг (или Кл)": "J/kg (or C)",
  "Ом (или м)": "Ω (or m)", "Н (или Вт)": "N (or W)", "с (или К)": "s (or K)",
  "Н·м (или кг/моль)": "N·m (or kg/mol)", "% или доли": "% or fraction"
};
const unitPattern = Object.keys(measurementUnits).sort((a, b) => b.length - a.length)
  .map(unit => unit.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|");
const numericMeasurement = new RegExp("(\\d(?:[.,]\\d+)?)([ \\u00a0\\u202f]*)(" + unitPattern + ")(?![\\p{L}\\p{N}²³/])", "gu");
SP.measurements = {
  unit(value = "") {
    return SP.i18n.language === "en" && Object.hasOwn(measurementUnits, value) ? measurementUnits[value] : value;
  },
  numberUnits(value) {
    if (SP.i18n.language !== "en") return value;
    return value.replace(numericMeasurement, (_, number, spacing, unit) => number.replace(",", ".") + (spacing || " ") + measurementUnits[unit]);
  }
};

const calculatorSymbols = { "ЧСС": "HR", "ИМТ": "BMI", "П": "P" };
const calculatorExpressions = {
  "см · M / 100 000": "cm · M / 100,000",
  "(220 − возраст) · z %": "(220 − age) · z%",
  "окуляр × объектив": "eyepiece × objective",
  "η = m(практ.) / m(теор.) · 100 %": "m(actual) / m(theoretical) · 100%",
  "цена × количество": "price × quantity",
  "скорость × время": "speed × time",
  "доходы − расходы": "income − expenses",
  "масса × 30 мл": "body mass × 30 mL",
  "P(кВт) · t(ч) · тариф": "P(kW) · t(h) · rate",
  "цена · Q − (постоянные + переменные · Q)": "price · Q − (fixed costs + variable cost · Q)",
  "цена · (1 + инфляция)ⁿ": "price · (1 + inflation)ⁿ"
};

/* ---------- Обозначения в формулах ----------
   SP.SYMBOLS[предмет] = { "символ": ["значение", "единица"] }. В уроке строки таблиц и формулы {math:…},
   в которых есть «=», становятся кликабельными: нажатие показывает расшифровку всех букв.
   Своё значение для урока: поле урока legend: { S: ["площадь боковой поверхности", "см²"] }. */
const PH = {
  "v": ["скорость", "м/с"], "v₀": ["начальная скорость", "м/с"], "s": ["путь (пройденное расстояние)", "м"], "t": ["время", "с"], "a": ["ускорение", "м/с²"],
  "F": ["сила", "Н (ньютон)"], "m": ["масса", "кг"], "g": ["ускорение свободного падения ≈ 9,8 ≈ 10", "м/с²"], "h": ["высота", "м"], "p": ["давление (или импульс p = mv)", "Па (или кг·м/с)"],
  "S": ["площадь", "м²"], "V": ["объём", "м³"], "ρ": ["плотность", "кг/м³"], "A": ["работа", "Дж"], "N": ["мощность", "Вт"], "E": ["энергия", "Дж"], "Eк": ["кинетическая энергия", "Дж"],
  "Eп": ["потенциальная энергия", "Дж"], "Q": ["количество теплоты", "Дж"], "c": ["удельная теплоёмкость (или скорость света 3·10⁸ м/с)", "Дж/(кг·°C)"], "Δt": ["изменение температуры", "°C"],
  "λ": ["удельная теплота плавления (или длина волны)", "Дж/кг (или м)"], "L": ["удельная теплота парообразования (или индуктивность)", "Дж/кг"], "q": ["удельная теплота сгорания топлива (или заряд)", "Дж/кг (или Кл)"],
  "I": ["сила тока", "А (ампер)"], "U": ["напряжение", "В (вольт)"], "R": ["сопротивление", "Ом"], "ℰ": ["ЭДС источника", "В"], "r": ["внутреннее сопротивление (или радиус)", "Ом (или м)"],
  "k": ["жёсткость пружины (или коэффициент)", "Н/м"], "x": ["удлинение, координата", "м"], "μ": ["коэффициент трения", "—"], "Fтр": ["сила трения", "Н"], "Fупр": ["сила упругости", "Н"],
  "Fтяж": ["сила тяжести", "Н"], "Fарх": ["архимедова (выталкивающая) сила", "Н"], "FА": ["сила Ампера / архимедова сила", "Н"], "P": ["вес тела (или мощность)", "Н (или Вт)"], "T": ["период колебаний (или абсолютная температура)", "с (или К)"],
  "ν": ["частота", "Гц"], "η": ["КПД (коэффициент полезного действия)", "%"], "l": ["длина (проводника, нити, плеча)", "м"], "d": ["плечо силы, расстояние", "м"], "M": ["момент силы (или молярная масса)", "Н·м (или кг/моль)"],
  "B": ["магнитная индукция", "Тл"], "D": ["оптическая сила линзы", "дптр"], "f": ["расстояние от линзы до изображения", "м"], "n": ["показатель преломления (или концентрация)", "—"],
  "G": ["гравитационная постоянная 6,67·10⁻¹¹", "Н·м²/кг²"], "C": ["электроёмкость", "Ф"], "W": ["энергия поля", "Дж"], "h_пл": ["постоянная Планка 6,63·10⁻³⁴", "Дж·с"], "π": ["число «пи» ≈ 3,14", ""],
};
const MA = {
  "a": ["сторона, катет или первый коэффициент (смотри формулу)", ""], "b": ["вторая сторона, основание, катет или коэффициент", ""], "c": ["гипотенуза, третья сторона или свободный член", ""],
  "h": ["высота", ""], "S": ["площадь", "ед²"], "P": ["периметр (или вероятность)", ""], "V": ["объём", "ед³"], "R": ["радиус описанной окружности, шара, цилиндра", ""], "r": ["радиус (вписанной окружности, основания)", ""],
  "d": ["диаметр, диагональ или разность прогрессии", ""], "D": ["дискриминант (b² − 4ac) или диаметр", ""], "l": ["образующая конуса, длина дуги", ""], "L": ["длина окружности", ""], "C": ["длина окружности", ""],
  "π": ["число «пи» ≈ 3,14", ""], "x": ["неизвестное, переменная (аргумент функции)", ""], "y": ["значение функции, вторая переменная", ""], "k": ["угловой коэффициент прямой (наклон)", ""],
  "n": ["номер члена, число элементов", ""], "q": ["знаменатель геометрической прогрессии", ""], "Sₙ": ["сумма первых n членов прогрессии", ""], "aₙ": ["n-й член последовательности", ""], "a₁": ["первый член последовательности", ""],
  "α": ["угол (альфа)", "°"], "β": ["угол (бета)", "°"], "Sбок": ["площадь боковой поверхности", "ед²"], "Sполн": ["площадь полной поверхности", "ед²"], "Sосн": ["площадь основания", "ед²"], "H": ["высота тела (призмы, пирамиды, цилиндра)", ""],
  "m": ["число благоприятных исходов", ""], "e": ["число Эйлера ≈ 2,718", ""], "t": ["время или вспомогательная переменная", ""], "v": ["скорость", ""], "s": ["расстояние", ""],
};
const CH = {
  "n": ["количество вещества", "моль"], "m": ["масса", "г"], "M": ["молярная масса", "г/моль"], "V": ["объём газа", "л"], "Vm": ["молярный объём (22,4 при н. у.)", "л/моль"], "N": ["число частиц", ""],
  "NA": ["число Авогадро 6,02·10²³", "1/моль"], "ω": ["массовая доля вещества", "% или доли"], "Ar": ["относительная атомная масса", ""], "Mr": ["относительная молекулярная масса", ""], "Q": ["тепловой эффект реакции", "кДж"], "φ": ["объёмная доля газа", "%"],
};
const INF = { "I": ["информационный объём сообщения", "бит"], "K": ["количество символов", ""], "i": ["количество бит на один символ (пиксель)", "бит"], "N": ["мощность алфавита (число символов или цветов)", ""],
  "t": ["время", "с"], "v": ["скорость передачи данных", "бит/с"], "D": ["частота дискретизации", "Гц"], "k": ["количество каналов (моно 1, стерео 2)", ""] };
SP.SYMBOLS = { physics: PH, math511: MA, math14: MA, chemistry: CH, informatics: INF, geography: { "t": ["температура", "°C"], "h": ["высота", "м"], "p": ["давление", "мм рт. ст."], "M": ["масштаб", ""] }, biology: {}, okrmir: {} };

const englishFormulaSymbols = {
  Eк: "E_k", Eп: "E_p", Fтр: "F_friction", Fупр: "F_spring",
  Fтяж: "F_gravity", Fарх: "F_buoyancy",
  Aполезная: "A_useful", Aзатраченная: "A_input",
  "m(вещества)": "m(solute)", "m(растворённого вещества)": "m(solute)", "m(раствора)": "m(solution)", "m(воды)": "m(water)",
  "m(практ.)": "m(actual)", "m(теор.)": "m(theoretical)", "m(чистого)": "m(pure substance)", "m(образца)": "m(sample)", "w(примесей)": "w(impurities)",
  Sбок: "S_lateral", Sполн: "S_total", Sосн: "S_base", S_осн: "S_base", S_бок: "S_lateral"
};

SP.formulas = {
  tokens(text, dict) {
    const out = [];
    const keys = Object.keys(dict).sort((a, b) => b.length - a.length);
    const src = text.replace(/<[^>]*>/g, " ").replace(/(arcsin|arccos|arctg|sin|cos|ctg|tg|log|ln|lg|max|min|lim|const)/g, " ");
    for (let i = 0; i < src.length; i++) {
      const prev = src[i - 1] || " ";
      if (/[а-яё]/i.test(prev)) continue;
      for (const k of keys) {
        if (src.startsWith(k, i)) {
          const next = src[i + k.length] || " ";
          if (/[a-zа-яё]/i.test(next) && k.length === 1 && /[а-яё]/i.test(next) && !/^[A-ZΑ-Ω]/.test(k)) break;
          if (!out.includes(k)) out.push(k);
          i += k.length - 1;
          break;
        }
      }
    }
    return out;
  },
  /** Сделать кликабельными строки таблиц и формулы с «=» */
  enhance(root, l) {
    const sid = l && l.subject && (l.subject.glossAs || l.subject.id);
    const dict = Object.assign({}, SP.SYMBOLS[sid] || {}, l && l.legend || {});
    if (!Object.keys(dict).length) return;
    if (SP.i18n.language === "en") {
      for (const [source, target] of Object.entries(englishFormulaSymbols)) {
        const definition = dict[source] || dict[source.replace("_", "")];
        if (definition) dict[target] = definition;
      }
    }
    const looksFormula = s => /[=]/.test(s) && /[A-Za-zΑ-Ωα-ωρλνηπ]/.test(s);
    const bind = (node, text, lesson=l) => {
      if (node.__fx || !looksFormula(text)) return;
      const sourceKey=node.closest("[data-review-lesson]")?.dataset.reviewLesson;
      if(sourceKey)lesson=SP.lessonIndex[sourceKey]||lesson;
      const selected=SP.lessonSymbols?.(sid,lesson.id,text);
      const current=selected||dict;
      const toks = selected ? Object.keys(selected) : SP.formulas.tokens(text.split(/[,;—|]/).filter(looksFormula).join(" | "), dict);
      if (!toks.length) return;
      node.__fx = 1;
      node.classList.add("fx");
      node.title = SP.courseText.english ? "Show the meaning of the symbols" : "Показать обозначения";
      const activate=e=>{
        e.stopPropagation();
        const value=node.tagName==="TR"?rowText(node):node.textContent;
        const now=selected?SP.lessonSymbols(sid,lesson.id,value):current;
        const keys=selected?Object.keys(now):toks;
        if(keys.length)SP.formulas.pop(node,keys,now,!!selected);
      };
      node.addEventListener("click",activate);
      if(!node.querySelector("button,input")){
        node.tabIndex=0;
        node.addEventListener("keydown",e=>{
          if(e.target===node&&(e.key==="Enter"||e.key===" ")&&!e.repeat){e.preventDefault();activate(e);}
        });
      }
    };
    const rowText=tr=>Array.from(tr.cells).filter(c=>!c.querySelector("a[href='#']")).map(c=>c.textContent).join(" | ");
    for(const tr of $$("table.t tbody tr",root))bind(tr,rowText(tr),SP.lessonIndex[tr.dataset.lesson]||l);
    for (const m of $$(".math, .bigtext, .tl", root)) bind(m, m.textContent);
  },
  pop(node, toks, dict, localized = false) {
    $$(".gpop").forEach(p => p.remove());
    const r = node.getBoundingClientRect();
    const pop = el("div", { class: "gpop fpop", role:"status", translate: localized?"no":"yes" }, el("b", { text: SP.courseText.english?"What the symbols mean":"Что означают буквы" }),
      el("table", null, toks.map(k => el("tr", null,
        el("td", { class: "fs", text: k, translate: "no" }),
        el("td", { text: dict[k][0] }),
        el("td", { class: "fu", text: localized ? dict[k][1] : SP.measurements.unit(dict[k][1]), translate: "no" })))));
    document.body.append(pop);
    const pw = pop.offsetWidth, ph = pop.offsetHeight;
    pop.style.left = clamp(r.left + 20, 10, innerWidth - pw - 10) + "px";
    pop.style.top = (r.bottom + 8 + ph < innerHeight ? r.bottom + 8 : Math.max(10, r.top - ph - 8)) + "px";
  },
};

/* A label may contain a homonym, e.g. ядро in athletics or biology.
   Explanations belong to individual nodes, not to partial word matches. */
SP.W.tree = function (o) {
  const en = SP.courseText.english;
  const review = o.root.c?.some(n=>typeof n.topics === "function");
  const broad = !review && o.root.c?.length >= 4 && o.root.c.some(n=>n.c?.length);
  const prompt = review
    ? (en ? "Choose a section to open its lessons." : "Выбери раздел, чтобы открыть его уроки.")
    : (en ? "Choose a box marked with a dot to see its explanation." : "Нажми на блок с точкой, чтобы увидеть пояснение.");
  const infoBox = el("div", { class: "winfo", "aria-live":"polite", text:prompt });
  let any = false;
  const node = n => {
    const label = SP.md(en && n.en ? n.en : n.t);
    const note = SP.treeNotes?.get(n);
    const info = n.d ? SP.md(n.d) : note ? SP.md(note[en ? 1 : 0], false) : "";
    const interactive = !!(info || n.topics);
    if (interactive) any = true;
    const span = el(interactive ? "button" : "span", { type:interactive ? "button" : null, class: "tn" + (interactive ? " tn-info" : ""), html:label, "aria-pressed":interactive ? "false" : null });
    if (interactive) span.addEventListener("click", e => {
      e.stopPropagation();
      for (const other of $$(".tn.sel", box)) {
        other.classList.remove("sel");
        other.setAttribute("aria-pressed","false");
      }
      span.classList.add("sel");
      span.setAttribute("aria-pressed","true");
      const heading = el("b",{html:label.replace(/<br\s*\/?>/gi," · ")});
      infoBox.replaceChildren(heading);
      if (n.topics) {
        const links = el("div",{class:"tree-links",translate:"no",style:{display:"flex",gap:"6px",flexWrap:"wrap",paddingTop:"8px"}});
        for (const l of n.topics()) {
          links.append(el("button",{type:"button",class:"btn small","data-topic":l.key,
            text:SP.courseText.title(l),style:{whiteSpace:"normal",height:"auto",minHeight:"32px",textAlign:"left",lineHeight:"1.3",padding:"7px 10px"},
            onclick:()=>SP.app.go("lesson",{key:l.key})}));
        }
        infoBox.append(links);
      } else {
        infoBox.append(" — ",el("span",{html:info,translate:note?"no":null}));
      }
      SP.i18n.render(infoBox);
    });
    const leaves = n.c && (n.col || n.c.length > 2 || broad && n!==o.root) && n.c.every(x => !x.c || !x.c.length);
    return el("li", null, span, n.c && n.c.length ? el("ul", { class: leaves ? "col" : null }, n.c.map(node)) : null);
  };
  const box = SP.wbox(o.title || null, el("div", { class: "tree" + (review ? " tree-review" : broad ? " tree-broad" : "") }, el("ul", null, node(o.root))));
  if (any) box.append(infoBox);
  return box;
};

/* ---------- Карта мира: страны, флаги, столицы ---------- */
SP.CONT_RU = { "Europe": "Европа", "Asia": "Азия", "Africa": "Африка", "North America": "Северная Америка", "South America": "Южная Америка", "Oceania": "Австралия и Океания", "Antarctica": "Антарктида", "Seven seas (open ocean)": "острова в океане" };
SP.CONT_COL = { "Europe": "#a5d8ff", "Asia": "#ffd8a8", "Africa": "#ffec99", "North America": "#b2f2bb", "South America": "#d0bfff", "Oceania": "#fcc2d7", "Antarctica": "#e9ecef" };
function mapCountryName(code) {
  const country = SP.COUNTRIES[code];
  return (SP.i18n.language === "en" ? country?.en : country?.n) || code;
}
SP.fmtNum = n => Math.round(n).toLocaleString(SP.i18n.locale);

const countrySources = {
  UN: ["ООН, оценка на 2025 г.", "UN, 2025 projection"],
  UNWB: ["Население — ООН, оценка на 2025 г. Площадь — Всемирный банк, 2024 г.", "Population from the UN 2025 projection. Area from the World Bank, 2024."],
  VAT: ["Ватикан, 31 декабря 2024 г.", "Vatican City, 31 December 2024"],
  AX: ["Статистическое бюро Аландских островов, 31 декабря 2025 г.", "Statistics Åland, 31 December 2025"],
  JE: ["Статистическая служба Джерси, конец 2024 г.", "Statistics Jersey, end of 2024"],
  GG: ["Демографический ежегодник ООН, перепись 2015 г.", "UN Demographic Yearbook, 2015 census"],
  DYB: ["Демографический ежегодник ООН, оценка на 2025 г.", "UN Demographic Yearbook, 2025 estimate"],
  WB: ["Всемирный банк, 2025 г.", "World Bank, 2025"],
  XK: ["Население — Всемирный банк, 2025 г. Площадь — Статистическое агентство Косова, 2024 г.", "Population from the World Bank, 2025. Area from the Kosovo Agency of Statistics, 2024."],
  TW: ["Данные регистрации, декабрь 2025 г.", "Population register, December 2025"],
  PN: ["ООН, данные за 2023 г.", "UN, 2023 data"],
  AU: ["Перепись Австралии 2021 г.", "Australian census, 2021"]
};
const countryRegions = {
  ...SP.CONT_RU, "South Atlantic":"Южная Атлантика", "Southern islands":"Острова Южного полушария", "Indian Ocean":"Индийский океан"
};
const countryCrossRegion = {
  RUS:["Европа и Азия","Europe and Asia"], TUR:["Европа и Азия","Europe and Asia"],
  KAZ:["Европа и Азия","Europe and Asia"], GEO:["Кавказ","Caucasus"], AZE:["Кавказ","Caucasus"],
  EGY:["Африка и Азия","Africa and Asia"], IDN:["Азия и Океания","Asia and Oceania"]
};
// Use the same names, dates and status for the lesson and the globe.
SP.countryDetails = function (code) {
  const c = SP.COUNTRIES[code];
  if (!c) return null;
  const en = SP.i18n.language === "en", j = +en;
  const capital = en ? c.capEn : c.cap;
  const admin = !c.member && !["PSX","VAT"].includes(code) || ["NRU","CHE"].includes(code);
  const title = ["ISR","PSX"].includes(code) ? ["Заявленная столица","Designated capital"][j]
    : admin ? ["Центр","Centre"][j]
    : ["ZAF","SWZ","LKA"].includes(code) ? ["Столицы","Capitals"][j] : ["Столица","Capital"][j];
  const info = countrySources[c.source]?.[j] || "";
  const number = (n, decimals = 0) => n.toLocaleString(SP.i18n.locale, { maximumFractionDigits:decimals });
  const region = countryCrossRegion[code]?.[j] || (en ? c.c : countryRegions[c.c]);
  const pop = c.pop ? number(c.pop) : "";
  const area = c.km2 ? number(c.km2,2) : "";
  const perKm = c.density ? number(c.pop / c.km2, c.pop / c.km2 < 0.1 ? 3 : 1) : "";
  return { name:mapCountryName(code), capital, title, pop, area, perKm, region, info, note:en ? c.noteEn : c.note };
};
SP.countryCard = function (code) {
  const c = SP.COUNTRIES[code], x = SP.countryDetails(code);
  const label = (ru, en) => SP.i18n.language === "en" ? en : ru;
  if (!c) return el("div", { text:label("Нет данных","No data available") });
  const fact = (k, v) => v && el("span", null, k+" ", el("b",{text:v}));
  return el("div", { class:"ccard", "data-country":code, translate:"no" },
    c.i ? el("img", { class:"flag", src:"img/flags/"+c.i+".png", alt:(["BLM","SPM","NCL","WLF"].includes(code) ? label("Символ · ","Symbol · ") : label("Флаг · ","Flag · "))+x.name }) : null,
    el("div", null,
      el("h3",{text:x.name}),
      el("div",{class:"pt-facts"},
        fact(x.title, x.capital), fact(label("Регион","Region"), x.region),
        x.area && fact(label("Площадь","Area"), "≈ "+x.area+label(" км²"," km²")),
        x.pop && fact(label("Население","Population"), "≈ "+x.pop+label(" чел."," people")),
        x.perKm && fact(label("Средняя плотность","Average density"), "≈ "+x.perKm+label(" чел./км²"," people/km²")),
        c.member ? el("span", {text:label("Член ООН","UN member")}) : null),
      x.note ? el("p", { class:"country-note",text:x.note }) : null,
      x.info ? el("div", { class:"whint",text:x.info }) : null));
};
SP.W.worldmap = function (o) {
  const en = SP.i18n.language === "en";
  const label = (ru,eng) => en ? eng : ru;
  const title = o.title || label("Политическая карта мира","Political map of the world");
  const box = SP.wbox(title);
  box.classList.add("country-atlas");
  const { P, W, H } = SP.mapProj("world", [-180,-90,180,90]);
  const svg = svgEl("svg", { viewBox:"0 0 "+W+" "+H,role:"group","aria-label":title });
  const card = el("div", { class:"winfo", "aria-live":"polite" });
  const tip = el("div", { class:"map-tip", "aria-hidden":"true" });
  const stage = el("div", { class:"map-stage world" }, svg, tip);
  const marker = svgEl("circle",{ r:6, class:"country-finder",visibility:"hidden" });
  const shapes = new Map(), paths = new Map();
  let selected = "", quiz = null, focusCode = "";
  // The detailed globe outlines retain small islands and countries missing at 1:110m.
  // Sort large rings first, so that a small enclave can still be selected.
  const projected = SP.GLOBE_COUNTRIES.map(c => {
    const rings = c.p.filter((r,i,rs) => {
      if (c.a !== "RUS") return true;
      const inPeninsula = q => q.every((v,k) => k%2 ? v>=44 && v<46.5 : v>=32 && v<37);
      return !inPeninsula(r) || !rs.some(q=>q.length>r.length && inPeninsula(q));
    });
    let size = 0;
    const d = rings.map(r => {
      let d = "", twice = 0;
      for (let i=0; i<r.length; i+=2) {
        const [x,y] = P(r[i],r[i+1]);
        d += (i ? "L" : "M")+x.toFixed(2)+" "+y.toFixed(2);
        if (i) twice += r[i-2]*r[i+1] - r[i]*r[i-1];
      }
      size += Math.abs(twice);
      return d+"Z";
    }).join("");
    return {c,d,size};
  }).sort((a,b)=>b.size-a.size);
  const codes = projected.map(t=>t.c.a).sort((a,b)=>mapCountryName(a).localeCompare(mapCountryName(b),SP.i18n.locale));
  const names = codes.map(k => {
    const c=SP.COUNTRIES[k];
    const aliases = {RUS:"Российская Федерация Russia", CHN:"КНР Китайская Народная Республика", USA:"Соединённые Штаты Америки United States of America USA",
      GBR:"Соединённое Королевство Great Britain UK", BLR:"Белоруссия", TUR:"Turkey", ARE:"ОАЭ UAE",
      PRK:"Северная Корея DPRK", KOR:"Южная Корея", ZAF:"Южно-Африканская Республика", TKM:"Туркмения", KGZ:"Киргизия", MDA:"Молдавия"};
    const words = [c.n,c.en,c.cap,c.capEn,aliases[k],k].filter(Boolean).map(norm);
    return {k,words};
  });
  const search = el("input", { type:"search",class:"gl-search",autocomplete:"off", spellcheck:"false",
    placeholder:label("Найти страну, территорию или столицу…","Search for a country, territory or capital…"),
    "aria-label":label("Поиск по названию или столице","Search by name or capital") });
  const choices = el("select",{ "aria-label":label("Страны и территории","Countries and territories"), translate:"no" });
  const setFocus = code => {
    if (focusCode) paths.get(focusCode).setAttribute("tabindex","-1");
    focusCode=code;
    paths.get(code).setAttribute("tabindex","0");
  };
  const display = code => {
    if (!paths.has(code)) return;
    if (selected) {
      paths.get(selected).classList.remove("sel");
      paths.get(selected).setAttribute("aria-pressed","false");
    }
    selected=code;
    const p = paths.get(code);
    p.classList.add("sel");
    p.setAttribute("aria-pressed","true");
    const fig=shapes.get(code);
    if (fig.size<12) {
      const [x,y]=P(...fig.c.ll);
      marker.setAttribute("cx",x);
      marker.setAttribute("cy",y);
      marker.setAttribute("visibility","visible");
    } else marker.setAttribute("visibility","hidden");
    setFocus(code);
    card.replaceChildren(SP.countryCard(code));
    choices.value=code;
  };
  const filter = () => {
    const v=norm(search.value);
    const order = x => Math.min(...x.words.map(w=>w===v?0:w.startsWith(v)?1:w.includes(v)?2:3));
    const matches = !v ? codes : names.filter(x=>order(x)<3).sort((a,b)=>order(a)-order(b)).map(x=>x.k);
    choices.replaceChildren(...matches.map(k=>el("option",{value:k,text:mapCountryName(k)})));
    choices.disabled=!matches.length;
    if (v && matches.length) display(matches[0]);
    else if (!matches.length) {
      marker.setAttribute("visibility","hidden");
      if (selected) {
        paths.get(selected).classList.remove("sel");
        paths.get(selected).setAttribute("aria-pressed","false");
      }
      selected="";
      choices.append(el("option",{text:label("Нет совпадений","No matches")}));
      card.replaceChildren(el("span",{text:label("Проверь написание или очисти поиск.","Check the spelling or clear the search.")}));
    } else if (selected) choices.value=selected;
    else display(o.start || "RUS");
  };
  const pickCountry = code => {
    if (quiz) { quiz.answer(code); return; }
    if (search.value) {search.value="";filter();}
    display(code);
  };
  search.addEventListener("input",filter);
  choices.addEventListener("change",()=>display(choices.value));
  for (const fig of projected) {
    const {c,d}=fig, info=SP.COUNTRIES[c.a];
    const p=svgEl("path", { d, class:"cty","data-code":c.a,tabindex:-1,role:"button",
      "aria-label":mapCountryName(c.a),"aria-pressed":"false",fill:SP.CONT_COL[info.c] || "#dedfe6" });
    paths.set(c.a,p);
    shapes.set(c.a,fig);
    const show = (x,y) => {
      if (quiz) return;
      tip.textContent=mapCountryName(c.a);
      tip.style.display="block";
      tip.style.left=Math.max(2,Math.min(x+10,stage.clientWidth-tip.offsetWidth-3))+"px";
      tip.style.top=Math.max(2,Math.min(y+10,stage.clientHeight-tip.offsetHeight-3))+"px";
    };
    p.addEventListener("mousemove", e=>{
      const r=stage.getBoundingClientRect();
      show(e.clientX-r.left,e.clientY-r.top);
    });
    p.addEventListener("focus",()=>{const [x,y]=P(...c.ll);show(x/W*stage.clientWidth,y/H*stage.clientHeight);});
    p.addEventListener("mouseleave", ()=>tip.style.display="none");
    p.addEventListener("blur",()=>tip.style.display="none");
    p.addEventListener("click",()=>pickCountry(c.a));
    p.addEventListener("keydown",ev=>{
      if (ev.key===" " || ev.key==="Enter") { ev.preventDefault(); if (!ev.repeat) pickCountry(c.a); return; }
      const step={ArrowLeft:-1,ArrowUp:-1,ArrowRight:1,ArrowDown:1}[ev.key];
      if (!step) return;
      ev.preventDefault();
      const code=codes[(codes.indexOf(c.a)+step+codes.length)%codes.length];
      setFocus(code);
      paths.get(code).focus({preventScroll:true});
    });
    svg.append(p);
  }
  svg.append(marker);
  const big=codes.filter(k=>SP.COUNTRIES[k].member && SP.COUNTRIES[k].km2>250000 && shapes.get(k).size>15);
  const qtext=el("div",{class:"pt-gq", "aria-live":"polite", text:label("Найди страну на карте","Find a country on the map")});
  const play=label("Играть","Play");
  const qbtn=el("button",{class:"btn small",text:play,onclick:()=>{
    if (quiz) {
      const end=quiz;
      quiz=null;
      clearTimeout(end.timer);
      for (const p of paths.values()) p.classList.remove("hint","wrong");
      qbtn.textContent=play;
      qbtn.classList.remove("primary");
      qtext.textContent=label("Игра окончена. ","Game over. ")+end.scoreText();
      search.disabled=false;
      card.hidden=false;
      filter();
      return;
    }
    qbtn.textContent=label("Закончить","Finish");
    qbtn.classList.add("primary");
    tip.style.display="none";
    search.value="";
    filter();
    if (selected) {
      paths.get(selected).classList.remove("sel");
      paths.get(selected).setAttribute("aria-pressed","false");
    }
    marker.setAttribute("visibility","hidden");
    search.disabled=choices.disabled=true;
    card.hidden=true;
    quiz={score:0,n:0,lock:false,deck:[],timer:0,
      scoreText(){return label("Счёт ","Score ")+this.score+label(" из "," of ")+this.n;},
      next(){
        if (!this.deck.length) this.deck=shuffle(big);
        this.t=this.deck.pop();
        this.lock=false;
        qtext.replaceChildren(label("Найди ","Find "), el("strong",{text:mapCountryName(this.t)})," · "+this.scoreText());
      },
      answer(a){
        if (this.lock) return;
        this.lock=true;
        const code=this.t, ok=code===a;
        this.n++;
        if (ok) this.score++;
        paths.get(code).classList.add("hint");
        if (!ok) paths.get(a).classList.add("wrong");
        qtext.textContent=(ok?label("Верно! ","Correct! "):mapCountryName(a)+label(". Верный ответ — ",". Correct answer — "))+mapCountryName(code)+" · "+this.scoreText();
        this.timer=setTimeout(()=>{
          if (quiz!==this) return;
          paths.get(code).classList.remove("hint");
          paths.get(a).classList.remove("wrong");
          this.next();
        },ok?1000:2400);
      }
    };
    quiz.next();
  }});
  const src=el("p",{class:"whint",text:label(
    "Контуры Natural Earth упрощены и не определяют правовой статус территорий. Цвет обозначает основной регион. Кружок помогает найти небольшую территорию. Площадь и население — по профилям ООН 2025 года, если не указан другой источник. Плотность рассчитана по приведённым округлённым данным.",
    "Simplified Natural Earth outlines do not define legal status. Colours indicate the main region. A ring locates small areas. Area and population come from 2025 UN profiles unless otherwise noted. Density uses the rounded figures shown.")});
  box.append(el("div",{class:"atlas-search"},search,choices),stage,
    el("div",{class:"map-legend"},Object.entries(SP.CONT_COL).map(([k,c])=>el("span",null,
      el("i",{style:{background:c}}), label(SP.CONT_RU[k],k)))),
    el("div",{class:"pt-game"},qbtn,qtext),card,src);
  filter();
  return box;
};

/* ---------- Аудиоплеер: W("player", {title, tracks:[["media/audio/x.ogg", "Название", "Автор", "описание"]]}) ---------- */
SP.lessonAudio = null;
SP.W.player = function (o) {
  const en = SP.courseText.english;
  const box = SP.wbox(o.title || (en ? "Listen · press ▶" : "Послушай · нажми ▶"));
  const list = el("div", { class: "plist" });
  const fmt = s => Number.isFinite(s) ? Math.floor(s / 60) + ":" + String(Math.floor(s % 60)).padStart(2, "0") : "0:00";
  for (const [src, t, author, d] of o.tracks) {
    const a = new Audio(), file = SP.mediaPath(src);
    const title = el("b", { html: SP.md(t) });
    const btn = el("button", { class: "pbtn", type: "button", translate: "no" });
    const bar = el("input", { class: "audio-position", type: "range", min: 0, max: 1, step: 1, value: 0, disabled: true, translate: "no" });
    const time = el("span", { class: "ptime", text: "0:00", translate: "no" });
    const info = el("div", { class: "pinfo" }, title, el("small", { html: SP.md(author || "") }), bar, d ? el("div", { class: "pdesc", html: SP.md(d) }) : null);
    const row = el("div", { class: "ptrack" }, btn, info, time);
    info.append(SP.mediaCaption(src));
    const show = playing => {
      btn.textContent = playing ? "❚❚" : "▶";
      btn.title = (playing ? (en ? "Pause" : "Пауза") : (en ? "Play" : "Слушать")) + " · " + title.textContent;
      btn.setAttribute("aria-label", btn.title);
      bar.setAttribute("aria-label", (en ? "Playback position" : "Позиция в записи") + " · " + title.textContent);
      row.classList.toggle("on", playing);
    };
    const update = () => {
      if (!(Number.isFinite(a.duration) && a.duration > 0) || a.error) return;
      bar.disabled = false;
      bar.max = Math.ceil(a.duration);
      bar.value = Math.floor(a.currentTime);
      time.textContent = fmt(a.currentTime) + " / " + fmt(a.duration);
      bar.setAttribute("aria-valuetext", time.textContent);
    };
    btn.onclick = () => {
      if (SP.lessonAudio && SP.lessonAudio !== a) SP.lessonAudio.pause();
      if (!a.paused) { a.pause(); return; }
      if (a.error) { row.classList.remove("missing"); a.load(); }
      SP.lessonAudio = a;
      a.play().catch(error => {
        if (error.name !== "AbortError" && btn.isConnected && SP.lessonAudio === a)
          SP.toast(en ? "Could not play this recording" : "Не удалось воспроизвести запись");
      });
    };
    bar.oninput = () => {
      if (a.duration) a.currentTime = Math.min(+bar.value, a.duration);
      update();
    };
    a.addEventListener("playing", () => { if (!a.paused && SP.lessonAudio === a) SP.audio.foreground(a, true); });
    a.addEventListener("play", () => show(true));
    a.addEventListener("pause", () => { SP.audio.foreground(a, false); show(false); });
    a.addEventListener("loadedmetadata", () => { update(); show(!a.paused); });
    a.addEventListener("durationchange", update);
    a.addEventListener("timeupdate", update);
    a.addEventListener("error", () => {
      SP.audio.foreground(a, false); show(false); bar.disabled = true;
      row.classList.add("missing"); time.textContent = en ? "Unavailable" : "Недоступно";
    });
    SP.onLeave(() => {
      if (!a.paused) a.pause();
      SP.audio.foreground(a, false);
      if (SP.lessonAudio === a) SP.lessonAudio = null;
    });
    show(false);
    a.preload = "metadata"; a.src = file;
    list.append(row);
  }
  box.append(list);
  return box;
};
/* ---------- Видео: W("video", {src, title, cap}) ---------- */
SP.W.video = function (o) {
  const box = SP.wbox(o.title || "Видео · нажми ▶");
  const v = el("video", { src: SP.mediaPath(o.src), controls: true, preload: "metadata", playsinline: true, class: "vid" });
  v.addEventListener("error", () => { v.replaceWith(el("div", { class: "whint", text: "Видео не найдено" })); });
  box.append(v);
  const caption = SP.mediaCaption(o.src, o.cap);
  if (caption) box.append(caption);
  return box;
};

/* ---------- Схема с кликабельными частями ----------
   W("diagram", {title, svg: "<svg>… элементы с data-p=\"ключ\" …</svg>", parts: {ключ: ["Название", "описание"]}, hint}) */
SP.W.diagram = function (o) {
  const en = SP.courseText.english;
  const box = SP.wbox(o.title || (en ? "Select a part of the diagram" : "Схема · нажимай на части"));
  const stage = el("div", { class:"diag", html:o.svg });
  const info = el("div", { class:"winfo", "aria-live":"polite",
    html:o.hint || (en ? "Select a part of the diagram." : "Нажми на любую часть схемы.") });
  const parts=$$("[data-p]",stage);
  const items=[];
  const show=k=>{
    const p=o.parts[k];
    if (!p) return;
    for (const n of parts) n.classList.toggle("dsel",n.dataset.p===k);
    for (const [id,button] of items) {
      button.classList.toggle("on",id===k);
      button.setAttribute("aria-pressed",String(id===k));
    }
    info.innerHTML="<b>"+SP.md(p[0])+"</b> — "+SP.md(p[1]);
  };
  for (const n of parts) {
    const k=n.dataset.p;
    if (!o.parts[k]) continue;
    n.classList.add("dpart");
    n.addEventListener("click", e=>{e.stopPropagation();show(k);});
    if (o.list===false) {
      n.setAttribute("role","button");
      n.setAttribute("tabindex","0");
      n.setAttribute("aria-label",stripHtml(SP.md(o.parts[k][0])));
      n.setAttribute("aria-pressed","false");
      n.addEventListener("keydown",e=>{
        if(e.key==="Enter"||e.key===" "){e.preventDefault();e.stopPropagation();show(k);}
      });
      items.push([k,n]);
    }
  }
  box.append(stage);
  if (o.list!==false) {
    const chips=el("div",{class:"dchips"});
    for(const [k,[t]] of Object.entries(o.parts)) {
      const button=el("button",{type:"button",class:"pt-lg","aria-pressed":"false",text:stripHtml(SP.md(t)),onclick:()=>show(k)});
      items.push([k,button]);
      chips.append(button);
    }
    box.append(chips);
  }
  box.append(info);
  return box;
};

/* ---------- Нейрон и нервный импульс ---------- */
SP.W.neuron = function () {
  const en = SP.courseText.english;
  const svg = `<svg translate="no" class="fig" viewBox="0 0 680 260">
    <g fill="none" stroke="#7048e8" stroke-width="5" stroke-linecap="round" data-p="dend"><path d="M110 120 L40 60 M110 120 L30 130 M110 130 L50 210 M120 100 L90 30 M125 150 L110 230 M70 90 L40 95"/></g>
    <circle cx="125" cy="128" r="38" fill="#e5dbff" stroke="#7048e8" stroke-width="4" data-p="body"/>
    <circle cx="128" cy="126" r="12" fill="#7048e8" data-p="nucleus"/>
    <path d="M163 128 C260 128 330 128 560 128" stroke="#7048e8" stroke-width="7" fill="none" data-p="axon"/>
    ${[210, 270, 330, 390, 450, 510].map(x => `<rect x="${x}" y="116" width="44" height="24" rx="12" fill="#fff3bf" stroke="#f08c00" stroke-width="2" data-p="myelin"/>`).join("")}
    <g stroke="#7048e8" stroke-width="4" fill="none" data-p="term"><path d="M560 128 L620 90 M560 128 L625 130 M560 128 L615 170"/></g>
    <g fill="#d6336c" data-p="term"><circle cx="624" cy="88" r="7"/><circle cx="630" cy="130" r="7"/><circle cx="620" cy="172" r="7"/></g>
    <circle r="9" fill="#e03131" pointer-events="none"><animateMotion dur="2.2s" repeatCount="indefinite" path="M163 128 H560"/></circle>
    <text x="250" y="200" font-family="Manrope" font-size="14" fill="#868e96">${en ? "A nerve impulse travels along the axon →" : "Нервный импульс идёт по аксону →"}</text>
  </svg>`;
  const title=en ? "Neuron · follow the red marker and select a part" : "Нейрон · проследи за красной точкой и выбери часть клетки";
  const parts=en ? {
    dend:["Dendrites","branching processes that usually **receive** signals from other cells."],
    body:["Cell body","contains the nucleus and other organelles. It helps integrate incoming signals."],
    nucleus:["Nucleus","contains most of the cell’s DNA."],
    axon:["Axon","conducts impulses towards the nerve endings. Speed depends in part on the fibre’s diameter and its insulation."],
    myelin:["Myelin sheath","layers of membrane formed by supporting cells. They insulate sections of the axon and speed up impulse conduction."],
    term:["Axon terminals","at a chemical synapse, an impulse triggers the release of **neurotransmitters**. These chemical messengers can change the activity of the next cell."]
  } : {
    dend:["Дендриты","ветвящиеся отростки, которые обычно **принимают** сигналы от других клеток."],
    body:["Тело нейрона","содержит ядро и другие органоиды. Участвует в обработке поступающих сигналов."],
    nucleus:["Ядро","содержит основную часть ДНК клетки."],
    axon:["Аксон","проводит импульсы к нервным окончаниям. Скорость зависит в том числе от толщины волокна и наличия изоляции."],
    myelin:["Миелиновая оболочка","слои мембран, которые образуют вспомогательные клетки. Оболочка изолирует участки аксона и ускоряет проведение импульсов."],
    term:["Окончания аксона","в химическом синапсе импульс вызывает выделение **медиаторов**. Эти вещества могут изменить активность следующей клетки."]
  };
  return SP.W.diagram({ title,svg,parts });
};

/* ---------- Анатомия человека: органы и системы ---------- */
SP.ORGANS = {
  brain: ["Головной мозг","Обрабатывает сигналы от органов чувств. Участвует в управлении движениями, мышлении, речи и запоминании. Его защищают кости черепа."],
  lungs: ["Лёгкие","В крошечных воздушных мешочках, альвеолах, кислород переходит из воздуха в кровь, а углекислый газ из крови в воздух. В правом лёгком обычно три доли, в левом две."],
  heart: ["Сердце","Мышечный орган размером примерно с кулак человека. Два предсердия принимают кровь, два желудочка выталкивают её в сосуды. Правый желудочек направляет кровь в лёгкие, левый — к остальным органам."],
  liver: ["Печень","Образует желчь, которая помогает переваривать жиры. Запасает глюкозу в форме гликогена и помогает перерабатывать многие вещества, поступающие с кровью."],
  stomach: ["Желудок","Мышечные стенки перемешивают пищу с желудочным соком. В кислой среде фермент пепсин начинает расщеплять белки. Затем пища небольшими порциями поступает в тонкую кишку."],
  pancreas: ["Поджелудочная железа","Выделяет пищеварительный сок в тонкую кишку. В кровь выделяет гормоны, в том числе инсулин, который помогает снижать уровень глюкозы в крови."],
  spleen: ["Селезёнка","Фильтрует кровь, помогает удалять старые и повреждённые красные клетки крови. Участвует в защите от инфекций."],
  kidneys: ["Почки","Обычно у человека две почки. Они фильтруют кровь, возвращают в неё нужные вещества и выводят с мочой продукты обмена и лишнюю воду."],
  intestine: ["Тонкая кишка","Здесь переваривается большая часть пищи. Мелкие ворсинки на стенках увеличивают поверхность всасывания. Питательные вещества поступают в кровь или лимфу."],
  colon: ["Толстая кишка","Всасывает часть оставшейся воды и солей. Здесь обитает много бактерий, которые участвуют в переработке остатков пищи. Формируется кал."],
  bladder: ["Мочевой пузырь","Сюда из почек по двум трубкам, мочеточникам, поступает моча. Пузырь накапливает её до выведения из организма."],
  trachea: ["Трахея и бронхи","При вдохе воздух идёт из гортани в трахею. Она делится на два главных бронха, по одному для каждого лёгкого. При выдохе воздух движется обратно."],
  esophagus: ["Пищевод","Мышечная трубка, ведущая из глотки в желудок. Когда мы глотаем, волна сокращений её стенки продвигает пищу вниз."],
  skull: ["Череп","Кости черепа защищают головной мозг и образуют основу лица. Подвижная нижняя челюсть помогает говорить и жевать."],
  spine: ["Позвоночник","Поддерживает тело и защищает спинной мозг. В шейном отделе обычно 7 позвонков, в грудном 12, в поясничном 5. Ниже расположены крестец и копчик."],
  ribs: ["Грудная клетка","Обычно у человека 12 пар рёбер. Вместе с грудиной и грудными позвонками они защищают сердце и лёгкие. При вдохе грудная клетка расширяется."],
  pelvis: ["Таз","Связывает позвоночник с нижними конечностями. Переносит вес верхней части тела на ноги и защищает органы таза, в том числе мочевой пузырь."],
  limbs: ["Кости конечностей","В предплечье две кости — лучевая и локтевая. В голени тоже две — большеберцовая и малоберцовая. Бедренная кость — самая длинная в теле человека."],
  arteries: ["Артерии","По ним кровь течёт от сердца. Самая крупная артерия — аорта. Лёгочные артерии несут к лёгким кровь, в которой мало кислорода. На схеме артерии обозначены красным."],
  veins: ["Вены","По ним кровь течёт к сердцу. Во многих венах ног есть клапаны, которые препятствуют обратному току крови. Синий цвет на схеме условный. Кровь в венах тоже красная."],
  cord: ["Спинной мозг","Расположен в канале позвоночника. Передаёт сигналы между головным мозгом и телом, участвует в рефлексах. Например, помогает быстро отдёрнуть руку от горячего предмета."],
  nerves: ["Нервы","Пучки нервных волокон. Одни волокна несут сигналы от кожи и других органов в головной или спинной мозг. Другие передают команды, например мышцам."],
};
SP.ORGANS_EN = {
  brain: ["Brain","Processes signals from the senses and helps control movement, thought, language and memory. The skull protects it."],
  lungs: ["Lungs","Oxygen passes from tiny air sacs called alveoli into the blood. Carbon dioxide moves the other way. The right lung normally has three lobes and the left has two."],
  heart: ["Heart","A muscular organ about the size of your fist. Two atria receive blood and two ventricles pump it out. The right ventricle sends blood to the lungs and the left to the rest of the body."],
  liver: ["Liver","Makes bile to help digest fats. It stores glucose as glycogen and processes many substances that arrive in the blood."],
  stomach: ["Stomach","Muscular walls mix food with gastric juice. In this acidic environment an enzyme called pepsin starts breaking down proteins. Food then moves into the small intestine in small amounts."],
  pancreas: ["Pancreas","Releases digestive juice into the small intestine. It also releases hormones into the blood, including insulin, which helps lower blood glucose."],
  spleen: ["Spleen","Filters blood, removes old or damaged red blood cells and helps the body fight infections."],
  kidneys: ["Kidneys","Most people have two kidneys. They filter blood, return needed substances to it and remove waste and excess water in urine."],
  intestine: ["Small intestine","This is where most digestion takes place. Tiny projections called villi provide a large surface for absorption. Nutrients pass into the blood or lymph."],
  colon: ["Large intestine","Absorbs some of the remaining water and salts. Bacteria help break down food residues here. The remaining material forms stool."],
  bladder: ["Urinary bladder","Urine reaches the bladder from the kidneys through two tubes called ureters. The bladder stores urine until it leaves the body."],
  trachea: ["Trachea and bronchi","When you breathe in, air passes through the larynx into the trachea. This divides into two main bronchi, one for each lung. Air moves back out when you exhale."],
  esophagus: ["Oesophagus","A muscular tube from the throat to the stomach. When you swallow, a wave of muscle contractions pushes food along the tube."],
  skull: ["Skull","The bones of the skull protect the brain and form the framework of the face. The lower jaw moves when we speak and chew."],
  spine: ["Spine","Supports the body and protects the spinal cord. There are usually 7 neck vertebrae, 12 in the chest region and 5 in the lower back. The sacrum and coccyx lie below them."],
  ribs: ["Rib cage","Most people have 12 pairs of ribs. Together with the breastbone and thoracic vertebrae, they help protect the heart and lungs. The rib cage expands as you breathe in."],
  pelvis: ["Pelvis","Connects the spine to the lower limbs, transfers the weight of the upper body to the legs and protects organs such as the bladder."],
  limbs: ["Limb bones","The forearm has two bones, the radius and ulna. The lower leg also has two, the tibia and fibula. The thigh bone, or femur, is the longest bone in the body."],
  arteries: ["Arteries","Carry blood away from the heart. The aorta is the largest artery. The pulmonary arteries carry oxygen-poor blood to the lungs. Arteries are shown in red on this diagram."],
  veins: ["Veins","Carry blood towards the heart. Many leg veins have valves that help prevent blood flowing backwards. Veins are blue on this diagram, but the blood inside them is red."],
  cord: ["Spinal cord","Runs inside the spinal canal. It carries signals between the brain and the body and helps control reflexes, such as pulling your hand away from a hot object."],
  nerves: ["Nerves","Bundles of nerve fibres. Some fibres carry signals from the skin and other organs to the brain or spinal cord. Others carry instructions to muscles and other tissues."],
};
SP.W.body = function (o) {
  const en = SP.courseText.english;
  const sys = en ? { organs:"Internal organs", skeleton:"Skeleton", blood:"Circulatory system", nerve:"Nervous system" } : { organs: "Внутренние органы", skeleton: "Скелет", blood: "Кровеносная система", nerve: "Нервная система" };
  const svg = `<svg class="fig body-svg" viewBox="0 0 300 560">
    <g class="silhouette" fill="#ffe8cc" stroke="#d9a066" stroke-width="2">
      <circle cx="150" cy="58" r="40"/><rect x="132" y="92" width="36" height="26" rx="8"/>
      <path d="M90 118 Q150 104 210 118 L222 300 Q150 318 78 300 Z"/>
      <path d="M90 122 L52 270 L66 276 L104 150 Z"/><path d="M210 122 L248 270 L234 276 L196 150 Z"/>
      <path d="M86 296 L104 530 L136 530 L146 316 Z"/><path d="M214 296 L196 530 L164 530 L154 316 Z"/>
    </g>
    <g class="sys organs">
      <path data-p="brain" d="M118 52 Q120 26 150 24 Q180 26 182 52 Q182 70 150 72 Q118 70 118 52Z" fill="#f783ac" stroke="#c2255c" stroke-width="2"/>
      <path data-p="esophagus" d="M154 96 V176 Q154 205 171 223" fill="none" stroke="#f08e8e" stroke-width="7" stroke-linecap="round"/>
      <path data-p="trachea" d="M144 96 V132 L127 152 M144 132 L173 152" stroke="#339bd5" fill="none" stroke-width="7" stroke-linecap="round"/>
      <path data-p="lungs" d="M112 138 Q100 170 104 210 Q122 216 138 206 L138 140 Q126 132 112 138Z M188 138 Q200 170 196 210 Q178 216 162 206 L162 140 Q174 132 188 138Z" fill="#ffc9c9" stroke="#e03131" stroke-width="2"/>
      <path data-p="heart" d="M150 168 Q140 156 132 166 Q126 178 150 198 Q170 182 166 168 Q160 156 150 168Z" fill="#e03131"/>
      <path data-p="liver" d="M100 214 Q130 206 160 216 L156 240 Q120 246 102 236Z" fill="#a0522d"/>
      <path data-p="stomach" d="M162 214 Q194 210 196 232 Q192 254 168 250 Q160 238 166 228Z" fill="#ffa94d" stroke="#e8590c"/>
      <path data-p="spleen" d="M198 222 Q206 232 200 246 Q194 240 196 228Z" fill="#9c36b5"/>
      <rect data-p="pancreas" x="134" y="250" width="44" height="10" rx="5" fill="#ffd43b"/>
      <path d="M118 258 Q129 260 132 284 L145 315 M182 258 Q171 260 168 284 L155 315" stroke="#daa47a" fill="none" stroke-width="2"/>
      <ellipse data-p="kidneys" cx="118" cy="262" rx="9" ry="15" fill="#c92a2a"/><ellipse data-p="kidneys" cx="182" cy="262" rx="9" ry="15" fill="#c92a2a"/>
      <path data-p="colon" d="M114 312 L114 270 Q150 262 186 270 L186 312" fill="none" stroke="#d9480f" stroke-width="10" stroke-linecap="round"/>
      <path data-p="intestine" d="M124 276 Q150 268 176 278 Q180 292 150 290 Q124 290 128 300 Q150 312 172 302" fill="none" stroke="#ff922b" stroke-width="7" stroke-linecap="round"/>
      <ellipse data-p="bladder" cx="150" cy="320" rx="14" ry="10" fill="#ffe066" stroke="#f59f00"/>
    </g>
    <g class="sys skeleton" fill="none" stroke="#868e96" stroke-width="5" stroke-linecap="round">
      <ellipse data-p="skull" cx="150" cy="54" rx="34" ry="38" fill="#f1f3f5" stroke-width="3"/>
      <path data-p="spine" d="M150 92 L150 300" stroke-dasharray="7 3" stroke-width="8"/>
      <g data-p="ribs" stroke-width="2.6">${Array.from({ length: 12 }, (_,i) => {
        const y=122+i*7.9, w=[22,29,35,39,42,44,45,46,46,45,40,33][i];
        return [-1,1].map(side=>`<path d="M${150+side*4} ${y} Q${150+side*w} ${y-2} ${150+side*w} ${y+13}${i<10 ? " Q"+(150+side*w)+" "+(y+18)+" "+(150+side*(i<7?3:(i-6)*9))+" "+(y+15) : ""}"/>`).join("");
      }).join("")}<path d="M150 136 V189" stroke-width="7" stroke="#667589"/></g>
      <path data-p="pelvis" d="M150 282 Q120 259 102 275 Q102 304 120 312 Q132 326 150 321 Q168 326 180 312 Q198 304 198 275 Q180 259 150 282 Z M126 304 Q138 295 142 313 Q132 315 126 304 Z M174 304 Q162 295 158 313 Q168 315 174 304 Z" fill-rule="evenodd" fill="#dee2e6" stroke-width="3"/>
      <path data-p="limbs" d="M100 127 L73 205 M68 208 L56 266 M76 210 L64 268 M200 127 L227 205 M232 208 L244 266 M224 210 L236 268 M120 310 L116 420 M111 426 L115 524 M121 426 L125 524 M180 310 L184 420 M179 426 L175 524 M189 426 L185 524"/>
    </g>
    <g class="sys blood" fill="none" stroke-width="4" stroke-linecap="round">
      <path data-p="heart" d="M150 168 Q140 156 132 166 Q126 178 150 198 Q170 182 166 168 Q160 156 150 168Z" fill="#e03131" stroke="none"/>
      <path data-p="arteries" stroke="#e03131" d="M154 170 Q160 120 150 100 L150 70 M150 140 L104 140 L72 220 L62 268 M150 140 L196 140 L228 220 L238 268 M156 196 L156 300 L120 330 L114 520 M156 300 L182 330 L188 520"/>
      <path data-p="veins" stroke="#1c7ed6" d="M146 172 Q138 120 146 100 L146 70 M146 148 L110 150 L80 224 M146 148 L190 150 L220 224 M144 196 L144 300 L126 334 L122 520 M144 300 L176 334 L180 520"/>
    </g>
    <g class="sys nerve" fill="none" stroke-linecap="round">
      <path data-p="brain" d="M118 52 Q120 26 150 24 Q180 26 182 52 Q182 70 150 72 Q118 70 118 52Z" fill="#ffd43b" stroke="#f08c00" stroke-width="2"/>
      <path data-p="cord" d="M150 72 L150 238" stroke="#f08c00" stroke-width="7"/>
      <path data-p="nerves" stroke="#fab005" stroke-width="2.5" d="M150 120 L100 130 L70 214 L58 270 M150 120 L200 130 L230 214 L242 270 M150 180 L112 200 M150 180 L188 200 M150 220 L110 236 M150 220 L190 236 M150 230 L143 285 L118 340 L112 524 M150 230 L157 285 L182 340 L188 524"/>
    </g>
  </svg>`;
  const box = SP.wbox(o?.title || (en ? "Human body · Explore the systems" : "Тело человека · изучи системы органов"));
  const stage = el("div", { class:"body-stage", html:svg });
  const info = el("div", { class:"winfo", role:"status", translate:"no" });
  const btns = el("div", { class:"map-stages", translate:"no" });
  const list = el("div", { class:"dchips", translate:"no" });
  const tables = en ? SP.ORGANS_EN : SP.ORGANS;
  const labels = el("div", { class:"whint", text: en
    ? "Simplified front view. The person’s left is on your right. Only selected structures are shown, with some parts separated for clarity."
    : "Упрощённая схема, вид спереди. Слева у человека — справа от тебя. Здесь показаны основные органы. Для наглядности некоторые из них раздвинуты." });
  const choose = id => {
    const [name, detail] = tables[id];
    for (const n of $$("[data-p]", stage)) n.classList.toggle("dsel", n.dataset.p === id);
    for (const b of $$("button", list)) b.setAttribute("aria-pressed", String(b.dataset.id === id));
    info.replaceChildren(el("b", {text:name}), " — "+detail);
  };
  const set = k => {
    const ids = new Set();
    for (const g of $$(".sys", stage)) {
      const current = g.classList.contains(k);
      g.style.display = current ? "" : "none";
      for (const n of $$("[data-p]", g)) {
        n.classList.remove("dsel");
        if (current) ids.add(n.dataset.p);
      }
    }
    for (const b of $$("button", btns)) {
      b.setAttribute("aria-pressed", String(b.dataset.k===k));
      b.classList.toggle("primary", b.dataset.k===k);
    }
    info.textContent = en ? "Select a structure on the diagram or choose its name below." : "Нажми на часть схемы или выбери её название в списке.";
    list.replaceChildren(...[...ids].map(id=>el("button", { class:"pt-lg", "data-id":id, "aria-pressed":"false", text:tables[id][0], onclick:()=>choose(id) })));
  };
  Object.entries(sys).forEach(([k, t]) => btns.append(el("button", { class:"btn small", "data-k":k, text:t, onclick:()=>set(k) })));
  for (const n of $$("[data-p]", stage)) {
    n.classList.add("dpart");
    n.addEventListener("click", () => choose(n.dataset.p));
  }
  box.append(btns, el("div", { class:"body-wrap" }, stage, el("div", null, info, list, labels)));
  set(sys[o?.start] ? o.start : "organs");
  return box;
};

/* ---------- Калькулятор формулы: подставь числа и посмотри результат ----------
   W("calc", { title, f: "s / t", out: ["v", "скорость", "м/с"], inputs: [["s", "путь", "м", 100], ["t", "время", "с", 20]], digits: 2 }) */
// Terminating decimals can give a false sign near a repeated root (0.1, 0.6, 0.9).
// Multiply scaled integer coefficients before converting the difference back.
function schoolIntegerScale({a,b,c}) {
  const values=[a,b,c].map(value=>{
    const [digits,exponent="0"]=String(value).split("e");
    const [whole,part=""]=digits.split(".");
    return [BigInt(whole+part),Number(exponent)-part.length];
  });
  const min=Math.min(...values.map(v=>v[1]));
  return [min,...values.map(([value,power])=>value*10n**BigInt(power-min))];
}
function schoolTriangleArea(v){
  const [p,a,b,c]=schoolIntegerScale(v), twice=a+b+c;
  const u=twice-2n*a, w=twice-2n*b, h=twice-2n*c;
  if(u<=0n||w<=0n||h<=0n)return NaN;
  // Heron's formula times 16. Even 0.1, 0.2, 0.3 must be rejected as collinear.
  const product=twice*u*w*h;
  const exact=String(product);
  let exponent=4*p+exact.length-1;
  const shift=Math.abs(exponent%2);
  exponent-=shift;
  const mantissa=Number(exact[0]+"."+exact.slice(1,17))*10**shift;
  return Math.sqrt(mantissa)/4*10**(exponent/2)||NaN;
}
function schoolDiscriminant(v) {
  const [min,A,B,C]=schoolIntegerScale(v);
  const exact=B*B-4n*A*C;
  const result=Number(String(exact)+"e"+(2*min));
  return result===0 && exact!==0n ? NaN : result;
}
function schoolLargerRoot(coefficients) {
  const {a,b,c}=coefficients;
  const d=schoolDiscriminant(coefficients);
  if(d===0)return -b/a/2;
  const s=Math.sign(a)*Math.sqrt(d);
  // Rationalise the numerator if subtracting nearly equal terms.
  if(b!==0 && Math.sign(b)===Math.sign(a))return -c/(b/2+s/2);
  return (s/2-b/2)/a;
}
// Each expression belongs to a worked problem. Reject invalid quantities
// before evaluation so an empty field or an impossible model has no result.
SP.calculatorCheck = function (o, v) {
  const values = Object.values(v);
  if (!values.every(Number.isFinite)) return ["Заполни все поля числами.", "Enter a number in every field."];
  const pos = keys => keys.split(" ").every(k => v[k] > 0);
  const nonneg = keys => keys.split(" ").every(k => v[k] >= 0);
  const whole = n => Number.isSafeInteger(n) && n >= 0;
  const f = o.f.replace(/\s/g,"");
  if (o.costPerItem) {
    const cents = x => Math.round(x*100);
    if (![v.p,v.fc,v.vc].every(x=>Number.isSafeInteger(cents(x)) && Math.abs(100*x-cents(x))<1e-7) ||
        !Number.isSafeInteger(cents(v.p)*v.q) || !Number.isSafeInteger(cents(v.vc)*v.q+cents(v.fc)) || !whole(v.q))
      return ["Укажи целое число товаров и суммы в рублях с точностью до копейки. Проверь размер сумм.",
        "Enter a whole item count and amounts in roubles to at most two decimal places. Check the size of the amounts."];
  }
  if (o.basket && (!whole(v.n) || v.i<=-100 || v.p<=0))
    return ["Введи положительную стоимость, изменение больше −100 % и целое число полных лет от нуля.",
      "Enter a positive cost, a change above −100% and a whole number of years, starting at zero."];
  if (o.fullYears && (!whole(v.n) || v.p < 0))
    return ["В этой модели ставка неотрицательна. Укажи целое число полных лет от нуля.", "Use a non-negative rate and a whole number of years, starting at zero."];
  if (f === "b*b-4*a*c" && !v.a)
    return ["При a = 0 уравнение уже не квадратное.", "When a = 0 the equation is no longer quadratic."];
  if (f.includes("sign(a)")) {
    if (!v.a) return ["При a = 0 уравнение уже не квадратное.", "When a = 0 the equation is no longer quadratic."];
    if (schoolDiscriminant(v) < 0) return ["D < 0. Действительных корней нет.", "D < 0. There are no real roots."];
  }
  if (f === "m/n" && !(whole(v.m) && whole(v.n) && v.n>0 && v.m<=v.n))
    return ["Числа исходов целые, 0 ≤ m ≤ n, n > 0.", "Use whole counts with 0 ≤ m ≤ n and n > 0."];
  if (f === "180*(n-2)/n" && !(whole(v.n) && v.n>=3))
    return ["У многоугольника хотя бы три стороны. Введи целое число.", "A polygon needs at least three sides. Enter a whole number."];
  if (f.startsWith("sqrt(((a+b+c)") && !(pos("a b c") && schoolTriangleArea(v)>0))
    return ["Сумма любых двух сторон должна превышать третью.", "Any two sides must add up to more than the third."];
  if (f.includes("cos(A") && !(pos("b c A") && v.A<180))
    return ["Нужны положительные стороны и угол между 0° и 180°.", "Use positive lengths and an angle strictly between 0° and 180°."];
  if (f === "(T1-T2)/T1*100" && !(v.T1>=v.T2 && v.T2>0))
    return ["Проверь температуры в кельвинах. T₁ ≥ T₂ > 0.", "Check temperatures in kelvin. T₁ ≥ T₂ > 0."];
  if (f === "b*c/a" && !(v.a && v.b && v.c))
    return ["Для единственного решения пропорции a, b и c должны быть отличны от нуля.", "For one solution to this proportion, a, b and c must all be non-zero."];
  if (f === "c*m*(t2-t1)" && Math.min(v.t1,v.t2)<=-273.15)
    return ["В этой модели обе температуры должны быть выше абсолютного нуля (−273,15 °C).",
      "In this model both temperatures must be above absolute zero (−273.15 °C)."];
  if (f === "A/Q*100" && !(v.A>=0 && v.A<v.Q))
    return ["В тепловом двигателе за цикл 0 ≤ A < Q. Часть подведённой теплоты передаётся холодильнику.",
      "For a heat engine over one cycle, 0 ≤ A < Q. Some heat must go to the cold reservoir."];
  const ratios = {"mp/mt*100":[v.mp,v.mt],"mv/mr*100":[v.mv,v.mr],"n*Ar/Mr*100":[v.n*v.Ar,v.Mr]};
  if (Object.hasOwn(ratios, f)) {
    const [part,total] = ratios[f];
    if (!(total>0 && part>=0 && part<=total*(1+1e-14)))
      return ["Целое должно быть положительным, а доля лежать от 0 до 100 %.", "Use a positive total and a fraction between 0% and 100%."];
  }
  if (f === "(220-age)*z/100" && !(whole(v.age) && v.age>=18 && v.age<=100 && v.z>0 && v.z<=100))
    return ["Для этого примера укажи возраст взрослого в полных годах от 18 до 100 и долю больше 0 и не выше 100 %.", "For this example, use whole ages from 18 to 100 and a percentage above 0 and at most 100."];
  if (f === "(4*(p1+p2+p3)-200)/10" && !pos("p1 p2 p3"))
    return ["Для учебного протокола нужны три положительных числа ударов.", "Enter three positive beat counts for the sample record."];
  if (f === "90-abs(phi-delta)" && (Math.abs(v.phi)>90 || Math.abs(v.delta)>23.5))
    return ["Широта от −90° до 90°, склонение Солнца примерно от −23,5° до 23,5°.", "Latitude ranges from −90° to 90° and solar declination from about −23.5° to 23.5°."];
  if (f === "pop/s" && !whole(v.pop))
    return ["Введи целое неотрицательное число жителей.", "Enter a non-negative whole number of residents."];
  const dimensions = {
    "a*b":"a b", "a*b*c/1000":"a b c", "PI*r*r":"r", "PI*r*r*h":"r h", "4/3*PI*r**3":"r",
    "PI*r*r*h/3":"r h", "rho*V":"rho V", "m/(h*h)":"m h", "nu*8.31*T/V":"nu T V",
    "p1*V1/V2":"p1 V1 V2", "F1*S2/S1":"S1 S2", "s/t":"t", "U/R":"R", "v/nu":"nu",
    "cm*M/100000":"M", "pop/s":"s", "m*g*h/t":"m g t", "m/M":"M", "c*m*(t2-t1)":"c m",
    "(m1*v1+m2*v2)/(m1+m2)":"m1 m2", "mu*m*g":"m g", "(F-mu*m*g)/m":"m g", "rho*g*h":"rho g",
    "n*Ar/Mr*100":"n Ar Mr", "w*h*i/8/1024":"w h i"
  };
  if (Object.hasOwn(dimensions,f) && !pos(dimensions[f]))
    return [( "Положительные значения нужны для " + dimensions[f] + "." ), "Enter positive values for " + dimensions[f] + "."];
  const limits = {
    "s/t":"s", "v*t":"v t", "c*n":"c n", "n*v":"n v", "d-r":"d r", "p*q-(fc+vc*q)":"p q fc vc",
    "p*pow(1+i/100,n)":"p n", "a*pow(1+p/100,n)":"a n", "P/1000*t*c":"P t c", "cm*M/100000":"cm",
    "pop/s":"pop", "t0-6*h":"h", "m*g*h/t":"h", "m/M":"m", "v/nu":"v", "mu*m*g":"mu",
    "(F-mu*m*g)/m":"F mu", "rho*g*h":"h", "F1*S2/S1":"F1", "m*pow(10,k)":"m k","z*(1-n/100)":"z n"
  };
  if (Object.hasOwn(limits,f) && !nonneg(limits[f]))
    return ["В этой задаче отрицательные значения недопустимы для " + limits[f] + ".", "This model requires non-negative values for " + limits[f] + "."];
  if (o.byItem && !(whole(v.n) && Number.isSafeInteger(Math.round(v.c*100)) &&
    Math.abs(v.c*100-Math.round(v.c*100))<1e-7 && Number.isSafeInteger(Math.round(v.c*100)*v.n)))
    return ["Введи целое число предметов. Цену укажи в рублях с точностью до копейки.", "Enter a whole item count and a price in roubles with at most two decimal places."];
  const counts = {"w*h*i/8/1024":"w h i","m*pow(10,k)":"k","n*v":"n","n*Ar/Mr*100":"n","p*q-(fc+vc*q)":"q","(4*(p1+p2+p3)-200)/10":"p1 p2 p3"};
  if (Object.hasOwn(counts,f) && !counts[f].split(" ").every(k=>whole(v[k])))
    return ["Количество задаётся целыми неотрицательными числами.", "Use non-negative whole numbers for counts."];
  if ((f === "z*(1-n/100)" && v.n>100) || (f === "a*pow(1+p/100,n)" && v.p < -100) || (f === "p*pow(1+i/100,n)" && v.i < -100))
    return ["Проверь процентную ставку.", "Check the percentage rate."];
  return null;
};
SP.W.calc = function (o) {
  const box = SP.wbox(o.title || "Калькулятор формулы · меняй числа");
  const [outKey, outName, outUnit] = o.out;
  const en = SP.i18n.language === "en";
  const displayKey = key => o.symbols?.[key] ?? (en && Object.hasOwn(calculatorSymbols, key) ? calculatorSymbols[key] : key);
  if (o.guide) box.append(el("p", { class: "calc-guide", html: SP.md(o.guide[en ? 1 : 0]) }));
  const readable = {
    "w*h*i/8/1024":"w · h · i / (8 · 1024)", "z*(1-n/100)":"z · (1 − n/100)",
    "rho*g*h":"ρ · g · h", "m*g*h/t":"m · g · h / t", "c*m*(t2-t1)":"c · m · (t₂ − t₁)",
    "v / nu":"v / ν", "n*Ar/Mr*100":"n · Aᵣ / Mᵣ · 100 %", "mv / mr * 100":"mᵥ / mᵣ · 100 %"
  };
  const equation = (en && calculatorExpressions[o.show]) || o.show || readable[o.f] || o.f;
  const rightSide = equation.startsWith(outKey + " = ") ? equation.slice(outKey.length + 3) : equation;
  const vals = {};
  const res = el("div", { class: "calc-res", role:"status", translate:"no" });
  const grid = el("div", { class: "calc-grid" });
  const upd = () => {
    try {
      const invalid = SP.calculatorCheck(o,vals);
      if (invalid) {
        res.textContent = invalid[en ? 1 : 0];
        return;
      }
      const fn = new Function(...Object.keys(vals), "with (Math) { return (" + o.f + "); }");
      const f=o.f.replace(/\s/g,"");
      const v = o.costPerItem ? ((Math.round(vals.p*100)-Math.round(vals.vc*100))*vals.q-Math.round(vals.fc*100))/100 :
        o.byItem ? Math.round(vals.c*100)*vals.n/100 :
        f.startsWith("sqrt(((a+b+c)") ? schoolTriangleArea(vals) :
        f==="sqrt(b*b+c*c-2*b*c*cos(A*PI/180))" ?
          Math.hypot(vals.b-vals.c,2*Math.sqrt(vals.b)*Math.sqrt(vals.c)*Math.sin(vals.A*Math.PI/360)) :
        f==="b*b-4*a*c" ? schoolDiscriminant(vals) :
        f==="(-b+sign(a)*sqrt(b*b-4*a*c))/(2*a)" ? schoolLargerRoot(vals) : fn(...Object.values(vals));
      if (!Number.isFinite(v) || (o.basket && v===0)) {
        res.textContent = en ? "Check the input range and denominator." : "Проверь диапазон чисел и знаменатель.";
        return;
      }
      const digits = f==="w*h*i/8/1024" ? 13 : (o.digits ?? 3);
      const rounded = Number(v.toFixed(digits));
      if ((f==="A/Q*100" || f==="(T1-T2)/T1*100") && rounded>=100) {
        res.textContent = en ? "η < 100%. The difference is too small to show at this precision." :
          "η < 100 %. При выбранном округлении разница не видна.";
        return;
      }
      const small = rounded === 0 && v !== 0;
      const r = small ? v.toLocaleString(SP.i18n.locale,{notation:"scientific",maximumSignificantDigits:4}) :
        rounded.toLocaleString(SP.i18n.locale,{maximumFractionDigits:digits});
      res.replaceChildren(el("span", { class: "fs", text: displayKey(outKey), translate: "no" }),
        Math.abs(rounded - v) <= Math.abs(v) * 1e-14 ? " = " : " ≈ ", el("b", { text: r }), " ", el("span", { text: SP.measurements.unit(outUnit), translate: "no" }),
        " ", el("small", null, "(", el("span", { text: SP.i18n.translate(outName) }), ")"));
      if(o.circumference){
        const length=2*Math.PI*vals.r;
        const text=length.toLocaleString(SP.i18n.locale,length<.005?
          {notation:"scientific",maximumSignificantDigits:4}:{maximumFractionDigits:2});
        res.append(el("br"),el("span",{class:"fs",text:"C = 2πR ≈ "}),el("b",{text:text}),
          el("small",{text:en?" (circumference)":" (длина окружности)"}));
      }
    } catch (e) { res.textContent = en ? "Check the numbers." : "Проверь числа."; }
  };
  for (const [k, name, unit, def] of o.inputs) {
    vals[k] = def;
    const price=o.byItem&&k==="c" || o.costPerItem&&k!=="q";
    const inp=el("input",{
      type:price?"text":"number",inputmode:"decimal",value:def,step:"any",class:"inp calc-inp",
      oninput:()=>{
        const raw=inp.value.trim();
        vals[k]=price ? (/^(?:\d+(?:[.,]\d+)?|[.,]\d+)$/.test(raw)?Number(raw.replace(",",".")):NaN) : inp.valueAsNumber;
        upd();
      }
    });
    grid.append(el("label", { class: "calc-row" }, el("span", { class: "fs", text: displayKey(k), translate: "no" }),
      el("span", { class: "calc-n", text: name }), inp,
      el("span", { class: "calc-u", text: SP.measurements.unit(unit), translate: "no" })));
  }
  box.append(el("div", { class: "calc-f", text: `${displayKey(outKey)} = ${rightSide}`, translate: "no" }), grid, res);
  upd();
  return box;
};
/** Разобранная задача: SOLVE("условие", [["Дано", "…"], ["Найти", "…"], ["Решение", "…"], ["Ответ", "…"]]) */
// Both the interactive solution and its print-style notes accept plain steps
// as well as [heading, explanation] pairs. Never destructure a string.
SP.solutionSteps = steps => steps.map((step, i) => Array.isArray(step) ? step :
  [(SP.courseText.english ? "Step " : "Шаг ") + (i + 1), step]);
SP.W.solve = function (o) {
  const box = SP.wbox(o.title || "Разбор задачи");
  box.classList.add("solve");
  box.append(el("div", { class: "sv-q", html: SP.md(o.q) }));
  if(o.choices) box.append(SP.higher.alternatives(o.choices));
  const steps = el("div", { class: "sv-steps" });
  SP.solutionSteps(o.steps).forEach(([h, t], i) => steps.append(el("div", { class: "sv-step", style: { display: i ? "none" : "" } }, el("b", { text: SP.i18n.translate(h) }), el("div", { html: SP.md(t).replace(/\n/g, "<br>") }))));
  let k = 1;
  const btn = el("button", { class: "btn small", text: "Показать следующий шаг ▸", onclick: () => {
    const all = steps.children; if (k < all.length) all[k++].style.display = "";
    if (k >= all.length) btn.remove();
  } });
  box.append(steps, o.steps.length > 1 ? btn : null);
  return box;
};
/* Помощники для файлов контента */
const SOLVE = (q, steps, title) => W("solve", { q, steps, title });
const CALC = (o) => W("calc", o);
const VIDEO = (src, title, cap) => W("video", { src, title, cap });
const PLAYER = (tracks, title) => W("player", { tracks, title });
const DIAGRAM = (o) => W("diagram", o);
