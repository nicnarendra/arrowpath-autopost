#!/usr/bin/env python3
"""Arrow Path auto-poster: YouTube Shorts, Facebook Reels and Instagram Reels via official APIs.

Every queue item whose publish_at has passed is posted. After each post, a comment with the
Play Store link is added on that platform. Results are written back into post.json, so a re-run
never posts twice and only retries what failed (including a failed link comment).

Usage:
  python scripts/post.py            # post everything that is due
  python scripts/post.py --check    # test every key and permission, posts nothing
  python scripts/post.py --dry-run  # list what is due, posts nothing
"""
import datetime as dt, json, os, re, sys, time, pathlib
import requests

ROOT = pathlib.Path(__file__).resolve().parent.parent
QUEUE = ROOT / "queue"
CFG = json.loads((ROOT / "config" / "channel.json").read_text())
GRAPH = "https://graph.facebook.com/" + os.environ.get("META_API_VERSION", "v22.0")
VER = GRAPH.rsplit("/", 1)[1]
RUPLOAD = "https://rupload.facebook.com"
IST = dt.timezone(dt.timedelta(hours=5, minutes=30))
GRACE = dt.timedelta(minutes=1)  # never post more than a minute early
# Schedule ahead (owner's rule, 11 Dec 2026: every video scheduled before its time, live exactly on time).
# YouTube (publishAt) and Facebook (scheduled reel) publish at the exact minute themselves, so the robot
# uploads them 20 min to 50 h before the slot. Instagram's API has no scheduling: the robot posts it at the slot.
AHEAD_PLATFORMS = ("youtube", "facebook")
AHEAD_MIN, AHEAD_MAX = dt.timedelta(minutes=20), dt.timedelta(hours=50)
# Retry policy for a late post (owner's rule): every 10 min for the first 2 hours,
# then 2 more tries 30 min apart (around +2:30 and +3:00), then give up and leave it
# for the owner (the delay alert keeps flagging it until he confirms).
def retry_allowed(late_min):
    return late_min <= 125 or 145 <= late_min <= 158 or 175 <= late_min <= 188
GIVE_UP_AFTER = 190  # minutes
YT = "https://www.googleapis.com/youtube/v3"


def env(name):
    v = os.environ.get(name, "").strip()
    if not v:
        raise SystemExit(f"Missing secret {name}. Add it in GitHub: Settings > Secrets and variables > Actions.")
    return v


def log(*a):
    print(*a, flush=True)


SOURCES = {"youtube": "youtube", "facebook": "facebook", "instagram": "instagram"}


def play(platform, medium="shorts"):
    """Play Store link tagged with where the install came from (shows in Play Console > Acquisition reports)."""
    src = SOURCES.get(platform, platform)
    ref = f"utm_source%3D{src}%26utm_medium%3D{medium}%26utm_campaign%3Dorganic_video"
    return f"{CFG['play_store_url']}&referrer={ref}"


def link_comment(platform="youtube"):
    # Instagram never makes links in comments clickable, and YouTube Shorts hasn't since Aug 2023,
    # so those platforms can get their own wording (config: link_comment_<platform>).
    return CFG.get(f"link_comment_{platform}", CFG["link_comment"]).replace("{play}", play(platform, "comment"))


# ---------------- YouTube ----------------
def yt_token():
    r = requests.post("https://oauth2.googleapis.com/token", data={
        "client_id": env("YT_CLIENT_ID"), "client_secret": env("YT_CLIENT_SECRET"),
        "refresh_token": env("YT_REFRESH_TOKEN"), "grant_type": "refresh_token"}, timeout=30)
    if r.status_code != 200:
        raise RuntimeError(f"YouTube key refresh failed: {r.status_code} {r.text[:300]}")
    return r.json()["access_token"]


def yt_channel(tok):
    r = requests.get(f"{YT}/channels", params={"part": "snippet", "mine": "true"},
                     headers={"Authorization": f"Bearer {tok}"}, timeout=30)
    if r.status_code != 200:
        raise RuntimeError(f"Cannot read the YouTube channel: {r.status_code} {r.text[:300]}")
    items = r.json().get("items", [])
    if len(items) != 1:
        raise RuntimeError(f"Key belongs to {len(items)} channels; expected exactly one")
    return items[0]["id"], items[0]["snippet"].get("title"), (items[0]["snippet"].get("customUrl") or "")


def guard_channel(tok):
    cid, title, handle = yt_channel(tok)
    want = CFG.get("youtube_channel_title", "").lower()
    if want and want not in title.lower():
        raise RuntimeError(f"WRONG CHANNEL: key uploads to '{title}', expected '{CFG['youtube_channel_title']}'. Nothing uploaded.")
    return cid, title


