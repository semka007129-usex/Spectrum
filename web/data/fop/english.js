/* ==========================================================================
   1.5 · Английский язык 5–11 класс: грамматика подробно, темы и письмо (ФОП ООО и СОО).
   Слова и фразы озвучиваются виджетом speak (встроенные английские записи).
   ========================================================================== */
"use strict";
(function () {

/* ---------- Грамматика (5–8) ---------- */
SP.extend("english", { into: "Грамматика", lessons: [
  {
    id: "articles-use", title: "Articles: a/an, the или без артикля", grade: "6–8",
    lead: "Когда говорить a cat, когда the cat, а когда артикль не нужен совсем.",
    blocks: [
      P("**Артикль** — маленькое слово перед существительным. **A/an** — «какой-то, один из многих» (говорим впервые). **The** — «тот самый, известный». **A** — перед согласным звуком (a cat), **an** — перед гласным звуком (an apple, an hour)."),
      T(["Артикль", "Когда", "Пример"], [["a / an", "впервые упоминаем один предмет; профессия", "I saw **a** dog. She is **a** doctor."], ["the", "предмет уже знаком или единственный в своём роде", "**The** dog was big. **The** Sun, **the** Moon."], ["the", "реки, моря, горы (цепи), музыкальные инструменты", "**the** Volga, **the** Alps, play **the** piano"], ["— (нулевой)", "имена, страны, города, языки, спорт, приёмы пищи", "Moscow, Russia, English, play football, have breakfast"]]),
      W("compare", { a: { t: "a / an", items: ["There is **a** cat in the garden.", "Я говорю о коте впервые"] }, b: { t: "the", items: ["**The** cat is black.", "Это тот самый кот"] } }),
      NOTE("Важен **звук**, а не буква: **an** hour (h не читается), **a** university [juː].", "Тонкость", "warn"),
    ],
    terms: [["Article", "артикль — служебное слово перед существительным"]],
    tasks: [
      { type: "fill", q: "Вставь a, an или the.", text: "I have [a] dog and [an] umbrella. [The] Sun is a star.", extra: ["—"] },
      { type: "single", q: "She plays ___ piano.", options: ["the", "a", "—"], answer: 0 },
      { type: "single", q: "We live in ___ Russia.", options: ["—", "the", "a"], answer: 0 },
      { type: "single", q: "It took me ___ hour.", options: ["an", "a", "the"], answer: 0 },
      { type: "sort", q: "Нужен ли the?", groups: ["the", "без артикля"], items: [["Volga", 0], ["Alps", 0], ["Atlantic Ocean", 0], ["Moscow", 1], ["football", 1], ["English", 1]] },
    ],
  },
  {
    id: "countable", title: "Countable and uncountable: some, any, much, many", grade: "5–6",
    lead: "Яблоки можно посчитать, а молоко нет. Как сказать «немного», «много» и «нисколько».",
    blocks: [
      W("compare", { a: { t: "Countable — исчисляемые", items: ["можно посчитать: an apple, two apples", "**many** apples, **a few** apples", "How **many**?"] }, b: { t: "Uncountable — неисчисляемые", items: ["нельзя посчитать поштучно: milk, water, bread, money, advice", "**much** milk, **a little** milk", "How **much**?"] } }),
      T(["Слово", "Где", "Пример"], [["some", "утверждения; вежливые просьбы", "I have **some** apples. Would you like **some** tea?"], ["any", "вопросы и отрицания", "Do you have **any** milk? I don't have **any** money."], ["no", "вместо not any", "There is **no** bread."], ["a lot of", "много — с любыми", "**a lot of** books, **a lot of** water"]]),
      T(["", "some-", "any-", "no-"], [["люди", "somebody — кто-то", "anybody — кто-нибудь", "nobody — никто"], ["вещи", "something — что-то", "anything — что-нибудь", "nothing — ничего"], ["места", "somewhere — где-то", "anywhere — где-нибудь", "nowhere — нигде"]]),
      NOTE("Неисчисляемые существительные стоят в **единственном** числе: The news **is** good. The money **is** on the table. Чтобы посчитать, используют «меры»: **a cup of** tea, **a loaf of** bread, **a piece of** advice.", "Запомни", "warn"),
    ],
    terms: [["Countable noun", "исчисляемое существительное"], ["Uncountable noun", "неисчисляемое существительное"]],
    tasks: [
      { type: "sort", q: "Countable или uncountable?", groups: ["Countable", "Uncountable"], items: [["apple", 0], ["book", 0], ["chair", 0], ["milk", 1], ["water", 1], ["advice", 1]] },
      { type: "single", q: "How ___ sugar do you need?", options: ["much", "many", "a few"], answer: 0 },
      { type: "single", q: "There aren't ___ eggs in the fridge.", options: ["any", "some", "much"], answer: 0 },
      { type: "fill", q: "Вставь some или any.", text: "I'd like [some] juice. Have you got [any] brothers?", extra: ["no"] },
      { type: "single", q: "Как сказать «никто не пришёл»?", options: ["Nobody came.", "Anybody came.", "Somebody didn't come."], answer: 0 },
    ],
  },
] });

/* ---------- Новый раздел: времена и конструкции (6–11) ---------- */
SP.extend("english", { at: 2, sections: [{   // сразу после «Грамматики»
  title: "Грамматика: времена и конструкции",
  lessons: [
    {
      id: "past-cont", title: "Past Continuous и used to", grade: "6–8",
      lead: "I was reading when the phone rang. — процесс в прошлом. И как сказать «раньше я…».",
      blocks: [
        P("**Past Continuous** — длительное прошедшее: действие **было в процессе** в определённый момент прошлого. Строится так: **was / were + глагол-ing**."),
        T(["", "Пример"], [["+", "I **was reading** at 7 o'clock yesterday."], ["−", "They **weren't playing**."], ["?", "**Were** you **sleeping**?"]]),
        W("compare", { a: { t: "Past Continuous — фон, процесс", items: ["I **was reading**…", "что происходило"] }, b: { t: "Past Simple — короткое событие", items: ["…when the phone **rang**.", "что случилось на этом фоне"] } }),
        H("used to — «раньше, бывало»"),
        P("**used to + глагол** — привычка или состояние в прошлом, которых **больше нет**: I **used to** live in Kazan (раньше жил, теперь нет). Вопрос: **Did** you **use to**…? Отрицание: I **didn't use to**…"),
        NOTE("Слова-подсказки Past Continuous: **while** (в то время как), **when**, **at 5 o'clock yesterday**, **all day yesterday**.", "Подсказки"),
      ],
      terms: [["Past Continuous", "прошедшее длительное время: действие в процессе в прошлом"], ["used to", "конструкция для прошлых привычек и состояний, которых больше нет"]],
      tasks: [
        { type: "single", q: "I ___ TV when you called.", options: ["was watching", "watched", "am watching"], answer: 0 },
        { type: "single", q: "They ___ football at 5 pm yesterday.", options: ["were playing", "was playing", "played"], answer: 0 },
        { type: "fill", q: "Past Continuous или Past Simple?", text: "While I [was walking] home, it [started] to rain.", extra: ["walked", "was starting"] },
        { type: "single", q: "I ___ have long hair, but now it's short.", options: ["used to", "use to", "was used"], answer: 0 },
        { type: "tf", q: "Верно или неверно?", items: [["Past Continuous строится с was/were + -ing", true], ["used to описывает привычку в настоящем", false]] },
      ],
    },
    {
      id: "past-perfect", title: "Past Perfect и Present Perfect Continuous", grade: "8–9",
      lead: "Действие до другого действия в прошлом и действие, которое длится до сих пор.",
      blocks: [
        T(["Время", "Формула", "Когда", "Пример"], [["Past Perfect", "had + V3", "действие **раньше** другого действия в прошлом", "When we arrived, the film **had** already **started**."], ["Present Perfect Continuous", "have/has been + V-ing", "действие началось в прошлом и **длится до сих пор**", "I **have been learning** English for 5 years."]]),
        W("compare", { a: { t: "Past Simple", items: ["When we arrived, the film **started**.", "пришли — и фильм начался"] }, b: { t: "Past Perfect", items: ["When we arrived, the film **had started**.", "фильм начался ещё до нашего прихода"] } }),
        W("type", { title: "Подсказки · клик — пауза", lines: ["Past Perfect: already, just, before, after, by the time", "Present Perfect Continuous: for (в течение), since (с тех пор как)", "for 3 hours / for two years", "since Monday / since 2020"] }),
        NOTE("**for** — с периодом времени (for an hour), **since** — с моментом начала (since 9 o'clock).", "for или since", "warn"),
      ],
      terms: [["Past Perfect", "предпрошедшее время: действие до другого прошлого действия"], ["Present Perfect Continuous", "действие, начавшееся в прошлом и продолжающееся сейчас"]],
      tasks: [
        { type: "single", q: "By the time I came, they ___ dinner.", options: ["had eaten", "ate", "have eaten"], answer: 0 },
        { type: "single", q: "She ___ for two hours.", options: ["has been reading", "had read", "is reading"], answer: 0 },
        { type: "fill", q: "Вставь for или since.", text: "I have lived here [since] 2015. He has been waiting [for] an hour.", extra: ["ago"] },
        { type: "match", q: "Соотнеси время и формулу.", pairs: [["Past Perfect", "had + V3"], ["Present Perfect", "have/has + V3"], ["Present Perfect Continuous", "have/has been + V-ing"]] },
        { type: "tf", q: "Верно или неверно?", items: [["Past Perfect показывает действие, случившееся раньше другого в прошлом", true], ["since используется с периодом времени (since two hours)", false]] },
      ],
    },
    {
      id: "modals", title: "Modal verbs: can, could, must, have to, should, may, might", grade: "7–9",
      lead: "Умею, должен, следует, можно, возможно — модальные глаголы и их оттенки.",
      blocks: [
        T(["Глагол", "Значение", "Пример"], [["can / could", "умение, возможность; could — в прошлом или вежливо", "I **can** swim. **Could** you help me?"], ["must", "обязанность по собственному убеждению; запрет (mustn't)", "I **must** study. You **mustn't** smoke here."], ["have to", "необходимость из-за обстоятельств", "I **have to** get up at 6 — school starts early."], ["should", "совет", "You **should** see a doctor."], ["may / might", "разрешение (may), вероятность (might — меньше уверенности)", "**May** I come in? It **might** rain."], ["needn't / don't have to", "нет необходимости", "You **needn't** hurry."]]),
      W("compare", { a: { t: "mustn't — запрещено", items: ["You **mustn't** cross the road here.", "нельзя!"] }, b: { t: "don't have to — не обязательно", items: ["You **don't have to** wear a uniform.", "можно, но не нужно"] } }),
        NOTE("После модального глагола — глагол **без to** и без -s: She **can swim** (не can to swim, не can swims). Исключение — **have to**, **ought to**.", "Правило", "warn"),
        W("speak", { title: "Послушай и повтори", words: [["Can I open the window?", "", "Можно открыть окно?"], ["You should drink more water.", "", "Тебе следует пить больше воды."], ["We must protect nature.", "", "Мы должны защищать природу."], ["It might snow tomorrow.", "", "Завтра, возможно, пойдёт снег."]] }),
      ],
      terms: [["Modal verb", "модальный глагол — выражает умение, обязанность, совет, разрешение или вероятность"]],
      tasks: [
        { type: "match", q: "Соотнеси глагол и значение.", pairs: [["can", "умение"], ["should", "совет"], ["must", "обязанность"], ["might", "вероятность"]] },
        { type: "single", q: "You ___ talk in the library. It's forbidden.", options: ["mustn't", "don't have to", "should"], answer: 0 },
        { type: "single", q: "It's Sunday. I ___ get up early.", options: ["don't have to", "mustn't", "can't to"], answer: 0 },
        { type: "single", q: "Какая фраза правильная?", options: ["She can dance.", "She can to dance.", "She cans dance."], answer: 0 },
        { type: "fill", q: "Вставь подходящий глагол.", text: "You look ill. You [should] stay in bed. [May] I come in?", extra: ["must to"] },
      ],
    },
    {
      id: "conditionals", title: "Conditionals: условные предложения 0, 1, 2, 3", grade: "8–10",
      lead: "If it rains, I will stay at home. If I were you… Четыре типа условий — от реального до невозможного.",
      blocks: [
        T(["Тип", "Формула", "Значение", "Пример"], [["Zero", "If + Present, Present", "общая истина, закон природы", "If you heat ice, it **melts**."], ["First", "If + Present, will + V", "реальное условие в будущем", "If it **rains**, I **will stay** at home."], ["Second", "If + Past, would + V", "нереальное в настоящем или будущем", "If I **had** a million, I **would travel**."], ["Third", "If + Past Perfect, would have + V3", "нереальное в прошлом (уже не изменить)", "If I **had studied**, I **would have passed**."]]),
        STEPS([["0", "всегда так — факт"], ["1", "вероятно случится"], ["2", "маловероятно, мечта"], ["3", "уже не случилось — сожаление о прошлом"]], "От реального к невозможному"),
        NOTE("В части с **if** **will не ставится**: If it rains (не If it will rain)… А во втором типе с **I/he/she** часто говорят **were**: «If I **were** you, I would…» — «На твоём месте я бы…».", "Внимание", "warn"),
      ],
      terms: [["Conditional", "условное предложение"]],
      tasks: [
        { type: "single", q: "If it ___ tomorrow, we will go to the beach.", options: ["is sunny", "will be sunny", "was sunny"], answer: 0 },
        { type: "single", q: "If I ___ rich, I would buy a castle.", options: ["were", "am", "will be"], answer: 0 },
        { type: "match", q: "Определи тип условного предложения.", pairs: [["If you heat water, it boils.", "Zero"], ["If you call me, I will come.", "First"], ["If I had wings, I would fly.", "Second"], ["If he had run, he would have caught the bus.", "Third"]] },
        { type: "fill", q: "Вставь глагол.", text: "If I [were] you, I [would] apologise.", extra: ["will", "am"] },
        { type: "tf", q: "Верно или неверно?", items: [["В части с if нельзя ставить will", true], ["Third Conditional — о реальном будущем", false]] },
      ],
    },
    {
      id: "gerund-inf", title: "Gerund and infinitive: doing или to do?", grade: "8–10",
      lead: "I enjoy reading, но I want to read. После каких глаголов -ing, а после каких — to.",
      blocks: [
        W("compare", { a: { t: "+ -ing (герундий)", items: ["enjoy, like, love, hate, finish, mind, avoid, practise, keep, stop", "I **enjoy reading**.", "после предлогов: interested **in** read**ing**"] }, b: { t: "+ to (инфинитив)", items: ["want, decide, hope, plan, agree, promise, learn, would like", "I **want to read**.", "после прилагательных: It's easy **to learn**."] } }),
        T(["Глагол", "+ -ing", "+ to"], [["stop", "I **stopped eating** sweets. (бросил есть)", "I **stopped to eat**. (остановился, чтобы поесть)"], ["remember", "I **remember meeting** him. (помню, как встретил)", "**Remember to call** me! (не забудь позвонить)"], ["try", "**Try opening** the window. (попробуй как способ)", "I **tried to open** it. (пытался, старался)"]]),
        NOTE("После **make** и **let** — инфинитив **без to**: My mum **made me clean** my room. **Let me help** you.", "Особый случай", "warn"),
      ],
      terms: [["Gerund", "герундий — форма глагола с -ing, которая работает как существительное"], ["Infinitive", "инфинитив — начальная форма глагола (to do)"]],
      tasks: [
        { type: "sort", q: "-ing или to?", groups: ["+ -ing", "+ to"], items: [["enjoy", 0], ["finish", 0], ["avoid", 0], ["want", 1], ["decide", 1], ["hope", 1]] },
        { type: "single", q: "I'm interested in ___ photos.", options: ["taking", "to take", "take"], answer: 0 },
        { type: "single", q: "She decided ___ a new phone.", options: ["to buy", "buying", "buy"], answer: 0 },
        { type: "single", q: "«Не забудь купить хлеб!»", options: ["Remember to buy bread!", "Remember buying bread!"], answer: 0, noShuffle: true },
        { type: "single", q: "My teacher made me ___ the text again.", options: ["read", "to read", "reading"], answer: 0 },
      ],
    },
    {
      id: "relative", title: "Relative clauses: who, which, that, whose, where", grade: "8–10",
      lead: "The girl who lives next door… — как соединить два предложения в одно.",
      blocks: [
        T(["Слово", "Для чего", "Пример"], [["who", "о людях", "The boy **who** won the race is my friend."], ["which", "о предметах и животных", "The book **which** I bought is great."], ["that", "о людях и предметах (неофициально)", "The film **that** we watched was funny."], ["whose", "чей", "The girl **whose** dog is lost is crying."], ["where", "где (о месте)", "This is the town **where** I was born."], ["when", "когда (о времени)", "I remember the day **when** we met."]]),
        W("compare", { a: { t: "Два предложения", items: ["I have a friend.", "She speaks five languages."] }, b: { t: "Одно предложение", items: ["I have a friend **who** speaks five languages."] } }),
        NOTE("Если придаточное добавляет **лишнюю** информацию, его выделяют запятыми, и **that** там нельзя: «Moscow, **which** is the capital of Russia, is huge».", "Запятые", "warn"),
      ],
      terms: [["Relative clause", "определительное придаточное предложение"]],
      tasks: [
        { type: "fill", q: "Вставь who, which или where.", text: "The woman [who] teaches us is kind. The house [where] I live is old. The cake [which] you made is tasty.", extra: ["whose"] },
        { type: "single", q: "That's the man ___ car was stolen.", options: ["whose", "who", "which"], answer: 0 },
        { type: "single", q: "Moscow, ___ is the capital of Russia, is very big.", options: ["which", "that", "who"], answer: 0 },
        { type: "match", q: "Соотнеси слово и что оно обозначает.", pairs: [["who", "люди"], ["which", "предметы"], ["where", "место"], ["whose", "принадлежность"]] },
        { type: "tf", q: "Верно или неверно?", items: [["who используют, когда говорят о людях", true], ["that можно ставить после запятой", false]] },
      ],
    },
    {
      id: "phrasal", title: "Phrasal verbs: get up, look for, give up…", grade: "8–11",
      lead: "Глагол + маленькое словечко = новое значение. Самые нужные фразовые глаголы для ОГЭ и ЕГЭ.",
      blocks: [
        P("**Фразовый глагол** — глагол с наречием или предлогом, который вместе с ним получает **новое значение**: look (смотреть) → **look for** (искать), **look after** (заботиться)."),
        W("speak", { title: "Самые частые фразовые глаголы · нажми", words: [["get up", "", "вставать"], ["look for", "", "искать"], ["look after", "", "заботиться"], ["give up", "", "бросить, сдаться"], ["turn on / turn off", "", "включить / выключить"], ["put on / take off", "", "надеть / снять"], ["find out", "", "выяснить"], ["go on", "", "продолжать"], ["make up", "", "выдумать; помириться"], ["run out of", "", "закончиться (о запасах)"]] }),
        T(["Глагол", "Значения"], [["get", "get up — вставать; get on — ладить; get over — оправиться"], ["look", "look for — искать; look after — присматривать; look forward to — ждать с нетерпением"], ["take", "take off — снять, взлететь; take after — быть похожим (на родственника)"], ["give", "give up — бросить; give back — вернуть; give in — уступить"]]),
        NOTE("После **look forward to** глагол ставится с **-ing**: I'm looking forward to **seeing** you. Это частая ловушка в письме!", "Ловушка", "warn"),
      ],
      terms: [["Phrasal verb", "фразовый глагол — глагол с частицей, имеющий новое значение"]],
      tasks: [
        { type: "match", q: "Соотнеси фразовый глагол и перевод.", pairs: [["look for", "искать"], ["give up", "бросить"], ["find out", "выяснить"], ["look after", "заботиться"]] },
        { type: "single", q: "Please ___ the light, it's dark.", options: ["turn on", "turn off", "turn up"], answer: 0 },
        { type: "single", q: "She takes ___ her mother — they look very similar.", options: ["after", "off", "up"], answer: 0 },
        { type: "single", q: "I'm looking forward to ___ from you.", options: ["hearing", "hear", "to hear"], answer: 0 },
        { type: "fill", q: "Вставь частицу.", text: "Put [on] your coat, it's cold. We have run [out] of milk.", extra: ["up"] },
      ],
    },
    {
      id: "tenses-review", title: "Все 12 времён английского языка: сводная таблица", grade: "9–11",
      lead: "Simple, Continuous, Perfect, Perfect Continuous в настоящем, прошлом и будущем — на одной странице.",
      blocks: [
        P("В английском **12 времён**: 3 времени (настоящее, прошедшее, будущее) × 4 вида (Simple, Continuous, Perfect, Perfect Continuous). На ЕГЭ чаще всего встречаются 8 из них."),
        T(["", "Present", "Past", "Future"], [["**Simple** — факт, регулярность", "I **work**. He **works**.", "I **worked**.", "I **will work**."], ["**Continuous** — процесс", "I **am working**.", "I **was working**.", "I **will be working**."], ["**Perfect** — результат к моменту", "I **have worked**.", "I **had worked**.", "I **will have worked**."], ["**Perfect Continuous** — длится до момента", "I **have been working**.", "I **had been working**.", "I **will have been working**."]]),
        W("type", { title: "Маркеры времён · клик — пауза", lines: ["Present Simple — always, usually, every day", "Present Continuous — now, at the moment, Look!", "Past Simple — yesterday, last year, ago", "Present Perfect — already, just, yet, ever, never", "Past Continuous — at 5 pm yesterday, while", "Past Perfect — by the time, before (в прошлом)", "Future Simple — tomorrow, next week, I think", "Present Perfect Continuous — for, since, all day"] }),
        STEPS([["Факт или процесс?", "Simple или Continuous"], ["Важен результат?", "Perfect"], ["Когда?", "настоящее, прошлое или будущее"], ["Есть маркер?", "подскажет время"]], "Как выбрать время"),
      ],
      terms: [["Tense", "время глагола"], ["Aspect", "вид: Simple, Continuous, Perfect, Perfect Continuous"]],
      tasks: [
        { type: "match", q: "Соотнеси маркер и время.", pairs: [["yesterday", "Past Simple"], ["now", "Present Continuous"], ["already", "Present Perfect"], ["for two hours (до сих пор)", "Present Perfect Continuous"]] },
        { type: "single", q: "Look! It ___.", options: ["is snowing", "snows", "has snowed"], answer: 0 },
        { type: "single", q: "I ___ my homework already.", options: ["have done", "did", "am doing"], answer: 0 },
        { type: "single", q: "This time tomorrow I ___ on the beach.", options: ["will be lying", "lie", "lay"], answer: 0 },
        { type: "input", q: "Сколько всего времён в английском языке (по таблице)?", answer: ["12"] },
        { type: "single", q: "She ___ to school every day.", options: ["goes", "is going", "has gone"], answer: 0 },
      ],
    },
  ],
}] });

/* ---------- Темы для общения ---------- */
SP.extend("english", { into: "Темы для общения", lessons: [
  {
    id: "school-life", title: "School life — школьная жизнь", grade: "6–8",
    lead: "Школьные предметы, расписание и школа в Британии: рассказываем о своей учёбе.",
    blocks: [
      W("speak", { title: "Школьные предметы · нажми", words: [["Maths", "[mæθs]", "математика"], ["Russian", "[ˈrʌʃn]", "русский язык"], ["Literature", "[ˈlɪtrətʃə]", "литература"], ["History", "[ˈhɪstri]", "история"], ["Biology", "[baɪˈɒlədʒi]", "биология"], ["Physics", "[ˈfɪzɪks]", "физика"], ["Chemistry", "[ˈkemɪstri]", "химия"], ["PE", "[ˌpiː ˈiː]", "физкультура"], ["IT", "[ˌaɪ ˈtiː]", "информатика"]] }),
      W("compare", { a: { t: "Школа в России", items: ["оценки от 2 до 5", "11 классов", "ОГЭ в 9-м, ЕГЭ в 11-м"] }, b: { t: "School in the UK", items: ["оценки буквами (A, B, C…) или 1–9", "school uniform почти везде", "GCSE exams at 16, A-levels at 18"] } }),
      T(["Фраза", "Перевод"], [["My favourite subject is History.", "Мой любимый предмет — история."], ["We have six lessons on Monday.", "В понедельник у нас шесть уроков."], ["I'm good at Maths.", "Я хорошо знаю математику."], ["We have a break after each lesson.", "После каждого урока у нас перемена."]]),
    ],
    terms: [["subject", "школьный предмет"], ["timetable", "расписание"], ["break", "перемена"]],
    tasks: [
      { type: "match", q: "Соотнеси предмет и перевод.", pairs: [["Physics", "физика"], ["Chemistry", "химия"], ["Literature", "литература"], ["PE", "физкультура"]] },
      { type: "single", q: "Как сказать «Я хорошо знаю математику»?", options: ["I'm good at Maths.", "I'm good in Maths.", "I good Maths."], answer: 0 },
      { type: "single", q: "Что такое timetable?", options: ["расписание", "таблица умножения", "перемена"], answer: 0 },
      { type: "input", q: "Переведи: «перемена» (одно слово)", answer: ["break"] },
      { type: "tf", q: "Верно или неверно?", items: [["В Британии в 16 лет сдают экзамены GCSE", true], ["Biology — это химия", false]] },
    ],
  },
  {
    id: "shopping", title: "Shopping and money — покупки и деньги", grade: "6–7",
    lead: "How much is it? — фразы для магазина, названия магазинов и денег.",
    blocks: [
      W("speak", { title: "Магазины · нажми", words: [["supermarket", "", "супермаркет"], ["bakery", "", "булочная"], ["chemist's", "", "аптека"], ["bookshop", "", "книжный магазин"], ["clothes shop", "", "магазин одежды"], ["market", "", "рынок"]] }),
      T(["Покупатель", "Продавец"], [["How much is this T-shirt?", "It's ten pounds."], ["Can I try it on?", "Of course. The fitting room is over there."], ["I'll take it.", "Would you like a bag?"], ["Can I pay by card?", "Yes, sure."]]),
      CARDS([["pound (£)", "фунт стерлингов — деньги Великобритании"], ["penny / pence", "пенни — 1/100 фунта"], ["dollar ($)", "доллар США"], ["cent", "цент — 1/100 доллара"], ["rouble (₽)", "рубль"], ["change", "сдача"], ["receipt", "чек"]], "Деньги · нажми"),
      NOTE("Цену читают так: **£4.50** — «four pounds fifty», **$9.99** — «nine ninety-nine».", "Как сказать цену", "fact"),
    ],
    terms: [["change", "сдача"], ["receipt", "чек"], ["discount", "скидка"]],
    tasks: [
      { type: "match", q: "Где это купить?", pairs: [["bread", "bakery"], ["medicine", "chemist's"], ["a novel", "bookshop"], ["jeans", "clothes shop"]] },
      { type: "single", q: "Как спросить цену?", options: ["How much is it?", "How many is it?", "What cost?"], answer: 0 },
      { type: "single", q: "Что значит «Can I try it on?»", options: ["Можно примерить?", "Можно вернуть?", "Можно заплатить картой?"], answer: 0 },
      { type: "input", q: "Как по-английски «сдача» (деньги)?", answer: ["change"] },
      { type: "tf", q: "Верно или неверно?", items: [["Деньги Великобритании — фунт стерлингов", true], ["receipt значит «рецепт торта»", false]] },
    ],
  },
  {
    id: "health-en", title: "Health and healthy lifestyle — здоровье", grade: "7–9",
    lead: "At the doctor's: что болит, советы врача и здоровый образ жизни.",
    blocks: [
      W("speak", { title: "Что болит · нажми", words: [["I have a headache.", "", "У меня болит голова."], ["I have a sore throat.", "", "У меня болит горло."], ["I have a temperature.", "", "У меня температура."], ["I have a cough.", "", "У меня кашель."], ["I have a stomachache.", "", "У меня болит живот."], ["I feel sick.", "", "Меня тошнит."]] }),
      T(["Healthy habits", "Unhealthy habits"], [["eat fruit and vegetables", "eat too much fast food"], ["do sport / exercise", "sit at the computer all day"], ["sleep 8–9 hours", "go to bed late"], ["drink water", "drink a lot of fizzy drinks"]]),
      W("compare", { a: { t: "Doctor", items: ["What's the matter?", "You should stay in bed.", "Take this medicine twice a day."] }, b: { t: "Patient", items: ["I don't feel well.", "I have a headache.", "Thank you, doctor."] } }),
      NOTE("«**An apple a day keeps the doctor away**» — «Кто яблоко в день съедает, у того доктор не бывает». Английская пословица о здоровом питании.", "Пословица", "fact"),
    ],
    terms: [["healthy", "здоровый, полезный"], ["medicine", "лекарство"]],
    tasks: [
      { type: "match", q: "Соотнеси фразу и перевод.", pairs: [["headache", "головная боль"], ["sore throat", "больное горло"], ["cough", "кашель"], ["temperature", "температура"]] },
      { type: "sort", q: "Полезная или вредная привычка?", groups: ["Healthy", "Unhealthy"], items: [["do exercise", 0], ["eat vegetables", 0], ["sleep well", 0], ["eat fast food", 1], ["go to bed late", 1]] },
      { type: "single", q: "Что спрашивает врач?", options: ["What's the matter?", "How much is it?", "Where are you from?"], answer: 0 },
      { type: "single", q: "You have a cold. You ___ stay at home.", options: ["should", "shouldn't", "can't"], answer: 0 },
      { type: "tf", q: "Верно или неверно?", items: [["«I feel sick» значит «меня тошнит»", true], ["Healthy значит «вредный»", false]] },
    ],
  },
  {
    id: "travel", title: "Travelling — путешествия: аэропорт, вокзал, гостиница", grade: "7–9",
    lead: "Как зарегистрироваться на рейс, спросить дорогу и заселиться в отель по-английски.",
    blocks: [
      W("speak", { title: "Путешествие · нажми", words: [["passport", "", "паспорт"], ["ticket", "", "билет"], ["luggage", "", "багаж"], ["boarding pass", "", "посадочный талон"], ["departure / arrival", "", "отправление / прибытие"], ["platform", "", "платформа"], ["reception", "", "стойка регистрации в отеле"], ["sightseeing", "", "экскурсии по городу"]] }),
      TABS([
        ["At the airport", [T(["Фраза", "Перевод"], [["Can I see your passport, please?", "Ваш паспорт, пожалуйста."], ["Window or aisle seat?", "Место у окна или у прохода?"], ["Your flight is delayed.", "Ваш рейс задерживается."]])]],
        ["Asking the way", [T(["Фраза", "Перевод"], [["Excuse me, how can I get to the museum?", "Извините, как пройти к музею?"], ["Go straight on and turn left.", "Идите прямо и поверните налево."], ["It's on the corner.", "Это на углу."]])]],
        ["At the hotel", [T(["Фраза", "Перевод"], [["I have a reservation.", "У меня бронь."], ["Is breakfast included?", "Завтрак включён?"], ["What time is check-out?", "Во сколько нужно выселиться?"]])]],
      ], "Ситуации"),
      NOTE("Слово **luggage** (багаж) — **неисчисляемое**: much luggage, a piece of luggage.", "Грамматика", "warn"),
    ],
    terms: [["luggage", "багаж"], ["flight", "рейс, полёт"], ["reservation", "бронь"]],
    tasks: [
      { type: "match", q: "Соотнеси слово и перевод.", pairs: [["luggage", "багаж"], ["boarding pass", "посадочный талон"], ["departure", "отправление"], ["platform", "платформа"]] },
      { type: "single", q: "Как спросить дорогу?", options: ["How can I get to the station?", "How much is the station?", "Who is the station?"], answer: 0 },
      { type: "single", q: "«Go straight on» значит…", options: ["идите прямо", "поверните направо", "остановитесь"], answer: 0 },
      { type: "single", q: "How ___ luggage do you have?", options: ["much", "many", "a few"], answer: 0 },
      { type: "tf", q: "Верно или неверно?", items: [["«Your flight is delayed» — рейс задерживается", true], ["reception — это багажная лента", false]] },
    ],
  },
  {
    id: "environment", title: "Environment — экология и защита природы", grade: "8–10",
    lead: "Global warming, pollution, recycling: обсуждаем проблемы планеты на английском.",
    blocks: [
      W("speak", { title: "Экология · нажми", words: [["environment", "", "окружающая среда"], ["pollution", "", "загрязнение"], ["global warming", "", "глобальное потепление"], ["endangered species", "", "исчезающие виды"], ["recycling", "", "переработка отходов"], ["rubbish / litter", "", "мусор"], ["renewable energy", "", "возобновляемая энергия"], ["deforestation", "", "вырубка лесов"]] }),
      T(["Problem", "Solution"], [["air pollution", "use public transport, ride a bike"], ["too much rubbish", "reduce, reuse, recycle"], ["deforestation", "plant trees, use less paper"], ["endangered animals", "create nature reserves"]]),
      NOTE("Правило «**трёх R**»: **Reduce** (меньше покупай), **Reuse** (используй повторно), **Recycle** (сдавай на переработку).", "Three R's", "ok"),
      PICS([["img/photo/wind_farm.jpg", "Wind farm", "Ветряные электростанции — источник возобновляемой энергии."], ["img/photo/solar_panels.jpg", "Solar panels", "Солнечные батареи превращают свет в электричество."]], "Clean energy · нажми"),
    ],
    terms: [["pollution", "загрязнение"], ["recycling", "переработка отходов"], ["endangered", "находящийся под угрозой исчезновения"]],
    tasks: [
      { type: "match", q: "Соотнеси слово и перевод.", pairs: [["pollution", "загрязнение"], ["recycling", "переработка"], ["deforestation", "вырубка лесов"], ["global warming", "глобальное потепление"]] },
      { type: "order", q: "Расставь «три R» по порядку.", items: ["Reduce", "Reuse", "Recycle"] },
      { type: "single", q: "Как бороться с загрязнением воздуха?", options: ["use public transport", "cut down forests", "drive more cars"], answer: 0 },
      { type: "single", q: "Что такое renewable energy?", options: ["возобновляемая энергия: солнце, ветер", "энергия угля", "электрический ток"], answer: 0 },
      { type: "tf", q: "Верно или неверно?", items: [["Endangered species — исчезающие виды", true], ["Litter значит «чистота»", false]] },
    ],
  },
  {
    id: "technology", title: "Science, technology and the Internet", grade: "8–11",
    lead: "Гаджеты, интернет и великие изобретения — и как обсуждать плюсы и минусы технологий.",
    blocks: [
      W("speak", { title: "Технологии · нажми", words: [["device", "", "устройство"], ["invention", "", "изобретение"], ["social network", "", "социальная сеть"], ["download / upload", "", "скачать / загрузить"], ["artificial intelligence", "", "искусственный интеллект"], ["screen time", "", "время у экрана"]] }),
      W("compare", { a: { t: "Advantages", items: ["fast access to information", "communication with friends abroad", "online learning"] }, b: { t: "Disadvantages", items: ["addiction to gadgets", "fake news", "less physical activity"] } }),
      T(["Invention", "Inventor", "Year"], [["telephone", "Alexander Graham Bell", "1876"], ["radio", "Alexander Popov / Guglielmo Marconi", "1895"], ["light bulb (practical)", "Thomas Edison", "1879"], ["World Wide Web", "Tim Berners-Lee", "1989–1991"]]),
      NOTE("Полезные фразы для спора: **On the one hand…, on the other hand…** (с одной стороны…, с другой…), **In my opinion…** (по-моему), **I strongly believe…** (я твёрдо уверен).", "Phrases", "ok"),
    ],
    terms: [["device", "устройство"], ["invention", "изобретение"], ["artificial intelligence", "искусственный интеллект"]],
    tasks: [
      { type: "match", q: "Соотнеси изобретение и изобретателя.", pairs: [["telephone", "Bell"], ["World Wide Web", "Berners-Lee"], ["light bulb", "Edison"], ["radio", "Popov"]] },
      { type: "sort", q: "Advantage или disadvantage?", groups: ["Advantage", "Disadvantage"], items: [["online learning", 0], ["fast access to information", 0], ["fake news", 1], ["addiction to gadgets", 1]] },
      { type: "single", q: "«On the other hand» значит…", options: ["с другой стороны", "в другой руке", "в конце концов"], answer: 0 },
      { type: "input", q: "Переведи: «изобретение»", answer: ["invention", "an invention"] },
      { type: "tf", q: "Верно или неверно?", items: [["Artificial intelligence — искусственный интеллект", true], ["download значит «загрузить на сайт»", false]] },
    ],
  },
  {
    id: "jobs", title: "Jobs and future career — профессии и будущее", grade: "9–11",
    lead: "Кем ты хочешь стать? Профессии, качества и как рассказать о планах на будущее.",
    blocks: [
      W("speak", { title: "Профессии · нажми", words: [["engineer", "", "инженер"], ["programmer", "", "программист"], ["doctor", "", "врач"], ["lawyer", "", "юрист"], ["designer", "", "дизайнер"], ["scientist", "", "учёный"], ["teacher", "", "учитель"], ["journalist", "", "журналист"]] }),
      T(["Качество", "Перевод", "Нужно для…"], [["responsible", "ответственный", "doctor, pilot"], ["creative", "творческий", "designer, writer"], ["hard-working", "трудолюбивый", "любой профессии"], ["patient", "терпеливый", "teacher, nurse"], ["good at communication", "общительный", "manager, journalist"]]),
      W("type", { title: "Планы на будущее · клик — пауза", lines: ["I'm going to be an engineer.", "I'd like to work with people.", "I want to enter university.", "I'm planning to study IT."] }),
      NOTE("Для планов используют **be going to** и **would like to**: «I'**m going to** study medicine», «I'**d like to** become a vet».", "Грамматика", "fact"),
    ],
    terms: [["career", "карьера, профессиональный путь"], ["qualification", "квалификация"]],
    tasks: [
      { type: "match", q: "Соотнеси профессию и перевод.", pairs: [["engineer", "инженер"], ["lawyer", "юрист"], ["scientist", "учёный"], ["journalist", "журналист"]] },
      { type: "match", q: "Соотнеси качество и перевод.", pairs: [["responsible", "ответственный"], ["creative", "творческий"], ["patient", "терпеливый"]] },
      { type: "single", q: "I'm going ___ a doctor.", options: ["to be", "be", "being"], answer: 0 },
      { type: "single", q: "Какое качество особенно нужно учителю?", options: ["patient", "lazy", "rude"], answer: 0 },
      { type: "tf", q: "Верно или неверно?", items: [["«I'd like to» значит «я хотел бы»", true], ["programmer — это пилот", false]] },
    ],
  },
] });

/* ---------- Письмо: экзаменационный уровень ---------- */
SP.extend("english", { into: "Грамматика и письмо: экзаменационный уровень", lessons: [
  {
    id: "essay-en", title: "Writing: развёрнутое высказывание и эссе (ЕГЭ)", grade: "10–11",
    lead: "Как построить эссе «за и против» и высказывание с таблицей: план, связки, полезные фразы.",
    blocks: [
      P("На ЕГЭ в задании 38 нужно написать **развёрнутое письменное высказывание** (200–250 слов) — например, по результатам опроса из таблицы. Главное — чёткая **структура** и **логические связки**."),
      STEPS([["Introduction", "вступление: о чём исследование, тема"], ["Facts", "2–3 факта из таблицы: The most popular… / Only 10%…"], ["Comparison", "сравнение: …while…, compared to…"], ["Problem + solution", "проблема и способ решения"], ["Conclusion", "вывод: собственное мнение"]], "План высказывания"),
      T(["Назначение", "Связки"], [["Добавить", "Moreover, Furthermore, In addition, Besides"], ["Противопоставить", "However, On the other hand, Nevertheless, Although"], ["Привести пример", "For example, For instance, Such as"], ["Причина и следствие", "Because of, Therefore, As a result, That is why"], ["Подвести итог", "To sum up, In conclusion, All in all"]]),
      NOTE("Пиши в **нейтральном** стиле: без сокращений (do not, а не don't), без разговорных слов. Обязательно уложись в объём — меньше 180 слов оценивают в 0 баллов.", "Важно", "warn"),
    ],
    terms: [["Linking words", "связующие слова, которые соединяют части текста"], ["Essay", "эссе — короткое сочинение-рассуждение"]],
    tasks: [
      { type: "order", q: "Расставь части высказывания.", items: ["Introduction", "Facts from the table", "Comparison", "Problem and solution", "Conclusion"] },
      { type: "match", q: "Соотнеси связку и назначение.", pairs: [["However", "противопоставить"], ["Moreover", "добавить"], ["For instance", "привести пример"], ["In conclusion", "подвести итог"]] },
      { type: "single", q: "Какой стиль нужен в эссе?", options: ["нейтральный, без сокращений", "разговорный, со сленгом", "стихотворный"], answer: 0 },
      { type: "single", q: "Какая связка вводит следствие?", options: ["Therefore", "However", "For example"], answer: 0 },
      { type: "tf", q: "Верно или неверно?", items: [["В эссе лучше писать do not, а не don't", true], ["Вывод пишут в начале работы", false]] },
    ],
  },
] });

/* ---------- Генераторы тренажёра ---------- */
const fromList = (english, russian, list) => () => { const [w, right, ...wrong] = pick(list); return choice(generatedListPrompt(english, russian, w), right, wrong); };
SP.gen("english", ["articles-use"], fromList("Choose the article or the dash for no article: “{w}”", "Выбери артикль или тире, если артикль не нужен: «{w}»", [["She works as … doctor.", "a", "—", "an"], ["I ate … apple.", "an", "a", "—"], ["… Sun is very hot.", "The", "A", "—"], ["We live in … Moscow.", "—", "the", "a"], ["Please close … door you just opened.", "the", "an", "—"]]));
SP.gen("english", ["countable"], fromList("Choose the missing word: “{w}”", "Выбери слово: «{w}»", [["How … money do you have?", "much", "many"], ["How … books are there?", "many", "much"], ["How … milk do we need?", "much", "many"], ["Would you like … tea?", "some", "many"], ["There is … bread left.", "no", "many"]]));
SP.gen("english", ["conditionals"], fromList("Choose the correct form: “{w}”", "Выбери форму: «{w}»", [["If it rains, I … at home.", "will stay", "would stay", "stayed"], ["If I were rich, I … a castle.", "would buy", "will buy", "bought"], ["If ice gets warm enough, it … .", "melts", "would melt", "melted"], ["If he had studied, he … the exam.", "would have passed", "will pass", "passed"]]));
SP.gen("english", ["modals"], fromList("Choose the modal verb: “{w}”", "Выбери модальный глагол: «{w}»", [["You … smoke here. It's forbidden.", "mustn't", "don't have to", "should"], ["You look tired. You … rest.", "should", "mustn't", "can't"], ["Asking permission: … I come in?", "May", "Must", "Should"], ["Attendance is optional. We … go to school.", "don't have to", "mustn't", "must"]]));
SP.gen("english", ["gerund-inf"], fromList("Choose the correct form: “{w}”", "Выбери форму: «{w}»", [["I enjoy … books.", "reading", "to read"], ["She wants … a doctor.", "to become", "becoming"], ["They finished … dinner.", "eating", "to eat"], ["We decided … home.", "to go", "going"], ["He avoids … sweets.", "eating", "to eat"]]));
SP.gen("english", ["tenses-review"], fromList("Choose the correct tense: “{w}”", "Выбери время: «{w}»", [["Look! It … .", "is snowing", "snows", "snowed"], ["I … TV when you called. (Action in progress.)", "was watching", "watched", "watch"], ["By the time we arrived, the film … .", "had started", "starts", "is starting"], ["I … here since 2020.", "have lived", "live", "lived"], ["She usually … to school on foot. (Present Simple.)", "goes", "is going", "went"]]));
SP.gen("english", ["phrasal"], () => {
  const [verb, sentence, right, ...wrong] = pick([
    ["look for", "Can you help me look for my keys?", ["искать","search for"], ["заботиться о","take care of"], ["смотреть вверх","look upwards"]],
    ["give up", "This puzzle is hard, but I won’t give up.", ["сдаться","stop trying"], ["подарить","give as a gift"], ["подняться","get up"]],
    ["find out", "I want to find out when the museum opens.", ["выяснить","discover"], ["потерять","lose"], ["выйти","go outside"]],
    ["look after", "We’ll look after your cat while you’re away.", ["заботиться о","take care of"], ["искать","search for"], ["следовать за","follow"]],
    ["turn off", "Please turn off the kitchen light.", ["выключить","switch off"], ["включить","switch on"], ["повернуть","change direction"]]
  ]);
  const q = {q:"Что значит «"+verb+"» в этом предложении? "+sentence, qEn:()=>"What does “"+verb+"” mean in this sentence? "+sentence};
  const task = choice(q, right[0], wrong.map(x=>x[0]));
  const meanings = new Map([right,...wrong]);
  task.reviewLabels = values => SP.courseText.english ? values.map(v=>meanings.get(v)) : values;
  return task;
});

})();
