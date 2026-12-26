"""Вторая партия медиа для уроков (1.2): фото, флаги стран, музыка и видео со свободными лицензиями.
Запуск: python tools/fetch_media.py photos|flags|audio|video [имя ...]
Фото → web/img/photo, флаги → web/img/flags (flagcdn.com, общественное достояние),
музыка → web/media/audio, видео → web/media/video. Авторство дописывается в web/js/credits.js."""
import json, os, sys, time, urllib.parse, urllib.request, io, re, itertools

ROOT = os.path.join(os.path.dirname(__file__), "..", "web")
CRED = os.path.join(ROOT, "js", "credits.js")
UA = {"User-Agent": "SpectrumEducationApp/1.2 (educational desktop app)"}
OK_LIC = re.compile(r"^(public domain|pd|cc0|cc by(-sa)? ?\d|cc-by(-sa)?-\d|attribution|no restrictions)", re.I)

PHOTOS = {
    # правители
    "r_oleg": "Prophetic Oleg Vasnetsov", "r_igor": "Igor of Kiev titularnik", "r_olga": "Saint Olga Bruni painting",
    "r_svyatoslav": "Svyatoslav I titularnik", "r_vladimir": "Vladimir I titularnik",
    "r_yaroslav": "File:Yaroslav the Wise.jpg", "r_monomakh": "Vladimir Monomakh titularnik", "r_dolgoruky": "Yuri Dolgorukiy titularnik",
    "r_kalita": "Ivan Kalita titularnik", "r_donskoy": "Dmitry Donskoy titularnik", "r_vasily3": "Vasili III titularnik",
    "r_fyodor1": "Feodor I titularnik", "r_godunov": "Boris Godunov portrait 17th century", "r_falsedmitry": "False Dmitry I portrait",
    "r_shuisky": "Vasily Shuysky portrait", "r_alexei": "Alexei Mikhailovich portrait", "r_fyodor3": "Feodor III of Russia portrait",
    "r_sophia": "Sophia Alekseyevna regent portrait", "r_catherine1": "Catherine I of Russia portrait", "r_peter2": "Peter II of Russia portrait",
    "r_anna": "Anna Ioannovna portrait Caravaque", "r_elizabeth": "Empress Elizabeth Petrovna portrait", "r_peter3": "Peter III of Russia portrait",
    "r_paul1": "Paul I of Russia portrait Borovikovsky", "r_alexander1": "Alexander I of Russia portrait Dawe", "r_nicholas1": "Nicholas I of Russia portrait Botman",
    "r_alexander3": "Alexander III of Russia portrait Kramskoi", "r_stalin": "Joseph Stalin 1943 portrait", "r_khrushchev": "Nikita Khrushchev 1963",
    "r_brezhnev": "Leonid Brezhnev Bundesarchiv", "r_andropov": "Yuri Andropov portrait", "r_chernenko": "Konstantin Chernenko portrait",
    "r_gorbachev": "Mikhail Gorbachev 1987", "r_yeltsin": "Boris Yeltsin 1993 kremlin.ru", "r_putin": "Vladimir Putin official portrait kremlin.ru",
    "r_medvedev": "Dmitry Medvedev official portrait kremlin.ru", "r_razin": "Stepan Razin Surikov", "r_pugachev": "Emelyan Pugachev portrait",
    # биология
    "savanna": "Serengeti savanna acacia", "staph": "Staphylococcus aureus SEM", "lactobacillus": "Lactobacillus electron micrograph", "penicillium": "Penicillium mold",
    "yeast": "Saccharomyces cerevisiae yeast cells", "boletus": "Boletus edulis", "chanterelle": "Chanterelle mushroom Cantharellus", "mycelium": "Fungal mycelium",
    "lichen": "Lichen Xanthoria", "neuron": "Neuron Golgi stained", "heart_anatomy": "Heart anterior exterior view Gray", "blood_cells": "Red white blood cells SEM",
    "dna_model": "DNA double helix model", "flower_parts": "Mature flower diagram", "oak": "Quercus robur tree", "whale": "Humpback whale breaching", "dolphin": "Bottlenose dolphin",
    # химия и физика
    "sodium_water": "Sodium reacting with water", "copper_sulfate": "Copper sulfate crystals", "litmus": "Litmus paper", "hydro_dam": "Sayano-Shushenskaya dam",
    "wind_farm": "Wind turbines farm", "solar_panels": "Solar panels field", "npp": "Leningrad Nuclear Power Plant", "pulley": "Pulley block tackle", "magnet_lines": "Magnet0873",
    "telescope": "Hubble Space Telescope", "oil_rig": "Oil platform", "bridge_crimea": "Crimean Bridge",
    # география и история
    "lena_pillars": "Lena Pillars", "kizhi": "Kizhi Pogost", "moscow_city": "Moscow International Business Center", "transsib": "Trans-Siberian railway train",
    "amazon": "Amazon river aerial", "dneproges": "Dnieper Hydroelectric Station 1932", "magnitogorsk": "Magnitogorsk Iron and Steel Works", "metro_mayak": "Mayakovskaya Moscow Metro",
    "berlin_wall": "Berlin Wall 1986", "reichstag": "Reichstag building Berlin", "brest_fortress": "Brest Fortress Kholm Gate", "kremlin_wall": "Moscow Kremlin wall Red Square",
    # литература и искусство
    "griboedov": "Alexander Griboyedov portrait Kramskoi", "fonvizin": "Denis Fonvizin portrait", "derzhavin": "Gavrila Derzhavin portrait Borovikovsky", "karamzin": "Karamzin portrait Tropinin",
    "bunin": "Ivan Bunin 1937", "gorky": "Maxim Gorky 1906", "kuprin": "Aleksandr Kuprin 1912", "bulgakov": "Mikhail Bulgakov 1928", "tsvetaeva": "Marina Tsvetaeva 1911",
    "akhmatova": "Anna Akhmatova 1922", "nekrasov": "Nikolay Nekrasov Kramskoi", "tyutchev": "Fyodor Tyutchev portrait", "fet": "Afanasy Fet portrait Repin", "ostrovsky": "Alexander Ostrovsky Perov",
    "goncharov": "Ivan Goncharov portrait Kramskoi", "saltykov": "Saltykov-Shchedrin portrait Kramskoi", "leskov": "Nikolai Leskov Serov",
    "alyonushka": "Vasnetsov Alyonushka", "morozova": "Surikov Boyarynya Morozova", "unknown_woman": "Kramskoi Portrait of an Unknown Woman", "hunters": "Perov Hunters at Rest",
    "black_square": "Malevich Black Square 1915", "demon": "Vrubel Demon Seated", "kustodiev_tea": "Kustodiev Merchant's Wife at Tea",
    # музыка
    "orchestra": "Symphony orchestra concert hall", "rachmaninoff": "Sergei Rachmaninoff 1921", "shostakovich": "Dmitri Shostakovich 1942", "prokofiev": "Sergei Prokofiev 1918",
    "stravinsky": "Igor Stravinsky 1921", "vivaldi": "Antonio Vivaldi portrait", "chopin": "Frederic Chopin photo 1849", "grieg": "Edvard Grieg 1888", "louis_armstrong": "Louis Armstrong 1953",
    "guitar": "Classical guitar", "drum_kit": "Drum set", "saxophone": "Saxophone alto", "accordion": "Bayan accordion",
    # окружающий мир
    "wolf": "Gray wolf Canis lupus", "fox": "Red fox Vulpes vulpes", "hedgehog": "European hedgehog", "squirrel": "Red squirrel Sciurus vulgaris", "hare": "Mountain hare winter coat",
    "birch": "Betula pendula birch forest", "spruce": "Picea abies forest", "chamomile": "Matricaria chamomilla", "cow": "Cow pasture", "bee": "Honey bee flower",
    "snowflake": "Snowflake macro", "autumn": "Autumn forest Russia", "spring_flowers": "Galanthus snowdrops", "summer_meadow": "Summer meadow flowers",
    "earth_globe": "Globe school", "compass_photo": "Magnetic compass", "thermometer": "Thermometer outdoor", "red_book": "Amur tiger",
}

