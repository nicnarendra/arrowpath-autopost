#!/usr/bin/env python3
"""Render one hand-planned Arrow Path Short (Growth Plan codes A1-A6) and queue it.

usage: python3 studio/plan_queue.py studio/plan/A1.json [--stills 1,5,9]
The spec is a normal game.mjs spec plus a "post" block:
  "post": {"code": "A1", "date": "2026-11-30", "slot": "23:30", "name": "find-first-move",
           "yt_title": "...", "text": "caption / description text"}
Writes queue/<date>-<slot>-<name>/ with video.mp4, spec.json, render.json and post.json.
New videos are held while config/channel.json has "require_approval": true.
"""
import json, pathlib, subprocess, sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
TAGS = ["arrow path", "arrow puzzle", "puzzle game", "brain teaser", "logic puzzle", "tap away", "arrow escape",
        "mobile game", "android game", "puzzle challenge"]
HASH = "#arrowpath #puzzlegame #brainteaser #logicpuzzle #arrowpuzzle"


def main():
    spec = json.loads(pathlib.Path(sys.argv[1]).read_text())
    post = spec.pop("post")
    name = f"{post['date']}-{post['slot'].replace(':', '')}-{post['name']}"
    d = ROOT / "queue" / name
    d.mkdir(parents=True, exist_ok=True)
    (d / "spec.json").write_text(json.dumps(spec, indent=1, ensure_ascii=False) + "\n")
    cmd = ["node", str(ROOT / "studio" / "game.mjs"), str(d / "spec.json"), str(d)]
    if "--stills" in sys.argv:
        subprocess.run(cmd + ["--stills", sys.argv[sys.argv.index("--stills") + 1]], check=True); return
    subprocess.run(cmd, check=True)
    info = json.loads((d / "render.json").read_text())
    text = post["text"]
    cfg = json.loads((ROOT / "config" / "channel.json").read_text())
    item = {
        "publish_at": f"{post['date']}T{post['slot']}:00+05:30",
        "platforms": ["youtube", "facebook", "instagram"],
        "format": f"plan-{post['code'].lower()}-{post['name']}", "plan_code": post["code"], "hook": text, "render": info,
        "youtube": {"title": f"{post['yt_title']} #shorts"[:100],
                    "description": text + "\n\nArrow Path is a calm arrow puzzle: tap an arrow only when its path is clear, "
                                   "free every arrow and clear the board. Search \"Arrow Path\" on Google Play.\n\n" + HASH + " #shorts",
                    "tags": TAGS, "categoryId": "20", "privacy": "public"},
        "caption": f"{text}\n\n▶ Play Arrow Path free on Google Play: {{play}}\n\n{HASH}",
        "ig_caption": f"{text}\n\n📲 Play Arrow Path free: link in bio\n\n{HASH} #puzzle #reels",
    }
    if cfg.get("require_approval"):
        item["hold"] = True  # waits for the owner's approval; remove "hold" to release
    (d / "post.json").write_text(json.dumps(item, indent=2, ensure_ascii=False) + "\n")
    print("queued", name, json.dumps(info))


if __name__ == "__main__":
    main()
