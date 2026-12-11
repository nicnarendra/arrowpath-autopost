#!/usr/bin/env python3
"""Make one day of Arrow Path Shorts in the real game style: two videos, for 05:30 and 23:30 IST.

usage: python3 studio/make_day.py 2026-11-27 [--hold] [--force] [--only FORMAT]

10 formats x several hooks each. Formats rotate so the same format never repeats within 5 days,
and hooks rotate inside each format, so the feed never looks templated.
"""
import datetime as dt, hashlib, json, pathlib, subprocess, sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
QUEUE = ROOT / "queue"
SLOTS = ["05:30", "07:30"]  # 7 PM and 9 PM New York (US Eastern), owner's ask 11 Dec 2026. A 07:30 slot belongs to the US evening before.
CLEAR = {"clear": True, "from": 0.5, "to": 0.2}
END = {"end": True, "hold": 1.3}
BRAND = {"kind": "brand", "dur": 2.2}


def pick(lst, n):
    return lst[n % len(lst)]


def f_scan(v):
    hook, title, ask = v
    return [{"kind": "clip", "file": "girl.mp4", "dur": 1.8, "caption": hook, "pos": "top"},
            {"kind": "game", "title": title, "sub": "Tap an arrow only when its path is clear.", "eyebrow": "ARROW PATH · SCAN CHALLENGE",
             "label": "SCAN CHALLENGE", "gen": {"cols": 8, "rows": 10, "minFree": 1, "maxFree": 1},
             "script": [{"wait": 3.0}, {"hint": True, "hold": 1.0}, {"tap": "hinted", "after": 0.7}, CLEAR, END],
             "overlays": [{"kind": "count", "from": 0.6, "to": 3.6, "label": "Find it…"}]},
            BRAND]


def f_wrong(v):
    hook, title, ask = v
    return [{"kind": "game", "title": title, "sub": "Start with 3 hearts. A blocked tap costs 1.", "eyebrow": "ARROW PATH · THREE HEARTS",
             "label": "THREE HEARTS", "gen": {"cols": 8, "rows": 10, "minFree": 1, "maxFree": 2},
             "script": [{"wait": 1.2}, {"wrong": True, "after": 1.0}, {"wrong": True, "after": 1.3}, {"hint": True, "hold": 0.9}, {"tap": "hinted"}, CLEAR, END],
             "overlays": [{"from": 0.0, "to": 1.2, "text": hook, "pos": "mid"}, {"from": 3.2, "to": 4.5, "text": "*1 heart* left…", "pos": "mid"}]},
            {"kind": "clip", "file": "boy.mp4", "dur": 1.6, "from": 1.5, "caption": "Phew.", "pos": "bottom"},
            BRAND]


def f_gold(v):
    hook, title, ask = v
    return [{"kind": "game", "title": title, "sub": "Follow the highlighted target when it is free.", "eyebrow": "ARROW PATH · ORDER CHALLENGE",
             "label": "FREE THE GOLD ARROW", "family": "order", "gen": {"cols": 8, "rows": 11, "minFree": 1, "maxFree": 3},
             "script": [{"wait": 1.6}, {"clear": True, "from": 0.6, "to": 0.26}, END],
             "overlays": [{"from": 0.0, "to": 1.6, "text": hook, "pos": "mid"}]},
            BRAND]


def f_speed(v):
    hook, title, ask = v
    return [{"kind": "game", "title": title, "sub": "Real Arrow Path puzzle. No timer in the game.", "eyebrow": "ARROW PATH · SPEEDRUN",
             "label": "SPEEDRUN", "level": "LEVEL 87", "gen": {"cols": 10, "rows": 14, "minLen": 3, "maxLen": 7, "minFree": 1, "maxFree": 4},
             "script": [{"wait": 1.0}, {"clear": True, "from": 0.3, "to": 0.11, "accel": 0.88}, END],
             "overlays": [{"from": 0.0, "to": 1.0, "text": hook, "pos": "mid"}, {"kind": "timer", "from": 1.0, "to": 99, "label": ""}]},
            BRAND]


