"""Фото для раздела «Глобус»: web/img/globe/<id>.jpg, <id>_2.jpg, <id>_3.jpg + авторство в web/js/credits.js.

    python tools/fetch_globe.py            — скачать недостающие
    python tools/fetch_globe.py id id2 …   — перекачать указанные места (старые фото места заменяются)
    python tools/fetch_globe.py id=File:Имя_файла.jpg|File:Другой.jpg   — взять конкретные файлы Commons (до трёх)
    python tools/fetch_globe.py id=q:запрос            — найти фото поиском по Commons
    python tools/fetch_globe.py thumbs                 — пересобрать миниатюры (img/globe/thumb)

Список мест берётся из web/data/globe.js (поле w — статья английской Википедии, q — поисковый запрос Commons).
Главное фото — изображение объекта в Викиданных (свойство P18: его выбирают редакторы как главное фото места),
ещё два — горизонтальные снимки из категории объекта на Commons (свойство P373). Только свободные лицензии
(общественное достояние, CC0, CC BY, CC BY-SA). После скачивания ПРОСМОТРИ картинки глазами и замени неудачные (id=File:…).
"""
import io, json, os, re, sys, time, urllib.error, urllib.parse, urllib.request
from PIL import Image

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "web")
OUT = os.path.join(ROOT, "img", "globe")
CRED = os.path.join(ROOT, "js", "credits.js")
DATA = os.path.join(ROOT, "data", "globe.js")
UA = {"User-Agent": "SpectrumEducationApp/1.6 (educational desktop app)"}
OK_LIC = re.compile(r"^(public domain|pd|cc0|cc by(-sa)? ?\d|cc-by(-sa)?-\d|attribution|no restrictions)", re.I)
BAD = re.compile(r"map|karte|carte|plan\b|logo|flag|coat.of|arms|seal|locator|diagram|chart|stamp|coin|banknote|icon|symbol|svg|graph|"
                 r"location|topo|section|scheme|drawing|sketch|engraving|lithograph|portrait|bust|plaque|ticket|poster|"
                 r"interior|inside|detail|door|ceiling|grave|tomb|exhibit|museum.?item|model|painting|mosaic|fresco|"
                 r"edit-clear|question|ambox|padlock|crystal|nuvola|gnome|_icon|\d{3,4}s\b|18\d\d|17\d\d|16\d\d", re.I)
W = 1200


def api(host, params):
    url = f"https://{host}/w/api.php?" + urllib.parse.urlencode(dict(params, format="json"))
    for a in range(6):
        try:
            with urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=40) as r:
                return json.load(r)
        except Exception:
            time.sleep(4 * (a + 1))
    return {}


def info(titles):
    """Сведения о файлах Commons: [(title, url, lic, author, page, w, h)] с проверкой лицензии; порядок как в titles."""
    out = []
    titles = [t.replace("_", " ") for t in titles]
    for i in range(0, len(titles), 40):
        d = api("commons.wikimedia.org", {"action": "query", "titles": "|".join(titles[i:i + 40]), "prop": "imageinfo",
                                          "iiprop": "url|extmetadata|mime|size", "iiurlwidth": W})
        q = d.get("query", {}) or {}
        norm = {n["from"]: n["to"] for n in q.get("normalized", [])}
        by = {p["title"]: p for p in (q.get("pages", {}) or {}).values()}
        for t in titles[i:i + 40]:
            p = by.get(norm.get(t, t))
            if not p or "imageinfo" not in p:
                continue
            ii = p["imageinfo"][0]
            if ii.get("mime") != "image/jpeg" or ii.get("width", 0) < 800:
                continue
            m = ii.get("extmetadata", {})
            g = lambda k: re.sub(r"<[^>]+>", "", (m.get(k) or {}).get("value", "")).strip()
            lic = g("LicenseShortName")
            if not OK_LIC.search(lic or ""):
                continue
            out.append((p["title"], ii.get("thumburl") or ii["url"], lic, g("Artist")[:80], ii.get("descriptionurl", ""), ii["width"], ii["height"]))
    return out


def wikidata(title):
    """Изображения (P18) и категория Commons (P373) объекта по статье английской Википедии."""
    d = api("en.wikipedia.org", {"action": "query", "titles": title, "prop": "pageprops", "ppprop": "wikibase_item", "redirects": 1})
    pages = list((d.get("query", {}) or {}).get("pages", {}).values())
    qid = pages and pages[0].get("pageprops", {}).get("wikibase_item")
    if not qid:
        return [], None
    d = api("www.wikidata.org", {"action": "wbgetclaims", "entity": qid})
    cl = d.get("claims", {})
    val = lambda c: c.get("mainsnak", {}).get("datavalue", {}).get("value")
    imgs = ["File:" + val(c) for c in cl.get("P18", []) if val(c)]
    cats = [val(c) for c in cl.get("P373", []) if val(c)]
    return imgs, (cats[0] if cats else None)