def post_youtube(item, video):
    tok = yt_token(); guard_channel(tok)
    yt = item["youtube"]
    # 21 Dec 2026: the video's own story goes first and the store line last (Shorts links aren't clickable, and a
    # link-first description reads as an ad); the generic footer and the default music credit are added only when the
    # item's own description doesn't already cover them (trend items carry their own, correct credit).
    body = yt["description"]
    if "Arrow Path is a calm arrow puzzle" not in body: body += CFG.get("yt_footer", "")
    if "Music:" not in body: body += CFG.get("credits", "")
    desc = body + "\n\n" + CFG["play_store_line"].replace("{play}", play("youtube", "description"))
    meta = {"snippet": {"title": yt["title"].replace("<", "‹").replace(">", "›")[:100], "description": desc.replace("<", "‹").replace(">", "›"), "tags": yt.get("tags", []),
                        "categoryId": yt.get("categoryId", "20"), "defaultLanguage": yt.get("lang", "en"), "defaultAudioLanguage": yt.get("lang", "en")},
            "status": {"privacyStatus": yt.get("privacy", "public"), "selfDeclaredMadeForKids": False}}
    sched = item.get("_schedule_at")
    if sched:
        meta["status"]["privacyStatus"] = "private"; meta["status"]["publishAt"] = sched
    size = video.stat().st_size
    r = requests.post(f"https://www.googleapis.com/upload/youtube/v3/videos?uploadType=resumable&part=snippet,status",
                      headers={"Authorization": f"Bearer {tok}", "Content-Type": "application/json; charset=UTF-8",
                               "X-Upload-Content-Type": "video/mp4", "X-Upload-Content-Length": str(size)},
                      data=json.dumps(meta), timeout=60)
    if r.status_code != 200:
        raise RuntimeError(f"YouTube upload start failed: {r.status_code} {r.text[:300]}")
    with open(video, "rb") as f:
        r2 = requests.put(r.headers["Location"], data=f, headers={"Authorization": f"Bearer {tok}",
                          "Content-Type": "video/mp4", "Content-Length": str(size)}, timeout=600)
    if r2.status_code not in (200, 201):
        raise RuntimeError(f"YouTube upload failed: {r2.status_code} {r2.text[:300]}")
    b = r2.json()
    out = {"id": b["id"], "url": f"https://youtube.com/shorts/{b['id']}", "privacy": b.get("status", {}).get("privacyStatus")}
    if sched: out["scheduled_for"] = item["publish_at"]
    return out


def comment_youtube(res):
    tok = yt_token()
    r = requests.post(f"{YT}/commentThreads?part=snippet", headers={"Authorization": f"Bearer {tok}"},
                      json={"snippet": {"videoId": res["id"], "topLevelComment": {"snippet": {"textOriginal": link_comment("youtube")}}}},
                      timeout=30)
    if r.status_code != 200:
        raise RuntimeError(f"{r.status_code} {r.text[:300]}")
    return r.json()["id"]


# ---------------- Meta: find the Page and Instagram account from the Page key ----------------
_META = {}
def meta_ids():
    if not _META:
        tok = env("META_PAGE_TOKEN")
        r = requests.get(f"{GRAPH}/me", params={"fields": "id,name,instagram_business_account{id,username}",
                                                "access_token": tok}, timeout=30)
        if r.status_code != 200:
            raise RuntimeError(f"Meta key not working: {r.status_code} {r.text[:300]}")
        j = r.json()
        _META.update(tok=tok, page=os.environ.get("FB_PAGE_ID") or j["id"], page_name=j.get("name"),
                     ig=os.environ.get("IG_USER_ID") or (j.get("instagram_business_account") or {}).get("id"),
                     ig_name=(j.get("instagram_business_account") or {}).get("username"))
    return _META


