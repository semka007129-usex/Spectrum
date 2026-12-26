"""Draw original, language-neutral teaching figures for Spectrum in SVG.
Run from the root of the project. Each caption is localised by higher-labs.js."""
from math import sin, cos, pi, atan2, hypot, sqrt, exp
from html import escape
from pathlib import Path
import xml.etree.ElementTree as ET
import sys
dest=Path("web/img/higher")
dest.mkdir(parents=True,exist_ok=True)
ink="#243858"; grey="#93a6c1"; pale="#e4ebf6"; blue="#3958cd"; ice="#dfe8ff"
mint="#ccf3e7"; green="#008379"; sand="#ffedc8"; gold="#bd6922"
pink="#ffdee2"; red="#cc365c"; purple="#804caa"; lilac="#ecddfe"
white="#ffffff"; bg="#f8faff"; no="none"
items=[]; records={}; names=set()
def save(k,name,ru,en):
    assert name not in names and k not in records,k
    names.add(name)
    svg='<svg xmlns="http://www.w3.org/2000/svg" width="720" height="300" viewBox="0 0 720 300"><rect width="720" height="300" rx="18" fill="'+bg+'"/><g stroke-linecap="round" stroke-linejoin="round">\n'+'\n'.join(items)+'\n</g></svg>'
    ET.fromstring(svg)
    (dest/(name+".svg")).write_text(svg,encoding="utf-8")
    records[k]="|".join([k,name+".svg",ru,en])
    items.clear()
def tag(kind,**attrs):
    fmt=lambda s:str(round(s,2)) if type(s)==float else str(s)
    props=" ".join(f'{k.replace("_","-")}="{fmt(v)}"' for k,v in attrs.items() if v is not None)
    items.append(f'<{kind} {props}/>')
def path(d,c=ink,w=4,f=no,dash=None):
    tag("path",d=d,stroke=c,stroke_width=w,fill=f,stroke_dasharray=dash)
def line(x,y,a,b,c=ink,w=4,dash=None):path(f"M{x:g} {y:g}L{a:g} {b:g}",c,w,no,dash)
def curve(points,c=blue,w=4,dash=None):
    path('M'+' '.join(f'{x:.2f},{y:.2f}' for x,y in points),c,w,no,dash)
def oval(x,y,a,b,f,c=no,w=2):
    tag("ellipse",cx=x,cy=y,rx=a,ry=b,fill=f,stroke=c,stroke_width=w)
def dot(x,y,r,f,c=no,w=2):oval(x,y,r,r,f,c,w)
def box(x,y,a,b,f=white,c=ink,w=3,r=6):
    tag("rect",x=x,y=y,width=a,height=b,fill=f,stroke=c,stroke_width=w,rx=r)
def text(x,y,s,c=ink,size=24):
    items.append(f'<text x="{x:g}" y="{y+size*.34:g}" font-family="Arial,sans-serif" font-size="{size}" fill="{c}" text-anchor="middle" font-weight="bold">{escape(str(s))}</text>')
def arr(x,y,a,b,c=ink,w=4):
    t=atan2(b-y,a-x)
    line(x,y,a,b,c,w)
    for u in (-.56,.56):line(a,b,a-13*cos(t+u),b-13*sin(t+u),c,w)
def pin(x,y,n,c=blue):
    dot(x,y,18,c,white,2)
    text(x,y,n,white,19)
def mark(x,y,a,b,n,c=blue):
    line(x,y,a,b,c,2)
    dot(a,b,4,c);pin(x,y,n,c)
def polar(x,y,r,t):return (x+r*cos(t),y+r*sin(t))
def grid(x,y,col,row,step):
    for i in range(col+1):line(x+i*step,y,x+i*step,y+row*step,pale,2)
    for j in range(row+1):line(x,y+j*step,x+col*step,y+j*step,pale,2)
# Anatomy. Two bones in a capsule and a fluid-filled cavity.
oval(360,150,108,123,mint,green,5)
for y,s in ((12,1),(288,-1)):
    items.append(f'<g transform="translate(360,{y}) scale(1,{s})">')
    path("M-38 0 L-40 49 Q-106 110 -54 117 Q0 133 54 117 Q106 110 40 49 L38 0",gold,3,sand)
    path("M-76 99 Q-67 130 0 126 Q67 130 76 99",blue,9)
    items.append("</g>")
mark(108,70,294,57,1,green);mark(594,80,411,131,2,blue);mark(98,204,330,150,3,ink)
save("90.9","synovial","Схема сустава в разрезе. 1 — капсула, 2 — суставной хрящ, 3 — полость с жидкостью.","Section through a joint. 1 marks the capsule, 2 articular cartilage and 3 the fluid-filled cavity.")
for i in range(6):
    y=40+i*44
    path(f"M165 150 C215 150 193 {y} 270 {y} H448 Q500 {y} 555 150",red if i<3 else purple,5)
    for x in [282,354,425]:
        if i:line(x,y-44,x+15,y,purple,3)
line(68,150,166,150,red,25);line(555,150,656,150,blue,28)
arr(88,150,145,150,white);arr(581,150,636,150,white)
for i,x in enumerate((119,360,608)):pin(x,102 if i!=1 else 40,i+1)
save("90.14","capillaries","От артериолы (1) к венуле (3) можно пройти по разным ветвям капиллярной сети (2).","Trace different branches of the capillary bed (2) from the arteriole (1) to the venule (3).")
def branch(x,y,dx,w,lev):
    if lev==0:return
    for s in (-1,1):
        a,b=x+dx*s,y+45
        line(x,y,a,b,green,w+5);line(x,y,a,b,mint,w)
        branch(a,b,dx/2,w*.56,lev-1)
