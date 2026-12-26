"""Rebuild Spectrum's original audible experiments with NumPy, Pillow and FFmpeg.

Run python tools/higher_acoustics.py [echo phase ...] from the checkout.
Passing no names rebuilds the full set. --check only decodes and checks it.
The WebM files share numeric, language-neutral annotations. Captions are in
web/data/higher/acoustics.js and are selected by the normal lesson renderer.
"""

import argparse
from dataclasses import dataclass
from functools import lru_cache
import json
import math
from pathlib import Path
import shutil
import subprocess
import tempfile

import numpy as np
from PIL import Image, ImageDraw, ImageFont


ROOT = Path(__file__).resolve().parents[1]
MEDIA = ROOT / "web/media/video"
FONT = ROOT / "web/fonts/Manrope.ttf"
CATALOG = ROOT / "web/data/higher/acoustics.js"
W, H, S = 800, 400, 2
RATE, FPS = 48000, 20
PEAK = 0.105  # about -19.6 dBFS at unity amplitude, before lossy encoding
TAU = math.tau
INK, MUTED, GRID = "#192548", "#52678d", "#dce6f4"
BLUE, TEAL, RED, GOLD = "#4a5ed6", "#04847b", "#d0405a", "#ebaa38"
LIGHT, PAPER, BG = "#e8effb", "#ffffff", "#f4f8ff"


@dataclass(frozen=True)
class Experiment:
    key: str
    slug: str
    seconds: float
    settings: tuple
    heading: str

    @property
    def path(self):
        return MEDIA / f"higher_sound_{self.slug}.webm"

    @property
    def frames(self):
        return round(FPS * self.seconds) * len(self.settings)


EXPERIMENTS = (
    Experiment("13.29", "echo", 3, (102, 204, 306), "d = v Δt / 2"),
    Experiment("46.20", "period", 2, (250, 500, 250, 500), "T = 1 / f"),
    Experiment("47.4", "gain", 2, (1, 2, 4, 1), "K = A₂ / A₁"),
    Experiment("47.21", "duty", 2, (0.25, 0.5, 0.75, 0.25), "D = t₁ / T"),
    Experiment("47.23", "rise", 2.5, (0.25, 1.25, 0.25, 1.25), "Δt = t(90%) − t(10%)"),
    Experiment("47.27", "alias", 2, (700, 300, 700, 300), "1 000 Hz   ·   Δt = 1 ms"),
    Experiment("48.9", "beats", 3, (1, 2, 3), "y = y₁ + y₂"),
    Experiment("48.12", "decay", 3.5, (0.4, 1.2, 0.4), "U(t) / U₀ = exp(−t / τ)"),
    Experiment("48.15", "lowpass", 2.5, (0, 1, 0, 1), "RC   ·   f₀ = 250 Hz"),
    Experiment("48.18", "resonance", 2, (230, 290, 350, 410, 470), "RLC   ·   R = 5 Ω   ·   U = 1 V"),
    Experiment("53.30", "phase", 2, (0, 1, 2, 1, 0), "Δφ = −360° × Δt / T"),
    Experiment("103.26", "bits", 2.5, (8, 2, 4, 8), "PCM   ·   48 000 Hz"),
)


def fade(t, length):
    """Raised cosine with exactly flat ends, accepting scalars and arrays."""
    return 0.5 - 0.5 * np.cos(math.pi * np.clip(t / length, 0, 1))


def window(t, length, edge=0.075):
    return fade(t, edge) * fade(length - t, edge)


def sine(f, t):
    return np.sin(TAU * f * t)


def ping(t):
    # A short, rounded pulse with a gentle downward chirp.
    return window(t, 0.16, 0.055) * np.sin(TAU * (430 * t - 430 * t * t))


def attack(t, rise):
    return np.clip((t - 0.2) / rise, 0, 1) * fade(2.4 - t, 0.5)


def decay(t, rc):
    # The capacitor voltage is mapped to the envelope, never to the pitch.
    return np.exp(-np.maximum(t - 0.2, 0) / rc)


def quantise(x, bits):
    levels = 2**bits
    index = np.clip(np.floor((x + 1) * levels / 2), 0, levels - 1)
    return (index + 0.5) * 2 / levels - 1


def soften(x):
    """Taper upper quantisation harmonics without changing the level count shown."""
    f = np.fft.rfftfreq(len(x), 1 / RATE)
    return np.fft.irfft(np.fft.rfft(x) * fade(1750 - f, 800), n=len(x))


