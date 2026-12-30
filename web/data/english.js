/* Английский язык — Базовый курс */
SP.subject({
  id: "english",
  sources: [
    ["Быкова Н. И., Дули Д., Поспелова М. Д. Spotlight. 2–11 классы. — М.: Просвещение / Express Publishing"],
    ["Murphy R. English Grammar in Use. — Cambridge University Press"],
    ["Cambridge Dictionary", "https://dictionary.cambridge.org/"],
    SP.SRC.resh,
  ],
  sections: [
    {
      title: "Первые шаги",
      lessons: [
        {
          id: "abc", title: "Английский алфавит и звуки", grade: "2",
          lead: "26 букв, но больше 40 звуков — поэтому в английском есть транскрипция.",
          blocks: [
            P("В английском алфавите **26 букв**: 6 гласных (A, E, I, O, U, Y) и 20 согласных. Но читаются буквы по-разному в разных словах, поэтому для произношения используют **транскрипцию** — запись звуков в квадратных скобках: cat [kæt]."),
            W("speak", { title: "Алфавит · нажми, чтобы услышать", words: [["A", "[eɪ]", ""], ["B", "[biː]", ""], ["C", "[siː]", ""], ["D", "[diː]", ""], ["E", "[iː]", ""], ["F", "[ef]", ""], ["G", "[dʒiː]", ""], ["H", "[eɪtʃ]", ""], ["I", "[aɪ]", ""], ["J", "[dʒeɪ]", ""], ["K", "[keɪ]", ""], ["L", "[el]", ""], ["M", "[em]", ""], ["N", "[en]", ""], ["O", "[əʊ]", ""], ["P", "[piː]", ""], ["Q", "[kjuː]", ""], ["R", "[ɑː]", ""], ["S", "[es]", ""], ["T", "[tiː]", ""], ["U", "[juː]", ""], ["V", "[viː]", ""], ["W", "[ˈdʌbljuː]", ""], ["X", "[eks]", ""], ["Y", "[waɪ]", ""], ["Z", "[zed]", ""]] }),
            NOTE("Звук **[θ]** (think) — кончик языка между зубами, дуем; **[ð]** (this) — то же, но с голосом. В русском таких звуков нет!", "Особые звуки"),
            T(["Сочетание", "Звук", "Пример"], [["sh", "[ʃ] ш", "ship, fish"], ["ch", "[tʃ] ч", "chair, much"], ["th", "[θ] / [ð]", "think / this"], ["ee", "[iː] долгое и", "tree, see"], ["oo", "[uː] долгое у", "moon, school"], ["ck", "[k]", "duck, clock"]]),
          ],
          tasks: [
            { type: "input", q: "Сколько букв в английском алфавите?", answer: "26" },
            { type: "multi", q: "Какие буквы — гласные?", options: ["A", "B", "E", "O", "T", "U"], answer: [0, 2, 3, 5] },
            { type: "match", q: "Соотнеси буквосочетание и звук.", pairs: [["sh", "[ʃ] ш"], ["ch", "[tʃ] ч"], ["ee", "[iː]"], ["oo", "[uː]"]] },
            { type: "order", q: "Расставь буквы по алфавиту.", items: ["B", "D", "G", "K", "P"] },
            { type: "single", q: "Как называется запись звуков в квадратных скобках?", options: ["транскрипция", "перевод", "грамматика"], answer: 0 },
          ],
        },
        {
          id: "hello", title: "Знакомство и приветствие", grade: "2–3",
          lead: "Hello! What's your name? — первые фразы на английском.",
          blocks: [
            W("speak", { title: "Полезные фразы · нажми и послушай", words: [["Hello!", "[həˈləʊ]", "Привет!"], ["Good morning!", "", "Доброе утро!"], ["What's your name?", "", "Как тебя зовут?"], ["My name is Anna.", "", "Меня зовут Анна."], ["How are you?", "", "Как дела?"], ["I'm fine, thank you.", "", "Хорошо, спасибо."], ["Nice to meet you!", "", "Приятно познакомиться!"], ["Goodbye!", "", "До свидания!"], ["How old are you?", "", "Сколько тебе лет?"], ["I am ten.", "", "Мне десять."]] }),
            P("Глагол **to be** (быть) — главный «строительный кирпич» английских предложений. В русском мы говорим «Я ученик», а англичане обязательно добавляют глагол: **I am** a pupil."),
            T(["Лицо", "to be", "Пример"], [["I", "am", "I am (I'm) happy."], ["He / She / It", "is", "She is (She's) my sister."], ["We / You / They", "are", "They are (They're) friends."]]),
            NOTE("Вопрос: глагол **выходит вперёд**: You are ten → **Are** you ten? Отрицание: добавляем **not**: I am **not** tired.", "Вопрос и отрицание"),
          ],
          tasks: [
            { type: "match", q: "Соотнеси фразу и перевод.", pairs: [["Hello!", "Привет!"], ["How are you?", "Как дела?"], ["Goodbye!", "До свидания!"], ["Nice to meet you!", "Приятно познакомиться!"]] },
            { type: "fill", q: "Вставь am, is или are.", text: "I [am] a pupil. She [is] ten. They [are] friends.", extra: [] },
            { type: "single", q: "Как спросить «Как тебя зовут?»", options: ["How old are you?", "What's your name?", "Where are you?"], answer: 1 },
            { type: "order", q: "Составь вопрос из слов.", items: ["Are", "you", "ten", "?"] },
            { type: "input", q: "Переведи: «Меня зовут Анна» (My name …)", answer: ["My name is Anna", "My name is Anna."] },
          ],
        },
        {
          id: "words", title: "Цвета, числа, животные", grade: "2–4",
          lead: "Базовая лексика, без которой не обойтись.",
          blocks: [
            W("speak", { title: "Числа", words: [["one", "", "1"], ["two", "", "2"], ["three", "", "3"], ["four", "", "4"], ["five", "", "5"], ["six", "", "6"], ["seven", "", "7"], ["eight", "", "8"], ["nine", "", "9"], ["ten", "", "10"], ["eleven", "", "11"], ["twelve", "", "12"]] }),
            W("speak", { title: "Цвета", words: [["red", "", "красный"], ["blue", "", "синий"], ["green", "", "зелёный"], ["yellow", "", "жёлтый"], ["black", "", "чёрный"], ["white", "", "белый"], ["orange", "", "оранжевый"], ["purple", "", "фиолетовый"]] }),
            W("speak", { title: "Животные", words: [["cat", "[kæt]", "кошка"], ["dog", "[dɒɡ]", "собака"], ["horse", "", "лошадь"], ["cow", "", "корова"], ["bird", "", "птица"], ["fish", "", "рыба"], ["bear", "", "медведь"], ["fox", "", "лиса"]] }),
            NOTE("Прилагательное в английском стоит **перед** существительным и **не меняется**: a red apple, red apples.", "Грамматика"),
          ],
          tasks: [
            { type: "match", q: "Соотнеси число и слово.", pairs: [["3", "three"], ["7", "seven"], ["8", "eight"], ["12", "twelve"]] },
            { type: "match", q: "Соотнеси цвет и перевод.", pairs: [["red", "красный"], ["green", "зелёный"], ["yellow", "жёлтый"], ["white", "белый"]] },
            { type: "input", q: "Как по-английски «собака»?", answer: ["dog", "a dog"] },
            { type: "sort", q: "Распредели слова.", groups: ["Animals", "Colours"], items: [["cat", 0], ["bear", 0], ["fox", 0], ["blue", 1], ["black", 1], ["orange", 1]] },
            { type: "single", q: "Как сказать «красное яблоко»?", options: ["an apple red", "a red apple", "red a apple"], answer: 1 },
          ],
        },
      ],
    },
    {
      title: "Грамматика",
      lessons: [
        {
          id: "articles", title: "Артикли a, an, the", grade: "3–5",
          lead: "Когда перед существительным нужны a, an или the, а когда артикль не ставят?",
          blocks: [
            W("compare", { a: { t: "a / an — неопределённый", items: ["«какой-то, один из»", "с исчисляемым существительным в единственном числе", "**a** перед согласным звуком: a cat", "**an** перед гласным звуком: an apple, an hour"] }, b: { t: "the — определённый", items: ["«тот самый, известный»", "с ед. и мн. числом", "the sun, the moon (единственные)", "the cat (о котором уже говорили)"] } }),
            P("«I have **a** cat. **The** cat is black.» — впервые говорим о кошке: **a**. Дальше она уже известна: **the**."),
            NOTE("Важен **звук**, а не буква: **an** hour (h не читается), но **a** university (звук [j])!", "Ловушка"),
            T(["Без артикля", "Пример"], [["с именами и названиями городов", "Anna, Moscow"], ["с неисчисляемыми в общем смысле", "I like milk."], ["со множественным в общем смысле", "Cats are cute."], ["с приём пищи, видами спорта", "have breakfast, play football"]]),
          ],
          tasks: [
            { type: "fill", q: "Вставь a или an.", text: "[a] cat, [an] apple, [an] egg, [a] dog, [an] hour", extra: ["the"] },
            { type: "single", q: "I see a dog. ___ dog is big.", options: ["A", "An", "The"], answer: 2, noShuffle: true },
            { type: "single", q: "Какой артикль: ___ sun", options: ["a", "an", "the"], answer: 2, noShuffle: true },
            { type: "tf", q: "Верно или неверно?", items: [["a university — правильно", true], ["a hour — правильно", false], ["Перед именем Anna артикль не нужен", true]] },
            { type: "sort", q: "a или an?", groups: ["a", "an"], items: [["book", 0], ["pen", 0], ["university", 0], ["orange", 1], ["umbrella", 1], ["hour", 1]] },
          ],
        },
        {
          id: "plural", title: "Множественное число и притяжательный падеж", grade: "3–5",
          lead: "One cat — two cats. One mouse — two… mice!",
          blocks: [
            P("Обычно добавляют -s, как в cats и books. После s, sh, x и ch со звуком [tʃ] обычно пишут -es, как в boxes и watches. У слов на o и f есть разные варианты. Сравни tomatoes и photos, wolves и roofs."),
            T(["Правило", "Пример"], [["+ s", "dog → dogs"], ["-es у некоторых слов", "bus → buses, tomato → tomatoes"], ["y после согласной → ies", "baby → babies, city → cities"], ["в некоторых словах f / fe → ves", "wolf → wolves, knife → knives"]]),
            CARDS([["man", "men"], ["woman", "women"], ["child", "children"], ["tooth", "teeth"], ["foot", "feet"], ["mouse", "mice"], ["sheep", "sheep"], ["fish", "fish"]], "Исключения · переверни"),
            H("Притяжательный падеж"),
            P("Чтобы сказать, **чьё** что-то, добавляем **'s**: Tom**'s** bike — велосипед Тома. Если слово уже кончается на -s во множественном числе — только апостроф: my parents**'** house."),
          ],
          tasks: [
            { type: "match", q: "Подбери множественное число.", pairs: [["child", "children"], ["mouse", "mice"], ["tooth", "teeth"], ["man", "men"]] },
            { type: "fill", q: "Образуй множественное число.", text: "box[es], baby → bab[ies], wolf → wol[ves], cat[s]", extra: ["en"] },
            { type: "input", q: "Множественное число от «city»:", answer: ["cities"] },
            { type: "single", q: "Как сказать «велосипед Тома»?", options: ["Tom bike", "Tom's bike", "Toms' bike", "bike Tom"], answer: 1 },
            { type: "single", q: "One sheep — two …", options: ["sheeps", "sheep", "sheepes"], answer: 1 },
          ],
        },
        {
          id: "present", title: "Present Simple и Present Continuous", grade: "4–7",
          lead: "«Я играю в футбол по субботам» и «Я играю в футбол прямо сейчас» — по-английски это разные времена.",
          blocks: [
            W("compare", { a: { t: "Present Simple", items: ["регулярно, всегда, факты", "I **play** football every Saturday.", "He / She / It + **-s**: She play**s**", "маркеры: always, usually, often, every day"] }, b: { t: "Present Continuous", items: ["прямо сейчас, в процессе", "I **am playing** football now.", "am / is / are + глагол-**ing**", "маркеры: now, at the moment, Look!"] } }),
            W("timeline", { title: "Где на шкале времени? · нажми", events: [["всегда", "Present Simple", "The sun **rises** in the east. — Солнце встаёт на востоке (факт)."], ["сейчас", "Present Continuous", "Look! It **is raining**. — Смотри, идёт дождь (прямо сейчас)."]] }),
            NOTE("В Present Simple вопрос и отрицание строятся с помощником **do / does**: **Do** you like tea? She **doesn't** like tea. После does глагол без -s!", "Помощник do"),
            T(["", "Present Simple", "Present Continuous"], [["+", "She works.", "She is working."], ["−", "She doesn't work.", "She isn't working."], ["?", "Does she work?", "Is she working?"]]),
          ],
          tasks: [
            { type: "single", q: "She ___ to school every day.", options: ["go", "goes", "is going", "going"], answer: 1 },
            { type: "single", q: "Look! The baby ___ .", options: ["sleeps", "is sleeping", "sleep"], answer: 1 },
            { type: "sort", q: "Какое время подсказывает маркер?", groups: ["Present Simple", "Present Continuous"], items: [["every day", 0], ["usually", 0], ["always", 0], ["now", 1], ["at the moment", 1], ["Look!", 1]] },
            { type: "fill", q: "Вставь do или does.", text: "[Do] you like tea? [Does] he play chess? She [doesn't] eat meat.", extra: ["don't"] },
            { type: "input", q: "Добавь -ing: swim →", answer: ["swimming"] },
          ],
        },
        {
          id: "past", title: "Past Simple: прошедшее время", grade: "5–7",
          lead: "Yesterday I played… Вчера я играл — как рассказать о прошлом.",
          blocks: [
            P("**Past Simple** — для действий, которые произошли и закончились в прошлом: yesterday, last week, in 2010, ago. Правильные глаголы получают окончание **-ed**: play → play**ed**, watch → watch**ed**."),
            W("speak", { title: "Неправильные глаголы (учим наизусть)", words: [["go — went", "", "идти — шёл"], ["see — saw", "", "видеть — видел"], ["have — had", "", "иметь — имел"], ["do — did", "", "делать — делал"], ["eat — ate", "", "есть — ел"], ["write — wrote", "", "писать — писал"], ["buy — bought", "", "покупать — купил"], ["take — took", "", "брать — взял"]] }),
            NOTE("Вопрос и отрицание — с помощником **did**, а основной глагол возвращается в начальную форму: **Did** you **go**? I **didn't go**. (не «didn't went»!)", "Главное правило"),
            T(["", "Пример"], [["+", "I visited my granny yesterday."], ["−", "I didn't visit my granny."], ["?", "Did you visit your granny?"]]),
          ],
          tasks: [
            { type: "match", q: "Соотнеси глагол и его форму в прошедшем.", pairs: [["go", "went"], ["see", "saw"], ["buy", "bought"], ["write", "wrote"]] },
            { type: "single", q: "I ___ to the cinema yesterday.", options: ["go", "went", "goed", "gone"], answer: 1 },
            { type: "single", q: "Где ошибка?", options: ["I didn't go.", "Did you see him?", "She didn't went."], answer: 2 },
            { type: "input", q: "Поставь в Past Simple: play →", answer: ["played"] },
            { type: "multi", q: "Какие слова — маркеры Past Simple?", options: ["yesterday", "now", "last week", "ago", "every day"], answer: [0, 2, 3] },
          ],
        },
        {
          id: "future", title: "Будущее время и сравнение", grade: "5–8",
          lead: "Will, going to — и как сказать «больше», «лучше», «самый».",
          blocks: [
            W("compare", { a: { t: "will", items: ["решение в момент речи, обещание, прогноз", "I **will help** you.", "I think it **will rain**."] }, b: { t: "be going to", items: ["план, намерение; очевидные признаки", "I **am going to** visit Paris.", "Look at the clouds! It **is going to** rain."] } }),
            H("Степени сравнения прилагательных"),
            T(["Тип", "Сравнительная", "Превосходная"], [["короткие (1 слог)", "tall → tall**er**", "the tall**est**"], ["длинные", "**more** beautiful", "**the most** beautiful"], ["y → i", "happy → happ**ier**", "the happ**iest**"], ["исключения", "good → better, bad → worse", "the best, the worst"]]),
            W("bars", { title: "tall — taller — the tallest", unit: "м", bars: [["Tom (tall)", 1.5], ["Ann (taller)", 1.65], ["Mike (the tallest)", 1.82]], fmt: v => v.toFixed(2) }),
          ],
          tasks: [
            { type: "single", q: "I'm hungry. — I ___ make you a sandwich.", options: ["will", "am going to", "going"], answer: 0 },
            { type: "fill", q: "Образуй сравнительную степень.", text: "big → big[ger], good → [better], happy → happ[ier]", extra: ["more", "est"] },
            { type: "single", q: "This is ___ book I have ever read.", options: ["the most interesting", "more interesting", "interestinger"], answer: 0 },
            { type: "match", q: "Соотнеси.", pairs: [["good", "the best"], ["bad", "the worst"], ["tall", "the tallest"]] },
            { type: "tf", q: "Верно или неверно?", items: [["«more beautiful» — сравнительная степень", true], ["«gooder» — правильная форма", false]] },
          ],
        },
        {
          id: "perfect", title: "Present Perfect и модальные глаголы", grade: "6–9",
          lead: "I have done it! — когда результат важен прямо сейчас.",
          blocks: [
            P("**Present Perfect** = have/has + 3-я форма глагола. Используется, когда действие **уже произошло**, а **результат** важен сейчас: I **have lost** my keys (и сейчас не могу войти). Маркеры: already, just, yet, ever, never, since, for."),
            W("compare", { a: { t: "Past Simple", items: ["когда именно — важно", "I lost my keys **yesterday**.", "история закончилась"] }, b: { t: "Present Perfect", items: ["результат сейчас — важно", "I **have lost** my keys.", "Have you **ever** been to London?"] } }),
            H("Модальные глаголы"),
            CARDS([["can", "могу, умею: I can swim."], ["must", "должен (внутренний долг, правило): You must stop."], ["have to", "приходится (обстоятельства): I have to get up early."], ["should", "следует (совет): You should rest."], ["may", "можно (разрешение, вероятность): May I come in?"], ["mustn't", "нельзя: You mustn't smoke here."]]),
            NOTE("После модальных глаголов **нет to** и **нет -s**: He can swim (не «He cans to swim»).", "Запомни"),
          ],
          tasks: [
            { type: "single", q: "I ___ already ___ my homework.", options: ["have / done", "did / do", "has / did"], answer: 0 },
            { type: "single", q: "She ___ been to Paris twice.", options: ["have", "has", "is"], answer: 1, noShuffle: true },
            { type: "match", q: "Соотнеси модальный глагол и значение.", pairs: [["can", "умею"], ["should", "совет"], ["mustn't", "запрет"], ["may", "разрешение"]] },
            { type: "single", q: "Где ошибка?", options: ["He can swim.", "He cans swim.", "You should rest."], answer: 1 },
            { type: "multi", q: "Маркеры Present Perfect:", options: ["already", "yesterday", "just", "ever", "last year"], answer: [0, 2, 3] },
          ],
        },
        {
          id: "passive", title: "Пассивный залог и условные предложения", grade: "8–11",
          lead: "The book was written… If I were you… — грамматика старших классов.",
          blocks: [
            P("**Пассив** нужен, когда важно действие, а не тот, кто его совершил: «Мост **был построен** в 1900 году». Формула: **be + 3-я форма**: The bridge **was built** in 1900."),
            T(["Время", "Актив", "Пассив"], [["Present Simple", "They make cars here.", "Cars **are made** here."], ["Past Simple", "Pushkin wrote it.", "It **was written** by Pushkin."], ["Future", "They will build it.", "It **will be built**."]]),
            H("Условные предложения"),
            STEPS([["Zero", "If you heat ice, it melts. — общий факт"], ["First", "If it rains, I will stay home. — реальное будущее"], ["Second", "If I had money, I would buy a car. — нереальное сейчас"], ["Third", "If I had studied, I would have passed. — нереальное прошлое"]], "Четыре типа условных"),
            NOTE("В части с **if** никогда не ставится will: If it **rains** (не «will rain»), I will stay home.", "Ловушка"),
          ],
          tasks: [
            { type: "single", q: "«Война и мир» была написана Толстым.", options: ["War and Peace wrote Tolstoy.", "War and Peace was written by Tolstoy.", "War and Peace is writing by Tolstoy."], answer: 1 },
            { type: "match", q: "Соотнеси тип условного и пример.", pairs: [["Zero", "If you heat ice, it melts."], ["First", "If it rains, I will stay home."], ["Second", "If I had money, I would buy a car."], ["Third", "If I had studied, I would have passed."]] },
            { type: "single", q: "If it ___ tomorrow, we will stay at home.", options: ["will rain", "rains", "rained"], answer: 1 },
            { type: "fill", q: "Вставь форму be в пассиве.", text: "English [is] spoken here. The house [was] built in 1990.", extra: ["were", "be"] },
            { type: "tf", q: "Верно или неверно?", items: [["Пассив образуется по формуле be + V3", true], ["После if в первом типе ставится will", false]] },
          ],
        },
      ],
    },
    {
      title: "Темы для общения",
      lessons: [
        {
          id: "family", title: "Моя семья и мой день", grade: "3–6",
          lead: "Рассказываем о себе: семья, распорядок дня, хобби.",
          blocks: [
            W("speak", { title: "Семья", words: [["mother", "", "мама"], ["father", "", "папа"], ["sister", "", "сестра"], ["brother", "", "брат"], ["grandmother", "", "бабушка"], ["grandfather", "", "дедушка"], ["aunt", "", "тётя"], ["uncle", "", "дядя"]] }),
            W("steps", { title: "My day", items: [["7:00", "I **get up**."], ["7:30", "I **have breakfast**."], ["8:00", "I **go to school**."], ["15:00", "I **do my homework**."], ["22:00", "I **go to bed**."]] }),
            Q("I have got a big family. My mother is a doctor. My father is an engineer. I have got a younger brother. His name is Max. He is seven.", "Пример рассказа"),
            NOTE("Время по-английски: 7:15 — **a quarter past** seven; 7:30 — **half past** seven; 7:45 — **a quarter to** eight.", "Время"),
          ],
          tasks: [
            { type: "match", q: "Соотнеси слово и перевод.", pairs: [["grandmother", "бабушка"], ["uncle", "дядя"], ["sister", "сестра"], ["father", "папа"]] },
            { type: "order", q: "Расставь распорядок дня.", items: ["get up", "have breakfast", "go to school", "do homework", "go to bed"] },
            { type: "single", q: "Как сказать 7:30?", options: ["half past seven", "a quarter to seven", "seven half"], answer: 0 },
            { type: "input", q: "Переведи: «У меня есть брат» (I have got …)", answer: ["I have got a brother", "I have got a brother.", "I've got a brother"] },
            { type: "pick", q: "Найди все слова, обозначающих членов семьи.", text: "My *mother* and my *father* live in a big house with my *brother* and a cat." },
          ],
        },
        {
          id: "countries", title: "Страны и Британия", grade: "5–9",
          lead: "Страны, национальности и немного о странах изучаемого языка.",
          blocks: [
            T(["Country", "Nationality / Language", "Capital"], [["Russia", "Russian", "Moscow"], ["Great Britain", "British / English", "London"], ["the USA", "American / English", "Washington, D.C."], ["France", "French", "Paris"], ["Germany", "German", "Berlin"], ["China", "Chinese", "Beijing"]]),
            P("**Соединённое Королевство** (the UK) состоит из четырёх частей: **England** (Англия), **Scotland** (Шотландия), **Wales** (Уэльс) и **Northern Ireland** (Северная Ирландия)."),
            W("hotspots", { title: "Символы Лондона · нажми", svg: `<svg viewBox="0 0 640 260"><rect width="640" height="260" rx="12" fill="#e7f5ff"/><path d="M0 210 Q160 190 320 210 T640 205 V260 H0Z" fill="#74c0fc"/><rect x="80" y="70" width="40" height="140" fill="#ced4da" stroke="#495057" stroke-width="2"/><path d="M80 70 L100 30 L120 70" fill="#adb5bd" stroke="#495057" stroke-width="2"/><circle cx="100" cy="100" r="13" fill="#fff" stroke="#495057" stroke-width="2"/><circle cx="300" cy="120" r="80" fill="none" stroke="#495057" stroke-width="3"/><path d="M300 40V200M220 120H380M243 63L357 177M357 63L243 177" stroke="#adb5bd" stroke-width="2"/><rect x="450" y="130" width="140" height="70" fill="#ffc9c9" stroke="#495057" stroke-width="2"/><rect x="470" y="110" width="20" height="40" fill="#ffc9c9" stroke="#495057" stroke-width="2"/><rect x="550" y="110" width="20" height="40" fill="#ffc9c9" stroke="#495057" stroke-width="2"/></svg>`, points: [[16, 40, "Big Ben", "колокол в часовой башне Вестминстерского дворца; символ Лондона"], [47, 46, "London Eye", "колесо обозрения высотой 135 м на берегу Темзы"], [80, 55, "Tower Bridge", "разводной мост через реку Темзу (1894)"], [50, 88, "The Thames", "река Темза, на которой стоит Лондон"]] }),
            NOTE("Названия стран, языков и национальностей в английском **всегда пишутся с большой буквы**: Russian, English, French.", "Правописание"),
          ],
          tasks: [
            { type: "match", q: "Соотнеси страну и столицу.", pairs: [["Russia", "Moscow"], ["France", "Paris"], ["Germany", "Berlin"], ["Great Britain", "London"]] },
            { type: "multi", q: "Какие части входят в состав UK?", options: ["England", "Scotland", "Wales", "Northern Ireland", "Ireland (Republic)"], answer: [0, 1, 2, 3] },
            { type: "input", q: "Как по-английски «русский язык»?", answer: ["Russian"] },
            { type: "single", q: "На какой реке стоит Лондон?", options: ["the Thames", "the Seine", "the Volga"], answer: 0 },
            { type: "tf", q: "Верно или неверно?", items: [["Названия языков в английском пишутся с большой буквы", true], ["Big Ben — это мост", false]] },
          ],
        },
      ],
    },
  ],
});