def f_comment(v):
    hook, title, ask = v
    return [{"kind": "game", "title": title, "sub": "Only one of the numbered arrows has a clear path.", "eyebrow": "ARROW PATH · COMMENT CHALLENGE",
             "label": "PICK ONE", "badgesAuto": True, "badgesUntil": 99, "gen": {"cols": 8, "rows": 10, "minFree": 1, "maxFree": 1},
             "script": [{"wait": 4.2}, {"hint": True, "hold": 1.0}, {"tap": "hinted", "after": 0.8}, CLEAR, END],
             "overlays": [{"kind": "count", "from": 0.6, "to": 4.6, "label": hook}, {"from": 4.8, "to": 6.4, "text": "It was *{answer}*!", "pos": "mid"}]},
            BRAND]


def f_levels(v):
    hook, title, ask = v
    eyebrow = "ARROW PATH · " + hook.upper().replace("*", "")
    return [{"kind": "game", "title": "Level *3*", "sub": "Warm-up board.", "eyebrow": eyebrow, "label": "LEVEL 3",
             "gen": {"cols": 5, "rows": 6, "minLen": 3, "maxLen": 6, "minFree": 1, "maxFree": 2, "fill": 0.8},
             "script": [{"wait": 0.9}, {"clear": True, "from": 0.38, "to": 0.3}, {"wait": 0.4}]},
            {"kind": "game", "title": title, "sub": "Same rules. Way more arrows.", "eyebrow": eyebrow, "label": "LEVEL 250",
             "gen": {"cols": 11, "rows": 15, "minLen": 3, "maxLen": 8, "minFree": 1, "maxFree": 4},
             "script": [{"wait": 1.4}, {"clear": True, "from": 0.24, "to": 0.09, "accel": 0.9}, END],
             "overlays": [{"from": 0.0, "to": 1.4, "text": "Now *Level 250*…", "pos": "mid"}]},
            BRAND]


def f_calm(v):
    hook, title, ask = v
    return [{"kind": "game", "title": title, "sub": "No rush. Just arrows and a clear path.", "eyebrow": "ARROW PATH · CALM MODE",
             "label": "DAILY PUZZLE", "gen": {"cols": 8, "rows": 10, "minFree": 1, "maxFree": 3},
             "script": [{"wait": 1.5}, {"clear": True, "from": 0.75, "to": 0.5, "accel": 0.96}, END],
             "overlays": [{"from": 0.0, "to": 1.5, "text": hook, "pos": "mid", "style": "light"}]},
            BRAND]


def f_pov(v):
    hook, title, ask = v
    return [{"kind": "clip", "file": "girl.mp4", "dur": 2.0, "caption": hook, "pos": "top"},
            {"kind": "game", "title": title, "sub": "Tap an arrow only when its path is clear.", "eyebrow": "ARROW PATH · ONE MORE LEVEL",
             "label": "LEVEL 112", "level": "LEVEL 112", "gen": {"cols": 9, "rows": 11, "minFree": 1, "maxFree": 2},
             "script": [{"wait": 0.8}, {"clear": True, "from": 0.42, "to": 0.2}, END]},
            {"kind": "clip", "file": "boy.mp4", "dur": 1.8, "from": 1.2, "caption": "…okay, *one more*.", "pos": "bottom"},
            BRAND]


def f_daily(v):
    hook, title, ask = v
    return [{"kind": "game", "title": title, "sub": "A new board every day in Arrow Path.", "eyebrow": "ARROW PATH · DAILY PUZZLE",
             "label": "DAILY PUZZLE", "gen": {"cols": 9, "rows": 12, "minFree": 1, "maxFree": 2},
             "script": [{"wait": 2.2}, {"clear": True, "from": 0.45, "to": 0.2}, END],
             "overlays": [{"from": 0.0, "to": 2.2, "text": hook, "pos": "mid"}]},
            BRAND]


