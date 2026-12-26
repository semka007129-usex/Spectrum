# Скачивает репродукции картин (общественное достояние) с Wikimedia Commons в web/img/art/
# Запуск: python tools/fetch_art.py
import json, os, urllib.parse, urllib.request

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "web", "img", "art")
os.makedirs(OUT, exist_ok=True)
UA = {"User-Agent": "SpectrumEdu/1.0 (educational desktop app)"}

# имя файла -> поисковый запрос на Commons
ART = {
    "monalisa": "Mona Lisa by Leonardo da Vinci from C2RMF retouched",
    "starrynight": "Van Gogh Starry Night Google Art Project",
    "pineforest": "Shishkin Morning in a Pine Forest",
    "ninthwave": "Aivazovsky The Ninth Wave Google Art Project",
    "bogatyri": "Vasnetsov Bogatyri 1898",
    "impression": "Monet Impression Sunrise",
    "venus": "Botticelli La nascita di Venere Google Art Project",
    "pompeii": "Bryullov Last Day of Pompeii Google Art Project",
    "trinity": "Rublev Trinity icon Tretyakov",
    "kandinsky": "Kandinsky 1913 Composition 7",
    "repin": "Repin Barge Haulers on the Volga",
    "pearl": "Meisje met de parel",
    "levitan": "Levitan Golden autumn Tretyakov",
    "rooks": "Savrasov The Rooks Have Come Back",
    "peaches": "Serov Girl with peaches Verochka Mamontova",
    "sunflowers": "Van Gogh Sunflowers National Gallery",
}


def api(params):
    url = "https://commons.wikimedia.org/w/api.php?" + urllib.parse.urlencode(dict(params, format="json"))
    with urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=30) as r:
        return json.load(r)


for name, query in ART.items():
    path = os.path.join(OUT, name + ".jpg")
    if os.path.exists(path):
        continue
    try:
        res = api({"action": "query", "generator": "search", "gsrsearch": query + " filetype:bitmap", "gsrnamespace": 6, "gsrlimit": 1,
                   "prop": "imageinfo", "iiprop": "url", "iiurlwidth": 1000})
        page = next(iter(res["query"]["pages"].values()))
        thumb = page["imageinfo"][0]["thumburl"]
        with urllib.request.urlopen(urllib.request.Request(thumb, headers=UA), timeout=60) as r:
            data = r.read()
        open(path, "wb").write(data)
        print("OK ", name, page["title"], len(data))
    except Exception as e:
        print("ERR", name, e)
