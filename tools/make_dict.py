"""Словари Справочника (1.7): «Русский словарь» (значения слов) и «Англо-русский словарь» (переводы).

    python tools/make_dict.py <папка с исходниками>          — собрать web/data/dict-ru.js и web/data/dict-en.js
    python tools/make_dict.py <папка> ru | en                 — только один словарь

Исходники (скачать в отдельную папку, у правообладателя — E:\\Claude\\Spectrum\\build\\dict_src; в установщик не попадают):
  * ru.jsonl — статьи русских слов Викисловаря (ru.wiktionary.org), выгрузка wiktextract с kaikki.org:
    https://kaikki.org/ruwiktionary/Русский/kaikki.org-dictionary-Русский.jsonl  (~1,6 ГБ)
  * en.jsonl — статьи английских слов того же русского Викисловаря (значения — русские переводы):
    https://kaikki.org/ruwiktionary/Английский/kaikki.org-dictionary-Английский.jsonl  (~85 МБ)
  * ru_50k.txt, en_50k.txt — частотные списки слов (hermitdave/FrequencyWords, OpenSubtitles 2018, CC BY-SA 4.0):
    https://raw.githubusercontent.com/hermitdave/FrequencyWords/master/content/2018/ru/ru_50k.txt (и …/en/en_50k.txt)

Какие слова попадают в словарь: самые частые слова языка (частоты всех форм слова складываются: «коты», «кота» → «кот»)
и все слова, которые встречаются в уроках Spectrum (web/data). Значения — первые 1–3 у каждой части речи, без жаргона,
грубых и бранных слов. Ударение в русских словах берётся из транскрипции Викисловаря, транскрипция английских — британская.
Тексты Викисловаря распространяются по лицензии CC BY-SA 4.0 — источник указан в словаре и в «О программе».
Первый проход по ru.jsonl долгий (несколько минут), его результат кешируется в <папка>/ru_cache.json (en — en_cache.json):
чтобы перечитать исходники заново, удали кеш.
"""
import json, os, re, sys, collections, glob

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "web")
TARGET = {"ru": 12500, "en": 12500}           # сколько слов взять по частоте (плюс слова из уроков)
MAX_SENSES = {"ru": 4, "en": 5}               # значений на слово (всего по всем частям речи)
ACC = "\u0301"

# --- что не берём ---------------------------------------------------------------------------------------------
BAD_CATS = re.compile(r"Жаргон|Сленг|Вульгар|Обсцен|Бран|Грубые|Криминал|Наркот|Эвфемизм|Эротич|Сексуал|Презрит|"
                      r"Пренебрежит|Отрицательные оценки|Оскорб|Ругательств|Интернет-сленг|Молодёжн|Тюремн|Устаревшие|"
                      r"Диалект|Просторечн|Редкие выражения|Шутливые|Ирландский|Шотландский|Австралийский|Новозеландск|"
                      r"Картёжные|Церковнославянизмы|Истор\. сленг|Жарг", re.I)
BAD_LABEL = re.compile(r"\b(жарг|сленг|вульг|обсц|бран|груб|крим|нарк|презр|пренебр|неодобр|эвф|прост|устар|диал|"
                       r"шутл|ирон|эрот|оскорб|молодёжн|арго|комп\.\s*жарг|воен\.\s*жарг|мол\.|рег\.|поэт|церк|книжн\.\s*устар)\.?",
                       re.I)
# слова, которых не должно быть в детской программе, даже если Викисловарь даёт им нейтральное значение
BAD_RU = re.compile(r"(^|[^а-яё])(х[уy][йяеёю]|пизд|ебат|ёб|еба[лнтш]|ебу|ебл|бляд|блят|мудак|мудил|залуп|манд[аеуы]|"
                    r"пидор|пидар|гандон|шлюх|сучар|говнюк|жоп|срак|ссать|ссыкл|дроч|минет|порн|гомик|педик|"
                    r"проститут|бордел|публичн[а-яё]* дом|наркоман|наркот|героин|кокаин|марихуан|гашиш|самоубий|суицид|секс|онани|мастурб|"
                    r"оргазм|эрекц|вагин|пенис|месячные)", re.I)
BAD_EN = {"fuck", "fucking", "fucker", "fucked", "motherfucker", "shit", "shitty", "bullshit", "bitch", "bitches", "bastard",
          "asshole", "ass", "arse", "dick", "dickhead", "cock", "pussy", "cunt", "whore", "slut", "fag", "faggot", "nigger",
          "nigga", "retard", "piss", "pissed", "crap", "damn", "goddamn", "bloody", "wanker", "twat", "boob", "boobs",
          "tits", "tit", "porn", "porno", "sex", "sexy", "sexual", "rape", "rapist", "raped", "hooker", "prostitute",
          "cocaine", "heroin", "weed", "dope", "suicide", "horny", "nude", "naked", "penis", "vagina", "orgasm",
          "erection", "masturbate", "condom", "viagra", "brothel", "kinky", "stripper", "hell",
          "jerk", "screw", "dumbass", "jackass", "douche", "bimbo", "hoe", "pimp", "booze", "drunk", "crack", "meth",
          "berk", "blowjob", "dildo", "anal", "sperm", "semen", "testicle", "testicles", "balls", "butt", "boner", "slutty"}

