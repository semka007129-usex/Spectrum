"""Inspect the actual streams of each Higher Education video. Run from project root."""
from pathlib import Path
import json,re,subprocess,csv,hashlib
from concurrent.futures import ThreadPoolExecutor
web=Path("web")
def read(s):return (web/s).read_text(encoding="utf-8-sig")
films=dict(re.findall(r'film\("([\d.]+)","([^"]+)"', read("js/higher-labs.js")))
for script in ("films","acoustics","footage"):
    file="data/higher/"+script+".js"
    if not (web/file).exists():continue
    records=read(file).split("addFilms(",1)[1].rsplit(")",1)[0]
    for k,v in json.loads(records).items():
        assert k not in films,k
        films[k]=v[0]
def check(film):
    f=web/"media/video"/(film+".webm")
    stat=json.loads(subprocess.check_output(["ffprobe","-v","error","-show_streams","-show_format","-of","json",str(f)]))
    video=[s for s in stat["streams"] if s["codec_type"]=="video"][0]
    audio=[s for s in stat["streams"] if s["codec_type"]=="audio"]
    db=None
    if audio:
        p=subprocess.run(["ffmpeg","-nostdin","-hide_banner","-i",str(f),"-vn","-af","astats","-f","null","-"],stderr=subprocess.PIPE,check=True)
        db=float(re.findall(r"Peak level dB: ([-\d.inf]+)",p.stderr.decode("utf-8","replace"))[-1])
    return f.name,round(float(stat["format"]["duration"]),2),video["width"],video["height"],len(audio),db,hashlib.sha256(f.read_bytes()).hexdigest()
with ThreadPoolExecutor(max_workers=3) as pool:
    names=sorted(set(films.values()))
    streams=dict(zip(names,pool.map(check,names)))
    rows=[(key,*streams[name]) for key,name in films.items()]
with Path("build/higher-videos.csv").open("w",encoding="utf-8-sig",newline="") as out:
    table=csv.writer(out,delimiter=";")
    table.writerow(["ID","Файл","Секунд","Ширина","Высота","Число звуковых дорожек","Пик, дБFS","SHA256"])
    table.writerows(rows)
print("Video records",len(rows),"unique",len({x[-1] for x in rows}),"total seconds",round(sum(x[2] for x in rows),2),"with audio",sum(bool(x[5]) for x in rows))
print("Distinct files with non-silent audio",sum(x[5] is not None and x[5]>float("-inf") for x in streams.values()))
print("Non-silent",sum(x[6] is not None and x[6]>float("-inf") for x in rows))
