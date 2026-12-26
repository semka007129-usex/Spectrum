"""Spectrum instrumental scores. Run 'python tools/compose_music.py [01 02 ...]'.

Requirements: Python 3.10+, NumPy and FFmpeg with libvorbis. All instruments,
percussion and room responses are synthesized here. No sample files or MIDI.
Each score uses an eighth-note grid. A hyphen extends a note, a dot is a rest.
Uppercase defaults to octave 4, lowercase to 5. Digits override the octave.
Chords are scored as bass + four inner voices, from low to high.
"""
import math
import random
import re
import subprocess
import sys
from dataclasses import dataclass
from functools import lru_cache
from pathlib import Path

import numpy as np

RATE = 44100
TAU = math.tau
OUT = Path(__file__).resolve().parents[1] / "web/media/music"


@dataclass(frozen=True)
class Score:
    title: str
    bpm: int                    # in quarter notes
    grid: int                   # eighth notes per measure
    lead: str
    answer: str
    instrument: str            # accompaniment
    space: float                # reverb time
    form: str                   # each letter maps to eight measures
    harmony: str
    tune: str
    swing: float = 0


# The voicings deliberately omit doubled thirds in the lower register.
VOICES = {
    "C":   "C3 G3 C E G",      "C6":  "C3 G3 C E A",    "C9": "C3 G3 D E G",
    "CM":  "C3 G3 B3 E G",     "C7":  "C3 G3 C E Bb",   "Cs": "C3 G3 C F G",
    "Cm":  "C3 G3 C Eb G",     "Cm7": "C3 G3 Bb3 Eb G",
    "D":   "D3 A3 D F# A",     "D9":  "D3 A3 D E F#",   "D7": "D3 A3 C F# A",
    "Dm":  "D3 A3 D F A",      "Dm7": "D3 A3 C F A",    "Ds": "D3 A3 D G A",
    "D6":  "D3 A3 D F# B",     "Dm9": "D3 F3 C E A",
    "Eb":  "Eb2 G3 Bb3 Eb G",  "Eb6": "Eb2 Bb3 C Eb G", "EbM":"Eb2 G3 Bb3 D G",
    "E":   "E2 G#3 B3 E G#",   "Es":  "E2 A3 B3 E A",   "E7": "E2 B3 D G# B",
    "Em":  "E2 G3 B3 E G",     "Em7": "E2 G3 B3 D G",   "Em9":"E2 G3 B3 D F#",
    "E9":  "E2 G#3 B3 E F#",   "F":   "F2 A3 C F A",    "F6": "F2 A3 C D F",
    "FM":  "F2 A3 C E A",      "F9":  "F2 A3 C F G",    "F7": "F2 A3 C Eb A",
    "Fm7": "F2 Ab3 C Eb Ab",   "Fs":  "F2 Bb3 C F G",   "F#m":"F#2 A3 C# F# A",
    "F#m7":"F#2 A3 C# E A",    "G":   "G2 B3 D G B",    "GM": "G2 B3 D F# B",
    "G7":  "G2 B3 D F G",      "Gs":  "G2 A3 C D G",    "G9": "G2 B3 D G A",
    "Gm7": "G2 Bb3 D F Bb",    "Gm":  "G2 Bb3 D G Bb",  "G6": "G2 B3 D E G",
    "Ab":  "Ab2 Ab3 C Eb Ab",  "AbM": "Ab2 C Eb G Ab",  "A":  "A2 A3 C# E A",
    "AM":  "A2 G#3 C# E A",    "A7":  "A2 A3 C# E G",   "A9": "A2 B3 C# E A",
    "Am":  "A2 A3 C E A",      "Am7": "A2 G3 C E A",    "As": "A2 A3 D E A",
    "Bb":  "Bb2 Bb3 D F Bb",   "BbM": "Bb2 A3 D F Bb",  "Bb6":"Bb2 Bb3 D F G",
    "Bbs": "Bb2 Bb3 Eb F Bb",  "Bb7": "Bb2 Ab3 D F Bb", "B7": "B2 A3 D# F# B",
    "Bm":  "B2 B3 D F# B",     "Bm7": "B2 A3 D F# B",   "Bms":"B2 B3 E F# B",
    "Dm/F":"F2 A3 C D F",      "G/B": "B2 G3 B3 D G",   "D/F#":"F#2 A3 D F# A",
    "F/A": "A2 A3 C F A",      "C/E": "E2 G3 C E G",    "A/C#":"C#3 A3 C# E A",
    "G/D": "D3 B3 D G B",      "C/G": "G2 G3 C E G",    "Em/B":"B2 G3 B3 E G",
}

