"""Скачивает фотографии и иллюстрации для уроков с Wikimedia Commons.
Берутся только свободные лицензии: общественное достояние, CC0, CC BY, CC BY-SA (с указанием автора).
Запуск: python tools/fetch_images.py [имя ...]   (без аргументов — все недостающие)
Результат: web/img/photo/<имя>.jpg и web/js/credits.js (подписи об авторстве для каждой картинки).
Список картинок — словарь IMAGES ниже: имя → поисковый запрос или точное имя файла "File:…"."""
import json, os, sys, time, urllib.parse, urllib.request, io, re

ROOT = os.path.join(os.path.dirname(__file__), "..", "web")
OUT = os.path.join(ROOT, "img", "photo")
CRED = os.path.join(ROOT, "js", "credits.js")
UA = {"User-Agent": "SpectrumEducationApp/1.1 (educational desktop app)"}
OK_LIC = re.compile(r"^(public domain|pd|cc0|cc by(-sa)? ?\d|cc-by(-sa)?-\d|attribution|no restrictions)", re.I)

IMAGES = {
    # --- история ---
    "varangians": "Vasnetsov Calling of the Varangians",
    "baptism": "Vasnetsov Baptism of Prince Vladimir",
    "sofia_kiev": "Saint Sophia Cathedral Kyiv",
    "rus_town": "Vasnetsov Kiev court",
    "bogatyr": "Vasnetsov Bogatyrs",
    "batu": "Siege of Vladimir 1238 miniature",
    "nevsky": "Alexander Nevsky Nesterov",
    "kulikovo": "Kulikovo battle miniature",
    "ugra": "Standing on the Ugra River",
    "ivan3": "Ivan III of Russia portrait",
    "ivan4": "Ivan the Terrible Vasnetsov painting",
    "basil": "Saint Basil's Cathedral Moscow",
    "kremlin": "Moscow Kremlin from Bolshoy Kamenny bridge",
    "minin": "Monument to Minin and Pozharsky Red Square",
    "mikhail_romanov": "Michael I of Russia portrait",
    "peter1": "Peter the Great Kneller portrait",
    "poltava": "Battle of Poltava Louis Caravaque",
    "bronze_horseman": "Bronze Horseman monument",
    "catherine2": "Catherine II portrait Rokotov",
    "borodino": "Battle of Borodino Peter von Hess",
    "kutuzov": "Kutuzov portrait Volkov",
    "alexander2": "Alexander II of Russia portrait",
    "decembrists": "Decembrists Senate Square 1825 painting",
    "nicholas2": "Nicholas II of Russia portrait 1909",
    "lenin": "Vladimir Lenin 1920 portrait",
    "sputnik": "Sputnik 1 replica",
    "gagarin": "Yuri Gagarin 1961",
    "vostok": "Vostok spacecraft model",
    "motherland": "The Motherland Calls Volgograd",
    "t34": "T-34-85 tank museum",
    "pyramids": "All Gizah Pyramids",
    "sphinx": "Great Sphinx of Giza",
    "hammurabi": "Code of Hammurabi stele Louvre",
    "rosetta": "Rosetta Stone British Museum",
    "parthenon": "Parthenon Athens from west",
    "colosseum": "Colosseo 2020",
    "olympia": "Ancient Olympia stadium",
    "alexander_great": "Alexander Mosaic Naples",
    "lascaux": "Lascaux painting horse",
    "stonehenge": "Stonehenge 2007",
    "castle": "Burg Eltz",
    "knight": "Codex Manesse knight",
    "gutenberg": "Gutenberg Bible Library of Congress",
    "caravel": "Nao Victoria replica ship",
    "columbus": "Christopher Columbus portrait Piombo",
    "steam_engine": "Watt steam engine Madrid",
    "rurik": "Rurik monument Millennium of Russia",
    # --- география ---
    "baikal": "Lake Baikal winter ice",
    "baikal_space": "Lake Baikal from space",
    "elbrus": "Mount Elbrus",
    "kamchatka": "Klyuchevskaya Sopka volcano",
    "volga": "Volga river Samara",
    "taiga": "Taiga forest Russia",
    "tundra": "Tundra landscape",
    "steppe": "Steppe Kazakhstan grass",
    "sahara": "Sahara desert dunes",
    "rainforest": "Tropical rainforest Malaysia",
    "everest": "Mount Everest north face",
    "antarctica": "Antarctica iceberg",
    "earth": "The Blue Marble",
    "hurricane": "Hurricane Isabel from ISS",
    "aurora": "Aurora borealis over Alaska",
    "cumulus": "Cumulus clouds",
    "lightning": "Lightning over city",
    "geyser": "Strokkur geyser",
    "niagara": "Niagara Falls",
    "grand_canyon": "Grand Canyon view",
    "mountains_ural": "Ural Mountains",
    "coral": "Coral reef",
    "glacier": "Perito Moreno glacier",
    "milky_way": "Milky Way center night sky",
    # --- ОБЖ ---
    "police_car": "Police car Russia Ford Focus",
    "ambulance": "Ambulance Moscow car",
    "fire_truck": "Пожарный автомобиль Москва",
    "mchs": "EMERCOM rescuers",
    "extinguisher": "Fire extinguisher",
    "firstaid_kit": "First aid kit",
    "traffic_light": "Traffic light red signal",
    # "crosswalk": "Pedestrian crossing zebra",
    "lifebuoy": "Lifebuoy",
    "smoke_detector": "Smoke alarm",
    # --- биология ---
    "cells_micro": "Onion cells microscope",
    "amoeba": "Amoeba proteus",
    "bacteria": "Escherichia coli electron micrograph",
    "fly_agaric": "Fly agaric mushroom",
    "moss": "Moss sporophytes",
    "fern": "Fern frond",
    "sunflower": "Sunflower sky backdrop",
    "frog": "Rana temporaria",
    "eagle": "Golden eagle",
    "bear": "Brown bear Kamchatka",
    "darwin": "Charles Darwin portrait",
    "mendel": "Gregor Mendel",
    "skeleton": "Human skeleton front",
    "mitosis": "Mitosis cells fluorescence",
    "butterfly": "Papilio machaon",
    "jellyfish": "Moon jellyfish",
    "earthworm": "Lumbricus terrestris",
    # --- физика / астрономия ---
    "newton": "Isaac Newton Kneller 1689",
    "einstein": "Albert Einstein 1921 Schmutzer",
    "rainbow": "Double rainbow",
    "sun": "The Sun SDO",
    "moon": "Full Moon Luc Viatour",
    "saturn": "Saturn Cassini",
    "jupiter": "Jupiter Juno",
    "mars": "Mars true color OSIRIS",
    "iss": "International Space Station after undocking",
    "hubble_deep": "Hubble ultra deep field",
    "lomonosov": "Mikhail Lomonosov portrait",
    "tsiolkovsky": "Konstantin Tsiolkovsky",
    "galileo": "Galileo Galilei Sustermans",
    "earth_moon": "Earthrise Apollo 8",
    # --- химия ---
    "mendeleev": "Dmitri Mendeleev 1897",
    "mendeleev_table": "Mendeleev's 1869 periodic table",
    "salt_crystals": "Halite crystals",
    "rust": "Rust iron",
    "flame_test": "Flame test",
    "gold_nugget": "Gold nugget",
    "sulfur": "Native sulfur",
    "lab_glassware": "Laboratory glassware",
    # --- литература ---
    "pushkin": "Orest Kiprensky Pushkin",
    "lermontov": "Lermontov portrait Zabolotsky",
    "gogol": "Nikolai Gogol portrait Moller",
    "tolstoy": "Leo Tolstoy 1897 portrait",
    "dostoevsky": "Vasily Perov Dostoevsky",
    "chekhov": "Anton Chekhov portrait",
    "turgenev": "Ivan Turgenev Perov",
    "krylov": "Ivan Krylov portrait Bryullov",
    "yesenin": "Sergei Yesenin portrait",
    "mayakovsky": "Vladimir Mayakovsky photo",
    "blok": "Alexander Blok 1907",
    # --- музыка ---
    "tchaikovsky": "Pyotr Tchaikovsky Kuznetsov",
    "glinka": "Mikhail Glinka",
    "mozart": "Wolfgang Amadeus Mozart Barbara Krafft",
    "bach": "Johann Sebastian Bach Haussmann",
    "beethoven": "Beethoven Stieler",
    "mussorgsky": "Mussorgsky Repin portrait",
    "rimsky": "Nikolai Rimsky-Korsakov Serov",
    "violin": "Violin VL100",
    "balalaika": "Balalaika",
    "grand_piano": "Grand piano Steinway",
    "bolshoi": "Bolshoi Theatre facade",
    # --- искусство ---
    "barge_haulers": "File:Ilia Efimovich Repin (1844-1930) - Volga Boatmen (1870-1873).jpg",
    "golden_autumn": "Isaac Levitan Golden autumn",
    "girl_peaches": "Serov Girl with Peaches",
    "hermitage": "Winter Palace Saint Petersburg",
    "notre_dame": "Notre-Dame de Paris facade",
    "st_isaac": "Saint Isaac's Cathedral",
    "gzhel": "Gzhel porcelain",
    "khokhloma": "Khokhloma",
    # --- обществознание / английский / информатика ---
    "duma": "State Duma building Okhotny Ryad",
    "kremlin_senate": "Kremlin Senate",
    # "rubles": "Russian ruble coins",
    "big_ben": "Big Ben Westminster",
    "tower_bridge": "Tower Bridge London",
    "statue_liberty": "Statue of Liberty",
    "eniac": "Eniac",
    "babbage": "Charles Babbage portrait",
    "motherboard": "Motherboard ASUS",
    "lobachevsky": "Nikolai Lobachevsky",
    "pythagoras": "Pythagoras bust",
    # --- 1.5: изобретения Китая и недостающие правители (Справочник → «Правители России») ---
    "paper_china": "File:Five Steps of Papermaking - Step 3 - Casting the Paper Pulp - As described by Cai Lun in 105 CE.jpg",
    "diamond_sutra": "File:Diamond sutra.jpg",
    "fire_arrow": "File:Fire arrow rocket launcher.jpg",
    "r_oleg": "File:Russian konung Oleg by Vasnetsov 1.jpg",
    "r_igor": "File:Radzivill Igor-945.jpg",
    "r_svyatoslav": "File:Sviatoslav by Eugene Lanceray 1886.JPG",
    "r_monomakh": "File:Vladimir monomakh.jpg",
    "r_mstislav": "File:Mstislav I of Rus.jpg",
    "r_bogolyubsky": "File:Князь Андрей Боголюбский.jpg",
    "r_vsevolod3": "File:Vsevolod III the Big Nest.jpg",
    "r_daniil": "File:Daniel Alexandrovich Moskovsky.jpg",
    "r_kalita": "File:Ivan Kalita.jpg",
    "r_vasily1": "File:Vasily I and Sofia Vitovtovna - sakkos of Metropolitan Photius.jpg",
    "r_vasily2": "File:Titulyarnik - Vasily Vasiliyevich.jpg",
    "r_vasily3": "File:Vasiliy3 titularnik.jpg",
    "r_fedor1": "File:Feodor I of Russia (parsuna, 1630s, Moscow History museum).jpg",
    "r_semiboyar": "File:Władysław IV jako car Rosji kopiejka.jpg",
    "r_alexey": "File:Alexis I of Russia (1670-1680s, GIM).jpg",
    "r_ivan6": "File:Ivan VI of Russia (Romanov Gallery).jpg",
    "r_kerensky": "File:Alexander Kerensky 1917 Crop.jpg",
    "r_khrushchev": "File:Nikita Khrushchev official portrait.jpg",
    # --- 1.5 (04.11.2026): слои, окна-коллекции, ленты времени, «от малого к большому» ---
    "soil_litter": "File:Orange mushrooms on fall leaf litter, Potawatomi State Park, Wisconsin.jpg",
    "soil_humus": "File:Чорнозем.JPG",
    "soil_clay": "File:Nc-red-clay-soil-1.jpg",
    "soil_bedrock": "File:Agassiz Bedrock Outcrop.jpg",
    "zone_subtropics": "File:Сочи. Дендрарий. Пальмы.jpg",
    "zone_semidesert": "File:Steppe near Khulkhuta.jpg",
    "zone_mixed": "File:Autumn in mixed forest.jpg",
    "zone_foresttundra": "File:1989-lesotundra.jpg",
    "zone_arctic": "File:Моржи на фоне мыса Останцового, остров Хейса.jpg",
    "earth_mantle": "File:Peridotite mantle xenolith in basalt (near Mount Trumbull, Arizona, USA) (40590968485).jpg",
    "earth_outer_core": "File:Pouring the Molten Steel, Redcar Blast Furnace - geograph.org.uk - 624506.jpg",
    "earth_inner_core": "File:Iron-Meteorite - surface grinding with Widmanstätten pattern.jpg",
    "orch_woodwind": "File:Flutes and clarinet berlin.jpg",
    "orch_brass": "File:French horn front.png",
    "orch_timpani": "File:Munich - A standard set of timpani Percussion - 5647.jpg",
    "em_radio": "File:Radio telescope The Dish.jpg",
    "em_microwave": "File:Microwave Oven.jpg",
    "em_infrared": "File:Infrared dog.jpg",   # меньше 500 px — скачан вручную
    "em_uv": "File:Fluorescent minerals hg.jpg",
    "em_xray": "File:First medical X-ray by Wilhelm Röntgen of his wife Anna Bertha Ludwig's hand - 18951222.jpg",
    "em_gamma": "File:Fermi Gamma Ray All Sky (AllSky-16 Gamma1-2000GeV-Fermi-cmap car 60m gt1000).jpg",
    "skin_histology": "File:Epidermis, papillary dermis and reticular dermis.png",
    "skin_fat": "File:Adipose tissue with crumpling artifact due to insufficient fixation.jpg",
    "snail": "File:Helix pomatia june01.JPG",
    "mole": "File:Talpa europaea MHNT.jpg",
    "ant": "File:A Formica rufa sideview.jpg",
    "mole_cricket": "File:Veenmol - European mole cricket - Gryllotalpa gryllotalpa.jpg",
    "woodlouse": "File:Porcellio scaber 180463341.jpg",
    "malachite": "File:Malachite-250210.jpg",
    "eternal_flame": "File:Moscow Kremlin, Eternal flame Alexander Garden.jpg",
    "tretyakov": "File:Tretyakov Gallery, Moscow, main building .JPG",
    "russian_museum": "File:2018 SPb Mikhailovsky Palace 06.jpg",
    "gusli": "File:Russian ethnic musician-huslyar. Musician Kirill Bogomilov and his gusli (Old-Russian national multi-piece musical instrument with ancient roots). 01.jpg",
    "mariinsky": "File:Mariinsky Theatre (exterior).jpg",
    "romanesco": "File:Fractal Broccoli.jpg",
    "paramecium": "File:Paramecium caudatum Ehrenberg, 1833.jpg",
    "euglena": "File:Ehrenberg euglena viridis.jpg",
    "newt": "File:Triturus vulgaris maennchen cropped.jpg",
    "sparrow": "File:House Sparrow – wróbel zwyczajny – Passer domesticus.jpg",
    "owl": "File:Strix nebulosa (Chouette lapone) - 399.jpg",
    "soap_bubble": "File:Thin Film Interference Soap Bubble.jpg",
    "rubik": "File:Rubiks cube by keqs.jpg",
    "tin_can": "File:Konservendose-1.jpg",
    "battle_moscow": "File:RIAN archive 669663 Soviet troops head to front lines after 1941 Red Square parade.jpg",
    "leningrad_siege": "File:Ленинград блокадный. Работающий гастроном.jpg",
    "icebreaker_lenin": "File:RUS-2016-Murmansk-Icebreaker Lenin 01.jpg",
    "fisht": "File:Fisht Olympic Stadium.jpg",
    "leonov_stamp": "File:Soviet Union-1965-Stamp-0.10. Voskhod-2. First Spacewalk.jpg",
    "ladder_tissue": "File:414 Skeletal Smooth Cardiac.jpg",   # обрезано вручную: только нижняя панель (c) — сердечная мышца
    "ladder_system": "File:Diagram of the circulatory system Wellcome L0050337.jpg",
    "vitruvian": "File:Vitruvian.jpg",
    "hemoglobin": "File:Hemoglobin-3D-model-ribbons.png",
    "water_model": "File:Water-3D-balls-A.png",
}