PARTIALS = (200, 400, 600, 800)


def lowpass(f, enabled):
    # Complex transfer to the capacitor in a series RC network.
    return 1 / (1 + 1j * f / 250) if enabled else 1 + 0j


def mixture(t, enabled):
    return sum((lowpass(f, enabled) * np.exp(1j * TAU * f * t)).imag
               for f in PARTIALS) / len(PARTIALS)


def impedance(f):
    # f0 = 350 Hz. Each reactance has magnitude 30 ohms at resonance.
    return 5 + 1j * (30 * f / 350 - 30 * 350 / f)


def phase_components(t, lag_ms):
    return sine(250, t), sine(250, t - lag_ms / 1000)


def synthesise(scene, setting):
    """The timeline is sample-accurate. Every stage spans an integer frame count."""
    duration = scene.seconds
    t = np.arange(round(duration * RATE)) / RATE
    env = window(t, duration)
    p = setting
    match scene.slug:
        case "echo":
            # Source and receiver share a location. The illustrated wall is fixed.
            x = ping(t - 0.3) + 0.56 * ping(t - 0.3 - 2 * p / 340)
        case "period":
            x = 0.76 * sine(p, t) * env
        case "gain":
            x = p / 4 * sine(300, t) * env
        case "duty":
            x = 0.8 * sine(360, t) * window(t % 0.5, p * 0.5, 0.018)
        case "rise":
            x = sine(330, t) * attack(t, p)
        case "alias":
            # Both ideal cosines have exactly the same samples at multiples of 1 ms.
            x = 0.67 * np.cos(TAU * p * t) * env
        case "beats":
            x = 0.5 * ((p != 2) * sine(300, t) + (p != 1) * sine(302, t)) * env
        case "decay":
            x = sine(320, t) * decay(t, p) * fade(t - 0.07, 0.13) * fade(3.2 - t, 0.08)
        case "lowpass":
            x = mixture(t, p) * env
        case "resonance":
            # Settled sinusoidal current at each driving frequency, normalised
            # to 1 / R. Fades separate the trials, not circuit transients.
            x = (5 * np.exp(1j * TAU * p * t) / impedance(p)).imag * env
        case "phase":
            a, b = phase_components(t, p)
            x = 0.5 * (a + b) * env
        case "bits":
            # Offset avoids resolving exact zero crossings by floating-point noise.
            x = soften(quantise(0.9 * sine(250, t + 0.5 / RATE), p)) * env
        case _:
            raise KeyError(scene.slug)
    if not np.all(np.isfinite(x)) or np.max(np.abs(x)) > 1.15:
        raise ValueError(f"Signal exceeds headroom in {scene.key}")
    return (PEAK * x).astype("<f4")


def soundtrack(scene):
    return np.concatenate([synthesise(scene, value) for value in scene.settings])


@lru_cache(maxsize=32)
def font(size, weight):
    result = ImageFont.truetype(str(FONT), size * S)
    result.set_variation_by_axes([weight])
    return result