# Lowercase sections are instrumental breaks with their own registers and rhythm.
SCORES = [
    Score("Morning Light", 78, 8, "felt", "reed", "nylon", 2.3, "aABbBA",
          "FM Am7 BbM C9 Dm7 Am7 Gm7 Cs   BbM F/A Gm7 C7 Dm7 C/E Bb6 C9",
          ". A - G F - C -|E - . G A - - .|D - F G A - F -|G - - - . E D .|"
          "F - A - c - A -|G - E . C - - .|D - . D F - A G|G - - - . . C E|"
          "F - - A d - c -|A - - . G F - .|Bb - A G D - F -|E - D C - . E G|"
          "A - c - d - A .|G - E G c - G -|F - D - G - F .|E - - - . . C -"),
    Score("Paper Kite", 114, 6, "wood", "reed", "pizz", 1.65, "aAABbABA",
          "G D/F# Em7 C9 G/B Am7 D7 G6   C9 G/B Am7 G Em7 C D7 D",
          "B - A G . D|F# . D A - .|G - B d - B|G - - . . E|"
          "D . G B . A|E - A c - .|A . F# D - F#|G - - . . .|"
          "E - G c - B|A G . D - .|C - E A . G|B - - . G A|"
          "B d . e - d|c - G E . C|D F# A c . A|F# - - . D -"),
    Score("Orbits", 94, 10, "rhodes", "glass", "pulse", 2.8, "aABbBA",
          "Dm9 G6 Dm7 C9 FM G Em7 Dm9   Am7 G6 F6 Em7 Dm7 C9 G6 G6",
          "A - - . . D - E F -|G - - - . . B A G -|F - - A c - - . . A|G - - - . E - - . .|"
          "A - G - E - . . C -|D - - G - . B - A -|G - E - . . D - B3 -|D - - - - - . . . .|"
          "E - - G - . c - B -|A - G - E - - . . .|F - - . A - - . D -|E - - - . . B3 D G -|"
          "A - - - c - A - F -|E - - . . G - - . .|D - . G - . A - B -|G - - - . . . . E -"),
    Score("Quiet Waltz", 89, 6, "felt", "cello", "felt", 2.9, "aABbABA",
          "BbM Gm7 Cm7 F7 Dm7 Gm7 Cm7 F7   EbM Bb6 Gm7 Dm/F EbM Bb Cm7 Fs",
          "F - - D Eb F|G - - - . D|Eb - G - Bb -|A - - . F -|"
          "D - - F A c|Bb - - - G -|G - F - Eb -|F - - - . .|"
          "G - - F G Bb|d - - c Bb -|Bb - A - G -|A - - - . F|"
          "G - Bb - d -|F - - D F -|Eb - G - Bb A|G - - . F -"),
    Score("Mint and Lime", 106, 8, "rhodes", "nylon", "nylon", 1.5, "aAABbBA",
          "CM A7 Dm7 G7 Em7 Am7 Dm7 Gs   FM Em7 Dm7 CM Am7 D7 Gs G7",
          ". . G B - G E -|. C# E . G - E .|F - . A - . c -|B - A . G - . D|"
          ". E G . B - - G|A - . G E - C .|D - . E F A - F|G - - . . . D -|"
          "A - . c E - F -|. G B d - . B -|c - . A F - . D|E - - . . G - .|"
          "C E - . A - . c|. A F# - E . D -|G - . A . D - .|F - - E D - . .",
          0.06),
    Score("Constellations", 56, 8, "glass", "flute", "cloud", 5.0, "aABbA",
          "F#m7 A9 E9 Bms D9 A/C# Bm7 E9   AM E9 F#m7 D9 Bm7 A9 E9 Es",
          ". . C# - - - . .|E - - . . B3 - -|F# - - - - - . .|. . . . E - B3 -|"
          "A - - - . . F# -|E - - - . . . .|D - . A - - F# -|E - - - - . . .|"
          "C# - - . . E - -|B - - - . . G# -|A - - . C# - . .|D - - - - - . .|"
          "F# - A - . . B -|C# - - - . . E -|G# - - - . F# - .|E - - - - - . ."),
    Score("Pencils", 101, 8, "felt", "wood", "pizz", 1.65, "aABbBA",
          "Eb6 Cm7 Fm7 Bb7 Gm7 C7 Fm7 Bb7   AbM Gm7 Fm7 Eb6 Cm7 F7 Bbs Bb7",
          "G . . Bb G Eb . C|. Eb G . Bb - . .|Ab . G F . C Eb .|D - . F Bb - . .|"
          "G - . D F . G .|E G . Bb - . G .|Ab - . G F . Eb C|D - - . . . F .|"
          "C Eb . G - . Ab .|Bb - . D F . G .|Ab . . C Eb . Ab G|G - . Eb - . . .|"
          "C - . Eb G . Bb .|A - . C Eb . F .|Bb . F Eb . F Bb .|D - - . . . . .",
          0.27),
    Score("After the Rain", 102, 6, "nylon", "felt", "harp", 3.3, "aABabBBA",
          "Am C/G FM C/E Dm7 Am7 Es E7   FM C9 G/B Am7 Dm7 Em7 F9 Es",
          "A - E C - E|G - - . . C|F - E A - .|G - - E . .|"
          "F - A d - c|A - - . G E|E - - . D -|B3 - - . . .|"
          "C - E F - A|c - - G - E|D - G B - .|A - - . E G|"
          "A - F D - C|B3 - E G - .|A - - G F -|E - - . . ."),
    Score("Northern Wind", 71, 8, "flute", "cello", "nylon", 3.7, "aABbA",
          "Em7 D9 C9 Em/B G D/F# Am7 Em9   C9 G/B D9 Em7 C9 Am7 Ds D",
          "E - - . F# G - B|A - - - . . D -|E - . G - . D -|B3 - - - . . . .|"
          "D - - B3 D G - -|F# - E D - - . .|C - - E - D E G|E - - - - . . .|"
          "G - A B - . . G|D - - - . B3 D -|F# - A - E - F# -|G - - - . . E -|"
          "C - D E - . G -|A - - G E - D .|D - - A G - E -|F# - - - . . D -"),
    Score("On the Waves", 132, 12, "wood", "rhodes", "nylon", 2.25, "aABbBA",
          "D6 A/C# Bm7 G9 Em7 D/F# G6 A7   GM A9 F#m7 Bm7 Em7 G6 As A",
          ". F# A d - - A - . F# - E|E - - . C# E A - . . . .|B - . A - F# D - E F# - .|G - - - . . D - . B3 - .|"
          "E - G B - . G - F# E - .|D - . F# A . d - - . . .|B - A G - . E - D B3 - .|C# - - . . . E - . . . .|"
          "B - . D - G A - B d - B|A - . E - . C# - . . E -|F# - A C# - E F# - . A - .|B - - - . . F# - E D - .|"
          "G - . E - . B3 - D E - G|B - . A - G E - - . D -|A - - G F# E D - . E - .|C# - - . . . . . . A3 - ."),
]