POS_RU = {"noun": "сущ.", "verb": "гл.", "adj": "прил.", "adv": "нареч.", "pron": "мест.", "num": "числ.", "prep": "предл.",
          "conj": "союз", "particle": "частица", "intj": "межд.", "interj": "межд.", "participle": "прич.",
          "adv_participle": "деепр.", "article": "артикль", "det": "мест.", "predicative": "предикатив",
          "onomatopeia": "звукоподр.", "postp": "послелог"}
GENDER = {"masculine": "м. р.", "feminine": "ж. р.", "neuter": "ср. р."}
RU_VOW = "аеёиоуыэюя"
IPA_VOW = set("aeiouyɐəɪʊɛɔæɨʉɵᵻɘɜɞɤɯœøɑɒʌ")


def strip_acc(s):
    return s.replace(ACC, "").replace("\u0300", "")


def norm_ru(s):
    return strip_acc(s).lower().replace("ё", "е")


# --- первый проход: читаем выгрузку Викисловаря и оставляем только нужное ---------------------------------------
def extract(path, lang, wanted):
    """wanted — словоформы (из частотного списка и уроков). Берём статьи, у которых само слово или любая его форма есть в wanted."""
    out = []
    word_re = re.compile(r"^[а-яё][а-яё\-]*$" if lang == "ru" else r"^[A-Za-z][A-Za-z'\-]*$")
    with open(path, encoding="utf-8") as f:
        for n, line in enumerate(f):
            if n % 50000 == 0:
                print(f"  {lang}: {n} статей…", flush=True)
            d = json.loads(line)
            w = d.get("word", "")
            if not word_re.match(w) or d.get("pos") in ("name", "phrase", "prefix", "suffix", "character", "abbrev", "symbol",
                                                         "affix", "root", "unknown", "proverb", "idiom", "infix", "interfix"):
                continue
            key = norm_ru(w) if lang == "ru" else w.lower()
            forms = set()
            for fm in d.get("forms") or []:
                x = fm.get("form", "")
                for part in re.split(r"[,/]\s*", x):
                    part = part.strip()
                    if part:
                        forms.add(norm_ru(part) if lang == "ru" else part.lower())
            hit = [x for x in forms if x in wanted]
            if key not in wanted and not hit:
                continue
            senses = []
            for s in d.get("senses") or []:
                gl = [g for g in s.get("glosses") or [] if g and g.strip()]
                tags = s.get("tags") or []
                if not gl or "form-of" in tags or "no-gloss" in tags:
                    continue
                cats = [c["name"] for c in s.get("categories") or []]
                ex = []
                for e in s.get("examples") or []:
                    if e.get("text"):
                        ex.append([e.get("text", ""), e.get("translation", ""), 1 if e.get("ref") else 0])
                senses.append({"g": gl, "c": cats, "t": tags, "x": ex[:3]})
            if not senses:
                continue
            ipa = ""
            for snd in d.get("sounds") or []:
                if snd.get("ipa"):
                    rt = " ".join(snd.get("raw_tags") or []) + " " + " ".join(snd.get("tags") or [])
                    if not ipa or ("Великобритания" in rt and lang == "en"):
                        ipa = snd["ipa"]
                    if lang == "ru" and "plural" not in rt:
                        ipa = snd["ipa"]
                        break
                    if lang == "en" and "Великобритания" in rt:
                        break
            wcats = [c["name"] for c in d.get("categories") or []]
            out.append({"w": w, "k": key, "p": d.get("pos"), "tags": d.get("tags") or [], "ipa": ipa,
                        "s": senses, "f": hit, "wc": [c for c in wcats if BAD_CATS.search(c)]})
    return out


# --- частоты и слова уроков -----------------------------------------------------------------------------------------
def load_freq(path, lang):
    fr = {}
    for line in open(path, encoding="utf-8"):
        p = line.split()
        if len(p) != 2:
            continue
        w = norm_ru(p[0]) if lang == "ru" else p[0].lower()
        fr[w] = fr.get(w, 0) + int(p[1])
    return fr