class Plate:
    """Common diagram frame. All time scales in the plots are labelled."""

    def __init__(self, scene, stage, fraction, level):
        self.im = Image.new("RGB", (W * S, H * S), BG)
        self.draw = ImageDraw.Draw(self.im)
        self.box(22, 72, 778, 316, PAPER, 18)
        self.box(24, 16, 70, 58, INK, 12)
        # A subtle live amplitude indicator uses the actual frame RMS.
        for i, size in enumerate((0.3, 0.7, 1, 0.7, 0.3)):
            x = 33 + i * 7
            h = 2 + size * (3 + 9 * min(1, math.sqrt(level)))
            self.box(x - 1.7, 37 - h, x + 1.7, 37 + h, "#69e5d5", 1.7)
        self.text(86, 36, scene.heading, INK, 25, "lm", 750)
        count = len(scene.settings)
        self.text(595, 36, f"{stage+1} / {count}", MUTED, 16, "rm")
        length = (160 - 6 * (count - 1)) / count
        for i in range(count):
            x = 612 + i * (length + 6)
            self.box(x, 32, x + length, 42, TEAL if i < stage else GRID, 4)
            if i == stage:
                w = max(3, length * fraction)
                self.box(x, 32, x + w, 42, TEAL, min(4, w / 2))

    def box(self, x, y, x1, y1, color, radius=5):
        self.draw.rounded_rectangle((x*S, y*S, x1*S, y1*S), radius*S, fill=color)

    def text(self, x, y, value, color=INK, size=18, anchor="mm", weight=660):
        self.draw.text((x*S, y*S), str(value), font=font(size, weight), fill=color, anchor=anchor)

    def dot(self, x, y, radius=5, color=RED, edge=PAPER):
        self.draw.ellipse(((x-radius)*S, (y-radius)*S, (x+radius)*S, (y+radius)*S),
                          fill=color, outline=edge, width=S)

    def line(self, x, y, x1, y1, color=GRID, width=1):
        self.draw.line((round(x*S), round(y*S), round(x1*S), round(y1*S)),
                       fill=color, width=round(width*S))

    def curve(self, xs, ys, color=BLUE, width=3):
        pts = np.rint(np.column_stack((xs, ys)) * S).astype(np.int32).ravel().tolist()
        self.draw.line(pts, fill=color, width=round(width*S), joint="curve")

    def grid(self, x, y, w, h, nx, ny):
        for i in range(nx + 1):
            self.line(x + w * i / nx, y, x + w * i / nx, y + h)
        for i in range(ny + 1):
            self.line(x, y + h * i / ny, x + w, y + h * i / ny)

    def bracket(self, x, x1, y, label, color=TEAL):
        self.line(x, y, x1, y, color, 2)
        self.line(x, y - 5, x, y + 5, color, 2)
        self.line(x1, y - 5, x1, y + 5, color, 2)
        self.text((x+x1)/2, y - 17, label, color, 17)

    def cursor(self, x, y, y1, ys):
        self.line(x, y, x, y1, GOLD, 2)
        for v in ys:
            self.dot(x, v, 6, RED)

    def values(self, *pairs):
        width = 758 / len(pairs)
        for i, (label, color) in enumerate(pairs):
            x = 21 + width * i
            if i:
                self.line(x, 340, x, 376, "#cedbeb", 2)
            self.text(x + width/2, 357, label, color, 22, weight=760)

    def finish(self):
        return self.im.resize((W,H), Image.Resampling.LANCZOS)


def echo(d, p, t, u):
    lag = 2 * p / 340
    start, wall = 100, 100 + 2 * p
    d.bracket(start, wall, 114, f"{p} m")
    d.box(58, 158, 72, 186, BLUE, 4)
    d.draw.polygon([(x*S, y*S) for x,y in [(68,159),(88,143),(88,201),(68,185)]], fill=BLUE)
    d.line(start, 172, wall, 172, GRID, 3)
    d.box(wall, 129, wall + 15, 215, INK, 4)
    for i in range(5):
        d.line(wall+14, 134+i*17, wall+27, 122+i*17, MUTED, 2)
    for i in range(5):
        phase = (t - 0.3 - i * 0.018) / lag
        if 0 <= phase <= 1:
            x = start + (wall-start) * (1 - abs(2*phase - 1))
            d.dot(x, 172, 10 - 1.35*i, BLUE if phase < 0.5 else TEAL)
    d.line(80, 259, 720, 259, GRID, 2)
    for i in range(4):
        x = 80 + 640 * i / 3
        d.line(x, 252, x, 266, MUTED)
        d.text(x, 288, f"{i} s", MUTED, 15)
    tt = np.linspace(0, 3, 1300)
    for delay, a, color in [(0.3,1,BLUE),(0.3+lag,0.56,TEAL)]:
        pulse = window(tt - delay, 0.16, 0.055)
        sel = pulse > 0
        for sign in (-1, 1):
            d.curve(80 + tt[sel]*640/3, 259 + sign * pulse[sel] * 25 * a, color)
    d.cursor(80+640*u, 226, 273, [259])
    d.values(("v = 340 m/s", BLUE), (f"Δt = {lag:.1f} s", TEAL), (f"d = {p} m", INK))


def period(d, p, t, u):
    T = 1000 / p
    d.grid(82, 133, 648, 126, 12, 4)
    d.bracket(82, 82 + 54*T, 121, f"{T:g} ms")
    d.line(82, 196, 730, 196, MUTED)
    ms = np.linspace(0, 12, 850)
    d.curve(82 + 54*ms, 196 - 56*sine(p, ms/1000))
    for i in range(0, 13, 2):
        d.text(82 + 54*i, 288, f"{i} ms", MUTED, 15)
    d.cursor(82 + 648*u, 131, 264, [196 - 56*sine(p, 0.012*u)])
    d.values((f"f = {p} Hz", BLUE), (f"T = {T:g} ms", TEAL), (f"12 ms = {12/T:g} T", INK))