line(360,29,360,92,green,38);line(360,29,360,92,mint,31)
for y in range(34,84,12):line(345,y,375,y,green,3)
branch(360,92,165,21,4)
mark(460,47,359,51,1);mark(100,77,212,133,2);mark(530,208,628,217,3)
save("90.15","airways","Условная симметричная схема. Найди трахею (1), главный бронх (2) и меньшие ветви (3).","A simplified symmetric model. Find the trachea (1), a main bronchus (2) and smaller airways (3).")
for y,fill,c in [(90,ice,blue),(210,pink,red)]:
    box(75,y-47,570,94,fill,c,3,43)
for i in range(7):
    oval(116+i*80,217,24,14,red);oval(116+i*80,217,14,7,"#ff879a")
line(95,150,624,150,purple,4)
arr(270,78,270,188,blue,6);text(211,82,"O₂",blue,30)
arr(452,191,452,78,green,6);text(519,83,"CO₂",green,30)
save("90.16","alveolar","Воздух альвеолы вверху, кровь капилляра внизу. Газы пересекают тонкий барьер в противоположных направлениях.","Alveolar air above, blood below. The two gases cross the thin barrier in opposite directions.")
path("M139 245 Q360 -13 581 245",red,19)
path("M408 35 L408 169 C435 242 523 211 513 265",gold,34)
path("M409 35 L409 169 C435 242 523 211 513 265",sand,22)
mark(132,102,246,152,1,red);mark(569,43,409,81,2,gold)
save("90.17","diaphragm","Купол диафрагмы (1) отделяет грудную полость от брюшной. Пищевод (2) проходит через отверстие.","The domed diaphragm (1) separates the thoracic and abdominal cavities. The oesophagus (2) passes through an opening.")
path("M71 225 H649 V272 H71 Z",no,0,pink)
for i in range(10):
    x=71+i*58
    path(f"M{x} 226 C{x+6} 204 {x+5} 57 {x+29} 57 S{x+52} 204 {x+58} 226",red,4,pink)
    path(f"M{x+20} 250 L{x+29} 98 L{x+39} 250",green,4)
path("M71 225 V272 H651 V225",red,4)
mark(80,34,158,57,1);arr(490,26,490,86,blue)
save("90.18","villi","Одна ворсинка отмечена цифрой 1. Сравни длину волнистой поверхности с шириной рисунка.","One villus is marked 1. Compare the length of the folded surface with the width of the drawing.")
oval(321,150,117,115,mint,green,5)
box(194,97,37,106,bg,no,0,0)
path("M217 98 L242 98 M217 202 L242 202",green,5)
for y in (119,177):
    line(94,y,275,y,red,18)
for i in range(5):
    t=i*2*pi/5;oval(*polar(317,150,38,t),36,38,pink,red,6)
arr(102,119,189,119,white);arr(184,177,106,177,white)
path("M429 165 Q436 178 487 178 H613 M428 203 Q432 214 485 214 H613",green,6)
box(417,181,199,30,mint,no,0,0);arr(482,194,595,194,green,5)
mark(510,54,377,115,1,red);mark(112,252,236,230,2,green)
save("90.21","renal","Внутри капсулы (2) расположен капиллярный клубочек (1). Зелёная стрелка показывает отток фильтрата в каналец.","The glomerular capillary tuft (1) lies inside the capsule (2). Green marks filtrate entering the tubule.")
box(25,20,670,77,pink,no);box(25,98,670,182,sand,no)
d="M130 42 H218 Q277 42 277 87 V192 A83 64 0 0 0 443 192 V79 Q443 42 485 42 H590"
path(d,blue,38);path(d,ice,30)
arr(277,103,277,187);arr(443,191,443,107)
pin(134,58,1,red);pin(134,173,2,gold)
save("90.22","henle","Петля нефрона. Из коркового вещества (1) каналец спускается в мозговое (2) и возвращается обратно.","The nephron loop descends from the cortex (1) into the medulla (2) and ascends again.")
for s in [-1,1]:
    items.append(f'<g transform="translate(360,0) scale({s},1)">')
    path("M131 33 C242 -5 233 162 150 131 C117 122 163 77 133 70 Q112 40 131 33Z",red,4,pink)
    path("M147 87 C109 98 133 164 47 200",green,10)
    arr(120,126,91,170,blue)
    items.append("</g>")
oval(360,209,71,41,mint,green,4);line(360,248,360,281,green,14)
arr(393,249,393,279,blue)
mark(72,168,250,159,1);mark(545,259,359,267,2)
save("90.24","urinary","Парные мочеточники (1) идут к мочевому пузырю. Из него ведёт один мочеиспускательный канал (2).","Two ureters (1) lead to the bladder. One urethra (2) leads out of it.")
oval(354,150,176,132,white,blue,4)
for s in (-1,1):
    items.append(f'<g transform="translate(354 150) scale({s} 1)">')
    path("M0 -12 C40 -12 39 -56 99 -89 C94 -29 34 -30 100 39 C135 99 72 105 53 73 Q29 18 0 18",purple,2,lilac)
    items.append("</g>")
