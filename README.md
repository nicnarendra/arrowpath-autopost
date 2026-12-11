# Arrow Path autopost

Posts Arrow Path videos to YouTube Shorts, Facebook Reels and Instagram Reels twice a day for the US evening, **7 PM and 9 PM ET (5:30 AM and 7:30 AM IST)**
through the official APIs (GitHub Actions, no paid tool). After every post it adds a comment with the
Play Store link on all three platforms. Every day at 9 AM IST it writes a performance report to `status/report.md`.

## Queue
Each video is a folder in `queue/` with `video.mp4` and `post.json` (`publish_at`, YouTube title and
description, captions). `{play}` in a caption is replaced with the Play Store link. Set `"hold": true` to pause one.

## Run by hand
Actions > **Arrow Path autopost** > **Run workflow**:
- `check`: tests every key and permission, posts nothing
- `dry-run`: lists what is due
- `post`: posts what is due now
- `report`: refreshes the performance report

## Secrets
`YT_CLIENT_ID`, `YT_CLIENT_SECRET`, `YT_REFRESH_TOKEN`, `META_PAGE_TOKEN`
(the Facebook Page and Instagram account are found from the Page key).