def gain(d, p, t, u):
    d.grid(120, 85, 600, 216, 12, 4)
    xs = np.linspace(0, 1, 800)
    points = []
    for y, a, title, color in [(139, 12, "A₁", BLUE), (247, 12*p, "A₂", TEAL)]:
        d.text(68, y, title, color, 23)
        d.line(120, y, 720, y, MUTED)
        d.curve(120+xs*600, y - a*sine(3, xs), color)
        points.append(y - a*sine(3, u))
        d.line(741, y - a, 741, y, color, 2)
        for end in (-a, 0):
            d.line(734, y + end, 748, y + end, color, 2)
    d.cursor(120+600*u, 87, 299, points)
    d.values(("A₁ = 20 mV", BLUE), (f"K = {p}", INK), (f"A₂ = {20*p} mV", TEAL))


def duty(d, p, t, u):
    d.grid(80, 136, 640, 116, 16, 2)
    d.bracket(80, 240, 119, "T = 500 ms")
    for i in range(4):
        x = 80 + 160*i
        w = 160*p
        d.box(x, 137, x+w, 252, "#d5f3ed", 0)
        d.curve([x,x,x+w,x+w,x+160],[252,136,136,252,252], TEAL)
        d.line(x, 268, x+w, 268, BLUE, 4)
        d.text(x+w/2, 288, "t₁", BLUE, 16)
    d.cursor(80+640*u, 131, 260, [136 if (t % 0.5) < 0.5*p else 252])
    d.values((f"t₁ = {500*p:g} ms", BLUE), ("T = 500 ms", INK), (f"D = {100*p:g} %", TEAL))


def rise(d, p, t, u):
    xs = np.linspace(0, 2.5, 720)
    d.grid(108, 136, 620, 130, 10, 2)
    d.curve(108+248*xs, 266-130*attack(xs, p), BLUE, 3.5)
    bounds = []
    for level in (0.1, 0.9):
        y = 266 - 130*level
        x = 108 + 248*(0.2 + p*level)
        bounds.append(x)
        d.text(64, y, f"{100*level:g} %", TEAL, 17)
        d.line(108,y,x,y,TEAL,2)
        d.line(x,122,x,y,TEAL,1.5)
        d.dot(x,y,5,TEAL)
    d.bracket(*bounds, 119, f"{800*p:g} ms")
    d.cursor(108+620*u, 133, 267, [266 - 130*attack(t,p)])
    for i in range(6):
        d.text(108 + 124*i, 289, f"{i/2:g} s", MUTED, 15)
    d.values((f"10%   {200+100*p:g} ms", TEAL), (f"90%   {200+900*p:g} ms", TEAL),
             (f"Δt = {800*p:g} ms", BLUE))


def alias(d, p, t, u):
    d.grid(80, 124, 640, 134, 10, 4)
    d.text(80, 99, "cos(2πft)", MUTED, 18, "lm")
    d.text(720, 99, f"f = {p} Hz", BLUE if p == 700 else TEAL, 19, "rm")
    ms = np.linspace(0, 10, 960)
    for f, color, weight in [(1000-p, "#c8d2ea", 2), (p, BLUE if p==700 else TEAL, 3)]:
        d.curve(80+ms*64, 191 - 59*np.cos(TAU*f*ms/1000), color, weight)
    for n in range(11):
        y = 191 - 59*math.cos(TAU * 0.7 * n)
        d.line(80 + 64*n, 191, 80 + 64*n, y, MUTED)
        d.dot(80 + 64*n, y, 5.5, RED)
        if n%2==0:
            d.text(80 + 64*n, 286, f"{n} ms", MUTED, 15)
    d.cursor(80+640*u,123,259,[])
    d.dot(80+640*u,191 - 59*math.cos(TAU*p*u/100),5,GOLD)
    d.values(("700 Hz", BLUE), ("1 000 − 700 = 300", INK), ("300 Hz", TEAL))