def f_iq(v):
    hook, title, ask = v
    return [{"kind": "game", "title": title, "sub": "Find the first move before the timer ends.", "eyebrow": "ARROW PATH · 5 SECOND TEST",
             "label": "5 SECOND TEST", "gen": {"cols": 8, "rows": 10, "minFree": 1, "maxFree": 1},
             "script": [{"wait": 5.4}, {"hint": True, "hold": 1.0}, {"tap": "hinted", "after": 0.7}, CLEAR, END],
             "overlays": [{"kind": "count", "from": 0.4, "to": 5.4, "label": hook}]},
            {"kind": "clip", "file": "boy.mp4", "dur": 1.8, "from": 1.0, "caption": "Did you get it?", "pos": "bottom"},
            BRAND]


FORMATS = {
    "scan": (f_scan, [
        ("Can you spot the *ONE* arrow that moves?", "Only *one* arrow can move. Find it.", "Did you find it before the hint? 👇"),
        ("90% tap the wrong arrow first.", "Which arrow has a *clear path*?", "Be honest: did you get it? 👇"),
        ("Find the *only* free arrow.", "One arrow is free. The rest are *stuck*.", "How fast did you spot it? 👇")]),
    "wrong": (f_wrong, [
        ("Wrong tap = lose a *heart*.", "Three hearts. Think it *through*.", "Would you have lost a heart? 👇"),
        ("Don't tap the *long* one first…", "Make every tap *count*.", "Which arrow would you tap? 👇"),
        ("I lost 2 hearts on this level.", "Keep your hearts *in play*.", "Could you do it with 3 hearts? 👇")]),
    "gold": (f_gold, [
        ("Free the *gold* arrow.", "Gold is your next *clue*.", "Satisfying or stressful? 👇"),
        ("Follow the gold. *Trust me*.", "Free the *gold* arrow first.", "Would you follow the gold? 👇")]),
    "speed": (f_speed, [
        ("Clearing the *whole board* in seconds.", "Unravel the *whole* board.", "What's your best time? 👇"),
        ("Speedrun: Level *87*.", "So many turns. One *next* move.", "Could you go faster? 👇")]),
    "comment": (f_comment, [
        ("Comment 1, 2 or 3", "Which arrow goes *first*?", "Comment 1, 2 or 3 before the reveal 👇"),
        ("Pick one: 1, 2 or 3", "Only one of these can *escape*.", "Your pick: 1, 2 or 3? 👇")]),
    "levels": (f_levels, [
        ("Level 3 vs Level 250", "Level *250*", "Where would you get stuck? 👇"),
        ("How it starts vs how it's going", "How it's *going*", "Which level are you on? 👇")]),
    "calm": (f_calm, [
        ("Your *30-second* reset.", "A little logic in *your* day.", "Calming or stressful? 👇"),
        ("Watch the tangle *loosen*.", "One move opens *space*.", "Weirdly satisfying, right? 👇")]),
    "pov": (f_pov, [
        ("POV: it's 2 AM and you said *'one more level'*", "Just *one* more level.", "Who else does this? 👇"),
        ("POV: you opened it for *5 minutes*", "Okay, *one* more board.", "How many levels did you play today? 👇")]),
    "daily": (f_daily, [
        ("Today's *daily puzzle*.", "Your daily puzzle is *waiting*.", "Did you solve today's puzzle? 👇"),
        ("New day, *new board*.", "A fresh moment to *focus*.", "How many moves did you need? 👇")]),
    "iq": (f_iq, [
        ("5 seconds. Find it.", "Your first move is *hiding*.", "Did you get it in 5 seconds? 👇"),
        ("Sharp eyes only", "Find your *opening*.", "Be honest: 5 seconds? 👇")]),
}
ORDER = ["scan", "speed", "wrong", "calm", "comment", "levels", "gold", "pov", "iq", "daily"]  # 10 slots = 5 days
TITLES = {
    "scan": ["Can you spot the ONE arrow that moves? 🧠", "90% tap the wrong arrow first 🤯", "Find the only free arrow 🎯"],
    "wrong": ["Wrong tap = lose a heart 💔", "Don't tap the long one first…", "I lost 2 hearts on this level 😅"],
    "gold": ["Free the gold arrow 🟨", "Follow the gold. Trust me."],
    "speed": ["Clearing a whole board in seconds ⚡", "Arrow puzzle speedrun: Level 87 ⚡"],
    "comment": ["Which arrow goes first? Comment 1, 2 or 3 👇", "Only one can escape: 1, 2 or 3? 👇"],
    "levels": ["Level 3 vs Level 250 😳", "How it starts vs how it's going 😅"],
    "calm": ["Your 30-second reset 😌", "Weirdly satisfying arrow puzzle 😌"],
    "pov": ["POV: it's 2 AM and you said 'one more level' 😅", "POV: you opened it for 5 minutes ⏰"],
    "daily": ["Today's daily arrow puzzle 🧩", "New day, new board 🧩"],
    "iq": ["5 seconds: find the first move ⏱️", "Only sharp eyes get this in 5s 👀"],
}

