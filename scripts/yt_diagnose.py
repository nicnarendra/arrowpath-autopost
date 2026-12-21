#!/usr/bin/env python3
"""Read-only YouTube check: why do the Shorts get almost no views? Changes nothing on YouTube.
Writes status/yt-diagnose.md and status/yt-diagnose.json."""
import datetime as dt, json, pathlib, sys
import requests
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from post import yt_token, YT, ROOT, QUEUE

A = "https://youtubeanalytics.googleapis.com/v2/reports"

def get(tok, url, **params):
    r = requests.get(url, headers={"Authorization": f"Bearer {tok}"}, params=params, timeout=60)
    try: body = r.json()
    except Exception: body = {"raw": r.text[:500]}
    return r.status_code, body

def main():
    tok = yt_token(); out = {"checked_at": dt.datetime.utcnow().isoformat() + "Z"}
    _, ch = get(tok, f"{YT}/channels", part="snippet,status,statistics,brandingSettings,contentDetails", mine="true")
    c = (ch.get("items") or [{}])[0]
    out["channel"] = {"id": c.get("id"), "title": c.get("snippet", {}).get("title"), "published": c.get("snippet", {}).get("publishedAt"),
                      "country": c.get("snippet", {}).get("country"), "status": c.get("status"), "statistics": c.get("statistics"),
                      "branding_country": c.get("brandingSettings", {}).get("channel", {}).get("country")}
    vids = []
    for d in sorted(QUEUE.iterdir()):
        pj = d / "post.json"
        if not pj.exists(): continue
        yid = json.loads(pj.read_text()).get("results", {}).get("youtube", {}).get("id")
        if yid: vids.append((d.name, yid))
    rows = []
    for i in range(0, len(vids), 50):
        chunk = vids[i:i + 50]
        _, b = get(tok, f"{YT}/videos", part="status,contentDetails,statistics,snippet", id=",".join(v for _, v in chunk))
        by = {it["id"]: it for it in b.get("items", [])}
        for name, vid in chunk:
            it = by.get(vid)
            if not it: rows.append({"item": name, "id": vid, "missing": True}); continue
            st, cd, sn = it.get("status", {}), it.get("contentDetails", {}), it.get("snippet", {})
            rows.append({"item": name, "id": vid, "privacy": st.get("privacyStatus"), "upload": st.get("uploadStatus"),
                         "rejection": st.get("rejectionReason"), "failure": st.get("failureReason"), "kids": st.get("madeForKids"),
                         "embeddable": st.get("embeddable"), "license": st.get("license"), "duration": cd.get("duration"),
                         "dimension": cd.get("dimension"), "region": cd.get("regionRestriction"), "rating": cd.get("contentRating"),
                         "views": it.get("statistics", {}).get("viewCount"), "audio_lang": sn.get("defaultAudioLanguage"),
                         "lang": sn.get("defaultLanguage"), "category": sn.get("categoryId"), "published": sn.get("publishedAt"),
                         "live_content": sn.get("liveBroadcastContent")})
    out["videos"] = rows
    end = dt.date.today(); start = end - dt.timedelta(days=40)
    reps = {
        "traffic_sources": dict(dimensions="insightTrafficSourceType", metrics="views,estimatedMinutesWatched"),
        "content_type_traffic": dict(dimensions="creatorContentType,insightTrafficSourceType", metrics="views"),
        "by_country": dict(dimensions="country", metrics="views", sort="-views", maxResults=15),
        "by_video": dict(dimensions="video", metrics="views,averageViewDuration,averageViewPercentage,engagedViews", sort="-views", maxResults=60),
        "by_day": dict(dimensions="day", metrics="views,subscribersGained"),
    }
    out["analytics"] = {}
    for k, p in reps.items():
        code, b = get(tok, A, ids="channel==MINE", startDate=str(start), endDate=str(end), **p)
        if code != 200 and "engagedViews" in p.get("metrics", ""):
            p = dict(p, metrics="views,averageViewDuration,averageViewPercentage"); code, b = get(tok, A, ids="channel==MINE", startDate=str(start), endDate=str(end), **p)
        out["analytics"][k] = {"status": code, "headers": [h["name"] for h in b.get("columnHeaders", [])], "rows": b.get("rows"), "error": b.get("error", {}).get("message") if code != 200 else None}
    # Shorts feed views per video for the last 14 uploads (to compare the 24 Dec at-slot upload test)
    out["per_video_sources"] = {}
    for name, vid in vids[-14:]:
        code, b = get(tok, A, ids="channel==MINE", startDate=str(start), endDate=str(end), dimensions="insightTrafficSourceType",
                      metrics="views", filters=f"video=={vid}")
        out["per_video_sources"][name] = {r[0]: r[1] for r in (b.get("rows") or [])} if code == 200 else {"error": code}
    s = ROOT / "status"; s.mkdir(exist_ok=True)
    (s / "yt-diagnose.json").write_text(json.dumps(out, indent=1))
    L = [f"# YouTube check (read-only), {out['checked_at']}", "", "## Channel", "```", json.dumps(out["channel"], indent=1), "```", "", "## Videos",
         "| item | privacy | upload | kids | dur | dim | views | rating | region | lang |", "|---|---|---|---|---|---|---|---|---|---|"]
    for r in rows:
        L.append(f"| {r['item']} | {r.get('privacy')} | {r.get('upload')} {r.get('rejection') or ''}{r.get('failure') or ''} | {r.get('kids')} | {r.get('duration')} | {r.get('dimension')} | {r.get('views')} | {r.get('rating')} | {r.get('region')} | {r.get('audio_lang')}/{r.get('lang')} |")
    for k, v in out["analytics"].items():
        L += ["", f"## {k} (last 40 days)", f"status {v['status']} {v['error'] or ''}", "headers: " + ", ".join(v["headers"])]
        for row in (v["rows"] or [])[:80]: L.append("- " + ", ".join(str(x) for x in row))
    L += ["", "## Views by source, last 14 uploads (SHORTS = Shorts feed)"] + [f"- {k}: {v}" for k, v in out["per_video_sources"].items()]
    (s / "yt-diagnose.md").write_text("\n".join(L) + "\n")
    print("\n".join(L))

if __name__ == "__main__":
    main()