dot(354,151,7,white,purple)
mark(125,68,295,115,1,purple);mark(611,173,489,168,2,blue)
save("90.26","cord","Поперечный срез спинного мозга. Серое вещество (1) напоминает бабочку, белое вещество (2) окружает его.","Spinal cord cross section. White matter (2) surrounds butterfly-shaped grey matter (1).")
path("M78 242 L78 120 C78 14 178 21 178 93 Q192 235 198 96 C205 8 324 25 324 94 Q329 175 340 90 C350 2 456 40 459 108 Q476 281 485 98 C490 36 619 20 632 113 L632 242 Z",purple,6,lilac)
path("M105 242 V125 Q127 25 159 137 Q191 266 220 121 C226 59 288 39 301 113 Q321 202 365 106 Q401 20 433 144 Q470 305 506 141 Q568 26 605 137 V242",white,12,white)
mark(87,24,125,43,1);mark(554,257,470,178,2)
save("90.28","cortex","Валик извилины (1) и борозда (2). Проследи непрерывный поверхностный слой коры.","A gyrus (1) and a sulcus (2). Trace the continuous surface layer of cortex.")
def membrane(gap=False):
    for x in range(60,672,25):
        if gap and abs(x-360)<52:continue
        for y,s in ((112,1),(188,-1)):
            for j in [-5,5]:path(f"M{x+j} {y} l0 {s*21} l4 {s*10}",green,4)
            dot(x,y,10,mint,green,3)
    if gap:
        for x in (318,402):box(x-24,85,48,130,lilac,purple,4,22)
def particles():
    for x,y in [(91,45),(185,62),(230,32),(417,61),(482,48),(544,66),(153,48),(602,42),(254,75),(295,39),(529,28),(118,72),(151,236),(524,260),(322,231)]:
        dot(x,y,10,red)
membrane();mark(120,49,135,112,1);mark(488,254,459,155,2)
save("96.5","bilayer","У липидов полярные головки (1) обращены к воде, углеводородные хвосты (2) направлены внутрь бислоя.","Polar heads (1) face water. Hydrocarbon tails (2) point towards the bilayer interior.")
for k,gap in enumerate((False,True)):
    membrane(gap);particles();arr(360,51,360,245,blue,6)
    if gap:save("91.6","channel","Один из вариантов облегчённой диффузии. Частицы проходят по белковому каналу вдоль градиента концентрации.","One form of facilitated diffusion. Particles move down a concentration gradient through a protein channel.")
    else:save("91.5","passive","Стрелкой показан суммарный перенос частиц, способных пересечь липидный слой самостоятельно.","The arrow shows net movement of particles that can cross the lipid layer unaided.")
membrane(True)
for a,b,c in [(230,47,red),(501,255,blue)]:
    text(a,b,"3 Na⁺" if c==red else "2 K⁺",c,26)
arr(348,247,348,40,red,5);arr(371,40,371,247,blue,5)
text(173,249,"ATP",purple)
save("91.8","pump","Клетка внизу. За цикл насос выводит три иона натрия и вводит два иона калия. Стрелки показывают итог переноса.","Cell interior below. The pump exports three sodium ions and imports two potassium ions per cycle. Arrows show net transport.")
for i in range(2):
    x=180+360*i
    box(x-127,70,254,158,ice,blue,4,24)
    for dx in range(-90,105,45):
        text(x+dx,95,"−" if not i else "+",ink)
        text(x+dx,49,"+" if not i else "−",ink)
    text(x,157,"−70 mV" if i==0 else "+20 mV",blue,29)
arr(331,155,389,155,green,6)
save("91.11","depolarisation","Пример изменения потенциала относительно наружной среды. При деполяризации он становится менее отрицательным и может перейти через ноль.","Example of potential relative to the exterior. During depolarisation it becomes less negative and may cross zero.")
line(67,160,657,160,purple,16)
for x in [80,227,374,521]:
    box(x,126,117,68,mint,green,4,25)
    for i in [20,41,62,83]:line(x+i,131,x+i,189,green,2)
for x in [212,359]:
    path(f"M{x} 126 q73.5 -147 147 0",blue,4)
    arr(x+133,101,x+147,126,blue)
mark(182,251,211,167,1);mark(500,242,560,179,2,green)
save("91.14","saltatory","Потенциал действия возобновляется в узлах (1) между участками миелина (2). Дуги обозначают последовательность возбуждения.","Action potentials regenerate at nodes (1) between myelinated segments (2). Arcs indicate successive excitation.")
for y,l in [(87,252),(223,207)]:
    line(360-l,y-45,360-l,y+45,ink,8);line(360+l,y-45,360+l,y+45,ink,8)
    for i in (-1,1):
        for d in (-26,26):line(360+i*l,y+d,360+i*(l-182),y+d,red,6)
    line(201,y,519,y,blue,11)
    for x in [218,242,266,290,314,406,430,454,478,502]:
        for d in (-1,1):line(x,y,x+7,y+d*15,blue,3)
save("91.16","sarcomere","Сравни саркомер до и после укорочения. Расстояние между тёмными Z-дисками меняется, длина тонких и толстых нитей сохраняется.","Compare the sarcomere before and after shortening. Dark Z discs move closer while the filaments retain their lengths.")
for i in range(2):
    x=190+340*i
    oval(x,144,135,112,ice,blue,3)
    path(f"M{x-106} 188 q106 {-148 if not i else -58} 212 0",red,10)
    arr(x,25,x,99 if i else 61,green,6)
    pin(x,270,i+1)
save("91.25","inspiration","Покой (1) и вдох (2). При сокращении купол диафрагмы опускается, объём грудной полости увеличивается. Модель условная.","Rest (1) and inspiration (2). The diaphragm contracts and descends, increasing thoracic volume. Simplified view.")
def cell(x,y,r):
    dot(x,y,r,lilac,purple,3);dot(x-r*.16,y-r*.16,r*.36,purple)
def epithelium(n,w,h,y):
    base=(720-n*w)/2
    for i in range(n):
        x=base+i*w
        box(x,y-h,w,h,lilac,purple,3,min(w,h)*.18)
        oval(x+w/2,y-.43*h,min(w*.28,25),min(h*.28,26),purple)
    line(base-9,y+5,720-base+9,y+5,green,5)