def api(params):
    url = "https://commons.wikimedia.org/w/api.php?" + urllib.parse.urlencode(dict(params, format="json"))
    for attempt in range(5):
        try:
            with urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=40) as r:
                return json.load(r)
        except Exception as e:
            time.sleep(4 * (attempt + 1))
    return {}


def meta(info):
    m = info.get("extmetadata", {})
    g = lambda k: re.sub(r"<[^>]+>", "", (m.get(k) or {}).get("value", "")).strip()
    return g("LicenseShortName"), g("Artist")[:80]


def candidates(q, strict=True):
    if q.startswith("File:"):
        d = api({"action": "query", "titles": q, "prop": "imageinfo", "iiprop": "url|extmetadata|mime|size", "iiurlwidth": 1100})
    else:
        d = api({"action": "query", "generator": "search", "gsrsearch": q + (" filetype:bitmap" if strict else ""), "gsrnamespace": 6, "gsrlimit": 12,
                 "prop": "imageinfo", "iiprop": "url|extmetadata|mime|size", "iiurlwidth": 1100})
    pages = sorted((d.get("query", {}).get("pages", {}) or {}).values(), key=lambda p: p.get("index", 0))
    for p in pages:
        ii = (p.get("imageinfo") or [{}])[0]
        if ii.get("mime") not in ("image/jpeg", "image/png") or ii.get("width", 0) < 500:
            continue
        lic, art = meta(ii)
        if not OK_LIC.search(lic or ""):
            continue
        yield p["title"], ii.get("thumburl") or ii["url"], lic, art, ii.get("descriptionurl", "")