def beats(d, p, t, u):
    # Show the resultant envelope and two phasors in a 300 Hz rotating frame.
    # Each source contributes half the full-scale amplitude.
    a = 0.5 if p != 2 else 0
    b = 0.5 if p != 1 else 0
    cx, cy = 135, 192
    angle = TAU*2*t
    offset = complex(a, 0)
    rotating = b * np.exp(1j*angle)
    for radius in (40, 80):
        d.draw.ellipse(((cx-radius)*S, (cy-radius)*S, (cx+radius)*S, (cy+radius)*S), outline=GRID, width=2*S)
    d.line(cx-81,cy,cx+81,cy)
    d.line(cx,cy-81,cx,cy+81)
    def vector(start, end, color):
        x1, y1 = cx+80*start.real, cy-80*start.imag
        x2, y2 = cx+80*end.real, cy-80*end.imag
        d.line(x1,y1,x2,y2,color,4)
        d.dot(x2,y2,5,color)
    if a:
        vector(0j,offset,BLUE)
    if b:
        vector(offset,offset+rotating,TEAL)
    marker = abs(offset+rotating)
    d.dot(cx, cy, 4, INK)
    d.text(cx, 291, f"A = {marker:.2f}", INK, 17)
    d.grid(255, 104, 468, 168, 12, 4)
    d.line(255,188,723,188,MUTED)
    ts = np.linspace(0,3,601)
    levels = np.abs(a + b*np.exp(1j*TAU*2*ts))
    for i in range(0,600,4):
        x = 255+156*ts[i]
        d.line(x,188-76*levels[i],x,188+76*levels[i],"#cce8e7",1.3)
    for direction in [-1,1]:
        d.curve(255+156*ts,188+direction*76*levels,TEAL,2.4)
    d.cursor(255+468*u,99,276,[188-76*marker,188+76*marker])
    for i in range(4):
        d.text(255+156*i,291,f"{i} s",MUTED,15)
    d.values(("300 Hz", BLUE if a else "#95a5c1"), ("302 Hz", TEAL if b else "#95a5c1"),
             (["300 Hz", "302 Hz", "Δf = 2 Hz"][p-1], INK))


def discharge(d, p, t, u):
    start, width = 103, 604
    d.grid(start,104,width,158,6,4)
    d.text(66,104,"1",MUTED,16)
    d.text(66,262,"0",MUTED,16)
    ts = np.linspace(0,3,620)
    d.curve(start + width*ts/3,262-158*np.exp(-ts/p),BLUE,3.5)
    for i in (1,2):
        x, y = start + width*i*p/3, 262-158*math.exp(-i)
        d.line(x, y, x, 262, TEAL, 1.5)
        d.line(start, y, x, y, TEAL, 1.5)
        d.dot(x, y, 5, TEAL)
        d.text(x+7, y-18, "τ" if i==1 else "2τ", TEAL, 17, "lm")
    now = max(0, min(3,t-0.2))
    level = math.exp(-now/p)
    d.cursor(start + width*now/3, 96, 266, [262-158*level])
    for i in range(7):
        d.text(start + width*i/6,289,f"{i/2:g} s",MUTED,15)
    d.values((f"τ = {p:g} s", BLUE), (f"t = {now:.2f} s", INK),
             (f"U / U₀ = {level:.3f}", TEAL))


def filter_rc(d, p, t, u):
    # Equal input amplitudes. Keep the vertical scale the same after filtering.
    for i,f in enumerate(PARTIALS):
        x = 90 + 89*i
        h = abs(lowpass(f,p))
        d.box(x-19, 129, x+19, 251, LIGHT, 6)
        d.box(x-19, 251-122*h, x+19, 251, TEAL if p else BLUE, 6)
        d.text(x, 109, f"{100*h:.0f}%", TEAL if p else BLUE, 16)
        d.text(x, 280, f"{f} Hz", MUTED, 15)
    d.grid(421,113,306,146,8,4)
    d.line(421,186,727,186,MUTED)
    sec = np.linspace(0,0.01,600)
    if p:
        d.curve(421+30600*sec,186 - 75*mixture(sec,0),"#bdcaed",2)
    d.curve(421+30600*sec,186 - 75*mixture(sec,p),TEAL if p else BLUE,3)
    d.cursor(421+306*u,111,261,[186-75*mixture(.01*u,p)])
    d.text(421,285,"0 ms",MUTED,15)
    d.text(727,285,"10 ms",MUTED,15)
    d.values((("U₁   →   RC   →   U₂" if p else "U₁"), TEAL if p else BLUE),
             (("|H(800 Hz)| ≈ 0.30" if p else "|H(800 Hz)| = 1.00"), INK))


