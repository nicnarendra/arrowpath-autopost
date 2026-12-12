#!/usr/bin/env python3
"""Make an Arrow Path Short from REAL gameplay (the shipped web build in studio/real/game).

usage: python3 studio/real/make.py studio/real/scripts/N1.json [--out queue/<folder>] [--keep]
Script JSON:
  takes:  [ {level, hearts, actions:[...rec.cjs actions...]} , ... ]   recorded in the real game, joined in order
  vo:     [ {take, t, text, caption?} ]      Kokoro voice line at time t (s) inside that take ("take": "end" = end card)
  texts:  [ {take, from, to, text, pos, size} ]   title cards over the gameplay
  count:  [ {take, from, to} ]               big 3-2-1 countdown
  badge:  true                               "Free on Google Play" pill on the gameplay
  end:    {dur, line, cta}                   end card
  voice, speed, music_vol, post:{date, slot, name, code, yt_title, text}
Writes <out>/video.mp4 (+ post.json held for approval when --out is a queue folder).
"""
import json, os, pathlib, socket, subprocess, sys, shutil
import numpy as np, soundfile as sf

HERE = pathlib.Path(__file__).resolve().parent
STUDIO = HERE.parent; ROOT = STUDIO.parent
SR, FPS = 48000, 30
HASH = "#arrowpath #puzzlegame #brainteaser #logicpuzzle #arrowpuzzle"
TAGS = ["arrow path", "arrow puzzle", "puzzle game", "brain teaser", "logic puzzle", "offline puzzle game", "mobile game", "android game"]


def sh(*a, **k):
    return subprocess.run(list(map(str, a)), check=True, **k)


def dur_of(f):
    return float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(f)], capture_output=True, text=True).stdout)


