"""Gera o áudio de um Short: efeitos sonoros sintetizados + harpinha de fundo.
Uso: python3 audio.py eventos.json saida.wav
"""
import json
import sys
import wave

import numpy as np

SR = 44100
rng = np.random.default_rng(7)


def T(d):
    return np.arange(int(SR * d)) / SR


def lowpass(x, k):
    return np.convolve(x, np.ones(k) / k, mode="same")


def sweep(f0, f1, d):
    t = T(d)
    f = np.linspace(f0, f1, len(t))
    return np.sin(2 * np.pi * np.cumsum(f) / SR)


def bell(f, d, decay=4.0):
    t = T(d)
    return sum(a * np.sin(2 * np.pi * f * m * t) for m, a in [(1, 1), (2.01, 0.5), (3.02, 0.25)]) * np.exp(-t * decay)


def pluck(f, d=1.6):
    n = int(SR * d)
    p = int(SR / f)
    buf = rng.uniform(-1, 1, p)
    out = np.zeros(n)
    for i in range(n):
        out[i] = buf[i % p]
        buf[i % p] = 0.5 * (buf[i % p] + buf[(i + 1) % p]) * 0.996
    return out


def sfx(name):
    if name in ("tum", "tumm"):
        d = 0.7 if name == "tum" else 1.4
        t = T(d)
        body = sweep(95 if name == "tum" else 80, 35, d) * np.exp(-t * (6 if name == "tum" else 3))
        hit = lowpass(rng.uniform(-1, 1, len(t)), 30) * np.exp(-t * 25) * 3
        return (body + hit) * (0.95 if name == "tum" else 1.2)
    if name == "plim":
        return (bell(1568, 1.3, 3.5) + 0.6 * bell(2349, 1.3, 4.5)) * 0.5
    if name in ("tick", "tock"):
        f = 1900 if name == "tick" else 1300
        t = T(0.06)
        return np.sin(2 * np.pi * f * t) * np.exp(-t * 80) * 0.6
    if name == "pop":
        t = T(0.1)
        return sweep(300, 1000, 0.1) * np.exp(-t * 30) * 0.45
    if name == "brilho":
        out = np.zeros(int(SR * 0.9))
        for i, f in enumerate([1047, 1319, 1568, 2093, 2637]):
            b = bell(f, 0.5, 6) * 0.22
            s = int(SR * 0.07 * i)
            out[s:s + len(b)] += b[: len(out) - s]
        return out
    if name in ("whoosh", "release"):
        d = 0.5 if name == "whoosh" else 0.7
        t = T(d)
        n = rng.uniform(-1, 1, len(t))
        n = lowpass(n, 6) - lowpass(n, 40)
        return n * np.sin(np.pi * t / d) ** 2 * (1.4 if name == "whoosh" else 1.8)
    if name == "boing":
        t = T(1.0)
        f = 180 + 520 * t + 40 * np.sin(2 * np.pi * 9 * t)
        return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 1.5) * 0.4
    if name == "plic":
        t = T(0.18)
        return sweep(500, 1500, 0.18) * np.exp(-t * 22) * 0.55
    if name == "splash":
        t = T(0.8)
        n = lowpass(rng.uniform(-1, 1, len(t)), 4)
        return n * np.exp(-t * 5) * 0.5
    if name == "chirp":
        out = np.zeros(int(SR * 0.6))
        for i in range(3):
            c = sweep(2600, 4200, 0.09) * np.hanning(int(SR * 0.09)) * 0.25
            s = int(SR * 0.17 * i)
            out[s:s + len(c)] += c
        return out
    if name == "wobble":
        t = T(1.6)
        f = 260 + 60 * np.sin(2 * np.pi * 5 * t) - 80 * t
        return np.sin(2 * np.pi * np.cumsum(f) / SR) * 0.18 * np.exp(-t * 0.8)
    if name == "cheer":
        d = 3.0
        t = T(d)
        crowd = lowpass(rng.uniform(-1, 1, len(t)), 12) - lowpass(rng.uniform(-1, 1, len(t)), 60)
        crowd *= np.minimum(1, t * 4) * np.exp(-np.maximum(0, t - 2) * 2) * 0.8
        for c in rng.uniform(0, d - 0.1, 30):
            s = int(c * SR)
            k = rng.uniform(-1, 1, int(SR * 0.03)) * np.exp(-np.arange(int(SR * 0.03)) / 200) * 0.6
            crowd[s:s + len(k)] += k
        return crowd
    raise ValueError(name)


def music(dur):
    # harpinha: C - Am - F - G em arpejo, 96 bpm
    beat = 60 / 96 / 2
    chords = [[262, 330, 392, 523], [220, 262, 330, 440], [175, 220, 262, 349], [196, 247, 294, 392]]
    out = np.zeros(int(SR * (dur + 2)))
    cache = {}
    i = 0
    while i * beat < dur:
        ch = chords[(i // 8) % 4]
        f = ch[[0, 1, 2, 3, 2, 1, 2, 3][i % 8]]
        if f not in cache:
            cache[f] = pluck(f)
        s = int(i * beat * SR)
        n = cache[f][: len(out) - s]
        out[s:s + len(n)] += n * 0.11
        i += 1
    return out[: int(SR * dur)]


def main():
    ev = json.load(open(sys.argv[1]))
    dur = ev["dur"]
    mix = music(dur)
    fade = int(SR * 1.0)
    mix[-fade:] *= np.linspace(1, 0, fade)
    for t0, name in ev["sfx"]:
        x = sfx(name)
        s = int(t0 * SR)
        x = x[: max(0, len(mix) - s)]
        mix[s:s + len(x)] += x
    mix = mix / max(1e-9, np.abs(mix).max()) * 0.9
    data = (mix * 32767).astype(np.int16)
    with wave.open(sys.argv[2], "wb") as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes(data.tobytes())


if __name__ == "__main__":
    main()