for i,n,w,h,name,ru,en in [(10,4,143,33,"pavement","Широкие плоские клетки","Thin, wide cells"),(11,7,82,82,"cube","Высота клетки сопоставима с шириной","Cell height is similar to width"),(12,9,64,158,"column","Высота клетки больше ширины","Each cell is taller than it is wide")]:
    epithelium(n,w,h,157+h/2)
    save("92."+str(i),name,ru+". Зелёная линия отмечает базальную мембрану под одним слоем эпителия.",en+". The green line marks the basement membrane beneath this single layer of epithelium.")
epithelium(9,64,79,238);epithelium(8,72,48,159);epithelium(6,96,33,111);epithelium(4,144,27,78)
# basement membrane is only under the basal layer
items[:]=[s for s in items if not(green in s and '243' not in s)]
arr(44,231,44,55,ink)
save("92.14","strata","От основания к поверхности. В многослойном плоском эпителии форму оценивают по поверхностным клеткам.","From base to surface. The superficial cells determine the classification of stratified squamous epithelium.")
for y in [52,114,181,245]:
    curve([(x,y+12*sin(x/44+y)) for x in range(47,680,3)],gold,5)
for x,y in [(150,100),(340,187),(515,90)]:
    path(f"M{x-93} {y+21} q44 -12 66 -32 q30 -24 47 -8 l72 -8 q-35 15 -76 42 q-16 12 -52 1 Z",purple,2,lilac)
    oval(x-10,y,19,10,purple)
mark(548,257,353,184,1,purple);mark(635,54,611,116,2,gold)
save("92.15","fibroblast","Удлинённые фибробласты (1) среди волокон внеклеточного матрикса (2).","Elongated fibroblasts (1) among extracellular matrix fibres (2).")
for row in range(3):
    for i in range(6-row%2):
        x=112+99*i+48*(row%2);y=69+83*row
        dot(x,y,48,sand,gold,2);dot(x,y,39,white)
        oval(x+3,y+40,13,5,purple)