# Voiceover per format: (segment index, seconds into that segment, line). Last segment = end screen CTA.
CTAS = ["Download Arrow Path. It's free on Google Play!", "Get Arrow Path free on Google Play.",
        "Think you can beat it? Download Arrow Path, free on Google Play.", "Arrow Path. Free on Google Play. Link below!"]
VO = {
    "scan": [(0, 0.1, "Only one arrow can move."), (1, 0.7, "Can you find it before the timer runs out?"),
             (1, 3.7, "There. The mint one."), (1, 5.5, "Now watch the whole board clear.")],
    "wrong": [(0, 0.1, "Careful. Every wrong tap costs a heart."), (0, 2.9, "Two hearts gone."),
              (0, 4.3, "The mint arrow is safe."), (0, 5.7, "And the whole board opens up."), (1, 0.1, "Phew.")],
    "gold": [(0, 0.1, "One rule. Free the gold arrow first."), (0, 2.5, "Then the next one turns gold."),
             (0, 4.8, "Follow the gold, and the board clears itself.")],
    "speed": [(0, 0.1, "Speedrun. Watch this."), (0, 2.0, "No hesitation. Only clear lanes."), (0, 4.6, "Every arrow, gone.")],
    "comment": [(0, 0.3, "Only one of these three arrows can escape."), (0, 2.6, "Comment one, two, or three!"),
                (0, 5.0, "It was number {answer}!"), (0, 6.6, "Now watch the rest fly out.")],
    "levels": [(0, 0.1, "Level three. Easy."), (1, 0.1, "Level two fifty."), (1, 1.5, "Same rules. Way more arrows.")],
    "calm": [(0, 0.2, "Take thirty seconds for yourself."), (0, 2.6, "Tap an arrow only when its path is clear."),
             (0, 6.0, "One move opens space for the next.")],
    "pov": [(0, 0.1, "It's two A.M. and you said, one more level."), (1, 2.6, "Yeah. One more."), (2, 0.1, "Okay. One more.")],
    "iq": [(0, 0.1, "You have five seconds. Find the first move."), (0, 6.1, "Here it is. The mint arrow."), (1, 0.1, "Did you get it?")],
    "daily": [(0, 0.1, "Today's daily puzzle."), (0, 2.4, "Find the clear lanes, one by one."), (0, 5.2, "A brand new board, every single day.")],
}
VOICE = {"calm": ("af_heart", 0.95), "pov": ("af_bella", 1.05)}
TAGS = ["arrow path", "arrow puzzle", "puzzle game", "brain teaser", "logic puzzle", "tap away", "arrow escape", "mobile game", "android game"]
HASH = "#arrowpath #puzzlegame #brainteaser #logicpuzzle #arrowpuzzle"