def resonance(d, p, t, u):
    d.grid(99,105,624,154,6,4)
    freqs = np.linspace(200,500,700)
    d.curve(99+624*(freqs-200)/300,259-154*5/np.abs(impedance(freqs)), BLUE,3.5)
    for i in range(7):
        d.text(99+104*i, 288, f"{200+50*i} Hz", MUTED, 15)
    for i in range(3):
        d.text(84, 259-77*i, f"{100*i} mA", MUTED, 14, "rm")
    x = 99+624*(p-200)/300
    current = 1 / abs(impedance(p))
    y = 259 - 154 * 5 * current
    d.line(411,105,411,259,TEAL,1.5)
    d.line(x,259,x,y,RED,2)
    d.line(99,y,99+(x-99)*min(1,u*2),y,RED,1.2)
    d.dot(x,y,7,RED)
    # Keep the annotation clear of both the curve and the right-hand edge.
    tx,ty = (x+95,117) if p == 350 else (x,y-48)
    d.box(tx-41,ty-15,tx+41,ty+15,"#fff0f2",7)
    d.text(tx,ty,f"{p} Hz",RED,18)
    d.values((f"ωL = {30*p/350:.1f} Ω", BLUE), (f"1 / (ωC) = {30*350/p:.1f} Ω", TEAL),
             (f"I = {1000*current:.0f} mA", INK))


def phase(d,p,t,u):
    d.grid(130,86,596,216,8,6)
    xs = np.linspace(0,0.008,800)
    a,b = phase_components(xs,p)
    a0,b0 = phase_components(.008*u,p)
    points = []
    for title,y,ys,y0,color in [
        ("A",118,a,a0,BLUE), ("B",184,b,b0,TEAL), ("A+B",261,a+b,a0+b0,RED)
    ]:
        d.text(74,y,title,color,20)
        d.line(130,y,726,y,MUTED)
        d.curve(130+74500*xs,y-19*ys,color,3)
        points.append(y-19*y0)
    d.cursor(130+596*u,86,302,points)
    angle = "0°" if p == 0 else f"−{90*p}°"
    d.values(("T = 4 ms", BLUE), (f"Δt = {p} ms", TEAL), (f"Δφ = {angle}", RED))


def bit_depth(d,p,t,u):
    n = 2**p
    d.grid(89,114,622,142,8,4)
    d.text(64,114,"+1",MUTED,16)
    d.text(64,256,"−1",MUTED,16)
    d.text(64,185,"0",MUTED,16)
    # The plotted staircase is before the gentle playback low-pass, two periods.
    xs = np.arange(384)
    y = 0.9*sine(250,(xs+0.5)/RATE)
    if p <= 4:
        for i in range(n):
            yy = 256-142*(i+0.5)/n
            d.line(89,yy,711,yy,"#b7dfd9",1.3)
    d.curve(89+622*(xs+0.5)/384,185-71*y,"#e7a9ac",4)
    stairs = np.repeat(quantise(y,p),2)
    times = np.stack((xs,xs+1), axis=1).ravel()
    d.curve(89+622*times/384,185-71*stairs,BLUE,2.6)
    d.cursor(89+622*u,101,267,[185-71*stairs[2*min(383,int(u*384))]])
    for i in range(5):
        d.text(89+155.5*i,288,f"{2*i} ms",MUTED,15)
    d.values((f"n = {p} bit", BLUE), (f"N = {n}", TEAL), ("f = 250 Hz", INK))


RENDER = {
    "echo":echo, "period":period, "gain":gain, "duty":duty, "rise":rise, "alias":alias,
    "beats":beats, "decay":discharge, "lowpass":filter_rc, "resonance":resonance,
    "phase":phase, "bits":bit_depth,
}


