/* ==========================================================================
   Spectrum 1.2: подсказки к формулам, кликабельные схемы, карта мира со странами,
   аудиоплеер, видео, интерактивные схемы-диаграммы, нейрон, анатомия человека.
   ========================================================================== */
"use strict";

const measurementUnits = {
  "м": "m", "м/с": "m/s", "м/с²": "m/s²", "м²": "m²", "м³": "m³", "см": "cm", "см²": "cm²", "см³": "cm³",
  "мм": "mm", "дм": "dm", "дм²": "dm²", "дм³": "dm³", "км": "km", "км/ч": "km/h", "км²": "km²", "км³": "km³", "л": "L", "мл": "mL",
  "с": "s", "мин": "min", "ч": "h", "сут": "d", "лет": "years", "К": "K", "°С": "°C", "а": "a", "га": "ha", "т": "t", "ц": "q",
  "г": "g", "кг": "kg", "кг/м²": "kg/m²", "кг/м³": "kg/m³", "моль": "mol", "л/моль": "L/mol",
  "г/моль": "g/mol", "кг/моль": "kg/mol", "1/моль": "mol⁻¹",
  "Н": "N", "Н/м": "N/m", "Н/кг": "N/kg", "Н·м": "N·m", "Н·м²/кг²": "N·m²/kg²", "Па": "Pa",
  "Дж": "J", "кДж": "kJ", "Дж/кг": "J/kg", "Дж·с": "J·s", "Дж/(кг·°C)": "J/(kg·°C)",
  "Вт": "W", "кВт": "kW", "кВт·ч": "kWh", "А": "A", "В": "V", "Ом": "Ω", "Кл": "C", "Тл": "T", "Ф": "F",
  "Гц": "Hz", "дптр": "D", "мм рт. ст.": "mmHg", "Дж/К": "J/K", "Дж/(моль·К)": "J/(mol·K)", "Н/Кл": "N/C", "В/м": "V/m",
  "бит": "bit", "бит/с": "bit/s", "Кбайт": "KiB", "пикс.": "px", "байт": "bytes", "тыс. км": "thousand km", "млн км": "million km",
  "ед²": "square units", "ед³": "cubic units", "шт.": "items", "чел.": "people", "чел./км²": "people/km²",
  "р.": "RUB", "руб.": "RUB", "р./кВт·ч": "RUB/kWh", "уд": "beats", "уд/мин": "bpm", "раз": "×",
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
    const bind = (node, text) => {
      if (node.__fx || !looksFormula(text)) return;
      const toks = SP.formulas.tokens(text.split(/[,;—|]/).filter(looksFormula).join(" | "), dict);
      if (!toks.length) return;
      node.__fx = 1;
      node.classList.add("fx");
      node.title = "Нажми, чтобы увидеть, что означают буквы";
      node.addEventListener("click", e => { e.stopPropagation(); SP.formulas.pop(node, toks, dict); });
    };
    for (const tr of $$("table.t tbody tr", root)) bind(tr, [...tr.cells].map(c => c.textContent).join(" | "));
    for (const m of $$(".math, .bigtext, .tl", root)) bind(m, m.textContent);
  },
  pop(node, toks, dict) {
    $$(".gpop").forEach(p => p.remove());
    const r = node.getBoundingClientRect();
    const pop = el("div", { class: "gpop fpop" }, el("b", { text: "Что означают буквы" }),
      el("table", null, toks.map(k => el("tr", null,
        el("td", { class: "fs", text: k, translate: "no" }),
        el("td", { text: dict[k][0] }),
        el("td", { class: "fu", text: SP.measurements.unit(dict[k][1]), translate: "no" })))));
    document.body.append(pop);
    const pw = pop.offsetWidth, ph = pop.offsetHeight;
    pop.style.left = clamp(r.left + 20, 10, innerWidth - pw - 10) + "px";
    pop.style.top = (r.bottom + 8 + ph < innerHeight ? r.bottom + 8 : Math.max(10, r.top - ph - 8)) + "px";
  },
};

/* ---------- Дерево-схема: узлы с пояснением ----------
   TREE({t, d?, c:[{t, d?, c}]}) — d: пояснение. Если d нет, ищется термин в словаре. */
SP.W.tree = function (o) {
  const lookup = t => {
    const s = stripHtml(SP.md(t)).toLowerCase().replace(/ё/g, "е");
    const g = SP.GLOSS && SP.GLOSS.find(g => g.re.test(" " + s) && s.length < 40);
    return g ? `<b>${g.t}</b> — ${g.d}` : "";
  };
  let any = false;
  const node = n => {
    const label = SP.i18n.language === "en" && n.en ? n.en : n.t;
    const info = n.d ? SP.md(n.d) : lookup(n.t);
    if (info) any = true;
    const span = el("span", { class: "tn" + (info ? " tn-info" : ""), html: SP.md(label) });
    if (info) span.addEventListener("click", e => {
      e.stopPropagation(); $$(".tn.sel", box).forEach(x => x.classList.remove("sel")); span.classList.add("sel");
      infoBox.innerHTML = `<b>${SP.md(label)}</b>: ` + info.replace(/^<b>[^<]*<\/b> — /, "");
    });
    const leaves = n.c && (n.col || n.c.length > 2) && n.c.every(x => !x.c || !x.c.length);   // col: true — листья столбиком и при двух
    return el("li", null, span, n.c && n.c.length ? el("ul", { class: leaves ? "col" : null }, n.c.map(node)) : null);
  };
  const infoBox = el("div", { class: "winfo", html: "Нажимай на блоки с синей точкой — появится объяснение." });
  const box = SP.wbox(o.title || null, el("div", { class: "tree" }, el("ul", null, node(o.root))));
  if (any) box.append(infoBox);
  return box;
};

