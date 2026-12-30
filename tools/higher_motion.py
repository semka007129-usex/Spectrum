"""Render the language-neutral motion diagrams shipped with Higher education.
Run from the project root. Requires Pillow and ffmpeg. No source footage."""
from math import sin, cos, pi, exp, sqrt
from pathlib import Path
import subprocess
import sys
from random import Random
from PIL import Image, ImageDraw, ImageFont

W, H, S = 800, 400, 2
FPS = 20
ink, soft, blue, teal, red, gold = "#192548", "#becae1", "#5064d9", "#08867d", "#d34a64", "#e7a42e"
fonts = {}
def line(points, color=ink, width=2):
    draw.line([(round(x*S), round(y*S)) for x,y in points], color, width*S, joint="curve")
def dot(x,y,r,c,outline=None):
    draw.ellipse(((x-r)*S,(y-r)*S,(x+r)*S,(y+r)*S), c, outline, 2*S)
def rect(x,y,w,h,c,r=8):
    draw.rounded_rectangle((x*S,y*S,(x+w)*S,(y+h)*S),r*S,c)
def label(x,y,t,col=ink,n=22):
    if n not in fonts:
        fonts[n] = ImageFont.truetype("web/fonts/Manrope.ttf",n*S)
    draw.text((x*S,y*S),t,font=fonts[n],fill=col,anchor="mm",stroke_width=1,stroke_fill=col)
def axes(x=80,y=320):
    for i in range(0,641,40): line([(80+i,70),(80+i,335)],"#e1e7f2",1)
    for i in range(80,321,40): line([(72,i),(730,i)],"#e1e7f2",1)
    line([(x,60),(x,335)],ink)
    line([(70,y),(740,y)],ink)
def trace(points,col): line(points,col,4)
def tangent(t):
    label(400,32,"f(x) = x²       f'(x) = 2x")
    axes(400)
    graph=lambda a:(400+a*100,320-22*a*a)
    trace([graph(i/100) for i in range(-320,321)],blue)
    a=2.25*sin(2*pi*(t-.25))
    x,y=graph(a)
    line([(x,320),(x,y),(400,y)],soft)
    line([(x-85,y+44*a*.85),(x+85,y-44*a*.85)],red,4)
    dot(x,y,8,teal)
    label(400,365,f"x = {a:.2f}          k = {2*a:.2f}",red)
def integral(t):
    axes()
    n=[2,4,8,16,32,64][min(5,int(t*6))]
    label(400,32,"f(x) = x²         0 ≤ x ≤ 1")
    area=0
    for i in range(n):
        h=((i+.5)/n)**2
        area+=h/n
        rect(80+i*640/n,320-h*240,640/n-1,h*240,"#a4dddc",0)
    trace([(80+i,320-(i/640)**2*240) for i in range(641)],blue)
    label(400,364,f"n = {n}         S ≈ {area:.5f}",teal)
def rotation(t):
    label(400,32,"z = cos θ + i sin θ")
    a=2*pi*t
    dot(210,205,120,None,soft)
    line([(55,205),(755,205)],soft)
    line([(210,65),(210,345)],soft)
    x,y=210+120*cos(a),205-120*sin(a)
    line([(210,205),(x,205)],teal,5)
    line([(x,205),(x,y)],red,5)
    line([(210,205),(x,y)],blue,4)
    line([(x,y),(380+355*t,y)],"#a0abc7",1)
    trace([(380+i,205-120*sin(2*pi*i/355)) for i in range(int(355*t)+1)],red)
    dot(x,y,7,blue); dot(380+355*t,y,6,red)
    label(400,368,f"θ = {round(360*t)}°        sin θ = {sin(a):.2f}",red)
def wave(t):
    label(400,31,"y = A sin(kx − ωt)")
    u=lambda i:210-80*sin(i*pi/160-6*pi*t)
    line([(60,210),(740,210)],soft)
    trace([(80+i,u(i)) for i in range(641)],blue)
    for i in range(0,641,32):
        dot(80+i,u(i),7,red if i==320 else teal)
    line([(400,112),(400,308)],red,1)
    label(400,365,"x = const", red)