def midi(name):
    letter, accidental, octave = re.fullmatch(r"([A-Ga-g])([#b]?)(\d?)", name).groups()
    key = "C D EF G A B".index(letter.upper()) + {"#": 1, "b": -1, "": 0}[accidental]
    return 12 * (1 + int(octave or (5 if letter.islower() else 4))) + key


def noise(rng, n, low, high):
    """Band-limited noise for hammers, bows, reed air and brushes."""
    m = 1 << (n - 1).bit_length()
    f = np.fft.rfftfreq(m, 1 / RATE)
    band = np.exp(-(f / high)**2) - np.exp(-(f / low)**2)
    x = np.fft.irfft(np.fft.rfft(rng.standard_normal(m)) * band)[:n]
    return x / max(x.std(), 1e-8)


# Measured in seconds. Tuples specify attack, decay of the fundamental,
# decay slope for upper partials, string stiffness, relative amplitudes.
STRINGS = {
    "felt":  (.006, 2.8, .50, .00012, (1, .53, .24, .12, .06, .048, .014, .012)),
    "nylon": (.003, 1.5, .65, .00003, (1, .61, .15, .24, .095, .03, .04, .023)),
    "pizz":  (.005, .28, 1.8, .00005, (1, .67, .39, .21, .08, .036)),
    "harp":  (.005, 2.1, .69, .00009, (1, .28, .29, .07, .035, .006)),
    "pulse": (.011, .45, 1.7, 0, (1, .33, .09, .05)),
    "bass":  (.009, 1.1, .69, .00003, (1, .68, .38, .20, .09, .05)),
    "sub":   (.030, 3.2, 1.6, 0, (1, .42, .11, .047)),
}
WINDS = {
    "flute": (.089, (1, .25, .095, .025, .014)),
    "reed": (.056, (1, .095, .27, .046, .11, .017, .024)),
    "cello": (.126, (.75, .72, .39, .21, .18, .16, .08, .077, .05, .023, .017)),
    "cloud": (.58, (.9, .39, .21, .074, .054, .034)),
}


