/* Обозначения зависят от урока. Буква C может быть вершиной треугольника,
   длиной окружности или числом сочетаний. Слова и единицы не разбираем по буквам. */
"use strict";

SP.lessonSymbols = (() => {
  const variable="переменная|variable", number="число|number", side="длина стороны|side length";
  const length="длина ребра|edge length", coord="координата|coordinate";
  const time="время|time", speed="модуль скорости|speed", duration={s:"путь|distance travelled",v:speed,t:time};
  const angle="угол|angle",radius="радиус|radius",triangle="угол треугольника|triangle angle";
  const coef="коэффициент|coefficient", pi="число π ≈ 3,14|pi ≈ 3.14";
  const poly={a:variable,b:variable,c:variable,d:variable,x:variable,y:variable};
  const axes={x:"аргумент|input",y:"значение функции|function value"};
  const graph={...axes,k:"коэффициент k в формуле функции|constant k in the function",b:"значение при x = 0 у прямой|y-intercept of the line"};
  const area={S:"площадь, ед²|area in square units",a:side,b:side,c:side,h:"высота к основанию|height perpendicular to the base",
    "d₁":"первая диагональ|first diagonal","d₂":"вторая диагональ|second diagonal",π:pi,r:radius,R:radius,C:"длина окружности|circumference"};
  const solid={a:length,b:length,c:length,h:"высота тела|height of the solid",V:"объём, ед³|volume in cubic units",
    S:"площадь всей поверхности, ед²|total surface area in square units",Sосн:"площадь основания, ед²|base area in square units",
    Sбок:"боковая площадь, ед²|lateral surface area in square units",Sполн:"полная площадь, ед²|total surface area in square units",
    π:pi,r:radius,R:radius,l:"длина образующей конуса|slant height of the cone"};
  const derivative={"x₀":"точка, где берём производную|input at which we differentiate",x:"аргумент или координата|input or position",
    f:"функция|function", "f′":"производная функции|derivative of the function",y:"ордината|y-coordinate",
    k:"угловой коэффициент касательной|slope of the tangent",α:"угол наклона касательной|inclination of the tangent",
    t:time,"x′":"производная координаты|derivative of position",v:"проекция скорости|signed velocity",
    "v′":"производная проекции скорости|derivative of signed velocity",a:"проекция ускорения|signed acceleration"};
  const coords={x:coord,y:coord,z:coord,AB:"расстояние от A до B|distance from A to B"};
  const elementary={
    "add-props":{a:number,b:number,c:number},"mult-props":{a:number,b:number,c:number},
    circle14:{d:"диаметр|diameter",r:radius},equations14:{x:"неизвестное число|unknown number"},
    motion:duration
  };
  const algebra={
    intro:axes,"algebraic-expr":poly,polynomials:poly,factoring:poly,"rational-fractions":poly,
    powers:{a:"основание степени|base of a power",m:"показатель степени|exponent",n:"показатель степени|exponent"},
    equations:{x:"неизвестное число|unknown number"},
    linear:{...graph,k:"угловой коэффициент прямой|slope of the line"},
    "linear-systems":{x:variable,y:variable},roots:{...axes,a:number,b:number},functions:graph,
    quadratic:axes,inequalities:{x:variable,y:variable},"quad-ineq":axes,
    combinatorics:{"Pₙ":"число перестановок|number of permutations","Aₙᵏ":"число размещений|number of ordered selections",
      "Cₙᵏ":"число сочетаний|number of combinations",n:"сколько различных объектов|number of distinct objects",k:"сколько выбираем|number selected"},
    trig:{x:"угол в радианах|angle in radians",y:axes.y},"trig-formulas":{α:angle,β:angle},
    "trig-eq":{x:"искомый угол в радианах|unknown angle in radians",a:"заданное значение функции|given function value",
      π:pi,k:"любое целое число|any integer"},
    logs:{x:variable,y:variable,n:"показатель степени|exponent",a:"основание логарифма|base of the logarithm"},
    "exp-log-eq":{a:"основание|base",b:"заданное число|given number",x:variable,y:variable,t:"новая переменная|substitution variable",f:"функция|function",g:"функция|function"},
    derivative,"func-study":derivative,integral:{...axes,S:area.S},
    "pr-word":{...duration,u:"скорость течения|current speed",A:"объём работы|work completed",N:"производительность|work rate",
      p:"число процентов|percentage",a:"исходное число|original value"},
    "pr-percent":s=>!s.includes("S =")?{a:"целое, исходная величина|whole or starting value",b:"часть целого|part of the whole",p:"число процентов|percentage"}:{S:"сумма в конце срока|final balance",a:"начальная сумма|principal",n:"число лет|number of years",p:"годовая ставка, %|annual rate in percent"},
    "pr-equations":{a:coef,b:coef,c:"свободный член|constant term",p:coef,q:"свободный член|constant term",x:variable,
      D:"дискриминант|discriminant",t:"новая переменная x²|substitution variable x²"},
    "pr-probability":{P:"вероятность|probability",m:"число благоприятных исходов|number of favourable outcomes",n:"число равновозможных исходов|number of equally likely outcomes",A:"событие|event",B:"событие|event"},
    "pr-derivative":derivative
  };
  const geometry={
    "g-visual5":solid,"g-right-tri":{"∠A":triangle,"∠B":triangle,"∠C":triangle,CM:"медиана|median",AM:"половина гипотенузы|half the hypotenuse",BM:"половина гипотенузы|half the hypotenuse"},
    "g-quads":{"∠A":angle,"∠B":angle},"g-area":area,
    "g-pythagoras":{a:"катет|leg",b:"катет|leg",c:"гипотенуза|hypotenuse"},"g-circle":area,
    "g-inscribed":{c:"гипотенуза|hypotenuse",r:"радиус вписанной окружности|inradius",R:"радиус описанной окружности|circumradius"},
    "g-polygons":{...area,n:"число сторон|number of sides",l:"длина дуги|arc length",α:"величина центрального угла в градусах|central angle in degrees"},
    "g-vectors":{...coords,a:"абсцисса центра|x-coordinate of the centre",b:"ордината центра|y-coordinate of the centre",r:radius},
    "g-trig-laws":{a:side,b:side,c:side,S:area.S,A:triangle,B:triangle,C:triangle,R:"радиус описанной окружности|circumradius"},
    "g-polyhedra":{...solid,S:solid.Sосн},
    "g-space-coords":{...coords,a:"вектор|vector",b:"вектор|vector",φ:"угол между ненулевыми векторами|angle between nonzero vectors"},
    "g-rotation":solid,"g-pr-measure":s=>/V\s*=/.test(s)?solid:area,
    "g-pr-triangles":{a:side,b:side,c:side,S:area.S,h:area.h,p:"полупериметр|semiperimeter"},
    "g-pr-stereo":solid
  };
  const informatics={
    "s25-trace": {s:"накопленная сумма|running total",i:"текущее число в цикле|current value in the loop"},
    "pr-numsys":text=>{
      const I="объём данных, бит|data size in bits";
      if(/N\s*=/.test(text))return {N:"число вариантов|number of choices",i:"число бит в кодовом слове|bits per codeword"};
      if(/K\s*[·×]/.test(text))return {I,K:"число символов|number of characters",i:"бит на символ|bits per character"};
      if(/D\s*[·×]/.test(text))return {I,D:"частота дискретизации, Гц|sampling rate in Hz",i:"бит на отсчёт в одном канале|bits per sample per channel",t:"длительность, с|duration in seconds",k:"число каналов|number of channels"};
      return {I,i:"бит на пиксель|bits per pixel"};
    }
  };
  // Keys are local to the equation. For example, N can count revolutions,
  // denote the normal force or denote power. The last two fields are units.
  const second="|с|s", metre="|м|m", force="|Н|N", joule="|Дж|J", accel="|м/с²|m/s²";
  const t="промежуток времени|elapsed time"+second;
  const g="ускорение свободного падения|acceleration due to gravity"+accel;
  const m="масса|mass|кг|kg",v="проекция скорости|velocity component|м/с|m/s";
  const sPath="пройденный путь|distance travelled"+metre;
  const vAbs="модуль скорости|speed|м/с|m/s";
  const a="проекция ускорения|acceleration component"+accel;
  const h="высота над выбранным уровнем|height above the reference level"+metre;
  const fNet="равнодействующая сил|net force"+force;
  const deadWeight="сила тяжести|gravitational force"+force;
  const buoyant="выталкивающая сила|buoyant force"+force;
  const weight="вес тела, сила действия на опору или подвес|apparent weight, force on the support or suspension"+force;
  const nForce="модуль нормальной реакции опоры|magnitude of the normal force"+force;
  const dry="коэффициент трения скольжения|coefficient of kinetic friction";
  const spring="жёсткость пружины|spring constant|Н/м|N/m";
  const deform="модуль деформации пружины|magnitude of the change in spring length"+metre;
  const pressure="давление|pressure|Па|Pa",density="плотность|density|кг/м³|kg/m³";
  const volume="объём|volume|м³|m³",surface="площадь|area|м²|m²";
  const work="работа силы|work done by a force"+joule;
  const energy={A:work,F:"модуль силы|force magnitude"+force,s:sPath,N:"средняя мощность|average power|Вт|W",t,
    Eк:"кинетическая энергия|kinetic energy"+joule,Eп:"потенциальная энергия в поле тяжести|gravitational potential energy"+joule,
    g,m,v:vAbs,h,η:"КПД в процентах|efficiency as a percentage|%|%",
    Aполезная:"полезная работа|useful output work"+joule,Aзатраченная:"затраченная работа|input work"+joule,
    "F₁":"модуль первой силы|magnitude of the first force"+force,"F₂":"модуль второй силы|magnitude of the second force"+force,
    "d₁":"плечо первой силы|first moment arm"+metre,"d₂":"плечо второй силы|second moment arm"+metre};
  const move=s=>({s:sPath,t,"v₀":"начальная проекция скорости|initial velocity component|м/с|m/s",
    v:s.includes("v₀")?v:/v\s*=\s*s/.test(s)?"средняя путевая скорость|average speed|м/с|m/s":vAbs,
    a:/a\s*=/.test(s)?"проекция среднего ускорения|average acceleration component"+accel:a});
  const hz="частота|frequency|Гц|Hz";
  const optic={D:"оптическая сила линзы|optical power|дптр|D", F:"фокусное расстояние|focal length"+metre,
    d:"расстояние от предмета до линзы|object distance"+metre, f:"расстояние до изображения со знаком|signed image distance"+metre};
  const wave={t,T:"период колебаний|period of oscillation"+second,ν:hz,N:"число полных колебаний|number of complete oscillations",
    v:"скорость волны|wave speed|м/с|m/s",λ:"длина волны|wavelength"+metre,l:"длина маятника|pendulum length"+metre,g,π:pi};
  const heat={m,Q:"количество теплоты|heat transferred"+joule,c:"удельная теплоёмкость|specific heat capacity|Дж/(кг·К)|J/(kg·K)",
    λ:"удельная теплота плавления|specific latent heat of fusion|Дж/кг|J/kg",L:"удельная теплота парообразования|specific latent heat of vaporisation|Дж/кг|J/kg",
    q:"удельная теплота сгорания топлива|specific heat of combustion|Дж/кг|J/kg",Δt:"изменение температуры|temperature change|°C|°C",
    "t₁":"начальная температура|initial temperature|°C|°C","t₂":"конечная температура|final temperature|°C|°C"};
  const U="напряжение|potential difference|В|V", I="сила тока|electric current|А|A", R="электрическое сопротивление|electrical resistance|Ом|Ω";
  const circuit={I,U,R,t,A:"работа электрического тока|electrical energy transferred"+joule,
    P:"электрическая мощность|electrical power|Вт|W",Q:"количество выделившейся теплоты|heat released"+joule,
    l:"длина проводника|conductor length"+metre,S:"площадь поперечного сечения|cross-sectional area|м²|m²",
    ρ:"удельное сопротивление материала|resistivity|Ом·м|Ω·m",
    "I₁":"сила тока в первом элементе|current through the first component|А|A","I₂":"сила тока во втором элементе|current through the second component|А|A",
    "U₁":"напряжение на первом элементе|voltage across the first component|В|V","U₂":"напряжение на втором элементе|voltage across the second component|В|V",
    "R₁":"сопротивление первого элемента|resistance of the first component|Ом|Ω","R₂":"сопротивление второго элемента|resistance of the second component|Ом|Ω"};
  const lightSpeed="скорость света в вакууме|speed of light in vacuum|м/с|m/s";
  const amount="количество вещества|amount of substance|моль|mol";
  const nAtoms="число частиц|number of entities",avogadro="постоянная Авогадро|Avogadro constant|моль⁻¹|mol⁻¹";
  const gas={m,p:pressure,V:volume,T:"абсолютная температура|absolute temperature|К|K",
    "T₁":"начальная абсолютная температура|initial absolute temperature|К|K","T₂":"конечная абсолютная температура|final absolute temperature|К|K",
    "p₁":"начальное давление|initial pressure|Па|Pa","p₂":"конечное давление|final pressure|Па|Pa",
    "V₁":"начальный объём|initial volume|м³|m³","V₂":"конечный объём|final volume|м³|m³",
    ν:amount,N:nAtoms,"Nₐ":avogadro,M:"молярная масса|molar mass|кг/моль|kg/mol",R:"универсальная газовая постоянная|molar gas constant|Дж/(моль·К)|J/(mol·K)",
    t:"температура по шкале Цельсия|Celsius temperature|°C|°C",k:"постоянная Больцмана|Boltzmann constant|Дж/К|J/K",
    "⟨E⟩":"средняя кинетическая энергия поступательного движения одной молекулы|mean translational kinetic energy per molecule"+joule,
    A:"работа, совершённая газом|work done by the gas"+joule,Q:"теплота, полученная газом|heat added to the gas"+joule,
    ΔV:"изменение объёма|volume change|м³|m³",ΔU:"изменение внутренней энергии|change in internal energy"+joule};
  const physics={
    motion:move,"pr-kinematics":move,newton:{F:fNet,m,a:"ускорение|acceleration"+accel},
    "gravity-weight":{m,g,P:weight,F:deadWeight,G:"гравитационная постоянная|gravitational constant|Н·м²/кг²|N·m²/kg²",
      r:"расстояние между центрами тел|distance between the centres"+metre,"m₁":"масса первого тела|first mass|кг|kg","m₂":"масса второго тела|second mass|кг|kg"},
    friction:s=>({F:(s.includes("μ")?"модуль силы трения скольжения|magnitude of kinetic friction":"модуль силы упругости|elastic force magnitude")+force,k:spring,x:deform,μ:dry,N:nForce}),
    pressure:{Fтяж:deadWeight,Fарх:buoyant},
    "atm-pressure":{"F₁":"сила на первом поршне|force on the first piston"+force,"F₂":"сила на втором поршне|force on the second piston"+force,
      "S₁":"площадь первого поршня|first piston area|м²|m²","S₂":"площадь второго поршня|second piston area|м²|m²"},
    energy,"pr-energy":energy,
    circular:{T:"период обращения|period of revolution"+second,t,N:"число полных оборотов|number of complete revolutions",
      ν:hz,v:vAbs,π:pi,R:"радиус окружности|radius of the circle"+metre,a:"модуль центростремительного ускорения|centripetal acceleration magnitude"+accel},
    waves:wave,"pr-waves":{...wave,...optic},heat,phase:heat,"pr-heat":heat,
    electrostatics:s=>({q:s.includes("C =")?"модуль заряда одной обкладки|magnitude of charge on one plate|Кл|C":"пробный заряд|test charge|Кл|C",
      "q₁":"первый заряд|first charge|Кл|C","q₂":"второй заряд|second charge|Кл|C",r:"расстояние между зарядами|distance between charges"+metre,
      F:"модуль электрической силы|electric force magnitude"+force,E:"модуль напряжённости поля|electric field magnitude|Н/Кл|N/C",
      k:"постоянная в законе Кулона для вакуума|Coulomb constant in vacuum|Н·м²/Кл²|N·m²/C²",U,
      C:"ёмкость конденсатора|capacitance|Ф|F",W:"энергия заряженного конденсатора|energy stored in the capacitor"+joule}),
    electricity:circuit,"current-power":circuit,"pr-circuits":circuit,
    "pr-electro":{...circuit,A:"потреблённая электроэнергия|electrical energy used|Дж или кВт·ч|J or kWh",
      P:"мощность прибора|appliance power|Вт или кВт|W or kW",t:"время работы|operating time|с или ч|s or h"},
    light:{n:"показатель преломления|refractive index",c:lightSpeed,v:"скорость света в среде|speed of light in the medium|м/с|m/s"},
    lenses:optic,mkt:gas,"gas-laws":gas,"pr-thermo":gas,
    thermodynamics:{...gas,η:"КПД в долях единицы|efficiency as a fraction","T₁":"температура нагревателя|hot reservoir temperature|К|K","T₂":"температура холодильника|cold reservoir temperature|К|K"},
    "em-waves":{λ:wave.λ,c:lightSpeed,ν:hz},relativity:{"E₀":"энергия покоя|rest energy"+joule,m,c:lightSpeed},
    "pr-forces":{m,g,a:"ускорение|acceleration"+accel,F:fNet,Fтяж:deadWeight,Fупр:"модуль силы упругости|elastic force magnitude"+force,k:spring,x:deform,
      Fтр:"модуль силы трения скольжения|magnitude of kinetic friction"+force,μ:dry,N:nForce,P:weight,R:"модуль равнодействующей|resultant force magnitude"+force,
      "F₁":energy["F₁"],"F₂":energy["F₂"]},
    "pr-pressure":s=>({m,g,S:surface,h:"глубина|depth"+metre,
      p:s.includes("ρ")?"прибавка давления на глубине h|pressure increase at depth h|Па|Pa":pressure,
      F:"модуль силы, перпендикулярной поверхности|magnitude of the normal force"+force,Fарх:buoyant,
      ρ:s.includes("m =")?density:"плотность жидкости|liquid density|кг/м³|kg/m³",
      V:s.includes("m =")?volume:"объём погружённой части|submerged volume|м³|m³"}),
    "pr-momentum":s=>({m,g,h,p:"проекция импульса|momentum component|кг·м/с|kg·m/s",v:/E[к_]/.test(s)?vAbs:v,
      "m₁":"масса первого тела|mass of the first body|кг|kg","m₂":"масса второго тела|mass of the second body|кг|kg",
      "v₁":"проекция скорости первого тела|velocity component of the first body|м/с|m/s","v₂":"проекция скорости второго тела|velocity component of the second body|м/с|m/s",
      "v₁′":"проекция скорости первого тела после взаимодействия|first body’s velocity component after interaction|м/с|m/s",
      "v₂′":"проекция скорости второго тела после взаимодействия|second body’s velocity component after interaction|м/с|m/s",Eк:energy.Eк,Eп:energy.Eп})
  };
  const chemAmount={n:amount,m:"масса вещества|mass of substance|г|g",M:"молярная масса|molar mass|г/моль|g/mol",
    V:"объём газа|gas volume|л|L","Vₘ":"молярный объём при данных условиях|molar volume at the stated conditions|л/моль|L/mol",N:nAtoms,"Nₐ":avogadro};
  const solution={ω:"массовая доля растворённого вещества|mass fraction of solute",
    "m(вещества)":"масса растворённого вещества|mass of solute","m(растворённого вещества)":"масса растворённого вещества|mass of solute",
    "m(раствора)":"масса раствора|mass of solution","m(воды)":"масса воды|mass of water",
    "m₁":"масса первого раствора|mass of first solution","m₂":"масса второго раствора|mass of second solution",
    "ω₁":"массовая доля в первом растворе|mass fraction in the first solution","ω₂":"массовая доля во втором растворе|mass fraction in the second solution"};
  const chemistry={
    "chem-calc":s=>s.includes("ω")?solution:chemAmount,"pr-stoich":chemAmount,"pr-solutions":solution,
    "pr-mass":{"Mᵣ":"относительная молекулярная или формульная масса|relative molecular or formula mass","Aᵣ":"относительная атомная масса|relative atomic mass",
      ω:"массовая доля элемента|mass fraction of the element",n:"число атомов данного элемента в формуле|number of atoms of this element in the formula"},
    "pr-yield":{η:"выход продукта в процентах|percentage yield|%|%","m(практ.)":"масса полученного продукта|actual mass of product",
      "m(теор.)":"теоретическая масса продукта|theoretical mass of product","m(чистого)":"масса чистого вещества|mass of pure substance",
      "m(образца)":"масса образца с примесями|mass of the impure sample","w(примесей)":"массовая доля примесей в долях единицы|mass fraction of impurities as a decimal"}
  };
  const sets={physics,chemistry,geography:{},informatics,math14:elementary,math511:{...algebra,...geometry}};
  function scienceSource(text,id){
    let parts=text.split(/\s+\|\s+/).filter(t=>t.includes("=")||t.includes("≈"));
    if(!parts.length)return "";
    // Do not read a second equality giving the unit of measurement as a law.
    if(["electrostatics","energy","gravity-weight","pr-heat","phase","heat","lenses"].includes(id))parts=parts.slice(0,1);
    let s=parts.join(" ");
    if(/^\s*\d/.test(s)&&!/^\s*1\s*\/\s*[FR]/.test(s))return "";
    if(id==="motion"&&s.startsWith("t ="))return "t s";
    if(id==="pr-kinematics"&&/1000\s*\//.test(s))return "";
    if(id==="electricity"||id==="waves")s=s.replace(/(\d)\s+(?:m|s|A|V)(?=\s|$|\/)/g,"$1");
    if(id==="em-waves"&&s.includes("≈"))return "λ";
    if(id==="electrostatics"&&s.includes("k"))s=s.split(",")[0];
    if((id==="chem-calc"&&s.includes("ω"))||id==="pr-solutions"||id==="pr-yield")return s;
    if(id!=="motion"&&id!=="pr-kinematics")s=s.replace(/\bat\b/g," ");
    return s.replace(/[’']s\b/g," ").replace(/[a-zA-Z]+(?:_[a-zA-Z]+)?/g,word=>
      word.length===1||/^(?:E_k|E_p|F_gravity|F_friction|F_buoyancy|F_spring|A_useful|A_input|mv|mc|at|mg|mgh|pV|RT|kT|Lm|qm|Ft)$/.test(word)?word:" ");
  }
  function source(text,id){
    let s=text.split(/\s+\|\s+|[;—]/).filter(t=>t.includes("=")).join(" ");
    if(["pr-percent","pr-probability","g-polygons"].includes(id)&&text.includes(" | "))s=text.split(" | ")[1];
    if(id==="pr-numsys")s=s.split("(")[0].replaceAll("ⁱ"," i ");
    if(id==="motion")s=s.replace(/\bkm\/h\b/g,"").replace(/(\d)\s+(?:s|m|km|h)\b/g,"$1");
    if(id==="powers")s=s.replaceAll("ᵐ"," m ").replaceAll("ⁿ"," n ");
    if(id==="pr-word"&&!/p\s*%/.test(s))s=s.replace(/\ba\b/g," ");
    if(id==="logs")s=s.replaceAll("ₐ"," a ").replaceAll("ⁿ","n");
    // Match whole words first so "circumference" cannot produce eleven symbols.
    return s.replace(/(?:arcsin|arccos|arctan|arcctg|arctg|sin|cos|tan|cot|ctg|tg|log|ln|lg|max|min|lim)\b(?=[^a-z]|$)/g," ")
      .replace(/[A-Za-z]+(?:_[A-Za-z]+)?/g,word=>
        word.length===1||/^(?:ab|ac|bc|abc|ax|px|bx|ay|by|xy|bd|ad|kx|rx|rh|Rl|Rh|AB|CM|AM|BM|S_base|S_total|S_lateral)$/.test(word)?word:" ");
  }
  return (sid,id,text)=>{
    const set=sets[sid];
    if(!set)return null;
    const def=set[id];
    if(!def)return {};
    const terms=typeof def==="function"?def(text):def;
    const dict={},en=SP.courseText.english;
    for(const [name,value] of Object.entries(terms)){
      let key=en&&englishFormulaSymbols[name]||name;
      if(name==="Sосн"&&text.includes("S_осн"))key="S_осн";
      if(name==="Sбок"&&text.includes("S_бок"))key="S_бок";
      const fields=value.split("|");
      dict[key]=[fields[+en],fields[2+Number(en)]||""];
    }
    if(id==="g-vectors"&&/AB\s*=\s*\(/.test(text))dict.AB=[en?"vector from A to B":"вектор от A к B",""];
    const names=Object.keys(dict).sort((a,b)=>b.length-a.length);
    const str=sid==="physics"||sid==="chemistry"?scienceSource(text,id):source(text,id),out={};
    for(let i=0;i<str.length;i++){
      const token=names.find(k=>str.startsWith(k,i));
      if(token){out[token]=dict[token];i+=token.length-1}
    }
    return out;
  };
})();