AUDIO = {
    "nutcracker": "Dance of the Sugar Plum Fairy", "nachtmusik": "Mozart Eine kleine Nachtmusik", "beethoven5": "Beethoven Symphony 5 Allegro con brio",
    "toccata": "Toccata and Fugue in D minor BWV 565", "spring_vivaldi": "Vivaldi Spring Four Seasons", "mountain_king": "In the Hall of the Mountain King",
    "bumblebee": "Rimsky-Korsakov Bumblebee", "ruslan": "Glinka Ruslan overture", "promenade": "Mussorgsky Pictures at an Exhibition",
    "nocturne": "Chopin Nocturne op 9 no 2", "danube": "Blue Danube waltz", "maple_leaf": "Maple Leaf Rag", "swan": "Saint-Saens Swan carnival",
    "slavyanka": "Proshchanie Slavyanki", "anthem_ru": "National Anthem of Russia instrumental", "kalinka": "Kalinka song", "korobeiniki": "Korobeiniki folk",
    "rach_prelude": "Rachmaninoff prelude", "st_louis_blues": "St. Louis Blues", "canon": "Pachelbel Canon D major",
}

VIDEO = {
    "v_sodium": "Sodium in water reaction", "v_toothpaste": "Elephant toothpaste", "v_flame": "Flame test video", "v_mitosis": "Mitosis time lapse",
    "v_moon": "Apollo 11 first step", "v_earth_iss": "Earth from ISS time lapse", "v_newton_cradle": "Newton's cradle", "v_volcano": "Volcano eruption lava",
    "v_lightning": "Lightning slow motion", "v_bee": "Honey bee flower video", "v_pendulum": "Foucault pendulum", "v_chameleon": "Chameleon tongue",
}