mark(111,25,114,70,1,blue);mark(647,182,610,108,2,purple)
save("92.16","adipose","Схема белой жировой ткани. Большая капля липида (1) занимает почти всю клетку. Ядро (2) смещено к краю.","White adipose tissue. A large lipid droplet (1) fills most of the cell and the nucleus (2) lies near the edge.")
for r in range(129,18,-20):
    dot(356,150,r,sand,gold,3)
    for i in range(r//6):
        x,y=polar(356,150,r-9,i*2*pi/(r//6))
        oval(x,y,6,4,purple)
dot(356,150,23,white,gold,2)
mark(105,63,346,146,1);mark(579,245,445,219,2)
save("92.18","osteon","Остеон в поперечном сечении. Вокруг центрального канала (1) заметны концентрические пластинки (2).","Transverse section of an osteon. Concentric lamellae (2) surround the central canal (1).")
for i in range(3):
    for j in range(6):
        x=103+98*j+19*(i%2);y=70+79*i
        if (i,j)==(1,2):
            cell(x,y,38);mark(322,31,x,y,2,purple)
        elif (i,j) in ((0,3),(2,1)):
            for dx,dy in [(0,0),(-15,8),(13,-14)]:dot(x+dx,y+dy,6,green)
        else:
            oval(x,y,39,27,red);oval(x,y,21,14,pink)
mark(646,195,613,151,1,ink)
save("92.19","blood","Эритроциты (1), лейкоцит (2) и мелкие тромбоциты в жидком матриксе. Численные соотношения условны.","Red cells (1), a white cell (2) and small platelets suspended in a fluid matrix. Relative counts are schematic.")
for j in range(3):
    circlex=156+j*200
    cell(circlex,142,69)
    for i in range(4):
        x,y=polar(circlex,142,44,i*pi/2)
        dot(x,y,13,sand,gold,2)
    for i in range(j+1):dot(circlex+23-i*20,238,7,gold)
line(55,262,669,262,red,28);arr(503,262,585,262,white,4)
save("92.28","endocrine","Эндокринные клетки выделяют вещества в окружающую жидкость. Затем вещества поступают в капилляр, показанный красным.","Endocrine cells release products into surrounding fluid. The products then enter a capillary, shown in red.")
for i in range(7):
    x=86+i*90
    for y in [81,220]:
        oval(x,y,48,14,lilac,purple,2);oval(x,y,21,7,purple)
for x in [170,314,462]:
    oval(x,150,44,27,red);oval(x,150,23,13,pink)
arr(546,150,635,150)
save("92.30","endothelium","Один слой плоских эндотелиальных клеток обращён к просвету сосуда. На продольном срезе видны две противоположные стенки.","A single layer of flat endothelial cells faces the lumen. A longitudinal section shows opposite vessel walls.")
for i,n in enumerate([4,4,9]):
    x=130+i*230;pin(x,39,i+1)
    r=(29,43,29)[i];m=int(sqrt(n))
    for j in range(n):cell(x+((j%m)-(m-1)/2)*(r*2+5),169+((j//m)-(m-1)/2)*(r*2+5),r)
save("95.2","growth","От исходного поля (1) к двум вариантам роста. Сравни увеличение размеров клеток (2) с увеличением их числа (3).","Compare the initial field (1) with larger cells (2) or a greater number of cells (3).")
for i,r in enumerate([72,44]):
    for j in range(2):cell(95+158*j+i*365,147,r)
arr(334,147,400,147)
save("95.5","atrophy","Модель уменьшения размера клеток. На обоих рисунках их одинаковое количество.","A model of reduced cell size. Both fields show the same number of cells.")
for j in range(2):
    x=196+j*319;cell(x,150,103)
    for i in range(2+j*8):
        a,b=polar(x,150,66,2*pi*i/10)
        dot(a,b,11+6*j,sand,gold,2)
arr(321,150,385,150)
save("95.8","droplets","В клетке справа показано накопление жировых капель. По схеме нельзя судить о причине изменения.","Lipid droplets accumulate in the cell on the right. The illustration alone cannot identify the cause.")
for i,m in enumerate([2,4]):
    x=193+330*i
    for j in range(3):
        for d in range(3):cell(x+(j-1)*(55+i*34),151+(d-1)*(55+i*34),26)
arr(302,150,397,150)
save("95.12","oedema","Справа увеличен объём жидкости между клетками. Размер самих клеток на двух схемах одинаков.","On the right the volume of fluid between cells has increased. The cells themselves are the same size.")
for i in range(2):
    x=72+i*343
    for y in [112,188]:line(x,y,x+231,y,red,8)
    arr(x+13,150,x+77,150,blue)
    if i: path(f"M{x+86} 112 q38 64 87 0Z",purple,4,lilac)
    else: arr(x+131,150,x+206,150,blue)
save("95.15","thrombus","Сравни свободный просвет и просвет с пристеночным тромбом. В примере перекрыта только часть сосуда.","Compare a clear lumen with a mural thrombus. Only part of the lumen is occluded here.")
for i in range(8):
    for j in range(3):
        x=143+62*i;y=73+60*j
        if (i,j) in [(3,2),(4,2)]:y+=49
        cell(x,y,28)
for a,b in [(94,302),(418,630)]:line(a,225,b,225,green,6)
arr(359,143,359,211,red,6)
save("95.27","invasion","Условная граница ткани показана зелёным. Часть клеток выходит за её пределы.","Green marks a tissue boundary. Some cells have crossed it.")
for i in range(4):
    path(f"M210 {64+i*42} q147 70 274 0",green,32)
    path(f"M210 {64+i*42} q147 70 274 0",mint,24)
for x,y,r in [(154,59,18),(159,129,24),(185,237,19),(536,79,23),(572,135,18),(506,212,15),(569,246,21)]:dot(x,y,r,ice,blue,3)
mark(357,264,369,226,1);mark(610,68,540,80,2)
save("96.8","golgi","Стопка уплощённых цистерн аппарата Гольджи (1) и транспортные пузырьки (2).","Stacked flattened cisternae of the Golgi apparatus (1) and transport vesicles (2).")
box(107,35,506,230,sand,gold,6,110)
path("M196 58 Q56 152 196 240 H510 Q657 150 510 58 H475 V161 Q460 195 445 161 V58 H397 V151 Q382 185 367 151 V58 H320 V150 Q305 184 290 150 V58 H246 V146 Q231 180 216 146 V58 Z",red,6,pink)
mark(77,47,134,76,1,gold);mark(589,194,449,161,2,red)
save("96.9","mitochondrion","Условный разрез митохондрии. 1 — наружная мембрана, 2 — складка внутренней мембраны, или криста.","Schematic mitochondrial section. 1 marks the outer membrane and 2 a fold of the inner membrane, or crista.")
for i,(c,f) in enumerate([(red,pink),(green,mint),(blue,ice)]):
    x=168+i*192
    if i<2:line(x,153,x+192,153,grey,8)
    if i==0:dot(x,153,64,f,c,4)
    elif i==1:path('M360 77 L435 136 L407 220 H313 L285 136Z',c,4,f)
    else:box(x-72,96,144,114,f,c,4,10)
    pin(x,153,i+1,c)
save("96.10","nucleotide","Состав нуклеотида. Фосфат (1) и азотистое основание (3) связаны с сахаром (2). Показаны группы, без отдельных атомов.","Nucleotide components. Phosphate (1) and a nitrogenous base (3) are linked to a sugar (2). Groups, rather than individual atoms, are shown.")
for i,(a,b) in enumerate(zip("AACGTG","TTGCAC")):
    x=145+i*87
    for y,v in [(79,a),(218,b)]:
        c=blue if v in 'AT' else green
        box(x-33,y-32,66,64,white,c,3);text(x,y,v,c,30)
    for k in ([-7,7] if a in 'AT' else [-13,0,13]):line(x+k,116,x+k,181,grey,3,"5 6")
for x,y,s in [(60,79,'5′'),(60,218,'3′'),(664,79,'3′'),(664,218,'5′')]:text(x,y,s)
save("96.11","basepairs","Две цепи ДНК направлены противоположно. В парах A–T и G–C разное число водородных связей.","DNA strands run in opposite directions. A–T and G–C pairs have different numbers of hydrogen bonds.")
for i in range(9):
    x=110+62*i;c=[blue,green,purple][i//3]
    box(x-27,92,54,70,white,c);text(x,127,"AUGGCUUAA"[i],c,29)
for j in range(3):
    x=172+186*j
    path(f"M{x-85} 180 v14 h170 v-14",ink,3);pin(x,226,j+1)
text(45,126,"5′");text(668,126,"3′")
save("96.12","codons","Фрагмент мРНК разделён на тройки в выбранной рамке считывания. Прочитай каждый кодон от 5′ к 3′.","An mRNA fragment grouped into triplets in one reading frame. Read each codon from 5′ to 3′.")
for j in range(2):
    x=240+j*240;c=[blue,red][j]
    for s in (1,-1):line(x+37*s,56,x-37*s,245,c,25)
    dot(x,151,17,c,white,3)
    for y in (95,205):
        for s in (1,-1):line(x+22*s-11,y,x+22*s+11,y,white,5)
line(127,95,587,95,grey,2,"8 10")
save("96.20","homologues","Пара гомологичных хромосом после репликации. Отметки показывают соответствующие положения генов на хроматидах.","A pair of homologous chromosomes after replication. The marks indicate corresponding gene positions on the chromatids.")
def network(points,edges,colours=None,high="",arrow=False,labels=None):
    if colours is None:colours={}
    for e in edges.split():
        i,j=map(int,e)
        x,y=points[i];a,b=points[j]
        c,w=(green,9) if e in high.split() else (grey,5)
        if arrow:
            k=28/hypot(a-x,b-y)
            arr(x,y,a-(a-x)*k,b-(b-y)*k,c,w)
        else:line(x,y,a,b,c,w)
    for i,(x,y) in enumerate(points):
        dot(x,y,24,colours.get(i,blue),white,3)
        text(x,y,labels[i] if labels else "ABCDEFGH"[i],white,19)
net=[(82,153),(223,61),(223,239),(364,149),(495,61),(495,239),(634,150)]
network(net,'01 02 13 23 34 35 45 46 56',{3:red})
save("9.1","degree","Вершина D выделена красным. Сколько рёбер к ней подходит? Проверь подсчёт по соседям.","D is marked red. Count incident edges and check by listing its neighbours.")
network(net,'01 02 13 23 34 35 45 46 56',{i:[red,purple,purple,green,blue,blue,gold][i] for i in range(7)})
save("9.2","layers","Цвета обозначают слои по расстоянию от A. За сколько шагов можно дойти до G?","Colours show layers by distance from A. How many steps does it take to reach G?")
tree=[(360,46),(198,146),(522,146),(102,249),(287,249),(437,249),(617,249)]
network(tree,'01 02 13 14 25 26')
save("9.3","tree","Проследи путь от D к G. Попробуй найти другой простой путь между теми же вершинами.","Trace the path from D to G. Can you find another simple path between them?")
network(net,'01 02 13 23 34 35 46 56',{},'01 13 34 46 56 35 23 02')
save("9.4","tour","Начни в A. Вернись в A, пройдя каждое ребро ровно один раз. В D можно бывать повторно.","Return to A after using each edge exactly once. You can visit D more than once.")
network(net,'01 02 12 23 34 35 45 46 56',{},'23')
save("9.11","bridge","Удаление зелёного ребра разделит граф. Проверь, произойдёт ли то же при удалении AB.","Removing the green edge disconnects the graph. Would removing AB do the same?")
network(net,'01 02 12 13 23 34 35 46 56',{3:red})
save("9.12","cutpoint","Мысленно убери D и все ведущие к ней рёбра. Какие пары вершин потеряют связь?","Remove D and all incident edges. Which pairs become disconnected?")
network(net,'01 02 12 13 23 34 35 46 56 45',{},'02 23 35 56')
save("9.14","distance","Путь A–C–D–F–G содержит четыре ребра. Найди другой маршрут той же длины.","Path A–C–D–F–G uses four edges. Find a different route of the same length.")
bip=[(148,52),(148,150),(148,248),(572,52),(572,150),(572,248)]
network(bip,'03 04 13 14 15 24 25',{3:green,4:green,5:green})
save("9.16","bipartite","Проверь, что у каждого ребра концы принадлежат разным долям. На пересечениях без точек вершин нет.","Check that each edge joins different parts. Crossings without dots are not vertices.")
hexagon=[polar(360,150,112,t*pi/3) for t in range(6)]
network(hexagon,'01 12 23 34 45 50 03 14 25')
save("9.17","regular","У каждой из шести вершин одинаковая степень. Считай только отмеченные вершины.","All six vertices have the same degree. Only the marked points are vertices.")
network([(89,228),(199,51),(308,228),(199,157)],"01 12 20 03 13 23")
network([(433,231),(433,58),(624,58),(624,231)],"01 12 20 03 13 23")
save("9.18","planar","Один граф нарисован двумя способами. Слева прямые рёбра не пересекаются вне вершин, хотя справа есть пересечение.","The same graph has two drawings. On the left edges meet only at vertices although the right drawing has a crossing.")
network(net,'01 02 13 23 34 35 46 56',{},'',True)
save("9.21","dag","Прочитай дуги как зависимости. B и C можно поставить в разном порядке, но обе должны предшествовать D.","Read arcs as dependencies. B and C can swap positions, but both must precede D.")
network(net,'01 02 12 13 23 34 35 45 46 56',{},'01 02 13 35 45 56')
save("9.25","spanning","Зелёные рёбра соединяют все вершины исходного графа. Сосчитай их и проверь отсутствие цикла.","Green edges connect every vertex of the original graph. Count them and check for cycles.")
network(net,'01 02 13 23 34 35 46 56',{0:green,3:green,6:green})
save("9.28","independent","Узлы A, D и G выделены зелёным. Проверь, есть ли ребро между любыми двумя из них.","A, D and G are green. Is there an edge between any two of them?")
network([(163,157),(300,56),(300,236),(480,56),(480,236),(624,149)],'01 02 12 13 24 34 35 45',{0:red,1:blue,2:green,3:green,4:blue,5:red})
save("9.30","colouring","Треугольник ABC требует хотя бы трёх цветов. Проверь, что трёх достаточно и для всего графа.","Triangle ABC requires at least three colours. Check that three suffice for the whole graph.")
network(tree,'01 02 13 14 25 26',{i:green for i in range(3,7)})
save("29.21","leaves","Вершины без дочерних узлов выделены зелёным. Корень дерева находится вверху.","Nodes without children are green. The root is at the top.")
network(tree,'01 02 13 14 25 26',{0:red,1:green,2:green},labels="1234567")
save("29.25","bfs","Номера показывают обход по уровням слева направо. Какой узел обрабатывается сразу после 3?","Numbers show a left-to-right breadth-first traversal. Which node is visited after 3?")
network(tree,'01 02 13 14 25 26',{0:red,1:green,2:green},labels="1253467")
save("29.26","dfs","В этом обходе в глубину левое поддерево посещается раньше правого. Найди момент возврата к корню.","This depth-first traversal visits the left subtree before the right. When does it return to the root?")
for i,v in enumerate([8,15,4]):
    x=71+205*i;box(x,103,145,86,ice,blue)
    line(x+88,105,x+88,187,blue,3);text(x+44,147,v)
    dot(x+115,146,5,green);arr(x+115,146,x+195,146,green)
text(687,146,'∅',ink,29)
save("29.11","linked","В каждой ячейке слева значение, справа ссылка. За последним элементом следующего узла нет.","Each node holds a value on the left and a link on the right. The final node has no successor.")
for i,n in enumerate([7,3,1,9,5]):
    x=160+82*i;box(x,117,72,72,ice if i in (0,4) else white,blue);text(x+36,153,n)
for x,s in [(66,1),(650,-1)]:
    arr(x,135,x+s*70,135,green);arr(x+s*70,171,x,171,red)
save("29.12","deque","У двусторонней очереди добавление и удаление доступны на обоих концах.","A double-ended queue permits insertion and removal at either end.")
for j,vals in enumerate([[1,4,8],[2,3,9],[1,2,3,4,8,9]]):
    x=[107,400,141][j];y=45 if j<2 else 196
    for i,v in enumerate(vals):
        c,f=(blue,ice) if v in [1,4,8] else (green,mint)
        box(x+74*i,y,65,58,f,c);text(x+74*i+32,y+29,v,c)
for x in [206,508]:arr(x,116,360+(x-357)*.48,181,ink)
save("29.17","merge","Две упорядоченные последовательности сливаются в одну. Цвет показывает, откуда взялось каждое число.","Two sorted sequences merge into one. Colour identifies each number’s source.")
for i,edges in enumerate([[(0,0),(1,1),(2,2)],[(0,0),(0,1),(1,2)],[(0,0),(0,1),(1,1),(1,2),(2,2)]]):
    for a,b in edges:line(178,58+92*a,541,58+92*b,grey,5)
    for j in range(3):
        if i!=1 or j!=2: pin(178,58+92*j,'ABC'[j])
        pin(541,58+92*j,j+1,green)
    if i==0:save("31.10","one","В этой выборке каждой записи слева соответствует ровно одна запись справа и наоборот.","In this sample each record has exactly one counterpart on the other side.")
    if i==1:save("31.11","many","Одна запись A связана сразу с двумя записями. Найди их номера.","Record A has two linked records. Identify their numbers.")
    if i==2:save("31.12","manymany","У A несколько связей, и у записи 2 тоже. Сколько пар понадобится записать в таблицу связей?","A has several links and so does record 2. How many pairs will the junction table contain?")
for j in range(3):
    y=48+j*100
    for i in range(4):
        x=81+i*150;c,f=(blue,ice) if i==j else (grey,white)
        box(x,y-31,137,62,f,c)
        text(x+69,y,"ABCD"[i]+str(j+1),c)
save("31.8","records","Условная таблица содержит три строки и четыре столбца. Буква обозначает столбец, число — номер строки.","A sample table has three rows and four columns. Letters mark columns and numbers mark rows.")
for i in range(8):
    x=62+i*75;box(x,108,71,81,ice if i<4 else mint,blue if i<4 else green)
    text(x+35,148,"10100110"[i],ink,31)
    text(x+35,69,2**(7-i),grey,22)
save("35.5","byte","Восемь разрядов образуют байт. Над каждым записан его вес в беззнаковом числе.","Eight bits form a byte. Each place value is shown above its bit for an unsigned number.")
for i in range(2):
    y=65+i*108
    for j in range(4):
        x=213+j*92;box(x,y,85,62,ice,blue);text(x+42,y+32,["12","34","56","78"][3-j if i else j])
    pin(136,y+32,i+1)
arr(214,265,580,265)
save("35.27","endian","Число 0x12345678, адреса растут вправо. Вверху старший байт первый, внизу — младший.","For 0x12345678 addresses increase to the right. Most significant byte first above, least significant first below.")
for i in range(3):
    y=62+89*i
    for j in range(5):
        if 0<=j-i<3:
            c=[blue,green,purple][j-i]
            box(147+j*101,y-26,92,55,c,no);text(193+j*101,y,"ABC"[j-i],white)
    pin(79,y,i+1)
save("35.21","pipeline","Три команды проходят стадии A, B и C. В каждом столбце показан один такт. Сколько стадий занято в третьем такте?","Three instructions pass through A, B and C. Each column represents one cycle. How many stages are busy in cycle three?")
box(64,22,592,256,sand,no)
box(119,61,482,178,mint,blue,8)
box(201,105,318,90,white,green,2)
for i,(x,y) in enumerate([(360,150),(161,150),(546,63),(361,266)]):pin(x,y,i+1)
save("36.10","boxmodel","Блочная модель. От центра к краю идут содержимое (1), внутренний отступ (2), рамка (3) и внешний отступ (4).","From the centre out, the box model consists of content (1), padding (2), border (3) and margin (4).")
for i in range(3):
    for j in range(2):
        x=74+i*194;y=45+j*111
        box(x,y,180,99,ice if j==0 else mint,blue if j==0 else green)
        text(x+90,y+49,3*j+i+1)
save("36.13","layout","Шесть элементов в трёх столбцах и двух строках. Найди элемент на пересечении второй строки и первого столбца.","Six items occupy three columns and two rows. Find the first item in row two.")
for x,y,w,h in [(63,41,320,217),(495,18,142,264)]:
    box(x,y,w,h,white,ink,4)
    for i in range(3):
        box(x+16+(i*99 if w>200 else 0),y+18+(i*80 if w<200 else 0),89 if w>200 else 110,180 if w>200 else 66,ice,blue,3)
        text(x+60+(i*99 if w>200 else 10),y+(108 if w>200 else 51+i*80),i+1,blue)
arr(404,150,470,150)
save("36.14","responsive","Для узкого экрана три колонки заменили одной. Содержимое и порядок элементов сохранились.","A narrow screen uses one column in place of three. Content and reading order are preserved.")
box(58,29,589,240,white,blue,4);pin(107,73,3)
box(158,75,430,155,ice,green);pin(206,116,2,green)
box(268,129,218,63,lilac,purple);pin(314,160,1,purple)
arr(296,140,229,118,green);arr(186,102,126,76,blue)
save("36.18","bubble","Путь всплывающего события от цели (1) к родителю (2) и далее к общему контейнеру (3).","A bubbling event travels from the target (1) to its parent (2) and the enclosing container (3).")
def samples():
    for i in range(3):
        for j in range(5):
            x=149+i*199+58*cos(i+4*j);y=155+(-1)**i*43+52*sin(i+4*j)
            dot(x,y,12,[blue,red,green][i])
samples()
for i in range(3):oval(149+i*199,155+(-1)**i*43,89,80,no,grey,2)
save("38.18","clusters","Вариант разбиения по близости точек. Форма групп зависит от признаков и способа измерения расстояния.","One grouping based on proximity. The shape of clusters depends on features and the distance measure.")
for i in range(5):
    x=129+119*i
    for j in range(5):
        y=64+47*j
        box(x-49,y-18,98,36,mint if i==j else ice,green if i==j else blue,2)
save("38.28","folds","Пять разбиений по строкам. На каждом шаге зелёную часть используют для проверки, синие — для обучения.","Each row represents one of five splits. The green fold is used for validation and blue folds for training.")
for i in range(2):
    for row in range(4):
        for col in range(4):
            c=[blue,green,gold,red][2*(row//2)+col//2]
            if i==0 and (row%2 or col%2):continue
            box(82+360*i+col*50,51+row*50,48 if i else 98,48 if i else 98,c,white,2,0)
arr(316,150,408,150)
save("39.12","nearest","При двукратном увеличении по обеим осям один исходный пиксель дал квадрат 2 × 2 того же цвета.","Doubling both dimensions with nearest-neighbour sampling turns one source pixel into a 2 × 2 square of the same colour.")
for i in (0,1):
    for y in range(6):
        for x in range(6):
            c=(blue if x>y else ("#9fafea" if i else blue) if x==y else white)
            box(89+338*i+34*x,49+34*y,34,34,c,pale,1,0)
save("39.14","antialias","Слева ступенчатый край. Справа промежуточный цвет передаёт частичное покрытие граничного пикселя.","A jagged edge on the left. On the right an intermediate colour represents partial coverage of boundary pixels.")
for s in (1,-1):
    pts=[(360+s*x,y) for x,y in [(87,49),(241,231),(113,206),(87,49)]]
    curve(pts,green if s>0 else blue,6)
    for x,y in pts:line(x,y,360,y,grey,2,"8 6")
line(360,22,360,278,ink,3)
save("39.16","mirror","Соответствующие вершины находятся на одинаковом расстоянии от вертикальной оси по разные стороны от неё.","Corresponding vertices lie at equal distances on opposite sides of the vertical axis.")
path('M98 247H364V62H98Z',grey,3,no,"9 6");path('M98 247H364L528 62H262Z',blue,5)
arr(105,40,257,40,green)
save("39.17","shear","Горизонтальный скос. Верхние точки сместились вправо, нижнее ребро сохранило положение.","Horizontal shear moves the upper points to the right and leaves the lower edge fixed.")
pts=[(101,221),(228,63),(341,175),(416,51),(535,240),(614,89)]
for i,j in [(0,1),(0,2),(1,2),(1,3),(2,3),(2,4),(3,4),(3,5),(4,5)]:line(*pts[i],*pts[j],blue,4)
for x,y in pts:dot(x,y,9,green)
save("39.20","mesh","У соседних треугольников общие рёбра. Сколько разных вершин нужно сохранить для всей сетки?","Adjacent triangles share edges. How many distinct vertices describe this mesh?")
path("M94 248H630L568 177H161Z",blue,3,ice)
arr(360,213,360,37,green,7)
path("M360 186H386 V213 H360",green,3);text(404,56,"n",green,30)
save("39.21","normal","Нормаль n перпендикулярна плоскости. Противоположное направление также перпендикулярно ей.","Normal n is perpendicular to the plane. Its opposite direction is perpendicular to the same plane.")
for i in range(6):
    for j in range(4):box(180+60*i,30+60*j,60,60,[blue,mint][(i+j)%2],no,0,0)
for i,x in enumerate((180,540)):
    for j,y in enumerate((30,270)):text(x+(59 if i else -59),y,f"({i}, {1-j})")
save("39.24","uvmap","В этом соглашении начало текстурных координат слева внизу. Определи координаты центра изображения.","Here the texture origin is at the bottom left. Find the coordinates of the image centre.")
print('Atlas:',len(records))
Path("build/photos-atlas.txt").write_text("\n".join(records.values())+"\n",encoding="utf-8")