def render_frame(scene, frame, audio):
    n = round(scene.seconds * FPS)
    stage, local = divmod(frame,n)
    t = (local + 0.5)/FPS
    part = audio[frame * RATE//FPS:(frame+1) * RATE//FPS]
    rms = math.sqrt(float(np.mean(part*part))) / PEAK
    d = Plate(scene,stage,t/scene.seconds,rms)
    RENDER[scene.slug](d,scene.settings[stage],t,t/scene.seconds)
    return d.finish()


def encode(scene):
    audio = soundtrack(scene)
    if len(audio) * FPS != scene.frames * RATE:
        raise ValueError(f"Unaligned audio for {scene.slug}")
    with tempfile.TemporaryDirectory(prefix="spectrum-audio-") as work:
        sound = Path(work)/"sound.f32"
        audio.tofile(sound)
        target = Path(work)/scene.path.name
        args = [
            "ffmpeg", "-nostdin", "-v", "error", "-f", "rawvideo", "-pix_fmt", "rgb24",
            "-s", f"{W}x{H}", "-r", str(FPS), "-i", "pipe:0",
            "-f", "f32le", "-ar", str(RATE), "-ac", "1", "-i", str(sound),
            "-map", "0:v:0", "-map", "1:a:0", "-c:v", "libvpx-vp9", "-threads", "3",
            "-speed", "4", "-crf", "24", "-b:v", "0", "-pix_fmt", "yuv420p",
            "-c:a", "libopus", "-b:a", "64k", "-application", "audio", str(target),
        ]
        with subprocess.Popen(args,stdin=subprocess.PIPE) as process:
            for frame in range(scene.frames):
                process.stdin.write(render_frame(scene,frame,audio).tobytes())
        if process.returncode:
            raise RuntimeError(f"Encoding failed for {scene.key}")
        check(scene,target)
        shutil.copyfile(target,scene.path)


def check(scene,path):
    meta = json.loads(subprocess.check_output([
        "ffprobe", "-v", "error", "-show_entries",
        "stream=codec_name,width,height,sample_rate,channels,r_frame_rate:format=duration",
        "-of", "json", str(path),
    ]))
    video,audio = meta["streams"]
    if (video["codec_name"],video["width"],video["height"],video["r_frame_rate"]) != ("vp9",W,H,f"{FPS}/1"):
        raise ValueError(f"Unexpected video in {path}")
    if (audio["codec_name"],int(audio["sample_rate"]),audio["channels"]) != ("opus",RATE,1):
        raise ValueError(f"Unexpected audio in {path}")
    duration = float(meta["format"]["duration"])
    if abs(duration - scene.frames/FPS) > 0.025:
        raise ValueError(f"Wrong duration in {path}")
    # Decode both streams. The PCM check catches lost sound, hot peaks and A/V drift.
    pcm = np.frombuffer(subprocess.check_output([
        "ffmpeg", "-nostdin", "-v", "error", "-xerror", "-i", str(path),
        "-map", "0:v", "-f", "null", "-", "-map", "0:a", "-f", "f32le", "pipe:1",
    ]),dtype="<f4")
    reference = soundtrack(scene)
    if abs(len(pcm)-len(reference)) > RATE//100:
        raise ValueError(f"Wrong audio length in {path}")
    peak = 20 * math.log10(float(np.max(np.abs(pcm))))
    rms = 10 * math.log10(float(np.mean(pcm**2)))
    size = min(len(reference),len(pcm))
    similarity = np.dot(reference[:size],pcm[:size]) / np.linalg.norm(reference) / np.linalg.norm(pcm)
    if not (-27 < peak < -16 and -41 < rms < -20 and similarity > 0.97):
        raise ValueError(f"Audio outside expected limits in {path}: {peak}, {rms}, {similarity}")
    print(f"{scene.key:>6} {scene.slug:>10} {duration:5.2f}s {path.stat().st_size/1024:5.0f} KiB "
          f"peak {peak:5.1f} rms {rms:5.1f} dBFS  correlation {similarity:.4f}",flush=True)


def verify_catalog():
    raw = CATALOG.read_text(encoding="utf-8")
    records = json.loads(raw[raw.index("{"):raw.rindex("}")+1])
    if set(records) != {item.key for item in EXPERIMENTS}:
        raise ValueError("Check acoustics.js lesson numbers")
    for item in EXPERIMENTS:
        name,caption = records[item.key]
        if name != item.path.stem or len(caption.split("|")) != 2:
            raise ValueError(f"Check acoustics.js entry {item.key}")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("names",nargs="*",help="Optional experiment names")
    parser.add_argument("--check",action="store_true",help="Validate existing files without rendering")
    options = parser.parse_args()
    verify_catalog()
    if set(options.names)-set(RENDER):
        parser.error("Choose from " + ", ".join(RENDER))
    for experiment in EXPERIMENTS:
        if options.names and experiment.slug not in options.names:
            continue
        if options.check:
            check(experiment,experiment.path)
        else:
            encode(experiment)