def main():
    os.makedirs(OUT, exist_ok=True)
    credits = {}
    if os.path.exists(CRED):
        txt = open(CRED, encoding="utf-8").read()
        credits = json.loads(txt[txt.index("{"):txt.rindex("}") + 1])
    names = sys.argv[1:] or [n for n in IMAGES if not os.path.exists(os.path.join(OUT, n + ".jpg"))]
    for n in names:
        q = IMAGES[n]
        got = False
        import itertools
        for title, url, lic, art, page in itertools.chain(candidates(q), [] if q.startswith("File:") else candidates(q, False)):
            try:
                with urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=60) as r:
                    data = r.read()
                from PIL import Image
                im = Image.open(io.BytesIO(data))
                if im.mode in ("RGBA", "LA", "PA") or (im.mode == "P" and "transparency" in im.info):
                    # прозрачный PNG: кладём на белый фон (простой convert("RGB") оставлял «квадраты» из скрытых пикселей)
                    rgba = im.convert("RGBA"); bg = Image.new("RGBA", rgba.size, (255, 255, 255, 255)); bg.alpha_composite(rgba); im = bg
                im = im.convert("RGB")
                if im.width > 1100:
                    im = im.resize((1100, round(im.height * 1100 / im.width)), Image.LANCZOS)
                im.save(os.path.join(OUT, n + ".jpg"), "JPEG", quality=82, optimize=True, progressive=True)
                credits["img/photo/" + n + ".jpg"] = {"title": title, "author": art, "license": lic, "page": page}
                print(f"OK  {n:16s} {lic:14s} {title[:70]}")
                got = True
                break
            except Exception as e:
                print("   err", n, e)
                time.sleep(3)
        if not got:
            print(f"--  {n:16s} not found ({q})")
        time.sleep(1.2)
        with open(CRED, "w", encoding="utf-8") as f:
            f.write("/* Авторство фотографий из Wikimedia Commons (заполняет tools/fetch_images.py) */\nSP.CREDITS = " + json.dumps(credits, ensure_ascii=False, indent=0) + ";\n")


if __name__ == "__main__":
    main()
