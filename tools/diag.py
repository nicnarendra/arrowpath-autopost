#!/usr/bin/env python3
"""Read-only diagnosis of why Arrow Path videos get few views. Changes nothing on any platform."""
import json, pathlib, sys, datetime as dt
import requests
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent.parent / "scripts"))
from post import yt_token, yt_channel, meta_ids, GRAPH, YT, QUEUE  # noqa: E402

out = {}
def safe(k, fn):
    try: out[k] = fn()
    except Exception as e: out[k] = {"error": str(e)[:300]}

tok = yt_token(); H = {"Authorization": f"Bearer {tok}"}
cid, title, handle = yt_channel(tok)
safe("yt_scopes", lambda: requests.get("https://oauth2.googleapis.com/tokeninfo", params={"access_token": tok}, timeout=30).json().get("scope"))
safe("yt_channel", lambda: requests.get(f"{YT}/channels", params={"part": "statistics,status,snippet,contentDetails", "id": cid}, headers=H, timeout=30).json()["items"][0])
vids = []
for d in sorted(p for p in QUEUE.iterdir() if p.is_dir()):
    pj = d / "post.json"
    if not pj.exists(): continue
    v = json.loads(pj.read_text()).get("results", {}).get("youtube", {}).get("id")
    if v: vids.append((d.name, v))
def yt_videos():
    rows = []
    for i in range(0, len(vids), 50):
        ids = ",".join(v for _, v in vids[i:i+50])
        r = requests.get(f"{YT}/videos", params={"part": "status,statistics,contentDetails,snippet", "id": ids}, headers=H, timeout=30).json()
        for it in r.get("items", []):
            rows.append({"id": it["id"], "title": it["snippet"]["title"], "status": it["status"], "stats": it.get("statistics"),
                         "duration": it["contentDetails"].get("duration"), "contentRating": it["contentDetails"].get("contentRating"),
                         "regionRestriction": it["contentDetails"].get("regionRestriction"), "licensed": it["contentDetails"].get("licensedContent"),
                         "category": it["snippet"].get("categoryId"), "audioLang": it["snippet"].get("defaultAudioLanguage")})
    return rows
safe("yt_videos", yt_videos)
def yt_an(metrics, dims=None, extra=None):
    p = {"ids": "channel==MINE", "startDate": "2026-11-20", "endDate": dt.date.today().isoformat(), "metrics": metrics}
    if dims: p["dimensions"] = dims
    if extra: p.update(extra)
    return requests.get("https://youtubeanalytics.googleapis.com/v2/reports", params=p, headers=H, timeout=30).json()
safe("yt_an_videos", lambda: yt_an("views,engagedViews,averageViewPercentage,averageViewDuration,likes,shares,subscribersGained", "video", {"sort": "-views", "maxResults": 50}))
safe("yt_an_traffic", lambda: yt_an("views", "insightTrafficSourceType"))
safe("yt_an_country", lambda: yt_an("views", "country", {"sort": "-views", "maxResults": 10}))

m = meta_ids()
safe("ig_account", lambda: requests.get(f"{GRAPH}/{m['ig']}", params={"fields": "username,followers_count,follows_count,media_count", "access_token": m["tok"]}, timeout=30).json())
safe("fb_page", lambda: requests.get(f"{GRAPH}/{m['page']}", params={"fields": "name,followers_count,fan_count", "access_token": m["tok"]}, timeout=30).json())
def ig_reels():
    rows = []
    for d in sorted(p for p in QUEUE.iterdir() if p.is_dir()):
        pj = d / "post.json"
        if not pj.exists(): continue
        mid = json.loads(pj.read_text()).get("results", {}).get("instagram", {}).get("id")
        if not mid: continue
        r = requests.get(f"{GRAPH}/{mid}/insights", params={"metric": "reach,views,ig_reels_avg_watch_time,ig_reels_video_view_total_time,shares,saved,likes,comments,total_interactions", "access_token": m["tok"]}, timeout=30).json()
        rows.append({"video": d.name, **({x["name"]: (x.get("values") or [{}])[0].get("value") for x in r.get("data", [])} if "data" in r else {"error": str(r)[:200]})})
    return rows
safe("ig_reels", ig_reels)
def fb_reels():
    rows = []
    for d in sorted(p for p in QUEUE.iterdir() if p.is_dir()):
        pj = d / "post.json"
        if not pj.exists(): continue
        vid = json.loads(pj.read_text()).get("results", {}).get("facebook", {}).get("id")
        if not vid: continue
        r = requests.get(f"{GRAPH}/{vid}/video_insights", params={"access_token": m["tok"]}, timeout=30).json()
        rows.append({"video": d.name, **{x["name"]: (x.get("values") or [{}])[0].get("value") for x in r.get("data", []) if x.get("name") in
                     ("blue_reels_play_count", "fb_reels_total_plays", "post_video_avg_time_watched", "post_impressions_unique", "post_video_view_time")}})
    return rows
safe("fb_reels", fb_reels)
print("DIAG_JSON " + json.dumps(out, ensure_ascii=False))