def lesson_words(lang):
    """Слова из текстов уроков Spectrum: русские — из всех файлов data, английские — из уроков английского."""
    cnt = collections.Counter()
    files = glob.glob(os.path.join(ROOT, "data", "**", "*.js"), recursive=True)
    for fn in files:
        base = os.path.basename(fn)
        if base.startswith("dict-"):
            continue
        txt = open(fn, encoding="utf-8").read()
        if lang == "ru":
            for w in re.findall(r"[А-Яа-яЁё]+(?:-[А-Яа-яЁё]+)?", txt):
                cnt[norm_ru(w)] += 1
        elif "english" in base or base in ("primary.js",):
            for w in re.findall(r"(?<![\\{\w])[A-Za-z]+(?:'[a-z]+)?", txt):
                if len(w) > 1 or w in ("a", "I"):
                    cnt[w.lower()] += 1
    return cnt


# --- оформление статьи ------------------------------------------------------------------------------------------
LABEL_RE = re.compile(r"^((?:[А-Яа-яёЁ][А-Яа-яёЁ\-]{0,12}\.(?:\s*[А-Яа-яёЁ\-]{1,10}\.)?(?:,\s*|\s+))+)")


def clean_gloss(g):
    g = re.sub(r"\s*\((?:лат|англ|греч|нем|франц)\.[^()]*\)", "", g)
    g = re.sub(r";?\s*\(лат\.[^)]*\)", "", g)
    g = re.sub(r"\s*\[\d+(?:,\s*\d+)*\]", "", g)          # ссылки на номера значений: «языка и [2]»
    g = re.sub(r"\s*\(\s*\)", "", g)                      # пустые скобки от вырезанных шаблонов
    g = re.sub(r"\s*\{\{.*?\}\}", "", g)
    g = re.sub(r"\s*:?\s*Шаблон:.*$", "", g)               # остатки неразобранных шаблонов с примером
    g = re.sub(r"^[#*:\s]+", "", g)
    g = g.replace("◆", "").replace("|", "/").strip(" ;,:")
    g = re.sub(r"\s{2,}", " ", g)
    return g


def split_label(g):
    m = LABEL_RE.match(g)
    if not m:
        return "", g
    lab, rest = m.group(1).strip(" ,"), g[m.end():].strip()
    if not rest or len(lab) > 40:
        return "", g
    return lab, rest


def short(g, lim):
    if len(g) <= lim:
        return g
    cut = g[:lim]
    for sep in ("; ", ". ", ", "):
        i = cut.rfind(sep)
        if i > lim * 0.45:
            return cut[:i].rstrip(" ,;") + ("" if sep == ". " else "…")
    return cut[:cut.rfind(" ")].rstrip(" ,;") + "…"


def stress(word, ipa):
    """Ударение: номер ударного гласного берём из транскрипции Викисловаря [kɐˈtɨ] (знак ˈ перед ударным слогом)."""
    vows = [i for i, c in enumerate(word) if c in RU_VOW]
    if len(vows) < 2 or "ё" in word or not ipa or "ˈ" not in ipa or " " in ipa.strip("[]"):
        return ""
    body = re.sub("." + "̯", "", ipa.strip("[]/ "))     # «ɪ̯» — неслоговой звук (как й), не гласный
    seq = []
    for c in body:
        if c == "ˈ":
            seq.append("S")
        elif c in IPA_VOW:
            seq.append("V")
    nv = seq.count("V")
    if nv != len(vows) or seq.count("S") != 1:
        return ""
    k = seq[:seq.index("S")].count("V")          # гласных до знака ударения
    if k >= len(vows):
        return ""
    i = vows[k]
    return word[:i + 1] + ACC + word[i + 1:]


def ok_sense(s, lang):
    if any(BAD_CATS.search(c) for c in s["c"]):
        return False
    g = s["g"][0]
    lab, _ = split_label(g)
    if lab and BAD_LABEL.search(lab):
        return False
    if re.search(r"^(действие|состояние|свойство) по (знач|глаг)", g) and len(g) < 25:
        return True
    if BAD_RU.search(" " + g.lower()) or g.count(")") > g.count("("):
        return False
    if re.search(r"^(форма|мн\. ч\.|прош\. вр\.|сравн\. ст\.|превосх\. ст\.|кратк\. форма|причастие от|деепричастие от)", g):
        return False
    if lang == "en" and re.search(r"(^|\s)(мн\. ч\.|прош\. вр\.|3-е л\.|форма) ", g[:30]):
        return False
    return True


def pos_label(e, lang):
    p = POS_RU.get(e["p"], "")
    if lang == "ru" and e["p"] == "noun":
        for t in e["tags"]:
            if t in GENDER:
                return p + " " + GENDER[t]
    return p


