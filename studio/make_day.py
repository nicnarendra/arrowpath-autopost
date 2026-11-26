#!/usr/bin/env python3
"""Make one day of Arrow Path Shorts: two videos, queued for 05:30 and 23:30 IST.

usage: python3 studio/make_day.py 2026-11-27 [--hold] [--force]

Formats, hooks, board sizes and seeds rotate by date, so no two days look the same.
Each queue item gets video.mp4 + post.json (titles, descriptions, captions). {play} in a
caption becomes a tracked Play Store link when it posts.
"""
import datetime as dt, hashlib, json, pathlib, subprocess, sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
QUEUE = ROOT / "queue"
SLOTS = ["05:30", "23:30"]  # 7 PM New York, 7 PM Central Europe

HOOKS = {
    "quiz": [
        "Only *ONE* arrow can escape. A, B or C?",
        "*Most people* pick the wrong arrow. A, B or C?",
        "Which arrow is *free*? A, B or C?",
        "Only one of these can move. *Which one?*",
        "Spot the *only* arrow that can escape",
        "*3 seconds.* Which arrow escapes first?",
    ],
    "clear": [
        "Can you find the *first move*?",
        "This puzzle is *weirdly* satisfying",
        "Find the first move in *3 seconds*",
        "Watch every arrow *escape*",
        "The calmest *2 minutes* of your day",
        "Only *one* arrow can move first. Find it.",
    ],
    "levels": [
        "Level 1 vs Level *100*",
        "Easy mode vs *hard mode*",
        "Level 1 vs Level *100*. Could you finish it?",
        "How it starts vs *how it's going*",
    ],
}
TITLES = {
    "quiz": ["Only ONE arrow can escape. A, B or C? 🧠", "Most people pick the wrong arrow 🤯 A, B or C?",
             "Which arrow is free? Comment A, B or C 👇", "Can you spot the only arrow that escapes? 🎯"],
    "clear": ["Find the first move 🧩 then watch it all clear", "Weirdly satisfying arrow puzzle 😌",
              "Can you find the first move in 3 seconds? ⏱️", "Every arrow escapes... in the right order 🎯"],
    "levels": ["Level 1 vs Level 100 🧠 arrow puzzle", "Easy mode vs hard mode 😅 could you clear it?",
               "Level 1 vs Level 100... would you finish? 🎯"],
}
ASK = {
    "quiz": "Comment A, B or C before the reveal 👇",
    "clear": "Did you find the first move before it started? 👇",
    "levels": "Which level would you get stuck on? 👇",
}
GRIDS = {"quiz": [[6, 8], [6, 7], [7, 8], [5, 7]], "clear": [[7, 9], [6, 8], [7, 10], [8, 10]], "levels": [[9, 12], [8, 11], [10, 13]]}
ROTATION = ["quiz", "clear", "quiz", "levels", "quiz", "clear", "levels"]  # quiz drives comments, so it runs most
TAGS = ["arrow path", "arrow puzzle", "puzzle game", "brain teaser", "logic puzzle", "tap away", "arrow escape", "mobile game", "android game"]
HASH = "#arrowpath #puzzlegame #brainteaser #logicpuzzle #arrowpuzzle"


def pick(lst, n):
    return lst[n % len(lst)]


def make(date: dt.date, slot_i: int, hold: bool, force: bool):
    day_n = (date - dt.date(2026, 1, 1)).days
    k = day_n * 2 + slot_i
    fmt = pick(ROTATION, k)
    seed = int(hashlib.sha1(f"{date}-{slot_i}".encode()).hexdigest()[:8], 16)
    hook = pick(HOOKS[fmt], k // len(ROTATION) + slot_i)
    title = pick(TITLES[fmt], k // 3 + slot_i)
    grid = pick(GRIDS[fmt], k)
    name = f"{date}-{SLOTS[slot_i].replace(':', '')}-{fmt}"
    d = QUEUE / name
    if d.exists() and not force:
        print("exists, skipped:", name); return
    d.mkdir(parents=True, exist_ok=True)
    spec = {"format": fmt, "seed": seed, "grid": grid, "hook": hook}
    (d / "spec.json").write_text(json.dumps(spec, indent=2) + "\n")
    subprocess.run(["node", str(ROOT / "studio" / "render.mjs"), str(d / "spec.json"), str(d)], check=True)
    info = json.loads((d / "render.json").read_text())
    plain = hook.replace("*", "")
    desc = (f"{plain} {ASK[fmt]}\n\n"
            "Arrow Path is a relaxing arrow puzzle: tap an arrow only when its path is clear, and clear the board. "
            "100 starting puzzles plus endless new levels, a daily puzzle and offline play.\n\n" + HASH + " #shorts")
    item = {
        "publish_at": f"{date}T{SLOTS[slot_i]}:00+05:30",
        "platforms": ["youtube", "facebook", "instagram"],
        "format": fmt, "render": info,
        "youtube": {"title": f"{title} #shorts"[:100], "description": desc, "tags": TAGS, "categoryId": "20", "privacy": "public"},
        "caption": f"{plain} {ASK[fmt]}\n\n▶ Play Arrow Path free on Google Play: {{play}}\n\n{HASH}",
        "ig_caption": f"{plain} {ASK[fmt]}\n\n📲 Play Arrow Path free: link in bio\n\n{HASH} #puzzle #reels",
    }
    if hold or json.loads((ROOT / "config" / "channel.json").read_text()).get("require_approval"):
        item["hold"] = True  # waits for the owner's approval; remove "hold" to release
    (d / "post.json").write_text(json.dumps(item, indent=2, ensure_ascii=False) + "\n")
    print("queued", name, info)


if __name__ == "__main__":
    date = dt.date.fromisoformat(sys.argv[1])
    for i in range(len(SLOTS)):
        make(date, i, "--hold" in sys.argv, "--force" in sys.argv)