# ---- Owner-approved styles (26 Nov): spec builders modelled on studio/examples/*.json ----
BRAND_LINE = "A calm arrow puzzle. Free on Android."
BB = [  # (clip caption, board title, text1, text2, vo lines, yt title, post text)
    ("Doomscrolling *again*?", "Try this *60-second* brain break", "Free one arrow… the next can *move*", "Your brain, but *clearer*",
     ["Doomscrolling again? Try this instead.", "One rule. Tap an arrow only when its path is clear.", "This one is free. Now the next one can move.", "Sixty seconds, and your brain feels clearer."],
     "Doomscrolling again? Try this 60-second brain break 🧠", "Doomscrolling again? Try a 60-second brain break instead. Did it work? 👇"),
    ("Brain feeling *foggy*?", "Clear it in *60 seconds*", "One free arrow opens the *next*", "Fog *lifting*…",
     ["Brain feeling foggy? Try this.", "Tap an arrow only when its path is clear.", "Free one, and the next one opens up.", "One minute later, the fog is lifting."],
     "Brain feeling foggy? Clear it in 60 seconds 🧠", "Brain feeling foggy? Clear it with a 60-second arrow puzzle. Did it help? 👇"),
    ("Too many tabs open in your *head*?", "Close them *one by one*", "One clear lane at a *time*", "Ahh. *Quiet*.",
     ["Too many tabs open in your head?", "Close them one by one. Only tap an arrow with a clear lane.", "One leaves, and there's room for the next.", "Ahh. Quiet."],
     "Too many tabs open in your head? Try this 🧠", "Too many tabs open in your head? Close them one arrow at a time. Feel better? 👇"),
    ("Phone break? Make it *count*.", "A *1-minute* puzzle reset", "Find the arrow with a *clear path*", "Reset *complete*",
     ["On a phone break? Make it count.", "Find the arrow with a clear path.", "That's the one. Now the next can move.", "One minute. Reset complete."],
     "Phone break? Make it a 1-minute puzzle reset 🧩", "On a phone break? Make it a 1-minute puzzle reset. How long did it take you? 👇"),
]
WC = [  # (title, t1, t2, t3, opening vo, yt title, post text)
    ("Watch *closely*", "Every arrow waits for a *clear lane*", "One leaves. The next can *move*", "Until the whole board is *clear*",
     "Watch closely.", "Watch closely: every arrow waits for a clear lane 👀", "Watch closely: every arrow waits for a clear lane. Satisfying? 👇"),
    ("Wait for the *last* arrow", "Nothing moves until its lane is *clear*", "Then the next one *slides* out", "And the last one goes *free*",
     "Wait for the last arrow.", "Wait for the last arrow… 😌", "Wait for the last arrow. Nothing moves until its lane is clear. Did you watch to the end? 👇"),
    ("Oddly *satisfying*", "Each arrow follows its own *path*", "One exit makes *room*", "Board *clear*",
     "This is oddly satisfying.", "Oddly satisfying arrow puzzle 😌", "Oddly satisfying: each arrow follows its own path out. Calming or stressful? 👇"),
    ("Every arrow waits its *turn*", "Blocked arrows *wait*", "Free ones *glide* out", "Until every lane is *open*",
     "Every arrow waits its turn.", "Every arrow waits its turn ⏳", "Every arrow waits its turn, then glides out. Could you solve it? 👇"),
]


def s_brain_break(v, cta):
    cap, title, t1, t2, lines, _, _ = v
    segs = [{"kind": "clip", "file": "girl.mp4", "dur": 2.3, "caption": cap, "pos": "top"},
            {"kind": "play", "title": title, "top": 430, "gen": {"cols": 7, "rows": 9, "minFree": 1, "maxFree": 1},
             "script": [{"wait": 1.5}, {"hint": True, "hold": 1.1}, {"tap": "hinted", "after": 0.9},
                        {"clear": True, "from": 0.6, "to": 0.3, "accel": 0.93}, {"end": True, "hold": 1.3}],
             "texts": [{"from": 3.1, "to": 6.0, "text": t1}, {"from": 6.0, "to": 99, "text": t2}]},
            {"kind": "brand", "dur": 2.4, "line": BRAND_LINE}]
    vo = [{"seg": 0, "t": 0.15, "text": lines[0]}, {"seg": 1, "t": 0.3, "text": lines[1]},
          {"seg": 1, "t": 3.2, "text": lines[2]}, {"seg": 1, "t": 6.3, "text": lines[3]}, {"seg": 2, "t": 0.25, "text": cta}]
    return {"voice": "af_heart", "voiceSpeed": 1.05, "segments": segs, "vo": vo}