def fb_existing(tok, page, caption):
    """Find a reel with this exact caption that is already scheduled, or was posted in the last 3 days.
    A run whose results never got saved (failed push, cancelled run) used to upload the same reel twice
    (7% Club 13 and 14 Dec, Arrow Path 6 Dec); Facebook treats repeat uploads as low-quality, so reuse it instead."""
    key = (caption or "").strip()[:200]
    if not key:
        return None
    try:
        sp = requests.get(f"{GRAPH}/{page}/scheduled_posts", timeout=30, params={
            "fields": "message,attachments{target{id}}", "limit": 50, "access_token": tok}).json()
        for x in sp.get("data", []):
            if (x.get("message") or "").strip()[:200] == key:
                for a in (x.get("attachments") or {}).get("data", []):
                    vid = (a.get("target") or {}).get("id")
                    if vid:
                        return {"id": vid, "url": f"https://www.facebook.com/reel/{vid}", "reused": "scheduled"}
        since = dt.datetime.now(dt.timezone.utc) - dt.timedelta(days=3)
        rr = requests.get(f"{GRAPH}/{page}/video_reels", timeout=30, params={
            "fields": "id,description,created_time", "limit": 25, "access_token": tok}).json()
        for x in rr.get("data", []):
            made = dt.datetime.strptime(x["created_time"], "%Y-%m-%dT%H:%M:%S%z")
            if made >= since and (x.get("description") or "").strip()[:200] == key:
                return {"id": x["id"], "url": f"https://www.facebook.com/reel/{x['id']}", "reused": "posted"}
    except Exception as e:  # the check must never stop a post
        log(f"   facebook: duplicate check skipped ({str(e)[:120]})")
    return None


def post_facebook(item, video):
    m = meta_ids(); tok, page = m["tok"], m["page"]
    found = fb_existing(tok, page, item["caption"].replace("{play}", play("facebook", "caption")))
    if found:
        log(f"   facebook: this reel is already on the Page ({found['reused']}), not uploading it again")
        if item.get("_schedule_at"): found["scheduled_for"] = item["publish_at"]
        return found
    r = requests.post(f"{GRAPH}/{page}/video_reels", data={"upload_phase": "start", "access_token": tok}, timeout=60)
    if r.status_code != 200:
        raise RuntimeError(f"Facebook start failed: {r.status_code} {r.text[:300]}")
    vid = r.json()["video_id"]; size = video.stat().st_size
    with open(video, "rb") as f:
        r2 = requests.post(f"{RUPLOAD}/video-upload/{VER}/{vid}", data=f,
                           headers={"Authorization": f"OAuth {tok}", "offset": "0", "file_size": str(size)}, timeout=600)
    if r2.status_code != 200:
        raise RuntimeError(f"Facebook upload failed: {r2.status_code} {r2.text[:300]}")
    cap = item["caption"].replace("{play}", play("facebook", "caption"))
    fin = {"upload_phase": "finish", "video_id": vid, "video_state": "PUBLISHED", "description": cap, "access_token": tok}
    sched = item.get("_schedule_at")
    if sched:
        fin["video_state"] = "SCHEDULED"
        fin["scheduled_publish_time"] = str(int(dt.datetime.fromisoformat(item["publish_at"]).timestamp()))
    r3 = requests.post(f"{GRAPH}/{page}/video_reels", data=fin, timeout=60)
    if r3.status_code != 200 or not r3.json().get("success", True):
        raise RuntimeError(f"Facebook {'schedule' if sched else 'publish'} failed: {r3.status_code} {r3.text[:300]}")
    out = {"id": vid, "url": f"https://www.facebook.com/reel/{vid}"}
    if sched: out["scheduled_for"] = item["publish_at"]
    return out


def confirm_live(p, res):
    """After the slot, confirm a scheduled YouTube/Facebook upload is public; make it public if not."""
    if p == "youtube":
        tok = yt_token()
        r = requests.get(f"{YT}/videos", params={"part": "status", "id": res["id"]}, headers={"Authorization": f"Bearer {tok}"}, timeout=30)
        items = r.json().get("items", []) if r.status_code == 200 else []
        if not items: raise RuntimeError(f"video not found: {r.status_code} {r.text[:200]}")
        if items[0]["status"].get("privacyStatus") != "public":
            body = {"id": res["id"], "status": {"privacyStatus": "public", "selfDeclaredMadeForKids": False}}
            u = requests.put(f"{YT}/videos", params={"part": "status"}, headers={"Authorization": f"Bearer {tok}"}, json=body, timeout=30)
            if u.status_code >= 300: raise RuntimeError(f"could not make it public: {u.status_code} {u.text[:200]}")
            res["forced_public"] = True
        res["privacy"] = "public"
    else:
        m = meta_ids()
        r = requests.get(f"{GRAPH}/{res['id']}", params={"fields": "published", "access_token": m["tok"]}, timeout=30)
        if r.status_code != 200: raise RuntimeError(f"{r.status_code} {r.text[:200]}")
        if not r.json().get("published"):
            u = requests.post(f"{GRAPH}/{res['id']}", data={"published": "true", "access_token": m["tok"]}, timeout=30)
            if u.status_code >= 300: raise RuntimeError(f"not published and could not publish: {u.status_code} {u.text[:200]}")
            res["forced_public"] = True
    res["live_confirmed"] = dt.datetime.now(IST).isoformat(); res.pop("live_error", None)


