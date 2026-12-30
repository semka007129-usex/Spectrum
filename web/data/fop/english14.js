/* ==========================================================================
   1.5 · Английский язык 2–4 класс: полная программа начальной школы (ФОП НОО).
   Слова озвучиваются виджетом speak (встроенные английские записи).
   ========================================================================== */
"use strict";
(function () {

/* ---------- Первые шаги ---------- */
SP.extend("english14", { into: "Первые шаги", lessons: [
  {
    id: "phonics", title: "Правила чтения: открытый и закрытый слог", grade: "2–3",
    lead: "Почему в слове name буква a читается [eɪ], а в cat — [æ]? Учимся читать по правилам.",
    blocks: [
      P("В английском языке одна и та же гласная читается по-разному. Всё зависит от **слога**. В **открытом** слоге (на конце гласная или «немая» **e**) буква читается **как в алфавите**. В **закрытом** (на конце согласная) — **коротко**."),
      T(["Буква", "Открытый слог — как в алфавите", "Закрытый слог — коротко"], [["A a", "name, cake [eɪ]", "cat, bag [æ]"], ["E e", "he, Pete [iː]", "pen, bed [e]"], ["I i", "five, bike [aɪ]", "sit, pig [ɪ]"], ["O o", "home, nose [əʊ]", "dog, box [ɒ]"], ["U u", "cute, tube [juː]", "cup, bus [ʌ]"]]),
      W("speak", { title: "Сравни открытый и закрытый слог · нажми и послушай", words: [["name", "[neɪm]", "имя"], ["cat", "[kæt]", "кот"], ["five", "[faɪv]", "пять"], ["sit", "[sɪt]", "сидеть"], ["home", "[həʊm]", "дом"], ["dog", "[dɒɡ]", "собака"], ["cute", "[kjuːt]", "милый"], ["cup", "[kʌp]", "чашка"]] }),
      CARDS([["sh", "[ʃ] — ship, fish"], ["ch", "[tʃ] — chair, lunch"], ["th", "[θ] / [ð] — three, this"], ["ee", "[iː] — tree, green"], ["oo", "[uː] — moon, school"], ["ck", "[k] — duck, clock"]], "Буквосочетания · нажми"),
      NOTE("Буква **e** на конце слова не читается, но «открывает» слог: **cap** [kæp] — кепка, **cape** [keɪp] — плащ. Её называют «немой» или «волшебной» **e** (magic e).", "Magic e", "fact"),
    ],
    terms: [["Открытый слог", "слог, который заканчивается на гласную; гласная читается как в алфавите"], ["Закрытый слог", "слог, который заканчивается на согласную; гласная читается кратко"]],
    tasks: [
      { type: "sort", q: "Как читается гласная: как в алфавите или кратко?", groups: ["Как в алфавите", "Кратко"], items: [["name", 0], ["five", 0], ["home", 0], ["cat", 1], ["pig", 1], ["bus", 1]] },
      { type: "match", q: "Соотнеси буквосочетание и звук.", pairs: [["sh", "[ʃ]"], ["ch", "[tʃ]"], ["ee", "[iː]"], ["ck", "[k]"]] },
      { type: "single", q: "Как читается буква a в слове cake?", options: ["[eɪ]", "[æ]", "[ɑː]"], answer: 0 },
      { type: "single", q: "Какая буква «немая» в слове bike?", options: ["e", "b", "k"], answer: 0 },
      { type: "tf", q: "Верно или неверно?", items: [["В слове dog слог закрытый", true], ["В слове he буква e читается кратко [e]", false]] },
    ],
  },
] });

/* ---------- Грамматика для начинающих ---------- */
SP.extend("english14", { into: "Грамматика для начинающих", lessons: [
  {
    id: "to-be", title: "Глагол to be: I am, he is, they are", grade: "2–3",
    lead: "Главный глагол английского — «быть». Говорим о себе: I am a pupil. I am nine.",
    blocks: [
      P("По-русски мы говорим «Я — ученик», а по-английски обязательно нужен глагол **to be** («быть»): **I am** a pupil. У него три формы: **am, is, are**."),
      T(["Кто", "Форма", "Кратко", "Пример"], [["I", "am", "I'm", "I'm nine."], ["he, she, it", "is", "he's, she's, it's", "She's my sister. It's a cat."], ["we, you, they", "are", "we're, you're, they're", "They're friends."]]),
      W("compare", { a: { t: "Отрицание: + not", items: ["I'm **not** sad.", "He **isn't** at home.", "We **aren't** tired."] }, b: { t: "Вопрос: глагол вперёд", items: ["**Are** you happy? — Yes, I am.", "**Is** she a doctor? — No, she isn't.", "**Are** they at school?"] } }),
      W("speak", { title: "Скажи о себе · нажми и повтори", words: [["I am a pupil.", "", "Я ученик."], ["I am nine.", "", "Мне девять лет."], ["She is my mum.", "", "Это моя мама."], ["We are friends.", "", "Мы друзья."], ["It is a big dog.", "", "Это большая собака."]] }),
      NOTE("Возраст по-английски тоже говорят через to be: **I am ten** — «я есть десять». Слово years можно опустить.", "Запомни"),
    ],
    terms: [["to be", "глагол «быть, являться, находиться»: am, is, are"]],
    tasks: [
      { type: "fill", q: "Вставь am, is или are.", text: "I [am] a pupil. My dog [is] black. We [are] friends.", extra: ["be"] },
      { type: "single", q: "They ___ at school.", options: ["are", "is", "am"], answer: 0 },
      { type: "single", q: "___ she your sister?", options: ["Is", "Are", "Am"], answer: 0 },
      { type: "match", q: "Соотнеси полную и краткую форму.", pairs: [["I am", "I'm"], ["she is", "she's"], ["they are", "they're"], ["is not", "isn't"]] },
      { type: "input", q: "Переведи: «Мне восемь лет». (I … eight.)", answer: ["I am eight", "I'm eight", "I’m eight", "i am eight years old", "i'm eight years old", "I’m eight years old"] },
      { type: "tf", q: "Верно или неверно?", items: [["С he, she, it используется is", true], ["I is happy — правильная фраза", false]] },
    ],
  },
  {
    id: "pronouns14", title: "Местоимения: I — my, he — his, she — her", grade: "2–3",
    lead: "Кто? и чей? — личные и притяжательные местоимения.",
    blocks: [
      T(["Кто?", "Чей?", "Пример"], [["I — я", "my — мой", "This is **my** bag."], ["you — ты, вы", "your — твой, ваш", "Is it **your** pen?"], ["he — он", "his — его", "**His** name is Tom."], ["she — она", "her — её", "**Her** cat is white."], ["it — оно (о предметах, животных)", "its — его, её", "The dog wags **its** tail."], ["we — мы", "our — наш", "**Our** school is big."], ["they — они", "their — их", "**Their** house is new."]]),
      W("speak", { title: "Послушай и повтори", words: [["This is my book.", "", "Это моя книга."], ["His name is Max.", "", "Его зовут Макс."], ["Her dress is red.", "", "Её платье красное."], ["Our cat is funny.", "", "Наш кот забавный."], ["Their car is blue.", "", "Их машина синяя."]] }),
      NOTE("О животных и предметах говорят **it**: «The cat? **It** is grey». А о любимом питомце можно сказать he или she.", "Запомни"),
    ],
    terms: [["Притяжательное местоимение", "местоимение, которое отвечает на вопрос «чей?»: my, your, his, her"]],
    tasks: [
      { type: "match", q: "Соотнеси «кто?» и «чей?».", pairs: [["I", "my"], ["he", "his"], ["she", "her"], ["we", "our"], ["they", "their"]] },
      { type: "single", q: "This is Ann. ___ bag is pink.", options: ["Her", "His", "My"], answer: 0 },
      { type: "single", q: "Tom and Max are brothers. ___ dog is big.", options: ["Their", "Our", "Its"], answer: 0 },
      { type: "fill", q: "Вставь местоимение.", text: "I have a cat. [My] cat is black. [It] likes milk.", extra: ["Her", "They"] },
      { type: "tf", q: "Верно или неверно?", items: [["his значит «его»", true], ["our значит «их»", false]] },
    ],
  },
  {
    id: "present-simple14", title: "Present Simple: что я делаю каждый день", grade: "3–4",
    lead: "Рассказываем о привычках: I play football. She plays the piano.",
    blocks: [
      P("**Present Simple** — настоящее простое время. Оно рассказывает о том, что бывает **обычно, всегда, каждый день**: I go to school every day. Главное правило: после **he, she, it** к глаголу прибавляется **-s**."),
      T(["Кто", "Утверждение", "Отрицание", "Вопрос"], [["I, you, we, they", "I **play**.", "I **don't** play.", "**Do** you play?"], ["he, she, it", "She **plays**.", "She **doesn't** play.", "**Does** she play?"]]),
      CARDS([["+ s", "play — plays, read — reads"], ["+ es", "watch — watches, go — goes, do — does"], ["y → ies", "fly — flies, study — studies"], ["have", "he **has** (не haves!)"]], "Как добавить -s · нажми"),
      W("type", { title: "Слова-подсказки Present Simple · клик — пауза", lines: ["every day — каждый день", "always — всегда", "usually — обычно", "often — часто", "sometimes — иногда", "never — никогда"] }),
      NOTE("В вопросе и отрицании с **does** окончание **-s** «переходит» к does, а глагол остаётся без него: Does she **play**? She doesn't **play**.", "Внимание", "warn"),
    ],
    terms: [["Present Simple", "настоящее простое время: о регулярных действиях и фактах"]],
    tasks: [
      { type: "single", q: "My brother ___ football every day.", options: ["plays", "play", "playing"], answer: 0 },
      { type: "single", q: "___ you like apples?", options: ["Do", "Does", "Are"], answer: 0 },
      { type: "single", q: "She ___ like milk.", options: ["doesn't", "don't", "isn't"], answer: 0 },
      { type: "fill", q: "Добавь окончание, где нужно.", text: "He watch[es] TV. My cat lik[es] fish. She go[es] to school.", extra: ["s", "ing"] },
      { type: "match", q: "Соотнеси слово и перевод.", pairs: [["always", "всегда"], ["usually", "обычно"], ["sometimes", "иногда"], ["never", "никогда"]] },
      { type: "tf", q: "Верно или неверно?", items: [["He has a dog — правильно", true], ["Does she plays? — правильно", false]] },
    ],
  },
  {
    id: "present-cont14", title: "Present Continuous: что происходит сейчас", grade: "4",
    lead: "Look! The cat is sleeping. Рассказываем о том, что происходит прямо сейчас.",
    blocks: [
      P("**Present Continuous** — настоящее длительное время: действие происходит **сейчас, в этот момент**. Строится так: **am / is / are + глагол с окончанием -ing**."),
      T(["Кто", "Утверждение", "Отрицание", "Вопрос"], [["I", "I **am reading**.", "I'm not reading.", "**Am** I reading?"], ["he, she, it", "She **is singing**.", "She isn't singing.", "**Is** she singing?"], ["we, you, they", "They **are playing**.", "They aren't playing.", "**Are** they playing?"]]),
      W("compare", { a: { t: "Present Simple — обычно", items: ["I **play** football on Sundays.", "She **reads** every evening."] }, b: { t: "Present Continuous — сейчас", items: ["Look! I **am playing** football now.", "She **is reading** at the moment."] } }),
      CARDS([["read → reading", "просто + ing"], ["make → making", "немая e исчезает"], ["swim → swimming", "согласная удваивается"], ["run → running", "согласная удваивается"]], "Как добавить -ing · нажми"),
      NOTE("Подсказки: **now** (сейчас), **at the moment** (в данный момент), **Look!** (Смотри!), **Listen!** (Слушай!).", "Слова-подсказки"),
    ],
    terms: [["Present Continuous", "настоящее длительное время: действие, которое происходит сейчас"]],
    tasks: [
      { type: "single", q: "Look! The dog ___ in the garden.", options: ["is running", "runs", "run"], answer: 0 },
      { type: "single", q: "I ___ my homework now.", options: ["am doing", "do", "does"], answer: 0 },
      { type: "match", q: "Соотнеси глагол и форму с -ing.", pairs: [["swim", "swimming"], ["make", "making"], ["read", "reading"], ["run", "running"]] },
      { type: "sort", q: "Present Simple или Present Continuous?", groups: ["Simple (обычно)", "Continuous (сейчас)"], items: [["I go to school every day.", 0], ["She often reads.", 0], ["Look! He is jumping.", 1], ["We are eating now.", 1]] },
      { type: "tf", q: "Верно или неверно?", items: [["They are playing — правильная форма", true], ["She is sing now — правильная форма", false]] },
    ],
  },
  {
    id: "was-were", title: "Past Simple: was, were и правильные глаголы", grade: "4",
    lead: "Рассказываем о прошлом: I was at the zoo yesterday. We played football.",
    blocks: [
      P("**Past Simple** — прошедшее простое время. У глагола **to be** в прошлом две формы: **was** (I, he, she, it) и **were** (we, you, they). Большинство глаголов получают окончание **-ed**: play — play**ed**, watch — watch**ed**, like — like**d**."),
      T(["Кто", "to be", "Обычный глагол"], [["I, he, she, it", "I **was** at home.", "I **played** chess."], ["we, you, they", "They **were** happy.", "They **watched** a film."], ["Отрицание", "I **wasn't**, they **weren't**", "I **didn't** play."], ["Вопрос", "**Were** you at school?", "**Did** you play?"]]),
      CARDS([["go", "went — пошёл"], ["see", "saw — увидел"], ["have", "had — имел"], ["eat", "ate — съел"], ["swim", "swam — плавал"]], "Неправильные глаголы · запомни"),
      W("type", { title: "Слова-подсказки прошлого · клик — пауза", lines: ["yesterday — вчера", "last week — на прошлой неделе", "last summer — прошлым летом", "two days ago — два дня назад"] }),
    ],
    terms: [["Past Simple", "прошедшее простое время"], ["Неправильный глагол", "глагол, у которого прошедшая форма образуется не через -ed: go — went"]],
    tasks: [
      { type: "fill", q: "Вставь was или were.", text: "I [was] at the park yesterday. We [were] very happy.", extra: ["are"] },
      { type: "single", q: "Yesterday we ___ football.", options: ["played", "play", "plays"], answer: 0 },
      { type: "match", q: "Соотнеси глагол и форму прошедшего времени.", pairs: [["go", "went"], ["see", "saw"], ["have", "had"], ["play", "played"]] },
      { type: "single", q: "___ you at school last Monday?", options: ["Were", "Was", "Did"], answer: 0 },
      { type: "tf", q: "Верно или неверно?", items: [["yesterday значит «вчера»", true], ["They was at home — правильно", false]] },
    ],
  },
  {
    id: "prep-place", title: "Где это? in, on, under, next to, behind", grade: "3",
    lead: "Предлоги места: где лежит мяч и где спрятался кот.",
    blocks: [
      SVG(`<svg viewBox="0 0 640 230" xmlns="http://www.w3.org/2000/svg" style="max-width:600px;margin:0 auto"><g font-size="15" font-weight="800" text-anchor="middle"><rect x="20" y="70" width="90" height="90" rx="8" fill="none" stroke="#1e2230" stroke-width="3"/><circle cx="65" cy="135" r="18" fill="#e03131"/><text x="65" y="195">in</text><rect x="140" y="110" width="90" height="50" rx="6" fill="#c9a46b"/><circle cx="185" cy="92" r="18" fill="#e03131"/><text x="185" y="195">on</text><rect x="260" y="80" width="90" height="16" rx="4" fill="#c9a46b"/><rect x="265" y="96" width="8" height="64" fill="#c9a46b"/><rect x="337" y="96" width="8" height="64" fill="#c9a46b"/><circle cx="305" cy="142" r="18" fill="#e03131"/><text x="305" y="195">under</text><rect x="380" y="90" width="70" height="70" rx="8" fill="none" stroke="#1e2230" stroke-width="3"/><circle cx="478" cy="142" r="18" fill="#e03131"/><text x="440" y="195">next to</text><circle cx="580" cy="120" r="18" fill="#e03131" opacity=".55"/><rect x="540" y="90" width="80" height="70" rx="8" fill="#4c5fd5"/><text x="580" y="195">behind</text></g></svg>`, "Где мячик? in — в, on — на, under — под, next to — рядом, behind — за"),
      W("speak", { title: "Послушай и повтори", words: [["in", "[ɪn]", "в"], ["on", "[ɒn]", "на"], ["under", "[ˈʌndə]", "под"], ["next to", "[nekst tuː]", "рядом с"], ["behind", "[bɪˈhaɪnd]", "за, позади"], ["in front of", "[ɪn frʌnt ɒv]", "перед"], ["between", "[bɪˈtwiːn]", "между"]] }),
      T(["Вопрос", "Ответ"], [["Where is the cat?", "The cat is **under** the table."], ["Where is the book?", "It is **on** the shelf."], ["Where are my shoes?", "They are **next to** the door."]]),
    ],
    terms: [["Предлог места", "слово, которое показывает, где находится предмет: in, on, under"]],
    tasks: [
      { type: "match", q: "Соотнеси предлог и перевод.", pairs: [["in", "в"], ["on", "на"], ["under", "под"], ["behind", "за"], ["next to", "рядом с"]] },
      { type: "single", q: "The ball is ___ the box (внутри коробки).", options: ["in", "on", "under"], answer: 0 },
      { type: "single", q: "The lamp is ___ the table (на столе).", options: ["on", "in", "behind"], answer: 0 },
      { type: "input", q: "Переведи: «под кроватью» (… the bed)", answer: ["under the bed"] },
      { type: "tf", q: "Верно или неверно?", items: [["between значит «между»", true], ["behind значит «перед»", false]] },
    ],
  },
  {
    id: "comparison14", title: "Сравнение: big — bigger — the biggest", grade: "4",
    lead: "Кто больше, кто быстрее и кто лучше всех: степени сравнения прилагательных.",
    blocks: [
      P("Чтобы сравнить предметы, к коротким прилагательным добавляют **-er** (больше): big — big**ger**. Чтобы сказать «самый», добавляют **the** и **-est**: **the** big**gest**."),
      T(["Прилагательное", "Сравнительная", "Превосходная"], [["big — большой", "bigger", "the biggest"], ["small — маленький", "smaller", "the smallest"], ["nice — милый", "nicer", "the nicest"], ["happy — весёлый", "happier", "the happiest"], ["beautiful — красивый", "more beautiful", "the most beautiful"], ["**good** — хороший", "**better**", "**the best**"], ["**bad** — плохой", "**worse**", "**the worst**"]]),
      W("bars", { title: "The elephant is the biggest! (масса, кг)", unit: "кг", bars: [["Elephant", 5000, "#7048e8"], ["Horse", 500], ["Dog", 30], ["Cat", 4]] }),
      NOTE("При сравнении двух предметов нужно слово **than** (чем): An elephant is **bigger than** a horse.", "Запомни"),
    ],
    terms: [["Степени сравнения", "формы прилагательного: обычная, сравнительная (bigger), превосходная (the biggest)"]],
    tasks: [
      { type: "single", q: "A horse is ___ than a dog.", options: ["bigger", "big", "the biggest"], answer: 0 },
      { type: "single", q: "This is ___ day of my life!", options: ["the best", "the goodest", "better"], answer: 0 },
      { type: "match", q: "Соотнеси формы.", pairs: [["small", "smaller"], ["happy", "happier"], ["good", "better"], ["bad", "worse"]] },
      { type: "fill", q: "Вставь слово.", text: "The giraffe is tall[er] than the zebra. The whale is the big[gest] animal.", extra: ["est", "er"] },
      { type: "tf", q: "Верно или неверно?", items: [["than значит «чем»", true], ["good — gooder — the goodest", false]] },
    ],
  },
] });

/* ---------- Темы для общения ---------- */
SP.extend("english14", { into: "Темы для общения", lessons: [
  {
    id: "food14", title: "Food: I like… I don't like…", grade: "2–3",
    lead: "Названия еды и напитков, завтрак, обед и ужин — и как сказать, что ты любишь.",
    blocks: [
      W("speak", { title: "Еда и напитки · нажми и послушай", words: [["apple", "[ˈæpl]", "яблоко"], ["banana", "[bəˈnɑːnə]", "банан"], ["bread", "[bred]", "хлеб"], ["cheese", "[tʃiːz]", "сыр"], ["egg", "[eɡ]", "яйцо"], ["milk", "[mɪlk]", "молоко"], ["juice", "[dʒuːs]", "сок"], ["tea", "[tiː]", "чай"], ["soup", "[suːp]", "суп"], ["ice cream", "[aɪs kriːm]", "мороженое"]] }),
      T(["Фраза", "Перевод"], [["I like apples.", "Я люблю яблоки."], ["I don't like milk.", "Я не люблю молоко."], ["Do you like cake? — Yes, I do. / No, I don't.", "Ты любишь торт? — Да. / Нет."], ["Can I have some juice, please?", "Можно мне сока, пожалуйста?"]]),
      W("compare", { a: { t: "Meals — приёмы пищи", items: ["breakfast — завтрак", "lunch — обед", "dinner — ужин"] }, b: { t: "What's for breakfast?", items: ["porridge — каша", "a sandwich — бутерброд", "a cup of tea — чашка чая"] } }),
      NOTE("Английский завтрак — яичница с беконом, фасоль и тосты, а у нас любят кашу и блины.", "Интересно", "fact"),
    ],
    terms: [["breakfast", "завтрак"], ["lunch", "обед"], ["dinner", "ужин"]],
    tasks: [
      { type: "match", q: "Соотнеси слово и перевод.", pairs: [["bread", "хлеб"], ["cheese", "сыр"], ["juice", "сок"], ["soup", "суп"]] },
      { type: "single", q: "Как сказать «Я не люблю рыбу»?", options: ["I don't like fish.", "I like fish.", "I not like fish."], answer: 0 },
      { type: "sort", q: "Еда или напиток?", groups: ["Food", "Drinks"], items: [["bread", 0], ["egg", 0], ["apple", 0], ["milk", 1], ["tea", 1], ["juice", 1]] },
      { type: "match", q: "Приём пищи.", pairs: [["breakfast", "завтрак"], ["lunch", "обед"], ["dinner", "ужин"]] },
      { type: "tf", q: "Верно или неверно?", items: [["ice cream — это мороженое", true], ["Do you like cake? — Yes, I like. — правильный ответ", false]] },
    ],
  },
  {
    id: "body-clothes", title: "My body and clothes — тело и одежда", grade: "2–3",
    lead: "Head, shoulders, knees and toes! Части тела и одежда, в которую мы одеваемся.",
    blocks: [
      W("speak", { title: "Части тела · нажми", words: [["head", "[hed]", "голова"], ["eyes", "[aɪz]", "глаза"], ["ears", "[ɪəz]", "уши"], ["nose", "[nəʊz]", "нос"], ["mouth", "[maʊθ]", "рот"], ["hands", "[hændz]", "руки (кисти)"], ["legs", "[leɡz]", "ноги"], ["feet", "[fiːt]", "ступни"]] }),
      W("speak", { title: "Одежда · нажми", words: [["T-shirt", "[ˈtiː ʃɜːt]", "футболка"], ["jeans", "[dʒiːnz]", "джинсы"], ["dress", "[dres]", "платье"], ["skirt", "[skɜːt]", "юбка"], ["jacket", "[ˈdʒækɪt]", "куртка"], ["hat", "[hæt]", "шапка"], ["shoes", "[ʃuːz]", "туфли"], ["socks", "[sɒks]", "носки"]] }),
      T(["Фраза", "Перевод"], [["I have got two hands.", "У меня две руки."], ["She has got long hair.", "У неё длинные волосы."], ["I'm wearing a red T-shirt.", "На мне красная футболка."], ["Put on your hat!", "Надень шапку!"]]),
      NOTE("Слова **foot** — **feet** (ступня — ступни) и **tooth** — **teeth** (зуб — зубы) образуют множественное число не через -s, а меняя гласные.", "Особые слова", "warn"),
    ],
    terms: [["clothes", "одежда"]],
    tasks: [
      { type: "match", q: "Соотнеси часть тела и перевод.", pairs: [["head", "голова"], ["nose", "нос"], ["mouth", "рот"], ["ears", "уши"]] },
      { type: "sort", q: "Часть тела или одежда?", groups: ["Body", "Clothes"], items: [["eyes", 0], ["legs", 0], ["hands", 0], ["dress", 1], ["jacket", 1], ["socks", 1]] },
      { type: "single", q: "Как будет «ступни»?", options: ["feet", "foots", "feets"], answer: 0 },
      { type: "single", q: "I'm wearing a ___. (на мне платье)", options: ["dress", "head", "nose"], answer: 0 },
      { type: "tf", q: "Верно или неверно?", items: [["T-shirt — футболка", true], ["shoes — носки", false]] },
    ],
  },
  {
    id: "weather-en14", title: "Weather and seasons — погода и времена года", grade: "3",
    lead: "What's the weather like today? — It's sunny! Говорим о погоде и временах года.",
    blocks: [
      W("speak", { title: "Погода · нажми", words: [["sunny", "[ˈsʌni]", "солнечно ☀"], ["rainy", "[ˈreɪni]", "дождливо 🌧"], ["cloudy", "[ˈklaʊdi]", "облачно ☁"], ["windy", "[ˈwɪndi]", "ветрено 🌬"], ["snowy", "[ˈsnəʊi]", "снежно ❄"], ["hot", "[hɒt]", "жарко"], ["warm", "[wɔːm]", "тепло"], ["cold", "[kəʊld]", "холодно"]] }),
      T(["Season", "Время года", "Weather"], [["winter", "зима", "It's cold and snowy."], ["spring", "весна", "It's warm and rainy."], ["summer", "лето", "It's hot and sunny."], ["autumn", "осень", "It's cloudy and windy."]]),
      W("compare", { a: { t: "Вопрос", items: ["What's the weather like today?", "Какая сегодня погода?"] }, b: { t: "Ответ", items: ["It's sunny and warm.", "Солнечно и тепло."] } }),
      NOTE("В английском о погоде всегда говорят с **It's**: **It's** raining. **It's** cold. Англичане очень любят начинать разговор с погоды!", "Запомни"),
    ],
    terms: [["weather", "погода"], ["season", "время года"]],
    tasks: [
      { type: "match", q: "Соотнеси слово и перевод.", pairs: [["sunny", "солнечно"], ["rainy", "дождливо"], ["windy", "ветрено"], ["cold", "холодно"]] },
      { type: "match", q: "Времена года.", pairs: [["winter", "зима"], ["spring", "весна"], ["summer", "лето"], ["autumn", "осень"]] },
      { type: "single", q: "What's the weather like in summer?", options: ["It's hot and sunny.", "It's cold and snowy.", "It's a cat."], answer: 0 },
      { type: "input", q: "Переведи: «Идёт снег, холодно». (It's snowy and …)", answer: ["cold", "It's snowy and cold", "It’s snowy and cold", "it is snowy and cold"] },
      { type: "tf", q: "Верно или неверно?", items: [["autumn — осень", true], ["cloudy — солнечно", false]] },
    ],
  },
  {
    id: "house14", title: "My house: rooms and furniture", grade: "3",
    lead: "Комнаты и мебель: рассказываем о своём доме с there is и there are.",
    blocks: [
      W("speak", { title: "Комнаты · нажми", words: [["kitchen", "[ˈkɪtʃɪn]", "кухня"], ["bedroom", "[ˈbedruːm]", "спальня"], ["bathroom", "[ˈbɑːθruːm]", "ванная"], ["living room", "[ˈlɪvɪŋ ruːm]", "гостиная"], ["hall", "[hɔːl]", "прихожая"]] }),
      W("speak", { title: "Мебель · нажми", words: [["bed", "[bed]", "кровать"], ["table", "[ˈteɪbl]", "стол"], ["chair", "[tʃeə]", "стул"], ["sofa", "[ˈsəʊfə]", "диван"], ["wardrobe", "[ˈwɔːdrəʊb]", "шкаф для одежды"], ["lamp", "[læmp]", "лампа"], ["armchair", "[ˈɑːmtʃeə]", "кресло"]] }),
      T(["Фраза", "Перевод"], [["There **is** a bed in my room.", "В моей комнате есть кровать."], ["There **are** two chairs.", "Есть два стула."], ["**Is there** a TV? — Yes, there is.", "Есть ли телевизор? — Да."], ["My room is small but cosy.", "Моя комната маленькая, но уютная."]]),
      NOTE("**There is** — когда предмет один, **there are** — когда их несколько.", "Правило"),
    ],
    terms: [["furniture", "мебель"], ["There is / There are", "оборот «есть, находится»"]],
    tasks: [
      { type: "match", q: "Соотнеси комнату и перевод.", pairs: [["kitchen", "кухня"], ["bedroom", "спальня"], ["bathroom", "ванная"], ["living room", "гостиная"]] },
      { type: "single", q: "There ___ a sofa in the living room.", options: ["is", "are", "am"], answer: 0 },
      { type: "single", q: "There ___ four chairs in the kitchen.", options: ["are", "is", "be"], answer: 0 },
      { type: "sort", q: "Комната или мебель?", groups: ["Room", "Furniture"], items: [["kitchen", 0], ["hall", 0], ["bedroom", 0], ["sofa", 1], ["wardrobe", 1], ["armchair", 1]] },
      { type: "tf", q: "Верно или неверно?", items: [["wardrobe — шкаф для одежды", true], ["There are a lamp — правильно", false]] },
    ],
  },
  {
    id: "toys-hobbies", title: "Toys and games — игрушки и игры", grade: "2–3",
    lead: "Мяч, кукла, воздушный змей и настольные игры: говорим, во что любим играть.",
    blocks: [
      W("speak", { title: "Игрушки · нажми", words: [["ball", "[bɔːl]", "мяч"], ["doll", "[dɒl]", "кукла"], ["car", "[kɑː]", "машинка"], ["teddy bear", "[ˈtedi beə]", "плюшевый мишка"], ["robot", "[ˈrəʊbɒt]", "робот"], ["kite", "[kaɪt]", "воздушный змей"], ["puzzle", "[ˈpʌzl]", "пазл"], ["board game", "[bɔːd ɡeɪm]", "настольная игра"]] }),
      T(["Фраза", "Перевод"], [["I like playing football.", "Я люблю играть в футбол."], ["Let's play hide-and-seek!", "Давай играть в прятки!"], ["My favourite toy is a teddy bear.", "Моя любимая игрушка — плюшевый мишка."], ["Can I play with you?", "Можно мне поиграть с тобой?"]]),
      NOTE("Перед названием **спортивной игры** артикль не нужен: play football, play chess. А перед **музыкальным инструментом** нужен **the**: play **the** piano.", "Запомни", "warn"),
    ],
    terms: [["toy", "игрушка"], ["favourite", "любимый"]],
    tasks: [
      { type: "match", q: "Соотнеси игрушку и перевод.", pairs: [["doll", "кукла"], ["kite", "воздушный змей"], ["teddy bear", "плюшевый мишка"], ["ball", "мяч"]] },
      { type: "single", q: "I like playing ___ (в шахматы).", options: ["chess", "the chess", "a chess"], answer: 0 },
      { type: "single", q: "She plays ___ piano.", options: ["the", "a", "—"], answer: 0 },
      { type: "input", q: "Переведи: «Моя любимая игрушка — робот». (My favourite toy is a …)", answer: ["robot", "my favourite toy is a robot"] },
      { type: "tf", q: "Верно или неверно?", items: [["Let's play! — Давай играть!", true], ["puzzle — это мяч", false]] },
    ],
  },
  {
    id: "days-months", title: "Days, months and holidays — дни, месяцы, праздники", grade: "3–4",
    lead: "Дни недели, месяцы и главные праздники — и почему в английском они пишутся с большой буквы.",
    blocks: [
      W("speak", { title: "Дни недели · нажми", words: [["Monday", "[ˈmʌndeɪ]", "понедельник"], ["Tuesday", "[ˈtjuːzdeɪ]", "вторник"], ["Wednesday", "[ˈwenzdeɪ]", "среда"], ["Thursday", "[ˈθɜːzdeɪ]", "четверг"], ["Friday", "[ˈfraɪdeɪ]", "пятница"], ["Saturday", "[ˈsætədeɪ]", "суббота"], ["Sunday", "[ˈsʌndeɪ]", "воскресенье"]] }),
      T(["Зима", "Весна", "Лето", "Осень"], [["December, January, February", "March, April, May", "June, July, August", "September, October, November"]]),
      CARDS([["New Year", "1 January — Новый год"], ["Christmas", "25 December — Рождество в Англии"], ["Easter", "весенний праздник, крашеные яйца"], ["Halloween", "31 October — тыквы и костюмы"], ["Birthday", "день рождения: Happy birthday!"]], "Праздники · нажми"),
      NOTE("Дни недели и месяцы в английском пишутся с **большой буквы**: **M**onday, **M**ay. С днями говорят **on** (on Monday), с месяцами — **in** (in May).", "Запомни", "warn"),
    ],
    terms: [["week", "неделя"], ["month", "месяц"], ["holiday", "праздник; каникулы"]],
    tasks: [
      { type: "order", q: "Расставь дни недели по порядку.", items: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"] },
      { type: "match", q: "Соотнеси месяц и перевод.", pairs: [["January", "январь"], ["May", "май"], ["September", "сентябрь"], ["December", "декабрь"]] },
      { type: "single", q: "My birthday is ___ June.", options: ["in", "on", "at"], answer: 0 },
      { type: "single", q: "We have English ___ Monday.", options: ["on", "in", "at"], answer: 0 },
      { type: "tf", q: "Верно или неверно?", items: [["Названия месяцев пишутся с большой буквы", true], ["Halloween празднуют 25 декабря", false]] },
    ],
  },
] });

})();
