#!/usr/bin/env python3
"""Queue a finished stickman story video (held for approval).
usage: python3 studio/stickman/queue_story.py <episode dir> <date> <slot> <name> <code> "<yt title>" "<caption text>"
"""
import json, pathlib, shutil, subprocess, sys
ep, date, slot, name, code, title, text = sys.argv[1:8]
ROOT = pathlib.Path(__file__).resolve().parents[2]; HASH = "#arrowpath #puzzlegame #brainteaser #logicpuzzle #arrowpuzzle"
d = ROOT / "queue" / f"{date}-{slot.replace(':', '')}-{name}"; d.mkdir(parents=True, exist_ok=True)
shutil.copy(pathlib.Path(ep) / "video.mp4", d / "video.mp4")
dur = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", d / "video.mp4"], capture_output=True, text=True).stdout)
item = {"publish_at": f"{date}T{slot}:00+05:30", "platforms": ["youtube", "facebook", "instagram"], "format": f"story-{code.lower()}-{name}", "plan_code": code,
        "hook": text, "render": {"duration": round(dur, 2), "source": str(pathlib.Path(ep).resolve().relative_to(ROOT))},
        "youtube": {"title": f"{title} #shorts"[:100], "description": text + "\n\nArrow Path is a calm arrow puzzle: tap an arrow only when its path is clear and clear the board. No timer, plays offline, free on Google Play.\n\n" + HASH + " #shorts",
                    "tags": ["arrow path", "arrow puzzle", "puzzle game", "brain teaser", "logic puzzle", "funny", "relatable", "mobile game"], "categoryId": "20", "privacy": "public"},
        "caption": f"{text}\n\n▶ Play Arrow Path free on Google Play: {{play}}\n\n{HASH}",
        "ig_caption": f"{text}\n\n📲 Play Arrow Path free: link in bio\n\n{HASH} #relatable #reels", "hold": True}
(d / "post.json").write_text(json.dumps(item, indent=2, ensure_ascii=False) + "\n"); print("queued", d.name, round(dur, 2))