def comment_meta(obj_id, platform="facebook"):
    m = meta_ids()
    r = requests.post(f"{GRAPH}/{obj_id}/comments", data={"message": link_comment(platform), "access_token": m["tok"]}, timeout=30)
    if r.status_code != 200:
        raise RuntimeError(f"{r.status_code} {r.text[:300]}")
    return r.json().get("id")


def _post_instagram_once(item, video):
    m = meta_ids(); tok, ig = m["tok"], m["ig"]
    if not ig:
        # Meta sometimes omits the linked account for a moment; drop the cached lookup and
        # ask again (also via connected_instagram_account) before giving up.
        _META.clear(); m = meta_ids(); tok, ig = m["tok"], m["ig"]
    if not ig:
        try:
            j = requests.get(f"{GRAPH}/{m['page']}", params={"fields": "instagram_business_account{id,username},connected_instagram_account{id,username}",
                                                         "access_token": tok}, timeout=30).json()
            acct = j.get("instagram_business_account") or j.get("connected_instagram_account") or {}
            if acct.get("id"):
                ig = acct["id"]; _META.update(ig=ig, ig_name=acct.get("username"))
        except (requests.RequestException, ValueError):
            pass
    if not ig:
        raise RuntimeError("No Instagram account is linked to this Facebook Page (needs a Professional account linked to the Page).")
    cap = item.get("ig_caption", item["caption"]).replace("{play}", play("instagram", "caption"))
    r = requests.post(f"{GRAPH}/{ig}/media", data={"media_type": "REELS", "upload_type": "resumable", "caption": cap,
                      "share_to_feed": "true", "access_token": tok}, timeout=60)
    if r.status_code != 200:
        raise RuntimeError(f"Instagram container failed: {r.status_code} {r.text[:300]}")
    cid = r.json()["id"]; size = video.stat().st_size
    with open(video, "rb") as f:
        r2 = requests.post(f"{RUPLOAD}/ig-api-upload/{VER}/{cid}", data=f,
                           headers={"Authorization": f"OAuth {tok}", "offset": "0", "file_size": str(size)}, timeout=600)
    if r2.status_code != 200:
        raise RuntimeError(f"Instagram upload failed: {r2.status_code} {r2.text[:300]}")
    for _ in range(60):
        s = requests.get(f"{GRAPH}/{cid}", params={"fields": "status_code,status", "access_token": tok}, timeout=30).json()
        if s.get("status_code") == "FINISHED": break
        if s.get("status_code") == "ERROR": raise RuntimeError(f"Instagram processing error: {s}")
        time.sleep(10)
    else:
        raise RuntimeError("Instagram processing timed out")
    r3 = requests.post(f"{GRAPH}/{ig}/media_publish", data={"creation_id": cid, "access_token": tok}, timeout=60)
    if r3.status_code != 200:
        raise RuntimeError(f"Instagram publish failed: {r3.status_code} {r3.text[:300]}")
    mid = r3.json()["id"]
    link = requests.get(f"{GRAPH}/{mid}", params={"fields": "permalink", "access_token": tok}, timeout=30).json().get("permalink")
    return {"id": mid, "url": link}


def _ig_norm(text):
    return re.sub(r"\s+", " ", str(text or "")).strip()[:200]


def ig_already_posted(item):
    """Return the Reel already on the account with this item's caption, posted in the last 3 days, or None.
    Two posting runs can overlap or start from an older copy of the repo (The 7% Club posted twice on 21-27 Dec).
    Instagram itself is the record, so ask it before uploading."""
    m = meta_ids(); tok, ig = m["tok"], m["ig"]
    if not ig:
        return None  # the upload step resolves the account and fails clearly if it is missing
    want = _ig_norm(item.get("ig_caption", item["caption"]).replace("{play}", play("instagram", "caption")))
    if not want:
        return None
    r = requests.get(f"{GRAPH}/{ig}/media", params={"fields": "id,caption,permalink,timestamp", "limit": 25,
                                                     "access_token": tok}, timeout=30)
    if r.status_code != 200:
        raise RuntimeError(f"Instagram recent-posts check failed: {r.status_code} {r.text[:300]}")
    since = dt.datetime.now(dt.timezone.utc) - dt.timedelta(days=3)
    for x in r.json().get("data", []):
        try:
            ts = dt.datetime.strptime(x.get("timestamp", ""), "%Y-%m-%dT%H:%M:%S%z")
        except ValueError:
            continue
        if ts >= since and _ig_norm(x.get("caption")) == want:
            return {"id": x["id"], "url": x.get("permalink"), "found_existing": True}
    return None