/* ---------- Карта мира: страны, флаги, столицы ---------- */
SP.CONT_RU = { "Europe": "Европа", "Asia": "Азия", "Africa": "Африка", "North America": "Северная Америка", "South America": "Южная Америка", "Oceania": "Австралия и Океания", "Antarctica": "Антарктида", "Seven seas (open ocean)": "острова в океане" };
SP.CONT_COL = { "Europe": "#a5d8ff", "Asia": "#ffd8a8", "Africa": "#ffec99", "North America": "#b2f2bb", "South America": "#d0bfff", "Oceania": "#fcc2d7", "Antarctica": "#e9ecef" };
const mapCapitalsEnglish = {
  ZWE: "Harare", ZMB: "Lusaka", YEM: "Sana’a", VNM: "Hanoi", VEN: "Caracas",
  VAT: "Vatican City", VUT: "Port Vila", UZB: "Tashkent", URY: "Montevideo", FSM: "Palikir",
  MHL: "Majuro", USA: "Washington, D.C.", BMU: "Hamilton", GBR: "London", ARE: "Abu Dhabi",
  UKR: "Kyiv", UGA: "Kampala", TKM: "Ashgabat", TUR: "Ankara", TUN: "Tunis",
  TTO: "Port of Spain", TON: "Nukuʻalofa", TGO: "Lomé", TLS: "Dili", THA: "Bangkok",
  TZA: "Dar es Salaam", TJK: "Dushanbe", TWN: "Taipei", SYR: "Damascus", CHE: "Bern",
  SWE: "Stockholm", SWZ: "Mbabane", SUR: "Paramaribo", SDN: "Khartoum", LKA: "Colombo",
  ESP: "Madrid", KOR: "Seoul", ZAF: "Bloemfontein", SOM: "Mogadishu", SOL: "Hargeisa",
  SLB: "Honiara", SVK: "Bratislava", SVN: "Ljubljana", SGP: "Singapore", SLE: "Freetown",
  SYC: "Victoria", SRB: "Belgrade", SEN: "Dakar", SAU: "Riyadh", STP: "São Tomé",
  SMR: "San Marino", WSM: "Apia", VCT: "Kingstown", LCA: "Castries", KNA: "Basseterre",
  RWA: "Kigali", RUS: "Moscow", ROU: "Bucharest", QAT: "Doha", PRT: "Lisbon",
  POL: "Warsaw", PHL: "Manila", PER: "Lima", PRY: "Asunción", PNG: "Port Moresby",
  PAN: "Panama City", PLW: "Melekeok", PAK: "Islamabad", OMN: "Muscat", NOR: "Oslo",
  PRK: "Pyongyang", NGA: "Abuja", NER: "Niamey", NIC: "Managua", NZL: "Wellington",
  NLD: "Amsterdam", NPL: "Kathmandu", NAM: "Windhoek", MOZ: "Maputo", MAR: "Rabat",
  MNE: "Podgorica", MNG: "Ulaanbaatar", MDA: "Chișinău", MCO: "Monaco", MEX: "Mexico City",
  MUS: "Port Louis", MRT: "Nouakchott", MLT: "Valletta", MLI: "Bamako", MDV: "Malé",
  MYS: "Kuala Lumpur", MWI: "Lilongwe", MDG: "Antananarivo", MKD: "Skopje", LUX: "Luxembourg",
  LTU: "Vilnius", LIE: "Vaduz", LBY: "Tripoli", LBR: "Monrovia", LSO: "Maseru",
  LBN: "Beirut", LVA: "Riga", LAO: "Vientiane", KGZ: "Bishkek", KWT: "Kuwait City",
  KOS: "Pristina", KIR: "South Tarawa", KEN: "Nairobi", KAZ: "Nur-Sultan", JOR: "Amman",
  JPN: "Tokyo", JAM: "Kingston", ITA: "Rome", ISR: "Jerusalem", IRL: "Dublin",
  IRQ: "Baghdad", IRN: "Tehran", IDN: "Jakarta", IND: "New Delhi", ISL: "Reykjavík",
  HUN: "Budapest", HND: "Tegucigalpa", HTI: "Port-au-Prince", GUY: "Georgetown", GNB: "Bissau",
  GIN: "Conakry", GTM: "Guatemala City", GRD: "St. George’s", GRC: "Athens", GHA: "Accra",
  DEU: "Berlin", GEO: "Tbilisi", GMB: "Banjul", GAB: "Libreville", FRA: "Paris",
  FIN: "Helsinki", FJI: "Suva", ETH: "Addis Ababa", EST: "Tallinn", ERI: "Asmara",
  GNQ: "Malabo", SLV: "San Salvador", EGY: "Cairo", ECU: "Quito", DOM: "Santo Domingo",
  DMA: "Roseau", DJI: "Djibouti", DNK: "Copenhagen", CZE: "Prague", CYP: "Nicosia",
  CUB: "Havana", HRV: "Zagreb", CIV: "Yamoussoukro", CRI: "San José", COD: "Kinshasa",
  COG: "Brazzaville", COM: "Moroni", COL: "Bogotá", CHN: "Beijing", CHL: "Santiago",
  TCD: "N’Djamena", CAF: "Bangui", CPV: "Praia", CAN: "Ottawa", CMR: "Yaoundé",
  KHM: "Phnom Penh", MMR: "Naypyidaw", BDI: "Bujumbura", BFA: "Ouagadougou", BGR: "Sofia",
  BRN: "Bandar Seri Begawan", BRA: "Brasília", BWA: "Gaborone", BIH: "Sarajevo", BOL: "Sucre",
  BTN: "Thimphu", BEN: "Cotonou", BLZ: "Belmopan", BEL: "Brussels", BLR: "Minsk",
  BRB: "Bridgetown", BGD: "Dhaka", BHR: "Manama", BHS: "Nassau", AZE: "Baku",
  AUT: "Vienna", AUS: "Canberra", ARM: "Yerevan", ARG: "Buenos Aires", ATG: "St. John’s",
  AGO: "Luanda", AND: "Andorra la Vella", DZA: "Algiers", ALB: "Tirana", AFG: "Kabul",
  TUV: "Funafuti"
};
function mapCountryName(code) {
  const country = SP.COUNTRIES[code];
  return (SP.i18n.language === "en" ? country?.en : country?.n) || code;
}
SP.fmtNum = n => Math.round(n).toLocaleString(SP.i18n.locale);
SP.countryCard = function (code) {
  const c = SP.COUNTRIES[code];
  if (!c) return el("div", { text: "Нет данных" });
  const english = SP.i18n.language === "en";
  const label = (ru, en) => english ? en : ru;
  const capital = english ? mapCapitalsEnglish[code] : c.cap;
  const pop = c.pop >= 1e6
    ? (c.pop / 1e6).toLocaleString(SP.i18n.locale, { maximumFractionDigits: 1 }) + label(" млн чел.", " million")
    : SP.fmtNum(c.pop) + label(" чел.", " people");
  const estimate = code === "RUS" ? label("Росстат, на 1 января 2024 г.", "Rosstat, 1 January 2024") : label("оценка 2019 г.", "2019 estimate");
  const continent = ["RUS", "KAZ", "TUR", "AZE", "GEO"].includes(code)
    ? label("Европа и Азия", "Europe and Asia")
    : label(SP.CONT_RU[c.c] || c.c, c.c);
  return el("div", { class: "ccard" },
    c.i ? el("img", { class: "flag", src: `img/flags/${c.i}.png`, alt: "флаг", onerror: e => e.target.remove() }) : null,
    el("div", null, el("h3", { text: mapCountryName(code) }),
      el("div", { class: "pt-facts" },
        capital ? el("span", { html: `${label("Столица", "Capital")}: <b>${capital}</b>` }) : null,
        el("span", { html: `${label("Площадь", "Area")}: <b>≈ ${SP.fmtNum(c.km2)} ${label("км²", "km²")}</b>` }),
        el("span", { html: `${label("Население", "Population")}: <b>${pop}</b> <small>(${estimate})</small>` }),
        el("span", { html: `${label("Часть света", "Continent")}: <b>${continent}</b>` }),
        c.pop && c.km2 ? el("span", { html: `${label("Плотность", "Population density")}: <b>${(c.pop / c.km2).toLocaleString(SP.i18n.locale, { maximumFractionDigits: 1, minimumFractionDigits: 1 })} ${label("чел./км²", "people/km²")}</b>` }) : null)));
};
SP.W.worldmap = function (o) {
  const box = SP.wbox(o.title || "Политическая карта мира · нажми на страну");
  const D = SP.MAPDATA.world;
  const { P, W, H } = SP.mapProj("world");
  const flat = arr => { let d = ""; for (let i = 0; i < arr.length; i += 2) { const [x, y] = P(arr[i], arr[i + 1]); d += (i ? "L" : "M") + x.toFixed(1) + " " + y.toFixed(1); } return d + "Z"; };
  const svg = svgEl("svg", { viewBox: `0 0 ${W} ${H}` });
  const card = el("div", { class: "winfo" }, el("span", { text: "Нажми на любую страну. Наведи — увидишь название." }));
  const paths = {};
  const english = SP.i18n.language === "en";
  const tip = el("div", { class: "map-tip" });
  let quiz = null;
  for (const c of D.countries) {
    const info = SP.COUNTRIES[c.a] || {};
    const p = svgEl("path", { d: c.p.map(flat).join(""), class: "cty", fill: SP.CONT_COL[info.c] || "#dee2e6" });
    p.addEventListener("mousemove", e => { tip.textContent = mapCountryName(c.a); tip.style.left = e.offsetX + 12 + "px"; tip.style.top = e.offsetY + 12 + "px"; tip.style.display = "block"; });
    p.addEventListener("mouseleave", () => tip.style.display = "none");
    p.addEventListener("click", () => {
      $$(".cty.sel", svg).forEach(x => x.classList.remove("sel")); p.classList.add("sel");
      if (quiz) { quiz.answer(c.a); return; }
      card.innerHTML = ""; card.append(SP.countryCard(c.a));
    });
    paths[c.a] = p;
    svg.append(p);
  }
  const stage = el("div", { class: "map-stage world" }, svg, tip);
  const search = el("input", { class: "gl-search", placeholder: "Найти страну: Россия, Бразилия, Япония…", spellcheck: "false", oninput: () => {
    const v = norm(search.value); if (v.length < 3) return;
    const names = Object.keys(paths).map(code => [code, [mapCountryName(code), SP.COUNTRIES[code]?.n].filter(Boolean).map(norm)]);
    const match = names.find(([, words]) => words.some(n => n.startsWith(v))) ||
      names.find(([, words]) => words.some(n => n.includes(v)));
    const code = match?.[0];
    if (code) paths[code].dispatchEvent(new MouseEvent("click"));
  } });
  const qbar = el("div", { class: "pt-game" });
  const qtext = el("div", { class: "pt-gq", text: "Игра «Найди страну на карте»" });
  const big = Object.keys(paths).filter(k => SP.COUNTRIES[k] && SP.COUNTRIES[k].km2 > 250000 && SP.COUNTRIES[k].i);
  const qbtn = el("button", { class: "btn small", text: "Играть", onclick: () => {
    if (quiz) { quiz = null; qbtn.textContent = "Играть"; qbtn.classList.remove("primary"); qtext.textContent = "Игра окончена"; return; }
    qbtn.textContent = "Закончить"; qbtn.classList.add("primary");
    quiz = { score: 0, n: 0, t: null,
      next() {
        this.t = big[Math.random() * big.length | 0];
        qtext.innerHTML = english
          ? `Find <b>${mapCountryName(this.t)}</b> · Score: ${this.score} of ${this.n}`
          : `Найди: <b>${mapCountryName(this.t)}</b> · счёт ${this.score} из ${this.n}`;
      },
      answer(a) { this.n++; const ok = a === this.t; if (ok) this.score++; paths[this.t].classList.add("hint"); setTimeout(() => paths[this.t].classList.remove("hint"), 900);
        SP.toast(english
          ? (ok ? "Correct!" : `That is ${mapCountryName(a)}. The correct country is highlighted.`)
          : (ok ? "Верно!" : `Это ${mapCountryName(a)}. Нужная страна подсвечена.`));
        setTimeout(() => { if (quiz === this) this.next(); }, 700); } };
    quiz.next();
  } });
  qbar.append(qbtn, qtext);
  const src = el("p", { class: "whint", text: "Данные: границы и население — Natural Earth (оценка населения 2019 г.), Россия — Росстат на 1 января 2024 г. Площадь посчитана по контурам карты и может отличаться от официальной." });
  box.append(search, stage, el("div", { class: "map-legend" }, Object.entries(SP.CONT_COL).filter(([k]) => k !== "Antarctica").map(([k, c]) => el("span", null, el("i", { style: { background: c } }), SP.CONT_RU[k]))), qbar, card, src);
  if (o.start) setTimeout(() => paths[o.start] && paths[o.start].dispatchEvent(new MouseEvent("click")), 50);
  return box;
};

