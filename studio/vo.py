#!/usr/bin/env python3
"""Voice lines for Arrow Path videos with Kokoro (free, open source, runs locally).

usage: python3 studio/vo.py lines.json out_dir
lines.json: [{"id": "l0", "text": "...", "voice": "af_heart", "speed": 1.05}, ...]
Writes out_dir/<id>.wav (48 kHz mono, trimmed) and prints {"id": seconds, ...} as JSON.
Models: KOKORO_DIR (default ~/.cache/kokoro) with kokoro-v1.0.onnx and voices-v1.0.bin.
"""
import json, os, sys
import numpy as np, soundfile as sf
from kokoro_onnx import Kokoro

M = os.path.expanduser(os.environ.get("KOKORO_DIR", "~/.cache/kokoro"))
k = Kokoro(f"{M}/kokoro-v1.0.onnx", f"{M}/voices-v1.0.bin")
SAY = {"Arrow Path": "Arrow Path", "Google Play": "Google Play", "2 AM": "two A M", "5": "five", "Seinfeld": "Seenfeld"}


def trim(a, sr, thr=0.008):
    idx = np.where(np.abs(a) > thr)[0]
    if not len(idx):
        return a
    return a[max(0, idx[0] - int(0.04 * sr)): min(len(a), idx[-1] + int(0.12 * sr))]


def resample(a, sr, to=48000):
    n = int(len(a) * to / sr)
    return np.interp(np.linspace(0, len(a) - 1, n), np.arange(len(a)), a).astype(np.float32)


def main():
    lines = json.load(open(sys.argv[1])); out = sys.argv[2]; os.makedirs(out, exist_ok=True); durs = {}
    for ln in lines:
        text = ln["text"]
        for a, b in SAY.items():
            text = text.replace(a, b)
        voice = ln.get("voice", "af_heart")
        if "+" in voice:  # blend two voices, e.g. "af_heart+af_bella"
            v1, v2 = voice.split("+")
            voice = 0.6 * k.get_voice_style(v1) + 0.4 * k.get_voice_style(v2)
        a, sr = k.create(text, voice=voice, speed=ln.get("speed", 1.05), lang="en-us")
        a = resample(trim(a, sr), sr)
        sf.write(os.path.join(out, ln["id"] + ".wav"), a, 48000)
        durs[ln["id"]] = round(len(a) / 48000, 3)
    print(json.dumps(durs))


if __name__ == "__main__":
    main()