def post_instagram(item, video):
    done = ig_already_posted(item)
    if done:
        log(f"   instagram: already on the account ({done.get('url')}), not uploading again")
        return done
    try:
        return _post_instagram_once(item, video)
    except RuntimeError as e:
        log(f"   instagram: first attempt failed ({str(e)[:160]}), retrying in 30s")
        time.sleep(30)
        _META.clear()  # re-read the Page/Instagram link; a cached empty lookup made the retry useless
        done = ig_already_posted(item)  # the failed try may still have published
        if done:
            log(f"   instagram: the first try did publish ({done.get('url')}), not uploading again")
            return done
        return _post_instagram_once(item, video)


PLATFORMS = {"youtube": post_youtube, "facebook": post_facebook, "instagram": post_instagram}
COMMENTERS = {"youtube": comment_youtube, "facebook": lambda res: comment_meta(res["id"]),
              "instagram": lambda res: comment_meta(res["id"], "instagram")}


def check():
    ok = True
    def t(name, fn):
        nonlocal ok
        try: log(f"OK    {name}: {fn()}")
        except Exception as e: ok = False; log(f"FAIL  {name}: {str(e)[:300]}")
    tok = None
    def yt_basic():
        nonlocal tok; tok = yt_token(); cid, title = guard_channel(tok); return f"uploads to '{title}' ({cid})"
    t("YouTube key + channel", yt_basic)
    def yt_analytics():
        end = dt.date.today(); start = end - dt.timedelta(days=7)
        r = requests.get("https://youtubeanalytics.googleapis.com/v2/reports", headers={"Authorization": f"Bearer {tok}"},
                         params={"ids": "channel==MINE", "startDate": str(start), "endDate": str(end), "metrics": "views"}, timeout=30)
        if r.status_code != 200: raise RuntimeError(f"{r.status_code} {r.text[:200]}")
        return "analytics readable"
    t("YouTube analytics permission", yt_analytics)
    def yt_comments():
        r = requests.get(f"{YT}/commentThreads", headers={"Authorization": f"Bearer {tok}"},
                         params={"part": "id", "allThreadsRelatedToChannelId": yt_channel(tok)[0], "maxResults": 1}, timeout=30)
        if r.status_code != 200: raise RuntimeError(f"{r.status_code} {r.text[:200]}")
        return "comments permission present"
    t("YouTube comments permission", yt_comments)
    t("Facebook Page", lambda: f"{meta_ids()['page_name']} ({meta_ids()['page']})")
    t("Instagram account", lambda: f"@{meta_ids()['ig_name']} ({meta_ids()['ig']})" if meta_ids()["ig"] else (_ for _ in ()).throw(RuntimeError("no Instagram linked to the Page")))
    def fb_insights():
        m = meta_ids()
        last = ""
        for metric in ("page_post_engagements", "page_views_total", "page_follows", "page_impressions_unique"):
            r = requests.get(f"{GRAPH}/{m['page']}/insights", params={"metric": metric, "period": "day", "access_token": m["tok"]}, timeout=30)
            if r.status_code == 200: return f"page insights readable ({metric})"
            last = f"{r.status_code} {r.text[:200]}"
            if "valid insights metric" not in r.text: break
        raise RuntimeError(last)
    t("Facebook insights permission", fb_insights)
    def ig_insights():
        m = meta_ids()
        r = requests.get(f"{GRAPH}/{m['ig']}/insights", params={"metric": "reach", "period": "day", "access_token": m["tok"]}, timeout=30)
        if r.status_code != 200: raise RuntimeError(f"{r.status_code} {r.text[:200]}")
        return "instagram insights readable"
    t("Instagram insights permission", ig_insights)
    def ig_publish_limit():
        m = meta_ids()
        r = requests.get(f"{GRAPH}/{m['ig']}/content_publishing_limit", params={"fields": "quota_usage,config", "access_token": m["tok"]}, timeout=30)
        if r.status_code != 200: raise RuntimeError(f"{r.status_code} {r.text[:200]}")
        return f"publishing allowed ({r.json().get('data', [{}])[0].get('quota_usage', 0)} used in last 24h)"
    t("Instagram publishing permission", ig_publish_limit)
    return ok


