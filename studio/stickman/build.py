#!/usr/bin/env python3
"""Build one Arrow Path story skit (stickman or any styles/ scene): Kokoro voice -> segments/words timings -> scene render -> mix.

usage: python3 studio/stickman/build.py studio/stickman/<episode> [--voice af_heart] [--speed 1.0] [--stills 1,5,9] [--gap 0.9]
The episode folder holds lines.json (one string per voice line) and scene.mjs (uses studio/lib/kit.mjs).
Writes <episode>/video.mp4 (music bed ducked under the voice, -14 LUFS).
"""
import json, pathlib, subprocess, sys, wave

HERE = pathlib.Path(__file__).resolve().parent
STUDIO = HERE.parent
LEAD, GAP, HOOK_GAP = 0.3, 0.32, 0.45
if "--gap" in sys.argv: GAP = HOOK_GAP = float(sys.argv[sys.argv.index("--gap") + 1])  # seconds: kit lead-in, pause between lines, pause after the hook


def arg(name, default):
    return sys.argv[sys.argv.index(name) + 1] if name in sys.argv else default


def main():
    ep = pathlib.Path(sys.argv[1]).resolve()
    lines = json.loads((ep / "lines.json").read_text())
    voice, speed = arg("--voice", "af_heart"), float(arg("--speed", "1.0"))
    vo_dir = ep / "vo"; vo_dir.mkdir(exist_ok=True)
    spec = [{"id": f"l{i}", "text": t, "voice": voice, "speed": speed} for i, t in enumerate(lines)]
    (ep / "vo-lines.json").write_text(json.dumps(spec))
    durs = json.loads(subprocess.run(["python3", str(STUDIO / "vo.py"), str(ep / "vo-lines.json"), str(vo_dir)],
                                     check=True, capture_output=True, text=True).stdout.strip().splitlines()[-1])
    segs, words, t = [], [], 0.0
    for i, txt in enumerate(lines):
        d = durs[f"l{i}"]; segs.append({"start": round(t, 3), "end": round(t + d, 3), "text": txt})
        ws = txt.split(); tot = sum(len(w) + 1 for w in ws); wt = t
        for w in ws:
            wd = d * (len(w) + 1) / tot; words.append({"text": w, "start": round(wt, 3), "end": round(wt + wd, 3)}); wt += wd
        t += d + (HOOK_GAP if i == 0 else GAP)
    (ep / "segments.json").write_text(json.dumps(segs, indent=1))
    (ep / "words.json").write_text(json.dumps(words))
    if "--stills" in sys.argv:
        subprocess.run(["node", str(ep / "scene.mjs"), "--stills", *arg("--stills", "1").split(",")], check=True, cwd=STUDIO); return
    # voice track on the same timeline (offset by the kit's lead-in)
    inputs, filt = [], []
    for i, s in enumerate(segs):
        inputs += ["-i", str(vo_dir / f"l{i}.wav")]; filt.append(f"[{i}:a]adelay={int((s['start'] + LEAD) * 1000)}:all=1[a{i}]")
    filt.append("".join(f"[a{i}]" for i in range(len(segs))) + f"amix=inputs={len(segs)}:normalize=0[v]")
    subprocess.run(["ffmpeg", "-v", "error", "-y", *inputs, "-filter_complex", ";".join(filt), "-map", "[v]", "-ar", "48000", str(ep / "voice.wav")], check=True)
    subprocess.run(["node", str(ep / "scene.mjs")], check=True, cwd=STUDIO)
    pic = ep / "picture.mp4"
    dur = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(pic)], capture_output=True, text=True).stdout)
    music = STUDIO / "assets" / "audio" / arg("--music", "bgm-decisions.mp3"); mvol = float(arg("--music-vol", "0.16"))
    sfx = json.loads((ep / "sfx.json").read_text()) if (ep / "sfx.json").exists() else []  # [{t, file, vol}] written by the scene
    sx_in, sx_f = [], []
    for j, e in enumerate(sfx):
        sx_in += ["-i", str(STUDIO / "assets" / "audio" / e["file"])]; sx_f.append(f"[{3 + j}:a]volume={e.get('vol', 0.6)},adelay={int(e['t'] * 1000)}:all=1[x{j}]")
    sx_mix = (";" + ";".join(sx_f) + ";" + "".join(f"[x{j}]" for j in range(len(sfx))) + f"amix=inputs={len(sfx)}:normalize=0[sx]") if sfx else ""
    fc = (f"[1:a]highpass=f=85,equalizer=f=3200:t=q:w=1.2:g=2.5,acompressor=threshold=0.08:ratio=3:attack=6:release=150:makeup=2,volume=1.15,apad,asplit=2[v][vk];"
          f"[2:a]atrim=0:{dur:.2f},volume={mvol},afade=t=in:d=0.3,afade=t=out:st={dur - 0.8:.2f}:d=0.8[m0];[m0][vk]sidechaincompress=threshold=0.02:ratio=5:attack=40:release=600[m];"
          + (sx_mix[1:] + ";" if sfx else "") +
          f"[v][m]{'[sx]' if sfx else ''}amix=inputs={3 if sfx else 2}:normalize=0:duration=first,alimiter=limit=0.95,loudnorm=I=-14:TP=-1.5:LRA=11[a]")
    out = ep / "video.mp4"
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(pic), "-i", str(ep / "voice.wav"), "-stream_loop", "-1", "-i", str(music), *sx_in,
                    "-filter_complex", fc, "-map", "0:v", "-map", "[a]", "-c:v", "copy", "-c:a", "aac", "-b:a", "160k", "-ac", "2", "-map_chapters", "-1", "-dn",
                    "-t", f"{dur:.2f}", "-movflags", "+faststart", str(out)], check=True)
    for f in ["picture.mp4", "voice.wav", "vo-lines.json"]:
        (ep / f).unlink(missing_ok=True)
    subprocess.run(["rm", "-rf", str(vo_dir)])
    print(json.dumps({"video": str(out), "duration": round(dur, 2), "lines": len(lines)}))


if __name__ == "__main__":
    main()