def api(params):
    url = "https://commons.wikimedia.org/w/api.php?" + urllib.parse.urlencode(dict(params, format="json"))
    for attempt in range(5):
        try:
            with urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=40) as r:
                return json.load(r)
        except Exception:
            time.sleep(4 * (attempt + 1))
    return {}

def meta(info):
    m = info.get("extmetadata", {})
    g = lambda k: re.sub(r"<[^>]+>", "", (m.get(k) or {}).get("value", "")).strip()
    return g("LicenseShortName"), g("Artist")[:80]

def search(q, kind):
    ft = {"photo": "bitmap", "audio": "audio", "video": "video"}[kind]
    for strict in (True, False):
        d = api({"action": "query", "generator": "search", "gsrsearch": q + (f" filetype:{ft}" if strict else ""), "gsrnamespace": 6, "gsrlimit": 12,
                 "prop": "imageinfo|videoinfo", "iiprop": "url|extmetadata|mime|size", **({"iiurlwidth": 1100} if kind == "photo" else {}),
                 "viprop": "derivatives|url|size", })
        pages = sorted((d.get("query", {}).get("pages", {}) or {}).values(), key=lambda p: p.get("index", 0))
        for p in pages:
            ii = (p.get("imageinfo") or [{}])[0]
            mime = ii.get("mime", "")
            lic, art = meta(ii)
            if not OK_LIC.search(lic or ""):
                continue
            if kind == "photo" and (mime not in ("image/jpeg", "image/png") or ii.get("width", 0) < 400):
                continue
            if kind == "audio" and not (mime.startswith("audio/") or mime == "application/ogg"):
                continue
            if kind == "video" and not mime.startswith("video/") and mime != "application/ogg":
                continue
            yield p["title"], ii, lic, art, (p.get("videoinfo") or [{}])[0]

def get(url):
    with urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=120) as r:
        return r.read()

