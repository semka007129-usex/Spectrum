"""Audit the local Higher Education files after higher-check.js --registry
and higher_media_check.py. This script never builds distribution packages."""
import re,json,collections
from pathlib import Path
read=lambda p:Path(p).read_text('utf-8-sig')
reg=json.loads(read("build/higher-registry.json"))
base=json.loads(read("web/js/credits.js").split("SP.CREDITS = ")[1].strip().rstrip(";"))
used=set(s for x in reg for s in x["figures"]+x["videos"])
old={k:v for k,v in base.items() if k in used}
import json,collections
data=json.loads(Path('web/data/higher/credits.js').read_text('utf8').split('CREDITS, ')[1][:-3])
import hashlib,csv,shutil
meta=base|data
rows=list(csv.reader(read('build/higher-videos.csv').splitlines(),delimiter=';'))[1:]
db={x[1]:(float(x[6]) if x[6] else None) for x in rows}
# IDs of drawings, scans of documents, reproductions and rendered objects in JPEG format.
history=set("55.6 69.12 72.10 72.13 73.5 73.10 73.11 73.12 73.14 73.18 73.19 73.22 73.23 74.16 79.7 13.2 17.4 23.1 72.1 73.1 73.2 73.3 73.4 90.3 90.4 101.3 101.4 102.3 25.22 102.8 53.5 54.28 81.20 41.5 82.29 93.12".split())
def photo(r):return bool(r["figures"] and r["figures"][0].endswith(".jpg") and r["id"] not in history)
def art(r):return bool(r["figures"]) and not photo(r)
def live(r):return bool(r["videos"] and not r['videos'][0].startswith("media/video/higher_"))
def animation(r):return bool(r["videos"]) and not live(r)
def audible(r):return bool(r['videos'] and db[Path(r['videos'][0]).name]!=None and db[Path(r['videos'][0]).name]>-float("inf"))
def count(rr,f):return sum(bool(f(x)) for x in rr)
def images(rr,sel=lambda x:True):return set(f for r in rr if sel(r) for f in r['figures'])
def videos(rr,sel=lambda x:True):return set(f for r in rr if sel(r) for f in r['videos'])
def refs(files):return set(meta[f]['title'] if f in meta else f for f in files)
def groups(rr,n):return [r for r in rr if r["n"]==n]
lessons=[r for r in reg if not r['review']]
reviews=[r for r in reg if r['review']]

from PIL import Image
from make_installer import EXCLUDE
from collections import Counter
out=Path('reports/higher-2.0.0')
out.mkdir(parents=True,exist_ok=True)
def scientific(r):
    if not live(r):return False
    f=Path(r['videos'][0]).stem
    return (f.startswith('real_field_c') and f not in {'real_field_c36','real_field_c208','real_field_c210'} or
            f in {'v_mitosis','v_cyclosis'} or
            f.removeprefix('real_sci_') in set('sun film moss flare transit prominence solution ameba ciliate euglena diatom daphnia elodea'.split()))
def ordinary(r):return live(r) and not scientific(r)
def sig(r):return live(r) and audible(r)
def illustrated(r):return r['figures'] or r['videos'] or r['diagram']
def special(r):return bool(r["visuals"])
def size(files):return sum(f.stat().st_size for f in files)
def fmt(n):return f'{n:,}'.replace(',',' ')
def mib(bytes):return f'{bytes/1048576:.1f}'.replace('.',',')
def pathlist(root):
    return [p for p in Path(root).rglob('*') if p.is_file() and not EXCLUDE.search(p.as_posix())]
def csvout(name, records):
    with (out/name).open('w',encoding='utf-8-sig',newline='') as f:
        writer=csv.writer(f,delimiter=';')
        for row in records:
            writer.writerow(["'"+s if isinstance(s,str) and s.lstrip().startswith(('=','@','+','-')) else s for s in row])