def build_entry(word, ents, lang):
    """ents — статьи одного слова (разные части речи). → [слово, ударение|транскрипция, [[часть речи, [значения], пример], …]]"""
    parts, seen, total = [], set(), 0
    order = ["noun", "verb", "adj", "adv", "pron", "num", "prep", "conj", "particle", "intj", "interj", "article",
             "participle", "adv_participle", "det", "predicative", "onomatopeia", "postp"]
    ents = sorted(ents, key=lambda e: (order.index(e["p"]) if e["p"] in order else 99))
    for e in ents:
        if e["wc"] or not POS_RU.get(e["p"]):
            continue
        ss, ex = [], ""
        for s in e["s"]:
            if not ok_sense(s, lang):
                continue
            g0 = clean_gloss(s["g"][0])
            if not g0 or g0.lower() in seen or g0 in ("?", "-", "—") or len(g0) < 2:
                continue
            seen.add(g0.lower())
            lab, txt = split_label(g0)
            txt = short(txt, 170 if lang == "ru" else 110)
            if len(txt) < 2 or re.match(r"^[\W\d]+$", txt):
                continue
            ss.append((lab + "|" if lab else "") + txt[0].lower() + txt[1:] if lang == "en" else (lab + "|" if lab else "") + txt)
            if not ex and s["x"]:
                for t, tr, ref in s["x"]:
                    t = re.sub(r"\s+", " ", t.replace("◆", "")).strip()
                    if lang == "ru":
                        lim = 85
                        if len(t) <= lim and not ref and not BAD_RU.search(" " + t.lower()):
                            ex = t
                            break
                    else:
                        tr = re.sub(r"\s+", " ", tr or "").strip()
                        if tr and len(t) <= 60 and len(tr) <= 70 and "[" not in t:
                            ex = [t, tr]
                            break
            if len(ss) >= 3 or total + len(ss) >= MAX_SENSES[lang]:
                break
        if ss:
            total += len(ss)
            parts.append([pos_label(e, lang), ss] + ([ex] if ex else []))
        if total >= MAX_SENSES[lang]:
            break
    if not parts:
        return None
    if lang == "ru":
        ipa = next((e["ipa"] for e in ents if e["ipa"] and e["p"] in ("noun", "verb", "adj", "adv")), "") or next((e["ipa"] for e in ents if e["ipa"]), "")
        st = stress(word, ipa)
        return [word, st, parts]
    ipa = next((e["ipa"] for e in ents if e["ipa"]), "")
    ipa = ipa.strip().split(",")[0].split(";")[0].strip()
    if ipa.startswith("[") and not ipa.endswith("]"):
        ipa += "]"
    if ipa and not ipa.startswith("["):
        ipa = "[" + ipa.strip("/") + "]"
    return [word, ipa, parts]


def sort_key(w, lang):
    if lang == "ru":
        return (w.lower().replace("ё", "е").replace("-", ""), w.lower(), w)
    return (re.sub(r"['\-]", "", w.lower()), w.lower(), w)


def build(src, lang):
    fr = load_freq(os.path.join(src, f"{lang}_50k.txt"), lang)
    lw = lesson_words(lang)
    wanted = set(fr) | set(lw)
    cache = os.path.join(src, f"{lang}_cache.json")
    if os.path.exists(cache):
        ents = json.load(open(cache, encoding="utf-8"))
    else:
        ents = extract(os.path.join(src, f"{lang}.jsonl"), lang, wanted)
        json.dump(ents, open(cache, "w", encoding="utf-8"), ensure_ascii=False)
    print(f"{lang}: статей-кандидатов {len(ents)}")
    by = collections.defaultdict(list)
    for e in ents:
        by[e["w"]].append(e)
    # частота слова = частота самого слова + частоты его форм (форма, общая для нескольких слов, делится поровну)
    owners = collections.defaultdict(set)
    for w, es in by.items():
        for e in es:
            for f in e["f"]:
                owners[f].add(w)
    score, lscore = collections.Counter(), collections.Counter()
    for w, es in by.items():
        k = es[0]["k"]
        score[w] += fr.get(k, 0)
        lscore[w] += lw.get(k, 0)
    for f, ws in owners.items():
        for w in ws:
            if by[w][0]["k"] != f:
                score[w] += fr.get(f, 0) / len(ws)
                lscore[w] += lw.get(f, 0) / len(ws)
    # если у слова есть вариант с заглавной буквы и со строчной — берём оба только когда оба частые
    entries = {}
    for w in by:
        if lang == "ru" and BAD_RU.search(" " + w):
            continue
        if lang == "en" and (w.lower() in BAD_EN or (w[0].isupper() and w != "I" and not re.match(
                r"^(Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday|January|February|March|April|May|June|July|"
                r"August|September|October|November|December|English|Russian|American|British|French|German|Chinese|"
                r"Japanese|Spanish|Italian|European|African|Asian|Christmas|Easter|Mr|Mrs|Ms|Dr)$", w))):
            continue
        e = build_entry(w, by[w], lang)
        if e:
            entries[w] = e
    by_freq = sorted(entries, key=lambda w: -score[w])
    chosen = set(by_freq[:TARGET[lang]])
    from_lessons = [w for w in entries if lscore[w] >= (2 if lang == "ru" else 1) and w not in chosen and score[w] > 0]
    from_lessons += [w for w in entries if lscore[w] >= 4 and w not in chosen and score[w] == 0]
    chosen |= set(from_lessons)
    words = sorted(chosen, key=lambda w: sort_key(w, lang))
    rank = {w: k for k, w in enumerate(by_freq)}
    data = [entries[w] + [rank[w]] for w in words]     # 4-й элемент — место слова по частоте (порядок подсказок поиска)
    print(f"{lang}: по частоте {min(TARGET[lang], len(by_freq))}, из уроков ещё {len(set(from_lessons))}, всего {len(data)}")
    return data