def save_credits(credits):
    with open(CRED, "w", encoding="utf-8") as f:
        f.write("/* Авторство фотографий, музыки и видео из Wikimedia Commons (tools/fetch_images.py, tools/fetch_media.py) */\nSP.CREDITS = " + json.dumps(credits, ensure_ascii=False, indent=0) + ";\n")

def main():
    kind = sys.argv[1]
    txt = open(CRED, encoding="utf-8").read()
    credits = json.loads(txt[txt.index("{"):txt.rindex("}") + 1])
    if kind == "flags":
        mt = open(os.path.join(ROOT, "js", "mapdata.js"), encoding="utf-8").read()
        info = json.loads(mt[mt.index("SP.COUNTRIES = ") + 15:mt.rindex(";")])
        out = os.path.join(ROOT, "img", "flags"); os.makedirs(out, exist_ok=True)
        for c in info.values():
            i = c.get("i")
            if not i or os.path.exists(os.path.join(out, i + ".png")):
                continue
            try:
                open(os.path.join(out, i + ".png"), "wb").write(get(f"https://flagcdn.com/w160/{i}.png")); print("flag", i)
            except Exception as e:
                print("noflag", i, e)
            time.sleep(0.2)
        return
    table = {"photo": PHOTOS, "audio": AUDIO, "video": VIDEO}[kind]
    outdir = os.path.join(ROOT, {"photo": "img/photo", "audio": "media/audio", "video": "media/video"}[kind])
    os.makedirs(outdir, exist_ok=True)
    names = sys.argv[2:] or list(table)
    for n in names:
        if any(os.path.exists(os.path.join(outdir, n + e)) for e in (".jpg", ".ogg", ".mp3", ".webm", ".oga", ".opus")) and len(sys.argv) <= 2:
            continue
        got = False
        for title, ii, lic, art, vi in itertools.islice(search(table[n], kind), 8):
            try:
                if kind == "photo":
                    from PIL import Image
                    im = Image.open(io.BytesIO(get(ii.get("thumburl") or ii["url"]))).convert("RGB")
                    if im.width > 1100: im = im.resize((1100, round(im.height * 1100 / im.width)), Image.LANCZOS)
                    path = os.path.join(outdir, n + ".jpg"); im.save(path, "JPEG", quality=82, optimize=True, progressive=True)
                elif kind == "audio":
                    size = ii.get("size", 0)
                    url = ii["url"]
                    ext = os.path.splitext(urllib.parse.urlparse(url).path)[1].lower()
                    if size > 16_000_000:
                        # берём mp3-перекодировку, если оригинал слишком большой
                        der = [d for d in (vi.get("derivatives") or []) if d.get("type", "").startswith("audio/mpeg")]
                        if not der: continue
                        url, ext = der[0]["src"], ".mp3"
                    if ext not in (".ogg", ".oga", ".mp3", ".opus"): continue
                    data = get(url)
                    if len(data) > 18_000_000: continue
                    path = os.path.join(outdir, n + ext); open(path, "wb").write(data)
                else:
                    der = sorted([d for d in (vi.get("derivatives") or []) if "webm" in d.get("type", "") and (d.get("height") or 999) <= 480],
                                 key=lambda d: -(d.get("height") or 0))
                    url = der[0]["src"] if der else ii["url"]
                    data = get(url)
                    if len(data) > 15_000_000 or not data: continue
                    path = os.path.join(outdir, n + ".webm"); open(path, "wb").write(data)
                rel = os.path.relpath(path, ROOT).replace("\\", "/")
                credits[rel] = {"title": title, "author": art, "license": lic, "page": ii.get("descriptionurl", "")}
                save_credits(credits)
                print(f"OK  {n:16s} {lic:14s} {title[:70]}", flush=True)
                got = True
                break
            except Exception as e:
                print("   err", n, e, flush=True); time.sleep(2)
        if not got:
            print(f"--  {n:16s} not found ({table[n]})", flush=True)
        time.sleep(1)

if __name__ == "__main__":
    main()
