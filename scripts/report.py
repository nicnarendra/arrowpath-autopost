#!/usr/bin/env python3
"""Performance report for every posted video. Writes status/report.md and status/report.json."""
import datetime as dt, json, pathlib, sys
import requests
sys.path.insert(0, str(pathlib.Path(__file__).parent))
from post import yt_token, meta_ids, GRAPH, YT, QUEUE, ROOT, log  # noqa: E402


def safe(fn):
    try: return fn()
    except Exception as e: return {"error": str(e)[:200]}


def yt_stats(tok, vid):
    r = requests.get(f"{YT}/videos", params={"part": "statistics,status", "id": vid},
                     headers={"Authorization": f"Bearer {tok}"}, timeout=30).json()
    it = (r.get("items") or [{}])[0]
    s = it.get("statistics", {})
    return {"views": int(s.get("viewCount", 0)), "likes": int(s.get("likeCount", 0)),
            "comments": int(s.get("commentCount", 0)), "privacy": it.get("status", {}).get("privacyStatus")}


def fb_stats(m, vid):
    r = requests.get(f"{GRAPH}/{vid}/video_insights", params={"access_token": m["tok"]}, timeout=30).json()
    out = {}
    for row in r.get("data", []):
        if row.get("name") in ("blue_reels_play_count", "post_impressions_unique", "post_video_likes_by_reaction_type",
                               "post_video_social_actions", "fb_reels_total_plays"):
            v = (row.get("values") or [{}])[0].get("value")
            out[row["name"]] = v
    return out or {"note": str(r)[:200]}


def ig_stats(m, mid):
    r = requests.get(f"{GRAPH}/{mid}/insights", params={"metric": "reach,views,likes,comments,saved,shares",
                                                        "access_token": m["tok"]}, timeout=30).json()
    if "error" in r: return {"error": r["error"].get("message", "")[:200]}
    return {row["name"]: (row.get("values") or [{}])[0].get("value") for row in r.get("data", [])}


def main():
    tok = safe(yt_token); m = safe(meta_ids)
    rows = []
    for d in sorted(p for p in QUEUE.iterdir() if p.is_dir()):
        pj = d / "post.json"
        if not pj.exists(): continue
        item = json.loads(pj.read_text()); res = item.get("results", {})
        row = {"video": d.name, "published": item["publish_at"]}
        if res.get("youtube", {}).get("id") and isinstance(tok, str): row["youtube"] = safe(lambda: yt_stats(tok, res["youtube"]["id"]))
        if res.get("facebook", {}).get("id") and "tok" in m: row["facebook"] = safe(lambda: fb_stats(m, res["facebook"]["id"]))
        if res.get("instagram", {}).get("id") and "tok" in m: row["instagram"] = safe(lambda: ig_stats(m, res["instagram"]["id"]))
        rows.append(row)
    out = ROOT / "status"; out.mkdir(exist_ok=True)
    (out / "report.json").write_text(json.dumps(rows, indent=2) + "\n")
    lines = [f"# Arrow Path performance report", f"Updated {dt.datetime.utcnow():%Y-%m-%d %H:%M} UTC", "",
             "| Video | YouTube views | YT likes | IG reach | IG views | IG likes | FB plays |", "|---|---|---|---|---|---|---|"]
    for r in rows:
        y, i, f = r.get("youtube", {}), r.get("instagram", {}), r.get("facebook", {})
        lines.append(f"| {r['video']} | {y.get('views', '-')} | {y.get('likes', '-')} | {i.get('reach', '-')} | {i.get('views', '-')} | "
                     f"{i.get('likes', '-')} | {f.get('blue_reels_play_count', f.get('fb_reels_total_plays', '-'))} |")
    pj = out / "play.json"
    if pj.exists():
        p = json.loads(pj.read_text())
        days = p.get("installs_daily") or []
        lines += ["", "## Google Play", f"Installs, last 7 days: {sum(int(float(d.get('new_users') or 0)) for d in days[-7:])}",
                  f"Installs, last 30 days: {sum(int(float(d.get('new_users') or 0)) for d in days)}",
                  "Top countries (2 months): " + ", ".join(f"{k} {v}" for k, v in list((p.get('installs_by_country_2m') or {}).items())[:8])]
        for rv in (p.get("reviews") or [])[:5]:
            lines.append(f"- {rv['stars']}★ {rv['text'][:150]}")
    (out / "report.md").write_text("\n".join(lines) + "\n")
    log("\n".join(lines))


if __name__ == "__main__":
    main()