/* ---------- Аудиоплеер: W("player", {title, tracks:[["media/audio/x.ogg", "Название", "Автор", "описание"]]}) ---------- */
SP.lessonAudio = null;
SP.W.player = function (o) {
  const box = SP.wbox(o.title || "Послушай · нажми ▶");
  const list = el("div", { class: "plist" });
  const fmt = s => isFinite(s) ? Math.floor(s / 60) + ":" + String(Math.floor(s % 60)).padStart(2, "0") : "0:00";
  for (const [src, t, author, d] of o.tracks) {
    const a = new Audio(); a.preload = "none"; a.src = SP.mediaPath(src);
    const btn = el("button", { class: "pbtn", title: "Играть / пауза", html: "▶" });
    const bar = el("div", { class: "pbar" }, el("i"));
    const time = el("span", { class: "ptime", text: "0:00" });
    const row = el("div", { class: "ptrack" }, btn, el("div", { class: "pinfo" }, el("b", { html: SP.md(t) }), el("small", { html: SP.md(author || "") }), bar, d ? el("div", { class: "pdesc", html: SP.md(d) }) : null), time);
    const cr = SP.credit(src); if (cr) row.querySelector(".pinfo").append(el("span", { class: "credit", text: cr.replace("Wikimedia Commons", "запись — Wikimedia Commons") }));
    btn.onclick = () => {
      if (SP.lessonAudio && SP.lessonAudio !== a) { SP.lessonAudio.pause(); }
      if (a.paused) {
        SP.lessonAudio = a;
        a.play().catch(error => {
          if (error.name !== "AbortError" && btn.isConnected && SP.lessonAudio === a)
            SP.toast("Не удалось воспроизвести файл");
        });
      } else a.pause();
    };
    a.addEventListener("playing", () => SP.audio.foreground(a, true));
    a.addEventListener("play", () => { btn.innerHTML = "❚❚"; row.classList.add("on"); });
    a.addEventListener("pause", () => { SP.audio.foreground(a, false); btn.innerHTML = "▶"; row.classList.remove("on"); });
    a.addEventListener("timeupdate", () => { bar.firstChild.style.width = (a.currentTime / a.duration * 100 || 0) + "%"; time.textContent = fmt(a.currentTime) + " / " + fmt(a.duration); });
    a.addEventListener("error", () => { SP.audio.foreground(a, false); row.classList.add("missing"); time.textContent = "нет файла"; });
    bar.addEventListener("click", e => { if (!a.duration) return; const r = bar.getBoundingClientRect(); a.currentTime = (e.clientX - r.left) / r.width * a.duration; });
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
  const box = SP.wbox(o.title || "Схема · нажимай на части");
  const stage = el("div", { class: "diag", html: o.svg });
  const info = el("div", { class: "winfo", html: o.hint || "Нажми на любую часть схемы." });
  const show = k => {
    const p = o.parts[k]; if (!p) return;
    $$("[data-p]", stage).forEach(n => n.classList.toggle("dsel", n.dataset.p === k));
    info.innerHTML = `<b>${SP.md(p[0])}</b> — ${SP.md(p[1])}`;
  };
  $$("[data-p]", stage).forEach(n => { n.classList.add("dpart"); n.addEventListener("click", e => { e.stopPropagation(); show(n.dataset.p); }); });
  if (o.list !== false) box.append(stage, el("div", { class: "dchips" }, Object.entries(o.parts).map(([k, [t]]) => el("button", { class: "pt-lg", text: stripHtml(SP.md(t)), onclick: () => show(k) }))), info);
  else box.append(stage, info);
  return box;
};

/* ---------- Нейрон и нервный импульс ---------- */
SP.W.neuron = function () {
  const svg = `<svg class="fig" viewBox="0 0 680 260">
    <g fill="none" stroke="#7048e8" stroke-width="5" stroke-linecap="round" data-p="dend"><path d="M110 120 L40 60 M110 120 L30 130 M110 130 L50 210 M120 100 L90 30 M125 150 L110 230 M70 90 L40 95"/></g>
    <circle cx="125" cy="128" r="38" fill="#e5dbff" stroke="#7048e8" stroke-width="4" data-p="body"/>
    <circle cx="128" cy="126" r="12" fill="#7048e8" data-p="nucleus"/>
    <path id="ax" d="M163 128 C260 128 330 128 560 128" stroke="#7048e8" stroke-width="7" fill="none" data-p="axon"/>
    ${[210, 270, 330, 390, 450, 510].map(x => `<rect x="${x}" y="116" width="44" height="24" rx="12" fill="#fff3bf" stroke="#f08c00" stroke-width="2" data-p="myelin"/>`).join("")}
    <g stroke="#7048e8" stroke-width="4" fill="none" data-p="term"><path d="M560 128 L620 90 M560 128 L625 130 M560 128 L615 170"/></g>
    <g fill="#d6336c" data-p="term"><circle cx="624" cy="88" r="7"/><circle cx="630" cy="130" r="7"/><circle cx="620" cy="172" r="7"/></g>
    <circle r="9" fill="#e03131"><animateMotion dur="2.2s" repeatCount="indefinite"><mpath href="#ax"/></animateMotion></circle>
    <text x="250" y="200" font-family="Manrope" font-size="14" fill="#868e96">нервный импульс бежит по аксону →</text>
  </svg>`;
  return SP.W.diagram({ title: "Нейрон · нажимай на части, красная точка — нервный импульс", svg, parts: {
    dend: ["Дендриты", "короткие ветвистые отростки: **принимают** сигналы от других нейронов и рецепторов"],
    body: ["Тело нейрона", "содержит ядро и органоиды; обрабатывает пришедшие сигналы"],
    nucleus: ["Ядро", "хранит наследственную информацию (ДНК) клетки"],
    axon: ["Аксон", "длинный отросток (до 1 м!), по нему импульс **уходит** к другим клеткам со скоростью до 120 м/с"],
    myelin: ["Миелиновая оболочка", "жировая «изоляция» аксона, как у провода: ускоряет передачу импульса"],
    term: ["Окончания аксона (синапсы)", "места контакта с другими клетками: сигнал передаётся химическими веществами — **медиаторами**"],
  } });
};

/* ---------- Анатомия человека: органы и системы ---------- */
SP.ORGANS = {
  brain: ["Головной мозг", "Главный орган нервной системы: мышление, речь, память, управление всем телом. Масса ≈ 1,4 кг, около 86 млрд нейронов. Защищён черепом."],
  lungs: ["Лёгкие", "Орган дыхания: в альвеолах (их ≈ 300–700 млн) кислород из воздуха переходит в кровь, а углекислый газ — из крови в воздух. Правое лёгкое — 3 доли, левое — 2."],
  heart: ["Сердце", "Мышечный «насос» размером с кулак: 4 камеры (2 предсердия, 2 желудочка), ≈ 60–80 ударов в минуту в покое, за сутки перекачивает ≈ 7 000 литров крови."],
  liver: ["Печень", "Самая крупная железа (≈ 1,5 кг): обезвреживает яды, образует желчь для переваривания жиров, запасает гликоген и витамины."],
  stomach: ["Желудок", "Мешок объёмом до 2–3 л: желудочный сок с соляной кислотой и ферментом пепсином расщепляет белки и убивает микробы."],
  pancreas: ["Поджелудочная железа", "Выделяет пищеварительный сок в кишку и гормон **инсулин** в кровь (регулирует уровень сахара)."],
  spleen: ["Селезёнка", "Орган кроветворения и иммунитета: разрушает старые эритроциты, хранит запас крови."],
  kidneys: ["Почки", "Пара органов, фильтрующих кровь: за сутки через них проходит ≈ 1500 л крови, образуется ≈ 1,5 л мочи. Удаляют лишнюю воду и ядовитые вещества."],
  intestine: ["Тонкая кишка", "Длина 4–6 м: здесь пища окончательно переваривается, а питательные вещества всасываются в кровь через ворсинки."],
  colon: ["Толстая кишка", "Длина ≈ 1,5 м: всасывает воду, в ней живут полезные бактерии, синтезирующие витамины."],
  bladder: ["Мочевой пузырь", "Накапливает мочу (до 0,5 л) перед выведением."],
  trachea: ["Трахея и бронхи", "Дыхательная трубка с хрящевыми полукольцами; ветвится на бронхи, ведущие в лёгкие."],
  esophagus: ["Пищевод", "Мышечная трубка ≈ 25 см: проводит пищу из глотки в желудок волнообразными сокращениями."],
  skull: ["Череп", "Защищает головной мозг; единственная подвижная кость — нижняя челюсть."],
  spine: ["Позвоночник", "33–34 позвонка в 5 отделах (шейный — 7, грудной — 12, поясничный — 5, крестец, копчик). Внутри — спинной мозг. 4 изгиба смягчают толчки при ходьбе."],
  ribs: ["Грудная клетка", "12 пар рёбер и грудина защищают сердце и лёгкие и участвуют в дыхании."],
  pelvis: ["Таз", "Опора для позвоночника и ног, защищает органы малого таза."],
  limbs: ["Кости конечностей", "Плечевая, лучевая, локтевая кости рук; бедренная (самая длинная кость тела), большая и малая берцовые кости ног. Всего у взрослого ≈ 206 костей."],
  arteries: ["Артерии", "Сосуды, несущие кровь **от сердца**: стенки толстые и упругие, давление высокое. Самая крупная — аорта."],
  veins: ["Вены", "Сосуды, несущие кровь **к сердцу**: имеют клапаны, не дающие крови течь обратно."],
  cord: ["Спинной мозг", "Тяж нервной ткани внутри позвоночника (≈ 45 см): проводит сигналы между мозгом и телом, отвечает за простые рефлексы."],
  nerves: ["Нервы", "Пучки отростков нейронов, связывающие мозг с органами, мышцами и кожей."],
};
SP.W.body = function (o) {
  const sys = { organs: "Внутренние органы", skeleton: "Скелет", blood: "Кровеносная система", nerve: "Нервная система" };
  const svg = `<svg class="fig body-svg" viewBox="0 0 300 560">
    <g class="silhouette" fill="#ffe8cc" stroke="#d9a066" stroke-width="2">
      <circle cx="150" cy="58" r="40"/><rect x="132" y="92" width="36" height="26" rx="8"/>
      <path d="M90 118 Q150 104 210 118 L222 300 Q150 318 78 300 Z"/>
      <path d="M90 122 L52 270 L66 276 L104 150 Z"/><path d="M210 122 L248 270 L234 276 L196 150 Z"/>
      <path d="M86 296 L104 530 L136 530 L146 316 Z"/><path d="M214 296 L196 530 L164 530 L154 316 Z"/>
    </g>
    <g class="sys organs">
      <path data-p="brain" d="M118 52 Q120 26 150 24 Q180 26 182 52 Q182 70 150 72 Q118 70 118 52Z" fill="#f783ac" stroke="#c2255c" stroke-width="2"/>
      <rect data-p="esophagus" x="146" y="96" width="8" height="70" fill="#ffa8a8"/>
      <rect data-p="trachea" x="138" y="96" width="8" height="44" rx="3" fill="#a5d8ff" stroke="#4dabf7"/>
      <path data-p="lungs" d="M112 138 Q100 170 104 210 Q122 216 138 206 L138 140 Q126 132 112 138Z M188 138 Q200 170 196 210 Q178 216 162 206 L162 140 Q174 132 188 138Z" fill="#ffc9c9" stroke="#e03131" stroke-width="2"/>
      <path data-p="heart" d="M150 168 Q140 156 132 166 Q126 178 150 198 Q170 182 166 168 Q160 156 150 168Z" fill="#e03131"/>
      <path data-p="liver" d="M100 214 Q130 206 160 216 L156 240 Q120 246 102 236Z" fill="#a0522d"/>
      <path data-p="stomach" d="M162 214 Q194 210 196 232 Q192 254 168 250 Q160 238 166 228Z" fill="#ffa94d" stroke="#e8590c"/>
      <path data-p="spleen" d="M198 222 Q206 232 200 246 Q194 240 196 228Z" fill="#9c36b5"/>
      <rect data-p="pancreas" x="134" y="250" width="44" height="10" rx="5" fill="#ffd43b"/>
      <ellipse data-p="kidneys" cx="118" cy="262" rx="9" ry="15" fill="#c92a2a"/><ellipse data-p="kidneys" cx="182" cy="262" rx="9" ry="15" fill="#c92a2a"/>
      <path data-p="colon" d="M114 312 L114 270 Q150 262 186 270 L186 312" fill="none" stroke="#d9480f" stroke-width="10" stroke-linecap="round"/>
      <path data-p="intestine" d="M124 276 Q150 268 176 278 Q180 292 150 290 Q124 290 128 300 Q150 312 172 302" fill="none" stroke="#ff922b" stroke-width="7" stroke-linecap="round"/>
      <ellipse data-p="bladder" cx="150" cy="320" rx="14" ry="10" fill="#ffe066" stroke="#f59f00"/>
    </g>
    <g class="sys skeleton" fill="none" stroke="#868e96" stroke-width="5" stroke-linecap="round">
      <ellipse data-p="skull" cx="150" cy="54" rx="34" ry="38" fill="#f1f3f5" stroke-width="3"/>
      <path data-p="spine" d="M150 92 L150 300" stroke-dasharray="7 3" stroke-width="8"/>
      <g data-p="ribs" stroke-width="3">${[0, 1, 2, 3, 4, 5].map(i => `<path d="M150 ${130 + i * 16} Q${110 - i} ${136 + i * 16} ${104 + i * 2} ${156 + i * 16} M150 ${130 + i * 16} Q${190 + i} ${136 + i * 16} ${196 - i * 2} ${156 + i * 16}"/>`).join("")}</g>
      <path data-p="pelvis" d="M108 290 Q150 330 192 290 Q170 312 150 314 Q130 312 108 290Z" fill="#dee2e6" stroke-width="3"/>
      <path data-p="limbs" d="M100 124 L72 210 L60 268 M200 124 L228 210 L240 268 M120 316 L116 420 L120 524 M180 316 L184 420 L180 524"/>
    </g>
    <g class="sys blood" fill="none" stroke-width="4" stroke-linecap="round">
      <path data-p="heart" d="M150 168 Q140 156 132 166 Q126 178 150 198 Q170 182 166 168 Q160 156 150 168Z" fill="#e03131" stroke="none"/>
      <path data-p="arteries" stroke="#e03131" d="M154 170 Q160 120 150 100 L150 70 M150 140 L104 140 L72 220 L62 268 M150 140 L196 140 L228 220 L238 268 M156 196 L156 300 L120 330 L114 520 M156 300 L182 330 L188 520"/>
      <path data-p="veins" stroke="#1c7ed6" d="M146 172 Q138 120 146 100 L146 70 M146 148 L110 150 L80 224 M146 148 L190 150 L220 224 M144 196 L144 300 L126 334 L122 520 M144 300 L176 334 L180 520"/>
    </g>
    <g class="sys nerve" fill="none" stroke-linecap="round">
      <path data-p="brain" d="M118 52 Q120 26 150 24 Q180 26 182 52 Q182 70 150 72 Q118 70 118 52Z" fill="#ffd43b" stroke="#f08c00" stroke-width="2"/>
      <path data-p="cord" d="M150 72 L150 296" stroke="#f08c00" stroke-width="7"/>
      <path data-p="nerves" stroke="#fab005" stroke-width="2.5" d="M150 120 L100 130 L70 214 L58 270 M150 120 L200 130 L230 214 L242 270 M150 180 L112 200 M150 180 L188 200 M150 220 L110 236 M150 220 L190 236 M150 296 L118 340 L112 524 M150 296 L182 340 L188 524"/>
    </g>
  </svg>`;
  const box = SP.wbox(o && o.title || "Тело человека · выбери систему и нажимай на органы");
  const stage = el("div", { class: "body-stage", html: svg });
  const info = el("div", { class: "winfo", html: "Нажми на орган — появится описание. Переключай системы органов кнопками." });
  const btns = el("div", { class: "map-stages" });
  const set = k => {
    $$(".sys", stage).forEach(g => g.style.display = g.classList.contains(k) ? "" : "none");
    $$("button", btns).forEach(b => b.classList.toggle("primary", b.dataset.k === k));
  };
  Object.entries(sys).forEach(([k, t]) => btns.append(el("button", { class: "btn small", "data-k": k, text: t, onclick: () => set(k) })));
  $$("[data-p]", stage).forEach(n => { n.classList.add("dpart"); n.addEventListener("click", () => { const p = SP.ORGANS[n.dataset.p]; $$(".dsel", stage).forEach(x => x.classList.remove("dsel")); $$(`[data-p="${n.dataset.p}"]`, stage).forEach(x => x.classList.add("dsel")); info.innerHTML = `<b>${p[0]}</b> — ${SP.md(p[1])}`; }); });
  const list = el("div", { class: "dchips" });
  box.append(btns, el("div", { class: "body-wrap" }, stage, info));
  set((o && o.start) || "organs");
  return box;
};

/* ---------- Калькулятор формулы: подставь числа и посмотри результат ----------
   W("calc", { title, f: "s / t", out: ["v", "скорость", "м/с"], inputs: [["s", "путь", "м", 100], ["t", "время", "с", 20]], digits: 2 }) */
SP.W.calc = function (o) {
  const box = SP.wbox(o.title || "Калькулятор формулы · меняй числа");
  const [outKey, outName, outUnit] = o.out;
  const en = SP.i18n.language === "en";
  const displayKey = key => en && Object.hasOwn(calculatorSymbols, key) ? calculatorSymbols[key] : key;
  const equation = (en && calculatorExpressions[o.show]) || o.show || o.f;
  const rightSide = equation.startsWith(outKey + " = ") ? equation.slice(outKey.length + 3) : equation;
  const vals = {};
  const res = el("div", { class: "calc-res" });
  const grid = el("div", { class: "calc-grid" });
  const upd = () => {
    try {
      const fn = new Function(...Object.keys(vals), "with (Math) { return (" + o.f + "); }");
      const v = fn(...Object.values(vals));
      const r = isFinite(v) ? (+v.toFixed(o.digits == null ? 3 : o.digits)).toLocaleString(SP.i18n.locale) : "—";
      res.replaceChildren(el("span", { class: "fs", text: displayKey(outKey), translate: "no" }),
        " = ", el("b", { text: r }), " ", el("span", { text: SP.measurements.unit(outUnit), translate: "no" }),
        " ", el("small", null, "(", el("span", { text: outName }), ")"));
    } catch (e) { res.textContent = "Проверь числа"; }
  };
  for (const [k, name, unit, def] of o.inputs) {
    vals[k] = def;
    const inp = el("input", { type: "number", value: def, step: "any", class: "inp calc-inp", oninput: () => { vals[k] = parseFloat(inp.value.replace(",", ".")) || 0; upd(); } });
    grid.append(el("label", { class: "calc-row" }, el("span", { class: "fs", text: displayKey(k), translate: "no" }),
      el("span", { class: "calc-n", text: name }), inp,
      el("span", { class: "calc-u", text: SP.measurements.unit(unit), translate: "no" })));
  }
  box.append(el("div", { class: "calc-f", text: `${displayKey(outKey)} = ${rightSide}`, translate: "no" }), grid, res);
  upd();
  return box;
};
/** Разобранная задача: SOLVE("условие", [["Дано", "…"], ["Найти", "…"], ["Решение", "…"], ["Ответ", "…"]]) */
SP.W.solve = function (o) {
  const box = SP.wbox(o.title || "Разбор задачи");
  box.classList.add("solve");
  box.append(el("div", { class: "sv-q", html: SP.md(o.q) }));
  if(o.choices) box.append(SP.higher.alternatives(o.choices));
  const steps = el("div", { class: "sv-steps" });
  o.steps.forEach(([h, t], i) => steps.append(el("div", { class: "sv-step", style: { display: i ? "none" : "" } }, el("b", { text: SP.i18n.translate(h) }), el("div", { html: SP.md(t).replace(/\n/g, "<br>") }))));
  let k = 1;
  const btn = el("button", { class: "btn small", text: "Показать следующий шаг ▸", onclick: () => {
    const all = steps.children; if (k < all.length) all[k++].style.display = "";
    if (k >= all.length) btn.remove();
  } });
  box.append(steps, btn);
  return box;
};
/* Помощники для файлов контента */
const SOLVE = (q, steps, title) => W("solve", { q, steps, title });
const CALC = (o) => W("calc", o);
const VIDEO = (src, title, cap) => W("video", { src, title, cap });
const PLAYER = (tracks, title) => W("player", { tracks, title });
const DIAGRAM = (o) => W("diagram", o);