# Словарь и карточки уроков используют один британский вариант произношения.
# Для слов с несколькими значениями здесь в первую очередь даны школьные примеры.
# При повторном импорте сохраняем частотный ранг исходной статьи.
SCHOOL_IPA = {
    "a": "ə, eɪ",
    "an": "ən, æn",
    "any": "ˈeni",
    "apple": "ˈæpl",
    "armchair": "ˈɑːmtʃeə",
    "aunt": "ɑːnt",
    "backstabbing": "ˈbækˌstæbɪŋ",
    "bakery": "ˈbeɪkəri",
    "ball": "bɔːl",
    "banana": "bəˈnɑːnə",
    "bathroom": "ˈbɑːθruːm",
    "bear": "beə",
    "bed": "bed",
    "bedroom": "ˈbedruːm",
    "behind": "bɪˈhaɪnd",
    "between": "bɪˈtwiːn",
    "biology": "baɪˈɒlədʒi",
    "bird": "bɜːd",
    "black": "blæk",
    "blue": "bluː",
    "board game": "ˈbɔːd ˌɡeɪm",
    "bogey": "ˈbəʊɡi",
    "book": "bʊk",
    "bookshop": "ˈbʊkʃɒp",
    "bread": "bred",
    "brother": "ˈbrʌðə",
    "brown": "braʊn",
    "can": "kən, kæn",
    "cat": "kæt",
    "chair": "tʃeə",
    "cheese": "tʃiːz",
    "chemist": "ˈkemɪst",
    "chemist's": "ˈkemɪsts",
    "chemistry": "ˈkemɪstri",
    "cloudy": "ˈklaʊdi",
    "coding": "ˈkəʊdɪŋ",
    "cold": "kəʊld",
    "cow": "kaʊ",
    "cup": "kʌp",
    "cute": "kjuːt",
    "dance": "dɑːns",
    "deforestation": "diːˌfɒrɪˈsteɪʃən",
    "designer": "dɪˈzaɪnə",
    "desk": "desk",
    "device": "dɪˈvaɪs",
    "discrete": "dɪˈskriːt",
    "do": "duː",
    "dog": "dɒɡ",
    "doll": "dɒl",
    "draw": "drɔː",
    "drawing": "ˈdrɔːɪŋ",
    "dreadful": "ˈdredfəl",
    "dress": "dres",
    "ears": "ɪəz",
    "egg": "eɡ",
    "eight": "eɪt",
    "eleven": "ɪˈlevən",
    "engineer": "ˌendʒɪˈnɪə",
    "English": "ˈɪŋɡlɪʃ",
    "environment": "ɪnˈvaɪrəmənt",
    "esquire": "ɪˈskwaɪə",
    "exercise": "ˈeksəsaɪz",
    "exercise book": "ˈeksəsaɪz ˌbʊk",
    "eyes": "aɪz",
    "father": "ˈfɑːðə",
    "feet": "fiːt",
    "fish": "fɪʃ",
    "five": "faɪv",
    "flex": "fleks",
    "footstep": "ˈfʊtstep",
    "four": "fɔː",
    "fox": "fɒks",
    "Friday": "ˈfraɪdeɪ",
    "frog": "frɒɡ",
    "go": "ɡəʊ",
    "goodbye": "ɡʊdˈbaɪ",
    "grandfather": "ˈɡrænfɑːðə",
    "grandmother": "ˈɡrænmʌðə",
    "green": "ɡriːn",
    "grey": "ɡreɪ",
    "groundhog": "ˈɡraʊndhɒɡ",
    "hall": "hɔːl",
    "hands": "hændz",
    "hare": "heə",
    "hat": "hæt",
    "he": "hiː",
    "head": "hed",
    "hello": "heˈləʊ",
    "history": "ˈhɪstəri",
    "home": "həʊm",
    "horse": "hɔːs",
    "hot": "hɒt",
    "ice cream": "ˌaɪs ˈkriːm",
    "in": "ɪn",
    "in front of": "ɪn ˈfrʌnt əv",
    "instigate": "ˈɪnstɪɡeɪt",
    "invention": "ɪnˈvenʃən",
    "IT": "ˌaɪ ˈtiː",
    "it": "ɪt",
    "jacket": "ˈdʒækɪt",
    "jeans": "dʒiːnz",
    "jigsaw puzzle": "ˈdʒɪɡsɔː ˌpʌzl",
    "journalist": "ˈdʒɜːnəlɪst",
    "juice": "dʒuːs",
    "jump": "dʒʌmp",
    "kitchen": "ˈkɪtʃən",
    "kite": "kaɪt",
    "lamp": "læmp",
    "lawyer": "ˈlɔɪə",
    "legs": "leɡz",
    "literature": "ˈlɪtrətʃə",
    "living room": "ˈlɪvɪŋ ˌruːm",
    "luggage": "ˈlʌɡɪdʒ",
    "market": "ˈmɑːkɪt",
    "mathematics": "ˌmæθəˈmætɪks",
    "maths": "mæθs",
    "milk": "mɪlk",
    "Monday": "ˈmʌndeɪ",
    "mother": "ˈmʌðə",
    "mouth": "maʊθ",
    "name": "neɪm",
    "next to": "ˈnekst tə",
    "nine": "naɪn",
    "no": "nəʊ",
    "nose": "nəʊz",
    "obstacle": "ˈɒbstəkəl",
    "on": "ɒn",
    "one": "wʌn",
    "orange": "ˈɒrɪndʒ",
    "passport": "ˈpɑːspɔːt",
    "PE": "ˌpiː ˈiː",
    "pen": "pen",
    "pencil": "ˈpensl",
    "physics": "ˈfɪzɪks",
    "pink": "pɪŋk",
    "platform": "ˈplætfɔːm",
    "pollution": "pəˈluːʃən",
    "programmer": "ˈprəʊɡræmə",
    "purple": "ˈpɜːpl",
    "rainy": "ˈreɪni",
    "read": "riːd",
    "reading": "ˈriːdɪŋ",
    "reception": "rɪˈsepʃən",
    "recycling": "ˌriːˈsaɪklɪŋ",
    "red": "red",
    "ride a bike": "raɪd ə baɪk",
    "robot": "ˈrəʊbɒt",
    "rubber": "ˈrʌbə",
    "ruler": "ˈruːlə",
    "run": "rʌn",
    "Russian": "ˈrʌʃn",
    "Saturday": "ˈsætədeɪ",
    "school": "skuːl",
    "schoolbag": "ˈskuːlbæɡ",
    "scientist": "ˈsaɪəntɪst",
    "seven": "ˈsevən",
    "she": "ʃiː",
    "shoe": "ʃuː",
    "shoes": "ʃuːz",
    "shop": "ʃɒp",
    "sightseeing": "ˈsaɪtˌsiːɪŋ",
    "since": "sɪns",
    "sing": "sɪŋ",
    "sister": "ˈsɪstə",
    "sit": "sɪt",
    "six": "sɪks",
    "skating": "ˈskeɪtɪŋ",
    "skirt": "skɜːt",
    "snowy": "ˈsnəʊi",
    "sock": "sɒk",
    "socks": "sɒks",
    "sofa": "ˈsəʊfə",
    "some": "səm, sʌm",
    "soup": "suːp",
    "Sunday": "ˈsʌndeɪ",
    "sunny": "ˈsʌni",
    "supermarket": "ˈsuːpəˌmɑːkɪt",
    "swim": "swɪm",
    "swimming": "ˈswɪmɪŋ",
    "T-shirt": "ˈtiː ʃɜːt",
    "table": "ˈteɪbl",
    "tea": "tiː",
    "teacher": "ˈtiːtʃə",
    "teddy bear": "ˈtedi ˌbeə",
    "ten": "ten",
    "thank you": "ˈθæŋk ˌjuː",
    "the": "ðə, ðiː",
    "they": "ðeɪ",
    "three": "θriː",
    "Thursday": "ˈθɜːzdeɪ",
    "ticket": "ˈtɪkɪt",
    "toy": "tɔɪ",
    "toy car": "ˈtɔɪ kɑː",
    "Tuesday": "ˈtjuːzdeɪ",
    "twelve": "twelv",
    "two": "tuː",
    "uncle": "ˈʌŋkəl",
    "under": "ˈʌndə",
    "wardrobe": "ˈwɔːdrəʊb",
    "warm": "wɔːm",
    "Wednesday": "ˈwenzdeɪ",
    "white": "waɪt",
    "windy": "ˈwɪndi",
    "winter": "ˈwɪntə",
    "yellow": "ˈjeləʊ",
    "yes": "jes",
}
SCHOOL_ENTRIES = {
    "a": [["артикль", ["неопределённый артикль перед согласным звуком"], ["a blue pen", "синяя ручка"]]],
    "an": [["артикль", ["форма неопределённого артикля перед гласным звуком"], ["an old book", "старая книга"]]],
    "bear": [["сущ.", ["медведь, медведица"]], ["гл.", ["нести, переносить", "терпеть, выносить", "приносить плоды"]]],
    "behind": [["предл.", ["позади, за"]], ["нареч.", ["сзади, позади"]], ["сущ.", ["задняя часть"]]],
    "between": [["предл.", ["между, среди", "между двумя моментами времени"]], ["нареч.", ["в промежутке"]]],
    "bird": [["сущ.", ["птица"], ["This bird lives in the forest.", "Эта птица живёт в лесу."]]],
    "black": [["прил.", ["чёрный"]], ["сущ.", ["чёрный цвет, чёрная краска", "траурная одежда"]], ["гл.", ["красить в чёрный цвет"]]],
    "board game": [["сущ.", ["настольная игра"]]],
    "can": [["мод. гл.", ["мочь, уметь", "иметь разрешение"], ["Can I open the window?", "Можно открыть окно?"]], ["сущ.", ["жестяная банка"]]],
    "chemist's": [["сущ.", ["брит.|аптека"]]],
    "coding": [["сущ.", ["программирование, написание кода", "кодирование"]]],
    "cute": [["прил.", ["милый, симпатичный, очаровательный", "сообразительный, находчивый"], ["That puppy is cute.", "Этот щенок такой милый."]]],
    "deforestation": [["сущ.", ["обезлесение, вырубка лесов"]]],
    "do": [["гл.", ["делать, выполнять", "вспомогательный глагол в вопросах и отрицаниях"], ["Do you like music?", "Тебе нравится музыка?"]], ["сущ.", ["разг.|вечеринка, приём"]]],
    "ears": [["сущ.", ["мн. ч. от ear|уши"]]],
    "English": [["сущ.", ["английский язык"]], ["прил.", ["английский"]]],
    "exercise": [["сущ.", ["упражнение, задание", "физическая нагрузка, тренировка"]], ["гл.", ["тренироваться, упражняться", "осуществлять, применять"]]],
    "exercise book": [["сущ.", ["брит.|тетрадь для школьных упражнений"]]],
    "feet": [["сущ.", ["мн. ч. от foot|ступни, стопы", "футы (единицы длины)"]]],
    "footstep": [["сущ.", ["шаг, звук шага", "след от ноги"]]],
    "groundhog": [["сущ.", ["зоол.|лесной сурок"]]],
    "hall": [["сущ.", ["прихожая, холл", "зал", "коридор"]]],
    "hands": [["сущ.", ["мн. ч. от hand|кисти рук, руки", "стрелки часов"]]],
    "ice cream": [["сущ.", ["мороженое"]]],
    "in": [["предл.", ["в, внутри", "в течение, через (о времени)"]], ["нареч.", ["внутри, дома"]], ["прил.", ["модный, популярный"]]],
    "in front of": [["предл.", ["перед, впереди"]]],
    "IT": [["сокр.", ["информационные технологии (information technology)"]]],
    "it": [["мест.", ["оно, он, она (об объекте, животном)", "это", "формальное подлежащее в сообщениях о погоде, времени"], ["It is cold outside.", "На улице холодно."]]],
    "jacket": [["сущ.", ["куртка", "пиджак, жакет", "обложка, чехол"]]],
    "jigsaw puzzle": [["сущ.", ["пазл, картинка из отдельных кусочков"]]],
    "juice": [["сущ.", ["сок", "перен.|энергия, силы"], ["I like apple juice.", "Я люблю яблочный сок."]], ["гл.", ["выжимать сок"]]],
    "legs": [["сущ.", ["мн. ч. от leg|ноги", "ножки мебели"]]],
    "living room": [["сущ.", ["гостиная"]]],
    "maths": [["сущ.", ["брит.|математика"]]],
    "next to": [["предл.", ["рядом с, возле"]]],
    "one": [["числ.", ["один, одна, одно"]], ["мест.", ["тот, та, то (вместо названного ранее предмета)"], ["I like the green one.", "Мне нравится зелёный."]], ["сущ.", ["единица"]]],
    "PE": [["сокр.", ["физкультура, физическое воспитание (physical education)"]]],
    "read": [["гл.", ["читать, прочесть", "прош. вр. и причастие прош. вр.|read [red] — читал, прочитал, прочитанный"], ["I read every evening.", "Я читаю каждый вечер."]], ["сущ.", ["чтение", "книга или текст для чтения"]]],
    "reading": [["сущ.", ["чтение", "показание прибора"]]],
    "reception": [["сущ.", ["стойка регистрации, приёмная", "приём гостей, встреча", "приём сигнала"], ["Please leave the key at reception.", "Пожалуйста, оставьте ключ на стойке регистрации."]]],
    "recycling": [["сущ.", ["переработка отходов, вторичная переработка"]]],
    "ride a bike": [["гл.", ["кататься на велосипеде, ездить на велосипеде"]]],
    "rubber": [["сущ.", ["брит.|ластик", "резина, каучук"], ["Can I borrow your rubber?", "Можно взять твой ластик?"]]],
    "ruler": [["сущ.", ["линейка", "правитель, правительница"]]],
    "Russian": [["сущ.", ["русский язык", "русский, русская"]], ["прил.", ["русский, российский"]]],
    "schoolbag": [["сущ.", ["школьная сумка, портфель, школьный рюкзак"]]],
    "shoes": [["сущ.", ["мн. ч. от shoe|туфли, ботинки, обувь"]]],
    "sightseeing": [["сущ.", ["осмотр достопримечательностей"]]],
    "since": [["предл.", ["с определённого момента"], ["since Monday", "с понедельника"]], ["союз", ["с тех пор как", "поскольку, так как"]], ["нареч.", ["с тех пор"]]],
    "skating": [["сущ.", ["катание на коньках, катание на роликах"]]],
    "socks": [["сущ.", ["мн. ч. от sock|носки"]]],
    "T-shirt": [["сущ.", ["футболка"]]],
    "teddy bear": [["сущ.", ["плюшевый мишка"]]],
    "thank you": [["выраж.", ["спасибо, благодарю"]]],
    "they": [["мест.", ["они", "о человеке, чей пол неизвестен или неважен"]]],
    "three": [["числ.", ["три"]], ["сущ.", ["тройка"]]],
    "toy car": [["сущ.", ["игрушечная машинка"]]],
    "winter": [["сущ.", ["зима"], ["The lake freezes in winter.", "Зимой озеро замерзает."]], ["прил.", ["зимний"]]],
}
SCHOOL_ADJECTIVES = {
    "blue": "синий, голубой", "brown": "коричневый, бурый", "green": "зелёный",
    "orange": "оранжевый", "pink": "розовый", "yellow": "жёлтый",
}


