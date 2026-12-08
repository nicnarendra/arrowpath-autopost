#!/usr/bin/env python3
"""Record the real game for a styles/ episode: python3 studio/real/stylerec.py <episode dir>
Uses <ep>/rec.json; writes shot.png (first frame), clip.mp4, vid/ (frames, for the texting style) and options.json when asked."""
import json, pathlib, shutil, subprocess, sys, tempfile
sys.path.insert(0, str(pathlib.Path(__file__).parent)); import make
ep = pathlib.Path(sys.argv[1]); make.serve(); w = pathlib.Path(tempfile.mkdtemp())
subprocess.run(["node", make.HERE / "rec.cjs", ep / "rec.json", w], check=True)
fr = sorted((w / "frames").glob("*.jpg")); subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", fr[0], ep / "shot.png"], check=True)
subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "concat", "-safe", "0", "-i", w / "frames.txt", "-vf", "fps=30,format=yuv420p", "-c:v", "libx264", "-crf", "17", "-preset", "veryfast", "-an", ep / "clip.mp4"], check=True)
if "--vid" in sys.argv:
    v = ep / "vid"; shutil.rmtree(v, ignore_errors=True); v.mkdir()
    subprocess.run(["ffmpeg", "-v", "error", "-i", ep / "clip.mp4", "-vf", "fps=30,scale=400:-1", "-q:v", "4", v / "f%04d.jpg"], check=True)
for e in json.loads((w / "events.json").read_text()):
    if e.get("kind") == "options": (ep / "options.json").write_text(json.dumps({"free": e["free"]["at"], "blocked": [b["at"] for b in e["blocked"]]})); print("options")
print("ok", ep)