@lru_cache(maxsize=128)
def tone(voice, key):
    """One continuous note. The sequencer applies its own release envelope."""
    freq = 440 * 2 ** ((key - 69) / 12)
    rng = np.random.default_rng(sum(map(ord, voice)) * 101 + key)
    seconds = 7 if voice in ("cloud", "sub") else 5
    t = np.arange(RATE * seconds) / RATE
    # Subtle pitch drift and a brief pitch rise at the onset of a pluck.
    p = TAU * freq * (t - .00012 * np.exp(-48 * t))
    sound = np.zeros_like(t)
    if voice in STRINGS:
        attack, decay, slope, stiffness, amplitudes = STRINGS[voice]
        if voice == "felt":
            decay *= (260 / freq) ** .42
        for i, amplitude in enumerate(amplitudes, 1):
            partial = p * i * (1 + stiffness * (i * i - 1)) + rng.uniform(-0.2, 0.2)
            v = np.sin(partial)
            if voice in ("felt", "harp"):
                # The two unison strings beat slowly against one another.
                v = .66 * v + .34 * np.sin(partial * 1.00165)
            sound += amplitude * v * np.exp(-t * (1 + slope * (i - 1)) / decay)
        n = RATE // 6
        if voice not in ("pulse", "sub"):
            sound[:n] += .075 * noise(rng, n, 145, 2100) * np.exp(-t[:n] * 60)
        sound *= 1 - np.exp(-t / attack)
    elif voice in WINDS:
        attack, amplitudes = WINDS[voice]
        vibrato = 4.65 + rng.uniform(-.32, .32)
        p += .00055 * freq * np.sin(TAU * vibrato * t) * (1 - np.exp(-2 * t))
        count = 3 if voice in ("cloud", "cello") else 1
        for j in range(count):
            angle = p * (1 + .0029 * (j - count // 2)) + .065 * np.sin(t * (1.3 + j))
            for i, amplitude in enumerate(amplitudes, 1):
                sound += amplitude * np.sin(i * angle + .34 * i) / count
        if count == 1:
            sound += .018 * noise(rng, len(t), 540, 2700)
        sound *= (1 - np.exp(-t / attack)) * (.88 + .08 * np.sin(4 * t)) * np.exp(-t * .09)
    elif voice == "rhodes":
        sound = np.sin(p + 1.15 * np.exp(-4.3 * t) * np.sin(2.005 * p))
        sound += .28 * np.sin(2 * p) * np.exp(-1.5 * t)
        sound += .13 * np.sin(4.012 * p) * np.exp(-5.3 * t)
        sound *= (.95 + .05 * np.sin(t * 27)) * (1 - np.exp(-240 * t)) * np.exp(-.59 * t)
    elif voice in ("glass", "wood"):
        modes = ([(1, 1, 2.9), (2.002, .29, 1.7), (2.997, .18, .94), (4.11, .051, .85)]
                 if voice == "glass" else
                 [(1, 1, .47), (3.99, .27, .093), (9.94, .08, .035)])
        for ratio, amplitude, decay in modes:
            sound += amplitude * np.sin(ratio * p) * np.exp(-t / decay)
        sound *= 1 - np.exp(-t * (92 if voice == "glass" else 368))
    else:
        raise ValueError(voice)
    return (sound * min(1.15, (320 / freq) ** .35)).astype(np.float32)


@lru_cache(maxsize=64)
def drum(name, variety):
    rng = np.random.default_rng(5351 + variety)
    t = np.arange(int(.56 * RATE)) / RATE
    if name == "kick":
        x = np.sin(TAU * (55 * t - 1.53 * np.exp(-55 * t))) * np.exp(-14 * t)
    elif name == "rim":
        x = np.sin(1280 * TAU * t) + .46 * np.sin(690 * TAU * t)
        x = (x + .21 * noise(rng, len(t), 380, 2600)) * np.exp(-99 * t)
    elif name == "brush":
        x = .54 * noise(rng, len(t), 234, 3200) * np.exp(-15 * t)
        x += .43 * np.sin(178 * TAU * t) * np.exp(-24 * t)
    elif name == "sand":
        x = noise(rng, len(t), 2300, 6750) * .44 * np.exp(-((t - .05) / .025)**2)
    else:
        raise ValueError(name)
    return (x * (1 - np.exp(-760 * t))).astype(np.float32)


def add_circular(bus, index, audio, gain):
    """Carry earlier releases and late reflections across bar one."""
    index %= len(bus)
    cut = min(len(audio), len(bus) - index)
    bus[index:index+cut] += gain * audio[:cut]
    if cut != len(audio):
        bus[:len(audio)-cut] += gain * audio[cut:]


def room(audio, length, seed):
    """Stereo synthetic room. Process blocks so peak RAM is independent of the FFT length of the song."""
    rng = np.random.default_rng(seed)
    t = np.arange(int(RATE * length)) / RATE
    late = noise(rng, len(t), 130, 3200) * (1 - np.exp(-52*t)) * np.exp(-6.9*t/length)
    late[:int(.029 * RATE)] = 0
    late *= .94 / np.linalg.norm(late)
    for delay, gain in ((.026, .18), (.039, -.14), (.055, .14), (.087, -.12), (.10, .079)):
        late[round((delay + rng.uniform(-.003, .003)) * RATE)] += gain
    n = 1 << (len(t) + RATE - 1).bit_length()
    kernel = np.fft.rfft(late.astype(np.float32), n)
    output = np.zeros_like(audio)
    block = n - len(t) + 1
    for start in range(0, len(audio), block):
        signal = np.fft.rfft(audio[start:start+block], n)
        add_circular(output, start, np.fft.irfft(signal * kernel), 1)
    return output


class Orchestra:
    def __init__(self, track):
        self.track = track
        self.score = SCORES[track-1]
        self.rng = random.Random(1601 + track)
        ticks = self.score.grid * len(self.score.form) * 8
        self.frames = 1024 * round(ticks * 30 * RATE / self.score.bpm / 1024)
        self.step = self.frames / ticks
        self.dry = np.zeros((2, self.frames), dtype=np.float32)
        self.send = np.zeros(self.frames, dtype=np.float32)
        self.start = 0

    def when(self, tick):
        tick += self.score.swing if tick % 2 == 1 else 0
        # A short pickup before bar one keeps the first attack away from the seam.
        return round((self.start + tick) * self.step + RATE * (.092 + self.rng.uniform(-.009, .009)))

    def mix(self, i, signal, gain, pan, send):
        gain *= self.rng.uniform(.925, 1.075)
        add_circular(self.dry[0], i, signal, gain * math.sqrt(1 - pan))
        add_circular(self.dry[1], i, signal, gain * math.sqrt(1 + pan))
        if send:
            add_circular(self.send, i, signal, gain * send)

    def hit(self, name, tick, velocity, pan=0):
        self.mix(self.when(tick), drum(name, self.rng.randrange(6)),
                 velocity, pan, .05 if name == "kick" else .23)

    def play(self, voice, key, tick, duration, level, pan=0, wet=.31):
        if level <= 0:
            return
        i = self.when(tick)
        tail = {"cloud":1.12, "harp":.8, "felt":.43, "flute":.22, "reed":.15,
                "glass":1.46, "cello":.39, "nylon":.23, "sub":.32}.get(voice, .16)
        wave = tone(voice, key)
        end = min(len(wave), round(duration * self.step + tail * RATE))
        length = min(end, round(tail * RATE))
        clip = wave[:end].copy()
        clip[-length:] *= np.cos(np.linspace(0, math.pi / 2, length)) ** 2
        self.mix(i, clip, level, pan, wet)
        if voice == "glass" or voice == "pulse" and self.track == 3:
            for j in (1, 2, 3):
                self.mix(i + round(j * 1.5 * self.step), clip, level * .26**j,
                         .45 * (-1)**j, .37)

    def chord(self, notes, tick, duration, level, voice=None, spread=.055):
        for k, key in enumerate(notes):
            self.play(voice or self.score.instrument, key, tick + k * spread,
                      duration, level, -.4 + k * .21)

    def bar(self, section, within, name, melody):
        bass, *upper = [midi(note) for note in VOICES[name].split()]
        form = self.score.form
        mode = form[section]
        intro = section == 0
        last = section + 1 == len(form)
        phrase_end = within in (3, 7)
        active = mode.isupper()
        grid = self.score.grid
        strong = not intro and not last and active
        change = form[:section].count(mode) % 2
        tr = self.track
        direction = math.sin(math.pi * within / 7)
        # Phrase dynamics, including space for a breath at the end of a phrase.
        energy = (.79 if intro else .90 if last else .98 if active else .85) + .06 * direction

        def line(voice, transpose, gain, pan):
            for i, token in enumerate(melody):
                if token in (".", "-"):
                    continue
                count = 1
                while i + count < grid and melody[i + count] == "-":
                    count += 1
                key = midi(token) + transpose
                volume = gain * energy * (1 if i % 2 == 0 else .87) * (1 if count > 1 else .92)
                span = count * (.96 if voice in WINDS else .88)
                self.play(voice, key, i, span, volume, pan, .40 if tr in (6, 8, 9) else .3)

        if active:
            lead = self.score.answer if change and not last else self.score.lead
            down = -12 if lead == "cello" else 0
            line(lead, down, .21 if lead in WINDS else .237, .09)
            if strong and within in (2, 3, 6) and tr in (1, 2, 4, 7, 8, 10):
                line("harp", 0 if down else -12, .062, -.35)
        elif intro:
            if within in (2, 3, 6, 7) or tr == 6:
                line(self.score.lead, 0, .185, -.06)
        elif within % 4 >= 2:
            line(self.score.answer, -12 if self.score.answer == "cello" else 0, .185, -.12)

        def arp(pattern, length, gain, voice=None, shift=0):
            assert len(pattern) == grid
            for i, token in enumerate(pattern):
                if token == ".":
                    continue
                j = int(token)
                key = upper[j % 4] + 12 * (j // 4) + shift
                vel = gain * energy * (.82 if i % 2 else 1)
                self.play(voice or self.score.instrument, key, i, length, vel, -.45 + .22 * (j % 4))

        def anchor(pattern, level=.185, voice="bass"):
            for tick, offset, duration in pattern:
                self.play(voice, bass + offset, tick, duration, level * energy, 0, .1)

        def pad(level, octave=0):
            self.chord([upper[i]+octave for i in (0, 1, 3)], .02, grid * .86, level, "cloud", .22)

        def rhythm(kicks, brushes, light=False):
            if intro and within < 4 or phrase_end and within == 7 and last:
                return
            for k in kicks:
                self.hit("kick", k, .13 if active else .092)
            for k in brushes:
                self.hit("rim" if light else "brush", k, .047 if light else .058, -.22)
            if not (active or within % 2):
                return
            for k in range(grid):
                if k % 2 or strong and not phrase_end:
                    self.hit("sand", k - .14, .029 if k % 2 else .012, .33)


        if tr == 1:                       # morning piano and fingerpicked guitar
            anchor([(0, 0, 6.5)] + ([(6.85, 12, .72)] if strong and not phrase_end else []), .147)
            arp("0.12.3.2" if within % 2 == 0 else "0.213.1.", 2.45, .102)
            if not active or mode == "B":
                self.chord(upper[1:], 0, 5.2, .081, "felt", .085)
            if not intro:
                pad(.042)
            if not active and not intro and not phrase_end:
                arp("..3..56.", 2.35, .074, "harp")

        elif tr == 2:                     # two skips to a bar
            anchor([(0, 0, 1.53), (3, 12 if within % 2 else upper[0] - bass, 1.2)], .165)
            self.chord(upper[1:], 1, .84, .093)
            self.chord(upper[:3], 4, .9, .084)
            if phrase_end:
                self.play("wood", upper[-1], 5, .82, .106, -.2)
            elif not strong:
                arp("0.32.1", .91, .104, "nylon")
            if strong:
                pad(.04)
            rhythm([0], [3], True)

        elif tr == 3:                     # five quarters, grouped 3 + 2
            anchor([(0, 0, 4.9), (6, 12 if within % 2 else 0, 2.4)], .169, "sub")
            pad(.083 if active else .109)
            arp("0.1.3.2..1" if within % 2 else "0..21.3.2.", 1.9, .121)
            if not active:
                arp("....5..3.." if phrase_end else ".3..2..1..", 2.15, .12, "rhodes")
            if active or section > 0:
                rhythm([0, 6] if phrase_end else [0, 5, 6], [3, 8])

        elif tr == 4:                     # bass, then two brushed piano chords
            anchor([(0, 0, 3.25)], .153)
            self.chord(upper[:3], 2, 1.12, .099)
            self.chord(upper[1:], 4, 1.35, .074)
            if not active:
                arp("0.1.32" if phrase_end else "0..12.", 1.89, .125, "harp")
            if mode == "B" or last:
                pad(.041)
                if not phrase_end:
                    self.play("cello", upper[0], .3, 4.26, .073, -.37, .39)

        elif tr == 5:                     # syncopated guitar
            anchor([(0, 0, 2.31), (3, 12, .65), (4, upper[0] - bass, 1.99),
                    (7, 0, .76)] if not phrase_end else [(0, 0, 2.6), (4, 12, 1.94)], .177)
            for k in ([0, 3, 6] if within % 2 == 0 else [1, 4, 6.5]):
                self.chord(upper[:3] if k in (3, 4) else upper[1:], k, 1.13, .102, spread=.033)
            if not active or change:
                self.chord(upper[:3], .16, 5.23, .066, "rhodes")
            rhythm([0, 4], [2, 5, 7] if within % 2 else [2, 6], True)

        elif tr == 6:                     # long breaths and constellations of delayed bells
            anchor([(0, 0, 7.42)], .137, "sub")
            pad(.123)
            self.play("cloud", upper[2], 1, 6, .067, .53, .47)
            if mode != "A" or within % 2:
                arp("0.2...3." if not phrase_end else "1..0....", 3.85, .098, "harp")
            if section in (1, 3) and not phrase_end:
                self.play("glass", upper[1] + 12, 3, 3, .058, -.32, .43)
            if mode == "b":
                self.play("flute", upper[2], .56, 4.7, .093, .25, .6)

        elif tr == 7:                     # swinging pencil taps and pizzicato
            anchor([(0, 0, 1.5), (2, upper[0] - bass, 1.3), (4, 12, 1.55),
                    (6, upper[0] - bass, 1.39)], .159)
            for k in ([1, 4, 7] if within % 2 == 0 else [2, 5]):
                self.chord(upper[1:], k, .84, .101)
            if not active:
                arp("0..23.21" if within % 2 else "1.3..20.", 1.04, .129, "wood")
            elif mode == "B":
                self.chord(upper[:3], .2, 4, .071, "rhodes")
            rhythm([0, 4], [2, 6] if not phrase_end else [2, 5, 6], True)

        elif tr == 8:                     # harp in six, under a nylon melody
            anchor([(0, 0, 4.69)], .153, "sub" if not active else "felt")
            arp("01232." if not phrase_end else "0.13.2", 2.24, .093)
            if mode == "B" or section == 4:
                pad(.049)
            if not active and not intro:
                self.play("cello", upper[0], .13, 5, .113, .32, .5)
            if change and within in (2, 5, 6):
                self.play("glass", upper[-1] + 12, 2, 1.53, .049, .48, .6)

        elif tr == 9:                     # airy folk melody over a bowed pedal
            anchor([(0, 0, 7.17)], .142, "cello")
            arp("0.213.12" if within % 2 else "0.123.21", 2.42, .103)
            if mode == "B" or not active:
                self.play("cloud", upper[0], 0, 7, .092, -.31, .55)
                self.play("cloud", upper[3], 1, 6, .065, .38, .52)
            if active and not last:
                self.hit("kick", 0, .097)
                if not phrase_end:
                    self.hit("brush", 4, .027, -.36)
            elif not phrase_end:
                self.play("harp", upper[-1], 3, 3.26, .098, .29)

        elif tr == 10:                    # rolling four with triplet subdivisions
            anchor([(0, 0, 3.28), (5, 12, .83), (6, upper[0] - bass, 2.86),
                    (10, 0, 1.13)], .168)
            arp("0.12.31.23.1" if not phrase_end else "0.12..1.23..", 1.58, .094)
            if not active:
                self.chord(upper[1:], 0, 7.63, .078, "rhodes")
            elif mode == "B":
                pad(.046)
            rhythm([0, 6], [3, 9])

    def render(self):
        chords = self.score.harmony.split()
        melody = [bar.split() for bar in self.score.tune.split("|")]
        assert len(chords) == len(melody) == 16
        for section, mode in enumerate(self.score.form):
            for within in range(8):
                idx = within + (8 if mode.upper() == "B" else 0)
                assert len(melody[idx]) == self.score.grid
                self.start = (section * 8 + within) * self.score.grid
                self.bar(section, within, chords[idx], melody[idx])
        # Match the stereo energy of the two independently synthesized rooms.
        wet_level = self.send.std() * (.93 if self.track in (6, 8, 9) else .71)
        for channel in (0, 1):
            reflections = room(self.send, self.score.space, 95 * self.track + channel)
            self.dry[channel] += reflections * (wet_level / reflections.std())
        mix = self.dry.T
        mix -= mix.mean(axis=0, dtype=np.float64)
        mix /= 4.6 * mix.std(axis=0)
        np.tanh(mix, out=mix)
        # Place the codec boundary at a quiet point in both channels before
        # the pickup. Taper only 1.5 ms on each side to avoid a decoder click.
        window = round(.055 * RATE)
        edge = np.vstack((mix[-window:], mix[:window]))
        energy = np.sum(edge**2, axis=1)
        pivot = np.argmin(np.convolve(energy, np.hanning(129), mode="valid")) + 64
        mix = np.roll(mix, window - pivot, axis=0)
        ramp = np.sin(np.linspace(0, math.pi / 2, 66)) ** 2
        mix[:66] *= ramp[:, None]
        mix[-66:] *= ramp[::-1, None]
        return mix


def ffmpeg(args, samples=None):
    cmd = ["ffmpeg", "-nostdin", "-hide_banner", "-nostats", "-loglevel", "info"]
    if samples is not None:
        cmd += ["-f", "f32le", "-ar", str(RATE), "-ac", "2", "-i", "pipe:0"]
    result = subprocess.run(cmd + args, input=samples, capture_output=True)
    if result.returncode:
        raise RuntimeError(result.stderr.decode(errors="replace")[-2000:])
    return result


def loudness(samples):
    report = ffmpeg(["-af", "ebur128=peak=true", "-f", "null", "-"], samples)
    summary = report.stderr.decode(errors="replace").rsplit("Summary:", 1)[-1]
    return [float(re.search(k + r":\s+(-?[\d.]+)", summary)[1]) for k in ("I", "LRA", "Peak")]


def save(track):
    song = Orchestra(track)
    filename = OUT / f"{track:02d}.ogg"
    print(f"{track:02d} {song.score.title}", flush=True)
    samples = song.render().astype("<f4", copy=False).tobytes()
    tone.cache_clear()
    integrated, _, peak = loudness(samples)
    gain = min(-19 - integrated, -2 - peak)
    ffmpeg(["-af", f"volume={gain:.2f}dB", "-c:a", "libvorbis", "-q:a", "4",
            "-metadata", f"title={song.score.title}", "-metadata", "artist=Spectrum",
            "-y", str(filename)], samples)
    encoded = ffmpeg(["-i", str(filename), "-f", "f32le", "-"]).stdout
    music = np.frombuffer(encoded, dtype="<f4").reshape(-1, 2)
    integrated, lra, peak = loudness(encoded)
    seam = np.max(np.abs(music[0] - music[-1]))
    limit = np.percentile(np.abs(np.diff(music, axis=0)), 99.95)
    print(f"  {len(music)/RATE:.2f}s  {integrated:.1f} LUFS  LRA {lra:.1f} LU  "
          f"peak {peak:.1f} dBTP  seam {seam:.5f}/{limit:.5f}", flush=True)
    if (len(music) != song.frames or abs(integrated + 19) > .75 or
            peak > -1 or seam > limit):
        raise ValueError(f"{filename.name}: check duration, levels or loop point")


if __name__ == "__main__":
    OUT.mkdir(exist_ok=True, parents=True)
    ids = list(map(int, sys.argv[1:])) or range(1, len(SCORES)+1)
    for number in ids:
        if number not in range(1, len(SCORES)+1):
            raise SystemExit("Pass track numbers between 01 and 10")
        save(number)