def english_lesson_entries(data):
    words = {row[0]: list(row) for row in data}
    for word, senses in SCHOOL_ENTRIES.items():
        row = words.setdefault(word, [word, "", [], 100000])
        row[2] = senses
    for word, ipa in SCHOOL_IPA.items():
        if word in words:
            words[word][1] = "[" + ipa + "]"
    for word, adjective in SCHOOL_ADJECTIVES.items():
        if word in words and not any(group[0] == "прил." for group in words[word][2]):
            words[word][2] = [["прил.", [adjective]]] + words[word][2]
    return [words[w] for w in sorted(words, key=lambda w: sort_key(w, "en"))]


def write(lang, data):
    if lang == "en":
        data = english_lesson_entries(data)
    name = {"ru": "Русский словарь", "en": "Англо-русский словарь"}[lang]
    src = ("Значения слов — Викисловарь (ru.wiktionary.org), лицензия CC BY-SA 4.0; выгрузка wiktextract (kaikki.org). "
           "Подбор слов — частотный словарь FrequencyWords (H. Dave, CC BY-SA 4.0) и слова из уроков Spectrum.")
    path = os.path.join(ROOT, "data", f"dict-{lang}.js")
    with open(path, "w", encoding="utf-8", newline="\n") as f:
        f.write(f"/* {name} Spectrum (1.7) — файл создан tools/make_dict.py, вручную не править.\n   {src} */\n")
        f.write("SP.DICT_DATA = SP.DICT_DATA || {};\n")
        f.write(f"SP.DICT_DATA.{lang} = {{ src: {json.dumps(src, ensure_ascii=False)}, words: [\n")
        for e in data:
            f.write(json.dumps(e, ensure_ascii=False, separators=(",", ":")) + ",\n")
        f.write("] };\n")
    print(f"{lang}: {path} — {len(data)} слов, {os.path.getsize(path) / 1e6:.1f} МБ")


if __name__ == "__main__":
    if len(sys.argv) < 2:
        print(__doc__)
        sys.exit(1)
    src = sys.argv[1]
    for lang in (sys.argv[2:] or ["ru", "en"]):
        write(lang, build(src, lang))