def serve():
    s = socket.socket()
    if s.connect_ex(("127.0.0.1", 8765)) == 0:
        return
    subprocess.Popen([sys.executable, "-m", "http.server", "8765"], cwd=HERE / "game", stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    import time; time.sleep(1)


def decode(f):
    r = subprocess.run(["ffmpeg", "-v", "error", "-i", str(f), "-f", "f32le", "-ac", "1", "-ar", str(SR), "-"], capture_output=True, check=True)
    return np.frombuffer(r.stdout, dtype=np.float32)


def main():
    spec = json.loads(pathlib.Path(sys.argv[1]).read_text())
    post = spec.get("post", {})
    out = pathlib.Path(sys.argv[sys.argv.index("--out") + 1]) if "--out" in sys.argv else \
        ROOT / "queue" / f"{post['date']}-{post['slot'].replace(':', '')}-{post['name']}"
    work = out / "_work"; shutil.rmtree(work, ignore_errors=True); work.mkdir(parents=True)
    serve()
    # 1) record takes in the real game
    starts, events, t = [], [], 0.0
    for i, tk in enumerate(spec["takes"]):
        td = work / f"take{i}"; (work / f"take{i}.json").write_text(json.dumps(tk))
        sh("node", HERE / "rec.cjs", work / f"take{i}.json", td)
        sh("ffmpeg", "-v", "error", "-y", "-f", "concat", "-safe", "0", "-i", td / "frames.txt", "-vf", f"fps={FPS},format=yuv420p",
           "-c:v", "libx264", "-crf", "16", "-preset", "veryfast", "-an", work / f"take{i}.mp4")
        trim = tk.get("trim_end")
        d = dur_of(work / f"take{i}.mp4") - (trim or 0)
        if trim:
            sh("ffmpeg", "-v", "error", "-y", "-i", work / f"take{i}.mp4", "-t", f"{d:.3f}", "-c:v", "libx264", "-crf", "16", "-preset", "veryfast", work / f"take{i}t.mp4")
            os.replace(work / f"take{i}t.mp4", work / f"take{i}.mp4")
        starts.append(t)
        for e in json.loads((td / "events.json").read_text()):
            if e["t"] <= d: events.append({**e, "t": e["t"] + t})
        t += d
    end = spec.get("end", {"dur": 3.0}); end_at = t; total = t + end["dur"]
    lst = work / "takes.txt"; lst.write_text("".join(f"file 'take{i}.mp4'\n" for i in range(len(spec["takes"]))))
    FR = spec.get("frame", {"x": 97, "y": 300, "w": 886, "h": 1575})  # null = full screen (e.g. the documentary style)
    place = f",scale={FR['w']}:{FR['h']},pad=1080:1920:{FR['x']}:{FR['y']}:color=0x10132c" if FR else ""
    sh("ffmpeg", "-v", "error", "-y", "-f", "concat", "-safe", "0", "-i", lst, "-vf", f"tpad=stop_mode=clone:stop_duration={end['dur']},fps={FPS}{place},format=yuv420p",
       "-c:v", "libx264", "-crf", "16", "-preset", "veryfast", work / "base.mp4")
    T = lambda take, x: (end_at if take == "end" else starts[take]) + x
    take_end = lambda take: end_at if take == "end" else (starts[take + 1] if take + 1 < len(starts) else end_at)
    # 2) voice
    vo = spec.get("vo", [])
    lines = [{"id": f"v{i}", "text": v["text"], "voice": spec.get("voice", "af_heart"), "speed": spec.get("speed", 1.0)} for i, v in enumerate(vo)]
    (work / "vo.json").write_text(json.dumps(lines))
    durs = json.loads(sh("python3", STUDIO / "vo.py", work / "vo.json", work / "vo", capture_output=True, text=True).stdout.strip().splitlines()[-1]) if vo else {}
    caps = []
    for i, v in enumerate(vo):
        s0 = T(v["take"], v["t"]); d = durs[f"v{i}"]
        if v["take"] == "end": continue
        words = (v.get("caption") or v["text"]).split(); gs = spec.get("cap_words", 3); groups = [" ".join(words[k:k + gs]) for k in range(0, len(words), gs)]
        tot = sum(len(g) + 2 for g in groups); x = s0
        for g in groups:
            gd = d * (len(g) + 2) / tot; caps.append({"s": round(x, 3), "e": round(x + gd, 3), "text": g}); x += gd
    # 3) overlay track
    clr = lambda tk: next((e["t"] - starts[tk] for e in events if e["kind"] == "cleared"), 0)
    tl = {"dur": total, "endAt": end_at, "caps": caps, "end": end,
          "texts": [{**o, "from": T(o["take"], o["from"] if o["from"] != "CLEAR" else clr(o["take"])), "to": min(T(o["take"], o["to"] if o["to"] != "CLEAR" else clr(o["take"])), take_end(o["take"]))} for o in spec.get("texts", [])],
          "frame": FR, "capY": spec.get("capY", 1500), "style": spec.get("style"), "scoreboard": spec.get("scoreboard"),
          "count": [{**o, "from": T(o["take"], o["from"]), "to": T(o["take"], o["to"])} for o in spec.get("count", [])],
          "badge": {"from": 0, "to": end_at} if spec.get("badge") else None}
    (work / "timeline.json").write_text(json.dumps(tl, indent=1))
    sh("node", HERE / "overlay.mjs", work / "timeline.json", work / "ov.mov")
    sh("ffmpeg", "-v", "error", "-y", "-i", work / "base.mp4", "-i", work / "ov.mov", "-filter_complex", "[0:v][1:v]overlay=0:0:format=auto,format=yuv420p[v]",
       "-map", "[v]", "-t", f"{total:.3f}", "-c:v", "libx264", "-preset", "medium", "-crf", "17", "-pix_fmt", "yuv420p", work / "pic.mp4")
    # 4) sound: game sfx at the real tap times + voice, then the music bed ducked under the voice
    n = int((total + 0.5) * SR); sfx = np.zeros(n, np.float32); voice = np.zeros(n, np.float32)
    A = STUDIO / "assets" / "audio"; SFX = {"pop": ("bubble_01.ogg", 0.45), "error": ("error_002.ogg", 0.55), "cleared": ("impactBell_heavy_001.ogg", 0.4),
                                         "tick": ("click_002.ogg", 0.6), "whoosh": ("swish-1.wav", 0.45)}
    cache = {}; rng = np.random.default_rng(3)
    for e in events + [{"t": end_at, "kind": "whoosh"}]:
        if e["kind"] not in SFX: continue
        f, vol = SFX[e["kind"]]; s = cache.setdefault(f, decode(A / f))
        if e["kind"] == "pop":  # small pitch variety like the game
            r = 0.9 + 0.25 * rng.random(); idx = (np.arange(int(len(s) / r)) * r).astype(int); s = s[idx]
        o = int(e["t"] * SR); m = min(len(s), n - o)
        if m > 0: sfx[o:o + m] += s[:m] * vol
    for i, v in enumerate(vo):
        a = decode(work / "vo" / f"v{i}.wav"); o = int(T(v["take"], v["t"]) * SR); m = min(len(a), n - o)
        if m > 0: voice[o:o + m] += a[:m]
    sf.write(work / "sfx.wav", sfx, SR); sf.write(work / "voice.wav", voice, SR)
    mv = spec.get("music_vol", 0.16)
    fc = (f"[1:a]highpass=f=85,equalizer=f=3200:t=q:w=1.2:g=2.5,acompressor=threshold=0.08:ratio=3:attack=6:release=150:makeup=2,volume=1.15,asplit=2[v][vk];"
          f"[3:a]atrim=0:{total:.2f},volume={mv},afade=t=in:d=0.3,afade=t=out:st={total - 0.8:.2f}:d=0.8[m0];[m0][vk]sidechaincompress=threshold=0.02:ratio=5:attack=40:release=600[m];"
          f"[2:a]volume=0.8[s];[v][m][s]amix=inputs=3:normalize=0:duration=first,alimiter=limit=0.95,loudnorm=I=-14:TP=-1.5:LRA=11[a]")
    sh("ffmpeg", "-v", "error", "-y", "-i", work / "pic.mp4", "-i", work / "voice.wav", "-i", work / "sfx.wav", "-stream_loop", "-1", "-i", A / spec.get("music", "bgm-decisions.mp3"),
       "-filter_complex", fc, "-map", "0:v", "-map", "[a]", "-map_chapters", "-1", "-dn", "-c:v", "copy", "-c:a", "aac", "-b:a", "160k", "-ac", "2", "-t", f"{total:.3f}",
       "-movflags", "+faststart", out / "video.mp4")
    (out / "script.json").write_text(json.dumps(spec, indent=1, ensure_ascii=False) + "\n")
    if post:
        text = post["text"]; cfg = json.loads((ROOT / "config" / "channel.json").read_text())
        item = {"publish_at": f"{post['date']}T{post['slot']}:00+05:30", "platforms": ["youtube", "facebook", "instagram"],
                "format": f"real-{post['code'].lower()}-{post['name']}", "plan_code": post["code"], "hook": text, "render": {"duration": round(total, 2), "source": "real gameplay"},
                "youtube": {"title": f"{post['yt_title']} #shorts"[:100], "description": text + "\n\nArrow Path is a calm arrow puzzle: tap an arrow only when its path is clear and clear the board. "
                            "No timer, plays offline, free on Google Play.\n\n" + HASH + " #shorts", "tags": TAGS, "categoryId": "20", "privacy": "public"},
                "caption": f"{text}\n\n▶ Play Arrow Path free on Google Play: {{play}}\n\n{HASH}",
                "ig_caption": f"{text}\n\n📲 Play Arrow Path free: link in bio\n\n{HASH} #puzzle #reels"}
        if cfg.get("require_approval", True): item["hold"] = True
        (out / "post.json").write_text(json.dumps(item, indent=2, ensure_ascii=False) + "\n")
    if "--keep" not in sys.argv: shutil.rmtree(work, ignore_errors=True)
    print(json.dumps({"out": str(out), "duration": round(total, 2), "events": len(events)}))


if __name__ == "__main__":
    main()