clips=videos(reg)
assets=images(reg)|clips
assert used==assets
assert set(db)=={Path(f).name for f in videos(reg)}
assert len(reg)==3708 and len(lessons)==3090 and len(reviews)==618
streams={r[1]:r for r in rows}
assert {x[0] for x in rows}=={r['id'] for r in lessons if r['videos']}
assert all('uNotebook' in r['widgets'] for r in reg)
assert all(5<=len(r['ru']['exercises'])==len(r['en']['exercises'])<=10 for r in reg)
assert len(images(reg,art)&images(reg,photo))==0
assert len(refs(images(reg)))==len(images(reg))
assert {p.as_posix() for p in Path('web/media/video').glob('real_*.webm')}=={'web/'+f for f in videos(reg,live) if '/real_' in f}
assert {p.as_posix() for p in Path('web/img/photo').glob('higher_*.jpg')}=={'web/'+f for f in images(reg) if '/higher_' in f}
assert all(special(row) for row in lessons)
assert all(row['gallery']==[] or set(row['gallery'])<=images(lessons) for row in reviews)
assert {row[0] for row in json.loads(read("build/higher-readings.json"))}=={url for r in lessons for url in r["sources"]}
assert not json.loads(read('build/higher-all-errors.json'))
assert not json.loads(read('build/higher-studio-errors.json'))
assert read("build/higher-toolprobe.log").strip()=="0 []"
assert "loop True 1" in read("build/higher-studio-test.log") and "loop False 1" in read("build/higher-studio-test.log")
for lang in ['ru','en']:
    ntasks=sum(len(r[lang]["exercises"]) for r in reg)
    assert f'completed {lang} [3708, {ntasks}, 1030, 8] []' in read('build/higher-all.log')
    assert f"all {lang} [{count(lessons,lambda r:r['figures'])}, {count(reviews,lambda r:r['gallery'])}, {sum(len(r['gallery']) for r in reviews)}, 0]" in read("build/higher-picture-full.log")
    for w in [480,760,1280]:
        assert not json.loads(read(f'build/higher-layout-{w}{lang}.json'))
        if w!=760:
            assert not json.loads(read(f'build/higher-task-{w}{lang}.json'))
            assert f"{lang} {w} {count(lessons,lambda r:r['studio'])} Counter(" in read("build/higher-studio-test.log")
    assert f'{lang} TOTAL 2231 issues 0' in read('build/higher-general.log')
    assert f'SOUND PASS {lang}' in read('build/higher-sound-ui.log')
assert read('build/higher-lifecycle.log').count('lesson, progress and navigation passed []')==3
labels={}
for r in lessons:
    for f in r['videos']+r['figures']:
        if f in r['videos']:kind='Анимация' if animation(r) else 'Приборная съёмка' if scientific(r) else 'Съёмка камерой'
        else:kind='Фотография или научный снимок' if photo(r) else 'Рисунок SVG' if f.endswith('.svg') else 'Репродукция, документ или иллюстрация'
        labels[f]=kind
hashes=set()
files=[['Файл','Категория','Байт','Ключи уроков','Длительность, с','Звук','Автор','Лицензия','Страница источника','Оригинал','SHA-256']]
for f in sorted(assets):
    p=Path('web')/f
    sha=hashlib.sha256(p.read_bytes()).hexdigest()
    assert sha not in hashes,f
    hashes.add(sha)
    cap=meta.get(f,{})
    if f.endswith('.jpg'):
        with Image.open(p) as im:im.load()
    if not (f.endswith('.svg') or f.startswith('media/video/higher_')):
        assert cap and cap['page'] and cap['license'],f
    duration=signal=''
    if f in clips:
        row=streams[p.name]
        assert sha==row[-1],f
        duration=row[2]
        signal='нет дорожки' if row[5]=='0' else 'тишина' if row[6]=='-inf' else 'есть сигнал'
    files.append([f,labels[f],p.stat().st_size,', '.join(r['key'] for r in lessons if f in r['figures'] or f in r['videos']),duration,signal,
        cap.get('attribution') or cap.get('author') or ('Spectrum' if not cap else ''),cap.get('license','Spectrum'),cap.get('page',''),cap.get('title',''),sha])
csvout('media.csv',files)
for name in ['higher-registry.csv','higher-videos.csv','higher-all.log','higher-general.log','higher-sound-ui.log','higher-lifecycle.log','higher-dict.log','higher-basic.log','higher-bench.json','higher-lazy-bench.json','higher-readings.json','higher-final.png','higher-check.log','higher-native.log','higher-current-bench.json','higher-status.log','higher-tools-1024.png','higher-tools-1920.png','higher-tools-lang.png','higher-studio-test.log','higher-task-qa.log','higher-picture-full.log','higher-layout-check.log','higher-variety.log','higher-toolprobe.log','higher-board-test.log','higher-board-10.12.png','higher-board-1.16.png','higher-board-6.20.png','higher-villus.png','higher-studio-dial-ru.png','higher-studio-match-ru.png','higher-studio-path-ru.png','higher-studio-layers-en.png','higher-studio-dial-en.png','higher-shot-24.1-ru.png','higher-shot-100.9-ru.png','higher-shot-55.29-en.png','higher-shot.log','higher-summary-ru.png','higher-summary-en.png','higher-footage-ru.png','higher-about-en.png','review-science.md','review-tech.md','review-clinical.md','review-society.md']:
    shutil.copyfile(Path('build')/name,out/name)
