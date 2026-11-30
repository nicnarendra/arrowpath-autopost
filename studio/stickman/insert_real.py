#!/usr/bin/env python3
"""Lay a real Arrow Path gameplay clip into a stickman skit's phone frame during one voice segment.

usage: python3 studio/stickman/insert_real.py <episode> <clip.mp4> <segment index> x,y,w,h [--lead 0.3] [--max-speed 1.5]
The clip is sped up or slowed to fill the scene window exactly; output replaces <episode>/video.mp4.
"""
import json, pathlib, subprocess, sys
ep = pathlib.Path(sys.argv[1]); clip = sys.argv[2]
if sys.argv[3] == "json":  # the scene wrote its own placement: insert.json {x,y,w,h,t0,t1}
    J = json.loads((ep / "insert.json").read_text()); x, y, w, h = J["x"], J["y"], J["w"], J["h"]; si = None
else:
    si = int(sys.argv[3]); x, y, w, h = map(int, sys.argv[4].split(","))
lead = float(sys.argv[sys.argv.index("--lead") + 1]) if "--lead" in sys.argv else 0.3
seg = json.loads((ep / "segments.json").read_text())
if si is None:
    t0, t1 = J["t0"], J["t1"]
else:
    t0 = seg[si]["start"] + lead - 0.15 + 0.2                  # scene fades in over ~0.18s
    t1 = (seg[si + 1]["start"] + lead - 0.15) if si + 1 < len(seg) else seg[si]["end"] + lead
cd = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", clip], capture_output=True, text=True).stdout)
speed = cd / (t1 - t0)
if "--max-speed" in sys.argv: speed = min(speed, float(sys.argv[sys.argv.index("--max-speed") + 1]))  # trims the clip end instead of rushing it
fc = (f"[1:v]setpts=PTS/{speed:.4f},scale={w}:{h},format=rgba,fade=t=in:st=0:d=0.15:alpha=1,setpts=PTS+{t0:.3f}/TB[c];"
      f"[0:v][c]overlay={x}:{y}:enable='between(t,{t0:.3f},{t1:.3f})':eof_action=pass,format=yuv420p[v]")
out = ep / "video_real.mp4"
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", ep / "video.mp4", "-i", clip, "-filter_complex", fc, "-map", "[v]", "-map", "0:a",
                "-c:v", "libx264", "-crf", "17", "-preset", "medium", "-c:a", "copy", "-movflags", "+faststart", out], check=True)
out.replace(ep / "video.mp4")
print(json.dumps({"window": [round(t0, 2), round(t1, 2)], "speed": round(speed, 2)}))