def search(q, n=30):
    d = api("commons.wikimedia.org", {"action": "query", "list": "search", "srsearch": q + " filetype:bitmap", "srnamespace": 6, "srlimit": n})
    return [x["title"] for x in (d.get("query", {}) or {}).get("search", [])]


def places():
    s = open(DATA, encoding="utf-8").read()
    for part in s.split('{ id: "')[1:]:
        pid = part[:part.index('"')]
        w = re.search(r'\bw: "([^"]+)"', part); q = re.search(r'\bq: "([^"]+)"', part)
        yield pid, (w.group(1) if w else None), (q.group(1) if q else None)


def pick(pid, wtitle, q):
    """Главное фото + до двух горизонтальных дополнительных."""
    main, cat = (wikidata(wtitle) if wtitle else ([], None))
    jpg = lambda t: t.lower().endswith((".jpg", ".jpeg"))
    lead = info([t for t in main if jpg(t)])[:1]
    extra_titles = []
    if cat:
        extra_titles += search(f'incategory:"{cat}"', 40)
    if q:
        extra_titles = search(q, 30) + extra_titles
    if not cat and wtitle:
        extra_titles += search(f'"{re.sub(r" [(].*", "", wtitle)}"', 30)
    seen = {x[0] for x in lead}
    extra_titles = [t for t in extra_titles if jpg(t) and not BAD.search(t) and t.replace("_", " ") not in seen]
    extra = [g for g in info(extra_titles[:40]) if g[5] >= g[6] * 1.15 and g[5] >= 1200]
    if not lead and extra:
        lead, extra = extra[:1], extra[1:]
    return lead + extra[:2]


def save(url, path):
    for a in range(8):
        try:
            with urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=90) as r:
                data = r.read()
            break
        except urllib.error.HTTPError as e:
            if e.code != 429 or a == 7:
                raise
            time.sleep(20 * (a + 1))   # Wikimedia просит не спешить
    im = Image.open(io.BytesIO(data)).convert("RGB")
    if im.width > W:
        im = im.resize((W, round(im.height * W / im.width)), Image.LANCZOS)
    im.save(path, "JPEG", quality=84, optimize=True, progressive=True)


def write_credits(credits):
    with open(CRED, "w", encoding="utf-8") as f:
        f.write("/* Авторство фотографий из Wikimedia Commons (заполняет tools/fetch_images.py) */\nSP.CREDITS = " + json.dumps(credits, ensure_ascii=False, indent=0) + ";\n")


def main():
    os.makedirs(OUT, exist_ok=True)
    txt = open(CRED, encoding="utf-8").read()
    credits = json.loads(txt[txt.index("{"):txt.rindex("}") + 1])
    args = sys.argv[1:]
    forced = dict(a.split("=", 1) for a in args if "=" in a)
    only = {a.split("=", 1)[0] for a in args}
    for pid, wtitle, q in places():
        if only and pid not in only:
            continue
        if not only and os.path.exists(os.path.join(OUT, pid + ".jpg")):
            continue
        if pid in forced and forced[pid].startswith("q:"):
            got = [g for g in info([t for t in search(forced[pid][2:]) if t.lower().endswith((".jpg", ".jpeg")) and not BAD.search(t)][:30]) if g[5] >= g[6]]
            chosen = got[:3]
        elif pid in forced:
            chosen = info([f.strip() for f in forced[pid].split("|")])[:3]
        else:
            chosen = pick(pid, wtitle, q)
        if not chosen:
            print("--  нет фото:", pid, flush=True)
            continue
        names = [pid + ".jpg", pid + "_2.jpg", pid + "_3.jpg"]
        # старые фото места убираем, чтобы не осталось лишних
        for name in names:
            credits.pop("img/globe/" + name, None)
            if os.path.exists(os.path.join(OUT, name)):
                os.remove(os.path.join(OUT, name))
        k = 0
        for (title, url, lic, art, page, w, h) in chosen:
            name = names[k]
            try:
                save(url, os.path.join(OUT, name))
                credits["img/globe/" + name] = {"title": title, "author": art, "license": lic, "page": page}
                print(f"OK  {name:22s} {lic:14s} {title[:70]}", flush=True)
                k += 1
            except Exception as e:
                print("err", name, e, flush=True)
            time.sleep(1.5)
        write_credits(credits)


def thumbs():
    """Миниатюры для меток на карте и списка мест: img/globe/thumb/<id>.jpg, 160×160 (центр кадра)"""
    d = os.path.join(OUT, "thumb"); os.makedirs(d, exist_ok=True)
    for pid, _, _ in places():
        src, dst = os.path.join(OUT, pid + ".jpg"), os.path.join(d, pid + ".jpg")
        if not os.path.exists(src):
            continue
        im = Image.open(src).convert("RGB"); w, h = im.size; k = min(w, h)
        im.crop(((w - k) // 2, (h - k) // 2, (w - k) // 2 + k, (h - k) // 2 + k)).resize((160, 160), Image.LANCZOS).save(dst, "JPEG", quality=85, optimize=True)


if __name__ == "__main__":
    if sys.argv[1:] == ["thumbs"]:
        thumbs()
    else:
        main()
        thumbs()
