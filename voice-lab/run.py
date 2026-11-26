"""Chatterbox Multilingual voice test with Narendra's own voice (private repo only).
usage: python voice-lab/run.py v1   -> voice-lab/out/v1.mp3 + v1-timing.json + v1-log.txt"""
import json, os, re, subprocess, sys, time, traceback
import numpy as np, soundfile as sf
V = sys.argv[1]; HERE = os.path.dirname(os.path.abspath(__file__)); OUT = os.path.join(HERE, "out"); os.makedirs(OUT, exist_ok=True)
CFG = json.load(open(os.path.join(HERE, "variants.json")))[V]
LINES = json.load(open(os.path.join(HERE, CFG["lines"]), encoding="utf-8"))
LOG = open(os.path.join(OUT, f"{V}-log.txt"), "w", encoding="utf-8")
def log(*a):
    m = " ".join(str(x) for x in a); print(m, flush=True); LOG.write(m + "\n"); LOG.flush()
def trim(a, sr, thr=0.01):
    i = np.where(np.abs(a) > thr)[0]
    return a if not len(i) else a[max(0, i[0] - int(.04 * sr)): min(len(a), i[-1] + int(.12 * sr))]
def main():
    import torch
    _l = torch.load; torch.load = lambda *a, **k: _l(*a, **{**k, "map_location": "cpu"})
    from chatterbox.mtl_tts import ChatterboxMultilingualTTS
    torch.set_num_threads(os.cpu_count() or 4); torch.manual_seed(7)
    t0 = time.time(); model = ChatterboxMultilingualTTS.from_pretrained(device="cpu"); sr = model.sr
    log(f"{V}: {CFG['note']} | model ready {time.time()-t0:.0f}s")
    ref = os.path.join(HERE, "refs", CFG["ref"]); parts, t, timing = [], 0.0, []
    for i, line in enumerate(LINES):
        t1 = time.time()
        w = model.generate(line, language_id="hi", audio_prompt_path=ref,
                           exaggeration=CFG["exaggeration"], cfg_weight=CFG["cfg_weight"])
        a = trim(w.squeeze().cpu().numpy().astype(np.float32), sr)
        timing.append({"line": i, "start": round(t, 3), "end": round(t + len(a) / sr, 3)})
        gap = 0.45 if line.rstrip().endswith(("?", "!")) else 0.3
        parts += [a, np.zeros(int(gap * sr), np.float32)]; t += len(a) / sr + gap
        log(f"line {i+1}: {len(a)/sr:.2f}s in {time.time()-t1:.0f}s")
    audio = np.concatenate(parts); audio = audio / max(1e-6, np.abs(audio).max()) * 0.9
    wav = os.path.join(OUT, f"{V}.wav"); sf.write(wav, audio, sr)
    json.dump(timing, open(os.path.join(OUT, f"{V}-timing.json"), "w"), indent=1)
    import shutil
    if shutil.which("ffmpeg"):
        subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-i", wav, "-af", "loudnorm=I=-14:TP=-1.5", "-b:a", "160k",
                        os.path.join(OUT, f"{V}.mp3")], check=True)
        os.remove(wav)
    log(f"done: {t:.1f}s audio, total {time.time()-t0:.0f}s")
if __name__ == "__main__":
    try: main()
    except Exception: log("FAILED\n" + traceback.format_exc()); sys.exit(1)