native_check=Path(read('build/higher-native.log').strip().split('PASS ')[-1])
native_runs=json.loads(native_check.read_text('utf-8-sig'))
assert len(native_runs)==6 and {x["platform"] for x in native_runs}=={"AnyCPU","x64","x86"}
shutil.copyfile(native_check,out/'windows.json')
for shot in ['unilesson','unitasks']:
    shutil.copyfile(native_check.parent/'AnyCPU'/'first'/(shot+'.png'),out/('windows-'+shot+'.png'))
native=pathlist('build/app') or pathlist('bin')
marker='Spectrum 2.0.0\r\nПапка создана установщиком Spectrum. Удаление: uninstall.exe или «Параметры → Приложения».\r\n'
installed=size(native+pathlist('web')+[Path('LICENSE.txt'),Path('setup/License.en.txt'),Path('build/uninstall/uninstall.exe')])+len(marker.encode())
added=[Path('web')/f for f in assets if f.startswith(('img/higher/','img/photo/higher_','media/video/real_','media/video/higher_'))]
core=pathlist('web/data/higher')+list(Path('web/js').glob('higher*.js'))+[Path('web/css/higher.css')]
extra=size(core+added)
figtypes=Counter(r['diagram'] for r in lessons if r['diagram'])
groups_order=list(dict.fromkeys(r['ru']['group'] for r in lessons))
summary=[]
for group in groups_order:
    for n in sorted(set(r['n'] for r in lessons if r['ru']['group']==group)):
        sub=groups(lessons,n)
        assert len(sub)==30 and len(groups(reviews,n))==6,n
        assert len(images(sub,photo))>=3 and len(refs(videos(sub,live)))>=4 and count(sub,sig)>=1,n
        assert count(sub,lambda r:r['workshop'])==1 and count(sub,lambda r:r['diagram'])==10,n
        summary.append([group,n,sub[0]['ru']['subject'],len(sub),sum(len(r['ru']['exercises']) for r in sub),count(sub,photo),count(sub,art),count(sub,ordinary),count(sub,scientific),count(sub,live),count(sub,sig),count(sub,animation),count(sub,lambda r:animation(r) and audible(r)),count(sub,lambda r:r["diagram"]),count(sub,lambda r:r["workshop"]),count(sub,lambda r:'uPlot' in r['widgets']),count(sub,lambda r:'uBoard' in r['widgets']),count(sub,lambda r:'uAtlas' in r['widgets']),count(sub,lambda r:r['studio']),count(sub,lambda r:r['chart']),sum(len(r['visuals']) for r in sub)])
csvout('subjects.csv',[['Направление','ID','Предмет','Уроки','Задания уроков','Фото','Иллюстрации','Камера','Научная съёмка','Реальные видео','Из них со звуком','Анимации','Из них со звуком','Схемы','Практикумы','Лабораторные графики','Математические разборы','Атлас','Дополнительные разборы','Из них с диаграммой','Предметные блоки']]+summary)
print('Size',installed,mib(installed),extra,mib(extra))
print('Camera and instrument films',[(count(reg,f),len(videos(reg,f)),len(refs(videos(reg,f))),len(videos(reg,lambda r:f(r) and audible(r)))) for f in [ordinary,scientific,live,animation]])
print('Images',[(count(reg,f),len(images(reg,f))) for f in [photo,art]], 'placements with media',count(lessons,lambda r:r['figures'] or r['videos']))
print('Gallery previews',sum(len(r['gallery']) for r in reviews),'galleries',count(reviews,lambda r:r['gallery']))
print('Studio',Counter(r["studio"] for r in lessons),'charts',sum(r["chart"] for r in lessons))
print('Tasks',Counter(len(r['ru']['exercises']) for r in reg),'diagrams',figtypes)
print('Unique files',len(assets),'Total lessons with media',count(lessons,illustrated),'interactive',count(lessons,special))