def yt_channel_settings(apply=False):
    """Show the channel's description/keywords and the proposed ones in config/youtube_channel.json; --apply writes them."""
    tok = yt_token(); cid, title = guard_channel(tok)
    sc = requests.get("https://oauth2.googleapis.com/tokeninfo", params={"access_token": tok}, timeout=30).json().get("scope", "")
    log("token scopes:", sc)
    r = requests.get(f"{YT}/channels", params={"part": "brandingSettings", "id": cid}, headers={"Authorization": f"Bearer {tok}"}, timeout=30)
    bs = r.json()["items"][0]["brandingSettings"]; ch = bs.get("channel", {})
    log("CURRENT description:\n" + ch.get("description", "(empty)")); log("CURRENT keywords:", ch.get("keywords", "(empty)"))
    want = json.loads((ROOT / "config" / "youtube_channel.json").read_text())
    if not apply:
        log("Not applied (run yt-channel-apply after the owner approves)."); return True
    ch.update({k: want[k] for k in ("description", "keywords", "country", "defaultLanguage") if k in want})
    u = requests.put(f"{YT}/channels", params={"part": "brandingSettings"}, headers={"Authorization": f"Bearer {tok}", "Content-Type": "application/json"},
                     data=json.dumps({"id": cid, "brandingSettings": {"channel": ch}}), timeout=30)
    log("apply:", u.status_code, "" if u.status_code == 200 else u.text[:300]); return u.status_code == 200


def fb_about():
    """Set the Facebook Page About text and website from config/facebook_page.json."""
    m = meta_ids(); want = json.loads((ROOT / "config" / "facebook_page.json").read_text())
    r = requests.post(f"{GRAPH}/{m['page']}", data={**want, "access_token": m["tok"]}, timeout=30)
    log("facebook about:", r.status_code, r.text[:300])
    g = requests.get(f"{GRAPH}/{m['page']}", params={"fields": "about,website", "access_token": m["tok"]}, timeout=30).json()
    log("now:", json.dumps(g, ensure_ascii=False)[:400]); return r.status_code == 200


def verify_profiles():
    """Read back the public profile settings: YouTube channel audience + links text, Instagram bio, Facebook about."""
    tok = yt_token(); cid, title = guard_channel(tok)
    r = requests.get(f"{YT}/channels", params={"part": "status,brandingSettings,snippet", "id": cid}, headers={"Authorization": f"Bearer {tok}"}, timeout=30).json()["items"][0]
    log("YT channel:", title, "| madeForKids:", r["status"].get("madeForKids"), "| selfDeclaredMadeForKids:", r["status"].get("selfDeclaredMadeForKids"),
        "| country:", r["snippet"].get("country"), "| handle:", r["snippet"].get("customUrl"))
    m = meta_ids()
    if m.get("ig"):
        ig = requests.get(f"{GRAPH}/{m['ig']}", params={"fields": "username,biography,website", "access_token": m["tok"]}, timeout=30).json()
        log("IG:", json.dumps(ig, ensure_ascii=False))
    fb = requests.get(f"{GRAPH}/{m['page']}", params={"fields": "name,about,website,category", "access_token": m["tok"]}, timeout=30).json()
    log("FB:", json.dumps(fb, ensure_ascii=False))
    desc = r.get("brandingSettings", {}).get("channel", {}).get("description", "")
    log("YT channel description has the Play link:", "play.google.com" in desc)
    # 24 Dec 2026: read back the Play link on the newest posted videos (YouTube description, Facebook caption)
    done = [d for d in sorted(p for p in QUEUE.iterdir() if p.is_dir()) if (d / "post.json").exists()
            and json.loads((d / "post.json").read_text()).get("results")][-4:]
    for d in done:
        res = json.loads((d / "post.json").read_text())["results"]
        vid = res.get("youtube", {}).get("id")
        if vid:
            it = requests.get(f"{YT}/videos", params={"part": "snippet", "id": vid}, headers={"Authorization": f"Bearer {tok}"}, timeout=30).json().get("items", [])
            yd = it[0]["snippet"]["description"] if it else ""
            log(f"{d.name}: YT {vid} Play link in description: {'play.google.com' in yd}", "| last line:", yd.strip().splitlines()[-1][:120] if yd.strip() else "(none)")
        fid = res.get("facebook", {}).get("id")
        if fid:
            fd = requests.get(f"{GRAPH}/{fid}", params={"fields": "description", "access_token": m["tok"]}, timeout=30).json()
            log(f"{d.name}: FB {fid} Play link in caption: {'play.google.com' in (fd.get('description') or '')}", "" if "description" in fd else json.dumps(fd)[:150])
    return True


