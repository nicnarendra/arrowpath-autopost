#!/usr/bin/env bash
# Waits for each slot (+5 s) and starts post.yml. With no SLOTS given, it takes the next 5:30 slot(s)
# from config/channel.json plus a check 3 minutes later. After it starts the last slot, it starts the
# next day's run itself, so the daily post needs nobody (the repo is public, so waiting is free).
set -u
LIMIT_MIN=${LIMIT_MIN:-330}
if [ -z "${SLOTS:-}" ]; then
  SLOTS=$(python3 - <<'P'
import json, datetime as dt
IST = dt.timezone(dt.timedelta(hours=5, minutes=30))
now = dt.datetime.now(dt.timezone.utc)
out = []
for s in json.load(open("config/channel.json")).get("slots_ist", ["05:30"]):
    h, m = map(int, s.split(":"))
    t = now.astimezone(IST).replace(hour=h, minute=m, second=0, microsecond=0)
    while t.astimezone(dt.timezone.utc) <= now + dt.timedelta(minutes=5): t += dt.timedelta(days=1)
    u = t.astimezone(dt.timezone.utc)
    out += [u, u + dt.timedelta(minutes=3)]
# a sweep every 2 hours until the slot, so the status board stays fresh even when GitHub skips its timer
first = min(out); t = now + dt.timedelta(minutes=2)
while t < first - dt.timedelta(minutes=10):
    out.append(t.replace(microsecond=0)); t += dt.timedelta(hours=2)
print(" ".join(x.strftime("%Y-%m-%dT%H:%M:%SZ") for x in sorted(out)))
P
)
fi
echo "Slots (UTC): $SLOTS"
end=$(( $(date +%s) + LIMIT_MIN*60 ))
fired=0; last=""
for s in $SLOTS; do last=$s; done
for s in $SLOTS; do
  t=$(( $(date -d "$s" +%s) + 5 )); now=$(date +%s)
  if [ "$now" -ge "$t" ]; then echo "$s: already passed or started earlier"; continue; fi
  if [ "$t" -gt "$end" ]; then echo "$s: after this job's limit; waiting it out, then the next job takes over"; sleep $(( end - $(date +%s) )); exit 0; fi
  echo "$s: waiting $(( (t-now)/60 )) min"; sleep $(( t-now ))
  for i in 1 2 3 4 5; do
    code=$(curl -s -o /tmp/out -w '%{http_code}' -X POST -H "Authorization: Bearer $GH_TOKEN" -H "Accept: application/vnd.github+json" \
      "https://api.github.com/repos/$REPO/actions/workflows/post.yml/dispatches" -d "{\"ref\":\"main\",\"inputs\":{\"mode\":\"${POST_MODE:-post}\"}}")
    if [ "$code" = "204" ]; then echo "$s: started post.yml"; fired=1; break; fi
    echo "$s: refused ($code), retrying"; sleep 15
  done
done
if [ "$fired" = 1 ] && [ "${CHAIN:-yes}" = yes ]; then
  sleep 60
  code=$(curl -s -o /tmp/out -w '%{http_code}' -X POST -H "Authorization: Bearer $GH_TOKEN" -H "Accept: application/vnd.github+json" \
    "https://api.github.com/repos/$REPO/actions/workflows/slot-start.yml/dispatches" -d '{"ref":"main","inputs":{"slots":"","post_mode":"post"}}')
  echo "Next day's run started: $code"
fi