def heat(t):
    label(400,32,"pV = const       T = const")
    f=(1+cos(2*pi*t))/2
    v=1+3*f
    rect(60,90,305,240,soft); rect(67,96,291,226,"white")
    h=50*v
    rect(70,320-h,285,h,"#e3f7f5",1)
    rect(67,304-h,291,16,blue)
    for i in range(26):
        x,y,dx,dy=gas[i]
        dot(80+265*abs((x+dx*t)%2-1),328-h+(h-16)*abs((y+dy*t)%2-1),4,teal)
    line([(451,75),(451,320),(750,320)])
    trace([(451+i*0.72,320-22400/i) for i in range(100,401)],blue)
    dot(451+v*72,320-224/v,8,red)
    label(210,360,f"V = {v:.2f}",teal); label(590,360,f"p = {4/v:.2f}",red)
    label(429,80,"p"); label(754,337,"V")
def decay(t):
    label(400,32,"N(t) = N₀ · 2^(−t/T)")
    axes()
    trace([(80+i,320-240*2**(-i/128)) for i in range(641)],blue)
    for i in range(6):
        x,y=80+i*128,320-240/2**i
        dot(x,y,5,teal); label(x,y-20,str(320//2**i),ink,16)
    u=5*t
    x,y=80+640*t,320-240*2**(-u)
    line([(80,y),(x,y),(x,320)],red)
    dot(x,y,8,red)
    label(400,363,f"t / T = {u:.2f}          N ≈ {320*2**(-u):.1f}",red)
def sort(t):
    label(400,35,"A[i] > A[i+1]   ?")
    a=[4,2,6,1,5,3]
    stage=t*16
    idx=-1
    for end in range(5,0,-1):
        for i in range(end):
            if stage<1:
                idx=i; break
            if a[i]>a[i+1]: a[i],a[i+1]=a[i+1],a[i]
            stage-=1
        if idx>=0:break
    for i,v in enumerate(a):
        col=blue if idx>=0 else teal
        x=108+i*100
        if idx>=0 and i in (idx,idx+1):
            swap=a[idx]>a[idx+1]; col=red if swap else teal
            if swap:x+=100*(1 if i==idx else -1)*max(0,(stage-.35)/.65)
        rect(x,319-v*38,82,v*38,col)
        label(x+41,296,str(v),"white")
    line([(75,321),(725,321)])
    label(400,366,"i = "+str(idx) if idx>=0 else "1 ≤ 2 ≤ 3 ≤ 4 ≤ 5 ≤ 6",teal)
def orbit(t):
    # A true plan view keeps link lengths and angles comparable throughout.
    scale=.655
    origin=(400,200)
    label(400,27,"L₁ = 125      L₂ = 90")
    a=pi*.65+t*pi*1.6
    b=a+.9+.65*cos(4*pi*t)
    def advance(base, length, angle):
        return base[0]+scale*length*cos(angle), base[1]-scale*length*sin(angle)
    def coords(u,v):
        elbow=advance(origin,125,u)
        return elbow,advance(elbow,90,v)
    elbow,end=coords(a,b)
    def pt(k):
        u=pi*.65+k*pi*1.6
        return coords(u,u+.9+.65*cos(4*pi*k))[1]
    # The outer circle is the locus of the tip when both links align.
    for r in (215,35):
        dot(*origin,r*scale,None,soft)
    line([(236,200),(564,200)],soft)
    line([(400,53),(400,347)],soft)
    label(579,200,"x",ink,18)
    trace([pt(k/400) for k in range(int(400*t)+1)],gold)
    line([origin,elbow],blue,12)
    line([elbow,end],teal,10)
    for (x,y),c in zip([origin,elbow,end],[ink,blue,red]):
        dot(x,y,11,c)
        dot(x,y,4,"white")
    label(400,374,f"θ₁ ≈ {round(a*180/pi)}°        θ₂ ≈ {round((b-a)*180/pi)}°")
def feedback(t):
    label(400,31,"r = 1        e(t) = r − y(t)")
    axes()
    line([(80,160),(720,160)],red,3)
    y=lambda x:1-exp(-x/150)*(cos(x/26)+(26/150)*sin(x/26))
    trace([(80+i,320-y(i)*160) for i in range(int(640*t)+1)],blue)
    x=640*t
    dot(x+80,320-y(x)*160,7,blue)
    label(400,365,f"y = {y(x):.2f}       e = {1-y(x):.2f}")
def interest(t):
    label(400,31,"100 · (1 + 0.1n)          100 · 1.1^n")
    axes()
    for i in range(11):
        x=99+58*i
        f=min(1,max(0,t*12-i))
        for dx,v,col in [(0,100+10*i,blue),(24,100*1.1**i,teal)]:
            if f:rect(x+dx,320-.88*v*f,20,.88*v*f,col,3)
        label(x+22,336,str(i),ink,14)
    n=min(10,max(0,int(t*12)-1))
    label(400,374,f"n = {n}         {100+n*10}        {100*1.1**n:.2f}")
def demand(t):
    label(400,31,"Q₁ = a − P          Q₂ = P")
    axes()
    a=8-3*cos(2*pi*t)
    trace([(80,320),(80+6*90,80)],teal)
    trace([(80+(a-p/100)*90,320-p*.4) for p in range(max(0,int((a-7)*100)),min(600,int(a*100))+1)],blue)
    x,y=80+45*a,320-20*a
    line([(80,y),(x,y),(x,320)],red,2)
    dot(x,y,8,red);label(58,70,"P");label(745,338,"Q")
    label(400,366,f"a = {a:.2f}       P* = Q* = {a/2:.2f}",red)
def diffusion(t):
    label(400,31,"C₁ > C₂        →        C₁ ≈ C₂")
    rect(80,76,640,240,"#e4f0f8")
    line([(400,76),(400,316)],soft)
    cnt=0
    for start,steps in walks:
        # Interpolate a fixed seeded 2D walk, reflecting at the walls.
        index=min(98,int(t*99))
        f=t*99-index
        x,y=[(1-f)*steps[index][k]+f*steps[index+1][k] for k in range(2)]
        x=86+abs((start+x+628)%1256-628)
        y=82+abs((y+228)%456-228)
        dot(x,y,4,blue)
        cnt+=x<400
    label(230,359,f"N₁ = {cnt}",teal);label(570,359,f"N₂ = {160-cnt}",blue)
rng=Random(620)
gas=[(rng.random(),rng.random(),rng.uniform(-5,5),rng.uniform(-11,11)) for _ in range(26)]
walks=[]
for _ in range(160):
    a=[(0,rng.uniform(0,228))]
    for i in range(99):
        a.append((a[-1][0]+rng.gauss(0,56),a[-1][1]+rng.gauss(0,56)))
    walks.append((rng.random()*310,a))

def parallax(t):
    rect(0,0,800,400,"#14244b",0)
    label(400,29,'p = ½ Δθ       d (pc) = 1 / p (arcsec)',"white",22)
    line([(70,82),(730,82)],"#597699")
    for i in range(17):
        dot(80+i*40,82,2+int(i%4==0),"#d9e3ff")
    # The orbit is viewed edge-on. The two extreme projected directions
    # differ by twice the parallax angle.
    x=400+112*cos(2*pi*t)
    for sign in (-1,1):
        line([(400+112*sign,327),(400,201),(400-119*112*sign/126,82)],"#486586")
    line([(272,327),(528,327)],"#7587ac",3)
    dot(400,327,16,gold)
    q=400-(x-400)*119/126
    line([(x,327),(q,82)],"#93e1fa",3)
    dot(400,201,10,"#ffffff");dot(q,82,7,"#ff7b99");dot(x,327,10,"#29bbd6")
    line([(294,59),(294,103)],"#ff7b99");line([(506,59),(506,103)],"#ff7b99")
    label(400,119,'Δθ',"#ffb0ca",18)
    label(400,368,'0                ½                1    yr',"#cedcf6",17)
    line([(295,348),(505,348)],"#486586")
    dot(295+210*t,348,4,"#29bbd6")

if __name__ == "__main__":
    for fn in (tangent,integral,rotation,wave,heat,decay,sort,orbit,feedback,interest,demand,diffusion,parallax):
        if sys.argv[1:] and fn.__name__ not in sys.argv[1:]:
            continue
        target=Path("web/media/video/higher_"+fn.__name__+".webm")
        print(target,flush=True)
        args=["ffmpeg","-v","error","-y","-f","rawvideo","-pix_fmt","rgb24","-s","800x400","-r",str(FPS),"-i","-","-c:v","libvpx-vp9","-threads","3","-speed","4","-crf","25","-b:v","0","-pix_fmt","yuv420p",str(target)]
        with subprocess.Popen(args,stdin=subprocess.PIPE) as p:
            for frame in range(FPS*12):
                image=Image.new("RGB",(W*S,H*S),"#f9fbff")
                draw=ImageDraw.Draw(image)
                fn(min(1,max(0,(frame-FPS)/(FPS*10))))
                p.stdin.write(image.resize((W,H),Image.Resampling.LANCZOS).tobytes())
        if p.returncode:raise SystemExit(p.returncode)