def yt_kids():
    """List every posted YouTube Short's made-for-kids status and set it to not-for-kids where needed."""
    tok = yt_token(); guard_channel(tok); ok = True
    for d in sorted(p for p in QUEUE.iterdir() if p.is_dir()):
        pj = d / "post.json"
        if not pj.exists(): continue
        vid = json.loads(pj.read_text()).get("results", {}).get("youtube", {}).get("id")
        if not vid: continue
        r = requests.get(f"{YT}/videos", params={"part": "status", "id": vid}, headers={"Authorization": f"Bearer {tok}"}, timeout=30)
        items = r.json().get("items", []) if r.status_code == 200 else []
        if not items:
            log(f"{d.name}: {vid} not readable ({r.status_code} {r.text[:150]})"); ok = False; continue
        st = items[0]["status"]
        log(f"{d.name}: {vid} madeForKids={st.get('madeForKids')} selfDeclared={st.get('selfDeclaredMadeForKids')} privacy={st.get('privacyStatus')}")
        if st.get("madeForKids") or st.get("selfDeclaredMadeForKids"):
            body = {"id": vid, "status": {"privacyStatus": st.get("privacyStatus", "public"), "selfDeclaredMadeForKids": False,
                                          "embeddable": st.get("embeddable", True), "publicStatsViewable": st.get("publicStatsViewable", True)}}
            u = requests.put(f"{YT}/videos", params={"part": "status"}, headers={"Authorization": f"Bearer {tok}", "Content-Type": "application/json"},
                             data=json.dumps(body), timeout=30)
            log(f"   -> set not-for-kids: {u.status_code} {'' if u.status_code == 200 else u.text[:200]}")
            ok = ok and u.status_code == 200
    return ok


def unschedule(dry):
    """Items marked "unschedule": true (a dropped slot) are taken off YouTube's schedule and kept private,
    and a Facebook reel that is still only scheduled is removed, so neither goes live."""
    tok = None
    for d in sorted(p for p in QUEUE.iterdir() if p.is_dir()) if QUEUE.exists() else []:
        pj = d / "post.json"
        if not pj.exists(): continue
        item = json.loads(pj.read_text())
        if not item.get("unschedule"): continue
        res = item.get("results", {}); yt = res.get("youtube", {}); fb = res.get("facebook", {})
        changed = False
        if yt.get("id") and not yt.get("unscheduled") and not yt.get("live_confirmed"):
            if dry: log(f"== {d.name}: would take YouTube {yt['id']} off the schedule")
            else:
                try:
                    tok = tok or yt_token()
                    body = {"id": yt["id"], "status": {"privacyStatus": "private", "selfDeclaredMadeForKids": False}}
                    r = requests.put(f"{YT}/videos", params={"part": "status"}, headers={"Authorization": f"Bearer {tok}"}, json=body, timeout=30)
                    if r.status_code >= 300: raise RuntimeError(f"{r.status_code} {r.text[:300]}")
                    yt["unscheduled"] = dt.datetime.now(IST).isoformat(); yt["privacy"] = "private"; yt.pop("unschedule_error", None)
                    log(f"== {d.name}: YouTube taken off the schedule, kept private")
                except Exception as e:
                    yt["unschedule_error"] = str(e)[:300]; log(f"== {d.name}: YOUTUBE UNSCHEDULE FAILED {e}")
                changed = True
        mtok = os.environ.get("META_PAGE_TOKEN", "").strip()
        if mtok and fb.get("id") and fb.get("scheduled_for") and not fb.get("unscheduled") and not fb.get("live_confirmed") \
                and dt.datetime.fromisoformat(fb["scheduled_for"]) > dt.datetime.now(IST):
            if dry: log(f"== {d.name}: would remove scheduled Facebook reel {fb['id']}")
            else:
                r = requests.delete(f"{GRAPH}/{fb['id']}", params={"access_token": mtok}, timeout=30)
                if r.status_code < 300:
                    fb["unscheduled"] = dt.datetime.now(IST).isoformat(); fb.pop("unschedule_error", None); log(f"== {d.name}: scheduled Facebook reel removed")
                else:
                    fb["unschedule_error"] = f"{r.status_code} {r.text[:300]}"; log(f"== {d.name}: FACEBOOK UNSCHEDULE FAILED {r.text[:200]}")
                changed = True
        if changed: pj.write_text(json.dumps(item, indent=2, ensure_ascii=False) + "\n")


