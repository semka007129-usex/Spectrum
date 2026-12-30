"use strict";
(() => {
const {add,one,two,value,order,pairs,check,drill,sort,model,svg,chart,path,cards,steps,table,detail,tabs,photo,video,speak,tr}=SP.school250;

// Русский язык · начальная школа
add("russian14","intent",2,"Слово и предложение","dialog14",13,
"Зачем мы произносим предложение|Why do we say it?",
"«Ты закрыл окно?» и «Закрой окно». Когда человек ждёт ответа, а когда действия?|Does the speaker want an answer or an action? Listen for the difference between a question and a request.",
[
"Саша услышал шум дождя. Он может **сообщить** о нём, **спросить** друга или **попросить** закрыть окно. Это три разные цели высказывания.|Sasha hears rain. He can **report** it, **ask** a friend about it or **ask someone to act**. These are three different purposes for a sentence.",
table(["Цель|Purpose","Пример|Russian example","Название|Sentence type"],
 ["Сообщение|Report","Идёт дождь.","Повествовательное|Statement"],
 ["Вопрос|Question","Идёт дождь?","Вопросительное|Question"],
 ["Просьба или приказ|Request or command","Закрой окно.","Побудительное|Imperative"]),
"#А если сказать с чувством?|What if you say it with feeling?",
"Произнеси «Идёт дождь» спокойно, затем с восторгом. «Идёт дождь!» по-прежнему сообщает о событии. По цели оно повествовательное, по интонации — восклицательное. Побудительное предложение тоже можно произнести спокойно или с сильным чувством. Скажи спокойно «Подожди», а затем воскликни «Подожди!»|Say Идёт дождь calmly and then with delight. Идёт дождь! still reports an event. Its purpose is to make a statement, but its intonation is exclamatory. An imperative can also be calm or emphatic. Compare Подожди. and Подожди!",
drill("«Откройте тетради!» Какова цель?|What is the purpose of “Откройте тетради!”?",
 "Побудить к действию|To get someone to act","Рассказать о тетрадях|To report something about notebooks",
 "Говорящий хочет, чтобы тетради открыли. Сильная интонация передана знаком «!».|The speaker wants the listeners to open their notebooks. The exclamation mark adds emphasis.",
 "Что должны сделать слушатели, когда услышат «откройте»?|What should the listeners do when they hear откройте?"),
"Выдели голосом первое слово в «Ты принёс мяч?», затем последнее. В первом случае уточняют, кто принёс. Во втором — что именно принесли. Это **логическое ударение**.|Stress the first word of Ты принёс мяч? and then the last. First you are asking who brought it. Then you are asking what they brought. This is **sentence stress**.",
detail("Сочини три реплики о книге|Try three lines about a book",
 "«Книга на столе». «Книга на столе?» «Передай книгу». Проверь каждую реплику по тому, чего ждёт говорящий.|Книга на столе. Книга на столе? Передай книгу. Check each line by asking what the speaker expects.")
],
"Сначала определи цель фразы. Потом послушай, прозвучала ли она с сильным чувством.|Identify the purpose first. Then listen for strong feeling.",
[
one("«Принеси, пожалуйста, мел». Что выражает эта фраза?|What does Принеси, пожалуйста, мел express?","Просьбу|A request","Сообщение|A statement","Вопрос|A question","Собеседника просят принести предмет.|The listener is asked to bring something."),
pairs("Соедини фразу и цель.|Match each line to its purpose.",[["Птицы летят.","Рассказываю|I report"],["Птицы летят?","Спрашиваю|I ask for information"],["Посмотри на птиц.","Прошу|I request an action"]],"Смотри на смысл глагола и конечный знак.|Use the meaning of the verb and the final punctuation."),
one("Что показывает знак в конце фразы «Как красиво!»?|What does the punctuation in Как красиво! show?","Сильное чувство|Strong feeling","Отсутствие эмоций|No emotion","Просьбу ответить|A request for an answer","В конце стоит восклицательный знак.|It ends in an exclamation mark."),
two("Найди две побудительные фразы.|Find the two imperatives.","Давайте пойдём домой.","Остановись!","Мы идём домой.","Ты идёшь домой?","Предложение пойти вместе и приказ побуждают к действию.|Both a suggestion to go together and a command prompt an action."),
one("В «Маша нашла ключ?» голосом выделили «Маша». Что уточняют?|In Маша нашла ключ? the speaker stresses Маша. What is being checked?","Кто нашёл|Who found it","Что нашли|What was found","Когда нашли|When it was found","Выделенное имя противопоставляют другим именам.|The stressed name is contrasted with other possible names.")
],["Цель высказывания|Purpose of a sentence","То, зачем произносят фразу.|What the speaker wishes to achieve."]);

add("russian14","families",2,"Слово: состав и части речи","<root14",13,
"Формы слова и родственные слова|Word forms and word families",
"Прочитай «у леса», «за лесом», «лесник». Где мы по-прежнему говорим о лесе, а где уже называем человека?|Read у леса, за лесом and лесник. Which expressions still name a forest and which word names a person?",
[
"Представь одну фотографию леса. К ней подходят подписи «Это лес», «Мы у леса», «За лесом поле». Меняется связь с соседями, а речь всё о том же лесе. **Лес, леса, лесом** — формы одного слова.|Imagine one photograph of a forest. It could be labelled Это лес, Мы у леса or За лесом поле. The word fits into different sentences, but the forest stays the same. **Лес, леса, лесом** are forms of one word.",
"В словах «у ле́са» и «за ле́сом» меняется последняя часть одного и того же слова — **окончание**. Сравни лес-а и лес-ом. В форме «лес» после с нет ни буквы, ни звука. Но окончание обнаруживается, когда мы изменяем слово. Такое окончание называют нулевым.|In у ле́са and за ле́сом the last part of the same word changes. This part is called the **ending**. Compare лес-а and лес-ом. In лес nothing is written or heard after с, but changing the word reveals the ending. This is called a zero ending.",
"#Собираем семью|Building a word family",
"А для подписи «лесник» нужна фотография человека. У нас появилось новое слово. Лес и лесник — родственные слова. Общая часть лес- связывает их по смыслу. Её называют **корнем**.|For the label лесник (forester) we need a photograph of a person. We now have a new word. Лес and лесник are related. They share the meaningful part лес-, the **root**.",
sort("Сравни со словом «дом»|Compare each word with дом",["Форма|Form","Родственное слово|Related word"],[
 ["у дома",0,"Тот же дом, меняется окончание.|Same house, different ending."],
 ["домик",1,"Добавилось значение малого размера.|It now means a small house."],
 ["перед домом",0,"Изменилось окончание, значение осталось.|The ending changed, but the meaning stayed the same."],
 ["домашний",1,"Теперь назван признак.|The new word describes a quality."]]),
drill("Вода и водитель. Один корень по смыслу?|Вода and водитель. Do they share a root in meaning?",
 "Нет|No","Да|Yes","Водитель водит машину. Вода с вождением не связана.|A водитель drives a vehicle. Вода means water and has nothing to do with driving.",
 "Попробуй объяснить слово «водитель» через воду.|Try to explain водитель using the meaning of вода."),
"Проверь и обратный случай. «Смелый» и «храбрый» близки по значению, но корни разные. Это синонимы.|Try the reverse test. Смелый and храбрый are close in meaning but have different roots. They are synonyms."
],
"Чтобы найти родственные слова, проверь и общую часть, и связь значений. У форм одного слова основное значение сохраняется.|To find related words, check both the shared root and the link in meaning. A word keeps its basic meaning across its forms.",
[
one("Найди форму слова «стол».|Find a form of стол.","столом","столик","столовая","За столом — тот же предмет.|За столом refers to the same object."),
one("Выбери родственника слова «рыба».|Find a word related to рыба.","рыбак","рычаг","акула","Рыбак ловит рыбу. У слова «акула» другой корень.|A рыбак catches fish. Акула has a different root."),
pairs("Соедини слова по корню и смыслу.|Match words by root and meaning.",[["сад","садовник"],["море","моряк"],["хлеб","хлебный"]],"Подбери к каждой общей части пояснение по смыслу.|Check that each shared root also links the meanings."),
two("Какие две записи содержат формы слова «школа»?|Which two phrases use forms of школа?","около школы","иду в школу","школьный двор","школьник идёт","«Школы» и «школу» — формы одного слова.|Both phrases refer to the school itself."),
one("Что меняется в паре «луна — луной»?|What changes in луна and луной?","Окончание|The ending","Корень|The root","Название предмета|The name of the object","Сравни -а и -ой после лун-.|Compare -а and -ой after лун-.")
],["Форма слова|Word form","Изменённый вариант того же слова в речи.|A version of the same word used in a particular grammatical context."]);

add("russian14","expanded",3,"Слово: состав и части речи","members14",18,
"Как распространить предложение|Expanding a sentence",
"«Снег выпал». Можно ли узнать, когда он выпал и каким был?|Снег выпал means that snow fell. How can we tell when it fell and what it was like?",
[
"Предложение уже понятно. **Снег** называет то, о чём говорится, а **выпал** сообщает, что произошло. Это основа предложения. Если есть только главные члены, предложение называют **нераспространённым**.|The sentence already makes sense. **Снег** names the subject and **выпал** tells us what happened. They form the grammatical core. A sentence with only its main parts is **unexpanded**.",
path("Добавим подробности к основе «Снег выпал».|Add details to Снег выпал.",[
 ["От предмета|Start with the subject","Снег какой? Пушистый. Получилось «Пушистый снег выпал».|Снег какой? Пушистый. We get Пушистый снег выпал."],
 ["От действия|Start with the action","Выпал когда? Утром. Получилось «Утром выпал пушистый снег».|Выпал когда? Утром. We get Утром выпал пушистый снег."],
 ["Проверка|Check","Убери «утром» и «пушистый». Осталась та же основа.|Remove утром and пушистый. The core stays the same."]]),
"Уточняющие слова здесь играют роль **второстепенных членов**. Даже один такой член делает предложение распространённым. Он помогает читателю увидеть нужную деталь.|Here the extra words are **secondary parts of the sentence**. Just one is enough to make it an expanded sentence. It helps the reader picture an important detail.",
drill("«Ярко светит солнце». Как задать вопрос к слову «ярко»?|In Ярко светит солнце, how would you ask about ярко?",
 "Светит как?","Солнце какое?","Слово «ярко» уточняет, как светит солнце.|Ярко describes how the sun shines.",
 "Если уточнять слово «солнце», ответ был бы «яркое».|A word describing солнце itself would be яркое."),
detail("Попробуй сам со словом «поёт»|Try it with поёт","Птица поёт. Где? В саду. Как? Звонко. В саду звонко поёт птица. Основу «птица поёт» можно узнать и в конце фразы.|Птица поёт. Where? В саду. How? Звонко. В саду звонко поёт птица. You can still find the core птица поёт even with the words in a different order.")
],
"Найди основу. Задай вопросы от главных членов к второстепенным. От них иногда тоже можно задать вопрос. Например, в «Птица поёт в нашем саду» спроси «поёт где?» и «в саду чьём?».|Find the core. Ask a question from a main part to a secondary part, then see if another detail depends on it. In Птица поёт в нашем саду, ask поёт где? (where?) and в саду чьём? (whose garden?).",
[
one("Выбери предложение без второстепенных членов.|Choose the unexpanded sentence.","Река замёрзла.","Замёрзла узкая река.","Река замёрзла ночью.","Река и замёрзла составляют основу.|Река and замёрзла make up the core."),
pairs("Подбери вопрос к выделенной заглавными буквами детали.|Match the words in capitals to the questions.",[["ВЕЧЕРОМ зажглись фонари.","когда?"],["Шумит ЗЕЛЁНЫЙ лес.","какой?"],["Река течёт МЕДЛЕННО.","как?"]],"Время, признак и способ действия отвечают на разные вопросы.|Time, quality and manner answer different questions."),
one("Что останется от фразы «Вчера прилетели первые грачи», если оставить только основу?|Find the core of Вчера прилетели первые грачи.","Грачи прилетели.","Первые грачи.","Вчера прилетели.","Кто? Грачи. Что сделали? Прилетели.|Who? Грачи. What did they do? Прилетели."),
two("Выбери два распространённых предложения.|Choose two expanded sentences.","Поезд прибыл вовремя.","Сильный ветер стих.","Улыбнулась мама.","Наступил вечер.","Подробности выражены словами «вовремя» и «сильный».|Вовремя and сильный provide extra detail."),
one("Как распространить «Плывёт лодка» указанием места?|Which phrase adds a place to Плывёт лодка?","по озеру","медленно","утром","Плывёт где? По озеру.|Плывёт где? По озеру names the place.")
],["Распространённое предложение|Expanded sentence","Предложение, в котором есть хотя бы один второстепенный член.|A sentence containing at least one secondary part."]);

add("russian14","literal",3,"Слово и предложение","text-types",17,
"Прямое и переносное значение|Literal and figurative meanings",
"У бабушки золотое кольцо и золотые руки. Откуда во второй фразе взялось золото?|Grandma has a gold ring and “golden hands”. Why mention gold when we talk about her hands?",
[
"Слово **золотой** может называть материал. Ювелир сделал кольцо из золота. Это прямое значение. Но в рассказе о мастерице слова **золотые руки** выражают восхищение её умением. Ценность золота перенесли на ценность мастерства.|The Russian word **золотой** can name a material. A jeweller made the ring from gold. This is the literal meaning. In a story about a craftswoman, **золотые руки** expresses admiration for her skill. The value of gold is transferred to the value of her work.",
"Разобраться помогает **контекст** — слова и предложения рядом. Проверь, что может происходить в данной ситуации. Подбери простую замену и убедись, что смысл сохранился.|The **context**, or the words and sentences around an expression, helps you decide. Consider what can happen in that situation. Try a simple replacement and check whether it keeps the meaning.",
tabs(["Горит свеча|Горит свеча","Виден огонёк и плавится воск. Свеча действительно горит.|There is a flame and the wax is melting. The candle is actually burning."],
 ["Горят щёки|Горят щёки","После мороза щёки покраснели и стали горячими. Слова напоминают о жаре огня.|After the cold outdoors, the cheeks feel hot and look red. The phrase evokes the heat of a fire."],
 ["Горит закат|Горит закат","Небо окрасилось в яркие огненные цвета. Здесь важен цвет.|The sky has taken on bright fiery colours. Here it is the colour that matters."]),
sort("В каком значении употреблено слово?|Which meaning is used?",["Прямое|Literal","Переносное|Figurative"],[
 ["мягкая подушка",0,"Подушку можно сжать рукой.|You can press the pillow with your hand."],
 ["мягкий голос",1,"Голос звучит нежно и спокойно.|The voice sounds gentle and calm."],
 ["тяжёлая задача",1,"Эту задачу трудно решить.|The problem is hard to solve."],
 ["тяжёлая сумка",0,"Для переноски нужна сила.|Carrying the bag takes effort."]]),
"Попробуй закончить предложение «За окном море…» двумя способами. Если там плещутся волны, море настоящее. Если за окном море цветов, автор показывает, как их много.|Try two endings for За окном море… If waves are rolling outside, the sea is real. If there is a sea of flowers, the writer is showing how many flowers there are."
],
"Ищи признак, который перенесли. Им может быть цвет, ощущение, ценность или количество.|Look for the feature that is transferred. It may be a colour, a sensation, value or quantity.",
[
one("Что означает «серебряный смех»?|What does серебряный смех suggest?","Звонкий смех|Clear, ringing laughter","Изделие из серебра|An object made of silver","Сильный ветер|A strong wind","Смех сравнивают со звоном металла.|The sound is compared with ringing metal."),
pairs("Соедини выражение и смысл.|Match each expression with its meaning.",[["каменное сердце","равнодушие|indifference"],["море огней","множество|a great number"],["золотые руки","мастерство|skill"]],"Проверь, какое свойство оказалось важным для смысла.|Look for the quality that was transferred in each phrase."),
two("Найди две фразы с прямым значением.|Find two literal uses.","железный гвоздь","ледяная глыба","железная воля","ледяной взгляд","Гвоздь сделан из железа, глыба состоит изо льда.|The nail is made of iron and the block is made of ice."),
one("«Лес уснул до весны». Что передал автор?|What does Лес уснул до весны suggest?","Тишину и покой|Stillness and calm","Сон человека|A person sleeping","Движение реки|A flowing river","Спокойствие зимнего леса напоминает сон.|A quiet winter forest is compared to sleep."),
one("Слова «тёплый приём» говорят о чём?|What does тёплый приём describe?","О радушии|A friendly welcome","О показании термометра|A thermometer reading","О погоде во дворе|Outdoor weather","Сравни с «тёплой водой», где важна температура.|Compare тёплая вода, where temperature matters.")
],["Переносное значение|Figurative meaning","Смысл, возникший при переносе признака с одного явления на другое.|A meaning created by transferring a feature from one thing to another."]);

add("russian14","phrases",4,"Слово: состав и части речи","<homogeneous14",22,
"От слова к словосочетанию|From a word to a phrase",
"Можно назвать просто дерево, а можно уточнить, какое дерево и где оно растёт. Как связаны эти слова?|You can name a tree or specify which tree and where it grows. How are those words connected?",
[
"Слово «дерево» называет предмет. «Высокое дерево» называет его точнее. В школьном разборе будем искать **словосочетания** из двух самостоятельных слов, в которых одно слово главное, а другое от него зависит. Дерево (какое?) высокое. Вопрос задаём от главного слова к зависимому.|Дерево names an object. Высокое дерево is more precise. In this lesson, look for a **phrase** with two content words, one the head and the other dependent on it. Start from the head and ask a question. Дерево (какое?) высокое.",
path("Во дворе растёт высокая берёза.|Во дворе растёт высокая берёза.",[
 ["Основа|Core","Что? Берёза. Что делает? Растёт. В школьном разборе эту пару отдельно от словосочетаний записывают как основу.|What? Берёза. What does it do? Растёт. In school sentence analysis this pair is recorded separately as the grammatical core."],
 ["Первый вопрос|First question","Берёза какая? Высокая. Главное слово — берёза, даже если в предложении оно стоит вторым в паре.|Берёза какая? Высокая. Берёза is the head even though it comes second in the phrase."],
 ["Второй вопрос|Second question","Растёт где? Во дворе. Предлог «во» нужен для связи, его оставляют при слове «дворе».|Растёт где? Во дворе. The preposition во links the words and stays with дворе."]]),
drill("Найди главное слово в «читаю книгу».|Find the head word in читаю книгу.","читаю","книгу",
 "Читаю что? Книгу. Вопрос идёт от действия к предмету.|Читаю что? Книгу. The question leads from the action to the object.",
 "Спроси от слова «читаю», что именно читают.|Start from читаю and ask what is being read."),
"Два соседних слова могут оказаться равноправными. В сочетании «клён и липа» оба дерева просто перечислены. Одно не уточняет другое, вопрос между ними не ставится.|Adjacent words can be equal in rank. Клён и липа lists two trees. Neither describes the other, so there is no head-dependent link between them."
],
"Сначала отдели основу предложения. Затем найди уточнения по вопросам и сохрани нужные предлоги.|Separate the grammatical core first. Then use questions to find the details and keep the necessary prepositions.",
[
pairs("Соедини словосочетание и вопрос от главного слова.|Match each phrase with the question asked from its head.",[["высокая башня","какая?"],["рисую замок","что?"],["живу в городе","где?"]],"Башня какая? Рисую что? Живу где?|Ask башня какая?, рисую что? and живу где?"),
one("Какое слово главное в «зимнее утро»?|Which is the head in зимнее утро?","утро","зимнее","Оба равны|Both are equal","Какое именно утро? Зимнее.|What kind of morning? A winter one."),
two("Найди два словосочетания.|Find two head-dependent phrases.","спелая груша","собрать урожай","груша созрела","яблоня и груша","В остальных примерах даны основа предложения и перечисление.|The other two examples are a grammatical core and a list."),
one("Что является основой предложения «Вдоль реки идёт тропинка»?|What is the core of Вдоль реки идёт тропинка?","тропинка идёт","вдоль реки","идёт вдоль реки","Главные члены сообщают, о чём речь и что говорится.|The main parts tell us what is being discussed and what is said about it."),
one("Как правильно выписать пару из «Кот спит на ковре»?|Which phrase should you extract from Кот спит на ковре?","спит на ковре","спит ковре","кот на","Оставь предлог, связывающий место с действием.|Keep the preposition linking the place to the action.")
],["Зависимое слово|Dependent word","Слово, которое отвечает на вопрос от главного слова.|The word that answers a question from the head word."]);

// Математика · начальная школа
add("math14","pattern",1,"Числа и счёт","compare",6,
"Как продолжить узор или ряд чисел|How to continue a pattern",
"На браслете повторяется группа из трёх бусин. Сначала круг, потом два квадрата. После них уже нанизали ещё один круг. Какие две бусины нужны дальше?|Each group of three beads repeats on a bracelet. The first is a circle and the next two are squares. Another circle has just been added. Which two beads come next?",
[
"Посмотри на обозначения. Круг ● легко узнать по круглой границе, у квадрата □ четыре одинаковые стороны и четыре угла. Назови первую группу вслух и найди такую же за ней. Самый короткий повторяющийся кусочек узора называют звеном.|Look at the symbols. The circle ● has a round edge. The square □ has four equal sides and four corners. Say the first group aloud and find the next group just like it. The shortest part that repeats is the repeating unit.",
model("Собери браслет по правилу|Build the bracelet using the rule","Всего бусин|Number of beads",1,12,7,(n,t)=>{
 const beads=Array.from({length:12},(_,i)=>{
 const x=45+50*i, color=i<n?(i%3?"#d55c1c":"#4c5fd5"):"#e1ddcf";
 return (i%3?'<rect x="'+(x-17)+'" y="31" width="34" height="34" rx="6" fill="'+color+'"/>':'<circle cx="'+x+'" cy="48" r="18" fill="'+color+'"/>')+
 '<text x="'+x+'" y="95" text-anchor="middle" fill="#454856">'+(i+1)+'</text>';
 }).join("");
 const next=n%3?t("квадрат|square"):t("круг|circle");
 return [svg('<path d="M12 48H628" stroke="#969183" stroke-width="3"/>'+beads,115),t("Полных звеньев|Complete units")+" · "+Math.floor(n/3)+". "+t("Следом пойдёт|Next comes a")+" "+next+"."];
}),
"Установи шесть бусин. Получились два полных звена. Седьмая бусина начинает новое звено, поэтому она круглая. Проверь десятое место таким же способом.|Set the slider to six beads. That makes two complete units. The seventh bead begins another unit, so it is round. Test the tenth position the same way.",
"#Когда меняются числа|When the numbers change",
"У ряда 2, 4, 6, 8 другое правило. От одного числа до следующего делаем два шага вперёд. После 8 пройдём через 9 и попадём на 10. Попробуй и обратное направление от 10 до 2.|The sequence 2, 4, 6, 8 follows another rule. Take two steps forward from one number to the next. After 8, pass 9 and land on 10. Try going backwards from 10 to 2.",
drill("Каждый раз отступай на два. 9, 7, 5, …|Go back two each time. 9, 7, 5, …","3","4",
 "От 5 шагни на 4 и ещё раз на 3.|From 5 step to 4, then to 3.","Один шаг уже сделан. Нужен ещё один.|That is just one step. Take another.")
],
"В узоре найди повторяющееся звено. В числовом ряду проверь правило на каждом переходе.|Find the repeating unit in a pattern. Test the rule at each step of a number sequence.",
[
one("Что идёт после круга в узоре «круг, квадрат, квадрат»?|What comes after the circle in a repeating circle, square, square pattern?","Квадрат|Square","Круг|Circle","Треугольник|Triangle","После круга идут два квадрата.|Two squares follow each circle."),
value("Делай шаг на два вперёд. 1, 3, 5, 7, …|Count on by two. 1, 3, 5, 7, …",9,"Между 7 и 9 проходим 8.|Pass 8 to get from 7 to 9."),
pairs("Подбери следующий знак по повторяющемуся звену.|Match the next symbol to each repeating pattern.",[["Ряд A · ● □ ● □ …|Row A · ● □ ● □ …","● Закрашенный круг|● Filled circle"],["Ряд B · □ △ □ △ …|Row B · □ △ □ △ …","□ Контур квадрата|□ Square outline"],["Ряд C · △ ● △ ● …|Row C · △ ● △ ● …","△ Контур треугольника|△ Triangle outline"]],"Повторяй каждую пару с начала.|Start each pair again."),
one("В каждом звене один круг и два квадрата. Сколько бусин в звене?|Each unit has one circle and two squares. How many beads are in a unit?","3","2","1","Пересчитай все фигуры, включая повторяющиеся.|Count all the shapes, including repeats."),
value("Иди на два назад. 10, 8, 6, …|Go back two each time. 10, 8, 6, …",4,"Со счётом назад пройдём 5 и остановимся на 4.|Count back through 5 and stop on 4.")
],["Звено узора|Repeating unit","Самая короткая часть, повторением которой можно получить этот узор.|The shortest part that repeats to create the pattern."]);

add("math14","inverse",2,"Сложение и вычитание","column",8,
"Как проверить сумму и разность|Checking addition and subtraction",
"В автобусе было 26 человек, вошли ещё 13. Как проверить ответ, если автобус уже уехал?|A bus carried 26 people and 13 more got on. How can we check the answer after the bus has left?",
[
"Сначала сложим десятки и единицы. К 26 прибавь 10, затем ещё 3. Получится 39. Представь обратный путь. Если те же 13 пассажиров выйдут и больше ничего не изменится, останется ровно столько, сколько было сначала.|Add the tens and then the ones. Start with 26, add 10 and then 3. That makes 39. Now reverse the story. If the same 13 people get off and nothing else changes, the original number must remain.",
table(["Что проверяем|Calculation","Обратное действие|Inverse operation","Что должно получиться|Expected result"],
 ["26 + 13 = 39","39 − 13","26"],["26 + 13 = 39","39 − 26","13"],["39 − 13 = 26","26 + 13","39"]),
"При сложении числа называют **слагаемыми**, результат — **суммой**. Вычти одно слагаемое из суммы и получишь другое. При вычитании к разности прибавь то, что вычитали, чтобы вернуть исходное число.|The numbers we add are **addends**. The result is the **sum**. Subtract one addend from the sum to find the other. To check a subtraction, add back what you took away to recover the starting number.",
path("Кто-то записал 52 − 18 = 44. Найдём ошибку.|Someone wrote 52 − 18 = 44. Find the mistake.",[
 ["Проверим|Check","44 + 18 = 62. Получилось на 10 больше исходного числа.|44 + 18 = 62. That is 10 more than the starting number."],
 ["Пересчитаем|Recalculate","52 − 10 = 42. Теперь 42 − 8 = 34.|52 − 10 = 42. Now 42 − 8 = 34."],
 ["Вернём исходное|Recover the start","34 + 18 = 52. Ответ 34 выдержал проверку.|34 + 18 = 52. The answer 34 passes the check."]]),
drill("Выбери проверку для 47 + 15 = 62.|Check 47 + 15 = 62.","62 − 15 = 47","62 + 15 = 77",
 "Из целого убрали одну из частей.|Subtracting one part recovers the other.","Нужно вернуть первое слагаемое.|Try to recover the first addend.")
],
"Для проверки измени действие и сравни результат с числом из условия.|Use the inverse operation and compare the result with a number in the problem.",
[
value("Из суммы 64 вычли слагаемое 19. Чему равно другое слагаемое?|Subtract the addend 19 from a sum of 64. What is the other addend?",45,"64 − 19 = 64 − 20 + 1 = 45."),
pairs("Найди проверку каждой записи.|Match each calculation to its check.",[["25 + 9 = 34","34 − 9 = 25"],["50 − 6 = 44","44 + 6 = 50"],["38 + 7 = 45","45 − 38 = 7"]],"В проверке используются те же три числа.|A check uses the same three numbers."),
one("Ученик вычел 8 из 41 и получил 23. Какое число получится при проверке сложением?|A pupil takes 8 from 41 and gets 23. What does adding back 8 give?","31","41","15","23 + 8 = 31. Это меньше 41. При пересчёте получим 41 − 8 = 33. Теперь 33 + 8 = 41.|23 + 8 = 31, which is below 41. Recalculate to get 41 − 8 = 33. Now 33 + 8 = 41."),
two("Выбери две проверки равенства 28 + 14 = 42.|Choose two checks for 28 + 14 = 42.","42 − 14 = 28","42 − 28 = 14","28 − 14 = 14","42 + 14 = 56","По очереди вычти из суммы каждое слагаемое.|Subtract each addend from the sum in turn."),
value("В коробке осталось 37 карандашей после того, как взяли 16. Сколько было?|There are 37 pencils left after 16 were taken out. How many were there at first?",53,"37 + 16 = 53. Проверка даёт 53 − 16 = 37.|37 + 16 = 53. Check that 53 − 16 = 37.")
],["Обратное действие|Inverse operation","Действие, позволяющее вернуться к исходному числу.|An operation that takes you back to the starting number."]);

add("math14","polyline",2,"Геометрия и дроби","angles14",9,
"Ломаная и длина пути|Broken lines and path length",
"Робот идёт по клеткам и поворачивает в отмеченных точках. Как измерить весь путь от начала до конца?|A robot moves on a grid, turning at marked points. How do you measure its whole route from start to finish?",
[
"Соедини точки отрезками так, чтобы конец одного был началом следующего и направление менялось. Получится **ломаная**. Её отрезки называют звеньями, а их концы — вершинами. Общую вершину двух звеньев считают один раз.|Connect points with straight segments, starting each at the end of the last and changing direction. This makes a **broken line**. The segments meet at vertices. Count a shared vertex just once.",
model("Измени последнее звено|Change the last segment","Длина третьего звена, см|Third segment, cm",1,7,3,(n,t)=>{
 const end=240+n*42;
 const grid=Array.from({length:12},(_,i)=>'<path d="M'+(72+i*42)+' 12v190" stroke="#dfdad0"/>').join("")+
 Array.from({length:5},(_,i)=>'<path d="M54 '+(24+42*i)+'h510" stroke="#dfdad0"/>').join("");
 return [svg(grid+'<path d="M72 150 H240 V66 H'+end+'" stroke="#4c5fd5" stroke-width="7" stroke-linejoin="round" fill="none"/>'+
 [[72,150],[240,150],[240,66],[end,66]].map(([x,y])=>'<circle cx="'+x+'" cy="'+y+'" r="9" fill="#c65311"/>').join("")+
 '<g text-anchor="middle" fill="#222637"><text x="156" y="181">4</text><text x="216" y="114">2</text><text x="'+(240+n*21)+'" y="46">'+n+'</text></g>',215),
 "4 + 2 + "+n+" = "+(6+n)+t(" см| cm")];
}),
"Сторона клетки изображает 1 см. Если последнее звено равно 3 см, то путь равен 4 + 2 + 3 = 9 см. Удлини последнее звено на 1 см. Длина пути вырастет до 10 см, а число звеньев и вершин останется прежним.|One side of a grid square represents 1 cm. If the last segment is 3 cm long, the route measures 4 + 2 + 3 = 9 cm. Extend the last segment by 1 cm. The route now measures 10 cm, but the number of segments and vertices stays the same.",
drill("Сколько вершин у незамкнутой ломаной из трёх звеньев без самопересечений?|How many vertices does a simple open broken line of three segments have?","4","6",
 "Есть начало, два поворота и конец.|There is a start, two turns and an end.","Общие концы соседних звеньев нельзя считать дважды.|Avoid counting a joint twice."),
"Если вернуться в начальную точку, получится замкнутая ломаная. Пройди пальцем по границе треугольника. Сумма длин всех трёх сторон — его периметр.|A route that ends where it began forms a closed broken line. Trace the boundary of a triangle. The sum of its three side lengths is its perimeter."
],
"Чтобы найти длину ломаной, вырази все звенья в одинаковых единицах и сложи их длины.|Use the same unit for every segment and add their lengths to find the total path length.",
[
value("Длины звеньев 2 см, 5 см и 6 см. Сколько всего сантиметров?|The segments are 2, 5 and 6 cm long. How many centimetres in all?",13,"2 + 5 + 6 = 13."),
one("Как называют отрезок ломаной?|What is one straight part of a broken line called?","Звено|Segment","Вершина|Vertex","Площадь|Area","Звено соединяет две соседние вершины.|A segment joins neighbouring vertices."),
pairs("Подбери длину пути в сантиметрах.|Match the segment lengths to each total in centimetres.",[["3 + 4","7"],["2 + 3 + 4","9"],["6 + 5","11"]],"Сложи длины всех звеньев каждого пути.|Add all the segment lengths in each route."),
value("У незамкнутой ломаной пять разных вершин по порядку. Сколько звеньев?|An open broken line has five distinct vertices in order. How many segments does it have?",4,"Между соседними вершинами четыре промежутка.|There are four gaps between five successive vertices."),
value("У ломаной три звена общей длиной 16 см. Два звена по 5 см. Сколько сантиметров в третьем звене?|Three segments total 16 cm. Two are 5 cm each. How many centimetres long is the third?",6,"16 − 5 − 5 = 6.")
],["Звено ломаной|Line segment","Один из отрезков, из которых составлена ломаная.|One straight part of a broken line."]);

add("math14","enumeration",2,"Уравнения, деньги, время и логика","time14",10,
"Как перебрать все варианты|Finding every possible combination",
"У Зои две разные шапки и три разных шарфа. Сколько комплектов можно составить, если каждый раз выбирать одну шапку и один шарф?|Zoya has two different hats and three different scarves. How many outfits can she make using one hat and one scarf?",
[
"Если называть пары в случайном порядке, легко забыть одну из них или дважды назвать одну и ту же. Выбери одну шапку и по очереди приложи к ней все шарфы. Повтори для другой шапки. Такое перечисление по правилу называют **перебором вариантов**.|Naming pairs at random makes it easy to miss one or repeat another. Pick one hat and try every scarf in turn. Repeat for the other hat. This is called **systematic listing**.",
table(["Шапка|Hat","Красный шарф|Red scarf","Синий шарф|Blue scarf","Белый шарф|White scarf"],
 ["Серая|Grey","1","2","3"],["Зелёная|Green","4","5","6"]),
"Не считай заголовки. Каждая строка вариантов соответствует шапке, каждый столбец вариантов — шарфу. Номер 5 находится во второй строке во втором столбце вариантов. Это зелёная шапка и синий шарф. Всего 3 + 3 = 6 разных пар.|Leave out the headings. Each row of numbers represents a hat, and each column of numbers represents a scarf. Number 5 is in the second row and second column of numbers. It stands for the green hat with the blue scarf. There are 3 + 3 = 6 different pairs.",
model("Сколько комплектов получится?|How many outfits can you make?","Шарфов на выбор|Number of scarves",1,5,3,(n,t)=>{
 const colors=["#cf3e4e","#4265b9","#ffffff","#e5a817","#914eb4"];
 const sets=[0,1].map(r=>Array.from({length:n},(_,i)=>
 '<g transform="translate('+(25+i*120)+' '+(10+r*96)+')">'+
 '<path d="M4 54Q7 6 35 6Q63 6 66 54Z" fill="'+(r?"#15835c":"#858b9b")+'"/>'+
 '<rect x="1" y="46" width="68" height="14" rx="6" fill="'+(r?"#0b6146":"#505a74")+'"/>'+
 '<path d="M72 18H93V74H78V39H72Z" fill="'+colors[i]+'" stroke="#514d4d" stroke-width="1.5"/>'+
 '<text x="34" y="87" text-anchor="middle" fill="#222637">'+(r*n+i+1)+'</text></g>').join("")).join("");
 return [svg(sets,212),n+" + "+n+" = "+(n*2)+". "+t("Один новый шарф даёт две новые пары.|Each extra scarf gives two more pairs.")];
}),
drill("Можно ли взять зелёную шапку и белый шарф дважды и получить две разные пары?|Does choosing the green hat with the white scarf twice give two different outfits?",
 "Нет|No","Да|Yes","Обе вещи совпали, это одна и та же пара.|Both items match. The outfit is the same.","Сравни обе вещи в первой паре с вещами во второй.|Compare the two items in each outfit."),
"Придумай два напитка и два фрукта. Составь завтраки из одного напитка и одного фрукта. Назови все варианты с первым напитком, затем со вторым. Проверь себя по таблице из двух строк и двух столбцов. Должно получиться 4 завтрака.|Choose two different drinks and two different fruits. Make breakfasts with one drink and one fruit. List all the choices for the first drink, then for the second. Check with a two-by-two table. You should find 4 breakfasts."
],
"Оставь первый выбор неизменным, пройди все вторые варианты и только затем меняй первый выбор.|Keep the first choice fixed while listing all second choices. Then change the first choice.",
[
value("Две чашки и две тарелки разного цвета. Сколько пар из чашки и тарелки?|Two different cups and two different plates. How many cup-and-plate pairs?",4,"На каждую чашку — две тарелки. Получается 2 + 2.|Each cup can go with two plates, giving 2 + 2."),
pairs("Подбери число пар к числу шапок и шарфов.|Match each hat and scarf selection to the number of outfits.",[["1 и 3|1 and 3","3"],["2 и 4|2 and 4","8"],["2 и 5|2 and 5","10"]],"Сосчитай все клетки прямоугольной таблицы.|Count every cell of the rectangular table."),
one("Какой приём помогает избежать повторов?|What helps prevent repeated pairs?","Заполнять таблицу по строкам|Fill the table row by row","Менять сразу обе вещи наугад|Change both items at random","Нарисовать одну вещь|Draw just one item","Заполненная клетка уже учтена.|A filled cell is already counted."),
value("Есть три тетради. К каждой можно взять одну из двух ручек. Сколько комплектов?|Each of three notebooks can go with one of two pens. How many sets?",6,"2 + 2 + 2 = 6."),
one("Какой пары не хватает в списке А1, А2, Б1 для букв А, Б и цифр 1, 2?|Which pair is missing from A1, A2, B1 for letters A, B and digits 1, 2?","Б2|B2","А1|A1","Б3|B3","С буквой Б записана только цифра 1.|Only digit 1 has been listed with B.")
],["Перебор|Systematic listing","Перечисление вариантов по правилу без повторов и пропусков.|Listing combinations by a rule that avoids repeats and gaps."]);

add("math14","bar-chart",3,"Уравнения, деньги, время и логика","<expressions14",13,
"Читаем столбчатую диаграмму|Reading a bar chart",
"В классе придумали пример про чтение книг в марте, апреле и мае. Как по трём числам быстро понять, в каком месяце прочитали больше книг?|A class uses example book counts for March, April and May. How can we quickly tell which month has the highest total?",
[
"Вместо стопок книг можно нарисовать полосы. У каждой есть подпись и значение. На **столбчатой диаграмме** с общей нулевой отметкой длина каждого столбца показывает количество. Столбцы бывают и горизонтальными.|Instead of stacking books, we can draw bars. Each has a label and a value. On a **bar chart** with a common zero baseline, each bar’s length represents an amount. Bars can be horizontal too.",
chart("Книги за три месяца · нажми на строку|Books over three months · select a row",[
 ["Март|March",8,"В марте прочитали 8 книг. Это наименьшее значение.|The class read 8 books in March. That is the smallest value."],
 ["Апрель|April",12,"В апреле на 4 книги больше, чем в марте. 12 − 8 = 4.|April was 4 books ahead of March. 12 − 8 = 4."],
 ["Май|May",16,"В мае вдвое больше, чем в марте. 16 : 8 = 2.|May’s total was twice March’s. 16 ÷ 8 = 2."]
],"кн.|books"),
"#Три разных вопроса|Three different questions",
path("Сравним март и май.|Compare March and May.",[
 ["На сколько больше?|How many more?","16 − 8 = 8. Разница составляет 8 книг.|16 − 8 = 8. The difference is 8 books."],
 ["Во сколько раз больше?|How many times as many?","16 : 8 = 2. В мае прочитали в 2 раза больше.|16 ÷ 8 = 2. They read twice as many in May."],
 ["Сколько вместе?|How many altogether?","8 + 16 = 24. Апрель не входит в этот вопрос.|8 + 16 = 24. This question leaves April out."]]),
drill("На другой диаграмме каждая клетка означает 2 книги. Сколько книг обозначает столбец из 6 клеток?|On another chart, each grid square represents 2 books. What does a bar of 6 squares mean?",
 "12 книг|12 books","6 книг|6 books","Шесть раз по две книги дают 12.|Six groups of two books make 12.","Посмотри, сколько книг приходится на одну клетку.|Check the number of books per square."),
"Сначала проверь шкалу и единицы. Если на одном рисунке клетка означает 2 книги, а на другом 3 книги, то одинаковые столбцы по 6 клеток обозначают разные количества — 12 и 18 книг.|Check the scale and the units first. If one grid square means 2 books on one chart and 3 on another, two bars of 6 squares represent different totals of 12 and 18 books."
],
"Прочти заголовок, подписи, единицы и шкалу. Выбери действие по вопросу.|Read the title, labels, units and scale. Let the question determine the operation.",
[
value("В понедельник взяли 7 книг, во вторник 11. На сколько больше во вторник?|Pupils borrowed 7 books on Monday and 11 on Tuesday. How many more on Tuesday?",4,"11 − 7 = 4."),
pairs("Клетка означает 3 книги. Подбери количество к столбцу.|Each square stands for 3 books. Match each bar to its value.",[["2 клетки|2 squares","6"],["4 клетки|4 squares","12"],["5 клеток|5 squares","15"]],"Умножь число клеток на 3.|Multiply the number of squares by 3."),
one("В первом столбце 6 книг, во втором 18. Во сколько раз больше во втором?|The two bars show 6 and 18 books. How many times as many does the second show?","3","12","24","18 : 6 = 3.|18 ÷ 6 = 3."),
value("Три значения равны 8, 12 и 16. Найди сумму.|The three values are 8, 12 and 16. Find their total.",36,"8 + 12 = 20. 20 + 16 = 36."),
one("Что проверяют перед сравнением длин столбцов на разных диаграммах?|What should you check before comparing bars from different charts?","Шкалы и единицы|Scales and units","Цвета рамок|Border colours","Размер букв|Letter size","От шкалы зависит, что обозначает каждый отрезок.|The scale determines what a given length represents.")
],["Шкала|Scale","Отметки, показывающие, каким числам соответствуют расстояния на диаграмме.|Marks that relate distances on a chart to values."]);

add("math14","estimate",4,"Многозначные числа и текстовые задачи","big-ops",14,
"Прикидка и границы результата|Estimation and bounds",
"На экскурсию отложили 1 000 рублей. Касса насчитала 1 830 за билеты по 398 и 431 рублю. Стоит ли перепроверить сумму?|A trip has a budget of 1,000 roubles. Tickets cost 398 and 431 roubles, but the till shows 1,830. Should we check the total?",
[
"До точного счёта полезно оценить порядок результата. **Прикидка** заменяет неудобные числа близкими и удобными. 398 близко к 400, а 431 близко к 430. Получаем около 830 рублей. Запись 398 + 431 ≈ 830 читается «приблизительно равно».|Before calculating exactly, estimate the size of the result. **Estimation** replaces awkward numbers with close, convenient ones. Use 400 for 398 and 430 for 431. That gives about 830 roubles. In 398 + 431 ≈ 830 the sign means “approximately equal”.",
"#Как доказать, что денег хватит|Proving the budget is enough",
path("Можно ли обойтись без точной суммы?|Can we decide without working out the exact total?",[
 ["Увеличим обе цены|Raise both prices","398 меньше 400, а 431 меньше 500.|398 is less than 400, and 431 is less than 500."],
 ["Проверим верхнюю границу|Check the upper bound","400 + 500 = 900. Даже завышенная сумма меньше 1 000.|400 + 500 = 900. Even the overestimate is less than 1,000."],
 ["Найдём точную сдачу|Find the exact change","398 + 431 = 829. Из 1000 останется 171 рубль. Первая прикидка 830 отличалась на 1 рубль. Завышенная сумма 900 была на 71 рубль больше точной.|398 + 431 = 829, so the change from 1,000 is 171 roubles. Our first estimate of 830 was off by 1 rouble. The upper bound of 900 exceeded the exact total by 71 roubles."]]),
sort("Что получилось для 292 + 314?|What kind of result is this for 292 + 314?",["Занижено|Too low","Завышено|Too high","Точно|Exact"],[
 ["290 + 310",0,"Оба числа уменьшили.|Both numbers were reduced."],["300 + 320",1,"Оба числа увеличили.|Both numbers were increased."],["606",2,"292 + 300 + 14 = 606."]]),
drill("Для 49 + 51 взяли 50 + 50. Всегда ли мы получим число не меньше точной суммы, если одно слагаемое увеличим, а другое уменьшим?|For 49 + 51 we used 50 + 50. Does rounding one value up and the other down always give a result at least as large as the exact sum?",
 "Нет|No","Да|Yes","Например, 49 + 54 = 103, хотя оба числа близки к 50.|For instance, 49 + 54 = 103 even though both values are close to 50.",
 "Замени 51 числом 54 и проверь ещё раз.|Try 54 instead of 51.")
],
"Прикидка помогает заметить крупную ошибку. Для надёжной верхней границы суммы увеличь оба слагаемых.|An estimate helps catch large errors. To get a reliable upper bound on a sum, increase both addends.",
[
one("Что ближе всего к сумме 198 + 503?|Which is closest to 198 + 503?","700","500","900","198 + 503 = 701. Ближайший вариант — 700, на единицу меньше.|198 + 503 = 701. The nearest choice is 700, just one less."),
value("Два билета стоят 398 и 431 рубль. Сколько рублей останется из 1 000?|Two tickets cost 398 and 431 roubles. What change in roubles do you get from 1,000?",171,"1 000 − (398 + 431) = 171.|1,000 − (398 + 431) = 171."),
pairs("Соедини сумму с ближайшей сотней.|Match each sum to the nearest hundred.",[["89 + 112","200"],["184 + 215","400"],["309 + 276","600"]],"Точные суммы равны 201, 399 и 585.|The exact sums are 201, 399 and 585."),
one("Какую сумму получим, увеличив оба слагаемых 377 + 218 до ближайших больших десятков?|Round both addends in 377 + 218 up to multiples of ten. Which sum do you get?","380 + 220","370 + 210","380 + 210","377 меньше 380, а 218 меньше 220.|377 is below 380 and 218 is below 220."),
two("Где значение точно меньше 500?|Which two totals are definitely below 500?","191 + 206","328 + 161","298 + 240","399 + 101","Подходят суммы 191 + 206 = 397 и 328 + 161 = 489. Число 500 не меньше 500.|The qualifying totals are 397 and 489. Exactly 500 is not below 500.")
],["Прикидка|Estimation","Быстрый расчёт с близкими удобными числами.|A quick calculation using nearby convenient numbers."]);

// Окружающий мир
add("okrmir","observer",2,"Природа вокруг нас","weather14",9,
"Дневник наблюдений|Keeping a nature journal",
"Вчера у пруда было много птиц, а сегодня мало. Как рассказать об этом так, чтобы друг мог проверить твои слова?|There were many birds at the pond yesterday and few today. How could a friend check your description?",
[
"Выберем вопрос. Сколько птиц видно с одного и того же места? При **наблюдении** мы смотрим, слушаем и записываем, не меняя происходящего. Считать удобнее по одному снимку. Тогда летящая птица не попадёт в счёт дважды.|Choose a question. How many birds are visible from the same spot? When we **observe**, we look, listen and record without changing events. Counting birds in a single photograph helps avoid counting one flying bird twice.",
video("real_field_m134","Поставь запись на паузу и выбери одну птицу. Опиши её положение. Что изменилось через несколько секунд?|Pause the clip and pick one bird. Describe its position. What changes a few seconds later?"),
"#Пример записи у пруда. Числа условные и не относятся к видео.|A sample pond journal. These figures are made up for the example and do not refer to the video.",
table(["Дата|Date","Время|Time","Сколько птиц на снимке|Birds in the picture"],["3 мая|3 May","9:00","7"],["4 мая|4 May","9:00","4"],["5 мая|5 May","9:00","6"]),
"На втором снимке на три птицы меньше, чем на первом. Это можно проверить. «Они испугались собаки» — догадка. Дневник не сообщает, была ли у пруда собака.|The second picture shows three fewer birds than the first. We can check this. “A dog frightened them” is a guess. The journal does not say whether there was a dog.",
sort("Что видно, а о чём только догадываемся?|Observation or guess?",["Наблюдение|Observation","Догадка|Guess"],[
 ["На снимке 5 мая шесть птиц.|The 5 May photo shows six birds.",0,"Это можно сосчитать.|You can count them."],
 ["Птицам стало скучно.|The birds were bored.",1,"По числу птиц их настроение не определить.|A count does not tell us how they felt."],
 ["4 мая птиц меньше всего на трёх снимках.|The 4 May photo has the fewest birds of the three.",0,"Сравни числа 7, 4 и 6.|Compare 7, 4 and 6."]]),
"Заведи собственную запись о небе за окном. Выбери одно время на три дня и зарисуй, какая часть неба закрыта облаками. Если день пропущен, оставь пометку «не наблюдал».|Try a cloud diary from a window. Pick the same time on three days and sketch how much sky is covered by clouds. If you miss a day, mark it “not observed”."
],
"Для сравнения записывай место, время, то, что наблюдаешь, и сам результат. Догадки отмечай отдельно.|Record the place, time, subject and result. Keep possible explanations separate.",
[
one("Что поможет сравнить два снимка пруда?|What helps you compare two pictures of the pond?","Один и тот же вид|The same view","Разные водоёмы|Different ponds","Снимок без даты|A photo without a date","В одинаковой части пруда удобнее заметить изменения.|Changes are easier to spot in the same part of the pond."),
pairs("Соедини запись и заголовок.|Match each record with its heading.",[["Пруд у школы|School pond","Место|Location"],["8:30","Время|Time"],["5 птиц|5 birds","Результат|Result"]],"Записывай, где и когда получен результат.|Include where and when each result was obtained."),
one("Вчера на фото 7 птиц, сегодня 4. Что следует из снимков?|One picture shows 7 birds, the next shows 4. What follows?","На втором на три птицы меньше|The second shows three fewer birds","Три птицы заболели|Three birds fell ill","Пруд пересох|The pond dried up","Разница видна, причина неизвестна.|The difference is visible. Its cause is unknown."),
order("Расположи этапы работы с двумя снимками.|Put the steps of the photo comparison in order.",["Выбрать вопрос|Choose a question","Сделать снимки|Take the pictures","Записать число птиц на каждом|Record the count in each picture","Сравнить числа|Compare the counts"],"Для сравнения сначала нужны две записи.|You need both counts before you can compare them."),
one("Наблюдение пропущено. Что записать?|You missed an observation. What should you record?","Не наблюдал|Not observed","Ноль птиц|Zero birds","Число за вчера|Yesterday’s count","Нет записи и ноль — разные результаты.|A missing observation is different from zero.")
],["Наблюдение|Observation","Получение сведений без вмешательства в происходящее.|Collecting information without changing what happens."]);

add("okrmir","reserve",2,"Природа вокруг нас","redbook",9,
"Что охраняют в заповеднике|What a nature reserve protects",
"Если охранять только самих зверей, где они будут зимовать и искать пищу?|If we protected only the animals themselves, where would they find food and spend the winter?",
[
"В лесу старое дерево даёт укрытие птицам. В ручье живут мелкие животные, у берега растут травы. Чтобы сохранить обитателей, важно беречь и место их жизни. В **заповеднике** под охраной находится весь природный уголок.|An old tree shelters birds. Small animals live in a stream, and grasses grow along its banks. Protecting wildlife means caring for the places where it lives. A **strict nature reserve** protects the whole natural area.",
photo("bear","Бурый медведь на Камчатке. Посмотри, что окружает зверя. Почему для его жизни одного огороженного пятачка земли мало?|A brown bear in Kamchatka. Look at its surroundings. Why would a tiny fenced patch of land be too little?"),
"Сотрудники наблюдают за животными и растениями и следят, чтобы люди не нарушали покой природы. В заповедник нельзя просто войти в любом месте. Вместе со взрослыми заранее узнай, разрешено ли посещение и где проходит маршрут.|Staff observe plants and animals and help prevent disturbance. Visitors cannot simply enter wherever they like. Ask an adult to check whether a visit is allowed and which route to use.",
"#Как ведёт себя гость|A considerate visitor",
sort("Что можно сделать на разрешённой тропе?|What belongs on a permitted trail?",["Бережно|Considerate","Мешает природе|Disturbing"],[
 ["Зарисовать цветок с тропы|Sketch a flower from the trail",0,"Цветок останется на своём месте.|The flower stays where it grows."],
 ["Подойти к гнезду для снимка|Move closer to a nest for a picture",1,"Птицы могут испугаться. Наблюдай издалека.|The birds may be frightened. Observe from a distance."],
 ["Унести свою упаковку|Take your packaging away",0,"На тропе не останется мусора.|No litter is left behind."],
 ["Предложить зверю еду|Offer food to wildlife",1,"Пусть животное само находит привычную пищу.|Wild animals should find their own food."]]),
"Перед прогулкой по природному парку вместе со взрослым посмотри на схему на сайте парка или у входа. Найди разрешённую тропу и границу закрытого участка. В разных парках и заповедниках действуют разные правила.|Before visiting a nature park, look at its map online or at the entrance with an adult. Find the permitted trail and the boundary of the restricted area. Different parks and reserves have different rules."
],
"Охраняют и животных, и растения, и воду, и почву. Наблюдай с разрешённого маршрута, оставляя всё на месте.|Animals, plants, water and soil all matter. Observe from the permitted route and leave natural objects in place.",
[
one("Зачем сохранять деревья с дуплами?|Why preserve trees with hollows?","Это укрытия для обитателей|They shelter wildlife","Они заменяют реку|They replace a river","Только ради таблички|Only for a sign","Дупло может служить домом птице.|A hollow can be a bird’s home."),
pairs("Подбери действие к задаче.|Match the action to the aim.",[["Узнать путь|Find the route","Посмотреть схему|Read the map"],["Запомнить вид цветка|Remember a flower","Сделать рисунок|Make a drawing"],["Предотвратить мусор|Prevent litter","Забрать упаковку|Take packaging away"]],"У каждой задачи есть способ решения без вреда природе.|Each aim can be achieved without harming the area."),
two("Что уточнить до посещения заповедника?|What should you check before visiting a reserve?","Разрешён ли вход|Whether entry is allowed","Где проходит маршрут|Where the route goes","Где рвать цветы|Where to pick flowers","Как подманить зверя|How to lure an animal closer","Прочти правила территории вместе со взрослым.|Read the site rules with an adult."),
one("Почему наблюдают издалека?|Why observe from a distance?","Чтобы не тревожить животных|To avoid disturbing animals","Чтобы оставить корм|To leave food","Чтобы пройти короче|To take a shortcut","Приближение человека может испугать животное.|An approaching person can frighten wildlife."),
one("Что защищает заповедник?|What does a reserve protect?","Природу в целом|The whole natural area","Только крупных зверей|Only large animals","Только деревья|Only trees","Места обитания нужны всем видам.|Every species needs its habitat.")
],["Заповедник|Strict nature reserve","Территория, где природные сообщества охраняют и изучают.|An area where natural communities are protected and studied."],
[["Правила Кроноцкого заповедника|Kronotsky Nature Reserve visitor rules","https://kronoki.ru/ru/visit/information-for-all/rules/447.html"]]);

add("okrmir","life-cycle",3,"Природа вокруг нас","chains14",12,
"Как меняется бабочка|How a butterfly changes",
"Гусеница ползёт по листу, а яркая бабочка летает над цветами. Что между ними общего?|A caterpillar crawls on a leaf. A bright butterfly flies over flowers. What connects them?",
[
"На разных этапах жизни одно и то же насекомое может выглядеть совершенно по-разному. Последовательность этапов от появления организма до появления следующего поколения называют **жизненным циклом**.|One insect can look completely different at different times in its life. The sequence of stages from the start of one life to the start of the next generation is a **life cycle**.",
steps("Четыре этапа у бабочки|Four stages of a butterfly",
 ["Яйцо|Egg","Внутри развивается будущая гусеница.|A young caterpillar develops inside."],
 ["Личинка|Larva","Гусеница ест и растёт.|The caterpillar eats and grows."],
 ["Куколка|Pupa","Внутри формируется тело взрослой бабочки.|The adult body forms inside."],
 ["Взрослая бабочка|Adult","У неё есть крылья. Самка может отложить яйца.|The adult has wings. A female can lay eggs."]),
video("real_soc_butterfly","Монарх выходит из куколки. Останови кадр, когда покажутся крылья. Чем отличается их форма в начале и в конце записи?|A monarch emerges from its chrysalis. Pause as its wings appear. Compare their shape at the start and end of the clip."),
"#Зачем бабочке разные растения|Why butterflies need different plants",
"У монарха гусеницы едят листья растений из группы ваточников. Взрослые бабочки получают нектар из цветков. Если оставить на участке только цветы для взрослых бабочек, гусеницам может не хватить корма.|Monarch caterpillars eat milkweed leaves. The adults drink nectar from flowers. A garden offering only nectar flowers may leave caterpillars without enough food.",
drill("Может ли куколка оставаться неподвижной, пока внутри идут изменения?|Can a pupa stay still while changes take place inside?",
 "Да|Yes","Нет|No","Даже если движения не видны, тело взрослой бабочки формируется.|The adult body is developing even if you see no motion.",
 "Вспомни, на каком этапе появляются части тела взрослого насекомого.|Recall when the parts of the adult insect develop."),
"Нарисуй четыре этапа по кругу. Последнюю стрелку проведи от взрослой самки к яйцу следующего поколения. Одна взрослая бабочка сама обратно в яйцо не превращается.|Draw the four stages in a circle. The last arrow links an adult female to the next generation’s eggs. An adult butterfly does not turn back into an egg."
],
"У бабочки за яйцом следуют личинка, куколка и взрослая особь. Для сохранения вида важны условия на каждом этапе.|A butterfly goes through egg, larva, pupa and adult stages. Each stage needs suitable conditions.",
[
order("Начни с яйца и восстанови развитие одной бабочки.|Put the stages of one butterfly’s life in order, starting with the egg.",["Яйцо|Egg","Гусеница|Caterpillar","Куколка|Pupa","Взрослая бабочка|Adult butterfly"],"Гусеница вырастает и окукливается до выхода взрослой бабочки.|The caterpillar grows and pupates before the adult emerges."),
pairs("Соедини этап монарха с описанием.|Match the monarch stage to its description.",[["Гусеница|Caterpillar","Ест листья ваточника|Eats milkweed leaves"],["Куколка|Pupa","Внутри формируется взрослая бабочка|The adult develops inside"],["Взрослая бабочка|Adult butterfly","Летает за нектаром|Flies to find nectar"]],"Потребности меняются при развитии.|Needs change as an animal develops."),
one("Каким словом называют личинку бабочки?|What do we call a butterfly larva?","Гусеница|Caterpillar","Головастик|Tadpole","Птенец|Chick","Название этой личинки — гусеница.|A butterfly larva is a caterpillar."),
one("Что означает стрелка от взрослой самки к яйцу?|What does the arrow from adult female to egg mean?","Начало жизни потомства|A new generation begins","Исчезновение всех бабочек|All butterflies disappear","Та же особь стала яйцом|The same individual became an egg","Яйцо относится к следующему поколению.|The egg belongs to the next generation."),
two("Что нужно разным стадиям монарха для питания?|Which two foods serve different stages of a monarch’s life?","Листья ваточника|Milkweed leaves","Цветочный нектар|Flower nectar","Камни|Stones","Сухой песок|Dry sand","Листья нужны гусенице, нектар — взрослой бабочке.|The caterpillar needs leaves and the adult needs nectar.")
],["Жизненный цикл|Life cycle","Последовательность этапов развития и смены поколений.|The sequence of developmental stages linking one generation to the next."],
[["Служба национальных парков США о монархе|US National Park Service on the monarch","https://www.nps.gov/articles/netn-species-spotlight-monarch.htm"]]);

add("okrmir","river",4,"Земля и космос","water-relief",15,
"От истока до устья|From source to mouth",
"На карте синяя линия тянется через равнину к морю. Как прочитать путь реки и не перепутать её берега?|A blue line crosses a plain on its way to the sea. How can we follow the river and tell its banks apart?",
[
"У реки есть начало — **исток**. Он может находиться у родника или у выхода воды из озера. Вода течёт вниз по **руслу** — углублению, по которому проходит поток. Другая река, которая в неё впадает, называется притоком.|A river starts at its **source**, perhaps a spring or the point where water flows out of a lake. Water travels downhill along a **channel**, the hollow through which the river flows. A river flowing into it is a tributary.",
photo("volga","Волга у Самары. Рассмотри берег реки. Можно ли по этому снимку уверенно сказать, в какую сторону течёт вода?|The Volga at Samara. Look at the riverbank. Can you tell for certain from this photograph which way the water flows?"),
"Место впадения в другую реку, озеро или море называют **устьем**. Волга несёт воду в Каспийское море. У моря её русло делится на рукава, между которыми лежат острова. Такой участок устья называют дельтой.|The **mouth** is where a river flows into another river, a lake or the sea. The Volga flows into the Caspian Sea. As it reaches the sea, the channel splits into branches separated by islands. This kind of river mouth is a delta.",
model("Проследи путь капли на схеме|Trace a drop of water on the diagram","Точка пути|Point on the route",1,4,1,(n,t)=>{
 const coords=[[62,68],[230,98],[393,150],[536,155]];
 const [x,y]=coords[n-1];
 const text=["Исток. Здесь начинается главная река.|Source. The main river begins here.","Приток слева по течению добавил воды.|A tributary joined from the left looking downstream.","Поток идёт по извилистому руслу.|Water flows along the winding channel.","Устье. Здесь река впадает в море.|Mouth. The river meets the sea."][n-1];
 return [svg('<path d="M512 0H640V220H529Q560 170 521 115T512 0" fill="#9edcf4"/>'+
 '<path d="M164 14Q191 76 230 98" fill="none" stroke="#52acca" stroke-width="9"/>'+
 '<path d="M62 68Q145 145 230 98Q315 47 393 150Q445 203 536 155" fill="none" stroke="#267dc4" stroke-width="17" stroke-linecap="round"/>'+
 '<path d="M303 74l24 9-21 17" fill="none" stroke="white" stroke-width="5"/>'+
 '<circle cx="'+x+'" cy="'+y+'" r="13" stroke="white" stroke-width="4" fill="#dc4f2c"/>'+
 '<text x="34" y="46" fill="#23364a">1</text><text x="244" y="67" fill="#23364a">2</text>'+
 '<text x="360" y="181" fill="#23364a">3</text><text x="548" y="135" fill="#23364a">4</text>',220),text];
}),
"#Что считать правым берегом|Which bank is the right bank?",
"Мысленно встань лицом по течению, туда, куда уходит вода. Справа будет правый берег, слева — левый. Если повернёшься против течения, названия берегов сохранятся.|Imagine facing downstream, in the direction the water travels. The right bank is on your right and the left bank on your left. Turning upstream does not change their names.",
drill("Если смотреть вниз по течению, лодочная станция слева. На каком она берегу?|Facing downstream, you see a boat station to your left. Which bank is it on?",
 "На левом|Left bank","На правом|Right bank","Ты уже смотришь туда, куда несёт воду.|You are already looking the way the water goes.","Мысленно плыви вместе с течением.|Imagine travelling with the water.")
],
"Следуй от истока по руслу к устью. Правый и левый берега определяют по направлению течения.|Follow the channel from source to mouth. Name the right and left banks by facing downstream.",
[
pairs("Соедини речные слова с их значениями.|Match each river term with its meaning.",[["Исток|Source","Начало реки|Beginning of a river"],["Устье|Mouth","Место впадения|Where the river flows into another body of water"],["Приток|Tributary","Река, впадающая в другую реку|River joining another river"]],"Проверь, откуда и куда движется вода.|Follow the movement of the water."),
one("Куда впадает Волга?|Where does the Volga empty?","В Каспийское море|Caspian Sea","В Байкал|Lake Baikal","В Балтийское море|Baltic Sea","Дельта Волги лежит у Каспийского моря.|The Volga delta lies on the Caspian Sea."),
one("Как назвать углубление, по которому течёт река?|What is the hollow through which a river flows?","Русло|Channel","Остров|Island","Холм|Hill","Вода идёт по руслу между берегами.|The water follows the channel between the banks."),
one("Ты смотришь против течения. Какой берег справа от тебя?|You face upstream. Which bank is on your right?","Левый|Left","Правый|Right","Оба|Both","Повернись по течению. Берег окажется слева.|Turn downstream. That bank will be on your left."),
two("Выбери два признака дельты Волги.|Choose two features of the Volga delta.","Рукава у устья|Branches near the mouth","Острова между рукавами|Islands between branches","Исток среди гор|A mountain source","Полное отсутствие воды|No water","Перед морем единое русло разделяется.|The channel divides before reaching the sea.")
],["Русло|Channel","Углубление, по которому течёт река.|The hollow along which a river flows."],
[["NASA. Дельта Волги|NASA. Volga River Delta","https://science.nasa.gov/earth/earth-observatory/volga-river-delta-7047/"]]);

add("okrmir","century",4,"Страницы истории России","<past",14,
"Как читать ленту времени|How to read a timeline",
"Что произошло раньше, запуск спутника или полёт человека в космос? Даты помогают расставить события и увидеть расстояние между ними.|Which came first, the launch of a satellite or a human flight into space? Dates put events in order and show the gaps between them.",
[
"На **ленте времени** расположим более ранние события слева, поздние справа. Если одинаковый отрезок означает один год, на ленте можно сравнивать промежутки. У короткого списка дат крайние события могут быть очень далеки друг от друга.|On a **timeline**, place earlier events on the left and later ones on the right. When equal distances represent equal numbers of years, we can compare intervals. Two dates next to each other in a list may be very far apart.",
photo("sputnik","На снимке копия первого искусственного спутника Земли. Сам спутник запустили 4 октября 1957 года. Людей на борту не было.|The photo shows a replica of the first artificial Earth satellite. The original satellite was launched on 4 October 1957 with no one on board."),
"12 апреля 1961 года Юрий Гагарин первым из людей совершил полёт в космос. Разность номеров годов 1961 − 1957 = 4. Между самими датами прошло меньше четырёх полных лет, потому что апрель наступает раньше октября.|On 12 April 1961, Yuri Gagarin became the first person in space. The year numbers differ by 1961 − 1957 = 4. Less than four full years elapsed between the dates because April comes before October.",
"#В каком веке?|Which century?",
"Век состоит из 100 лет. Отсчёт нашей эры начинается с 1 года. Первый век — годы 1–100, второй — 101–200. Год с двумя нулями на конце завершает век. Следующий год начинает новый.|A century has 100 years. The Common Era starts with year 1. Its first century covers years 1–100 and its second years 101–200. A year ending in two zeros closes a century. The next year opens a new one.",
model("Граница двух веков|Crossing a century boundary","Год|Year",1996,2005,2000,(n,t)=>{
 const x=50+(n-1996)*60;
 return [svg('<rect x="20" y="18" width="300" height="90" rx="9" fill="#d6e0ff"/><rect x="320" y="18" width="300" height="90" rx="9" fill="#bcead8"/>'+
 '<g text-anchor="middle" fill="#253554"><text x="170" y="52">XX</text><text x="470" y="52">XXI</text></g>'+
 '<path d="M50 86H590" stroke="#596176" stroke-width="3"/>'+Array.from({length:10},(_,i)=>'<path d="M'+(50+i*60)+' 76v20" stroke="#596176" stroke-width="2"/>').join("")+
 '<circle cx="'+x+'" cy="86" r="10" fill="#c54d13"/><text x="'+x+'" y="139" text-anchor="middle" fill="#253554">'+n+'</text>',160),
 n<=2000?t("XX век. Первый год — 1901, последний — 2000.|20th century. It began in 1901 and ended in 2000."):t("XXI век. Первый год — 2001, последний — 2100.|21st century. It runs from 2001 to 2100.")];
}),
drill("К какому веку относится 1800 год?|Which century contains the year 1800?","XVIII|18th","XIX|19th",
 "Он завершает восемнадцатую сотню лет.|It ends the eighteenth group of 100 years.","Следующее столетие начнётся в 1801 году.|The next century begins in 1801.")
],
"Сравни годы, а для точного промежутка проверь ещё месяц и день. Сотый год завершает век.|Compare the years, then check the month and day for the exact interval. The hundredth year closes a century.",
[
order("Расположи годы от раннего к позднему.|Place the years from earliest to latest.",["1800","1901","1957","1961"],"Для этих лет нашей эры меньший номер означает более ранний год.|The smaller year number comes first for these dates in the Common Era."),
pairs("Соедини год и век.|Match each year to its century.",[["1700","XVII|17th"],["1801","XIX|19th"],["2001","XXI|21st"]],"1700 завершает XVII век, а 1801 и 2001 открывают новые века.|1700 closes the 17th century. Both 1801 and 2001 start new centuries."),
value("Сколько лет составляет век?|How many years are in a century?",100,"Один век — это сто лет.|A century is a hundred years."),
one("Что произошло раньше?|Which happened earlier?","Запуск первого искусственного спутника Земли|Launch of the first artificial Earth satellite","Полёт Гагарина|Gagarin’s flight","События произошли в один день|Both on the same day","1957 год был раньше 1961 года.|1957 came before 1961."),
one("С ноября 2018 года до мая 2020 года прошло два полных года?|Did two full years pass from November 2018 to May 2020?","Нет, меньше двух|No, less than two","Да, ровно два|Yes, exactly two","Больше двух|More than two","Два полных года истекли бы в ноябре 2020 года.|Two full years would have elapsed in November 2020.")
],["Век|Century","Промежуток в сто лет.|A period of one hundred years."],
[["NASA. Первый спутник|NASA. Dawn of the Space Age","https://www.nasa.gov/history/dawn-of-the-space-age/"],["NASA. Юрий Гагарин|NASA. Yuri Gagarin","https://science.nasa.gov/resource/yuri-gagarin-first-human-in-space/"]]);

// Литературное чтение. Небольшие тексты и диалоги написаны для этих упражнений.
add("literature14","two-texts",1,"Учимся читать и понимать","library14",8,
"Два текста об одной белке|Two texts about a squirrel",
"Одна и та же белка может попасть в справочник и в сказку. Как узнать, где какая страница?|The same squirrel might appear in a fact book and in a tale. How could you tell which page came from which book?",
[
photo("squirrel","Рассмотри хвост, лапы и уши. Что можно описать по снимку? О чём придётся придумать историю?|Look at the tail, paws and ears. What can you describe from the picture? What would you have to imagine?"),
"В **познавательном тексте** автор помогает узнать что-то о мире. В **художественном тексте** он создаёт образы. Мы можем представить героя и переживать за него.|In **nonfiction**, the writer helps us learn about the world. In a **literary story**, words create images. We can imagine the character and care about what happens.",
tabs(["Страница А|Page A","У белки пушистый хвост. Острые коготки помогают ей цепляться за кору дерева.|The squirrel has a bushy tail. Its sharp claws help it grip tree bark."],
 ["Страница Б|Page B","Белочка Рыжинка прижала к груди шишку — подарок для друга. «Успею ли принести подарок до первого снега?» — подумала она.|Russet the squirrel hugged a pine cone, a gift for a friend. “Can I deliver my present before the first snow?” she wondered."]),
drill("Где можно узнать, как белка удерживается на дереве?|Which page explains how a squirrel holds on to a tree?","А|A","Б|B",
 "В первой записи сказано о коготках.|The first page explains what the claws do.",
 "На второй странице белочка думает о подарке. Поищи объяснение в другой записи.|On the second page the squirrel is thinking about a present. Look elsewhere for an explanation."),
"На второй странице у белочки есть имя, цель и тревога. Это придуманный герой. Художественный рассказ может сообщать и настоящие факты. Поэтому сначала спроси, зачем написан весь текст.|On the second page the squirrel has a name, a goal and a worry. She is a fictional character. Stories can also include true facts. Ask what the whole passage is trying to do.",
detail("Два предложения о дожде|Two sentences about rain","«Капли дождя падают из облака». «Дождик постучался в окно и позвал меня гулять». Где дождь стал героем? Во второй фразе. Позвать гулять мог бы друг. Так можно оживить дождь в рассказе.|“Raindrops fall from a cloud.” “The rain knocked on my window and asked me out to play.” In which sentence is the rain a character? In the second one. The writer makes it act like a friend asking you out to play.")
],
"Ищи цель текста. В одном узнаёшь, как что-то устроено. В другом следишь за героем и представляешь события.|Ask what the text is for. In one you find out how something works. In the other you imagine events and follow a character.",
[
one("Что помогает белке цепляться за кору в тексте А?|What helps the squirrel grip bark on page A?","Коготки|Claws","Имя|Its name","Подарок|The present","В первой записи это прямо сказано.|The first page states this directly."),
one("О чём переживала Рыжинка?|What worried Russet?","Успеет ли она с подарком|Whether she could deliver her gift in time","Какого цвета кора|The colour of bark","Сколько ей лет|Her age","Перечитай вопрос героини о первом снеге.|Read her question about the first snow again."),
pairs("Соедини деталь с её ролью в рассказе.|Match the detail to its role in the story.",[["Рыжинка|Russet","Имя|Name"],["Шишка|Pine cone","Подарок|Gift"],["Первый снег|First snow","Срок|Deadline"]],"Героиня спешит передать шишку до снега.|The character hopes to deliver the cone before the snow."),
one("Где лучше искать объяснение, как устроен клюв?|Where would you first look for an explanation of how a beak works?","В справочнике о птицах|A bird guide","В загадке|A riddle","В считалке|A counting rhyme","Справочник помогает найти сведения.|A guide is organised to provide facts."),
two("Выбери две придуманные детали сказки.|Choose two imagined details from the tale.","Белочка думает словами|The squirrel thinks in words","У неё есть имя Рыжинка|Her name is Russet","У белки есть лапы|A squirrel has paws","На дереве есть кора|Trees have bark","Имя и мысли героини придумал автор.|The writer invented the name and thoughts.")
],["Познавательный текст|Informational text","Текст, который помогает узнать или объяснить факты.|A text that presents or explains facts."]);

add("literature14","voices",2,"Устное народное творчество","tales-kinds",10,
"Как читать сказку по ролям|Reading a tale in parts",
"На странице записаны слова лисы, зайца и рассказчика. Как показать слушателям, кто сейчас говорит?|A fox, a hare and a storyteller share a page. How can you help listeners follow the voices?",
[
"Разговор персонажей называют **диалогом**. Слова одного участника в разговоре — его **реплика**. В книге реплика часто начинается с новой строки и тире. Слова рассказчика помогают понять, кому она принадлежит.|A conversation between characters is **dialogue**. Each speaker has a **line**. A Russian book often starts a new line of dialogue with a dash. The storyteller’s words tell us who speaks.",
"#Под мостом|Under the bridge",
"Шёл заяц через мост. Снизу тихонько позвали.|A hare was walking across a bridge. A quiet voice called from below.",
"— Длинноухий, ты куда? — спросила лиса.|“Where are you off to, Long Ears?” asked the fox.",
"— К сове за советом, — ответил заяц.|“To the owl for advice,” replied the hare.",
"— А мне посоветуешь, как выбраться из лужи?|“Could you give me some advice on getting out of this puddle?”",
sort("Кто произносит эти слова?|Who says these words?",["Рассказчик|Storyteller","Лиса|Fox","Заяц|Hare"],[
 ["Шёл заяц через мост.|A hare was walking across a bridge.",0,"Это сообщение о событии.|These words describe an event."],
 ["Длинноухий, ты куда?|Where are you off to, Long Ears?",1,"Подсказка дана после вопроса.|The words after the question name the speaker."],
 ["К сове за советом.|To the owl for advice.",2,"Заяц отвечает лисе.|The hare answers the fox."],
 ["А мне посоветуешь, как выбраться из лужи?|Could you give me some advice on getting out of this puddle?",1,"Снизу позвала лиса. Она обращается к зайцу за советом.|The fox called from below and asks the hare for advice."]]),
"Сначала прочти реплики про себя. Найди вопросительные знаки. Сделай паузу после слов «Снизу тихонько позвали». Прочти вопрос лисы негромко. Придумай ответ зайца и реши, в каком месте нужен голос рассказчика.|Read the lines silently first. Find the question marks. Pause after “A quiet voice called from below.” Read the fox’s question softly. Invent the hare’s reply and decide where the narrator needs to speak."
],
"Раздели слова рассказчика и героев. Подбирай голос по смыслу, настроению и подсказкам текста.|Distinguish narration from dialogue. Use meaning, mood and clues in the text to guide your voice.",
[
one("Кто находится на мосту в начале?|Who is on the bridge at the start?","Заяц|Hare","Лиса|Fox","Сова|Owl","Это сказано в первой фразе.|The first sentence tells us."),
pairs("Найди роль каждой фразы.|Match each line with its function.",[["Шёл заяц через мост.|A hare was walking across a bridge.","Описание события|Narration"],["Ты куда?|Where are you going?","Вопрос о пути|Question about a destination"],["К сове.|To the owl.","Ответ о цели пути|Answer about a destination"]],"Проверь, сообщает ли фраза о событии, спрашивает или отвечает.|Check whether the line narrates, asks or answers."),
one("Что такое реплика?|What is a line of dialogue?","Слова одного собеседника|One speaker’s words","Весь сборник|A whole collection","Рисунок|A picture","Из отдельных реплик складывается диалог.|Different speakers’ lines make up the dialogue."),
one("Что подсказывает, как читать первый вопрос лисы?|Which word gives a clue to how the first question sounds?","Тихонько|Quiet","Мост|Bridge","Лужа|Puddle","Слово передаёт громкость голоса.|It indicates the volume of the voice."),
order("Расположи события по тексту.|Put the events in story order.",["Заяц шёл по мосту|The hare walked on the bridge","Лиса спросила о пути|The fox asked his destination","Заяц назвал сову|The hare mentioned the owl","Лиса попросила совета|The fox asked for advice"],"Просьба о совете появляется после ответа зайца.|The request for advice comes after the hare’s answer.")
],["Реплика|Line of dialogue","Слова одного участника разговора.|One speaker’s words in a conversation."]);

add("literature14","annotation",2,"Учимся читать и понимать","reading-skills",12,
"Аннотация без разгадки|A blurb that keeps the ending secret",
"Миша нашёл в библиотеке три похожие обложки. Как понять, в какой книге есть загадочное путешествие?|Misha finds three similar covers in the library. How can he tell which book contains a mysterious journey?",
[
"Сначала прочитай название книги и имя автора. Если названия мало, найди аннотацию. Это краткое описание книги. По нему Миша может узнать, что герои отправятся в путешествие. В оглавлении он найдёт названия глав и номера страниц, с которых они начинаются.|Start with the title and the author’s name. If the title is not enough, look for the blurb. This short description may tell Misha that the characters set off on a journey. The contents page lists the chapters and their starting pages.",
photo("higher_281","На полке удобно искать корешок с названием. Чтобы узнать о содержании, прочитай аннотацию внутри книги или на обложке.|Scan the spines for titles. To learn about the contents, look for the blurb inside the book or on its cover."),
"#Сочиним аннотацию к вымышленной книге|Writing a blurb for an imaginary book",
steps("Карта на окне|The Map on the Window",
 ["Герой|Character","Нина приехала к дедушке.|Nina visits her grandfather."],
 ["Необычное событие|Unusual event","На запотевшем стекле проступила карта.|A map appears on a misty window."],
 ["Вопрос|Question","Куда ведёт дорожка от старого дома?|Where does the path from the old house lead?"]),
drill("Как завершить аннотацию, сохранив тайну?|Which ending keeps the mystery alive?",
 "Что Нина найдёт за рекой?|What will Nina find beyond the river?","Там оказалась потерянная лодка.|The missing boat was there.",
 "Вопрос приглашает читателя искать ответ вместе с Ниной.|The question invites the reader to look for the answer with Nina.",
 "Здесь уже раскрыта находка. Попробуй оставить читателю загадку.|That gives the discovery away. Leave the reader something to discover."),
"Теперь возьми знакомую сказку. Назови героя, его задачу и одну необычную деталь. Прочти эти фразы другу. Сумеет ли он объяснить, чем его заинтересовала книга?|Choose a tale you know. Introduce the character, a problem and one unusual detail. Read your lines to a friend. Can your friend say what makes the book interesting?"
],
"Короткая аннотация помогает выбрать книгу. В приключенческой истории можно указать завязку и сохранить тайну развязки.|A short blurb helps a reader choose a book. For an adventure, introduce the problem and leave the ending a mystery.",
[
pairs("Соедини часть книги и её назначение.|Match the part of a book with its purpose.",[["Аннотация|Blurb","Помогает выбрать книгу|Helps choose a book"],["Оглавление|Contents page","Показывает страницы глав|Lists chapter pages"],["Иллюстрация|Illustration","Показывает сцену на рисунке|Shows a scene in a picture"]],"У каждой части книги своя задача.|Each part serves a different purpose."),
one("Что необычного увидела Нина?|What unusual thing did Nina see?","Карту на стекле|A map on glass","Звезду под водой|A star underwater","Поезд в лесу|A train in a forest","Карта запускает приключение.|The map starts the adventure."),
one("На какой странице начинается четвёртая глава? Где это искать?|Where can you find the starting page of Chapter 4?","В оглавлении|Contents page","На рисунке|Illustration","В имени автора|Author’s name","Номер страницы ищут рядом с названием главы.|Look beside the chapter title."),
two("Что можно включить в аннотацию, чтобы оставить читателю тайну?|Which two details could a blurb include while preserving the mystery?","Имя героини|The character’s name","Загадочную находку в начале|The puzzling discovery at the start","Точное решение загадки|The full solution","Ответ на главный вопрос|The answer to the main question","Назови начало истории, оставив разгадку для чтения.|Give the opening and let the reader discover the solution."),
one("Чем аннотация полезна в библиотеке?|How does a blurb help in a library?","Показывает, о чём книга|Gives an idea of the subject","Заменяет все главы|Replaces all the chapters","Считает страницы|Counts the pages","По короткому описанию удобно сделать выбор.|A short description helps a reader choose.")
],["Аннотация|Blurb","Краткое описание книги для будущего читателя.|A short description of a book for potential readers."]);

add("literature14","narrator",3,"Учимся читать и понимать","retell",16,
"Кто рассказывает историю|Who tells the story?",
"В рассказе про собаку написано «Я нашёл под скамейкой косточку». Кто произносит слово «я»?|A story about a dog begins, “I found a bone under a bench.” Who is speaking when we read “I”?",
[
"**Автор** — человек, который создал произведение. Он может поручить рассказ одному из героев. Того, от чьего лица мы узнаём о событиях, называют **рассказчиком**. Его голос и биография могут отличаться от авторских.|The **author** is the person who creates the work. The author may give a character the job of telling the story. The voice that tells us what happens is the **narrator**. The narrator may sound different from the author and have a different life.",
"#Две версии одной встречи|Two versions of one meeting",
tabs(["Рассказывает щенок|The puppy tells it","Я нашёл под скамейкой косточку. Рядом послышались шаги. Я завилял хвостом и побежал встречать Катю.|I found a bone under the bench. I heard footsteps nearby. I wagged my tail and ran to meet Katya."],
 ["Смотрим со стороны|An outside view","Щенок нашёл под скамейкой косточку. Когда подошла Катя, он завилял хвостом и бросился ей навстречу.|The puppy found a bone under the bench. When Katya came up, he wagged his tail and bounded towards her."]),
"В первой версии «я» само по себе мало что доказывает. Подсказка появляется в словах «завилял хвостом». Во второй версии рассказчик называет героя щенком и говорит о нём «он». Место встречи и находка сохранились.|In the first version, “I” alone tells us little. The clue is “wagged my tail”. The second narrator calls the character a puppy and uses “he”. The meeting place and discovery stay the same.",
drill("Можем ли мы утверждать, что автор этой истории живёт рядом со скамейкой?|Can we conclude that the author lives near the bench?",
 "Нет, сведений об этом нет|No, we have no such information","Да, раз упомянута скамейка|Yes, a bench is mentioned",
 "Мы знаем место события, а об авторе здесь ничего не сказано.|We know the setting, but the passage tells us nothing about the author.",
 "Представь, какие места можно описать, опираясь на воображение.|Think about the places a writer can imagine."),
detail("Перескажи встречу от лица Кати|Retell the meeting as Katya",
 "«Я подошла к скамейке. Щенок помчался ко мне, весело размахивая хвостом». Катя могла не видеть, как он нашёл косточку. Выбери только те детали, которые она заметила бы.|“I walked up to the bench. The puppy raced to meet me, wagging his tail.” Katya may not have seen him find the bone. Choose details she could have noticed.")
],
"Ищи слова, по которым слышен голос рассказчика. Отделяй его от автора и проверяй, что он мог видеть или знать.|Look for the narrator’s voice. Distinguish it from the author’s and check what the narrator could have seen or known.",
[
one("Что выдаёт щенка в первой версии?|What gives away the puppy’s identity in the first version?","Я завилял хвостом|I wagged my tail","Я услышал шаги|I heard footsteps","Под скамейкой|Under a bench","Именно хвост отличает героя от человека в этой сцене.|The tail distinguishes the character from a human in this scene."),
pairs("Соедини роль и описание.|Match each role with its description.",[["Автор|Author","Придумал произведение|Created the story"],["Рассказчик|Narrator","Ведёт рассказ|Tells the story"],["Катя|Katya","Пришла к скамейке|Came to the bench"]],"Сначала раздели создание текста, рассказ и участие в событии.|Distinguish creating, telling and taking part in the story."),
one("Как назвать щенка в пересказе со стороны?|Which line tells the story from outside the puppy?","Он нашёл косточку.|He found a bone.","Я нашёл косточку.|I found a bone.","Я завилял хвостом.|I wagged my tail.","В предложении со словом «он» рассказчик говорит о щенке со стороны.|Using “he” shows that the narrator is describing the puppy from the outside."),
two("Что остаётся одинаковым в обеих версиях?|What stays the same in both versions?","Щенок нашёл косточку|The puppy found a bone","К скамейке подошла Катя|Katya came up to the bench","Рассказ ведёт щенок|The puppy narrates","Везде есть слово «я»|Both use the word “I”","События сохранились, рассказчики разные.|The events stay the same while the narrators differ."),
one("Что нужно проверить, рассказывая от лица Кати?|What should you check when narrating as Katya?","Какие детали она могла заметить|Which details she could have noticed","Сколько букв в слове «автор»|How many letters are in “author”","Как зовут настоящего автора|The real author’s name","Выбор деталей зависит от точки зрения.|Point of view affects the choice of details.")
],["Рассказчик|Narrator","Тот, от чьего лица ведётся рассказ.|The voice that tells the story."]);

add("literature14","landscape",3,"Учимся читать и понимать","<poetry-reading",15,
"Пейзаж в словах и красках|A landscape in words and colours",
"Один и тот же осенний лес можно описать радостно или тревожно. Что меняет настроение читателя?|The same autumn forest can feel cheerful or unsettling. Which details change the reader’s mood?",
[
"**Пейзаж** в литературе — описание природы. Художник выбирает цвет, свет и расположение предметов. Писатель подбирает слова, которые вызывают зрительные и звуковые образы.|A literary **landscape** is a description of nature. A painter chooses colour, light and the placement of objects. A writer chooses words that help us see and hear a scene.",
photo("autumn","Сначала назови две видимые детали. Потом придумай звук, которого фотография передать не может.|First name two details you can see. Then imagine a sound the photograph cannot convey."),
tabs(["Утро|Morning","Над тропинкой плывёт светлый туман. Листья, как медные монетки, блестят под ногами. Лес тихонько просыпается.|Pale mist floats above the path. Leaves shine like copper coins underfoot. The forest quietly wakes."],
 ["Сумерки|Dusk","Туман прячет тропинку. Ветки шепчутся над головой. За спиной хрустнул сухой сучок.|Mist hides the path. Branches whisper overhead. A dry twig snaps behind me."]),
"В первом описании листья сравнили с монетками. Важны цвет и блеск. Во втором ветки получили человеческую способность шептаться. Это **олицетворение**. Короткая фраза о хрусте усиливает настороженность.|In the first passage, the leaves are compared to coins because of their colour and shine. In the second, branches gain the human ability to whisper. This is **personification**. The short sentence about a snapping twig adds tension.",
sort("Как работает образ?|How does the image work?",["Сравнение|Simile","Олицетворение|Personification"],[
 ["Туман словно молоко.|The mist is like milk.",0,"Слово «словно» связывает похожие по цвету предметы.|“Like” links two things of similar colour."],
 ["Лес задумался.|The forest paused to think.",1,"Лесу приписано умение думать.|The forest gains the ability to think."],
 ["Лист дрожит, как флажок.|A leaf trembles like a little flag.",0,"Сравнивается движение.|The comparison concerns movement."]]),
"Напиши две строки о том же месте. В одной пусть зашуршат листья, в другой пусть они зааплодируют. Объясни, какое слово изменило впечатление.|Write two lines about the same place. In one let the leaves rustle and in the other let them applaud. Explain which word changed the effect."
],
"Сначала укажи деталь, потом назови приём и объясни, какое впечатление он создаёт.|Point to a detail, name the technique and explain its effect.",
[
pairs("Соедини фразу и приём.|Match the phrase to its technique.",[["Лес просыпается.|The forest wakes.","Олицетворение|Personification"],["Листья как монетки.|Leaves like coins.","Сравнение|Simile"],["На земле три листа.|Three leaves lie on the ground.","Прямая запись наблюдения|Literal observation"]],"Найди человеческое действие, сопоставление образов или простой факт.|Look for a human action, a comparison or a simple fact."),
one("О чём рассказывает литературный пейзаж?|What does a literary landscape describe?","О природе|Nature","О списке глав|A list of chapters","О цене книги|The price of a book","Пейзаж передаёт облик природы.|A landscape describes a natural scene."),
one("По какому признаку листья похожи на медные монетки в первом тексте?|How are the leaves like copper coins in the first passage?","По блеску и цвету|Shine and colour","По цене|Price","По звуку голоса|Tone of voice","Слово «блестят» помогает найти основание сравнения.|“Shine” shows the basis of comparison."),
two("Какие две детали второго описания создают тревогу?|Which two details make the second passage unsettling?","Тропинка скрылась|The path is hidden","Сзади хрустнул сучок|A twig snapped behind the narrator","Монетки блестят|Coins shine","Лес просыпается|The forest wakes","Неясность пути и неожиданный звук заставляют насторожиться.|An uncertain path and a sudden sound put the reader on alert."),
one("Где есть олицетворение?|Which sentence uses personification?","Ветер обиделся.|The wind took offence.","Ветер стал сильнее.|The wind grew stronger.","Ветер дул с юга.|The wind blew from the south.","Обида — чувство, которое автор дарит ветру.|The writer gives the wind a human feeling.")
],["Пейзаж|Landscape","Описание природы в литературе или её изображение в искусстве.|A description of nature in literature or a natural scene depicted in art."]);

// Английский язык · начальная школа
add("english14","instructions",2,"Грамматика для начинающих","have-can",8,
"Open your book! Как понять просьбу|Open your book! Classroom requests",
"Учитель показывает на книгу и говорит Open your book, please. Какое слово подскажет, что делать?|Your teacher points at a book and says, “Open your book, please.” Which word tells you what to do?",
[
"Сравни I read every day — «Я читаю каждый день» и Read! — «Читай!» или «Читайте!». В обеих фразах read произносят [riːd]. В первой я рассказываю о себе. Во второй прошу собеседника действовать. В такой просьбе часто начинают с глагола и пропускают you.|Compare I read every day and Read! In both, read sounds like [riːd]. The first sentence describes my routine. The second asks someone to do something. Instructions often start with the action verb and leave out you.",
speak(["Open your book, please.","Открой книгу, пожалуйста."],["Close your book.","Закрой книгу."],["Listen, please.","Послушай, пожалуйста."],["Look at the picture.","Посмотри на картинку."]),
"#Слышим главное слово|Listening for the key word",
"Open и close подсказывают противоположные действия. Послушай одну фразу, покажи действие и проверь себя по переводу. Запомни три сочетания. Look at the map — посмотри на карту. Listen to the story — послушай рассказ. Open the window — открой окно.|Open and close ask for opposite actions. Listen to a phrase, mime the action and check the meaning. Compare these three instructions. Look at the map. Listen to the story. Open the window.",
sort("Выбери действие|Identify the action",["Смотреть|Look","Слушать|Listen","Читать|Read"],[
 ["Look at the board.",0,"Look at — направь взгляд на доску.|Direct your eyes to the board."],
 ["Read the story.",2,"Read — прочти историю.|Read the words of the story."],
 ["Listen to the story.",1,"Listen to — послушай историю.|Use your ears to follow the story."]]),
"Чтобы смягчить просьбу, добавь **please**. Можно сказать Please sit down или Sit down, please. Попробуй превратить Open the door в вежливую просьбу двумя способами.|Add **please** to make a request more polite. Try Please sit down or Sit down, please. Make Open the door polite in two different ways."
],
"В короткой просьбе найди слово действия. Please можно поставить в начале или конце фразы.|Find the action word in a short request. Please can come at the beginning or end.",
[
one("Что нужно сделать после Close your book?|What does Close your book ask you to do?","Закрыть книгу|Shut the book","Открыть книгу|Open the book","Нарисовать книгу|Draw the book","Close значит «закрыть».|Close and shut have the same meaning here."),
pairs("Соедини начало фразы и её продолжение.|Match the start and end of each instruction.",[["Listen","to the song."],["Look","at the map."],["Open","the window."]],"Перед названием предмета после look ставим at, после listen — to. После open предлог здесь не нужен.|Use at after look and to after listen here. Open takes an object without a preposition."),
one("Чем сделать просьбу вежливее?|Which word makes a request more polite?","please","blue","book","Please означает «пожалуйста».|Please adds politeness to a request."),
two("Найди две просьбы.|Find the two requests.","Please stand up.","Sit down, please.","I sit down.","She reads.","В просьбах собеседнику предлагают действие.|Requests ask the listener to act."),
order("Собери просьбу, начиная с Please.|Build the request, starting with Please.",["Please","look","at","the picture."],"После Please ставим действие look at, затем предмет.|Use look at after Please, followed by the object.")
],["Побудительное предложение|Imperative","Фраза с просьбой, советом или указанием.|A sentence used to make a request, give advice or give an instruction."],
[["Cambridge Dictionary. Побудительные предложения|Cambridge Dictionary. Imperatives","https://dictionary.cambridge.org/grammar/british-grammar/imperatives"]]);

add("english14","point",3,"Грамматика для начинающих","plural",13,
"This, that, these, those|This, that, these, those",
"Один карандаш у тебя в руке, несколько книг на дальней полке. Как указать на них по-английски?|You are holding a pencil. Several books are on a shelf across the room. How would you point them out in English?",
[
"Сначала реши, где предметы относительно того, кто говорит. Затем проверь, один предмет или несколько. Для одного близкого предмета выбери this, для нескольких рядом — these. Для одного далёкого предмета выбери that, для нескольких вдали — those.|First ask how close the objects are to the speaker. Then count them. Use this for one nearby thing and these for several nearby things. Choose that for one distant thing and those for several distant things.",
table(["Где?|Where?","Один|One","Несколько|More than one"],
 ["Рядом|Near","this pencil","these pencils"],["Вдали|Far","that book","those books"]),
model("Указатель меняет положение|Pointing at objects","Сцена|Scene",1,4,1,(n,t)=>{
 const many=n%2===0, far=n>=3;
 const x=far?436:153;
 const pencil=i=>'<g transform="translate('+x+' '+(many?28+i*40:65)+')"><rect width="118" height="23" fill="#edb22b" rx="4"/><path d="M118 0l32 11-32 12Z" fill="#ca936b"/><path d="M138 7l12 4-12 5Z" fill="#373e52"/><rect width="19" height="23" rx="3" fill="#eb786a"/></g>';
 return [svg('<path d="M320 12V151" stroke="#afa99a" stroke-dasharray="7 7" stroke-width="2"/>'+
 '<g fill="#4c5fd5"><circle cx="65" cy="50" r="20"/><path d="M33 129V99Q33 78 65 78H128L143 89L128 100H94V129Z"/></g>'+
 pencil(0)+(many?pencil(1)+pencil(2):""),166),
 ["This is a pencil.","These are pencils.","That is a pencil.","Those are pencils."][n-1]+" "+t(far?"Далеко.|Far away.":"Рядом.|Nearby.")];
}),
"Переключи первую сцену на вторую. Меняется число предметов. Вместо **This is** получаем **These are**. Перейди от второй к четвёртой. Число то же, изменилось расстояние. Получаем **Those are**.|Move from scene one to scene two. The number changes, so **This is** becomes **These are**. Move from two to four. The number stays the same, but the distance changes. Now we say **Those are**.",
drill("Укажи на две тетради рядом. … are my notebooks.|Point to two notebooks beside you. … are my notebooks.","These","Those",
 "Тетрадей несколько и они близко.|There are several notebooks and they are close.",
 "Those подходит для предметов вдали.|Use those for things farther away.")
],
"Рядом — this и these. Вдали — that и those. С одним предметом употребляй is, с несколькими — are.|Near you, use this and these. Farther away, use that and those. Use is for one and are for several.",
[
one("Один мяч в руках. … is my ball.|One ball in your hands. … is my ball.","This","These","Those","Нужна форма для одного близкого предмета.|Use the singular form for a nearby object."),
pairs("Соедини указательное слово и ситуацию.|Match each word to a situation.",[["that","Один предмет вдали|One thing far away"],["these","Несколько рядом|Several nearby"],["those","Несколько вдали|Several far away"]],"Учитывай и расстояние, и количество.|Check both distance and number."),
one("Выбери форму. Those … my shoes.|Complete the sentence. Those … my shoes.","are","is","am","Слово those указывает на несколько предметов.|The word “those” refers to more than one thing."),
two("Выбери две фразы об одном предмете.|Choose two phrases referring to one thing.","this bag","that bag","these bags","those bags","С существительным bag употребляются this и that.|The singular noun bag goes with this or that."),
order("Скажи «Те книги синие», начиная с Those.|Build a sentence about the colour of the books, starting with Those.",["Those","books","are","blue."],"После Those books нужна форма are.|The plural subject “Those books” goes with are.")
],["Указательное слово|Demonstrative","Слово, которое указывает на предмет или предметы.|A word that points to one or more things."],
[["British Council. Указательные слова|British Council. Demonstratives","https://learnenglishkids.britishcouncil.org/grammar-vocabulary/grammar-practice/this-that-these-those"]]);

add("english14","objects",3,"Грамматика для начинающих","present-simple14",13,
"She helps me. Кому помогают?|She helps me. Who gets the help?",
"Max sees Ann. Ann sees Max. Как избежать повтора имён, сохранив смысл?|Max sees Ann. Ann sees Max. Can we avoid repeating the names without changing who sees whom?",
[
"В предложении **She helps me** слово she показывает, кто помогает. Me показывает, кому помогают. Это разные роли. В английском у многих местоимений для второй роли есть особая форма. Она называется **объектной**.|In **She helps me**, she tells us who helps. Me tells us who receives the help. Many English pronouns have a different form for that second role. It is called the **object form**.",
table(["Кто действует?|Subject","На кого направлено действие?|Object","Пример|Example"],
 ["I","me","She sees me."],["you","you","I see you."],["he","him","I help him."],["she","her","We help her."],["it","it","I like it."],["we","us","They see us."],["they","them","We see them."]),
path("Max sees Ann. Ann sees Max.",[
 ["Первое предложение|First sentence","Оставим имена, чтобы читатель узнал участников.|Keep the names to introduce the two people."],
 ["Второе предложение|Second sentence","Кто видит? Ann → She. Кого видит? Max → him.|Who sees? Ann → She. Whom does she see? Max → him."],
 ["Читаем вместе|Read both","Max sees Ann. She sees him."]]),
speak(["Can you help me?","Ты можешь мне помочь?"],["Come with us.","Пойдём с нами."],["I can see them.","Я их вижу."]),
drill("Выбери фразу для «Поиграй с ней».|Which sentence tells a friend to play with a girl?","Play with her.","Play with she.",
 "После предлога with нужна объектная форма her.|Use the object form her after the preposition with.",
 "После with вспомни вторую колонку таблицы.|Look at the second column for the form after with."),
"В русском переводе вопросы могут быть разными. I see him — я вижу его. I help him — я помогаю ему. Английская форма в обоих примерах одна. Ставь объектную форму и после предлога, например Come with us — пойдём с нами.|Russian uses different forms for “him” in I see him and I help him. English uses him in both. Use an object pronoun after a preposition too, as in Come with us."
],
"Для того, кто выполняет действие, выбери форму подлежащего. Для объекта после глагола или предлога выбери me, you, him, her, it, us или them.|Use a subject pronoun for the person doing the action. After the verb or a preposition use the appropriate object form.",
[
one("Tom helps Kate. Tom helps …","her","she","he","Kate получает помощь. Нужна форма her.|Kate receives the help. Use her."),
pairs("Подбери объектную форму.|Match each subject pronoun to its object form.",[["we","us"],["they","them"],["he","him"]],"Сравни We help them и They help us.|Compare We help them with They help us."),
one("Please listen to … (I).","me","my","I","После to употребляем me.|Use me after to."),
two("Какие две фразы правильные?|Which two sentences are correct?","We like it.","He sees us.","Him sees her.","I see they.","В начале нужен исполнитель действия, после see — объект.|Use a subject at the start and an object after see."),
order("Собери вопрос с Can.|Build a question starting with Can.",["Can","you","help","them?"],"Сначала Can, затем исполнитель, действие и объект.|Use Can, then the subject, the verb and its object.")
],["Объектная форма|Object form","Форма местоимения, например me в Help me.|A pronoun form such as me in Help me."],
[["British Council. Личные местоимения|British Council. Personal pronouns","https://learnenglish.britishcouncil.org/free-resources/grammar/english-grammar-reference/personal-pronouns"]]);

add("english14","quantity",3,"Темы для общения","food14",13,
"Some и any за обеденным столом|Some and any at lunchtime",
"Мы собираем корзину для пикника. Как сказать, что яблоки уже есть, и узнать, остался ли сок?|We are packing a picnic basket. How can we say we have apples and ask whether there is any juice left?",
[
"Иногда точное количество не важно. В обычном утверждении подойдёт **some**. We have some apples означает, что есть несколько яблок. We have some juice говорит, что есть немного сока. Яблоки можно пересчитать по одному, а сок в этих примерах рассматривают как жидкость.|Sometimes the exact amount is unimportant. Use **some** in an ordinary positive statement. We have some apples means we have a number of apples. We have some juice means we have an amount of juice. We count individual apples but treat juice as a liquid here.",
table(["Задача|Purpose","Фраза|Sentence","Смысл|Meaning"],
 ["Сообщить|State","We have some bread.","Хлеб есть.|There is bread."],
 ["Спросить|Ask","Do we have any bread?","Есть ли хлеб?|Is there bread?"],
 ["Отрицать|Negate","We don’t have any bread.","Хлеба нет.|There is no bread."]),
"В нейтральном вопросе о наличии чего-либо и в отрицании часто ставят any. Например, Is there any juice? значит «Есть ли сок?». There isn’t any juice значит «Сока нет». А вот когда предлагаешь яблоки или просишь воды, обычно выбирают some.|Use any in neutral questions about whether something is available and in negative sentences. Is there any juice? asks if we have juice. There isn’t any juice means we have none. Offers and requests often use some instead.",
speak(["Would you like some apples?","Хочешь яблок?"],["Can I have some water, please?","Можно мне воды, пожалуйста?"],["Is there any juice?","Есть ли сок?"]),
sort("Выбери обычный вариант для ситуации|Choose the usual word in each situation",["some","any"],[
 ["We need … milk.",0,"Это обычное утверждение.|This is a positive statement."],
 ["We don’t have … eggs.",1,"После don’t have речь об отсутствии.|Don’t have expresses absence."],
 ["Would you like … tea?",0,"Так предлагают угощение.|This is an offer."]]),
"Разыграй диалог у корзины. Спроси о воде, ответь отрицательно и предложи сок. Проверь один из вариантов. Do we have any water? — No, we don’t. Would you like some juice?|Try a picnic dialogue. Ask about water, give a negative answer and offer juice. Here is one possible exchange. Do we have any water? — No, we don’t. Would you like some juice?"
],
"В обычном утверждении часто нужно some, в отрицании и нейтральном вопросе — any. Для предложения или просьбы часто выбирают some.|Some is common in positive statements, offers and requests. Any is common in negative statements and neutral questions.",
[
one("Что обычно ставят в утверждении We have … cheese?|Which word fits the ordinary positive sentence We have … cheese?","some","any","an","Cheese здесь обозначает продукт без точного количества.|Cheese here refers to an unspecified amount of food."),
pairs("Соедини фразу с намерением.|Match each sentence to its purpose.",[["Do you have any rice?","Узнать о наличии|Check availability"],["We don’t have any rice.","Сообщить об отсутствии|Report an absence"],["Would you like some rice?","Предложить еду|Offer food"]],"Смотри на начало фразы и действие собеседника.|Look at the opening words and the speaker’s purpose."),
one("There isn’t … milk.","any","a","many","Обычное отрицание с неисчисляемым milk.|Use any in this ordinary negative sentence with milk."),
two("Найди две вежливые просьбы или предложения.|Choose two polite requests or offers.","Can I have some juice, please?","Would you like some soup?","We have apples.","We have no tea.","Can I have…? и Would you like…? помогают попросить и предложить.|Can I have…? makes a request. Would you like…? makes an offer."),
order("Собери нейтральный вопрос о яблоках.|Build a neutral question about apples.",["Do","we","have","any","apples?"],"Вопрос начинается с Do we have, затем any apples.|Begin with Do we have and add any apples.")
],["Неопределённое количество|Unspecified quantity","Количество без указания точного числа или объёма.|An amount or number that is not given exactly."],
[["Cambridge Dictionary. Some и any|Cambridge Dictionary. Some and any","https://dictionary.cambridge.org/grammar/british-grammar/any-and-some"]]);

add("english14","plans",4,"Грамматика для начинающих","was-were",17,
"План на завтра и решение сейчас|A plan for tomorrow and a decision now",
"Лена уже купила бумагу для открытки. Брат только что предложил помочь. Оба говорят о будущем, но когда они приняли решение?|Lena has already bought paper for a card. Her brother has just offered to help. Both talk about the future, but when did they decide?",
[
"О намерении, которое появилось заранее, удобно сказать **be going to**. В I am going to make a card — «Я собираюсь сделать открытку» — Лена уже решила, что сделает. Самой открытки ещё нет. Вместо be выбери am, is или are по подлежащему. После going to поставь начальную форму глагола.|Use **be going to** for an intention you formed earlier. In I am going to make a card, Lena has already decided what to do. She has yet to make the card. Choose am, is or are to match the subject. Use the base verb after going to.",
table(["Кто?|Who?","План|Plan","Вопрос о плане|Question"],
 ["I","I am going to draw.","Am I going to draw?"],
 ["She","She is going to draw.","Is she going to draw?"],
 ["They","They are going to draw.","Are they going to draw?"]),
"#Предложить помощь|Offering help",
"Брат видит бумагу и решает помочь прямо сейчас. Он говорит **I’ll help you**. Короткая форма I’ll означает I will. После will ставь начальную форму глагола без to. Отрицание will not часто сокращают до won’t.|Her brother sees the paper and decides to help on the spot. He says **I’ll help you**. I’ll is short for I will. Use the base verb without to after will. We often shorten will not to won’t.",
speak(["I’m going to make a card.","Я собираюсь сделать открытку."],["I’ll help you.","Я тебе помогу."],["I won’t forget.","Я не забуду."]),
drill("Телефон зазвонил. Реши ответить прямо сейчас.|The phone rings. You decide on the spot to answer.",
 "I’ll answer it.","I’ll to answer it.","После will нужен глагол answer без to.|Use answer without to after will.","Сравни I’ll help you и свой вариант.|Compare your sentence with I’ll help you."),
"Это два полезных способа выразить будущее. В живой речи есть и другие случаи. Например, will может выражать прогноз, а going to — вывод по видимым признакам. В этом упражнении сравниваем заранее принятое решение и спонтанное предложение.|These are two useful ways to talk about the future. They have other uses too. Will can make a prediction, and going to can predict from present evidence. Here we are comparing a prior intention with a spontaneous offer."
],
"Для заранее задуманного действия попробуй am, is или are + going to + глагол. Для спонтанного предложения подойдёт I’ll + глагол.|Use am, is or are + going to + verb for a prior intention. Use I’ll + verb to offer help on the spot.",
[
one("She … going to visit her friend.","is","am","are","С she сочетается is.|She takes is."),
pairs("Подбери полную форму.|Match each contraction to its full form.",[["I’ll","I will"],["won’t","will not"],["I’m","I am"]],"Раскрой сокращение, сохранив смысл.|Expand each contraction without changing its meaning."),
one("Как предложить понести сумку, приняв решение сейчас?|How can you offer to carry a bag on the spot?","I’ll carry it.","I carried it.","I’ll carrying it.","После I’ll нужна форма carry.|Use carry after I’ll."),
two("Найди два верных вопроса о планах.|Find two correct questions about plans.","Are you going to read?","Is Ben going to swim?","Do you going to read?","Is Ben going swim?","Поставь am, is или are в начало и сохрани to.|Move am, is or are to the front and keep to."),
order("Собери сообщение о плане команды.|Build a sentence about the team’s plan.",["We","are","going","to","play."],"We are going to play.")
],["Намерение|Intention","Решение или план что-то сделать.|A decision or plan to do something."],
[["British Council. Формы будущего времени|British Council. Future forms","https://learnenglish.britishcouncil.org/free-resources/grammar/b1-b2/future-forms-will-be-going-present-continuous"]]);

add("english14","invitation",4,"Темы для общения","days-months",14,
"Приглашение и ответ другу|An invitation and a reply",
"Друг получил открытку с надписью “Come to my party!” Чего ему ещё не хватает, чтобы прийти?|Your friend receives a card that says “Come to my party!” What else does your friend need to know?",
[
"В приглашении назови событие, время и место. Добавь обращение в начале и подпись в конце. Если хочешь знать, кто придёт, напиши **Please reply**. Для тренировки используем вымышленную встречу.|Give the occasion, time and place. Add a greeting at the start and your name at the end. Write **Please reply** if you want to know who will come. We’ll use a fictional event for practice.",
"#Открытка от Сэма|A card from Sam",
"**Dear Mia,** Come to my birthday party on Saturday at 3 pm. Let’s meet in the school garden. Please reply. **Sam**",
table(["Вопрос|Question","Ответ на открытке|Answer on the card"],
 ["What?","A birthday party"],["When?","On Saturday at 3 pm"],["Where?","In the school garden"],["Who invited Mia?","Sam"]),
"Сравни **on** Saturday и **at** 3 pm. Первое сочетание называет день, второе — точное время. 3 pm означает три часа дня, то есть 15:00. А 3 am — три часа ночи, то есть 03:00. В ответе можно поблагодарить друга, а потом согласиться или вежливо отказаться.|Compare **on** Saturday with **at** 3 pm. The first phrase names the day. The second gives the time. Here 3 pm is three in the afternoon (15:00) and 3 am is three in the morning (03:00). Thank your friend, then accept or decline politely.",
speak(["Thank you. I’d love to come!","Спасибо. С удовольствием приду!"],["Thanks for inviting me.","Спасибо за приглашение."],["I’m sorry, I can’t come.","Извини, я не могу прийти."]),
drill("Мия занята в субботу. Как ответить?|Mia is busy on Saturday. Which reply fits?",
 "Thank you. I’m sorry, I can’t come.","Great! See you on Saturday!",
 "Мия поблагодарила друга и вежливо отказалась.|Mia thanked her friend and declined politely.",
 "See you on Saturday означает, что Мия ждёт встречи.|See you on Saturday suggests that Mia expects to meet Sam."),
detail("Составь собственное приглашение|Write your own invitation","Пригласи вымышленного героя на встречу книжного клуба в пятницу в 4 часа дня. Проверь фразы on Friday, at 4 pm. Укажи вымышленное место встречи.|Invite an imaginary character to a book club on Friday at four in the afternoon. Check on Friday and at 4 pm. Add a fictional meeting place.")
],
"Проверь, ясно ли из приглашения, кто, куда и когда зовёт. В ответе скажи, получится ли прийти.|Check who is inviting whom, where and when. A reply should say whether the guest can come.",
[
one("Когда Сэм ждёт Мию?|When does Sam expect Mia?","Saturday at 3 pm","Saturday at 3 am","Friday at 3 pm","В приглашении написано on Saturday at 3 pm.|The card says on Saturday at 3 pm."),
pairs("Подбери ответы к вопросам про праздник Сэма.|Match the questions to the answers about Sam’s party.",[["When?","At three in the afternoon."],["Where?","In the school garden."],["Who?","Sam."]],"When уточняет время, where — место, who — человека.|When asks about time, where about place and who about a person."),
one("Что вставить в приглашение? Come to my party … Friday.|Which preposition completes the invitation? Come to my party … Friday.","on","at","to","Говорим on Friday.|Say on Friday."),
two("Выбери два ответа, выражающих согласие.|Choose two replies that accept the invitation.","I’d love to come!","Yes, see you there!","Sorry, I can’t come.","No, thank you.","Оба положительных ответа подтверждают участие.|Both positive replies confirm attendance."),
one("Как попросить дать ответ?|How do you ask for a reply?","Please reply.","Happy birthday!","Good morning!","Reply означает «ответить».|To reply means to answer.")
],["Приглашение|Invitation","Сообщение, в котором предлагают прийти или принять участие.|A message asking someone to come or take part."],
[["British Council. Приглашение на день рождения|British Council. Birthday party invitation","https://learnenglishkids.britishcouncil.org/read-write/writing-practice/level-1-writing/birthday-party-invitation"]]);

// The same shapes can be read in several ways. Let children adjust the drawing.
add("art14","silhouette",1,"Учимся рисовать","line-shape",5,
"Узнать по силуэту|Recognise a silhouette",
"Вечером за окном видна только тёмная фигура на ветке. Как понять, сидит там кошка или птица, если ни глаз, ни узора на спине не видно?|At dusk you can see a dark shape on a branch. Is it a cat or a bird? You can’t see its eyes or the markings on its back.",
[
"Проведи пальцем в воздухе по краю фигуры. Это её **контур**. Мысленно закрась всё внутри одним цветом. Получится **силуэт**. Сравни края, которые помогут узнать героя.|Trace the edge of the shape in the air with a finger. That is its **outline**. Imagine filling it with one colour. You get a **silhouette**. Look for edges that give the subject away.",
photo("owl","Сова. Найди край головы и переход к крыльям. Что исчезнет, если закрасить птицу одним цветом?|An owl. Trace the outline of its head and wings. What will disappear if you fill the shape with one colour?"),
model("Как меняется рисунок кошки?|How does the cat change?","Этап|Stage",1,3,1,(n,t)=>{
 const parts='<path d="M253 61 L249 15 L283 36 Q319 23 353 36 L387 15 L383 61 Q407 105 371 127 Q396 152 392 188 Q458 198 452 153 C448 118 479 127 479 156 Q484 219 380 210 L265 210 Q240 174 266 127 Q228 104 253 61Z" stroke-linejoin="round" stroke-width="4" stroke="#262438" fill="'+["none","#f2aa6d","#262438"][n-1]+'"/>';
 return [svg(parts+(n===2?'<path d="M273 80h20M345 80h20M307 98h24l-12 8Z" stroke-width="5" stroke="#262438"/>':""),230),
 t(["Контур. Острые уши сверху, загнутый хвост справа.|Outline. Pointed ears at the top and a curved tail on the right.","Появились глаза и нос. Они внутри фигуры.|Eyes and a nose appear inside the shape.","Силуэт. Глаза исчезли, уши и хвост по-прежнему видны.|Silhouette. The eyes have gone, but the ears and tail are still visible."][n-1])];
}),
"#Дай другу угадать|Challenge a friend",
"Нарисуй сбоку чашку с ручкой и цветком на боку. Рядом нарисуй такую же чашку с ложкой, выступающей вверх. Закрась обе чашки и ложку одним цветом, сохрани просветы в ручках. Что теперь позволяет различить две чашки?|Draw a cup from the side with a handle and a flower on it. Beside it draw the same cup with a spoon sticking out. Fill both cups and the spoon with one colour. Leave the holes in the handles open. How can you still tell the two cups apart?",
drill("Что видно на силуэте второй чашки?|What can you see in the silhouette of the second cup?","Край ложки над чашкой|The spoon sticking out","Цветок на боку чашки|The flower painted on its side","Ложка меняет внешний край.|The spoon changes the outer edge.","Цветок окажется внутри сплошного пятна.|The flower will be inside the solid shape.")
],
"В силуэте важны край фигуры и просветы. Ищи такую позу, в которой характерные части хорошо видны.|The outline and gaps tell you what a silhouette shows. Look for a pose that makes the key features easy to see.",
[
one("Что поможет узнать слона по силуэту?|What helps you recognise an elephant in silhouette?","Выступающий хобот|A trunk sticking out","Цвет глаз|Eye colour","Морщины на коже|Wrinkles in the skin","Хобот меняет очертание головы.|A trunk changes the shape of the head."),
pairs("Соедини слово и описание.|Match each term to its description.",[["Контур|Outline","Линия края|Line along the edge"],["Силуэт|Silhouette","Одноцветная фигура|Single-colour shape"],["Просвет|Gap","Видно фон внутри ручки|Background showing through a handle"]],"Линия очерчивает фигуру, а просвет оставляет кусочек фона.|The outline defines the shape. A gap lets some background show through."),
two("Что останется у кошки на рисунке силуэта?|What remains in our cat silhouette?","Острые уши|Pointed ears","Загнутый хвост|Curved tail","Цвет глаз|Eye colour","Полоски на спине|Stripes on its back","Уши и хвост выходят за пределы основной формы.|The ears and tail stick out from the main shape."),
one("Где тёмная фигура заметнее?|Where does a dark shape stand out more?","На светлом фоне|On a light background","На таком же тёмном фоне|On an equally dark background","Под листом бумаги|Under a sheet of paper","Тёмный край хорошо виден на светлом.|A dark edge stands out against a light background."),
order("Как сделать силуэт чашки?|How do you make a cup silhouette?",["Рассмотреть чашку сбоку|Look at the cup from the side","Обвести форму и просвет|Trace the shape and the gap","Закрасить чашку, сохранив просвет|Fill the cup shape, leaving the gap"],"Сначала определи границы.|Find the edges first.")
],["Силуэт|Silhouette","Одноцветное изображение, которое узнают по очертаниям.|A single-colour image recognised by its shape."]);

add("art14","monotype",1,"Учимся рисовать","color",5,
"Бабочка из одного отпечатка|A butterfly from a single print",
"Как нанести узор сразу на левое и правое крыло рисунка, если кисточка коснётся только одного из них? Поможет сгиб бумаги.|How can you decorate the left and right wings in a butterfly picture if your brush only touches one of them? Try folding the paper.",
[
"Если влажная краска переходит на другую поверхность, остаётся **отпечаток**. Способ получить один особенный отпечаток называют **монотипией**. В нашем опыте одна половина бумаги станет основой для краски, вторая примет отпечаток.|Wet paint pressed onto another surface can leave a **print**. A way to make a one-of-a-kind print is called **monotype**. Here one half of a sheet will carry the paint and the other will receive the print.",
photo("butterfly","Сравни крылья бабочки. Найди похожие пятнышки на разных сторонах.|Compare the wings of the butterfly. Find similar spots on opposite sides."),
model("Проверь, куда попадёт пятнышко|Predict where the spot will land","Положение пятнышек|Position of the spots",1,4,3,(n,t)=>{
 const wing='<path d="M-5 96C-198 -77 -237 96 -104 105C-171 201 -50 217 -5 102Z" fill="#6b64cc"/><circle cx="'+(-46-n*22)+'" cy="69" r="13" fill="#ffd163"/><circle cx="-65" cy="141" r="17" fill="#ea9bc3"/>';
 return [svg('<path d="M320 7V201" stroke="#58627d" stroke-dasharray="6 4" stroke-width="3"/><g transform="translate(320 0)">'+wing+'<g transform="scale(-1 1)" opacity=".8">'+wing+'</g></g>',210),t("Жёлтые пятнышки одинаково далеко от сгиба. Это зеркальная симметрия.|Both yellow spots are the same distance from the fold. This is mirror symmetry.")];
}),
steps("Мастерская отпечатка|Printmaking workshop",
 ["Сложи и раскрой|Fold and open","Согни лист пополам. Найди линию сгиба.|Fold a sheet in half. Find the crease."],
 ["Нарисуй крыло|Paint one wing","На одной половине у сгиба поставь пятна густой гуашью.|Put patches of thick gouache on one half close to the fold."],
 ["Прижми|Press","Пока краска влажная, закрой лист и мягко прижми ладонью.|While the paint is wet, close the sheet and press gently with your palm."],
 ["Посмотри|Look","Раскрой лист и дай ему высохнуть. Дорисуй усики. Сравни крылья.|Open the sheet and let it dry. Add antennae and compare the wings."]),
"На схеме пятнышки на левой и правой сторонах находятся на одной высоте и на одинаковом расстоянии от сгиба. Это зеркальная симметрия. На бумаге краска может лечь неровно. Сохрани неожиданные разводы, если они похожи на узор.|The spots in the diagram are at the same height and the same distance from the fold on opposite sides. That is mirror symmetry. On paper the paint may spread unevenly. Keep any surprising marks that look like patterns."
],
"Сгиб задаёт линию зеркального отражения. Повторить все разводы краски в новом отпечатке трудно.|The fold acts as a mirror line. It is hard to repeat every mark in another print.",
[
one("Когда надо прижать половины листа?|When should you press the halves together?","Пока краска влажная|While the paint is wet","Когда всё высохло|When it is completely dry","До нанесения краски|Before adding paint","Влажная краска переходит на другую сторону.|Wet paint transfers to the other side."),
pairs("Что для чего нужно?|What does each part do?",[["Сгиб|Fold","Линия отражения|Mirror line"],["Гуашь|Gouache","Оставляет цвет|Leaves colour"],["Вторая половина|Second half","Принимает отпечаток|Receives the print"]],"Влажная гуашь переходит через линию сгиба на вторую половину.|The fold brings the wet paint into contact with the other half."),
one("Пятно у самого сгиба. Где его отражение?|A spot is close to the fold. Where is its reflection?","Тоже у сгиба|Close to the fold too","У дальнего угла|In the far corner","На краю стола|At the edge of the table","До линии отражения от обоих пятен одинаковое расстояние.|The spots are equally far from the mirror line."),
order("Расположи действия по порядку.|Put the actions in order.",["Наметить сгиб|Make a fold","Добавить краску|Add paint","Сложить и прижать|Fold and press","Раскрыть отпечаток|Reveal the print"],"Линию сгиба намечают заранее.|Make the crease before painting."),
one("Почему два отпечатка могут различаться?|Why might two prints differ?","Краска растекается по-разному|Paint spreads differently","Оба листа из бумаги|Both sheets are paper","У бабочки есть усики|A butterfly has antennae","Даже сила нажатия может изменить след.|Even the pressure can change a mark.")
],["Монотипия|Monotype","Способ сделать уникальный отпечаток краски.|A technique for making a unique print."],
[["Музей современного искусства. Монотипия|MoMA. The monotype medium","https://www.moma.org/explore/inside_out/2016/05/27/lasting-impressions-the-monotype-medium-from-edgar-degas-to-elizabeth-peyton/"]]);

add("art14","light-on-water",2,"Учимся рисовать","still-life14",7,
"Светлое и тёмное на волне|Light and dark on a wave",
"Можно ли нарисовать пену на волне, если есть только белая бумага и одна синяя краска? Начнём с наблюдения за берегом.|Can you paint foam on a wave with just white paper and blue paint? Start by watching the shore.",
[
video("real_field_m143","Посмотри сверху на набегающие волны. Где край пены заметнее всего? Останови кадр и сравни соседние участки.|Watch the waves from above. Where does the edge of the foam stand out most? Pause and compare neighbouring areas."),
"Один и тот же синий цвет можно сделать светлее или темнее. Степень светлоты художник называет **тоном**. Рядом с тёмной водой белая полоска пены заметна особенно хорошо. Большая разница между светлым и тёмным создаёт сильный тональный контраст.|A blue can be lighter or darker. Artists call this lightness or darkness its **value**. A white strip of foam stands out against dark water. A big difference between light and dark gives strong value contrast.",
model("Оставь пену белой|Keep the foam white","Темнота воды|Darkness of the water",1,5,3,(n,t)=>{
 const sea=["#d9edfb","#b2d8fa","#7cb5eb","#4079b3","#1e396b"][n-1];
 return [svg('<rect width="640" height="160" fill="'+sea+'"/><path d="M0 94Q84 16 160 94T320 94T480 94T640 94" stroke="white" fill="none" stroke-width="14"/>'),t(n<3?"Разница невелика. Прищурься, виден ли гребень?|The difference is small. Can you still see the crest if you squint?":"Чем темнее вода, тем яснее виден белый гребень.|The darker the water gets, the clearer the white crest becomes.")];
}),
"#Два способа оставить свет|Two ways to make light areas",
"На белой бумаге наметь изгиб волны. Если рисуешь акварелью, оставь пену незакрашенной. Под ней положи тёмный мазок. Рядом разбавь синюю акварель водой, чтобы получить светлый участок. В гуаши для осветления синей краски можно добавить белую.|Trace a wave on white paper. With watercolour, leave the foam unpainted. Add a dark stroke beneath it. Thin the blue watercolour with water for a lighter patch nearby. With gouache you can mix in white to lighten the blue.",
()=>IMG("img/art/ninthwave.jpg",tr("И. К. Айвазовский. «Девятый вал», 1850. Сравни свет в небе и на гребне волны с тёмной водой внизу.|Ivan Aivazovsky. The Ninth Wave, 1850. Compare the light in the sky and on the crest with the dark water below."),tr("Государственный Русский музей · общественное достояние|State Russian Museum · public domain")),
drill("Что сильнее выделит белую пену?|Which will make the white foam stand out more?","Тёмный мазок рядом|A dark stroke beside it","Белый мазок на белом|A white stroke on white","Тёмный мазок усиливает контраст.|The dark stroke increases contrast.","Сравни две крайние позиции на схеме.|Compare the two ends of the slider.")
],
"Светлота соседних пятен помогает показать блики, пену и тени. Перед работой найди самое светлое и самое тёмное место.|Differences in value help show reflections, foam and shadows. Find the lightest and darkest places before painting.",
[
one("Что описывает тон на этом уроке?|What does value describe here?","Светлоту цвета|How light a colour is","Длину волны на рисунке|The length of a drawn wave","Ширину кисти|The width of a brush","Сравни светлый и тёмный синий.|Compare light blue with dark blue."),
pairs("Подбери приём к цели.|Match the technique to the aim.",[["Белая пена в акварели|White foam in watercolour","Оставить бумагу чистой|Leave the paper bare"],["Бледная голубая гуашь|Pale blue gouache","Подмешать белую краску|Mix in white paint"],["Сильный контраст|Strong contrast","Сблизить белое и тёмное|Put white next to dark"]],"Для света можно использовать бумагу или краску, а контраст требует сравнения двух участков.|Light can come from the paper or paint. Contrast depends on two areas."),
one("В какой паре контраст сильнее?|Which pair has stronger value contrast?","Белый и тёмно-синий|White and navy","Белый и очень светлый голубой|White and very pale blue","Два одинаковых синих|Two identical blues","У белого и тёмно-синего самая большая разница по светлоте.|White and navy differ most in value."),
two("Как получить светлый участок?|Which two methods can make a light area?","Разбавить синюю акварель водой|Thin blue watercolour with water","Добавить в синюю гуашь белую|Mix white into blue gouache","Закрасить чёрной тушью|Cover with black ink","Смешать синюю краску с чёрной|Mix blue and black paint","Бумага просвечивает через тонкий слой акварели. Белая гуашь осветляет смесь.|Paper shows through a thin wash. White gouache lightens the mixture."),
one("Кто написал «Девятый вал»?|Who painted The Ninth Wave?","Иван Айвазовский|Ivan Aivazovsky","Иван Шишкин|Ivan Shishkin","Исаак Левитан|Isaac Levitan","Подпись к картине указывает имя Айвазовского.|The caption names Aivazovsky.")
],["Тон в живописи|Value in painting","Степень светлоты цвета.|How light or dark a colour is."],
[["Русский музей. «Девятый вал»|Russian Museum. The Ninth Wave","https://rusmuseumvrm.ru/data/collections/painting/18_19/zh_2202/?lang=ru"]]);

add("art14","framing",2,"Искусство вокруг нас","applique",9,
"Фотограф выбирает кадр|Choosing a frame",
"Два друга стоят у одного дерева. Один снимает парк, другой — маленькую птицу на ветке. Почему на снимках так мало общего?|Two friends stand by one tree. One takes a picture of the park. The other photographs a small bird on a branch. Why do the pictures look so different?",
[
"Края снимка ограничивают **кадр**. Выбирая границы, фотограф решает, что оставить в кадре. Это кадрирование. Можно изменить границы и после съёмки — обрезать снимок. Тогда птица займёт больше места на экране, но новых деталей на фото не появится.|The edges of a photo form a **frame**. Framing means deciding what to include. You can also change the edges after taking the photo by cropping it. The bird will take up more of the screen, but the photo will not gain new detail.",
model("Измени границы снимка|Change the frame","Увеличение|Magnification",1,4,2,(n,t)=>{
 const scene='<rect width="640" height="210" fill="#b9ddfa"/><circle cx="92" cy="47" r="25" fill="#ffd264"/><path d="M80 190Q250 58 640 160V210H0V170Z" fill="#6fbf8b"/><path d="M475 260L460 0M465 88L254 133" fill="none" stroke="#734929" stroke-width="15"/><circle cx="510" cy="15" r="68" fill="#2c986b"/><circle cx="400" cy="6" r="52" fill="#61ae6d"/><path d="M312 115L292 120L309 105Q311 81 330 97L343 102L330 105Q326 117 312 115" fill="#e65e40"/><circle cx="326" cy="99" r="2"/>';
 return [svg('<g transform="translate(320 105) scale('+n+') translate(-320 -105)">'+scene+'</g>',210),t(n===1?"Видно всё дерево на схеме? Ствол продолжается за рамкой. Найди солнце.|Can you see the whole tree? The trunk continues outside the frame. Find the sun.":n<4?"Солнце вышло за край. Что стало заметнее?|The sun has left the frame. What stands out now?":"Видны глаз и клюв. Почти весь парк остался за кадром.|You can see the eye and beak. Almost the entire park is out of frame.")];
}),
"Элемент, который особенно привлекает внимание, называют **доминантой**. В ближнем кадре это птица. Помогают её размер и яркое оперение. На общем плане солнце может спорить с ней за внимание.|The feature that attracts most attention is the **focal point**. In the close-up it is the bird. Its size and bright plumage help. In the wide view the sun can compete for attention.",
sort("Выбери границы кадра|Choose your frame",["Шире|Wider","Теснее|Tighter"],[
 ["Показать рядом птицу и солнце|Show the bird and the sun together",0,"Нужна большая часть сцены.|Include more of the scene."],
 ["Сравнить глаз и клюв|Compare the eye and beak",1,"Крупный план показывает детали.|A close-up reveals detail."],
 ["Показать, где в парке стоит дерево|Show the tree’s location in the park",0,"Оставь в кадре окружение.|Include the surroundings."]]),
detail("Опыты с рамкой|A frame experiment","Сложи из пальцев рамку и посмотри на предметы на столе. Меняй границы, пока один предмет не станет главным. Расскажи, что пришлось убрать из кадра.|Make a frame with your fingers and look at the objects on a table. Adjust the frame until one object stands out. Describe what you left out.")
],
"Сначала реши, о чём снимок. Потом проверь, что осталось у краёв и что первым замечает зритель.|Decide what the picture is about. Then check the edges and what the viewer notices first.",
[
one("Как показать и скамейку, и парк вокруг неё?|How can you show a bench and the park around it?","Выбрать общий план|Choose a wide view","Заполнить кадр одной доской|Fill the frame with one plank","Закрыть объектив|Cover the lens","Общий план показывает окружение.|A wide view shows the surroundings."),
pairs("Соедини термин и смысл.|Match each term to its meaning.",[["Кадрирование|Framing","Выбор границ|Choosing the edges"],["Доминанта|Focal point","Главное для взгляда|Main point of attention"],["Крупный план|Close-up","Большое изображение детали|Large view of a detail"]],"Границы управляют тем, что зритель видит и замечает.|The frame shapes what the viewer sees and notices."),
one("Что пропало первым при увеличении на схеме?|What disappears first as you zoom in?","Солнце|The sun","Клюв|The beak","Глаз|The eye","Солнце было близко к краю.|The sun was near the edge."),
two("Что помогло сделать птицу главной?|What helped the bird stand out?","Яркое пятно на фоне|Its bright colour against the background","Увеличение птицы в кадре|The bird taking up more of the frame","Закрытая крышка объектива|A closed lens cap","Удаление птицы из кадра|Leaving the bird out","Оба приёма направили взгляд на птицу.|Both features drew attention to the bird."),
one("После обрезки снимка исчезла ветка. Что изменилось?|A branch vanished when a photo was cropped. What changed?","Границы снимка|The borders of the photo","Дерево в парке|The tree in the park","Размер настоящей птицы|The real bird’s size","Кадрирование меняет изображение на снимке.|Cropping changes what appears in the picture.")
],["Кадрирование|Framing","Выбор границ изображения.|Choosing what lies inside the edges of an image."]);

add("art14","theatre-mask",3,"Сказка и народное искусство","tale-art",9,
"От героя сказки к театральной маске|From story character to stage mask",
"На сцену выходит Ветер. Зрители на последнем ряду должны сразу догадаться, резвится он или сердится. Как помочь актёру без единого слова?|Wind steps onto the stage. Even the audience in the back row should be able to tell if Wind is playing or getting angry. How can an artist help the actor without a word?",
[
"Сделаем **эскиз** — пробный рисунок маски. Сначала наметим силуэт лица, затем расположим глаза, брови и рот. Представь, как выглядели бы две маски одного героя в разных сценах.|Let’s make a **sketch**, a trial drawing of the mask. First draw the outline, then place the eyes, eyebrows and mouth. Picture two masks for the same character in different scenes.",
model("Три эскиза Ветра|Three sketches of Wind","Вариант|Version",1,3,1,(n,t)=>{
 const d=(n-2)*17;
 return [svg('<path d="M197 21Q320 -12 443 21Q456 177 320 214Q184 177 197 21" fill="#70c9d6"/><path d="M237 '+(58-d)+'L293 '+(58+d)+'M347 '+(58+d)+'L403 '+(58-d)+'M267 160Q320 '+(160-2.6*d)+' 373 160" fill="none" stroke="#202756" stroke-linecap="round" stroke-width="10"/><g fill="#fff"><ellipse cx="268" cy="95" rx="33" ry="17"/><ellipse cx="372" cy="95" rx="33" ry="17"/></g><g fill="#202756"><circle cx="268" cy="95" r="13"/><circle cx="372" cy="95" r="13"/></g>',220),t(["Уголки рта выше середины. Куда направлены брови?|The corners of the mouth are higher than its centre. Which way do the eyebrows slope?","Прямые линии. Какое настроение ты видишь?|Straight lines. What mood do you see?","Брови сходятся к переносице, уголки рта опущены. Сравни с первым эскизом.|The brows dip towards the nose and the corners of the mouth turn down. Compare this with the first sketch."][n-1])];
}),
"В третьем варианте брови наклонены к переносице, а уголки рта опущены. Попробуй добавить пряди волос, отогнутые в одну сторону порывом ветра. Зрители могут назвать разные чувства. Попроси каждого объяснить, какую линию он заметил.|In the third sketch the eyebrows slope down towards the nose and the corners of the mouth turn down. Try adding locks of hair swept to one side by a gust of wind. Viewers may suggest different moods. Ask each person which line caught their eye.",
"#Проверка из зрительного зала|The back-row test",
steps("Эскиз для сцены|A sketch for the stage",
 ["Герой|Character","Выбери персонажа и ситуацию. Например, Ветер заметил воздушного змея.|Pick a character and a situation. Wind has just spotted a kite."],
 ["Два решения|Two ideas","Нарисуй две маленькие маски. Меняй только брови и рот.|Draw two small masks. Change only the eyebrows and mouth."],
 ["Проверка|Test","Покажи рисунки издали. Спроси, какие детали заметны. Укрупни главные линии.|Show the drawings from a distance. Ask which features are clear. Make the key lines more prominent."]),
drill("Мелкие узоры не видны издали. Как показать характер?|Tiny patterns disappear at a distance. How can you show character?","Выделить наклон бровей|Emphasise the angle of the eyebrows","Сделать точки ещё мельче|Make the dots even smaller","Крупную линию легче различить из зала.|A large line is easier to see from the seats.","Проверь, как выглядит маленькая точка с другого конца комнаты.|Look at a small dot from across the room.")
],
"Эскиз помогает проверить замысел. Сравни варианты, меняя одну или две крупные детали, и проверь их издали.|A sketch helps you test an idea. Change one or two big features, compare the versions and test them from a distance.",
[
one("Что такое эскиз маски?|What is a mask sketch?","Пробный рисунок|A trial drawing","Список зрителей|An audience list","Текст роли|The script of a part","Эскиз позволяет проверить идею до изготовления маски.|A sketch tests the idea before the mask is made."),
pairs("Подбери действие к задаче.|Match each goal to an action.",[["Проверить видимость|Test visibility","Посмотреть издали|View from a distance"],["Сравнить выражения|Compare expressions","Нарисовать два варианта|Draw two versions"],["Передать порыв ветра|Suggest a gust of wind","Изогнуть пряди в сторону|Curve locks of hair to one side"]],"Каждое решение отвечает на свой вопрос о рисунке.|Each action tests a different idea about the drawing."),
two("Что менялось в трёх эскизах?|Which features changed in the three sketches?","Линия рта|Line of the mouth","Наклон бровей|Angle of the brows","Цвет маски|Colour of the mask","Количество глаз|Number of eyes","Сравни первый и третий рисунок по частям.|Compare the first and third sketches one feature at a time."),
one("Как обосновать своё впечатление?|How can you explain your impression?","Назвать заметную линию и её направление|Name a line and describe its direction","Повторить «мне так кажется»|Repeat “I just think so”","Сосчитать зрителей|Count the audience","Наблюдаемую деталь можно показать другому.|You can point out a visible feature to someone else."),
order("Расположи этапы работы с эскизом.|Put the sketching stages in order.",["Выбрать героя|Pick a character","Наметить форму маски|Sketch the outline","Добавить черты лица|Draw the features","Проверить издали|View from a distance"],"Пробный рисунок должен быть готов к проверке.|Finish the trial drawing before testing it.")
],["Эскиз|Sketch","Предварительный рисунок для проверки замысла.|A preliminary drawing used to test an idea."]);

add("music14","rest",2,"Язык музыки","rhythm",29,
"Как считать тишину|Counting silence",
"Представь, что класс делит стихотворение на строчки. Ты пропускаешь одну строчку и вступаешь точно вместе с друзьями. Что помогает вовремя начать?|Imagine sharing out the lines of a poem in class. You skip one line and come in exactly with your friends. What helps you start on time?",
[
"В музыке тишина у исполнителя тоже бывает записана. Знак молчания определённой длительности называют **паузой**. Даже в паузе продолжаем считать ровные доли — музыкальный пульс.|In music a performer’s silence can be written down. A **rest** is a sign for silence of a certain length. Keep counting the steady beats, or pulse, even during a rest.",
"#Четыре клетки такта|Four boxes in a bar",
"В размере **4/4** такт вмещает четыре четвертные доли. Нарисуем для каждой по клетке. Половинная пауза займёт две клетки, а четвертная — одну. В схеме цвет обозначает время для звука, белые клетки — паузу.|A bar of **4/4** holds four quarter-note beats. Give each beat a box. A half rest takes two boxes, a quarter rest takes one. In the diagram, colour means sound and white means a rest.",
model("Сколько времени остаётся для звука?|How much time is left for sound?","Долей тишины в начале|Silent beats at the start",0,4,2,(n,t)=>{
 const boxes=Array.from({length:4},(_,i)=>'<g transform="translate('+(11+i*155)+' 10)"><rect width="146" height="100" rx="8" fill="'+(i<n?"#fff":"#b3dfcf")+'" stroke="#61578d" stroke-width="2"/><text x="73" y="46" text-anchor="middle" fill="#252639" font-size="30">'+(i+1)+'</text><text x="73" y="82" text-anchor="middle" fill="#252639" font-size="21">'+t(i<n?"тишина|rest":"звук|sound")+'</text></g>').join("");
 return [svg(boxes,122),n+" + "+(4-n)+" = 4. "+t(n===4?"Весь такт молчим, счёт идёт.|Remain silent for the full bar and keep counting.":"Начало звука на счёт|Sound begins on beat")+" "+(n===4?"":n+1)];
}),
"Поставь ползунок на 2. Покажи пальцем клетки под ровный счёт «раз, два, три, четыре». На третьей клетке представь вступление. Уменьши паузу на одну долю и найди новое место вступления.|Set the slider to 2. Point to the boxes as you count evenly to four. Imagine coming in at the third box. Shorten the rest by one beat and find your new entrance.",
drill("Молчим только первую долю. Когда вступить?|Only the first beat is silent. When do you come in?","На вторую|On beat two","На третью|On beat three","Прошла одна доля, следующая — вторая.|One beat has passed. Beat two is next.","Посчитай только белые клетки перед зелёной.|Count only the white boxes before the green one.")
],
"Длительность паузы входит в такт. Счёт во время молчания помогает вовремя вступить.|Rests count towards the length of a bar. Count through the silence to enter on time.",
[
value("Сколько долей в нашем такте 4/4?|How many beats are in our bar of 4/4?",4,"В этом размере считаем четыре четверти.|Count four quarter-note beats."),
pairs("Сколько места в схеме 4/4?|How much space does each take in our 4/4 diagram?",[["Четвертная пауза|Quarter rest","Одна клетка|One box"],["Половинная пауза|Half rest","Две клетки|Two boxes"],["Весь такт|Whole bar","Четыре клетки|Four boxes"]],"Одна клетка равна четверти.|One box represents a quarter note’s duration."),
value("Из четырёх долей три заняты звуком. Сколько остаётся для тишины?|Sound takes three of the four beats. How many are silent?",1,"4 − 3 = 1."),
one("Как не пропустить вступление во время паузы?|How can you avoid missing an entrance after a rest?","Продолжать ровный счёт|Keep counting evenly","Перестать считать|Stop counting","Считать каждый раз быстрее|Count faster each time","Музыкальный пульс сохраняется.|The pulse continues."),
one("После половинной паузы в начале нашего такта вступают…|After a half rest at the start of our bar, enter on…","На третью долю|Beat three","На первую долю|Beat one","На вторую долю|Beat two","Первые две доли заняты паузой.|The rest takes up beats one and two.")
],["Пауза|Rest","Знак молчания заданной длительности в партии.|A sign for silence of a specific length in a part."],
[["Длительности пауз|Rest duration","https://www.musictheory.net/lessons/13"]]);

add("music14","verse",2,"Язык музыки","melody",31,
"Что возвращается в песне|What comes back in a song",
"Ты слышишь новую песню. После рассказа о дороге появляется знакомая строчка, а после рассказа о море она возвращается. Как заранее узнать её место?|You hear a new song. A familiar line follows a story about a road, then returns after a story about the sea. Can you predict where it belongs?",
[
"В песне с припевом **запев** обычно вводит новые слова и продолжает рассказ. **Припев** возвращается с узнаваемыми словами и мелодией. В нашей схеме запев вместе с припевом образуют куплет.|In a song with a chorus, the **verse** usually introduces new words and moves the story on. The **chorus** returns with familiar words and music. In our example a verse and chorus form one cycle.",
"#Карта воображаемой песни|An imaginary song map",
table(["Часть|Section","О чём текст|Subject of the words","Что меняется|What changes"],
 ["Запев 1|Verse 1","Собираемся в путь|Packing for a trip","Начало истории|The story begins"],
 ["Припев|Chorus","Радость встречи|The joy of meeting","Вернётся дальше|Will return later"],
 ["Запев 2|Verse 2","Видим море|Spotting the sea","Новая часть истории|The story goes on"],
 ["Припев|Chorus","Радость встречи|The joy of meeting","Уже знакомый текст|Familiar words"]),
"У запевов слова разные, хотя мелодия может повторяться. Поэтому одной знакомой мелодии мало для ответа. Проверь ещё текст и место части в песне.|The verses have different words even if the melody repeats. A familiar tune alone may be misleading. Check the words and the position in the song too.",
sort("Разложи карточки из карты|Sort the cards from the map",["Запев|Verse","Припев|Chorus"],[
 ["Начало рассказа о сборах|The story starts with packing",0,"Появилось первое событие.|The first event is introduced."],
 ["Слова о встрече возвращаются|The words about meeting return",1,"Этот текст уже был после первого рассказа.|These words came after the first verse."],
 ["Путники впервые увидели море|The travellers first see the sea",0,"Рассказ продвинулся вперёд.|The story moves on."]]),
detail("Всегда ли есть припев?|Is there always a chorus?","Есть песни, где меняются слова куплетов и повторяется одна мелодия без отдельного припева. Нашу карту применяй там, где есть возвращающаяся часть.|Some songs repeat one tune with changing words and have no separate chorus. Use our map when a returning chorus is present.")
],
"Ищи, где развивается рассказ и где возвращается знакомая часть. Сравни и слова, и мелодию.|Find where the story advances and where a familiar part returns. Compare the words as well as the tune.",
[
one("Что возвращается в нашей карте после каждого запева?|What comes back after each verse on our map?","Припев о встрече|The chorus about meeting","Новый рассказ о сборах|A new story about packing","Конец выступления|The end of the show","Слова о встрече звучат дважды.|The words about meeting appear twice."),
pairs("В запевах сначала собираются в путь, потом видят море. Припев о встрече. Соедини метки и события.|In the verses the travellers get ready, then see the sea. The chorus is about a meeting. Match labels to events.",[["Первый запев|First verse","Сборы|Packing"],["Второй запев|Second verse","Море|The sea"],["Припев|Chorus","Встреча|Meeting"]],"Запевы рассказывают разные события, припев объединяет их.|The verses tell different events. The chorus links them."),
value("Два куплета, в каждом один припев. Сколько раз прозвучит припев?|There are two verses, each followed by one chorus. How many times do we hear the chorus altogether?",2,"Он следует за каждым из двух запевов.|It follows each of the two verses."),
two("По чему сравнивают части песни?|What can help you compare sections of a song?","По словам|The words","По мелодии|The tune","По числу стульев|The number of chairs","По обложке тетради|The notebook cover","Текст и мелодия помогают услышать повторы.|Words and music help reveal repetitions."),
one("Если в двух запевах повторилась мелодия, обязаны ли совпасть слова?|If two verses have the same tune, must the words match?","Нет, слова могут меняться|No, the words can change","Да, обязательно|Yes, always","У песни не бывает слов|Songs never have words","Новые слова продолжают рассказ.|New words can continue the story.")
],["Припев|Chorus","Возвращающаяся часть песни, часто с одними и теми же словами.|A returning part of a song, often with the same words."]);

add("music14","keyboard",3,"Язык музыки","mode",30,
"Карта клавиатуры и регистры|The keyboard map and registers",
"У рояля много похожих белых клавиш. Как найти до, не пересчитывая их от самого края? Подсказку дают чёрные клавиши.|A grand piano has many white keys that look alike. Can you find C without counting from the edge? Look at the black keys.",
[
photo("grand_piano","Где на этом рояле сидел бы пианист? Найди клавиатуру. Узор из чёрных и белых клавиш удобнее рассмотреть на схеме ниже.|Where would the pianist sit at this grand piano? Find the keyboard. The diagram below gives a closer view of the pattern of black and white keys."),
"С точки зрения пианиста звуки становятся выше вправо и ниже влево. Низкую, среднюю или высокую область звучания называют **регистром**. Низкий звук можно сыграть тихо, а высокий громко. Высота и громкость — разные свойства.|From the player’s seat the pitches get higher to the right and lower to the left. A low, middle or high range of pitches is a **register**. A low sound can be soft and a high sound loud. Pitch and volume are different properties.",
"#Найди пару|Look for a pair",
"В средней части клавиатуры чёрные клавиши образуют группы по две и по три. Сразу слева от пары белая клавиша до. Дальше по белым клавишам вправо идут ре, ми, фа, соль, ля, си. Затем снова до, на октаву выше.|In the middle of the keyboard the black keys form groups of two and three. The white key just left of each pair is C. Moving right along the white keys, the next notes are D, E, F, G, A and B. Then comes C again, one octave higher.",
model("Путешествие по белым клавишам|Explore the white keys","Номер на схеме|Key number on this diagram",1,14,1,(n,t)=>{
 const white=Array.from({length:14},(_,i)=>'<rect x="'+(12+44*i)+'" y="6" width="44" height="138" stroke="#26293c" fill="'+(n===i+1?"#ffcd70":"#fff")+'"/>').join("");
 const black=[1,2,4,5,6,8,9,11,12,13].map(i=>'<rect x="'+(44*i)+'" y="6" width="24" height="87" rx="3" fill="#26293c"/>').join("");
 const note=t(["до|C","ре|D","ми|E","фа|F","соль|G","ля|A","си|B"][(n-1)%7]);
 return [svg(white+black+'<text x="'+(34+44*(n-1))+'" y="128" fill="#282337" font-size="18" text-anchor="middle">'+note+'</text>',150),t("Клавиша|Key")+" "+n+" · "+note+". "+t(n<=7?"Найди ту же ноту на семь белых клавиш правее.|Find the same note name seven white keys to the right.":"Это на октаву выше одноимённой ноты слева.|This is one octave above the note of the same name on the left.")];
}),
drill("Что находится сразу слева от группы из трёх чёрных клавиш?|Which white key lies just left of a group of three black keys?","Фа|F","До|C","От до это четвёртая белая клавиша, если считать саму до.|It is the fourth white key starting with C.","У до справа пара. Поставь ползунок на 4.|C has a pair to its right. Set the slider to 4.")
],
"Группы чёрных клавиш служат ориентирами. Одинаковые названия повторяются на разной высоте.|Groups of black keys are landmarks. The same note names recur at different pitches.",
[
one("Что за белая клавиша сразу слева от пары чёрных?|Which white key is just left of a pair of black keys?","До|C","Ре|D","Фа|F","Начало каждой семёрки белых клавиш на схеме отмечено парой рядом.|Look for the pair beside the first key in each group of seven."),
pairs("Считай белые клавиши вправо от до под № 1. Назови ноты.|Count white keys to the right, with C as key 1. Name the notes.",[["№ 2|No. 2","Ре|D"],["№ 4|No. 4","Фа|F"],["№ 7|No. 7","Си|B"]],"Начни с до под номером один и двигайся вправо.|Begin at C on key one and move right."),
one("Как найти более низкую ноту с места пианиста?|From the player’s seat, where are lower notes?","Левее|To the left","Правее|To the right","На той же клавише сильнее|By pressing the same key harder","Влево высота понижается.|Pitch falls towards the left."),
value("Считай только белые клавиши, начни с до под № 1. Какой номер у следующего до справа?|Count white keys from C as key 1. What number is the next C to the right?",8,"После семи белых клавиш ряд названий повторяется.|The pattern of names repeats after seven white keys."),
two("Выбери два возможных сочетания.|Select two possible combinations.","Высокий тихий звук|High and soft","Низкий громкий звук|Low and loud","Один тон сразу выше и ниже самого себя|A tone both higher and lower than itself","Одна клавиша одновременно левее и правее себя|A key on both sides of itself","Высоту и громкость можно менять независимо.|Pitch and volume can vary independently.")
],["Регистр|Register","Область звуков, близких по высоте.|A range of pitches."],
[["Open Music Theory. Клавиатура|Open Music Theory. The keyboard","https://openmusictheory.github.io/pitches.html"]]);

add("music14","score",3,"Оркестр, театр и музыка мира","orchestra14",11,
"Как дирижёр читает партитуру|How a conductor reads a score",
"Скрипач видит свою строчку. Флейтист — свою. Откуда дирижёр знает, когда они играют вместе, а когда один из них молчит?|The violinist sees one line and the flute player another. How does the conductor know when they play together or when one is silent?",
[
photo("higher_7024","Национальный камерный оркестр Армении. Рассмотри расположение исполнителей. Почему важно видеть сигналы для всей группы?|The National Chamber Orchestra of Armenia. Look at where the players sit. Why do the musicians need to see shared cues?"),
"Всё, что предстоит исполнить одному инструменту или группе, называют **партией**. В **партитуре** партии располагаются друг под другом. Время идёт слева направо. По вертикали удобно искать события, которые происходят одновременно.|The music for one instrument or group is its **part**. A **score** places the parts one above another. Read from left to right for time. Look down the page to see what happens at the same moment.",
"#Проба на репетиции|At rehearsal",
"В учебной схеме вместо нот поставим цветные знаки. Кружок означает, что инструмент играет, черта означает паузу. Веди взгляд по одной строке, а затем сравни две строки по столбцам.|Our simplified chart uses symbols in place of notes. A dot means the instrument plays and a dash means a rest. Read one row across, then compare the two rows column by column.",
model("Две партии в одном окне|Two parts, one above the other","Доля|Beat",1,4,1,(n,t)=>{
 const a=[[1,1,0,1],[0,1,1,1]];
 const row=a.map((r,j)=>'<g transform="translate(0 '+(51+63*j)+')"><text x="10" y="8" fill="#242436" font-size="23">'+t(j?"Флейта|Flute":"Скрипка|Violin")+'</text>'+r.map((v,i)=>v?'<circle cx="'+(212+115*i)+'" cy="0" r="15" fill="'+(j?"#27786e":"#5f4ec4")+'"/>':'<path d="M'+(198+115*i)+' 0h28" stroke="#242436" stroke-width="4"/>').join("")+'</g>').join("");
 return [svg('<rect width="640" height="160" fill="#faf8ef"/><rect x="'+(166+115*(n-1))+'" y="12" width="92" height="136" rx="8" fill="#ffdb8c"/>'+row),t(n===1?"Играет только скрипка.|Only the violin plays.":n===3?"Играет только флейта.|Only the flute plays.":"Оба инструмента играют вместе.|Both instruments play together.")];
}),
"На второй доле дирижёр видит два знака друг под другом. На третьей скрипка молчит, а флейта продолжает играть. Поэтому на репетиции можно разобрать один трудный момент, а потом соединить партии.|On beat two the conductor sees two dots one above the other. On beat three the violin rests while the flute continues. In rehearsal the players can practise a difficult moment and then put their parts together."
],
"По строке читают одну партию во времени. По вертикали сравнивают одновременные события разных партий.|Read across to follow one part through time. Read down to compare simultaneous events in different parts.",
[
one("Где видны все партии вместе?|Where can you see all the parts together?","В партитуре|In the score","В билете|On a ticket","В расписании|In a timetable","Партии в партитуре расположены одна под другой.|The parts are aligned in the score."),
pairs("Что означает знак или направление?|Match each sign or direction to its meaning.",[["Кружок|Dot","Звук в нашей схеме|Sound on our chart"],["Черта|Dash","Пауза в нашей схеме|Rest on our chart"],["Слева направо|Left to right","Ход времени|Passage of time"]],"Это условные знаки учебной схемы.|These are symbols for our simplified chart."),
two("Скрипка играет на долях 1, 2, 4, флейта на 2, 3, 4. На каких долях играют оба инструмента?|The violin plays on beats 1, 2 and 4, the flute on 2, 3 and 4. On which beats do both play?","Вторая|Second","Четвёртая|Fourth","Первая|First","Третья|Third","Во втором и четвёртом столбцах по два кружка.|Columns two and four each contain two dots."),
one("Как найти, кто играет одновременно?|How do you see who plays at the same time?","Сравнить строки в одном столбце|Compare the rows in one column","Прочитать только названия|Read only the names","Закрыть одну из строк|Cover one row","Один столбец относится к одному моменту.|One column represents the same moment for both players."),
value("В четырёхдольной схеме скрипка звучит на 1, 2 и 4. Сколько долей она молчит?|In a four-beat chart the violin plays on beats 1, 2 and 4. How many beats does it rest?",1,"В верхней строке одна черта на третьей доле.|The top row has one dash, on beat three.")
],["Партитура|Score","Запись нескольких партий друг под другом для совместного чтения.|A notation of several parts aligned so they can be read together."]);

add("music14","playbill",4,"Оркестр, театр и музыка мира","opera-ballet14",23,
"Читаем театральную афишу|Reading a theatre poster",
"На двух афишах одинаковое название сказки. В какой вечер герои будут петь, а в какой история развернётся в танце?|Two theatre posters show the same title. Which evening features singing characters and which tells the story through dance?",
[
photo("bolshoi","Большой театр в Москве. Представь, какую информацию ты стал бы искать на афише перед входом.|The Bolshoi Theatre in Moscow. What information would you look for on a poster near the entrance?"),
"**Афиша** приглашает на представление. Жанр рядом с названием помогает представить, что ждёт зрителей. В опере ведущая роль принадлежит пению, в балете рассказ ведёт танец. Оркестр может участвовать в обоих спектаклях.|A theatre **poster** announces a performance. The genre beside the title tells the audience what to expect. Singing is central to opera. In ballet dance tells the story. Both can feature an orchestra.",
"#Два вымышленных спектакля|Two imaginary performances",
table(["Афиша|Poster","Дата и время|Date and time","На сцене|On stage"],
 ["«Лесные часы». Опера|The Forest Clock. An opera","12 мая, 17:00|12 May, 5 pm","Солисты и хор|Vocal soloists and choir"],
 ["«Лесные часы». Балет|The Forest Clock. A ballet","13 мая, 18:00|13 May, 6 pm","Солисты балета и группа танцовщиков|Ballet soloists and dancers"]),
"Слово «солист» встречается в обеих строках. Оно говорит о самостоятельной партии исполнителя. Узнать, поёт он или танцует, поможет полная строка. В программке внутри театра обычно приводят больше сведений о ролях и участниках.|Both listings mention soloists. A soloist performs a featured part. Read the rest of the line to find out whether they sing or dance. A theatre programme usually gives more details about the cast and roles.",
sort("Выбери вечер по просьбе зрителя|Choose an evening for each visitor",["12 мая|12 May","13 мая|13 May"],[
 ["Хочу услышать хор|I would like to hear a choir",0,"Хор указан в оперной афише.|The opera poster lists a choir."],
 ["Интересны танцевальные сцены балета|I want to see the ballet dancers",1,"Балет назначен на второй вечер.|The ballet is on the second evening."],
 ["Смогу к шести, к пяти не успею|I can make it by six but not by five",1,"Второй спектакль начинается в 18:00.|The second show starts at 6 pm."]]),
detail("Спроектируй афишу|Design a poster","Придумай название спектакля для школьной сцены. Укажи жанр, место, день и время. Закрой название и проверь, какие сведения ещё позволяют понять, куда идти и что ждёт зрителей.|Invent a title for a school show. Add its genre, venue, date and time. Cover the title. What still tells people where to go and what to expect?")
],
"Одинаковый сюжет можно воплотить по-разному. Сверяй название, жанр, состав и время начала.|One story can take different forms. Check the title, genre, cast and starting time.",
[
one("Что точнее всего отличает эти спектакли?|What best distinguishes these two shows?","Жанр|Genre","Название|Title","Слово «солисты»|The word “soloists”","Название и упоминание солистов есть в обеих строках.|Both lines have the same title and mention soloists."),
pairs("Что искать на афише?|Match each question to the relevant poster detail.",[["Когда начало?|When does it start?","Время|Time"],["Как называется?|What is it called?","Название|Title"],["Опера или балет?|Opera or ballet?","Жанр|Genre"]],"Каждое поле отвечает на отдельный вопрос.|Each item answers a different question."),
one("В каком спектакле из таблицы заявлен хор?|Which show in the table lists a choir?","Опера 12 мая|Opera on 12 May","Балет 13 мая|Ballet on 13 May","Оба|Both","Хор назван в первой строке.|The first line names the choir."),
two("Что верно об этих афишах?|Which statements are true of these posters?","Названия одинаковые|The titles match","Начало в разное время|The start times differ","Оба спектакля — балеты|Both shows are ballets","Даты совпадают|The dates match","Первое представление в 17:00, второе на следующий день в 18:00.|The first is at 5 pm and the other at 6 pm the next day."),
one("Можно ли только по слову «оркестр» выбрать оперу?|Can the word “orchestra” alone identify the opera?","Нет, оркестр бывает и в балете|No, a ballet can have an orchestra too","Да, в балете нет музыки|Yes, ballet has no music","Да, оркестр поёт все роли|Yes, the orchestra sings every role","Проверь жанр и состав исполнителей.|Check the genre and performers.")
],["Афиша|Theatre poster","Объявление о предстоящем спектакле или концерте.|An announcement of an upcoming show or concert."]);

add("pe","formation",1,"Здоровье и основы","warmup",26,
"Встать рядом или друг за другом|Side by side or single file",
"Для фотографии весь класс встал рядом. Чтобы пройти через дверь, ребята выстроились друг за другом. Узнаем, как эти два строя называют на уроке физкультуры.|The class stands side by side for a photo. To go through a door, the children line up one behind another. What are these two formations called in PE?",
[
"Когда дети смотрят в одну сторону и стоят рядом плечом к плечу с промежутками, это **шеренга**. Когда за первым встаёт второй, за вторым третий и так далее, это **колонна по одному**.|Children standing side by side with space between them and facing the same way form a **row**. When one stands behind another, they form a **single file**.",
model("Вид сверху. Куда все смотрят?|View from above. Which way is everyone facing?","Построение|Formation",1,2,1,(n,t)=>{
 const people=Array.from({length:5},(_,i)=>'<g transform="translate('+(n===1?116+i*102:320)+' '+(n===1?130:41+50*i)+')"><circle r="17" fill="'+(i?"#5682cf":"#bf5f4b")+'"/><path d="M-8 -12L0 -25L8 -12Z" fill="#192a42"/><text x="0" y="6" fill="white" text-anchor="middle" font-size="17">'+(i+1)+'</text></g>').join("");
 return [svg(people,269),t(n===1?"Все смотрят вверх на схеме. Соседи сбоку. Это шеренга.|All face the top of the diagram. Neighbours are at the sides. This is a row.":"Все смотрят вверх. Тот, кто впереди, ведёт колонну. За ним остальные.|All face the top. The child in front leads the file. The others follow.")];
}),
"У каждого кружка есть носик, который показывает направление взгляда. В колонне найди первого — **направляющего** — и последнего — **замыкающего**. Нужный промежуток между ребятами показывает учитель.|Each circle has a small point showing which way the child faces. Find the **leader** at the front of the file and the **last person** at the back. The teacher shows how much space to leave.",
drill("Миша видит спину Оли. За Мишей стоит Ваня. Что это за строй?|Misha sees Olya’s back. Vanya stands behind Misha. What formation is this?","Колонна|Single file","Шеренга|A row","Дети стоят один за другим.|The children are one behind another.","Вспомни, где соседи по шеренге.|Think of where your neighbours are in a row."),
detail("Покажи на столе|Try it on a table","Поставь три игрушки в шеренгу и поверни каждую на месте в одну и ту же сторону на четверть оборота. Где у них теперь соседи?|Arrange three toys side by side. Turn each toy in place a quarter turn in the same direction. Where are their neighbours now?")
],
"Чтобы узнать строй, проверь, куда смотрят дети и где стоят их соседи.|Identify a formation by checking which way everyone faces and where their neighbours stand.",
[
one("Ребята стоят на одной прямой бок о бок и смотрят в одну сторону. Как называется строй?|Children stand side by side in a straight line, facing the same way. What is this formation called?","Шеренга|A row","Колонна по одному|Single file","Круг|A circle","В шеренге соседи по сторонам.|Neighbours are at your sides in a row."),
pairs("Найди место в колонне из пяти человек.|Match the positions in a file of five.",[["Направляющий|Leader","Первый|First"],["Замыкающий|Last person","Пятый|Fifth"],["В середине|In the middle","Третий|Third"]],"Считай от головы колонны.|Count from the front."),
value("Сколько детей стоят перед третьим в колонне из пяти?|How many children stand ahead of the third in a file of five?",2,"Это первый и второй.|The first and second children."),
one("Что показывают носики на кружках?|What do the points on the circles show?","Направление взгляда|Which way each child faces","Скорость бега|Running speed","Рост ребёнка|The child’s height","От направления зависит, где перед и где бок.|Direction tells you where the front and sides are."),
one("Кто стоит сразу за первым в колонне?|Who stands just behind the first child in single file?","Второй|The second","Третий|The third","Пятый|The fifth","Номера идут от первого по порядку.|The numbers go in order from the front.")
],["Шеренга|Row","Строй, в котором участники стоят рядом на одной линии.|A formation of people standing side by side in a line."]);

add("pe","activity-log",2,"Здоровье и основы","posture",68,
"Дневник своих наблюдений|Keeping an activity diary",
"В понедельник Даша попала мячом в цель трижды, а в среду четырежды. Значит ли это, что она стала точнее? Многое зависит от того, как она считала.|Dasha hit a target three times on Monday and four times on Wednesday. Has her aim improved? That depends on what she counted.",
[
"В дневнике наблюдений отметь дату, задание на уроке, условия, результат и своё впечатление. Чтобы сравнить меткость, нужно знать число попыток, расстояние и размер цели. Возьмём вымышленные записи с двух занятий под руководством учителя.|In an activity diary, record the date, class task, conditions, result and how it felt. To compare accuracy, record the number of tries, distance and target size. Here are imaginary entries from two supervised lessons.",
table(["День|Day","Условия|Conditions","Результат|Result","Впечатление|How it felt"],
 ["Понедельник|Monday","Та же линия и цель|Same line and target","3 из 5|3 out of 5","Было непривычно|It felt new"],
 ["Среда|Wednesday","Та же линия и цель|Same line and target","4 из 5|4 out of 5","Я меньше торопилась|I took more time"]),
"#Как прочитать запись|Reading an entry",
"На обоих уроках было по пять попыток. В среду попаданий на одно больше. Это сравнение двух результатов. Двух занятий мало, чтобы обещать такой же успех в следующий раз.|There were five tries each time. On Wednesday Dasha scored one more hit. That compares two results. Two lessons cannot tell us for certain what will happen next.",
chart("Посмотри, что именно сравниваем|Check what is being compared",[["Понедельник|Monday",3,"Из пяти попыток две мимо.|Two misses out of five tries."],["Среда|Wednesday",4,"Из пяти попыток одна мимо.|One miss out of five tries."]],"из 5|of 5"),
sort("Результат или впечатление?|Result or impression?",["Результат|Result","Впечатление|Impression"],[
 ["Три попадания|Three hits",0,"Это можно посчитать.|This can be counted."],
 ["Мне было легко|It felt easy",1,"Так можно описать своё ощущение.|This describes how someone felt."],
 ["Один промах|One miss",0,"Промах тоже можно посчитать.|A miss can be counted too."]]),
"Дневник помогает задать точный вопрос учителю. Например, «Я меньше спешила и попала чаще. Посмотрим ещё раз при тех же условиях?»|A diary can help you ask your teacher a clear question. For example, “I took my time and hit the target more often. Can we check again under the same conditions?”"
],
"Для сравнения сохраняй условия и число попыток. Результат и собственные ощущения записывай по отдельности.|Keep conditions and number of tries the same for a comparison. Record the result separately from how it felt.",
[
one("Зачем Даша записала «из пяти»?|Why did Dasha record “out of five”?","Чтобы знать число попыток|To show the number of tries","Чтобы указать день недели|To show the day of the week","Чтобы указать размер мяча|To show the ball size","Число попаданий зависит и от количества попыток.|The number of hits depends partly on the number of tries."),
pairs("В какую графу попадёт запись?|Which column does each entry belong to?",[["Вторник|Tuesday","День|Day"],["Два из пяти|Two out of five","Результат|Result"],["Было трудно|It felt difficult","Впечатление|Impression"]],"Числа описывают результат, а слова об ощущениях — впечатление.|The count gives a result and the words about feelings give an impression."),
value("В среду на сколько больше попаданий?|How many more hits did Dasha score on Wednesday?",1,"4 − 3 = 1."),
two("Что в таблице было одинаковым?|Which things stayed the same in the table?","Место броска|Throwing position","Число попыток|Number of tries","Число попаданий|Number of hits","День недели|Day of the week","На обеих тренировках было по пять попыток с той же линии.|Both entries show five tries from the same line."),
one("Что можно сказать по двум записям?|What can the two entries show?","В среду было на один промах меньше|There was one fewer miss on Wednesday","Теперь промахов никогда не будет|Dasha will never miss again","Даша точно победит в соревновании|Dasha will definitely win a contest","Вывод касается только двух записанных занятий.|Our conclusion covers just these two lessons.")
],["Дневник наблюдений|Activity diary","Записи об условиях занятий, результатах и ощущениях.|A record of activity conditions, results and feelings."]);

add("pe","relay",2,"Виды спорта","outdoor-games",28,
"Эстафета и передача очереди|Relay races and taking turns",
"В одном забеге все соперники стартуют по сигналу. В другой игре Саша ждёт, пока к нему придёт напарница с мячом. Почему ему пока нельзя начинать?|In one race all the competitors start at a signal. In another game Sasha waits for his teammate to arrive with a ball. Why can’t he start yet?",
[
video("real_soc_race","Участники городского забега бегут по одной улице. Видно ли здесь, что один бегун передаёт очередь другому? Объясни, чего не хватает для вывода об эстафете.|Runners share a city street. Can you see one runner handing over to another? What evidence would you need to call this a relay?"),
"В **эстафете** команда разделяет задание на участки — этапы. Когда один участник заканчивает свой этап, он передаёт очередь следующему по правилам игры. Например, в школьной эстафете по условию можно передавать мяч.|In a **relay** a team shares a task by dividing it into stages called legs. At the end of one leg a teammate takes over according to the rules. A school relay might use a ball to mark this handover.",
"#Настольная эстафета|A tabletop relay",
"Положим на стол карточки с именами. По нашему правилу фишка-мяч переходит от первого участника ко второму, затем к третьему. Третий завершает игру. В зале правила, границы участка и сигналы определяет учитель.|Imagine name cards on a table. In our game a ball token goes from the first child to the second, then to the third. The third child finishes. In the gym the teacher sets the rules, boundaries and signals.",
model("Передвинь фишку по команде|Move the token along the team","Номер этапа|Leg number",1,3,1,(n,t)=>{
 const names=["Оля|Olya","Саша|Sasha","Вера|Vera"];
 const team=names.map((a,i)=>'<rect x="'+(16+i*209)+'" y="12" width="188" height="131" rx="18" fill="'+(n===i+1?"#c3dff7":"#e6e5ed")+'"/><text x="'+(110+i*209)+'" y="116" fill="#222638" text-anchor="middle" font-size="24">'+t(a)+'</text>').join("");
 return [svg(team+'<circle cx="'+(110+(n-1)*209)+'" cy="58" r="26" fill="#db692f"/>'),t(names[n-1])+" · "+t("Передач уже было|Handovers so far")+" "+(n-1)];
}),
drill("У Саши фишка. Какой этап наступит после его хода?|Sasha has the token. Whose turn follows his?","Этап Веры|Vera’s leg","Снова этап Оли|Olya’s leg again","Третья карточка принадлежит Вере.|Vera has the third card.","Следуй номерам по порядку.|Follow the numbers in order."),
"Обрати внимание, между тремя этапами только две передачи. После последнего этапа уже некому передавать очередь.|Notice there are only two handovers between three legs. Nobody takes over after the last leg."
],
"В эстафете результат общий, а порядок действий заранее определён. Посчитай переходы между этапами.|A relay has a shared result and an agreed order. Count the handovers between legs.",
[
value("Сколько передач между тремя участниками нашей игры?|How many handovers are there among our three players?",2,"Оля передаёт Саше, Саша — Вере.|Olya hands over to Sasha and Sasha to Vera."),
pairs("Саша получает фишку от Оли и передаёт Вере. Найди этап каждого.|Sasha gets the token from Olya and passes it to Vera. Match each player to a leg.",[["Оля|Olya","Первый|First"],["Саша|Sasha","Второй|Second"],["Вера|Vera","Третий|Third"]],"Фишка идёт от Оли к Вере через Сашу.|The token goes from Olya to Sasha to Vera."),
one("Что такое этап эстафеты?|What is a leg of a relay?","Часть общего задания|Part of the team task","Все соревнования за год|All competitions in a year","Число зрителей|The audience size","Каждый выполняет свою часть.|Each participant completes one part."),
order("Расположи события игры с фишкой.|Order the events in the token game.",["Оля начинает|Olya starts","Саша получает фишку|Sasha receives the token","Вера получает фишку|Vera receives the token","Вера завершает игру|Vera finishes the game"],"Очередь передают после своего этапа.|The next teammate takes over after each leg."),
value("У четырёх участников по одному этапу. Сколько переходов от одного к другому?|Four children take one leg each. How many times does the turn pass to someone else?",3,"Между четырьмя соседними карточками три промежутка.|There are three gaps between four cards.")
],["Этап эстафеты|Relay leg","Часть командной эстафеты, которую выполняет участник.|The part of a relay completed by one participant."]);

add("pe","roles",4,"Виды спорта","ball-tech",31,
"Честная игра и судейский лист|Fair play and a score sheet",
"Две команды по очереди собирали фишки в корзины. Одна принесла семь, вторая шесть. Можно ли уже назвать победителя? Прочитаем условие до конца.|Two teams took turns collecting counters in baskets. One brought seven and the other six. Can we name the winner yet? Let’s read the whole rule.",
[
"На классном турнире **организатор** заранее объясняет правила и готовит место вместе с учителем. **Капитан** согласует очередь в команде. **Участник** выполняет задание. **Судья** наблюдает и применяет одно правило к обеим командам.|At a class tournament the **organiser** explains the rules in advance and helps the teacher prepare the space. The **captain** agrees the order with the team. A **player** carries out the task. The **referee** watches and applies the same rule to both teams.",
photo("higher_7488","Стадион с беговыми дорожками. Назови две задачи организатора школьной игры до выхода участников.|An athletics stadium. Name two things the organiser of a school game should do before the players arrive."),
"#Условие нашей игры|Our game rule",
"Одно очко даёт только синяя фишка. Жёлтая очков не приносит. При равном счёте объявляем ничью. Судья записывает отдельно число синих и жёлтых фишек.|Each blue counter earns one point. Yellow counters earn no points. Equal scores mean a draw. The referee records blue and yellow counters separately.",
table(["Команда|Team","Синие|Blue","Жёлтые|Yellow","Очки|Points"],["Лисы|Foxes","5","2","5"],["Совы|Owls","6","0","6"]),
"У Лис больше фишек, но только пять зачётных. Совы выигрывают со счётом 6:5. Если Лисы сомневаются, можно спокойно попросить судью сверить цвета и записи.|The Foxes have more counters, but only five score points. The Owls win 6–5. If the Foxes are unsure, they can calmly ask the referee to check the colours against the sheet.",
sort("Чья задача?|Whose job is it?",["Капитан|Captain","Судья|Referee","Организатор|Organiser"],[
 ["Сверить очки по правилу|Check the score against the rules",1,"Судья применяет одно правило для всех.|The referee uses one rule for everyone."],
 ["Согласовать очередь внутри команды|Agree the order within a team",0,"Капитан обсуждает порядок с командой.|The captain discusses the order with the team."],
 ["До игры объяснить условия обеим командам|Explain the rules to both teams beforehand",2,"В нашем турнире это задача организатора.|At our tournament the organiser does this."]])
],
"Договоритесь об условиях до старта. Проверяйте результат по записи и применяйте одинаковые правила для всех.|Agree the rules before the start. Check the record and apply the same rules to everyone.",
[
one("Что приносит очко в нашей игре?|What earns a point in our game?","Синяя фишка|A blue counter","Любая фишка|Any counter","Жёлтая фишка|A yellow counter","Учитываем только синие фишки.|Only blue counters score."),
pairs("Сопоставь роль и обязанность в нашем турнире.|Match each role to its job in our tournament.",[["Судья|Referee","Проверяет счёт|Checks the score"],["Капитан|Captain","Согласует очередь|Agrees the order"],["Организатор|Organiser","Готовит место с учителем|Prepares the space with the teacher"]],"Разделение задач помогает проводить игру по общим правилам.|Sharing jobs helps everyone follow the same rules."),
value("Команда принесла 8 фишек, из них 3 жёлтые, остальные синие. Сколько очков?|A team collected 8 counters. Three are yellow and the rest blue. How many points?",5,"8 − 3 = 5."),
one("Синих фишек поровну, а жёлтых у Лис больше. Кто выиграл?|Blue counters are equal. The Foxes have more yellow ones. Who wins?","Ничья|It is a draw","Лисы|Foxes","Совы|Owls","Жёлтые фишки счёт не меняют.|Yellow counters do not affect the score."),
two("Как поступить при спорном результате?|How can you handle a disputed result?","Спокойно попросить проверить запись|Calmly ask to check the record","Свериться с объявленным правилом|Check the announced rule","Тайно заменить фишки|Secretly swap counters","Изменить правило после игры только для одной команды|Change the rule afterwards for just one team","Проверка опирается на правило и наблюдения.|Check the rule against what was observed.")
],["Судейский лист|Score sheet","Запись наблюдений и результата соревнования.|A record of observations and scores in a contest."]);

add("pe","route-card",4,"Виды спорта","<olympics",31,
"Маршрут на плане для туристической игры|Planning a route for an orienteering game",
"На плане школьного двора отмечены три контрольные точки. Команда получила карточку со стрелками. Проверим маршрут на экране до начала игры.|Three checkpoints are marked on a schoolyard plan. Your team has a card with directions. Test the route on screen before the game.",
[
"На учебном плане стрелка с буквой С показывает север. Если он сверху, восток будет справа, запад слева, юг внизу. Одна клетка здесь обозначает условный отрезок пути. По компасу взрослый помогает сопоставить направления на плане с направлениями на площадке.|On this plan the arrow marked N points north. With north at the top, east is right, west is left and south is down. Each square marks one unit of distance. An adult can use a compass to help match the plan to the schoolyard.",
"#Карточка команды|Team route card",
"Старт в точке 0. Пройди по схеме три клетки на восток, две на север и одну на запад. Передвигай указатель и проверяй, что на каждом повороте ты начинаешь считать с последней точки.|Start at point 0. On the plan, go three squares east, two north and one west. Move the marker and check that at each turn you count from the last point.",
model("Контрольные точки|Checkpoints","Точка|Point",0,3,0,(n,t)=>{
 const points=[[170,181],[386,181],[386,37],[314,37]];
 const grid=Array.from({length:6},(_,i)=>'<path d="M'+(98+i*72)+' 37v144"/>').join("");
 const dots=points.map(([x,y],i)=>'<circle cx="'+x+'" cy="'+y+'" r="18" fill="'+(n===i?"#b5452e":"#284671")+'"/><text x="'+x+'" y="'+(y+7)+'" text-anchor="middle" fill="#fff" font-size="21">'+i+'</text>').join("");
 return [svg('<rect width="640" height="218" fill="#f3f4ea"/><g stroke="#b3baa7" stroke-width="2" fill="none">'+grid+'<path d="M98 37H458M98 109H458M98 181H458"/></g><polyline fill="none" stroke="#be542f" stroke-width="5" points="'+points.slice(0,n+1).join(" ")+'"/>'+dots+'<path d="M548 160V65L536 83H560L548 65" stroke="#23466d" fill="#23466d" stroke-width="4"/><text x="548" y="52" text-anchor="middle" fill="#23466d" font-size="28">'+t("С|N")+'</text>',218),t(["Начало пути.|Start.","Три клетки вправо.|Three squares right.","Две клетки вверх.|Two squares up.","Одна клетка влево. Всего 3 + 2 + 1 = 6 клеток.|One square left. Total distance 3 + 2 + 1 = 6 squares."][n])];
}),
"Конечная точка ближе к старту, чем кажется по длине пути. От старта она на две клетки восточнее и на две севернее. При подсчёте пройденного пути учитывай каждый отрезок, даже если на нём приходится идти обратно.|The finish is closer to the start than the full route suggests. It is two squares east and two north of the start. Count every leg when measuring the route, even when you double back.",
drill("От точки 2 куда ведёт последний отрезок?|Which way is the final leg from point 2?","На запад|West","На восток|East","На этом плане запад слева.|West is to the left on this plan.","Посмотри, с какой стороны от 2 находится 3.|Find which side of 2 the point 3 is on."),
"Эта схема придумана для разбора на экране. На местности оставайся с группой в границах площадки, которые показал учитель.|This is an imaginary plan for practice on screen. Outdoors, stay with the group inside the area marked by the teacher."
],
"Сверяй каждое направление со стрелкой севера. Путь состоит из всех отрезков между точками.|Check each direction against the north arrow. The route includes all the legs between checkpoints.",
[
one("Что показывает стрелка севера на этом плане?|Where does the north arrow point on this plan?","Вверх|Up","Вниз|Down","Вправо|Right","Буква у наконечника подтверждает направление.|The letter at the tip confirms the direction."),
pairs("Север сверху. Иди 0 → 1 вправо, 1 → 2 вверх, 2 → 3 влево. Назови направления.|North is up. Go right from 0 to 1, up from 1 to 2 and left from 2 to 3. Name the directions.",[["0 → 1","Восток|East"],["1 → 2","Север|North"],["2 → 3","Запад|West"]],"На этом плане вправо — восток, вверх — север и влево — запад.|On this plan right is east, up is north and left is west."),
value("Маршрут состоит из трёх отрезков в 3, 2 и 1 клетку. Сколько клеток составляет весь путь?|The route has legs of 3, 2 and 1 squares. How many squares long is the whole route?",6,"3 + 2 + 1 = 6."),
one("Откуда считать клетки второго отрезка?|Where do you start counting the second leg?","От точки 1|From point 1","Заново от старта|From the start again","От конца всего пути|From the finish","Начало каждого следующего отрезка совпадает с концом предыдущего.|Each leg starts where the previous one ends."),
value("Путь идёт на 3 клетки к востоку, 2 к северу и 1 к западу. На сколько клеток восточнее старта финиш?|Travel 3 squares east, 2 north and 1 west. How many squares east of the start is the finish?",2,"Три на восток и одна обратно на запад. 3 − 1 = 2.|Three east and one back west. 3 − 1 = 2.")
],["Контрольная точка|Checkpoint","Место на маршруте, которое нужно найти и отметить.|A place on a route to locate and record."]);

add("russian14","zero-ending",3,"Слово: состав и части речи","s25-expanded",17,
"Когда у слова нулевое окончание|When a word has a zero ending",
"На столе лежали карандаш и пальто куклы. В слове «карандаш» последняя буква согласная, а в слове «пальто» гласная. Можно ли по последней букве сразу найти окончание?|A pencil and a doll’s coat lie on a table. Карандаш ends in a consonant letter and пальто in a vowel letter. Can you find the ending just by looking at the last letter?",
[
"Сравни «лежит карандаш» и «нет карандаша». Предмет тот же, изменилась форма слова. Окончание показывает, как слово связано с другими словами. Часть изменяемого существительного без окончания называют основой.|Compare лежит карандаш (there is a pencil) and нет карандаша (there is no pencil). The object is the same, but the form changes. The ending shows a word’s relationship to other words. The part of a declinable noun left when you remove its ending is the stem.",
table(["Проверка|Test","Карандаш|Pencil","Пальто|Coat"],["Есть что?|What is here?","карандаш","пальто"],["Нет чего?|What is missing?","карандаша","пальто"],["Рад чему?|Pleased with what?","карандашу","пальто"]),
"В слове **карандаш** окончание не произносится и не пишется, но в других формах появляются -а, -у. Такое окончание называют нулевым и в схеме обозначают пустым окошком □. В тетради при обычном письме окошко не нужно.|In **карандаш**, no ending is heard or written. Other forms have -а or -у. This ending is called a zero ending and marked with an empty box □ in word analysis. Do not write the box in ordinary text.",
"Слово **пальто** в этих сочетаниях не меняется. В школьном разборе у такого неизменяемого слова окончания нет. Буква о относится к основе. Сравни ещё две цепочки.|**Пальто** stays unchanged in these phrases. In school analysis this indeclinable word has no ending. The letter о belongs to the stem. Compare two more sets.",
tabs(["Дом|House","дом□, дома, дому. Слово меняется. В форме «дом» нулевое окончание.|дом□, дома, дому. The word changes form. Дом has a zero ending."],["Кино|Cinema","Вижу кино, говорю о кино, иду в кино. Буква о остаётся частью основы.|Вижу кино, говорю о кино, иду в кино. The letter о stays part of the stem."]),
sort("Разбери выделенную форму|Analyse the form in capitals",["Нулевое окончание|Zero ending","Написанное окончание|Written ending","Нет окончания|No ending"],[
["СТОЛ, стола, столу",0,"В других формах появляются окончания.|Other forms have visible endings."],["ГОРА́, нет горы́, к горе́",1,"Окончание -а сменяется другими.|The ending -а alternates with others."],["ПАЛЬТО, нет пальто, в пальто",2,"Это неизменяемое слово.|The word is indeclinable."]])
],
"Сравни формы одного слова. У изменяемого слова окончание может быть нулевым. У несклоняемого «пальто» окончания нет.|Compare forms of the same word. A word that changes form may have a zero ending. Indeclinable пальто has no ending.",
[
one("Что сделать сначала, чтобы найти окончание?|What is the first step in finding an ending?","Изменить форму слова|Change the form of the word","Всегда убрать последнюю букву|Always remove the last letter","Всегда убрать первую букву|Always remove the first letter","Сравнение форм показывает изменяемую часть.|Compare forms to see what changes."),
pairs("В разборах «стол, стола, пальто» найди вид окончания.|Identify the endings in стол, стола and пальто.",[["стол","Нулевое|Zero"],["стола","Написано -а|Written -а"],["пальто","Окончания нет|No ending"]],"Стол изменяется, пальто не склоняется.|Стол changes form. Пальто is indeclinable."),
two("Какие две формы имеют нулевое окончание?|Which two forms have a zero ending?","дом","карандаш","карандашу","кино","Сравни «дома» и «карандаша». У слова «кино» окончания нет.|Compare дома and карандаша. Кино has no ending."),
one("В слове «пальто» буква о входит…|In пальто, which part includes о?","В основу|Stem","В окончание -о|Ending -о","В приставку|Prefix","Сравни «нет пальто», «в пальто».|Compare нет пальто and в пальто."),
one("Какое окончание написано у формы «дому»?|Which ending is written in дому?","-у","-му","-ом","Сравни «дом», «дома», «дому». Сохраняется основа дом-.|Compare дом, дома and дому. The stem дом- stays the same.")
],["Нулевое окончание|Zero ending","Окончание, не выраженное буквами или звуками в данной форме изменяемого слова.|An ending with no written or spoken form in a particular form of an inflected word."],
[["Грамота. Окончание|Gramota. Endings","https://gramota.ru/biblioteka/spravochniki/russkij-yazyk-kratkij-teoreticheskij-kurs-dlya-shkolnikov/okonchanie"]]);

add("russian14","case-endings",4,"Части речи: подробно","adj14",23,
"К речке или от речки. Проверяем окончание|К речке or от речки? Checking noun endings",
"Сравни «Я у речки» и «Я иду к речке». Почему окончания звучат похоже, а на письме отличаются?|In Я у речки and Я иду к речке, the ends of the same noun sound very similar. Why do the spellings differ?",
[
"Будем работать с существительными первого склонения на -а в единственном числе. В слове «речка» последний слог без ударения. Возьмём слово того же склонения с ударными окончаниями — «река́». Поставим его в тот же падеж.|We will use singular first-declension nouns ending in -а. The last syllable of речка is unstressed. Choose a first-declension noun with stressed endings, река́. Put it in the same grammatical case.",
table(["Вопрос|Question","Падеж|Case","Слышу под ударением|Stressed model","Пишу|Spelling"],["У чего?|By what?","Родительный|Genitive","у реки́","у речки"],["К чему?|Towards what?","Дательный|Dative","к реке́","к речке"],["О чём?|About what?","Предложный|Prepositional","о реке́","о речке"]),
"В этих фразах предлоги помогают задать вопрос. У речки — родительный, окончание -и. К речке и о речке — разные падежи, а буква одна, е. По одной букве нельзя надёжно назвать падеж.|In these phrases prepositions guide the question. У речки uses the genitive with -и. К речке and о речке use different cases but both end in е. A letter alone cannot reliably identify the case.",
path("Выбери букву в «подошли к опушк…».|Choose the missing letter in подошли к опушк….",[["Начальная форма|Dictionary form","Опушка. Первое склонение, на -а.|Опушка. First declension with -а."],["Вопрос|Question","Подошли к чему? Дательный падеж.|Подошли к чему? The dative case."],["Проверка|Check","К реке́, значит, к опушке.|К реке́ gives к опушке."]]),
drill("Лист упал с верхушк… дерева. Какая буква в конце?|Лист упал с верхушк… дерева. Which letter is missing?","и","е","С чего? С реки́, с верхушки. Это родительный падеж.|С чего? С реки́, с верхушки. This is the genitive.","Предлог с здесь означает «откуда». Проверь форму вопросом «с чего?».|С here means “from”. Check the question с чего?"),
"Сравни последние буквы основы. В «речка», «опушка» и «река» перед -а стоит к. В родительном падеже после к пишем -и, например «у реки́», «у речки». А у слова «стена» другое окончание в этом падеже — «у стены́». Проверяй, подходит ли слово для сравнения.|Compare the last letters of the stems. Речка, опушка and река all have к before -а. In the genitive, write -и after к, as in у реки́ and у речки. Стена takes a different genitive ending, у стены́. Make sure your model word has the right pattern."
],
"Определи начальную форму, склонение и падеж. Для проверки выбери слово того же склонения с подходящим ударным окончанием.|Find the dictionary form, declension and case. Check against a noun of the same declension with a suitable stressed ending.",
[
one("Как написать «подойти к речк…»?|Complete подойти к речк….","к речке","к речки","к речка","К чему? К реке́, к речке.|К чему? К реке́, к речке."),
pairs("Подбери падеж существительного к фразе.|Match the noun in each phrase to its case.",[["у речки","Родительный падеж|Genitive case"],["к речке","Дательный падеж|Dative case"],["о речке","Предложный падеж|Prepositional case"]],"Поставь вопросы «у чего?», «к чему?», «о чём?».|Ask у чего?, к чему? and о чём?"),
two("Где пишется окончание -е?|Which two phrases take -е?","к опушк…","об опушк…","с опушк… леса","у опушк…","Дательный и предложный падежи дают -е в этих словах.|These dative and prepositional forms take -е."),
one("Найди проверку для «у речки».|Which phrase checks the ending in у речки?","у реки́","к реке́","о реке́","Сохрани предлог у и родительный падеж.|Keep the preposition у and the genitive case."),
one("Можно ли только по букве е отличить «к речке» от «о речке» по падежу?|Can е alone distinguish the cases of к речке and о речке?","Нет, нужны вопросы и связь со словами|No, use questions and context","Да, е всегда указывает только на дательный|Yes, е always marks the dative","Да, е всегда указывает только на предложный|Yes, е always marks the prepositional","Совпадение окончаний не означает совпадения падежей.|Identical endings can mark different cases.")
],["Падежное окончание|Case ending","Окончание, которое вместе с другими признаками помогает выразить падеж слова.|An ending that helps mark a word’s grammatical case along with other clues."],
[["Грамота. Безударные окончания существительных|Gramota. Unstressed noun endings","https://gramota.ru/uchebnik/pravila/pravopisanie-bezudarnykh-okonchaniy-imen-sushchestvitelnykh"]]);

add("math14","elapsed",2,"Уравнения, деньги, время и логика","<s25-enumeration",11,
"Сколько времени прошло. Переходим через час|Elapsed time. Crossing the hour",
"Вышли в 9 ч 45 мин и вернулись в 10 ч 20 мин. Почему время в минутах на втором циферблате меньше, хотя домой пришли позже?|You set off at 9:45 and return at 10:20. Why is the minute number smaller at the end even though you get home later?",
[
"Показание часов сообщает, какой сейчас момент. Продолжительность показывает, сколько времени прошло между двумя моментами. В одном часе 60 минут. После 9 ч 59 мин наступает 10 ч 00 мин.|A clock reading tells you the time at one moment. Duration tells you how much time passes between two moments. One hour has 60 minutes. After 9:59 comes 10:00.",
"На циферблате длинная, минутная стрелка за пять минут переходит от одной числовой отметки к следующей. Короткая, часовая стрелка движется постепенно. К 9 ч 45 мин она уже ближе к десяти, хотя десятый час ещё не закончился.|The long minute hand takes five minutes to move from one numbered mark to the next. The shorter hour hand moves gradually. At 9:45 it is already closer to 10, though it is still before ten.",
model("Начни в 9 ч 45 мин. Найди момент возвращения|Start at 9:45. Find the return time","Прошло минут|Minutes elapsed",0,45,35,(n,t)=>{
const time=585+n,hr=Math.floor(time/60),min=time%60,angle=k=>Math.PI*k/30;
const X=(k,r)=>150+r*Math.sin(angle(k)), Y=(k,r)=>142-r*Math.cos(angle(k));
const face=Array.from({length:60},(_,i)=>'<path d="M'+X(i,122)+' '+Y(i,122)+'L'+X(i,i%5?117:111)+' '+Y(i,i%5?117:111)+'" stroke="#505a77" stroke-width="'+(i%5?1.5:3.5)+'"/>'+(i%5?'':'<text x="'+X(i,93)+'" y="'+(Y(i,93)+7)+'" text-anchor="middle" fill="#24354a" font-size="21">'+(i===0?12:i/5)+'</text>')).join("");
const hand=(p,r,w,c)=>'<path d="M150 142 L'+X(p,r)+' '+Y(p,r)+'" stroke="'+c+'" stroke-linecap="round" stroke-width="'+w+'"/>';
const stamp=hr+':'+String(min).padStart(2,'0');
return [svg('<circle cx="150" cy="142" r="127" fill="white" stroke="#33466b" stroke-width="4"/>'+face+hand(time/12,54,10,'#245677')+hand(min,75,6,'#ad4528')+'<circle cx="150" cy="142" r="8" fill="#323850"/><text x="458" y="158" fill="#244463" font-size="60" text-anchor="middle">'+stamp+'</text>',285),t("От 9:45 до |From 9:45 to ")+stamp+t(" прошло минут · | · Minutes elapsed · ")+n];}),
path("От 9:45 до 10:20|From 9:45 to 10:20",[["До полного часа|To the hour","60 − 45 = 15 минут до 10:00.|60 − 45 = 15 minutes until 10:00."],["После полного часа|Past the hour","От 10:00 до 10:20 ещё 20 минут.|Another 20 minutes pass between 10:00 and 10:20."],["Вместе|Total","15 + 20 = 35 минут. Проверь ползунком.|15 + 20 = 35 minutes. Check with the slider."]]),
drill("Мультфильм начался в 11:50 утра и шёл 15 минут. Когда он закончился?|A cartoon starts at 11:50 am and lasts 15 minutes. When does it end?","12:05","12:15","За 10 минут дойдём до полудня, останется ещё 5.|Ten minutes bring us to noon, leaving five more.","Сначала дойди до 12:00. Сколько минут уже прошло?|Get to 12:00 first. How many minutes have elapsed?")
],
"Если перешли через одну часовую отметку, сложи минуты до неё и после неё. Если между началом и концом есть ещё полные часы, прибавь по 60 минут за каждый.|When the interval crosses one hour mark, add the minutes before and after that mark. Include 60 more minutes for each further full hour in between.",
[
value("Сколько минут от 8:50 до 9:00?|How many minutes pass from 8:50 to 9:00?",10,"60 − 50 = 10."),
pairs("Подбери длительность утренней прогулки в минутах.|Match each morning walk to its length in minutes.",[["8:55 → 9:05","10"],["8:40 → 9:00","20"],["8:45 → 9:15","30"]],"Прибавь к минутам до девяти минуты после девяти.|Add the minutes before nine to those after nine."),
one("После 7:59 через минуту наступит…|One minute after 7:59 is…","8:00","7:60","8:59","Каждые 60 минут начинается новый час.|The next hour starts after 60 minutes."),
value("Сколько минут между 10:35 и 11:10?|How many minutes pass from 10:35 to 11:10?",35,"60 − 35 = 25. 25 + 10 = 35."),
one("Урок начался в 9:40 и длился 30 минут. Когда закончился?|A lesson starts at 9:40 and lasts 30 minutes. When does it end?","10:10","10:30","9:70","20 минут до 10:00 и ещё 10 минут.|20 minutes until 10:00, then 10 more.")
],["Продолжительность|Duration","Промежуток времени от начала события до его окончания.|The time that passes between the beginning and the end of an event."]);

add("math14","tile-area",3,"Величины","area-units",12,
"Площадь фигуры из двух прямоугольников|The area of a shape made from two rectangles",
"На листе в клетку нарисовали фигуру в форме буквы Г. Сможешь найти её площадь, если знаешь только правило для прямоугольника?|On squared paper, draw a horizontal strip with a vertical leg below its left end. Can you find its area using only the rectangle rule?",
[
"Сторона клетки на плане обозначает 1 см, поэтому клетка изображает 1 см². Чтобы найти площадь прямоугольника, умножь число клеток в ряду на число рядов. Складывать площади можно, когда они выражены в одних и тех же единицах.|On this plan a grid step represents 1 cm, so a square represents 1 cm². To find the rectangle’s area, multiply the squares per row by the number of rows. Express all areas in the same unit before adding.",
"Разделим фигуру на прямоугольники без наложения. В верхней полосе два ряда по восемь клеток. Снизу слева к ней прилегают ещё три ряда, каждый по три клетки. Площади прямоугольников равны 8 × 2 = 16 см² и 3 × 3 = 9 см².|Split the shape into rectangles without overlap. Two rows of eight squares form the top strip. Three more rows of three squares join it underneath on the left. The two areas are 8 × 2 = 16 cm² and 3 × 3 = 9 cm².",
model("Измени ширину нижней части|Change the width of the lower part","Клеток в нижнем ряду|Squares per lower row",1,8,3,(n,t)=>{
let grid='';
for(let row=0;row<5;row++)for(let col=0;col<8;col++)grid+='<rect x="'+(80+60*col)+'" y="'+(12+60*row)+'" width="60" height="60" fill="'+(row<2?'#6599d4':col<n?'#69b69c':'#f7f5ea')+'" stroke="#354d69" stroke-width="1.5"/>';
return [svg(grid,325),'16 + '+n+' × 3 = '+(16+n*3)+t(" см²| cm²")];}),
"Другой способ — дополнить фигуру до большого прямоугольника 8 × 5. При ширине нижней части 3 см справа не хватает прямоугольника со сторонами 5 см и 3 см. Значит, 40 − 15 = 25 см². Оба способа дали тот же результат, что и 16 + 9.|A second method is to complete the 8 × 5 rectangle. When the bottom is 3 cm wide, the missing rectangle on the right is 5 cm by 3 cm. So 40 − 15 = 25 cm². Both methods agree with 16 + 9.",
drill("Если нижняя часть станет шире на 1 клетку во всех трёх рядах, на сколько вырастет площадь?|If each of the three lower rows grows one square wider, how much area is added?","3 см²|3 cm²","1 см²|1 cm²","Добавится столбец из трёх клеток.|A column of three squares is added.","Проверь, сколько рядов стало шире.|Count how many rows became wider.")
],
"Можно складывать площади частей без наложения или вычитать площадь недостающей части из площади целого прямоугольника.|Add the areas of non-overlapping parts or subtract the missing part from a full rectangle.",
[
value("Прямоугольник 6 см на 4 см. Найди площадь в см².|A rectangle is 6 cm by 4 cm. Find the area in cm².",24,"6 × 4 = 24."),
pairs("Из прямоугольника площадью 40 см² вырезали кусок. Подбери оставшуюся площадь.|A piece is removed from a 40 cm² rectangle. Match it to the remaining area.",[["Вырезали 9 см²|Remove 9 cm²","31 см²|31 cm²"],["Вырезали 15 см²|Remove 15 cm²","25 см²|25 cm²"],["Вырезали 20 см²|Remove 20 cm²","20 см²|20 cm²"]],"Отнимай площадь удалённого куска от 40.|Subtract the removed area from 40."),
value("Две части по 12 и 8 см² не перекрываются. Чему равна общая площадь в см²?|Two non-overlapping parts have areas 12 and 8 cm². Total area in cm²?",20,"12 + 8 = 20."),
one("Почему при сложении площадей важно исключить наложение?|Why avoid overlap when adding areas?","Общую часть иначе посчитают дважды|The shared part would be counted twice","Иначе клетки перестанут быть квадратами|Squares would change shape","Иначе исчезнут все стороны|All edges would disappear","Каждая клетка фигуры должна учитываться один раз.|Count each square in the shape once."),
value("Закрасили верхнюю полосу из 16 клеток, а под ней ещё три ряда по 4 клетки. Сколько клеток закрашено всего?|You shade 16 squares in the top strip and three rows of 4 squares below it. How many squares have you shaded?",28,"16 + 4 × 3 = 28.")
],["Квадратный сантиметр|Square centimetre","Площадь квадрата со стороной 1 сантиметр.|The area of a square whose sides are each one centimetre long."]);

add("math14","capacity",4,"Величины","s25-tile-area",15,
"Вместимость. Задачи на полные сосуды и остаток|Capacity. Full containers and leftovers",
"Есть 17 литров воды и несколько пустых пятилитровых канистр. Сколько канистр получится наполнить доверху и сколько нужно, чтобы унести всю воду? У этих вопросов разные ответы.|You have 17 litres of water and several empty five-litre cans. How many can you fill completely? How many do you need to carry all the water? The questions have different answers.",
[
"**Вместимость** показывает, сколько жидкости помещается в сосуд. Если в десятилитровом ведре сейчас 6 литров воды, вместимость ведра не изменилась. В него можно долить ещё 10 − 6 = 4 литра.|**Capacity** tells you how much liquid a container can hold. A ten-litre bucket containing 6 litres still has a capacity of ten litres. It has room for 10 − 6 = 4 more litres.",
"Раздели 17 на 5 с остатком. Заполним три канистры, останутся 2 литра. Получается 17 = 5 × 3 + 2. Чтобы забрать все 17 литров, берём четвёртую канистру. В ней будет 2 литра воды и 3 литра свободного места.|Divide 17 by 5 with a remainder. Fill three cans, leaving 2 litres. This gives 17 = 5 × 3 + 2. To carry all 17 litres, take a fourth can. It will hold 2 litres of water with room for 3 more.",
model("Разлей воду в сосуды по 5 л|Fill five-litre containers","Всего литров|Total litres",0,25,17,(n,t)=>{
let gallery='';
for(let k=0;k<5;k++){
const x=36+k*118,v=Math.max(0,Math.min(5,n-k*5));
gallery+='<rect x="'+x+'" y="'+(146-v*25)+'" width="88" height="'+v*25+'" fill="#75b6d5"/><path d="M'+x+' 14v132h88V14" fill="none" stroke="#354763" stroke-width="4"/>';
for(let j=1;j<=5;j++)gallery+='<path d="M'+x+' '+(146-j*25)+'h16" stroke="#354763" stroke-width="2"/>';
gallery+='<text x="'+(x+44)+'" y="177" fill="#263859" font-size="23" text-anchor="middle">'+v+t(" л| L")+'</text>';
}
return [svg(gallery,196),t("Полных сосудов · |Full containers · ")+Math.floor(n/5)+t(". Минимум для всей воды · |. Minimum for all the water · ")+Math.ceil(n/5)];}),
drill("Для 20 л нужны четыре сосуда по 5 л. Нужен ли ещё один?|Four five-litre containers hold 20 L. Is another required?","Нет|No","Да|Yes","20 = 4 × 5. Остатка нет.|20 = 4 × 5. No remainder.","Проверь, останется ли вода после наполнения четырёх.|Check whether any water remains after filling four."),
"Остаток всегда меньше вместимости одного сосуда. Если получился остаток 5 л или больше, ещё один пятилитровый сосуд можно наполнить полностью.|The remainder must be smaller than one container’s capacity. If 5 L or more remain, you can fill another five-litre container completely."
],
"Для одинаковых сосудов целая часть частного показывает, сколько сосудов можно заполнить доверху. Если есть остаток и нужно забрать всё, прибавь один сосуд. Если остатка нет, частное уже даёт нужное количество.|For containers of the same size, the whole-number quotient counts how many you can fill. If there is a remainder and you want to carry everything, add one container. If the remainder is zero, the quotient already gives the number needed.",
[
value("В баке вместимостью 30 л находится 18 л. Сколько литров ещё поместится?|A 30 L tank holds 18 L. How many more litres will fit?",12,"30 − 18 = 12."),
pairs("Сосуды по 5 л. Подбери минимальное количество для всей воды.|Each container holds 5 L. Match each amount to the minimum number needed.",[["10 л|10 L","2 сосуда|2 containers"],["11 л|11 L","3 сосуда|3 containers"],["19 л|19 L","4 сосуда|4 containers"]],"При ненулевом остатке нужен дополнительный сосуд.|A non-zero remainder needs an extra container."),
value("Сколько трёхлитровых банок можно заполнить доверху из 14 л?|How many three-litre jars can be filled completely from 14 L?",4,"14 = 4 × 3 + 2."),
value("Сколько трёхлитровых банок нужно как минимум для всех 14 л?|What is the minimum number of three-litre jars for all 14 L?",5,"Четыре полные и ещё одна для 2 л.|Four full jars and one more for 2 L."),
one("Какой остаток возможен при делении целого числа литров на группы по 5 л?|Which remainder is possible when grouping whole litres into sets of 5 L?","4 л|4 L","5 л|5 L","6 л|6 L","Остаток меньше 5.|The remainder is less than 5.")
],["Вместимость|Capacity","Наибольшее количество жидкости, которое может вместить сосуд.|The greatest amount of liquid a container can hold."]);

add("okrmir","kinship",2,"Мы и наша Родина","<moscow14",8,
"Как читать родословную|Reading a family tree",
"На старой фотографии девочку зовут Лида, а рядом подпись «бабушка». Как ребёнок может быть бабушкой? Для ответа придётся узнать, когда сделан снимок и кто подписал альбом.|A young girl in an old photo is called Lida. The caption says “Grandma”. How can a child be a grandmother? Find out when the picture was taken and who wrote in the album.",
[
"**Родословная** показывает связи между поколениями семьи. В нашей условной схеме каждую линию читаем сверху вниз, от родителя к ребёнку. В других схемах направление бывает обратным. Всегда смотри на подписи.|A **family tree** shows connections between generations. In our example each line goes down from parent to child. Other diagrams can run in the opposite direction. Always check the labels.",
"Лида выросла, и у неё родилась дочь Аня. У Ани двое детей, Миша и Вера. Вера подписала детскую фотографию Лиды словом «бабушка». Оно говорит о родстве с Верой, а не о возрасте Лиды на снимке.|Lida grew up and had a daughter named Anya. Anya has two children, Misha and Vera. Vera wrote “Grandma” under Lida’s childhood photo. The caption describes her relationship to Vera, regardless of Lida’s age in the photo.",
model("Ветка вымышленной семьи|One branch of a fictional family","Номер поколения сверху|Generation from the top",1,3,2,(n,t)=>{
const dot=(x,y,j,s)=>'<rect x="'+(x-103)+'" y="'+(y-28)+'" width="206" height="56" rx="22" fill="'+(j===n?'#1d6e65':'#405777')+'"/><text x="'+x+'" y="'+(y+8)+'" font-size="25" text-anchor="middle" fill="#fff">'+s+'</text>';
return [svg('<path d="M320 58V205H163V253 M320 205H477V253" fill="none" stroke="#997141" stroke-width="5"/>'+dot(320,41,1,t("Лида|Lida"))+dot(320,133,2,t("Аня|Anya"))+dot(163,259,3,t("Миша|Misha"))+dot(477,259,3,t("Вера|Vera")),304),t(["","Лида — мама Ани и бабушка Миши и Веры.|Lida is Anya’s mother and Misha and Vera’s grandmother.","Аня — дочь Лиды и мама Миши и Веры.|Anya is Lida’s daughter and Misha and Vera’s mother.","У Миши и Веры общая мама Аня. Они брат и сестра.|Misha and Vera have the same mother, Anya. They are brother and sister."][n])];}),
drill("Миша и Вера могут быть разного возраста и относиться к одному поколению?|Can Misha and Vera be different ages and still belong to the same generation?","Да|Yes","Нет|No","Оба ребёнка Ани находятся на одном уровне схемы.|Both children of Anya are on the same level.","Поколение определено связями в семье. Одна дата рождения не требуется.|Family relationships define a generation. Sharing a birth date is unnecessary."),
"Схема показывает лишь часть семьи. Если имени в ней нет, мы не знаем, почему его не записали. Для тренировки можно придумать семью литературного героя. Настоящие имена и фотографии сообщать не нужно.|This diagram shows only part of the family. If a name is missing, we cannot tell why. You can practise with a fictional character’s family. You need not share real names or pictures."
],
"Сначала определи направление связей. Затем найди, кто чей ребёнок и какие поколения показаны.|Check the direction of the links. Then identify whose child each person is and which generations appear.",
[
one("Лида — мама Ани, Аня — мама Веры. Кем приходится Лида Вере?|Lida is Anya’s mother and Anya is Vera’s mother. How is Lida related to Vera?","Бабушкой|Grandmother","Сестрой|Sister","Дочерью|Daughter","Мама мамы — бабушка.|Your mother’s mother is your grandmother."),
pairs("Лида — мама Ани, Аня — мама Миши. Назови родство.|Lida is Anya’s mother and Anya is Misha’s mother. Match the relationships.",[["Лида для Миши|Lida to Misha","Бабушка|Grandmother"],["Аня для Лиды|Anya to Lida","Дочь|Daughter"],["Миша для Лиды|Misha to Lida","Внук|Grandson"]],"Вопрос всегда включает двоих. Проверь, от чьего лица отвечаешь.|A relationship involves two people. Check whose view you are taking."),
value("Бабушка, её дочь и двое детей дочери. Сколько поколений здесь названо?|A grandmother, her daughter and the daughter’s two children. How many generations are named?",3,"Двое детей относятся к одному поколению.|The two children share a generation."),
two("Что помогает понять подпись «бабушка» под детским снимком?|Which details help interpret “Grandma” under a childhood photograph?","Кто подписал альбом|Who wrote the caption","Когда сделан снимок|When the photo was taken","Цвет обложки альбома|The album cover colour","Цена бумажной закладки|The cost of a paper bookmark","Важны отношения между людьми и время.|Family relationships and time matter."),
one("Можно ли решить, что у человека нет других родственников, если на схеме только одна ветка?|Does a single branch prove a person has no other relatives?","Нет, схема может быть неполной|No, it may be incomplete","Да, всегда|Yes, always","Да, если схема цветная|Yes, if drawn in colour","Условная схема может показывать лишь часть связей.|A diagram may show only some relationships.")
],["Родословная|Family tree","Сведения о происхождении человека и связях между поколениями семьи.|A record of family origins and relationships across generations."]);

add("okrmir","tundra",4,"Земля и космос","s25-river",15,
"Тундра и тайга. Как сравнивать природные зоны|Tundra and taiga. Comparing natural zones",
"На двух снимках северных краёв зелёный покров. Но на одном видно далеко до самого горизонта, а на другом взгляд останавливают деревья. Почему одного цвета для описания природы мало?|Both northern landscapes look green. One offers a view far towards the horizon, while trees block the view in the other. Why does colour alone tell us so little?",
[
"Природная зона — большая территория со сходными условиями тепла и увлажнения, характерными почвами, растениями и животными. На равнинах России при движении с севера на юг меняется количество тепла. Сравним две зоны по одинаковым признакам.|A natural zone is a large region with similar temperature and moisture conditions and characteristic soils, plants and animals. Across the Russian plains, warmth varies from north to south. Compare two zones using the same features.",
photo("tundra","Тундра на севере Канады, в Юконе. Рассмотри низкий растительный покров. Где начинается склон? Видны ли кроны высоких деревьев?|Tundra in Yukon, northern Canada. Look at the low vegetation. Where does the slope begin? Can you see any tall tree crowns?"),
"В тундре лето короткое и прохладное. Распространены мхи, лишайники, травы и низкие кустарники. На многих участках под поверхностью долго сохраняется мёрзлый грунт. Низкорослые растения легче укрываются под снегом от ветра и холода.|Tundra summers are short and cool. Mosses, lichens, grasses and low shrubs are common. Frozen ground persists below the surface in many places. Snow can shelter low plants from wind and cold.",
photo("taiga","Тайга в Саянах. Рассмотри верхушки деревьев и сомкнутые участки леса. Для сравнения используй высоту растений и плотность крон.|Taiga in the Sayan Mountains. Look at the treetops and patches of continuous forest. Compare plant height and the closeness of tree crowns."),
"В тайге тепла летом хватает для леса. Многие деревья хвойные, например ель, сосна, лиственница. У большинства хвойных деревьев хвоя сохраняется зимой. Лиственница осенью сбрасывает хвою. При переходе от тундры к тайге встречается лесотундра, где открытые участки чередуются с редколесьем.|Taiga summers provide enough warmth for forests. Conifers such as spruce, pine and larch are common. Most conifers keep their needles in winter, but larch loses its needles in autumn. Forest tundra forms a transition of open areas and sparse woodland.",
sort("Выбери более подходящее описание|Choose the closest landscape",["Тундра|Tundra","Лесотундра|Forest tundra","Тайга|Taiga"],[
["Обширный хвойный лес|Extensive coniferous forest",2,"Сравни с деревьями на втором снимке.|Compare with the trees in the second photo."],["На севере простирается безлесная равнина с низкими кустарниками|Northern treeless plain with low shrubs",0,"Важны и место, и преобладание низкой растительности.|Both location and the dominance of low plants matter."],["Между тундрой и лесом чередуются редколесье и открытые участки|Sparse trees alternate with open ground between forest and tundra",1,"Это переходная зона.|This is the transition zone."]]),
"Вырубка в лесу тоже может выглядеть открытой. Поэтому для уверенного вывода сравни местоположение, климат, растительность вокруг и историю участка. Один вид растения редко даёт готовый ответ.|A clearing in a forest can also look open. Check the location, climate, surrounding vegetation and site history. A single plant species rarely gives a complete answer."
],
"Сравни условия и растительный покров по одним и тем же признакам. В тундре преобладает низкая растительность, тайга отличается обширными хвойными лесами.|Compare environmental conditions and plant cover with consistent criteria. Low vegetation dominates tundra, while taiga features extensive coniferous forests.",
[
one("Чем тайга обычно отличается от тундры?|What usually distinguishes taiga from tundra?","Обширными хвойными лесами|Extensive coniferous forests","Полным отсутствием растений|A complete lack of plants","Отсутствием зимы|A lack of winter","В тайге достаточно летнего тепла для роста деревьев.|Taiga summers allow forests to grow."),
pairs("Соедини северный ландшафт и характерное описание.|Match each northern landscape to its characteristic description.",[["Тундра|Tundra","Безлесные пространства с низкими растениями|Treeless expanses with low plants"],["Тайга|Taiga","Большие хвойные леса|Large coniferous forests"],["Лесотундра|Forest tundra","Переход от безлесной зоны к лесу|Transition from treeless land to forest"]],"Ориентируйся на растительность больших территорий.|Consider plant cover over large areas."),
one("Какое хвойное дерево сбрасывает хвою осенью?|Which conifer loses its needles in autumn?","Лиственница|Larch","Ель|Spruce","Сосна обыкновенная|Scots pine","Лиственница — пример листопадного хвойного дерева.|Larch is a deciduous conifer."),
two("Какие два признака полезны для сравнения природных зон?|Which two features help compare natural zones?","Условия летнего тепла|Summer warmth","Преобладающая растительность|Dominant vegetation","Рамка фотографии|Photo frame","Номер страницы в альбоме|Album page number","Оба признака характеризуют саму местность.|Both describe the place itself."),
order("Упорядочь три зоны от более северной к более южной на равнине России.|Order these zones from north to south on a Russian plain.",["Тундра|Tundra","Лесотундра|Forest tundra","Тайга|Taiga"],"Лесотундра расположена между тундрой и тайгой.|Forest tundra lies between tundra and taiga.")
],["Лесотундра|Forest tundra","Переходная зона между тундрой и лесом с чередованием редколесий и открытых пространств.|A transition between tundra and forest with sparse woodland and open areas."],
[["National Geographic. Тундра|National Geographic. Tundra","https://education.nationalgeographic.org/resource/tundra-biome/"],["National Geographic. Тайга|National Geographic. Taiga","https://education.nationalgeographic.org/resource/taiga/"],["Woodland Trust. Лиственница европейская|Woodland Trust. European larch","https://www.woodlandtrust.org.uk/trees-woods-and-wildlife/british-trees/a-z-of-british-trees/european-larch"]]);

add("literature14","turn",2,"Учимся читать и понимать","s25-annotation",13,
"Поступок героя. Как меняется ход рассказа|A character’s choice. How a story changes direction",
"В рассказе можно пересчитать все события, но всё равно не заметить самого важного. Попробуем найти момент, когда герой решает поступить иначе.|You might list everything that happens in a story and still miss its most important moment. Look for the point at which the character decides to act differently.",
[
"#Последнее место|The last seat",
"Прочитай маленький рассказ, написанный для этого урока. «У окна в автобусе было одно свободное место. Сева уже положил туда рюкзак. На остановке вошла девочка с большой коробкой. Коробка качнулась на повороте. Сева подхватил рюкзак и отступил в сторону. Девочка села и осторожно приоткрыла крышку. Из коробки выглянули два бумажных уха».|Read this story written for the lesson. “There was one empty window seat on the bus. Seva had put his bag on it. At a stop, a girl got on carrying a large box. The box wobbled as the bus turned. Seva picked up his bag and stepped aside. The girl sat down and gently lifted the lid. Two paper ears peeped out.”",
"**Поступок** — это действие, по которому мы можем судить о человеке. Поворот автобуса и движение коробки — события. А когда Сева освобождает место для девочки, мы видим и событие, и поступок героя.|An **action** here is a choice that can reveal something about a person. The bus turning and the box wobbling are events. When Seva frees the seat for the girl, we see both an event and a character’s choice.",
steps("Проверь связь событий|Trace the events",
["До выбора|Before the choice","На месте лежит рюкзак. Девочка стоит с коробкой.|The bag occupies the seat. The girl stands holding a box."],
["Выбор|Choice","Сева забирает рюкзак и отходит.|Seva picks up his bag and moves aside."],
["Последствие|Consequence","Девочка может сесть.|The girl can sit down."]),
sort("Где текст, а где догадка?|What is stated and what is inferred?",["Прямо сказано|Stated","Можно предположить|Possible inference"],[
["Сева поднял рюкзак|Seva picked up his bag",0,"Сверь со словами «подхватил рюкзак».|Check the sentence about picking up the bag."],["Он хотел помочь девочке|He wanted to help the girl",1,"Об этом говорит поступок. Мыслей Севы автор не назвал.|His action suggests this. The writer does not state his thoughts."],["В коробке была маска зайца|The box held a rabbit mask",1,"Видны только бумажные уши. Это могла быть и игрушка.|Only paper ears are visible. It could also be a toy."]]),
"Мысленно пропусти фразу «Сева подхватил рюкзак и отступил в сторону». Теперь непонятно, как девочка заняла место. Так можно проверить, какое событие связывает две части истории.|Mentally skip the sentence “Seva picked up his bag and stepped aside.” Now it is unclear how the girl could take the seat. This test can reveal which event links two parts of a story."
],
"Чтобы объяснить поступок, назови ситуацию до него, само действие и последствие. Подкрепи догадку словами из текста.|To explain a choice, identify what preceded it, the action and what followed. Support your interpretation with details from the text.",
[
one("Что позволило девочке сесть на место, занятое рюкзаком?|What enabled the girl to sit in the seat occupied by a bag?","Сева убрал рюкзак|Seva moved the bag","Автобус повернул|The bus turned","Девочка приоткрыла крышку|The girl lifted the lid","Сева освободил место.|Seva cleared the seat."),
pairs("В рассказе Сева освободил место для девочки. Определи роль каждого события.|Seva freed a seat for a girl. Match the events to their roles.",[["На месте лежит рюкзак|A bag occupies the seat","Исходная ситуация|Initial situation"],["Сева поднимает рюкзак|Seva picks up the bag","Поступок героя|Character’s choice"],["Девочка садится|The girl sits down","Последствие поступка|Consequence of the choice"]],"Проследи, что изменилось после решения Севы.|Track the change after Seva’s decision."),
one("«Из коробки выглянули два бумажных уха». Что следует из этих слов точно?|“Two paper ears peeped out.” What is certain?","Уши сделаны из бумаги|The ears are made of paper","Внутри живая белка|A live squirrel is inside","У коробки нет крышки|The box has no lid","Материал ушей назван прямо.|The material is stated."),
order("Расположи события рассказа от первого к последнему.|Put the story events in order.",["Девочка входит с коробкой|The girl gets on with a box","Коробка качается|The box wobbles","Сева освобождает место|Seva clears the seat","Девочка садится|The girl sits down"],"Сначала герой замечает ситуацию, затем действие меняет её.|The situation comes first, then an action changes it."),
one("Как показать, что Сева проявил внимание к другому человеку?|How can you show that Seva acted thoughtfully?","Описать, как он освободил место|Describe how he freed the seat","Назвать цвет автобуса, придуманный читателем|Invent a colour for the bus","Перечислить остановки своего маршрута|List the stops on your own route","Вывод о герое требует примера его поведения.|A claim about a character needs evidence from their behaviour.")
],["Поступок героя|A character’s action","Действие персонажа, которое может раскрыть его отношение к другим людям или событиям.|Something a character does that can reveal an attitude to people or events."]);

add("literature14","proverb",3,"Устное народное творчество","<bylina",14,
"Пословица. От короткой фразы к целой истории|Proverbs. From a short saying to a whole story",
"На уроке труда советуют «Семь раз отмерь, один раз отрежь». Потом тот же совет слышит редактор классной газеты. При чём здесь ножницы, если газета на экране?|In craft class someone says “Measure seven times, cut once”. Later the class newspaper editor hears the same advice. What do scissors have to do with a newspaper on a screen?",
[
"**Пословица** — короткое народное изречение, в котором выражена законченная мысль. У неё может быть и буквальный смысл, и более широкий совет. В русском изречении об измерении противопоставлены семь проверок и одно действие.|A **proverb** is a short traditional saying that expresses a complete idea. It can have a literal meaning and a broader lesson. The Russian proverb in our example contrasts seven checks with one action.",
"Портной проверяет длину ткани до того, как отрезать кусок. Короткий кусок трудно сделать длиннее. Редактор перед публикацией проверяет дату школьного праздника. В обоих случаях ошибка после действия обходится дороже, чем предварительная проверка.|A tailor checks the cloth before cutting it. A short piece is hard to make longer. An editor checks the date of the school fair before publication. In both situations it is harder to put the error right afterwards than to check beforehand.",
tabs(["Слова|Words","«Отмерь» и «отрежь» звучат как прямой совет одному человеку.|“Measure” and “cut” sound like direct advice to the listener."],["Числа|Numbers","Слова «семь раз» подчёркивают тщательность. Пословица не устанавливает число обязательных проверок.|“Seven times” emphasises care. The saying does not prescribe a compulsory number of checks."],["Ритм мысли|Pattern","Сначала проверь, затем действуй. Переставь части местами. Совет потеряет смысл, ведь ткань уже разрезана.|Check first, then act. Switch the order. The advice loses its point because the cloth has already been cut."]),
sort("Помогает ли эта история объяснить совет?|Does the story illustrate the advice?",["Да|Yes","Связи не видно|No clear link"],[
["Перед печатью афиши сверили день недели с календарём|Before printing a poster, the class checked the weekday against a calendar",0,"Проверка предшествует действию.|The check comes before the action."],["На полке стоят семь книг|Seven books stand on a shelf",1,"Совпало только число.|Only the number matches."],["Сначала разрезали ткань и только потом заметили ошибку|They cut the cloth first and only then noticed a mistake",0,"Здесь показано, что бывает, если совет забыть.|This shows what happens if the advice is ignored."]]),
"Попробуй придумать свой пример без линейки и ножниц. Назови решение, возможную ошибку и способ проверить себя заранее. Так можно отличить понимание мысли от простого совпадения слов.|Invent your own example without a ruler or scissors. Identify a decision, a possible mistake and a way to check in advance. This tests whether you understand the idea beyond the words."
],
"Сначала объясни прямой смысл пословицы. Затем найди другой случай, для которого подходит тот же совет.|Explain the literal meaning first. Then find a different situation where the same advice applies.",
[
one("В чём общий смысл слов «Семь раз отмерь, один раз отрежь»?|What is the general advice in “Measure seven times, cut once”?","Проверить решение перед важным действием|Check before taking an important step","Каждый раз считать ножницы|Count the scissors each time","Всегда отрезать семь кусков|Always cut seven pieces","Важен порядок проверки и действия.|The order of checking and acting matters."),
pairs("Соедини часть пословицы «Семь раз отмерь, один раз отрежь» с её ролью.|Match each part of “Measure seven times, cut once” to its role.",[["Семь раз|Seven times","Усиление совета|Emphasis on care"],["Отмерь|Measure","Проверка длины|Checking length"],["Отрежь|Cut","Действие после проверки|Action after checking"]],"Семь подчёркивает тщательность, глаголы показывают последовательность.|Seven emphasises care and the verbs show the sequence."),
two("К каким двум историям подходит совет сначала проверить?|Which two examples illustrate checking first?","Сверили дату до печати|Checked the date before printing","Проверили размеры перед раскроем|Checked dimensions before cutting","Увидели семь облаков|Saw seven clouds","На столе лежала линейка|A ruler lay on a desk","Важна связь между решением и предварительной проверкой.|Look for the link between a decision and a prior check."),
one("Нужно ли редактору по этой пословице проверить афишу ровно семь раз?|Does this proverb require the editor to check the poster exactly seven times?","Нет, число подчёркивает тщательность|No, the number emphasises care","Да, это правило арифметики|Yes, it is an arithmetic rule","Да, иначе афиша станет короче|Yes, or the poster will shrink","Речь идёт об образном совете.|The advice is figurative."),
order("Восстанови ход рассуждения о пословице.|Rebuild the reasoning about a proverb.",["Объяснить, что делают с тканью|Explain what happens to the cloth","Сформулировать общий совет|State the general advice","Проверить его на примере газеты|Try it on the newspaper example"],"Переходим от конкретного действия к общей мысли и её применению.|Move from a concrete action to the general idea and an application.")
],["Пословица|Proverb","Краткое народное изречение, выражающее законченную мысль.|A short traditional saying that expresses a complete thought."]);

add("art14","monument",4,"Искусство вокруг нас","design14",12,
"Читаем памятник. Фигура, постамент и рельеф|Reading a monument. Figure, pedestal and relief",
"В альбоме один памятник показан целиком, другой — только вблизи. На одном снимке хочется обойти фигуру, на другом взгляд движется вдоль полосы с изображениями. Что выбрал скульптор?|An album shows one monument in full and another in close-up. One view invites you to walk around a figure. The other guides your eye along a panel. Which forms did the sculptors choose?",
[
"Памятник ставят, чтобы сохранить память о людях или событиях. Большую объёмную фигуру часто поднимают на основание — **постамент**. Так силуэт становится виднее издалека. Надпись или изображение на основании можно рассмотреть ближе.|Monuments preserve the memory of people or events. A large three-dimensional figure often stands on a base called a **pedestal**. Its silhouette can then be easier to see from a distance. An inscription or picture on the base can be studied up close.",
photo("higher_265","Санкт-Петербург. Найди справа конную фигуру Петра I на каменном основании. Проследи линию от края камня к поднятым передним ногам коня.|St Petersburg. Find the equestrian figure of Peter I on its stone base at the right. Trace the line from the rock towards the horse’s raised forelegs."),
"Отдельно стоящая фигура, которую можно рассмотреть с разных сторон, относится к круглой скульптуре. Слово «круглая» не означает, что фигура похожа на шар. Обойдя памятник, увидишь новые очертания.|A freestanding figure that can be viewed from different sides is sculpture in the round. The word “round” does not mean that the figure is shaped like a ball. A different viewpoint reveals a different outline.",
photo("minin","Москва. Барельеф с постамента памятника Минину и Пожарскому работы Ивана Мартоса. Фигуры выступают из плоскости панели. Какие детали отбрасывают тень?|Moscow. A bas-relief on the pedestal of Ivan Martos’s monument to Minin and Pozharsky. Figures project from the panel. Which details cast shadows?"),
"В рельефе объёмное изображение связано с плоскостью фона. Невысокий выпуклый рельеф называют барельефом. На памятнике в Москве основная группа фигур и рельефы на постаменте показывают, как в одном произведении можно соединять разные способы изображения.|In relief sculpture, the modelled forms remain attached to a background plane. A low projecting relief is called a bas-relief. The main group and pedestal panels of the Moscow monument show how a single work can combine different sculptural forms.",
sort("Подпиши детали музейного эскиза|Label details on a museum sketch",["Постамент|Pedestal","Рельеф|Relief","Круглая скульптура|Sculpture in the round"],[
["Каменное основание под статуей|Stone base beneath a statue",0,"Основание поддерживает фигуру.|The base supports the figure."],["Выступающие фигуры на общей плоскости|Figures projecting from a shared background",1,"Фигура остаётся связанной с фоном.|The figure remains attached to its background."],["Свободно стоящая конная статуя|Freestanding equestrian statue",2,"Её силуэт меняется при обходе.|The outline changes as you walk around it."]]),
"Нарисуй эскиз памятника герою прочитанного рассказа. Сначала оставь только силуэт на постаменте. Затем на отдельном прямоугольнике покажи один важный эпизод для рельефа. Проверь, узнаётся ли поступок героя по позам фигур.|Sketch a monument to a character from a story. Start with a silhouette on a pedestal. In a separate rectangle, design a relief showing one important event. Check whether the figures’ poses make the character’s action clear."
],
"Издали ищи силуэт и основание. Вблизи рассмотри детали. Отличить рельеф помогает его связь с плоскостью фона.|From a distance look for the outline and base. Up close, examine details. Relief is distinguished by its connection to the background plane.",
[
one("Что такое постамент?|What is a pedestal?","Основание под фигурой|A base beneath a figure","Подпись фотографа|A photographer’s credit","Линия горизонта|A horizon line","На постаменте устанавливают скульптуру.|A sculpture may stand on a pedestal."),
pairs("Подбери художественный термин к описанию памятника.|Match each art term to the monument feature.",[["Круглая скульптура|Sculpture in the round","Фигуру можно рассмотреть со всех сторон|The figure can be viewed from every side"],["Барельеф|Bas-relief","Невысокое выступающее изображение на фоне|Low projecting image on a background"],["Постамент|Pedestal","Опора под статуей|Support beneath a statue"]],"Выясни, как объём связан с окружающим пространством.|Consider how the form relates to the surrounding space."),
one("Обязана ли круглая скульптура иметь форму шара?|Must sculpture in the round be spherical?","Нет, важна возможность обхода|No, it can be viewed from different sides","Да, всегда|Yes, always","Да, если она из металла|Yes, if made of metal","Конная статуя тоже может быть круглой скульптурой.|An equestrian statue can be sculpture in the round."),
two("Что поможет заметить выступающие части рельефа на фотографии?|Which two clues help identify projections in a relief photograph?","Тени от выступов|Shadows cast by projections","Контур поверх фона|Outlines against the background","Цена фотоаппарата|Camera price","Число страниц альбома|Number of album pages","Свет и очертания помогают судить об объёме.|Light and outlines give clues about volume."),
one("На каком памятнике из урока мы рассматривали барельеф?|Which monument has the bas-relief shown in this lesson?","На памятнике Минину и Пожарскому в Москве|The monument to Minin and Pozharsky in Moscow","На конном памятнике Петру I в Петербурге|The equestrian monument to Peter I in St Petersburg","На вымышленном памятнике из эскиза|The imaginary monument in the sketch","Деталь снята с московского памятника.|The close-up shows the Moscow monument.")
],["Барельеф|Bas-relief","Рельеф, в котором формы невысоко выступают над плоскостью фона.|A relief whose forms project only slightly above the background."],
[["Государственный исторический музей. Памятник Минину и Пожарскому|State Historical Museum. Minin and Pozharsky monument","https://shm.ru/monument/"],["Санкт-Петербург. Медный всадник|St Petersburg. The Bronze Horseman","https://visit-petersburg.ru/leisure/places/tp-194718-mednyy-vsadnik/"]]);

add("music14","soloist",3,"Оркестр, театр и музыка мира","s25-score",11,
"Солист и оркестр. Два значения слова «концерт»|Soloist and orchestra. Concert or concerto?",
"На афише написано «Сегодня концерт. В программе концерт для скрипки с оркестром». Почему одно слово встретилось дважды и что за ним скрывается?|A poster reads “At tonight’s concert you will hear a violin concerto.” Which word names the event and which names a piece of music?",
[
"В первой фразе концерт — выступление перед публикой. На таком вечере могут звучать разные произведения. Во второй фразе концерт — произведение, в котором выделена партия одного или нескольких солистов на фоне оркестра. По-английски выступление называется concert, а такое произведение — concerto.|A concert is a performance for an audience. It may include several works. A concerto is a composition featuring one or more soloists with an orchestra. A concert may include a concerto alongside other pieces.",
photo("violin","Одна скрипка в двух ракурсах. Скрипка может вести сольную партию или входить в группу скрипок оркестра.|One violin shown from two angles. A violin can take a solo part or belong to an orchestral violin section."),
"**Солист** исполняет выделенную партию. Ему не обязательно всё время играть одному. Иногда оркестр сопровождает его, иногда отвечает ему, иногда звучит без него. Дирижёр помогает согласовать вступления и общее движение музыки.|A **soloist** performs a featured part. The soloist need not play alone all the time. The orchestra might accompany the soloist, answer them or play on its own. The conductor helps coordinate entries and the flow of the music.",
model("Условная сцена без звука. Кто участвует сейчас?|Silent stage diagram. Who is playing now?","Эпизод|Episode",1,3,2,(n,t)=>{
let body='';
for(let row=0;row<2;row++)for(let i=0;i<8;i++){
const x=69+72*i,y=42+row*57;
body+='<circle cx="'+x+'" cy="'+y+'" r="20" fill="'+(n===1?'#d4d8de':'#39718a')+'"/>';
}
body+='<circle cx="185" cy="177" r="24" fill="'+(n===3?'#d4d8de':'#c55c24')+'"/><text x="226" y="185" font-size="24" fill="#24334e">'+t("Солист|Soloist")+'</text><text x="320" y="143" text-anchor="middle" font-size="20" fill="#24334e">'+t("Оркестр|Orchestra")+'</text>';
return [svg(body,224),t(["","Солист играет один, оркестр ждёт.|The soloist plays alone while the orchestra waits.","Солист и оркестр играют вместе.|The soloist and orchestra play together.","Звучит оркестр, у солиста пауза.|The orchestra plays while the soloist rests."][n])];}),
"Выделенные цветом кружки обозначают звучащих участников. Это вымышленная последовательность для разбора ролей. В реальном произведении порядок вступлений может быть другим, а солистов бывает несколько.|Coloured circles show who is playing. This sequence is invented to illustrate roles. An actual work may use another order of entries and may feature several soloists.",
drill("Может ли скрипач оставаться солистом, когда оркестр ему аккомпанирует?|Can a violinist remain a soloist while the orchestra accompanies them?","Да|Yes","Нет|No","У скрипача сохраняется выделенная партия.|The violinist still has the featured part.","Проверь второй эпизод. Кто ведёт выделенную партию?|Look at the second episode. Who has the featured part?")
],
"Уточняй, обозначает ли слово «концерт» событие или музыкальное произведение. Солист может звучать и отдельно, и вместе с оркестром.|A concert is an event. A concerto is a musical work. A soloist may play alone or with an orchestra.",
[
one("В выражении «билеты на вечерний концерт» слово «концерт» означает…|In “tickets to an evening concert”, what does concert mean?","Выступление перед публикой|A public performance","Отдельную ноту|An individual note","Название инструмента|An instrument name","Билеты относятся к событию.|The tickets are for an event."),
pairs("Соедини участника исполнения и его роль.|Match each participant to a role in the performance.",[["Солист|Soloist","Ведёт выделенную партию|Plays the featured part"],["Оркестр|Orchestra","Большой коллектив инструменталистов|Large group of instrumentalists"],["Дирижёр|Conductor","Согласует вступления|Coordinates entries"]],"Отличай выделенную партию, коллектив и руководство исполнением.|Distinguish the featured part, the group and musical direction."),
one("Как по-английски называется концерт как произведение для скрипки с оркестром?|Which English word names a work for a solo violin and orchestra in the genre discussed?","Concerto","Concert","Conductor","Concert — событие, concerto — музыкальный жанр.|A concert is an event. A concerto is a type of composition."),
two("Как солист может участвовать в концерте с оркестром?|How might a soloist perform in a concerto?","Играть без сопровождения в отдельном эпизоде|Play alone in one episode","Играть с сопровождением оркестра|Play with orchestral accompaniment","Обязательно играть без пауз от начала до конца|Always play without a single rest","Только раздавать билеты слушателям|Only hand out tickets","Смена звучащих участников помогает создавать диалог.|Different combinations of players can create a dialogue."),
one("Скрипач исполняет выделенную партию, рядом играют другие скрипки. Кто здесь солист?|A violinist has the featured part while other violins also play. Who is the soloist?","Исполнитель выделенной партии|The player of the featured part","Любой зритель|Any audience member","Только дирижёр|Only the conductor","Важна роль в произведении.|It is the role within the work that matters.")
],["Солист|Soloist","Исполнитель, которому поручена выделенная партия в произведении.|A performer who takes a featured part in a work."],
[["Филармонический оркестр. О концертах|Philharmonia Orchestra. Concert guide","https://philharmonia.co.uk/orchestral-concerts-a-60-second-beginners-guide/"]]);

add("pe","target",3,"Виды спорта","games",30,
"Метание в цель. Точность и результат серии|Throwing at a target. Accuracy across a series",
"В одной серии на рисунке три попадания, в другой тоже три. Одинаково ли близко к центру легли мячи? Сегодня будем судьями учебной игры на экране.|One series in the diagram has three hits. So does another. Did the balls land equally close to the centre? Today you will judge a target game on screen.",
[
"При метании в цель важно попасть в заданное место. При метании на дальность сравнивают расстояние. Поэтому даже очень далёкий бросок может не принести очков в игре на точность.|A target throw aims at a specific place. A distance throw is judged by how far it travels. Even a very long throw can score nothing in an accuracy game.",
"Для нашей игры заранее договоримся о правилах. Точка внутри жёлтого круга даёт два очка. Точка в широкой голубой полосе даёт одно. Вне мишени — ноль. Считаем только метки на схеме. На границах нет ни одной метки.|Set the rules of our game first. A mark inside the yellow centre earns two points. A mark in the blue ring earns one. A mark outside the target earns zero. Only the marks in this diagram count. None lie on a boundary.",
model("Сравни три серии по четыре броска|Compare three series of four throws","Серия|Series",1,3,1,(n,t)=>{
const series=[[[14,-11],[-18,22],[69,10],[148,30]],[[85,4],[-70,-40],[0,79],[144,-57]],[[-9,-20],[21,12],[-143,40],[134,-33]]][n-1];
const points=series.map(([x,y])=>Math.hypot(x,y)<48?2:Math.hypot(x,y)<112?1:0);
const spots=series.map(([x,y],i)=>'<circle cx="'+(320+x)+'" cy="'+(130+y)+'" r="13" fill="#2c3b64" stroke="#fff" stroke-width="2"/><text x="'+(320+x)+'" y="'+(137+y)+'" text-anchor="middle" fill="#fff" font-size="18">'+(i+1)+'</text>').join("");
return [svg('<circle cx="320" cy="130" r="112" fill="#b9dfec" stroke="#42728c" stroke-width="3"/><circle cx="320" cy="130" r="48" stroke="#8a6723" stroke-width="3" fill="#f3c554"/>'+spots,260),t("Попаданий · |Hits · ")+points.filter(Boolean).length+t(". Очки · |. Points · ")+points.join(' + ')+' = '+points.reduce((a,b)=>a+b,0)];}),
"Числа внутри меток — номера попыток. В первой серии два мяча в центре и один в голубой полосе. Получается 2 + 2 + 1 + 0 = 5 очков. Во второй три попадания в голубую полосу. Это 3 очка. Одинаковое число попаданий не всегда означает одинаковую сумму.|Numbers inside marks show the order of attempts. In the first series two balls hit the centre and one the blue ring. That gives 2 + 2 + 1 + 0 = 5 points. In the second series three hits in the blue ring give 3 points. The same number of hits can produce different totals.",
drill("Может ли серия с двумя попаданиями обойти серию с тремя попаданиями в голубую полосу?|Can two hits beat three blue-ring hits?","Да, если оба попадания в центр|Yes, with two centre hits","Нет, попаданий всегда должно быть больше|No, it always takes more hits","4 очка больше 3. Сравни третью серию со второй.|Four points beat three. Compare series three with series two.","За центр начисляют два очка.|A centre hit is worth two points."),
"Счёт в этой модели учебный. На занятии правила, инвентарь, место и сигналы определяет учитель. Переходить к настоящим броскам для решения задач не нужно.|This scoring system is a classroom example. In a physical lesson the teacher sets the rules, equipment, location and signals. These questions require no actual throws."
],
"Сначала прочитай правило подсчёта очков. Затем отличи количество успешных попыток от общей суммы.|Read the scoring rule first. Distinguish the number of successful attempts from the point total.",
[
one("Что оценивают при метании в цель?|What does a target throw test?","Точность попадания|Accuracy","Только дальность|Distance alone","Только число участников|Number of participants alone","Результат зависит от места попадания.|The outcome depends on where the throw lands."),
pairs("Центр стоит вдвое больше полосы. Полоса даёт одно очко. Подбери очки за бросок.|The centre is worth twice the ring. The ring earns one point. Match each throw to its score.",[["Центр|Centre","2"],["Голубая полоса|Blue ring","1"],["Мимо мишени|Outside the target","0"]],"Промах не приносит очков, за центр дают 2 × 1.|A miss earns nothing. A centre hit earns 2 × 1."),
value("Два попадания по 2 очка и одно на 1 очко. Найди сумму.|Two hits worth 2 points each and one worth 1 point. Find the total.",5,"2 + 2 + 1 = 5."),
value("Серия дала 2, 0, 0 и 2 очка. Сколько было попаданий, если промах даёт ноль?|A series scores 2, 0, 0 and 2. How many hits if a miss gives zero?",2,"Очки принесли первая и четвёртая попытки.|Attempts one and four scored."),
one("При двух попаданиях по 2 очка и трёх по 1 очку какая серия выиграла по сумме?|Which series wins on points, two hits worth 2 each or three hits worth 1 each?","Два попадания по 2|Two hits worth 2 each","Три попадания по 1|Three hits worth 1 each","Равный счёт|A tie","4 > 3.")
],["Серия попыток|Series of attempts","Несколько попыток, которые рассматривают вместе по заранее известным правилам.|Several attempts considered together under rules agreed in advance."]);
})();