def s_watch_closely(v, cta):
    title, t1, t2, t3, open_line, _, _ = v
    segs = [{"kind": "play", "dark": False, "camera": "follow", "follow": 5, "zoom": 1.75, "preview": 0.55, "top": 430, "title": title,
             "gen": {"cols": 8, "rows": 10, "minFree": 1, "maxFree": 2},
             "script": [{"wait": 1.3}, {"clear": True, "from": 1.3, "to": 1.3, "accel": 1, "max": 5}, {"wait": 0.7},
                        {"clear": True, "from": 0.3, "to": 0.14}, {"end": True, "hold": 1.3}],
             "texts": [{"from": 1.7, "to": 4.3, "text": t1}, {"from": 4.3, "to": 7.6, "text": t2}, {"from": 7.6, "to": 99, "text": t3}]},
            {"kind": "brand", "dur": 2.6, "line": BRAND_LINE}]
    plain = lambda x: x.replace("*", "")
    vo = [{"seg": 0, "t": 0.2, "text": open_line}, {"seg": 0, "t": 1.7, "text": plain(t1) + "."},
          {"seg": 0, "t": 4.4, "text": plain(t2) + "."}, {"seg": 0, "t": 7.7, "text": plain(t3) + "."}, {"seg": 1, "t": 0.25, "text": cta}]
    return {"voice": "af_heart", "voiceSpeed": 0.95, "musicVol": 0.2, "segments": segs, "vo": vo}


SPEC_FORMATS = {"brain-break": (s_brain_break, BB), "watch-closely": (s_watch_closely, WC)}


def make(date: dt.date, slot_i: int, hold=False, force=False, only=None):
    k = (date - dt.date(2026, 1, 1)).days * 2 + slot_i
    slot_tag = f"{date}-{SLOTS[slot_i].replace(':', '')}-"
    taken = [p.name for p in QUEUE.glob(slot_tag + "*") if (p / "post.json").exists()]  # half-rendered folders are redone
    if taken and not force and not only:
        print("slot already filled, skipped:", taken[0]); return
    approved = [f for f in json.loads((ROOT / "config" / "channel.json").read_text()).get("approved_formats", []) if f in SPEC_FORMATS]
    if not only and approved:  # alternate approved styles; each day gets both, swapping slots
        fmt = approved[((date - dt.date(2026, 1, 1)).days + slot_i) % len(approved)]
        return make_spec(date, slot_i, fmt, hold, force, k)
    if only in SPEC_FORMATS:
        return make_spec(date, slot_i, only, hold, force, k)
    fmt = only or ORDER[k % len(ORDER)]
    builder, variants = FORMATS[fmt]
    cycle = k // len(ORDER)
    v = pick(variants, cycle)
    seed = int(hashlib.sha1(f"{date}-{slot_i}-{fmt}".encode()).hexdigest()[:8], 16)
    name = f"{date}-{SLOTS[slot_i].replace(':', '')}-{fmt}"
    d = QUEUE / name
    if d.exists() and not force:
        print("exists, skipped:", name); return
    d.mkdir(parents=True, exist_ok=True)
    segs = builder(v)
    voice, speed = VOICE.get(fmt, ("af_heart", 1.05))
    vo = [{"seg": s, "t": tt, "text": line} for s, tt, line in VO[fmt]]
    vo.append({"seg": len(segs) - 1, "t": 0.25, "text": pick(CTAS, k)})
    spec = {"seed": seed, "segments": segs, "vo": vo, "voice": voice, "voiceSpeed": speed}
    if fmt == "calm":
        spec["musicVol"] = 0.22
    (d / "spec.json").write_text(json.dumps(spec, indent=2, ensure_ascii=False) + "\n")
    subprocess.run(["node", str(ROOT / "studio" / "game.mjs"), str(d / "spec.json"), str(d)], check=True)
    info = json.loads((d / "render.json").read_text())
    hook = v[0].replace("*", ""); ask = v[2]
    title = pick(TITLES[fmt], cycle)
    desc = (f"{hook} {ask}\n\nArrow Path is a calm arrow puzzle: tap an arrow only when its path is clear, "
            "free every arrow and clear the board. Daily puzzle, hints when you're stuck, plays offline.\n\n" + HASH + " #shorts")
    item = {
        "publish_at": f"{date}T{SLOTS[slot_i]}:00+05:30",
        "platforms": ["youtube", "facebook", "instagram"],
        "format": fmt, "hook": hook, "render": info,
        "youtube": {"title": f"{title} #shorts"[:100], "description": desc, "tags": TAGS, "categoryId": "20", "privacy": "public"},
        "caption": f"{hook} {ask}\n\n▶ Play Arrow Path free on Google Play: {{play}}\n\n{HASH}",
        "ig_caption": f"{hook} {ask}\n\n📲 Play Arrow Path free: link in bio\n\n{HASH} #puzzle #reels",
    }
    if hold or json.loads((ROOT / "config" / "channel.json").read_text()).get("require_approval"):
        item["hold"] = True  # waits for the owner's approval; remove "hold" to release
    (d / "post.json").write_text(json.dumps(item, indent=2, ensure_ascii=False) + "\n")
    print("queued", name, info)