def main():
    if "--yt-channel" in sys.argv:
        sys.exit(0 if yt_channel_settings("--apply" in sys.argv) else 1)
    if "--verify" in sys.argv:
        sys.exit(0 if verify_profiles() else 1)
    if "--fb-about" in sys.argv:
        sys.exit(0 if fb_about() else 1)
    if "--yt-kids" in sys.argv:
        sys.exit(0 if yt_kids() else 1)
    if "--check" in sys.argv:
        sys.exit(0 if check() else 1)
    dry = "--dry-run" in sys.argv
    unschedule(dry)
    now = dt.datetime.now(IST)
    failures = 0
    for d in sorted(p for p in QUEUE.iterdir() if p.is_dir()) if QUEUE.exists() else []:
        pj = d / "post.json"
        if not pj.exists(): continue
        item = json.loads(pj.read_text())
        due = dt.datetime.fromisoformat(item["publish_at"])
        if item.get("hold"): continue
        if due - GRACE > now:
            res0 = item.get("results", {})
            # "slot_platforms": platforms this item uploads straight at the slot instead of the day before
            # (owner's ok, 21 Dec 2026: test whether YouTube's Shorts feed treats an at-slot public upload better).
            at_slot = set(item.get("slot_platforms", []))
            ahead = [p for p in item.get("platforms", list(PLATFORMS)) if p in AHEAD_PLATFORMS and p not in at_slot
                     and not res0.get(p, {}).get("id") and not res0.get(p, {}).get("schedule_error")]
            if not ahead or not (AHEAD_MIN <= due - now <= AHEAD_MAX): continue
            results = item.setdefault("results", {})
            log(f"== {d.name}: scheduling now on {ahead}; they publish it themselves at {due.isoformat()}")
            if dry: continue
            item["_schedule_at"] = due.astimezone(dt.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
            for p in ahead:
                try:
                    results[p] = {**PLATFORMS[p](item, d / "video.mp4"), "posted_at": dt.datetime.now(IST).isoformat()}
                    log(f"   {p}: scheduled {results[p].get('url')}")
                except Exception as e:  # refused: post it at the slot instead
                    results[p] = {"schedule_error": str(e)[:500], "failed_at": dt.datetime.now(IST).isoformat()}
                    log(f"   {p}: could not schedule, will post at the slot instead: {e}")
            item.pop("_schedule_at", None)
            pj.write_text(json.dumps(item, indent=2, ensure_ascii=False) + "\n")
            continue
        results = item.setdefault("results", {})
        plats = item.get("platforms", list(PLATFORMS))
        todo = [p for p in plats if not results.get(p, {}).get("id")]
        # Link comment only where links are clickable and it doesn't look like spam (owner's ok, 13 Dec 2026: YouTube
        # Shorts feed showed 33 Shorts 3 times while every Short got an instant Play Store link comment).
        link_plats = CFG.get("link_comment_platforms", list(COMMENTERS))
        need_comment = [p for p in plats if p in link_plats and results.get(p, {}).get("id") and not results[p].get("link_comment_id")]
        need_live = [p for p in plats if results.get(p, {}).get("scheduled_for") and not results[p].get("live_confirmed")
                     and now >= due + dt.timedelta(minutes=2)]
        if need_live and not dry:
            for p in need_live:
                try:
                    confirm_live(p, results[p]); log(f"   {p}: live on time" + (" (was not public, made public now)" if results[p].get("forced_public") else ""))
                except Exception as e:
                    results[p]["live_error"] = str(e)[:300]; log(f"   {p}: LIVE CHECK FAILED {e}")
            pj.write_text(json.dumps(item, indent=2, ensure_ascii=False) + "\n")
        if not todo and not need_comment: continue
        late = (now - due).total_seconds() / 60
        if todo and late > GIVE_UP_AFTER:
            if not item.get("gave_up_at"):
                item["gave_up_at"] = now.isoformat(); pj.write_text(json.dumps(item, indent=2, ensure_ascii=False) + "\n")
            log(f"== {d.name}: still not posted to {todo} after {late:.0f} min; stopped retrying, waiting for owner"); continue
        if todo and not retry_allowed(late):
            todo = []
            if not need_comment: continue
        log(f"== {d.name}: due {due.isoformat()} | post: {todo or '-'} | link comment: {need_comment or '-'}")
        if dry: continue
        for p in todo:
            try:
                results[p] = {**PLATFORMS[p](item, d / "video.mp4"), "posted_at": dt.datetime.now(IST).isoformat()}
                log(f"   {p}: posted {results[p].get('url')}")
                if p in link_plats: need_comment.append(p)
            except Exception as e:
                failures += 1; results[p] = {"error": str(e)[:500], "failed_at": dt.datetime.now(IST).isoformat()}
                log(f"   {p}: FAILED {e}")
            pj.write_text(json.dumps(item, indent=2, ensure_ascii=False) + "\n")
        for p in need_comment:
            try:
                results[p]["link_comment_id"] = COMMENTERS[p](results[p]); results[p].pop("link_comment_error", None)
                log(f"   {p}: Play Store link comment added")
            except Exception as e:
                results[p]["link_comment_error"] = str(e)[:300]
                log(f"   {p}: link comment failed (will retry next run): {e}")
            pj.write_text(json.dumps(item, indent=2, ensure_ascii=False) + "\n")
    sys.exit(1 if failures else 0)


if __name__ == "__main__":
    main()
