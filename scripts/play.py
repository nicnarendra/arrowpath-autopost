#!/usr/bin/env python3
"""Google Play Console robot for Arrow Path (official Android Publisher + Cloud Storage APIs).

  python scripts/play.py check      # tests the service account key and permissions, changes nothing
  python scripts/play.py listing    # shows what would change in the store listing (dry run)
  python scripts/play.py listing --apply   # updates title/short/full description per language from config/listing.json
  python scripts/play.py stats      # installs per day and per country + latest reviews -> status/play.json

Secrets: PLAY_SERVICE_ACCOUNT_JSON (whole key file), PLAY_REPORTS_BUCKET (gs://pubsite_prod_... from Download reports).
"""
import csv, datetime as dt, io, json, os, pathlib, sys
import requests
from google.oauth2 import service_account
from google.auth.transport.requests import Request

ROOT = pathlib.Path(__file__).resolve().parent.parent
PKG = "com.nickgames.arrowpath"
API = f"https://androidpublisher.googleapis.com/androidpublisher/v3/applications/{PKG}"
SCOPES = ["https://www.googleapis.com/auth/androidpublisher", "https://www.googleapis.com/auth/devstorage.read_only"]
LIMITS = {"title": 30, "shortDescription": 80, "fullDescription": 4000}


def token():
    raw = os.environ.get("PLAY_SERVICE_ACCOUNT_JSON", "").strip()
    if not raw:
        raise SystemExit("Missing secret PLAY_SERVICE_ACCOUNT_JSON")
    cred = service_account.Credentials.from_service_account_info(json.loads(raw), scopes=SCOPES)
    cred.refresh(Request())
    return cred.token


def H(tok):
    return {"Authorization": f"Bearer {tok}"}


def call(method, url, tok, **kw):
    r = requests.request(method, url, headers=H(tok), timeout=60, **kw)
    if r.status_code >= 300:
        raise RuntimeError(f"{method} {url.split('/applications/')[-1]} -> {r.status_code} {r.text[:400]}")
    return r.json() if r.text else {}


def listing(apply):
    cfg = json.loads((ROOT / "config" / "listing.json").read_text())
    for lang, L in cfg["listings"].items():
        for k, lim in LIMITS.items():
            if len(L[k]) > lim:
                raise SystemExit(f"{lang} {k} is {len(L[k])} chars, limit {lim}")
    tok = token()
    edit = call("POST", f"{API}/edits", tok)["id"]
    try:
        current = {l["language"]: l for l in call("GET", f"{API}/edits/{edit}/listings", tok).get("listings", [])}
        print("Current languages:", ", ".join(current) or "none")
        for lang, L in cfg["listings"].items():
            cur = current.get(lang, {})
            for k in LIMITS:
                if cur.get(k) != L[k]:
                    print(f"  {lang} {k}: {cur.get(k, '(none)')[:70]!r} -> {L[k][:70]!r}")
            if apply:
                body = {"language": lang, **{k: L[k] for k in LIMITS}}
                if L.get("video") or cur.get("video"):
                    body["video"] = L.get("video") or cur.get("video")
                call("PUT", f"{API}/edits/{edit}/listings/{lang}", tok, json=body)
        if apply:
            call("POST", f"{API}/edits/{edit}:commit", tok)
            print("Store listing updated (live after Google's review, usually within hours).")
        else:
            call("DELETE", f"{API}/edits/{edit}", tok)
            print("Dry run only. Run with --apply to change the listing.")
    except Exception:
        requests.delete(f"{API}/edits/{edit}", headers=H(tok), timeout=30)
        raise


def gcs_csv(tok, bucket, obj):
    r = requests.get(f"https://storage.googleapis.com/storage/v1/b/{bucket}/o/{requests.utils.quote(obj, safe='')}",
                     params={"alt": "media"}, headers=H(tok), timeout=60)
    if r.status_code == 404:
        return None
    if r.status_code >= 300:
        raise RuntimeError(f"report {obj}: {r.status_code} {r.text[:200]}")
    raw = r.content
    text = raw.decode("utf-16") if raw[:2] in (b"\xff\xfe", b"\xfe\xff") else raw.decode("utf-8-sig")
    return list(csv.DictReader(io.StringIO(text)))


def stats():
    tok = token()
    out = {"generated_at": dt.datetime.utcnow().isoformat() + "Z"}
    bucket = os.environ.get("PLAY_REPORTS_BUCKET", "").replace("gs://", "").strip("/ ")
    if bucket:
        months = sorted({(dt.date.today() - dt.timedelta(days=d)).strftime("%Y%m") for d in (0, 35)})
        days, countries = [], {}
        for m in months:
            ov = gcs_csv(tok, bucket, f"stats/installs/installs_{PKG}_{m}_overview.csv") or []
            for row in ov:
                days.append({"date": row.get("Date"), "new_users": row.get("Daily User Installs") or row.get("Install events"),
                             "uninstalls": row.get("Daily User Uninstalls") or row.get("Uninstall events"),
                             "active_devices": row.get("Active Device Installs")})
            for row in gcs_csv(tok, bucket, f"stats/installs/installs_{PKG}_{m}_country.csv") or []:
                c = row.get("Country"); n = int(float(row.get("Daily User Installs") or row.get("Install events") or 0))
                countries[c] = countries.get(c, 0) + n
        out["installs_daily"] = days[-30:]
        out["installs_by_country_2m"] = dict(sorted(countries.items(), key=lambda x: -x[1])[:15])
    else:
        out["note"] = "PLAY_REPORTS_BUCKET not set: install numbers unavailable"
    try:
        rv = call("GET", f"{API}/reviews", tok, params={"maxResults": 20}).get("reviews", [])
        out["reviews"] = [{"stars": c["userComment"].get("starRating"), "text": c["userComment"].get("text", "").strip()[:300],
                           "lang": c["userComment"].get("reviewerLanguage")}
                          for r in rv for c in r.get("comments", [])[:1] if "userComment" in c]
    except Exception as e:
        out["reviews_error"] = str(e)[:200]
    p = ROOT / "status" / "play.json"; p.parent.mkdir(exist_ok=True)
    p.write_text(json.dumps(out, indent=2, ensure_ascii=False) + "\n")
    print(json.dumps(out, indent=2, ensure_ascii=False)[:3000])


def check():
    tok = token(); print("Service account key: OK")
    edit = call("POST", f"{API}/edits", tok)["id"]
    langs = [l["language"] for l in call("GET", f"{API}/edits/{edit}/listings", tok).get("listings", [])]
    call("DELETE", f"{API}/edits/{edit}", tok)
    print("Store listing access: OK, languages:", ", ".join(langs))
    bucket = os.environ.get("PLAY_REPORTS_BUCKET", "").replace("gs://", "").strip("/ ")
    if bucket:
        r = requests.get(f"https://storage.googleapis.com/storage/v1/b/{bucket}/o", params={"prefix": "stats/installs/", "maxResults": 5},
                         headers=H(tok), timeout=30)
        print("Install reports:", "OK" if r.status_code == 200 else f"NOT OK {r.status_code} {r.text[:200]}")
    else:
        print("Install reports: PLAY_REPORTS_BUCKET not set")


if __name__ == "__main__":
    cmd = sys.argv[1] if len(sys.argv) > 1 else "check"
    {"check": check, "stats": stats, "listing": lambda: listing("--apply" in sys.argv)}[cmd]()
