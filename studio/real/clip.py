#!/usr/bin/env python3
"""Record a plain real-gameplay clip (no sound) of one level being cleared: python3 studio/real/clip.py <level> <out.mp4> [theme]"""
import json, pathlib, subprocess, sys, tempfile
sys.path.insert(0, str(pathlib.Path(__file__).parent)); import make
lv, out = int(sys.argv[1]), sys.argv[2]; make.serve()
w = pathlib.Path(tempfile.mkdtemp()); tk = {"level": lv, "theme": sys.argv[3] if len(sys.argv) > 3 else "white", "actions": [{"wait": 0.6}, {"clear": True, "gap": 0.42, "accel": 0.96, "min": 0.2, "after": 0.5}]}
(w / "t.json").write_text(json.dumps(tk)); subprocess.run(["node", make.HERE / "rec.cjs", w / "t.json", w / "o"], check=True)
subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "concat", "-safe", "0", "-i", w / "o" / "frames.txt", "-vf", "fps=30,format=yuv420p", "-c:v", "libx264", "-crf", "17", "-preset", "veryfast", "-an", out], check=True); print(out)