def make_spec(date, slot_i, fmt, hold, force, k):
    builder, variants = SPEC_FORMATS[fmt]
    v = pick(variants, (date - dt.date(2026, 11, 27)).days)  # variant 0 was posted 27 Nov
    name = f"{date}-{SLOTS[slot_i].replace(':', '')}-{fmt}"
    d = QUEUE / name
    if d.exists() and not force:
        print("exists, skipped:", name); return
    d.mkdir(parents=True, exist_ok=True)
    spec = {"seed": int(hashlib.sha1(f"{date}-{slot_i}-{fmt}".encode()).hexdigest()[:8], 16), **builder(v, pick(CTAS, k))}
    (d / "spec.json").write_text(json.dumps(spec, indent=2, ensure_ascii=False) + "\n")
    subprocess.run(["node", str(ROOT / "studio" / "game.mjs"), str(d / "spec.json"), str(d)], check=True)
    info = json.loads((d / "render.json").read_text())
    yt_title, text = v[-2], v[-1]
    item = {
        "publish_at": f"{date}T{SLOTS[slot_i]}:00+05:30",
        "platforms": ["youtube", "facebook", "instagram"],
        "format": fmt, "hook": text, "render": info,
        "youtube": {"title": f"{yt_title} #shorts"[:100],
                    "description": text + "\n\nArrow Path is a calm arrow puzzle: tap an arrow only when its path is clear, "
                                   "free every arrow and clear the board.\n\n" + HASH + " #shorts",
                    "tags": TAGS, "categoryId": "20", "privacy": "public"},
        "caption": f"{text}\n\n▶ Play Arrow Path free on Google Play: {{play}}\n\n{HASH}",
        "ig_caption": f"{text}\n\n📲 Play Arrow Path free: link in bio\n\n{HASH} #puzzle #reels",
    }
    if hold or json.loads((ROOT / "config" / "channel.json").read_text()).get("require_approval"):
        item["hold"] = True  # waits for the owner's approval; remove "hold" to release
    (d / "post.json").write_text(json.dumps(item, indent=2, ensure_ascii=False) + "\n")
    print("queued", name, info)


if __name__ == "__main__":
    approved = json.loads((ROOT / "config" / "channel.json").read_text()).get("approved_formats")
    if approved is not None and not [f for f in approved if f in FORMATS or f in SPEC_FORMATS] and "--only" not in sys.argv:
        print("No approved video formats yet (config/channel.json approved_formats is empty). Nothing made."); sys.exit(0)
    date = dt.date.fromisoformat(sys.argv[1])
    only = sys.argv[sys.argv.index("--only") + 1] if "--only" in sys.argv else None
    for i in range(len(SLOTS)):
        make(date, i, "--hold" in sys.argv, "--force" in sys.argv, only)
